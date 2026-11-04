use super::drawing::{draw_filled_polygon, draw_thick_line};
use image::{Rgba, RgbaImage};

pub fn render_path_on_image(
    img: &mut RgbaImage,
    path_d: &str,
    scale: f32,
    offset_x: f32,
    offset_y: f32,
    stroke_color: Option<Rgba<u8>>,
    fill_color: Option<Rgba<u8>>,
    stroke_radius: i32,
) {
    let to_px = |p: [f32; 2]| -> [f32; 2] { [p[0] * scale + offset_x, p[1] * scale + offset_y] };

    let mut contours: Vec<Vec<[f32; 2]>> = Vec::new();
    let mut current_contour: Vec<[f32; 2]> = Vec::new();
    let mut cur_pt = [0.0f32, 0.0f32];
    let mut start_pt = [0.0f32, 0.0f32];

    let commands = parse_svg_path_commands(path_d);
    for (cmd, args) in commands {
        match cmd {
            'M' => {
                if !current_contour.is_empty() {
                    contours.push(std::mem::take(&mut current_contour));
                }
                if args.len() >= 2 {
                    cur_pt = [args[0], args[1]];
                    start_pt = cur_pt;
                    current_contour.push(to_px(cur_pt));
                }
            }
            'L' => {
                for chunk in args.chunks_exact(2) {
                    cur_pt = [chunk[0], chunk[1]];
                    current_contour.push(to_px(cur_pt));
                }
            }
            'C' => {
                for chunk in args.chunks_exact(6) {
                    let p0 = cur_pt;
                    let p1 = [chunk[0], chunk[1]];
                    let p2 = [chunk[2], chunk[3]];
                    let p3 = [chunk[4], chunk[5]];
                    for step in 1..=16 {
                        let t = step as f32 / 16.0;
                        let it = 1.0 - t;
                        let x = it * it * it * p0[0]
                            + 3.0 * it * it * t * p1[0]
                            + 3.0 * it * t * t * p2[0]
                            + t * t * t * p3[0];
                        let y = it * it * it * p0[1]
                            + 3.0 * it * it * t * p1[1]
                            + 3.0 * it * t * t * p2[1]
                            + t * t * t * p3[1];
                        current_contour.push(to_px([x, y]));
                    }
                    cur_pt = p3;
                }
            }
            'Z' | 'z' => {
                if !current_contour.is_empty() {
                    current_contour.push(to_px(start_pt));
                    contours.push(std::mem::take(&mut current_contour));
                }
                cur_pt = start_pt;
            }
            _ => {}
        }
    }
    if !current_contour.is_empty() {
        contours.push(current_contour);
    }

    if let Some(fc) = fill_color {
        for c in &contours {
            if c.len() >= 3 {
                draw_filled_polygon(img, c, fc);
            }
        }
    }

    if let Some(sc) = stroke_color {
        for c in &contours {
            for i in 0..c.len().saturating_sub(1) {
                draw_thick_line(
                    img,
                    c[i][0],
                    c[i][1],
                    c[i + 1][0],
                    c[i + 1][1],
                    stroke_radius,
                    sc,
                );
            }
        }
    }
}

pub fn parse_svg_path_commands(d: &str) -> Vec<(char, Vec<f32>)> {
    let mut result = Vec::new();
    let mut current_cmd = ' ';
    let mut current_numbers = Vec::new();
    let mut num_buf = String::new();

    let flush_num = |buf: &mut String, nums: &mut Vec<f32>| {
        if !buf.is_empty() {
            if let Ok(v) = buf.parse::<f32>() {
                nums.push(v);
            }
            buf.clear();
        }
    };

    let flush_cmd = |cmd: &mut char, nums: &mut Vec<f32>, res: &mut Vec<(char, Vec<f32>)>| {
        if *cmd != ' ' {
            res.push((*cmd, std::mem::take(nums)));
            *cmd = ' ';
        }
    };

    for ch in d.chars() {
        if ch.is_ascii_alphabetic() && ch != 'e' && ch != 'E' {
            flush_num(&mut num_buf, &mut current_numbers);
            flush_cmd(&mut current_cmd, &mut current_numbers, &mut result);
            current_cmd = ch;
        } else if ch == ',' || ch.is_whitespace() {
            flush_num(&mut num_buf, &mut current_numbers);
        } else if ch == '-' {
            flush_num(&mut num_buf, &mut current_numbers);
            num_buf.push(ch);
        } else {
            num_buf.push(ch);
        }
    }
    flush_num(&mut num_buf, &mut current_numbers);
    flush_cmd(&mut current_cmd, &mut current_numbers, &mut result);

    result
}
