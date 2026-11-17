# 类反汇编规范：`ChemNmrCalculator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ChemNmrCalculator::Nucleus::~Nucleus()` | 12 | Medium |
| `ChemNmrCalculator::ChemNmrCalculator()` | 17 | Medium |
| `ChemNmrCalculator::ChemNmrCalculator()` | 1 | Trivial/Inline |
| `ChemNmrCalculator::GetInstance()` | 38 | Complex |
| `ChemNmrCalculator::FreeInstance()` | 11 | Medium |
| `ChemNmrCalculator::Calculate(CdSelection const&, ChemNmrCalculator::Nucleus const&, ChemNmrResults**)` | 175 | Complex |
| `ChemNmrCalculator::ConvertForChemNmr(CDObjectSet<CDObject> const&, ChemNmrMoleculeImpl**, int&, int&, ChemNmrCalculator::Nucleus const&)` | 460 | Complex |
| `ChemNmrCalculator::Nucleus::operator==(ChemNmrCalculator::Nucleus const&) const` | 39 | Complex |
| `ChemNmrCalculator::MakeLocalCopyOfObjects(CdSelection const&, DocumentMac*)` | 141 | Complex |
| `ChemNmrCalculator::BteTypeToChemNmrBondType(BondTabEntry const&)` | 10 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ChemNmrCalculator::ConvertForChemNmr(CDObjectSet<CDObject> const&, ChemNmrMoleculeImpl**, int&, int&, ChemNmrCalculator::Nucleus const&)`

- **符号原名**：`__ZN17ChemNmrCalculator17ConvertForChemNmrERK11CDObjectSetI8CDObjectEPP19ChemNmrMoleculeImplRiS8_RKNS_7NucleusE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：460 行

```asm
00000000000c37dc	stp	x28, x27, [sp, #-0x60]!
00000000000c37e0	stp	x26, x25, [sp, #0x10]
00000000000c37e4	stp	x24, x23, [sp, #0x20]
00000000000c37e8	stp	x22, x21, [sp, #0x30]
00000000000c37ec	stp	x20, x19, [sp, #0x40]
00000000000c37f0	stp	x29, x30, [sp, #0x50]
00000000000c37f4	add	x29, sp, #0x50
00000000000c37f8	sub	sp, sp, #0x3c0
00000000000c37fc	stp	x3, x4, [sp, #0x18]
00000000000c3800	mov	x24, x2
00000000000c3804	ldr	x8, [x1, #0x10]
00000000000c3808	cbz	x8, 0xc3b34
00000000000c380c	mov	x26, x1
00000000000c3810	ldr	x8, [x1]
00000000000c3814	ldr	x8, [x8, #0x20]
00000000000c3818	ldr	x1, [x8, #0x70]
00000000000c381c	add	x0, sp, #0x160
00000000000c3820	mov	x2, x26
00000000000c3824	mov	w3, #0x0
00000000000c3828	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000000c382c	mov	w0, #0x90
00000000000c3830	bl	0x5759bc ; symbol stub for: __Znwm
00000000000c3834	mov	x23, x0
00000000000c3838	add	x1, sp, #0x160
00000000000c383c	mov	w2, #0x17
00000000000c3840	bl	__ZN20DerivedAtomBondTableC1ERK11CdSelectioni
00000000000c3844	ldp	x9, x8, [x23]
00000000000c3848	sub	x8, x8, x9
00000000000c384c	asr	x8, x8, #4
00000000000c3850	mov	x9, #0x4ec5
00000000000c3854	movk	x9, #0xc4ec, lsl #16
00000000000c3858	movk	x9, #0xec4e, lsl #32
00000000000c385c	movk	x9, #0x4ec4, lsl #48
00000000000c3860	mul	x20, x8, x9
00000000000c3864	cmp	w20, #0x1
00000000000c3868	b.lt	0xc3b40
00000000000c386c	str	x24, [sp, #0x10]
00000000000c3870	mov	w0, #0x90
00000000000c3874	bl	0x5759bc ; symbol stub for: __Znwm
00000000000c3878	mov	x19, x0
00000000000c387c	mov	x25, #0x0
00000000000c3880	mov	x21, #0x0
00000000000c3884	adrp	x8, 1474 ; 0x685000
00000000000c3888	add	x8, x8, #0xf68
00000000000c388c	mov	x9, x0
00000000000c3890	str	xzr, [x9, #0x10]!
00000000000c3894	add	x8, x8, #0x10
00000000000c3898	stp	x8, x9, [x0]
00000000000c389c	stp	xzr, xzr, [x0, #0x30]
00000000000c38a0	mov	x8, x0
00000000000c38a4	str	xzr, [x8, #0x28]!
00000000000c38a8	stp	xzr, x8, [x0, #0x18]
00000000000c38ac	mov	x8, x0
00000000000c38b0	str	xzr, [x8, #0x60]!
00000000000c38b4	stp	xzr, xzr, [x0, #0x40]
00000000000c38b8	str	wzr, [x0, #0x50]
00000000000c38bc	str	x8, [x0, #0x58]
00000000000c38c0	mov	x8, x0
00000000000c38c4	add	x9, sp, #0x88
00000000000c38c8	str	xzr, [x0, #0x88]
00000000000c38cc	str	xzr, [x8, #0x80]!
00000000000c38d0	add	x27, x9, #0x60
00000000000c38d4	sxtw	x9, w20
00000000000c38d8	str	x9, [sp, #0x8]
00000000000c38dc	stp	x23, x8, [x0, #0x70]
00000000000c38e0	and	x24, x20, #0xffffffff
00000000000c38e4	str	xzr, [sp, #0x158]
00000000000c38e8	adrp	x28, 1361 ; 0x614000
00000000000c38ec	add	x28, x28, #0xcff ; literal pool for: ""
00000000000c38f0	str	xzr, [x0, #0x68]
00000000000c38f4	cmp	x24, x21
00000000000c38f8	b.eq	0xc3b60
00000000000c38fc	ldr	x8, [x23]
00000000000c3900	add	x1, x8, x25
00000000000c3904	add	x0, sp, #0x88
00000000000c3908	bl	__ZN12AtomTabEntryC2ERKS_
00000000000c390c	mov	w0, #0x70
00000000000c3910	bl	0x5759bc ; symbol stub for: __Znwm
00000000000c3914	mov	x20, x0
00000000000c3918	add	w2, w21, #0x1
00000000000c391c	mov	x1, x19
00000000000c3920	bl	__ZN15ChemNmrAtomImplC1EP19ChemNmrMoleculeImpli
00000000000c3924	mov	x0, x19
00000000000c3928	mov	x1, x20
00000000000c392c	mov	x2, x26
00000000000c3930	mov	x3, x21
00000000000c3934	bl	__Z24AddMoleculeSproutedAtomsP19ChemNmrMoleculeImplP15ChemNmrAtomImplRK11CDObjectSetI8CDObjectEi
00000000000c3938	cbz	w0, 0xc3950
00000000000c393c	ldr	d0, [sp, #0xa8]
00000000000c3940	ldur	q1, [sp, #0xb0]
00000000000c3944	str	d0, [x20, #0x10]
00000000000c3948	stp	d1, d0, [x20, #0x18]
00000000000c394c	stur	q1, [x20, #0x28]
00000000000c3950	ldrsb	w8, [sp, #0xdd]
00000000000c3954	scvtf	d0, w8
00000000000c3958	str	d0, [x20, #0x38]
00000000000c395c	bl	0x573214 ; symbol stub for: __Z11csGetPTablev
00000000000c3960	ldrsh	w8, [sp, #0xa0]
00000000000c3964	cmp	w8, #0x1
00000000000c3968	b.lt	0xc39f4
00000000000c396c	ldp	x9, x10, [x0, #0x8]
00000000000c3970	sub	x10, x10, x9
00000000000c3974	lsr	x10, x10, #3
00000000000c3978	mov	w11, #0xaf8b
00000000000c397c	movk	w11, #0x8af8, lsl #16
00000000000c3980	mul	w10, w10, w11
00000000000c3984	cmp	w10, w8
00000000000c3988	b.le	0xc39f4
00000000000c398c	mov	w11, #0x118
00000000000c3990	umaddl	x10, w8, w11, x9
00000000000c3994	ldrsb	w10, [x10, #0x4f]
00000000000c3998	tbnz	w10, #0x1f, 0xc39e8
00000000000c399c	and	x9, x10, #0xff
00000000000c39a0	cbz	x9, 0xc39f4
00000000000c39a4	cmp	w8, #0x1
00000000000c39a8	b.ne	0xc3acc
00000000000c39ac	ldrh	w8, [sp, #0xd8]
00000000000c39b0	cmp	w8, #0x2
00000000000c39b4	b.ne	0xc3acc
00000000000c39b8	add	x0, sp, #0x70
00000000000c39bc	adrp	x1, 1362 ; 0x615000
00000000000c39c0	add	x1, x1, #0x903 ; literal pool for: "D"
00000000000c39c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c39c8	add	x0, x20, #0x40
00000000000c39cc	add	x1, sp, #0x70
00000000000c39d0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000c39d4	ldrsb	w8, [sp, #0x87]
00000000000c39d8	tbz	w8, #0x1f, 0xc3ae4
00000000000c39dc	ldr	x0, [sp, #0x70]
00000000000c39e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c39e4	b	0xc3ae4
00000000000c39e8	madd	x9, x8, x11, x9
00000000000c39ec	ldr	x9, [x9, #0x40]
00000000000c39f0	cbnz	x9, 0xc39a4
00000000000c39f4	add	x0, sp, #0x58
00000000000c39f8	mov	x1, x28
00000000000c39fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c3a00	add	x0, sp, #0x40
00000000000c3a04	mov	x1, x28
00000000000c3a08	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c3a0c	add	x0, sp, #0x28
00000000000c3a10	mov	x1, x28
00000000000c3a14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c3a18	add	x8, sp, #0x70
00000000000c3a1c	add	x1, sp, #0x88
00000000000c3a20	add	x2, sp, #0x58
00000000000c3a24	add	x3, sp, #0x40
00000000000c3a28	add	x4, sp, #0x28
00000000000c3a2c	mov	w0, #0x325
00000000000c3a30	bl	__Z14Rsrc_GetStringiRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
00000000000c3a34	add	x0, sp, #0x70
00000000000c3a38	bl	__ZN14OSErrException18CustomErrorMessageERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000c3a3c	mov	x22, x0
00000000000c3a40	ldrsb	w8, [sp, #0x87]
00000000000c3a44	tbz	w8, #0x1f, 0xc3a50
00000000000c3a48	ldr	x0, [sp, #0x70]
00000000000c3a4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c3a50	ldrsb	w8, [sp, #0x3f]
00000000000c3a54	tbz	w8, #0x1f, 0xc3a60
00000000000c3a58	ldr	x0, [sp, #0x28]
00000000000c3a5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c3a60	ldrsb	w8, [sp, #0x57]
00000000000c3a64	tbz	w8, #0x1f, 0xc3a70
00000000000c3a68	ldr	x0, [sp, #0x40]
00000000000c3a6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c3a70	ldrsb	w8, [sp, #0x6f]
00000000000c3a74	tbz	w8, #0x1f, 0xc3a80
00000000000c3a78	ldr	x0, [sp, #0x58]
00000000000c3a7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c3a80	mov	w20, #0x0
00000000000c3a84	ldr	x0, [sp, #0x140]
00000000000c3a88	cbz	x0, 0xc3a94
00000000000c3a8c	str	x0, [sp, #0x148]
00000000000c3a90	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c3a94	mov	x0, x27
00000000000c3a98	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
00000000000c3a9c	ldr	x0, [sp, #0xc0]
00000000000c3aa0	cbz	x0, 0xc3aac
00000000000c3aa4	str	x0, [sp, #0xc8]
00000000000c3aa8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c3aac	ldrsb	w8, [sp, #0x9f]
00000000000c3ab0	tbz	w8, #0x1f, 0xc3abc
00000000000c3ab4	ldr	x0, [sp, #0x88]
00000000000c3ab8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c3abc	add	x25, x25, #0xd0
00000000000c3ac0	add	x21, x21, #0x1
00000000000c3ac4	tbnz	w20, #0x0, 0xc38f4
00000000000c3ac8	b	0xc3c60
00000000000c3acc	bl	0x573214 ; symbol stub for: __Z11csGetPTablev
00000000000c3ad0	ldrsh	w1, [sp, #0xa0]
00000000000c3ad4	bl	0x57502c ; symbol stub for: __ZNK2cs15csPeriodicTable9GetSymbolEi
00000000000c3ad8	mov	x1, x0
00000000000c3adc	add	x0, x20, #0x40
00000000000c3ae0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000c3ae4	ldrh	w9, [sp, #0xa0]
00000000000c3ae8	ldrh	w8, [sp, #0xd8]
00000000000c3aec	cmp	w9, #0x6
00000000000c3af0	b.ne	0xc3afc
00000000000c3af4	ldr	x10, [sp, #0x18]
00000000000c3af8	cbz	w8, 0xc3b0c
00000000000c3afc	cmp	w9, #0x1
00000000000c3b00	b.ne	0xc3b18
00000000000c3b04	ldr	x10, [sp, #0x20]
00000000000c3b08	cbnz	w8, 0xc3b18
00000000000c3b0c	ldr	w8, [x10]
00000000000c3b10	add	w8, w8, #0x1
00000000000c3b14	str	w8, [x10]
00000000000c3b18	ldrsh	w8, [sp, #0xda]
00000000000c3b1c	ldr	x10, [sp, #0x20]
00000000000c3b20	ldr	w9, [x10]
00000000000c3b24	add	w8, w9, w8
00000000000c3b28	str	w8, [x10]
00000000000c3b2c	mov	w20, #0x1
00000000000c3b30	b	0xc3a84
00000000000c3b34	mov	x19, #0x0
00000000000c3b38	mov	w20, #0x0
00000000000c3b3c	b	0xc3d54
00000000000c3b40	str	xzr, [sp, #0x158]
00000000000c3b44	add	x0, sp, #0x158
00000000000c3b48	mov	x1, x23
00000000000c3b4c	bl	__ZNKSt3__114default_deleteI20DerivedAtomBondTableEclB8ue170006EPS1_
00000000000c3b50	mov	w20, #0x0
00000000000c3b54	mov	x19, #0x0
00000000000c3b58	mov	w21, #0x1
00000000000c3b5c	b	0xc3d28
00000000000c3b60	ldp	x9, x8, [x23, #0x18]
00000000000c3b64	sub	x8, x8, x9
00000000000c3b68	asr	x8, x8, #1
00000000000c3b6c	mov	x9, #-0x5555555555555556
00000000000c3b70	movk	x9, #0xaaab
00000000000c3b74	mul	x8, x8, x9
00000000000c3b78	cmp	w8, #0x1
00000000000c3b7c	b.lt	0xc3c54
00000000000c3b80	mov	x26, #0x0
00000000000c3b84	and	x9, x8, #0xffffffff
00000000000c3b88	lsl	x9, x9, #1
00000000000c3b8c	add	x8, x9, w8, uxtw
00000000000c3b90	lsl	x8, x8, #1
00000000000c3b94	str	x8, [sp, #0x20]
00000000000c3b98	ldr	x8, [x23, #0x18]
00000000000c3b9c	add	x8, x8, x26
00000000000c3ba0	ldrsh	w25, [x8]
00000000000c3ba4	ldrsh	w24, [x8, #0x2]
00000000000c3ba8	ldrb	w28, [x8, #0x4]
00000000000c3bac	ldrb	w27, [x8, #0x5]
00000000000c3bb0	mov	w0, #0x28
00000000000c3bb4	bl	0x5759bc ; symbol stub for: __Znwm
00000000000c3bb8	mov	x20, x0
00000000000c3bbc	mov	x1, x19
00000000000c3bc0	mov	w2, #-0x1
; ... (truncated 210 instructions)
```

### `ChemNmrCalculator::Calculate(CdSelection const&, ChemNmrCalculator::Nucleus const&, ChemNmrResults**)`

- **符号原名**：`__ZN17ChemNmrCalculator9CalculateERK11CdSelectionRKNS_7NucleusEPP14ChemNmrResults`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：175 行

```asm
00000000000c351c	sub	sp, sp, #0xa0
00000000000c3520	stp	d9, d8, [sp, #0x40]
00000000000c3524	stp	x26, x25, [sp, #0x50]
00000000000c3528	stp	x24, x23, [sp, #0x60]
00000000000c352c	stp	x22, x21, [sp, #0x70]
00000000000c3530	stp	x20, x19, [sp, #0x80]
00000000000c3534	stp	x29, x30, [sp, #0x90]
00000000000c3538	add	x29, sp, #0x90
00000000000c353c	mov	x21, x3
00000000000c3540	mov	x24, x2
00000000000c3544	mov	x20, x1
00000000000c3548	mov	w0, #0x80
00000000000c354c	bl	0x5759bc ; symbol stub for: __Znwm
00000000000c3550	mov	x19, x0
00000000000c3554	mov	x1, x20
00000000000c3558	mov	x2, x24
00000000000c355c	bl	__ZN14ChemNmrResultsC2ERK11CdSelectionRKN17ChemNmrCalculator7NucleusE
00000000000c3560	add	x1, x19, #0x18
00000000000c3564	add	x0, sp, #0x28
00000000000c3568	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000c356c	stp	xzr, xzr, [sp, #0x18]
00000000000c3570	add	x1, sp, #0x28
00000000000c3574	add	x2, sp, #0x20
00000000000c3578	add	x3, sp, #0x1c
00000000000c357c	add	x4, sp, #0x18
00000000000c3580	bl	__ZN17ChemNmrCalculator17ConvertForChemNmrERK11CDObjectSetI8CDObjectEPP19ChemNmrMoleculeImplRiS8_RKNS_7NucleusE
00000000000c3584	mov	x23, x0
00000000000c3588	ldr	x20, [sp, #0x20]
00000000000c358c	cbnz	w0, 0xc35b8
00000000000c3590	cbz	x20, 0xc35b8
00000000000c3594	adrp	x1, 1609 ; 0x70c000
00000000000c3598	add	x1, x1, #0x878
00000000000c359c	mov	x0, x24
00000000000c35a0	bl	__ZNK17ChemNmrCalculator7NucleuseqERKS0_
00000000000c35a4	cbz	w0, 0xc35d0
00000000000c35a8	ldr	w8, [sp, #0x1c]
00000000000c35ac	cbnz	w8, 0xc35d8
00000000000c35b0	mov	w23, #0x324
00000000000c35b4	b	0xc36f0
00000000000c35b8	str	x19, [x21]
00000000000c35bc	cbnz	x20, 0xc36ec
00000000000c35c0	ldr	x1, [sp, #0x30]
00000000000c35c4	add	x0, sp, #0x28
00000000000c35c8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000c35cc	b	0xc3720
00000000000c35d0	ldr	w8, [sp, #0x18]
00000000000c35d4	cbz	w8, 0xc36a8
00000000000c35d8	mov	w0, #0x50
00000000000c35dc	bl	0x5759bc ; symbol stub for: __Znwm
00000000000c35e0	mov	x22, x0
00000000000c35e4	bl	__ZN7ChemNMR7ResultsC1Ev
00000000000c35e8	adrp	x1, 1609 ; 0x70c000
00000000000c35ec	add	x1, x1, #0x878
00000000000c35f0	mov	x0, x24
00000000000c35f4	bl	__ZNK17ChemNmrCalculator7NucleuseqERKS0_
00000000000c35f8	mov	x23, x0
00000000000c35fc	adrp	x8, 1364 ; 0x617000
00000000000c3600	add	x8, x8, #0x899 ; literal pool for: "nmrHSystemData"
00000000000c3604	adrp	x9, 1364 ; 0x617000
00000000000c3608	add	x9, x9, #0x8a8 ; literal pool for: "nmrCSystemData"
00000000000c360c	cmp	w0, #0x0
00000000000c3610	csel	x0, x9, x8, ne
00000000000c3614	bl	__Z11GetPrefBoolPKc
00000000000c3618	mov	x24, x0
00000000000c361c	adrp	x0, 1364 ; 0x617000
00000000000c3620	add	x0, x0, #0x8b7 ; literal pool for: "nmrHFrequency"
00000000000c3624	bl	__Z13GetPrefDoublePKc
00000000000c3628	fmov	d8, d0
00000000000c362c	adrp	x0, 1364 ; 0x617000
00000000000c3630	add	x0, x0, #0x8c5 ; literal pool for: "nmrHSolvent"
00000000000c3634	bl	__Z14GetPrefIntegerPKc
00000000000c3638	mov	x25, x0
00000000000c363c	adrp	x0, 1364 ; 0x617000
00000000000c3640	add	x0, x0, #0x8d1 ; literal pool for: "nmrHUserData"
00000000000c3644	bl	__Z11GetPrefBoolPKc
00000000000c3648	mov	x5, x0
00000000000c364c	adrp	x8, 1223 ; 0x58a000
00000000000c3650	ldr	d3, [x8, #0xd90]
00000000000c3654	mov	x8, sp
00000000000c3658	movi	d1, #0000000000000000
00000000000c365c	movi	d2, #0000000000000000
00000000000c3660	mov	x0, x20
00000000000c3664	mov	x1, x23
00000000000c3668	mov	x2, x22
00000000000c366c	fmov	d0, d8
00000000000c3670	mov	x3, x25
00000000000c3674	mov	x4, x24
00000000000c3678	mov	w6, #0x1389
00000000000c367c	bl	__Z7CalcNMRPN7ChemNMR8MoleculeEiPNS_7ResultsEdibbddid
00000000000c3680	ldrb	w8, [sp, #0x17]
00000000000c3684	sxtb	w9, w8
00000000000c3688	ldr	x10, [sp, #0x8]
00000000000c368c	cmp	w9, #0x0
00000000000c3690	csel	x8, x10, x8, lt
00000000000c3694	cbz	x8, 0xc36a0
00000000000c3698	ldr	x8, [x22, #0x18]
00000000000c369c	cbz	x8, 0xc36b0
00000000000c36a0	mov	w23, #0x0
00000000000c36a4	b	0xc36bc
00000000000c36a8	mov	w23, #0x323
00000000000c36ac	b	0xc36f0
00000000000c36b0	mov	x0, sp
00000000000c36b4	bl	__ZN14OSErrException18CustomErrorMessageERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000c36b8	mov	x23, x0
00000000000c36bc	mov	x0, x19
00000000000c36c0	mov	x1, x22
00000000000c36c4	mov	x2, x20
00000000000c36c8	bl	__ZN14ChemNmrResults17ProcessResultDataERN7ChemNMR7ResultsEP19ChemNmrMoleculeImplRKNSt3__112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEE
00000000000c36cc	ldrsb	w8, [sp, #0x17]
00000000000c36d0	tbz	w8, #0x1f, 0xc36dc
00000000000c36d4	ldr	x0, [sp]
00000000000c36d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c36dc	mov	x0, x22
00000000000c36e0	bl	__ZN7ChemNMR7ResultsD1Ev
00000000000c36e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c36e8	str	x19, [x21]
00000000000c36ec	mov	x19, #0x0
00000000000c36f0	ldr	x8, [x20]
00000000000c36f4	ldr	x8, [x8, #0x8]
00000000000c36f8	mov	x0, x20
00000000000c36fc	blr	x8
00000000000c3700	ldr	x1, [sp, #0x30]
00000000000c3704	add	x0, sp, #0x28
00000000000c3708	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000c370c	cbz	x19, 0xc3720
00000000000c3710	ldr	x8, [x19]
00000000000c3714	ldr	x8, [x8, #0x8]
00000000000c3718	mov	x0, x19
00000000000c371c	blr	x8
00000000000c3720	mov	x0, x23
00000000000c3724	ldp	x29, x30, [sp, #0x90]
00000000000c3728	ldp	x20, x19, [sp, #0x80]
00000000000c372c	ldp	x22, x21, [sp, #0x70]
00000000000c3730	ldp	x24, x23, [sp, #0x60]
00000000000c3734	ldp	x26, x25, [sp, #0x50]
00000000000c3738	ldp	d9, d8, [sp, #0x40]
00000000000c373c	add	sp, sp, #0xa0
00000000000c3740	ret
00000000000c3744	b	0xc3794
00000000000c3748	mov	x21, x0
00000000000c374c	mov	x0, x22
00000000000c3750	b	0xc37a0
00000000000c3754	mov	x21, x0
00000000000c3758	b	0xc37a4
00000000000c375c	mov	x21, x0
00000000000c3760	ldrsb	w8, [sp, #0x17]
00000000000c3764	tbz	w8, #0x1f, 0xc3798
00000000000c3768	ldr	x0, [sp]
00000000000c376c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c3770	b	0xc3798
00000000000c3774	mov	x21, x0
00000000000c3778	b	0xc37b4
00000000000c377c	mov	x21, x0
00000000000c3780	b	0xc37c0
00000000000c3784	mov	x21, x0
00000000000c3788	mov	x0, x19
00000000000c378c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c3790	b	0xc37d0
00000000000c3794	mov	x21, x0
00000000000c3798	mov	x0, x22
00000000000c379c	bl	__ZN7ChemNMR7ResultsD1Ev
00000000000c37a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c37a4	ldr	x8, [x20]
00000000000c37a8	ldr	x8, [x8, #0x8]
00000000000c37ac	mov	x0, x20
00000000000c37b0	blr	x8
00000000000c37b4	ldr	x1, [sp, #0x30]
00000000000c37b8	add	x0, sp, #0x28
00000000000c37bc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000c37c0	ldr	x8, [x19]
00000000000c37c4	ldr	x8, [x8, #0x8]
00000000000c37c8	mov	x0, x19
00000000000c37cc	blr	x8
00000000000c37d0	mov	x0, x21
00000000000c37d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemNmrCalculator::MakeLocalCopyOfObjects(CdSelection const&, DocumentMac*)`

- **符号原名**：`__ZN17ChemNmrCalculator22MakeLocalCopyOfObjectsERK11CdSelectionP11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：141 行

```asm
00000000000c48e0	sub	sp, sp, #0xa0
00000000000c48e4	stp	x26, x25, [sp, #0x50]
00000000000c48e8	stp	x24, x23, [sp, #0x60]
00000000000c48ec	stp	x22, x21, [sp, #0x70]
00000000000c48f0	stp	x20, x19, [sp, #0x80]
00000000000c48f4	stp	x29, x30, [sp, #0x90]
00000000000c48f8	add	x29, sp, #0x90
00000000000c48fc	mov	x20, x2
00000000000c4900	mov	x22, x1
00000000000c4904	mov	x19, x8
00000000000c4908	mov	x0, x2
00000000000c490c	bl	__ZNK12DocumentBase10AllObjectsEv
00000000000c4910	ldr	x8, [x0]
00000000000c4914	ldr	x8, [x8, #0x10]
00000000000c4918	blr	x8
00000000000c491c	mov	x1, x0
00000000000c4920	add	x0, sp, #0x38
00000000000c4924	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000c4928	mov	x0, x20
00000000000c492c	bl	__ZN12DocumentBase11GetMainPageEv
00000000000c4930	mov	x21, x0
00000000000c4934	mov	x0, x22
00000000000c4938	bl	__ZNK11CdSelection20GetCDXDocumentObjectEv
00000000000c493c	mov	x22, x0
00000000000c4940	stp	xzr, xzr, [sp, #0x20]
00000000000c4944	str	xzr, [sp, #0x30]
00000000000c4948	adrp	x1, 1360 ; 0x614000
00000000000c494c	add	x1, x1, #0xcff ; literal pool for: ""
00000000000c4950	add	x0, sp, #0x8
00000000000c4954	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c4958	add	x5, sp, #0x20
00000000000c495c	add	x7, sp, #0x8
00000000000c4960	mov	x0, x21
00000000000c4964	mov	x1, x22
00000000000c4968	mov	w2, #0x1
00000000000c496c	mov	w3, #0x2
00000000000c4970	mov	x4, #0x0
00000000000c4974	mov	x6, #0x0
00000000000c4978	bl	__Z7ReadCDXP4PagePK11CDXDocument11CDXReadType15PastePreferencePNSt3__13mapIiP6CDAtomNS6_4lessIiEENS6_9allocatorINS6_4pairIKiS9_EEEEEERKN2cs15PointTemplate3DIdEEPbRKNS6_12basic_stringIcNS6_11char_traitsIcEENSC_IcEEEE
00000000000c497c	ldrsb	w8, [sp, #0x1f]
00000000000c4980	tbz	w8, #0x1f, 0xc498c
00000000000c4984	ldr	x0, [sp, #0x8]
00000000000c4988	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c498c	mov	x0, x20
00000000000c4990	bl	__ZNK12DocumentBase10AllObjectsEv
00000000000c4994	ldr	x8, [x0]
00000000000c4998	ldr	x8, [x8, #0x10]
00000000000c499c	blr	x8
00000000000c49a0	mov	x1, x0
00000000000c49a4	mov	x0, x19
00000000000c49a8	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000c49ac	add	x1, sp, #0x38
00000000000c49b0	mov	x0, x19
00000000000c49b4	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
00000000000c49b8	mov	x24, x19
00000000000c49bc	ldr	x25, [x24], #0x8
00000000000c49c0	cmp	x25, x24
00000000000c49c4	b.eq	0xc4a5c
00000000000c49c8	adrp	x21, 1487 ; 0x693000
00000000000c49cc	add	x21, x21, #0x818
00000000000c49d0	adrp	x22, 1489 ; 0x695000
00000000000c49d4	add	x22, x22, #0xa68
00000000000c49d8	ldr	x0, [x25, #0x20]
00000000000c49dc	cbz	x0, 0xc4a24
00000000000c49e0	mov	x1, x21
00000000000c49e4	mov	x2, x22
00000000000c49e8	mov	x3, #0x0
00000000000c49ec	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000c49f0	cbz	x0, 0xc4a24
00000000000c49f4	mov	x23, x0
00000000000c49f8	bl	__ZNK6CDAtom9IsLabeledEv
00000000000c49fc	cbz	w0, 0xc4a24
00000000000c4a00	ldr	x8, [x23, #0xf8]
00000000000c4a04	ldr	x0, [x8, #0x1b0]
00000000000c4a08	ldr	x8, [x0]
00000000000c4a0c	ldr	x8, [x8, #0x30]
00000000000c4a10	blr	x8
00000000000c4a14	tbnz	w0, #0x0, 0xc4a24
00000000000c4a18	ldr	x0, [x23, #0xf8]
00000000000c4a1c	mov	w1, #0x1
00000000000c4a20	bl	__ZN6CDText21ExpandContractedLabelEb
00000000000c4a24	ldr	x9, [x25, #0x8]
00000000000c4a28	cbz	x9, 0xc4a3c
00000000000c4a2c	mov	x8, x9
00000000000c4a30	ldr	x9, [x9]
00000000000c4a34	cbnz	x9, 0xc4a2c
00000000000c4a38	b	0xc4a50
00000000000c4a3c	ldr	x8, [x25, #0x10]
00000000000c4a40	ldr	x9, [x8]
00000000000c4a44	cmp	x9, x25
00000000000c4a48	mov	x25, x8
00000000000c4a4c	b.ne	0xc4a3c
00000000000c4a50	mov	x25, x8
00000000000c4a54	cmp	x8, x24
00000000000c4a58	b.ne	0xc49d8
00000000000c4a5c	mov	x0, x20
00000000000c4a60	bl	__ZNK12DocumentBase10AllObjectsEv
00000000000c4a64	ldr	x8, [x0]
00000000000c4a68	ldr	x8, [x8, #0x10]
00000000000c4a6c	blr	x8
00000000000c4a70	mov	x2, x0
00000000000c4a74	cmp	x0, x19
00000000000c4a78	b.eq	0xc4a88
00000000000c4a7c	ldr	x1, [x2], #0x8
00000000000c4a80	mov	x0, x19
00000000000c4a84	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000000c4a88	add	x1, sp, #0x38
00000000000c4a8c	mov	x0, x19
00000000000c4a90	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
00000000000c4a94	mov	x0, x20
00000000000c4a98	bl	__ZN12DocumentBase11GetMainPageEv
00000000000c4a9c	bl	__ZN4Page14NothingLassoedEv
00000000000c4aa0	ldr	x1, [sp, #0x40]
00000000000c4aa4	add	x0, sp, #0x38
00000000000c4aa8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000c4aac	ldp	x29, x30, [sp, #0x90]
00000000000c4ab0	ldp	x20, x19, [sp, #0x80]
00000000000c4ab4	ldp	x22, x21, [sp, #0x70]
00000000000c4ab8	ldp	x24, x23, [sp, #0x60]
00000000000c4abc	ldp	x26, x25, [sp, #0x50]
00000000000c4ac0	add	sp, sp, #0xa0
00000000000c4ac4	ret
00000000000c4ac8	mov	x20, x0
00000000000c4acc	ldrsb	w8, [sp, #0x1f]
00000000000c4ad0	tbz	w8, #0x1f, 0xc4b00
00000000000c4ad4	ldr	x0, [sp, #0x8]
00000000000c4ad8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c4adc	b	0xc4b00
00000000000c4ae0	b	0xc4ae4
00000000000c4ae4	mov	x20, x0
00000000000c4ae8	b	0xc4b00
00000000000c4aec	b	0xc4af0
00000000000c4af0	mov	x20, x0
00000000000c4af4	ldr	x1, [x19, #0x8]
00000000000c4af8	mov	x0, x19
00000000000c4afc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000c4b00	ldr	x1, [sp, #0x40]
00000000000c4b04	add	x0, sp, #0x38
00000000000c4b08	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000c4b0c	mov	x0, x20
00000000000c4b10	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemNmrCalculator::Nucleus::operator==(ChemNmrCalculator::Nucleus const&) const`

- **符号原名**：`__ZNK17ChemNmrCalculator7NucleuseqERKS0_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
00000000000c3f0c	stp	x29, x30, [sp, #-0x10]!
00000000000c3f10	mov	x29, sp
00000000000c3f14	ldrb	w8, [x0, #0x17]
00000000000c3f18	sxtb	w9, w8
00000000000c3f1c	ldr	x10, [x0, #0x8]
00000000000c3f20	cmp	w9, #0x0
00000000000c3f24	csel	x2, x10, x8, lt
00000000000c3f28	ldrb	w10, [x1, #0x17]
00000000000c3f2c	sxtb	w9, w10
00000000000c3f30	ldr	x11, [x1, #0x8]
00000000000c3f34	cmp	w9, #0x0
00000000000c3f38	csel	x10, x11, x10, lt
00000000000c3f3c	cmp	x2, x10
00000000000c3f40	b.ne	0xc3f7c
00000000000c3f44	ldr	x10, [x1]
00000000000c3f48	cmp	w9, #0x0
00000000000c3f4c	csel	x1, x10, x1, lt
00000000000c3f50	tbnz	w8, #0x7, 0xc3f84
00000000000c3f54	cbz	x2, 0xc3f98
00000000000c3f58	sub	x9, x8, #0x1
00000000000c3f5c	ldrb	w8, [x0], #0x1
00000000000c3f60	ldrb	w10, [x1], #0x1
00000000000c3f64	cmp	w8, w10
00000000000c3f68	cset	w8, eq
00000000000c3f6c	ccmp	x9, #0x0, #0x4, eq
00000000000c3f70	sub	x9, x9, #0x1
00000000000c3f74	b.ne	0xc3f5c
00000000000c3f78	b	0xc3f9c
00000000000c3f7c	mov	w8, #0x0
00000000000c3f80	b	0xc3f9c
00000000000c3f84	ldr	x0, [x0]
00000000000c3f88	bl	0x575e84 ; symbol stub for: _memcmp
00000000000c3f8c	cmp	w0, #0x0
00000000000c3f90	cset	w8, eq
00000000000c3f94	b	0xc3f9c
00000000000c3f98	mov	w8, #0x1
00000000000c3f9c	mov	x0, x8
00000000000c3fa0	ldp	x29, x30, [sp], #0x10
00000000000c3fa4	ret
```

### `ChemNmrCalculator::GetInstance()`

- **符号原名**：`__ZN17ChemNmrCalculator11GetInstanceEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000000c3414	stp	x22, x21, [sp, #-0x30]!
00000000000c3418	stp	x20, x19, [sp, #0x10]
00000000000c341c	stp	x29, x30, [sp, #0x20]
00000000000c3420	add	x29, sp, #0x20
00000000000c3424	mov	w0, #0x10
00000000000c3428	bl	__Z18IsFeatureAvailable7Feature
00000000000c342c	cbz	w0, 0xc3454
00000000000c3430	adrp	x22, 1609 ; 0x70c000
00000000000c3434	ldr	x19, [x22, #0x870]
00000000000c3438	cbnz	x19, 0xc3458
00000000000c343c	mov	w0, #0x1
00000000000c3440	bl	0x5759bc ; symbol stub for: __Znwm
00000000000c3444	mov	x19, x0
00000000000c3448	bl	__ZN17ChemNmrCalculatorC2Ev
00000000000c344c	str	x19, [x22, #0x870]
00000000000c3450	b	0xc3458
00000000000c3454	mov	x19, #0x0
00000000000c3458	mov	x0, x19
00000000000c345c	ldp	x29, x30, [sp, #0x20]
00000000000c3460	ldp	x20, x19, [sp, #0x10]
00000000000c3464	ldp	x22, x21, [sp], #0x30
00000000000c3468	ret
00000000000c346c	mov	x21, x1
00000000000c3470	mov	x20, x0
00000000000c3474	mov	x0, x19
00000000000c3478	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c347c	b	0xc3488
00000000000c3480	mov	x21, x1
00000000000c3484	mov	x20, x0
00000000000c3488	mov	x0, x20
00000000000c348c	cmp	w21, #0x1
00000000000c3490	b.ne	0xc34a8
00000000000c3494	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000000c3498	str	xzr, [x22, #0x870]
00000000000c349c	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000000c34a0	ldr	x19, [x22, #0x870]
00000000000c34a4	b	0xc3458
00000000000c34a8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemNmrCalculator::ChemNmrCalculator()`

- **符号原名**：`__ZN17ChemNmrCalculatorC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000000c313c	stp	x20, x19, [sp, #-0x20]!
00000000000c3140	stp	x29, x30, [sp, #0x10]
00000000000c3144	add	x29, sp, #0x10
00000000000c3148	mov	x19, x0
00000000000c314c	bl	__Z17InitializeChemNmrv
00000000000c3150	strb	w0, [x19]
00000000000c3154	tbz	w0, #0x0, 0xc3168
00000000000c3158	mov	x0, x19
00000000000c315c	ldp	x29, x30, [sp, #0x10]
00000000000c3160	ldp	x20, x19, [sp], #0x20
00000000000c3164	ret
00000000000c3168	mov	w0, #0x1
00000000000c316c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000c3170	adrp	x1, 1471 ; 0x682000
00000000000c3174	add	x1, x1, #0x270
00000000000c3178	mov	x2, #0x0
00000000000c317c	bl	0x575a58 ; symbol stub for: ___cxa_throw
```

### `ChemNmrCalculator::Nucleus::~Nucleus()`

- **符号原名**：`__ZN17ChemNmrCalculator7NucleusD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000000c310c	stp	x20, x19, [sp, #-0x20]!
00000000000c3110	stp	x29, x30, [sp, #0x10]
00000000000c3114	add	x29, sp, #0x10
00000000000c3118	mov	x19, x0
00000000000c311c	ldrsb	w8, [x0, #0x17]
00000000000c3120	tbz	w8, #0x1f, 0xc312c
00000000000c3124	ldr	x0, [x19]
00000000000c3128	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c312c	mov	x0, x19
00000000000c3130	ldp	x29, x30, [sp, #0x10]
00000000000c3134	ldp	x20, x19, [sp], #0x20
00000000000c3138	ret
```

### `ChemNmrCalculator::FreeInstance()`

- **符号原名**：`__ZN17ChemNmrCalculator12FreeInstanceEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000000c34ac	stp	x20, x19, [sp, #-0x20]!
00000000000c34b0	stp	x29, x30, [sp, #0x10]
00000000000c34b4	add	x29, sp, #0x10
00000000000c34b8	adrp	x19, 1609 ; 0x70c000
00000000000c34bc	ldr	x0, [x19, #0x870]
00000000000c34c0	cbz	x0, 0xc34cc
00000000000c34c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c34c8	str	xzr, [x19, #0x870]
00000000000c34cc	ldp	x29, x30, [sp, #0x10]
00000000000c34d0	ldp	x20, x19, [sp], #0x20
00000000000c34d4	ret
```

### `ChemNmrCalculator::BteTypeToChemNmrBondType(BondTabEntry const&)`

- **符号原名**：`__ZN17ChemNmrCalculator24BteTypeToChemNmrBondTypeERK12BondTabEntry`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000000c4b14	ldrb	w8, [x1, #0x4]
00000000000c4b18	ldrb	w9, [x1, #0x5]
00000000000c4b1c	sub	w10, w8, #0x1
00000000000c4b20	cmp	w10, #0x3
00000000000c4b24	csinc	w10, w8, wzr, lo
00000000000c4b28	cmp	w9, #0x40
00000000000c4b2c	ccmp	w8, #0x2, #0x0, eq
00000000000c4b30	mov	w8, #0x4
00000000000c4b34	csel	w0, w8, w10, eq
00000000000c4b38	ret
```

