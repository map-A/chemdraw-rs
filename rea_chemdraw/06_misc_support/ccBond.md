# 类反汇编规范：`ccBond`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：19

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccBond::ccBond()` | 23 | Medium |
| `ccBond::ccBond()` | 1 | Trivial/Inline |
| `ccBond::ccBond(int, int, int)` | 27 | Medium |
| `ccBond::ccBond(int, int, int)` | 1 | Trivial/Inline |
| `ccBond::ccBond(ccBond const&)` | 25 | Medium |
| `ccBond::ccBond(ccBond const&)` | 1 | Trivial/Inline |
| `ccBond::operator=(ccBond const&)` | 17 | Medium |
| `ccBond::IsSpecialSingleBond() const` | 5 | Medium |
| `ccBond::IsVariableBond() const` | 17 | Medium |
| `ccBond::Delete()` | 5 | Medium |
| `ccBond::SetGStereo(ccGStereoCode, int)` | 16 | Medium |
| `ccBond::ValidateAllTypes(ccValidationPacket&, int)` | 226 | Complex |
| `ccBond::Validate(ccValidationPacket&, int)` | 1 | Trivial/Inline |
| `ccBond::~ccBond()` | 1 | Trivial/Inline |
| `ccBond::~ccBond()` | 5 | Medium |
| `ccBond::ObjType() const` | 2 | Trivial/Inline |
| `ccBond::Clone() const` | 18 | Medium |
| `ccBond::IsQuery() const` | 2 | Trivial/Inline |
| `ccBond::ShouldBeQueryBondType() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccBond::ValidateAllTypes(ccValidationPacket&, int)`

- **符号原名**：`__ZN6ccBond16ValidateAllTypesER18ccValidationPacketi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：226 行

```asm
00000000006b3638	sub	sp, sp, #0x60
00000000006b363c	stp	x24, x23, [sp, #0x20]
00000000006b3640	stp	x22, x21, [sp, #0x30]
00000000006b3644	stp	x20, x19, [sp, #0x40]
00000000006b3648	stp	x29, x30, [sp, #0x50]
00000000006b364c	add	x29, sp, #0x50
00000000006b3650	mov	x21, x2
00000000006b3654	mov	x19, x1
00000000006b3658	mov	x20, x0
00000000006b365c	ldr	w22, [x0, #0x1c]
00000000006b3660	ldr	x8, [x0]
00000000006b3664	ldr	x8, [x8, #0x28]
00000000006b3668	blr	x8
00000000006b366c	cmp	w22, #0x7
00000000006b3670	cset	w8, ne
00000000006b3674	cmp	w22, #0x8
00000000006b3678	b.hi	0x6b371c
00000000006b367c	orr	w8, w8, w0
00000000006b3680	tbz	w8, #0x0, 0x6b371c
00000000006b3684	ldp	w23, w8, [x20, #0x14]
00000000006b3688	cmp	w23, w8
00000000006b368c	b.ne	0x6b375c
00000000006b3690	mov	w0, #0x60
00000000006b3694	bl	0x889298 ; symbol stub for: __Znwm
00000000006b3698	mov	x22, x0
00000000006b369c	mov	x8, x21
00000000006b36a0	stp	x23, x8, [sp]
00000000006b36a4	mov	w1, #0x7e2
00000000006b36a8	bl	__ZN5ccErrC1Eiz
00000000006b36ac	add	x0, x19, #0x18
00000000006b36b0	mov	x1, x22
00000000006b36b4	bl	__Z6SetFREPP5ccErrS0_
00000000006b36b8	cmn	w21, #0x1
00000000006b36bc	b.eq	0x6b3940
00000000006b36c0	ldrb	w8, [x19, #0x10]
00000000006b36c4	cbz	w8, 0x6b3940
00000000006b36c8	ldr	x20, [x19, #0x8]
00000000006b36cc	cbz	x20, 0x6b3940
00000000006b36d0	ldr	x8, [x20]
00000000006b36d4	ldr	x8, [x8, #0x1a0]
00000000006b36d8	mov	x0, x20
00000000006b36dc	mov	x1, x21
00000000006b36e0	blr	x8
00000000006b36e4	cbz	x0, 0x6b36f4
00000000006b36e8	ldr	x8, [x0]
00000000006b36ec	ldr	x8, [x8, #0x8]
00000000006b36f0	blr	x8
00000000006b36f4	ldr	x8, [x20, #0xf8]
00000000006b36f8	str	xzr, [x8, w21, sxtw #3]
00000000006b36fc	ldr	x0, [x19, #0x8]
00000000006b3700	mov	x1, #0x0
00000000006b3704	mov	x2, #0x0
00000000006b3708	bl	__ZN10ccMolecule8CompressEPNSt3__16vectorIiNS0_9allocatorIiEEEES5_
00000000006b370c	ldr	x8, [x19, #0x20]
00000000006b3710	mov	w9, #0x1
00000000006b3714	strb	w9, [x8]
00000000006b3718	b	0x6b3940
00000000006b371c	mov	w0, #0x60
00000000006b3720	bl	0x889298 ; symbol stub for: __Znwm
00000000006b3724	mov	x22, x0
00000000006b3728	ldr	w8, [x20, #0x1c]
00000000006b372c	stp	x21, x8, [sp]
00000000006b3730	mov	w1, #0x812
00000000006b3734	bl	__ZN5ccErrC1Eiz
00000000006b3738	add	x0, x19, #0x18
00000000006b373c	mov	x1, x22
00000000006b3740	bl	__Z6SetFREPP5ccErrS0_
00000000006b3744	ldrb	w8, [x19, #0x10]
00000000006b3748	cbz	w8, 0x6b3940
00000000006b374c	mov	w8, #0x1
00000000006b3750	str	w8, [x20, #0x1c]
00000000006b3754	ldr	x9, [x19, #0x20]
00000000006b3758	b	0x6b38e8
00000000006b375c	ldr	w23, [x20, #0x24]
00000000006b3760	cmp	w23, #0x8
00000000006b3764	b.hs	0x6b37e4
00000000006b3768	ldr	w23, [x20, #0x28]
00000000006b376c	ubfx	w24, w23, #12, #3
00000000006b3770	cmp	w24, #0x4
00000000006b3774	b.hs	0x6b381c
00000000006b3778	cmp	w23, #0x10, lsl #12
00000000006b377c	b.hs	0x6b3860
00000000006b3780	ubfx	w23, w23, #2, #4
00000000006b3784	cmp	w23, #0x5
00000000006b3788	b.hs	0x6b3898
00000000006b378c	ldr	w23, [x20, #0x20]
00000000006b3790	cmp	w23, #0xa
00000000006b3794	b.hs	0x6b38f0
00000000006b3798	cmp	w23, #0x9
00000000006b379c	b.hi	0x6b37b4
00000000006b37a0	mov	w8, #0x1
00000000006b37a4	lsl	w9, w8, w23
00000000006b37a8	mov	w10, #0x301
00000000006b37ac	tst	w9, w10
00000000006b37b0	b.ne	0x6b3950
00000000006b37b4	ldr	w24, [x20, #0x1c]
00000000006b37b8	mov	w8, #0x1
00000000006b37bc	cmp	w24, #0x1
00000000006b37c0	b.eq	0x6b3950
00000000006b37c4	cmp	w24, #0x5
00000000006b37c8	b.eq	0x6b3950
00000000006b37cc	cmp	w24, #0x2
00000000006b37d0	b.ne	0x6b396c
00000000006b37d4	cmp	w23, #0x3
00000000006b37d8	b.ne	0x6b396c
00000000006b37dc	mov	w8, #0x1
00000000006b37e0	b	0x6b3950
00000000006b37e4	mov	w0, #0x60
00000000006b37e8	bl	0x889298 ; symbol stub for: __Znwm
00000000006b37ec	mov	x22, x0
00000000006b37f0	stp	x21, x23, [sp]
00000000006b37f4	adrp	x1, 649 ; 0x93c000
00000000006b37f8	add	x1, x1, #0x8cf ; literal pool for: "Bond %d's Reaction Center value [%d] out of range"
00000000006b37fc	bl	__ZN5ccErrC1EPKcz
00000000006b3800	add	x0, x19, #0x18
00000000006b3804	mov	x1, x22
00000000006b3808	bl	__Z6SetFREPP5ccErrS0_
00000000006b380c	ldrb	w8, [x19, #0x10]
00000000006b3810	cbz	w8, 0x6b3940
00000000006b3814	str	wzr, [x20, #0x24]
00000000006b3818	b	0x6b38e0
00000000006b381c	mov	w0, #0x60
00000000006b3820	bl	0x889298 ; symbol stub for: __Znwm
00000000006b3824	mov	x22, x0
00000000006b3828	adrp	x8, 649 ; 0x93c000
00000000006b382c	add	x8, x8, #0x901 ; literal pool for: "Bond[X]"
00000000006b3830	stp	x21, x24, [sp, #0x8]
00000000006b3834	str	x8, [sp]
00000000006b3838	mov	w1, #0x82f
00000000006b383c	bl	__ZN5ccErrC1Eiz
00000000006b3840	add	x0, x19, #0x18
00000000006b3844	mov	x1, x22
00000000006b3848	bl	__Z6SetFREPP5ccErrS0_
00000000006b384c	ldrb	w8, [x19, #0x10]
00000000006b3850	cbz	w8, 0x6b3940
00000000006b3854	ldr	w8, [x20, #0x28]
00000000006b3858	and	w8, w8, #0xffff8fff
00000000006b385c	b	0x6b38dc
00000000006b3860	mov	w0, #0x60
00000000006b3864	bl	0x889298 ; symbol stub for: __Znwm
00000000006b3868	mov	x22, x0
00000000006b386c	stp	x21, x23, [sp]
00000000006b3870	adrp	x1, 649 ; 0x93c000
00000000006b3874	add	x1, x1, #0x909 ; literal pool for: "Bond %d has unknown flags %ld"
00000000006b3878	bl	__ZN5ccErrC1EPKcz
00000000006b387c	add	x0, x19, #0x18
00000000006b3880	mov	x1, x22
00000000006b3884	bl	__Z6SetFREPP5ccErrS0_
00000000006b3888	ldrb	w8, [x19, #0x10]
00000000006b388c	cbz	w8, 0x6b3940
00000000006b3890	ldrh	w8, [x20, #0x28]
00000000006b3894	b	0x6b38dc
00000000006b3898	mov	w0, #0x60
00000000006b389c	bl	0x889298 ; symbol stub for: __Znwm
00000000006b38a0	mov	x22, x0
00000000006b38a4	adrp	x8, 646 ; 0x939000
00000000006b38a8	add	x8, x8, #0xa93 ; literal pool for: "Bond"
00000000006b38ac	stp	x21, x23, [sp, #0x8]
00000000006b38b0	str	x8, [sp]
00000000006b38b4	mov	w1, #0x82f
00000000006b38b8	bl	__ZN5ccErrC1Eiz
00000000006b38bc	add	x0, x19, #0x18
00000000006b38c0	mov	x1, x22
00000000006b38c4	bl	__Z6SetFREPP5ccErrS0_
00000000006b38c8	ldrb	w8, [x19, #0x10]
00000000006b38cc	cbz	w8, 0x6b3940
00000000006b38d0	ldr	w8, [x20, #0x28]
00000000006b38d4	and	w8, w8, #0xffffffc3
00000000006b38d8	orr	w8, w8, #0x10
00000000006b38dc	str	w8, [x20, #0x28]
00000000006b38e0	ldr	x9, [x19, #0x20]
00000000006b38e4	mov	w8, #0x1
00000000006b38e8	strb	w8, [x9]
00000000006b38ec	b	0x6b3950
00000000006b38f0	mov	w0, #0x60
00000000006b38f4	bl	0x889298 ; symbol stub for: __Znwm
00000000006b38f8	mov	x22, x0
00000000006b38fc	mov	x0, x23
00000000006b3900	mov	w1, #0x0
00000000006b3904	bl	__Z13ccStereoGChar13ccGStereoCodeb
00000000006b3908	sxtw	x8, w0
00000000006b390c	stp	x23, x8, [sp, #0x8]
00000000006b3910	str	x21, [sp]
00000000006b3914	adrp	x1, 649 ; 0x93c000
00000000006b3918	add	x1, x1, #0x927 ; literal pool for: "Bond %d has illegal graphical stereo code [%d/%c]"
00000000006b391c	mov	x0, x22
00000000006b3920	bl	__ZN5ccErrC1EPKcz
00000000006b3924	add	x0, x19, #0x18
00000000006b3928	mov	x1, x22
00000000006b392c	bl	__Z6SetFREPP5ccErrS0_
00000000006b3930	ldrb	w8, [x19, #0x10]
00000000006b3934	cbz	w8, 0x6b3940
00000000006b3938	str	wzr, [x20, #0x20]
00000000006b393c	b	0x6b38e0
00000000006b3940	ldr	x8, [x19, #0x20]
00000000006b3944	ldrb	w8, [x8]
00000000006b3948	cmp	w8, #0x0
00000000006b394c	cset	w8, ne
00000000006b3950	mov	x0, x8
00000000006b3954	ldp	x29, x30, [sp, #0x50]
00000000006b3958	ldp	x20, x19, [sp, #0x40]
00000000006b395c	ldp	x22, x21, [sp, #0x30]
00000000006b3960	ldp	x24, x23, [sp, #0x20]
00000000006b3964	add	sp, sp, #0x60
00000000006b3968	ret
00000000006b396c	mov	w0, #0x60
00000000006b3970	bl	0x889298 ; symbol stub for: __Znwm
00000000006b3974	mov	x22, x0
00000000006b3978	stp	x24, x23, [sp, #0x8]
00000000006b397c	str	x21, [sp]
00000000006b3980	adrp	x1, 649 ; 0x93c000
00000000006b3984	add	x1, x1, #0x959 ; literal pool for: "Bond %d (order %d) has incompatible graphical stereo code [%d]"
00000000006b3988	bl	__ZN5ccErrC1EPKcz
00000000006b398c	b	0x6b3924
00000000006b3990	b	0x6b39ac
00000000006b3994	b	0x6b39ac
00000000006b3998	b	0x6b39ac
00000000006b399c	b	0x6b39ac
00000000006b39a0	b	0x6b39ac
00000000006b39a4	b	0x6b39ac
00000000006b39a8	b	0x6b39ac
00000000006b39ac	mov	x19, x0
00000000006b39b0	mov	x0, x22
00000000006b39b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b39b8	mov	x0, x19
00000000006b39bc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccBond::ccBond(int, int, int)`

- **符号原名**：`__ZN6ccBondC2Eiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000006b07b4	stp	x22, x21, [sp, #-0x30]!
00000000006b07b8	stp	x20, x19, [sp, #0x10]
00000000006b07bc	stp	x29, x30, [sp, #0x20]
00000000006b07c0	add	x29, sp, #0x20
00000000006b07c4	mov	x20, x3
00000000006b07c8	mov	x21, x2
00000000006b07cc	mov	x22, x1
00000000006b07d0	mov	x19, x0
00000000006b07d4	bl	__ZN8ccObjectC2Ev
00000000006b07d8	adrp	x8, 805 ; 0x9d5000
00000000006b07dc	add	x8, x8, #0x778
00000000006b07e0	str	x8, [x0]
00000000006b07e4	stp	w22, w21, [x0, #0x14]
00000000006b07e8	str	xzr, [x0, #0x20]
00000000006b07ec	str	w20, [x0, #0x1c]
00000000006b07f0	add	x0, x0, #0x28
00000000006b07f4	bl	__ZN11ccBondFlagsC1Ev
00000000006b07f8	mov	x0, x19
00000000006b07fc	ldp	x29, x30, [sp, #0x20]
00000000006b0800	ldp	x20, x19, [sp, #0x10]
00000000006b0804	ldp	x22, x21, [sp], #0x30
00000000006b0808	ret
00000000006b080c	mov	x20, x0
00000000006b0810	mov	x0, x19
00000000006b0814	bl	__ZN8ccObjectD2Ev
00000000006b0818	mov	x0, x20
00000000006b081c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccBond::ccBond(ccBond const&)`

- **符号原名**：`__ZN6ccBondC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000006b0824	stp	x20, x19, [sp, #-0x20]!
00000000006b0828	stp	x29, x30, [sp, #0x10]
00000000006b082c	add	x29, sp, #0x10
00000000006b0830	mov	x20, x1
00000000006b0834	mov	x19, x0
00000000006b0838	bl	__ZN8ccObjectC2ERKS_
00000000006b083c	adrp	x8, 805 ; 0x9d5000
00000000006b0840	add	x8, x8, #0x778
00000000006b0844	str	x8, [x0]
00000000006b0848	ldur	q0, [x20, #0x14]
00000000006b084c	stur	q0, [x0, #0x14]
00000000006b0850	ldr	w8, [x20, #0x24]
00000000006b0854	str	w8, [x0, #0x24]
00000000006b0858	add	x0, x0, #0x28
00000000006b085c	add	x1, x20, #0x28
00000000006b0860	bl	__ZN11ccBondFlagsC1ERKS_
00000000006b0864	mov	x0, x19
00000000006b0868	ldp	x29, x30, [sp, #0x10]
00000000006b086c	ldp	x20, x19, [sp], #0x20
00000000006b0870	ret
00000000006b0874	mov	x20, x0
00000000006b0878	mov	x0, x19
00000000006b087c	bl	__ZN8ccObjectD2Ev
00000000006b0880	mov	x0, x20
00000000006b0884	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccBond::ccBond()`

- **符号原名**：`__ZN6ccBondC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000006b0754	stp	x20, x19, [sp, #-0x20]!
00000000006b0758	stp	x29, x30, [sp, #0x10]
00000000006b075c	add	x29, sp, #0x10
00000000006b0760	mov	x19, x0
00000000006b0764	bl	__ZN8ccObjectC2Ev
00000000006b0768	adrp	x8, 805 ; 0x9d5000
00000000006b076c	add	x8, x8, #0x778
00000000006b0770	str	x8, [x0]
00000000006b0774	adrp	x8, 696 ; 0x968000
00000000006b0778	ldr	q0, [x8, #0xa10]
00000000006b077c	stur	q0, [x0, #0x14]
00000000006b0780	str	wzr, [x0, #0x24]
00000000006b0784	add	x0, x0, #0x28
00000000006b0788	bl	__ZN11ccBondFlagsC1Ev
00000000006b078c	mov	x0, x19
00000000006b0790	ldp	x29, x30, [sp, #0x10]
00000000006b0794	ldp	x20, x19, [sp], #0x20
00000000006b0798	ret
00000000006b079c	mov	x20, x0
00000000006b07a0	mov	x0, x19
00000000006b07a4	bl	__ZN8ccObjectD2Ev
00000000006b07a8	mov	x0, x20
00000000006b07ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccBond::Clone() const`

- **符号原名**：`__ZNK6ccBond5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000006be780	stp	x20, x19, [sp, #-0x20]!
00000000006be784	stp	x29, x30, [sp, #0x10]
00000000006be788	add	x29, sp, #0x10
00000000006be78c	mov	x20, x0
00000000006be790	mov	w0, #0x30
00000000006be794	bl	0x889298 ; symbol stub for: __Znwm
00000000006be798	mov	x19, x0
00000000006be79c	mov	x1, x20
00000000006be7a0	bl	__ZN6ccBondC2ERKS_
00000000006be7a4	mov	x0, x19
00000000006be7a8	ldp	x29, x30, [sp, #0x10]
00000000006be7ac	ldp	x20, x19, [sp], #0x20
00000000006be7b0	ret
00000000006be7b4	mov	x20, x0
00000000006be7b8	mov	x0, x19
00000000006be7bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006be7c0	mov	x0, x20
00000000006be7c4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccBond::operator=(ccBond const&)`

- **符号原名**：`__ZN6ccBondaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000006b088c	stp	x20, x19, [sp, #-0x20]!
00000000006b0890	stp	x29, x30, [sp, #0x10]
00000000006b0894	add	x29, sp, #0x10
00000000006b0898	mov	x19, x0
00000000006b089c	cmp	x1, x0
00000000006b08a0	b.eq	0x6b08c0
00000000006b08a4	mov	x20, x1
00000000006b08a8	mov	x0, x19
00000000006b08ac	bl	__ZN8ccObjectaSERKS_
00000000006b08b0	ldur	q0, [x20, #0x14]
00000000006b08b4	stur	q0, [x19, #0x14]
00000000006b08b8	ldur	d0, [x20, #0x24]
00000000006b08bc	stur	d0, [x19, #0x24]
00000000006b08c0	mov	x0, x19
00000000006b08c4	ldp	x29, x30, [sp, #0x10]
00000000006b08c8	ldp	x20, x19, [sp], #0x20
00000000006b08cc	ret
```

### `ccBond::IsVariableBond() const`

- **符号原名**：`__ZNK6ccBond14IsVariableBondEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000006b08e4	stp	x20, x19, [sp, #-0x20]!
00000000006b08e8	stp	x29, x30, [sp, #0x10]
00000000006b08ec	add	x29, sp, #0x10
00000000006b08f0	mov	x19, x0
00000000006b08f4	ldr	x8, [x0]
00000000006b08f8	ldr	x8, [x8, #0x28]
00000000006b08fc	blr	x8
00000000006b0900	tbz	w0, #0x0, 0x6b090c
00000000006b0904	mov	w0, #0x1
00000000006b0908	b	0x6b091c
00000000006b090c	ldr	w8, [x19, #0x1c]
00000000006b0910	cmp	w8, #0x7
00000000006b0914	ccmp	w8, #0x0, #0x4, ne
00000000006b0918	cset	w0, eq
00000000006b091c	ldp	x29, x30, [sp, #0x10]
00000000006b0920	ldp	x20, x19, [sp], #0x20
00000000006b0924	ret
```

### `ccBond::SetGStereo(ccGStereoCode, int)`

- **符号原名**：`__ZN6ccBond10SetGStereoE13ccGStereoCodei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000006b0a2c	str	w1, [x0, #0x20]
00000000006b0a30	cmn	w2, #0x1
00000000006b0a34	b.eq	0x6b0a5c
00000000006b0a38	ldr	w8, [x0, #0x14]
00000000006b0a3c	cmp	w8, w2
00000000006b0a40	ccmp	w1, #0x6, #0x2, ne
00000000006b0a44	mov	w9, #0x1
00000000006b0a48	lsl	w9, w9, w1
00000000006b0a4c	mov	w10, #0x46
00000000006b0a50	and	w9, w9, w10
00000000006b0a54	ccmp	w9, #0x0, #0x4, ls
00000000006b0a58	b.ne	0x6b0a60
00000000006b0a5c	ret
00000000006b0a60	ldr	w9, [x0, #0x18]
00000000006b0a64	stp	w9, w8, [x0, #0x14]
00000000006b0a68	ret
```

### `ccBond::IsSpecialSingleBond() const`

- **符号原名**：`__ZNK6ccBond19IsSpecialSingleBondEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006b08d0	ldr	w8, [x0, #0x1c]
00000000006b08d4	cmp	w8, #0x5
00000000006b08d8	ccmp	w8, #0x8, #0x4, ne
00000000006b08dc	cset	w0, eq
00000000006b08e0	ret
```

### `ccBond::Delete()`

- **符号原名**：`__ZN6ccBond6DeleteEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006b0970	cbz	x0, 0x6b0980
00000000006b0974	ldr	x8, [x0]
00000000006b0978	ldr	x1, [x8, #0x8]
00000000006b097c	br	x1
00000000006b0980	ret
```

### `ccBond::~ccBond()`

- **符号原名**：`__ZN6ccBondD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006be764	stp	x29, x30, [sp, #-0x10]!
00000000006be768	mov	x29, sp
00000000006be76c	bl	__ZN8ccObjectD2Ev
00000000006be770	ldp	x29, x30, [sp], #0x10
00000000006be774	b	0x889280 ; symbol stub for: __ZdlPv
```

