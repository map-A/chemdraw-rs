/// ChemDraw color fade algorithm for Shaded fills and tints
pub fn fade_color(hex: &str, fade_percent: Option<f32>) -> String {
    let p = fade_percent.unwrap_or(300.0).clamp(0.0, 1000.0) / 1000.0;
    let s = hex.trim_start_matches('#');
    if s.len() == 6 {
        if let (Ok(r), Ok(g), Ok(b)) = (
            u8::from_str_radix(&s[0..2], 16),
            u8::from_str_radix(&s[2..4], 16),
            u8::from_str_radix(&s[4..6], 16),
        ) {
            let rf = ((r as f32) * p + 255.0 * (1.0 - p))
                .round()
                .clamp(0.0, 255.0) as u8;
            let gf = ((g as f32) * p + 255.0 * (1.0 - p))
                .round()
                .clamp(0.0, 255.0) as u8;
            let bf = ((b as f32) * p + 255.0 * (1.0 - p))
                .round()
                .clamp(0.0, 255.0) as u8;
            return format!("#{:02x}{:02x}{:02x}", rf, gf, bf);
        }
    }
    hex.to_string()
}

pub fn curve_to_svg_path(
    pts_str: &str,
    closed: bool,
    offset: [f32; 2],
) -> Option<(String, [f32; 2], [f32; 2])> {
    let vals: Vec<f32> = pts_str
        .split_whitespace()
        .filter_map(|x| x.parse().ok())
        .collect();
    if vals.len() < 2 || vals.len() % 2 != 0 {
        return None;
    }
    let pts: Vec<[f32; 2]> = vals
        .chunks_exact(2)
        .map(|c| [c[0] + offset[0], c[1] + offset[1]])
        .collect();
    let n_knots = pts.len() / 3;
    if n_knots < 1 {
        return None;
    }

    let mut min_x = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_y = f32::NEG_INFINITY;
    for pt in &pts {
        min_x = min_x.min(pt[0]);
        max_x = max_x.max(pt[0]);
        min_y = min_y.min(pt[1]);
        max_y = max_y.max(pt[1]);
    }

    let mut d = String::new();
    let p0 = pts[1];
    d.push_str(&format!("M {:.2} {:.2}", p0[0], p0[1]));

    for k in 0..(n_knots - 1) {
        let cp1 = pts[3 * k + 2];
        let cp2 = pts[3 * (k + 1)];
        let p_next = pts[3 * (k + 1) + 1];
        d.push_str(&format!(
            " C {:.2} {:.2} {:.2} {:.2} {:.2} {:.2}",
            cp1[0], cp1[1], cp2[0], cp2[1], p_next[0], p_next[1]
        ));
    }

    if closed {
        let cp1 = pts[3 * (n_knots - 1) + 2];
        let cp2 = pts[0];
        let p_first = pts[1];
        d.push_str(&format!(
            " C {:.2} {:.2} {:.2} {:.2} {:.2} {:.2} Z",
            cp1[0], cp1[1], cp2[0], cp2[1], p_first[0], p_first[1]
        ));
    }

    Some((d, [min_x, min_y], [max_x, max_y]))
}

pub fn parse_2d_point(s: &str) -> [f32; 2] {
    let parts: Vec<f32> = s
        .split_whitespace()
        .filter_map(|x| x.parse().ok())
        .collect();
    if parts.len() >= 2 {
        [parts[0], parts[1]]
    } else {
        [0.0, 0.0]
    }
}

pub fn parse_3d_point(s: &str) -> [f32; 2] {
    parse_2d_point(s)
}

pub fn parse_bbox(s: &str) -> [f32; 4] {
    let parts: Vec<f32> = s
        .split_whitespace()
        .filter_map(|x| x.parse().ok())
        .collect();
    if parts.len() >= 4 {
        [parts[0], parts[1], parts[2], parts[3]]
    } else {
        [0.0, 0.0, 0.0, 0.0]
    }
}

pub fn lookup_color(color_attr: Option<&str>, color_table: &[String]) -> Option<String> {
    let val = color_attr?;
    if let Ok(idx) = val.parse::<usize>() {
        if idx < color_table.len() {
            return Some(color_table[idx].clone());
        }
    }
    if val.starts_with('#') || val.starts_with("rgb") {
        return Some(val.to_string());
    }
    None
}

pub fn decode_hex_stream(hex: &str) -> Option<Vec<u8>> {
    let hex_bytes = hex.as_bytes();
    if hex_bytes.len() % 2 != 0 {
        return None;
    }
    let mut out = Vec::with_capacity(hex_bytes.len() / 2);
    for chunk in hex_bytes.chunks_exact(2) {
        let hi = match chunk[0] {
            b'0'..=b'9' => chunk[0] - b'0',
            b'a'..=b'f' => chunk[0] - b'a' + 10,
            b'A'..=b'F' => chunk[0] - b'A' + 10,
            _ => return None,
        };
        let lo = match chunk[1] {
            b'0'..=b'9' => chunk[1] - b'0',
            b'a'..=b'f' => chunk[1] - b'a' + 10,
            b'A'..=b'F' => chunk[1] - b'A' + 10,
            _ => return None,
        };
        out.push((hi << 4) | lo);
    }
    Some(out)
}
