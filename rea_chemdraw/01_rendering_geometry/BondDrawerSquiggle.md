# 类反汇编规范：`BondDrawerSquiggle`

- **所属子系统**：`01_rendering_geometry`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BondDrawerSquiggle::BondDrawerSquiggle(CDBond const&)` | 8 | Medium |
| `BondDrawerSquiggle::BondDrawerSquiggle(CDBond const&)` | 8 | Medium |
| `BondDrawerSquiggle::GenerateBondPartsSelf(bool, bool) const` | 113 | Complex |
| `BondDrawerSquiggle::~BondDrawerSquiggle()` | 1 | Trivial/Inline |
| `BondDrawerSquiggle::~BondDrawerSquiggle()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BondDrawerSquiggle::GenerateBondPartsSelf(bool, bool) const`

- **符号原名**：`__ZNK18BondDrawerSquiggle21GenerateBondPartsSelfEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：113 行

```asm
000000000031d374	sub	sp, sp, #0x110
000000000031d378	stp	d9, d8, [sp, #0xb0]
000000000031d37c	stp	x28, x27, [sp, #0xc0]
000000000031d380	stp	x24, x23, [sp, #0xd0]
000000000031d384	stp	x22, x21, [sp, #0xe0]
000000000031d388	stp	x20, x19, [sp, #0xf0]
000000000031d38c	stp	x29, x30, [sp, #0x100]
000000000031d390	add	x29, sp, #0x100
000000000031d394	mov	x20, x2
000000000031d398	mov	x21, x1
000000000031d39c	mov	x22, x0
000000000031d3a0	mov	x19, x8
000000000031d3a4	stp	xzr, xzr, [x8]
000000000031d3a8	str	xzr, [x8, #0x10]
000000000031d3ac	ldr	x24, [x0, #0x8]
000000000031d3b0	ldrb	w8, [x24, #0x208]
000000000031d3b4	mov	x23, x24
000000000031d3b8	cbnz	w8, 0x31d3c8
000000000031d3bc	add	x0, x24, #0x1f0
000000000031d3c0	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
000000000031d3c4	ldr	x23, [x22, #0x8]
000000000031d3c8	ldr	q0, [x24, #0x1f0]
000000000031d3cc	stur	q0, [x29, #-0x70]
000000000031d3d0	ldr	d0, [x24, #0x200]
000000000031d3d4	stur	d0, [x29, #-0x60]
000000000031d3d8	ldrb	w8, [x23, #0x268]
000000000031d3dc	mov	x0, x23
000000000031d3e0	cbnz	w8, 0x31d3f0
000000000031d3e4	add	x0, x23, #0x250
000000000031d3e8	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
000000000031d3ec	ldr	x0, [x22, #0x8]
000000000031d3f0	ldr	q0, [x23, #0x250]
000000000031d3f4	str	q0, [sp, #0x70]
000000000031d3f8	ldr	d0, [x23, #0x260]
000000000031d3fc	str	d0, [sp, #0x80]
000000000031d400	bl	__ZNK8CDObject14GetPropBoldWidEv
000000000031d404	fmov	d8, d0
000000000031d408	cbz	w21, 0x31d430
000000000031d40c	fadd	d0, d8, d8
000000000031d410	mov	x8, sp
000000000031d414	add	x0, sp, #0x70
000000000031d418	sub	x1, x29, #0x70
000000000031d41c	bl	__ZN10BondDrawer24CalculateExtendedLineEndERKN2cs15PointTemplate3DIdEES4_d
000000000031d420	ldr	q0, [sp]
000000000031d424	stur	q0, [x29, #-0x70]
000000000031d428	ldr	d0, [sp, #0x10]
000000000031d42c	stur	d0, [x29, #-0x60]
000000000031d430	cbz	w20, 0x31d458
000000000031d434	fadd	d0, d8, d8
000000000031d438	mov	x8, sp
000000000031d43c	sub	x0, x29, #0x70
000000000031d440	add	x1, sp, #0x70
000000000031d444	bl	__ZN10BondDrawer24CalculateExtendedLineEndERKN2cs15PointTemplate3DIdEES4_d
000000000031d448	ldr	q0, [sp]
000000000031d44c	str	q0, [sp, #0x70]
000000000031d450	ldr	d0, [sp, #0x10]
000000000031d454	str	d0, [sp, #0x80]
000000000031d458	add	x8, sp, #0x58
000000000031d45c	sub	x0, x29, #0x70
000000000031d460	add	x1, sp, #0x70
000000000031d464	fmov	d0, d8
000000000031d468	bl	__ZN10BondDrawer14CalculateDeltaERKN2cs15PointTemplate3DIdEES4_d
000000000031d46c	mov	x8, sp
000000000031d470	add	x3, x8, #0x40
000000000031d474	stp	xzr, xzr, [sp, #0x40]
000000000031d478	str	xzr, [sp, #0x50]
000000000031d47c	ldur	q0, [x29, #-0x70]
000000000031d480	str	q0, [sp]
000000000031d484	ldur	d0, [x29, #-0x60]
000000000031d488	str	d0, [sp, #0x10]
000000000031d48c	ldr	q0, [sp, #0x70]
000000000031d490	stur	q0, [sp, #0x18]
000000000031d494	ldr	d0, [sp, #0x80]
000000000031d498	stp	d0, d8, [sp, #0x28]
000000000031d49c	mov	w8, #0x1
000000000031d4a0	strb	w8, [sp, #0x38]
000000000031d4a4	sub	x0, x29, #0x70
000000000031d4a8	add	x1, sp, #0x70
000000000031d4ac	add	x2, sp, #0x58
000000000031d4b0	fmov	d0, d8
000000000031d4b4	bl	__Z12CompLineWavydPKN2cs15PointTemplate3DIdEES3_RS2_RNSt3__16vectorIS1_NS5_9allocatorIS1_EEEE
000000000031d4b8	mov	x1, sp
000000000031d4bc	mov	x0, x19
000000000031d4c0	bl	__ZNSt3__16vectorI8BondPartNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
000000000031d4c4	ldr	x0, [sp, #0x40]
000000000031d4c8	cbz	x0, 0x31d4d4
000000000031d4cc	str	x0, [sp, #0x48]
000000000031d4d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000031d4d4	ldp	x29, x30, [sp, #0x100]
000000000031d4d8	ldp	x20, x19, [sp, #0xf0]
000000000031d4dc	ldp	x22, x21, [sp, #0xe0]
000000000031d4e0	ldp	x24, x23, [sp, #0xd0]
000000000031d4e4	ldp	x28, x27, [sp, #0xc0]
000000000031d4e8	ldp	d9, d8, [sp, #0xb0]
000000000031d4ec	add	sp, sp, #0x110
000000000031d4f0	ret
000000000031d4f4	b	0x31d508
000000000031d4f8	b	0x31d508
000000000031d4fc	b	0x31d508
000000000031d500	b	0x31d508
000000000031d504	b	0x31d508
000000000031d508	mov	x20, x0
000000000031d50c	b	0x31d524
000000000031d510	mov	x20, x0
000000000031d514	ldr	x0, [sp, #0x40]
000000000031d518	cbz	x0, 0x31d524
000000000031d51c	str	x0, [sp, #0x48]
000000000031d520	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000031d524	str	x19, [sp]
000000000031d528	mov	x0, sp
000000000031d52c	bl	__ZNSt3__16vectorI8BondPartNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000031d530	mov	x0, x20
000000000031d534	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BondDrawerSquiggle::BondDrawerSquiggle(CDBond const&)`

- **符号原名**：`__ZN18BondDrawerSquiggleC2ERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
000000000031d334	stp	x29, x30, [sp, #-0x10]!
000000000031d338	mov	x29, sp
000000000031d33c	bl	__ZN10BondDrawerC2ERK6CDBond
000000000031d340	adrp	x8, 895 ; 0x69c000
000000000031d344	add	x8, x8, #0xed8
000000000031d348	str	x8, [x0]
000000000031d34c	ldp	x29, x30, [sp], #0x10
000000000031d350	ret
```

### `BondDrawerSquiggle::BondDrawerSquiggle(CDBond const&)`

- **符号原名**：`__ZN18BondDrawerSquiggleC1ERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
000000000031d354	stp	x29, x30, [sp, #-0x10]!
000000000031d358	mov	x29, sp
000000000031d35c	bl	__ZN10BondDrawerC2ERK6CDBond
000000000031d360	adrp	x8, 895 ; 0x69c000
000000000031d364	add	x8, x8, #0xed8
000000000031d368	str	x8, [x0]
000000000031d36c	ldp	x29, x30, [sp], #0x10
000000000031d370	ret
```

