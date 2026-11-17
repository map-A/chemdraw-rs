# 类反汇编规范：`FontConversionTable`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FontConversionTable::ReadFontList(CDXFontTable const&)` | 126 | Complex |
| `FontConversionTable::TranslateFont(short) const` | 15 | Medium |
| `FontConversionTable::CanConvert(short) const` | 2 | Trivial/Inline |
| `FontConversionTable::Convert(short, std::__1::__wrap_iter<char*>, short)` | 1 | Trivial/Inline |
| `FontConversionTable::~FontConversionTable()` | 16 | Medium |
| `FontConversionTable::~FontConversionTable()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FontConversionTable::ReadFontList(CDXFontTable const&)`

- **符号原名**：`__ZN19FontConversionTable12ReadFontListERK12CDXFontTable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：126 行

```asm
00000000002cff80	sub	sp, sp, #0x80
00000000002cff84	stp	x28, x27, [sp, #0x20]
00000000002cff88	stp	x26, x25, [sp, #0x30]
00000000002cff8c	stp	x24, x23, [sp, #0x40]
00000000002cff90	stp	x22, x21, [sp, #0x50]
00000000002cff94	stp	x20, x19, [sp, #0x60]
00000000002cff98	stp	x29, x30, [sp, #0x70]
00000000002cff9c	add	x29, sp, #0x70
00000000002cffa0	ldp	x26, x8, [x1]
00000000002cffa4	cmp	x26, x8
00000000002cffa8	b.eq	0x2d0134
00000000002cffac	mov	x19, x1
00000000002cffb0	mov	x20, x0
00000000002cffb4	add	x21, x0, #0x8
00000000002cffb8	add	x22, x0, #0x18
00000000002cffbc	mov	x27, #0x1fffffffffffffff
00000000002cffc0	ldrsh	w23, [x26]
00000000002cffc4	ldr	w28, [x26, #0x4]
00000000002cffc8	bl	__ZN17LocatableServiceTI11FontServiceE10GetServiceEv
00000000002cffcc	add	x25, x26, #0x8
00000000002cffd0	ldr	x8, [x0]
00000000002cffd4	ldr	x8, [x8, #0x20]
00000000002cffd8	mov	x1, x25
00000000002cffdc	mov	x2, x23
00000000002cffe0	blr	x8
00000000002cffe4	mov	x24, x0
00000000002cffe8	cmn	w0, #0x1
00000000002cffec	b.ne	0x2d0060
00000000002cfff0	ldrsb	w8, [x26, #0x1f]
00000000002cfff4	tbnz	w8, #0x1f, 0x2d000c
00000000002cfff8	ldr	q0, [x25]
00000000002cfffc	ldr	x8, [x25, #0x10]
00000000002d0000	str	x8, [sp, #0x10]
00000000002d0004	str	q0, [sp]
00000000002d0008	b	0x2d0018
00000000002d000c	ldp	x1, x2, [x26, #0x8]
00000000002d0010	mov	x0, sp
00000000002d0014	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002d0018	ldr	w0, [x26, #0x4]
00000000002d001c	mov	x1, sp
00000000002d0020	mov	x2, sp
00000000002d0024	bl	__Z26FontSubTable_GetNativeFont10CDXCharSetPNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKS6_
00000000002d0028	bl	__ZN17LocatableServiceTI11FontServiceE10GetServiceEv
00000000002d002c	ldr	x8, [x0]
00000000002d0030	ldr	x8, [x8, #0x20]
00000000002d0034	mov	x1, sp
00000000002d0038	mov	w2, #0x0
00000000002d003c	blr	x8
00000000002d0040	mov	x24, x0
00000000002d0044	ldrsb	w8, [sp, #0x17]
00000000002d0048	tbz	w8, #0x1f, 0x2d0054
00000000002d004c	ldr	x0, [sp]
00000000002d0050	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002d0054	cmn	w24, #0x1
00000000002d0058	mov	w8, #0x15
00000000002d005c	csel	w24, w8, w24, eq
00000000002d0060	and	x23, x23, #0xffff
00000000002d0064	ldp	x8, x9, [x20, #0x10]
00000000002d0068	cmp	x8, x9
00000000002d006c	b.eq	0x2d008c
00000000002d0070	lsl	x9, x28, #32
00000000002d0074	and	x10, x24, #0xffff
00000000002d0078	bfi	x9, x10, #16, #16
00000000002d007c	orr	x9, x9, x23
00000000002d0080	str	x9, [x8], #0x8
00000000002d0084	str	x8, [x20, #0x10]
00000000002d0088	b	0x2d0124
00000000002d008c	ldr	x9, [x21]
00000000002d0090	sub	x8, x8, x9
00000000002d0094	asr	x25, x8, #3
00000000002d0098	add	x9, x25, #0x1
00000000002d009c	lsr	x10, x9, #61
00000000002d00a0	cbnz	x10, 0x2d0154
00000000002d00a4	asr	x10, x8, #2
00000000002d00a8	cmp	x10, x9
00000000002d00ac	csel	x9, x10, x9, hi
00000000002d00b0	mov	x10, #0x7ffffffffffffff8
00000000002d00b4	cmp	x8, x10
00000000002d00b8	csel	x1, x9, x27, lo
00000000002d00bc	cbz	x1, 0x2d00cc
00000000002d00c0	mov	x0, x22
00000000002d00c4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI14FontConversionEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000002d00c8	b	0x2d00d0
00000000002d00cc	mov	x0, #0x0
00000000002d00d0	add	x9, x0, x25, lsl #3
00000000002d00d4	lsl	x8, x28, #32
00000000002d00d8	and	x10, x24, #0xffff
00000000002d00dc	bfi	x8, x10, #16, #16
00000000002d00e0	orr	x8, x8, x23
00000000002d00e4	mov	x10, x9
00000000002d00e8	str	x8, [x10], #0x8
00000000002d00ec	ldp	x11, x8, [x20, #0x8]
00000000002d00f0	cmp	x8, x11
00000000002d00f4	b.eq	0x2d010c
00000000002d00f8	ldr	x12, [x8, #-0x8]!
00000000002d00fc	str	x12, [x9, #-0x8]!
00000000002d0100	cmp	x8, x11
00000000002d0104	b.ne	0x2d00f8
00000000002d0108	ldr	x8, [x21]
00000000002d010c	add	x11, x0, x1, lsl #3
00000000002d0110	stp	x9, x10, [x20, #0x8]
00000000002d0114	str	x11, [x20, #0x18]
00000000002d0118	cbz	x8, 0x2d0124
00000000002d011c	mov	x0, x8
00000000002d0120	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002d0124	add	x26, x26, #0x20
00000000002d0128	ldr	x8, [x19, #0x8]
00000000002d012c	cmp	x26, x8
00000000002d0130	b.ne	0x2cffc0
00000000002d0134	ldp	x29, x30, [sp, #0x70]
00000000002d0138	ldp	x20, x19, [sp, #0x60]
00000000002d013c	ldp	x22, x21, [sp, #0x50]
00000000002d0140	ldp	x24, x23, [sp, #0x40]
00000000002d0144	ldp	x26, x25, [sp, #0x30]
00000000002d0148	ldp	x28, x27, [sp, #0x20]
00000000002d014c	add	sp, sp, #0x80
00000000002d0150	ret
00000000002d0154	mov	x0, x21
00000000002d0158	bl	__ZNKSt3__16vectorI14FontConversionNS_9allocatorIS1_EEE20__throw_length_errorB8ue170006Ev
00000000002d015c	mov	x19, x0
00000000002d0160	ldrsb	w8, [sp, #0x17]
00000000002d0164	tbz	w8, #0x1f, 0x2d0170
00000000002d0168	ldr	x0, [sp]
00000000002d016c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002d0170	mov	x0, x19
00000000002d0174	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FontConversionTable::~FontConversionTable()`

- **符号原名**：`__ZN19FontConversionTableD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000003f50bc	stp	x20, x19, [sp, #-0x20]!
00000000003f50c0	stp	x29, x30, [sp, #0x10]
00000000003f50c4	add	x29, sp, #0x10
00000000003f50c8	mov	x19, x0
00000000003f50cc	adrp	x8, 689 ; 0x6a6000
00000000003f50d0	add	x8, x8, #0xd60
00000000003f50d4	add	x8, x8, #0x10
00000000003f50d8	str	x8, [x0]
00000000003f50dc	ldr	x0, [x0, #0x8]
00000000003f50e0	cbz	x0, 0x3f50ec
00000000003f50e4	str	x0, [x19, #0x10]
00000000003f50e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003f50ec	mov	x0, x19
00000000003f50f0	ldp	x29, x30, [sp, #0x10]
00000000003f50f4	ldp	x20, x19, [sp], #0x20
00000000003f50f8	ret
```

### `FontConversionTable::~FontConversionTable()`

- **符号原名**：`__ZN19FontConversionTableD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000413190	stp	x20, x19, [sp, #-0x20]!
0000000000413194	stp	x29, x30, [sp, #0x10]
0000000000413198	add	x29, sp, #0x10
000000000041319c	mov	x19, x0
00000000004131a0	adrp	x8, 659 ; 0x6a6000
00000000004131a4	add	x8, x8, #0xd60
00000000004131a8	add	x8, x8, #0x10
00000000004131ac	str	x8, [x0]
00000000004131b0	ldr	x0, [x0, #0x8]
00000000004131b4	cbz	x0, 0x4131c0
00000000004131b8	str	x0, [x19, #0x10]
00000000004131bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004131c0	mov	x0, x19
00000000004131c4	ldp	x29, x30, [sp, #0x10]
00000000004131c8	ldp	x20, x19, [sp], #0x20
00000000004131cc	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `FontConversionTable::TranslateFont(short) const`

- **符号原名**：`__ZNK19FontConversionTable13TranslateFontEs`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000002d0178	and	w8, w1, #0xffff
00000000002d017c	ldp	x9, x10, [x0, #0x8]
00000000002d0180	cmp	x10, x9
00000000002d0184	b.eq	0x2d01ac
00000000002d0188	ldrh	w11, [x9]
00000000002d018c	cmp	w11, w8
00000000002d0190	b.eq	0x2d01a8
00000000002d0194	add	x9, x9, #0x8
00000000002d0198	cmp	x9, x10
00000000002d019c	b.ne	0x2d0188
00000000002d01a0	mov	w8, #0x15
00000000002d01a4	b	0x2d01ac
00000000002d01a8	ldrh	w8, [x9, #0x2]
00000000002d01ac	sxth	w0, w8
00000000002d01b0	ret
```

