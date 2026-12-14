//! Geometric Predicates and Hit-Testing Math for Selection

use crate::model::{Atom, Bond};
use std::collections::HashMap;

/// Tests whether a 2D point lies within an arbitrary 2D polygon using ray-casting.
pub fn is_point_in_polygon(point: [f32; 2], polygon: &[[f32; 2]]) -> bool {
    if polygon.len() < 3 || !point[0].is_finite() || !point[1].is_finite() {
        return false;
    }
    let [x, y] = point;
    let mut inside = false;
    let mut j = polygon.len() - 1;
    for i in 0..polygon.len() {
        let [xi, yi] = polygon[i];
        let [xj, yj] = polygon[j];

        if !xi.is_finite() || !yi.is_finite() || !xj.is_finite() || !yj.is_finite() {
            j = i;
            continue;
        }

        let intersect =
            ((yi > y) != (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi + 1e-9) + xi);
        if intersect {
            inside = !inside;
        }
        j = i;
    }
    inside
}

/// Computes orientation of triplet (p, q, r).
/// Returns:
///  0 -> collinear
///  1 -> clockwise
///  2 -> counterclockwise
fn orientation(p: [f32; 2], q: [f32; 2], r: [f32; 2]) -> i32 {
    let val = (q[1] - p[1]) * (r[0] - q[0]) - (q[0] - p[0]) * (r[1] - q[1]);
    if val.abs() < 1e-5 {
        0
    } else if val > 0.0 {
        1
    } else {
        2
    }
}

/// Checks if point q lies on segment pr (given that p, q, r are collinear).
fn on_segment(p: [f32; 2], q: [f32; 2], r: [f32; 2]) -> bool {
    q[0] <= p[0].max(r[0]) + 1e-4
        && q[0] >= p[0].min(r[0]) - 1e-4
        && q[1] <= p[1].max(r[1]) + 1e-4
        && q[1] >= p[1].min(r[1]) - 1e-4
}

/// Tests whether segment p1-q1 intersects segment p2-q2.
pub fn segments_intersect(p1: [f32; 2], q1: [f32; 2], p2: [f32; 2], q2: [f32; 2]) -> bool {
    let o1 = orientation(p1, q1, p2);
    let o2 = orientation(p1, q1, q2);
    let o3 = orientation(p2, q2, p1);
    let o4 = orientation(p2, q2, q1);

    // General case: segments cross each other
    if o1 != o2 && o3 != o4 {
        return true;
    }

    // Special cases: collinear points
    if o1 == 0 && on_segment(p1, p2, q1) {
        return true;
    }
    if o2 == 0 && on_segment(p1, q2, q1) {
        return true;
    }
    if o3 == 0 && on_segment(p2, p1, q2) {
        return true;
    }
    if o4 == 0 && on_segment(p2, q1, q2) {
        return true;
    }

    false
}

/// Tests whether a line segment from `p1` to `p2` intersects or is contained within an axis-aligned bounding box `[min_x, min_y, max_x, max_y]`.
pub fn line_intersects_rect(p1: [f32; 2], p2: [f32; 2], rect: [f32; 4]) -> bool {
    let [rx1, ry1, rx2, ry2] = rect;

    // 1. Both endpoints inside
    if (rx1..=rx2).contains(&p1[0])
        && (ry1..=ry2).contains(&p1[1])
        && (rx1..=rx2).contains(&p2[0])
        && (ry1..=ry2).contains(&p2[1])
    {
        return true;
    }

    // 2. Either endpoint inside
    if ((rx1..=rx2).contains(&p1[0]) && (ry1..=ry2).contains(&p1[1]))
        || ((rx1..=rx2).contains(&p2[0]) && (ry1..=ry2).contains(&p2[1]))
    {
        return true;
    }

    // 3. Line segment intersects any of the 4 edges of the rectangle
    let top_left = [rx1, ry1];
    let top_right = [rx2, ry1];
    let bottom_left = [rx1, ry2];
    let bottom_right = [rx2, ry2];

    segments_intersect(p1, p2, top_left, top_right)
        || segments_intersect(p1, p2, top_right, bottom_right)
        || segments_intersect(p1, p2, bottom_right, bottom_left)
        || segments_intersect(p1, p2, bottom_left, top_left)
}

/// Tests whether an axis-aligned bounding box intersects an arbitrary 2D polygon.
pub fn rect_intersects_polygon(rect: [f32; 4], polygon: &[[f32; 2]]) -> bool {
    let [rx1, ry1, rx2, ry2] = rect;
    let corners = [[rx1, ry1], [rx2, ry1], [rx2, ry2], [rx1, ry2]];

    // Case 1: Any corner of the rect is inside the polygon
    for corner in &corners {
        if is_point_in_polygon(*corner, polygon) {
            return true;
        }
    }

    // Case 2: Any vertex of the polygon is inside the rect
    for pt in polygon {
        if (rx1..=rx2).contains(&pt[0]) && (ry1..=ry2).contains(&pt[1]) {
            return true;
        }
    }

    // Case 3: Any edge of the rect intersects any edge of the polygon
    let rect_edges = [
        (corners[0], corners[1]),
        (corners[1], corners[2]),
        (corners[2], corners[3]),
        (corners[3], corners[0]),
    ];

    let n = polygon.len();
    for i in 0..n {
        let p_edge_start = polygon[i];
        let p_edge_end = polygon[(i + 1) % n];
        for (r_start, r_end) in &rect_edges {
            if segments_intersect(*r_start, *r_end, p_edge_start, p_edge_end) {
                return true;
            }
        }
    }

    false
}

/// Tests whether a line segment intersects an arbitrary 2D polygon (interior or boundary).
pub fn line_intersects_polygon(p1: [f32; 2], p2: [f32; 2], polygon: &[[f32; 2]]) -> bool {
    if is_point_in_polygon(p1, polygon) || is_point_in_polygon(p2, polygon) {
        return true;
    }
    let n = polygon.len();
    for i in 0..n {
        let poly_start = polygon[i];
        let poly_end = polygon[(i + 1) % n];
        if segments_intersect(p1, p2, poly_start, poly_end) {
            return true;
        }
    }
    false
}

/// Computes the minimum Euclidean distance from a point `pt` to the 4 boundary strokes of a rectangle `[rx1, ry1, rx2, ry2]`.
pub fn dist_to_rect_boundary(pt: [f32; 2], bounds: [f32; 4]) -> f32 {
    let [rx1, ry1, rx2, ry2] = bounds;
    let top_left = [rx1, ry1];
    let top_right = [rx2, ry1];
    let bottom_left = [rx1, ry2];
    let bottom_right = [rx2, ry2];

    let d_top = dist_to_segment(pt, top_left, top_right);
    let d_right = dist_to_segment(pt, top_right, bottom_right);
    let d_bottom = dist_to_segment(pt, bottom_right, bottom_left);
    let d_left = dist_to_segment(pt, bottom_left, top_left);

    d_top.min(d_right).min(d_bottom).min(d_left)
}

/// Computes the minimum Euclidean distance from a point `pt` to an axis-aligned box (interior is 0.0).
pub fn dist_to_rect(pt: [f32; 2], rect: [f32; 4]) -> f32 {
    let dx = if pt[0] < rect[0] {
        rect[0] - pt[0]
    } else if pt[0] > rect[2] {
        pt[0] - rect[2]
    } else {
        0.0
    };
    let dy = if pt[1] < rect[1] {
        rect[1] - pt[1]
    } else if pt[1] > rect[3] {
        pt[1] - rect[3]
    } else {
        0.0
    };
    dx.hypot(dy)
}

/// Computes the shortest distance from a 2D point `p` to a line segment between `a` and `b`.
pub fn dist_to_segment(p: [f32; 2], a: [f32; 2], b: [f32; 2]) -> f32 {
    let dx = b[0] - a[0];
    let dy = b[1] - a[1];
    let len_sq = dx * dx + dy * dy;

    if len_sq < 1e-6 {
        let ex = p[0] - a[0];
        let ey = p[1] - a[1];
        return (ex * ex + ey * ey).sqrt();
    }

    let t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len_sq;
    let t_clamped = t.clamp(0.0, 1.0);

    let proj_x = a[0] + t_clamped * dx;
    let proj_y = a[1] + t_clamped * dy;

    let ex = p[0] - proj_x;
    let ey = p[1] - proj_y;
    (ex * ex + ey * ey).sqrt()
}

/// 2D Spatial Hash Grid for high-throughput O(1) hit testing and proximity queries.
pub struct SpatialGrid2D {
    cell_size: f32,
    atom_cells: HashMap<(i32, i32), Vec<usize>>,
    bond_cells: HashMap<(i32, i32), Vec<usize>>,
}

impl SpatialGrid2D {
    pub fn new(cell_size: f32) -> Self {
        Self {
            cell_size: cell_size.max(10.0),
            atom_cells: HashMap::new(),
            bond_cells: HashMap::new(),
        }
    }

    #[inline]
    fn to_cell(&self, pos: [f32; 2]) -> (i32, i32) {
        (
            (pos[0] / self.cell_size).floor() as i32,
            (pos[1] / self.cell_size).floor() as i32,
        )
    }

    /// Build spatial hash index from molecule atoms and bonds in O(N + B)
    pub fn build(atoms: &[Atom], bonds: &[Bond], cell_size: f32) -> Self {
        let mut index = Self::new(cell_size);

        for atom in atoms {
            let cell = index.to_cell(atom.pos);
            index.atom_cells.entry(cell).or_default().push(atom.id);
        }

        // Create quick atom lookup table for bond positions
        let atom_pos_map: HashMap<usize, [f32; 2]> = atoms.iter().map(|a| (a.id, a.pos)).collect();

        for bond in bonds {
            if let (Some(&p1), Some(&p2)) = (
                atom_pos_map.get(&bond.source),
                atom_pos_map.get(&bond.target),
            ) {
                let c1 = index.to_cell(p1);
                let c2 = index.to_cell(p2);
                let min_x = c1.0.min(c2.0);
                let max_x = c1.0.max(c2.0);
                let min_y = c1.1.min(c2.1);
                let max_y = c1.1.max(c2.1);

                for x in min_x..=max_x {
                    for y in min_y..=max_y {
                        index.bond_cells.entry((x, y)).or_default().push(bond.id);
                    }
                }
            }
        }

        index
    }

    /// Query nearest atom within radius in O(1) expected time
    pub fn find_atom_at(&self, pos: [f32; 2], radius: f32, atoms: &[Atom]) -> Option<usize> {
        let r_sq = radius * radius;
        let min_cell = self.to_cell([pos[0] - radius, pos[1] - radius]);
        let max_cell = self.to_cell([pos[0] + radius, pos[1] + radius]);

        let mut closest_id = None;
        let mut closest_d_sq = r_sq;

        for cx in min_cell.0..=max_cell.0 {
            for cy in min_cell.1..=max_cell.1 {
                if let Some(ids) = self.atom_cells.get(&(cx, cy)) {
                    for &id in ids {
                        let atom = if id < atoms.len() && atoms[id].id == id {
                            Some(&atoms[id])
                        } else if id > 0 && id - 1 < atoms.len() && atoms[id - 1].id == id {
                            Some(&atoms[id - 1])
                        } else {
                            atoms.iter().find(|a| a.id == id)
                        };
                        if let Some(atom) = atom {
                            let dx = atom.pos[0] - pos[0];
                            let dy = atom.pos[1] - pos[1];
                            let d_sq = dx * dx + dy * dy;
                            if d_sq <= closest_d_sq {
                                closest_d_sq = d_sq;
                                closest_id = Some(id);
                            }
                        }
                    }
                }
            }
        }

        closest_id
    }

    /// Query nearest bond within threshold in O(1) expected time
    pub fn find_bond_at(
        &self,
        pos: [f32; 2],
        threshold: f32,
        bonds: &[Bond],
        get_atom_pos: impl Fn(usize) -> Option<[f32; 2]>,
    ) -> Option<usize> {
        let cell = self.to_cell(pos);
        let mut closest_id = None;
        let mut closest_dist = threshold;

        for cx in (cell.0 - 1)..=(cell.0 + 1) {
            for cy in (cell.1 - 1)..=(cell.1 + 1) {
                if let Some(ids) = self.bond_cells.get(&(cx, cy)) {
                    for &id in ids {
                        let bond = if id < bonds.len() && bonds[id].id == id {
                            Some(&bonds[id])
                        } else if id > 0 && id - 1 < bonds.len() && bonds[id - 1].id == id {
                            Some(&bonds[id - 1])
                        } else {
                            bonds.iter().find(|b| b.id == id)
                        };
                        if let Some(bond) = bond
                            && let (Some(p1), Some(p2)) =
                                (get_atom_pos(bond.source), get_atom_pos(bond.target))
                        {
                            let dist = dist_to_segment(pos, p1, p2);
                            if dist <= closest_dist {
                                closest_dist = dist;
                                closest_id = Some(id);
                            }
                        }
                    }
                }
            }
        }

        closest_id
    }
}
