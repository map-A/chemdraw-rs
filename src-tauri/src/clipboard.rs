//! Native Multi-Flavor System Clipboard Engine
//!
//! Bypasses WebView `navigator.clipboard` user-gesture restrictions and writes/reads
//! ChemDraw-compatible multi-flavor pasteboard payloads (`chemical/x-cdxml`, `com.adobe.pdf`,
//! `public.png`, `public.svg-image`, `chemical/x-mdl-molfile`, `public.utf8-plain-text`).

use serde::Serialize;

#[cfg(not(target_os = "macos"))]
use std::sync::{LazyLock, Mutex};

pub const UTI_CHEMDRAW_CDXML: &str = "chemical/x-cdxml";
pub const UTI_REVVITY_CDXML: &str = "com.revvity.chemdraw.cdxml";
pub const UTI_MDL_MOLFILE: &str = "chemical/x-mdl-molfile";
pub const UTI_PDF: &str = "com.adobe.pdf";
pub const UTI_PNG: &str = "public.png";
pub const UTI_TIFF: &str = "public.tiff";
pub const UTI_SVG: &str = "public.svg-image";
pub const UTI_UTF8_TEXT: &str = "public.utf8-plain-text";

#[derive(Debug, Clone, Default)]
pub struct MultiFlavorClipboardWrite {
    pub cdxml: Option<String>,
    pub molfile: Option<String>,
    pub plain_text: Option<String>,
    pub svg: Option<String>,
    pub pdf_bytes: Option<Vec<u8>>,
    pub png_bytes: Option<Vec<u8>>,
}

#[derive(Debug, Clone, Default, Serialize)]
pub struct NativeClipboardSnapshot {
    pub change_count: i64,
    pub flavors: Vec<String>,
    pub cdxml: Option<String>,
    pub molfile: Option<String>,
    pub plain_text: Option<String>,
    #[serde(skip)]
    pub png_bytes: Option<Vec<u8>>,
}

#[cfg(target_os = "macos")]
mod macos_pasteboard {
    use super::*;
    use objc2_app_kit::{NSBitmapImageFileType, NSBitmapImageRep, NSPasteboard};
    use objc2_foundation::{NSArray, NSData, NSDictionary, NSString};

    pub fn write_multi_flavor(payload: &MultiFlavorClipboardWrite) -> Result<(), String> {
        let pb = NSPasteboard::generalPasteboard();
        pb.clearContents();

        let mut declared: Vec<objc2::rc::Retained<NSString>> = Vec::new();
        if payload.cdxml.as_ref().is_some_and(|s| !s.is_empty()) {
            declared.push(NSString::from_str(UTI_CHEMDRAW_CDXML));
            declared.push(NSString::from_str(UTI_REVVITY_CDXML));
        }
        if payload.pdf_bytes.as_ref().is_some_and(|b| !b.is_empty()) {
            declared.push(NSString::from_str(UTI_PDF));
        }
        if payload.png_bytes.as_ref().is_some_and(|b| !b.is_empty()) {
            declared.push(NSString::from_str(UTI_PNG));
        }
        if payload.svg.as_ref().is_some_and(|s| !s.is_empty()) {
            declared.push(NSString::from_str(UTI_SVG));
        }
        if payload.molfile.as_ref().is_some_and(|s| !s.is_empty()) {
            declared.push(NSString::from_str(UTI_MDL_MOLFILE));
        }
        if payload.plain_text.as_ref().is_some_and(|s| !s.is_empty()) {
            declared.push(NSString::from_str(UTI_UTF8_TEXT));
        }

        if declared.is_empty() {
            return Ok(());
        }

        let refs: Vec<&NSString> = declared.iter().map(|s| s.as_ref()).collect();
        let types_array = NSArray::from_slice(&refs);
        // SAFETY: `owner` is `None` because all pasteboard flavor payloads are written eagerly below
        // rather than lazily supplied by an Objective-C pasteboard owner delegate.
        unsafe {
            pb.declareTypes_owner(&types_array, None);
        }

        if let Some(ref xml) = payload.cdxml
            && !xml.is_empty()
        {
            let ns_xml = NSString::from_str(xml);
            let t1 = NSString::from_str(UTI_CHEMDRAW_CDXML);
            let t2 = NSString::from_str(UTI_REVVITY_CDXML);
            let _ = pb.setString_forType(&ns_xml, &t1);
            let _ = pb.setString_forType(&ns_xml, &t2);
        }
        if let Some(ref pdf) = payload.pdf_bytes
            && !pdf.is_empty()
        {
            let data = NSData::with_bytes(pdf);
            let t = NSString::from_str(UTI_PDF);
            let _ = pb.setData_forType(Some(&data), &t);
        }
        if let Some(ref png) = payload.png_bytes
            && !png.is_empty()
        {
            let data = NSData::with_bytes(png);
            let t = NSString::from_str(UTI_PNG);
            let _ = pb.setData_forType(Some(&data), &t);
        }
        if let Some(ref svg) = payload.svg
            && !svg.is_empty()
        {
            let data = NSData::with_bytes(svg.as_bytes());
            let t = NSString::from_str(UTI_SVG);
            let _ = pb.setData_forType(Some(&data), &t);
        }
        if let Some(ref mol) = payload.molfile
            && !mol.is_empty()
        {
            let ns_mol = NSString::from_str(mol);
            let t = NSString::from_str(UTI_MDL_MOLFILE);
            let _ = pb.setString_forType(&ns_mol, &t);
        }
        if let Some(ref txt) = payload.plain_text
            && !txt.is_empty()
        {
            let ns_txt = NSString::from_str(txt);
            let t = NSString::from_str(UTI_UTF8_TEXT);
            let _ = pb.setString_forType(&ns_txt, &t);
        }

        Ok(())
    }

    pub fn read_snapshot() -> NativeClipboardSnapshot {
        let pb = NSPasteboard::generalPasteboard();
        let change_count = pb.changeCount() as i64;

        let mut flavors = Vec::new();
        if let Some(types) = pb.types() {
            for t in types.iter() {
                flavors.push(t.to_string());
            }
        }

        let read_str = |uti: &str| -> Option<String> {
            let ns_t = NSString::from_str(uti);
            pb.stringForType(&ns_t)
                .map(|s| s.to_string())
                .filter(|s| !s.trim().is_empty())
        };

        let cdxml = read_str(UTI_CHEMDRAW_CDXML).or_else(|| read_str(UTI_REVVITY_CDXML));
        let molfile = read_str(UTI_MDL_MOLFILE);
        let plain_text = read_str(UTI_UTF8_TEXT).or_else(|| read_str("NSStringPboardType"));

        let png_type = NSString::from_str(UTI_PNG);
        let mut png_bytes = pb
            .dataForType(&png_type)
            .map(|d| unsafe { d.as_bytes_unchecked().to_vec() })
            .filter(|b| !b.is_empty());

        if png_bytes.is_none() {
            let tiff_type = NSString::from_str(UTI_TIFF);
            if let Some(tiff_data) = pb.dataForType(&tiff_type)
                && let Some(rep) = NSBitmapImageRep::imageRepWithData(&tiff_data)
            {
                let empty_props = NSDictionary::new();
                if let Some(converted) = unsafe {
                    rep.representationUsingType_properties(NSBitmapImageFileType::PNG, &empty_props)
                } {
                    let vec = unsafe { converted.as_bytes_unchecked().to_vec() };
                    if !vec.is_empty() {
                        png_bytes = Some(vec);
                    }
                }
            }
        }

        NativeClipboardSnapshot {
            change_count,
            flavors,
            cdxml,
            molfile,
            plain_text,
            png_bytes,
        }
    }

    pub fn clear_clipboard() {
        let pb = NSPasteboard::generalPasteboard();
        pb.clearContents();
    }
}

#[cfg(not(target_os = "macos"))]
static FALLBACK_CLIPBOARD: LazyLock<Mutex<NativeClipboardSnapshot>> =
    LazyLock::new(|| Mutex::new(NativeClipboardSnapshot::default()));

pub fn write_multi_flavor_clipboard(payload: &MultiFlavorClipboardWrite) -> Result<(), String> {
    #[cfg(target_os = "macos")]
    {
        macos_pasteboard::write_multi_flavor(payload)
    }
    #[cfg(not(target_os = "macos"))]
    {
        let mut guard = FALLBACK_CLIPBOARD.lock().map_err(|e| e.to_string())?;
        guard.change_count += 1;
        guard.flavors.clear();
        if payload.cdxml.is_some() {
            guard.flavors.push(UTI_CHEMDRAW_CDXML.to_string());
        }
        if payload.png_bytes.is_some() {
            guard.flavors.push(UTI_PNG.to_string());
        }
        if payload.plain_text.is_some() {
            guard.flavors.push(UTI_UTF8_TEXT.to_string());
        }
        guard.cdxml = payload.cdxml.clone();
        guard.molfile = payload.molfile.clone();
        guard.plain_text = payload.plain_text.clone();
        guard.png_bytes = payload.png_bytes.clone();
        Ok(())
    }
}

pub fn write_plain_text_clipboard(text: &str) -> Result<(), String> {
    write_multi_flavor_clipboard(&MultiFlavorClipboardWrite {
        plain_text: Some(text.to_string()),
        ..Default::default()
    })
}

pub fn write_png_image_clipboard(png_bytes: Vec<u8>) -> Result<(), String> {
    write_multi_flavor_clipboard(&MultiFlavorClipboardWrite {
        png_bytes: Some(png_bytes),
        ..Default::default()
    })
}

pub fn read_native_clipboard() -> NativeClipboardSnapshot {
    #[cfg(target_os = "macos")]
    {
        macos_pasteboard::read_snapshot()
    }
    #[cfg(not(target_os = "macos"))]
    {
        FALLBACK_CLIPBOARD
            .lock()
            .map(|g| g.clone())
            .unwrap_or_default()
    }
}

pub fn clear_native_clipboard() {
    #[cfg(target_os = "macos")]
    {
        macos_pasteboard::clear_clipboard();
    }
    #[cfg(not(target_os = "macos"))]
    {
        if let Ok(mut guard) = FALLBACK_CLIPBOARD.lock() {
            let next_count = guard.change_count + 1;
            *guard = NativeClipboardSnapshot {
                change_count: next_count,
                ..Default::default()
            };
        }
    }
}
