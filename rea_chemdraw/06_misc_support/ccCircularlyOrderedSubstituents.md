# 类反汇编规范：`ccCircularlyOrderedSubstituents`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：22

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccCircularlyOrderedSubstituents::ccCircularlyOrderedSubstituents(ccMolecule const&, int, cs::CW_Sense, ccSet const*)` | 20 | Medium |
| `ccCircularlyOrderedSubstituents::AngleSurrounding(int) const` | 43 | Complex |
| `ccCircularlyOrderedSubstituents::ccCircularlyOrderedSubstituents(ccMolecule const&, int, int*, int*, cs::CW_Sense)` | 20 | Medium |
| `ccCircularlyOrderedSubstituents::ccCircularlyOrderedSubstituents()` | 6 | Medium |
| `ccCircularlyOrderedSubstituents::ccCircularlyOrderedSubstituents()` | 6 | Medium |
| `ccCircularlyOrderedSubstituents::Initialize(ccMolecule const&, int, cs::CW_Sense, ccSet const*)` | 88 | Complex |
| `ccCircularlyOrderedSubstituents::LoadOneAtom(int, ccPoint2D const&)` | 28 | Medium |
| `ccCircularlyOrderedSubstituents::DoneLoading(int, cs::CW_Sense)` | 61 | Complex |
| `ccCircularlyOrderedSubstituents::Initialize(ccMolecule const&, int, int*, int*, cs::CW_Sense)` | 59 | Complex |
| `ccCircularlyOrderedSubstituents::Rotate(int, int)` | 83 | Complex |
| `ccCircularlyOrderedSubstituents::MoveToSlot(int, int)` | 42 | Complex |
| `ccCircularlyOrderedSubstituents::Separation(int, int, bool) const` | 71 | Complex |
| `ccCircularlyOrderedSubstituents::Sector(int) const` | 23 | Medium |
| `ccCircularlyOrderedSubstituents::AvgBndLen() const` | 19 | Medium |
| `ccCircularlyOrderedSubstituents::InsertSubstituent(int, int, int)` | 94 | Complex |
| `ccCircularlyOrderedSubstituents::LargestSector(int) const` | 75 | Complex |
| `ccCircularlyOrderedSubstituents::InsertSubstituentInLargestSector(int, int)` | 83 | Complex |
| `ccCircularlyOrderedSubstituents::LoadOneAtom(int, double const&)` | 28 | Medium |
| `ccCircularlyOrderedSubstituents::SubstituentClosestToAngle(double const&, double*) const` | 44 | Complex |
| `ccCircularlyOrderedSubstituents::CircularSubstituent::CircularSubstituent(int, double const&)` | 36 | Complex |
| `ccCircularlyOrderedSubstituents::CircularSubstituent::CircularSubstituent(int, ccPoint2D const&)` | 30 | Medium |
| `ccCircularlyOrderedSubstituents::Bisector_Vec(int, int) const` | 53 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccCircularlyOrderedSubstituents::InsertSubstituent(int, int, int)`

- **符号原名**：`__ZN31ccCircularlyOrderedSubstituents17InsertSubstituentEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：94 行

```asm
000000000016e7a0	sub	sp, sp, #0x80
000000000016e7a4	stp	x24, x23, [sp, #0x40]
000000000016e7a8	stp	x22, x21, [sp, #0x50]
000000000016e7ac	stp	x20, x19, [sp, #0x60]
000000000016e7b0	stp	x29, x30, [sp, #0x70]
000000000016e7b4	add	x29, sp, #0x70
000000000016e7b8	mov	x21, x3
000000000016e7bc	mov	x19, x0
000000000016e7c0	add	w8, w1, #0x1
000000000016e7c4	mov	x20, x0
000000000016e7c8	ldr	x24, [x20, #0x8]!
000000000016e7cc	ldr	x9, [x0, #0x10]
000000000016e7d0	sub	x9, x9, x24
000000000016e7d4	lsr	x9, x9, #5
000000000016e7d8	sdiv	w10, w8, w9
000000000016e7dc	msub	w8, w10, w9, w8
000000000016e7e0	cmp	w8, w2
000000000016e7e4	csel	w23, w2, w1, eq
000000000016e7e8	csel	w22, w1, w2, eq
000000000016e7ec	bl	__ZNK31ccCircularlyOrderedSubstituents9AvgBndLenEv
000000000016e7f0	adrp	x8, 2039 ; 0x965000
000000000016e7f4	add	x8, x8, #0xce8
000000000016e7f8	ldr	d1, [x8]
000000000016e7fc	fcmp	d0, d1
000000000016e800	mov	x8, #0x4059000000000000
000000000016e804	fmov	d1, x8
000000000016e808	fcsel	d0, d1, d0, mi
000000000016e80c	str	q0, [sp]
000000000016e810	sxtw	x8, w22
000000000016e814	add	x8, x24, x8, lsl #5
000000000016e818	ldr	d0, [x8, #0x8]
000000000016e81c	str	d0, [sp, #0x18]
000000000016e820	sxtw	x22, w23
000000000016e824	add	x8, x24, x22, lsl #5
000000000016e828	ldr	d0, [x8, #0x8]
000000000016e82c	str	d0, [sp, #0x38]
000000000016e830	add	x0, sp, #0x18
000000000016e834	add	x1, sp, #0x38
000000000016e838	mov	w2, #0x1
000000000016e83c	bl	__ZN8ccSector8BisectorERKdS1_NS_13BisectorSenseE
000000000016e840	str	d0, [sp, #0x38]
000000000016e844	ldr	w8, [x19, #0x20]
000000000016e848	cmp	w8, #0x1
000000000016e84c	b.ne	0x16e894
000000000016e850	adrp	x8, 2026 ; 0x958000
000000000016e854	ldr	d1, [x8, #0x3d0]
000000000016e858	fadd	d0, d0, d1
000000000016e85c	adrp	x8, 2026 ; 0x958000
000000000016e860	ldr	d1, [x8, #0x3c8]
000000000016e864	fcmp	d0, d1
000000000016e868	b.lt	0x16e888
000000000016e86c	adrp	x8, 2026 ; 0x958000
000000000016e870	ldr	d2, [x8, #0x3d8]
000000000016e874	fadd	d0, d0, d2
000000000016e878	fcmp	d0, d1
000000000016e87c	b.ge	0x16e874
000000000016e880	b	0x16e888
000000000016e884	fadd	d0, d0, d1
000000000016e888	fcmp	d0, #0.0
000000000016e88c	b.mi	0x16e884
000000000016e890	str	d0, [sp, #0x38]
000000000016e894	cbz	w23, 0x16e8a0
000000000016e898	ldr	x8, [x20]
000000000016e89c	b	0x16e8b0
000000000016e8a0	ldp	x8, x9, [x19, #0x8]
000000000016e8a4	sub	x9, x9, x8
000000000016e8a8	lsr	x23, x9, #5
000000000016e8ac	sbfx	x22, x9, #5, #32
000000000016e8b0	add	x22, x8, x22, lsl #5
000000000016e8b4	add	x0, sp, #0x18
000000000016e8b8	add	x2, sp, #0x38
000000000016e8bc	mov	x1, x21
000000000016e8c0	bl	__ZN31ccCircularlyOrderedSubstituents19CircularSubstituentC2EiRKd
000000000016e8c4	add	x2, sp, #0x18
000000000016e8c8	mov	x0, x20
000000000016e8cc	mov	x1, x22
000000000016e8d0	bl	__ZNSt3__16vectorIN31ccCircularlyOrderedSubstituents19CircularSubstituentENS_9allocatorIS2_EEE6insertENS_11__wrap_iterIPKS2_EEOS2_
000000000016e8d4	ldr	q0, [x0, #0x10]
000000000016e8d8	ldr	q1, [sp]
000000000016e8dc	fmul.2d	v0, v0, v1[0]
000000000016e8e0	str	q0, [x0, #0x10]
000000000016e8e4	tbnz	w23, #0x0, 0x16e8f4
000000000016e8e8	ldrb	w8, [x19, #0x24]
000000000016e8ec	eor	w8, w8, #0x1
000000000016e8f0	strb	w8, [x19, #0x24]
000000000016e8f4	ldr	x8, [x20]
000000000016e8f8	sub	x8, x0, x8
000000000016e8fc	lsr	x0, x8, #5
000000000016e900	ldp	x29, x30, [sp, #0x70]
000000000016e904	ldp	x20, x19, [sp, #0x60]
000000000016e908	ldp	x22, x21, [sp, #0x50]
000000000016e90c	ldp	x24, x23, [sp, #0x40]
000000000016e910	add	sp, sp, #0x80
000000000016e914	ret
```

### `ccCircularlyOrderedSubstituents::Initialize(ccMolecule const&, int, cs::CW_Sense, ccSet const*)`

- **符号原名**：`__ZN31ccCircularlyOrderedSubstituents10InitializeERK10ccMoleculeiN2cs8CW_SenseEPK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：88 行

```asm
000000000016ded0	sub	sp, sp, #0x70
000000000016ded4	stp	x28, x27, [sp, #0x10]
000000000016ded8	stp	x26, x25, [sp, #0x20]
000000000016dedc	stp	x24, x23, [sp, #0x30]
000000000016dee0	stp	x22, x21, [sp, #0x40]
000000000016dee4	stp	x20, x19, [sp, #0x50]
000000000016dee8	stp	x29, x30, [sp, #0x60]
000000000016deec	add	x29, sp, #0x60
000000000016def0	mov	x20, x4
000000000016def4	mov	x19, x2
000000000016def8	mov	x22, x1
000000000016defc	mov	x21, x0
000000000016df00	str	w2, [x0]
000000000016df04	strb	wzr, [x0, #0x24]
000000000016df08	str	w3, [x0, #0x20]
000000000016df0c	mov	x0, x1
000000000016df10	mov	w1, #0x20
000000000016df14	mov	w2, #0x10
000000000016df18	mov	w3, #0x0
000000000016df1c	mov	x4, #0x0
000000000016df20	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000016df24	mov	x23, x0
000000000016df28	ldr	w1, [x21]
000000000016df2c	ldr	x8, [x22]
000000000016df30	ldr	x8, [x8, #0x198]
000000000016df34	mov	x0, x22
000000000016df38	blr	x8
000000000016df3c	add	x0, x21, #0x8
000000000016df40	ldrsw	x8, [x21]
000000000016df44	ldr	x9, [x23, #0x38]
000000000016df48	mov	w24, #0x38
000000000016df4c	smull	x8, w8, w24
000000000016df50	ldrsw	x1, [x9, x8]
000000000016df54	bl	__ZNSt3__16vectorIN31ccCircularlyOrderedSubstituents19CircularSubstituentENS_9allocatorIS2_EEE7reserveEm
000000000016df58	ldrsw	x8, [x21]
000000000016df5c	ldr	x9, [x23, #0x38]
000000000016df60	smull	x10, w8, w24
000000000016df64	ldr	w10, [x9, x10]
000000000016df68	cmp	w10, #0x1
000000000016df6c	b.lt	0x16e000
000000000016df70	mov	x26, #0x0
000000000016df74	mov	w27, #0x38
000000000016df78	madd	x8, x8, x27, x9
000000000016df7c	ldr	x8, [x8, #0x28]
000000000016df80	ldr	w24, [x8, x26, lsl #2]
000000000016df84	cbz	x20, 0x16df98
000000000016df88	mov	x0, x20
000000000016df8c	mov	x1, x24
000000000016df90	bl	__ZNK5ccSet5IsMemEi
000000000016df94	cbz	w0, 0x16dfe4
000000000016df98	ldr	x8, [x22]
000000000016df9c	ldr	x8, [x8, #0x198]
000000000016dfa0	mov	x0, x22
000000000016dfa4	mov	x1, x24
000000000016dfa8	blr	x8
000000000016dfac	mov	x25, x0
000000000016dfb0	ldr	w1, [x21]
000000000016dfb4	ldr	x8, [x22]
000000000016dfb8	ldr	x8, [x8, #0x198]
000000000016dfbc	mov	x0, x22
000000000016dfc0	blr	x8
000000000016dfc4	ldur	q0, [x25, #0x18]
000000000016dfc8	ldur	q1, [x0, #0x18]
000000000016dfcc	fsub.2d	v0, v0, v1
000000000016dfd0	str	q0, [sp]
000000000016dfd4	mov	x2, sp
000000000016dfd8	mov	x0, x21
000000000016dfdc	mov	x1, x24
000000000016dfe0	bl	__ZN31ccCircularlyOrderedSubstituents11LoadOneAtomEiRK9ccPoint2D
000000000016dfe4	add	x26, x26, #0x1
000000000016dfe8	ldrsw	x8, [x21]
000000000016dfec	ldr	x9, [x23, #0x38]
000000000016dff0	smull	x10, w8, w27
000000000016dff4	ldrsw	x10, [x9, x10]
000000000016dff8	cmp	x26, x10
000000000016dffc	b.lt	0x16df78
000000000016e000	mov	x0, x21
000000000016e004	mov	x1, x19
000000000016e008	mov	w2, #0x1
000000000016e00c	bl	__ZN31ccCircularlyOrderedSubstituents11DoneLoadingEiN2cs8CW_SenseE
000000000016e010	ldp	x29, x30, [sp, #0x60]
000000000016e014	ldp	x20, x19, [sp, #0x50]
000000000016e018	ldp	x22, x21, [sp, #0x40]
000000000016e01c	ldp	x24, x23, [sp, #0x30]
000000000016e020	ldp	x26, x25, [sp, #0x20]
000000000016e024	ldp	x28, x27, [sp, #0x10]
000000000016e028	add	sp, sp, #0x70
000000000016e02c	ret
```

### `ccCircularlyOrderedSubstituents::Rotate(int, int)`

- **符号原名**：`__ZN31ccCircularlyOrderedSubstituents6RotateEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：83 行

```asm
000000000016e358	sub	sp, sp, #0x60
000000000016e35c	stp	x24, x23, [sp, #0x20]
000000000016e360	stp	x22, x21, [sp, #0x30]
000000000016e364	stp	x20, x19, [sp, #0x40]
000000000016e368	stp	x29, x30, [sp, #0x50]
000000000016e36c	add	x29, sp, #0x50
000000000016e370	tbnz	w1, #0x1f, 0x16e48c
000000000016e374	mov	x20, x2
000000000016e378	mov	x8, x1
000000000016e37c	mov	x19, x0
000000000016e380	ldp	x1, x2, [x0, #0x8]
000000000016e384	sub	x9, x2, x1
000000000016e388	lsr	x10, x9, #5
000000000016e38c	cmp	w10, #0x1
000000000016e390	b.lt	0x16e48c
000000000016e394	mov	x22, #0x0
000000000016e398	ubfx	x11, x9, #5, #32
000000000016e39c	mov	x12, x1
000000000016e3a0	ldr	w13, [x12]
000000000016e3a4	cmp	w13, w8
000000000016e3a8	b.eq	0x16e3c0
000000000016e3ac	add	x22, x22, #0x1
000000000016e3b0	add	x12, x12, #0x20
000000000016e3b4	cmp	x11, x22
000000000016e3b8	b.ne	0x16e3a0
000000000016e3bc	b	0x16e48c
000000000016e3c0	cmp	w20, w22
000000000016e3c4	b.eq	0x16e48c
000000000016e3c8	tbnz	w22, #0x1f, 0x16e48c
000000000016e3cc	sub	w8, w20, w22
000000000016e3d0	and	w23, w10, w8, asr #31
000000000016e3d4	add	x8, x23, w20, uxtw
000000000016e3d8	sub	x21, x8, x22
000000000016e3dc	stp	xzr, xzr, [sp, #0x8]
000000000016e3e0	str	xzr, [sp, #0x18]
000000000016e3e4	asr	x3, x9, #5
000000000016e3e8	add	x0, sp, #0x8
000000000016e3ec	bl	__ZNSt3__16vectorIN31ccCircularlyOrderedSubstituents19CircularSubstituentENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
000000000016e3f0	ldp	x10, x8, [x19, #0x8]
000000000016e3f4	sub	x8, x8, x10
000000000016e3f8	lsr	x12, x8, #5
000000000016e3fc	cmp	w12, #0x1
000000000016e400	b.lt	0x16e464
000000000016e404	mov	x8, #0x0
000000000016e408	mov	x9, #0x0
000000000016e40c	add	w11, w23, w20
000000000016e410	sub	w11, w11, w22
000000000016e414	add	w13, w11, w9
000000000016e418	sdiv	w14, w13, w12
000000000016e41c	msub	w12, w14, w12, w13
000000000016e420	ldr	x13, [sp, #0x8]
000000000016e424	add	x13, x13, x8
000000000016e428	sxtw	x12, w12
000000000016e42c	add	x10, x10, x12, lsl #5
000000000016e430	ldr	w12, [x13]
000000000016e434	str	w12, [x10]
000000000016e438	ldr	d0, [x13, #0x8]
000000000016e43c	str	d0, [x10, #0x8]
000000000016e440	ldr	q0, [x13, #0x10]
000000000016e444	str	q0, [x10, #0x10]
000000000016e448	add	x9, x9, #0x1
000000000016e44c	ldp	x10, x12, [x19, #0x8]
000000000016e450	sub	x12, x12, x10
000000000016e454	lsr	x12, x12, #5
000000000016e458	add	x8, x8, #0x20
000000000016e45c	cmp	x9, w12, sxtw
000000000016e460	b.lt	0x16e414
000000000016e464	and	w8, w21, #0x80000001
000000000016e468	cmp	w8, #0x1
000000000016e46c	b.ne	0x16e47c
000000000016e470	ldrb	w8, [x19, #0x24]
000000000016e474	eor	w8, w8, #0x1
000000000016e478	strb	w8, [x19, #0x24]
000000000016e47c	ldr	x0, [sp, #0x8]
000000000016e480	cbz	x0, 0x16e48c
000000000016e484	str	x0, [sp, #0x10]
000000000016e488	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016e48c	ldp	x29, x30, [sp, #0x50]
000000000016e490	ldp	x20, x19, [sp, #0x40]
000000000016e494	ldp	x22, x21, [sp, #0x30]
000000000016e498	ldp	x24, x23, [sp, #0x20]
000000000016e49c	add	sp, sp, #0x60
000000000016e4a0	ret
```

### `ccCircularlyOrderedSubstituents::InsertSubstituentInLargestSector(int, int)`

- **符号原名**：`__ZN31ccCircularlyOrderedSubstituents32InsertSubstituentInLargestSectorEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：83 行

```asm
000000000016ebec	sub	sp, sp, #0x50
000000000016ebf0	stp	x22, x21, [sp, #0x20]
000000000016ebf4	stp	x20, x19, [sp, #0x30]
000000000016ebf8	stp	x29, x30, [sp, #0x40]
000000000016ebfc	add	x29, sp, #0x40
000000000016ec00	mov	x19, x1
000000000016ec04	mov	x20, x0
000000000016ec08	ldp	x21, x8, [x0, #0x8]
000000000016ec0c	sub	x8, x8, x21
000000000016ec10	lsr	x8, x8, #5
000000000016ec14	cmp	w8, #0x1
000000000016ec18	b.eq	0x16ec3c
000000000016ec1c	cbnz	w8, 0x16ecd8
000000000016ec20	str	xzr, [sp, #0x18]
000000000016ec24	add	x2, sp, #0x18
000000000016ec28	mov	x0, x20
000000000016ec2c	mov	x1, x19
000000000016ec30	bl	__ZN31ccCircularlyOrderedSubstituents11LoadOneAtomEiRKd
000000000016ec34	mov	w0, #0x0
000000000016ec38	b	0x16ed24
000000000016ec3c	mov	x0, x20
000000000016ec40	bl	__ZNK31ccCircularlyOrderedSubstituents9AvgBndLenEv
000000000016ec44	adrp	x8, 2039 ; 0x965000
000000000016ec48	add	x8, x8, #0xce8
000000000016ec4c	ldr	d1, [x8]
000000000016ec50	fcmp	d0, d1
000000000016ec54	mov	x8, #0x4059000000000000
000000000016ec58	fmov	d1, x8
000000000016ec5c	fcsel	d2, d1, d0, mi
000000000016ec60	ldr	d0, [x21, #0x8]
000000000016ec64	adrp	x8, 2031 ; 0x95d000
000000000016ec68	ldr	d1, [x8, #0x4d0]
000000000016ec6c	fadd	d0, d0, d1
000000000016ec70	adrp	x8, 2026 ; 0x958000
000000000016ec74	ldr	d1, [x8, #0x3c8]
000000000016ec78	fcmp	d0, d1
000000000016ec7c	str	q2, [sp]
000000000016ec80	b.lt	0x16eca0
000000000016ec84	adrp	x8, 2026 ; 0x958000
000000000016ec88	ldr	d2, [x8, #0x3d8]
000000000016ec8c	fadd	d0, d0, d2
000000000016ec90	fcmp	d0, d1
000000000016ec94	b.ge	0x16ec8c
000000000016ec98	b	0x16eca0
000000000016ec9c	fadd	d0, d0, d1
000000000016eca0	fcmp	d0, #0.0
000000000016eca4	b.mi	0x16ec9c
000000000016eca8	str	d0, [sp, #0x18]
000000000016ecac	add	x2, sp, #0x18
000000000016ecb0	mov	x0, x20
000000000016ecb4	mov	x1, x19
000000000016ecb8	bl	__ZN31ccCircularlyOrderedSubstituents11LoadOneAtomEiRKd
000000000016ecbc	ldr	x8, [x20, #0x8]
000000000016ecc0	ldr	q0, [x8, #0x30]
000000000016ecc4	ldr	q1, [sp]
000000000016ecc8	fmul.2d	v0, v0, v1[0]
000000000016eccc	str	q0, [x8, #0x30]
000000000016ecd0	mov	w0, #0x1
000000000016ecd4	b	0x16ed24
000000000016ecd8	mov	x0, x20
000000000016ecdc	mov	x1, x2
000000000016ece0	bl	__ZNK31ccCircularlyOrderedSubstituents13LargestSectorEi
000000000016ece4	tbnz	w0, #0x1f, 0x16ed20
000000000016ece8	mov	x1, x0
000000000016ecec	add	w8, w0, #0x1
000000000016ecf0	ldp	x10, x9, [x20, #0x8]
000000000016ecf4	sub	x9, x9, x10
000000000016ecf8	lsr	x9, x9, #5
000000000016ecfc	sdiv	w10, w8, w9
000000000016ed00	msub	w2, w10, w9, w8
000000000016ed04	mov	x0, x20
000000000016ed08	mov	x3, x19
000000000016ed0c	ldp	x29, x30, [sp, #0x40]
000000000016ed10	ldp	x20, x19, [sp, #0x30]
000000000016ed14	ldp	x22, x21, [sp, #0x20]
000000000016ed18	add	sp, sp, #0x50
000000000016ed1c	b	__ZN31ccCircularlyOrderedSubstituents17InsertSubstituentEiii
000000000016ed20	mov	w0, #-0x1
000000000016ed24	ldp	x29, x30, [sp, #0x40]
000000000016ed28	ldp	x20, x19, [sp, #0x30]
000000000016ed2c	ldp	x22, x21, [sp, #0x20]
000000000016ed30	add	sp, sp, #0x50
000000000016ed34	ret
```

### `ccCircularlyOrderedSubstituents::LargestSector(int) const`

- **符号原名**：`__ZNK31ccCircularlyOrderedSubstituents13LargestSectorEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：75 行

```asm
000000000016eac0	stp	d9, d8, [sp, #-0x50]!
000000000016eac4	stp	x24, x23, [sp, #0x10]
000000000016eac8	stp	x22, x21, [sp, #0x20]
000000000016eacc	stp	x20, x19, [sp, #0x30]
000000000016ead0	stp	x29, x30, [sp, #0x40]
000000000016ead4	add	x29, sp, #0x40
000000000016ead8	ldp	x8, x9, [x0, #0x8]
000000000016eadc	sub	x9, x9, x8
000000000016eae0	and	x10, x9, #0x1fffffffe0
000000000016eae4	cmp	x10, #0x20
000000000016eae8	b.ne	0x16eaf4
000000000016eaec	mov	w20, #0x0
000000000016eaf0	b	0x16ebd0
000000000016eaf4	mov	x19, x1
000000000016eaf8	lsr	x9, x9, #5
000000000016eafc	cmp	w9, #0x1
000000000016eb00	b.lt	0x16eba0
000000000016eb04	mov	x21, x0
000000000016eb08	mov	x22, #0x0
000000000016eb0c	mov	x24, #0x0
000000000016eb10	fmov	d9, #-1.00000000
000000000016eb14	mov	w20, #-0x1
000000000016eb18	fmov	d8, #-1.00000000
000000000016eb1c	ldr	w1, [x8, x22]
000000000016eb20	add	x23, x24, #0x1
000000000016eb24	sdiv	w10, w23, w9
000000000016eb28	msub	w9, w10, w9, w23
000000000016eb2c	ubfiz	x9, x9, #5, #32
000000000016eb30	ldr	w2, [x8, x9]
000000000016eb34	mov	x0, x21
000000000016eb38	mov	w3, #0x0
000000000016eb3c	bl	__ZNK31ccCircularlyOrderedSubstituents10SeparationEiib
000000000016eb40	tbnz	w20, #0x1f, 0x16eb60
000000000016eb44	fcmp	d0, d8
000000000016eb48	b.gt	0x16eb60
000000000016eb4c	fmov	d1, d8
000000000016eb50	fcmp	d0, d9
000000000016eb54	b.pl	0x16eb6c
000000000016eb58	fmov	d8, d0
000000000016eb5c	b	0x16eb70
000000000016eb60	fmov	d1, d0
000000000016eb64	mov	x20, x24
000000000016eb68	b	0x16eb70
000000000016eb6c	fmov	d8, d9
000000000016eb70	ldp	x8, x9, [x21, #0x8]
000000000016eb74	sub	x9, x9, x8
000000000016eb78	lsr	x9, x9, #5
000000000016eb7c	cmp	x23, w9, sxtw
000000000016eb80	add	x22, x22, #0x20
000000000016eb84	fmov	d0, d8
000000000016eb88	mov	x24, x23
000000000016eb8c	fmov	d9, d8
000000000016eb90	fmov	d8, d1
000000000016eb94	b.lt	0x16eb1c
000000000016eb98	cbnz	w19, 0x16ebb0
000000000016eb9c	b	0x16ebd0
000000000016eba0	mov	w20, #-0x1
000000000016eba4	fmov	d1, #-1.00000000
000000000016eba8	fmov	d0, #-1.00000000
000000000016ebac	cbz	w19, 0x16ebd0
000000000016ebb0	fsub	d0, d1, d0
000000000016ebb4	scvtf	d1, w19
000000000016ebb8	adrp	x8, 2030 ; 0x95c000
000000000016ebbc	ldr	d2, [x8, #0x858]
000000000016ebc0	fmul	d1, d1, d2
000000000016ebc4	fcmp	d0, d1
000000000016ebc8	b.pl	0x16ebd0
000000000016ebcc	mov	w20, #-0x1
000000000016ebd0	mov	x0, x20
000000000016ebd4	ldp	x29, x30, [sp, #0x40]
000000000016ebd8	ldp	x20, x19, [sp, #0x30]
000000000016ebdc	ldp	x22, x21, [sp, #0x20]
000000000016ebe0	ldp	x24, x23, [sp, #0x10]
000000000016ebe4	ldp	d9, d8, [sp], #0x50
000000000016ebe8	ret
```

### `ccCircularlyOrderedSubstituents::Separation(int, int, bool) const`

- **符号原名**：`__ZNK31ccCircularlyOrderedSubstituents10SeparationEiib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
000000000016e54c	sub	sp, sp, #0x30
000000000016e550	stp	x20, x19, [sp, #0x10]
000000000016e554	stp	x29, x30, [sp, #0x20]
000000000016e558	add	x29, sp, #0x20
000000000016e55c	ldp	x8, x9, [x0, #0x8]
000000000016e560	sub	x11, x9, x8
000000000016e564	lsr	x9, x11, #5
000000000016e568	movi	d0, #0000000000000000
000000000016e56c	cmp	w9, #0x1
000000000016e570	b.lt	0x16e658
000000000016e574	mov	x19, x0
000000000016e578	mov	x9, #0x0
000000000016e57c	mov	x10, x8
000000000016e580	ubfx	x11, x11, #5, #32
000000000016e584	mov	x12, x8
000000000016e588	ldr	w13, [x12]
000000000016e58c	cmp	w13, w1
000000000016e590	b.eq	0x16e5a8
000000000016e594	add	x9, x9, #0x1
000000000016e598	add	x12, x12, #0x20
000000000016e59c	cmp	x11, x9
000000000016e5a0	b.ne	0x16e588
000000000016e5a4	mov	w9, #-0x1
000000000016e5a8	mov	x12, #0x0
000000000016e5ac	ldr	w13, [x10]
000000000016e5b0	cmp	w13, w2
000000000016e5b4	b.eq	0x16e5cc
000000000016e5b8	add	x12, x12, #0x1
000000000016e5bc	add	x10, x10, #0x20
000000000016e5c0	cmp	x11, x12
000000000016e5c4	b.ne	0x16e5ac
000000000016e5c8	b	0x16e658
000000000016e5cc	tbnz	w9, #0x1f, 0x16e658
000000000016e5d0	tbnz	w12, #0x1f, 0x16e658
000000000016e5d4	mov	w9, w9
000000000016e5d8	add	x9, x8, x9, lsl #5
000000000016e5dc	cbz	w3, 0x16e608
000000000016e5e0	ldr	d0, [x9, #0x8]
000000000016e5e4	str	d0, [sp, #0x8]
000000000016e5e8	and	x9, x12, #0xffffffff
000000000016e5ec	add	x8, x8, x9, lsl #5
000000000016e5f0	ldr	d0, [x8, #0x8]
000000000016e5f4	str	d0, [sp]
000000000016e5f8	add	x0, sp, #0x8
000000000016e5fc	mov	x1, sp
000000000016e600	bl	__ZN8ccSector10SeparationERKdS1_
000000000016e604	b	0x16e658
000000000016e608	add	x0, x9, #0x8
000000000016e60c	and	x9, x12, #0xffffffff
000000000016e610	add	x8, x8, x9, lsl #5
000000000016e614	add	x1, x8, #0x8
000000000016e618	add	x8, sp, #0x8
000000000016e61c	mov	x2, sp
000000000016e620	bl	__ZN7ccAngle10SeparationERKS_S1_Pb
000000000016e624	ldr	d0, [sp, #0x8]
000000000016e628	ldrb	w8, [sp]
000000000016e62c	cmp	w8, #0x0
000000000016e630	cset	w8, eq
000000000016e634	ldr	w9, [x19, #0x20]
000000000016e638	cmp	w9, #0x2
000000000016e63c	cset	w9, eq
000000000016e640	eor	w8, w8, w9
000000000016e644	adrp	x9, 2026 ; 0x958000
000000000016e648	ldr	d1, [x9, #0x3c8]
000000000016e64c	fsub	d1, d1, d0
000000000016e650	cmp	w8, #0x0
000000000016e654	fcsel	d0, d0, d1, ne
000000000016e658	ldp	x29, x30, [sp, #0x20]
000000000016e65c	ldp	x20, x19, [sp, #0x10]
000000000016e660	add	sp, sp, #0x30
000000000016e664	ret
```

### `ccCircularlyOrderedSubstituents::DoneLoading(int, cs::CW_Sense)`

- **符号原名**：`__ZN31ccCircularlyOrderedSubstituents11DoneLoadingEiN2cs8CW_SenseE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
000000000016e178	sub	sp, sp, #0x10
000000000016e17c	str	w1, [x0]
000000000016e180	str	w2, [x0, #0x20]
000000000016e184	ldp	x12, x11, [x0, #0x8]
000000000016e188	sub	x8, x11, x12
000000000016e18c	lsr	x8, x8, #5
000000000016e190	cmp	w8, #0x2
000000000016e194	b.lt	0x16e264
000000000016e198	mov	x8, #0x0
000000000016e19c	mov	x14, #0x0
000000000016e1a0	mov	w9, #0x1
000000000016e1a4	mov	x10, #-0x100000000
000000000016e1a8	add	x13, x14, #0x1
000000000016e1ac	sub	x15, x11, x12
000000000016e1b0	lsr	x16, x15, #5
000000000016e1b4	cmp	x13, w16, sxtw
000000000016e1b8	b.ge	0x16e24c
000000000016e1bc	mov	x15, x8
000000000016e1c0	mov	x16, x9
000000000016e1c4	cmp	w2, #0x1
000000000016e1c8	add	x1, x12, x14, lsl #5
000000000016e1cc	mov	x3, x1
000000000016e1d0	ldr	d0, [x3, #0x8]!
000000000016e1d4	cset	w4, ne
000000000016e1d8	add	x17, x12, x15
000000000016e1dc	ldr	d1, [x17, #0x28]
000000000016e1e0	fcmp	d0, d1
000000000016e1e4	cset	w5, mi
000000000016e1e8	cmp	w4, w5
000000000016e1ec	b.eq	0x16e230
000000000016e1f0	ldr	w11, [x1]
000000000016e1f4	ldr	q2, [x1, #0x10]
000000000016e1f8	str	q2, [sp]
000000000016e1fc	ldr	w12, [x17, #0x20]
000000000016e200	str	w12, [x1]
000000000016e204	str	d1, [x3]
000000000016e208	ldr	q1, [x17, #0x30]
000000000016e20c	str	q1, [x1, #0x10]
000000000016e210	str	w11, [x17, #0x20]
000000000016e214	str	d0, [x17, #0x28]
000000000016e218	ldr	q0, [sp]
000000000016e21c	str	q0, [x17, #0x30]
000000000016e220	ldrb	w11, [x0, #0x24]
000000000016e224	eor	w11, w11, #0x1
000000000016e228	strb	w11, [x0, #0x24]
000000000016e22c	ldp	x12, x11, [x0, #0x8]
000000000016e230	add	x16, x16, #0x1
000000000016e234	sub	x17, x11, x12
000000000016e238	lsr	x17, x17, #5
000000000016e23c	add	x15, x15, #0x20
000000000016e240	cmp	x16, w17, sxtw
000000000016e244	b.lt	0x16e1c4
000000000016e248	sub	x15, x11, x12
000000000016e24c	add	x14, x10, x15, lsl #27
000000000016e250	add	x9, x9, #0x1
000000000016e254	add	x8, x8, #0x20
000000000016e258	cmp	x13, x14, asr #32
000000000016e25c	mov	x14, x13
000000000016e260	b.lt	0x16e1a8
000000000016e264	add	sp, sp, #0x10
000000000016e268	ret
```

### `ccCircularlyOrderedSubstituents::Initialize(ccMolecule const&, int, int*, int*, cs::CW_Sense)`

- **符号原名**：`__ZN31ccCircularlyOrderedSubstituents10InitializeERK10ccMoleculeiPiS3_N2cs8CW_SenseE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
000000000016e26c	sub	sp, sp, #0x60
000000000016e270	stp	x26, x25, [sp, #0x10]
000000000016e274	stp	x24, x23, [sp, #0x20]
000000000016e278	stp	x22, x21, [sp, #0x30]
000000000016e27c	stp	x20, x19, [sp, #0x40]
000000000016e280	stp	x29, x30, [sp, #0x50]
000000000016e284	add	x29, sp, #0x50
000000000016e288	mov	x20, x4
000000000016e28c	mov	x21, x3
000000000016e290	mov	x23, x2
000000000016e294	mov	x22, x1
000000000016e298	mov	x19, x0
000000000016e29c	ldr	w8, [x3]
000000000016e2a0	str	w8, [x0]
000000000016e2a4	strb	wzr, [x0, #0x24]
000000000016e2a8	str	w5, [x0, #0x20]
000000000016e2ac	add	x0, x0, #0x8
000000000016e2b0	sxtw	x1, w23
000000000016e2b4	bl	__ZNSt3__16vectorIN31ccCircularlyOrderedSubstituents19CircularSubstituentENS_9allocatorIS2_EEE7reserveEm
000000000016e2b8	cmp	w23, #0x1
000000000016e2bc	b.lt	0x16e32c
000000000016e2c0	mov	w25, w23
000000000016e2c4	ldr	w23, [x20]
000000000016e2c8	cmn	w23, #0x1
000000000016e2cc	b.eq	0x16e31c
000000000016e2d0	ldr	x8, [x22]
000000000016e2d4	ldr	x8, [x8, #0x198]
000000000016e2d8	mov	x0, x22
000000000016e2dc	mov	x1, x23
000000000016e2e0	blr	x8
000000000016e2e4	mov	x24, x0
000000000016e2e8	ldr	w1, [x21]
000000000016e2ec	ldr	x8, [x22]
000000000016e2f0	ldr	x8, [x8, #0x198]
000000000016e2f4	mov	x0, x22
000000000016e2f8	blr	x8
000000000016e2fc	ldur	q0, [x24, #0x18]
000000000016e300	ldur	q1, [x0, #0x18]
000000000016e304	fsub.2d	v0, v0, v1
000000000016e308	str	q0, [sp]
000000000016e30c	mov	x2, sp
000000000016e310	mov	x0, x19
000000000016e314	mov	x1, x23
000000000016e318	bl	__ZN31ccCircularlyOrderedSubstituents11LoadOneAtomEiRK9ccPoint2D
000000000016e31c	add	x21, x21, #0x4
000000000016e320	add	x20, x20, #0x4
000000000016e324	subs	x25, x25, #0x1
000000000016e328	b.ne	0x16e2c4
000000000016e32c	ldr	w1, [x19]
000000000016e330	mov	x0, x19
000000000016e334	mov	w2, #0x1
000000000016e338	bl	__ZN31ccCircularlyOrderedSubstituents11DoneLoadingEiN2cs8CW_SenseE
000000000016e33c	ldp	x29, x30, [sp, #0x50]
000000000016e340	ldp	x20, x19, [sp, #0x40]
000000000016e344	ldp	x22, x21, [sp, #0x30]
000000000016e348	ldp	x24, x23, [sp, #0x20]
000000000016e34c	ldp	x26, x25, [sp, #0x10]
000000000016e350	add	sp, sp, #0x60
000000000016e354	ret
```

### `ccCircularlyOrderedSubstituents::Bisector_Vec(int, int) const`

- **符号原名**：`__ZNK31ccCircularlyOrderedSubstituents12Bisector_VecEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
00000000004ae470	sub	sp, sp, #0x30
00000000004ae474	stp	x20, x19, [sp, #0x10]
00000000004ae478	stp	x29, x30, [sp, #0x20]
00000000004ae47c	add	x29, sp, #0x20
00000000004ae480	mov	x19, x8
00000000004ae484	ldp	x8, x9, [x0, #0x8]
00000000004ae488	sub	x11, x9, x8
00000000004ae48c	lsr	x9, x11, #5
00000000004ae490	cmp	w9, #0x1
00000000004ae494	b.lt	0x4ae530
00000000004ae498	mov	x9, #0x0
00000000004ae49c	mov	x10, x8
00000000004ae4a0	ubfx	x11, x11, #5, #32
00000000004ae4a4	mov	x12, x8
00000000004ae4a8	ldr	w13, [x12]
00000000004ae4ac	cmp	w13, w1
00000000004ae4b0	b.eq	0x4ae4c8
00000000004ae4b4	add	x9, x9, #0x1
00000000004ae4b8	add	x12, x12, #0x20
00000000004ae4bc	cmp	x11, x9
00000000004ae4c0	b.ne	0x4ae4a8
00000000004ae4c4	mov	w9, #-0x1
00000000004ae4c8	mov	x12, #0x0
00000000004ae4cc	ldr	w13, [x10]
00000000004ae4d0	cmp	w13, w2
00000000004ae4d4	b.eq	0x4ae4ec
00000000004ae4d8	add	x12, x12, #0x1
00000000004ae4dc	add	x10, x10, #0x20
00000000004ae4e0	cmp	x11, x12
00000000004ae4e4	b.ne	0x4ae4cc
00000000004ae4e8	b	0x4ae530
00000000004ae4ec	tbnz	w9, #0x1f, 0x4ae530
00000000004ae4f0	tbnz	w12, #0x1f, 0x4ae530
00000000004ae4f4	mov	w9, w9
00000000004ae4f8	add	x9, x8, x9, lsl #5
00000000004ae4fc	ldr	d0, [x9, #0x8]
00000000004ae500	str	d0, [sp, #0x8]
00000000004ae504	and	x9, x12, #0xffffffff
00000000004ae508	add	x8, x8, x9, lsl #5
00000000004ae50c	ldr	d0, [x8, #0x8]
00000000004ae510	str	d0, [sp]
00000000004ae514	add	x0, sp, #0x8
00000000004ae518	mov	x1, sp
00000000004ae51c	mov	w2, #0x0
00000000004ae520	bl	__ZN8ccSector8BisectorERKdS1_NS_13BisectorSenseE
00000000004ae524	bl	0x889388 ; symbol stub for: ___sincos_stret
00000000004ae528	stp	d1, d0, [x19]
00000000004ae52c	b	0x4ae534
00000000004ae530	stp	xzr, xzr, [x19]
00000000004ae534	ldp	x29, x30, [sp, #0x20]
00000000004ae538	ldp	x20, x19, [sp, #0x10]
00000000004ae53c	add	sp, sp, #0x30
00000000004ae540	ret
```

### `ccCircularlyOrderedSubstituents::SubstituentClosestToAngle(double const&, double*) const`

- **符号原名**：`__ZNK31ccCircularlyOrderedSubstituents25SubstituentClosestToAngleERKdPd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
000000000016eda8	ldp	x8, x9, [x0, #0x8]
000000000016edac	sub	x9, x9, x8
000000000016edb0	lsr	x9, x9, #5
000000000016edb4	adrp	x11, 2031 ; 0x95d000
000000000016edb8	cmp	w9, #0x1
000000000016edbc	b.lt	0x16ee48
000000000016edc0	mov	w10, #0x0
000000000016edc4	ldr	d1, [x1]
000000000016edc8	mov	w0, #-0x1
000000000016edcc	ldr	d0, [x11, #0x4d8]
000000000016edd0	adrp	x11, 2026 ; 0x958000
000000000016edd4	ldr	d2, [x11, #0x3c8]
000000000016edd8	adrp	x11, 2026 ; 0x958000
000000000016eddc	ldr	d3, [x11, #0x3d8]
000000000016ede0	add	w11, w10, w9
000000000016ede4	sdiv	w12, w11, w9
000000000016ede8	msub	w11, w12, w9, w11
000000000016edec	sxtw	x11, w11
000000000016edf0	add	x11, x8, x11, lsl #5
000000000016edf4	ldr	d4, [x11, #0x8]
000000000016edf8	fsub	d4, d4, d1
000000000016edfc	fcmp	d4, d2
000000000016ee00	b.lt	0x16ee10
000000000016ee04	fadd	d4, d4, d3
000000000016ee08	b	0x16edfc
000000000016ee0c	fadd	d4, d4, d2
000000000016ee10	fcmp	d4, #0.0
000000000016ee14	b.mi	0x16ee0c
000000000016ee18	fsub	d5, d2, d4
000000000016ee1c	fcmp	d5, d4
000000000016ee20	fcsel	d4, d5, d4, mi
000000000016ee24	fcmp	d4, d0
000000000016ee28	fcsel	d0, d4, d0, lt
000000000016ee2c	csel	w0, w10, w0, lt
000000000016ee30	add	w10, w10, #0x1
000000000016ee34	cmp	w10, w9
000000000016ee38	b.ne	0x16ede0
000000000016ee3c	cbz	x2, 0x16ee44
000000000016ee40	str	d0, [x2]
000000000016ee44	ret
000000000016ee48	mov	w0, #-0x1
000000000016ee4c	ldr	d0, [x11, #0x4d8]
000000000016ee50	cbnz	x2, 0x16ee40
000000000016ee54	b	0x16ee44
```

### `ccCircularlyOrderedSubstituents::AngleSurrounding(int) const`

- **符号原名**：`__ZNK31ccCircularlyOrderedSubstituents16AngleSurroundingEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
000000000013a294	ldp	x10, x9, [x0, #0x8]
000000000013a298	sub	x9, x9, x10
000000000013a29c	lsr	x9, x9, #5
000000000013a2a0	add	w11, w9, w1
000000000013a2a4	sdiv	w12, w11, w9
000000000013a2a8	msub	w11, w12, w9, w11
000000000013a2ac	add	w11, w11, w9
000000000013a2b0	add	w12, w11, #0x1
000000000013a2b4	sdiv	w13, w12, w9
000000000013a2b8	msub	w12, w13, w9, w12
000000000013a2bc	sxtw	x12, w12
000000000013a2c0	add	x12, x10, x12, lsl #5
000000000013a2c4	sub	w11, w11, #0x1
000000000013a2c8	sdiv	w13, w11, w9
000000000013a2cc	msub	w9, w13, w9, w11
000000000013a2d0	sxtw	x9, w9
000000000013a2d4	add	x9, x10, x9, lsl #5
000000000013a2d8	ldr	d0, [x12, #0x8]
000000000013a2dc	ldr	d1, [x9, #0x8]
000000000013a2e0	fsub	d1, d0, d1
000000000013a2e4	adrp	x9, 2078 ; 0x958000
000000000013a2e8	ldr	d0, [x9, #0x3c8]
000000000013a2ec	fadd	d2, d1, d0
000000000013a2f0	fcmp	d1, #0.0
000000000013a2f4	fcsel	d3, d2, d1, mi
000000000013a2f8	str	d3, [x8]
000000000013a2fc	ldr	w9, [x0, #0x20]
000000000013a300	cmp	w9, #0x1
000000000013a304	b.ne	0x13a33c
000000000013a308	fneg	d1, d3
000000000013a30c	adrp	x9, 2078 ; 0x958000
000000000013a310	ldr	d2, [x9, #0x3d8]
000000000013a314	fcmp	d3, d2
000000000013a318	b.hi	0x13a330
000000000013a31c	fadd	d1, d1, d2
000000000013a320	fcmp	d1, d0
000000000013a324	b.ge	0x13a31c
000000000013a328	b	0x13a330
000000000013a32c	fadd	d1, d1, d0
000000000013a330	fcmp	d1, #0.0
000000000013a334	b.mi	0x13a32c
000000000013a338	str	d1, [x8]
000000000013a33c	ret
```

### `ccCircularlyOrderedSubstituents::MoveToSlot(int, int)`

- **符号原名**：`__ZN31ccCircularlyOrderedSubstituents10MoveToSlotEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
000000000016e4a4	sub	sp, sp, #0x10
000000000016e4a8	ldp	x8, x9, [x0, #0x8]
000000000016e4ac	sub	x10, x9, x8
000000000016e4b0	lsr	x9, x10, #5
000000000016e4b4	cmp	w9, #0x1
000000000016e4b8	b.lt	0x16e4e4
000000000016e4bc	mov	x9, #0x0
000000000016e4c0	ubfx	x10, x10, #5, #32
000000000016e4c4	mov	x11, x8
000000000016e4c8	ldr	w12, [x11]
000000000016e4cc	cmp	w12, w1
000000000016e4d0	b.eq	0x16e4e8
000000000016e4d4	add	x9, x9, #0x1
000000000016e4d8	add	x11, x11, #0x20
000000000016e4dc	cmp	x10, x9
000000000016e4e0	b.ne	0x16e4c8
000000000016e4e4	mov	w9, #-0x1
000000000016e4e8	cmp	w9, w2
000000000016e4ec	b.eq	0x16e544
000000000016e4f0	orr	w10, w9, w2
000000000016e4f4	tbnz	w10, #0x1f, 0x16e544
000000000016e4f8	mov	w10, w2
000000000016e4fc	add	x10, x8, x10, lsl #5
000000000016e500	mov	w9, w9
000000000016e504	add	x8, x8, x9, lsl #5
000000000016e508	ldr	w9, [x10]
000000000016e50c	ldr	d0, [x10, #0x8]
000000000016e510	ldr	q1, [x10, #0x10]
000000000016e514	ldr	w11, [x8]
000000000016e518	str	w11, [x10]
000000000016e51c	ldr	d2, [x8, #0x8]
000000000016e520	str	d2, [x10, #0x8]
000000000016e524	ldr	q2, [x8, #0x10]
000000000016e528	str	q2, [x10, #0x10]
000000000016e52c	str	w9, [x8]
000000000016e530	str	d0, [x8, #0x8]
000000000016e534	str	q1, [x8, #0x10]
000000000016e538	ldrb	w8, [x0, #0x24]
000000000016e53c	eor	w8, w8, #0x1
000000000016e540	strb	w8, [x0, #0x24]
000000000016e544	add	sp, sp, #0x10
000000000016e548	ret
```

### `ccCircularlyOrderedSubstituents::CircularSubstituent::CircularSubstituent(int, double const&)`

- **符号原名**：`__ZN31ccCircularlyOrderedSubstituents19CircularSubstituentC2EiRKd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
000000000016ee58	stp	x20, x19, [sp, #-0x20]!
000000000016ee5c	stp	x29, x30, [sp, #0x10]
000000000016ee60	add	x29, sp, #0x10
000000000016ee64	mov	x19, x0
000000000016ee68	str	w1, [x0]
000000000016ee6c	ldr	d0, [x2]
000000000016ee70	adrp	x8, 2026 ; 0x958000
000000000016ee74	ldr	d1, [x8, #0x3c8]
000000000016ee78	fcmp	d0, d1
000000000016ee7c	b.lt	0x16ee9c
000000000016ee80	adrp	x8, 2026 ; 0x958000
000000000016ee84	ldr	d2, [x8, #0x3d8]
000000000016ee88	fadd	d0, d0, d2
000000000016ee8c	fcmp	d0, d1
000000000016ee90	b.ge	0x16ee88
000000000016ee94	b	0x16ee9c
000000000016ee98	fadd	d0, d0, d1
000000000016ee9c	fcmp	d0, #0.0
000000000016eea0	b.mi	0x16ee98
000000000016eea4	str	d0, [x19, #0x8]
000000000016eea8	stp	xzr, xzr, [x19, #0x10]
000000000016eeac	ldr	d0, [x2]
000000000016eeb0	bl	0x889388 ; symbol stub for: ___sincos_stret
000000000016eeb4	stp	d1, d0, [x19, #0x10]
000000000016eeb8	fmul	d2, d0, d0
000000000016eebc	fmadd	d2, d1, d1, d2
000000000016eec0	fsqrt	d2, d2
000000000016eec4	fcmp	d2, #0.0
000000000016eec8	b.le	0x16eed8
000000000016eecc	fdiv	d1, d1, d2
000000000016eed0	fdiv	d0, d0, d2
000000000016eed4	stp	d1, d0, [x19, #0x10]
000000000016eed8	mov	x0, x19
000000000016eedc	ldp	x29, x30, [sp, #0x10]
000000000016eee0	ldp	x20, x19, [sp], #0x20
000000000016eee4	ret
```

### `ccCircularlyOrderedSubstituents::CircularSubstituent::CircularSubstituent(int, ccPoint2D const&)`

- **符号原名**：`__ZN31ccCircularlyOrderedSubstituents19CircularSubstituentC2EiRK9ccPoint2D`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000016eee8	stp	d9, d8, [sp, #-0x30]!
000000000016eeec	stp	x20, x19, [sp, #0x10]
000000000016eef0	stp	x29, x30, [sp, #0x20]
000000000016eef4	add	x29, sp, #0x20
000000000016eef8	mov	x19, x0
000000000016eefc	str	w1, [x0]
000000000016ef00	ldp	d9, d8, [x2]
000000000016ef04	fmov	d0, d8
000000000016ef08	fmov	d1, d9
000000000016ef0c	bl	0x889424 ; symbol stub for: _atan2
000000000016ef10	adrp	x8, 2026 ; 0x958000
000000000016ef14	ldr	d1, [x8, #0x3c8]
000000000016ef18	fcmp	d0, d1
000000000016ef1c	b.lt	0x16ef3c
000000000016ef20	adrp	x8, 2026 ; 0x958000
000000000016ef24	ldr	d2, [x8, #0x3d8]
000000000016ef28	fadd	d0, d0, d2
000000000016ef2c	fcmp	d0, d1
000000000016ef30	b.ge	0x16ef28
000000000016ef34	b	0x16ef3c
000000000016ef38	fadd	d0, d0, d1
000000000016ef3c	fcmp	d0, #0.0
000000000016ef40	b.mi	0x16ef38
000000000016ef44	stp	d0, d9, [x19, #0x8]
000000000016ef48	str	d8, [x19, #0x18]
000000000016ef4c	mov	x0, x19
000000000016ef50	ldp	x29, x30, [sp, #0x20]
000000000016ef54	ldp	x20, x19, [sp, #0x10]
000000000016ef58	ldp	d9, d8, [sp], #0x30
000000000016ef5c	ret
```

### `ccCircularlyOrderedSubstituents::LoadOneAtom(int, ccPoint2D const&)`

- **符号原名**：`__ZN31ccCircularlyOrderedSubstituents11LoadOneAtomEiRK9ccPoint2D`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
000000000016e108	sub	sp, sp, #0x40
000000000016e10c	stp	x20, x19, [sp, #0x20]
000000000016e110	stp	x29, x30, [sp, #0x30]
000000000016e114	add	x29, sp, #0x30
000000000016e118	mov	x19, x0
000000000016e11c	mov	x0, sp
000000000016e120	bl	__ZN31ccCircularlyOrderedSubstituents19CircularSubstituentC2EiRK9ccPoint2D
000000000016e124	ldp	x8, x9, [x19, #0x10]
000000000016e128	cmp	x8, x9
000000000016e12c	b.hs	0x16e15c
000000000016e130	stp	xzr, xzr, [x8, #0x10]
000000000016e134	str	xzr, [x8, #0x8]
000000000016e138	ldr	w9, [sp]
000000000016e13c	str	w9, [x8]
000000000016e140	ldr	d0, [sp, #0x8]
000000000016e144	str	d0, [x8, #0x8]
000000000016e148	ldr	q0, [sp, #0x10]
000000000016e14c	str	q0, [x8, #0x10]
000000000016e150	add	x8, x8, #0x20
000000000016e154	str	x8, [x19, #0x10]
000000000016e158	b	0x16e168
000000000016e15c	add	x0, x19, #0x8
000000000016e160	mov	x1, sp
000000000016e164	bl	__ZNSt3__16vectorIN31ccCircularlyOrderedSubstituents19CircularSubstituentENS_9allocatorIS2_EEE21__push_back_slow_pathIS2_EEvOT_
000000000016e168	ldp	x29, x30, [sp, #0x30]
000000000016e16c	ldp	x20, x19, [sp, #0x20]
000000000016e170	add	sp, sp, #0x40
000000000016e174	ret
```

### `ccCircularlyOrderedSubstituents::LoadOneAtom(int, double const&)`

- **符号原名**：`__ZN31ccCircularlyOrderedSubstituents11LoadOneAtomEiRKd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
000000000016ed38	sub	sp, sp, #0x40
000000000016ed3c	stp	x20, x19, [sp, #0x20]
000000000016ed40	stp	x29, x30, [sp, #0x30]
000000000016ed44	add	x29, sp, #0x30
000000000016ed48	mov	x19, x0
000000000016ed4c	mov	x0, sp
000000000016ed50	bl	__ZN31ccCircularlyOrderedSubstituents19CircularSubstituentC2EiRKd
000000000016ed54	ldp	x8, x9, [x19, #0x10]
000000000016ed58	cmp	x8, x9
000000000016ed5c	b.hs	0x16ed8c
000000000016ed60	stp	xzr, xzr, [x8, #0x10]
000000000016ed64	str	xzr, [x8, #0x8]
000000000016ed68	ldr	w9, [sp]
000000000016ed6c	str	w9, [x8]
000000000016ed70	ldr	d0, [sp, #0x8]
000000000016ed74	str	d0, [x8, #0x8]
000000000016ed78	ldr	q0, [sp, #0x10]
000000000016ed7c	str	q0, [x8, #0x10]
000000000016ed80	add	x8, x8, #0x20
000000000016ed84	str	x8, [x19, #0x10]
000000000016ed88	b	0x16ed98
000000000016ed8c	add	x0, x19, #0x8
000000000016ed90	mov	x1, sp
000000000016ed94	bl	__ZNSt3__16vectorIN31ccCircularlyOrderedSubstituents19CircularSubstituentENS_9allocatorIS2_EEE21__push_back_slow_pathIS2_EEvOT_
000000000016ed98	ldp	x29, x30, [sp, #0x30]
000000000016ed9c	ldp	x20, x19, [sp, #0x20]
000000000016eda0	add	sp, sp, #0x40
000000000016eda4	ret
```

### `ccCircularlyOrderedSubstituents::Sector(int) const`

- **符号原名**：`__ZNK31ccCircularlyOrderedSubstituents6SectorEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000016e6f8	ldp	x10, x9, [x0, #0x8]
000000000016e6fc	sub	x9, x9, x10
000000000016e700	lsr	x9, x9, #5
000000000016e704	add	w11, w9, w1
000000000016e708	sdiv	w12, w11, w9
000000000016e70c	msub	w11, w12, w9, w11
000000000016e710	ldr	w12, [x0, #0x20]
000000000016e714	add	w11, w11, w9
000000000016e718	cmp	w12, #0x1
000000000016e71c	cinc	w12, w11, eq
000000000016e720	cinc	w11, w11, ne
000000000016e724	sdiv	w13, w12, w9
000000000016e728	msub	w12, w13, w9, w12
000000000016e72c	sxtw	x12, w12
000000000016e730	add	x12, x10, x12, lsl #5
000000000016e734	ldr	d0, [x12, #0x8]
000000000016e738	sdiv	w12, w11, w9
000000000016e73c	msub	w9, w12, w9, w11
000000000016e740	sxtw	x9, w9
000000000016e744	add	x9, x10, x9, lsl #5
000000000016e748	ldr	d1, [x9, #0x8]
000000000016e74c	stp	d0, d1, [x8]
000000000016e750	ret
```

### `ccCircularlyOrderedSubstituents::ccCircularlyOrderedSubstituents(ccMolecule const&, int, cs::CW_Sense, ccSet const*)`

- **符号原名**：`__ZN31ccCircularlyOrderedSubstituentsC2ERK10ccMoleculeiN2cs8CW_SenseEPK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000000112c0	stp	x20, x19, [sp, #-0x20]!
00000000000112c4	stp	x29, x30, [sp, #0x10]
00000000000112c8	add	x29, sp, #0x10
00000000000112cc	mov	x19, x0
00000000000112d0	mov	x20, x0
00000000000112d4	str	xzr, [x20, #0x8]!
00000000000112d8	stp	xzr, xzr, [x0, #0x10]
00000000000112dc	bl	__ZN31ccCircularlyOrderedSubstituents10InitializeERK10ccMoleculeiN2cs8CW_SenseEPK5ccSet
00000000000112e0	mov	x0, x19
00000000000112e4	ldp	x29, x30, [sp, #0x10]
00000000000112e8	ldp	x20, x19, [sp], #0x20
00000000000112ec	ret
00000000000112f0	mov	x8, x20
00000000000112f4	mov	x20, x0
00000000000112f8	ldr	x0, [x8]
00000000000112fc	cbz	x0, 0x11308
0000000000011300	str	x0, [x19, #0x10]
0000000000011304	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000011308	mov	x0, x20
000000000001130c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccCircularlyOrderedSubstituents::ccCircularlyOrderedSubstituents(ccMolecule const&, int, int*, int*, cs::CW_Sense)`

- **符号原名**：`__ZN31ccCircularlyOrderedSubstituentsC2ERK10ccMoleculeiPiS3_N2cs8CW_SenseE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
0000000000147348	stp	x20, x19, [sp, #-0x20]!
000000000014734c	stp	x29, x30, [sp, #0x10]
0000000000147350	add	x29, sp, #0x10
0000000000147354	mov	x19, x0
0000000000147358	mov	x20, x0
000000000014735c	str	xzr, [x20, #0x8]!
0000000000147360	stp	xzr, xzr, [x0, #0x10]
0000000000147364	bl	__ZN31ccCircularlyOrderedSubstituents10InitializeERK10ccMoleculeiPiS3_N2cs8CW_SenseE
0000000000147368	mov	x0, x19
000000000014736c	ldp	x29, x30, [sp, #0x10]
0000000000147370	ldp	x20, x19, [sp], #0x20
0000000000147374	ret
0000000000147378	mov	x8, x20
000000000014737c	mov	x20, x0
0000000000147380	ldr	x0, [x8]
0000000000147384	cbz	x0, 0x147390
0000000000147388	str	x0, [x19, #0x10]
000000000014738c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000147390	mov	x0, x20
0000000000147394	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccCircularlyOrderedSubstituents::AvgBndLen() const`

- **符号原名**：`__ZNK31ccCircularlyOrderedSubstituents9AvgBndLenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000016e754	ldp	x10, x9, [x0, #0x8]
000000000016e758	sub	x8, x9, x10
000000000016e75c	lsr	x8, x8, #5
000000000016e760	cbz	w8, 0x16e798
000000000016e764	movi	d0, #0000000000000000
000000000016e768	cmp	x10, x9
000000000016e76c	b.eq	0x16e78c
000000000016e770	ldp	d1, d2, [x10, #0x10]
000000000016e774	fmul	d2, d2, d2
000000000016e778	fmadd	d1, d1, d1, d2
000000000016e77c	fsqrt	d1, d1
000000000016e780	fadd	d0, d0, d1
000000000016e784	add	x10, x10, #0x20
000000000016e788	b	0x16e768
000000000016e78c	scvtf	d1, w8
000000000016e790	fdiv	d0, d0, d1
000000000016e794	ret
000000000016e798	fmov	d0, #1.00000000
000000000016e79c	ret
```

### `ccCircularlyOrderedSubstituents::ccCircularlyOrderedSubstituents()`

- **符号原名**：`__ZN31ccCircularlyOrderedSubstituentsC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
000000000016dea0	mov	w8, #-0x1
000000000016dea4	str	w8, [x0]
000000000016dea8	stp	xzr, xzr, [x0, #0x10]
000000000016deac	str	xzr, [x0, #0x8]
000000000016deb0	stur	xzr, [x0, #0x1d]
000000000016deb4	ret
```

### `ccCircularlyOrderedSubstituents::ccCircularlyOrderedSubstituents()`

- **符号原名**：`__ZN31ccCircularlyOrderedSubstituentsC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
000000000016deb8	mov	w8, #-0x1
000000000016debc	str	w8, [x0]
000000000016dec0	stp	xzr, xzr, [x0, #0x10]
000000000016dec4	str	xzr, [x0, #0x8]
000000000016dec8	stur	xzr, [x0, #0x1d]
000000000016decc	ret
```

