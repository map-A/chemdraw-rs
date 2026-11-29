#!/usr/bin/env python3
"""
XCDX Python Ecosystem SDK (Next-Gen Chemical Drawing & Structure Container)
Author: ChemDraw-RS Team

Provides pure Python / zero-external-dependency reading, writing, and inspection of
Next-Gen `.xcdx` scientific package files. Integrates directly with RDKit, Jupyter,
and classical MDL Molfile pipelines.
"""

import sys
import os
import json
import zipfile
import struct
import argparse
from typing import Dict, List, Any, Optional, Tuple

SCHEMA_VERSION = "1.0.0"
GENERATOR = "XCDX Python SDK v1.0.0"

ATOMIC_NUM_TO_SYMBOL = {
    1: "H", 5: "B", 6: "C", 7: "N", 8: "O", 9: "F",
    14: "Si", 15: "P", 16: "S", 17: "Cl", 35: "Br", 53: "I"
}

SYMBOL_TO_ATOMIC_NUM = {v: k for k, v in ATOMIC_NUM_TO_SYMBOL.items()}

BOND_TYPE_MAP = {
    1: "Single",
    2: "Double",
    3: "Triple",
    4: "Wedge",
    5: "Hash",
    6: "Aromatic"
}

BOND_TYPE_REV = {v: k for k, v in BOND_TYPE_MAP.items()}


class XcdxPackage:
    """Represents an in-memory XCDX Package."""

    def __init__(self):
        self.manifest: Dict[str, Any] = {
            "schema_version": SCHEMA_VERSION,
            "generator": GENERATOR,
            "features_used": ["2d_layout", "3d_conformers", "properties_cache"],
            "extra_fields": {}
        }
        self.document: Dict[str, Any] = {
            "title": "ChemDraw-RS Document",
            "preset_name": "ACS1996",
            "atom_font_size": 10.0,
            "bond_length": 50.0,
            "bond_stroke_width": 1.0,
            "view_zoom": 1.0,
            "view_pan": [0.0, 0.0],
            "extra_fields": {}
        }
        self.atoms: List[Dict[str, Any]] = []
        self.bonds: List[Dict[str, Any]] = []
        self.conformers_3d: Optional[List[List[float]]] = None
        self.properties: Optional[Dict[str, Any]] = None
        self.spectra: Dict[str, str] = {}
        self.unrecognized_files: Dict[str, bytes] = {}

    @classmethod
    def load(cls, filepath: str) -> "XcdxPackage":
        """Load an .xcdx package from disk."""
        pkg = cls()
        with zipfile.ZipFile(filepath, "r") as z:
            namelist = z.namelist()

            if "manifest.json" in namelist:
                pkg.manifest = json.loads(z.read("manifest.json").decode("utf-8"))

            if "document.json" in namelist:
                pkg.document = json.loads(z.read("document.json").decode("utf-8"))

            if "chemistry/topology.json" in namelist:
                topo = json.loads(z.read("chemistry/topology.json").decode("utf-8"))
                pkg.atoms = topo.get("atoms", [])
                pkg.bonds = topo.get("bonds", [])
            elif "chemistry/topology.chunk" in namelist:
                raw_chunk = z.read("chemistry/topology.chunk")
                pkg.atoms, pkg.bonds = cls._unpack_chunk(raw_chunk)

            if "chemistry/conformers_3d.bin" in namelist:
                raw_3d = z.read("chemistry/conformers_3d.bin")
                pkg.conformers_3d = cls._unpack_3d_conformers(raw_3d)

            if "analytics/properties.json" in namelist:
                pkg.properties = json.loads(z.read("analytics/properties.json").decode("utf-8"))

            for name in namelist:
                if name.startswith("analytics/") and (name.endswith(".jdx") or name.endswith(".dx")):
                    spec_id = name.split("/", 1)[1]
                    pkg.spectra[spec_id] = z.read(name).decode("utf-8", errors="replace")
                elif name not in [
                    "manifest.json", "document.json", "chemistry/topology.json",
                    "chemistry/topology.chunk", "chemistry/conformers_3d.bin",
                    "analytics/properties.json"
                ]:
                    pkg.unrecognized_files[name] = z.read(name)

        return pkg

    def save(self, filepath: str):
        """Save the package to disk as a standard .xcdx (Zip container)."""
        with zipfile.ZipFile(filepath, "w", compression=zipfile.ZIP_DEFLATED) as z:
            z.writestr("manifest.json", json.dumps(self.manifest, indent=2))
            z.writestr("document.json", json.dumps(self.document, indent=2))

            if len(self.atoms) < 5000:
                topo = {
                    "atoms": self.atoms,
                    "bonds": self.bonds,
                    "next_atom_id": max([a.get("id", 0) for a in self.atoms], default=0) + 1,
                    "next_bond_id": max([b.get("id", 0) for b in self.bonds], default=0) + 1
                }
                z.writestr("chemistry/topology.json", json.dumps(topo, indent=2))
            else:
                chunk_bytes = self._pack_chunk(self.atoms, self.bonds)
                z.writestr("chemistry/topology.chunk", chunk_bytes)

            if self.conformers_3d:
                buf = bytearray()
                for c in self.conformers_3d:
                    buf.extend(struct.pack("<3f", c[0], c[1], c[2]))
                z.writestr("chemistry/conformers_3d.bin", bytes(buf))

            if self.properties:
                z.writestr("analytics/properties.json", json.dumps(self.properties, indent=2))

            for spec_name, content in self.spectra.items():
                z.writestr(f"analytics/{spec_name}", content)

            for name, raw in self.unrecognized_files.items():
                z.writestr(name, raw)

    @staticmethod
    def _unpack_chunk(data: bytes) -> Tuple[List[Dict[str, Any]], List[Dict[str, Any]]]:
        if len(data) < 32 or data[:13] != b"XCDX_CHUNK_V1":
            raise ValueError("Corrupt or invalid topology.chunk header")

        atom_count, bond_count = struct.unpack_from("<II", data, 16)
        atoms = []
        offset = 32

        for _ in range(atom_count):
            atom_id, elem_num, charge, h_byte, flags, x, y = struct.unpack_from("<IBbbBff", data, offset)
            offset += 16
            elem_sym = ATOMIC_NUM_TO_SYMBOL.get(elem_num, "C")
            exp_h = None if h_byte == 0xFF or h_byte == -1 else h_byte
            atoms.append({
                "id": atom_id,
                "element": elem_sym,
                "pos": [round(x, 2), round(y, 2)],
                "charge": charge,
                "explicit_hydrogens": exp_h
            })

        bonds = []
        for _ in range(bond_count):
            bond_id, src, tgt, btype_code, display, _ = struct.unpack_from("<IIIBBH", data, offset)
            offset += 16
            btype = BOND_TYPE_MAP.get(btype_code, "Single")
            bonds.append({
                "id": bond_id,
                "source": src,
                "target": tgt,
                "bond_type": btype
            })

        return atoms, bonds

    @staticmethod
    def _pack_chunk(atoms: List[Dict[str, Any]], bonds: List[Dict[str, Any]]) -> bytes:
        buf = bytearray(b"XCDX_CHUNK_V1\0\0\0")
        buf.extend(struct.pack("<II8x", len(atoms), len(bonds)))

        for a in atoms:
            atom_id = a.get("id", 1)
            elem_str = a.get("element", "C")
            elem_num = SYMBOL_TO_ATOMIC_NUM.get(elem_str, 6)
            charge = a.get("charge", 0)
            h = a.get("explicit_hydrogens")
            h_byte = 0xFF if h is None else int(h)
            pos = a.get("pos", [0.0, 0.0])
            buf.extend(struct.pack("<IBbbBff", atom_id, elem_num, charge, h_byte, 0, pos[0], pos[1]))

        for b in bonds:
            bond_id = b.get("id", 1)
            src = b.get("source", 1)
            tgt = b.get("target", 2)
            btype_str = b.get("bond_type", "Single")
            btype_code = BOND_TYPE_REV.get(btype_str, 1)
            buf.extend(struct.pack("<IIIBBH", bond_id, src, tgt, btype_code, 0, 0))

        return bytes(buf)

    @staticmethod
    def _unpack_3d_conformers(data: bytes) -> List[List[float]]:
        count = len(data) // 12
        coords = []
        for i in range(count):
            x, y, z = struct.unpack_from("<3f", data, i * 12)
            coords.append([round(x, 4), round(y, 4), round(z, 4)])
        return coords

    def to_molfile_v2000(self) -> str:
        """Export package chemistry to standard MDL Molfile V2000."""
        lines = []
        lines.append(self.document.get("title", "Molecule"))
        lines.append(f"  {GENERATOR}")
        lines.append("XCDX export")
        lines.append(f"{len(self.atoms):>3}{len(self.bonds):>3}  0  0  0  0  0  0  0  0999 V2000")

        coords_3d = self.conformers_3d or [[a["pos"][0] * 0.02, a["pos"][1] * 0.02, 0.0] for a in self.atoms]

        for i, a in enumerate(self.atoms):
            elem = a.get("element", "C")
            c = coords_3d[i] if i < len(coords_3d) else [0.0, 0.0, 0.0]
            lines.append(f"{c[0]:>10.4f}{c[1]:>10.4f}{c[2]:>10.4f} {elem:<3} 0  0  0  0  0  0  0  0  0  0  0  0")

        # Map atom ID to 1-based index
        id_to_idx = {a["id"]: idx + 1 for idx, a in enumerate(self.atoms)}
        for b in self.bonds:
            src = id_to_idx.get(b["source"], 1)
            tgt = id_to_idx.get(b["target"], 2)
            btype = b.get("bond_type", "Single")
            order = 1
            stereo = 0
            if btype == "Double":
                order = 2
            elif btype == "Triple":
                order = 3
            elif btype == "Aromatic":
                order = 4
            elif btype == "Wedge":
                stereo = 1
            elif btype == "Hash":
                stereo = 6
            lines.append(f"{src:>3}{tgt:>3}{order:>3}{stereo:>3}  0  0  0")

        lines.append("M  END")
        return "\n".join(lines) + "\n"

    def summary(self) -> str:
        """Return a formatted human-readable summary of the package."""
        lines = [
            "=" * 60,
            f"📦 XCDX Package Summary",
            f"• Schema Version: {self.manifest.get('schema_version', 'N/A')}",
            f"• Generator:      {self.manifest.get('generator', 'N/A')}",
            f"• Document Title: {self.document.get('title', 'N/A')}",
            f"• Total Atoms:    {len(self.atoms):,}",
            f"• Total Bonds:    {len(self.bonds):,}",
            f"• 3D Conformers:  {'Available (' + str(len(self.conformers_3d)) + ' points)' if self.conformers_3d else 'None'}",
            f"• NMR Spectra:    {list(self.spectra.keys()) if self.spectra else 'None'}",
            f"• Unknown Passthrough: {list(self.unrecognized_files.keys()) if self.unrecognized_files else 'None'}",
            "=" * 60,
        ]
        return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description="XCDX Python Ecosystem CLI & SDK")
    parser.add_argument("file", help="Path to .xcdx package")
    parser.add_argument("--info", action="store_true", help="Print package inspection summary")
    parser.add_argument("--export-mol", help="Export to MDL Molfile V2000")

    args = parser.parse_args()

    if not os.path.exists(args.file):
        print(f"Error: File '{args.file}' not found", file=sys.stderr)
        sys.exit(1)

    try:
        pkg = XcdxPackage.load(args.file)
        if args.info or not args.export_mol:
            print(pkg.summary())
        if args.export_mol:
            mol_text = pkg.to_molfile_v2000()
            with open(args.export_mol, "w", encoding="utf-8") as f:
                f.write(mol_text)
            print(f"✅ Successfully exported Molfile to: {args.export_mol}")
    except Exception as e:
        print(f"Error reading package: {e}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
