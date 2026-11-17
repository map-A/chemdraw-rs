# 类反汇编规范：`CDXBracketExpanderForMolfile`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXBracketExpanderForMolfile::DuplicateAtom(int)` | 151 | Complex |
| `CDXBracketExpanderForMolfile::DuplicateBond(int, int, int)` | 52 | Complex |
| `CDXBracketExpanderForMolfile::DuplicateBonds(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)` | 132 | Complex |
| `CDXBracketExpanderForMolfile::MakeJoiningBond(int, int, int, int)` | 91 | Complex |
| `CDXBracketExpanderForMolfile::GetAtoms(int, int&, int&)` | 29 | Medium |
| `CDXBracketExpanderForMolfile::SetAtoms(int, int, int)` | 26 | Medium |
| `CDXBracketExpanderForMolfile::CleanupAfterExpansionOneRepeat(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)` | 1269 | Complex |
| `CDXBracketExpanderForMolfile::~CDXBracketExpanderForMolfile()` | 1 | Trivial/Inline |
| `CDXBracketExpanderForMolfile::~CDXBracketExpanderForMolfile()` | 5 | Medium |
| `CDXBracketExpanderForMolfile::~CDXBracketExpanderForMolfile()` | 19 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXBracketExpanderForMolfile::CleanupAfterExpansionOneRepeat(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)`

- **符号原名**：`__ZN28CDXBracketExpanderForMolfile30CleanupAfterExpansionOneRepeatERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1269 行

```asm
0000000000176624	stp	x28, x27, [sp, #-0x60]!
0000000000176628	stp	x26, x25, [sp, #0x10]
000000000017662c	stp	x24, x23, [sp, #0x20]
0000000000176630	stp	x22, x21, [sp, #0x30]
0000000000176634	stp	x20, x19, [sp, #0x40]
0000000000176638	stp	x29, x30, [sp, #0x50]
000000000017663c	add	x29, sp, #0x50
0000000000176640	sub	sp, sp, #0x2a0
0000000000176644	mov	x20, x1
0000000000176648	add	x22, sp, #0x98
000000000017664c	sub	x8, x29, #0x80
0000000000176650	add	x21, x8, #0x8
0000000000176654	stp	xzr, xzr, [x22, #0x1e0]
0000000000176658	str	x21, [x22, #0x1d8]
000000000017665c	ldr	x8, [x0, #0x90]
0000000000176660	ldr	w8, [x8, #0x10]
0000000000176664	stur	w8, [x29, #-0x84]
0000000000176668	str	x0, [sp, #0x28]
000000000017666c	add	x23, x0, #0x80
0000000000176670	cbz	w8, 0x1766a8
0000000000176674	mov	w19, #0x1b8
0000000000176678	sub	x0, x29, #0x80
000000000017667c	sub	x1, x29, #0x84
0000000000176680	sub	x2, x29, #0x84
0000000000176684	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
0000000000176688	ldr	x8, [x23]
000000000017668c	ldursw	x10, [x29, #-0x84]
0000000000176690	ldr	x9, [x8, #0x110]
0000000000176694	smaddl	x10, w10, w19, x9
0000000000176698	ldur	w10, [x10, #-0x58]
000000000017669c	stur	w10, [x29, #-0x84]
00000000001766a0	cbnz	w10, 0x176678
00000000001766a4	b	0x1766b0
00000000001766a8	ldr	x8, [x23]
00000000001766ac	ldr	x9, [x8, #0x110]
00000000001766b0	sub	x10, x29, #0xa0
00000000001766b4	add	x10, x10, #0x8
00000000001766b8	stp	xzr, xzr, [x22, #0x1c0]
00000000001766bc	str	x10, [sp, #0x70]
00000000001766c0	str	x10, [x22, #0x1b8]
00000000001766c4	ldr	x10, [x8, #0x118]
00000000001766c8	sub	x9, x10, x9
00000000001766cc	asr	x9, x9, #3
00000000001766d0	mov	x10, #0xb587
00000000001766d4	movk	x10, #0x586f, lsl #16
00000000001766d8	movk	x10, #0x86fb, lsl #32
00000000001766dc	movk	x10, #0x6fb5, lsl #48
00000000001766e0	mul	x9, x9, x10
00000000001766e4	cmp	w9, #0x1
00000000001766e8	str	x20, [sp, #0x20]
00000000001766ec	b.lt	0x1773c8
00000000001766f0	mov	x19, #0x0
00000000001766f4	add	x27, x20, #0x8
00000000001766f8	add	x8, sp, #0x98
00000000001766fc	add	x10, x8, #0x10
0000000000176700	stp	x10, x21, [sp, #0x38]
0000000000176704	ldr	x11, [sp, #0x28]
0000000000176708	add	x22, x11, #0xa8
000000000017670c	add	x10, x11, #0xa0
0000000000176710	str	x10, [sp, #0x18]
0000000000176714	add	x10, sp, #0x80
0000000000176718	add	x10, x10, #0x10
000000000017671c	str	x10, [sp, #0x30]
0000000000176720	add	x10, x8, #0x20
0000000000176724	str	x10, [sp, #0x8]
0000000000176728	add	x10, x11, #0xb8
000000000017672c	add	x26, x11, #0xc0
0000000000176730	add	x8, x8, #0x80
0000000000176734	str	x8, [sp, #0x10]
0000000000176738	add	x8, x11, #0xd0
000000000017673c	stp	x8, x10, [sp, #0x58]
0000000000176740	add	x25, x11, #0xd8
0000000000176744	and	x8, x9, #0xffffffff
0000000000176748	str	x8, [sp, #0x48]
000000000017674c	mov	w9, #0x1b8
0000000000176750	ldr	x8, [x23]
0000000000176754	ldr	x21, [x8, #0x110]
0000000000176758	madd	x1, x19, x9, x21
000000000017675c	add	x20, x1, #0x10
0000000000176760	add	x8, sp, #0x98
0000000000176764	ldr	x12, [x8, #0x1e0]
0000000000176768	cbz	x12, 0x1767b8
000000000017676c	ldr	w8, [x20]
0000000000176770	ldr	x14, [sp, #0x40]
0000000000176774	mov	x13, x14
0000000000176778	mov	x9, x12
000000000017677c	mov	x10, x13
0000000000176780	ldr	w11, [x12, #0x1c]
0000000000176784	add	x12, x12, #0x8
0000000000176788	cmp	w11, w8
000000000017678c	csel	x12, x12, x9, lt
0000000000176790	csel	x13, x13, x9, lt
0000000000176794	ldr	x12, [x12]
0000000000176798	cbnz	x12, 0x176778
000000000017679c	cmp	x13, x14
00000000001767a0	b.eq	0x1767b8
00000000001767a4	cmp	w11, w8
00000000001767a8	csel	x9, x10, x9, lt
00000000001767ac	ldr	w9, [x9, #0x1c]
00000000001767b0	cmp	w8, w9
00000000001767b4	b.ge	0x176ab0
00000000001767b8	mov	w9, #0x1b8
00000000001767bc	madd	x8, x19, x9, x21
00000000001767c0	ldr	w8, [x8, #0x8]
00000000001767c4	cmp	w8, #0x2
00000000001767c8	ccmp	w8, #0xc, #0x4, ne
00000000001767cc	str	x19, [sp, #0x68]
00000000001767d0	b.ne	0x176a50
00000000001767d4	stp	xzr, xzr, [sp, #0x98]
00000000001767d8	str	xzr, [sp, #0xa8]
00000000001767dc	stp	xzr, xzr, [sp, #0x88]
00000000001767e0	str	xzr, [sp, #0x80]
00000000001767e4	mov	x28, x21
00000000001767e8	madd	x20, x19, x9, x21
00000000001767ec	ldr	x8, [x20, #0x28]!
00000000001767f0	mov	x9, x20
00000000001767f4	ldr	x24, [x9, #-0x8]!
00000000001767f8	str	x9, [sp, #0x50]
00000000001767fc	cmp	x24, x8
0000000000176800	b.eq	0x176904
0000000000176804	ldr	x9, [x27]
0000000000176808	cbz	x9, 0x1768f8
000000000017680c	ldr	w8, [x24]
0000000000176810	mov	x21, x27
0000000000176814	ldr	w10, [x9, #0x1c]
0000000000176818	add	x11, x9, #0x8
000000000017681c	cmp	w10, w8
0000000000176820	csel	x10, x11, x9, lt
0000000000176824	csel	x21, x21, x9, lt
0000000000176828	ldr	x9, [x10]
000000000017682c	cbnz	x9, 0x176814
0000000000176830	cmp	x21, x27
0000000000176834	b.eq	0x1768f8
0000000000176838	ldr	w9, [x21, #0x1c]
000000000017683c	cmp	w8, w9
0000000000176840	b.lt	0x1768f8
0000000000176844	ldp	x9, x8, [sp, #0xa0]
0000000000176848	cmp	x9, x8
000000000017684c	b.eq	0x176860
0000000000176850	ldr	w8, [x21, #0x20]
0000000000176854	str	w8, [x9], #0x4
0000000000176858	str	x9, [sp, #0xa0]
000000000017685c	b	0x1768f8
0000000000176860	ldr	x0, [sp, #0x98]
0000000000176864	sub	x8, x9, x0
0000000000176868	asr	x19, x8, #2
000000000017686c	add	x10, x19, #0x1
0000000000176870	lsr	x11, x10, #62
0000000000176874	cbnz	x11, 0x177900
0000000000176878	asr	x11, x8, #1
000000000017687c	cmp	x11, x10
0000000000176880	csel	x10, x11, x10, hi
0000000000176884	mov	x11, #0x7ffffffffffffffc
0000000000176888	cmp	x8, x11
000000000017688c	mov	x8, #0x3fffffffffffffff
0000000000176890	csel	x1, x10, x8, lo
0000000000176894	cbz	x1, 0x1768ac
0000000000176898	ldr	x0, [sp, #0x38]
000000000017689c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000001768a0	mov	x8, x0
00000000001768a4	ldp	x0, x9, [sp, #0x98]
00000000001768a8	b	0x1768b0
00000000001768ac	mov	x8, #0x0
00000000001768b0	add	x10, x8, x19, lsl #2
00000000001768b4	ldr	w12, [x21, #0x20]
00000000001768b8	mov	x11, x10
00000000001768bc	str	w12, [x11], #0x4
00000000001768c0	cmp	x9, x0
00000000001768c4	b.eq	0x1768e0
00000000001768c8	ldr	x19, [sp, #0x68]
00000000001768cc	ldr	w12, [x9, #-0x4]!
00000000001768d0	str	w12, [x10, #-0x4]!
00000000001768d4	cmp	x9, x0
00000000001768d8	b.ne	0x1768cc
00000000001768dc	b	0x1768e4
00000000001768e0	ldr	x19, [sp, #0x68]
00000000001768e4	add	x8, x8, x1, lsl #2
00000000001768e8	stp	x10, x11, [sp, #0x98]
00000000001768ec	str	x8, [sp, #0xa8]
00000000001768f0	cbz	x0, 0x1768f8
00000000001768f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001768f8	add	x24, x24, #0x4
00000000001768fc	ldr	x8, [x20]
0000000000176900	b	0x1767fc
0000000000176904	mov	w8, #0x1b8
0000000000176908	madd	x21, x19, x8, x28
000000000017690c	ldr	x24, [x21, #0x38]!
0000000000176910	mov	x20, x21
0000000000176914	ldr	x8, [x20, #0x8]!
0000000000176918	cmp	x24, x8
000000000017691c	b.eq	0x176a10
0000000000176920	ldr	x9, [x22]
0000000000176924	cbz	x9, 0x176a04
0000000000176928	ldr	w8, [x24]
000000000017692c	mov	x19, x22
0000000000176930	ldr	w10, [x9, #0x1c]
0000000000176934	add	x11, x9, #0x8
0000000000176938	cmp	w10, w8
000000000017693c	csel	x10, x11, x9, lt
0000000000176940	csel	x19, x19, x9, lt
0000000000176944	ldr	x9, [x10]
0000000000176948	cbnz	x9, 0x176930
000000000017694c	cmp	x19, x22
0000000000176950	b.eq	0x176a04
0000000000176954	ldr	w9, [x19, #0x1c]
0000000000176958	cmp	w8, w9
000000000017695c	b.lt	0x176a04
0000000000176960	ldp	x9, x8, [sp, #0x88]
0000000000176964	cmp	x9, x8
0000000000176968	b.eq	0x17697c
000000000017696c	ldr	w8, [x19, #0x20]
0000000000176970	str	w8, [x9], #0x4
0000000000176974	str	x9, [sp, #0x88]
0000000000176978	b	0x176a04
000000000017697c	ldr	x0, [sp, #0x80]
0000000000176980	sub	x8, x9, x0
0000000000176984	asr	x28, x8, #2
0000000000176988	add	x10, x28, #0x1
000000000017698c	lsr	x11, x10, #62
0000000000176990	cbnz	x11, 0x17790c
0000000000176994	asr	x11, x8, #1
0000000000176998	cmp	x11, x10
000000000017699c	csel	x10, x11, x10, hi
00000000001769a0	mov	x11, #0x7ffffffffffffffc
00000000001769a4	cmp	x8, x11
00000000001769a8	mov	x8, #0x3fffffffffffffff
00000000001769ac	csel	x1, x10, x8, lo
00000000001769b0	cbz	x1, 0x1769c8
00000000001769b4	ldr	x0, [sp, #0x30]
00000000001769b8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000001769bc	mov	x8, x0
00000000001769c0	ldp	x0, x9, [sp, #0x80]
00000000001769c4	b	0x1769cc
00000000001769c8	mov	x8, #0x0
00000000001769cc	add	x10, x8, x28, lsl #2
00000000001769d0	ldr	w12, [x19, #0x20]
00000000001769d4	mov	x11, x10
00000000001769d8	str	w12, [x11], #0x4
00000000001769dc	cmp	x9, x0
00000000001769e0	b.eq	0x1769f0
00000000001769e4	ldr	w12, [x9, #-0x4]!
00000000001769e8	str	w12, [x10, #-0x4]!
00000000001769ec	b	0x1769dc
00000000001769f0	add	x8, x8, x1, lsl #2
00000000001769f4	stp	x10, x11, [sp, #0x80]
00000000001769f8	str	x8, [sp, #0x90]
00000000001769fc	cbz	x0, 0x176a04
0000000000176a00	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000176a04	add	x24, x24, #0x4
0000000000176a08	ldr	x8, [x20]
; ... (truncated 1019 instructions)
```

### `CDXBracketExpanderForMolfile::DuplicateAtom(int)`

- **符号原名**：`__ZN28CDXBracketExpanderForMolfile13DuplicateAtomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：151 行

```asm
0000000000175c58	sub	sp, sp, #0x180
0000000000175c5c	stp	x28, x27, [sp, #0x130]
0000000000175c60	stp	x24, x23, [sp, #0x140]
0000000000175c64	stp	x22, x21, [sp, #0x150]
0000000000175c68	stp	x20, x19, [sp, #0x160]
0000000000175c6c	stp	x29, x30, [sp, #0x170]
0000000000175c70	add	x29, sp, #0x170
0000000000175c74	mov	x19, x0
0000000000175c78	ldr	x0, [x0, #0x80]
0000000000175c7c	bl	__ZN10MDLConnTab4AtomEi
0000000000175c80	mov	x1, x0
0000000000175c84	add	x0, sp, #0x8
0000000000175c88	bl	__ZN14MDLConnTabAtomC1ERKS_
0000000000175c8c	ldr	x0, [x19, #0x80]
0000000000175c90	ldp	x8, x9, [x0, #0x98]!
0000000000175c94	sub	x8, x9, x8
0000000000175c98	lsr	x8, x8, #3
0000000000175c9c	mov	w9, #0x1bad
0000000000175ca0	movk	w9, #0x914c, lsl #16
0000000000175ca4	mov	w10, #0x1
0000000000175ca8	madd	w8, w8, w9, w10
0000000000175cac	str	w8, [sp, #0x8]
0000000000175cb0	add	x1, sp, #0x8
0000000000175cb4	bl	__ZNSt3__16vectorI14MDLConnTabAtomNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
0000000000175cb8	ldr	x8, [x19, #0x80]
0000000000175cbc	ldr	x9, [x8, #0x88]
0000000000175cc0	add	x9, x9, #0x1
0000000000175cc4	str	x9, [x8, #0x88]
0000000000175cc8	ldr	x20, [x19, #0x90]
0000000000175ccc	ldr	x10, [x20, #0x28]
0000000000175cd0	mov	x8, x20
0000000000175cd4	ldr	x9, [x8, #0x30]!
0000000000175cd8	cmp	x10, x9
0000000000175cdc	b.eq	0x175cf0
0000000000175ce0	ldr	w8, [sp, #0x8]
0000000000175ce4	str	w8, [x10], #0x4
0000000000175ce8	str	x10, [x20, #0x28]
0000000000175cec	b	0x175d7c
0000000000175cf0	add	x9, x20, #0x20
0000000000175cf4	ldr	x0, [x9]
0000000000175cf8	sub	x11, x10, x0
0000000000175cfc	asr	x21, x11, #2
0000000000175d00	add	x12, x21, #0x1
0000000000175d04	lsr	x13, x12, #62
0000000000175d08	cbnz	x13, 0x175e8c
0000000000175d0c	asr	x9, x11, #1
0000000000175d10	cmp	x9, x12
0000000000175d14	csel	x9, x9, x12, hi
0000000000175d18	mov	x12, #0x7ffffffffffffffc
0000000000175d1c	mov	x13, #0x3fffffffffffffff
0000000000175d20	cmp	x11, x12
0000000000175d24	csel	x1, x9, x13, lo
0000000000175d28	cbz	x1, 0x175d40
0000000000175d2c	mov	x0, x8
0000000000175d30	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000175d34	mov	x8, x0
0000000000175d38	ldp	x0, x10, [x20, #0x20]
0000000000175d3c	b	0x175d44
0000000000175d40	mov	x8, #0x0
0000000000175d44	add	x9, x8, x21, lsl #2
0000000000175d48	add	x8, x8, x1, lsl #2
0000000000175d4c	ldr	w12, [sp, #0x8]
0000000000175d50	mov	x11, x9
0000000000175d54	str	w12, [x11], #0x4
0000000000175d58	cmp	x10, x0
0000000000175d5c	b.eq	0x175d6c
0000000000175d60	ldr	w12, [x10, #-0x4]!
0000000000175d64	str	w12, [x9, #-0x4]!
0000000000175d68	b	0x175d58
0000000000175d6c	stp	x9, x11, [x20, #0x20]
0000000000175d70	str	x8, [x20, #0x30]
0000000000175d74	cbz	x0, 0x175d7c
0000000000175d78	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000175d7c	ldr	x23, [x19, #0x98]
0000000000175d80	cbz	x23, 0x175e54
0000000000175d84	mov	x20, #0x7ffffffffffffffc
0000000000175d88	mov	x21, #0x3fffffffffffffff
0000000000175d8c	mov	w22, #0x1b8
0000000000175d90	mov	x8, x23
0000000000175d94	ldr	x9, [x8, #0x30]!
0000000000175d98	ldur	x10, [x8, #-0x8]
0000000000175d9c	cmp	x10, x9
0000000000175da0	b.eq	0x175db4
0000000000175da4	ldr	w8, [sp, #0x8]
0000000000175da8	str	w8, [x10], #0x4
0000000000175dac	str	x10, [x23, #0x28]
0000000000175db0	b	0x175e38
0000000000175db4	sub	x9, x8, #0x10
0000000000175db8	ldr	x0, [x9]
0000000000175dbc	sub	x11, x10, x0
0000000000175dc0	asr	x24, x11, #2
0000000000175dc4	add	x12, x24, #0x1
0000000000175dc8	lsr	x13, x12, #62
0000000000175dcc	cbnz	x13, 0x175e80
0000000000175dd0	asr	x9, x11, #1
0000000000175dd4	cmp	x9, x12
0000000000175dd8	csel	x9, x9, x12, hi
0000000000175ddc	cmp	x11, x20
0000000000175de0	csel	x1, x9, x21, lo
0000000000175de4	cbz	x1, 0x175dfc
0000000000175de8	mov	x0, x8
0000000000175dec	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000175df0	mov	x8, x0
0000000000175df4	ldp	x0, x10, [x23, #0x20]
0000000000175df8	b	0x175e00
0000000000175dfc	mov	x8, #0x0
0000000000175e00	add	x9, x8, x24, lsl #2
0000000000175e04	ldr	w12, [sp, #0x8]
0000000000175e08	mov	x11, x9
0000000000175e0c	str	w12, [x11], #0x4
0000000000175e10	cmp	x10, x0
0000000000175e14	b.eq	0x175e24
0000000000175e18	ldr	w12, [x10, #-0x4]!
0000000000175e1c	str	w12, [x9, #-0x4]!
0000000000175e20	b	0x175e10
0000000000175e24	add	x8, x8, x1, lsl #2
0000000000175e28	stp	x9, x11, [x23, #0x20]
0000000000175e2c	str	x8, [x23, #0x30]
0000000000175e30	cbz	x0, 0x175e38
0000000000175e34	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000175e38	ldr	w8, [x23, #0x160]
0000000000175e3c	cbz	w8, 0x175e54
0000000000175e40	ldr	x9, [x19, #0x80]
0000000000175e44	sub	w8, w8, #0x1
0000000000175e48	ldr	x9, [x9, #0x110]
0000000000175e4c	smaddl	x23, w8, w22, x9
0000000000175e50	cbnz	x9, 0x175d90
0000000000175e54	ldr	w19, [sp, #0x8]
0000000000175e58	add	x0, sp, #0x8
0000000000175e5c	bl	__ZN14MDLConnTabAtomD1Ev
0000000000175e60	mov	x0, x19
0000000000175e64	ldp	x29, x30, [sp, #0x170]
0000000000175e68	ldp	x20, x19, [sp, #0x160]
0000000000175e6c	ldp	x22, x21, [sp, #0x150]
0000000000175e70	ldp	x24, x23, [sp, #0x140]
0000000000175e74	ldp	x28, x27, [sp, #0x130]
0000000000175e78	add	sp, sp, #0x180
0000000000175e7c	ret
0000000000175e80	mov	x0, x9
0000000000175e84	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
0000000000175e88	b	0x175e94
0000000000175e8c	mov	x0, x9
0000000000175e90	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
0000000000175e94	brk	#0x1
0000000000175e98	b	0x175ea0
0000000000175e9c	b	0x175ea0
0000000000175ea0	mov	x19, x0
0000000000175ea4	add	x0, sp, #0x8
0000000000175ea8	bl	__ZN14MDLConnTabAtomD1Ev
0000000000175eac	mov	x0, x19
0000000000175eb0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBracketExpanderForMolfile::DuplicateBonds(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)`

- **符号原名**：`__ZN28CDXBracketExpanderForMolfile14DuplicateBondsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：132 行

```asm
00000000001761cc	sub	sp, sp, #0xc0
00000000001761d0	stp	x28, x27, [sp, #0x60]
00000000001761d4	stp	x26, x25, [sp, #0x70]
00000000001761d8	stp	x24, x23, [sp, #0x80]
00000000001761dc	stp	x22, x21, [sp, #0x90]
00000000001761e0	stp	x20, x19, [sp, #0xa0]
00000000001761e4	stp	x29, x30, [sp, #0xb0]
00000000001761e8	add	x29, sp, #0xb0
00000000001761ec	mov	x21, x1
00000000001761f0	mov	x19, x0
00000000001761f4	add	x20, x0, #0xa0
00000000001761f8	mov	x22, x0
00000000001761fc	ldr	x1, [x22, #0xa8]!
0000000000176200	mov	x0, x20
0000000000176204	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000176208	str	x22, [x19, #0xa0]
000000000017620c	str	xzr, [x19, #0xb0]
0000000000176210	str	xzr, [x22]
0000000000176214	add	x0, x19, #0xb8
0000000000176218	mov	x22, x19
000000000017621c	ldr	x1, [x22, #0xc0]!
0000000000176220	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000176224	str	x22, [x19, #0xb8]
0000000000176228	str	xzr, [x22]
000000000017622c	mov	x22, x19
0000000000176230	ldr	x1, [x22, #0xd8]!
0000000000176234	stur	xzr, [x22, #-0x10]
0000000000176238	sub	x0, x22, #0x8
000000000017623c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000176240	stp	x22, xzr, [x22, #-0x8]
0000000000176244	str	xzr, [x22, #0x8]
0000000000176248	ldur	x8, [x22, #-0x58]
000000000017624c	ldp	x8, x9, [x8, #0xb0]
0000000000176250	sub	x8, x9, x8
0000000000176254	lsr	x8, x8, #4
0000000000176258	mov	w9, #0xcccd
000000000017625c	movk	w9, #0xcccc, lsl #16
0000000000176260	mul	w25, w8, w9
0000000000176264	cmp	w25, #0x1
0000000000176268	b.lt	0x1763a8
000000000017626c	add	x22, x21, #0x8
0000000000176270	mov	w21, #0x1
0000000000176274	mov	w27, #0x1
0000000000176278	ldr	x0, [x19, #0x80]
000000000017627c	mov	x1, x21
0000000000176280	bl	__ZN10MDLConnTab4BondEi
0000000000176284	mov	x23, x0
0000000000176288	ldr	x8, [x22]
000000000017628c	cbz	x8, 0x1762cc
0000000000176290	ldr	w9, [x23, #0x4]
0000000000176294	mov	x28, x22
0000000000176298	mov	x10, x8
000000000017629c	ldr	w11, [x10, #0x1c]
00000000001762a0	add	x12, x10, #0x8
00000000001762a4	cmp	w11, w9
00000000001762a8	csel	x11, x12, x10, lt
00000000001762ac	csel	x28, x28, x10, lt
00000000001762b0	ldr	x10, [x11]
00000000001762b4	cbnz	x10, 0x17629c
00000000001762b8	cmp	x28, x22
00000000001762bc	b.eq	0x1762cc
00000000001762c0	ldr	w10, [x28, #0x1c]
00000000001762c4	cmp	w9, w10
00000000001762c8	b.ge	0x1762d0
00000000001762cc	mov	x28, x22
00000000001762d0	cbz	x8, 0x176398
00000000001762d4	ldr	w9, [x23, #0x8]
00000000001762d8	mov	x26, x22
00000000001762dc	ldr	w10, [x8, #0x1c]
00000000001762e0	add	x11, x8, #0x8
00000000001762e4	cmp	w10, w9
00000000001762e8	csel	x10, x11, x8, lt
00000000001762ec	csel	x26, x26, x8, lt
00000000001762f0	ldr	x8, [x10]
00000000001762f4	cbnz	x8, 0x1762dc
00000000001762f8	cmp	x26, x22
00000000001762fc	b.eq	0x176398
0000000000176300	ldr	w8, [x26, #0x1c]
0000000000176304	cmp	w9, w8
0000000000176308	ccmp	x28, x22, #0x4, ge
000000000017630c	ccmp	x26, x22, #0x4, ne
0000000000176310	b.eq	0x176398
0000000000176314	mov	x0, sp
0000000000176318	mov	x1, x23
000000000017631c	bl	__ZN14MDLConnTabBondC1ERKS_
0000000000176320	ldr	x8, [x19, #0x80]
0000000000176324	ldp	x8, x9, [x8, #0xb0]
0000000000176328	sub	x8, x9, x8
000000000017632c	lsr	x8, x8, #4
0000000000176330	mov	w9, #0xcccd
0000000000176334	movk	w9, #0xcccc, lsl #16
0000000000176338	madd	w24, w8, w9, w27
000000000017633c	str	w24, [sp]
0000000000176340	str	x23, [sp, #0x58]
0000000000176344	add	x3, sp, #0x58
0000000000176348	add	x4, sp, #0x50
000000000017634c	mov	x0, x20
0000000000176350	mov	x1, x23
0000000000176354	adrp	x2, 2094 ; 0x9a4000
0000000000176358	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000017635c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000176360	str	w24, [x0, #0x20]
0000000000176364	ldr	w8, [x28, #0x20]
0000000000176368	ldr	w9, [x26, #0x20]
000000000017636c	stp	w8, w9, [sp, #0x4]
0000000000176370	ldr	x8, [x19, #0x80]
0000000000176374	add	x0, x8, #0xb0
0000000000176378	mov	x1, sp
000000000017637c	bl	__ZNSt3__16vectorI14MDLConnTabBondNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
0000000000176380	ldr	x8, [x19, #0x80]
0000000000176384	ldr	x9, [x8, #0x90]
0000000000176388	add	x9, x9, #0x1
000000000017638c	str	x9, [x8, #0x90]
0000000000176390	mov	x0, sp
0000000000176394	bl	__ZN14MDLConnTabBondD1Ev
0000000000176398	add	w8, w21, #0x1
000000000017639c	cmp	w21, w25
00000000001763a0	mov	x21, x8
00000000001763a4	b.ne	0x176278
00000000001763a8	ldp	x29, x30, [sp, #0xb0]
00000000001763ac	ldp	x20, x19, [sp, #0xa0]
00000000001763b0	ldp	x22, x21, [sp, #0x90]
00000000001763b4	ldp	x24, x23, [sp, #0x80]
00000000001763b8	ldp	x26, x25, [sp, #0x70]
00000000001763bc	ldp	x28, x27, [sp, #0x60]
00000000001763c0	add	sp, sp, #0xc0
00000000001763c4	ret
00000000001763c8	mov	x19, x0
00000000001763cc	mov	x0, sp
00000000001763d0	bl	__ZN14MDLConnTabBondD1Ev
00000000001763d4	mov	x0, x19
00000000001763d8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBracketExpanderForMolfile::MakeJoiningBond(int, int, int, int)`

- **符号原名**：`__ZN28CDXBracketExpanderForMolfile15MakeJoiningBondEiiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：91 行

```asm
00000000001763dc	sub	sp, sp, #0xc0
00000000001763e0	stp	x26, x25, [sp, #0x70]
00000000001763e4	stp	x24, x23, [sp, #0x80]
00000000001763e8	stp	x22, x21, [sp, #0x90]
00000000001763ec	stp	x20, x19, [sp, #0xa0]
00000000001763f0	stp	x29, x30, [sp, #0xb0]
00000000001763f4	add	x29, sp, #0xb0
00000000001763f8	mov	x20, x4
00000000001763fc	mov	x21, x3
0000000000176400	mov	x19, x0
0000000000176404	stur	w1, [x29, #-0x54]
0000000000176408	str	w2, [sp, #0x58]
000000000017640c	ldp	x23, x0, [x0, #0x80]
0000000000176410	sub	x8, x29, #0x54
0000000000176414	str	x8, [sp, #0x8]
0000000000176418	adrp	x22, 2094 ; 0x9a4000
000000000017641c	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000176420	sub	x1, x29, #0x54
0000000000176424	add	x3, sp, #0x8
0000000000176428	sub	x4, x29, #0x48
000000000017642c	mov	x2, x22
0000000000176430	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000176434	ldr	w1, [x0, #0x20]
0000000000176438	mov	x0, x23
000000000017643c	bl	__ZN10MDLConnTab4BondEi
0000000000176440	mov	x24, x0
0000000000176444	ldp	x23, x0, [x19, #0x80]
0000000000176448	add	x8, sp, #0x58
000000000017644c	str	x8, [sp, #0x8]
0000000000176450	add	x1, sp, #0x58
0000000000176454	add	x3, sp, #0x8
0000000000176458	sub	x4, x29, #0x48
000000000017645c	mov	x2, x22
0000000000176460	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000176464	ldr	w1, [x0, #0x20]
0000000000176468	mov	x0, x23
000000000017646c	bl	__ZN10MDLConnTab4BondEi
0000000000176470	mov	x23, x0
0000000000176474	add	x0, sp, #0x8
0000000000176478	mov	x1, x24
000000000017647c	bl	__ZN14MDLConnTabBondC1ERKS_
0000000000176480	ldr	x8, [x19, #0x80]
0000000000176484	ldp	x8, x9, [x8, #0xb0]
0000000000176488	sub	x8, x9, x8
000000000017648c	lsr	x8, x8, #4
0000000000176490	mov	w9, #0xcccd
0000000000176494	movk	w9, #0xcccc, lsl #16
0000000000176498	mov	w10, #0x1
000000000017649c	madd	w25, w8, w9, w10
00000000001764a0	str	w25, [sp, #0x8]
00000000001764a4	add	x0, x19, #0xb8
00000000001764a8	stur	x24, [x29, #-0x48]
00000000001764ac	sub	x3, x29, #0x48
00000000001764b0	sub	x4, x29, #0x50
00000000001764b4	mov	x1, x24
00000000001764b8	mov	x2, x22
00000000001764bc	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001764c0	str	w25, [x0, #0x20]
00000000001764c4	ldr	w22, [sp, #0x8]
00000000001764c8	add	x0, x19, #0xd0
00000000001764cc	stur	x23, [x29, #-0x48]
00000000001764d0	adrp	x2, 2094 ; 0x9a4000
00000000001764d4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001764d8	sub	x3, x29, #0x48
00000000001764dc	sub	x4, x29, #0x50
00000000001764e0	mov	x1, x23
00000000001764e4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001764e8	str	w22, [x0, #0x20]
00000000001764ec	stp	w21, w20, [sp, #0xc]
00000000001764f0	ldr	x8, [x19, #0x80]
00000000001764f4	add	x0, x8, #0xb0
00000000001764f8	add	x1, sp, #0x8
00000000001764fc	bl	__ZNSt3__16vectorI14MDLConnTabBondNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
0000000000176500	ldr	x8, [x19, #0x80]
0000000000176504	ldr	x9, [x8, #0x90]
0000000000176508	add	x9, x9, #0x1
000000000017650c	str	x9, [x8, #0x90]
0000000000176510	add	x0, sp, #0x8
0000000000176514	bl	__ZN14MDLConnTabBondD1Ev
0000000000176518	ldp	x29, x30, [sp, #0xb0]
000000000017651c	ldp	x20, x19, [sp, #0xa0]
0000000000176520	ldp	x22, x21, [sp, #0x90]
0000000000176524	ldp	x24, x23, [sp, #0x80]
0000000000176528	ldp	x26, x25, [sp, #0x70]
000000000017652c	add	sp, sp, #0xc0
0000000000176530	ret
0000000000176534	mov	x19, x0
0000000000176538	add	x0, sp, #0x8
000000000017653c	bl	__ZN14MDLConnTabBondD1Ev
0000000000176540	mov	x0, x19
0000000000176544	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBracketExpanderForMolfile::DuplicateBond(int, int, int)`

- **符号原名**：`__ZN28CDXBracketExpanderForMolfile13DuplicateBondEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
0000000000175fe4	sub	sp, sp, #0xa0
0000000000175fe8	stp	x22, x21, [sp, #0x70]
0000000000175fec	stp	x20, x19, [sp, #0x80]
0000000000175ff0	stp	x29, x30, [sp, #0x90]
0000000000175ff4	add	x29, sp, #0x90
0000000000175ff8	mov	x20, x3
0000000000175ffc	mov	x21, x2
0000000000176000	mov	x19, x0
0000000000176004	stur	w1, [x29, #-0x34]
0000000000176008	ldp	x22, x0, [x0, #0x80]
000000000017600c	sub	x8, x29, #0x34
0000000000176010	stur	x8, [x29, #-0x28]
0000000000176014	adrp	x2, 2094 ; 0x9a4000
0000000000176018	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000017601c	sub	x1, x29, #0x34
0000000000176020	sub	x3, x29, #0x28
0000000000176024	sub	x4, x29, #0x30
0000000000176028	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000017602c	ldr	w1, [x0, #0x20]
0000000000176030	mov	x0, x22
0000000000176034	bl	__ZN10MDLConnTab4BondEi
0000000000176038	mov	x1, x0
000000000017603c	add	x0, sp, #0x8
0000000000176040	bl	__ZN14MDLConnTabBondC1ERKS_
0000000000176044	ldr	x0, [x19, #0x80]
0000000000176048	ldp	x8, x9, [x0, #0xb0]!
000000000017604c	sub	x8, x9, x8
0000000000176050	lsr	x8, x8, #4
0000000000176054	mov	w9, #0xcccd
0000000000176058	movk	w9, #0xcccc, lsl #16
000000000017605c	mov	w10, #0x1
0000000000176060	madd	w8, w8, w9, w10
0000000000176064	stp	w8, w21, [sp, #0x8]
0000000000176068	str	w20, [sp, #0x10]
000000000017606c	add	x1, sp, #0x8
0000000000176070	bl	__ZNSt3__16vectorI14MDLConnTabBondNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
0000000000176074	ldr	x8, [x19, #0x80]
0000000000176078	ldr	x9, [x8, #0x90]
000000000017607c	add	x9, x9, #0x1
0000000000176080	str	x9, [x8, #0x90]
0000000000176084	add	x0, sp, #0x8
0000000000176088	bl	__ZN14MDLConnTabBondD1Ev
000000000017608c	ldp	x29, x30, [sp, #0x90]
0000000000176090	ldp	x20, x19, [sp, #0x80]
0000000000176094	ldp	x22, x21, [sp, #0x70]
0000000000176098	add	sp, sp, #0xa0
000000000017609c	ret
00000000001760a0	mov	x19, x0
00000000001760a4	add	x0, sp, #0x8
00000000001760a8	bl	__ZN14MDLConnTabBondD1Ev
00000000001760ac	mov	x0, x19
00000000001760b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBracketExpanderForMolfile::GetAtoms(int, int&, int&)`

- **符号原名**：`__ZN28CDXBracketExpanderForMolfile8GetAtomsEiRiS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
0000000000176548	sub	sp, sp, #0x50
000000000017654c	stp	x22, x21, [sp, #0x20]
0000000000176550	stp	x20, x19, [sp, #0x30]
0000000000176554	stp	x29, x30, [sp, #0x40]
0000000000176558	add	x29, sp, #0x40
000000000017655c	mov	x19, x3
0000000000176560	mov	x20, x2
0000000000176564	str	w1, [sp, #0xc]
0000000000176568	ldp	x21, x0, [x0, #0x80]
000000000017656c	add	x8, sp, #0xc
0000000000176570	str	x8, [sp, #0x18]
0000000000176574	adrp	x2, 2094 ; 0x9a4000
0000000000176578	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000017657c	add	x1, sp, #0xc
0000000000176580	add	x3, sp, #0x18
0000000000176584	add	x4, sp, #0x10
0000000000176588	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000017658c	ldr	w1, [x0, #0x20]
0000000000176590	mov	x0, x21
0000000000176594	bl	__ZN10MDLConnTab4BondEi
0000000000176598	ldr	w8, [x0, #0x4]
000000000017659c	str	w8, [x20]
00000000001765a0	ldr	w8, [x0, #0x8]
00000000001765a4	str	w8, [x19]
00000000001765a8	ldp	x29, x30, [sp, #0x40]
00000000001765ac	ldp	x20, x19, [sp, #0x30]
00000000001765b0	ldp	x22, x21, [sp, #0x20]
00000000001765b4	add	sp, sp, #0x50
00000000001765b8	ret
```

### `CDXBracketExpanderForMolfile::SetAtoms(int, int, int)`

- **符号原名**：`__ZN28CDXBracketExpanderForMolfile8SetAtomsEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000001765bc	sub	sp, sp, #0x50
00000000001765c0	stp	x22, x21, [sp, #0x20]
00000000001765c4	stp	x20, x19, [sp, #0x30]
00000000001765c8	stp	x29, x30, [sp, #0x40]
00000000001765cc	add	x29, sp, #0x40
00000000001765d0	mov	x19, x3
00000000001765d4	mov	x20, x2
00000000001765d8	str	w1, [sp, #0xc]
00000000001765dc	ldp	x21, x0, [x0, #0x80]
00000000001765e0	add	x8, sp, #0xc
00000000001765e4	str	x8, [sp, #0x18]
00000000001765e8	adrp	x2, 2094 ; 0x9a4000
00000000001765ec	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001765f0	add	x1, sp, #0xc
00000000001765f4	add	x3, sp, #0x18
00000000001765f8	add	x4, sp, #0x10
00000000001765fc	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000176600	ldr	w1, [x0, #0x20]
0000000000176604	mov	x0, x21
0000000000176608	bl	__ZN10MDLConnTab4BondEi
000000000017660c	stp	w20, w19, [x0, #0x4]
0000000000176610	ldp	x29, x30, [sp, #0x40]
0000000000176614	ldp	x20, x19, [sp, #0x30]
0000000000176618	ldp	x22, x21, [sp, #0x20]
000000000017661c	add	sp, sp, #0x50
0000000000176620	ret
```

### `CDXBracketExpanderForMolfile::~CDXBracketExpanderForMolfile()`

- **符号原名**：`__ZN28CDXBracketExpanderForMolfileD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000018b710	stp	x20, x19, [sp, #-0x20]!
000000000018b714	stp	x29, x30, [sp, #0x10]
000000000018b718	add	x29, sp, #0x10
000000000018b71c	mov	x19, x0
000000000018b720	adrp	x8, 2103 ; 0x9c2000
000000000018b724	add	x8, x8, #0x350
000000000018b728	str	x8, [x0], #0xd0
000000000018b72c	ldr	x1, [x19, #0xd8]
000000000018b730	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000018b734	add	x0, x19, #0xb8
000000000018b738	ldr	x1, [x19, #0xc0]
000000000018b73c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000018b740	add	x0, x19, #0xa0
000000000018b744	ldr	x1, [x19, #0xa8]
000000000018b748	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000018b74c	mov	x0, x19
000000000018b750	ldp	x29, x30, [sp, #0x10]
000000000018b754	ldp	x20, x19, [sp], #0x20
000000000018b758	b	__ZN18CDXBracketExpanderD2Ev
```

### `CDXBracketExpanderForMolfile::~CDXBracketExpanderForMolfile()`

- **符号原名**：`__ZN28CDXBracketExpanderForMolfileD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000018a50c	stp	x29, x30, [sp, #-0x10]!
000000000018a510	mov	x29, sp
000000000018a514	bl	__ZN28CDXBracketExpanderForMolfileD2Ev
000000000018a518	ldp	x29, x30, [sp], #0x10
000000000018a51c	b	0x889280 ; symbol stub for: __ZdlPv
```

