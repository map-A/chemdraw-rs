// Dynamic Runtime Shim for Native ChemDrawSDK Rendering & Typography
// Loads ChemDrawSDK.framework via dlopen at runtime (zero compile-time linkage)
// so the proprietary engine can be cleanly disabled or removed later.

#include "chemdraw_c_shim.h"
#include <cstdlib>
#include <cstring>
#include <mutex>
#include <string>

#ifdef __APPLE__
#include <dlfcn.h>
#include <mach-o/dyld.h>
#include <unistd.h>
#endif

namespace {

#ifdef __APPLE__
struct SdkDataOpaque {
    unsigned char raw[32];
};

using FnDrawingCtor = void (*)(void*);
using FnDrawingDtor = void (*)(void*);
using FnDrawingSetCdxml = void (*)(void*, const std::string&);
using FnDrawingSetCdx = void (*)(void*, const void*);
using FnDataCtorBytes = void (*)(void*, const void*, unsigned long);
using FnObjectGetCdxml = std::string (*)(const void*);
using FnOptsCtor = void (*)(void*);
using FnOptsSetBool = void (*)(void*, bool);
using FnOptsSetDouble = void (*)(void*, double);
using FnObjectGetData = SdkDataOpaque (*)(const void*, const void*);
using FnDataDtor = void (*)(void*);
using FnDataBytes = const void* (*)(const void*);
using FnDataSize = unsigned long (*)(const void*);

struct ChemDrawSdkApi {
    void* handle = nullptr;
    FnDrawingCtor drawing_ctor = nullptr;
    FnDrawingDtor drawing_dtor = nullptr;
    FnDrawingSetCdxml drawing_set_cdxml = nullptr;
    FnDrawingSetCdx drawing_set_cdx = nullptr;
    FnDataCtorBytes data_ctor_bytes = nullptr;
    FnObjectGetCdxml object_get_cdxml = nullptr;
    FnOptsCtor opts_ctor = nullptr;
    FnOptsSetBool opts_set_transparent = nullptr;
    FnOptsSetDouble opts_set_scale = nullptr;
    FnObjectGetData object_get_png = nullptr;
    FnObjectGetData object_get_svg = nullptr;
    FnObjectGetData object_get_pdf = nullptr;
    FnDataDtor data_dtor = nullptr;
    FnDataBytes data_bytes = nullptr;
    FnDataSize data_size = nullptr;
    bool ready = false;
};

bool is_env_truthy(const char* name) {
    const char* val = std::getenv(name);
    if (!val) return false;
    return std::strcmp(val, "1") == 0 || std::strcmp(val, "true") == 0 || std::strcmp(val, "TRUE") == 0;
}

const ChemDrawSdkApi& load_sdk_api() {
    static ChemDrawSdkApi api;
    static std::once_flag once;
    std::call_once(once, []() {
        if (is_env_truthy("CHEMDRAW_DISABLE_NATIVE_SDK")) {
            return;
        }

        const char* candidates[6] = {nullptr};
        size_t n = 0;
        const char* env_path = std::getenv("CHEMDRAW_SDK_PATH");
        if (env_path && env_path[0] != '\0') {
            candidates[n++] = env_path;
        }

        std::string exe_rel;
        char exe_buf[4096];
        uint32_t exe_sz = sizeof(exe_buf);
        if (_NSGetExecutablePath(exe_buf, &exe_sz) == 0) {
            std::string p(exe_buf);
            auto slash = p.rfind('/');
            if (slash != std::string::npos) {
                exe_rel = p.substr(0, slash) + "/../Frameworks/ChemDrawSDK.framework/Versions/A/ChemDrawSDK";
                candidates[n++] = exe_rel.c_str();
            }
        }

        candidates[n++] = "chem-bridge/crates/chemdraw-bridge/libs/ChemDrawSDK.framework/Versions/A/ChemDrawSDK";
        candidates[n++] = "libs/ChemDrawSDK.framework/Versions/A/ChemDrawSDK";
        candidates[n++] = "/Applications/ChemDraw.app/Contents/PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/ChemDrawSDK";

        for (size_t i = 0; i < n; ++i) {
            if (!candidates[i] || ::access(candidates[i], R_OK) != 0) {
                continue;
            }
            void* h = ::dlopen(candidates[i], RTLD_NOW | RTLD_LOCAL);
            if (!h) {
                continue;
            }
            api.handle = h;
            api.drawing_ctor = reinterpret_cast<FnDrawingCtor>(::dlsym(h, "_ZN11ChemDrawSDK7DrawingC1Ev"));
            api.drawing_dtor = reinterpret_cast<FnDrawingDtor>(::dlsym(h, "_ZN11ChemDrawSDK7DrawingD1Ev"));
            api.drawing_set_cdxml = reinterpret_cast<FnDrawingSetCdxml>(::dlsym(
                h, "_ZN11ChemDrawSDK7Drawing8SetCDXMLERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE"));
            api.drawing_set_cdx = reinterpret_cast<FnDrawingSetCdx>(::dlsym(
                h, "_ZN11ChemDrawSDK7Drawing6SetCDXERKNS_4DataE"));
            api.data_ctor_bytes = reinterpret_cast<FnDataCtorBytes>(::dlsym(
                h, "_ZN11ChemDrawSDK4DataC1EPKvm"));
            api.object_get_cdxml = reinterpret_cast<FnObjectGetCdxml>(::dlsym(
                h, "_ZNK11ChemDrawSDK6Object8GetCDXMLEv"));
            api.opts_ctor = reinterpret_cast<FnOptsCtor>(::dlsym(h, "_ZN11ChemDrawSDK22ImageGenerationOptionsC1Ev"));
            api.opts_set_transparent = reinterpret_cast<FnOptsSetBool>(::dlsym(h, "_ZN11ChemDrawSDK22ImageGenerationOptions14SetTransparentEb"));
            api.opts_set_scale = reinterpret_cast<FnOptsSetDouble>(::dlsym(h, "_ZN11ChemDrawSDK22ImageGenerationOptions8SetScaleEd"));
            api.object_get_png = reinterpret_cast<FnObjectGetData>(::dlsym(h, "_ZNK11ChemDrawSDK6Object6GetPNGERKNS_22ImageGenerationOptionsE"));
            api.object_get_svg = reinterpret_cast<FnObjectGetData>(::dlsym(h, "_ZNK11ChemDrawSDK6Object6GetSVGERKNS_22ImageGenerationOptionsE"));
            api.object_get_pdf = reinterpret_cast<FnObjectGetData>(::dlsym(h, "_ZNK11ChemDrawSDK6Object6GetPDFERKNS_22ImageGenerationOptionsE"));
            api.data_dtor = reinterpret_cast<FnDataDtor>(::dlsym(h, "_ZN11ChemDrawSDK4DataD1Ev"));
            api.data_bytes = reinterpret_cast<FnDataBytes>(::dlsym(h, "_ZNK11ChemDrawSDK4Data8GetBytesEv"));
            api.data_size = reinterpret_cast<FnDataSize>(::dlsym(h, "_ZNK11ChemDrawSDK4Data7GetSizeEv"));

            api.ready = api.drawing_ctor && api.drawing_dtor && api.drawing_set_cdxml &&
                        api.opts_ctor && api.opts_set_transparent && api.opts_set_scale &&
                        api.object_get_png && api.object_get_svg && api.object_get_pdf &&
                        api.data_dtor && api.data_bytes && api.data_size;
            if (api.ready) {
                break;
            }
        }
    });
    return api;
}

std::mutex& sdk_mutex() {
    static std::mutex m;
    return m;
}
#endif

} // namespace

extern "C" {

int32_t chemdraw_shim_sdk_available(void) {
#ifdef __APPLE__
    return load_sdk_api().ready ? 1 : 0;
#else
    return 0;
#endif
}

int32_t chemdraw_shim_render_cdxml(
    const char* cdxml_utf8,
    size_t cdxml_len,
    int32_t format,
    double scale,
    int32_t transparent,
    uint8_t** out_bytes,
    size_t* out_len
) {
    if (!out_bytes || !out_len) return -1;
    *out_bytes = nullptr;
    *out_len = 0;

#ifdef __APPLE__
    const auto& api = load_sdk_api();
    if (!api.ready || !cdxml_utf8 || cdxml_len == 0) {
        return -1;
    }

    FnObjectGetData fn_get = nullptr;
    switch (format) {
        case 0: fn_get = api.object_get_png; break;
        case 1: fn_get = api.object_get_svg; break;
        case 2: fn_get = api.object_get_pdf; break;
        default: return -2;
    }

    std::lock_guard<std::mutex> guard(sdk_mutex());
    alignas(16) unsigned char drawing_buf[64] = {};
    alignas(16) unsigned char opts_buf[64] = {};
    bool drawing_init = false;
    try {
        std::string xml(cdxml_utf8, cdxml_len);
        api.drawing_ctor(drawing_buf);
        drawing_init = true;
        api.drawing_set_cdxml(drawing_buf, xml);

        api.opts_ctor(opts_buf);
        api.opts_set_transparent(opts_buf, transparent != 0);
        api.opts_set_scale(opts_buf, scale > 0.0 ? scale : 1.0);

        SdkDataOpaque res = fn_get(drawing_buf, opts_buf);
        const void* bytes = api.data_bytes(&res);
        unsigned long sz = api.data_size(&res);
        if (bytes && sz > 0) {
            uint8_t* copy = static_cast<uint8_t*>(std::malloc(sz));
            if (copy) {
                std::memcpy(copy, bytes, sz);
                *out_bytes = copy;
                *out_len = static_cast<size_t>(sz);
            }
        }
        api.data_dtor(&res);
        api.drawing_dtor(drawing_buf);
        return (*out_bytes && *out_len > 0) ? 0 : -3;
    } catch (...) {
        if (drawing_init) {
            try { api.drawing_dtor(drawing_buf); } catch (...) {}
        }
        return -4;
    }
#else
    (void)cdxml_utf8;
    (void)cdxml_len;
    (void)format;
    (void)scale;
    (void)transparent;
    return -1;
#endif
}

int32_t chemdraw_shim_cdx_to_cdxml(
    const uint8_t* cdx_bytes,
    size_t cdx_len,
    uint8_t** out_bytes,
    size_t* out_len
) {
    if (!out_bytes || !out_len) return -1;
    *out_bytes = nullptr;
    *out_len = 0;

#ifdef __APPLE__
    const auto& api = load_sdk_api();
    if (!api.ready || !api.drawing_set_cdx || !api.data_ctor_bytes || !api.object_get_cdxml || !cdx_bytes || cdx_len == 0) {
        return -1;
    }

    std::lock_guard<std::mutex> guard(sdk_mutex());
    alignas(16) unsigned char drawing_buf[64] = {};
    alignas(16) unsigned char data_buf[64] = {};
    bool drawing_init = false;
    bool data_init = false;
    try {
        api.data_ctor_bytes(data_buf, cdx_bytes, static_cast<unsigned long>(cdx_len));
        data_init = true;

        api.drawing_ctor(drawing_buf);
        drawing_init = true;
        api.drawing_set_cdx(drawing_buf, data_buf);

        std::string cdxml = api.object_get_cdxml(drawing_buf);
        if (!cdxml.empty()) {
            uint8_t* copy = static_cast<uint8_t*>(std::malloc(cdxml.size()));
            if (copy) {
                std::memcpy(copy, cdxml.data(), cdxml.size());
                *out_bytes = copy;
                *out_len = cdxml.size();
            }
        }
        api.drawing_dtor(drawing_buf);
        api.data_dtor(data_buf);
        return (*out_bytes && *out_len > 0) ? 0 : -3;
    } catch (...) {
        if (drawing_init) { try { api.drawing_dtor(drawing_buf); } catch (...) {} }
        if (data_init) { try { api.data_dtor(data_buf); } catch (...) {} }
        return -4;
    }
#else
    (void)cdx_bytes;
    (void)cdx_len;
    return -1;
#endif
}

int32_t chemdraw_shim_render_cdx(
    const uint8_t* cdx_bytes,
    size_t cdx_len,
    int32_t format,
    double scale,
    int32_t transparent,
    uint8_t** out_bytes,
    size_t* out_len
) {
    if (!out_bytes || !out_len) return -1;
    *out_bytes = nullptr;
    *out_len = 0;

#ifdef __APPLE__
    const auto& api = load_sdk_api();
    if (!api.ready || !api.drawing_set_cdx || !api.data_ctor_bytes || !cdx_bytes || cdx_len == 0) {
        return -1;
    }

    FnObjectGetData fn_get = nullptr;
    switch (format) {
        case 0: fn_get = api.object_get_png; break;
        case 1: fn_get = api.object_get_svg; break;
        case 2: fn_get = api.object_get_pdf; break;
        default: return -2;
    }

    std::lock_guard<std::mutex> guard(sdk_mutex());
    alignas(16) unsigned char drawing_buf[64] = {};
    alignas(16) unsigned char data_buf[64] = {};
    alignas(16) unsigned char opts_buf[64] = {};
    bool drawing_init = false;
    bool data_init = false;
    try {
        api.data_ctor_bytes(data_buf, cdx_bytes, static_cast<unsigned long>(cdx_len));
        data_init = true;

        api.drawing_ctor(drawing_buf);
        drawing_init = true;
        api.drawing_set_cdx(drawing_buf, data_buf);

        api.opts_ctor(opts_buf);
        api.opts_set_transparent(opts_buf, transparent != 0);
        api.opts_set_scale(opts_buf, scale > 0.0 ? scale : 1.0);

        SdkDataOpaque res = fn_get(drawing_buf, opts_buf);
        const void* bytes = api.data_bytes(&res);
        unsigned long sz = api.data_size(&res);
        if (bytes && sz > 0) {
            uint8_t* copy = static_cast<uint8_t*>(std::malloc(sz));
            if (copy) {
                std::memcpy(copy, bytes, sz);
                *out_bytes = copy;
                *out_len = static_cast<size_t>(sz);
            }
        }
        api.data_dtor(&res);
        api.drawing_dtor(drawing_buf);
        api.data_dtor(data_buf);
        return (*out_bytes && *out_len > 0) ? 0 : -3;
    } catch (...) {
        if (drawing_init) { try { api.drawing_dtor(drawing_buf); } catch (...) {} }
        if (data_init) { try { api.data_dtor(data_buf); } catch (...) {} }
        return -4;
    }
#else
    (void)cdx_bytes;
    (void)cdx_len;
    (void)format;
    (void)scale;
    (void)transparent;
    return -1;
#endif
}

void chemdraw_shim_free_buffer(uint8_t* ptr) {
    if (ptr) {
        std::free(ptr);
    }
}

} // extern "C"

