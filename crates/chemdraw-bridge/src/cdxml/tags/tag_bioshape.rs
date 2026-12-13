//! Tag Handler for `<bioshape>`
//!
//! Parses `<bioshape>` affine geometry frames and dispatches biological pathway and
//! membrane shapes to `membrane`, `bioshape_parser`, and `bioshape_shapes`.

use super::tag_color::resolve_fade_color;
use crate::cdxml::bioshape_organelles::{generate_golgi_or_er, generate_mitochondrion};
use crate::cdxml::bioshape_shapes::{
    generate_immunoglobin, generate_ion_channel, sample_cloud_poly, sample_enzyme_notched,
    sample_gprotein_gamma, sample_gprotein_lobe, sample_receptor_poly, sample_ribosome,
    sample_unit_ellipse,
};
use crate::cdxml::membrane::{generate_membrane_arc, generate_membrane_line};
use crate::cdxml::tree::XmlNode;
use crate::model::GraphicEntity;

/// Parse `<bioshape ...>` element into authentic procedural `GraphicEntity` items
pub fn parse_single_bioshape(
    node: &XmlNode,
    offset: [f32; 2],
    parent_z: usize,
    color_table: &mut Vec<[f32; 3]>,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
) {
    if node
        .children
        .iter()
        .any(|c| c.attr("CurvePoints").is_some())
    {
        return;
    }

    let z = node
        .attr("Z")
        .and_then(|s| s.parse::<usize>().ok())
        .unwrap_or(parent_z);
    let color_idx = node.attr("color").and_then(|s| s.parse::<usize>().ok());
    let fill_type = node.attr("FillType");
    let fade_attr = node.attr("FadePercent");
    let sw = if node
        .attr("LineType")
        .map_or(false, |lt| lt.contains("Bold"))
    {
        1.8
    } else {
        1.0
    };
    let btype = node.attr("BioShapeType").unwrap_or("");
    let frame = parse_affine_frame(node, offset);

    match btype {
        "MembraneArc" | "MembraneEllipse" | "MembraneMicelle" => {
            let s_ang = node
                .attr("MembraneStartAngle")
                .and_then(|s| s.parse::<f32>().ok())
                .unwrap_or(0.0);
            let e_ang = node
                .attr("MembraneEndAngle")
                .and_then(|s| s.parse::<f32>().ok())
                .unwrap_or(360.0);
            let elem_size = node
                .attr("MembraneElementSize")
                .and_then(|s| s.parse::<f32>().ok())
                .unwrap_or(10.0);
            let (mut maj_end, mut min_end) = (
                [frame.c[0] + frame.u[0], frame.c[1] + frame.u[1]],
                [frame.c[0] + frame.v[0], frame.c[1] + frame.v[1]],
            );
            // Circular MembraneMicelle with degenerate MinorAxisEnd3D stores true full radius via BoundingBox
            if btype == "MembraneMicelle" {
                let minor_deg = parse_pt3d(node.attr("MinorAxisEnd3D"), offset)
                    .map(|m| (m[0] - frame.c[0]).powi(2) + (m[1] - frame.c[1]).powi(2) <= 0.25)
                    .unwrap_or(true);
                if minor_deg {
                    let bb = super::tag_graphic::parse_bbox(node.attr("BoundingBox"), offset);
                    let r_bb =
                        ((bb[2] - bb[0]).min(bb[3] - bb[1]) * 0.5 - 0.5 * elem_size).max(1.0);
                    let u_len = (frame.u[0] * frame.u[0] + frame.u[1] * frame.u[1])
                        .sqrt()
                        .max(1.0);
                    if r_bb > u_len * 1.08 {
                        let ux = frame.u[0] / u_len;
                        let uy = frame.u[1] / u_len;
                        maj_end = [frame.c[0] + ux * r_bb, frame.c[1] + uy * r_bb];
                        min_end = [frame.c[0] - uy * r_bb, frame.c[1] + ux * r_bb];
                    }
                }
            }
            generate_membrane_arc(
                frame.c,
                maj_end,
                min_end,
                s_ang,
                e_ang,
                elem_size,
                btype != "MembraneArc",
                btype != "MembraneMicelle",
                z,
                color_idx,
                fade_attr,
                fill_type,
                color_table,
                next_id,
                graphics,
            );
        }
        "MembraneLine" => {
            let elem_size = node
                .attr("MembraneElementSize")
                .and_then(|s| s.parse::<f32>().ok())
                .unwrap_or(10.0);
            generate_membrane_line(
                frame.c,
                [frame.c[0] + frame.u[0], frame.c[1] + frame.u[1]],
                elem_size,
                z,
                color_idx,
                fade_attr,
                fill_type,
                color_table,
                next_id,
                graphics,
            );
        }
        "DNA" => crate::cdxml::bioshape_parser::generate_dna_helix(
            node,
            &frame,
            z,
            color_idx,
            fade_attr,
            fill_type,
            sw,
            color_table,
            next_id,
            graphics,
        ),
        "HelixProtein" => crate::cdxml::bioshape_parser::generate_helix_protein(
            node,
            &frame,
            z,
            color_idx,
            fade_attr,
            fill_type,
            sw,
            color_table,
            next_id,
            graphics,
        ),
        "GProteinAlpha" | "GProteinBeta" => {
            let pts = sample_gprotein_lobe(&frame, btype == "GProteinAlpha");
            push_filled_outlined_poly(
                &pts,
                z,
                color_idx,
                fade_attr,
                fill_type,
                sw,
                color_table,
                next_id,
                graphics,
            );
        }
        "GProteinGamma" => {
            let pts = sample_gprotein_gamma(&frame);
            push_filled_outlined_poly(
                &pts,
                z,
                color_idx,
                fade_attr,
                fill_type,
                sw,
                color_table,
                next_id,
                graphics,
            );
        }
        "Receptor" => {
            let neck = (node
                .attr("NeckWidth")
                .and_then(|s| s.parse::<f32>().ok())
                .unwrap_or(25.0)
                / 100.0)
                .clamp(0.10, 0.50);
            let pts = sample_receptor_poly(&frame, neck);
            push_filled_outlined_poly(
                &pts,
                z,
                color_idx,
                fade_attr,
                fill_type,
                sw,
                color_table,
                next_id,
                graphics,
            );
        }
        "1SubstrateEnzyme" => {
            let er = node
                .attr("EnzymeReceptorSize")
                .and_then(|s| s.parse::<f32>().ok())
                .map(|v| v / 100.0)
                .unwrap_or(0.25);
            let pts = sample_enzyme_notched(&frame, er);
            push_filled_outlined_poly(
                &pts,
                z,
                color_idx,
                fade_attr,
                fill_type,
                sw,
                color_table,
                next_id,
                graphics,
            );
            if fill_type == Some("Solid")
                && (node.attr("LineType").is_some() || node.attr("LineWidth").is_some())
                && sw > 0.05
            {
                graphics.push((
                    z,
                    GraphicEntity::Polygon {
                        id: *next_id,
                        points: pts,
                        stroke_width: sw,
                        filled: false,
                        shaded: false,
                        color_idx,
                    },
                ));
                *next_id += 1;
            }
        }
        "RibosomeA" | "RibosomeB" => {
            let pts = sample_ribosome(&frame, btype == "RibosomeA");
            push_filled_outlined_poly(
                &pts,
                z,
                color_idx,
                fade_attr,
                fill_type,
                sw,
                color_table,
                next_id,
                graphics,
            );
        }
        "Immunoglobin" => generate_immunoglobin(
            &frame,
            z,
            color_idx,
            fade_attr,
            fill_type,
            sw,
            color_table,
            next_id,
            graphics,
        ),
        "IonChannel" => generate_ion_channel(
            &frame,
            z,
            color_idx,
            fade_attr,
            fill_type,
            sw,
            color_table,
            next_id,
            graphics,
        ),
        "Mitochondrion" => generate_mitochondrion(
            &frame,
            z,
            color_idx,
            fade_attr,
            fill_type,
            sw,
            color_table,
            next_id,
            graphics,
        ),
        "Golgi" | "EndoplasmicReticulum" => {
            generate_golgi_or_er(
                &frame,
                btype == "EndoplasmicReticulum",
                z,
                color_idx,
                fade_attr,
                fill_type,
                sw,
                color_table,
                next_id,
                graphics,
            );
        }
        "Cloud" => {
            let pts = sample_cloud_poly(&frame);
            push_filled_outlined_poly(
                &pts,
                z,
                color_idx,
                fade_attr,
                fill_type,
                sw,
                color_table,
                next_id,
                graphics,
            );
        }
        _ => {
            let pts = sample_unit_ellipse(&frame, 36);
            push_filled_outlined_poly(
                &pts,
                z,
                color_idx,
                fade_attr,
                fill_type,
                sw,
                color_table,
                next_id,
                graphics,
            );
        }
    }
}

pub(crate) struct AffineFrame {
    pub(crate) c: [f32; 2],
    pub(crate) u: [f32; 2],
    pub(crate) v: [f32; 2],
}

impl AffineFrame {
    #[inline]
    pub(crate) fn map(&self, px: f32, py: f32) -> [f32; 2] {
        [
            self.c[0] + px * self.u[0] + py * self.v[0],
            self.c[1] + px * self.u[1] + py * self.v[1],
        ]
    }
}

fn parse_affine_frame(node: &XmlNode, offset: [f32; 2]) -> AffineFrame {
    let bbox = super::tag_graphic::parse_bbox(node.attr("BoundingBox"), offset);
    let fallback_c = [(bbox[0] + bbox[2]) * 0.5, (bbox[1] + bbox[3]) * 0.5];
    let fallback_rx = ((bbox[2] - bbox[0]) * 0.5).max(5.0);
    let fallback_ry = ((bbox[3] - bbox[1]) * 0.5).max(5.0);

    let c = parse_pt3d(node.attr("xyz"), offset).unwrap_or(fallback_c);
    let u = parse_pt3d(node.attr("MajorAxisEnd3D"), offset)
        .map(|m| [m[0] - c[0], m[1] - c[1]])
        .filter(|d| d[0] * d[0] + d[1] * d[1] > 0.25)
        .unwrap_or([fallback_rx, 0.0]);
    let u_len = (u[0] * u[0] + u[1] * u[1]).sqrt().max(1.0);
    let v_mag = if (fallback_rx - fallback_ry).abs() < 2.0 {
        u_len
    } else {
        fallback_ry
    };
    let v = parse_pt3d(node.attr("MinorAxisEnd3D"), offset)
        .map(|m| [m[0] - c[0], m[1] - c[1]])
        .filter(|d| d[0] * d[0] + d[1] * d[1] > 0.25)
        .unwrap_or([-u[1] / u_len * v_mag, u[0] / u_len * v_mag]);
    AffineFrame { c, u, v }
}

fn parse_pt3d(attr: Option<&str>, offset: [f32; 2]) -> Option<[f32; 2]> {
    let parts: Vec<f32> = attr?
        .split_whitespace()
        .filter_map(|s| s.parse().ok())
        .collect();
    if parts.len() >= 2 {
        Some([parts[0] + offset[0], parts[1] + offset[1]])
    } else {
        None
    }
}

#[allow(clippy::too_many_arguments)]
pub(crate) fn push_filled_outlined_poly(
    pts: &[[f32; 2]],
    z: usize,
    color_idx: Option<usize>,
    fade_attr: Option<&str>,
    fill_type: Option<&str>,
    sw: f32,
    color_table: &mut Vec<[f32; 3]>,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
) {
    if pts.len() < 3 {
        return;
    }
    let is_shaded = fill_type == Some("Shaded");
    let is_solid = fill_type == Some("Solid") || is_shaded;
    let fill_col = if is_solid {
        color_idx
    } else if fill_type != Some("None") || fade_attr.is_some() {
        resolve_fade_color(color_idx, fade_attr, color_table)
    } else {
        None
    };

    if let Some(fc) = fill_col {
        graphics.push((
            z,
            GraphicEntity::Polygon {
                id: *next_id,
                points: pts.to_vec(),
                stroke_width: 0.0,
                filled: true,
                shaded: is_shaded,
                color_idx: Some(fc),
            },
        ));
        *next_id += 1;
    }
    if !is_solid {
        graphics.push((
            z,
            GraphicEntity::Polygon {
                id: *next_id,
                points: pts.to_vec(),
                stroke_width: sw,
                filled: false,
                shaded: false,
                color_idx,
            },
        ));
        *next_id += 1;
    }
}
