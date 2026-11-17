# 类反汇编规范：`ccAAMapper_Path`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：17

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccAAMapper_Path::~ccAAMapper_Path()` | 24 | Medium |
| `ccAAMapper_Path::SetNumAt(int, int)` | 71 | Complex |
| `ccAAMapper_Path::R_to_P_atom(int) const` | 13 | Medium |
| `ccAAMapper_Path::Add(PathEntry const&)` | 62 | Complex |
| `ccAAMapper_Path::Empty()` | 37 | Complex |
| `ccAAMapper_Path::Subrange(int, int) const` | 53 | Complex |
| `ccAAMapper_Path::operator=(ccAAMapper_Path const&)` | 37 | Complex |
| `ccAAMapper_Path::AtomsInPathFrag_P() const` | 32 | Medium |
| `ccAAMapper_Path::Pop()` | 26 | Medium |
| `ccAAMapper_Path::UnwindTo(ccAAMapper_Path::PathFreezeStruct const&)` | 38 | Complex |
| `ccAAMapper_Path::P_to_R_atom(int) const` | 17 | Medium |
| `ccAAMapper_Path::R_to_P_bond_noClosures(int) const` | 15 | Medium |
| `ccAAMapper_Path::P_to_R_bond_noClosures(int) const` | 15 | Medium |
| `ccAAMapper_Path::ccAAMapper_Path(int, int, int)` | 64 | Complex |
| `ccAAMapper_Path::ccAAMapper_Path(ccAAMapper_Path const&)` | 53 | Complex |
| `ccAAMapper_Path::PathFreezeStruct::~PathFreezeStruct()` | 20 | Medium |
| `ccAAMapper_Path::PathFreezeStruct::PathFreezeStruct(ccAAMapper_Path const&)` | 73 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccAAMapper_Path::PathFreezeStruct::PathFreezeStruct(ccAAMapper_Path const&)`

- **符号原名**：`__ZN15ccAAMapper_Path16PathFreezeStructC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
000000000003d478	stp	x24, x23, [sp, #-0x40]!
000000000003d47c	stp	x22, x21, [sp, #0x10]
000000000003d480	stp	x20, x19, [sp, #0x20]
000000000003d484	stp	x29, x30, [sp, #0x30]
000000000003d488	add	x29, sp, #0x30
000000000003d48c	mov	x23, x1
000000000003d490	mov	x20, x0
000000000003d494	add	x19, x0, #0x8
000000000003d498	mov	x0, x19
000000000003d49c	mov	w1, #-0x1
000000000003d4a0	bl	__ZN5ccSetC1Ei
000000000003d4a4	add	x21, x20, #0x60
000000000003d4a8	mov	x0, x21
000000000003d4ac	mov	w1, #-0x1
000000000003d4b0	bl	__ZN5ccSetC1Ei
000000000003d4b4	movi.2d	v0, #0000000000000000
000000000003d4b8	mov	x22, x20
000000000003d4bc	str	q0, [x22, #0xb8]!
000000000003d4c0	add	x24, x20, #0xd0
000000000003d4c4	stur	q0, [x20, #0xd8]
000000000003d4c8	stur	q0, [x20, #0xc8]
000000000003d4cc	ldp	x9, x8, [x23, #0x8]
000000000003d4d0	sub	x8, x8, x9
000000000003d4d4	lsr	x8, x8, #2
000000000003d4d8	mov	w9, #0xcccd
000000000003d4dc	movk	w9, #0xcccc, lsl #16
000000000003d4e0	mul	w8, w8, w9
000000000003d4e4	str	w8, [x20]
000000000003d4e8	add	x1, x23, #0x50
000000000003d4ec	mov	x0, x19
000000000003d4f0	bl	__ZN5ccSetaSERKS_
000000000003d4f4	add	x1, x23, #0xa8
000000000003d4f8	mov	x0, x21
000000000003d4fc	bl	__ZN5ccSetaSERKS_
000000000003d500	add	x8, x23, #0x20
000000000003d504	cmp	x22, x8
000000000003d508	b.eq	0x3d520
000000000003d50c	ldp	x1, x2, [x23, #0x20]
000000000003d510	sub	x8, x2, x1
000000000003d514	asr	x3, x8, #2
000000000003d518	mov	x0, x22
000000000003d51c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
000000000003d520	add	x8, x23, #0x38
000000000003d524	cmp	x24, x8
000000000003d528	b.eq	0x3d540
000000000003d52c	ldp	x1, x2, [x23, #0x38]
000000000003d530	sub	x8, x2, x1
000000000003d534	asr	x3, x8, #2
000000000003d538	mov	x0, x24
000000000003d53c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
000000000003d540	mov	x0, x20
000000000003d544	ldp	x29, x30, [sp, #0x30]
000000000003d548	ldp	x20, x19, [sp, #0x20]
000000000003d54c	ldp	x22, x21, [sp, #0x10]
000000000003d550	ldp	x24, x23, [sp], #0x40
000000000003d554	ret
000000000003d558	mov	x23, x0
000000000003d55c	b	0x3d58c
000000000003d560	mov	x23, x0
000000000003d564	ldr	x0, [x24]
000000000003d568	cbz	x0, 0x3d574
000000000003d56c	str	x0, [x20, #0xd8]
000000000003d570	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003d574	ldr	x0, [x22]
000000000003d578	cbz	x0, 0x3d584
000000000003d57c	str	x0, [x20, #0xc0]
000000000003d580	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003d584	mov	x0, x21
000000000003d588	bl	__ZN5ccSetD1Ev
000000000003d58c	mov	x0, x19
000000000003d590	bl	__ZN5ccSetD1Ev
000000000003d594	mov	x0, x23
000000000003d598	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAAMapper_Path::SetNumAt(int, int)`

- **符号原名**：`__ZN15ccAAMapper_Path8SetNumAtEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
0000000000032ed8	stp	x26, x25, [sp, #-0x50]!
0000000000032edc	stp	x24, x23, [sp, #0x10]
0000000000032ee0	stp	x22, x21, [sp, #0x20]
0000000000032ee4	stp	x20, x19, [sp, #0x30]
0000000000032ee8	stp	x29, x30, [sp, #0x40]
0000000000032eec	add	x29, sp, #0x40
0000000000032ef0	mov	x19, x2
0000000000032ef4	mov	x21, x1
0000000000032ef8	mov	x20, x0
0000000000032efc	add	x0, x0, #0x50
0000000000032f00	mov	w2, #0x0
0000000000032f04	mov	w3, #0x1
0000000000032f08	bl	__ZN5ccSet6ResizeEibb
0000000000032f0c	add	x0, x20, #0xa8
0000000000032f10	mov	x1, x19
0000000000032f14	mov	w2, #0x0
0000000000032f18	mov	w3, #0x1
0000000000032f1c	bl	__ZN5ccSet6ResizeEibb
0000000000032f20	mov	x22, x20
0000000000032f24	ldp	x0, x8, [x22, #0x20]!
0000000000032f28	sub	x24, x8, x0
0000000000032f2c	cmp	x24, #0x1
0000000000032f30	b.lt	0x32f54
0000000000032f34	lsr	x8, x24, #2
0000000000032f38	cmp	x24, #0x3
0000000000032f3c	cset	w9, hi
0000000000032f40	sub	x8, x8, x9
0000000000032f44	lsl	x8, x8, #2
0000000000032f48	add	x2, x8, #0x4
0000000000032f4c	mov	w1, #0xff
0000000000032f50	bl	0x8896a0 ; symbol stub for: _memset
0000000000032f54	mov	x23, x20
0000000000032f58	ldp	x0, x8, [x23, #0x38]!
0000000000032f5c	sub	x25, x8, x0
0000000000032f60	cmp	x25, #0x1
0000000000032f64	b.lt	0x32f88
0000000000032f68	lsr	x8, x25, #2
0000000000032f6c	cmp	x25, #0x3
0000000000032f70	cset	w9, hi
0000000000032f74	sub	x8, x8, x9
0000000000032f78	lsl	x8, x8, #2
0000000000032f7c	add	x2, x8, #0x4
0000000000032f80	mov	w1, #0xff
0000000000032f84	bl	0x8896a0 ; symbol stub for: _memset
0000000000032f88	sxtw	x1, w21
0000000000032f8c	cmp	x1, x24, asr #2
0000000000032f90	b.ls	0x32fac
0000000000032f94	adrp	x2, 2342 ; 0x958000
0000000000032f98	add	x2, x2, #0x8f8
0000000000032f9c	mov	x0, x22
0000000000032fa0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
0000000000032fa4	ldp	x9, x8, [x20, #0x38]
0000000000032fa8	sub	x25, x8, x9
0000000000032fac	sxtw	x1, w19
0000000000032fb0	cmp	x1, x25, asr #2
0000000000032fb4	b.ls	0x32fdc
0000000000032fb8	adrp	x2, 2342 ; 0x958000
0000000000032fbc	add	x2, x2, #0x8f8
0000000000032fc0	mov	x0, x23
0000000000032fc4	ldp	x29, x30, [sp, #0x40]
0000000000032fc8	ldp	x20, x19, [sp, #0x30]
0000000000032fcc	ldp	x22, x21, [sp, #0x20]
0000000000032fd0	ldp	x24, x23, [sp, #0x10]
0000000000032fd4	ldp	x26, x25, [sp], #0x50
0000000000032fd8	b	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
0000000000032fdc	ldp	x29, x30, [sp, #0x40]
0000000000032fe0	ldp	x20, x19, [sp, #0x30]
0000000000032fe4	ldp	x22, x21, [sp, #0x20]
0000000000032fe8	ldp	x24, x23, [sp, #0x10]
0000000000032fec	ldp	x26, x25, [sp], #0x50
0000000000032ff0	ret
```

### `ccAAMapper_Path::ccAAMapper_Path(int, int, int)`

- **符号原名**：`__ZN15ccAAMapper_PathC2Eiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
000000000003ca20	stp	x26, x25, [sp, #-0x50]!
000000000003ca24	stp	x24, x23, [sp, #0x10]
000000000003ca28	stp	x22, x21, [sp, #0x20]
000000000003ca2c	stp	x20, x19, [sp, #0x30]
000000000003ca30	stp	x29, x30, [sp, #0x40]
000000000003ca34	add	x29, sp, #0x40
000000000003ca38	mov	x22, x2
000000000003ca3c	mov	x24, x1
000000000003ca40	mov	x19, x0
000000000003ca44	str	xzr, [x0]
000000000003ca48	add	x20, x0, #0x8
000000000003ca4c	sxtw	x25, w3
000000000003ca50	mov	x0, x20
000000000003ca54	mov	x1, x25
000000000003ca58	bl	__ZNSt3__16vectorI9PathEntryNS_9allocatorIS1_EEEC2Em
000000000003ca5c	add	x21, x19, #0x20
000000000003ca60	adrp	x2, 2332 ; 0x958000
000000000003ca64	add	x2, x2, #0x8f8
000000000003ca68	mov	x0, x21
000000000003ca6c	mov	x1, x25
000000000003ca70	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
000000000003ca74	add	x23, x19, #0x38
000000000003ca78	adrp	x2, 2332 ; 0x958000
000000000003ca7c	add	x2, x2, #0x8f8
000000000003ca80	mov	x0, x23
000000000003ca84	mov	x1, x25
000000000003ca88	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
000000000003ca8c	add	x25, x19, #0x50
000000000003ca90	mov	x0, x25
000000000003ca94	mov	x1, x24
000000000003ca98	bl	__ZN5ccSetC1Ei
000000000003ca9c	add	x0, x19, #0xa8
000000000003caa0	mov	x1, x22
000000000003caa4	bl	__ZN5ccSetC1Ei
000000000003caa8	mov	x0, x19
000000000003caac	ldp	x29, x30, [sp, #0x40]
000000000003cab0	ldp	x20, x19, [sp, #0x30]
000000000003cab4	ldp	x22, x21, [sp, #0x20]
000000000003cab8	ldp	x24, x23, [sp, #0x10]
000000000003cabc	ldp	x26, x25, [sp], #0x50
000000000003cac0	ret
000000000003cac4	mov	x22, x0
000000000003cac8	mov	x0, x25
000000000003cacc	bl	__ZN5ccSetD1Ev
000000000003cad0	b	0x3cad8
000000000003cad4	mov	x22, x0
000000000003cad8	ldr	x0, [x23]
000000000003cadc	cbz	x0, 0x3caf0
000000000003cae0	str	x0, [x19, #0x40]
000000000003cae4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003cae8	b	0x3caf0
000000000003caec	mov	x22, x0
000000000003caf0	ldr	x0, [x21]
000000000003caf4	cbz	x0, 0x3cb08
000000000003caf8	str	x0, [x19, #0x28]
000000000003cafc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003cb00	b	0x3cb08
000000000003cb04	mov	x22, x0
000000000003cb08	ldr	x0, [x20]
000000000003cb0c	cbz	x0, 0x3cb18
000000000003cb10	str	x0, [x19, #0x10]
000000000003cb14	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003cb18	mov	x0, x22
000000000003cb1c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAAMapper_Path::Add(PathEntry const&)`

- **符号原名**：`__ZN15ccAAMapper_Path3AddERK9PathEntry`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
0000000000033028	stp	x22, x21, [sp, #-0x30]!
000000000003302c	stp	x20, x19, [sp, #0x10]
0000000000033030	stp	x29, x30, [sp, #0x20]
0000000000033034	add	x29, sp, #0x20
0000000000033038	mov	x19, x1
000000000003303c	mov	x20, x0
0000000000033040	ldp	x8, x9, [x0, #0x10]
0000000000033044	cmp	x8, x9
0000000000033048	b.eq	0x33068
000000000003304c	ldr	q0, [x19]
0000000000033050	str	q0, [x8]
0000000000033054	ldrb	w9, [x19, #0x10]
0000000000033058	strb	w9, [x8, #0x10]
000000000003305c	add	x8, x8, #0x14
0000000000033060	str	x8, [x20, #0x10]
0000000000033064	b	0x33074
0000000000033068	add	x0, x20, #0x8
000000000003306c	mov	x1, x19
0000000000033070	bl	__ZNSt3__16vectorI9PathEntryNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
0000000000033074	add	x0, x20, #0x50
0000000000033078	ldr	w1, [x19]
000000000003307c	mov	w2, #0x1
0000000000033080	bl	__ZN5ccSet6SetMemEib
0000000000033084	add	x0, x20, #0xa8
0000000000033088	ldr	w1, [x19, #0x4]
000000000003308c	mov	w2, #0x1
0000000000033090	bl	__ZN5ccSet6SetMemEib
0000000000033094	ldrsw	x8, [x19]
0000000000033098	mov	x21, x20
000000000003309c	ldp	x9, x10, [x21, #0x20]!
00000000000330a0	sub	x10, x10, x9
00000000000330a4	cmp	x8, x10, asr #2
00000000000330a8	b.lo	0x330cc
00000000000330ac	add	w8, w8, #0x1
00000000000330b0	sxtw	x1, w8
00000000000330b4	adrp	x2, 2341 ; 0x958000
00000000000330b8	add	x2, x2, #0x8f8
00000000000330bc	mov	x0, x21
00000000000330c0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
00000000000330c4	ldrsw	x8, [x19]
00000000000330c8	ldr	x9, [x21]
00000000000330cc	ldr	w10, [x19, #0x4]
00000000000330d0	str	w10, [x9, x8, lsl #2]
00000000000330d4	ldrsw	x8, [x19, #0x4]
00000000000330d8	ldp	x9, x10, [x20, #0x38]!
00000000000330dc	sub	x10, x10, x9
00000000000330e0	cmp	x8, x10, asr #2
00000000000330e4	b.lo	0x33108
00000000000330e8	add	w8, w8, #0x1
00000000000330ec	sxtw	x1, w8
00000000000330f0	adrp	x2, 2341 ; 0x958000
00000000000330f4	add	x2, x2, #0x8f8
00000000000330f8	mov	x0, x20
00000000000330fc	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
0000000000033100	ldrsw	x8, [x19, #0x4]
0000000000033104	ldr	x9, [x20]
0000000000033108	ldr	w10, [x19]
000000000003310c	str	w10, [x9, x8, lsl #2]
0000000000033110	ldp	x29, x30, [sp, #0x20]
0000000000033114	ldp	x20, x19, [sp, #0x10]
0000000000033118	ldp	x22, x21, [sp], #0x30
000000000003311c	ret
```

### `ccAAMapper_Path::Subrange(int, int) const`

- **符号原名**：`__ZNK15ccAAMapper_Path8SubrangeEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
0000000000036ef8	stp	x24, x23, [sp, #-0x40]!
0000000000036efc	stp	x22, x21, [sp, #0x10]
0000000000036f00	stp	x20, x19, [sp, #0x20]
0000000000036f04	stp	x29, x30, [sp, #0x30]
0000000000036f08	add	x29, sp, #0x30
0000000000036f0c	mov	x21, x2
0000000000036f10	mov	x22, x1
0000000000036f14	mov	x20, x0
0000000000036f18	mov	x19, x8
0000000000036f1c	cmn	w2, #0x1
0000000000036f20	b.ne	0x36f40
0000000000036f24	ldp	x9, x8, [x20, #0x8]
0000000000036f28	sub	x8, x8, x9
0000000000036f2c	lsr	x8, x8, #2
0000000000036f30	mov	w9, #0xcccd
0000000000036f34	movk	w9, #0xcccc, lsl #16
0000000000036f38	mov	w10, #-0x1
0000000000036f3c	madd	w21, w8, w9, w10
0000000000036f40	ldr	w1, [x20, #0x98]
0000000000036f44	ldr	w2, [x20, #0xf0]
0000000000036f48	mov	x0, x19
0000000000036f4c	mov	w3, #0x0
0000000000036f50	bl	__ZN15ccAAMapper_PathC2Eiii
0000000000036f54	cmp	w21, w22
0000000000036f58	b.lt	0x36fa4
0000000000036f5c	ldr	x8, [x20, #0x8]
0000000000036f60	mov	w9, #0x14
0000000000036f64	smaddl	x22, w22, w9, x8
0000000000036f68	smaddl	x8, w21, w9, x8
0000000000036f6c	add	x8, x8, #0x14
0000000000036f70	cmp	x22, x8
0000000000036f74	b.eq	0x36fa4
0000000000036f78	sxtw	x21, w21
0000000000036f7c	mov	w23, #0x14
0000000000036f80	mov	x0, x19
0000000000036f84	mov	x1, x22
0000000000036f88	bl	__ZN15ccAAMapper_Path3AddERK9PathEntry
0000000000036f8c	add	x8, x22, #0x14
0000000000036f90	ldr	x9, [x20, #0x8]
0000000000036f94	smaddl	x9, w21, w23, x9
0000000000036f98	cmp	x22, x9
0000000000036f9c	mov	x22, x8
0000000000036fa0	b.ne	0x36f80
0000000000036fa4	ldp	x29, x30, [sp, #0x30]
0000000000036fa8	ldp	x20, x19, [sp, #0x20]
0000000000036fac	ldp	x22, x21, [sp, #0x10]
0000000000036fb0	ldp	x24, x23, [sp], #0x40
0000000000036fb4	ret
0000000000036fb8	mov	x20, x0
0000000000036fbc	mov	x0, x19
0000000000036fc0	bl	__ZN15ccAAMapper_PathD1Ev
0000000000036fc4	mov	x0, x20
0000000000036fc8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAAMapper_Path::ccAAMapper_Path(ccAAMapper_Path const&)`

- **符号原名**：`__ZN15ccAAMapper_PathC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
000000000003ccd8	stp	x24, x23, [sp, #-0x40]!
000000000003ccdc	stp	x22, x21, [sp, #0x10]
000000000003cce0	stp	x20, x19, [sp, #0x20]
000000000003cce4	stp	x29, x30, [sp, #0x30]
000000000003cce8	add	x29, sp, #0x30
000000000003ccec	mov	x20, x1
000000000003ccf0	mov	x19, x0
000000000003ccf4	movi.2d	v0, #0000000000000000
000000000003ccf8	mov	x23, x0
000000000003ccfc	str	q0, [x23, #0x8]!
000000000003cd00	str	xzr, [x23, #0x40]
000000000003cd04	stp	q0, q0, [x23, #0x20]
000000000003cd08	add	x21, x23, #0x48
000000000003cd0c	str	q0, [x23, #0x10]
000000000003cd10	mov	x0, x21
000000000003cd14	mov	w1, #-0x1
000000000003cd18	bl	__ZN5ccSetC1Ei
000000000003cd1c	add	x22, x19, #0xa8
000000000003cd20	mov	x0, x22
000000000003cd24	mov	w1, #-0x1
000000000003cd28	bl	__ZN5ccSetC1Ei
000000000003cd2c	mov	x0, x19
000000000003cd30	mov	x1, x20
000000000003cd34	bl	__ZN15ccAAMapper_PathaSERKS_
000000000003cd38	mov	x0, x19
000000000003cd3c	ldp	x29, x30, [sp, #0x30]
000000000003cd40	ldp	x20, x19, [sp, #0x20]
000000000003cd44	ldp	x22, x21, [sp, #0x10]
000000000003cd48	ldp	x24, x23, [sp], #0x40
000000000003cd4c	ret
000000000003cd50	mov	x20, x0
000000000003cd54	mov	x0, x22
000000000003cd58	bl	__ZN5ccSetD1Ev
000000000003cd5c	b	0x3cd64
000000000003cd60	mov	x20, x0
000000000003cd64	mov	x0, x21
000000000003cd68	bl	__ZN5ccSetD1Ev
000000000003cd6c	b	0x3cd74
000000000003cd70	mov	x20, x0
000000000003cd74	ldr	x0, [x19, #0x38]
000000000003cd78	cbz	x0, 0x3cd84
000000000003cd7c	str	x0, [x19, #0x40]
000000000003cd80	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003cd84	ldr	x0, [x19, #0x20]
000000000003cd88	cbz	x0, 0x3cd94
000000000003cd8c	str	x0, [x19, #0x28]
000000000003cd90	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003cd94	ldr	x0, [x23]
000000000003cd98	cbz	x0, 0x3cda4
000000000003cd9c	str	x0, [x19, #0x10]
000000000003cda0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003cda4	mov	x0, x20
000000000003cda8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAAMapper_Path::UnwindTo(ccAAMapper_Path::PathFreezeStruct const&)`

- **符号原名**：`__ZN15ccAAMapper_Path8UnwindToERKNS_16PathFreezeStructE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
000000000003c88c	stp	x22, x21, [sp, #-0x30]!
000000000003c890	stp	x20, x19, [sp, #0x10]
000000000003c894	stp	x29, x30, [sp, #0x20]
000000000003c898	add	x29, sp, #0x20
000000000003c89c	mov	x19, x1
000000000003c8a0	mov	x20, x0
000000000003c8a4	add	x0, x0, #0x8
000000000003c8a8	mov	x21, x1
000000000003c8ac	ldrsw	x1, [x21], #0xb8
000000000003c8b0	bl	__ZNSt3__16vectorI9PathEntryNS_9allocatorIS1_EEE6resizeEm
000000000003c8b4	add	x1, x19, #0x8
000000000003c8b8	add	x0, x20, #0x50
000000000003c8bc	bl	__ZN5ccSetaSERKS_
000000000003c8c0	add	x1, x19, #0x60
000000000003c8c4	add	x0, x20, #0xa8
000000000003c8c8	bl	__ZN5ccSetaSERKS_
000000000003c8cc	add	x0, x20, #0x20
000000000003c8d0	cmp	x0, x21
000000000003c8d4	b.eq	0x3c8e8
000000000003c8d8	ldp	x1, x2, [x19, #0xb8]
000000000003c8dc	sub	x8, x2, x1
000000000003c8e0	asr	x3, x8, #2
000000000003c8e4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
000000000003c8e8	add	x8, x19, #0xd0
000000000003c8ec	add	x0, x20, #0x38
000000000003c8f0	cmp	x0, x8
000000000003c8f4	b.eq	0x3c914
000000000003c8f8	ldp	x1, x2, [x19, #0xd0]
000000000003c8fc	sub	x8, x2, x1
000000000003c900	asr	x3, x8, #2
000000000003c904	ldp	x29, x30, [sp, #0x20]
000000000003c908	ldp	x20, x19, [sp, #0x10]
000000000003c90c	ldp	x22, x21, [sp], #0x30
000000000003c910	b	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
000000000003c914	ldp	x29, x30, [sp, #0x20]
000000000003c918	ldp	x20, x19, [sp, #0x10]
000000000003c91c	ldp	x22, x21, [sp], #0x30
000000000003c920	ret
```

### `ccAAMapper_Path::Empty()`

- **符号原名**：`__ZN15ccAAMapper_Path5EmptyEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
0000000000033728	stp	x20, x19, [sp, #-0x20]!
000000000003372c	stp	x29, x30, [sp, #0x10]
0000000000033730	add	x29, sp, #0x10
0000000000033734	mov	x19, x0
0000000000033738	ldr	x8, [x0, #0x8]
000000000003373c	str	x8, [x0, #0x10]
0000000000033740	ldr	x0, [x0, #0x20]
0000000000033744	ldr	x8, [x19, #0x28]
0000000000033748	sub	x8, x8, x0
000000000003374c	cmp	x8, #0x1
0000000000033750	b.lt	0x33774
0000000000033754	lsr	x9, x8, #2
0000000000033758	cmp	x8, #0x3
000000000003375c	cset	w8, hi
0000000000033760	sub	x8, x9, x8
0000000000033764	lsl	x8, x8, #2
0000000000033768	add	x2, x8, #0x4
000000000003376c	mov	w1, #0xff
0000000000033770	bl	0x8896a0 ; symbol stub for: _memset
0000000000033774	ldp	x0, x8, [x19, #0x38]
0000000000033778	sub	x8, x8, x0
000000000003377c	cmp	x8, #0x1
0000000000033780	b.lt	0x337a4
0000000000033784	lsr	x9, x8, #2
0000000000033788	cmp	x8, #0x3
000000000003378c	cset	w8, hi
0000000000033790	sub	x8, x9, x8
0000000000033794	lsl	x8, x8, #2
0000000000033798	add	x2, x8, #0x4
000000000003379c	mov	w1, #0xff
00000000000337a0	bl	0x8896a0 ; symbol stub for: _memset
00000000000337a4	add	x0, x19, #0x50
00000000000337a8	bl	__ZN5ccSet5clearEv
00000000000337ac	add	x0, x19, #0xa8
00000000000337b0	ldp	x29, x30, [sp, #0x10]
00000000000337b4	ldp	x20, x19, [sp], #0x20
00000000000337b8	b	__ZN5ccSet5clearEv
```

### `ccAAMapper_Path::operator=(ccAAMapper_Path const&)`

- **符号原名**：`__ZN15ccAAMapper_PathaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
0000000000036fcc	stp	x20, x19, [sp, #-0x20]!
0000000000036fd0	stp	x29, x30, [sp, #0x10]
0000000000036fd4	add	x29, sp, #0x10
0000000000036fd8	mov	x20, x1
0000000000036fdc	mov	x19, x0
0000000000036fe0	add	x1, x1, #0x50
0000000000036fe4	add	x0, x0, #0x50
0000000000036fe8	bl	__ZN5ccSetaSERKS_
0000000000036fec	add	x1, x20, #0xa8
0000000000036ff0	add	x0, x19, #0xa8
0000000000036ff4	bl	__ZN5ccSetaSERKS_
0000000000036ff8	cmp	x19, x20
0000000000036ffc	b.eq	0x37048
0000000000037000	add	x0, x19, #0x8
0000000000037004	ldp	x1, x2, [x20, #0x8]
0000000000037008	sub	x8, x2, x1
000000000003700c	asr	x8, x8, #2
0000000000037010	mov	x9, #-0x3333333333333334
0000000000037014	movk	x9, #0xcccd
0000000000037018	mul	x3, x8, x9
000000000003701c	bl	__ZNSt3__16vectorI9PathEntryNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000037020	add	x0, x19, #0x20
0000000000037024	ldp	x1, x2, [x20, #0x20]
0000000000037028	sub	x8, x2, x1
000000000003702c	asr	x3, x8, #2
0000000000037030	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
0000000000037034	add	x0, x19, #0x38
0000000000037038	ldp	x1, x2, [x20, #0x38]
000000000003703c	sub	x8, x2, x1
0000000000037040	asr	x3, x8, #2
0000000000037044	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
0000000000037048	ldr	d0, [x20]
000000000003704c	str	d0, [x19]
0000000000037050	mov	x0, x19
0000000000037054	ldp	x29, x30, [sp, #0x10]
0000000000037058	ldp	x20, x19, [sp], #0x20
000000000003705c	ret
```

### `ccAAMapper_Path::AtomsInPathFrag_P() const`

- **符号原名**：`__ZNK15ccAAMapper_Path17AtomsInPathFrag_PEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
000000000003bd3c	stp	x22, x21, [sp, #-0x30]!
000000000003bd40	stp	x20, x19, [sp, #0x10]
000000000003bd44	stp	x29, x30, [sp, #0x20]
000000000003bd48	add	x29, sp, #0x20
000000000003bd4c	mov	x20, x0
000000000003bd50	mov	x19, x8
000000000003bd54	ldr	w1, [x0, #0xf0]
000000000003bd58	mov	x0, x8
000000000003bd5c	bl	__ZN5ccSetC1Ei
000000000003bd60	ldrsw	x8, [x20, #0x4]
000000000003bd64	mov	w9, #0x14
000000000003bd68	ldp	x10, x11, [x20, #0x8]
000000000003bd6c	smaddl	x21, w8, w9, x10
000000000003bd70	cmp	x21, x11
000000000003bd74	b.eq	0x3bd98
000000000003bd78	ldr	w1, [x21, #0x4]
000000000003bd7c	mov	x0, x19
000000000003bd80	mov	w2, #0x1
000000000003bd84	bl	__ZN5ccSet6SetMemEib
000000000003bd88	add	x21, x21, #0x14
000000000003bd8c	ldr	x8, [x20, #0x10]
000000000003bd90	cmp	x21, x8
000000000003bd94	b.ne	0x3bd78
000000000003bd98	ldp	x29, x30, [sp, #0x20]
000000000003bd9c	ldp	x20, x19, [sp, #0x10]
000000000003bda0	ldp	x22, x21, [sp], #0x30
000000000003bda4	ret
000000000003bda8	mov	x20, x0
000000000003bdac	mov	x0, x19
000000000003bdb0	bl	__ZN5ccSetD1Ev
000000000003bdb4	mov	x0, x20
000000000003bdb8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAAMapper_Path::Pop()`

- **符号原名**：`__ZN15ccAAMapper_Path3PopEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
000000000003c824	stp	x20, x19, [sp, #-0x20]!
000000000003c828	stp	x29, x30, [sp, #0x10]
000000000003c82c	add	x29, sp, #0x10
000000000003c830	mov	x19, x0
000000000003c834	ldr	x20, [x0, #0x10]
000000000003c838	add	x0, x0, #0x50
000000000003c83c	ldur	w1, [x20, #-0x14]
000000000003c840	mov	w2, #0x0
000000000003c844	bl	__ZN5ccSet6SetMemEib
000000000003c848	add	x0, x19, #0xa8
000000000003c84c	ldur	w1, [x20, #-0x10]
000000000003c850	mov	w2, #0x0
000000000003c854	bl	__ZN5ccSet6SetMemEib
000000000003c858	ldursw	x8, [x20, #-0x14]
000000000003c85c	ldr	x9, [x19, #0x20]
000000000003c860	mov	w10, #-0x1
000000000003c864	str	w10, [x9, x8, lsl #2]
000000000003c868	ldursw	x8, [x20, #-0x10]
000000000003c86c	ldr	x9, [x19, #0x38]
000000000003c870	str	w10, [x9, x8, lsl #2]
000000000003c874	ldr	x8, [x19, #0x10]
000000000003c878	sub	x8, x8, #0x14
000000000003c87c	str	x8, [x19, #0x10]
000000000003c880	ldp	x29, x30, [sp, #0x10]
000000000003c884	ldp	x20, x19, [sp], #0x20
000000000003c888	ret
```

### `ccAAMapper_Path::~ccAAMapper_Path()`

- **符号原名**：`__ZN15ccAAMapper_PathD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
0000000000032a54	stp	x20, x19, [sp, #-0x20]!
0000000000032a58	stp	x29, x30, [sp, #0x10]
0000000000032a5c	add	x29, sp, #0x10
0000000000032a60	mov	x19, x0
0000000000032a64	add	x0, x0, #0xa8
0000000000032a68	bl	__ZN5ccSetD1Ev
0000000000032a6c	add	x0, x19, #0x50
0000000000032a70	bl	__ZN5ccSetD1Ev
0000000000032a74	ldr	x0, [x19, #0x38]
0000000000032a78	cbz	x0, 0x32a84
0000000000032a7c	str	x0, [x19, #0x40]
0000000000032a80	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000032a84	ldr	x0, [x19, #0x20]
0000000000032a88	cbz	x0, 0x32a94
0000000000032a8c	str	x0, [x19, #0x28]
0000000000032a90	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000032a94	ldr	x0, [x19, #0x8]
0000000000032a98	cbz	x0, 0x32aa4
0000000000032a9c	str	x0, [x19, #0x10]
0000000000032aa0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000032aa4	mov	x0, x19
0000000000032aa8	ldp	x29, x30, [sp, #0x10]
0000000000032aac	ldp	x20, x19, [sp], #0x20
0000000000032ab0	ret
```

### `ccAAMapper_Path::PathFreezeStruct::~PathFreezeStruct()`

- **符号原名**：`__ZN15ccAAMapper_Path16PathFreezeStructD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000003d428	stp	x20, x19, [sp, #-0x20]!
000000000003d42c	stp	x29, x30, [sp, #0x10]
000000000003d430	add	x29, sp, #0x10
000000000003d434	mov	x19, x0
000000000003d438	ldr	x0, [x0, #0xd0]
000000000003d43c	cbz	x0, 0x3d448
000000000003d440	str	x0, [x19, #0xd8]
000000000003d444	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003d448	ldr	x0, [x19, #0xb8]
000000000003d44c	cbz	x0, 0x3d458
000000000003d450	str	x0, [x19, #0xc0]
000000000003d454	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003d458	add	x0, x19, #0x60
000000000003d45c	bl	__ZN5ccSetD1Ev
000000000003d460	add	x0, x19, #0x8
000000000003d464	bl	__ZN5ccSetD1Ev
000000000003d468	mov	x0, x19
000000000003d46c	ldp	x29, x30, [sp, #0x10]
000000000003d470	ldp	x20, x19, [sp], #0x20
000000000003d474	ret
```

### `ccAAMapper_Path::P_to_R_atom(int) const`

- **符号原名**：`__ZNK15ccAAMapper_Path11P_to_R_atomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000003c960	ldp	x9, x10, [x0, #0x20]
000000000003c964	cmp	x9, x10
000000000003c968	b.eq	0x3c99c
000000000003c96c	mov	x8, x0
000000000003c970	mov	w0, #-0x1
000000000003c974	tbnz	w1, #0x1f, 0x3c998
000000000003c978	ldp	x8, x9, [x8, #0x38]
000000000003c97c	sub	x9, x9, x8
000000000003c980	asr	x9, x9, #2
000000000003c984	sub	x10, x9, #0x1
000000000003c988	sxtw	x9, w1
000000000003c98c	cmp	x10, x9
000000000003c990	b.lo	0x3c998
000000000003c994	ldr	w0, [x8, x9, lsl #2]
000000000003c998	ret
000000000003c99c	mov	w0, #-0x1
000000000003c9a0	ret
```

### `ccAAMapper_Path::R_to_P_bond_noClosures(int) const`

- **符号原名**：`__ZNK15ccAAMapper_Path22R_to_P_bond_noClosuresEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000003c9a4	ldrsw	x8, [x0, #0x4]
000000000003c9a8	mov	w10, #0x14
000000000003c9ac	ldp	x11, x9, [x0, #0x8]
000000000003c9b0	smaddl	x8, w8, w10, x11
000000000003c9b4	cmp	x8, x9
000000000003c9b8	b.eq	0x3c9d0
000000000003c9bc	ldr	w10, [x8, #0x8]
000000000003c9c0	cmp	w10, w1
000000000003c9c4	b.eq	0x3c9d8
000000000003c9c8	add	x8, x8, #0x14
000000000003c9cc	b	0x3c9b4
000000000003c9d0	mov	w0, #-0x1
000000000003c9d4	ret
000000000003c9d8	ldr	w0, [x8, #0xc]
000000000003c9dc	ret
```

### `ccAAMapper_Path::P_to_R_bond_noClosures(int) const`

- **符号原名**：`__ZNK15ccAAMapper_Path22P_to_R_bond_noClosuresEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000003c9e0	ldrsw	x8, [x0, #0x4]
000000000003c9e4	mov	w10, #0x14
000000000003c9e8	ldp	x11, x9, [x0, #0x8]
000000000003c9ec	smaddl	x8, w8, w10, x11
000000000003c9f0	cmp	x8, x9
000000000003c9f4	b.eq	0x3ca0c
000000000003c9f8	ldr	w10, [x8, #0xc]
000000000003c9fc	cmp	w10, w1
000000000003ca00	b.eq	0x3ca14
000000000003ca04	add	x8, x8, #0x14
000000000003ca08	b	0x3c9f0
000000000003ca0c	mov	w0, #-0x1
000000000003ca10	ret
000000000003ca14	ldr	w0, [x8, #0x8]
000000000003ca18	ret
```

### `ccAAMapper_Path::R_to_P_atom(int) const`

- **符号原名**：`__ZNK15ccAAMapper_Path11R_to_P_atomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
0000000000032ff4	ldp	x8, x9, [x0, #0x20]
0000000000032ff8	mov	w0, #-0x1
0000000000032ffc	cmp	x8, x9
0000000000033000	b.eq	0x33024
0000000000033004	tbnz	w1, #0x1f, 0x33024
0000000000033008	sub	x9, x9, x8
000000000003300c	asr	x9, x9, #2
0000000000033010	sub	x10, x9, #0x1
0000000000033014	sxtw	x9, w1
0000000000033018	cmp	x10, x9
000000000003301c	b.lo	0x33024
0000000000033020	ldr	w0, [x8, x9, lsl #2]
0000000000033024	ret
```

