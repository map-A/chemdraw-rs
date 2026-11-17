# 类反汇编规范：`ImageFileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ImageFileExporter::SetDefaultScaleFactor(double)` | 2 | Trivial/Inline |
| `ImageFileExporter::BuildExportOptions(FinderFileType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double, double)` | 129 | Complex |
| `ImageFileExporter::ConfigureImageGenerator(ImageGeneratorMac&)` | 34 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ImageFileExporter::BuildExportOptions(FinderFileType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double, double)`

- **符号原名**：`__ZN17ImageFileExporter18BuildExportOptionsE14FinderFileTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：129 行

```asm
000000000026ad38	stp	d9, d8, [sp, #-0x40]!
000000000026ad3c	stp	x22, x21, [sp, #0x10]
000000000026ad40	stp	x20, x19, [sp, #0x20]
000000000026ad44	stp	x29, x30, [sp, #0x30]
000000000026ad48	add	x29, sp, #0x30
000000000026ad4c	fmov	d9, d1
000000000026ad50	fmov	d8, d0
000000000026ad54	mov	x21, x1
000000000026ad58	mov	x20, x0
000000000026ad5c	mov	x19, x8
000000000026ad60	mov	x0, x8
000000000026ad64	bl	__ZN12FileExporter13ExportOptionsC1Ev
000000000026ad68	mov	x0, x19
000000000026ad6c	mov	x1, x21
000000000026ad70	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000026ad74	mov	w8, #0x4765
000000000026ad78	movk	w8, #0x504e, lsl #16
000000000026ad7c	cmp	w20, w8
000000000026ad80	b.le	0x26adf4
000000000026ad84	mov	w8, #0x464b
000000000026ad88	movk	w8, #0x574d, lsl #16
000000000026ad8c	cmp	w20, w8
000000000026ad90	b.gt	0x26ae48
000000000026ad94	mov	w8, #0x4766
000000000026ad98	movk	w8, #0x504e, lsl #16
000000000026ad9c	cmp	w20, w8
000000000026ada0	b.eq	0x26ae84
000000000026ada4	mov	w8, #0x4646
000000000026ada8	movk	w8, #0x5449, lsl #16
000000000026adac	cmp	w20, w8
000000000026adb0	b.ne	0x26aef4
000000000026adb4	fcmp	d8, #0.0
000000000026adb8	b.ne	0x26adcc
000000000026adbc	adrp	x0, 957 ; 0x627000
000000000026adc0	add	x0, x0, #0xdfb ; literal pool for: "tiffResolution"
000000000026adc4	bl	__Z14GetPrefIntegerPKc
000000000026adc8	scvtf	d8, w0
000000000026adcc	str	d8, [x19, #0x18]
000000000026add0	adrp	x0, 943 ; 0x619000
000000000026add4	add	x0, x0, #0x432 ; literal pool for: "tiffColor"
000000000026add8	bl	__Z14GetPrefIntegerPKc
000000000026addc	cmp	w0, #0x4
000000000026ade0	b.eq	0x26aefc
000000000026ade4	cmp	w0, #0x2
000000000026ade8	b.ne	0x26af08
000000000026adec	mov	w8, #0x2
000000000026adf0	b	0x26af00
000000000026adf4	mov	w8, #0x464c
000000000026adf8	movk	w8, #0x454d, lsl #16
000000000026adfc	cmp	w20, w8
000000000026ae00	b.eq	0x26ae7c
000000000026ae04	mov	w8, #0x4666
000000000026ae08	movk	w8, #0x4749, lsl #16
000000000026ae0c	cmp	w20, w8
000000000026ae10	b.eq	0x26aeb0
000000000026ae14	mov	w8, #0x4547
000000000026ae18	movk	w8, #0x4a50, lsl #16
000000000026ae1c	cmp	w20, w8
000000000026ae20	b.ne	0x26aef4
000000000026ae24	adrp	x8, 1120 ; 0x6ca000
000000000026ae28	add	x8, x8, #0xb18
000000000026ae2c	ldr	d0, [x8]
000000000026ae30	fmul	d0, d0, d8
000000000026ae34	mov	x8, #0x4052000000000000
000000000026ae38	fmov	d1, x8
000000000026ae3c	fdiv	d0, d0, d1
000000000026ae40	str	d0, [x19, #0x18]
000000000026ae44	b	0x26af0c
000000000026ae48	mov	w8, #0x464c
000000000026ae4c	movk	w8, #0x574d, lsl #16
000000000026ae50	cmp	w20, w8
000000000026ae54	b.eq	0x26ae7c
000000000026ae58	mov	w8, #0x6720
000000000026ae5c	movk	w8, #0x7376, lsl #16
000000000026ae60	cmp	w20, w8
000000000026ae64	b.ne	0x26aef4
000000000026ae68	adrp	x0, 940 ; 0x616000
000000000026ae6c	add	x0, x0, #0x288 ; literal pool for: "graphicsOutputBorder"
000000000026ae70	bl	__Z13GetPrefDoublePKc
000000000026ae74	str	d0, [x19, #0x20]
000000000026ae78	b	0x26af0c
000000000026ae7c	str	d9, [x19, #0x18]
000000000026ae80	b	0x26af0c
000000000026ae84	fcmp	d8, #0.0
000000000026ae88	b.ne	0x26ae9c
000000000026ae8c	adrp	x0, 957 ; 0x627000
000000000026ae90	add	x0, x0, #0xdc0 ; literal pool for: "pngResolution"
000000000026ae94	bl	__Z14GetPrefIntegerPKc
000000000026ae98	scvtf	d8, w0
000000000026ae9c	str	d8, [x19, #0x18]
000000000026aea0	adrp	x0, 957 ; 0x627000
000000000026aea4	add	x0, x0, #0xdce ; literal pool for: "pngTransparent"
000000000026aea8	bl	__Z11GetPrefBoolPKc
000000000026aeac	b	0x26aeec
000000000026aeb0	adrp	x8, 1120 ; 0x6ca000
000000000026aeb4	add	x8, x8, #0xb18
000000000026aeb8	ldr	d0, [x8]
000000000026aebc	fmul	d0, d0, d8
000000000026aec0	mov	x8, #0x4052000000000000
000000000026aec4	fmov	d1, x8
000000000026aec8	fdiv	d0, d0, d1
000000000026aecc	str	d0, [x19, #0x18]
000000000026aed0	adrp	x0, 957 ; 0x627000
000000000026aed4	add	x0, x0, #0xddd ; literal pool for: "gifAntialiased"
000000000026aed8	bl	__Z11GetPrefBoolPKc
000000000026aedc	strb	w0, [x19, #0x29]
000000000026aee0	adrp	x0, 957 ; 0x627000
000000000026aee4	add	x0, x0, #0xdec ; literal pool for: "gifTransparent"
000000000026aee8	bl	__Z11GetPrefBoolPKc
000000000026aeec	strb	w0, [x19, #0x28]
000000000026aef0	b	0x26af0c
000000000026aef4	str	d8, [x19, #0x18]
000000000026aef8	b	0x26af0c
000000000026aefc	mov	w8, #0x3
000000000026af00	str	w8, [x19, #0x2c]
000000000026af04	b	0x26af0c
000000000026af08	str	wzr, [x19, #0x2c]
000000000026af0c	ldp	x29, x30, [sp, #0x30]
000000000026af10	ldp	x20, x19, [sp, #0x20]
000000000026af14	ldp	x22, x21, [sp, #0x10]
000000000026af18	ldp	d9, d8, [sp], #0x40
000000000026af1c	ret
000000000026af20	mov	x20, x0
000000000026af24	ldrsb	w8, [x19, #0x17]
000000000026af28	tbz	w8, #0x1f, 0x26af34
000000000026af2c	ldr	x0, [x19]
000000000026af30	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026af34	mov	x0, x20
000000000026af38	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ImageFileExporter::ConfigureImageGenerator(ImageGeneratorMac&)`

- **符号原名**：`__ZN17ImageFileExporter23ConfigureImageGeneratorER17ImageGeneratorMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000026af3c	stp	x20, x19, [sp, #-0x20]!
000000000026af40	stp	x29, x30, [sp, #0x10]
000000000026af44	add	x29, sp, #0x10
000000000026af48	mov	x19, x1
000000000026af4c	adrp	x0, 940 ; 0x616000
000000000026af50	add	x0, x0, #0x288 ; literal pool for: "graphicsOutputBorder"
000000000026af54	bl	__Z13GetPrefDoublePKc
000000000026af58	str	d0, [x19, #0x18]
000000000026af5c	adrp	x0, 957 ; 0x627000
000000000026af60	add	x0, x0, #0xe0a ; literal pool for: "epsResolution"
000000000026af64	bl	__Z14GetPrefIntegerPKc
000000000026af68	str	w0, [x19, #0x2c]
000000000026af6c	adrp	x0, 957 ; 0x627000
000000000026af70	add	x0, x0, #0xe18 ; literal pool for: "epsBondQuality"
000000000026af74	bl	__Z14GetPrefIntegerPKc
000000000026af78	cmp	w0, #0x2
000000000026af7c	mov	w8, #0x1
000000000026af80	cinc	w8, w8, eq
000000000026af84	str	w8, [x19, #0x24]
000000000026af88	adrp	x0, 957 ; 0x627000
000000000026af8c	add	x0, x0, #0xe27 ; literal pool for: "epsColor"
000000000026af90	bl	__Z14GetPrefIntegerPKc
000000000026af94	sub	w8, w0, #0x1
000000000026af98	mov	w9, #0x2
000000000026af9c	cmp	w8, #0x4
000000000026afa0	csel	w8, w8, w9, lo
000000000026afa4	str	w8, [x19, #0x28]
000000000026afa8	adrp	x0, 940 ; 0x616000
000000000026afac	add	x0, x0, #0xcae ; literal pool for: "paginatePDFs"
000000000026afb0	bl	__Z11GetPrefBoolPKc
000000000026afb4	strb	w0, [x19, #0x20]
000000000026afb8	ldp	x29, x30, [sp, #0x10]
000000000026afbc	ldp	x20, x19, [sp], #0x20
000000000026afc0	ret
```

