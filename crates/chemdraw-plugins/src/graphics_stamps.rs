use chemdraw_xcdx::{DrawingShape, ElementGroup, Molecule, TextAnnotation, XcdxDocument};
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TlcSpotInputDto {
    pub lane_index: usize,
    pub rf: f32,
    pub color: String,
    pub label: Option<String>,
}

/// Builds a grouped TLC chromatography plate subgraph ready to merge into an `XcdxDocument`.
pub fn build_tlc_plate_subgraph(
    lane_count: usize,
    spots: &[TlcSpotInputDto],
    solvent_system: &str,
    show_rf_table: bool,
    origin: [f32; 2],
) -> Molecule {
    let mut mol = Molecule::new();
    let lanes = lane_count.clamp(1, 12);
    let plate_w = (lanes as f32) * 38.0 + 36.0;
    let plate_h = 190.0f32;
    let x0 = origin[0];
    let y0 = origin[1];
    let baseline_y = y0 + plate_h - 22.0;
    let front_y = y0 + 20.0;
    let travel = baseline_y - front_y;

    let mut next_shape_id = 1usize;
    let mut next_text_id = 1usize;
    let mut shape_ids = Vec::new();
    let mut text_ids = Vec::new();

    mol.shapes.push(DrawingShape {
        id: next_shape_id,
        shape_type: "rectangle".to_string(),
        start_pos: [x0, y0],
        end_pos: [x0 + plate_w, y0 + plate_h],
        stroke_color: Some("#334155".to_string()),
        fill_color: Some("#f8fafc".to_string()),
        line_width: Some(1.4),
        ..Default::default()
    });
    shape_ids.push(next_shape_id);
    next_shape_id += 1;

    for &(ly, style) in &[(baseline_y, "solid"), (front_y, "dashed")] {
        mol.shapes.push(DrawingShape {
            id: next_shape_id,
            shape_type: "line".to_string(),
            start_pos: [x0 + 8.0, ly],
            end_pos: [x0 + plate_w - 8.0, ly],
            stroke_color: Some("#64748b".to_string()),
            line_width: Some(1.0),
            line_style: Some(style.to_string()),
            ..Default::default()
        });
        shape_ids.push(next_shape_id);
        next_shape_id += 1;
    }

    for sp in spots {
        let li = sp.lane_index.min(lanes - 1);
        let cx = x0 + 28.0 + (li as f32) * 38.0;
        let cy = baseline_y - sp.rf.clamp(0.0, 1.0) * travel;
        mol.shapes.push(DrawingShape {
            id: next_shape_id,
            shape_type: "oval".to_string(),
            start_pos: [cx - 6.5, cy - 8.5],
            end_pos: [cx + 6.5, cy + 8.5],
            stroke_color: Some(sp.color.clone()),
            fill_color: Some(sp.color.clone()),
            line_width: Some(1.0),
            ..Default::default()
        });
        shape_ids.push(next_shape_id);
        next_shape_id += 1;
    }

    if !solvent_system.trim().is_empty() {
        mol.texts.push(TextAnnotation {
            id: next_text_id,
            pos: [x0, y0 + plate_h + 16.0],
            text: format!("Eluent: {}", solvent_system.trim()),
            format: Some("plain".to_string()),
            font_family: Some("Arial".to_string()),
            font_size: Some(10.0),
            bold: None,
            italic: None,
            color: Some("#334155".to_string()),
            alignment: Some("left".to_string()),
            line_spacing: None,
            max_width: None,
            bounding_box: None,
            rotation_angle: None,
            runs: None,
        });
        text_ids.push(next_text_id);
        next_text_id += 1;
    }

    if show_rf_table && !spots.is_empty() {
        let summary: Vec<String> = spots
            .iter()
            .map(|sp| {
                let lbl = sp.label.as_deref().unwrap_or("Spot");
                format!("{}: Rf = {:.2}", lbl, sp.rf.clamp(0.0, 1.0))
            })
            .collect();
        mol.texts.push(TextAnnotation {
            id: next_text_id,
            pos: [x0, y0 + plate_h + 32.0],
            text: summary.join("  |  "),
            format: Some("plain".to_string()),
            font_family: Some("Arial".to_string()),
            font_size: Some(9.5),
            bold: None,
            italic: None,
            color: Some("#475569".to_string()),
            alignment: Some("left".to_string()),
            line_spacing: None,
            max_width: None,
            bounding_box: None,
            rotation_angle: None,
            runs: None,
        });
        text_ids.push(next_text_id);
    }

    mol.groups.push(ElementGroup {
        id: 1,
        atom_ids: Vec::new(),
        bond_ids: Vec::new(),
        arrow_ids: Vec::new(),
        bracket_ids: Vec::new(),
        text_ids,
        shape_ids,
    });
    mol
}

/// Builds an atomic/molecular orbital graphic subgraph anchored on a target atom in `XcdxDocument` or at `pos`.
pub fn build_orbital_subgraph(
    xdoc: &XcdxDocument,
    orbital_type: &str,
    atom_id: Option<usize>,
    pos: Option<[f32; 2]>,
    color: Option<String>,
) -> (Molecule, Option<[f32; 2]>) {
    let anchor_pos = pos.or_else(|| {
        let aid = atom_id?;
        let fidx = xdoc.topology.find_atom_fragment_index(aid)?;
        xdoc.topology.fragments[fidx]
            .molecule
            .get_atom(aid)
            .map(|a| a.pos)
    });

    let center = anchor_pos.unwrap_or_else(|| {
        let mut count = 0usize;
        let mut sx = 0.0f32;
        let mut sy = 0.0f32;
        for frag in &xdoc.topology.fragments {
            for a in &frag.molecule.atoms {
                sx += a.pos[0];
                sy += a.pos[1];
                count += 1;
            }
        }
        if count == 0 {
            [360.0, 260.0]
        } else {
            [sx / count as f32, sy / count as f32]
        }
    });

    let stroke = color.unwrap_or_else(|| "#2563eb".to_string());
    let (w, h, svg_path, shape_kind) = match orbital_type {
        "s" | "orbital_s" => (44.0, 44.0, None, "oval"),
        "px" | "orbital_px" => (
            76.0,
            30.0,
            Some("M 38 15 C 56 0 76 4 76 15 C 76 26 56 30 38 15 C 20 0 0 4 0 15 C 0 26 20 30 38 15 Z".to_string()),
            "path",
        ),
        "dz2" | "orbital_dz2" => (
            36.0,
            80.0,
            Some("M 18 40 C 4 18 8 0 18 0 C 28 0 32 18 18 40 C 4 62 8 80 18 80 C 28 80 32 62 18 40 Z M 4 40 A 14 6 0 1 0 32 40 A 14 6 0 1 0 4 40 Z".to_string()),
            "path",
        ),
        _ => (
            30.0,
            76.0,
            Some("M 15 38 C 0 20 4 0 15 0 C 26 0 30 20 15 38 C 0 56 4 76 15 76 C 26 76 30 56 15 38 Z".to_string()),
            "path",
        ),
    };

    let mut mol = Molecule::new();
    mol.shapes.push(DrawingShape {
        id: 1,
        shape_type: shape_kind.to_string(),
        start_pos: [center[0] - w * 0.5, center[1] - h * 0.5],
        end_pos: [center[0] + w * 0.5, center[1] + h * 0.5],
        stroke_color: Some(stroke.clone()),
        fill_color: Some(format!("{}22", stroke)),
        line_width: Some(1.3),
        svg_path,
        ..Default::default()
    });

    (mol, Some(center))
}
