#!/usr/bin/env python3
"""
Packs all ChemDraw native templates from plugin assets into a unified, consolidated JSON.
Strips previewSvg (as Bridge renders SVGs dynamically), normalizes titles, and injects aliases.
"""

import glob
import json
import os
import re
import struct

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
ASSET_DIRS = [
    os.path.join(ROOT_DIR, "ChemDraw-tauri", "plugins", "template_library", "assets", "templates"),
    os.path.join(ROOT_DIR, "ChemDraw-tauri", "plugins", "biodraw", "assets", "templates"),
    os.path.join(ROOT_DIR, "ChemDraw-tauri", "plugins", "accessories", "assets", "templates"),
]

OUT_JSON = os.path.join(ROOT_DIR, "crates", "chemdraw-bridge", "resources", "builtin_templates.json")

CUSTOM_ALIASES = {
    "aromatics/10": ["benzene", "ph", "phenyl"],
    "aromatics/1": ["cyclopropene"],
    "aromatics/2": ["cyclobutadiene"],
    "aromatics/3": ["cyclopentadiene"],
    "aromatics/4": ["fulvene"],
    "aromatics/5": ["tropylium"],
    "aromatics/18": ["naphthalene"],
    "aromatics/21": ["anthracene"],
    "aromatics/22": ["phenanthrene"],
    "aromatics/26": ["pyrene"],
    "aromatics/24": ["chrysene"],
    "aromatics/28": ["coronene"],
    "aromatics/39": ["fullerene_c60", "c60"],
    "bicyclics/1": ["norbornane"],
    "bicyclics/2": ["norbornene"],
    "bicyclics/3": ["norbornadiene"],
    "bicyclics/4": ["cubane"],
    "bicyclics/5": ["adamantane"],
    "bicyclics/6": ["bicyclo_2_2_2_octane"],
    "bicyclics/7": ["bicyclo_3_3_1_nonane"],
    "bicyclics/8": ["decalin"],
    "functional_groups/1": ["phenyl_fg", "ph_fg"],
    "functional_groups/2": ["tertbutyl", "tbu"],
    "functional_groups/3": ["isopropyl", "ipr"],
    "functional_groups/4": ["acetyl", "ac"],
    "functional_groups/5": ["carboxyl", "cooh"],
    "functional_groups/6": ["nitro", "no2"],
    "functional_groups/7": ["amino", "nh2"],
    "functional_groups/8": ["hydroxyl", "oh"],
    "functional_groups/9": ["methoxy", "ome"],
    "functional_groups/10": ["boc"],
    "functional_groups/11": ["fmoc"],
    "functional_groups/12": ["cbz"],
    "functional_groups/13": ["benzyl", "bn"],
    "functional_groups/14": ["tosyl", "ts"],
    "functional_groups/15": ["mesyl", "ms"],
    "functional_groups/16": ["triflyl", "otf"],
    "functional_groups/17": ["tbdms", "tbs"],
    "metallocenes/1": ["ferrocene"],
    "metallocenes/2": ["ruthenocene"],
    "metallocenes/3": ["osmocene"],
    "metallocenes/4": ["nickelocene"],
    "metallocenes/5": ["cobaltocene"],
    "amino_acids/1": ["alanine", "ala"],
    "amino_acids/2": ["arginine", "arg"],
    "amino_acids/3": ["asparagine", "asn"],
    "amino_acids/4": ["aspartic_acid", "asp"],
    "amino_acids/5": ["cysteine", "cys"],
    "amino_acids/6": ["glutamine", "gln"],
    "amino_acids/7": ["glutamic_acid", "glu"],
    "amino_acids/8": ["glycine", "gly"],
    "amino_acids/9": ["histidine", "his"],
    "amino_acids/10": ["isoleucine", "ile"],
    "amino_acids/11": ["leucine", "leu"],
    "amino_acids/12": ["lysine", "lys"],
    "amino_acids/13": ["methionine", "met"],
    "amino_acids/14": ["phenylalanine", "phe"],
    "amino_acids/15": ["proline", "pro"],
    "amino_acids/16": ["serine", "ser"],
    "amino_acids/17": ["threonine", "thr"],
    "amino_acids/18": ["tryptophan", "trp"],
    "amino_acids/19": ["tyrosine", "tyr"],
    "amino_acids/20": ["valine", "val"],
    "supramolecules/1": ["crown_ether_12_crown_4", "12_crown_4"],
    "supramolecules/2": ["crown_ether_15_crown_5", "15_crown_5"],
    "supramolecules/3": ["crown_ether_18_crown_6", "18_crown_6"],
    "supramolecules/4": ["cryptand_222", "cryptand"],
    "supramolecules/8": ["fullerene_c60", "c60"],
    "supramolecules/9": ["fullerene_c70", "c70"],
}

CATEGORY_NAMES = {
    "aromatics": "Aromatics",
    "bicyclics": "Bicyclics",
    "conformers": "Conformers",
    "cp_rings": "Cp Rings",
    "cycloalkanes": "Cycloalkanes",
    "functional_groups": "Functional Groups",
    "hexoses": "Hexoses",
    "metallocenes": "Metallocenes",
    "nanotubes": "Nanotubes",
    "ph_rings": "Ph Rings",
    "polyhedra": "Polyhedra",
    "stereocenters": "Stereocenters",
    "supramolecules": "Supramolecules",
    "advanced_biodraw": "Advanced BioDraw",
    "amino_acid_side_chains": "Amino Acid Side Chains",
    "amino_acids": "Amino Acids",
    "anatomy": "Anatomy",
    "animals": "Animals",
    "bioart": "BioArt",
    "bugs": "Bugs",
    "dna_templates": "DNA Templates",
    "microorganisms": "Microorganisms",
    "organelles": "Organelles",
    "polypeptides": "Polypeptides",
    "rna_templates": "RNA Templates",
    "bio_instruments": "Bio Instruments",
    "clipware_part_1": "Clipware, part 1",
    "clipware_part_2": "Clipware, part 2",
    "shapes": "Shapes",
    "solvents": "Solvents",
}

def clean_title(raw_name, cat, idx):
    if not raw_name:
        return f"{CATEGORY_NAMES.get(cat, cat)} #{idx}"
    raw_bytes = raw_name.encode("latin1", errors="ignore")
    if len(raw_bytes) >= 12 and raw_bytes[0] in [1, 2, 3] and raw_bytes[1] == 0:
        try:
            n_runs, = struct.unpack_from("<H", raw_bytes, 0)
            clean = raw_bytes[2 + n_runs * 10:].decode("utf-8", errors="replace").replace("\r", " ").strip()
            if clean and len(clean) > 0 and not clean.startswith("Chemical Formula"):
                if cat == "cycloalkanes" and clean.isdigit():
                    return f"Cycloalkane ({clean}-Ring)"
                if cat == "hexoses" and clean.startswith("D- "):
                    return clean.replace("D- ", "D-")
                return clean
        except Exception:
            pass
    c = re.sub(r"[\x00-\x1f\x7f]+", " ", raw_name).strip()
    return c if c else f"{CATEGORY_NAMES.get(cat, cat)} #{idx}"

def extract_aliases_from_name(name):
    aliases = []
    # Match english words inside parentheses: e.g. "丙氨酸 (Alanine, Ala, A)" -> ["alanine", "ala", "a"]
    m = re.findall(r"\(([^)]+)\)", name)
    for group in m:
        parts = [p.strip() for p in group.split(",")]
        for p in parts:
            clean_alias = re.sub(r"[^a-zA-Z0-9_\-]+", "_", p.lower()).strip("_")
            if clean_alias and len(clean_alias) > 1 and not clean_alias.isdigit():
                aliases.append(clean_alias)
    return aliases

def main():
    templates = []
    category_set = set()

    for d in ASSET_DIRS:
        if not os.path.isdir(d):
            continue
        for f in sorted(glob.glob(os.path.join(d, "*.json"))):
            cat_slug = os.path.basename(f).replace(".json", "")
            cat_name = CATEGORY_NAMES.get(cat_slug, cat_slug)
            category_set.add(cat_slug)

            with open(f, "r", encoding="utf-8") as fp:
                items = json.load(fp)

            for idx, item in enumerate(items, 1):
                item_id = f"{cat_slug}/{idx}"
                name = clean_title(item.get("name", ""), cat_slug, idx)

                # Collect aliases
                aliases = list(CUSTOM_ALIASES.get(item_id, []))
                for a in extract_aliases_from_name(name):
                    if a not in aliases:
                        aliases.append(a)

                mol = item.get("molecule", {})
                atoms = mol.get("atoms", [])
                bonds = mol.get("bonds", [])
                shapes = mol.get("shapes", [])

                clean_atoms = []
                for a in atoms:
                    ad = {
                        "id": a.get("id", 0),
                        "element": a.get("element", "C"),
                        "pos": a.get("pos", [0.0, 0.0]),
                        "charge": a.get("charge", 0),
                    }
                    if a.get("custom_label"):
                        ad["custom_label"] = a["custom_label"]
                    clean_atoms.append(ad)

                clean_bonds = []
                for b in bonds:
                    clean_bonds.append({
                        "id": b.get("id", 0),
                        "source": b.get("source", 0),
                        "target": b.get("target", 0),
                        "bond_type": b.get("bond_type", "Single"),
                    })

                clean_shapes = []
                for s in shapes:
                    clean_shapes.append({
                        "id": s.get("id", 0),
                        "shape_type": s.get("shape_type", "path"),
                        "start_pos": s.get("start_pos", [-10.0, -10.0]),
                        "end_pos": s.get("end_pos", [10.0, 10.0]),
                        "stroke_color": s.get("stroke_color"),
                        "fill_color": s.get("fill_color"),
                        "line_width": s.get("line_width", 1.0),
                        "svg_path": s.get("svg_path"),
                    })

                entry = {
                    "id": item_id,
                    "name": name,
                    "category": cat_name,
                    "category_slug": cat_slug,
                    "item_index": idx,
                    "aliases": aliases,
                    "molecule": {
                        "atoms": clean_atoms,
                        "bonds": clean_bonds,
                        "shapes": clean_shapes,
                        "color_table": mol.get("color_table", []),
                    }
                }
                templates.append(entry)

    os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)
    with open(OUT_JSON, "w", encoding="utf-8") as fp:
        json.dump(templates, fp, ensure_ascii=False, indent=None)

    sz_kb = os.path.getsize(OUT_JSON) / 1024.0
    print(f"Packaged {len(templates)} templates across {len(category_set)} categories into {OUT_JSON} ({sz_kb:.1f} KB)")

if __name__ == "__main__":
    main()
