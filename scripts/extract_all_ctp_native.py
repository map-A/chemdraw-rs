#!/usr/bin/env python3
"""
Comprehensive ChemDraw CTP Template Extractor.
Reverse-engineers ChemDraw binary template files (VjCD0100 CDX format) into full-fidelity,
authentic-color vector and chemical template libraries for ChemDraw-rs.
"""

import glob
import json
import math
import os
import re
import struct

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
ASSETS_DIR = os.path.join(ROOT_DIR, "assets", "templates")

PERIODIC_TABLE = {
    1: "H", 2: "He", 3: "Li", 4: "Be", 5: "B", 6: "C", 7: "N", 8: "O", 9: "F", 10: "Ne",
    11: "Na", 12: "Mg", 13: "Al", 14: "Si", 15: "P", 16: "S", 17: "Cl", 18: "Ar", 19: "K", 20: "Ca",
    21: "Sc", 22: "Ti", 23: "V", 24: "Cr", 25: "Mn", 26: "Fe", 27: "Co", 28: "Ni", 29: "Cu", 30: "Zn",
    31: "Ga", 32: "Ge", 33: "As", 34: "Se", 35: "Br", 36: "Kr", 37: "Rb", 38: "Sr", 46: "Pd", 47: "Ag",
    48: "Cd", 50: "Sn", 51: "Sb", 52: "Te", 53: "I", 54: "Xe", 78: "Pt", 79: "Au", 80: "Hg"
}

# 0x0080 is Aromatic bond (Order 1.5, delocalized), NOT Wavy
BOND_ORDERS = {
    1: "Single", 2: "Double", 3: "Triple", 4: "Quadruple",
    0x20: "Double", 0x04: "Wedge", 0x08: "Hash", 0x10: "HollowWedge", 0x40: "Dative", 0x80: "Aromatic"
}

CATEGORY_MAP = {
    "Advanced BioDraw": ("biodraw", "advanced_biodraw.json"),
    "Amino Acid Side Chains": ("biodraw", "amino_acid_side_chains.json"),
    "Amino Acids": ("biodraw", "amino_acids.json"),
    "Anatomy": ("biodraw", "anatomy.json"),
    "Animals": ("biodraw", "animals.json"),
    "Aromatics": ("template_library", "aromatics.json"),
    "Bicyclics": ("template_library", "bicyclics.json"),
    "Bio Instruments": ("accessories", "bio_instruments.json"),
    "BioArt": ("biodraw", "bioart.json"),
    "Bugs": ("biodraw", "bugs.json"),
    "Clipware, part 1": ("accessories", "clipware_part_1.json"),
    "Clipware, part 2": ("accessories", "clipware_part_2.json"),
    "Conformers": ("template_library", "conformers.json"),
    "Cp Rings": ("template_library", "cp_rings.json"),
    "Cycloalkanes": ("template_library", "cycloalkanes.json"),
    "DNA Templates": ("biodraw", "dna_templates.json"),
    "Functional Groups": ("template_library", "functional_groups.json"),
    "Hexoses": ("template_library", "hexoses.json"),
    "Metallocenes": ("template_library", "metallocenes.json"),
    "Microorganisms": ("biodraw", "microorganisms.json"),
    "Nanotubes": ("template_library", "nanotubes.json"),
    "Organelles": ("biodraw", "organelles.json"),
    "Ph Rings": ("template_library", "ph_rings.json"),
    "Polyhedra": ("template_library", "polyhedra.json"),
    "Polypeptides": ("biodraw", "polypeptides.json"),
    "RNA Templates": ("biodraw", "rna_templates.json"),
    "Shapes": ("accessories", "shapes.json"),
    "Stereocenters": ("template_library", "stereocenters.json"),
    "Supramolecules": ("template_library", "supramolecules.json"),
}

DEST_DIRS = {
    "biodraw": os.path.join(ROOT_DIR, "ChemDraw-tauri", "plugins", "biodraw", "assets", "templates"),
    "template_library": os.path.join(ROOT_DIR, "ChemDraw-tauri", "plugins", "template_library", "assets", "templates"),
    "accessories": os.path.join(ROOT_DIR, "ChemDraw-tauri", "plugins", "accessories", "assets", "templates"),
}

def darken_color(hex_c, factor=0.72):
    if not hex_c or not hex_c.startswith("#") or len(hex_c) < 7:
        return "#0f172a"
    try:
        r = int(hex_c[1:3], 16)
        g = int(hex_c[3:5], 16)
        b = int(hex_c[5:7], 16)
        return f"#{int(r * factor):02x}{int(g * factor):02x}{int(b * factor):02x}"
    except Exception:
        return "#0f172a"

CHEM_ELEMENT_MAP = {
    "O": "O", "OH": "O", "OMe": "O", "OEt": "O", "OtBu": "O", "OBn": "O", "OAc": "O", "O-": "O",
    "N": "N", "NH": "N", "NH2": "N", "N+": "N", "N-": "N", "NO2": "N", "N3": "N", "NMe2": "N", "NEt2": "N",
    "S": "S", "SH": "S", "SO3H": "S", "SO2": "S", "S-": "S", "SMe": "S",
    "P": "P", "PH": "P", "PH2": "P", "PO4": "P", "PO3": "P", "PPh3": "P",
    "F": "F", "Cl": "Cl", "Br": "Br", "I": "I",
    "B": "B", "B(OH)2": "B", "BF3": "B",
    "Si": "Si", "SiMe3": "Si", "TMS": "Si", "TBDMS": "Si", "TBS": "Si",
    "Se": "Se", "Te": "Te",
    "C": "C", "CH": "C", "CH2": "C", "CH3": "C", "CHO": "C", "COOH": "C", "CO2H": "C", "COOMe": "C", "COOEt": "C", "CONH2": "C", "CN": "C", "CF3": "C", "Ac": "C", "Bn": "C", "Bz": "C", "Ph": "C", "Me": "C", "Et": "C", "iPr": "C", "tBu": "C", "Pr": "C", "Bu": "C"
}

def resolve_elem(txt):
    if not txt:
        return "C"
    clean = txt.replace("¥", "").strip()
    if clean in CHEM_ELEMENT_MAP:
        return CHEM_ELEMENT_MAP[clean]
    m = re.match(r"^([A-Z][a-z]?)", clean)
    if m:
        sym = m.group(1)
        if sym in ["O", "N", "S", "P", "F", "Cl", "Br", "I", "B", "Si", "Se"]:
            return sym
    return "C"

def decode_cdx_str(val):
    if not val or len(val) < 2:
        return ""
    try:
        num_styles, = struct.unpack_from("<H", val, 0)
        text_start = 2 + num_styles * 10
        if text_start > len(val):
            return ""
        return val[text_start:].decode("latin1", errors="replace").replace("\r", " ").replace("\n", " ").strip()
    except Exception:
        return ""

def parse_ctp_file(file_path):
    with open(file_path, "rb") as f:
        buf = f.read()

    # 1. Extract ColorTable (0x0300)
    pos = 28
    color_table = ["#ffffff", "#000000", "#ff0000", "#ffff00", "#00ff00", "#00ffff", "#0000ff", "#ff00ff"]
    while pos < len(buf) - 4:
        tag, = struct.unpack_from("<H", buf, pos)
        pos += 2
        if tag == 0:
            continue
        if tag & 0x8000:
            pos += 4
        else:
            vlen, = struct.unpack_from("<H", buf, pos)
            pos += 2
            if vlen == 0xFFFF:
                vlen, = struct.unpack_from("<I", buf, pos)
                pos += 4
            if tag == 0x0300:
                val = buf[pos:pos+vlen]
                if len(val) >= 2:
                    count, = struct.unpack_from("<H", val, 0)
                    custom_table = []
                    for i in range(count):
                        if 2 + i * 6 + 6 <= len(val):
                            r, g, b = struct.unpack_from("<HHH", val, 2 + i * 6)
                            custom_table.append(f"#{r >> 8:02x}{g >> 8:02x}{b >> 8:02x}")
                    if custom_table:
                        color_table = custom_table
                break
            pos += vlen

    # 2. Extract Pages & Figures
    offset = 28
    stack = []
    pages = []
    curr_page = None
    curr_curve = None
    curr_graphic = None
    curr_arrow = None
    curr_node = None
    curr_bond = None

    while offset < len(buf):
        if offset + 2 > len(buf):
            break
        tag, = struct.unpack_from("<H", buf, offset)
        offset += 2
        if tag == 0:
            if stack:
                closed = stack.pop()
                tag_name = closed[0]
                if tag_name == "0x8001" and curr_page:
                    pages.append(curr_page)
                    curr_page = None
                elif tag_name == "0x8008" and curr_curve:
                    if curr_page:
                        curr_page["curves"].append(curr_curve)
                    curr_curve = None
                elif tag_name == "0x8007" and curr_graphic:
                    if curr_page:
                        curr_page["graphics"].append(curr_graphic)
                    curr_graphic = None
                elif tag_name == "0x8021" and curr_arrow:
                    if curr_page:
                        curr_page["arrows"].append(curr_arrow)
                    curr_arrow = None
                elif tag_name == "0x8004" and curr_node:
                    if curr_page:
                        curr_page["atoms"].append(curr_node)
                    curr_node = None
                elif tag_name == "0x8005" and curr_bond:
                    if curr_page:
                        curr_page["bonds"].append(curr_bond)
                    curr_bond = None
            continue

        if tag & 0x8000:
            obj_id, = struct.unpack_from("<I", buf, offset)
            offset += 4
            stack.append((hex(tag), obj_id))
            if tag == 0x8001: # Page
                curr_page = {
                    "id": obj_id,
                    "name": "",
                    "atoms": [],
                    "bonds": [],
                    "curves": [],
                    "graphics": [],
                    "arrows": [],
                    "texts": []
                }
            elif tag == 0x8008: # Curve
                curr_curve = {
                    "id": obj_id,
                    "color": 1,
                    "fill": 0,
                    "closed": False,
                    "pts": []
                }
            elif tag == 0x8007: # Graphic
                curr_graphic = {
                    "id": obj_id,
                    "type": 0,
                    "color": 1,
                    "fill": 0,
                    "oval_type": 0,
                    "bbox": None,
                    "p1": None,
                    "p2": None,
                    "center3d": None,
                    "major3d": None,
                    "minor3d": None,
                }
            elif tag == 0x8021: # CDXArrow
                curr_arrow = {
                    "id": obj_id,
                    "color": 1,
                    "fill": 0,
                    "arrowhead": 1,
                    "p1": None,
                    "p2": None,
                    "head_size": 1000,
                    "head_width": 250,
                }
            elif tag == 0x8004: # Node
                curr_node = {
                    "id": obj_id,
                    "pos": [0.0, 0.0],
                    "element": "C",
                    "charge": 0,
                    "custom_label": None
                }
            elif tag == 0x8005: # Bond
                curr_bond = {
                    "id": obj_id,
                    "source": -1,
                    "target": -1,
                    "bond_type": "Single"
                }
        else:
            vlen, = struct.unpack_from("<H", buf, offset)
            offset += 2
            if vlen == 0xFFFF:
                vlen, = struct.unpack_from("<I", buf, offset)
                offset += 4
            val = buf[offset:offset+vlen]
            offset += vlen
            top = stack[-1][0] if stack else None

            if curr_curve and top == "0x8008":
                # 0x0301 is INT16 in CDX
                if tag == 0x0301 and len(val) >= 2:
                    curr_curve["color"], = struct.unpack_from("<H", val, 0)
                # 0x0a37 is CDXFillType
                elif tag == 0x0a37 and len(val) >= 2:
                    curr_curve["fill"], = struct.unpack_from("<H", val, 0)
                # 0x0a2f is CDXArrowheadType
                elif tag == 0x0a2f and len(val) >= 2:
                    curr_curve["arrowhead"], = struct.unpack_from("<H", val, 0)
                elif tag == 0x0a39:
                    curr_curve["closed"] = True
                elif tag == 0x0a23 and len(val) >= 2:
                    cnt, = struct.unpack_from("<H", val, 0)
                    for i in range(cnt):
                        if 2 + i * 8 + 8 <= len(val):
                            y, x = struct.unpack_from("<ii", val, 2 + i * 8)
                            curr_curve["pts"].append((round(x / 65536.0, 2), round(y / 65536.0, 2)))

            elif curr_graphic and top == "0x8007":
                if tag == 0x0a00 and len(val) >= 2:
                    curr_graphic["type"], = struct.unpack_from("<H", val, 0)
                elif tag == 0x0301 and len(val) >= 2:
                    curr_graphic["color"], = struct.unpack_from("<H", val, 0)
                elif tag == 0x0a37 and len(val) >= 2:
                    curr_graphic["fill"], = struct.unpack_from("<H", val, 0)
                elif tag == 0x0a04 and len(val) >= 2:
                    curr_graphic["oval_type"], = struct.unpack_from("<H", val, 0)
                elif tag == 0x0204 and len(val) >= 16:
                    t, l, b, r = struct.unpack_from("<iiii", val, 0)
                    curr_graphic["bbox"] = [
                        round(l / 65536.0, 2),
                        round(t / 65536.0, 2),
                        round(r / 65536.0, 2),
                        round(b / 65536.0, 2)
                    ]
                elif tag == 0x0207 and len(val) >= 8:
                    y, x = struct.unpack_from("<ii", val, 0)
                    curr_graphic["p1"] = (round(x / 65536.0, 2), round(y / 65536.0, 2))
                elif tag == 0x0208 and len(val) >= 8:
                    y, x = struct.unpack_from("<ii", val, 0)
                    curr_graphic["p2"] = (round(x / 65536.0, 2), round(y / 65536.0, 2))
                elif tag == 0x020d and len(val) >= 12:
                    x, y, z = struct.unpack_from("<iii", val, 0)
                    curr_graphic["center3d"] = (round(x / 65536.0, 2), round(y / 65536.0, 2))
                elif tag == 0x020e and len(val) >= 12:
                    x, y, z = struct.unpack_from("<iii", val, 0)
                    curr_graphic["major3d"] = (round(x / 65536.0, 2), round(y / 65536.0, 2))
                elif tag == 0x020f and len(val) >= 12:
                    x, y, z = struct.unpack_from("<iii", val, 0)
                    curr_graphic["minor3d"] = (round(x / 65536.0, 2), round(y / 65536.0, 2))

            elif curr_arrow and top == "0x8021":
                if tag == 0x0301 and len(val) >= 2:
                    curr_arrow["color"], = struct.unpack_from("<H", val, 0)
                elif tag == 0x0a37 and len(val) >= 2:
                    curr_arrow["fill"], = struct.unpack_from("<H", val, 0)
                elif tag == 0x0a2f and len(val) >= 2:
                    curr_arrow["arrowhead"], = struct.unpack_from("<H", val, 0)
                elif tag == 0x0a20 and len(val) >= 2:
                    curr_arrow["head_size"], = struct.unpack_from("<H", val, 0)
                elif tag == 0x0a31 and len(val) >= 2:
                    curr_arrow["head_width"], = struct.unpack_from("<H", val, 0)
                elif tag == 0x0207 and len(val) >= 8:
                    y, x = struct.unpack_from("<ii", val, 0)
                    curr_arrow["p1"] = (round(x / 65536.0, 2), round(y / 65536.0, 2))
                elif tag == 0x0208 and len(val) >= 8:
                    y, x = struct.unpack_from("<ii", val, 0)
                    curr_arrow["p2"] = (round(x / 65536.0, 2), round(y / 65536.0, 2))
                elif tag == 0x0204 and len(val) >= 16:
                    t, l, b, r = struct.unpack_from("<iiii", val, 0)
                    curr_arrow["bbox"] = [
                        round(l / 65536.0, 2),
                        round(t / 65536.0, 2),
                        round(r / 65536.0, 2),
                        round(b / 65536.0, 2)
                    ]

            elif curr_node and top == "0x8004":
                if tag == 0x0200 and len(val) >= 8:
                    y, x = struct.unpack_from("<ii", val, 0)
                    curr_node["pos"] = [round(x / 65536.0, 2), round(y / 65536.0, 2)]
                elif tag == 0x0402 and len(val) >= 2:
                    enum, = struct.unpack_from("<H", val, 0)
                    curr_node["element"] = PERIODIC_TABLE.get(enum, "C")
                elif tag == 0x0421 and len(val) >= 1:
                    curr_node["charge"] = struct.unpack_from("<b", val, 0)[0]

            elif curr_bond and top == "0x8005":
                if tag == 0x0604 and len(val) >= 4:
                    curr_bond["source"], = struct.unpack_from("<I", val, 0)
                elif tag == 0x0605 and len(val) >= 4:
                    curr_bond["target"], = struct.unpack_from("<I", val, 0)
                elif tag == 0x0600 and len(val) >= 2:
                    order, = struct.unpack_from("<H", val, 0)
                    curr_bond["bond_type"] = BOND_ORDERS.get(order, "Single")
                elif tag == 0x0601 and len(val) >= 2:
                    disp, = struct.unpack_from("<H", val, 0)
                    if disp in BOND_ORDERS:
                        curr_bond["bond_type"] = BOND_ORDERS[disp]

            elif curr_page and top == "0x802b":
                if tag == 0x1501:
                    try:
                        n_str = val.decode("latin1", errors="ignore").replace("\x00", "").strip()
                        if n_str and not curr_page["name"]:
                            curr_page["name"] = n_str
                    except Exception:
                        pass

            elif top == "0x8006" and tag == 0x0700:
                txt = decode_cdx_str(val)
                parent = stack[-2][0] if len(stack) >= 2 else None
                if parent == "0x8004" and curr_node:
                    if txt == "¥":
                        curr_node["custom_label"] = "R"
                        curr_node["element"] = "C"
                    elif txt:
                        curr_node["custom_label"] = txt
                        curr_node["element"] = resolve_elem(txt)
                        if "+" in txt and curr_node["charge"] == 0:
                            curr_node["charge"] = 1
                        elif "-" in txt and curr_node["charge"] == 0:
                            curr_node["charge"] = -1
                elif curr_page:
                    if txt:
                        curr_page["texts"].append(txt)
                        if not curr_page["name"] and not txt.startswith("Chemical Formula") and not txt.startswith("Molecular Weight"):
                            curr_page["name"] = txt

    return pages, color_table

def build_template_entry(page, idx, category_name, color_table):
    if page.get("is_header"):
        return None
    curves = page.get("curves", [])
    graphics = page.get("graphics", [])
    arrows = page.get("arrows", [])
    atoms = page.get("atoms", [])
    bonds = page.get("bonds", [])

    raw_name = page.get("name", "").strip()
    name = raw_name if (raw_name and len(raw_name) > 1 and not raw_name.startswith("Chemical Formula")) else f"{category_name} #{idx}"

    has_atoms = len(atoms) > 0
    has_vectors = len(curves) > 0 or len(graphics) > 0 or len(arrows) > 0

    if not has_atoms and not has_vectors:
        return None

    all_x = []
    all_y = []

    for a in atoms:
        all_x.append(a["pos"][0])
        all_y.append(a["pos"][1])

    for c in curves:
        for x, y in c["pts"]:
            all_x.append(x)
            all_y.append(y)

    for g in graphics:
        gtype = g.get("type", 0)
        if gtype in (4, 5) and g.get("center3d") and g.get("major3d"):
            cx, cy = g["center3d"]
            mx, my = g["major3d"]
            nx, ny = g.get("minor3d") or (cx, cy)
            Mx, My = mx - cx, my - cy
            Nx, Ny = nx - cx, ny - cy
            if abs(Nx) < 1e-4 and abs(Ny) < 1e-4:
                Nx, Ny = -My * 0.5, Mx * 0.5
            rx_ext = math.sqrt(Mx * Mx + Nx * Nx)
            ry_ext = math.sqrt(My * My + Ny * Ny)
            all_x.extend([cx - rx_ext, cx + rx_ext])
            all_y.extend([cy - ry_ext, cy + ry_ext])
        else:
            if g.get("bbox"):
                l, t, r, b = g["bbox"]
                all_x.extend([l, r])
                all_y.extend([t, b])
            if g.get("p1"):
                all_x.append(g["p1"][0])
                all_y.append(g["p1"][1])
            if g.get("p2"):
                all_x.append(g["p2"][0])
                all_y.append(g["p2"][1])

    for arr in arrows:
        p1 = arr.get("p1")
        p2 = arr.get("p2")
        if p1 and p2:
            all_x.extend([p1[0], p2[0]])
            all_y.extend([p1[1], p2[1]])
        elif arr.get("bbox"):
            l, t, r, b = arr["bbox"]
            all_x.extend([l, r])
            all_y.extend([t, b])

    if not all_x or not all_y:
        return None

    fig_min_x, fig_max_x = min(all_x), max(all_x)
    fig_min_y, fig_max_y = min(all_y), max(all_y)
    fig_w = max(fig_max_x - fig_min_x, 1.0)
    fig_h = max(fig_max_y - fig_min_y, 1.0)
    fig_cx = (fig_min_x + fig_max_x) / 2.0
    fig_cy = (fig_min_y + fig_max_y) / 2.0

    def resolve_color(c_idx, default="#000000"):
        if c_idx is not None and c_idx < len(color_table):
            return color_table[c_idx]
        if c_idx is not None and len(color_table) > 0:
            return color_table[c_idx % len(color_table)]
        return default

    # 1. Normalize chemical atoms and bonds
    norm_atoms = []
    norm_bonds = []
    if has_atoms:
        valid_ids = {a["id"] for a in atoms}
        norm_bonds = [b for b in bonds if b["source"] in valid_ids and b["target"] in valid_ids]
        for a in atoms:
            atom_entry = {
                "id": a["id"],
                "element": a.get("element", "C"),
                "pos": [round(a["pos"][0] - fig_cx, 2), round(a["pos"][1] - fig_cy, 2)],
                "charge": a.get("charge", 0)
            }
            if a.get("custom_label"):
                atom_entry["custom_label"] = a["custom_label"]
            norm_atoms.append(atom_entry)

    # 2. Extract drawing shapes
    shapes = []
    svg_elements = []
    shape_id = 1

    # Render chemical bonds and heteroatoms/labels into svg_elements
    if has_atoms:
        atom_map = {a["id"]: a for a in norm_atoms}
        for b in norm_bonds:
            a1 = atom_map.get(b["source"])
            a2 = atom_map.get(b["target"])
            if a1 and a2:
                x1 = a1["pos"][0] - (fig_min_x - fig_cx)
                y1 = a1["pos"][1] - (fig_min_y - fig_cy)
                x2 = a2["pos"][0] - (fig_min_x - fig_cx)
                y2 = a2["pos"][1] - (fig_min_y - fig_cy)
                border = b.get("bond_type", "Single")
                if border in ("Double", "Aromatic"):
                    dx = x2 - x1
                    dy = y2 - y1
                    dist = max((dx*dx + dy*dy)**0.5, 0.001)
                    ox = -dy / dist * 1.5
                    oy = dx / dist * 1.5
                    if border == "Aromatic":
                        svg_elements.append(f'<line x1="{x1+ox:.2f}" y1="{y1+oy:.2f}" x2="{x2+ox:.2f}" y2="{y2+oy:.2f}" stroke="#0f172a" stroke-width="1.3" stroke-linecap="round"/>')
                        svg_elements.append(f'<line x1="{x1-ox:.2f}" y1="{y1-oy:.2f}" x2="{x2-ox:.2f}" y2="{y2-oy:.2f}" stroke="#0f172a" stroke-width="1.3" stroke-dasharray="3,2" stroke-linecap="round"/>')
                    else:
                        svg_elements.append(f'<line x1="{x1+ox:.2f}" y1="{y1+oy:.2f}" x2="{x2+ox:.2f}" y2="{y2+oy:.2f}" stroke="#0f172a" stroke-width="1.3" stroke-linecap="round"/>')
                        svg_elements.append(f'<line x1="{x1-ox:.2f}" y1="{y1-oy:.2f}" x2="{x2-ox:.2f}" y2="{y2-oy:.2f}" stroke="#0f172a" stroke-width="1.3" stroke-linecap="round"/>')
                elif border in ["Wedge", "Bold"]:
                    dx = x2 - x1
                    dy = y2 - y1
                    dist = max((dx*dx + dy*dy)**0.5, 0.001)
                    ox = -dy / dist * 2.6
                    oy = dx / dist * 2.6
                    svg_elements.append(f'<polygon points="{x1:.2f},{y1:.2f} {x2+ox:.2f},{y2+oy:.2f} {x2-ox:.2f},{y2-oy:.2f}" fill="#0f172a"/>')
                elif border == "Triple":
                    dx = x2 - x1
                    dy = y2 - y1
                    dist = max((dx*dx + dy*dy)**0.5, 0.001)
                    ox = -dy / dist * 2.0
                    oy = dx / dist * 2.0
                    svg_elements.append(f'<line x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}" stroke="#0f172a" stroke-width="1.3" stroke-linecap="round"/>')
                    svg_elements.append(f'<line x1="{x1+ox:.2f}" y1="{y1+oy:.2f}" x2="{x2+ox:.2f}" y2="{y2+oy:.2f}" stroke="#0f172a" stroke-width="1.3" stroke-linecap="round"/>')
                    svg_elements.append(f'<line x1="{x1-ox:.2f}" y1="{y1-oy:.2f}" x2="{x2-ox:.2f}" y2="{y2-oy:.2f}" stroke="#0f172a" stroke-width="1.3" stroke-linecap="round"/>')
                else:
                    svg_elements.append(f'<line x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}" stroke="#0f172a" stroke-width="1.3" stroke-linecap="round"/>')

        for a in norm_atoms:
            lbl = a.get("custom_label") or a.get("element", "C")
            if lbl != "C":
                x = a["pos"][0] - (fig_min_x - fig_cx)
                y = a["pos"][1] - (fig_min_y - fig_cy)
                elem = a.get("element", "C")
                color = "#ef4444" if elem == "O" else ("#3b82f6" if elem == "N" else ("#eab308" if elem == "S" else ("#10b981" if elem in ["F","Cl"] else ("#f97316" if elem == "P" else "#0f172a"))))
                pill_w = max(10.0, len(lbl) * 5.8 + 4.0)
                pill_h = 10.5
                svg_elements.append(f'<rect x="{x - pill_w/2:.2f}" y="{y - pill_h/2:.2f}" width="{pill_w:.2f}" height="{pill_h:.2f}" rx="2" fill="#ffffff" opacity="0.95"/>')
                svg_elements.append(f'<text x="{x:.2f}" y="{y+3.2:.2f}" fill="{color}" font-size="9" font-family="Arial,sans-serif" font-weight="bold" text-anchor="middle">{lbl}</text>')

    # Convert Curves with ChemDraw CDSpline::CompSplinePts starting from points[1]
    for c in curves:
        pts = c["pts"]
        if len(pts) < 2:
            continue

        is_closed = c.get("closed", False)
        fill_val = c.get("fill", 0)
        # CDXFillType: bit 1 (0x2) is Solid, bit 2 (0x4) is Shaded; 0x1 is None
        is_filled = (fill_val & 2 != 0) or (fill_val & 4 != 0)
        col = resolve_color(c.get("color"), "#000000")
        if is_filled:
            fill_c = col
            stroke_c = darken_color(col, 0.72)
        else:
            fill_c = "none"
            stroke_c = col if col != "#ffffff" else "#0f172a"

        # Determine spline points according to ChemDraw CDSpline::CompSplinePts
        seg_cmds = []
        if len(pts) >= 4:
            start_pt = pts[1]
            k = (len(pts) // 3) if is_closed else max(1, (len(pts) // 3) - 1)
            curr_p = start_pt
            all_curve_pts = [start_pt]
            for s in range(k):
                idx_cp1 = 3 * s + 2
                idx_cp2 = 3 * s + 3
                idx_end = 3 * s + 4
                cp1 = pts[idx_cp1] if idx_cp1 < len(pts) else curr_p
                cp2 = pts[idx_cp2] if idx_cp2 < len(pts) else curr_p
                if is_closed and s == k - 1:
                    p_end = start_pt
                else:
                    p_end = pts[idx_end] if idx_end < len(pts) else curr_p
                all_curve_pts.extend([cp1, cp2, p_end])
                seg_cmds.append((cp1, cp2, p_end))
                curr_p = p_end
        elif len(pts) == 3:
            # 3 points: Quadratic curve P0, P1, P2 converted to Cubic Bezier
            p0 = pts[0]
            p1 = pts[1]
            p2 = pts[2]
            start_pt = p0
            p_end = p2
            cp1 = (p0[0] + 2.0 / 3.0 * (p1[0] - p0[0]), p0[1] + 2.0 / 3.0 * (p1[1] - p0[1]))
            cp2 = (p2[0] + 2.0 / 3.0 * (p1[0] - p2[0]), p2[1] + 2.0 / 3.0 * (p1[1] - p2[1]))
            all_curve_pts = [p0, cp1, cp2, p2]
            seg_cmds.append((cp1, cp2, p2))
        else:
            start_pt = pts[0]
            p_end = pts[-1]
            all_curve_pts = [start_pt, p_end]

        xs = [pt[0] for pt in all_curve_pts]
        ys = [pt[1] for pt in all_curve_pts]
        s_min_x, s_max_x = min(xs), max(xs)
        s_min_y, s_max_y = min(ys), max(ys)

        local_d = f"M {start_pt[0] - s_min_x:.2f} {start_pt[1] - s_min_y:.2f}"
        fig_d = f"M {start_pt[0] - fig_min_x:.2f} {start_pt[1] - fig_min_y:.2f}"

        if seg_cmds:
            for cp1, cp2, p_end in seg_cmds:
                local_d += f" C {cp1[0]-s_min_x:.2f} {cp1[1]-s_min_y:.2f}, {cp2[0]-s_min_x:.2f} {cp2[1]-s_min_y:.2f}, {p_end[0]-s_min_x:.2f} {p_end[1]-s_min_y:.2f}"
                fig_d += f" C {cp1[0]-fig_min_x:.2f} {cp1[1]-fig_min_y:.2f}, {cp2[0]-fig_min_x:.2f} {cp2[1]-fig_min_y:.2f}, {p_end[0]-fig_min_x:.2f} {p_end[1]-fig_min_y:.2f}"
        else:
            local_d += f" L {p_end[0]-s_min_x:.2f} {p_end[1]-s_min_y:.2f}"
            fig_d += f" L {p_end[0]-fig_min_x:.2f} {p_end[1]-fig_min_y:.2f}"

        if is_closed or is_filled:
            local_d += " Z"
            fig_d += " Z"

        shapes.append({
            "id": shape_id,
            "shape_type": "path",
            "start_pos": [round(s_min_x - fig_cx, 2), round(s_min_y - fig_cy, 2)],
            "end_pos": [round(s_max_x - fig_cx, 2), round(s_max_y - fig_cy, 2)],
            "stroke_color": stroke_c,
            "fill_color": fill_c,
            "line_width": 0.8,
            "svg_path": local_d
        })
        shape_id += 1
        svg_elements.append(f'<path d="{fig_d}" fill="{fill_c}" stroke="{stroke_c}" stroke-width="0.8" stroke-linejoin="round"/>')

    # Convert Graphics (Line, Rectangle, Oval)
    for g in graphics:
        gtype = g.get("type", 0)
        col = resolve_color(g.get("color"), "#0f172a")
        fill_val = g.get("fill", 0)
        oval_type = g.get("oval_type", 0)
        is_filled = (fill_val & 2 != 0) or (fill_val & 4 != 0) or (oval_type in (2, 4))
        fill_c = col if is_filled else "none"
        stroke_c = darken_color(col, 0.72) if is_filled else (col if col != "#ffffff" else "#0f172a")

        if gtype == 1: # Line
            p1 = g.get("p1")
            p2 = g.get("p2")
            if not p1 or not p2:
                if g.get("bbox"):
                    l, t, r, b = g["bbox"]
                    p1 = (l, t)
                    p2 = (r, b)
                else:
                    continue
            s_min_x = min(p1[0], p2[0])
            s_max_x = max(p1[0], p2[0])
            s_min_y = min(p1[1], p2[1])
            s_max_y = max(p1[1], p2[1])
            local_d = f"M {p1[0]-s_min_x:.2f} {p1[1]-s_min_y:.2f} L {p2[0]-s_min_x:.2f} {p2[1]-s_min_y:.2f}"
            fig_d = f"M {p1[0]-fig_min_x:.2f} {p1[1]-fig_min_y:.2f} L {p2[0]-fig_min_x:.2f} {p2[1]-fig_min_y:.2f}"
            shapes.append({
                "id": shape_id,
                "shape_type": "line",
                "start_pos": [round(p1[0] - fig_cx, 2), round(p1[1] - fig_cy, 2)],
                "end_pos": [round(p2[0] - fig_cx, 2), round(p2[1] - fig_cy, 2)],
                "stroke_color": stroke_c,
                "fill_color": "none",
                "line_width": 0.8,
                "svg_path": local_d
            })
            shape_id += 1
            svg_elements.append(f'<path d="{fig_d}" fill="none" stroke="{stroke_c}" stroke-width="0.8" stroke-linecap="round"/>')

        elif gtype == 3: # Rectangle
            if not g.get("bbox"):
                continue
            l, t, r, b = g["bbox"]
            s_min_x, s_max_x = min(l, r), max(l, r)
            s_min_y, s_max_y = min(t, b), max(t, b)
            sw = max(s_max_x - s_min_x, 0.1)
            sh = max(s_max_y - s_min_y, 0.1)
            local_d = f"M 0.00 0.00 L {sw:.2f} 0.00 L {sw:.2f} {sh:.2f} L 0.00 {sh:.2f} Z"
            fig_d = f"M {s_min_x-fig_min_x:.2f} {s_min_y-fig_min_y:.2f} L {s_max_x-fig_min_x:.2f} {s_min_y-fig_min_y:.2f} L {s_max_x-fig_min_x:.2f} {s_max_y-fig_min_y:.2f} L {s_min_x-fig_min_x:.2f} {s_max_y-fig_min_y:.2f} Z"
            shapes.append({
                "id": shape_id,
                "shape_type": "rectangle",
                "start_pos": [round(s_min_x - fig_cx, 2), round(s_min_y - fig_cy, 2)],
                "end_pos": [round(s_max_x - fig_cx, 2), round(s_max_y - fig_cy, 2)],
                "stroke_color": stroke_c,
                "fill_color": fill_c,
                "line_width": 0.8,
                "svg_path": local_d
            })
            shape_id += 1
            svg_elements.append(f'<path d="{fig_d}" fill="{fill_c}" stroke="{stroke_c}" stroke-width="0.8"/>')

        elif gtype in (4, 5): # Oval / Circle / Orbital
            # Full 4-quadrant Bezier spline calculation to prevent collapse on horizontal/vertical ovals
            if g.get("center3d") and g.get("major3d"):
                cx, cy = g["center3d"]
                mx, my = g["major3d"]
                nx, ny = g.get("minor3d") or (cx, cy)
                Mx, My = mx - cx, my - cy
                Nx, Ny = nx - cx, ny - cy
                if abs(Nx) < 1e-4 and abs(Ny) < 1e-4:
                    Nx, Ny = -My * 0.5, Mx * 0.5

                rx_ext = math.sqrt(Mx * Mx + Nx * Nx)
                ry_ext = math.sqrt(My * My + Ny * Ny)
                s_min_x = cx - rx_ext
                s_max_x = cx + rx_ext
                s_min_y = cy - ry_ext
                s_max_y = cy + ry_ext

                P0 = (cx + Mx, cy + My)
                P1 = (cx + Nx, cy + Ny)
                P2 = (cx - Mx, cy - My)
                P3 = (cx - Nx, cy - Ny)

                kappa = 0.55228475
                c0_1 = (P0[0] + kappa * Nx, P0[1] + kappa * Ny)
                c0_2 = (P1[0] + kappa * Mx, P1[1] + kappa * My)
                c1_1 = (P1[0] - kappa * Mx, P1[1] - kappa * My)
                c1_2 = (P2[0] + kappa * Nx, P2[1] + kappa * Ny)
                c2_1 = (P2[0] - kappa * Nx, P2[1] - kappa * Ny)
                c2_2 = (P3[0] - kappa * Mx, P3[1] - kappa * My)
                c3_1 = (P3[0] + kappa * Mx, P3[1] + kappa * My)
                c3_2 = (P0[0] - kappa * Nx, P0[1] - kappa * Ny)

                local_d = (
                    f"M {P0[0]-s_min_x:.2f} {P0[1]-s_min_y:.2f} "
                    f"C {c0_1[0]-s_min_x:.2f} {c0_1[1]-s_min_y:.2f}, {c0_2[0]-s_min_x:.2f} {c0_2[1]-s_min_y:.2f}, {P1[0]-s_min_x:.2f} {P1[1]-s_min_y:.2f} "
                    f"C {c1_1[0]-s_min_x:.2f} {c1_1[1]-s_min_y:.2f}, {c1_2[0]-s_min_x:.2f} {c1_2[1]-s_min_y:.2f}, {P2[0]-s_min_x:.2f} {P2[1]-s_min_y:.2f} "
                    f"C {c2_1[0]-s_min_x:.2f} {c2_1[1]-s_min_y:.2f}, {c2_2[0]-s_min_x:.2f} {c2_2[1]-s_min_y:.2f}, {P3[0]-s_min_x:.2f} {P3[1]-s_min_y:.2f} "
                    f"C {c3_1[0]-s_min_x:.2f} {c3_1[1]-s_min_y:.2f}, {c3_2[0]-s_min_x:.2f} {c3_2[1]-s_min_y:.2f}, {P0[0]-s_min_x:.2f} {P0[1]-s_min_y:.2f} Z"
                )
                fig_d = (
                    f"M {P0[0]-fig_min_x:.2f} {P0[1]-fig_min_y:.2f} "
                    f"C {c0_1[0]-fig_min_x:.2f} {c0_1[1]-fig_min_y:.2f}, {c0_2[0]-fig_min_x:.2f} {c0_2[1]-fig_min_y:.2f}, {P1[0]-fig_min_x:.2f} {P1[1]-fig_min_y:.2f} "
                    f"C {c1_1[0]-fig_min_x:.2f} {c1_1[1]-fig_min_y:.2f}, {c1_2[0]-fig_min_x:.2f} {c1_2[1]-fig_min_y:.2f}, {P2[0]-fig_min_x:.2f} {P2[1]-fig_min_y:.2f} "
                    f"C {c2_1[0]-fig_min_x:.2f} {c2_1[1]-fig_min_y:.2f}, {c2_2[0]-fig_min_x:.2f} {c2_2[1]-fig_min_y:.2f}, {P3[0]-fig_min_x:.2f} {P3[1]-fig_min_y:.2f} "
                    f"C {c3_1[0]-fig_min_x:.2f} {c3_1[1]-fig_min_y:.2f}, {c3_2[0]-fig_min_x:.2f} {c3_2[1]-fig_min_y:.2f}, {P0[0]-fig_min_x:.2f} {P0[1]-fig_min_y:.2f} Z"
                )
            elif g.get("bbox"):
                l, t, r, b = g["bbox"]
                s_min_x, s_max_x = min(l, r), max(l, r)
                s_min_y, s_max_y = min(t, b), max(t, b)
                sw = max(s_max_x - s_min_x, 0.1)
                sh = max(s_max_y - s_min_y, 0.1)
                rx = sw / 2.0
                ry = sh / 2.0
                cx_local, cy_local = rx, ry
                kx = rx * 0.5522847
                ky = ry * 0.5522847
                local_d = (
                    f"M {cx_local-rx:.2f} {cy_local:.2f} "
                    f"C {cx_local-rx:.2f} {cy_local-ky:.2f}, {cx_local-kx:.2f} {cy_local-ry:.2f}, {cx_local:.2f} {cy_local-ry:.2f} "
                    f"C {cx_local+kx:.2f} {cy_local-ry:.2f}, {cx_local+rx:.2f} {cy_local-ky:.2f}, {cx_local+rx:.2f} {cy_local:.2f} "
                    f"C {cx_local+rx:.2f} {cy_local+ky:.2f}, {cx_local+kx:.2f} {cy_local+ry:.2f}, {cx_local:.2f} {cy_local+ry:.2f} "
                    f"C {cx_local-kx:.2f} {cy_local+ry:.2f}, {cx_local-rx:.2f} {cy_local+ky:.2f}, {cx_local-rx:.2f} {cy_local:.2f} Z"
                )
                cx_fig = (s_min_x + s_max_x) / 2.0 - fig_min_x
                cy_fig = (s_min_y + s_max_y) / 2.0 - fig_min_y
                fig_d = (
                    f"M {cx_fig-rx:.2f} {cy_fig:.2f} "
                    f"C {cx_fig-rx:.2f} {cy_fig-ky:.2f}, {cx_fig-kx:.2f} {cy_fig-ry:.2f}, {cx_fig:.2f} {cy_fig-ry:.2f} "
                    f"C {cx_fig+kx:.2f} {cy_fig-ry:.2f}, {cx_fig+rx:.2f} {cy_fig-ky:.2f}, {cx_fig+rx:.2f} {cy_fig:.2f} "
                    f"C {cx_fig+rx:.2f} {cy_fig+ky:.2f}, {cx_fig+kx:.2f} {cy_fig+ry:.2f}, {cx_fig:.2f} {cy_fig+ry:.2f} "
                    f"C {cx_fig-kx:.2f} {cy_fig+ry:.2f}, {cx_fig-rx:.2f} {cy_fig+ky:.2f}, {cx_fig-rx:.2f} {cy_fig:.2f} Z"
                )
            else:
                continue

            shapes.append({
                "id": shape_id,
                "shape_type": "oval",
                "start_pos": [round(s_min_x - fig_cx, 2), round(s_min_y - fig_cy, 2)],
                "end_pos": [round(s_max_x - fig_cx, 2), round(s_max_y - fig_cy, 2)],
                "stroke_color": stroke_c,
                "fill_color": fill_c if fill_c != "none" else col,
                "line_width": 0.8,
                "svg_path": local_d
            })
            shape_id += 1
            f_col = fill_c if fill_c != "none" else col
            svg_elements.append(f'<path d="{fig_d}" fill="{f_col}" stroke="{stroke_c}" stroke-width="0.8"/>')

    # Convert CDXArrow objects (0x8021)
    for arr in arrows:
        p1 = arr.get("p1")
        p2 = arr.get("p2")
        if not p1 or not p2:
            if arr.get("bbox"):
                l, t, r, b = arr["bbox"]
                p1 = (l, t)
                p2 = (r, b)
            else:
                continue

        dx = p2[0] - p1[0]
        dy = p2[1] - p1[1]
        dist = math.sqrt(dx * dx + dy * dy)
        if dist < 0.05:
            continue

        ux = dx / dist
        uy = dy / dist
        nx = -uy
        ny = ux

        hl_val = arr.get("head_size", 1000) / 100.0
        hl = min(dist * 0.75, max(dist * 0.15, hl_val if hl_val > 0 else 5.0))
        hw = hl * 0.38
        bx = p2[0] - ux * hl
        by = p2[1] - uy * hl
        w1x = bx + nx * hw
        w1y = by + ny * hw
        w2x = bx - nx * hw
        w2y = by - ny * hw

        all_arr_x = [p1[0], p2[0], w1x, w2x]
        all_arr_y = [p1[1], p2[1], w1y, w2y]
        s_min_x = min(all_arr_x)
        s_max_x = max(all_arr_x)
        s_min_y = min(all_arr_y)
        s_max_y = max(all_arr_y)

        col = resolve_color(arr.get("color"), "#0f172a")
        local_d = (
            f"M {p1[0]-s_min_x:.2f} {p1[1]-s_min_y:.2f} L {bx-s_min_x:.2f} {by-s_min_y:.2f} "
            f"M {w1x-s_min_x:.2f} {w1y-s_min_y:.2f} L {p2[0]-s_min_x:.2f} {p2[1]-s_min_y:.2f} L {w2x-s_min_x:.2f} {w2y-s_min_y:.2f} Z"
        )
        fig_d = (
            f"M {p1[0]-fig_min_x:.2f} {p1[1]-fig_min_y:.2f} L {bx-fig_min_x:.2f} {by-fig_min_y:.2f} "
            f"M {w1x-fig_min_x:.2f} {w1y-fig_min_y:.2f} L {p2[0]-fig_min_x:.2f} {p2[1]-fig_min_y:.2f} L {w2x-fig_min_x:.2f} {w2y-fig_min_y:.2f} Z"
        )

        shapes.append({
            "id": shape_id,
            "shape_type": "path",
            "start_pos": [round(s_min_x - fig_cx, 2), round(s_min_y - fig_cy, 2)],
            "end_pos": [round(s_max_x - fig_cx, 2), round(s_max_y - fig_cy, 2)],
            "stroke_color": col,
            "fill_color": col,
            "line_width": 0.8,
            "svg_path": local_d
        })
        shape_id += 1
        svg_elements.append(f'<path d="{fig_d}" fill="{col}" stroke="{col}" stroke-width="0.8" stroke-linejoin="round"/>')

    pad = max(fig_w, fig_h) * 0.05
    preview_svg = (
        f'<svg viewBox="{-pad:.1f} {-pad:.1f} {fig_w + 2*pad:.1f} {fig_h + 2*pad:.1f}" '
        f'width="80" height="80" xmlns="http://www.w3.org/2000/svg">'
        f'{"".join(svg_elements)}</svg>'
    )

    norm_color_table = []
    for c in color_table:
        if isinstance(c, str) and c.startswith("#") and len(c) == 7:
            try:
                r = int(c[1:3], 16) / 255.0
                g = int(c[3:5], 16) / 255.0
                b = int(c[5:7], 16) / 255.0
                norm_color_table.append([round(r, 4), round(g, 4), round(b, 4)])
            except Exception:
                pass

    return {
        "name": name,
        "category": category_name,
        "atomCount": len(norm_atoms),
        "bondCount": len(norm_bonds),
        "shapeCount": len(shapes),
        "previewSvg": preview_svg,
        "molecule": {
            "atoms": norm_atoms,
            "bonds": norm_bonds,
            "shapes": shapes,
            "color_table": norm_color_table
        }
    }

def main():
    ctp_files = sorted(glob.glob(os.path.join(ASSETS_DIR, "*.ctp")))
    print(f"Found {len(ctp_files)} CTP files in {ASSETS_DIR}")

    total_extracted = 0

    for ctp in ctp_files:
        base = os.path.basename(ctp).replace(".ctp", "")
        if base not in CATEGORY_MAP:
            print(f"Skipping unmapped CTP: {base}")
            continue

        domain, json_filename = CATEGORY_MAP[base]
        out_dir = DEST_DIRS[domain]
        os.makedirs(out_dir, exist_ok=True)
        out_path = os.path.join(out_dir, json_filename)

        pages, color_table = parse_ctp_file(ctp)

        # Apply grid-based canonical naming for 2D template palettes
        if base == "Hexoses":
            SUGARS = ["D-Allose", "D-Altrose", "D-Glucose", "D-Mannose", "D-Gulose", "D-Idose", "D-Galactose", "D-Talose"]
            FORMS = ["Fischer Projection", "a-Pyranose form", "b-Pyranose form", "a-Furanose form", "b-Furanose form"]
            for p_idx, p in enumerate(pages):
                r = p_idx // 9
                c = p_idx % 9
                if r == 0 or c == 0:
                    p["is_header"] = True
                elif (c - 1) < len(SUGARS) and (r - 1) < len(FORMS):
                    p["name"] = f"{SUGARS[c-1]} ({FORMS[r-1]})"

        elif base == "DNA Templates":
            BASES = ["Adenine", "Guanine", "Cytosine", "Thymine"]
            FORMS = ["Base", "Deoxyribonucleoside", "Deoxyribonucleotide", "Chain Form"]
            for p_idx, p in enumerate(pages):
                r = p_idx // 5
                c = p_idx % 5
                if r == 0 or c == 0:
                    p["is_header"] = True
                elif (r - 1) < len(BASES) and (c - 1) < len(FORMS):
                    p["name"] = f"{BASES[r-1]} ({FORMS[c-1]})"

        elif base == "RNA Templates":
            BASES = ["Adenine", "Guanine", "Cytosine", "Uracil"]
            FORMS = ["Base", "Ribonucleoside", "Ribonucleotide", "Chain Form"]
            for p_idx, p in enumerate(pages):
                r = p_idx // 5
                c = p_idx % 5
                if r == 0 or c == 0:
                    p["is_header"] = True
                elif (r - 1) < len(BASES) and (c - 1) < len(FORMS):
                    p["name"] = f"{BASES[r-1]} ({FORMS[c-1]})"

        elif base == "Amino Acids":
            ACIDS = [
                "Alanine (Ala)", "Arginine (Arg)", "Asparagine (Asn)", "Aspartic Acid (Asp)", "Cysteine (Cys)",
                "Glutamic Acid (Glu)", "Glutamine (Gln)", "Glycine (Gly)", "Histidine (His)", "Isoleucine (Ile)",
                "Leucine (Leu)", "Lysine (Lys)", "Methionine (Met)", "Phenylalanine (Phe)", "Proline (Pro)",
                "Serine (Ser)", "Threonine (Thr)", "Tryptophan (Trp)", "Tyrosine (Tyr)", "Valine (Val)"
            ]
            acid_idx = 0
            for p_idx, p in enumerate(pages):
                r = p_idx // 6
                c = p_idx % 6
                if r == 0 or c == 0:
                    p["is_header"] = True
                elif acid_idx < len(ACIDS):
                    p["name"] = ACIDS[acid_idx]
                    acid_idx += 1

        elif base == "Amino Acid Side Chains":
            CHAINS = [
                "Alanine Side Chain (Ala)", "Arginine Side Chain (Arg)", "Asparagine Side Chain (Asn)", "Aspartic Acid Side Chain (Asp)", "Cysteine Side Chain (Cys)",
                "Glutamic Acid Side Chain (Glu)", "Glutamine Side Chain (Gln)", "Glycine Side Chain (Gly)", "Histidine Side Chain (His)", "Isoleucine Side Chain (Ile)",
                "Leucine Side Chain (Leu)", "Lysine Side Chain (Lys)", "Methionine Side Chain (Met)", "Phenylalanine Side Chain (Phe)", "Proline Side Chain (Pro)",
                "Serine Side Chain (Ser)", "Threonine Side Chain (Thr)", "Tryptophan Side Chain (Trp)", "Tyrosine Side Chain (Tyr)", "Valine Side Chain (Val)"
            ]
            chain_idx = 0
            for p_idx, p in enumerate(pages):
                r = p_idx // 6
                c = p_idx % 6
                if r == 0 or c == 0:
                    p["is_header"] = True
                elif chain_idx < len(CHAINS):
                    p["name"] = CHAINS[chain_idx]
                    chain_idx += 1
                    chain_idx += 1

        items = []
        for idx, page in enumerate(pages, 1):
            entry = build_template_entry(page, idx, base, color_table)
            if entry:
                items.append(entry)

        with open(out_path, "w", encoding="utf-8") as f:
            json.dump(items, f, ensure_ascii=False, indent=2)

        total_extracted += len(items)
        print(f"✓ Extracted {base:<24} -> {domain}/{json_filename} ({len(items)} items, {os.path.getsize(out_path)/1024:.1f} KB)")

    print(f"\n=======================================================")
    print(f"Successfully extracted {total_extracted} templates across {len(ctp_files)} categories!")
    print(f"=======================================================")

if __name__ == "__main__":
    main()
