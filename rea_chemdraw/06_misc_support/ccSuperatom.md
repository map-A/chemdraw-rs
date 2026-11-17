# 类反汇编规范：`ccSuperatom`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：30

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccSuperatom::~ccSuperatom()` | 18 | Medium |
| `ccSuperatom::ccSuperatom(ccSuperatom const&)` | 38 | Complex |
| `ccSuperatom::Clone() const` | 18 | Medium |
| `ccSuperatom::OnChangeExternalAtomNumbering(std::__1::vector<int, std::__1::allocator<int>> const&)` | 26 | Medium |
| `ccSuperatom::OnChangeExternalAtomNumbering(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)` | 51 | Complex |
| `ccSuperatom::OnChangeExternalAtomNumbering(int, ccSet const&)` | 37 | Complex |
| `ccSuperatom::OnChangeInternalAtomNumbering(std::__1::vector<int, std::__1::allocator<int>> const&)` | 23 | Medium |
| `ccSuperatom::Validate(unsigned int, int, ccMolecule const*, ccErr**) const` | 36 | Complex |
| `ccSuperatom::Validate(ccValidationPacket&, int)` | 140 | Complex |
| `ccSuperatom::IsInternallyValid(ccErr**) const` | 122 | Complex |
| `ccSuperatom::IsProperlyBound(ccMolecule const&, bool, ccErr**, bool*) const` | 262 | Complex |
| `ccSuperatom::ccSuperatom()` | 1 | Trivial/Inline |
| `ccSuperatom::ccSuperatom()` | 26 | Medium |
| `ccSuperatom::operator=(ccSuperatom const&)` | 26 | Medium |
| `ccSuperatom::ccSuperatom(ccMolecule const&, int, TransferOwnership)` | 52 | Complex |
| `ccSuperatom::ccSuperatom(ccMolecule const&, int, TransferOwnership)` | 1 | Trivial/Inline |
| `ccSuperatom::Swap(ccSuperatom&)` | 28 | Medium |
| `ccSuperatom::Dump(unsigned int, int) const` | 169 | Complex |
| `ccSuperatom::IsVacuous() const` | 40 | Complex |
| `ccSuperatom::FindLinkToExternalAtom(int) const` | 19 | Medium |
| `ccSuperatom::AddLink(ccSuperatom::Link const&, ccMolecule const*)` | 70 | Complex |
| `ccSuperatom::RemoveLink(int)` | 20 | Medium |
| `ccSuperatom::BindSuperatom(ccSuperatom::BindingInfo const&)` | 22 | Medium |
| `ccSuperatom::SetDefaultBinding(ccMolecule const&, int)` | 46 | Complex |
| `ccSuperatom::~ccSuperatom()` | 1 | Trivial/Inline |
| `ccSuperatom::~ccSuperatom()` | 5 | Medium |
| `ccSuperatom::IsValid() const` | 5 | Medium |
| `ccSuperatom::ObjType() const` | 2 | Trivial/Inline |
| `ccSuperatom::IsSuperatom() const` | 2 | Trivial/Inline |
| `ccSuperatom::MightChangeExternalAtomNumbering() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccSuperatom::IsProperlyBound(ccMolecule const&, bool, ccErr**, bool*) const`

- **符号原名**：`__ZNK11ccSuperatom15IsProperlyBoundERK10ccMoleculebPP5ccErrPb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：262 行

```asm
00000000006b2018	sub	sp, sp, #0x140
00000000006b201c	stp	x28, x27, [sp, #0xe0]
00000000006b2020	stp	x26, x25, [sp, #0xf0]
00000000006b2024	stp	x24, x23, [sp, #0x100]
00000000006b2028	stp	x22, x21, [sp, #0x110]
00000000006b202c	stp	x20, x19, [sp, #0x120]
00000000006b2030	stp	x29, x30, [sp, #0x130]
00000000006b2034	add	x29, sp, #0x130
00000000006b2038	mov	x21, x4
00000000006b203c	mov	x19, x3
00000000006b2040	mov	x22, x2
00000000006b2044	mov	x23, x1
00000000006b2048	mov	x20, x0
00000000006b204c	cbz	x4, 0x6b2054
00000000006b2050	strb	wzr, [x21]
00000000006b2054	ldr	w24, [x20, #0x178]
00000000006b2058	cmn	w24, #0x1
00000000006b205c	b.eq	0x6b22b0
00000000006b2060	tbnz	w24, #0x1f, 0x6b226c
00000000006b2064	ldr	x8, [x23]
00000000006b2068	ldr	x8, [x8, #0x130]
00000000006b206c	mov	x0, x23
00000000006b2070	blr	x8
00000000006b2074	cmp	w0, w24
00000000006b2078	b.le	0x6b226c
00000000006b207c	ldr	w1, [x20, #0x178]
00000000006b2080	ldr	x8, [x23]
00000000006b2084	ldr	x8, [x8, #0x198]
00000000006b2088	mov	x0, x23
00000000006b208c	blr	x8
00000000006b2090	ldr	x8, [x0]
00000000006b2094	ldr	x8, [x8, #0x38]
00000000006b2098	blr	x8
00000000006b209c	tbz	w0, #0x0, 0x6b22d0
00000000006b20a0	mov	x0, x23
00000000006b20a4	mov	w1, #0x20
00000000006b20a8	mov	w2, #0x10
00000000006b20ac	mov	w3, #0x0
00000000006b20b0	mov	x4, #0x0
00000000006b20b4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b20b8	ldrsw	x1, [x20, #0x178]
00000000006b20bc	str	x0, [sp, #0x8]
00000000006b20c0	ldr	x8, [x0, #0x38]
00000000006b20c4	mov	w9, #0x38
00000000006b20c8	smull	x9, w1, w9
00000000006b20cc	ldr	w8, [x8, x9]
00000000006b20d0	ldp	x10, x9, [x20, #0x180]
00000000006b20d4	sub	x9, x9, x10
00000000006b20d8	lsr	x9, x9, #2
00000000006b20dc	mov	w10, #0xaaab
00000000006b20e0	movk	w10, #0xaaaa, lsl #16
00000000006b20e4	mul	w9, w9, w10
00000000006b20e8	cmp	w8, w9
00000000006b20ec	b.eq	0x6b2100
00000000006b20f0	cbz	w22, 0x6b22f0
00000000006b20f4	mov	x0, x23
00000000006b20f8	bl	__ZL26ccProvideSingleMissingLinkRK10ccMoleculei
00000000006b20fc	tbz	w0, #0x0, 0x6b22f0
00000000006b2100	ldr	x8, [x23]
00000000006b2104	ldr	x8, [x8, #0x130]
00000000006b2108	mov	x0, x23
00000000006b210c	blr	x8
00000000006b2110	mov	x1, x0
00000000006b2114	add	x0, sp, #0x80
00000000006b2118	bl	__ZN5ccSetC1Ei
00000000006b211c	ldr	x8, [x23]
00000000006b2120	ldr	x8, [x8, #0x130]
00000000006b2124	mov	x0, x23
00000000006b2128	blr	x8
00000000006b212c	mov	x1, x0
00000000006b2130	add	x0, sp, #0x28
00000000006b2134	bl	__ZN5ccSetC1Ei
00000000006b2138	ldp	x25, x8, [x20, #0x180]
00000000006b213c	sub	x8, x8, x25
00000000006b2140	lsr	x8, x8, #2
00000000006b2144	mov	w9, #0xaaab
00000000006b2148	movk	w9, #0xaaaa, lsl #16
00000000006b214c	mul	w8, w8, w9
00000000006b2150	cmp	w8, #0x1
00000000006b2154	b.lt	0x6b2254
00000000006b2158	mov	x26, #0x0
00000000006b215c	mov	x27, #0x0
00000000006b2160	mov	w28, #0x38
00000000006b2164	ldr	w24, [x25, x26]
00000000006b2168	tbnz	w24, #0x1f, 0x6b218c
00000000006b216c	ldr	x8, [x23]
00000000006b2170	ldr	x8, [x8, #0x130]
00000000006b2174	mov	x0, x23
00000000006b2178	blr	x8
00000000006b217c	cmp	w0, w24
00000000006b2180	b.le	0x6b218c
00000000006b2184	ldr	w1, [x25, x26]
00000000006b2188	b	0x6b21fc
00000000006b218c	mov	x0, x23
00000000006b2190	mov	w1, #0x20
00000000006b2194	mov	w2, #0x10
00000000006b2198	mov	w3, #0x0
00000000006b219c	mov	x4, #0x0
00000000006b21a0	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b21a4	cbz	w22, 0x6b2324
00000000006b21a8	ldp	x9, x8, [x20, #0x180]
00000000006b21ac	sub	x8, x8, x9
00000000006b21b0	lsr	x8, x8, #2
00000000006b21b4	mov	w9, #0xaaab
00000000006b21b8	movk	w9, #0xaaaa, lsl #16
00000000006b21bc	mul	w10, w8, w9
00000000006b21c0	cmp	w10, #0x1
00000000006b21c4	b.gt	0x6b2324
00000000006b21c8	ldrsw	x8, [x20, #0x178]
00000000006b21cc	ldr	x9, [x0, #0x38]
00000000006b21d0	smull	x11, w8, w28
00000000006b21d4	ldr	w11, [x9, x11]
00000000006b21d8	cmp	w11, w10
00000000006b21dc	b.ne	0x6b2324
00000000006b21e0	smaddl	x8, w8, w28, x9
00000000006b21e4	ldr	x8, [x8, #0x28]
00000000006b21e8	ldr	w1, [x8]
00000000006b21ec	str	w1, [x25, x26]
00000000006b21f0	cbz	x21, 0x6b21fc
00000000006b21f4	mov	w8, #0x1
00000000006b21f8	strb	w8, [x21]
00000000006b21fc	add	x0, sp, #0x80
00000000006b2200	mov	w2, #0x1
00000000006b2204	bl	__ZN5ccSet6SetMemEib
00000000006b2208	ldrsw	x8, [x20, #0x178]
00000000006b220c	ldr	x9, [sp, #0x8]
00000000006b2210	ldr	x9, [x9, #0x38]
00000000006b2214	smaddl	x8, w8, w28, x9
00000000006b2218	ldr	x8, [x8, #0x28]
00000000006b221c	ldr	w1, [x8, x27, lsl #2]
00000000006b2220	add	x0, sp, #0x28
00000000006b2224	mov	w2, #0x1
00000000006b2228	bl	__ZN5ccSet6SetMemEib
00000000006b222c	add	x27, x27, #0x1
00000000006b2230	ldp	x25, x8, [x20, #0x180]
00000000006b2234	sub	x8, x8, x25
00000000006b2238	lsr	x8, x8, #2
00000000006b223c	mov	w9, #0xaaab
00000000006b2240	movk	w9, #0xaaaa, lsl #16
00000000006b2244	mul	w8, w8, w9
00000000006b2248	add	x26, x26, #0xc
00000000006b224c	cmp	x27, w8, sxtw
00000000006b2250	b.lt	0x6b2164
00000000006b2254	add	x0, sp, #0x80
00000000006b2258	add	x1, sp, #0x28
00000000006b225c	bl	__ZNK5ccSeteqERKS_
00000000006b2260	tbz	w0, #0x0, 0x6b2358
00000000006b2264	mov	w19, #0x1
00000000006b2268	b	0x6b237c
00000000006b226c	mov	w0, #0x60
00000000006b2270	bl	0x889298 ; symbol stub for: __Znwm
00000000006b2274	mov	x21, x0
00000000006b2278	ldr	w8, [x20, #0x178]
00000000006b227c	str	x8, [sp]
00000000006b2280	mov	w1, #0x82c
00000000006b2284	bl	__ZN5ccErrC1Eiz
00000000006b2288	mov	x0, x19
00000000006b228c	mov	x1, x21
00000000006b2290	ldp	x29, x30, [sp, #0x130]
00000000006b2294	ldp	x20, x19, [sp, #0x120]
00000000006b2298	ldp	x22, x21, [sp, #0x110]
00000000006b229c	ldp	x24, x23, [sp, #0x100]
00000000006b22a0	ldp	x26, x25, [sp, #0xf0]
00000000006b22a4	ldp	x28, x27, [sp, #0xe0]
00000000006b22a8	add	sp, sp, #0x140
00000000006b22ac	b	__Z6SetFREPP5ccErrS0_
00000000006b22b0	adrp	x1, 650 ; 0x93c000
00000000006b22b4	add	x1, x1, #0xaeb ; literal pool for: "Nickname not rooted in external mol"
00000000006b22b8	add	x0, sp, #0x80
00000000006b22bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006b22c0	add	x1, sp, #0x80
00000000006b22c4	mov	x0, x19
00000000006b22c8	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000006b22cc	b	0x6b230c
00000000006b22d0	adrp	x1, 650 ; 0x93c000
00000000006b22d4	add	x1, x1, #0xb0f ; literal pool for: "Nickname lost"
00000000006b22d8	add	x0, sp, #0x80
00000000006b22dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006b22e0	add	x1, sp, #0x80
00000000006b22e4	mov	x0, x19
00000000006b22e8	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000006b22ec	b	0x6b230c
00000000006b22f0	adrp	x1, 650 ; 0x93c000
00000000006b22f4	add	x1, x1, #0xb1d ; literal pool for: "Nickname has wrong number of connections"
00000000006b22f8	add	x0, sp, #0x80
00000000006b22fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006b2300	add	x1, sp, #0x80
00000000006b2304	mov	x0, x19
00000000006b2308	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000006b230c	mov	x19, x0
00000000006b2310	ldrsb	w8, [sp, #0x97]
00000000006b2314	tbz	w8, #0x1f, 0x6b238c
00000000006b2318	ldr	x0, [sp, #0x80]
00000000006b231c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b2320	b	0x6b238c
00000000006b2324	adrp	x1, 650 ; 0x93c000
00000000006b2328	add	x1, x1, #0xb46 ; literal pool for: "Nickname lacks external connection point"
00000000006b232c	add	x0, sp, #0x10
00000000006b2330	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006b2334	add	x1, sp, #0x10
00000000006b2338	mov	x0, x19
00000000006b233c	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000006b2340	mov	x19, x0
00000000006b2344	ldrsb	w8, [sp, #0x27]
00000000006b2348	tbz	w8, #0x1f, 0x6b237c
00000000006b234c	ldr	x0, [sp, #0x10]
00000000006b2350	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b2354	b	0x6b237c
00000000006b2358	mov	w0, #0x60
00000000006b235c	bl	0x889298 ; symbol stub for: __Znwm
00000000006b2360	mov	x20, x0
00000000006b2364	mov	w1, #0x82e
00000000006b2368	bl	__ZN5ccErrC1Eiz
00000000006b236c	mov	x0, x19
00000000006b2370	mov	x1, x20
00000000006b2374	bl	__Z6SetFREPP5ccErrS0_
00000000006b2378	mov	x19, x0
00000000006b237c	add	x0, sp, #0x28
00000000006b2380	bl	__ZN5ccSetD1Ev
00000000006b2384	add	x0, sp, #0x80
00000000006b2388	bl	__ZN5ccSetD1Ev
00000000006b238c	mov	x0, x19
00000000006b2390	ldp	x29, x30, [sp, #0x130]
00000000006b2394	ldp	x20, x19, [sp, #0x120]
00000000006b2398	ldp	x22, x21, [sp, #0x110]
00000000006b239c	ldp	x24, x23, [sp, #0x100]
00000000006b23a0	ldp	x26, x25, [sp, #0xf0]
00000000006b23a4	ldp	x28, x27, [sp, #0xe0]
00000000006b23a8	add	sp, sp, #0x140
00000000006b23ac	ret
00000000006b23b0	mov	x19, x0
00000000006b23b4	mov	x0, x20
00000000006b23b8	b	0x6b23cc
00000000006b23bc	mov	x19, x0
00000000006b23c0	ldrsb	w8, [sp, #0x27]
00000000006b23c4	tbz	w8, #0x1f, 0x6b2418
00000000006b23c8	ldr	x0, [sp, #0x10]
00000000006b23cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b23d0	b	0x6b2418
00000000006b23d4	b	0x6b2414
00000000006b23d8	b	0x6b23f0
00000000006b23dc	b	0x6b2414
00000000006b23e0	b	0x6b23f0
00000000006b23e4	mov	x19, x0
00000000006b23e8	b	0x6b2420
00000000006b23ec	b	0x6b2414
00000000006b23f0	mov	x19, x0
00000000006b23f4	ldrsb	w8, [sp, #0x97]
00000000006b23f8	tbz	w8, #0x1f, 0x6b2428
00000000006b23fc	ldr	x0, [sp, #0x80]
; ... (truncated 12 instructions)
```

### `ccSuperatom::Dump(unsigned int, int) const`

- **符号原名**：`__ZNK11ccSuperatom4DumpEji`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：169 行

```asm
00000000006b7cc4	sub	sp, sp, #0x90
00000000006b7cc8	stp	x28, x27, [sp, #0x30]
00000000006b7ccc	stp	x26, x25, [sp, #0x40]
00000000006b7cd0	stp	x24, x23, [sp, #0x50]
00000000006b7cd4	stp	x22, x21, [sp, #0x60]
00000000006b7cd8	stp	x20, x19, [sp, #0x70]
00000000006b7cdc	stp	x29, x30, [sp, #0x80]
00000000006b7ce0	add	x29, sp, #0x80
00000000006b7ce4	mov	x20, x2
00000000006b7ce8	mov	x19, x1
00000000006b7cec	mov	x21, x0
00000000006b7cf0	adrp	x0, 830 ; 0x9f5000
00000000006b7cf4	add	x0, x0, #0x968
00000000006b7cf8	adrp	x1, 645 ; 0x93c000
00000000006b7cfc	add	x1, x1, #0xa2c ; literal pool for: "IsInternallyValid = "
00000000006b7d00	bl	__ZN8ccOutputlsEPKc
00000000006b7d04	mov	x22, x0
00000000006b7d08	mov	x0, x21
00000000006b7d0c	mov	w1, #0x10
00000000006b7d10	bl	__ZNK11ccSuperatom17IsInternallyValidEPP5ccErr
00000000006b7d14	mov	w8, #0x46
00000000006b7d18	mov	w9, #0x54
00000000006b7d1c	cmp	w0, #0x0
00000000006b7d20	csel	w1, w9, w8, ne
00000000006b7d24	mov	x0, x22
00000000006b7d28	bl	__ZN8ccOutputlsEc
00000000006b7d2c	adrp	x1, 645 ; 0x93c000
00000000006b7d30	add	x1, x1, #0xa41 ; literal pool for: ";  External anchor atom = "
00000000006b7d34	bl	__ZN8ccOutputlsEPKc
00000000006b7d38	ldr	w1, [x21, #0x178]
00000000006b7d3c	bl	__ZN8ccOutputlsEi
00000000006b7d40	ldr	w8, [x0, #0x74]
00000000006b7d44	cbnz	w8, 0x6b7da0
00000000006b7d48	mov	x22, x0
00000000006b7d4c	ldr	x8, [x22, #0x78]!
00000000006b7d50	ldur	x8, [x8, #-0x18]
00000000006b7d54	add	x0, x22, x8
00000000006b7d58	add	x8, sp, #0x10
00000000006b7d5c	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006b7d60	adrp	x1, 749 ; 0x9a4000
00000000006b7d64	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006b7d68	add	x0, sp, #0x10
00000000006b7d6c	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006b7d70	ldr	x8, [x0]
00000000006b7d74	ldr	x8, [x8, #0x38]
00000000006b7d78	mov	w1, #0xa
00000000006b7d7c	blr	x8
00000000006b7d80	mov	x23, x0
00000000006b7d84	add	x0, sp, #0x10
00000000006b7d88	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006b7d8c	mov	x0, x22
00000000006b7d90	mov	x1, x23
00000000006b7d94	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006b7d98	mov	x0, x22
00000000006b7d9c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006b7da0	str	w19, [sp, #0xc]
00000000006b7da4	ldp	x9, x8, [x21, #0x180]
00000000006b7da8	sub	x8, x8, x9
00000000006b7dac	lsr	x8, x8, #2
00000000006b7db0	mov	w19, #0xaaab
00000000006b7db4	movk	w19, #0xaaaa, lsl #16
00000000006b7db8	adrp	x0, 830 ; 0x9f5000
00000000006b7dbc	add	x0, x0, #0x968
00000000006b7dc0	mul	w8, w8, w19
00000000006b7dc4	cbz	w8, 0x6b7ee8
00000000006b7dc8	adrp	x1, 645 ; 0x93c000
00000000006b7dcc	add	x1, x1, #0xa68 ; literal pool for: "Link#  Intern_Anchor  External_Conn  (Internal_Conn)\n"
00000000006b7dd0	bl	__ZN8ccOutputlsEPKc
00000000006b7dd4	ldp	x26, x8, [x21, #0x180]
00000000006b7dd8	sub	x8, x8, x26
00000000006b7ddc	lsr	x8, x8, #2
00000000006b7de0	mul	w8, w8, w19
00000000006b7de4	cmp	w8, #0x1
00000000006b7de8	b.lt	0x6b7ef4
00000000006b7dec	mov	x28, #0x0
00000000006b7df0	mov	x22, #0x0
00000000006b7df4	adrp	x23, 830 ; 0x9f5000
00000000006b7df8	add	x23, x23, #0x968
00000000006b7dfc	adrp	x24, 749 ; 0x9a4000
00000000006b7e00	ldr	x24, [x24, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006b7e04	mov	w19, #0xaaab
00000000006b7e08	movk	w19, #0xaaaa, lsl #16
00000000006b7e0c	adrp	x25, 645 ; 0x93c000
00000000006b7e10	add	x25, x25, #0xa9e ; literal pool for: "%4d  %12d  %12d  %13d"
00000000006b7e14	add	x0, sp, #0x10
00000000006b7e18	mov	x1, x25
00000000006b7e1c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006b7e20	add	x1, sp, #0x10
00000000006b7e24	mov	x0, x23
00000000006b7e28	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006b7e2c	mov	x0, x23
00000000006b7e30	mov	x1, x22
00000000006b7e34	bl	__ZN8ccOutputlsEi
00000000006b7e38	add	x8, x26, x28
00000000006b7e3c	ldr	w1, [x8, #0x8]
00000000006b7e40	bl	__ZN8ccOutputlsEi
00000000006b7e44	ldr	w1, [x26, x28]
00000000006b7e48	bl	__ZN8ccOutputlsEi
00000000006b7e4c	add	x8, x26, x28
00000000006b7e50	ldr	w1, [x8, #0x4]
00000000006b7e54	bl	__ZN8ccOutputlsEi
00000000006b7e58	mov	x26, x0
00000000006b7e5c	ldr	w8, [x0, #0x74]
00000000006b7e60	cbnz	w8, 0x6b7eb4
00000000006b7e64	ldr	x8, [x26, #0x78]!
00000000006b7e68	ldur	x8, [x8, #-0x18]
00000000006b7e6c	add	x0, x26, x8
00000000006b7e70	add	x8, sp, #0x28
00000000006b7e74	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006b7e78	add	x0, sp, #0x28
00000000006b7e7c	mov	x1, x24
00000000006b7e80	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006b7e84	ldr	x8, [x0]
00000000006b7e88	ldr	x8, [x8, #0x38]
00000000006b7e8c	mov	w1, #0xa
00000000006b7e90	blr	x8
00000000006b7e94	mov	x27, x0
00000000006b7e98	add	x0, sp, #0x28
00000000006b7e9c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006b7ea0	mov	x0, x26
00000000006b7ea4	mov	x1, x27
00000000006b7ea8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006b7eac	mov	x0, x26
00000000006b7eb0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006b7eb4	ldrsb	w8, [sp, #0x27]
00000000006b7eb8	tbz	w8, #0x1f, 0x6b7ec4
00000000006b7ebc	ldr	x0, [sp, #0x10]
00000000006b7ec0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b7ec4	add	x22, x22, #0x1
00000000006b7ec8	ldp	x26, x8, [x21, #0x180]
00000000006b7ecc	sub	x8, x8, x26
00000000006b7ed0	lsr	x8, x8, #2
00000000006b7ed4	mul	w8, w8, w19
00000000006b7ed8	add	x28, x28, #0xc
00000000006b7edc	cmp	x22, w8, sxtw
00000000006b7ee0	b.lt	0x6b7e14
00000000006b7ee4	b	0x6b7ef4
00000000006b7ee8	adrp	x1, 645 ; 0x93c000
00000000006b7eec	add	x1, x1, #0xa5c ; literal pool for: "(No links)\n"
00000000006b7ef0	bl	__ZN8ccOutputlsEPKc
00000000006b7ef4	ldr	x8, [x21, #0x60]!
00000000006b7ef8	ldr	x8, [x8, #0xe0]
00000000006b7efc	mov	x0, x21
00000000006b7f00	ldr	w1, [sp, #0xc]
00000000006b7f04	mov	x2, x20
00000000006b7f08	blr	x8
00000000006b7f0c	ldp	x29, x30, [sp, #0x80]
00000000006b7f10	ldp	x20, x19, [sp, #0x70]
00000000006b7f14	ldp	x22, x21, [sp, #0x60]
00000000006b7f18	ldp	x24, x23, [sp, #0x50]
00000000006b7f1c	ldp	x26, x25, [sp, #0x40]
00000000006b7f20	ldp	x28, x27, [sp, #0x30]
00000000006b7f24	add	sp, sp, #0x90
00000000006b7f28	ret
00000000006b7f2c	mov	x19, x0
00000000006b7f30	add	x0, sp, #0x10
00000000006b7f34	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006b7f38	b	0x6b7f60
00000000006b7f3c	mov	x19, x0
00000000006b7f40	add	x0, sp, #0x28
00000000006b7f44	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006b7f48	b	0x6b7f50
00000000006b7f4c	mov	x19, x0
00000000006b7f50	ldrsb	w8, [sp, #0x27]
00000000006b7f54	tbz	w8, #0x1f, 0x6b7f60
00000000006b7f58	ldr	x0, [sp, #0x10]
00000000006b7f5c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b7f60	mov	x0, x19
00000000006b7f64	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSuperatom::Validate(ccValidationPacket&, int)`

- **符号原名**：`__ZN11ccSuperatom8ValidateER18ccValidationPacketi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：140 行

```asm
00000000006b115c	sub	sp, sp, #0x60
00000000006b1160	stp	x24, x23, [sp, #0x20]
00000000006b1164	stp	x22, x21, [sp, #0x30]
00000000006b1168	stp	x20, x19, [sp, #0x40]
00000000006b116c	stp	x29, x30, [sp, #0x50]
00000000006b1170	add	x29, sp, #0x50
00000000006b1174	mov	x22, x2
00000000006b1178	mov	x19, x1
00000000006b117c	mov	x20, x0
00000000006b1180	ldr	x8, [x0]
00000000006b1184	ldr	x8, [x8, #0xa0]
00000000006b1188	blr	x8
00000000006b118c	mov	x21, x19
00000000006b1190	ldr	x9, [x21, #0x18]!
00000000006b1194	cbz	x9, 0x6b11a0
00000000006b1198	mov	x8, x0
00000000006b119c	b	0x6b12f8
00000000006b11a0	ldrb	w8, [x19]
00000000006b11a4	tbnz	w8, #0x7, 0x6b11fc
00000000006b11a8	ldr	w24, [x20, #0x14]
00000000006b11ac	cmp	w24, #0xe4
00000000006b11b0	b.ne	0x6b1204
00000000006b11b4	add	x23, x20, #0x60
00000000006b11b8	ldp	x8, x9, [x20, #0xf0]
00000000006b11bc	cmp	x8, x9
00000000006b11c0	b.eq	0x6b1254
00000000006b11c4	mov	w0, #0x60
00000000006b11c8	bl	0x889298 ; symbol stub for: __Znwm
00000000006b11cc	mov	x20, x0
00000000006b11d0	str	x22, [sp]
00000000006b11d4	mov	w1, #0x837
00000000006b11d8	bl	__ZN5ccErrC1Eiz
00000000006b11dc	mov	x0, x21
00000000006b11e0	mov	x1, x20
00000000006b11e4	bl	__Z6SetFREPP5ccErrS0_
00000000006b11e8	ldrb	w8, [x19, #0x10]
00000000006b11ec	cbz	w8, 0x6b12f8
00000000006b11f0	mov	x0, x23
00000000006b11f4	bl	__ZN10ccMolecule18ClearStoichiometryEv
00000000006b11f8	b	0x6b1238
00000000006b11fc	mov	w8, #0x1
00000000006b1200	b	0x6b12f8
00000000006b1204	mov	w0, #0x60
00000000006b1208	bl	0x889298 ; symbol stub for: __Znwm
00000000006b120c	mov	x23, x0
00000000006b1210	stp	x22, x24, [sp]
00000000006b1214	mov	w1, #0x82d
00000000006b1218	bl	__ZN5ccErrC1Eiz
00000000006b121c	mov	x0, x21
00000000006b1220	mov	x1, x23
00000000006b1224	bl	__Z6SetFREPP5ccErrS0_
00000000006b1228	ldrb	w8, [x19, #0x10]
00000000006b122c	cbz	w8, 0x6b12f8
00000000006b1230	mov	w8, #0xe4
00000000006b1234	str	w8, [x20, #0x14]
00000000006b1238	ldr	x8, [x19, #0x20]
00000000006b123c	mov	w9, #0x1
00000000006b1240	strb	w9, [x8]
00000000006b1244	ldrb	w8, [x19, #0x10]
00000000006b1248	cmp	w8, #0x0
00000000006b124c	cset	w8, ne
00000000006b1250	b	0x6b12f8
00000000006b1254	add	x4, sp, #0x1f
00000000006b1258	mov	x0, x23
00000000006b125c	mov	w1, #0x0
00000000006b1260	mov	x2, x21
00000000006b1264	mov	w3, #0x10
00000000006b1268	bl	__ZNK10ccMolecule8ValidateEjPP5ccErrS2_Pb
00000000006b126c	ldrb	w8, [sp, #0x1f]
00000000006b1270	cbz	w8, 0x6b1280
00000000006b1274	ldr	x8, [x19, #0x20]
00000000006b1278	mov	w9, #0x1
00000000006b127c	strb	w9, [x8]
00000000006b1280	cbz	w0, 0x6b12f4
00000000006b1284	mov	x0, x20
00000000006b1288	mov	x1, x21
00000000006b128c	bl	__ZNK11ccSuperatom17IsInternallyValidEPP5ccErr
00000000006b1290	cbz	w0, 0x6b12f4
00000000006b1294	cmn	w22, #0x1
00000000006b1298	b.eq	0x6b135c
00000000006b129c	ldr	x1, [x19, #0x8]
00000000006b12a0	cbz	x1, 0x6b135c
00000000006b12a4	ldr	w8, [x20, #0x178]
00000000006b12a8	cmn	w8, #0x1
00000000006b12ac	b.ne	0x6b12b8
00000000006b12b0	ldrb	w9, [x19, #0x1]
00000000006b12b4	tbz	w9, #0x0, 0x6b135c
00000000006b12b8	cmp	w8, w22
00000000006b12bc	b.ne	0x6b1314
00000000006b12c0	strb	wzr, [sp, #0x1e]
00000000006b12c4	ldrb	w2, [x19, #0x10]
00000000006b12c8	add	x4, sp, #0x1e
00000000006b12cc	mov	x0, x20
00000000006b12d0	mov	x3, x21
00000000006b12d4	bl	__ZNK11ccSuperatom15IsProperlyBoundERK10ccMoleculebPP5ccErrPb
00000000006b12d8	cbz	w0, 0x6b12f4
00000000006b12dc	ldrb	w8, [sp, #0x1e]
00000000006b12e0	cbz	w8, 0x6b135c
00000000006b12e4	ldr	x8, [x19, #0x20]
00000000006b12e8	mov	w9, #0x1
00000000006b12ec	strb	w9, [x8]
00000000006b12f0	b	0x6b135c
00000000006b12f4	mov	w8, #0x0
00000000006b12f8	mov	x0, x8
00000000006b12fc	ldp	x29, x30, [sp, #0x50]
00000000006b1300	ldp	x20, x19, [sp, #0x40]
00000000006b1304	ldp	x22, x21, [sp, #0x30]
00000000006b1308	ldp	x24, x23, [sp, #0x20]
00000000006b130c	add	sp, sp, #0x60
00000000006b1310	ret
00000000006b1314	mov	w0, #0x60
00000000006b1318	bl	0x889298 ; symbol stub for: __Znwm
00000000006b131c	mov	x23, x0
00000000006b1320	mov	x8, x22
00000000006b1324	str	x8, [sp]
00000000006b1328	adrp	x1, 651 ; 0x93c000
00000000006b132c	add	x1, x1, #0x66e ; literal pool for: "Nickname %d not bound to its outside mol"
00000000006b1330	bl	__ZN5ccErrC1EPKcz
00000000006b1334	mov	x0, x21
00000000006b1338	mov	x1, x23
00000000006b133c	bl	__Z6SetFREPP5ccErrS0_
00000000006b1340	ldrb	w8, [x19, #0x10]
00000000006b1344	cbz	w8, 0x6b135c
00000000006b1348	str	w22, [x20, #0x178]
00000000006b134c	ldr	x9, [x19, #0x20]
00000000006b1350	mov	w8, #0x1
00000000006b1354	strb	w8, [x9]
00000000006b1358	b	0x6b12f8
00000000006b135c	ldr	x8, [x19, #0x20]
00000000006b1360	ldrb	w8, [x8]
00000000006b1364	b	0x6b1248
00000000006b1368	b	0x6b1378
00000000006b136c	mov	x19, x0
00000000006b1370	mov	x0, x20
00000000006b1374	b	0x6b1380
00000000006b1378	mov	x19, x0
00000000006b137c	mov	x0, x23
00000000006b1380	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b1384	mov	x0, x19
00000000006b1388	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSuperatom::IsInternallyValid(ccErr**) const`

- **符号原名**：`__ZNK11ccSuperatom17IsInternallyValidEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：122 行

```asm
00000000006b1e30	sub	sp, sp, #0xd0
00000000006b1e34	stp	x28, x27, [sp, #0x70]
00000000006b1e38	stp	x26, x25, [sp, #0x80]
00000000006b1e3c	stp	x24, x23, [sp, #0x90]
00000000006b1e40	stp	x22, x21, [sp, #0xa0]
00000000006b1e44	stp	x20, x19, [sp, #0xb0]
00000000006b1e48	stp	x29, x30, [sp, #0xc0]
00000000006b1e4c	add	x29, sp, #0xc0
00000000006b1e50	mov	x19, x1
00000000006b1e54	mov	x20, x0
00000000006b1e58	bl	__ZNK11ccSuperatom9IsVacuousEv
00000000006b1e5c	tbz	w0, #0x0, 0x6b1e68
00000000006b1e60	mov	w19, #0x1
00000000006b1e64	b	0x6b1f8c
00000000006b1e68	mov	x21, x20
00000000006b1e6c	ldr	x8, [x21, #0x60]!
00000000006b1e70	ldr	x8, [x8, #0x130]
00000000006b1e74	mov	x0, x21
00000000006b1e78	blr	x8
00000000006b1e7c	mov	x1, x0
00000000006b1e80	add	x0, sp, #0x18
00000000006b1e84	bl	__ZN5ccSetC1Ei
00000000006b1e88	ldp	x22, x8, [x21, #0x120]
00000000006b1e8c	sub	x8, x8, x22
00000000006b1e90	lsr	x8, x8, #2
00000000006b1e94	mov	w24, #0xaaab
00000000006b1e98	movk	w24, #0xaaaa, lsl #16
00000000006b1e9c	mul	w8, w8, w24
00000000006b1ea0	cmp	w8, #0x1
00000000006b1ea4	b.lt	0x6b1f30
00000000006b1ea8	mov	x23, #0x0
00000000006b1eac	mov	x25, #0x0
00000000006b1eb0	add	x26, x22, x23
00000000006b1eb4	ldr	w27, [x26, #0x8]
00000000006b1eb8	tbnz	w27, #0x1f, 0x6b1f38
00000000006b1ebc	ldr	x8, [x21]
00000000006b1ec0	ldr	x8, [x8, #0x130]
00000000006b1ec4	mov	x0, x21
00000000006b1ec8	blr	x8
00000000006b1ecc	cmp	w0, w27
00000000006b1ed0	b.le	0x6b1f38
00000000006b1ed4	add	x26, x22, x23
00000000006b1ed8	ldr	w27, [x26, #0x4]
00000000006b1edc	tbnz	w27, #0x1f, 0x6b1f58
00000000006b1ee0	ldr	x8, [x21]
00000000006b1ee4	ldr	x8, [x8, #0x130]
00000000006b1ee8	mov	x0, x21
00000000006b1eec	blr	x8
00000000006b1ef0	cmp	w0, w27
00000000006b1ef4	b.le	0x6b1f58
00000000006b1ef8	ldrsw	x8, [x26, #0x4]
00000000006b1efc	ldr	x9, [x20, #0x140]
00000000006b1f00	ldr	x8, [x9, x8, lsl #3]
00000000006b1f04	ldr	w26, [x8, #0x14]
00000000006b1f08	cmp	w26, #0xf3
00000000006b1f0c	b.ne	0x6b1fb0
00000000006b1f10	add	x25, x25, #0x1
00000000006b1f14	ldp	x22, x8, [x20, #0x180]
00000000006b1f18	sub	x8, x8, x22
00000000006b1f1c	lsr	x8, x8, #2
00000000006b1f20	mul	w8, w8, w24
00000000006b1f24	add	x23, x23, #0xc
00000000006b1f28	cmp	x25, w8, sxtw
00000000006b1f2c	b.lt	0x6b1eb0
00000000006b1f30	mov	w19, #0x1
00000000006b1f34	b	0x6b1f84
00000000006b1f38	mov	w0, #0x60
00000000006b1f3c	bl	0x889298 ; symbol stub for: __Znwm
00000000006b1f40	mov	x20, x0
00000000006b1f44	ldr	w8, [x26, #0x8]
00000000006b1f48	str	x8, [sp]
00000000006b1f4c	mov	w1, #0x82c
00000000006b1f50	bl	__ZN5ccErrC1Eiz
00000000006b1f54	b	0x6b1f74
00000000006b1f58	mov	w0, #0x60
00000000006b1f5c	bl	0x889298 ; symbol stub for: __Znwm
00000000006b1f60	mov	x20, x0
00000000006b1f64	ldr	w8, [x26, #0x4]
00000000006b1f68	str	x8, [sp]
00000000006b1f6c	mov	w1, #0x82c
00000000006b1f70	bl	__ZN5ccErrC1Eiz
00000000006b1f74	mov	x0, x19
00000000006b1f78	mov	x1, x20
00000000006b1f7c	bl	__Z6SetFREPP5ccErrS0_
00000000006b1f80	mov	x19, x0
00000000006b1f84	add	x0, sp, #0x18
00000000006b1f88	bl	__ZN5ccSetD1Ev
00000000006b1f8c	mov	x0, x19
00000000006b1f90	ldp	x29, x30, [sp, #0xc0]
00000000006b1f94	ldp	x20, x19, [sp, #0xb0]
00000000006b1f98	ldp	x22, x21, [sp, #0xa0]
00000000006b1f9c	ldp	x24, x23, [sp, #0x90]
00000000006b1fa0	ldp	x26, x25, [sp, #0x80]
00000000006b1fa4	ldp	x28, x27, [sp, #0x70]
00000000006b1fa8	add	sp, sp, #0xd0
00000000006b1fac	ret
00000000006b1fb0	mov	w0, #0x60
00000000006b1fb4	bl	0x889298 ; symbol stub for: __Znwm
00000000006b1fb8	mov	x20, x0
00000000006b1fbc	add	x8, x22, x23
00000000006b1fc0	ldr	w8, [x8, #0x4]
00000000006b1fc4	stp	x8, x26, [sp]
00000000006b1fc8	adrp	x1, 651 ; 0x93c000
00000000006b1fcc	add	x1, x1, #0xab4 ; literal pool for: "Internal connecting atom [%d] not typed correctly [%d]"
00000000006b1fd0	bl	__ZN5ccErrC1EPKcz
00000000006b1fd4	mov	x0, x19
00000000006b1fd8	mov	x1, x20
00000000006b1fdc	bl	__Z6SetFREPP5ccErrS0_
00000000006b1fe0	b	0x6b1f80
00000000006b1fe4	b	0x6b1ff0
00000000006b1fe8	b	0x6b2004
00000000006b1fec	b	0x6b1ff0
00000000006b1ff0	mov	x19, x0
00000000006b1ff4	mov	x0, x20
00000000006b1ff8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b1ffc	b	0x6b2008
00000000006b2000	b	0x6b2004
00000000006b2004	mov	x19, x0
00000000006b2008	add	x0, sp, #0x18
00000000006b200c	bl	__ZN5ccSetD1Ev
00000000006b2010	mov	x0, x19
00000000006b2014	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSuperatom::AddLink(ccSuperatom::Link const&, ccMolecule const*)`

- **符号原名**：`__ZN11ccSuperatom7AddLinkERKNS_4LinkEPK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：70 行

```asm
00000000006b81fc	stp	x22, x21, [sp, #-0x30]!
00000000006b8200	stp	x20, x19, [sp, #0x10]
00000000006b8204	stp	x29, x30, [sp, #0x20]
00000000006b8208	add	x29, sp, #0x20
00000000006b820c	mov	x21, x1
00000000006b8210	mov	x19, x0
00000000006b8214	ldp	x9, x8, [x0, #0x188]
00000000006b8218	cmp	x9, x8
00000000006b821c	b.eq	0x6b8248
00000000006b8220	ldr	x8, [x21]
00000000006b8224	ldr	w10, [x21, #0x8]
00000000006b8228	str	w10, [x9, #0x8]
00000000006b822c	str	x8, [x9]
00000000006b8230	add	x8, x9, #0xc
00000000006b8234	str	x8, [x19, #0x188]
00000000006b8238	ldp	x29, x30, [sp, #0x20]
00000000006b823c	ldp	x20, x19, [sp, #0x10]
00000000006b8240	ldp	x22, x21, [sp], #0x30
00000000006b8244	ret
00000000006b8248	add	x20, x19, #0x180
00000000006b824c	mov	x8, #0x5555555555555555
00000000006b8250	movk	x8, #0x1555, lsl #48
00000000006b8254	ldr	x10, [x20]
00000000006b8258	sub	x9, x9, x10
00000000006b825c	asr	x9, x9, #2
00000000006b8260	mov	x10, #-0x5555555555555556
00000000006b8264	movk	x10, #0xaaab
00000000006b8268	mul	x22, x9, x10
00000000006b826c	add	x9, x22, #0x1
00000000006b8270	cmp	x9, x8
00000000006b8274	b.hi	0x6b830c
00000000006b8278	lsl	x10, x22, #1
00000000006b827c	cmp	x10, x9
00000000006b8280	csel	x9, x10, x9, hi
00000000006b8284	mov	x10, #-0x5555555555555556
00000000006b8288	movk	x10, #0xaaa, lsl #48
00000000006b828c	cmp	x22, x10
00000000006b8290	csel	x1, x9, x8, lo
00000000006b8294	cbz	x1, 0x6b82a4
00000000006b8298	add	x0, x19, #0x190
00000000006b829c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN11ccSuperatom4LinkEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000006b82a0	b	0x6b82a8
00000000006b82a4	mov	x0, #0x0
00000000006b82a8	mov	w8, #0xc
00000000006b82ac	madd	x9, x22, x8, x0
00000000006b82b0	madd	x8, x1, x8, x0
00000000006b82b4	ldr	x10, [x21]
00000000006b82b8	ldr	w11, [x21, #0x8]
00000000006b82bc	str	w11, [x9, #0x8]
00000000006b82c0	str	x10, [x9]
00000000006b82c4	add	x10, x9, #0xc
00000000006b82c8	ldp	x11, x0, [x19, #0x180]
00000000006b82cc	cmp	x0, x11
00000000006b82d0	b.eq	0x6b82f0
00000000006b82d4	ldr	x12, [x0, #-0xc]!
00000000006b82d8	ldr	w13, [x0, #0x8]
00000000006b82dc	str	x12, [x9, #-0xc]!
00000000006b82e0	str	w13, [x9, #0x8]
00000000006b82e4	cmp	x0, x11
00000000006b82e8	b.ne	0x6b82d4
00000000006b82ec	ldr	x0, [x20]
00000000006b82f0	stp	x9, x10, [x19, #0x180]
00000000006b82f4	str	x8, [x19, #0x190]
00000000006b82f8	cbz	x0, 0x6b8238
00000000006b82fc	ldp	x29, x30, [sp, #0x20]
00000000006b8300	ldp	x20, x19, [sp, #0x10]
00000000006b8304	ldp	x22, x21, [sp], #0x30
00000000006b8308	b	0x889280 ; symbol stub for: __ZdlPv
00000000006b830c	mov	x0, x20
00000000006b8310	bl	__ZNKSt3__16vectorIN11ccSuperatom4LinkENS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `ccSuperatom::ccSuperatom(ccMolecule const&, int, TransferOwnership)`

- **符号原名**：`__ZN11ccSuperatomC2ERK10ccMoleculei17TransferOwnership`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
00000000006b7b78	stp	x24, x23, [sp, #-0x40]!
00000000006b7b7c	stp	x22, x21, [sp, #0x10]
00000000006b7b80	stp	x20, x19, [sp, #0x20]
00000000006b7b84	stp	x29, x30, [sp, #0x30]
00000000006b7b88	add	x29, sp, #0x30
00000000006b7b8c	mov	x22, x3
00000000006b7b90	mov	x23, x2
00000000006b7b94	mov	x21, x1
00000000006b7b98	mov	x19, x0
00000000006b7b9c	movi	d0, #0000000000000000
00000000006b7ba0	movi	d1, #0000000000000000
00000000006b7ba4	movi	d2, #0000000000000000
00000000006b7ba8	mov	w1, #0xe4
00000000006b7bac	bl	__ZN6ccAtomC2Eiddd
00000000006b7bb0	adrp	x8, 798 ; 0x9d5000
00000000006b7bb4	add	x8, x8, #0xb78
00000000006b7bb8	mov	x20, x0
00000000006b7bbc	str	x8, [x20], #0x60
00000000006b7bc0	adrp	x8, 830 ; 0x9f5000
00000000006b7bc4	add	x8, x8, #0xea8
00000000006b7bc8	cmp	w22, #0x0
00000000006b7bcc	csel	x1, x21, x8, eq
00000000006b7bd0	mov	x0, x20
00000000006b7bd4	bl	__ZN10ccMoleculeC2ERKS_
00000000006b7bd8	str	w23, [x19, #0x178]
00000000006b7bdc	stp	xzr, xzr, [x19, #0x188]
00000000006b7be0	str	xzr, [x19, #0x180]
00000000006b7be4	cbz	w22, 0x6b7bfc
00000000006b7be8	add	x22, x19, #0x180
00000000006b7bec	mov	x0, x20
00000000006b7bf0	mov	x1, x21
00000000006b7bf4	mov	w2, #0x1
00000000006b7bf8	bl	__ZN10ccMolecule31SwapIncludingMoleculePropertiesERS_b
00000000006b7bfc	mov	x0, x19
00000000006b7c00	ldp	x29, x30, [sp, #0x30]
00000000006b7c04	ldp	x20, x19, [sp, #0x20]
00000000006b7c08	ldp	x22, x21, [sp, #0x10]
00000000006b7c0c	ldp	x24, x23, [sp], #0x40
00000000006b7c10	ret
00000000006b7c14	mov	x21, x0
00000000006b7c18	ldr	x0, [x22]
00000000006b7c1c	cbz	x0, 0x6b7c28
00000000006b7c20	str	x0, [x19, #0x188]
00000000006b7c24	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b7c28	mov	x0, x20
00000000006b7c2c	bl	__ZN10ccMoleculeD2Ev
00000000006b7c30	b	0x6b7c38
00000000006b7c34	mov	x21, x0
00000000006b7c38	mov	x0, x19
00000000006b7c3c	bl	__ZN6ccAtomD2Ev
00000000006b7c40	mov	x0, x21
00000000006b7c44	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSuperatom::OnChangeExternalAtomNumbering(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)`

- **符号原名**：`__ZN11ccSuperatom29OnChangeExternalAtomNumberingERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
00000000006b00c8	ldr	x8, [x1, #0x8]!
00000000006b00cc	cbz	x8, 0x6b0114
00000000006b00d0	ldr	w10, [x0, #0x178]
00000000006b00d4	mov	x9, x1
00000000006b00d8	mov	x11, x8
00000000006b00dc	ldr	w12, [x11, #0x1c]
00000000006b00e0	add	x13, x11, #0x8
00000000006b00e4	cmp	w12, w10
00000000006b00e8	csel	x12, x13, x11, lt
00000000006b00ec	csel	x9, x9, x11, lt
00000000006b00f0	ldr	x11, [x12]
00000000006b00f4	cbnz	x11, 0x6b00dc
00000000006b00f8	cmp	x9, x1
00000000006b00fc	b.eq	0x6b0114
00000000006b0100	ldr	w11, [x9, #0x1c]
00000000006b0104	cmp	w10, w11
00000000006b0108	b.lt	0x6b0114
00000000006b010c	ldr	w9, [x9, #0x20]
00000000006b0110	str	w9, [x0, #0x178]
00000000006b0114	ldp	x9, x10, [x0, #0x180]
00000000006b0118	cmp	x9, x10
00000000006b011c	b.eq	0x6b0188
00000000006b0120	mov	w11, #0x0
00000000006b0124	cbz	x8, 0x6b0178
00000000006b0128	ldr	w12, [x9]
00000000006b012c	mov	x13, x1
00000000006b0130	mov	x14, x8
00000000006b0134	ldr	w15, [x14, #0x1c]
00000000006b0138	add	x16, x14, #0x8
00000000006b013c	cmp	w15, w12
00000000006b0140	csel	x15, x16, x14, lt
00000000006b0144	csel	x13, x13, x14, lt
00000000006b0148	ldr	x14, [x15]
00000000006b014c	cbnz	x14, 0x6b0134
00000000006b0150	cmp	x13, x1
00000000006b0154	b.eq	0x6b0178
00000000006b0158	ldr	w14, [x13, #0x1c]
00000000006b015c	cmp	w12, w14
00000000006b0160	b.lt	0x6b0178
00000000006b0164	ldr	w13, [x13, #0x20]
00000000006b0168	cmp	w12, w13
00000000006b016c	b.eq	0x6b0178
00000000006b0170	str	w13, [x9]
00000000006b0174	mov	w11, #0x1
00000000006b0178	add	x9, x9, #0xc
00000000006b017c	cmp	x9, x10
00000000006b0180	b.ne	0x6b0124
00000000006b0184	b	0x6b018c
00000000006b0188	mov	w11, #0x0
00000000006b018c	and	w0, w11, #0x1
00000000006b0190	ret
```

### `ccSuperatom::SetDefaultBinding(ccMolecule const&, int)`

- **符号原名**：`__ZN11ccSuperatom17SetDefaultBindingERK10ccMoleculei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
00000000006b83bc	stp	x24, x23, [sp, #-0x40]!
00000000006b83c0	stp	x22, x21, [sp, #0x10]
00000000006b83c4	stp	x20, x19, [sp, #0x20]
00000000006b83c8	stp	x29, x30, [sp, #0x30]
00000000006b83cc	add	x29, sp, #0x30
00000000006b83d0	mov	x19, x2
00000000006b83d4	mov	x22, x1
00000000006b83d8	mov	x20, x0
00000000006b83dc	mov	x0, x1
00000000006b83e0	mov	w1, #0x20
00000000006b83e4	mov	w2, #0x10
00000000006b83e8	mov	w3, #0x0
00000000006b83ec	mov	x4, #0x0
00000000006b83f0	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b83f4	mov	x21, x0
00000000006b83f8	ldp	x8, x9, [x20, #0x180]
00000000006b83fc	sub	x9, x9, x8
00000000006b8400	asr	x9, x9, #2
00000000006b8404	mov	x23, #-0x5555555555555556
00000000006b8408	movk	x23, #0xaaab
00000000006b840c	mul	x9, x9, x23
00000000006b8410	cbnz	w9, 0x6b8430
00000000006b8414	mov	x0, x22
00000000006b8418	mov	x1, x19
00000000006b841c	bl	__ZL26ccProvideSingleMissingLinkRK10ccMoleculei
00000000006b8420	ldp	x8, x9, [x20, #0x180]
00000000006b8424	sub	x9, x9, x8
00000000006b8428	asr	x9, x9, #2
00000000006b842c	mul	x9, x9, x23
00000000006b8430	str	w19, [x20, #0x178]
00000000006b8434	cmp	w9, #0x1
00000000006b8438	b.lt	0x6b8460
00000000006b843c	ldr	x10, [x21, #0x38]
00000000006b8440	mov	w11, #0x38
00000000006b8444	smaddl	x10, w19, w11, x10
00000000006b8448	ldr	x10, [x10, #0x28]
00000000006b844c	and	x9, x9, #0xffffffff
00000000006b8450	ldr	w11, [x10], #0x4
00000000006b8454	str	w11, [x8], #0xc
00000000006b8458	subs	x9, x9, #0x1
00000000006b845c	b.ne	0x6b8450
00000000006b8460	ldp	x29, x30, [sp, #0x30]
00000000006b8464	ldp	x20, x19, [sp, #0x20]
00000000006b8468	ldp	x22, x21, [sp, #0x10]
00000000006b846c	ldp	x24, x23, [sp], #0x40
00000000006b8470	ret
```

### `ccSuperatom::IsVacuous() const`

- **符号原名**：`__ZNK11ccSuperatom9IsVacuousEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
00000000006b7f68	sub	sp, sp, #0x80
00000000006b7f6c	stp	x20, x19, [sp, #0x60]
00000000006b7f70	stp	x29, x30, [sp, #0x70]
00000000006b7f74	add	x29, sp, #0x70
00000000006b7f78	mov	x19, x0
00000000006b7f7c	ldr	x8, [x19, #0x60]!
00000000006b7f80	ldr	x8, [x8, #0x130]
00000000006b7f84	mov	x0, x19
00000000006b7f88	blr	x8
00000000006b7f8c	cbz	w0, 0x6b7fe0
00000000006b7f90	add	x8, sp, #0x8
00000000006b7f94	mov	x0, x19
00000000006b7f98	mov	w1, #0xf3
00000000006b7f9c	mov	w2, #0x0
00000000006b7fa0	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000006b7fa4	ldr	w20, [sp, #0x5c]
00000000006b7fa8	tbz	w20, #0x1f, 0x6b7fbc
00000000006b7fac	add	x0, sp, #0x8
00000000006b7fb0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006b7fb4	mov	x20, x0
00000000006b7fb8	str	w0, [sp, #0x5c]
00000000006b7fbc	add	x0, sp, #0x8
00000000006b7fc0	bl	__ZN5ccSetD1Ev
00000000006b7fc4	ldr	x8, [x19]
00000000006b7fc8	ldr	x8, [x8, #0x130]
00000000006b7fcc	mov	x0, x19
00000000006b7fd0	blr	x8
00000000006b7fd4	cmp	w0, w20
00000000006b7fd8	cset	w0, eq
00000000006b7fdc	b	0x6b7fe4
00000000006b7fe0	mov	w0, #0x1
00000000006b7fe4	ldp	x29, x30, [sp, #0x70]
00000000006b7fe8	ldp	x20, x19, [sp, #0x60]
00000000006b7fec	add	sp, sp, #0x80
00000000006b7ff0	ret
00000000006b7ff4	mov	x19, x0
00000000006b7ff8	add	x0, sp, #0x8
00000000006b7ffc	bl	__ZN5ccSetD1Ev
00000000006b8000	mov	x0, x19
00000000006b8004	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSuperatom::ccSuperatom(ccSuperatom const&)`

- **符号原名**：`__ZN11ccSuperatomC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
00000000000709ac	stp	x22, x21, [sp, #-0x30]!
00000000000709b0	stp	x20, x19, [sp, #0x10]
00000000000709b4	stp	x29, x30, [sp, #0x20]
00000000000709b8	add	x29, sp, #0x20
00000000000709bc	mov	x21, x1
00000000000709c0	mov	x19, x0
00000000000709c4	bl	__ZN6ccAtomC2Ev
00000000000709c8	adrp	x8, 2405 ; 0x9d5000
00000000000709cc	add	x8, x8, #0xb68
00000000000709d0	add	x8, x8, #0x10
00000000000709d4	mov	x20, x0
00000000000709d8	str	x8, [x20], #0x60
00000000000709dc	mov	x0, x20
00000000000709e0	bl	__ZN10ccMoleculeC1Ev
00000000000709e4	add	x22, x19, #0x180
00000000000709e8	stp	xzr, xzr, [x19, #0x180]
00000000000709ec	str	xzr, [x19, #0x190]
00000000000709f0	mov	x0, x19
00000000000709f4	mov	x1, x21
00000000000709f8	bl	__ZN11ccSuperatomaSERKS_
00000000000709fc	mov	x0, x19
0000000000070a00	ldp	x29, x30, [sp, #0x20]
0000000000070a04	ldp	x20, x19, [sp, #0x10]
0000000000070a08	ldp	x22, x21, [sp], #0x30
0000000000070a0c	ret
0000000000070a10	mov	x21, x0
0000000000070a14	ldr	x0, [x22]
0000000000070a18	cbz	x0, 0x70a24
0000000000070a1c	str	x0, [x19, #0x188]
0000000000070a20	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000070a24	mov	x0, x20
0000000000070a28	bl	__ZN10ccMoleculeD1Ev
0000000000070a2c	b	0x70a34
0000000000070a30	mov	x21, x0
0000000000070a34	mov	x0, x19
0000000000070a38	bl	__ZN6ccAtomD2Ev
0000000000070a3c	mov	x0, x21
0000000000070a40	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSuperatom::OnChangeExternalAtomNumbering(int, ccSet const&)`

- **符号原名**：`__ZN11ccSuperatom29OnChangeExternalAtomNumberingEiRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
00000000006b0194	stp	x24, x23, [sp, #-0x40]!
00000000006b0198	stp	x22, x21, [sp, #0x10]
00000000006b019c	stp	x20, x19, [sp, #0x20]
00000000006b01a0	stp	x29, x30, [sp, #0x30]
00000000006b01a4	add	x29, sp, #0x30
00000000006b01a8	ldp	x22, x8, [x0, #0x180]
00000000006b01ac	cmp	x22, x8
00000000006b01b0	b.eq	0x6b020c
00000000006b01b4	mov	x19, x2
00000000006b01b8	mov	x20, x1
00000000006b01bc	mov	x21, x0
00000000006b01c0	mov	w23, #0x0
00000000006b01c4	ldr	w8, [x22]
00000000006b01c8	cmp	w8, w20
00000000006b01cc	b.ne	0x6b01f8
00000000006b01d0	mov	x0, x19
00000000006b01d4	mov	w1, #-0x1
00000000006b01d8	bl	__ZNK5ccSet7NextMemEi
00000000006b01dc	cmp	w0, w20
00000000006b01e0	b.eq	0x6b01f8
00000000006b01e4	mov	x0, x19
00000000006b01e8	mov	w1, #-0x1
00000000006b01ec	bl	__ZNK5ccSet7NextMemEi
00000000006b01f0	str	w0, [x22]
00000000006b01f4	mov	w23, #0x1
00000000006b01f8	add	x22, x22, #0xc
00000000006b01fc	ldr	x8, [x21, #0x188]
00000000006b0200	cmp	x22, x8
00000000006b0204	b.ne	0x6b01c4
00000000006b0208	b	0x6b0210
00000000006b020c	mov	w23, #0x0
00000000006b0210	and	w0, w23, #0x1
00000000006b0214	ldp	x29, x30, [sp, #0x30]
00000000006b0218	ldp	x20, x19, [sp, #0x20]
00000000006b021c	ldp	x22, x21, [sp, #0x10]
00000000006b0220	ldp	x24, x23, [sp], #0x40
00000000006b0224	ret
```

### `ccSuperatom::Validate(unsigned int, int, ccMolecule const*, ccErr**) const`

- **符号原名**：`__ZNK11ccSuperatom8ValidateEjiPK10ccMoleculePP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000006b10cc	sub	sp, sp, #0x50
00000000006b10d0	stp	x20, x19, [sp, #0x30]
00000000006b10d4	stp	x29, x30, [sp, #0x40]
00000000006b10d8	add	x29, sp, #0x40
00000000006b10dc	mov	x19, x4
00000000006b10e0	str	w1, [sp]
00000000006b10e4	str	x3, [sp, #0x8]
00000000006b10e8	strb	wzr, [sp, #0x10]
00000000006b10ec	mov	x8, sp
00000000006b10f0	add	x8, x8, #0x28
00000000006b10f4	stp	xzr, x8, [sp, #0x18]
00000000006b10f8	strb	wzr, [sp, #0x28]
00000000006b10fc	ldr	x8, [x0]
00000000006b1100	ldr	x8, [x8, #0x68]
00000000006b1104	mov	x1, sp
00000000006b1108	blr	x8
00000000006b110c	ldr	x20, [sp, #0x18]
00000000006b1110	cbz	x20, 0x6b1124
00000000006b1114	mov	x0, x19
00000000006b1118	mov	x1, x20
00000000006b111c	bl	__Z6SetFREPP5ccErrS0_
00000000006b1120	str	xzr, [sp, #0x18]
00000000006b1124	cmp	x20, #0x0
00000000006b1128	cset	w19, eq
00000000006b112c	mov	x0, sp
00000000006b1130	bl	__ZN18ccValidationPacketD1Ev
00000000006b1134	mov	x0, x19
00000000006b1138	ldp	x29, x30, [sp, #0x40]
00000000006b113c	ldp	x20, x19, [sp, #0x30]
00000000006b1140	add	sp, sp, #0x50
00000000006b1144	ret
00000000006b1148	mov	x19, x0
00000000006b114c	mov	x0, sp
00000000006b1150	bl	__ZN18ccValidationPacketD1Ev
00000000006b1154	mov	x0, x19
00000000006b1158	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSuperatom::Swap(ccSuperatom&)`

- **符号原名**：`__ZN11ccSuperatom4SwapERS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000006b7c54	stp	x20, x19, [sp, #-0x20]!
00000000006b7c58	stp	x29, x30, [sp, #0x10]
00000000006b7c5c	add	x29, sp, #0x10
00000000006b7c60	mov	x19, x1
00000000006b7c64	mov	x20, x0
00000000006b7c68	add	x0, x0, #0x60
00000000006b7c6c	add	x1, x1, #0x60
00000000006b7c70	mov	w2, #0x1
00000000006b7c74	bl	__ZN10ccMolecule31SwapIncludingMoleculePropertiesERS_b
00000000006b7c78	ldr	w8, [x20, #0x178]
00000000006b7c7c	ldr	w9, [x19, #0x178]
00000000006b7c80	str	w9, [x20, #0x178]
00000000006b7c84	str	w8, [x19, #0x178]
00000000006b7c88	ldr	x8, [x20, #0x180]
00000000006b7c8c	ldr	x9, [x19, #0x180]
00000000006b7c90	str	x9, [x20, #0x180]
00000000006b7c94	str	x8, [x19, #0x180]
00000000006b7c98	ldr	x8, [x20, #0x188]
00000000006b7c9c	ldr	x9, [x19, #0x188]
00000000006b7ca0	str	x9, [x20, #0x188]
00000000006b7ca4	str	x8, [x19, #0x188]
00000000006b7ca8	ldr	x8, [x20, #0x190]
00000000006b7cac	ldr	x9, [x19, #0x190]
00000000006b7cb0	str	x9, [x20, #0x190]
00000000006b7cb4	str	x8, [x19, #0x190]
00000000006b7cb8	ldp	x29, x30, [sp, #0x10]
00000000006b7cbc	ldp	x20, x19, [sp], #0x20
00000000006b7cc0	ret
```

### `ccSuperatom::OnChangeExternalAtomNumbering(std::__1::vector<int, std::__1::allocator<int>> const&)`

- **符号原名**：`__ZN11ccSuperatom29OnChangeExternalAtomNumberingERKNSt3__16vectorIiNS0_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000006b0060	ldrsw	x8, [x0, #0x178]
00000000006b0064	cmn	w8, #0x1
00000000006b0068	b.eq	0x6b0078
00000000006b006c	ldr	x9, [x1]
00000000006b0070	ldr	w8, [x9, x8, lsl #2]
00000000006b0074	str	w8, [x0, #0x178]
00000000006b0078	ldp	x8, x9, [x0, #0x180]
00000000006b007c	cmp	x8, x9
00000000006b0080	b.eq	0x6b00bc
00000000006b0084	mov	w10, #0x0
00000000006b0088	ldr	x11, [x1]
00000000006b008c	ldrsw	x12, [x8]
00000000006b0090	cmn	w12, #0x1
00000000006b0094	b.eq	0x6b00ac
00000000006b0098	ldr	w13, [x11, x12, lsl #2]
00000000006b009c	cmp	w12, w13
00000000006b00a0	b.eq	0x6b00ac
00000000006b00a4	str	w13, [x8]
00000000006b00a8	mov	w10, #0x1
00000000006b00ac	add	x8, x8, #0xc
00000000006b00b0	cmp	x8, x9
00000000006b00b4	b.ne	0x6b008c
00000000006b00b8	b	0x6b00c0
00000000006b00bc	mov	w10, #0x0
00000000006b00c0	and	w0, w10, #0x1
00000000006b00c4	ret
```

### `ccSuperatom::ccSuperatom()`

- **符号原名**：`__ZN11ccSuperatomC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000006b7aa8	stp	x20, x19, [sp, #-0x20]!
00000000006b7aac	stp	x29, x30, [sp, #0x10]
00000000006b7ab0	add	x29, sp, #0x10
00000000006b7ab4	mov	x19, x0
00000000006b7ab8	movi	d0, #0000000000000000
00000000006b7abc	movi	d1, #0000000000000000
00000000006b7ac0	movi	d2, #0000000000000000
00000000006b7ac4	mov	w1, #0xe4
00000000006b7ac8	bl	__ZN6ccAtomC2Eiddd
00000000006b7acc	adrp	x8, 798 ; 0x9d5000
00000000006b7ad0	add	x8, x8, #0xb78
00000000006b7ad4	str	x8, [x0], #0x60
00000000006b7ad8	bl	__ZN10ccMoleculeC2Ev
00000000006b7adc	mov	w8, #-0x1
00000000006b7ae0	str	w8, [x19, #0x178]
00000000006b7ae4	stp	xzr, xzr, [x19, #0x188]
00000000006b7ae8	str	xzr, [x19, #0x180]
00000000006b7aec	mov	x0, x19
00000000006b7af0	ldp	x29, x30, [sp, #0x10]
00000000006b7af4	ldp	x20, x19, [sp], #0x20
00000000006b7af8	ret
00000000006b7afc	mov	x20, x0
00000000006b7b00	mov	x0, x19
00000000006b7b04	bl	__ZN6ccAtomD2Ev
00000000006b7b08	mov	x0, x20
00000000006b7b0c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSuperatom::operator=(ccSuperatom const&)`

- **符号原名**：`__ZN11ccSuperatomaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000006b7b10	stp	x20, x19, [sp, #-0x20]!
00000000006b7b14	stp	x29, x30, [sp, #0x10]
00000000006b7b18	add	x29, sp, #0x10
00000000006b7b1c	mov	x19, x0
00000000006b7b20	cmp	x1, x0
00000000006b7b24	b.eq	0x6b7b68
00000000006b7b28	mov	x20, x1
00000000006b7b2c	mov	x0, x19
00000000006b7b30	bl	__ZN6ccAtomaSERKS_
00000000006b7b34	add	x1, x20, #0x60
00000000006b7b38	add	x0, x19, #0x60
00000000006b7b3c	bl	__ZN10ccMoleculeaSERKS_
00000000006b7b40	ldr	w8, [x20, #0x178]
00000000006b7b44	str	w8, [x19, #0x178]
00000000006b7b48	add	x0, x19, #0x180
00000000006b7b4c	ldp	x1, x2, [x20, #0x180]
00000000006b7b50	sub	x8, x2, x1
00000000006b7b54	asr	x8, x8, #2
00000000006b7b58	mov	x9, #-0x5555555555555556
00000000006b7b5c	movk	x9, #0xaaab
00000000006b7b60	mul	x3, x8, x9
00000000006b7b64	bl	__ZNSt3__16vectorIN11ccSuperatom4LinkENS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
00000000006b7b68	mov	x0, x19
00000000006b7b6c	ldp	x29, x30, [sp, #0x10]
00000000006b7b70	ldp	x20, x19, [sp], #0x20
00000000006b7b74	ret
```

### `ccSuperatom::OnChangeInternalAtomNumbering(std::__1::vector<int, std::__1::allocator<int>> const&)`

- **符号原名**：`__ZN11ccSuperatom29OnChangeInternalAtomNumberingERKNSt3__16vectorIiNS0_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000006b0228	ldp	x8, x9, [x0, #0x180]
00000000006b022c	cmp	x8, x9
00000000006b0230	b.eq	0x6b0278
00000000006b0234	mov	w10, #0x0
00000000006b0238	ldr	x11, [x1]
00000000006b023c	ldpsw	x14, x12, [x8, #0x4]
00000000006b0240	ldr	w13, [x11, x14, lsl #2]
00000000006b0244	cmp	w14, w13
00000000006b0248	b.ne	0x6b0258
00000000006b024c	ldr	w14, [x11, x12, lsl #2]
00000000006b0250	cmp	w12, w14
00000000006b0254	b.eq	0x6b0268
00000000006b0258	str	w13, [x8, #0x4]
00000000006b025c	ldr	w10, [x11, x12, lsl #2]
00000000006b0260	str	w10, [x8, #0x8]
00000000006b0264	mov	w10, #0x1
00000000006b0268	add	x8, x8, #0xc
00000000006b026c	cmp	x8, x9
00000000006b0270	b.ne	0x6b023c
00000000006b0274	b	0x6b027c
00000000006b0278	mov	w10, #0x0
00000000006b027c	and	w0, w10, #0x1
00000000006b0280	ret
```

### `ccSuperatom::BindSuperatom(ccSuperatom::BindingInfo const&)`

- **符号原名**：`__ZN11ccSuperatom13BindSuperatomERKNS_11BindingInfoE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000006b8364	ldr	w8, [x1]
00000000006b8368	str	w8, [x0, #0x178]
00000000006b836c	ldp	x8, x9, [x0, #0x180]
00000000006b8370	sub	x9, x9, x8
00000000006b8374	asr	x9, x9, #2
00000000006b8378	mov	x10, #-0x5555555555555556
00000000006b837c	movk	x10, #0xaaab
00000000006b8380	mul	x10, x9, x10
00000000006b8384	cmp	w10, #0x1
00000000006b8388	b.lt	0x6b83b8
00000000006b838c	ldr	x9, [x1, #0x8]
00000000006b8390	and	x10, x10, #0xffffffff
00000000006b8394	add	x10, x10, #0x1
00000000006b8398	mov	w11, #0xc
00000000006b839c	sub	w12, w10, #0x2
00000000006b83a0	ldr	w13, [x9, w12, uxtw #2]
00000000006b83a4	umull	x12, w12, w11
00000000006b83a8	str	w13, [x8, x12]
00000000006b83ac	sub	x10, x10, #0x1
00000000006b83b0	cmp	x10, #0x1
00000000006b83b4	b.hi	0x6b839c
00000000006b83b8	ret
```

### `ccSuperatom::RemoveLink(int)`

- **符号原名**：`__ZN11ccSuperatom10RemoveLinkEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000006b8314	stp	x22, x21, [sp, #-0x30]!
00000000006b8318	stp	x20, x19, [sp, #0x10]
00000000006b831c	stp	x29, x30, [sp, #0x20]
00000000006b8320	add	x29, sp, #0x20
00000000006b8324	mov	x19, x0
00000000006b8328	mov	w8, #0xc
00000000006b832c	ldp	x9, x10, [x0, #0x180]
00000000006b8330	smaddl	x20, w1, w8, x9
00000000006b8334	add	x1, x20, #0xc
00000000006b8338	subs	x21, x10, x1
00000000006b833c	b.eq	0x6b834c
00000000006b8340	mov	x0, x20
00000000006b8344	mov	x2, x21
00000000006b8348	bl	0x889694 ; symbol stub for: _memmove
00000000006b834c	add	x8, x20, x21
00000000006b8350	str	x8, [x19, #0x188]
00000000006b8354	ldp	x29, x30, [sp, #0x20]
00000000006b8358	ldp	x20, x19, [sp, #0x10]
00000000006b835c	ldp	x22, x21, [sp], #0x30
00000000006b8360	ret
```

### `ccSuperatom::FindLinkToExternalAtom(int) const`

- **符号原名**：`__ZNK11ccSuperatom22FindLinkToExternalAtomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000006b81b0	ldp	x8, x9, [x0, #0x180]
00000000006b81b4	sub	x9, x9, x8
00000000006b81b8	asr	x9, x9, #2
00000000006b81bc	mov	x10, #-0x5555555555555556
00000000006b81c0	movk	x10, #0xaaab
00000000006b81c4	mul	x9, x9, x10
00000000006b81c8	cmp	w9, #0x1
00000000006b81cc	b.lt	0x6b81f4
00000000006b81d0	mov	x0, #0x0
00000000006b81d4	and	x9, x9, #0xffffffff
00000000006b81d8	ldr	w10, [x8]
00000000006b81dc	cmp	w10, w1
00000000006b81e0	b.eq	0x6b81f8
00000000006b81e4	add	x0, x0, #0x1
00000000006b81e8	add	x8, x8, #0xc
00000000006b81ec	cmp	x9, x0
00000000006b81f0	b.ne	0x6b81d8
00000000006b81f4	mov	w0, #-0x1
00000000006b81f8	ret
```

### `ccSuperatom::~ccSuperatom()`

- **符号原名**：`__ZN11ccSuperatomD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000006fe90	stp	x20, x19, [sp, #-0x20]!
000000000006fe94	stp	x29, x30, [sp, #0x10]
000000000006fe98	add	x29, sp, #0x10
000000000006fe9c	mov	x19, x0
000000000006fea0	adrp	x8, 2406 ; 0x9d5000
000000000006fea4	add	x8, x8, #0xb68
000000000006fea8	add	x8, x8, #0x10
000000000006feac	str	x8, [x0]
000000000006feb0	ldr	x0, [x0, #0x180]
000000000006feb4	cbz	x0, 0x6fec0
000000000006feb8	str	x0, [x19, #0x188]
000000000006febc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006fec0	add	x0, x19, #0x60
000000000006fec4	bl	__ZN10ccMoleculeD1Ev
000000000006fec8	mov	x0, x19
000000000006fecc	ldp	x29, x30, [sp, #0x10]
000000000006fed0	ldp	x20, x19, [sp], #0x20
000000000006fed4	b	__ZN6ccAtomD2Ev
```

### `ccSuperatom::Clone() const`

- **符号原名**：`__ZNK11ccSuperatom5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000067d6d0	stp	x20, x19, [sp, #-0x20]!
000000000067d6d4	stp	x29, x30, [sp, #0x10]
000000000067d6d8	add	x29, sp, #0x10
000000000067d6dc	mov	x20, x0
000000000067d6e0	mov	w0, #0x198
000000000067d6e4	bl	0x889298 ; symbol stub for: __Znwm
000000000067d6e8	mov	x19, x0
000000000067d6ec	mov	x1, x20
000000000067d6f0	bl	__ZN11ccSuperatomC2ERKS_
000000000067d6f4	mov	x0, x19
000000000067d6f8	ldp	x29, x30, [sp, #0x10]
000000000067d6fc	ldp	x20, x19, [sp], #0x20
000000000067d700	ret
000000000067d704	mov	x20, x0
000000000067d708	mov	x0, x19
000000000067d70c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000067d710	mov	x0, x20
000000000067d714	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSuperatom::~ccSuperatom()`

- **符号原名**：`__ZN11ccSuperatomD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006be898	stp	x29, x30, [sp, #-0x10]!
00000000006be89c	mov	x29, sp
00000000006be8a0	bl	__ZN11ccSuperatomD2Ev
00000000006be8a4	ldp	x29, x30, [sp], #0x10
00000000006be8a8	b	0x889280 ; symbol stub for: __ZdlPv
```

### `ccSuperatom::IsValid() const`

- **符号原名**：`__ZNK11ccSuperatom7IsValidEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006be8ac	mov	w1, #0x0
00000000006be8b0	mov	w2, #-0x1
00000000006be8b4	mov	x3, #0x0
00000000006be8b8	mov	x4, #0x0
00000000006be8bc	b	__ZNK11ccSuperatom8ValidateEjiPK10ccMoleculePP5ccErr
```

