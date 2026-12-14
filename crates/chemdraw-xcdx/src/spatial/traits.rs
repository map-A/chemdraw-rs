//! Unified `Selectable` Trait for All CDXML Visible Elements

use super::geometry::*;
use crate::model::{
    Atom, DrawingBracket, DrawingShape, GraphicEntity, ReactionArrow, TextAnnotation,
};

/// Common interface for any selectable and translatable entity in a CDXML document.
pub trait Selectable {
    /// Unique integer identifier of the entity.
    fn entity_id(&self) -> usize;

    /// Axis-aligned bounding box `[min_x, min_y, max_x, max_y]`.
    fn bounding_box(&self) -> [f32; 4];

    /// Tests whether a point is within `tolerance` of the entity.
    fn hit_test_point(&self, pt: [f32; 2], tolerance: f32) -> bool;

    /// Tests whether the entity intersects or is contained within `rect`.
    fn hit_test_rect(&self, rect: [f32; 4]) -> bool;

    /// Tests whether the entity intersects or is contained within `polygon`.
    fn hit_test_polygon(&self, poly: &[[f32; 2]]) -> bool;

    /// Translates the entity in-place by `(dx, dy)`.
    fn translate(&mut self, dx: f32, dy: f32);
}

impl Selectable for Atom {
    fn entity_id(&self) -> usize {
        self.id
    }

    fn bounding_box(&self) -> [f32; 4] {
        [
            self.pos[0] - 6.0,
            self.pos[1] - 6.0,
            self.pos[0] + 6.0,
            self.pos[1] + 6.0,
        ]
    }

    fn hit_test_point(&self, pt: [f32; 2], tolerance: f32) -> bool {
        let d = (self.pos[0] - pt[0]).hypot(self.pos[1] - pt[1]);
        d <= tolerance
    }

    fn hit_test_rect(&self, rect: [f32; 4]) -> bool {
        let [rx1, ry1, rx2, ry2] = rect;
        (rx1..=rx2).contains(&self.pos[0]) && (ry1..=ry2).contains(&self.pos[1])
    }

    fn hit_test_polygon(&self, poly: &[[f32; 2]]) -> bool {
        is_point_in_polygon(self.pos, poly)
    }

    fn translate(&mut self, dx: f32, dy: f32) {
        self.pos[0] += dx;
        self.pos[1] += dy;
    }
}

impl Selectable for GraphicEntity {
    fn entity_id(&self) -> usize {
        match self {
            GraphicEntity::Line { id, .. }
            | GraphicEntity::Arrow { id, .. }
            | GraphicEntity::Bracket { id, .. }
            | GraphicEntity::TextBox { id, .. }
            | GraphicEntity::Circle { id, .. }
            | GraphicEntity::Oval { id, .. }
            | GraphicEntity::Rectangle { id, .. }
            | GraphicEntity::Arc { id, .. }
            | GraphicEntity::PlasmidMap { id, .. }
            | GraphicEntity::Curve { id, .. }
            | GraphicEntity::Polygon { id, .. }
            | GraphicEntity::Lobe { id, .. }
            | GraphicEntity::Image { id, .. }
            | GraphicEntity::Path { id, .. }
            | GraphicEntity::Table { id, .. } => *id,
        }
    }

    fn bounding_box(&self) -> [f32; 4] {
        match self {
            GraphicEntity::Line { start, end, .. } | GraphicEntity::Arrow { start, end, .. } => [
                start[0].min(end[0]),
                start[1].min(end[1]),
                start[0].max(end[0]),
                start[1].max(end[1]),
            ],
            GraphicEntity::Bracket { bounds, .. }
            | GraphicEntity::Rectangle { bounds, .. }
            | GraphicEntity::Image { bounds, .. }
            | GraphicEntity::Path { bounds, .. }
            | GraphicEntity::Table { bounds, .. } => *bounds,
            GraphicEntity::TextBox {
                pos,
                spans,
                bounding_box,
                justification,
                rotation_deg,
                line_height_pt,
                max_width,
                ..
            } => bounding_box.unwrap_or_else(|| {
                crate::model::compute_textbox_tight_bbox(
                    *pos,
                    spans,
                    justification.as_deref(),
                    *rotation_deg,
                    *line_height_pt,
                    *max_width,
                )
            }),
            GraphicEntity::Circle { center, radius, .. }
            | GraphicEntity::Arc { center, radius, .. }
            | GraphicEntity::PlasmidMap { center, radius, .. } => [
                center[0] - radius,
                center[1] - radius,
                center[0] + radius,
                center[1] + radius,
            ],
            GraphicEntity::Oval {
                center,
                radius_x,
                radius_y,
                ..
            } => [
                center[0] - radius_x,
                center[1] - radius_y,
                center[0] + radius_x,
                center[1] + radius_y,
            ],
            GraphicEntity::Curve { points, .. } | GraphicEntity::Polygon { points, .. } => {
                if points.is_empty() {
                    return [0.0, 0.0, 0.0, 0.0];
                }
                let mut min_x = f32::INFINITY;
                let mut min_y = f32::INFINITY;
                let mut max_x = f32::NEG_INFINITY;
                let mut max_y = f32::NEG_INFINITY;
                for p in points {
                    min_x = min_x.min(p[0]);
                    min_y = min_y.min(p[1]);
                    max_x = max_x.max(p[0]);
                    max_y = max_y.max(p[1]);
                }
                [min_x, min_y, max_x, max_y]
            }
            GraphicEntity::Lobe { base, tip, .. } => [
                base[0].min(tip[0]),
                base[1].min(tip[1]),
                base[0].max(tip[0]),
                base[1].max(tip[1]),
            ],
        }
    }

    fn hit_test_point(&self, pt: [f32; 2], tolerance: f32) -> bool {
        match self {
            GraphicEntity::Line { start, end, .. } | GraphicEntity::Arrow { start, end, .. } => {
                dist_to_segment(pt, *start, *end) <= tolerance
            }
            GraphicEntity::Bracket { bounds, .. } => {
                dist_to_rect_boundary(pt, *bounds) <= tolerance
            }
            GraphicEntity::TextBox { .. } => {
                let bb = self.bounding_box();
                dist_to_rect(pt, bb) <= tolerance
            }
            GraphicEntity::Circle {
                center,
                radius,
                filled,
                ..
            } => {
                let d = (pt[0] - center[0]).hypot(pt[1] - center[1]);
                if *filled {
                    d <= *radius + tolerance
                } else {
                    (d - radius).abs() <= tolerance
                }
            }
            GraphicEntity::Oval {
                center,
                radius_x,
                radius_y,
                filled,
                ..
            } => {
                let rx = radius_x.max(1e-3);
                let ry = radius_y.max(1e-3);
                let norm = ((pt[0] - center[0]) / rx).powi(2) + ((pt[1] - center[1]) / ry).powi(2);
                if *filled {
                    norm <= 1.0 + (tolerance / rx.min(ry))
                } else {
                    (norm.sqrt() - 1.0).abs() * rx.min(ry) <= tolerance
                }
            }
            GraphicEntity::Rectangle { bounds, filled, .. } => {
                if *filled {
                    dist_to_rect(pt, *bounds) <= tolerance
                } else {
                    dist_to_rect_boundary(pt, *bounds) <= tolerance
                }
            }
            GraphicEntity::Arc {
                center,
                radius,
                start_angle,
                end_angle,
                ..
            } => {
                let d = (pt[0] - center[0]).hypot(pt[1] - center[1]);
                if (d - radius).abs() <= tolerance {
                    let angle = (pt[1] - center[1]).atan2(pt[0] - center[0]).to_degrees();
                    let norm_angle = if angle < 0.0 { angle + 360.0 } else { angle };
                    let s = if *start_angle < 0.0 {
                        start_angle + 360.0
                    } else {
                        *start_angle
                    };
                    let e = if *end_angle < 0.0 {
                        end_angle + 360.0
                    } else {
                        *end_angle
                    };
                    if s <= e {
                        norm_angle >= s && norm_angle <= e
                    } else {
                        norm_angle >= s || norm_angle <= e
                    }
                } else {
                    false
                }
            }
            GraphicEntity::PlasmidMap { center, radius, .. } => {
                let d = (pt[0] - center[0]).hypot(pt[1] - center[1]);
                (d - radius).abs() <= tolerance
            }
            GraphicEntity::Curve { points, filled, .. } => {
                if *filled && is_point_in_polygon(pt, points) {
                    return true;
                }
                for i in 0..points.len().saturating_sub(1) {
                    if dist_to_segment(pt, points[i], points[i + 1]) <= tolerance {
                        return true;
                    }
                }
                false
            }
            GraphicEntity::Polygon { points, filled, .. } => {
                if *filled && is_point_in_polygon(pt, points) {
                    return true;
                }
                let n = points.len();
                for i in 0..n {
                    let p1 = points[i];
                    let p2 = points[(i + 1) % n];
                    if dist_to_segment(pt, p1, p2) <= tolerance {
                        return true;
                    }
                }
                false
            }
            GraphicEntity::Lobe { base, tip, .. } => dist_to_segment(pt, *base, *tip) <= tolerance,
            GraphicEntity::Image { bounds, .. } => dist_to_rect(pt, *bounds) <= tolerance,
            GraphicEntity::Path { bounds, .. } => dist_to_rect(pt, *bounds) <= tolerance,
            GraphicEntity::Table { bounds, .. } => dist_to_rect(pt, *bounds) <= tolerance,
        }
    }

    fn hit_test_rect(&self, rect: [f32; 4]) -> bool {
        match self {
            GraphicEntity::Line { start, end, .. } | GraphicEntity::Arrow { start, end, .. } => {
                line_intersects_rect(*start, *end, rect)
            }
            GraphicEntity::Bracket { bounds, .. }
            | GraphicEntity::Rectangle { bounds, .. }
            | GraphicEntity::Image { bounds, .. }
            | GraphicEntity::Path { bounds, .. }
            | GraphicEntity::Table { bounds, .. } => {
                let [rx1, ry1, rx2, ry2] = rect;
                let [bx1, by1, bx2, by2] = bounds;
                !(bx2 < &rx1 || bx1 > &rx2 || by2 < &ry1 || by1 > &ry2)
            }
            GraphicEntity::TextBox { .. } => {
                let bb = self.bounding_box();
                let [rx1, ry1, rx2, ry2] = rect;
                let [bx1, by1, bx2, by2] = bb;
                !(bx2 < rx1 || bx1 > rx2 || by2 < ry1 || by1 > ry2)
            }
            GraphicEntity::Circle { center, radius, .. }
            | GraphicEntity::PlasmidMap { center, radius, .. } => {
                let bb = [
                    center[0] - radius,
                    center[1] - radius,
                    center[0] + radius,
                    center[1] + radius,
                ];
                let [rx1, ry1, rx2, ry2] = rect;
                !(bb[2] < rx1 || bb[0] > rx2 || bb[3] < ry1 || bb[1] > ry2)
            }
            GraphicEntity::Oval {
                center,
                radius_x,
                radius_y,
                ..
            } => {
                let bb = [
                    center[0] - radius_x,
                    center[1] - radius_y,
                    center[0] + radius_x,
                    center[1] + radius_y,
                ];
                let [rx1, ry1, rx2, ry2] = rect;
                !(bb[2] < rx1 || bb[0] > rx2 || bb[3] < ry1 || bb[1] > ry2)
            }
            GraphicEntity::Arc { center, radius, .. } => {
                let bb = [
                    center[0] - radius,
                    center[1] - radius,
                    center[0] + radius,
                    center[1] + radius,
                ];
                let [rx1, ry1, rx2, ry2] = rect;
                !(bb[2] < rx1 || bb[0] > rx2 || bb[3] < ry1 || bb[1] > ry2)
            }
            GraphicEntity::Curve { points, .. } => {
                for i in 0..points.len().saturating_sub(1) {
                    if line_intersects_rect(points[i], points[i + 1], rect) {
                        return true;
                    }
                }
                false
            }
            GraphicEntity::Polygon { points, .. } => {
                let n = points.len();
                for i in 0..n {
                    if line_intersects_rect(points[i], points[(i + 1) % n], rect) {
                        return true;
                    }
                }
                false
            }
            GraphicEntity::Lobe { base, tip, .. } => line_intersects_rect(*base, *tip, rect),
        }
    }

    fn hit_test_polygon(&self, poly: &[[f32; 2]]) -> bool {
        match self {
            GraphicEntity::Line { start, end, .. } | GraphicEntity::Arrow { start, end, .. } => {
                line_intersects_polygon(*start, *end, poly)
            }
            GraphicEntity::Bracket { bounds, .. }
            | GraphicEntity::Rectangle { bounds, .. }
            | GraphicEntity::Image { bounds, .. }
            | GraphicEntity::Path { bounds, .. }
            | GraphicEntity::Table { bounds, .. } => rect_intersects_polygon(*bounds, poly),
            GraphicEntity::TextBox { .. } => {
                let bb = self.bounding_box();
                rect_intersects_polygon(bb, poly)
            }
            GraphicEntity::Circle { center, radius, .. }
            | GraphicEntity::PlasmidMap { center, radius, .. } => {
                let bb = [
                    center[0] - radius,
                    center[1] - radius,
                    center[0] + radius,
                    center[1] + radius,
                ];
                rect_intersects_polygon(bb, poly)
            }
            GraphicEntity::Oval {
                center,
                radius_x,
                radius_y,
                ..
            } => {
                let bb = [
                    center[0] - radius_x,
                    center[1] - radius_y,
                    center[0] + radius_x,
                    center[1] + radius_y,
                ];
                rect_intersects_polygon(bb, poly)
            }
            GraphicEntity::Arc { center, radius, .. } => {
                let bb = [
                    center[0] - radius,
                    center[1] - radius,
                    center[0] + radius,
                    center[1] + radius,
                ];
                rect_intersects_polygon(bb, poly)
            }
            GraphicEntity::Curve { points, .. } => {
                for i in 0..points.len().saturating_sub(1) {
                    if line_intersects_polygon(points[i], points[i + 1], poly) {
                        return true;
                    }
                }
                false
            }
            GraphicEntity::Polygon { points, .. } => {
                let n = points.len();
                for i in 0..n {
                    if line_intersects_polygon(points[i], points[(i + 1) % n], poly) {
                        return true;
                    }
                }
                false
            }
            GraphicEntity::Lobe { base, tip, .. } => line_intersects_polygon(*base, *tip, poly),
        }
    }

    fn translate(&mut self, dx: f32, dy: f32) {
        match self {
            GraphicEntity::Line { start, end, .. } => {
                start[0] += dx;
                start[1] += dy;
                end[0] += dx;
                end[1] += dy;
            }
            GraphicEntity::Arrow {
                start, end, center, ..
            } => {
                start[0] += dx;
                start[1] += dy;
                end[0] += dx;
                end[1] += dy;
                if let Some(c) = center.as_mut() {
                    c[0] += dx;
                    c[1] += dy;
                }
            }
            GraphicEntity::Bracket { bounds, .. }
            | GraphicEntity::Rectangle { bounds, .. }
            | GraphicEntity::Image { bounds, .. }
            | GraphicEntity::Table { bounds, .. } => {
                bounds[0] += dx;
                bounds[1] += dy;
                bounds[2] += dx;
                bounds[3] += dy;
            }
            GraphicEntity::Path { bounds, offset, .. } => {
                bounds[0] += dx;
                bounds[1] += dy;
                bounds[2] += dx;
                bounds[3] += dy;
                offset[0] += dx;
                offset[1] += dy;
            }
            GraphicEntity::TextBox {
                pos, bounding_box, ..
            } => {
                pos[0] += dx;
                pos[1] += dy;
                if let Some(bb) = bounding_box.as_mut() {
                    bb[0] += dx;
                    bb[1] += dy;
                    bb[2] += dx;
                    bb[3] += dy;
                }
            }
            GraphicEntity::Circle { center, .. }
            | GraphicEntity::Arc { center, .. }
            | GraphicEntity::PlasmidMap { center, .. } => {
                center[0] += dx;
                center[1] += dy;
            }
            GraphicEntity::Oval { center, .. } => {
                center[0] += dx;
                center[1] += dy;
            }
            GraphicEntity::Curve { points, .. } | GraphicEntity::Polygon { points, .. } => {
                for p in points.iter_mut() {
                    p[0] += dx;
                    p[1] += dy;
                }
            }
            GraphicEntity::Lobe { base, tip, .. } => {
                base[0] += dx;
                base[1] += dy;
                tip[0] += dx;
                tip[1] += dy;
            }
        }
    }
}

impl Selectable for ReactionArrow {
    fn entity_id(&self) -> usize {
        self.id
    }

    fn bounding_box(&self) -> [f32; 4] {
        [
            self.start_pos[0].min(self.end_pos[0]),
            self.start_pos[1].min(self.end_pos[1]),
            self.start_pos[0].max(self.end_pos[0]),
            self.start_pos[1].max(self.end_pos[1]),
        ]
    }

    fn hit_test_point(&self, pt: [f32; 2], tolerance: f32) -> bool {
        dist_to_segment(pt, self.start_pos, self.end_pos) <= tolerance
    }

    fn hit_test_rect(&self, rect: [f32; 4]) -> bool {
        line_intersects_rect(self.start_pos, self.end_pos, rect)
    }

    fn hit_test_polygon(&self, poly: &[[f32; 2]]) -> bool {
        line_intersects_polygon(self.start_pos, self.end_pos, poly)
    }

    fn translate(&mut self, dx: f32, dy: f32) {
        self.start_pos[0] += dx;
        self.start_pos[1] += dy;
        self.end_pos[0] += dx;
        self.end_pos[1] += dy;
    }
}

impl Selectable for DrawingBracket {
    fn entity_id(&self) -> usize {
        self.id
    }

    fn bounding_box(&self) -> [f32; 4] {
        [
            self.start_pos[0].min(self.end_pos[0]),
            self.start_pos[1].min(self.end_pos[1]),
            self.start_pos[0].max(self.end_pos[0]),
            self.start_pos[1].max(self.end_pos[1]),
        ]
    }

    fn hit_test_point(&self, pt: [f32; 2], tolerance: f32) -> bool {
        let b = self.bounding_box();
        dist_to_rect_boundary(pt, b) <= tolerance
    }

    fn hit_test_rect(&self, rect: [f32; 4]) -> bool {
        let b = self.bounding_box();
        let [rx1, ry1, rx2, ry2] = rect;
        let [bx1, by1, bx2, by2] = b;
        !(bx2 < rx1 || bx1 > rx2 || by2 < ry1 || by1 > ry2)
    }

    fn hit_test_polygon(&self, poly: &[[f32; 2]]) -> bool {
        rect_intersects_polygon(self.bounding_box(), poly)
    }

    fn translate(&mut self, dx: f32, dy: f32) {
        self.start_pos[0] += dx;
        self.start_pos[1] += dy;
        self.end_pos[0] += dx;
        self.end_pos[1] += dy;
    }
}

impl Selectable for DrawingShape {
    fn entity_id(&self) -> usize {
        self.id
    }

    fn bounding_box(&self) -> [f32; 4] {
        [
            self.start_pos[0].min(self.end_pos[0]),
            self.start_pos[1].min(self.end_pos[1]),
            self.start_pos[0].max(self.end_pos[0]),
            self.start_pos[1].max(self.end_pos[1]),
        ]
    }

    fn hit_test_point(&self, pt: [f32; 2], tolerance: f32) -> bool {
        let b = self.bounding_box();
        if self.shape_type == "line" {
            dist_to_segment(pt, self.start_pos, self.end_pos) <= tolerance
        } else if self.fill_color.is_some() {
            dist_to_rect(pt, b) <= tolerance
        } else {
            dist_to_rect_boundary(pt, b) <= tolerance
        }
    }

    fn hit_test_rect(&self, rect: [f32; 4]) -> bool {
        if self.shape_type == "line" {
            line_intersects_rect(self.start_pos, self.end_pos, rect)
        } else {
            let b = self.bounding_box();
            let [rx1, ry1, rx2, ry2] = rect;
            let [bx1, by1, bx2, by2] = b;
            !(bx2 < rx1 || bx1 > rx2 || by2 < ry1 || by1 > ry2)
        }
    }

    fn hit_test_polygon(&self, poly: &[[f32; 2]]) -> bool {
        if self.shape_type == "line" {
            line_intersects_polygon(self.start_pos, self.end_pos, poly)
        } else {
            rect_intersects_polygon(self.bounding_box(), poly)
        }
    }

    fn translate(&mut self, dx: f32, dy: f32) {
        self.start_pos[0] += dx;
        self.start_pos[1] += dy;
        self.end_pos[0] += dx;
        self.end_pos[1] += dy;
    }
}

impl Selectable for TextAnnotation {
    fn entity_id(&self) -> usize {
        self.id
    }

    fn bounding_box(&self) -> [f32; 4] {
        self.bounding_box.unwrap_or([
            self.pos[0],
            self.pos[1],
            self.pos[0] + 40.0,
            self.pos[1] + 16.0,
        ])
    }

    fn hit_test_point(&self, pt: [f32; 2], tolerance: f32) -> bool {
        let bb = self.bounding_box();
        dist_to_rect(pt, bb) <= tolerance
    }

    fn hit_test_rect(&self, rect: [f32; 4]) -> bool {
        let bb = self.bounding_box();
        let [rx1, ry1, rx2, ry2] = rect;
        let [bx1, by1, bx2, by2] = bb;
        !(bx2 < rx1 || bx1 > rx2 || by2 < ry1 || by1 > ry2)
    }

    fn hit_test_polygon(&self, poly: &[[f32; 2]]) -> bool {
        rect_intersects_polygon(self.bounding_box(), poly)
    }

    fn translate(&mut self, dx: f32, dy: f32) {
        self.pos[0] += dx;
        self.pos[1] += dy;
        if let Some(bb) = self.bounding_box.as_mut() {
            bb[0] += dx;
            bb[1] += dy;
            bb[2] += dx;
            bb[3] += dy;
        }
    }
}
