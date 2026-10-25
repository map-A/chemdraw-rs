#!/usr/bin/env python3
import struct, os, glob, json

PERIODIC_TABLE = {
    1: "H", 2: "He", 3: "Li", 4: "Be", 5: "B", 6: "C", 7: "N", 8: "O", 9: "F", 10: "Ne",
    11: "Na", 12: "Mg", 13: "Al", 14: "Si", 15: "P", 16: "S", 17: "Cl", 18: "Ar", 19: "K", 20: "Ca",
    21: "Sc", 22: "Ti", 23: "V", 24: "Cr", 25: "Mn", 26: "Fe", 27: "Co", 28: "Ni", 29: "Cu", 30: "Zn",
    31: "Ga", 32: "Ge", 33: "As", 34: "Se", 35: "Br", 36: "Kr", 37: "Rb", 38: "Sr", 46: "Pd", 47: "Ag",
    48: "Cd", 50: "Sn", 51: "Sb", 52: "Te", 53: "I", 54: "Xe", 78: "Pt", 79: "Au", 80: "Hg"
}

BOND_ORDERS = {
    1: "Single", 2: "Double", 3: "Triple", 4: "Quadruple",
    0x20: "Double", 0x04: "Wedge", 0x08: "Hash", 0x10: "HollowWedge", 0x40: "Dative", 0x80: "Wavy"
}

def render_molecule_svg(atoms, bonds, width=80, height=80):
    if not atoms:
        return ""
    xs = [a["pos"][0] for a in atoms]
    ys = [a["pos"][1] for a in atoms]
    min_x, max_x = min(xs), max(xs)
    min_y, max_y = min(ys), max(ys)
    span_x = max(max_x - min_x, 10.0)
    span_y = max(max_y - min_y, 10.0)

    scale = min(54.0 / span_x, 54.0 / span_y)
    cx = (min_x + max_x) / 2.0
    cy = (min_y + max_y) / 2.0

    def tx(x): return round(40.0 + (x - cx) * scale, 1)
    def ty(y): return round(40.0 + (y - cy) * scale, 1)

    atom_map = {a["id"]: a for a in atoms}
    lines = [f'<svg viewBox="0 0 {width} {height}" width="{width}" height="{height}" xmlns="http://www.w3.org/2000/svg">']

    for b in bonds:
        a1 = atom_map.get(b["source"])
        a2 = atom_map.get(b["target"])
        if a1 and a2:
            x1, y1 = tx(a1["pos"][0]), ty(a1["pos"][1])
            x2, y2 = tx(a2["pos"][0]), ty(a2["pos"][1])
            border = b.get("bond_type", "Single")
            if border == "Double":
                dx = x2 - x1
                dy = y2 - y1
                dist = max((dx*dx + dy*dy)**0.5, 0.001)
                ox = -dy / dist * 1.6
                oy = dx / dist * 1.6
                lines.append(f'<line x1="{x1+ox:.1f}" y1="{y1+oy:.1f}" x2="{x2+ox:.1f}" y2="{y2+oy:.1f}" stroke="#0f172a" stroke-width="1.3" stroke-linecap="round"/>')
                lines.append(f'<line x1="{x1-ox:.1f}" y1="{y1-oy:.1f}" x2="{x2-ox:.1f}" y2="{y2-oy:.1f}" stroke="#0f172a" stroke-width="1.3" stroke-linecap="round"/>')
            elif border == "Triple":
                dx = x2 - x1
                dy = y2 - y1
                dist = max((dx*dx + dy*dy)**0.5, 0.001)
                ox = -dy / dist * 2.2
                oy = dx / dist * 2.2
                lines.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="#0f172a" stroke-width="1.3" stroke-linecap="round"/>')
                lines.append(f'<line x1="{x1+ox:.1f}" y1="{y1+oy:.1f}" x2="{x2+ox:.1f}" y2="{y2+oy:.1f}" stroke="#0f172a" stroke-width="1.3" stroke-linecap="round"/>')
                lines.append(f'<line x1="{x1-ox:.1f}" y1="{y1-oy:.1f}" x2="{x2-ox:.1f}" y2="{y2-oy:.1f}" stroke="#0f172a" stroke-width="1.3" stroke-linecap="round"/>')
            elif border in ["Wedge", "Bold"]:
                dx = x2 - x1
                dy = y2 - y1
                dist = max((dx*dx + dy*dy)**0.5, 0.001)
                ox = -dy / dist * 2.8
                oy = dx / dist * 2.8
                lines.append(f'<polygon points="{x1:.1f},{y1:.1f} {x2+ox:.1f},{y2+oy:.1f} {x2-ox:.1f},{y2-oy:.1f}" fill="#0f172a"/>')
            else:
                lines.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="#0f172a" stroke-width="1.5" stroke-linecap="round"/>')

    for a in atoms:
        elem = a.get("element", "C")
        if elem != "C":
            x, y = tx(a["pos"][0]), ty(a["pos"][1])
            color = "#ef4444" if elem == "O" else ("#3b82f6" if elem == "N" else ("#eab308" if elem == "S" else ("#10b981" if elem in ["F","Cl"] else "#64748b")))
            lines.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="5.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.5"/>')
            lines.append(f'<text x="{x:.1f}" y="{y+3.8:.1f}" fill="{color}" font-size="9" font-family="Arial,sans-serif" font-weight="bold" text-anchor="middle">{elem}</text>')

    lines.append('</svg>')
    return "".join(lines)


def render_vector_svg(curves, graphics, width=80, height=80):
    all_x = []
    all_y = []
    for c in curves:
        for p in c["pts"]:
            all_x.append(p[0])
            all_y.append(p[1])
    for g in graphics:
        if g.get("bbox"):
            all_x.extend([g["bbox"][0], g["bbox"][2]])
            all_y.extend([g["bbox"][1], g["bbox"][3]])

    if not all_x or not all_y:
        return "", "", 0, 0

    min_x, max_x = min(all_x), max(all_x)
    min_y, max_y = min(all_y), max(all_y)
    w = max(max_x - min_x, 1.0)
    h = max(max_y - min_y, 1.0)

    subpaths = []
    for c in curves:
        pts = c["pts"]
        if len(pts) < 3:
            continue
        sp = f'M {pts[0][0] - min_x:.2f} {pts[0][1] - min_y:.2f}'
        num_seg = len(pts) // 3
        for s in range(num_seg):
            cp1 = pts[s*3 + 1] if s*3 + 1 < len(pts) else pts[0]
            cp2 = pts[s*3 + 2] if s*3 + 2 < len(pts) else pts[0]
            p_end = pts[s*3 + 3] if s*3 + 3 < len(pts) else pts[0]
            sp += f' C {cp1[0] - min_x:.2f} {cp1[1] - min_y:.2f}, {cp2[0] - min_x:.2f} {cp2[1] - min_y:.2f}, {p_end[0] - min_x:.2f} {p_end[1] - min_y:.2f}'
        if c.get("closed", True):
            sp += ' Z'
        subpaths.append(sp)

    for g in graphics:
        bbox = g.get("bbox")
        if not bbox: continue
        gx1, gy1, gx2, gy2 = bbox[0] - min_x, bbox[1] - min_y, bbox[2] - min_x, bbox[3] - min_y
        gtype = g.get("type", 0)
        if gtype == 4: # Oval
            cx, cy = (gx1 + gx2) / 2.0, (gy1 + gy2) / 2.0
            rx, ry = abs(gx2 - gx1) / 2.0, abs(gy2 - gy1) / 2.0
            k = 0.5522847
            sp = f'M {cx-rx:.2f} {cy:.2f} C {cx-rx:.2f} {cy-k*ry:.2f}, {cx-k*rx:.2f} {cy-ry:.2f}, {cx:.2f} {cy-ry:.2f} C {cx+k*rx:.2f} {cy-ry:.2f}, {cx+rx:.2f} {cy-k*ry:.2f}, {cx+rx:.2f} {cy:.2f} C {cx+rx:.2f} {cy+k*ry:.2f}, {cx+k*rx:.2f} {cy+ry:.2f}, {cx:.2f} {cy+ry:.2f} C {cx-k*rx:.2f} {cy+ry:.2f}, {cx-rx:.2f} {cy+k*ry:.2f}, {cx-rx:.2f} {cy:.2f} Z'
            subpaths.append(sp)
        elif gtype == 3: # Rectangle
            sp = f'M {gx1:.2f} {gy1:.2f} L {gx2:.2f} {gy1:.2f} L {gx2:.2f} {gy2:.2f} L {gx1:.2f} {gy2:.2f} Z'
            subpaths.append(sp)
        elif gtype == 1: # Line
            sp = f'M {gx1:.2f} {gy1:.2f} L {gx2:.2f} {gy2:.2f}'
            subpaths.append(sp)

    composite_d = " ".join(subpaths)
    pad = max(w, h) * 0.05
    preview_svg = f'<svg viewBox="{-pad:.1f} {-pad:.1f} {w+2*pad:.1f} {h+2*pad:.1f}" width="{width}" height="{height}" xmlns="http://www.w3.org/2000/svg"><path d="{composite_d}" fill="#1e293b" stroke="#0f172a" stroke-width="0.8" stroke-linejoin="round"/></svg>'
    return composite_d, preview_svg, round(w, 1), round(h, 1)


def parse_ctp_file(file_path):
    with open(file_path, "rb") as f:
        buf = f.read()

    offset = 28
    stack = []
    pages = []
    curr_page = None

    while offset < len(buf):
        if offset + 2 > len(buf): break
        tag, = struct.unpack_from("<H", buf, offset)
        offset += 2
        if tag == 0:
            if stack:
                closed = stack.pop()
                if closed[0] == "0x8001" and curr_page:
                    pages.append(curr_page)
                    curr_page = None
            continue
        if tag & 0x8000:
            obj_id, = struct.unpack_from("<I", buf, offset)
            offset += 4
            stack.append((hex(tag), obj_id))
            if tag == 0x8001: # Page
                curr_page = {
                    "id": obj_id,
                    "atoms": [],
                    "bonds": [],
                    "curves": [],
                    "graphics": [],
                    "texts": []
                }
            elif curr_page is not None:
                if tag == 0x8004: # Node
                    curr_page["atoms"].append({
                        "id": obj_id,
                        "pos": [0.0, 0.0],
                        "element": "C",
                        "charge": 0
                    })
                elif tag == 0x8005: # Bond
                    curr_page["bonds"].append({
                        "id": obj_id,
                        "source": -1,
                        "target": -1,
                        "bond_type": "Single"
                    })
                elif tag == 0x8008: # Curve
                    curr_page["curves"].append({
                        "id": obj_id,
                        "pts": [],
                        "closed": True
                    })
                elif tag == 0x8007: # Graphic
                    curr_page["graphics"].append({
                        "id": obj_id,
                        "type": 0,
                        "bbox": None
                    })
        else:
            val_len, = struct.unpack_from("<H", buf, offset)
            offset += 2
            if val_len == 0xFFFF:
                val_len, = struct.unpack_from("<I", buf, offset)
                offset += 4
            val = buf[offset:offset+val_len]
            offset += val_len
            top = stack[-1][0] if stack else None

            if curr_page is not None:
                if top == "0x8004" and curr_page["atoms"]:
                    a = curr_page["atoms"][-1]
                    if tag == 0x0200 and len(val) >= 8:
                        y, x = struct.unpack_from("<ii", val, 0)
                        a["pos"] = [round(x / 65536.0, 2), round(y / 65536.0, 2)]
                    elif tag == 0x0402 and len(val) >= 2:
                        elem_num, = struct.unpack_from("<H", val, 0)
                        a["element"] = PERIODIC_TABLE.get(elem_num, "C")
                    elif tag == 0x0421 and len(val) >= 1:
                        a["charge"] = struct.unpack_from("<b", val, 0)[0]

                elif top == "0x8005" and curr_page["bonds"]:
                    b = curr_page["bonds"][-1]
                    if tag == 0x0604 and len(val) >= 4:
                        b["source"], = struct.unpack_from("<I", val, 0)
                    elif tag == 0x0605 and len(val) >= 4:
                        b["target"], = struct.unpack_from("<I", val, 0)
                    elif tag == 0x0600 and len(val) >= 2:
                        order, = struct.unpack_from("<H", val, 0)
                        b["bond_type"] = BOND_ORDERS.get(order, "Single")
                    elif tag == 0x0601 and len(val) >= 2:
                        disp, = struct.unpack_from("<H", val, 0)
                        if disp in BOND_ORDERS:
                            b["bond_type"] = BOND_ORDERS[disp]

                elif top == "0x8008" and curr_page["curves"]:
                    c = curr_page["curves"][-1]
                    if tag == 0x0a23 and len(val) >= 2:
                        count, = struct.unpack_from("<H", val, 0)
                        pts = []
                        for i in range(count):
                            if 2 + i * 8 + 8 <= len(val):
                                y, x = struct.unpack_from("<ii", val, 2 + i * 8)
                                pts.append((round(x / 65536.0, 2), round(y / 65536.0, 2)))
                        c["pts"] = pts
                    elif tag == 0x0a39:
                        c["closed"] = True

                elif top == "0x8007" and curr_page["graphics"]:
                    g = curr_page["graphics"][-1]
                    if tag == 0x0a00 and len(val) >= 2:
                        g["type"], = struct.unpack_from("<H", val, 0)
                    elif tag == 0x0204 and len(val) >= 16:
                        top_y, left_x, bot_y, right_x = struct.unpack_from("<iiii", val, 0)
                        g["bbox"] = (left_x / 65536.0, top_y / 65536.0, right_x / 65536.0, bot_y / 65536.0)

                elif top == "0x8006":
                    if tag == 0x0700:
                        try:
                            txt = val.decode("latin1", errors="ignore").strip()
                            if txt: curr_page["texts"].append(txt)
                        except:
                            pass

    return pages


def main():
    templates_dir = "/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/Templates"
    output_path = "frontend/src/assets/templates/chemdraw-templates.json"
    ctp_files = sorted(glob.glob(os.path.join(templates_dir, "*.ctp")))

    result_database = {}
    total_templates = 0

    for ctp in ctp_files:
        basename = os.path.basename(ctp)
        category = basename.replace(".ctp", "")
        pages = parse_ctp_file(ctp)
        if not pages:
            continue

        category_items = []
        for idx, page in enumerate(pages):
            atoms = page["atoms"]
            bonds = page["bonds"]
            curves = page["curves"]
            graphics = page["graphics"]
            texts = page["texts"]

            name = f"{category} #{idx + 1}"
            if texts and len(texts[0]) < 30:
                name = texts[0]

            has_atoms = len(atoms) > 0
            has_curves = len(curves) > 0 or len(graphics) > 0

            # Normalize molecular atoms if present
            normalized_atoms = []
            normalized_bonds = []
            mol_preview = ""
            if has_atoms:
                valid_ids = {a["id"] for a in atoms}
                valid_bonds = [b for b in bonds if b["source"] in valid_ids and b["target"] in valid_ids]
                xs = [a["pos"][0] for a in atoms]
                ys = [a["pos"][1] for a in atoms]
                cx = (min(xs) + max(xs)) / 2.0
                cy = (min(ys) + max(ys)) / 2.0
                normalized_atoms = [{
                    "id": a["id"],
                    "element": a["element"],
                    "pos": [round(a["pos"][0] - cx, 1), round(a["pos"][1] - cy, 1)],
                    "charge": a["charge"]
                } for a in atoms]
                normalized_bonds = valid_bonds
                mol_preview = render_molecule_svg(normalized_atoms, normalized_bonds)

            # Vector art representation
            vec_shapes = []
            vec_preview = ""
            if has_curves:
                comp_d, vec_preview, vw, vh = render_vector_svg(curves, graphics)
                if comp_d:
                    vec_shapes = [{
                        "id": 1,
                        "shape_type": "path",
                        "start_pos": [-round(vw/2.0, 1), -round(vh/2.0, 1)],
                        "end_pos": [round(vw/2.0, 1), round(vh/2.0, 1)],
                        "stroke_color": "#0f172a",
                        "fill_color": "#1e293b",
                        "line_width": 1.0,
                        "svg_path": comp_d
                    }]

            # Determine preview SVG
            preview_svg = mol_preview if has_atoms and not has_curves else (vec_preview if has_curves else mol_preview)

            template_entry = {
                "name": name,
                "category": category,
                "atomCount": len(normalized_atoms),
                "bondCount": len(normalized_bonds),
                "previewSvg": preview_svg,
                "molecule": {
                    "atoms": normalized_atoms,
                    "bonds": normalized_bonds,
                    "shapes": vec_shapes
                }
            }

            category_items.append(template_entry)

        result_database[category] = category_items
        total_templates += len(category_items)
        print(f"Parsed {category:<25}: {len(category_items):3d} templates")

    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(result_database, f, ensure_ascii=False)

    print(f"\n=======================================================")
    print(f"Successfully extracted {total_templates} templates across {len(result_database)} categories!")
    print(f"Wrote database to {output_path} ({os.path.getsize(output_path) / 1024 / 1024:.2f} MB)")
    print(f"=======================================================")

if __name__ == "__main__":
    main()
