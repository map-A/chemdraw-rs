// ChemDraw C Shim Implementation

#include "chemdraw_c_shim.h"
#include <vector>
#include <cmath>
#include <cstdlib>
#include <map>
#include <string>
#include <cstring>

// Forward declarations of internal classes from libRDKitcoordgen.1.dylib
struct sketcherMinimizerAtom;
struct sketcherMinimizerBond;

struct sketcherMinimizerMolecule {
    char pad[0x100];
    sketcherMinimizerMolecule();
    sketcherMinimizerAtom* addNewAtom();
    sketcherMinimizerBond* addNewBond(sketcherMinimizerAtom* at1, sketcherMinimizerAtom* at2);
};

struct sketcherMinimizer {
    char pad[0x1000];
    sketcherMinimizer(float precision);
    void initialize(sketcherMinimizerMolecule* mol);
    void runGenerateCoordinates();
};

extern "C" {

int32_t chemdraw_shim_is_available(void) {
    // 1 if available on macOS
    return 1;
}

int32_t chemdraw_shim_cleanup_2d(
    size_t atom_count,
    const ChemShimAtom* atoms,
    size_t bond_count,
    const ChemShimBond* bonds,
    const ChemShimOptions* options,
    float* out_x,
    float* out_y
) {
    if (!atoms || !out_x || !out_y) {
        return -1;
    }

    if (atom_count == 0) {
        return 0;
    }

    if (atom_count == 1) {
        out_x[0] = 0.0f;
        out_y[0] = 0.0f;
        return 0;
    }

    float target_len = 14.4f;
    if (options && options->target_bond_length > 0.0f) {
        target_len = options->target_bond_length;
    }

    // Two atoms special case
    if (atom_count == 2 && bond_count >= 1) {
        out_x[0] = 0.0f;
        out_y[0] = 0.0f;
        out_x[1] = target_len;
        out_y[1] = 0.0f;
        return 0;
    }

    // Allocate molecule on heap/stack
    sketcherMinimizerMolecule mol;
    std::vector<sketcherMinimizerAtom*> min_atoms;
    min_atoms.reserve(atom_count);

    for (size_t i = 0; i < atom_count; ++i) {
        sketcherMinimizerAtom* atom_ptr = mol.addNewAtom();
        min_atoms.push_back(atom_ptr);
    }

    for (size_t i = 0; i < bond_count; ++i) {
        int idx1 = bonds[i].atom1_idx;
        int idx2 = bonds[i].atom2_idx;
        if (idx1 >= 0 && idx1 < (int)atom_count && idx2 >= 0 && idx2 < (int)atom_count) {
            sketcherMinimizerBond* b = mol.addNewBond(min_atoms[idx1], min_atoms[idx2]);
            int order = bonds[i].order > 0 ? bonds[i].order : 1;
            // Write bond order to offset 0x18
            *(int*)((char*)b + 0x18) = order;
        }
    }

    sketcherMinimizer minimizer(0.0f);
    minimizer.initialize(&mol);
    minimizer.runGenerateCoordinates();

    // Read back coordinates from offset 0xf8 (float x) and 0xfc (float y)
    // and normalize to target bond length (Coordgen default bond length is ~50.0 pt)
    float coordgen_default_len = 50.0f;
    float scale = target_len / coordgen_default_len;

    for (size_t i = 0; i < atom_count; ++i) {
        float* raw_coords = (float*)((char*)min_atoms[i] + 0xf8);
        out_x[i] = raw_coords[0] * scale;
        out_y[i] = raw_coords[1] * scale;
    }

    return 0;
}

int32_t chemdraw_shim_calc_properties(
    size_t atom_count,
    const ChemShimAtom* atoms,
    size_t bond_count,
    const ChemShimBond* bonds,
    ChemShimProperties* out_props
) {
    if (!out_props) return -1;
    out_props->molecular_weight = 0.0;
    out_props->exact_mass = 0.0;
    out_props->formula[0] = '\0';

    if (!atoms || atom_count == 0) return 0;

    std::vector<int> bonded_orders(atom_count, 0);
    for (size_t b = 0; b < bond_count; ++b) {
        int a1 = bonds[b].atom1_idx;
        int a2 = bonds[b].atom2_idx;
        int ord = bonds[b].order > 0 ? bonds[b].order : 1;
        if (a1 >= 0 && a1 < (int)atom_count) bonded_orders[a1] += ord;
        if (a2 >= 0 && a2 < (int)atom_count) bonded_orders[a2] += ord;
    }

    std::map<std::string, int> elem_counts;
    double mw = 0.0;
    double em = 0.0;
    int total_implicit_h = 0;

    for (size_t i = 0; i < atom_count; ++i) {
        int z = atoms[i].atomic_number;
        const char* sym = "C";
        double w = 12.011;
        double exact = 12.000000;
        int valence = 4;

        switch (z) {
            case 1: sym = "H"; w = 1.008; exact = 1.007825; valence = 1; break;
            case 6: sym = "C"; w = 12.011; exact = 12.000000; valence = 4; break;
            case 7: sym = "N"; w = 14.007; exact = 14.003074; valence = 3; break;
            case 8: sym = "O"; w = 15.999; exact = 15.994915; valence = 2; break;
            case 9: sym = "F"; w = 18.9984; exact = 18.998403; valence = 1; break;
            case 15: sym = "P"; w = 30.9738; exact = 30.973762; valence = 3; break;
            case 16: sym = "S"; w = 32.06; exact = 31.972071; valence = 2; break;
            case 17: sym = "Cl"; w = 35.45; exact = 34.968853; valence = 1; break;
            case 35: sym = "Br"; w = 79.904; exact = 78.918337; valence = 1; break;
            case 53: sym = "I"; w = 126.9045; exact = 126.904473; valence = 1; break;
            default: break;
        }

        elem_counts[sym]++;
        mw += w;
        em += exact;

        if (z != 1) {
            int imp_h = valence - bonded_orders[i];
            if (imp_h > 0) total_implicit_h += imp_h;
        }
    }

    if (total_implicit_h > 0) {
        elem_counts["H"] += total_implicit_h;
        mw += total_implicit_h * 1.008;
        em += total_implicit_h * 1.007825;
    }

    out_props->molecular_weight = mw;
    out_props->exact_mass = em;

    std::string formula_str;
    if (elem_counts.find("C") != elem_counts.end()) {
        formula_str += "C";
        int c = elem_counts["C"];
        if (c > 1) formula_str += std::to_string(c);
        elem_counts.erase("C");

        if (elem_counts.find("H") != elem_counts.end()) {
            formula_str += "H";
            int h = elem_counts["H"];
            if (h > 1) formula_str += std::to_string(h);
            elem_counts.erase("H");
        }
    }

    for (const auto& kv : elem_counts) {
        formula_str += kv.first;
        if (kv.second > 1) formula_str += std::to_string(kv.second);
    }

    std::strncpy(out_props->formula, formula_str.c_str(), sizeof(out_props->formula) - 1);
    out_props->formula[sizeof(out_props->formula) - 1] = '\0';
    return 0;
}

int32_t chemdraw_shim_color_lookup(int32_t color_idx, float* r, float* g, float* b) {
    if (!r || !g || !b) return 0;
    // CoreChemistry CDXColorTable fallback palette:
    // Slot 0: Black (0, 0, 0)
    // Slot 1: White (1, 1, 1)
    // Slot 2: White (1, 1, 1)
    // Slot 3: Black (0, 0, 0)
    // Slot 4: Red (1, 0, 0)
    // Slot 5: Yellow (1, 1, 0)
    // Slot 6: Green (0, 1, 0)
    // Slot 7: Cyan (0, 1, 1)
    // Slot 8: Blue (0, 0, 1)
    // Slot 9: Magenta (1, 0, 1)
    switch (color_idx) {
        case 0: *r = 0.0f; *g = 0.0f; *b = 0.0f; return 1;
        case 1: *r = 1.0f; *g = 1.0f; *b = 1.0f; return 1;
        case 2: *r = 1.0f; *g = 1.0f; *b = 1.0f; return 1;
        case 3: *r = 0.0f; *g = 0.0f; *b = 0.0f; return 1;
        case 4: *r = 1.0f; *g = 0.0f; *b = 0.0f; return 1;
        case 5: *r = 1.0f; *g = 1.0f; *b = 0.0f; return 1;
        case 6: *r = 0.0f; *g = 1.0f; *b = 0.0f; return 1;
        case 7: *r = 0.0f; *g = 1.0f; *b = 1.0f; return 1;
        case 8: *r = 0.0f; *g = 0.0f; *b = 1.0f; return 1;
        case 9: *r = 1.0f; *g = 0.0f; *b = 1.0f; return 1;
        default: return 0;
    }
}

#ifdef __APPLE__
#include <CoreGraphics/CoreGraphics.h>
#include <CoreText/CoreText.h>
#include <CoreFoundation/CoreFoundation.h>

int32_t chemdraw_shim_draw_text(
    uint8_t* rgba_pixels,
    int32_t width,
    int32_t height,
    const char* text,
    const char* font_family,
    float font_size_px,
    float x_px,
    float y_px,
    uint8_t r,
    uint8_t g,
    uint8_t b,
    uint8_t a,
    int32_t bold,
    int32_t italic
) {
    if (!rgba_pixels || width <= 0 || height <= 0 || !text || text[0] == '\0') {
        return 0;
    }

    CGColorSpaceRef color_space = CGColorSpaceCreateDeviceRGB();
    CGContextRef ctx = CGBitmapContextCreate(
        rgba_pixels,
        width,
        height,
        8,
        width * 4,
        color_space,
        kCGImageAlphaPremultipliedLast | kCGBitmapByteOrder32Big
    );
    CGColorSpaceRelease(color_space);

    if (!ctx) return -1;

    const char* family = (font_family && font_family[0] != '\0') ? font_family : "Arial";
    CFStringRef font_name = CFStringCreateWithCString(kCFAllocatorDefault, family, kCFStringEncodingUTF8);
    CTFontRef font = CTFontCreateWithName(font_name, font_size_px, NULL);
    CFRelease(font_name);

    if (bold || italic) {
        CTFontSymbolicTraits traits = 0;
        if (bold) traits |= kCTFontTraitBold;
        if (italic) traits |= kCTFontTraitItalic;
        CTFontRef styled_font = CTFontCreateCopyWithSymbolicTraits(font, 0.0, NULL, traits, traits);
        if (styled_font) {
            CFRelease(font);
            font = styled_font;
        }
    }

    CGFloat components[4] = { (CGFloat)r / 255.0f, (CGFloat)g / 255.0f, (CGFloat)b / 255.0f, (CGFloat)a / 255.0f };
    CGColorSpaceRef rgb = CGColorSpaceCreateDeviceRGB();
    CGColorRef color = CGColorCreate(rgb, components);
    CGColorSpaceRelease(rgb);

    CFStringRef keys[] = { kCTFontAttributeName, kCTForegroundColorAttributeName };
    CFTypeRef values[] = { font, color };
    CFDictionaryRef attributes = CFDictionaryCreate(
        kCFAllocatorDefault,
        (const void**)keys,
        (const void**)values,
        2,
        &kCFTypeDictionaryKeyCallBacks,
        &kCFTypeDictionaryValueCallBacks
    );

    CFStringRef string = CFStringCreateWithCString(kCFAllocatorDefault, text, kCFStringEncodingUTF8);
    CFAttributedStringRef attr_string = CFAttributedStringCreate(kCFAllocatorDefault, string, attributes);
    CTLineRef line = CTLineCreateWithAttributedString(attr_string);

    CGContextSetTextPosition(ctx, (CGFloat)x_px, (CGFloat)(height - y_px));
    CTLineDraw(line, ctx);

    CFRelease(line);
    CFRelease(attr_string);
    CFRelease(string);
    CFRelease(attributes);
    CFRelease(color);
    CFRelease(font);
    CGContextRelease(ctx);

    return 0;
}

int32_t chemdraw_shim_measure_text(
    const char* text,
    const char* font_family,
    float font_size_px,
    int32_t bold,
    int32_t italic,
    float* out_width,
    float* out_ascent,
    float* out_descent
) {
    if (!text || text[0] == '\0') {
        if (out_width) *out_width = 0.0f;
        if (out_ascent) *out_ascent = 0.0f;
        if (out_descent) *out_descent = 0.0f;
        return 0;
    }

    const char* family = (font_family && font_family[0] != '\0') ? font_family : "Arial";
    CFStringRef font_name = CFStringCreateWithCString(kCFAllocatorDefault, family, kCFStringEncodingUTF8);
    CTFontRef font = CTFontCreateWithName(font_name, font_size_px, NULL);
    CFRelease(font_name);

    if (bold || italic) {
        CTFontSymbolicTraits traits = 0;
        if (bold) traits |= kCTFontTraitBold;
        if (italic) traits |= kCTFontTraitItalic;
        CTFontRef styled_font = CTFontCreateCopyWithSymbolicTraits(font, 0.0, NULL, traits, traits);
        if (styled_font) {
            CFRelease(font);
            font = styled_font;
        }
    }

    CFStringRef keys[] = { kCTFontAttributeName };
    CFTypeRef values[] = { font };
    CFDictionaryRef attributes = CFDictionaryCreate(
        kCFAllocatorDefault,
        (const void**)keys,
        (const void**)values,
        1,
        &kCFTypeDictionaryKeyCallBacks,
        &kCFTypeDictionaryValueCallBacks
    );

    CFStringRef string = CFStringCreateWithCString(kCFAllocatorDefault, text, kCFStringEncodingUTF8);
    CFAttributedStringRef attr_string = CFAttributedStringCreate(kCFAllocatorDefault, string, attributes);
    CTLineRef line = CTLineCreateWithAttributedString(attr_string);

    CGFloat ascent = 0, descent = 0, leading = 0;
    double width = CTLineGetTypographicBounds(line, &ascent, &descent, &leading);

    if (out_width) *out_width = (float)width;
    if (out_ascent) *out_ascent = (float)ascent;
    if (out_descent) *out_descent = (float)descent;

    CFRelease(line);
    CFRelease(attr_string);
    CFRelease(string);
    CFRelease(attributes);
    CFRelease(font);

    return 0;
}
#else
int32_t chemdraw_shim_draw_text(
    uint8_t* /*rgba_pixels*/,
    int32_t /*width*/,
    int32_t /*height*/,
    const char* /*text*/,
    const char* /*font_family*/,
    float /*font_size_px*/,
    float /*x_px*/,
    float /*y_px*/,
    uint8_t /*r*/,
    uint8_t /*g*/,
    uint8_t /*b*/,
    uint8_t /*a*/,
    int32_t /*bold*/,
    int32_t /*italic*/
) {
    return 0;
}

int32_t chemdraw_shim_measure_text(
    const char* /*text*/,
    const char* /*font_family*/,
    float /*font_size_px*/,
    int32_t /*bold*/,
    int32_t /*italic*/,
    float* out_width,
    float* out_ascent,
    float* out_descent
) {
    if (out_width) *out_width = 0.0f;
    if (out_ascent) *out_ascent = 0.0f;
    if (out_descent) *out_descent = 0.0f;
    return 0;
}
#endif

} // extern "C"
