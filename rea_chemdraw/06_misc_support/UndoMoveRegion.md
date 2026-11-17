# 类反汇编规范：`UndoMoveRegion`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoMoveRegion::UndoMoveRegion(CDPlasmidRegion*)` | 20 | Medium |
| `UndoMoveRegion::UndoMoveRegion(CDPlasmidRegion*)` | 20 | Medium |
| `UndoMoveRegion::Perform()` | 80 | Complex |
| `UndoMoveRegion::~UndoMoveRegion()` | 1 | Trivial/Inline |
| `UndoMoveRegion::~UndoMoveRegion()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoMoveRegion::Perform()`

- **符号原名**：`__ZN14UndoMoveRegion7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：80 行

```asm
00000000003e61c8	stp	x22, x21, [sp, #-0x30]!
00000000003e61cc	stp	x20, x19, [sp, #0x10]
00000000003e61d0	stp	x29, x30, [sp, #0x20]
00000000003e61d4	add	x29, sp, #0x20
00000000003e61d8	mov	x19, x0
00000000003e61dc	ldr	x20, [x0, #0x30]
00000000003e61e0	mov	w0, #0x38
00000000003e61e4	bl	0x5759bc ; symbol stub for: __Znwm
00000000003e61e8	mov	x21, x0
00000000003e61ec	ldr	x22, [x19, #0x18]
00000000003e61f0	ldr	x8, [x22, #0x70]
00000000003e61f4	ldr	x1, [x8, #0x8]
00000000003e61f8	mov	w2, #0xcb
00000000003e61fc	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003e6200	adrp	x8, 703 ; 0x6a5000
00000000003e6204	add	x8, x8, #0x438
00000000003e6208	str	x8, [x21]
00000000003e620c	str	x22, [x21, #0x18]
00000000003e6210	ldr	d0, [x22, #0x240]
00000000003e6214	ldr	d1, [x22, #0x248]
00000000003e6218	stp	d0, d1, [x21, #0x20]
00000000003e621c	ldr	x8, [x22, #0x258]
00000000003e6220	str	x8, [x21, #0x30]
00000000003e6224	ldr	x8, [x20]
00000000003e6228	ldr	x8, [x8, #0x1c8]
00000000003e622c	mov	x0, x20
00000000003e6230	mov	x1, x21
00000000003e6234	mov	w2, #0x1
00000000003e6238	blr	x8
00000000003e623c	ldr	x0, [x19, #0x18]
00000000003e6240	ldr	w8, [x19, #0x20]
00000000003e6244	ldr	w9, [x0, #0x240]
00000000003e6248	cmp	w9, w8
00000000003e624c	b.eq	0x3e6268
00000000003e6250	str	w8, [x0, #0x240]
00000000003e6254	ldr	x0, [x0, #0x258]
00000000003e6258	ldr	x8, [x0]
00000000003e625c	ldr	x8, [x8, #0xb0]
00000000003e6260	blr	x8
00000000003e6264	ldr	x0, [x19, #0x18]
00000000003e6268	ldr	w8, [x19, #0x24]
00000000003e626c	ldr	w9, [x0, #0x244]
00000000003e6270	cmp	w9, w8
00000000003e6274	b.eq	0x3e6290
00000000003e6278	str	w8, [x0, #0x244]
00000000003e627c	ldr	x0, [x0, #0x258]
00000000003e6280	ldr	x8, [x0]
00000000003e6284	ldr	x8, [x8, #0xb0]
00000000003e6288	blr	x8
00000000003e628c	ldr	x0, [x19, #0x18]
00000000003e6290	ldr	d1, [x0, #0x248]
00000000003e6294	ldr	d0, [x19, #0x28]
00000000003e6298	fcmp	d1, d0
00000000003e629c	b.eq	0x3e62b8
00000000003e62a0	str	d0, [x0, #0x248]
00000000003e62a4	ldr	x0, [x0, #0x258]
00000000003e62a8	ldr	x8, [x0]
00000000003e62ac	ldr	x8, [x8, #0xb0]
00000000003e62b0	blr	x8
00000000003e62b4	ldr	x0, [x19, #0x18]
00000000003e62b8	movi	d0, #0000000000000000
00000000003e62bc	mov	w1, #0x0
00000000003e62c0	bl	__ZN15CDPlasmidRegion6UpdateEbd
00000000003e62c4	ldr	x0, [x19, #0x18]
00000000003e62c8	ldr	x8, [x0]
00000000003e62cc	ldr	x8, [x8, #0xb0]
00000000003e62d0	blr	x8
00000000003e62d4	ldr	x8, [x19, #0x18]
00000000003e62d8	ldr	x0, [x8, #0x258]
00000000003e62dc	ldr	x8, [x0]
00000000003e62e0	ldr	x1, [x8, #0xb0]
00000000003e62e4	ldp	x29, x30, [sp, #0x20]
00000000003e62e8	ldp	x20, x19, [sp, #0x10]
00000000003e62ec	ldp	x22, x21, [sp], #0x30
00000000003e62f0	br	x1
00000000003e62f4	mov	x19, x0
00000000003e62f8	mov	x0, x21
00000000003e62fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e6300	mov	x0, x19
00000000003e6304	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoMoveRegion::UndoMoveRegion(CDPlasmidRegion*)`

- **符号原名**：`__ZN14UndoMoveRegionC2EP15CDPlasmidRegion`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000003e6128	stp	x20, x19, [sp, #-0x20]!
00000000003e612c	stp	x29, x30, [sp, #0x10]
00000000003e6130	add	x29, sp, #0x10
00000000003e6134	mov	x19, x1
00000000003e6138	ldr	x8, [x1, #0x70]
00000000003e613c	ldr	x1, [x8, #0x8]
00000000003e6140	mov	w2, #0xcb
00000000003e6144	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003e6148	adrp	x8, 703 ; 0x6a5000
00000000003e614c	add	x8, x8, #0x438
00000000003e6150	str	x8, [x0]
00000000003e6154	str	x19, [x0, #0x18]
00000000003e6158	ldr	d0, [x19, #0x240]
00000000003e615c	ldr	d1, [x19, #0x248]
00000000003e6160	stp	d0, d1, [x0, #0x20]
00000000003e6164	ldr	x8, [x19, #0x258]
00000000003e6168	str	x8, [x0, #0x30]
00000000003e616c	ldp	x29, x30, [sp, #0x10]
00000000003e6170	ldp	x20, x19, [sp], #0x20
00000000003e6174	ret
```

### `UndoMoveRegion::UndoMoveRegion(CDPlasmidRegion*)`

- **符号原名**：`__ZN14UndoMoveRegionC1EP15CDPlasmidRegion`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000003e6178	stp	x20, x19, [sp, #-0x20]!
00000000003e617c	stp	x29, x30, [sp, #0x10]
00000000003e6180	add	x29, sp, #0x10
00000000003e6184	mov	x19, x1
00000000003e6188	ldr	x8, [x1, #0x70]
00000000003e618c	ldr	x1, [x8, #0x8]
00000000003e6190	mov	w2, #0xcb
00000000003e6194	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003e6198	adrp	x8, 703 ; 0x6a5000
00000000003e619c	add	x8, x8, #0x438
00000000003e61a0	str	x8, [x0]
00000000003e61a4	str	x19, [x0, #0x18]
00000000003e61a8	ldr	d0, [x19, #0x240]
00000000003e61ac	ldr	d1, [x19, #0x248]
00000000003e61b0	stp	d0, d1, [x0, #0x20]
00000000003e61b4	ldr	x8, [x19, #0x258]
00000000003e61b8	str	x8, [x0, #0x30]
00000000003e61bc	ldp	x29, x30, [sp, #0x10]
00000000003e61c0	ldp	x20, x19, [sp], #0x20
00000000003e61c4	ret
```

### `UndoMoveRegion::~UndoMoveRegion()`

- **符号原名**：`__ZN14UndoMoveRegionD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003eb6f4	stp	x29, x30, [sp, #-0x10]!
00000000003eb6f8	mov	x29, sp
00000000003eb6fc	bl	__ZN11UndoCommandD2Ev
00000000003eb700	ldp	x29, x30, [sp], #0x10
00000000003eb704	b	0x5759a4 ; symbol stub for: __ZdlPv
```

