# 类反汇编规范：`MDLRDFileReader`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：15

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLRDFileReader::GetMimeTypes() const` | 82 | Complex |
| `MDLRDFileReader::GetFileExtensions() const` | 82 | Complex |
| `MDLRDFileReader::MDLRDFileReader()` | 7 | Medium |
| `MDLRDFileReader::MDLRDFileReader()` | 7 | Medium |
| `MDLRDFileReader::GetLabelCumulenes() const` | 2 | Trivial/Inline |
| `MDLRDFileReader::SetLabelCumulenes(bool)` | 2 | Trivial/Inline |
| `MDLRDFileReader::GetEnhancedStereochemistryMode() const` | 2 | Trivial/Inline |
| `MDLRDFileReader::SetEnhancedStereochemistryMode(MDLReadESCMode)` | 2 | Trivial/Inline |
| `MDLRDFileReader::ReadMolecule(istreamTracker&)` | 44 | Complex |
| `MDLRDFileReader::ReadReaction(istreamTracker&)` | 46 | Complex |
| `MDLRDFileReader::Read(std::__1::basic_istream<char, std::__1::char_traits<char>>&, std::__1::function<bool (int)>)` | 819 | Complex |
| `MDLRDFileReader::~MDLRDFileReader()` | 1 | Trivial/Inline |
| `MDLRDFileReader::~MDLRDFileReader()` | 5 | Medium |
| `MDLRDFileReader::GetMimeTypes() const` | 82 | Complex |
| `MDLRDFileReader::GetFileExtensions() const` | 82 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLRDFileReader::Read(std::__1::basic_istream<char, std::__1::char_traits<char>>&, std::__1::function<bool (int)>)`

- **符号原名**：`__ZN15MDLRDFileReader4ReadERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEENS0_8functionIFbiEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：819 行

```asm
00000000000015b0	stp	x28, x27, [sp, #-0x60]!
00000000000015b4	stp	x26, x25, [sp, #0x10]
00000000000015b8	stp	x24, x23, [sp, #0x20]
00000000000015bc	stp	x22, x21, [sp, #0x30]
00000000000015c0	stp	x20, x19, [sp, #0x40]
00000000000015c4	stp	x29, x30, [sp, #0x50]
00000000000015c8	add	x29, sp, #0x50
00000000000015cc	sub	sp, sp, #0x240
00000000000015d0	str	x0, [sp, #0x30]
00000000000015d4	mov	x25, x8
00000000000015d8	adrp	x8, 2467 ; 0x9a4000
00000000000015dc	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000015e0	ldr	x8, [x8]
00000000000015e4	stur	x8, [x29, #-0x68]
00000000000015e8	ldr	x8, [x1]
00000000000015ec	ldur	x8, [x8, #-0x18]
00000000000015f0	add	x8, x1, x8
00000000000015f4	ldr	w8, [x8, #0x20]
00000000000015f8	cbnz	w8, 0x1fd0
00000000000015fc	mov	x20, x2
0000000000001600	mov	x21, x1
0000000000001604	sub	x8, x29, #0xf0
0000000000001608	mov	x0, x1
000000000000160c	str	x25, [sp, #0x28]
0000000000001610	bl	0x888e3c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5tellgEv
0000000000001614	mov	x0, x21
0000000000001618	mov	x1, #0x0
000000000000161c	mov	w2, #0x2
0000000000001620	bl	0x888e30 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5seekgExNS_8ios_base7seekdirE
0000000000001624	add	x8, sp, #0x118
0000000000001628	mov	x0, x21
000000000000162c	bl	0x888e3c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5tellgEv
0000000000001630	ldr	x19, [sp, #0x198]
0000000000001634	ldur	x23, [x29, #-0x70]
0000000000001638	mov	x0, x21
000000000000163c	mov	x1, x23
0000000000001640	mov	w2, #0x0
0000000000001644	bl	0x888e30 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5seekgExNS_8ios_base7seekdirE
0000000000001648	sub	x27, x19, x23
000000000000164c	mov	x0, x21
0000000000001650	mov	x1, #0x0
0000000000001654	mov	x2, #0x0
0000000000001658	bl	__Z10ffCheckEOLPNSt3__113basic_istreamIcNS_11char_traitsIcEEEEPNS_12basic_stringIcS2_NS_9allocatorIcEEEEPb
000000000000165c	mov	x24, x0
0000000000001660	str	x21, [sp, #0x118]
0000000000001664	add	x8, sp, #0x118
0000000000001668	add	x23, x8, #0x8
000000000000166c	adrp	x1, 2324 ; 0x915000
0000000000001670	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000001674	mov	x0, x23
0000000000001678	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000000167c	str	xzr, [sp, #0x138]
0000000000001680	strb	w24, [sp, #0x140]
0000000000001684	strb	wzr, [sp, #0x141]
0000000000001688	add	x0, sp, #0x118
000000000000168c	bl	__ZN14istreamTracker7getlineEv
0000000000001690	ldrsb	w8, [x0, #0x17]
0000000000001694	tbnz	w8, #0x1f, 0x16ac
0000000000001698	ldr	q0, [x0]
000000000000169c	ldr	x8, [x0, #0x10]
00000000000016a0	str	x8, [sp, #0x90]
00000000000016a4	str	q0, [sp, #0x80]
00000000000016a8	b	0x16b8
00000000000016ac	ldp	x1, x2, [x0]
00000000000016b0	add	x0, sp, #0x80
00000000000016b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000016b8	sub	x0, x29, #0xf0
00000000000016bc	add	x1, sp, #0x80
00000000000016c0	add	x4, sp, #0xf0
00000000000016c4	mov	x2, #0x0
00000000000016c8	mov	w3, #0x7
00000000000016cc	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000000016d0	add	x10, sp, #0xc0
00000000000016d4	ldursb	w8, [x29, #-0xd9]
00000000000016d8	tbnz	w8, #0x1f, 0x1714
00000000000016dc	cmp	w8, #0x7
00000000000016e0	b.ne	0x2004
00000000000016e4	ldur	w8, [x29, #-0xf0]
00000000000016e8	mov	w9, #0x5224
00000000000016ec	movk	w9, #0x4644, lsl #16
00000000000016f0	eor	w8, w8, w9
00000000000016f4	add	x24, sp, #0xc0
00000000000016f8	ldur	w9, [x10, #0xe3]
00000000000016fc	mov	w10, #0x4946
0000000000001700	movk	w10, #0x454c, lsl #16
0000000000001704	eor	w9, w9, w10
0000000000001708	orr	w8, w8, w9
000000000000170c	cbz	w8, 0x1750
0000000000001710	b	0x2010
0000000000001714	add	x24, sp, #0xc0
0000000000001718	ldp	x0, x8, [x29, #-0xf0]
000000000000171c	cmp	x8, #0x7
0000000000001720	b.ne	0x200c
0000000000001724	ldr	w8, [x0]
0000000000001728	mov	w9, #0x5224
000000000000172c	movk	w9, #0x4644, lsl #16
0000000000001730	eor	w8, w8, w9
0000000000001734	ldur	w9, [x0, #0x3]
0000000000001738	mov	w10, #0x4946
000000000000173c	movk	w10, #0x454c, lsl #16
0000000000001740	eor	w9, w9, w10
0000000000001744	orr	w19, w8, w9
0000000000001748	bl	0x889280 ; symbol stub for: __ZdlPv
000000000000174c	cbnz	w19, 0x2010
0000000000001750	add	x0, sp, #0x118
0000000000001754	bl	__ZN14istreamTracker7getlineEv
0000000000001758	stp	xzr, xzr, [x25]
000000000000175c	str	xzr, [x25, #0x10]
0000000000001760	add	x8, sp, #0x58
0000000000001764	add	x9, x8, #0x8
0000000000001768	sub	x8, x29, #0xf0
000000000000176c	add	x10, x8, #0x10
0000000000001770	add	x8, x8, #0x18
0000000000001774	stp	x8, x10, [sp, #0x8]
0000000000001778	add	x8, sp, #0xc0
000000000000177c	stp	xzr, xzr, [sp, #0x70]
0000000000001780	add	x28, x8, #0x8
0000000000001784	add	x8, sp, #0x108
0000000000001788	stp	xzr, xzr, [sp, #0x60]
000000000000178c	add	x8, x8, #0x8
0000000000001790	stp	x9, x8, [sp, #0x18]
0000000000001794	mov	x25, #-0x1
0000000000001798	str	x9, [sp, #0x58]
000000000000179c	mov	x22, x28
00000000000017a0	add	x0, sp, #0x118
00000000000017a4	bl	__ZNK14istreamTracker3eofEv
00000000000017a8	tbnz	w0, #0x0, 0x1e14
00000000000017ac	add	x0, sp, #0x118
00000000000017b0	bl	__ZN14istreamTracker7getlineEv
00000000000017b4	sub	x0, x29, #0xf0
00000000000017b8	add	x4, sp, #0xf0
00000000000017bc	mov	x1, x23
00000000000017c0	mov	x2, #0x0
00000000000017c4	mov	w3, #0x5
00000000000017c8	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000000017cc	ldursb	w8, [x29, #-0xd9]
00000000000017d0	tbnz	w8, #0x1f, 0x1808
00000000000017d4	cmp	w8, #0x5
00000000000017d8	b.ne	0x1840
00000000000017dc	ldur	w8, [x29, #-0xf0]
00000000000017e0	mov	w9, #0x4d24
00000000000017e4	movk	w9, #0x4d46, lsl #16
00000000000017e8	eor	w8, w8, w9
00000000000017ec	ldurb	w9, [x29, #-0xec]
00000000000017f0	mov	w10, #0x54
00000000000017f4	eor	w9, w9, w10
00000000000017f8	orr	w8, w8, w9
00000000000017fc	cmp	w8, #0x0
0000000000001800	cset	w24, eq
0000000000001804	b	0x1850
0000000000001808	ldp	x0, x8, [x29, #-0xf0]
000000000000180c	cmp	x8, #0x5
0000000000001810	b.ne	0x1848
0000000000001814	ldr	w8, [x0]
0000000000001818	mov	w9, #0x4d24
000000000000181c	movk	w9, #0x4d46, lsl #16
0000000000001820	eor	w8, w8, w9
0000000000001824	ldrb	w9, [x0, #0x4]
0000000000001828	mov	w10, #0x54
000000000000182c	eor	w9, w9, w10
0000000000001830	orr	w8, w8, w9
0000000000001834	cmp	w8, #0x0
0000000000001838	cset	w24, eq
000000000000183c	b	0x184c
0000000000001840	mov	w24, #0x0
0000000000001844	b	0x1850
0000000000001848	mov	w24, #0x0
000000000000184c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000001850	sub	x0, x29, #0xf0
0000000000001854	add	x4, sp, #0xf0
0000000000001858	mov	x1, x23
000000000000185c	mov	x2, #0x0
0000000000001860	mov	w3, #0x5
0000000000001864	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000001868	ldursb	w8, [x29, #-0xd9]
000000000000186c	tbnz	w8, #0x1f, 0x18a8
0000000000001870	cmp	w8, #0x5
0000000000001874	b.ne	0x18e4
0000000000001878	ldur	w8, [x29, #-0xf0]
000000000000187c	mov	w9, #0x4d24
0000000000001880	movk	w9, #0x4d46, lsl #16
0000000000001884	add	w9, w9, #0x500
0000000000001888	eor	w8, w8, w9
000000000000188c	ldurb	w9, [x29, #-0xec]
0000000000001890	mov	w10, #0x54
0000000000001894	eor	w9, w9, w10
0000000000001898	orr	w8, w8, w9
000000000000189c	cmp	w8, #0x0
00000000000018a0	cset	w26, eq
00000000000018a4	b	0x18f4
00000000000018a8	ldp	x0, x8, [x29, #-0xf0]
00000000000018ac	cmp	x8, #0x5
00000000000018b0	b.ne	0x18ec
00000000000018b4	ldr	w8, [x0]
00000000000018b8	mov	w9, #0x4d24
00000000000018bc	movk	w9, #0x4d46, lsl #16
00000000000018c0	add	w9, w9, #0x500
00000000000018c4	eor	w8, w8, w9
00000000000018c8	ldrb	w9, [x0, #0x4]
00000000000018cc	mov	w10, #0x54
00000000000018d0	eor	w9, w9, w10
00000000000018d4	orr	w8, w8, w9
00000000000018d8	cmp	w8, #0x0
00000000000018dc	cset	w26, eq
00000000000018e0	b	0x18f0
00000000000018e4	mov	w26, #0x0
00000000000018e8	b	0x18f4
00000000000018ec	mov	w26, #0x0
00000000000018f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000018f4	sub	x0, x29, #0xf0
00000000000018f8	add	x4, sp, #0xf0
00000000000018fc	mov	x1, x23
0000000000001900	mov	x2, #0x0
0000000000001904	mov	w3, #0x6
0000000000001908	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000000190c	ldursb	w8, [x29, #-0xd9]
0000000000001910	tbnz	w8, #0x1f, 0x1948
0000000000001914	cmp	w8, #0x6
0000000000001918	b.ne	0x1980
000000000000191c	ldur	w8, [x29, #-0xf0]
0000000000001920	mov	w9, #0x4424
0000000000001924	movk	w9, #0x5954, lsl #16
0000000000001928	eor	w8, w8, w9
000000000000192c	ldurh	w9, [x29, #-0xec]
0000000000001930	mov	w10, #0x4550
0000000000001934	eor	w9, w9, w10
0000000000001938	orr	w8, w8, w9
000000000000193c	cmp	w8, #0x0
0000000000001940	cset	w19, eq
0000000000001944	b	0x1990
0000000000001948	ldp	x0, x8, [x29, #-0xf0]
000000000000194c	cmp	x8, #0x6
0000000000001950	b.ne	0x1988
0000000000001954	ldr	w8, [x0]
0000000000001958	mov	w9, #0x4424
000000000000195c	movk	w9, #0x5954, lsl #16
0000000000001960	eor	w8, w8, w9
0000000000001964	ldrh	w9, [x0, #0x4]
0000000000001968	mov	w10, #0x4550
000000000000196c	eor	w9, w9, w10
0000000000001970	orr	w8, w8, w9
0000000000001974	cmp	w8, #0x0
0000000000001978	cset	w19, eq
000000000000197c	b	0x198c
0000000000001980	mov	w19, #0x0
0000000000001984	b	0x1990
0000000000001988	mov	w19, #0x0
000000000000198c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000001990	add	x0, sp, #0x118
0000000000001994	bl	__ZNK14istreamTracker3eofEv
; ... (truncated 569 instructions)
```

### `MDLRDFileReader::GetMimeTypes() const`

- **符号原名**：`__ZNK15MDLRDFileReader12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：82 行

```asm
0000000000174b5c	sub	sp, sp, #0x80
0000000000174b60	stp	x22, x21, [sp, #0x50]
0000000000174b64	stp	x20, x19, [sp, #0x60]
0000000000174b68	stp	x29, x30, [sp, #0x70]
0000000000174b6c	add	x29, sp, #0x70
0000000000174b70	mov	x19, x8
0000000000174b74	adrp	x8, 1286 ; 0x67a000
0000000000174b78	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000174b7c	ldr	x8, [x8]
0000000000174b80	stur	x8, [x29, #-0x28]
0000000000174b84	adrp	x1, 1188 ; 0x618000
0000000000174b88	add	x1, x1, #0x5af ; literal pool for: "chemical/x-mdl-rdf"
0000000000174b8c	add	x20, sp, #0x18
0000000000174b90	add	x0, sp, #0x18
0000000000174b94	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000174b98	add	x0, x20, #0x18
0000000000174b9c	adrp	x1, 1188 ; 0x618000
0000000000174ba0	add	x1, x1, #0x5c2 ; literal pool for: "chemical/x-mdl-rdf-v3000"
0000000000174ba4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000174ba8	stp	xzr, xzr, [x19]
0000000000174bac	str	xzr, [x19, #0x10]
0000000000174bb0	str	x19, [sp, #0x8]
0000000000174bb4	strb	wzr, [sp, #0x10]
0000000000174bb8	mov	w0, #0x30
0000000000174bbc	bl	0x5759bc ; symbol stub for: __Znwm
0000000000174bc0	mov	x20, x0
0000000000174bc4	stp	x0, x0, [x19]
0000000000174bc8	add	x8, x0, #0x30
0000000000174bcc	mov	x0, x19
0000000000174bd0	str	x8, [x0, #0x10]!
0000000000174bd4	add	x21, sp, #0x18
0000000000174bd8	add	x2, x21, #0x30
0000000000174bdc	add	x1, sp, #0x18
0000000000174be0	mov	x3, x20
0000000000174be4	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
0000000000174be8	mov	x20, #0x0
0000000000174bec	str	x0, [x19, #0x8]
0000000000174bf0	add	x8, x21, x20
0000000000174bf4	ldrsb	w9, [x8, #0x2f]
0000000000174bf8	tbz	w9, #0x1f, 0x174c04
0000000000174bfc	ldr	x0, [x8, #0x18]
0000000000174c00	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000174c04	sub	x20, x20, #0x18
0000000000174c08	cmn	x20, #0x30
0000000000174c0c	b.ne	0x174bf0
0000000000174c10	ldur	x8, [x29, #-0x28]
0000000000174c14	adrp	x9, 1286 ; 0x67a000
0000000000174c18	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000174c1c	ldr	x9, [x9]
0000000000174c20	cmp	x9, x8
0000000000174c24	b.ne	0x174c3c
0000000000174c28	ldp	x29, x30, [sp, #0x70]
0000000000174c2c	ldp	x20, x19, [sp, #0x60]
0000000000174c30	ldp	x22, x21, [sp, #0x50]
0000000000174c34	add	sp, sp, #0x80
0000000000174c38	ret
0000000000174c3c	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000174c40	mov	x8, x20
0000000000174c44	mov	x20, x0
0000000000174c48	str	x8, [x19, #0x8]
0000000000174c4c	b	0x174c54
0000000000174c50	mov	x20, x0
0000000000174c54	add	x0, sp, #0x8
0000000000174c58	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000174c5c	mov	x19, #0x0
0000000000174c60	add	x21, sp, #0x18
0000000000174c64	add	x8, x21, x19
0000000000174c68	ldrsb	w9, [x8, #0x2f]
0000000000174c6c	tbz	w9, #0x1f, 0x174c78
0000000000174c70	ldr	x0, [x8, #0x18]
0000000000174c74	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000174c78	sub	x19, x19, #0x18
0000000000174c7c	cmn	x19, #0x30
0000000000174c80	b.ne	0x174c64
0000000000174c84	b	0x174c9c
0000000000174c88	mov	x20, x0
0000000000174c8c	ldrsb	w8, [sp, #0x2f]
0000000000174c90	tbz	w8, #0x1f, 0x174c9c
0000000000174c94	ldr	x0, [sp, #0x18]
0000000000174c98	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000174c9c	mov	x0, x20
0000000000174ca0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDLRDFileReader::GetFileExtensions() const`

- **符号原名**：`__ZNK15MDLRDFileReader17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：82 行

```asm
0000000000174cf8	sub	sp, sp, #0x80
0000000000174cfc	stp	x22, x21, [sp, #0x50]
0000000000174d00	stp	x20, x19, [sp, #0x60]
0000000000174d04	stp	x29, x30, [sp, #0x70]
0000000000174d08	add	x29, sp, #0x70
0000000000174d0c	mov	x19, x8
0000000000174d10	adrp	x8, 1286 ; 0x67a000
0000000000174d14	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000174d18	ldr	x8, [x8]
0000000000174d1c	stur	x8, [x29, #-0x28]
0000000000174d20	adrp	x1, 1190 ; 0x61a000
0000000000174d24	add	x1, x1, #0xdff ; literal pool for: ".rd"
0000000000174d28	add	x20, sp, #0x18
0000000000174d2c	add	x0, sp, #0x18
0000000000174d30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000174d34	add	x0, x20, #0x18
0000000000174d38	adrp	x1, 1190 ; 0x61a000
0000000000174d3c	add	x1, x1, #0xe03 ; literal pool for: ".rdf"
0000000000174d40	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000174d44	stp	xzr, xzr, [x19]
0000000000174d48	str	xzr, [x19, #0x10]
0000000000174d4c	str	x19, [sp, #0x8]
0000000000174d50	strb	wzr, [sp, #0x10]
0000000000174d54	mov	w0, #0x30
0000000000174d58	bl	0x5759bc ; symbol stub for: __Znwm
0000000000174d5c	mov	x20, x0
0000000000174d60	stp	x0, x0, [x19]
0000000000174d64	add	x8, x0, #0x30
0000000000174d68	mov	x0, x19
0000000000174d6c	str	x8, [x0, #0x10]!
0000000000174d70	add	x21, sp, #0x18
0000000000174d74	add	x2, x21, #0x30
0000000000174d78	add	x1, sp, #0x18
0000000000174d7c	mov	x3, x20
0000000000174d80	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
0000000000174d84	mov	x20, #0x0
0000000000174d88	str	x0, [x19, #0x8]
0000000000174d8c	add	x8, x21, x20
0000000000174d90	ldrsb	w9, [x8, #0x2f]
0000000000174d94	tbz	w9, #0x1f, 0x174da0
0000000000174d98	ldr	x0, [x8, #0x18]
0000000000174d9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000174da0	sub	x20, x20, #0x18
0000000000174da4	cmn	x20, #0x30
0000000000174da8	b.ne	0x174d8c
0000000000174dac	ldur	x8, [x29, #-0x28]
0000000000174db0	adrp	x9, 1286 ; 0x67a000
0000000000174db4	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000174db8	ldr	x9, [x9]
0000000000174dbc	cmp	x9, x8
0000000000174dc0	b.ne	0x174dd8
0000000000174dc4	ldp	x29, x30, [sp, #0x70]
0000000000174dc8	ldp	x20, x19, [sp, #0x60]
0000000000174dcc	ldp	x22, x21, [sp, #0x50]
0000000000174dd0	add	sp, sp, #0x80
0000000000174dd4	ret
0000000000174dd8	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000174ddc	mov	x8, x20
0000000000174de0	mov	x20, x0
0000000000174de4	str	x8, [x19, #0x8]
0000000000174de8	b	0x174df0
0000000000174dec	mov	x20, x0
0000000000174df0	add	x0, sp, #0x8
0000000000174df4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000174df8	mov	x19, #0x0
0000000000174dfc	add	x21, sp, #0x18
0000000000174e00	add	x8, x21, x19
0000000000174e04	ldrsb	w9, [x8, #0x2f]
0000000000174e08	tbz	w9, #0x1f, 0x174e14
0000000000174e0c	ldr	x0, [x8, #0x18]
0000000000174e10	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000174e14	sub	x19, x19, #0x18
0000000000174e18	cmn	x19, #0x30
0000000000174e1c	b.ne	0x174e00
0000000000174e20	b	0x174e38
0000000000174e24	mov	x20, x0
0000000000174e28	ldrsb	w8, [sp, #0x2f]
0000000000174e2c	tbz	w8, #0x1f, 0x174e38
0000000000174e30	ldr	x0, [sp, #0x18]
0000000000174e34	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000174e38	mov	x0, x20
0000000000174e3c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDLRDFileReader::GetMimeTypes() const`

- **符号原名**：`__ZNK15MDLRDFileReader12GetMimeTypesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
0000000000002300	sub	sp, sp, #0x80
0000000000002304	stp	x22, x21, [sp, #0x50]
0000000000002308	stp	x20, x19, [sp, #0x60]
000000000000230c	stp	x29, x30, [sp, #0x70]
0000000000002310	add	x29, sp, #0x70
0000000000002314	mov	x19, x8
0000000000002318	adrp	x8, 2466 ; 0x9a4000
000000000000231c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000002320	ldr	x8, [x8]
0000000000002324	stur	x8, [x29, #-0x28]
0000000000002328	adrp	x1, 2323 ; 0x915000
000000000000232c	add	x1, x1, #0x30e ; literal pool for: "chemical/x-mdl-rdf"
0000000000002330	add	x20, sp, #0x18
0000000000002334	add	x0, sp, #0x18
0000000000002338	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000000233c	add	x0, x20, #0x18
0000000000002340	adrp	x1, 2323 ; 0x915000
0000000000002344	add	x1, x1, #0x321 ; literal pool for: "chemical/x-mdl-rdf-v3000"
0000000000002348	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000000234c	stp	xzr, xzr, [x19]
0000000000002350	str	xzr, [x19, #0x10]
0000000000002354	str	x19, [sp, #0x8]
0000000000002358	strb	wzr, [sp, #0x10]
000000000000235c	mov	w0, #0x30
0000000000002360	bl	0x889298 ; symbol stub for: __Znwm
0000000000002364	mov	x20, x0
0000000000002368	stp	x0, x0, [x19]
000000000000236c	add	x8, x0, #0x30
0000000000002370	mov	x0, x19
0000000000002374	str	x8, [x0, #0x10]!
0000000000002378	add	x21, sp, #0x18
000000000000237c	add	x2, x21, #0x30
0000000000002380	add	x1, sp, #0x18
0000000000002384	mov	x3, x20
0000000000002388	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
000000000000238c	mov	x20, #0x0
0000000000002390	str	x0, [x19, #0x8]
0000000000002394	add	x8, x21, x20
0000000000002398	ldrsb	w9, [x8, #0x2f]
000000000000239c	tbz	w9, #0x1f, 0x23a8
00000000000023a0	ldr	x0, [x8, #0x18]
00000000000023a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000023a8	sub	x20, x20, #0x18
00000000000023ac	cmn	x20, #0x30
00000000000023b0	b.ne	0x2394
00000000000023b4	ldur	x8, [x29, #-0x28]
00000000000023b8	adrp	x9, 2466 ; 0x9a4000
00000000000023bc	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000023c0	ldr	x9, [x9]
00000000000023c4	cmp	x9, x8
00000000000023c8	b.ne	0x23e0
00000000000023cc	ldp	x29, x30, [sp, #0x70]
00000000000023d0	ldp	x20, x19, [sp, #0x60]
00000000000023d4	ldp	x22, x21, [sp, #0x50]
00000000000023d8	add	sp, sp, #0x80
00000000000023dc	ret
00000000000023e0	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000000023e4	mov	x8, x20
00000000000023e8	mov	x20, x0
00000000000023ec	str	x8, [x19, #0x8]
00000000000023f0	b	0x23f8
00000000000023f4	mov	x20, x0
00000000000023f8	add	x0, sp, #0x8
00000000000023fc	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000002400	mov	x19, #0x0
0000000000002404	add	x21, sp, #0x18
0000000000002408	add	x8, x21, x19
000000000000240c	ldrsb	w9, [x8, #0x2f]
0000000000002410	tbz	w9, #0x1f, 0x241c
0000000000002414	ldr	x0, [x8, #0x18]
0000000000002418	bl	0x889280 ; symbol stub for: __ZdlPv
000000000000241c	sub	x19, x19, #0x18
0000000000002420	cmn	x19, #0x30
0000000000002424	b.ne	0x2408
0000000000002428	b	0x2440
000000000000242c	mov	x20, x0
0000000000002430	ldrsb	w8, [sp, #0x2f]
0000000000002434	tbz	w8, #0x1f, 0x2440
0000000000002438	ldr	x0, [sp, #0x18]
000000000000243c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000002440	mov	x0, x20
0000000000002444	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLRDFileReader::GetFileExtensions() const`

- **符号原名**：`__ZNK15MDLRDFileReader17GetFileExtensionsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
0000000000002448	sub	sp, sp, #0x80
000000000000244c	stp	x22, x21, [sp, #0x50]
0000000000002450	stp	x20, x19, [sp, #0x60]
0000000000002454	stp	x29, x30, [sp, #0x70]
0000000000002458	add	x29, sp, #0x70
000000000000245c	mov	x19, x8
0000000000002460	adrp	x8, 2466 ; 0x9a4000
0000000000002464	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000002468	ldr	x8, [x8]
000000000000246c	stur	x8, [x29, #-0x28]
0000000000002470	adrp	x1, 2323 ; 0x915000
0000000000002474	add	x1, x1, #0x341 ; literal pool for: ".rd"
0000000000002478	add	x20, sp, #0x18
000000000000247c	add	x0, sp, #0x18
0000000000002480	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000002484	add	x0, x20, #0x18
0000000000002488	adrp	x1, 2323 ; 0x915000
000000000000248c	add	x1, x1, #0x345 ; literal pool for: ".rdf"
0000000000002490	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000002494	stp	xzr, xzr, [x19]
0000000000002498	str	xzr, [x19, #0x10]
000000000000249c	str	x19, [sp, #0x8]
00000000000024a0	strb	wzr, [sp, #0x10]
00000000000024a4	mov	w0, #0x30
00000000000024a8	bl	0x889298 ; symbol stub for: __Znwm
00000000000024ac	mov	x20, x0
00000000000024b0	stp	x0, x0, [x19]
00000000000024b4	add	x8, x0, #0x30
00000000000024b8	mov	x0, x19
00000000000024bc	str	x8, [x0, #0x10]!
00000000000024c0	add	x21, sp, #0x18
00000000000024c4	add	x2, x21, #0x30
00000000000024c8	add	x1, sp, #0x18
00000000000024cc	mov	x3, x20
00000000000024d0	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000000024d4	mov	x20, #0x0
00000000000024d8	str	x0, [x19, #0x8]
00000000000024dc	add	x8, x21, x20
00000000000024e0	ldrsb	w9, [x8, #0x2f]
00000000000024e4	tbz	w9, #0x1f, 0x24f0
00000000000024e8	ldr	x0, [x8, #0x18]
00000000000024ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000024f0	sub	x20, x20, #0x18
00000000000024f4	cmn	x20, #0x30
00000000000024f8	b.ne	0x24dc
00000000000024fc	ldur	x8, [x29, #-0x28]
0000000000002500	adrp	x9, 2466 ; 0x9a4000
0000000000002504	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000002508	ldr	x9, [x9]
000000000000250c	cmp	x9, x8
0000000000002510	b.ne	0x2528
0000000000002514	ldp	x29, x30, [sp, #0x70]
0000000000002518	ldp	x20, x19, [sp, #0x60]
000000000000251c	ldp	x22, x21, [sp, #0x50]
0000000000002520	add	sp, sp, #0x80
0000000000002524	ret
0000000000002528	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
000000000000252c	mov	x8, x20
0000000000002530	mov	x20, x0
0000000000002534	str	x8, [x19, #0x8]
0000000000002538	b	0x2540
000000000000253c	mov	x20, x0
0000000000002540	add	x0, sp, #0x8
0000000000002544	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000002548	mov	x19, #0x0
000000000000254c	add	x21, sp, #0x18
0000000000002550	add	x8, x21, x19
0000000000002554	ldrsb	w9, [x8, #0x2f]
0000000000002558	tbz	w9, #0x1f, 0x2564
000000000000255c	ldr	x0, [x8, #0x18]
0000000000002560	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000002564	sub	x19, x19, #0x18
0000000000002568	cmn	x19, #0x30
000000000000256c	b.ne	0x2550
0000000000002570	b	0x2588
0000000000002574	mov	x20, x0
0000000000002578	ldrsb	w8, [sp, #0x2f]
000000000000257c	tbz	w8, #0x1f, 0x2588
0000000000002580	ldr	x0, [sp, #0x18]
0000000000002584	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000002588	mov	x0, x20
000000000000258c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLRDFileReader::ReadReaction(istreamTracker&)`

- **符号原名**：`__ZN15MDLRDFileReader12ReadReactionER14istreamTracker`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
00000000000014f8	sub	sp, sp, #0x170
00000000000014fc	stp	x22, x21, [sp, #0x140]
0000000000001500	stp	x20, x19, [sp, #0x150]
0000000000001504	stp	x29, x30, [sp, #0x160]
0000000000001508	add	x29, sp, #0x160
000000000000150c	mov	x20, x1
0000000000001510	mov	x21, x0
0000000000001514	mov	x19, x8
0000000000001518	stp	xzr, xzr, [x8]
000000000000151c	add	x0, sp, #0x8
0000000000001520	bl	__ZN10MDLRxnFileC1Ev
0000000000001524	ldrb	w1, [x21, #0x8]
0000000000001528	add	x0, sp, #0x8
000000000000152c	bl	__ZN10MDLRxnFile17SetLabelCumulenesEb
0000000000001530	ldr	w1, [x21, #0xc]
0000000000001534	add	x0, sp, #0x8
0000000000001538	bl	__ZN10MDLRxnFile14SetReadESCModeE14MDLReadESCMode
000000000000153c	add	x0, sp, #0x8
0000000000001540	mov	x1, x20
0000000000001544	bl	__ZN10MDLRxnFile12ParseRxnFileER14istreamTracker
0000000000001548	add	x0, sp, #0x8
000000000000154c	bl	__ZNK10MDLRxnFilecvP9CDXObjectEv
0000000000001550	mov	x1, x0
0000000000001554	mov	x0, x19
0000000000001558	bl	__ZNSt3__110shared_ptrI9CDXObjectE5resetB8ue170006IS1_vEEvPT_
000000000000155c	add	x0, sp, #0x8
0000000000001560	bl	__ZN10MDLRxnFileD2Ev
0000000000001564	ldp	x29, x30, [sp, #0x160]
0000000000001568	ldp	x20, x19, [sp, #0x150]
000000000000156c	ldp	x22, x21, [sp, #0x140]
0000000000001570	add	sp, sp, #0x170
0000000000001574	ret
0000000000001578	mov	x20, x0
000000000000157c	b	0x158c
0000000000001580	mov	x20, x0
0000000000001584	add	x0, sp, #0x8
0000000000001588	bl	__ZN10MDLRxnFileD2Ev
000000000000158c	mov	x0, x20
0000000000001590	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000001594	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000001598	b	0x1564
000000000000159c	mov	x20, x0
00000000000015a0	mov	x0, x19
00000000000015a4	bl	__ZNSt3__110shared_ptrI9CDXObjectED2B8ue170006Ev
00000000000015a8	mov	x0, x20
00000000000015ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLRDFileReader::ReadMolecule(istreamTracker&)`

- **符号原名**：`__ZN15MDLRDFileReader12ReadMoleculeER14istreamTracker`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000000013e0	stp	x28, x27, [sp, #-0x30]!
00000000000013e4	stp	x20, x19, [sp, #0x10]
00000000000013e8	stp	x29, x30, [sp, #0x20]
00000000000013ec	add	x29, sp, #0x20
00000000000013f0	sub	sp, sp, #0x2c0
00000000000013f4	mov	x20, x1
00000000000013f8	mov	x19, x8
00000000000013fc	stp	xzr, xzr, [x8]
0000000000001400	ldrb	w1, [x0, #0x8]
0000000000001404	ldr	w2, [x0, #0xc]
0000000000001408	mov	x0, sp
000000000000140c	mov	w3, #0x0
0000000000001410	mov	x4, #0x0
0000000000001414	bl	__ZN10MDLMolFileC1Eb14MDLReadESCMode15MDLWriteESCModePKNSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEE
0000000000001418	mov	x0, sp
000000000000141c	mov	x1, x20
0000000000001420	bl	__ZN10MDLMolFile12ParseMolFileER14istreamTracker
0000000000001424	cbz	w0, 0x143c
0000000000001428	mov	x0, sp
000000000000142c	bl	__ZNK10MDLConnTabcvP9CDXObjectEv
0000000000001430	mov	x1, x0
0000000000001434	mov	x0, x19
0000000000001438	bl	__ZNSt3__110shared_ptrI9CDXObjectE5resetB8ue170006IS1_vEEvPT_
000000000000143c	mov	x0, sp
0000000000001440	bl	__ZN10MDLMolFileD1Ev
0000000000001444	add	sp, sp, #0x2c0
0000000000001448	ldp	x29, x30, [sp, #0x20]
000000000000144c	ldp	x20, x19, [sp, #0x10]
0000000000001450	ldp	x28, x27, [sp], #0x30
0000000000001454	ret
0000000000001458	mov	x20, x0
000000000000145c	b	0x146c
0000000000001460	mov	x20, x0
0000000000001464	mov	x0, sp
0000000000001468	bl	__ZN10MDLMolFileD1Ev
000000000000146c	mov	x0, x20
0000000000001470	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000001474	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000001478	b	0x1444
000000000000147c	mov	x20, x0
0000000000001480	mov	x0, x19
0000000000001484	bl	__ZNSt3__110shared_ptrI9CDXObjectED2B8ue170006Ev
0000000000001488	mov	x0, x20
000000000000148c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLRDFileReader::MDLRDFileReader()`

- **符号原名**：`__ZN15MDLRDFileReaderC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000001388	adrp	x8, 2468 ; 0x9a5000
000000000000138c	add	x8, x8, #0x2b8
0000000000001390	str	x8, [x0]
0000000000001394	mov	w8, #0x1
0000000000001398	strb	w8, [x0, #0x8]
000000000000139c	str	wzr, [x0, #0xc]
00000000000013a0	ret
```

### `MDLRDFileReader::MDLRDFileReader()`

- **符号原名**：`__ZN15MDLRDFileReaderC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
00000000000013a4	adrp	x8, 2468 ; 0x9a5000
00000000000013a8	add	x8, x8, #0x2b8
00000000000013ac	str	x8, [x0]
00000000000013b0	mov	w8, #0x1
00000000000013b4	strb	w8, [x0, #0x8]
00000000000013b8	str	wzr, [x0, #0xc]
00000000000013bc	ret
```

### `MDLRDFileReader::~MDLRDFileReader()`

- **符号原名**：`__ZN15MDLRDFileReaderD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000000022ec	stp	x29, x30, [sp, #-0x10]!
00000000000022f0	mov	x29, sp
00000000000022f4	bl	__ZN16FileReaderWriterD2Ev
00000000000022f8	ldp	x29, x30, [sp], #0x10
00000000000022fc	b	0x889280 ; symbol stub for: __ZdlPv
```

