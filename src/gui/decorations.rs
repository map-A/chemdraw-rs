use eframe::egui::{Color32, FontId, Painter, Pos2, Stroke, Vec2};

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum ArrowType {
    NormalForward,
    EquilibriumDouble,
    ResonanceBothWays,
    RetrosynthesisOpen,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum BracketType {
    SquareBracket, // [ ]_n for polymers
    Parenthesis,   // ( )
}

/// Draw chemical reaction arrows
pub fn draw_reaction_arrow(
    painter: &Painter,
    start: Pos2,
    end: Pos2,
    arrow_type: ArrowType,
    color: Color32,
    stroke_width: f32,
) {
    let dir = end - start;
    let len = dir.length();
    if len < 5.0 {
        return;
    }
    let norm = dir / len;
    let perp = Vec2::new(-norm.y, norm.x);

    let head_size = 12.0f32.min(len * 0.3);
    let stroke = Stroke::new(stroke_width, color);

    match arrow_type {
        ArrowType::NormalForward => {
            painter.line_segment([start, end], stroke);
            let h1 = end - norm * head_size + perp * (head_size * 0.45);
            let h2 = end - norm * head_size - perp * (head_size * 0.45);
            painter.line_segment([end, h1], stroke);
            painter.line_segment([end, h2], stroke);
        }
        ArrowType::EquilibriumDouble => {
            let offset = perp * 3.5;
            // Forward half-arrow (top)
            painter.line_segment([start + offset, end + offset], stroke);
            let h1 = end + offset - norm * head_size + perp * (head_size * 0.45);
            painter.line_segment([end + offset, h1], stroke);

            // Backward half-arrow (bottom)
            painter.line_segment([end - offset, start - offset], stroke);
            let h2 = start - offset + norm * head_size - perp * (head_size * 0.45);
            painter.line_segment([start - offset, h2], stroke);
        }
        ArrowType::ResonanceBothWays => {
            painter.line_segment([start, end], stroke);
            // Head at end
            let h1 = end - norm * head_size + perp * (head_size * 0.45);
            let h2 = end - norm * head_size - perp * (head_size * 0.45);
            painter.line_segment([end, h1], stroke);
            painter.line_segment([end, h2], stroke);

            // Head at start
            let s1 = start + norm * head_size + perp * (head_size * 0.45);
            let s2 = start + norm * head_size - perp * (head_size * 0.45);
            painter.line_segment([start, s1], stroke);
            painter.line_segment([start, s2], stroke);
        }
        ArrowType::RetrosynthesisOpen => {
            let offset = perp * 4.0;
            painter.line_segment([start + offset, end + offset], stroke);
            painter.line_segment([start - offset, end - offset], stroke);
            let tip = end + norm * (head_size * 0.5);
            painter.line_segment([end + offset, tip], stroke);
            painter.line_segment([end - offset, tip], stroke);
        }
    }
}

/// Draw polymer repeating unit brackets e.g. [ ... ]_n
pub fn draw_polymer_brackets(
    painter: &Painter,
    left_x: f32,
    right_x: f32,
    top_y: f32,
    bottom_y: f32,
    subscript: &str,
    color: Color32,
    stroke_width: f32,
) {
    let arm_len = 10.0;
    let stroke = Stroke::new(stroke_width, color);

    // Left Bracket [
    painter.line_segment([Pos2::new(left_x + arm_len, top_y), Pos2::new(left_x, top_y)], stroke);
    painter.line_segment([Pos2::new(left_x, top_y), Pos2::new(left_x, bottom_y)], stroke);
    painter.line_segment([Pos2::new(left_x, bottom_y), Pos2::new(left_x + arm_len, bottom_y)], stroke);

    // Right Bracket ]
    painter.line_segment([Pos2::new(right_x - arm_len, top_y), Pos2::new(right_x, top_y)], stroke);
    painter.line_segment([Pos2::new(right_x, top_y), Pos2::new(right_x, bottom_y)], stroke);
    painter.line_segment([Pos2::new(right_x, bottom_y), Pos2::new(right_x - arm_len, bottom_y)], stroke);

    // Subscript text (e.g. "n")
    if !subscript.is_empty() {
        painter.text(
            Pos2::new(right_x + 8.0, bottom_y - 2.0),
            eframe::egui::Align2::LEFT_CENTER,
            subscript,
            FontId::proportional(12.0),
            color,
        );
    }
}
