//! Optional Offline Golden-Oracle Loader (`ChemDrawSDK.framework`)
//!
//! All production ChemDraw-RS pipelines (2D Clean-Up, chemical properties, palette
//! lookup, CoreText/ab_glyph typography, and PNG/SVG/PDF rendering & export) are
//! 100% pure Rust with zero third-party native binaries.
//!
//! This module retains an optional pure-Rust `dlopen` oracle for local offline
//! parity benchmarks (`examples/verify_587_export_parity.rs` and `extract_ctp_to_cdxml.rs`)
//! against an installed `/Applications/ChemDraw.app` via `ChemDrawSDK`'s flat SWIG C ABI.

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
#[repr(i32)]
pub enum NativeRenderFormat {
    Png = 0,
    Svg = 1,
    Pdf = 2,
}

/// Optional Golden-Reference Oracle backed by locally installed `ChemDraw.app` (macOS only).
pub struct ChemDrawNativeBridge;

impl ChemDrawNativeBridge {
    /// Returns `true` if a local `ChemDrawSDK.framework` is available for offline Golden testing.
    pub fn sdk_available() -> bool {
        #[cfg(target_os = "macos")]
        {
            macos_oracle::sdk_available()
        }
        #[cfg(not(target_os = "macos"))]
        {
            false
        }
    }

    /// Render CDXML through `ChemDrawSDK::Object::{GetPNG, GetSVG, GetPDF}` for Golden parity comparison.
    pub fn render_cdxml_native(
        cdxml_xml: &str,
        format: NativeRenderFormat,
        scale: f64,
        transparent: bool,
    ) -> Option<Vec<u8>> {
        #[cfg(target_os = "macos")]
        {
            macos_oracle::render_cdxml_native(cdxml_xml, format, scale, transparent)
        }
        #[cfg(not(target_os = "macos"))]
        {
            let _ = (cdxml_xml, format, scale, transparent);
            None
        }
    }

    /// Convert binary CDX/CTP bytes into CDXML via `ChemDrawSDK` (offline asset extraction helper).
    pub fn cdx_to_cdxml_native(cdx_bytes: &[u8]) -> Option<String> {
        #[cfg(target_os = "macos")]
        {
            macos_oracle::cdx_to_cdxml_native(cdx_bytes)
        }
        #[cfg(not(target_os = "macos"))]
        {
            let _ = cdx_bytes;
            None
        }
    }

    /// Render binary CDX bytes through `ChemDrawSDK` (offline Golden reference helper).
    pub fn render_cdx_native(
        cdx_bytes: &[u8],
        format: NativeRenderFormat,
        scale: f64,
        transparent: bool,
    ) -> Option<Vec<u8>> {
        #[cfg(target_os = "macos")]
        {
            macos_oracle::render_cdx_native(cdx_bytes, format, scale, transparent)
        }
        #[cfg(not(target_os = "macos"))]
        {
            let _ = (cdx_bytes, format, scale, transparent);
            None
        }
    }
}

#[cfg(target_os = "macos")]
mod macos_oracle {
    use super::NativeRenderFormat;
    use std::cell::{Cell, RefCell};
    use std::ffi::{CStr, CString, c_char, c_void};
    use std::path::Path;
    use std::sync::{Mutex, OnceLock};

    const RTLD_NOW: i32 = 0x2;
    const RTLD_LOCAL: i32 = 0x4;

    const DEFAULT_CHEMDRAW_SDK_PATH: &str = "/Applications/ChemDraw.app/Contents/PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/ChemDrawSDK";

    unsafe extern "C" {
        fn dlopen(filename: *const c_char, flags: i32) -> *mut c_void;
        fn dlsym(handle: *mut c_void, symbol: *const c_char) -> *mut c_void;
    }

    type SwigExCb = extern "C" fn(*const c_char);
    type SwigExArgCb = extern "C" fn(*const c_char, *const c_char);
    type SwigStrCb = extern "C" fn(*const c_char) -> *const c_char;

    type FnRegEx = unsafe extern "C" fn(
        SwigExCb,
        SwigExCb,
        SwigExCb,
        SwigExCb,
        SwigExCb,
        SwigExCb,
        SwigExCb,
        SwigExCb,
        SwigExCb,
        SwigExCb,
        SwigExCb,
    );
    type FnRegExArg = unsafe extern "C" fn(SwigExArgCb, SwigExArgCb, SwigExArgCb);
    type FnRegStr = unsafe extern "C" fn(SwigStrCb);

    type FnNewObj = unsafe extern "C" fn() -> *mut c_void;
    type FnDelObj = unsafe extern "C" fn(*mut c_void);
    type FnUpcast = unsafe extern "C" fn(*mut c_void) -> *mut c_void;
    type FnSetCdxml = unsafe extern "C" fn(*mut c_void, *const c_char);
    type FnSetCdx = unsafe extern "C" fn(*mut c_void, *mut c_void);
    type FnNewDataBytes = unsafe extern "C" fn(*const c_void, u32) -> *mut c_void;
    type FnDataBytes = unsafe extern "C" fn(*mut c_void) -> *const u8;
    type FnDataSize = unsafe extern "C" fn(*mut c_void) -> usize;
    type FnGetCdxml = unsafe extern "C" fn(*mut c_void) -> *const c_char;
    type FnSetTransparent = unsafe extern "C" fn(*mut c_void, u32);
    type FnSetScale = unsafe extern "C" fn(*mut c_void, f64);
    type FnGetImageData = unsafe extern "C" fn(*mut c_void, *mut c_void) -> *mut c_void;

    thread_local! {
        static SWIG_HAD_ERROR: Cell<bool> = const { Cell::new(false) };
        static SWIG_LAST_STRING: RefCell<Option<Vec<u8>>> = const { RefCell::new(None) };
    }

    extern "C" fn on_swig_exception(_msg: *const c_char) {
        SWIG_HAD_ERROR.with(|f| f.set(true));
    }

    extern "C" fn on_swig_exception_arg(_msg: *const c_char, _param: *const c_char) {
        SWIG_HAD_ERROR.with(|f| f.set(true));
    }

    extern "C" fn on_swig_string(s: *const c_char) -> *const c_char {
        if !s.is_null() {
            let bytes = unsafe { CStr::from_ptr(s) }.to_bytes().to_vec();
            SWIG_LAST_STRING.with(|slot| {
                *slot.borrow_mut() = Some(bytes);
            });
        }
        std::ptr::null()
    }

    struct SwigSdkApi {
        new_drawing: FnNewObj,
        del_drawing: FnDelObj,
        drawing_upcast: FnUpcast,
        drawing_set_cdxml: FnSetCdxml,
        drawing_set_cdx: FnSetCdx,
        new_data_bytes: FnNewDataBytes,
        del_data: FnDelObj,
        data_get_bytes: FnDataBytes,
        data_get_size: FnDataSize,
        object_get_cdxml: FnGetCdxml,
        new_img_opts: FnNewObj,
        del_img_opts: FnDelObj,
        opts_set_transparent: FnSetTransparent,
        opts_set_scale: FnSetScale,
        object_get_png: FnGetImageData,
        object_get_svg: FnGetImageData,
        object_get_pdf: FnGetImageData,
    }

    // SAFETY: All calls into `ChemDrawSDK` are serialized through `SDK_LOCK`.
    unsafe impl Send for SwigSdkApi {}
    unsafe impl Sync for SwigSdkApi {}

    static SDK_API: OnceLock<Option<SwigSdkApi>> = OnceLock::new();
    static SDK_LOCK: Mutex<()> = Mutex::new(());

    unsafe fn load_sym<T: Copy>(handle: *mut c_void, name: &[u8]) -> Option<T> {
        let ptr = unsafe { dlsym(handle, name.as_ptr() as *const c_char) };
        if ptr.is_null() {
            None
        } else {
            Some(unsafe { std::mem::transmute_copy::<*mut c_void, T>(&ptr) })
        }
    }

    fn is_disabled_by_env() -> bool {
        match std::env::var("CHEMDRAW_DISABLE_NATIVE_SDK") {
            Ok(v) => matches!(v.as_str(), "1" | "true" | "TRUE"),
            Err(_) => false,
        }
    }

    fn get_api() -> Option<&'static SwigSdkApi> {
        SDK_API
            .get_or_init(|| {
                if is_disabled_by_env() {
                    return None;
                }
                let mut candidates = Vec::with_capacity(2);
                if let Ok(env_p) = std::env::var("CHEMDRAW_SDK_PATH")
                    && !env_p.is_empty()
                {
                    candidates.push(env_p);
                }
                candidates.push(DEFAULT_CHEMDRAW_SDK_PATH.to_string());

                for path in candidates {
                    if !Path::new(&path).exists() {
                        continue;
                    }
                    let Ok(c_path) = CString::new(path) else {
                        continue;
                    };
                    let handle = unsafe { dlopen(c_path.as_ptr(), RTLD_NOW | RTLD_LOCAL) };
                    if handle.is_null() {
                        continue;
                    }
                    unsafe {
                        let reg_ex: FnRegEx =
                            load_sym(handle, b"SWIGRegisterExceptionCallbacks_ChemDrawSDK\0")?;
                        let reg_ex_arg: FnRegExArg = load_sym(
                            handle,
                            b"SWIGRegisterExceptionArgumentCallbacks_ChemDrawSDK\0",
                        )?;
                        let reg_str: FnRegStr =
                            load_sym(handle, b"SWIGRegisterStringCallback_ChemDrawSDK\0")?;

                        reg_ex(
                            on_swig_exception,
                            on_swig_exception,
                            on_swig_exception,
                            on_swig_exception,
                            on_swig_exception,
                            on_swig_exception,
                            on_swig_exception,
                            on_swig_exception,
                            on_swig_exception,
                            on_swig_exception,
                            on_swig_exception,
                        );
                        reg_ex_arg(
                            on_swig_exception_arg,
                            on_swig_exception_arg,
                            on_swig_exception_arg,
                        );
                        reg_str(on_swig_string);

                        return Some(SwigSdkApi {
                            new_drawing: load_sym(handle, b"CSharp_PerkinElmer_new_Drawing\0")?,
                            del_drawing: load_sym(handle, b"CSharp_PerkinElmer_delete_Drawing\0")?,
                            drawing_upcast: load_sym(
                                handle,
                                b"CSharp_PerkinElmer_Drawing_SWIGUpcast\0",
                            )?,
                            drawing_set_cdxml: load_sym(
                                handle,
                                b"CSharp_PerkinElmer_Drawing_SetCDXML\0",
                            )?,
                            drawing_set_cdx: load_sym(
                                handle,
                                b"CSharp_PerkinElmer_Drawing_SetCDX\0",
                            )?,
                            new_data_bytes: load_sym(
                                handle,
                                b"CSharp_PerkinElmer_new_Data__SWIG_1\0",
                            )?,
                            del_data: load_sym(handle, b"CSharp_PerkinElmer_delete_Data\0")?,
                            data_get_bytes: load_sym(
                                handle,
                                b"CSharp_PerkinElmer_Data_GetBytes\0",
                            )?,
                            data_get_size: load_sym(handle, b"CSharp_PerkinElmer_Data_GetSize\0")?,
                            object_get_cdxml: load_sym(
                                handle,
                                b"CSharp_PerkinElmer_Object_GetCDXML\0",
                            )?,
                            new_img_opts: load_sym(
                                handle,
                                b"CSharp_PerkinElmer_new_ImageGenerationOptions\0",
                            )?,
                            del_img_opts: load_sym(
                                handle,
                                b"CSharp_PerkinElmer_delete_ImageGenerationOptions\0",
                            )?,
                            opts_set_transparent: load_sym(
                                handle,
                                b"CSharp_PerkinElmer_ImageGenerationOptions_SetTransparent\0",
                            )?,
                            opts_set_scale: load_sym(
                                handle,
                                b"CSharp_PerkinElmer_ImageGenerationOptions_SetScale\0",
                            )?,
                            object_get_png: load_sym(
                                handle,
                                b"CSharp_PerkinElmer_Object_GetPNG__SWIG_0\0",
                            )?,
                            object_get_svg: load_sym(
                                handle,
                                b"CSharp_PerkinElmer_Object_GetSVG__SWIG_0\0",
                            )?,
                            object_get_pdf: load_sym(
                                handle,
                                b"CSharp_PerkinElmer_Object_GetPDF__SWIG_0\0",
                            )?,
                        });
                    }
                }
                None
            })
            .as_ref()
    }

    fn reset_swig_tls() {
        SWIG_HAD_ERROR.with(|f| f.set(false));
        SWIG_LAST_STRING.with(|s| {
            *s.borrow_mut() = None;
        });
    }

    fn had_swig_error() -> bool {
        SWIG_HAD_ERROR.with(|f| f.get())
    }

    pub fn sdk_available() -> bool {
        get_api().is_some()
    }

    unsafe fn render_drawing_object(
        api: &SwigSdkApi,
        drawing: *mut c_void,
        format: NativeRenderFormat,
        scale: f64,
        transparent: bool,
    ) -> Option<Vec<u8>> {
        let opts = unsafe { (api.new_img_opts)() };
        if opts.is_null() || had_swig_error() {
            if !opts.is_null() {
                unsafe { (api.del_img_opts)(opts) };
            }
            return None;
        }
        unsafe {
            (api.opts_set_transparent)(opts, u32::from(transparent));
            (api.opts_set_scale)(opts, if scale > 0.0 { scale } else { 1.0 });
        }
        let obj = unsafe { (api.drawing_upcast)(drawing) };
        let get_fn = match format {
            NativeRenderFormat::Png => api.object_get_png,
            NativeRenderFormat::Svg => api.object_get_svg,
            NativeRenderFormat::Pdf => api.object_get_pdf,
        };
        let out_data = unsafe { get_fn(obj, opts) };
        unsafe { (api.del_img_opts)(opts) };

        if out_data.is_null() || had_swig_error() {
            if !out_data.is_null() {
                unsafe { (api.del_data)(out_data) };
            }
            return None;
        }

        let ptr = unsafe { (api.data_get_bytes)(out_data) };
        let len = unsafe { (api.data_get_size)(out_data) };
        let result = if !ptr.is_null() && len > 0 && !had_swig_error() {
            Some(unsafe { std::slice::from_raw_parts(ptr, len) }.to_vec())
        } else {
            None
        };
        unsafe { (api.del_data)(out_data) };
        result
    }

    pub fn render_cdxml_native(
        cdxml_xml: &str,
        format: NativeRenderFormat,
        scale: f64,
        transparent: bool,
    ) -> Option<Vec<u8>> {
        if cdxml_xml.is_empty() {
            return None;
        }
        let api = get_api()?;
        let c_xml = CString::new(cdxml_xml).ok()?;
        let _guard = SDK_LOCK.lock().ok()?;
        reset_swig_tls();

        unsafe {
            let drawing = (api.new_drawing)();
            if drawing.is_null() || had_swig_error() {
                if !drawing.is_null() {
                    (api.del_drawing)(drawing);
                }
                return None;
            }
            (api.drawing_set_cdxml)(drawing, c_xml.as_ptr());
            let out = if had_swig_error() {
                None
            } else {
                render_drawing_object(api, drawing, format, scale, transparent)
            };
            (api.del_drawing)(drawing);
            out
        }
    }

    pub fn cdx_to_cdxml_native(cdx_bytes: &[u8]) -> Option<String> {
        let len_u32 = u32::try_from(cdx_bytes.len()).ok()?;
        if len_u32 == 0 {
            return None;
        }
        let api = get_api()?;
        let _guard = SDK_LOCK.lock().ok()?;
        reset_swig_tls();

        unsafe {
            let data = (api.new_data_bytes)(cdx_bytes.as_ptr() as *const c_void, len_u32);
            if data.is_null() || had_swig_error() {
                if !data.is_null() {
                    (api.del_data)(data);
                }
                return None;
            }
            let drawing = (api.new_drawing)();
            if drawing.is_null() || had_swig_error() {
                if !drawing.is_null() {
                    (api.del_drawing)(drawing);
                }
                (api.del_data)(data);
                return None;
            }
            (api.drawing_set_cdx)(drawing, data);
            let out = if had_swig_error() {
                None
            } else {
                let obj = (api.drawing_upcast)(drawing);
                let _ = (api.object_get_cdxml)(obj);
                if had_swig_error() {
                    None
                } else {
                    SWIG_LAST_STRING
                        .with(|slot| slot.borrow_mut().take())
                        .and_then(|bytes| String::from_utf8(bytes).ok())
                }
            };
            (api.del_drawing)(drawing);
            (api.del_data)(data);
            out
        }
    }

    pub fn render_cdx_native(
        cdx_bytes: &[u8],
        format: NativeRenderFormat,
        scale: f64,
        transparent: bool,
    ) -> Option<Vec<u8>> {
        let len_u32 = u32::try_from(cdx_bytes.len()).ok()?;
        if len_u32 == 0 {
            return None;
        }
        let api = get_api()?;
        let _guard = SDK_LOCK.lock().ok()?;
        reset_swig_tls();

        unsafe {
            let data = (api.new_data_bytes)(cdx_bytes.as_ptr() as *const c_void, len_u32);
            if data.is_null() || had_swig_error() {
                if !data.is_null() {
                    (api.del_data)(data);
                }
                return None;
            }
            let drawing = (api.new_drawing)();
            if drawing.is_null() || had_swig_error() {
                if !drawing.is_null() {
                    (api.del_drawing)(drawing);
                }
                (api.del_data)(data);
                return None;
            }
            (api.drawing_set_cdx)(drawing, data);
            let out = if had_swig_error() {
                None
            } else {
                render_drawing_object(api, drawing, format, scale, transparent)
            };
            (api.del_drawing)(drawing);
            (api.del_data)(data);
            out
        }
    }
}
