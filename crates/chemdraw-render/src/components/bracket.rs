//! CDXML Bracket Component Emitter (`Square`, `Round`, `Curly`)

use super::super::resolve_cdxml_color;
use super::super::scene::{PathSegment, RenderScene, SceneColor, SceneStroke};
use crate::model::{BracketType, GraphicEntity};
use chemdraw_xcdx::XcdxDocument;

fn bracket_spine_segments(
    p1: [f32; 2],
    p2: [f32; 2],
    bracket_type: BracketType,
    lip: f32,
) -> Vec<PathSegment> {
    let dx = p2[0] - p1[0];
    let dy = p2[1] - p1[1];
    let len = dx.hypot(dy);
    if len < 1e-3 {
        return Vec::new();
    }
    let ux = dx / len;
    let uy = dy / len;
    let nx = -uy;
    let ny = ux;

    match bracket_type {
        BracketType::Square => vec![
            PathSegment::MoveTo([p1[0] + nx * lip, p1[1] + ny * lip]),
            PathSegment::LineTo(p1),
            PathSegment::LineTo(p2),
            PathSegment::LineTo([p2[0] + nx * lip, p2[1] + ny * lip]),
        ],
        BracketType::Round => {
            let s1 = [p1[0] + nx * lip, p1[1] + ny * lip];
            let s2 = [p2[0] + nx * lip, p2[1] + ny * lip];
            let mx = (p1[0] + p2[0]) * 0.5;
            let my = (p1[1] + p2[1]) * 0.5;
            let ctrl_out = -lip * 0.35;
            vec![
                PathSegment::MoveTo(s1),
                PathSegment::CubicTo(
                    [
                        p1[0] + nx * ctrl_out + ux * (len * 0.25),
                        p1[1] + ny * ctrl_out + uy * (len * 0.25),
                    ],
                    [
                        mx + nx * ctrl_out - ux * (len * 0.25),
                        my + ny * ctrl_out - uy * (len * 0.25),
                    ],
                    s2,
                ),
            ]
        }
        BracketType::Curly => {
            let mx = (p1[0] + p2[0]) * 0.5;
            let my = (p1[1] + p2[1]) * 0.5;
            let end_in = lip * 0.45;
            let cusp_out = -lip * 0.65;
            let start = [p1[0] + nx * end_in, p1[1] + ny * end_in];
            let end = [p2[0] + nx * end_in, p2[1] + ny * end_in];
            let cusp = [mx + nx * cusp_out, my + ny * cusp_out];
            let arm_len = len * 0.25;
            vec![
                PathSegment::MoveTo(start),
                PathSegment::CubicTo(
                    [p1[0] + ux * arm_len, p1[1] + uy * arm_len],
                    [mx - ux * (len * 0.08), my - uy * (len * 0.08)],
                    cusp,
                ),
                PathSegment::CubicTo(
                    [mx + ux * (len * 0.08), my + uy * (len * 0.08)],
                    [p2[0] - ux * arm_len, p2[1] - uy * arm_len],
                    end,
                ),
            ]
        }
    }
}

pub fn emit_bracket_entity(
    scene: &mut RenderScene,
    g: &GraphicEntity,
    doc: &XcdxDocument,
    z: usize,
) {
    let GraphicEntity::Bracket {
        bounds,
        bracket_type,
        color_idx,
        lip_size,
        single_sided,
        ..
    } = g
    else {
        return;
    };

    let col = resolve_cdxml_color(*color_idx, &doc.document.theme.color_palette)
        .unwrap_or(scene.default_color);
    let stroke = Some(SceneStroke {
        width: doc.document.style.bond_stroke_width.max(1.0),
        color: SceneColor::new(col, 255),
        dash: None,
        round_cap: false,
    });

    if *single_sided {
        let segs = bracket_spine_segments(
            [bounds[0], bounds[1]],
            [bounds[2], bounds[3]],
            *bracket_type,
            lip_size.unwrap_or(14.4),
        );
        scene.push_path(z, 0, segs, None, stroke);
    } else {
        let min_x = bounds[0];
        let min_y = bounds[1];
        let max_x = bounds[2];
        let max_y = bounds[3];
        let lip = lip_size.unwrap_or_else(|| ((max_x - min_x) * 0.15).clamp(4.0, 15.0));
        let left = bracket_spine_segments([min_x, max_y], [min_x, min_y], *bracket_type, lip);
        let right = bracket_spine_segments([max_x, min_y], [max_x, max_y], *bracket_type, lip);
        scene.push_path(z, 0, left, None, stroke.clone());
        scene.push_path(z, 0, right, None, stroke);
    }
}
