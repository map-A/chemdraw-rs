//! Pure-Rust Typography Measurement & Antialiased Rasterization Engine
//!
//! - On macOS (`target_os = "macos"`): Binds directly to Apple's system `CoreText` and
//!   `CoreGraphics` frameworks from Rust (zero C++ shim), preserving 1:1 subpixel metrics
//!   and grayscale glyph anti-aliasing with official macOS `ChemDraw.app`.
//! - On Windows / Linux / other targets: Uses pure-Rust `fontdb` + `ab_glyph` vector outline
//!   metrics and premultiplied RGBA coverage rasterization.

#[cfg(target_os = "macos")]
mod macos_coretext {
    use std::ffi::{CString, c_char, c_void};
    use std::ptr;

    type CFTypeRef = *const c_void;
    type CFAllocatorRef = *const c_void;
    type CFStringRef = *const c_void;
    type CFDictionaryRef = *const c_void;
    type CFAttributedStringRef = *const c_void;
    type CTFontRef = *const c_void;
    type CTLineRef = *const c_void;
    type CGColorSpaceRef = *const c_void;
    type CGColorRef = *const c_void;
    type CGContextRef = *mut c_void;
    type CGFloat = f64;
    type CFIndex = isize;
    type CFStringEncoding = u32;
    type CTFontSymbolicTraits = u32;

    const K_CF_STRING_ENCODING_UTF8: CFStringEncoding = 0x0800_0100;
    const K_CT_FONT_TRAIT_ITALIC: CTFontSymbolicTraits = 1 << 0;
    const K_CT_FONT_TRAIT_BOLD: CTFontSymbolicTraits = 1 << 1;
    const K_CG_IMAGE_ALPHA_PREMULTIPLIED_LAST: u32 = 1;
    const K_CG_BITMAP_BYTE_ORDER_32_BIG: u32 = 4 << 12;

    #[link(name = "CoreFoundation", kind = "framework")]
    unsafe extern "C" {
        static kCFAllocatorDefault: CFAllocatorRef;
        static kCFTypeDictionaryKeyCallBacks: u8;
        static kCFTypeDictionaryValueCallBacks: u8;

        fn CFRelease(cf: CFTypeRef);
        fn CFStringCreateWithCString(
            alloc: CFAllocatorRef,
            c_str: *const c_char,
            encoding: CFStringEncoding,
        ) -> CFStringRef;
        fn CFDictionaryCreate(
            allocator: CFAllocatorRef,
            keys: *const *const c_void,
            values: *const *const c_void,
            num_values: CFIndex,
            key_callbacks: *const c_void,
            value_callbacks: *const c_void,
        ) -> CFDictionaryRef;
        fn CFAttributedStringCreate(
            alloc: CFAllocatorRef,
            str_ref: CFStringRef,
            attributes: CFDictionaryRef,
        ) -> CFAttributedStringRef;
    }

    #[link(name = "CoreGraphics", kind = "framework")]
    unsafe extern "C" {
        fn CGColorSpaceCreateDeviceRGB() -> CGColorSpaceRef;
        fn CGColorSpaceRelease(space: CGColorSpaceRef);
        fn CGColorCreate(space: CGColorSpaceRef, components: *const CGFloat) -> CGColorRef;
        fn CGColorRelease(color: CGColorRef);
        fn CGBitmapContextCreate(
            data: *mut c_void,
            width: usize,
            height: usize,
            bits_per_component: usize,
            bytes_per_row: usize,
            space: CGColorSpaceRef,
            bitmap_info: u32,
        ) -> CGContextRef;
        fn CGContextRelease(c: CGContextRef);
        fn CGContextSetTextPosition(c: CGContextRef, x: CGFloat, y: CGFloat);
    }

    #[repr(C)]
    #[derive(Clone, Copy)]
    struct CGPoint {
        x: CGFloat,
        y: CGFloat,
    }

    #[repr(C)]
    #[derive(Clone, Copy)]
    struct CGSize {
        width: CGFloat,
        height: CGFloat,
    }

    #[repr(C)]
    #[derive(Clone, Copy)]
    struct CGRect {
        origin: CGPoint,
        size: CGSize,
    }

    #[link(name = "CoreText", kind = "framework")]
    unsafe extern "C" {
        static kCTFontAttributeName: CFStringRef;
        static kCTForegroundColorAttributeName: CFStringRef;

        fn CTFontCreateWithName(
            name: CFStringRef,
            size: CGFloat,
            matrix: *const c_void,
        ) -> CTFontRef;
        fn CTFontCreateCopyWithSymbolicTraits(
            font: CTFontRef,
            size: CGFloat,
            matrix: *const c_void,
            sym_trait_value: CTFontSymbolicTraits,
            sym_trait_mask: CTFontSymbolicTraits,
        ) -> CTFontRef;
        fn CTLineCreateWithAttributedString(attr_string: CFAttributedStringRef) -> CTLineRef;
        fn CTLineDraw(line: CTLineRef, context: CGContextRef);
        fn CTLineGetTypographicBounds(
            line: CTLineRef,
            ascent: *mut CGFloat,
            descent: *mut CGFloat,
            leading: *mut CGFloat,
        ) -> f64;
        fn CTLineGetImageBounds(line: CTLineRef, context: CGContextRef) -> CGRect;
    }

    unsafe fn create_styled_ct_font(
        font_family: &str,
        font_size_px: f32,
        bold: bool,
        italic: bool,
    ) -> CTFontRef {
        let family = if font_family.is_empty() {
            "Arial"
        } else {
            font_family
        };
        let Ok(c_family) = CString::new(family) else {
            return ptr::null();
        };
        let font_name = unsafe {
            CFStringCreateWithCString(
                kCFAllocatorDefault,
                c_family.as_ptr(),
                K_CF_STRING_ENCODING_UTF8,
            )
        };
        if font_name.is_null() {
            return ptr::null();
        }
        let mut font =
            unsafe { CTFontCreateWithName(font_name, CGFloat::from(font_size_px), ptr::null()) };
        unsafe { CFRelease(font_name) };
        if font.is_null() {
            return ptr::null();
        }

        if bold || italic {
            let mut traits: CTFontSymbolicTraits = 0;
            if bold {
                traits |= K_CT_FONT_TRAIT_BOLD;
            }
            if italic {
                traits |= K_CT_FONT_TRAIT_ITALIC;
            }
            let styled = unsafe {
                CTFontCreateCopyWithSymbolicTraits(font, 0.0, ptr::null(), traits, traits)
            };
            if !styled.is_null() {
                unsafe { CFRelease(font) };
                font = styled;
            }
        }
        font
    }

    pub fn measure_text(
        text: &str,
        font_family: &str,
        font_size_px: f32,
        bold: bool,
        italic: bool,
    ) -> (f32, f32, f32) {
        if text.is_empty() || font_size_px <= 0.0 {
            return (0.0, 0.0, 0.0);
        }
        let Ok(c_text) = CString::new(text) else {
            return (0.0, 0.0, 0.0);
        };

        unsafe {
            let font = create_styled_ct_font(font_family, font_size_px, bold, italic);
            if font.is_null() {
                return (0.0, 0.0, 0.0);
            }

            let keys: [*const c_void; 1] = [kCTFontAttributeName];
            let values: [*const c_void; 1] = [font];
            let attributes = CFDictionaryCreate(
                kCFAllocatorDefault,
                keys.as_ptr(),
                values.as_ptr(),
                1,
                (&raw const kCFTypeDictionaryKeyCallBacks).cast::<c_void>(),
                (&raw const kCFTypeDictionaryValueCallBacks).cast::<c_void>(),
            );
            let cf_str = CFStringCreateWithCString(
                kCFAllocatorDefault,
                c_text.as_ptr(),
                K_CF_STRING_ENCODING_UTF8,
            );
            if attributes.is_null() || cf_str.is_null() {
                if !cf_str.is_null() {
                    CFRelease(cf_str);
                }
                if !attributes.is_null() {
                    CFRelease(attributes);
                }
                CFRelease(font);
                return (0.0, 0.0, 0.0);
            }

            let attr_str = CFAttributedStringCreate(kCFAllocatorDefault, cf_str, attributes);
            let line = if attr_str.is_null() {
                ptr::null()
            } else {
                CTLineCreateWithAttributedString(attr_str)
            };

            let mut ascent: CGFloat = 0.0;
            let mut descent: CGFloat = 0.0;
            let mut leading: CGFloat = 0.0;
            let width = if line.is_null() {
                0.0
            } else {
                CTLineGetTypographicBounds(line, &mut ascent, &mut descent, &mut leading)
            };

            if !line.is_null() {
                CFRelease(line);
            }
            if !attr_str.is_null() {
                CFRelease(attr_str);
            }
            CFRelease(cf_str);
            CFRelease(attributes);
            CFRelease(font);

            (width as f32, ascent as f32, descent as f32)
        }
    }

    pub fn measure_text_ink_bounds(
        text: &str,
        font_family: &str,
        font_size_px: f32,
        bold: bool,
        italic: bool,
    ) -> Option<[f32; 4]> {
        if text.trim().is_empty() || font_size_px <= 0.0 {
            return None;
        }
        let Ok(c_text) = CString::new(text) else {
            return None;
        };

        unsafe {
            let font = create_styled_ct_font(font_family, font_size_px, bold, italic);
            if font.is_null() {
                return None;
            }

            let keys: [*const c_void; 1] = [kCTFontAttributeName];
            let values: [*const c_void; 1] = [font];
            let attributes = CFDictionaryCreate(
                kCFAllocatorDefault,
                keys.as_ptr(),
                values.as_ptr(),
                1,
                (&raw const kCFTypeDictionaryKeyCallBacks).cast::<c_void>(),
                (&raw const kCFTypeDictionaryValueCallBacks).cast::<c_void>(),
            );
            let cf_str = CFStringCreateWithCString(
                kCFAllocatorDefault,
                c_text.as_ptr(),
                K_CF_STRING_ENCODING_UTF8,
            );
            if attributes.is_null() || cf_str.is_null() {
                if !cf_str.is_null() {
                    CFRelease(cf_str);
                }
                if !attributes.is_null() {
                    CFRelease(attributes);
                }
                CFRelease(font);
                return None;
            }

            let attr_str = CFAttributedStringCreate(kCFAllocatorDefault, cf_str, attributes);
            let line = if attr_str.is_null() {
                ptr::null()
            } else {
                CTLineCreateWithAttributedString(attr_str)
            };

            let rect_opt = if line.is_null() {
                None
            } else {
                let r = CTLineGetImageBounds(line, ptr::null_mut());
                if r.size.width > 0.0 && r.size.height > 0.0 && r.origin.x.is_finite() {
                    let x0 = r.origin.x as f32;
                    let x1 = (r.origin.x + r.size.width) as f32;
                    let y0 = -(r.origin.y + r.size.height) as f32;
                    let y1 = -(r.origin.y as f32);
                    Some([x0, y0, x1, y1])
                } else {
                    None
                }
            };

            if !line.is_null() {
                CFRelease(line);
            }
            if !attr_str.is_null() {
                CFRelease(attr_str);
            }
            CFRelease(cf_str);
            CFRelease(attributes);
            CFRelease(font);

            rect_opt
        }
    }

    #[allow(clippy::too_many_arguments)]
    pub fn draw_text(
        rgba_pixels: &mut [u8],
        width: i32,
        height: i32,
        text: &str,
        font_family: &str,
        font_size_px: f32,
        x_px: f32,
        y_px: f32,
        color: [u8; 4],
        bold: bool,
        italic: bool,
    ) -> bool {
        if text.is_empty() || width <= 0 || height <= 0 || font_size_px <= 0.0 {
            return true;
        }
        let needed = (width as usize)
            .saturating_mul(height as usize)
            .saturating_mul(4);
        if rgba_pixels.len() < needed {
            return false;
        }
        let Ok(c_text) = CString::new(text) else {
            return false;
        };

        unsafe {
            let color_space = CGColorSpaceCreateDeviceRGB();
            if color_space.is_null() {
                return false;
            }
            let ctx = CGBitmapContextCreate(
                rgba_pixels.as_mut_ptr().cast::<c_void>(),
                width as usize,
                height as usize,
                8,
                (width as usize) * 4,
                color_space,
                K_CG_IMAGE_ALPHA_PREMULTIPLIED_LAST | K_CG_BITMAP_BYTE_ORDER_32_BIG,
            );
            CGColorSpaceRelease(color_space);
            if ctx.is_null() {
                return false;
            }

            let font = create_styled_ct_font(font_family, font_size_px, bold, italic);
            if font.is_null() {
                CGContextRelease(ctx);
                return false;
            }

            let components: [CGFloat; 4] = [
                CGFloat::from(color[0]) / 255.0,
                CGFloat::from(color[1]) / 255.0,
                CGFloat::from(color[2]) / 255.0,
                CGFloat::from(color[3]) / 255.0,
            ];
            let rgb_space = CGColorSpaceCreateDeviceRGB();
            let cg_color = CGColorCreate(rgb_space, components.as_ptr());
            CGColorSpaceRelease(rgb_space);

            let keys: [*const c_void; 2] = [kCTFontAttributeName, kCTForegroundColorAttributeName];
            let values: [*const c_void; 2] = [font, cg_color];
            let attributes = CFDictionaryCreate(
                kCFAllocatorDefault,
                keys.as_ptr(),
                values.as_ptr(),
                2,
                (&raw const kCFTypeDictionaryKeyCallBacks).cast::<c_void>(),
                (&raw const kCFTypeDictionaryValueCallBacks).cast::<c_void>(),
            );
            let cf_str = CFStringCreateWithCString(
                kCFAllocatorDefault,
                c_text.as_ptr(),
                K_CF_STRING_ENCODING_UTF8,
            );
            if !attributes.is_null() && !cf_str.is_null() {
                let attr_str = CFAttributedStringCreate(kCFAllocatorDefault, cf_str, attributes);
                if !attr_str.is_null() {
                    let line = CTLineCreateWithAttributedString(attr_str);
                    if !line.is_null() {
                        CGContextSetTextPosition(
                            ctx,
                            CGFloat::from(x_px),
                            CGFloat::from(height as f32 - y_px),
                        );
                        CTLineDraw(line, ctx);
                        CFRelease(line);
                    }
                    CFRelease(attr_str);
                }
            }

            if !cf_str.is_null() {
                CFRelease(cf_str);
            }
            if !attributes.is_null() {
                CFRelease(attributes);
            }
            if !cg_color.is_null() {
                CGColorRelease(cg_color);
            }
            CFRelease(font);
            CGContextRelease(ctx);
            true
        }
    }
}

#[cfg_attr(target_os = "macos", allow(dead_code))]
pub(crate) mod fallback_ab_glyph {
    use ab_glyph::{Font, FontArc, FontVec, PxScale, ScaleFont, point};
    use fontdb::{Database, Family, Query, Style, Weight};
    use std::collections::HashMap;
    use std::sync::{Mutex, OnceLock};

    struct FontRegistry {
        db: Database,
        cache: Mutex<HashMap<fontdb::ID, FontArc>>,
    }

    fn registry() -> &'static FontRegistry {
        static REGISTRY: OnceLock<FontRegistry> = OnceLock::new();
        REGISTRY.get_or_init(|| {
            let mut db = Database::new();
            db.load_system_fonts();
            FontRegistry {
                db,
                cache: Mutex::new(HashMap::new()),
            }
        })
    }

    fn resolve_font(font_family: &str, bold: bool, italic: bool) -> Option<FontArc> {
        let reg = registry();
        let weight = if bold { Weight::BOLD } else { Weight::NORMAL };
        let style = if italic { Style::Italic } else { Style::Normal };
        let primary = if font_family.is_empty() {
            "Arial"
        } else {
            font_family
        };

        let families = [
            Family::Name(primary),
            Family::Name("Arial"),
            Family::Name("Helvetica"),
            Family::Name("Liberation Sans"),
            Family::Name("DejaVu Sans"),
            Family::SansSerif,
        ];
        let query = Query {
            families: &families,
            weight,
            style,
            ..Default::default()
        };
        let id = reg
            .db
            .query(&query)
            .or_else(|| reg.db.faces().next().map(|f| f.id))?;

        if let Ok(guard) = reg.cache.lock()
            && let Some(cached) = guard.get(&id)
        {
            return Some(cached.clone());
        }

        let loaded = reg.db.with_face_data(id, |data, face_index| {
            FontVec::try_from_vec_and_index(data.to_vec(), face_index)
                .ok()
                .map(FontArc::new)
        })??;

        if let Ok(mut guard) = reg.cache.lock() {
            guard.insert(id, loaded.clone());
        }
        Some(loaded)
    }

    pub fn measure_text(
        text: &str,
        font_family: &str,
        font_size_px: f32,
        bold: bool,
        italic: bool,
    ) -> (f32, f32, f32) {
        if text.is_empty() || font_size_px <= 0.0 {
            return (0.0, 0.0, 0.0);
        }
        let Some(font) = resolve_font(font_family, bold, italic) else {
            let factor = if bold { 0.62 } else { 0.56 };
            let w = (text.chars().count() as f32) * font_size_px * factor;
            return (w, font_size_px * 0.8, font_size_px * 0.2);
        };
        // Convert typographic px size to ab_glyph's full height (ascent - descent) scale
        let unscaled_h = font.ascent_unscaled() - font.descent_unscaled();
        let units = font.units_per_em().unwrap_or(1000.0);
        let px_scale = PxScale::from(font_size_px * (unscaled_h / units));
        let scaled = font.as_scaled(px_scale);

        let mut width = 0.0f32;
        let mut prev: Option<ab_glyph::GlyphId> = None;
        for ch in text.chars() {
            let gid = scaled.glyph_id(ch);
            if let Some(p) = prev {
                width += scaled.kern(p, gid);
            }
            width += scaled.h_advance(gid);
            prev = Some(gid);
        }
        (width, scaled.ascent(), -scaled.descent())
    }

    pub fn measure_text_ink_bounds(
        text: &str,
        font_family: &str,
        font_size_px: f32,
        bold: bool,
        italic: bool,
    ) -> Option<[f32; 4]> {
        if text.trim().is_empty() || font_size_px <= 0.0 {
            return None;
        }
        let Some(font) = resolve_font(font_family, bold, italic) else {
            let (w, asc, desc) = measure_text(text, font_family, font_size_px, bold, italic);
            return if w > 0.0 {
                Some([0.0, -asc * 0.8, w, desc * 0.8])
            } else {
                None
            };
        };
        let unscaled_h = font.ascent_unscaled() - font.descent_unscaled();
        let units = font.units_per_em().unwrap_or(1000.0);
        let px_scale = PxScale::from(font_size_px * (unscaled_h / units));
        let scaled = font.as_scaled(px_scale);

        let mut min_x = f32::INFINITY;
        let mut min_y = f32::INFINITY;
        let mut max_x = f32::NEG_INFINITY;
        let mut max_y = f32::NEG_INFINITY;
        let mut cursor_x = 0.0f32;
        let mut prev: Option<ab_glyph::GlyphId> = None;

        for ch in text.chars() {
            let gid = scaled.glyph_id(ch);
            if let Some(p) = prev {
                cursor_x += scaled.kern(p, gid);
            }
            let glyph = gid.with_scale_and_position(px_scale, point(cursor_x, 0.0));
            if let Some(outlined) = font.outline_glyph(glyph) {
                let b = outlined.px_bounds();
                min_x = min_x.min(b.min.x);
                min_y = min_y.min(b.min.y);
                max_x = max_x.max(b.max.x);
                max_y = max_y.max(b.max.y);
            }
            cursor_x += scaled.h_advance(gid);
            prev = Some(gid);
        }
        if min_x <= max_x && min_y <= max_y {
            Some([min_x, min_y, max_x, max_y])
        } else {
            None
        }
    }

    #[allow(clippy::too_many_arguments)]
    pub fn draw_text(
        rgba_pixels: &mut [u8],
        width: i32,
        height: i32,
        text: &str,
        font_family: &str,
        font_size_px: f32,
        x_px: f32,
        y_px: f32,
        color: [u8; 4],
        bold: bool,
        italic: bool,
    ) -> bool {
        if text.is_empty() || width <= 0 || height <= 0 || font_size_px <= 0.0 {
            return true;
        }
        let needed = (width as usize)
            .saturating_mul(height as usize)
            .saturating_mul(4);
        if rgba_pixels.len() < needed {
            return false;
        }
        let Some(font) = resolve_font(font_family, bold, italic) else {
            return false;
        };

        let unscaled_h = font.ascent_unscaled() - font.descent_unscaled();
        let units = font.units_per_em().unwrap_or(1000.0);
        let px_scale = PxScale::from(font_size_px * (unscaled_h / units));
        let scaled = font.as_scaled(px_scale);

        let src_a_norm = f32::from(color[3]) / 255.0;
        let mut cursor_x = x_px;
        let mut prev: Option<ab_glyph::GlyphId> = None;

        for ch in text.chars() {
            let gid = scaled.glyph_id(ch);
            if let Some(p) = prev {
                cursor_x += scaled.kern(p, gid);
            }
            let glyph = gid.with_scale_and_position(px_scale, point(cursor_x, y_px));
            if let Some(outlined) = font.outline_glyph(glyph) {
                let bounds = outlined.px_bounds();
                let min_x = bounds.min.x as i32;
                let min_y = bounds.min.y as i32;
                outlined.draw(|gx, gy, cov| {
                    let px = min_x + gx as i32;
                    let py = min_y + gy as i32;
                    if px >= 0 && px < width && py >= 0 && py < height {
                        let alpha = (cov * src_a_norm).clamp(0.0, 1.0);
                        if alpha > 0.0 {
                            let idx = ((py as usize) * (width as usize) + (px as usize)) * 4;
                            let sr = f32::from(color[0]) * alpha;
                            let sg = f32::from(color[1]) * alpha;
                            let sb = f32::from(color[2]) * alpha;
                            let sa = 255.0 * alpha;
                            let inv = 1.0 - alpha;

                            rgba_pixels[idx] = (sr + f32::from(rgba_pixels[idx]) * inv)
                                .round()
                                .clamp(0.0, 255.0)
                                as u8;
                            rgba_pixels[idx + 1] = (sg + f32::from(rgba_pixels[idx + 1]) * inv)
                                .round()
                                .clamp(0.0, 255.0)
                                as u8;
                            rgba_pixels[idx + 2] = (sb + f32::from(rgba_pixels[idx + 2]) * inv)
                                .round()
                                .clamp(0.0, 255.0)
                                as u8;
                            rgba_pixels[idx + 3] = (sa + f32::from(rgba_pixels[idx + 3]) * inv)
                                .round()
                                .clamp(0.0, 255.0)
                                as u8;
                        }
                    }
                });
            }
            cursor_x += scaled.h_advance(gid);
            prev = Some(gid);
        }
        true
    }
}

/// Measure typographic `(width, ascent, descent)` in pixels/points.
#[inline]
pub fn measure_text(
    text: &str,
    font_family: &str,
    font_size_px: f32,
    bold: bool,
    italic: bool,
) -> (f32, f32, f32) {
    #[cfg(target_os = "macos")]
    {
        macos_coretext::measure_text(text, font_family, font_size_px, bold, italic)
    }
    #[cfg(not(target_os = "macos"))]
    {
        fallback_ab_glyph::measure_text(text, font_family, font_size_px, bold, italic)
    }
}

/// Measure tight glyph ink bounds `[min_x, min_y_canvas, max_x, max_y_canvas]` relative to baseline `(0, 0)`.
#[inline]
pub fn measure_text_ink_bounds(
    text: &str,
    font_family: &str,
    font_size_px: f32,
    bold: bool,
    italic: bool,
) -> Option<[f32; 4]> {
    #[cfg(target_os = "macos")]
    {
        macos_coretext::measure_text_ink_bounds(text, font_family, font_size_px, bold, italic)
    }
    #[cfg(not(target_os = "macos"))]
    {
        fallback_ab_glyph::measure_text_ink_bounds(text, font_family, font_size_px, bold, italic)
    }
}

/// Draw antialiased text directly onto a premultiplied RGBA8 pixel buffer.
#[inline]
#[allow(clippy::too_many_arguments)]
pub fn draw_text(
    rgba_pixels: &mut [u8],
    width: i32,
    height: i32,
    text: &str,
    font_family: &str,
    font_size_px: f32,
    x_px: f32,
    y_px: f32,
    color: [u8; 4],
    bold: bool,
    italic: bool,
) -> bool {
    #[cfg(target_os = "macos")]
    {
        macos_coretext::draw_text(
            rgba_pixels,
            width,
            height,
            text,
            font_family,
            font_size_px,
            x_px,
            y_px,
            color,
            bold,
            italic,
        )
    }
    #[cfg(not(target_os = "macos"))]
    {
        fallback_ab_glyph::draw_text(
            rgba_pixels,
            width,
            height,
            text,
            font_family,
            font_size_px,
            x_px,
            y_px,
            color,
            bold,
            italic,
        )
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_typography_measure_and_draw_both_backends() {
        let (w, asc, desc) = measure_text("NH2", "Arial", 24.0, true, false);
        assert!(w > 10.0 && asc > 5.0 && desc >= 0.0);

        let mut buf = vec![0u8; 128 * 64 * 4];
        assert!(draw_text(
            &mut buf,
            128,
            64,
            "NH2",
            "Arial",
            24.0,
            10.0,
            40.0,
            [0, 0, 0, 255],
            true,
            false
        ));
        assert!(buf.iter().any(|&b| b > 0));

        // Also verify cross-platform ab_glyph fallback directly
        let (fw, fasc, _) = fallback_ab_glyph::measure_text("COOH", "Arial", 20.0, false, false);
        assert!(fw > 10.0 && fasc > 4.0);
        let mut fbuf = vec![0u8; 128 * 64 * 4];
        let _ = fallback_ab_glyph::draw_text(
            &mut fbuf,
            128,
            64,
            "COOH",
            "Arial",
            20.0,
            8.0,
            36.0,
            [255, 0, 0, 255],
            false,
            false,
        );
    }
}
