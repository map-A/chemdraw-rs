# 类反汇编规范：`FontFamilyVariation`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FontFamilyVariation::FontFamilyVariation(short, unsigned char)` | 3 | Trivial/Inline |
| `FontFamilyVariation::FontFamilyVariation(short, unsigned char)` | 3 | Trivial/Inline |
| `FontFamilyVariation::GetFontFamily() const` | 2 | Trivial/Inline |
| `FontFamilyVariation::GetFontFace() const` | 2 | Trivial/Inline |
| `FontFamilyVariation::operator<(FontFamilyVariation const&) const` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FontFamilyVariation::operator<(FontFamilyVariation const&) const`

- **符号原名**：`__ZNK19FontFamilyVariationltERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000000855a4	ldrsh	w8, [x1]
00000000000855a8	ldrsh	w9, [x0]
00000000000855ac	cmp	w8, w9
00000000000855b0	b.ge	0x855bc
00000000000855b4	mov	w0, #0x0
00000000000855b8	ret
00000000000855bc	b.ne	0x855d4
00000000000855c0	ldrb	w8, [x1, #0x2]
00000000000855c4	ldrb	w9, [x0, #0x2]
00000000000855c8	cmp	w9, w8
00000000000855cc	cset	w0, lo
00000000000855d0	ret
00000000000855d4	mov	w0, #0x1
00000000000855d8	ret
```

