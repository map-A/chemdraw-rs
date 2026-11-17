# 类反汇编规范：`RingFillColorTool`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `RingFillColorTool::RingFillColorTool(CdSelection const&)` | 2 | Trivial/Inline |
| `RingFillColorTool::RingFillColorTool(CdSelection const&)` | 2 | Trivial/Inline |
| `RingFillColorTool::HasRing() const` | 41 | Complex |
| `RingFillColorTool::SetColor(CDColor const&) const` | 59 | Complex |
| `RingFillColorTool::GetHexColor() const` | 32 | Medium |
| `RingFillColorTool::GetColor() const` | 78 | Complex |
| `RingFillColorTool::SetHexColor(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 57 | Complex |
| `RingFillColorTool::ClearColor() const` | 51 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `RingFillColorTool::GetColor() const`

- **符号原名**：`__ZNK17RingFillColorTool8GetColorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：78 行

```asm
00000000003e00bc	sub	sp, sp, #0x90
00000000003e00c0	stp	x28, x27, [sp, #0x30]
00000000003e00c4	stp	x26, x25, [sp, #0x40]
00000000003e00c8	stp	x24, x23, [sp, #0x50]
00000000003e00cc	stp	x22, x21, [sp, #0x60]
00000000003e00d0	stp	x20, x19, [sp, #0x70]
00000000003e00d4	stp	x29, x30, [sp, #0x80]
00000000003e00d8	add	x29, sp, #0x80
00000000003e00dc	mov	x19, x8
00000000003e00e0	ldr	x0, [x0]
00000000003e00e4	add	x8, sp, #0x8
00000000003e00e8	bl	__ZN12_GLOBAL__N_123GetAllSelectedFragmentsERK11CdSelection
00000000003e00ec	ldp	x22, x23, [sp, #0x8]
00000000003e00f0	cmp	x22, x23
00000000003e00f4	b.eq	0x3e01a4
00000000003e00f8	mov	x20, x22
00000000003e00fc	ldr	x0, [x20], #0x10
00000000003e0100	bl	__ZNK10CDFragment16GetColoredShapesEv
00000000003e0104	ldp	x21, x24, [x0]
00000000003e0108	cmp	x21, x24
00000000003e010c	b.eq	0x3e0170
00000000003e0110	add	x25, x22, #0x18
00000000003e0114	mov	x0, x21
00000000003e0118	bl	__ZNK20ClosedMolecularShape8GetShapeEv
00000000003e011c	ldp	x8, x26, [x0]
00000000003e0120	cmp	x8, x26
00000000003e0124	b.eq	0x3e0180
00000000003e0128	add	x27, x8, #0x8
00000000003e012c	ldur	x8, [x27, #-0x8]
00000000003e0130	str	x8, [sp, #0x20]
00000000003e0134	cbz	x8, 0x3e0164
00000000003e0138	add	x1, sp, #0x20
00000000003e013c	mov	x0, x20
00000000003e0140	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000003e0144	cmp	x25, x0
00000000003e0148	b.eq	0x3e015c
00000000003e014c	add	x8, x27, #0x8
00000000003e0150	cmp	x27, x26
00000000003e0154	mov	x27, x8
00000000003e0158	b.ne	0x3e012c
00000000003e015c	cmp	x25, x0
00000000003e0160	b.ne	0x3e0180
00000000003e0164	add	x21, x21, #0x28
00000000003e0168	cmp	x21, x24
00000000003e016c	b.ne	0x3e0114
00000000003e0170	strb	wzr, [x19]
00000000003e0174	strb	wzr, [x19, #0x10]
00000000003e0178	add	x22, x22, #0x28
00000000003e017c	b	0x3e00f0
00000000003e0180	add	x8, sp, #0x20
00000000003e0184	mov	x0, x21
00000000003e0188	bl	__ZNK20ClosedMolecularShape12GetFillColorEv
00000000003e018c	add	x1, sp, #0x20
00000000003e0190	mov	x0, x19
00000000003e0194	bl	__ZN7CDColorC1ERKS_
00000000003e0198	mov	w8, #0x1
00000000003e019c	strb	w8, [x19, #0x10]
00000000003e01a0	b	0x3e01ac
00000000003e01a4	strb	wzr, [x19]
00000000003e01a8	strb	wzr, [x19, #0x10]
00000000003e01ac	add	x0, sp, #0x8
00000000003e01b0	bl	__ZNSt3__16vectorIN12_GLOBAL__N_116SelectedFragmentENS_9allocatorIS2_EEED1B8ue170006Ev
00000000003e01b4	ldp	x29, x30, [sp, #0x80]
00000000003e01b8	ldp	x20, x19, [sp, #0x70]
00000000003e01bc	ldp	x22, x21, [sp, #0x60]
00000000003e01c0	ldp	x24, x23, [sp, #0x50]
00000000003e01c4	ldp	x26, x25, [sp, #0x40]
00000000003e01c8	ldp	x28, x27, [sp, #0x30]
00000000003e01cc	add	sp, sp, #0x90
00000000003e01d0	ret
00000000003e01d4	b	0x3e01e0
00000000003e01d8	b	0x3e01e0
00000000003e01dc	b	0x3e01e0
00000000003e01e0	mov	x19, x0
00000000003e01e4	add	x0, sp, #0x8
00000000003e01e8	bl	__ZNSt3__16vectorIN12_GLOBAL__N_116SelectedFragmentENS_9allocatorIS2_EEED1B8ue170006Ev
00000000003e01ec	mov	x0, x19
00000000003e01f0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RingFillColorTool::SetColor(CDColor const&) const`

- **符号原名**：`__ZNK17RingFillColorTool8SetColorERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000003dff50	sub	sp, sp, #0x80
00000000003dff54	stp	x24, x23, [sp, #0x40]
00000000003dff58	stp	x22, x21, [sp, #0x50]
00000000003dff5c	stp	x20, x19, [sp, #0x60]
00000000003dff60	stp	x29, x30, [sp, #0x70]
00000000003dff64	add	x29, sp, #0x70
00000000003dff68	mov	x19, x1
00000000003dff6c	ldr	x0, [x0]
00000000003dff70	add	x8, sp, #0x20
00000000003dff74	bl	__ZN12_GLOBAL__N_123GetAllSelectedFragmentsERK11CdSelection
00000000003dff78	ldp	x20, x22, [sp, #0x20]
00000000003dff7c	cmp	x20, x22
00000000003dff80	b.eq	0x3dffec
00000000003dff84	add	x23, sp, #0x8
00000000003dff88	add	x8, sp, #0x8
00000000003dff8c	mov	x0, x20
00000000003dff90	bl	__ZN12_GLOBAL__N_118GetAllClosedShapesERKNS_16SelectedFragmentE
00000000003dff94	ldp	x21, x24, [sp, #0x8]
00000000003dff98	cmp	x21, x24
00000000003dff9c	b.eq	0x3dffb4
00000000003dffa0	mov	x0, x21
00000000003dffa4	mov	x1, x19
00000000003dffa8	bl	__ZN20ClosedMolecularShape12SetFillColorERK7CDColor
00000000003dffac	add	x21, x21, #0x28
00000000003dffb0	b	0x3dff98
00000000003dffb4	ldrb	w8, [x20, #0x8]
00000000003dffb8	ldr	x0, [x20]
00000000003dffbc	cbz	w8, 0x3dffcc
00000000003dffc0	add	x1, sp, #0x8
00000000003dffc4	bl	__ZN10CDFragment16AddColoredShapesERKNSt3__16vectorI20ClosedMolecularShapeNS0_9allocatorIS2_EEEE
00000000003dffc8	b	0x3dffd4
00000000003dffcc	add	x1, sp, #0x8
00000000003dffd0	bl	__ZN10CDFragment16SetColoredShapesERKNSt3__16vectorI20ClosedMolecularShapeNS0_9allocatorIS2_EEEE
00000000003dffd4	str	x23, [sp, #0x38]
00000000003dffd8	add	x0, sp, #0x38
00000000003dffdc	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003dffe0	add	x20, x20, #0x28
00000000003dffe4	cmp	x20, x22
00000000003dffe8	b.ne	0x3dff88
00000000003dffec	add	x0, sp, #0x20
00000000003dfff0	bl	__ZNSt3__16vectorIN12_GLOBAL__N_116SelectedFragmentENS_9allocatorIS2_EEED1B8ue170006Ev
00000000003dfff4	ldp	x29, x30, [sp, #0x70]
00000000003dfff8	ldp	x20, x19, [sp, #0x60]
00000000003dfffc	ldp	x22, x21, [sp, #0x50]
00000000003e0000	ldp	x24, x23, [sp, #0x40]
00000000003e0004	add	sp, sp, #0x80
00000000003e0008	ret
00000000003e000c	b	0x3e0018
00000000003e0010	mov	x19, x0
00000000003e0014	b	0x3e002c
00000000003e0018	mov	x19, x0
00000000003e001c	add	x8, sp, #0x8
00000000003e0020	str	x8, [sp, #0x38]
00000000003e0024	add	x0, sp, #0x38
00000000003e0028	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003e002c	add	x0, sp, #0x20
00000000003e0030	bl	__ZNSt3__16vectorIN12_GLOBAL__N_116SelectedFragmentENS_9allocatorIS2_EEED1B8ue170006Ev
00000000003e0034	mov	x0, x19
00000000003e0038	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RingFillColorTool::SetHexColor(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK17RingFillColorTool11SetHexColorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
00000000003e01f4	sub	sp, sp, #0x30
00000000003e01f8	stp	x20, x19, [sp, #0x10]
00000000003e01fc	stp	x29, x30, [sp, #0x20]
00000000003e0200	add	x29, sp, #0x20
00000000003e0204	mov	x20, x1
00000000003e0208	mov	x19, x0
00000000003e020c	ldrb	w8, [x1, #0x17]
00000000003e0210	sxtb	w9, w8
00000000003e0214	ldr	x10, [x1, #0x8]
00000000003e0218	cmp	w9, #0x0
00000000003e021c	csel	x2, x10, x8, lt
00000000003e0220	adrp	x10, 753 ; 0x6d1000
00000000003e0224	add	x10, x10, #0xbe8
00000000003e0228	ldrb	w11, [x10, #0xf]
00000000003e022c	sxtb	w9, w11
00000000003e0230	ldr	x10, [x10]
00000000003e0234	cmp	w9, #0x0
00000000003e0238	csel	x10, x10, x11, lt
00000000003e023c	cmp	x2, x10
00000000003e0240	b.ne	0x3e0294
00000000003e0244	adrp	x10, 753 ; 0x6d1000
00000000003e0248	add	x10, x10, #0xbe0
00000000003e024c	ldr	x11, [x10]
00000000003e0250	cmp	w9, #0x0
00000000003e0254	csel	x1, x11, x10, lt
00000000003e0258	tbnz	w8, #0x7, 0x3e0288
00000000003e025c	cbz	x2, 0x3e02c4
00000000003e0260	mov	x9, x20
00000000003e0264	ldrb	w10, [x9]
00000000003e0268	ldrb	w11, [x1]
00000000003e026c	cmp	w10, w11
00000000003e0270	b.ne	0x3e0294
00000000003e0274	add	x9, x9, #0x1
00000000003e0278	add	x1, x1, #0x1
00000000003e027c	subs	x8, x8, #0x1
00000000003e0280	b.ne	0x3e0264
00000000003e0284	b	0x3e02c4
00000000003e0288	ldr	x0, [x20]
00000000003e028c	bl	0x575e84 ; symbol stub for: _memcmp
00000000003e0290	cbz	w0, 0x3e02c4
00000000003e0294	mov	x0, sp
00000000003e0298	bl	__ZN7CDColorC1Ev
00000000003e029c	mov	x0, sp
00000000003e02a0	mov	x1, x20
00000000003e02a4	bl	__ZN7CDColor6SetHexERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003e02a8	mov	x1, sp
00000000003e02ac	mov	x0, x19
00000000003e02b0	bl	__ZNK17RingFillColorTool8SetColorERK7CDColor
00000000003e02b4	ldp	x29, x30, [sp, #0x20]
00000000003e02b8	ldp	x20, x19, [sp, #0x10]
00000000003e02bc	add	sp, sp, #0x30
00000000003e02c0	ret
00000000003e02c4	mov	x0, x19
00000000003e02c8	ldp	x29, x30, [sp, #0x20]
00000000003e02cc	ldp	x20, x19, [sp, #0x10]
00000000003e02d0	add	sp, sp, #0x30
00000000003e02d4	b	__ZNK17RingFillColorTool10ClearColorEv
```

### `RingFillColorTool::ClearColor() const`

- **符号原名**：`__ZNK17RingFillColorTool10ClearColorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
00000000003e02d8	sub	sp, sp, #0x70
00000000003e02dc	stp	x22, x21, [sp, #0x40]
00000000003e02e0	stp	x20, x19, [sp, #0x50]
00000000003e02e4	stp	x29, x30, [sp, #0x60]
00000000003e02e8	add	x29, sp, #0x60
00000000003e02ec	ldr	x0, [x0]
00000000003e02f0	add	x8, sp, #0x20
00000000003e02f4	bl	__ZN12_GLOBAL__N_123GetAllSelectedFragmentsERK11CdSelection
00000000003e02f8	ldp	x19, x20, [sp, #0x20]
00000000003e02fc	cmp	x19, x20
00000000003e0300	b.eq	0x3e0358
00000000003e0304	add	x21, sp, #0x8
00000000003e0308	ldrb	w8, [x19, #0x8]
00000000003e030c	cbz	w8, 0x3e032c
00000000003e0310	add	x8, sp, #0x8
00000000003e0314	mov	x0, x19
00000000003e0318	bl	__ZN12_GLOBAL__N_118GetAllClosedShapesERKNS_16SelectedFragmentE
00000000003e031c	ldr	x0, [x19]
00000000003e0320	add	x1, sp, #0x8
00000000003e0324	bl	__ZN10CDFragment19RemoveColoredShapesERKNSt3__16vectorI20ClosedMolecularShapeNS0_9allocatorIS2_EEEE
00000000003e0328	b	0x3e0340
00000000003e032c	ldr	x0, [x19]
00000000003e0330	stp	xzr, xzr, [sp, #0x8]
00000000003e0334	str	xzr, [sp, #0x18]
00000000003e0338	add	x1, sp, #0x8
00000000003e033c	bl	__ZN10CDFragment16SetColoredShapesERKNSt3__16vectorI20ClosedMolecularShapeNS0_9allocatorIS2_EEEE
00000000003e0340	stur	x21, [x29, #-0x28]
00000000003e0344	sub	x0, x29, #0x28
00000000003e0348	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003e034c	add	x19, x19, #0x28
00000000003e0350	cmp	x19, x20
00000000003e0354	b.ne	0x3e0308
00000000003e0358	add	x0, sp, #0x20
00000000003e035c	bl	__ZNSt3__16vectorIN12_GLOBAL__N_116SelectedFragmentENS_9allocatorIS2_EEED1B8ue170006Ev
00000000003e0360	ldp	x29, x30, [sp, #0x60]
00000000003e0364	ldp	x20, x19, [sp, #0x50]
00000000003e0368	ldp	x22, x21, [sp, #0x40]
00000000003e036c	add	sp, sp, #0x70
00000000003e0370	ret
00000000003e0374	b	0x3e0378
00000000003e0378	mov	x19, x0
00000000003e037c	add	x8, sp, #0x8
00000000003e0380	stur	x8, [x29, #-0x28]
00000000003e0384	sub	x0, x29, #0x28
00000000003e0388	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003e038c	b	0x3e0394
00000000003e0390	mov	x19, x0
00000000003e0394	add	x0, sp, #0x20
00000000003e0398	bl	__ZNSt3__16vectorIN12_GLOBAL__N_116SelectedFragmentENS_9allocatorIS2_EEED1B8ue170006Ev
00000000003e039c	mov	x0, x19
00000000003e03a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RingFillColorTool::HasRing() const`

- **符号原名**：`__ZNK17RingFillColorTool7HasRingEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
00000000003dfc34	sub	sp, sp, #0x80
00000000003dfc38	stp	x24, x23, [sp, #0x40]
00000000003dfc3c	stp	x22, x21, [sp, #0x50]
00000000003dfc40	stp	x20, x19, [sp, #0x60]
00000000003dfc44	stp	x29, x30, [sp, #0x70]
00000000003dfc48	add	x29, sp, #0x70
00000000003dfc4c	ldr	x0, [x0]
00000000003dfc50	add	x8, sp, #0x20
00000000003dfc54	bl	__ZN12_GLOBAL__N_123GetAllSelectedFragmentsERK11CdSelection
00000000003dfc58	ldp	x19, x21, [sp, #0x20]
00000000003dfc5c	cmp	x19, x21
00000000003dfc60	b.eq	0x3dfc9c
00000000003dfc64	add	x22, sp, #0x8
00000000003dfc68	add	x8, sp, #0x8
00000000003dfc6c	mov	x0, x19
00000000003dfc70	bl	__ZN12_GLOBAL__N_118GetAllClosedShapesERKNS_16SelectedFragmentE
00000000003dfc74	ldp	x20, x23, [sp, #0x8]
00000000003dfc78	str	x22, [sp, #0x38]
00000000003dfc7c	add	x0, sp, #0x38
00000000003dfc80	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003dfc84	cmp	x20, x23
00000000003dfc88	cset	w20, ne
00000000003dfc8c	add	x19, x19, #0x28
00000000003dfc90	ccmp	x19, x21, #0x4, eq
00000000003dfc94	b.ne	0x3dfc68
00000000003dfc98	b	0x3dfca0
00000000003dfc9c	mov	w20, #0x0
00000000003dfca0	add	x0, sp, #0x20
00000000003dfca4	bl	__ZNSt3__16vectorIN12_GLOBAL__N_116SelectedFragmentENS_9allocatorIS2_EEED1B8ue170006Ev
00000000003dfca8	mov	x0, x20
00000000003dfcac	ldp	x29, x30, [sp, #0x70]
00000000003dfcb0	ldp	x20, x19, [sp, #0x60]
00000000003dfcb4	ldp	x22, x21, [sp, #0x50]
00000000003dfcb8	ldp	x24, x23, [sp, #0x40]
00000000003dfcbc	add	sp, sp, #0x80
00000000003dfcc0	ret
00000000003dfcc4	mov	x19, x0
00000000003dfcc8	add	x0, sp, #0x20
00000000003dfccc	bl	__ZNSt3__16vectorIN12_GLOBAL__N_116SelectedFragmentENS_9allocatorIS2_EEED1B8ue170006Ev
00000000003dfcd0	mov	x0, x19
00000000003dfcd4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RingFillColorTool::GetHexColor() const`

- **符号原名**：`__ZNK17RingFillColorTool11GetHexColorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
00000000003e003c	sub	sp, sp, #0x40
00000000003e0040	stp	x20, x19, [sp, #0x20]
00000000003e0044	stp	x29, x30, [sp, #0x30]
00000000003e0048	add	x29, sp, #0x30
00000000003e004c	mov	x19, x8
00000000003e0050	add	x8, sp, #0x8
00000000003e0054	bl	__ZNK17RingFillColorTool8GetColorEv
00000000003e0058	ldrb	w8, [sp, #0x18]
00000000003e005c	cbz	w8, 0x3e0070
00000000003e0060	add	x0, sp, #0x8
00000000003e0064	mov	x8, x19
00000000003e0068	bl	__ZNK7CDColor9GetHexRGBEv
00000000003e006c	b	0x3e00ac
00000000003e0070	adrp	x8, 753 ; 0x6d1000
00000000003e0074	ldrsb	w8, [x8, #0xbf7]
00000000003e0078	tbnz	w8, #0x1f, 0x3e0098
00000000003e007c	adrp	x8, 753 ; 0x6d1000
00000000003e0080	add	x8, x8, #0xbe0
00000000003e0084	ldr	q0, [x8]
00000000003e0088	str	q0, [x19]
00000000003e008c	ldr	x8, [x8, #0x10]
00000000003e0090	str	x8, [x19, #0x10]
00000000003e0094	b	0x3e00ac
00000000003e0098	adrp	x8, 753 ; 0x6d1000
00000000003e009c	add	x8, x8, #0xbe0
00000000003e00a0	ldp	x1, x2, [x8]
00000000003e00a4	mov	x0, x19
00000000003e00a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003e00ac	ldp	x29, x30, [sp, #0x30]
00000000003e00b0	ldp	x20, x19, [sp, #0x20]
00000000003e00b4	add	sp, sp, #0x40
00000000003e00b8	ret
```

