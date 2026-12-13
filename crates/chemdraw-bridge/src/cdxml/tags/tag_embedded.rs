//! Tag Handler for `<embeddedobject>`
//!
//! Decodes hex-encoded PNG and JPEG raster images embedded directly in CDXML files
//! into RGBA buffers for compositing at exact `BoundingBox` coordinates.

use crate::cdxml::tree::XmlNode;
use crate::model::GraphicEntity;

/// Decode an uppercase/lowercase hexadecimal payload into raw bytes
pub fn decode_hex_bytes(hex_str: &str) -> Option<Vec<u8>> {
    let mut bytes = Vec::with_capacity(hex_str.len() / 2);
    let mut hi: Option<u8> = None;

    for b in hex_str.bytes() {
        let nibble = match b {
            b'0'..=b'9' => b - b'0',
            b'a'..=b'f' => b - b'a' + 10,
            b'A'..=b'F' => b - b'A' + 10,
            b' ' | b'\n' | b'\r' | b'\t' => continue,
            _ => return None,
        };
        if let Some(h) = hi {
            bytes.push((h << 4) | nibble);
            hi = None;
        } else {
            hi = Some(nibble);
        }
    }

    if bytes.is_empty() { None } else { Some(bytes) }
}

/// Parse `<embeddedobject ...>` element into `GraphicEntity::Image`
pub fn parse_embedded_object(
    node: &XmlNode,
    offset: [f32; 2],
    z: usize,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
) {
    let bounds = super::tag_graphic::parse_bbox(node.attr("BoundingBox"), offset);
    let payload = node.attr("PNG").or_else(|| node.attr("JPEG"));
    let Some(hex_data) = payload else {
        return;
    };
    let Some(raw_bytes) = decode_hex_bytes(hex_data) else {
        return;
    };
    let Ok(dyn_img) = image::load_from_memory(&raw_bytes) else {
        return;
    };
    let rgba_img = dyn_img.to_rgba8();
    let (width, height) = rgba_img.dimensions();
    if width == 0 || height == 0 {
        return;
    }

    graphics.push((
        z,
        GraphicEntity::Image {
            id: *next_id,
            bounds,
            width,
            height,
            rgba: rgba_img.into_raw(),
        },
    ));
    *next_id += 1;
}
