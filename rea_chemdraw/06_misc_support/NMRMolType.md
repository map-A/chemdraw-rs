# 类反汇编规范：`NMRMolType`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `NMRMolType::NMRMolType()` | 3 | Trivial/Inline |
| `NMRMolType::NMRMolType()` | 3 | Trivial/Inline |
| `NMRMolType::~NMRMolType()` | 30 | Medium |
| `NMRMolType::~NMRMolType()` | 1 | Trivial/Inline |
| `NMRMolType::NewAtom()` | 72 | Complex |
| `NMRMolType::ConvertNitro()` | 78 | Complex |
| `NMRMolType::sortNeighborsAndBonds(NMRAtomType*)` | 31 | Medium |
| `NMRMolType::SortAtomNeighbors()` | 21 | Medium |
| `NMRMolType::ToString()` | 174 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `NMRMolType::ToString()`

- **符号原名**：`__ZN10NMRMolType8ToStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：174 行

```asm
00000000000c29cc	sub	sp, sp, #0xa0
00000000000c29d0	stp	x24, x23, [sp, #0x60]
00000000000c29d4	stp	x22, x21, [sp, #0x70]
00000000000c29d8	stp	x20, x19, [sp, #0x80]
00000000000c29dc	stp	x29, x30, [sp, #0x90]
00000000000c29e0	add	x29, sp, #0x90
00000000000c29e4	mov	x20, x0
00000000000c29e8	mov	x19, x8
00000000000c29ec	ldp	x9, x8, [x0, #0x8]
00000000000c29f0	sub	x8, x8, x9
00000000000c29f4	lsr	x0, x8, #3
00000000000c29f8	add	x8, sp, #0x40
00000000000c29fc	mov	x1, #0x0
00000000000c2a00	bl	0x5743e4 ; symbol stub for: __ZN2cs8NumToStrEjPKc
00000000000c2a04	adrp	x2, 1365 ; 0x617000
00000000000c2a08	add	x2, x2, #0x839 ; literal pool for: "NMRMolType: NumAtoms="
00000000000c2a0c	add	x0, sp, #0x40
00000000000c2a10	mov	x1, #0x0
00000000000c2a14	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000000c2a18	ldr	q0, [x0]
00000000000c2a1c	ldr	x8, [x0, #0x10]
00000000000c2a20	str	x8, [x19, #0x10]
00000000000c2a24	str	q0, [x19]
00000000000c2a28	stp	xzr, xzr, [x0, #0x8]
00000000000c2a2c	str	xzr, [x0]
00000000000c2a30	ldrsb	w8, [sp, #0x57]
00000000000c2a34	tbz	w8, #0x1f, 0xc2a40
00000000000c2a38	ldr	x0, [sp, #0x40]
00000000000c2a3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c2a40	ldr	w0, [x20, #0x4]
00000000000c2a44	add	x8, sp, #0x8
00000000000c2a48	mov	x1, #0x0
00000000000c2a4c	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
00000000000c2a50	adrp	x2, 1365 ; 0x617000
00000000000c2a54	add	x2, x2, #0x84f ; literal pool for: " NumRings="
00000000000c2a58	add	x0, sp, #0x8
00000000000c2a5c	mov	x1, #0x0
00000000000c2a60	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000000c2a64	ldr	q0, [x0]
00000000000c2a68	ldr	x8, [x0, #0x10]
00000000000c2a6c	str	x8, [sp, #0x30]
00000000000c2a70	str	q0, [sp, #0x20]
00000000000c2a74	stp	xzr, xzr, [x0, #0x8]
00000000000c2a78	str	xzr, [x0]
00000000000c2a7c	adrp	x1, 1363 ; 0x615000
00000000000c2a80	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000000c2a84	add	x0, sp, #0x20
00000000000c2a88	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000000c2a8c	ldr	q0, [x0]
00000000000c2a90	ldr	x8, [x0, #0x10]
00000000000c2a94	str	x8, [sp, #0x50]
00000000000c2a98	str	q0, [sp, #0x40]
00000000000c2a9c	stp	xzr, xzr, [x0, #0x8]
00000000000c2aa0	str	xzr, [x0]
00000000000c2aa4	ldrb	w8, [sp, #0x57]
00000000000c2aa8	sxtb	w9, w8
00000000000c2aac	ldp	x10, x11, [sp, #0x40]
00000000000c2ab0	cmp	w9, #0x0
00000000000c2ab4	add	x9, sp, #0x40
00000000000c2ab8	csel	x1, x10, x9, lt
00000000000c2abc	csel	x2, x11, x8, lt
00000000000c2ac0	mov	x0, x19
00000000000c2ac4	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000000c2ac8	ldrsb	w8, [sp, #0x57]
00000000000c2acc	tbz	w8, #0x1f, 0xc2ad8
00000000000c2ad0	ldr	x0, [sp, #0x40]
00000000000c2ad4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c2ad8	ldrsb	w8, [sp, #0x37]
00000000000c2adc	tbz	w8, #0x1f, 0xc2ae8
00000000000c2ae0	ldr	x0, [sp, #0x20]
00000000000c2ae4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c2ae8	ldrsb	w8, [sp, #0x1f]
00000000000c2aec	tbz	w8, #0x1f, 0xc2af8
00000000000c2af0	ldr	x0, [sp, #0x8]
00000000000c2af4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c2af8	ldp	x8, x9, [x20, #0x8]
00000000000c2afc	sub	x9, x9, x8
00000000000c2b00	lsr	x9, x9, #3
00000000000c2b04	cmp	w9, #0x1
00000000000c2b08	b.lt	0xc2be4
00000000000c2b0c	mov	x23, #0x0
00000000000c2b10	adrp	x21, 1365 ; 0x617000
00000000000c2b14	add	x21, x21, #0x85a ; literal pool for: "  "
00000000000c2b18	add	x24, sp, #0x40
00000000000c2b1c	adrp	x22, 1363 ; 0x615000
00000000000c2b20	add	x22, x22, #0x98b ; literal pool for: "\n"
00000000000c2b24	ldr	x0, [x8, x23, lsl #3]
00000000000c2b28	add	x8, sp, #0x8
00000000000c2b2c	bl	__ZN11NMRAtomType8ToStringEv
00000000000c2b30	add	x0, sp, #0x8
00000000000c2b34	mov	x1, #0x0
00000000000c2b38	mov	x2, x21
00000000000c2b3c	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000000c2b40	ldr	q0, [x0]
00000000000c2b44	ldr	x8, [x0, #0x10]
00000000000c2b48	str	x8, [sp, #0x30]
00000000000c2b4c	str	q0, [sp, #0x20]
00000000000c2b50	stp	xzr, xzr, [x0, #0x8]
00000000000c2b54	str	xzr, [x0]
00000000000c2b58	add	x0, sp, #0x20
00000000000c2b5c	mov	x1, x22
00000000000c2b60	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000000c2b64	ldr	q0, [x0]
00000000000c2b68	ldr	x8, [x0, #0x10]
00000000000c2b6c	str	x8, [sp, #0x50]
00000000000c2b70	str	q0, [sp, #0x40]
00000000000c2b74	stp	xzr, xzr, [x0, #0x8]
00000000000c2b78	str	xzr, [x0]
00000000000c2b7c	ldrb	w8, [sp, #0x57]
00000000000c2b80	sxtb	w9, w8
00000000000c2b84	ldp	x10, x11, [sp, #0x40]
00000000000c2b88	cmp	w9, #0x0
00000000000c2b8c	csel	x1, x10, x24, lt
00000000000c2b90	csel	x2, x11, x8, lt
00000000000c2b94	mov	x0, x19
00000000000c2b98	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000000c2b9c	ldrsb	w8, [sp, #0x57]
00000000000c2ba0	tbz	w8, #0x1f, 0xc2bac
00000000000c2ba4	ldr	x0, [sp, #0x40]
00000000000c2ba8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c2bac	ldrsb	w8, [sp, #0x37]
00000000000c2bb0	tbz	w8, #0x1f, 0xc2bbc
00000000000c2bb4	ldr	x0, [sp, #0x20]
00000000000c2bb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c2bbc	ldrsb	w8, [sp, #0x1f]
00000000000c2bc0	tbz	w8, #0x1f, 0xc2bcc
00000000000c2bc4	ldr	x0, [sp, #0x8]
00000000000c2bc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c2bcc	add	x23, x23, #0x1
00000000000c2bd0	ldp	x8, x9, [x20, #0x8]
00000000000c2bd4	sub	x9, x9, x8
00000000000c2bd8	lsr	x9, x9, #3
00000000000c2bdc	cmp	x23, w9, sxtw
00000000000c2be0	b.lt	0xc2b24
00000000000c2be4	ldp	x29, x30, [sp, #0x90]
00000000000c2be8	ldp	x20, x19, [sp, #0x80]
00000000000c2bec	ldp	x22, x21, [sp, #0x70]
00000000000c2bf0	ldp	x24, x23, [sp, #0x60]
00000000000c2bf4	add	sp, sp, #0xa0
00000000000c2bf8	ret
00000000000c2bfc	b	0xc2c20
00000000000c2c00	b	0xc2c38
00000000000c2c04	b	0xc2c50
00000000000c2c08	b	0xc2c68
00000000000c2c0c	mov	x20, x0
00000000000c2c10	ldrsb	w8, [sp, #0x57]
00000000000c2c14	tbz	w8, #0x1f, 0xc2c7c
00000000000c2c18	ldr	x0, [sp, #0x40]
00000000000c2c1c	b	0xc2c78
00000000000c2c20	mov	x20, x0
00000000000c2c24	ldrsb	w8, [sp, #0x57]
00000000000c2c28	tbz	w8, #0x1f, 0xc2c3c
00000000000c2c2c	ldr	x0, [sp, #0x40]
00000000000c2c30	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c2c34	b	0xc2c3c
00000000000c2c38	mov	x20, x0
00000000000c2c3c	ldrsb	w8, [sp, #0x37]
00000000000c2c40	tbz	w8, #0x1f, 0xc2c54
00000000000c2c44	ldr	x0, [sp, #0x20]
00000000000c2c48	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c2c4c	b	0xc2c54
00000000000c2c50	mov	x20, x0
00000000000c2c54	ldrsb	w8, [sp, #0x1f]
00000000000c2c58	tbz	w8, #0x1f, 0xc2c6c
00000000000c2c5c	ldr	x0, [sp, #0x8]
00000000000c2c60	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c2c64	b	0xc2c6c
00000000000c2c68	mov	x20, x0
00000000000c2c6c	ldrsb	w8, [x19, #0x17]
00000000000c2c70	tbz	w8, #0x1f, 0xc2c7c
00000000000c2c74	ldr	x0, [x19]
00000000000c2c78	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c2c7c	mov	x0, x20
00000000000c2c80	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NMRMolType::ConvertNitro()`

- **符号原名**：`__ZN10NMRMolType12ConvertNitroEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：78 行

```asm
00000000000c27c4	ldp	x8, x9, [x0, #0x8]
00000000000c27c8	sub	x10, x9, x8
00000000000c27cc	lsr	x9, x10, #3
00000000000c27d0	cmp	w9, #0x1
00000000000c27d4	b.lt	0xc28f8
00000000000c27d8	mov	x9, #0x0
00000000000c27dc	ubfx	x10, x10, #3, #32
00000000000c27e0	mov	w11, #0xa
00000000000c27e4	mov	w12, #0x2
00000000000c27e8	mov	w13, #0xd
00000000000c27ec	ldr	x14, [x8, x9, lsl #3]
00000000000c27f0	ldr	w15, [x14]
00000000000c27f4	cmp	w15, #0xb
00000000000c27f8	b.ne	0xc28ec
00000000000c27fc	ldp	x15, x16, [x14, #0x38]
00000000000c2800	sub	x16, x16, x15
00000000000c2804	lsr	x17, x16, #2
00000000000c2808	cmp	w17, #0x1
00000000000c280c	b.lt	0xc28ec
00000000000c2810	mov	x0, #0x0
00000000000c2814	mov	w17, #0x0
00000000000c2818	ubfx	x1, x16, #2, #32
00000000000c281c	mov	w16, #-0x1
00000000000c2820	ldrsw	x2, [x15, x0, lsl #2]
00000000000c2824	ldr	x2, [x8, x2, lsl #3]
00000000000c2828	ldr	w2, [x2]
00000000000c282c	cmp	w2, #0x7
00000000000c2830	b.eq	0xc2874
00000000000c2834	cmp	w2, #0xf
00000000000c2838	b.eq	0xc285c
00000000000c283c	cmp	w2, #0xd
00000000000c2840	b.ne	0xc2880
00000000000c2844	ldr	x2, [x14, #0x50]
00000000000c2848	ldr	w2, [x2, x0, lsl #2]
00000000000c284c	cmp	w2, #0x2
00000000000c2850	b.ne	0xc2880
00000000000c2854	add	w17, w17, #0x1
00000000000c2858	b	0xc2874
00000000000c285c	ldr	x2, [x14, #0x50]
00000000000c2860	ldr	w2, [x2, x0, lsl #2]
00000000000c2864	cmp	w2, #0x1
00000000000c2868	b.ne	0xc2880
00000000000c286c	add	w17, w17, #0x1
00000000000c2870	and	x16, x0, #0xffffffff
00000000000c2874	add	x0, x0, #0x1
00000000000c2878	cmp	x1, x0
00000000000c287c	b.ne	0xc2820
00000000000c2880	cmp	w17, #0x2
00000000000c2884	b.ne	0xc28ec
00000000000c2888	tbnz	w16, #0x1f, 0xc28ec
00000000000c288c	str	w11, [x14]
00000000000c2890	str	wzr, [x14, #0x68]
00000000000c2894	ldr	x14, [x14, #0x50]
00000000000c2898	str	w12, [x14, x16, lsl #2]
00000000000c289c	ldrsw	x14, [x15, x16, lsl #2]
00000000000c28a0	ldr	x14, [x8, x14, lsl #3]
00000000000c28a4	str	w13, [x14]
00000000000c28a8	str	wzr, [x14, #0x68]
00000000000c28ac	ldp	x15, x16, [x14, #0x38]
00000000000c28b0	sub	x17, x16, x15
00000000000c28b4	lsr	x16, x17, #2
00000000000c28b8	cmp	w16, #0x1
00000000000c28bc	b.lt	0xc28ec
00000000000c28c0	mov	x16, #0x0
00000000000c28c4	ubfx	x17, x17, #2, #32
00000000000c28c8	lsl	x17, x17, #2
00000000000c28cc	ldr	w0, [x15, x16]
00000000000c28d0	cmp	x9, x0
00000000000c28d4	b.ne	0xc28e0
00000000000c28d8	ldr	x0, [x14, #0x50]
00000000000c28dc	str	w12, [x0, x16]
00000000000c28e0	add	x16, x16, #0x4
00000000000c28e4	cmp	x17, x16
00000000000c28e8	b.ne	0xc28cc
00000000000c28ec	add	x9, x9, #0x1
00000000000c28f0	cmp	x9, x10
00000000000c28f4	b.ne	0xc27ec
00000000000c28f8	ret
```

### `NMRMolType::NewAtom()`

- **符号原名**：`__ZN10NMRMolType7NewAtomEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
00000000000c26a4	stp	x22, x21, [sp, #-0x30]!
00000000000c26a8	stp	x20, x19, [sp, #0x10]
00000000000c26ac	stp	x29, x30, [sp, #0x20]
00000000000c26b0	add	x29, sp, #0x20
00000000000c26b4	mov	x19, x0
00000000000c26b8	mov	w0, #0x98
00000000000c26bc	bl	0x5759bc ; symbol stub for: __Znwm
00000000000c26c0	mov	x21, x0
00000000000c26c4	str	wzr, [x0]
00000000000c26c8	movi.2d	v0, #0000000000000000
00000000000c26cc	stur	q0, [x0, #0x8]
00000000000c26d0	stur	q0, [x0, #0x18]
00000000000c26d4	stur	q0, [x0, #0x24]
00000000000c26d8	stur	q0, [x0, #0x38]
00000000000c26dc	stur	q0, [x0, #0x48]
00000000000c26e0	stur	q0, [x0, #0x58]
00000000000c26e4	stur	q0, [x0, #0x68]
00000000000c26e8	stur	q0, [x0, #0x78]
00000000000c26ec	stur	q0, [x0, #0x88]
00000000000c26f0	mov	x0, x19
00000000000c26f4	ldr	x9, [x0, #0x18]!
00000000000c26f8	sub	x20, x0, #0x10
00000000000c26fc	ldur	x8, [x0, #-0x8]
00000000000c2700	cmp	x8, x9
00000000000c2704	b.eq	0xc2714
00000000000c2708	str	x21, [x8], #0x8
00000000000c270c	str	x8, [x19, #0x10]
00000000000c2710	b	0xc279c
00000000000c2714	ldr	x9, [x20]
00000000000c2718	sub	x8, x8, x9
00000000000c271c	asr	x22, x8, #3
00000000000c2720	add	x9, x22, #0x1
00000000000c2724	lsr	x10, x9, #61
00000000000c2728	cbnz	x10, 0xc27bc
00000000000c272c	asr	x10, x8, #2
00000000000c2730	cmp	x10, x9
00000000000c2734	csel	x9, x10, x9, hi
00000000000c2738	mov	x10, #0x7ffffffffffffff8
00000000000c273c	mov	x11, #0x1fffffffffffffff
00000000000c2740	cmp	x8, x10
00000000000c2744	csel	x1, x9, x11, lo
00000000000c2748	cbz	x1, 0xc2754
00000000000c274c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11NMRAtomTypeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000000c2750	b	0xc2758
00000000000c2754	mov	x0, #0x0
00000000000c2758	add	x10, x0, x22, lsl #3
00000000000c275c	add	x9, x0, x1, lsl #3
00000000000c2760	mov	x8, x10
00000000000c2764	str	x21, [x8], #0x8
00000000000c2768	ldp	x11, x0, [x19, #0x8]
00000000000c276c	cmp	x0, x11
00000000000c2770	b.eq	0xc2788
00000000000c2774	ldr	x12, [x0, #-0x8]!
00000000000c2778	str	x12, [x10, #-0x8]!
00000000000c277c	cmp	x0, x11
00000000000c2780	b.ne	0xc2774
00000000000c2784	ldr	x0, [x20]
00000000000c2788	stp	x10, x8, [x19, #0x8]
00000000000c278c	str	x9, [x19, #0x18]
00000000000c2790	cbz	x0, 0xc279c
00000000000c2794	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c2798	ldr	x8, [x19, #0x10]
00000000000c279c	ldr	x9, [x20]
00000000000c27a0	sub	x8, x8, x9
00000000000c27a4	lsr	x8, x8, #3
00000000000c27a8	sub	w0, w8, #0x1
00000000000c27ac	ldp	x29, x30, [sp, #0x20]
00000000000c27b0	ldp	x20, x19, [sp, #0x10]
00000000000c27b4	ldp	x22, x21, [sp], #0x30
00000000000c27b8	ret
00000000000c27bc	mov	x0, x20
00000000000c27c0	bl	__ZNKSt3__16vectorIP11NMRAtomTypeNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `NMRMolType::sortNeighborsAndBonds(NMRAtomType*)`

- **符号原名**：`__ZN10NMRMolType21sortNeighborsAndBondsEP11NMRAtomType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000000c28fc	ldp	x8, x9, [x1, #0x38]
00000000000c2900	sub	x9, x9, x8
00000000000c2904	lsr	x9, x9, #2
00000000000c2908	cmp	w9, #0x2
00000000000c290c	b.lt	0xc2974
00000000000c2910	mov	w10, #0x0
00000000000c2914	sub	w11, w9, #0x1
00000000000c2918	mov	x12, x11
00000000000c291c	mvn	w13, w10
00000000000c2920	add	w13, w13, w9
00000000000c2924	cmp	w13, #0x1
00000000000c2928	b.lt	0xc2964
00000000000c292c	mov	x13, #0x0
00000000000c2930	ubfiz	x14, x12, #2, #32
00000000000c2934	add	x15, x8, x13
00000000000c2938	ldp	w16, w17, [x15]
00000000000c293c	cmp	w16, w17
00000000000c2940	b.le	0xc2958
00000000000c2944	stp	w17, w16, [x15]
00000000000c2948	ldr	x15, [x1, #0x50]
00000000000c294c	ldr	d0, [x15, x13]
00000000000c2950	rev64.2s	v0, v0
00000000000c2954	str	d0, [x15, x13]
00000000000c2958	add	x13, x13, #0x4
00000000000c295c	cmp	x14, x13
00000000000c2960	b.ne	0xc2934
00000000000c2964	add	w10, w10, #0x1
00000000000c2968	sub	w12, w12, #0x1
00000000000c296c	cmp	w10, w11
00000000000c2970	b.ne	0xc291c
00000000000c2974	ret
```

### `NMRMolType::~NMRMolType()`

- **符号原名**：`__ZN10NMRMolTypeD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000000c2628	stp	x22, x21, [sp, #-0x30]!
00000000000c262c	stp	x20, x19, [sp, #0x10]
00000000000c2630	stp	x29, x30, [sp, #0x20]
00000000000c2634	add	x29, sp, #0x20
00000000000c2638	mov	x19, x0
00000000000c263c	ldp	x0, x8, [x0, #0x8]
00000000000c2640	cmp	x8, x0
00000000000c2644	b.eq	0xc2694
00000000000c2648	mov	x21, #0x0
00000000000c264c	ldr	x20, [x0, x21, lsl #3]
00000000000c2650	cbz	x20, 0xc2664
00000000000c2654	mov	x0, x20
00000000000c2658	bl	__ZN11NMRAtomTypeD2Ev
00000000000c265c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c2660	ldp	x0, x8, [x19, #0x8]
00000000000c2664	add	w21, w21, #0x1
00000000000c2668	sub	x9, x8, x0
00000000000c266c	cmp	x21, x9, asr #3
00000000000c2670	b.lo	0xc264c
00000000000c2674	cbz	x0, 0xc2680
00000000000c2678	str	x0, [x19, #0x10]
00000000000c267c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c2680	mov	x0, x19
00000000000c2684	ldp	x29, x30, [sp, #0x20]
00000000000c2688	ldp	x20, x19, [sp, #0x10]
00000000000c268c	ldp	x22, x21, [sp], #0x30
00000000000c2690	ret
00000000000c2694	mov	x0, x8
00000000000c2698	cbnz	x0, 0xc2678
00000000000c269c	b	0xc2680
```

### `NMRMolType::SortAtomNeighbors()`

- **符号原名**：`__ZN10NMRMolType17SortAtomNeighborsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000000c2978	stp	x20, x19, [sp, #-0x20]!
00000000000c297c	stp	x29, x30, [sp, #0x10]
00000000000c2980	add	x29, sp, #0x10
00000000000c2984	ldp	x8, x9, [x0, #0x8]
00000000000c2988	sub	x9, x9, x8
00000000000c298c	lsr	x9, x9, #3
00000000000c2990	cmp	w9, #0x1
00000000000c2994	b.lt	0xc29c0
00000000000c2998	mov	x19, x0
00000000000c299c	mov	x20, #0x0
00000000000c29a0	ldr	x1, [x8, x20, lsl #3]
00000000000c29a4	bl	__ZN10NMRMolType21sortNeighborsAndBondsEP11NMRAtomType
00000000000c29a8	add	x20, x20, #0x1
00000000000c29ac	ldp	x8, x9, [x19, #0x8]
00000000000c29b0	sub	x9, x9, x8
00000000000c29b4	lsr	x9, x9, #3
00000000000c29b8	cmp	x20, w9, sxtw
00000000000c29bc	b.lt	0xc29a0
00000000000c29c0	ldp	x29, x30, [sp, #0x10]
00000000000c29c4	ldp	x20, x19, [sp], #0x20
00000000000c29c8	ret
```

