use crate::error::BridgeError;
use crate::model::{BondType, ChemicalStyle, Element, Molecule};
use crate::page_setup::PageSetup;

/// Export Molecule to a standard publication-quality Vector PDF (PDF 1.4 specification)
/// Export Molecule to high-fidelity PDF using ChemDraw native SDK
pub fn export_to_pdf_native(mol: &Molecule) -> Result<Vec<u8>, BridgeError> {
    let cdxml = crate::core_bridge::to_cdxml_core(mol)?;
    crate::core_bridge::render_cdxml_to_pdf(&cdxml)
}

/// Export Molecule to a standard publication-quality Vector PDF (PDF 1.4 specification)
pub fn export_to_pdf(
    mol: &Molecule,
    style: &ChemicalStyle,
    page: &PageSetup,
) -> Result<Vec<u8>, String> {
    let [page_w, page_h] = page.dimensions_pt();

    // 1. Calculate molecule bounding box across all primitives
    let mut min_x = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_y = f32::NEG_INFINITY;

    for a in &mol.atoms {
        min_x = min_x.min(a.pos[0]);
        max_x = max_x.max(a.pos[0]);
        min_y = min_y.min(a.pos[1]);
        max_y = max_y.max(a.pos[1]);
    }
    for arr in &mol.arrows {
        for pt in &[arr.start_pos, arr.end_pos] {
            min_x = min_x.min(pt[0]);
            max_x = max_x.max(pt[0]);
            min_y = min_y.min(pt[1]);
            max_y = max_y.max(pt[1]);
        }
    }
    for s in &mol.shapes {
        for pt in &[s.start_pos, s.end_pos] {
            min_x = min_x.min(pt[0]);
            max_x = max_x.max(pt[0]);
            min_y = min_y.min(pt[1]);
            max_y = max_y.max(pt[1]);
        }
    }
    for b in &mol.brackets {
        for pt in &[b.start_pos, b.end_pos] {
            min_x = min_x.min(pt[0]);
            max_x = max_x.max(pt[0]);
            min_y = min_y.min(pt[1]);
            max_y = max_y.max(pt[1]);
        }
    }
    for t in &mol.texts {
        if let Some(bb) = t.bounding_box {
            min_x = min_x.min(bb[0].min(bb[2]));
            max_x = max_x.max(bb[0].max(bb[2]));
            min_y = min_y.min(bb[1].min(bb[3]));
            max_y = max_y.max(bb[1].max(bb[3]));
        } else {
            let max_line_len = t.text.lines().map(|l| l.len()).max().unwrap_or(0);
            let approx_w = (max_line_len as f32 * t.font_size.unwrap_or(12.0) * 0.6).max(30.0);
            let approx_h =
                (t.text.lines().count().max(1) as f32) * t.font_size.unwrap_or(12.0) * 1.3;
            min_x = min_x.min(t.pos[0]);
            max_x = max_x.max(t.pos[0] + approx_w);
            min_y = min_y.min(t.pos[1]);
            max_y = max_y.max(t.pos[1] + approx_h);
        }
    }

    let (mol_min_x, mol_max_x, mol_min_y, mol_max_y) =
        if min_x.is_finite() && max_x.is_finite() && min_y.is_finite() && max_y.is_finite() {
            (min_x, max_x, min_y, max_y)
        } else {
            (0.0, 100.0, 0.0, 100.0)
        };

    let mol_w = (mol_max_x - mol_min_x).max(1.0);
    let mol_h = (mol_max_y - mol_min_y).max(1.0);

    // Printable bounds in PDF points (bottom-left is 0,0)
    let [margin_left, margin_bottom, margin_right, margin_top] = page.printable_area_pt();
    let printable_w = (margin_right - margin_left).max(10.0);
    let printable_h = (margin_top - margin_bottom).max(10.0);

    // Calculate scale and centering offset
    let user_scale = (page.scale_percent / 100.0).clamp(0.1, 10.0);
    // Base scale fits into printable area if it exceeds bounds, or uses 1.0 * user_scale
    let fit_scale = (printable_w / (mol_w + 40.0))
        .min(printable_h / (mol_h + 40.0))
        .min(1.0);
    let scale = fit_scale * user_scale;

    // Center of printable area
    let target_center_x = (margin_left + margin_right) * 0.5;
    let target_center_y = (margin_bottom + margin_top) * 0.5;
    let mol_center_x = (mol_min_x + mol_max_x) * 0.5;
    let mol_center_y = (mol_min_y + mol_max_y) * 0.5;

    // Transform from canvas coords (Y is down) to PDF coords (Y is up):
    // pdf_x = target_center_x + (canvas_x - mol_center_x) * scale
    // pdf_y = target_center_y - (canvas_y - mol_center_y) * scale
    let map_pt = |cx: f32, cy: f32| -> (f32, f32) {
        let px = target_center_x + (cx - mol_center_x) * scale;
        let py = target_center_y - (cy - mol_center_y) * scale;
        (px, py)
    };

    // 2. Build PDF Content Stream
    let mut stream = String::new();
    stream.push_str("q\n"); // save graphics state

    // Optional: Draw page margins / title if enabled
    if page.print_document_title {
        stream.push_str("BT /F1 9 Tf 0.4 0.4 0.4 rg\n");
        stream.push_str(&format!(
            "{:.2} {:.2} Td (ChemDraw-RS Document - Publication Print Layout) Tj\n",
            margin_left,
            margin_top + 8.0
        ));
        stream.push_str("ET\n");
    }

    let bond_w = (style.bond_stroke_width * scale).max(0.5);
    stream.push_str(&format!("{:.2} w 1 J 1 j 0 0 0 RG 0 0 0 rg\n", bond_w));

    // Render Bonds
    for bond in &mol.bonds {
        let a = match mol.get_atom(bond.source) {
            Some(a) => a,
            None => continue,
        };
        let b = match mol.get_atom(bond.target) {
            Some(b) => b,
            None => continue,
        };

        let (x1, y1) = map_pt(a.pos[0], a.pos[1]);
        let (x2, y2) = map_pt(b.pos[0], b.pos[1]);

        let dx = x2 - x1;
        let dy = y2 - y1;
        let len = (dx * dx + dy * dy).sqrt().max(0.001);
        let perp_x = -dy / len;
        let perp_y = dx / len;

        match bond.bond_type {
            BondType::Single
            | BondType::Bold
            | BondType::Wavy
            | BondType::Dative
            | BondType::HashedLine
            | BondType::Dotted
            | BondType::Any => {
                stream.push_str(&format!("{:.2} {:.2} m {:.2} {:.2} l S\n", x1, y1, x2, y2));
            }
            BondType::Double
            | BondType::DoubleEither
            | BondType::BoldDouble
            | BondType::DashedDouble
            | BondType::DoubleDashed
            | BondType::SingleOrDouble
            | BondType::SingleOrAromatic
            | BondType::DoubleOrAromatic => {
                let off = style.double_bond_spacing * 0.5 * scale;
                let ox = perp_x * off;
                let oy = perp_y * off;
                stream.push_str(&format!(
                    "{:.2} {:.2} m {:.2} {:.2} l S\n",
                    x1 + ox,
                    y1 + oy,
                    x2 + ox,
                    y2 + oy
                ));
                stream.push_str(&format!(
                    "{:.2} {:.2} m {:.2} {:.2} l S\n",
                    x1 - ox,
                    y1 - oy,
                    x2 - ox,
                    y2 - oy
                ));
            }
            BondType::Triple | BondType::Quadruple => {
                let off = style.double_bond_spacing * 0.8 * scale;
                let ox = perp_x * off;
                let oy = perp_y * off;
                stream.push_str(&format!("{:.2} {:.2} m {:.2} {:.2} l S\n", x1, y1, x2, y2));
                stream.push_str(&format!(
                    "{:.2} {:.2} m {:.2} {:.2} l S\n",
                    x1 + ox,
                    y1 + oy,
                    x2 + ox,
                    y2 + oy
                ));
                stream.push_str(&format!(
                    "{:.2} {:.2} m {:.2} {:.2} l S\n",
                    x1 - ox,
                    y1 - oy,
                    x2 - ox,
                    y2 - oy
                ));
            }
            BondType::Wedge | BondType::HollowWedge => {
                let half_w = (style.bold_width * 0.5 * scale).max(2.0);
                let wx1 = x2 + perp_x * half_w;
                let wy1 = y2 + perp_y * half_w;
                let wx2 = x2 - perp_x * half_w;
                let wy2 = y2 - perp_y * half_w;
                stream.push_str(&format!(
                    "{:.2} {:.2} m {:.2} {:.2} l {:.2} {:.2} l h f\n",
                    x1, y1, wx1, wy1, wx2, wy2
                ));
            }
            BondType::Hash | BondType::HashParallel => {
                let steps = 6;
                let half_w = style.bold_width * 0.5 * scale;
                for i in 0..=steps {
                    let t = i as f32 / steps as f32;
                    let cx = x1 + dx * t;
                    let cy = y1 + dy * t;
                    let cur_w = half_w * t;
                    let hx1 = cx + perp_x * cur_w;
                    let hy1 = cy + perp_y * cur_w;
                    let hx2 = cx - perp_x * cur_w;
                    let hy2 = cy - perp_y * cur_w;
                    stream.push_str(&format!(
                        "{:.2} {:.2} m {:.2} {:.2} l S\n",
                        hx1, hy1, hx2, hy2
                    ));
                }
            }
            BondType::Aromatic => {
                stream.push_str(&format!("{:.2} {:.2} m {:.2} {:.2} l S\n", x1, y1, x2, y2));
            }
        }
    }

    // Render Atoms (Labels & Background cleanouts)
    let font_size = (style.atom_font_size * scale).max(6.0);
    for atom in &mol.atoms {
        if atom.element_enum() == Element::C
            && atom.charge == 0
            && atom.explicit_hydrogens.is_none()
        {
            continue; // Skeletal carbon
        }

        let (x, y) = map_pt(atom.pos[0], atom.pos[1]);
        let label = atom.element_enum().symbol();

        // White halo disk behind atom label to prevent bond intersection
        let r = font_size * 0.65;
        stream.push_str(&format!(
            "1 1 1 rg {:.2} {:.2} {:.2} {:.2} re f\n",
            x - r,
            y - r,
            r * 2.0,
            r * 2.0
        ));

        // Draw symbol
        let (cr, cg, cb) = atom.element_enum().cpk_color();
        let rf = cr as f32 / 255.0;
        let gf = cg as f32 / 255.0;
        let bf = cb as f32 / 255.0;
        stream.push_str(&format!("{:.3} {:.3} {:.3} rg\n", rf, gf, bf));
        stream.push_str(&format!("BT /F1 {:.2} Tf\n", font_size));
        // Center text horizontally & vertically (approx. half cap height)
        let approx_w = font_size * 0.3 * label.len() as f32;
        stream.push_str(&format!(
            "{:.2} {:.2} Td ({}) Tj\n",
            x - approx_w,
            y - font_size * 0.35,
            label
        ));
        stream.push_str("ET\n");
    }

    stream.push_str("Q\n"); // restore graphics state

    // 3. Assemble full PDF objects
    let stream_bytes = stream.as_bytes();
    let stream_len = stream_bytes.len();

    let mut pdf = Vec::with_capacity(4096 + stream_len);
    pdf.extend_from_slice(b"%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");

    let mut offsets = Vec::new();

    // Obj 1: Catalog
    offsets.push(pdf.len());
    pdf.extend_from_slice(b"1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

    // Obj 2: Pages
    offsets.push(pdf.len());
    pdf.extend_from_slice(b"2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");

    // Obj 3: Page
    offsets.push(pdf.len());
    let page_obj = format!(
        "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 {:.2} {:.2}] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n",
        page_w, page_h
    );
    pdf.extend_from_slice(page_obj.as_bytes());

    // Obj 4: Content Stream
    offsets.push(pdf.len());
    let stream_header = format!("4 0 obj\n<< /Length {} >>\nstream\n", stream_len);
    pdf.extend_from_slice(stream_header.as_bytes());
    pdf.extend_from_slice(stream_bytes);
    pdf.extend_from_slice(b"\nendstream\nendobj\n");

    // Obj 5: Font (Type 1 Standard Helvetica)
    offsets.push(pdf.len());
    pdf.extend_from_slice(b"5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n");

    // XRef table
    let xref_offset = pdf.len();
    pdf.extend_from_slice(b"xref\n0 6\n0000000000 65535 f \n");
    for off in &offsets {
        let entry = format!("{:010} 00000 n \n", off);
        pdf.extend_from_slice(entry.as_bytes());
    }

    // Trailer
    let trailer = format!(
        "trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n{}\n%%EOF\n",
        xref_offset
    );
    pdf.extend_from_slice(trailer.as_bytes());

    Ok(pdf)
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::model::BondType;

    #[test]
    fn test_export_pdf_benzene() {
        let mut mol = Molecule::new();
        let a1 = mol.add_atom(Element::C, [0.0, 0.0]);
        let a2 = mol.add_atom(Element::C, [20.0, 0.0]);
        mol.add_bond(a1, a2, BondType::Single);

        let style = ChemicalStyle::default();
        let page = PageSetup::default();

        let pdf = export_to_pdf(&mol, &style, &page).expect("PDF generation should succeed");
        assert!(pdf.starts_with(b"%PDF-1.4"));
        assert!(pdf.ends_with(b"%%EOF\n"));
    }
}
