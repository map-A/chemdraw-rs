//! Authoritative Persistent RDKit Cheminformatics Kernel Bridge (`chemdraw-plugins::rdkit_engine`)
//!
//! Runs a persistent, zero-startup-overhead JSON-over-stdio Python worker backed by the workspace's
//! embedded `RDKit` C++ runtime (`rdkit.Chem`, `rdDepictor`, `rdFMCS`, `rdMolTransforms`, `AllChem`, `inchi`).
//! All topology perception, Kekulé/aromatic alternation, chemistry validation, template-locked
//! functional-group 2D depiction, reaction MCS atom mapping, 3D conformer geometry measurement,
//! and InChI / IUPAC resolution delegate to RDKit rather than hand-rolled approximations.

use chemdraw_xcdx::{BondType, Molecule};
use serde::{Deserialize, Serialize};
use std::io::{BufRead, BufReader, Write};
use std::path::{Path, PathBuf};
use std::process::{Child, ChildStdin, ChildStdout, Command, Stdio};
use std::sync::{LazyLock, Mutex};

const RDKIT_DAEMON_SCRIPT: &str = r#"
import sys, json, math, urllib.request, urllib.parse
from rdkit import Chem, RDLogger
from rdkit.Chem import inchi, rdDepictor, rdFMCS, rdMolTransforms, AllChem, Descriptors, rdMolDescriptors
from rdkit.Geometry import Point3D

RDLogger.DisableLog('rdApp.*')

PT = Chem.GetPeriodicTable()

def safe_atomic_num(sym):
    if not sym:
        return 0
    s = sym.strip()
    if s in ("*", "R", "R1", "R2", "R3", "R4", "X", "A", "Q", "M", "η"):
        return 0
    try:
        num = PT.GetAtomicNumber(s)
        return num if num >= 0 else 0
    except Exception:
        if len(s) >= 2:
            cap = s[0].upper() + s[1:].lower()
            try:
                num = PT.GetAtomicNumber(cap)
                return num if num >= 0 else 0
            except Exception:
                return 0
        return 0

def to_rd_bond_type(bt_str):
    if bt_str == "Double" or bt_str == "BoldDouble" or bt_str == "DoubleEither":
        return Chem.BondType.DOUBLE
    if bt_str == "Triple":
        return Chem.BondType.TRIPLE
    if bt_str == "Quadruple":
        return Chem.BondType.QUADRUPLE
    if bt_str == "Aromatic":
        return Chem.BondType.AROMATIC
    if bt_str == "Dative":
        return Chem.BondType.DATIVE
    return Chem.BondType.SINGLE

def from_rd_bond(bond):
    if bond.GetIsAromatic() or bond.GetBondType() == Chem.BondType.AROMATIC:
        return "Aromatic"
    bt = bond.GetBondType()
    if bt == Chem.BondType.DOUBLE:
        return "Double"
    if bt == Chem.BondType.TRIPLE:
        return "Triple"
    if bt == Chem.BondType.QUADRUPLE:
        return "Quadruple"
    return "Single"

def build_rwmol_from_json(atoms_json, bonds_json, scale_px_to_ang=20.0):
    rw = Chem.RWMol()
    id_to_idx = {}
    idx_to_id = {}
    coords = []
    for a in atoms_json:
        aid = int(a["id"])
        sym = a.get("element", "C")
        anum = safe_atomic_num(sym)
        rd_atom = Chem.Atom(anum)
        rd_atom.SetFormalCharge(int(a.get("charge", 0)))
        if a.get("isotope"):
            rd_atom.SetIsotope(int(a["isotope"]))
        if a.get("has_radical"):
            rd_atom.SetNumRadicalElectrons(1)
        rd_atom.SetIntProp("xcdx_id", aid)
        idx = rw.AddAtom(rd_atom)
        id_to_idx[aid] = idx
        idx_to_id[idx] = aid
        px = float(a.get("x", 0.0))
        py = float(a.get("y", 0.0))
        pz = float(a["z"]) if a.get("z") is not None else 0.0
        s = scale_px_to_ang if scale_px_to_ang > 1e-3 else 20.0
        coords.append((px / s, -py / s, pz / s))

    bond_idx_to_id = {}
    for b in bonds_json:
        bid = int(b["id"])
        u = id_to_idx.get(int(b["source"]))
        v = id_to_idx.get(int(b["target"]))
        if u is None or v is None or u == v:
            continue
        if rw.GetBondBetweenAtoms(u, v) is not None:
            continue
        bt_str = b.get("bond_type", "Single")
        rdbt = to_rd_bond_type(bt_str)
        nb_count = rw.AddBond(u, v, rdbt)
        rdb = rw.GetBondWithIdx(nb_count - 1)
        rdb.SetIntProp("xcdx_id", bid)
        if rdbt == Chem.BondType.AROMATIC:
            rdb.SetIsAromatic(True)
            rw.GetAtomWithIdx(u).SetIsAromatic(True)
            rw.GetAtomWithIdx(v).SetIsAromatic(True)
        bond_idx_to_id[nb_count - 1] = bid

    conf = Chem.Conformer(rw.GetNumAtoms())
    for idx, (cx, cy, cz) in enumerate(coords):
        conf.SetAtomPosition(idx, Point3D(cx, cy, cz))
    rw.AddConformer(conf, assignId=True)
    return rw, id_to_idx, idx_to_id, bond_idx_to_id

def mol_from_payload(molblock, smiles):
    mol = None
    if molblock and molblock.strip():
        mol = Chem.MolFromMolBlock(molblock, sanitize=True, removeHs=False)
        if mol is None:
            mol = Chem.MolFromMolBlock(molblock, sanitize=False, removeHs=False)
            if mol is not None:
                try:
                    Chem.SanitizeMol(mol)
                except Exception:
                    pass
    if mol is None and smiles and smiles.strip():
        mol = Chem.MolFromSmiles(smiles.strip())
    return mol

def handle_toggle_aromatic(req):
    atoms_json = req.get("atoms", [])
    bonds_json = req.get("bonds", [])
    target_mode = req.get("target_mode", "aromatic")
    selected_bonds = set(int(x) for x in req.get("selected_bond_ids", []))
    rw, _, _, _ = build_rwmol_from_json(atoms_json, bonds_json)
    mol = rw.GetMol()
    mol.UpdatePropertyCache(strict=False)
    Chem.FastFindRings(mol)

    if target_mode == "kekule":
        try:
            Chem.Kekulize(mol, clearAromaticFlags=True)
        except Exception:
            # Try full sanitize then Kekulize
            m2 = Chem.Mol(mol)
            Chem.SanitizeMol(m2, catchErrors=True)
            Chem.Kekulize(m2, clearAromaticFlags=True)
            mol = m2
    else:
        try:
            Chem.SanitizeMol(mol)
            Chem.SetAromaticity(mol, Chem.AromaticityModel.AROMATICITY_MDL)
        except Exception:
            Chem.SanitizeMol(mol, catchErrors=True)
            Chem.SetAromaticity(mol, Chem.AromaticityModel.AROMATICITY_MDL)

    updates = []
    for b in mol.GetBonds():
        bid = b.GetIntProp("xcdx_id")
        if selected_bonds and bid not in selected_bonds:
            continue
        updates.append({"id": bid, "bond_type": from_rd_bond(b)})
    return {"ok": True, "bond_updates": updates}

def handle_validate_structure(req):
    atoms_json = req.get("atoms", [])
    bonds_json = req.get("bonds", [])
    rw, _, idx_to_id, _ = build_rwmol_from_json(atoms_json, bonds_json)
    mol = rw.GetMol()
    diagnostics = []

    problems = Chem.DetectChemistryProblems(mol)
    for p in problems:
        ptype = p.GetType()
        msg = p.Message()
        aid = None
        try:
            aidx = p.GetAtomIdx()
            if aidx is not None and aidx >= 0 and aidx in idx_to_id:
                aid = idx_to_id[aidx]
        except Exception:
            pass
        if aid is None:
            try:
                indices = list(p.GetAtomIndices())
                if indices and indices[0] in idx_to_id:
                    aid = idx_to_id[indices[0]]
            except Exception:
                pass
        code = "VALENCE_EXCEEDED" if "Valence" in ptype else ("KEKULIZE_ERROR" if "Kekulize" in ptype else "CHEMISTRY_ERROR")
        suggestion = "Adjust formal charge or remove excess bonds" if code == "VALENCE_EXCEEDED" else "Check conjugated ring bond alternation"
        diagnostics.append({
            "atom_id": aid,
            "bond_id": None,
            "severity": "error",
            "code": code,
            "message": msg,
            "suggestion": suggestion,
        })

    # Check undefined stereocenters via RDKit stereo perception
    try:
        m_clean = Chem.Mol(mol)
        err = Chem.SanitizeMol(m_clean, catchErrors=True)
        if err == Chem.SanitizeFlags.SANITIZE_NONE:
            for si in Chem.FindPotentialStereo(m_clean):
                if si.specified == Chem.StereoSpecified.Unspecified:
                    if si.type == Chem.StereoType.Atom_Tetrahedral and si.centeredOn in idx_to_id:
                        aid = idx_to_id[si.centeredOn]
                        diagnostics.append({
                            "atom_id": aid,
                            "bond_id": None,
                            "severity": "info",
                            "code": "UNDEFINED_STEREO",
                            "message": f"Atom #{aid}: unspecified tetrahedral stereocenter",
                            "suggestion": "Assign wedge/hash bond or mark enhanced stereochemistry (abs / or / &)",
                        })
    except Exception:
        pass

    return {"ok": True, "diagnostics": diagnostics}

def parse_fg_with_attachment(smiles_str):
    s = (smiles_str or "").strip()
    if not s:
        return None, 0
    m = Chem.MolFromSmiles(s)
    if m is None:
        return None, 0
    # Check if dummy [*] (atomic num 0) marks the attachment bond
    for atom in m.GetAtoms():
        if atom.GetAtomicNum() == 0 and atom.GetDegree() >= 1:
            nbr = atom.GetNeighbors()[0]
            nbr_idx = nbr.GetIdx()
            d_idx = atom.GetIdx()
            rw = Chem.RWMol(m)
            rw.RemoveAtom(d_idx)
            adj_idx = nbr_idx - 1 if d_idx < nbr_idx else nbr_idx
            out = rw.GetMol()
            Chem.SanitizeMol(out, catchErrors=True)
            return out, adj_idx
    return m, 0

def handle_expand_label(req):
    atoms_json = req.get("atoms", [])
    bonds_json = req.get("bonds", [])
    target_id = int(req["target_atom_id"])
    group_smiles = req.get("group_smiles", "")
    bond_len = float(req.get("bond_length_px", 30.0))
    if bond_len < 10.0:
        bond_len = 30.0
    scale = bond_len / 1.50

    fg_mol, fg_attach_idx = parse_fg_with_attachment(group_smiles)
    if fg_mol is None or fg_mol.GetNumAtoms() == 0:
        return {"ok": False, "error": f"RDKit could not parse functional group SMILES: {group_smiles}"}

    target_atom = next((a for a in atoms_json if int(a["id"]) == target_id), None)
    if target_atom is None:
        return {"ok": False, "error": "Target atom not found"}

    incident_bonds = [
        b for b in bonds_json
        if int(b["source"]) == target_id or int(b["target"]) == target_id
    ]

    # Case 1: Single anchor bond -> template-locked RDKit 2D depiction keeping core 100% stationary!
    if len(incident_bonds) == 1 and len(atoms_json) > 1:
        ib = incident_bonds[0]
        anchor_id = int(ib["target"]) if int(ib["source"]) == target_id else int(ib["source"])
        core_atoms = [a for a in atoms_json if int(a["id"]) != target_id]
        core_bonds = [
            b for b in bonds_json
            if int(b["source"]) != target_id and int(b["target"]) != target_id
        ]
        core_rw, core_id_to_idx, _, _ = build_rwmol_from_json(core_atoms, core_bonds, scale)
        core_mol = core_rw.GetMol()
        core_mol.UpdatePropertyCache(strict=False)
        Chem.FastFindRings(core_mol)

        anchor_idx = core_id_to_idx[anchor_id]
        core_n = core_mol.GetNumAtoms()
        combined = Chem.RWMol(Chem.CombineMols(core_mol, fg_mol))
        attach_bt = to_rd_bond_type(ib.get("bond_type", "Single"))
        combined.AddBond(anchor_idx, core_n + fg_attach_idx, attach_bt)
        comb_mol = combined.GetMol()
        Chem.SanitizeMol(comb_mol, catchErrors=True)

        try:
            rdDepictor.GenerateDepictionMatching2DStructure(comb_mol, core_mol)
        except Exception:
            rdDepictor.Compute2DCoords(comb_mol)

        conf = comb_mol.GetConformer()
        # Compute translation/scale correction from anchor atom so even fallback aligns cleanly
        anchor_orig = next(a for a in core_atoms if int(a["id"]) == anchor_id)
        ap = conf.GetAtomPosition(anchor_idx)
        ax_cad = ap.x * scale
        ay_cad = -ap.y * scale
        dx = float(anchor_orig["x"]) - ax_cad
        dy = float(anchor_orig["y"]) - ay_cad

        new_atoms = []
        for i in range(fg_mol.GetNumAtoms()):
            rd_a = comb_mol.GetAtomWithIdx(core_n + i)
            p = conf.GetAtomPosition(core_n + i)
            sym = rd_a.GetSymbol()
            if sym == "*":
                sym = "C"
            new_atoms.append({
                "local_idx": i,
                "element": sym,
                "charge": int(rd_a.GetFormalCharge()),
                "x": float(p.x * scale + dx),
                "y": float(-p.y * scale + dy),
            })

        new_bonds = []
        for b in fg_mol.GetBonds():
            new_bonds.append({
                "u": int(b.GetBeginAtomIdx()),
                "v": int(b.GetEndAtomIdx()),
                "bond_type": from_rd_bond(b),
            })

        return {
            "ok": True,
            "anchor_atom_id": anchor_id,
            "attach_local_idx": int(fg_attach_idx),
            "anchor_bond_type": ib.get("bond_type", "Single"),
            "new_atoms": new_atoms,
            "new_bonds": new_bonds,
        }

    # Case 2: Isolated abbreviated atom -> depict functional group centered at target_atom (x, y)
    rdDepictor.Compute2DCoords(fg_mol)
    conf = fg_mol.GetConformer()
    tx = float(target_atom.get("x", 0.0))
    ty = float(target_atom.get("y", 0.0))
    cx = sum(conf.GetAtomPosition(i).x for i in range(fg_mol.GetNumAtoms())) / fg_mol.GetNumAtoms()
    cy = sum(conf.GetAtomPosition(i).y for i in range(fg_mol.GetNumAtoms())) / fg_mol.GetNumAtoms()

    new_atoms = []
    for i in range(fg_mol.GetNumAtoms()):
        rd_a = fg_mol.GetAtomWithIdx(i)
        p = conf.GetAtomPosition(i)
        sym = rd_a.GetSymbol()
        if sym == "*":
            sym = "C"
        new_atoms.append({
            "local_idx": i,
            "element": sym,
            "charge": int(rd_a.GetFormalCharge()),
            "x": float((p.x - cx) * scale + tx),
            "y": float(-(p.y - cy) * scale + ty),
        })
    new_bonds = []
    for b in fg_mol.GetBonds():
        new_bonds.append({
            "u": int(b.GetBeginAtomIdx()),
            "v": int(b.GetEndAtomIdx()),
            "bond_type": from_rd_bond(b),
        })
    return {
        "ok": True,
        "anchor_atom_id": None,
        "attach_local_idx": int(fg_attach_idx),
        "anchor_bond_type": "Single",
        "new_atoms": new_atoms,
        "new_bonds": new_bonds,
    }

def canonical_dummy_and_plain(smi):
    m = Chem.MolFromSmiles(smi)
    if m is None:
        return None, None
    c_full = Chem.MolToSmiles(m, canonical=True)
    # Strip [*] dummy if present for plain substituent comparison
    has_dummy = any(a.GetAtomicNum() == 0 for a in m.GetAtoms())
    if has_dummy:
        rw = Chem.RWMol(m)
        dummies = [a.GetIdx() for a in rw.GetAtoms() if a.GetAtomicNum() == 0]
        for d in sorted(dummies, reverse=True):
            rw.RemoveAtom(d)
        mp = rw.GetMol()
        if Chem.SanitizeMol(mp, catchErrors=True) == Chem.SanitizeFlags.SANITIZE_NONE:
            return c_full, Chem.MolToSmiles(mp, canonical=True)
        return c_full, None
    return None, c_full

def handle_match_substituent(req):
    atoms_json = req.get("atoms", [])
    bonds_json = req.get("bonds", [])
    attach_id = req.get("attach_atom_id")
    dictionary = req.get("dictionary", [])

    rw, id_to_idx, _, _ = build_rwmol_from_json(atoms_json, bonds_json)
    plain_mol = Chem.Mol(rw.GetMol())
    plain_canon = None
    if Chem.SanitizeMol(plain_mol, catchErrors=True) == Chem.SanitizeFlags.SANITIZE_NONE:
        plain_canon = Chem.MolToSmiles(plain_mol, canonical=True)

    dummy_canon = None
    if attach_id is not None and int(attach_id) in id_to_idx:
        att_idx = id_to_idx[int(attach_id)]
        d_idx = rw.AddAtom(Chem.Atom(0))
        rw.AddBond(att_idx, d_idx, Chem.BondType.SINGLE)
        dm = rw.GetMol()
        if Chem.SanitizeMol(dm, catchErrors=True) == Chem.SanitizeFlags.SANITIZE_NONE:
            dummy_canon = Chem.MolToSmiles(dm, canonical=True)

    for entry in dictionary:
        abbr = entry.get("abbr", "")
        smi = entry.get("smiles", "")
        if not abbr or not smi:
            continue
        d_c, p_c = canonical_dummy_and_plain(smi)
        if dummy_canon and d_c and dummy_canon == d_c:
            return {"ok": True, "matched_abbr": abbr, "canonical_smiles": dummy_canon}
        if plain_canon and p_c and plain_canon == p_c:
            return {"ok": True, "matched_abbr": abbr, "canonical_smiles": plain_canon}

    return {"ok": True, "matched_abbr": "", "canonical_smiles": dummy_canon or plain_canon or ""}

def handle_map_reaction_mcs(req):
    reactants = req.get("reactants", [])
    products = req.get("products", [])
    r_mols = []
    for r in reactants:
        rw, _, idx_to_id, _ = build_rwmol_from_json(r.get("atoms", []), r.get("bonds", []))
        m = rw.GetMol()
        Chem.SanitizeMol(m, catchErrors=True)
        if m.GetNumAtoms() > 0:
            r_mols.append((m, idx_to_id))

    p_mols = []
    for p in products:
        rw, _, idx_to_id, _ = build_rwmol_from_json(p.get("atoms", []), p.get("bonds", []))
        m = rw.GetMol()
        Chem.SanitizeMol(m, catchErrors=True)
        if m.GetNumAtoms() > 0:
            p_mols.append((m, idx_to_id))

    candidate_pairs = []
    for ri, (rm, r_map) in enumerate(r_mols):
        for pi, (pm, p_map) in enumerate(p_mols):
            if rm.GetNumAtoms() == 1 and pm.GetNumAtoms() == 1:
                if rm.GetAtomWithIdx(0).GetSymbol() == pm.GetAtomWithIdx(0).GetSymbol():
                    candidate_pairs.append((1, [(r_map[0], p_map[0])]))
                continue
            try:
                mcs = rdFMCS.FindMCS(
                    [rm, pm],
                    bondCompare=rdFMCS.BondCompare.CompareAny,
                    atomCompare=rdFMCS.AtomCompare.CompareElements,
                    ringMatchesRingOnly=False,
                    completeRingsOnly=False,
                    timeout=1,
                )
                if mcs and mcs.numAtoms > 0 and mcs.smartsString:
                    q = Chem.MolFromSmarts(mcs.smartsString)
                    if q is not None:
                        rm_match = rm.GetSubstructMatch(q)
                        pm_match = pm.GetSubstructMatch(q)
                        if rm_match and pm_match and len(rm_match) == len(pm_match):
                            atom_pairs = [
                                (r_map[r_idx], p_map[p_idx])
                                for r_idx, p_idx in zip(rm_match, pm_match)
                                if rm.GetAtomWithIdx(r_idx).GetAtomicNum() != 1
                            ]
                            if atom_pairs:
                                candidate_pairs.append((len(atom_pairs), atom_pairs))
            except Exception:
                pass

    candidate_pairs.sort(key=lambda x: x[0], reverse=True)
    used_r = set()
    used_p = set()
    mappings = []
    map_num = 1
    for _, pairs in candidate_pairs:
        for rid, pid in pairs:
            if rid in used_r or pid in used_p:
                continue
            used_r.add(rid)
            used_p.add(pid)
            mappings.append([rid, map_num])
            mappings.append([pid, map_num])
            map_num += 1

    return {"ok": True, "mappings": mappings}

def handle_measure_3d_geometry(req):
    atoms_json = req.get("atoms", [])
    bonds_json = req.get("bonds", [])
    sel_ids = [int(x) for x in req.get("selected_atom_ids", [])]
    prop_type = req.get("prop_type", "distance")
    bond_len_px = float(req.get("bond_length_px", 30.0))
    scale = (bond_len_px / 1.54) if bond_len_px > 5.0 else 20.0

    has_3d = any(a.get("z") is not None and abs(float(a.get("z") or 0.0)) > 1e-3 for a in atoms_json)
    rw, id_to_idx, _, _ = build_rwmol_from_json(atoms_json, bonds_json, scale)
    base_mol = rw.GetMol()

    conf_mol = base_mol
    if not has_3d and base_mol.GetNumAtoms() >= 2:
        try:
            m3 = Chem.Mol(base_mol)
            if Chem.SanitizeMol(m3, catchErrors=True) == Chem.SanitizeFlags.SANITIZE_NONE:
                mh = Chem.AddHs(m3)
                params = AllChem.ETKDGv3()
                params.randomSeed = 42
                if AllChem.EmbedMolecule(mh, params) == 0:
                    try:
                        AllChem.MMFFOptimizeMolecule(mh, maxIters=60)
                    except Exception:
                        pass
                    conf_mol = Chem.RemoveHs(mh)
        except Exception:
            conf_mol = base_mol

    conf = conf_mol.GetConformer()
    valid_sel = [aid for aid in sel_ids if aid in id_to_idx]
    if not valid_sel:
        valid_sel = [int(a["id"]) for a in atoms_json if int(a["id"]) in id_to_idx]

    indices = [id_to_idx[aid] for aid in valid_sel if id_to_idx[aid] < conf.GetNumAtoms()]
    if not indices:
        return {"ok": False, "error": "No valid atoms selected for 3D measurement"}

    pts = [conf.GetAtomPosition(i) for i in indices]
    cx = sum(p.x for p in pts) / len(pts)
    cy = sum(p.y for p in pts) / len(pts)
    cz = sum(p.z for p in pts) / len(pts)

    if prop_type == "distance":
        if len(indices) < 2:
            return {"ok": False, "error": "Select at least 2 atoms to measure 3D distance"}
        val = float(rdMolTransforms.GetBondLength(conf, indices[0], indices[1]))
        return {
            "ok": True,
            "prop_type": "distance",
            "value": val,
            "unit": "Å",
            "formatted_label": f"d = {val:.2f} Å",
            "centroid_3d": [cx, cy, cz],
            "vector_3d": [pts[1].x - pts[0].x, pts[1].y - pts[0].y, pts[1].z - pts[0].z],
            "atom_ids": valid_sel[:2],
        }
    elif prop_type == "angle":
        if len(indices) < 3:
            return {"ok": False, "error": "Select at least 3 atoms to measure 3D bond angle"}
        val = float(rdMolTransforms.GetAngleDeg(conf, indices[0], indices[1], indices[2]))
        return {
            "ok": True,
            "prop_type": "angle",
            "value": val,
            "unit": "°",
            "formatted_label": f"∠ = {val:.1f}°",
            "centroid_3d": [cx, cy, cz],
            "vector_3d": [0.0, 0.0, 1.0],
            "atom_ids": valid_sel[:3],
        }
    elif prop_type == "dihedral":
        if len(indices) < 4:
            return {"ok": False, "error": "Select at least 4 atoms to measure 3D dihedral torsion"}
        val = float(rdMolTransforms.GetDihedralDeg(conf, indices[0], indices[1], indices[2], indices[3]))
        return {
            "ok": True,
            "prop_type": "dihedral",
            "value": val,
            "unit": "°",
            "formatted_label": f"φ = {val:.1f}°",
            "centroid_3d": [cx, cy, cz],
            "vector_3d": [0.0, 0.0, 1.0],
            "atom_ids": valid_sel[:4],
        }
    elif prop_type == "line":
        if len(indices) < 2:
            return {"ok": False, "error": "Select at least 2 atoms to define a 3D line axis"}
        vx = pts[-1].x - pts[0].x
        vy = pts[-1].y - pts[0].y
        vz = pts[-1].z - pts[0].z
        span = math.sqrt(vx * vx + vy * vy + vz * vz)
        inv = 1.0 / span if span > 1e-6 else 1.0
        return {
            "ok": True,
            "prop_type": "line",
            "value": span,
            "unit": "Å",
            "formatted_label": f"Axis ({span:.2f} Å)",
            "centroid_3d": [cx, cy, cz],
            "vector_3d": [vx * inv, vy * inv, vz * inv],
            "atom_ids": valid_sel,
        }
    elif prop_type == "plane":
        if len(indices) < 3:
            return {"ok": False, "error": "Select at least 3 atoms to fit a 3D plane"}
        ax, ay, az = pts[1].x - pts[0].x, pts[1].y - pts[0].y, pts[1].z - pts[0].z
        bx, by, bz = pts[2].x - pts[0].x, pts[2].y - pts[0].y, pts[2].z - pts[0].z
        nx = ay * bz - az * by
        ny = az * bx - ax * bz
        nz = ax * by - ay * bx
        norm = math.sqrt(nx * nx + ny * ny + nz * nz)
        if norm > 1e-6:
            nx, ny, nz = nx / norm, ny / norm, nz / norm
        else:
            nx, ny, nz = 0.0, 0.0, 1.0
        rmsd = math.sqrt(
            sum(((p.x - cx) * nx + (p.y - cy) * ny + (p.z - cz) * nz) ** 2 for p in pts) / len(pts)
        )
        return {
            "ok": True,
            "prop_type": "plane",
            "value": rmsd,
            "unit": "Å",
            "formatted_label": f"Plane (RMSD {rmsd:.3f} Å)",
            "centroid_3d": [cx, cy, cz],
            "vector_3d": [nx, ny, nz],
            "atom_ids": valid_sel,
        }
    else:
        return {
            "ok": True,
            "prop_type": "centroid",
            "value": float(len(indices)),
            "unit": "atoms",
            "formatted_label": f"Centroid ({cx:.2f}, {cy:.2f}, {cz:.2f} Å)",
            "centroid_3d": [cx, cy, cz],
            "vector_3d": [0.0, 0.0, 1.0],
            "atom_ids": valid_sel,
        }

def handle_depict_2d_coords(req):
    atoms_json = req.get("atoms", [])
    bonds_json = req.get("bonds", [])
    bond_len = float(req.get("bond_length_px", 30.0))
    align_horizontal = bool(req.get("align_horizontal", False))
    scale = (bond_len / 1.50) if bond_len > 10.0 else 20.0

    if not atoms_json:
        return {"ok": True, "positions": []}
    orig_cx = sum(float(a.get("x", 0.0)) for a in atoms_json) / len(atoms_json)
    orig_cy = sum(float(a.get("y", 0.0)) for a in atoms_json) / len(atoms_json)

    rw, _, idx_to_id, _ = build_rwmol_from_json(atoms_json, bonds_json, scale)
    mol = rw.GetMol()
    Chem.SanitizeMol(mol, catchErrors=True)
    rdDepictor.Compute2DCoords(mol)
    conf = mol.GetConformer()

    pts = [(conf.GetAtomPosition(i).x, conf.GetAtomPosition(i).y) for i in range(mol.GetNumAtoms())]
    mcx = sum(p[0] for p in pts) / len(pts)
    mcy = sum(p[1] for p in pts) / len(pts)
    centered = [(x - mcx, y - mcy) for (x, y) in pts]

    if align_horizontal and len(centered) >= 2:
        sxx = sum(x * x for x, _ in centered)
        syy = sum(y * y for _, y in centered)
        sxy = sum(x * y for x, y in centered)
        theta = 0.5 * math.atan2(2.0 * sxy, sxx - syy)
        c_t = math.cos(-theta)
        s_t = math.sin(-theta)
        centered = [(x * c_t - y * s_t, x * s_t + y * c_t) for (x, y) in centered]

    positions = []
    for i, (rx, ry) in enumerate(centered):
        positions.append({
            "id": idx_to_id[i],
            "x": float(orig_cx + rx * scale),
            "y": float(orig_cy - ry * scale),
        })
    return {"ok": True, "positions": positions}

for raw_line in sys.stdin:
    line = raw_line.strip()
    if not line:
        continue
    try:
        req = json.loads(line)
        op = req.get("op", "")
        if op == "to_inchi":
            mol = mol_from_payload(req.get("molblock", ""), req.get("smiles", ""))
            if mol is None:
                resp = {"ok": False, "error": "RDKit could not parse molecular structure"}
            else:
                ic = inchi.MolToInchi(mol)
                if not ic:
                    resp = {"ok": False, "error": "RDKit failed to compute InChI identifier"}
                else:
                    ik = inchi.InchiToInchiKey(ic) or ""
                    resp = {"ok": True, "inchi": ic, "inchikey": ik}
        elif op == "from_inchi":
            ic = (req.get("inchi") or "").strip()
            if not ic.startswith("InChI="):
                resp = {"ok": False, "error": "Input does not start with 'InChI='"}
            else:
                mol = inchi.MolFromInchi(ic, sanitize=True, removeHs=True)
                if mol is None:
                    resp = {"ok": False, "error": f"Invalid InChI identifier: {ic}"}
                else:
                    rdDepictor.Compute2DCoords(mol)
                    mb = Chem.MolToMolBlock(mol)
                    smi = Chem.MolToSmiles(mol)
                    resp = {"ok": True, "molblock": mb, "smiles": smi}
        elif op == "lookup_iupac":
            name = (req.get("name") or "").strip()
            url = (
                "https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/"
                + urllib.parse.quote(name)
                + "/property/IsomericSMILES,CanonicalSMILES,ConnectivitySMILES/JSON"
            )
            req_http = urllib.request.Request(url, headers={"User-Agent": "ChemDraw-RS/1.0"})
            with urllib.request.urlopen(req_http, timeout=2.5) as r:
                data = json.loads(r.read().decode("utf-8"))
                props = data.get("PropertyTable", {}).get("Properties", [])
                if props:
                    p0 = props[0]
                    smi = (
                        p0.get("IsomericSMILES")
                        or p0.get("CanonicalSMILES")
                        or p0.get("ConnectivitySMILES")
                        or ""
                    )
                    resp = {"ok": True, "smiles": smi} if smi else {"ok": False, "error": "No SMILES returned"}
                else:
                    resp = {"ok": False, "error": "Name not found"}
        elif op == "toggle_aromatic":
            resp = handle_toggle_aromatic(req)
        elif op == "validate_structure":
            resp = handle_validate_structure(req)
        elif op == "expand_label":
            resp = handle_expand_label(req)
        elif op == "match_substituent":
            resp = handle_match_substituent(req)
        elif op == "map_reaction_mcs":
            resp = handle_map_reaction_mcs(req)
        elif op == "measure_3d_geometry":
            resp = handle_measure_3d_geometry(req)
        elif op == "depict_2d_coords":
            resp = handle_depict_2d_coords(req)
        else:
            resp = {"ok": False, "error": f"Unknown op: {op}"}
    except Exception as exc:
        resp = {"ok": False, "error": str(exc)}
    sys.stdout.write(json.dumps(resp) + "\n")
    sys.stdout.flush()
"#;

fn to_absolute_path(p: &Path) -> PathBuf {
    if p.is_absolute() {
        p.to_path_buf()
    } else if let Ok(cwd) = std::env::current_dir() {
        cwd.join(p)
    } else {
        p.to_path_buf()
    }
}

/// Locates the embedded Python runtime carrying RDKit across workspace, crate test CWDs, and app bundle roots.
pub fn find_embedded_python_path() -> Option<PathBuf> {
    let candidate_paths = [
        PathBuf::from("embedded_python/bin/python"),
        PathBuf::from("../embedded_python/bin/python"),
        PathBuf::from("../../embedded_python/bin/python"),
        PathBuf::from("embedded_python/python.exe"),
        PathBuf::from("../embedded_python/python.exe"),
        PathBuf::from("../../embedded_python/python.exe"),
    ];

    for p in &candidate_paths {
        if p.exists() {
            return Some(to_absolute_path(p));
        }
    }

    if let Ok(exe_path) = std::env::current_exe()
        && let Some(exe_dir) = exe_path.parent()
    {
        let app_candidates = [
            exe_dir.join("embedded_python/bin/python"),
            exe_dir.join("../Resources/embedded_python/bin/python"),
            exe_dir.join("../../embedded_python/bin/python"),
            exe_dir.join("../../../embedded_python/bin/python"),
            exe_dir.join("../../../../embedded_python/bin/python"),
        ];
        for p in &app_candidates {
            if p.exists() {
                return Some(to_absolute_path(p));
            }
        }
    }

    if let Ok(home) = std::env::var("HOME") {
        let home_path = PathBuf::from(home).join(".chemdraw/embedded_python/bin/python");
        if home_path.exists() {
            return Some(home_path);
        }
    }

    None
}

fn find_site_packages_dir(python_path: &Path) -> Option<PathBuf> {
    if let Some(bin_dir) = python_path.parent()
        && let Some(venv_dir) = bin_dir.parent()
    {
        let lib_dir = venv_dir.join("lib");
        if let Ok(entries) = std::fs::read_dir(&lib_dir) {
            for entry in entries.flatten() {
                let sp = entry.path().join("site-packages");
                if sp.exists() {
                    return Some(sp);
                }
            }
        }
    }

    let fallbacks = [
        PathBuf::from("embedded_python/lib/python3.11/site-packages"),
        PathBuf::from("../embedded_python/lib/python3.11/site-packages"),
        PathBuf::from("../../embedded_python/lib/python3.11/site-packages"),
    ];
    for sp in &fallbacks {
        if sp.exists() {
            return Some(to_absolute_path(sp));
        }
    }
    None
}

fn configure_python_env(cmd: &mut Command, python_path: &Path) {
    cmd.env("PYTHONUNBUFFERED", "1");
    cmd.env_remove("PYTHONHOME");

    if let Some(bin_dir) = python_path.parent()
        && let Some(venv_dir) = bin_dir.parent()
    {
        cmd.env("VIRTUAL_ENV", venv_dir);
        if let Some(sp) = find_site_packages_dir(python_path) {
            let sp_str = sp.to_string_lossy().to_string();
            if let Ok(existing_pp) = std::env::var("PYTHONPATH") {
                cmd.env("PYTHONPATH", format!("{}:{}", sp_str, existing_pp));
            } else {
                cmd.env("PYTHONPATH", sp_str);
            }
        }
        if let Ok(existing_path) = std::env::var("PATH") {
            cmd.env("PATH", format!("{}:{}", bin_dir.display(), existing_path));
        } else {
            cmd.env("PATH", bin_dir);
        }
    }
}

struct RdkitWorker {
    child: Child,
    stdin: ChildStdin,
    stdout: BufReader<ChildStdout>,
}

impl RdkitWorker {
    fn spawn_new() -> Result<Self, String> {
        let python_path = find_embedded_python_path().ok_or_else(|| {
            "Embedded Python runtime with RDKit not found (embedded_python/bin/python)".to_string()
        })?;
        let mut bootstrap = String::new();
        if let Some(sp) = find_site_packages_dir(&python_path) {
            bootstrap.push_str(&format!(
                "import sys\nif r'{}' not in sys.path:\n    sys.path.insert(0, r'{}')\n",
                sp.display(),
                sp.display()
            ));
        }
        bootstrap.push_str(RDKIT_DAEMON_SCRIPT);

        let mut cmd = Command::new(&python_path);
        cmd.arg("-u")
            .arg("-c")
            .arg(&bootstrap)
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::null());
        configure_python_env(&mut cmd, &python_path);

        let mut child = cmd
            .spawn()
            .map_err(|e| format!("Failed to spawn RDKit worker: {}", e))?;
        let stdin = child
            .stdin
            .take()
            .ok_or_else(|| "Failed to attach RDKit worker stdin".to_string())?;
        let stdout = child
            .stdout
            .take()
            .ok_or_else(|| "Failed to attach RDKit worker stdout".to_string())?;

        Ok(Self {
            child,
            stdin,
            stdout: BufReader::new(stdout),
        })
    }

    fn request(&mut self, payload: &serde_json::Value) -> Result<serde_json::Value, String> {
        let mut line = serde_json::to_string(payload).map_err(|e| e.to_string())?;
        line.push('\n');
        self.stdin
            .write_all(line.as_bytes())
            .and_then(|_| self.stdin.flush())
            .map_err(|e| format!("RDKit worker write failed: {}", e))?;

        let mut out = String::new();
        let n = self
            .stdout
            .read_line(&mut out)
            .map_err(|e| format!("RDKit worker read failed: {}", e))?;
        if n == 0 {
            return Err("RDKit worker closed unexpectedly".to_string());
        }
        serde_json::from_str::<serde_json::Value>(out.trim())
            .map_err(|e| format!("Invalid RDKit worker JSON response: {}", e))
    }
}

impl Drop for RdkitWorker {
    fn drop(&mut self) {
        let _ = self.child.kill();
        let _ = self.child.wait();
    }
}

static RDKIT_WORKER: LazyLock<Mutex<Option<RdkitWorker>>> = LazyLock::new(|| Mutex::new(None));

/// Sends a raw JSON request to the persistent RDKit worker daemon, respawning once on pipe failure.
pub fn call_rdkit_raw(payload: serde_json::Value) -> Result<serde_json::Value, String> {
    let mut guard = RDKIT_WORKER.lock().map_err(|e| e.to_string())?;
    if guard.is_none() {
        *guard = Some(RdkitWorker::spawn_new()?);
    }
    let first_try = if let Some(worker) = guard.as_mut() {
        worker.request(&payload)
    } else {
        Err("RDKit worker unavailable".to_string())
    };

    let resp = match first_try {
        Ok(r) => r,
        Err(_) => {
            let mut fresh = RdkitWorker::spawn_new()?;
            let r = fresh.request(&payload)?;
            *guard = Some(fresh);
            r
        }
    };

    let ok = resp.get("ok").and_then(|v| v.as_bool()).unwrap_or(false);
    if !ok {
        let err = resp
            .get("error")
            .and_then(|v| v.as_str())
            .unwrap_or("RDKit operation failed");
        return Err(err.to_string());
    }
    Ok(resp)
}

pub(crate) fn serialize_molecule_payload(mol: &Molecule) -> (serde_json::Value, serde_json::Value) {
    let atoms: Vec<serde_json::Value> = mol
        .atoms
        .iter()
        .map(|a| {
            serde_json::json!({
                "id": a.id,
                "element": a.element,
                "charge": a.charge,
                "isotope": a.isotope,
                "has_radical": a.has_radical,
                "x": a.pos[0],
                "y": a.pos[1],
                "z": a.pos_z,
            })
        })
        .collect();
    let bonds: Vec<serde_json::Value> = mol
        .bonds
        .iter()
        .map(|b| {
            serde_json::json!({
                "id": b.id,
                "source": b.source,
                "target": b.target,
                "bond_type": format!("{:?}", b.bond_type),
            })
        })
        .collect();
    (
        serde_json::Value::Array(atoms),
        serde_json::Value::Array(bonds),
    )
}

pub(crate) fn parse_bond_type_label(label: &str) -> BondType {
    match label {
        "Double" => BondType::Double,
        "Triple" => BondType::Triple,
        "Quadruple" => BondType::Quadruple,
        "Aromatic" => BondType::Aromatic,
        "Wedge" => BondType::Wedge,
        "Hash" => BondType::Hash,
        "Wavy" => BondType::Wavy,
        "Dative" => BondType::Dative,
        "Dotted" => BondType::Dotted,
        _ => BondType::Single,
    }
}

/// Computes official IUPAC InChI (`InChI=1S/...`) and 27-char `InChIKey` via RDKit.
pub fn compute_inchi_and_key(molblock: &str, smiles: &str) -> Result<(String, String), String> {
    let resp = call_rdkit_raw(serde_json::json!({
        "op": "to_inchi",
        "molblock": molblock,
        "smiles": smiles,
    }))?;
    let inchi = resp
        .get("inchi")
        .and_then(|v| v.as_str())
        .unwrap_or_default()
        .to_string();
    let inchikey = resp
        .get("inchikey")
        .and_then(|v| v.as_str())
        .unwrap_or_default()
        .to_string();
    Ok((inchi, inchikey))
}

/// Parses an `InChI=...` identifier via RDKit, generates 2D depiction coordinates, and returns `(V2000 MolBlock, SMILES)`.
pub fn inchi_to_2d_molblock(inchi: &str) -> Result<(String, String), String> {
    let resp = call_rdkit_raw(serde_json::json!({
        "op": "from_inchi",
        "inchi": inchi.trim(),
    }))?;
    let molblock = resp
        .get("molblock")
        .and_then(|v| v.as_str())
        .unwrap_or_default()
        .to_string();
    let smiles = resp
        .get("smiles")
        .and_then(|v| v.as_str())
        .unwrap_or_default()
        .to_string();
    Ok((molblock, smiles))
}

/// Optional online PubChem PUG REST lookup for arbitrary complex IUPAC names not in offline dictionary.
pub fn try_lookup_iupac_smiles(name: &str) -> Option<String> {
    let trimmed = name.trim();
    if trimmed.len() < 2 || trimmed.len() > 160 {
        return None;
    }
    let resp = call_rdkit_raw(serde_json::json!({
        "op": "lookup_iupac",
        "name": trimmed,
    }))
    .ok()?;
    let smi = resp
        .get("smiles")
        .and_then(|v| v.as_str())
        .unwrap_or_default();
    if smi.is_empty() {
        None
    } else {
        Some(smi.to_string())
    }
}

/// Uses RDKit `Chem.Kekulize` / `Chem.SetAromaticity(AROMATICITY_MDL)` to alternate aromatic rings
/// cleanly between conjugated Kekulé single/double bonds and aromatic bonds.
pub fn rdkit_toggle_aromatic(
    mol: &mut Molecule,
    selected_bond_ids: &[usize],
) -> Result<usize, String> {
    let bond_filter: std::collections::HashSet<usize> = selected_bond_ids.iter().copied().collect();
    let has_aromatic = mol
        .bonds
        .iter()
        .filter(|b| bond_filter.is_empty() || bond_filter.contains(&b.id))
        .any(|b| b.bond_type == BondType::Aromatic);
    let target_mode = if has_aromatic { "kekule" } else { "aromatic" };

    let (atoms, bonds) = serialize_molecule_payload(mol);
    let resp = call_rdkit_raw(serde_json::json!({
        "op": "toggle_aromatic",
        "atoms": atoms,
        "bonds": bonds,
        "target_mode": target_mode,
        "selected_bond_ids": selected_bond_ids,
    }))?;

    let mut changed = 0usize;
    if let Some(updates) = resp.get("bond_updates").and_then(|v| v.as_array()) {
        let mut map = std::collections::HashMap::with_capacity(updates.len());
        for item in updates {
            if let (Some(id), Some(bt_str)) = (
                item.get("id").and_then(|v| v.as_u64()),
                item.get("bond_type").and_then(|v| v.as_str()),
            ) {
                map.insert(id as usize, parse_bond_type_label(bt_str));
            }
        }
        for b in &mut mol.bonds {
            if let Some(&next_bt) = map.get(&b.id)
                && b.bond_type != next_bt
            {
                // Preserve stereo wedge/hash on non-aromatic single bonds
                if next_bt == BondType::Single
                    && matches!(
                        b.bond_type,
                        BondType::Wedge | BondType::Hash | BondType::Wavy
                    )
                {
                    continue;
                }
                b.bond_type = next_bt;
                b.order_value = next_bt.order() as f32;
                changed += 1;
            }
        }
    }
    Ok(changed)
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RdkitExpandedAtomSpec {
    pub element: String,
    pub charge: i8,
    pub pos: [f32; 2],
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RdkitExpandedSubgraph {
    pub anchor_atom_id: Option<usize>,
    pub attach_local_idx: usize,
    pub anchor_bond_type: BondType,
    pub atoms: Vec<RdkitExpandedAtomSpec>,
    pub bonds: Vec<(usize, usize, BondType)>,
}

/// Expands a single abbreviated atom (`target_atom_id`) into a full 2D molecular subgraph using
/// RDKit `rdDepictor.GenerateDepictionMatching2DStructure` so the parent core stays locked in place.
pub fn rdkit_expand_functional_group(
    mol: &Molecule,
    target_atom_id: usize,
    group_smiles: &str,
    bond_length_px: f32,
) -> Result<RdkitExpandedSubgraph, String> {
    let (atoms, bonds) = serialize_molecule_payload(mol);
    let resp = call_rdkit_raw(serde_json::json!({
        "op": "expand_label",
        "atoms": atoms,
        "bonds": bonds,
        "target_atom_id": target_atom_id,
        "group_smiles": group_smiles,
        "bond_length_px": bond_length_px,
    }))?;

    let anchor_atom_id = resp
        .get("anchor_atom_id")
        .and_then(|v| v.as_u64())
        .map(|n| n as usize);
    let attach_local_idx = resp
        .get("attach_local_idx")
        .and_then(|v| v.as_u64())
        .unwrap_or(0) as usize;
    let anchor_bond_type = resp
        .get("anchor_bond_type")
        .and_then(|v| v.as_str())
        .map(parse_bond_type_label)
        .unwrap_or(BondType::Single);

    let mut out_atoms = Vec::new();
    if let Some(arr) = resp.get("new_atoms").and_then(|v| v.as_array()) {
        for item in arr {
            let element = item
                .get("element")
                .and_then(|v| v.as_str())
                .unwrap_or("C")
                .to_string();
            let charge = item.get("charge").and_then(|v| v.as_i64()).unwrap_or(0) as i8;
            let x = item.get("x").and_then(|v| v.as_f64()).unwrap_or(0.0) as f32;
            let y = item.get("y").and_then(|v| v.as_f64()).unwrap_or(0.0) as f32;
            out_atoms.push(RdkitExpandedAtomSpec {
                element,
                charge,
                pos: [x, y],
            });
        }
    }

    let mut out_bonds = Vec::new();
    if let Some(arr) = resp.get("new_bonds").and_then(|v| v.as_array()) {
        for item in arr {
            let u = item.get("u").and_then(|v| v.as_u64()).unwrap_or(0) as usize;
            let v = item.get("v").and_then(|v| v.as_u64()).unwrap_or(0) as usize;
            let bt = item
                .get("bond_type")
                .and_then(|v| v.as_str())
                .map(parse_bond_type_label)
                .unwrap_or(BondType::Single);
            if u < out_atoms.len() && v < out_atoms.len() && u != v {
                out_bonds.push((u, v, bt));
            }
        }
    }

    if out_atoms.is_empty() {
        return Err("RDKit returned empty functional group expansion".to_string());
    }

    Ok(RdkitExpandedSubgraph {
        anchor_atom_id,
        attach_local_idx: attach_local_idx.min(out_atoms.len().saturating_sub(1)),
        anchor_bond_type,
        atoms: out_atoms,
        bonds: out_bonds,
    })
}

/// Identifies a cleaved substituent's canonical functional-group abbreviation via RDKit canonical SMILES.
pub fn rdkit_match_substituent_abbreviation(
    sub_mol: &Molecule,
    attach_atom_id: Option<usize>,
    dictionary: &[(String, String)],
) -> Option<String> {
    let (atoms, bonds) = serialize_molecule_payload(sub_mol);
    let dict_json: Vec<serde_json::Value> = dictionary
        .iter()
        .map(|(abbr, smi)| serde_json::json!({ "abbr": abbr, "smiles": smi }))
        .collect();
    let resp = call_rdkit_raw(serde_json::json!({
        "op": "match_substituent",
        "atoms": atoms,
        "bonds": bonds,
        "attach_atom_id": attach_atom_id,
        "dictionary": dict_json,
    }))
    .ok()?;
    let matched = resp
        .get("matched_abbr")
        .and_then(|v| v.as_str())
        .unwrap_or_default()
        .trim();
    if matched.is_empty() {
        None
    } else {
        Some(matched.to_string())
    }
}

/// Computes reaction atom-to-atom mapping using RDKit Maximum Common Substructure (`rdFMCS.FindMCS`).
pub fn rdkit_map_reaction_mcs(
    reactants: &[Molecule],
    products: &[Molecule],
) -> Option<Vec<(usize, usize)>> {
    if reactants.is_empty() || products.is_empty() {
        return None;
    }
    let r_json: Vec<serde_json::Value> = reactants
        .iter()
        .map(|m| {
            let (atoms, bonds) = serialize_molecule_payload(m);
            serde_json::json!({ "atoms": atoms, "bonds": bonds })
        })
        .collect();
    let p_json: Vec<serde_json::Value> = products
        .iter()
        .map(|m| {
            let (atoms, bonds) = serialize_molecule_payload(m);
            serde_json::json!({ "atoms": atoms, "bonds": bonds })
        })
        .collect();
    let resp = call_rdkit_raw(serde_json::json!({
        "op": "map_reaction_mcs",
        "reactants": r_json,
        "products": p_json,
    }))
    .ok()?;
    let arr = resp.get("mappings")?.as_array()?;
    let mut pairs = Vec::with_capacity(arr.len());
    for pair in arr {
        if let Some(items) = pair.as_array()
            && items.len() == 2
            && let (Some(aid), Some(mnum)) = (items[0].as_u64(), items[1].as_u64())
        {
            pairs.push((aid as usize, mnum as usize));
        }
    }
    if pairs.is_empty() { None } else { Some(pairs) }
}

/// Re-layouts a molecule (such as a biopolymer polypeptide or oligonucleotide chain) using RDKit
/// `rdDepictor.Compute2DCoords` with optional horizontal principal-axis alignment.
pub fn rdkit_depict_molecule_2d(
    mol: &mut Molecule,
    bond_length_px: f32,
    align_horizontal: bool,
) -> Result<usize, String> {
    if mol.atoms.is_empty() {
        return Ok(0);
    }
    let (atoms, bonds) = serialize_molecule_payload(mol);
    let resp = call_rdkit_raw(serde_json::json!({
        "op": "depict_2d_coords",
        "atoms": atoms,
        "bonds": bonds,
        "bond_length_px": bond_length_px,
        "align_horizontal": align_horizontal,
    }))?;
    let mut pos_map = std::collections::HashMap::new();
    if let Some(arr) = resp.get("positions").and_then(|v| v.as_array()) {
        for item in arr {
            if let (Some(id), Some(x), Some(y)) = (
                item.get("id").and_then(|v| v.as_u64()),
                item.get("x").and_then(|v| v.as_f64()),
                item.get("y").and_then(|v| v.as_f64()),
            ) {
                pos_map.insert(id as usize, [x as f32, y as f32]);
            }
        }
    }
    let mut changed = 0usize;
    for a in &mut mol.atoms {
        if let Some(&next_pos) = pos_map.get(&a.id) {
            a.pos = next_pos;
            a.pos_z = None;
            changed += 1;
        }
    }
    Ok(changed)
}
