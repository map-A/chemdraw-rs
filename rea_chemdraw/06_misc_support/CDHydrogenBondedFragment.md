# 类反汇编规范：`CDHydrogenBondedFragment`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDHydrogenBondedFragment::CDHydrogenBondedFragment(Page*)` | 8 | Medium |
| `CDHydrogenBondedFragment::CDHydrogenBondedFragment(Page*)` | 8 | Medium |
| `CDHydrogenBondedFragment::InsertObject(CDObject*)` | 37 | Complex |
| `CDHydrogenBondedFragment::GroupFragments(CDFragment&, CDFragment&)` | 62 | Complex |
| `CDHydrogenBondedFragment::RemoveObject(CDObject*)` | 311 | Complex |
| `CDHydrogenBondedFragment::MembersDidChange(CDGroupLikeThing::MemberChangeType)` | 13 | Medium |
| `CDHydrogenBondedFragment::MoveIndependentFragmentsOut()` | 141 | Complex |
| `CDHydrogenBondedFragment::MovePartialFragmentsOut()` | 141 | Complex |
| `CDHydrogenBondedFragment::FindHydrogenBondedFragmentForObject(CDObject const&)` | 15 | Medium |
| `CDHydrogenBondedFragment::~CDHydrogenBondedFragment()` | 1 | Trivial/Inline |
| `CDHydrogenBondedFragment::~CDHydrogenBondedFragment()` | 5 | Medium |
| `CDHydrogenBondedFragment::CanUngroup() const` | 2 | Trivial/Inline |
| `CDHydrogenBondedFragment::CanHaveHydrogenBonds() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDHydrogenBondedFragment::RemoveObject(CDObject*)`

- **符号原名**：`__ZN24CDHydrogenBondedFragment12RemoveObjectEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：311 行

```asm
00000000004a1e44	sub	sp, sp, #0xe0
00000000004a1e48	stp	x26, x25, [sp, #0x90]
00000000004a1e4c	stp	x24, x23, [sp, #0xa0]
00000000004a1e50	stp	x22, x21, [sp, #0xb0]
00000000004a1e54	stp	x20, x19, [sp, #0xc0]
00000000004a1e58	stp	x29, x30, [sp, #0xd0]
00000000004a1e5c	add	x29, sp, #0xd0
00000000004a1e60	mov	x20, x1
00000000004a1e64	mov	x19, x0
00000000004a1e68	bl	__ZNK16CDGroupLikeThing8IsMemberEPK8CDObject
00000000004a1e6c	cbz	w0, 0x4a1e80
00000000004a1e70	ldr	w8, [x19, #0x100]
00000000004a1e74	cmp	w8, #0x1
00000000004a1e78	cset	w21, eq
00000000004a1e7c	b	0x4a1e84
00000000004a1e80	mov	w21, #0x0
00000000004a1e84	mov	x0, x19
00000000004a1e88	mov	x1, x20
00000000004a1e8c	bl	__ZN16CDGroupLikeThing12RemoveObjectEP8CDObject
00000000004a1e90	cbz	x20, 0x4a1f98
00000000004a1e94	adrp	x1, 498 ; 0x693000
00000000004a1e98	add	x1, x1, #0x818
00000000004a1e9c	adrp	x2, 503 ; 0x698000
00000000004a1ea0	add	x2, x2, #0x948
00000000004a1ea4	mov	x0, x20
00000000004a1ea8	mov	x3, #0x0
00000000004a1eac	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004a1eb0	cbz	x0, 0x4a1f98
00000000004a1eb4	mov	x20, x0
00000000004a1eb8	bl	__ZNK6CDBond14IsHydrogenBondEv
00000000004a1ebc	eor	w8, w0, #0x1
00000000004a1ec0	orr	w8, w8, w21
00000000004a1ec4	tbnz	w8, #0x0, 0x4a1f98
00000000004a1ec8	add	x21, x19, #0xf0
00000000004a1ecc	add	x8, sp, #0x58
00000000004a1ed0	mov	x0, x21
00000000004a1ed4	bl	__ZNK11CDObjectSetI8CDObjectE6FilterI10CDFragmentEES_IT_Ev
00000000004a1ed8	ldr	x8, [sp, #0x68]
00000000004a1edc	cmp	x8, #0x2
00000000004a1ee0	b.lo	0x4a1f8c
00000000004a1ee4	ldp	x8, x9, [x20, #0xf0]
00000000004a1ee8	ldr	x8, [x8, #0x30]
00000000004a1eec	ldr	x9, [x9, #0x30]
00000000004a1ef0	cmp	x8, x9
00000000004a1ef4	b.eq	0x4a1f8c
00000000004a1ef8	add	x22, sp, #0x40
00000000004a1efc	add	x8, sp, #0x40
00000000004a1f00	mov	x0, x19
00000000004a1f04	bl	__ZNK16CDGroupLikeThing8GetBondsEv
00000000004a1f08	ldr	x23, [sp, #0x40]
00000000004a1f0c	add	x22, x22, #0x8
00000000004a1f10	cmp	x23, x22
00000000004a1f14	b.eq	0x4a1f5c
00000000004a1f18	ldr	x0, [x23, #0x20]
00000000004a1f1c	bl	__ZNK6CDBond14IsHydrogenBondEv
00000000004a1f20	tbnz	w0, #0x0, 0x4a1fb4
00000000004a1f24	ldr	x9, [x23, #0x8]
00000000004a1f28	cbz	x9, 0x4a1f3c
00000000004a1f2c	mov	x8, x9
00000000004a1f30	ldr	x9, [x9]
00000000004a1f34	cbnz	x9, 0x4a1f2c
00000000004a1f38	b	0x4a1f50
00000000004a1f3c	ldr	x8, [x23, #0x10]
00000000004a1f40	ldr	x9, [x8]
00000000004a1f44	cmp	x9, x23
00000000004a1f48	mov	x23, x8
00000000004a1f4c	b.ne	0x4a1f3c
00000000004a1f50	mov	x23, x8
00000000004a1f54	cmp	x8, x22
00000000004a1f58	b.ne	0x4a1f18
00000000004a1f5c	mov	x0, sp
00000000004a1f60	mov	x1, x21
00000000004a1f64	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000004a1f68	ldr	x1, [x19, #0x30]
00000000004a1f6c	mov	x0, sp
00000000004a1f70	bl	__ZN12_GLOBAL__N_118ApplyGroupWithUndoERK11CDObjectSetI8CDObjectER16CDGroupLikeThing
00000000004a1f74	ldr	x1, [sp, #0x8]
00000000004a1f78	mov	x0, sp
00000000004a1f7c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004a1f80	ldr	x1, [sp, #0x48]
00000000004a1f84	add	x0, sp, #0x40
00000000004a1f88	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004a1f8c	ldr	x1, [sp, #0x60]
00000000004a1f90	add	x0, sp, #0x58
00000000004a1f94	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004a1f98	ldp	x29, x30, [sp, #0xd0]
00000000004a1f9c	ldp	x20, x19, [sp, #0xc0]
00000000004a1fa0	ldp	x22, x21, [sp, #0xb0]
00000000004a1fa4	ldp	x24, x23, [sp, #0xa0]
00000000004a1fa8	ldp	x26, x25, [sp, #0x90]
00000000004a1fac	add	sp, sp, #0xe0
00000000004a1fb0	ret
00000000004a1fb4	ldp	x8, x9, [x20, #0xf0]
00000000004a1fb8	ldr	x0, [x8, #0x30]
00000000004a1fbc	ldr	x21, [x9, #0x30]
00000000004a1fc0	cmp	x0, x21
00000000004a1fc4	b.eq	0x4a21b8
00000000004a1fc8	mov	x8, sp
00000000004a1fcc	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
00000000004a1fd0	sub	x8, x29, #0x60
00000000004a1fd4	mov	x0, x21
00000000004a1fd8	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
00000000004a1fdc	ldr	x24, [sp]
00000000004a1fe0	mov	x8, sp
00000000004a1fe4	add	x22, x8, #0x8
00000000004a1fe8	cmp	x24, x22
00000000004a1fec	b.eq	0x4a208c
00000000004a1ff0	sub	x8, x29, #0x60
00000000004a1ff4	add	x23, x8, #0x8
00000000004a1ff8	ldr	x21, [x24, #0x20]
00000000004a1ffc	mov	x0, x21
00000000004a2000	bl	__ZNK6CDAtom16GetHydrogenBondsEv
00000000004a2004	ldp	x25, x26, [x0]
00000000004a2008	cmp	x25, x26
00000000004a200c	b.eq	0x4a2054
00000000004a2010	ldr	x8, [x25]
00000000004a2014	cmp	x8, x20
00000000004a2018	b.eq	0x4a204c
00000000004a201c	ldp	x9, x8, [x8, #0xf0]
00000000004a2020	cmp	x8, x21
00000000004a2024	csel	x10, x9, xzr, eq
00000000004a2028	cmp	x9, x21
00000000004a202c	csel	x8, x8, x10, eq
00000000004a2030	stur	x8, [x29, #-0x48]
00000000004a2034	cbz	x8, 0x4a204c
00000000004a2038	sub	x0, x29, #0x60
00000000004a203c	sub	x1, x29, #0x48
00000000004a2040	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000004a2044	cmp	x23, x0
00000000004a2048	b.ne	0x4a2160
00000000004a204c	add	x25, x25, #0x8
00000000004a2050	b	0x4a2008
00000000004a2054	ldr	x9, [x24, #0x8]
00000000004a2058	cbz	x9, 0x4a206c
00000000004a205c	mov	x8, x9
00000000004a2060	ldr	x9, [x9]
00000000004a2064	cbnz	x9, 0x4a205c
00000000004a2068	b	0x4a2080
00000000004a206c	ldr	x8, [x24, #0x10]
00000000004a2070	ldr	x9, [x8]
00000000004a2074	cmp	x9, x24
00000000004a2078	mov	x24, x8
00000000004a207c	b.ne	0x4a206c
00000000004a2080	mov	x24, x8
00000000004a2084	cmp	x8, x22
00000000004a2088	b.ne	0x4a1ff8
00000000004a208c	ldur	x1, [x29, #-0x58]
00000000004a2090	sub	x0, x29, #0x60
00000000004a2094	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004a2098	ldr	x1, [sp, #0x8]
00000000004a209c	mov	x21, sp
00000000004a20a0	mov	x0, sp
00000000004a20a4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004a20a8	add	x8, x21, #0x8
00000000004a20ac	stp	x8, xzr, [sp]
00000000004a20b0	add	x22, x21, #0x28
00000000004a20b4	stp	xzr, xzr, [sp, #0x28]
00000000004a20b8	str	xzr, [sp, #0x10]
00000000004a20bc	str	x22, [sp, #0x20]
00000000004a20c0	ldr	x0, [x20, #0xf0]
00000000004a20c4	mov	x2, sp
00000000004a20c8	mov	x1, x20
00000000004a20cc	bl	__ZN12_GLOBAL__N_139GetHydrogenBondFragmentsConnectedToAtomERK6CDAtomRK6CDBondR11CDObjectSetI8CDObjectE
00000000004a20d0	add	x21, x21, #0x20
00000000004a20d4	strb	w0, [sp, #0x18]
00000000004a20d8	ldr	x0, [x20, #0xf8]
00000000004a20dc	mov	x1, x20
00000000004a20e0	mov	x2, x21
00000000004a20e4	bl	__ZN12_GLOBAL__N_139GetHydrogenBondFragmentsConnectedToAtomERK6CDAtomRK6CDBondR11CDObjectSetI8CDObjectE
00000000004a20e8	strb	w0, [sp, #0x38]
00000000004a20ec	ldrb	w8, [sp, #0x18]
00000000004a20f0	cbz	w8, 0x4a217c
00000000004a20f4	eor	w9, w0, #0x1
00000000004a20f8	tbnz	w9, #0x0, 0x4a217c
00000000004a20fc	sub	x0, x29, #0x60
00000000004a2100	mov	x1, sp
00000000004a2104	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000004a2108	ldr	x8, [sp, #0x10]
00000000004a210c	ldr	x9, [sp, #0x30]
00000000004a2110	cmp	x8, x9
00000000004a2114	b.ls	0x4a2128
00000000004a2118	ldr	x1, [sp, #0x20]
00000000004a211c	sub	x0, x29, #0x60
00000000004a2120	mov	x2, x22
00000000004a2124	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000004a2128	ldr	x0, [x19, #0x70]
00000000004a212c	adrp	x8, 238 ; 0x590000
00000000004a2130	add	x8, x8, #0xd94
00000000004a2134	ldr	w1, [x8]
00000000004a2138	bl	__ZN4Page28MakeCDHydrogenBondedFragmentEi
00000000004a213c	mov	x20, x0
00000000004a2140	ldr	x1, [x19, #0x30]
00000000004a2144	ldr	x8, [x0]
00000000004a2148	ldr	x8, [x8, #0x48]
00000000004a214c	blr	x8
00000000004a2150	sub	x0, x29, #0x60
00000000004a2154	mov	x1, x20
00000000004a2158	bl	__ZN12_GLOBAL__N_118ApplyGroupWithUndoERK11CDObjectSetI8CDObjectER16CDGroupLikeThing
00000000004a215c	b	0x4a219c
00000000004a2160	ldur	x1, [x29, #-0x58]
00000000004a2164	sub	x0, x29, #0x60
00000000004a2168	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004a216c	ldr	x1, [sp, #0x8]
00000000004a2170	mov	x0, sp
00000000004a2174	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004a2178	b	0x4a1f80
00000000004a217c	cmp	w8, #0x0
00000000004a2180	mov	x8, sp
00000000004a2184	csel	x1, x8, x21, eq
00000000004a2188	sub	x0, x29, #0x60
00000000004a218c	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000004a2190	ldr	x1, [x19, #0x30]
00000000004a2194	sub	x0, x29, #0x60
00000000004a2198	bl	__ZN12_GLOBAL__N_118ApplyGroupWithUndoERK11CDObjectSetI8CDObjectER16CDGroupLikeThing
00000000004a219c	ldur	x1, [x29, #-0x58]
00000000004a21a0	sub	x0, x29, #0x60
00000000004a21a4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004a21a8	ldr	x1, [sp, #0x28]
00000000004a21ac	mov	x0, x21
00000000004a21b0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004a21b4	b	0x4a1f74
00000000004a21b8	mov	w0, #0x20
00000000004a21bc	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004a21c0	mov	x20, x0
00000000004a21c4	adrp	x1, 403 ; 0x635000
00000000004a21c8	add	x1, x1, #0x61a ; literal pool for: "fragment1 != fragment2"
00000000004a21cc	mov	x0, sp
00000000004a21d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a21d4	adrp	x1, 403 ; 0x635000
00000000004a21d8	add	x1, x1, #0x59f ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDHydrogenBondedFragment.cpp"
00000000004a21dc	sub	x0, x29, #0x60
00000000004a21e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a21e4	mov	w21, #0x1
00000000004a21e8	mov	x1, sp
00000000004a21ec	sub	x2, x29, #0x60
00000000004a21f0	mov	x0, x20
00000000004a21f4	mov	w3, #0x31
00000000004a21f8	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000004a21fc	mov	w21, #0x0
00000000004a2200	adrp	x1, 472 ; 0x67a000
00000000004a2204	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000004a2208	adrp	x2, 471 ; 0x679000
00000000004a220c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000004a2210	mov	x0, x20
00000000004a2214	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004a2218	brk	#0x1
00000000004a221c	b	0x4a2288
00000000004a2220	b	0x4a2288
00000000004a2224	b	0x4a229c
00000000004a2228	b	0x4a229c
; ... (truncated 61 instructions)
```

### `CDHydrogenBondedFragment::MoveIndependentFragmentsOut()`

- **符号原名**：`__ZN24CDHydrogenBondedFragment27MoveIndependentFragmentsOutEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：141 行

```asm
00000000004a240c	sub	sp, sp, #0xa0
00000000004a2410	stp	x24, x23, [sp, #0x60]
00000000004a2414	stp	x22, x21, [sp, #0x70]
00000000004a2418	stp	x20, x19, [sp, #0x80]
00000000004a241c	stp	x29, x30, [sp, #0x90]
00000000004a2420	add	x29, sp, #0x90
00000000004a2424	mov	x19, x0
00000000004a2428	add	x20, x0, #0xf0
00000000004a242c	add	x8, sp, #0x30
00000000004a2430	mov	x0, x20
00000000004a2434	bl	__ZNK11CDObjectSetI8CDObjectE6FilterI10CDFragmentEES_IT_Ev
00000000004a2438	add	x8, sp, #0x48
00000000004a243c	add	x0, sp, #0x30
00000000004a2440	bl	__ZNK11CDObjectSetI10CDFragmentE6FilterI8CDObjectEES_IT_Ev
00000000004a2444	ldr	x1, [sp, #0x38]
00000000004a2448	add	x0, sp, #0x30
00000000004a244c	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004a2450	add	x21, sp, #0x30
00000000004a2454	add	x8, sp, #0x30
00000000004a2458	mov	x0, x20
00000000004a245c	bl	__ZNK11CDObjectSetI8CDObjectE6FilterI6CDBondEES_IT_Ev
00000000004a2460	ldr	x23, [sp, #0x30]
00000000004a2464	add	x22, x21, #0x8
00000000004a2468	cmp	x23, x22
00000000004a246c	b.eq	0x4a24f4
00000000004a2470	ldr	x20, [x23, #0x20]
00000000004a2474	mov	x0, x20
00000000004a2478	bl	__ZNK6CDBond14IsHydrogenBondEv
00000000004a247c	tbz	w0, #0x0, 0x4a2538
00000000004a2480	ldp	x8, x9, [x20, #0xf0]
00000000004a2484	ldr	x1, [x8, #0x30]
00000000004a2488	ldr	x21, [x9, #0x30]
00000000004a248c	cmp	x1, x21
00000000004a2490	b.eq	0x4a24ac
00000000004a2494	add	x0, sp, #0x48
00000000004a2498	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
00000000004a249c	add	x0, sp, #0x48
00000000004a24a0	mov	x1, x21
00000000004a24a4	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
00000000004a24a8	b	0x4a24bc
00000000004a24ac	ldr	x8, [x20]
00000000004a24b0	ldr	x8, [x8, #0x48]
00000000004a24b4	mov	x0, x20
00000000004a24b8	blr	x8
00000000004a24bc	ldr	x9, [x23, #0x8]
00000000004a24c0	cbz	x9, 0x4a24d4
00000000004a24c4	mov	x8, x9
00000000004a24c8	ldr	x9, [x9]
00000000004a24cc	cbnz	x9, 0x4a24c4
00000000004a24d0	b	0x4a24e8
00000000004a24d4	ldr	x8, [x23, #0x10]
00000000004a24d8	ldr	x9, [x8]
00000000004a24dc	cmp	x9, x23
00000000004a24e0	mov	x23, x8
00000000004a24e4	b.ne	0x4a24d4
00000000004a24e8	mov	x23, x8
00000000004a24ec	cmp	x8, x22
00000000004a24f0	b.ne	0x4a2470
00000000004a24f4	ldr	x8, [sp, #0x58]
00000000004a24f8	cbz	x8, 0x4a2508
00000000004a24fc	ldr	x1, [x19, #0x30]
00000000004a2500	add	x0, sp, #0x48
00000000004a2504	bl	__ZN12_GLOBAL__N_118ApplyGroupWithUndoERK11CDObjectSetI8CDObjectER16CDGroupLikeThing
00000000004a2508	ldr	x1, [sp, #0x38]
00000000004a250c	add	x0, sp, #0x30
00000000004a2510	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004a2514	ldr	x1, [sp, #0x50]
00000000004a2518	add	x0, sp, #0x48
00000000004a251c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004a2520	ldp	x29, x30, [sp, #0x90]
00000000004a2524	ldp	x20, x19, [sp, #0x80]
00000000004a2528	ldp	x22, x21, [sp, #0x70]
00000000004a252c	ldp	x24, x23, [sp, #0x60]
00000000004a2530	add	sp, sp, #0xa0
00000000004a2534	ret
00000000004a2538	mov	w0, #0x20
00000000004a253c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004a2540	mov	x19, x0
00000000004a2544	adrp	x1, 403 ; 0x635000
00000000004a2548	add	x1, x1, #0x588 ; literal pool for: "bond->IsHydrogenBond()"
00000000004a254c	add	x0, sp, #0x18
00000000004a2550	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a2554	adrp	x1, 403 ; 0x635000
00000000004a2558	add	x1, x1, #0x59f ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDHydrogenBondedFragment.cpp"
00000000004a255c	mov	x0, sp
00000000004a2560	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a2564	mov	w21, #0x1
00000000004a2568	add	x1, sp, #0x18
00000000004a256c	mov	x2, sp
00000000004a2570	mov	x0, x19
00000000004a2574	mov	w3, #0x12f
00000000004a2578	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000004a257c	mov	w21, #0x0
00000000004a2580	adrp	x1, 472 ; 0x67a000
00000000004a2584	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000004a2588	adrp	x2, 471 ; 0x679000
00000000004a258c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000004a2590	mov	x0, x19
00000000004a2594	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004a2598	brk	#0x1
00000000004a259c	b	0x4a261c
00000000004a25a0	mov	x20, x0
00000000004a25a4	b	0x4a262c
00000000004a25a8	mov	x20, x0
00000000004a25ac	ldr	x1, [sp, #0x38]
00000000004a25b0	add	x0, sp, #0x30
00000000004a25b4	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004a25b8	b	0x4a2638
00000000004a25bc	mov	x20, x0
00000000004a25c0	ldrsb	w8, [sp, #0x17]
00000000004a25c4	tbz	w8, #0x1f, 0x4a25d0
00000000004a25c8	ldr	x0, [sp]
00000000004a25cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a25d0	ldrsb	w8, [sp, #0x2f]
00000000004a25d4	tbz	w8, #0x1f, 0x4a25e8
00000000004a25d8	ldr	x0, [sp, #0x18]
00000000004a25dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a25e0	tbnz	w21, #0x0, 0x4a260c
00000000004a25e4	b	0x4a2620
00000000004a25e8	cbnz	w21, 0x4a260c
00000000004a25ec	b	0x4a2620
00000000004a25f0	mov	x20, x0
00000000004a25f4	ldrsb	w8, [sp, #0x2f]
00000000004a25f8	tbz	w8, #0x1f, 0x4a260c
00000000004a25fc	ldr	x0, [sp, #0x18]
00000000004a2600	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a2604	b	0x4a260c
00000000004a2608	mov	x20, x0
00000000004a260c	mov	x0, x19
00000000004a2610	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000004a2614	b	0x4a2620
00000000004a2618	b	0x4a261c
00000000004a261c	mov	x20, x0
00000000004a2620	ldr	x1, [sp, #0x38]
00000000004a2624	add	x0, sp, #0x30
00000000004a2628	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004a262c	ldr	x1, [sp, #0x50]
00000000004a2630	add	x0, sp, #0x48
00000000004a2634	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004a2638	mov	x0, x20
00000000004a263c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDHydrogenBondedFragment::MovePartialFragmentsOut()`

- **符号原名**：`__ZN24CDHydrogenBondedFragment23MovePartialFragmentsOutEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：141 行

```asm
00000000004a2640	sub	sp, sp, #0xa0
00000000004a2644	stp	x26, x25, [sp, #0x50]
00000000004a2648	stp	x24, x23, [sp, #0x60]
00000000004a264c	stp	x22, x21, [sp, #0x70]
00000000004a2650	stp	x20, x19, [sp, #0x80]
00000000004a2654	stp	x29, x30, [sp, #0x90]
00000000004a2658	add	x29, sp, #0x90
00000000004a265c	mov	x20, x0
00000000004a2660	add	x19, x0, #0xf0
00000000004a2664	add	x21, sp, #0x38
00000000004a2668	add	x8, sp, #0x38
00000000004a266c	mov	x0, x19
00000000004a2670	bl	__ZNK11CDObjectSetI8CDObjectE6FilterI6CDBondEES_IT_Ev
00000000004a2674	ldr	x23, [sp, #0x38]
00000000004a2678	add	x21, x21, #0x8
00000000004a267c	cmp	x23, x21
00000000004a2680	b.eq	0x4a2768
00000000004a2684	add	x22, x20, #0xf8
00000000004a2688	ldr	x20, [x23, #0x20]
00000000004a268c	mov	x0, x20
00000000004a2690	bl	__ZNK6CDBond14IsHydrogenBondEv
00000000004a2694	tbz	w0, #0x0, 0x4a2790
00000000004a2698	ldp	x8, x9, [x20, #0xf0]
00000000004a269c	ldr	x24, [x8, #0x30]
00000000004a26a0	ldr	x25, [x9, #0x30]
00000000004a26a4	str	x24, [sp, #0x20]
00000000004a26a8	cbz	x24, 0x4a2700
00000000004a26ac	add	x1, sp, #0x20
00000000004a26b0	mov	x0, x19
00000000004a26b4	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000004a26b8	cmp	x22, x0
00000000004a26bc	b.eq	0x4a26dc
00000000004a26c0	str	x25, [sp, #0x20]
00000000004a26c4	cbz	x25, 0x4a26dc
00000000004a26c8	add	x1, sp, #0x20
00000000004a26cc	mov	x0, x19
00000000004a26d0	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000004a26d4	cmp	x22, x0
00000000004a26d8	b.ne	0x4a2730
00000000004a26dc	str	x24, [sp, #0x20]
00000000004a26e0	add	x1, sp, #0x20
00000000004a26e4	mov	x0, x19
00000000004a26e8	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000004a26ec	cmp	x22, x0
00000000004a26f0	cset	w8, ne
00000000004a26f4	tst	w8, #0x1
00000000004a26f8	csel	x26, x25, x24, ne
00000000004a26fc	b	0x4a2704
00000000004a2700	mov	x26, #0x0
00000000004a2704	ldr	x1, [x26, #0x30]
00000000004a2708	ldr	x8, [x20]
00000000004a270c	ldr	x8, [x8, #0x48]
00000000004a2710	mov	x0, x20
00000000004a2714	blr	x8
00000000004a2718	cmp	x26, x24
00000000004a271c	csel	x0, x25, x24, eq
00000000004a2720	ldr	x1, [x26, #0x30]
00000000004a2724	ldr	x8, [x0]
00000000004a2728	ldr	x8, [x8, #0x48]
00000000004a272c	blr	x8
00000000004a2730	ldr	x9, [x23, #0x8]
00000000004a2734	cbz	x9, 0x4a2748
00000000004a2738	mov	x8, x9
00000000004a273c	ldr	x9, [x9]
00000000004a2740	cbnz	x9, 0x4a2738
00000000004a2744	b	0x4a275c
00000000004a2748	ldr	x8, [x23, #0x10]
00000000004a274c	ldr	x9, [x8]
00000000004a2750	cmp	x9, x23
00000000004a2754	mov	x23, x8
00000000004a2758	b.ne	0x4a2748
00000000004a275c	mov	x23, x8
00000000004a2760	cmp	x8, x21
00000000004a2764	b.ne	0x4a2688
00000000004a2768	ldr	x1, [sp, #0x40]
00000000004a276c	add	x0, sp, #0x38
00000000004a2770	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004a2774	ldp	x29, x30, [sp, #0x90]
00000000004a2778	ldp	x20, x19, [sp, #0x80]
00000000004a277c	ldp	x22, x21, [sp, #0x70]
00000000004a2780	ldp	x24, x23, [sp, #0x60]
00000000004a2784	ldp	x26, x25, [sp, #0x50]
00000000004a2788	add	sp, sp, #0xa0
00000000004a278c	ret
00000000004a2790	mov	w0, #0x20
00000000004a2794	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004a2798	mov	x19, x0
00000000004a279c	adrp	x1, 403 ; 0x635000
00000000004a27a0	add	x1, x1, #0x588 ; literal pool for: "bond->IsHydrogenBond()"
00000000004a27a4	add	x0, sp, #0x20
00000000004a27a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a27ac	adrp	x1, 403 ; 0x635000
00000000004a27b0	add	x1, x1, #0x59f ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDHydrogenBondedFragment.cpp"
00000000004a27b4	add	x0, sp, #0x8
00000000004a27b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a27bc	mov	w21, #0x1
00000000004a27c0	add	x1, sp, #0x20
00000000004a27c4	add	x2, sp, #0x8
00000000004a27c8	mov	x0, x19
00000000004a27cc	mov	w3, #0x152
00000000004a27d0	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000004a27d4	mov	w21, #0x0
00000000004a27d8	adrp	x1, 472 ; 0x67a000
00000000004a27dc	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000004a27e0	adrp	x2, 471 ; 0x679000
00000000004a27e4	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000004a27e8	mov	x0, x19
00000000004a27ec	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004a27f0	brk	#0x1
00000000004a27f4	mov	x20, x0
00000000004a27f8	ldrsb	w8, [sp, #0x1f]
00000000004a27fc	tbz	w8, #0x1f, 0x4a2808
00000000004a2800	ldr	x0, [sp, #0x8]
00000000004a2804	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a2808	ldrsb	w8, [sp, #0x37]
00000000004a280c	tbz	w8, #0x1f, 0x4a2820
00000000004a2810	ldr	x0, [sp, #0x20]
00000000004a2814	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a2818	tbnz	w21, #0x0, 0x4a2848
00000000004a281c	b	0x4a2860
00000000004a2820	cbnz	w21, 0x4a2848
00000000004a2824	b	0x4a2860
00000000004a2828	mov	x20, x0
00000000004a282c	ldrsb	w8, [sp, #0x37]
00000000004a2830	tbz	w8, #0x1f, 0x4a2848
00000000004a2834	ldr	x0, [sp, #0x20]
00000000004a2838	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a283c	b	0x4a2848
00000000004a2840	b	0x4a285c
00000000004a2844	mov	x20, x0
00000000004a2848	mov	x0, x19
00000000004a284c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000004a2850	b	0x4a2860
00000000004a2854	b	0x4a285c
00000000004a2858	b	0x4a285c
00000000004a285c	mov	x20, x0
00000000004a2860	ldr	x1, [sp, #0x40]
00000000004a2864	add	x0, sp, #0x38
00000000004a2868	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004a286c	mov	x0, x20
00000000004a2870	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDHydrogenBondedFragment::GroupFragments(CDFragment&, CDFragment&)`

- **符号原名**：`__ZN24CDHydrogenBondedFragment14GroupFragmentsER10CDFragmentS1_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
00000000004a1d4c	sub	sp, sp, #0x60
00000000004a1d50	stp	x24, x23, [sp, #0x20]
00000000004a1d54	stp	x22, x21, [sp, #0x30]
00000000004a1d58	stp	x20, x19, [sp, #0x40]
00000000004a1d5c	stp	x29, x30, [sp, #0x50]
00000000004a1d60	add	x29, sp, #0x50
00000000004a1d64	mov	x20, x2
00000000004a1d68	mov	x21, x1
00000000004a1d6c	mov	x19, x0
00000000004a1d70	ldr	x22, [x1, #0x30]
00000000004a1d74	cbz	x22, 0x4a1df0
00000000004a1d78	ldr	x23, [x20, #0x30]
00000000004a1d7c	ldr	x8, [x22]
00000000004a1d80	ldr	x8, [x8, #0x468]
00000000004a1d84	mov	x0, x22
00000000004a1d88	blr	x8
00000000004a1d8c	cmp	w0, #0x0
00000000004a1d90	ccmp	x23, #0x0, #0x4, ne
00000000004a1d94	b.eq	0x4a1df0
00000000004a1d98	ldr	x8, [x23]
00000000004a1d9c	ldr	x8, [x8, #0x468]
00000000004a1da0	mov	x0, x23
00000000004a1da4	blr	x8
00000000004a1da8	cbz	w0, 0x4a1df0
00000000004a1dac	cmp	x22, x19
00000000004a1db0	csel	x8, x23, x22, eq
00000000004a1db4	add	x1, x8, #0xf0
00000000004a1db8	add	x0, sp, #0x8
00000000004a1dbc	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000004a1dc0	add	x0, sp, #0x8
00000000004a1dc4	mov	x1, x19
00000000004a1dc8	bl	__ZN12_GLOBAL__N_118ApplyGroupWithUndoERK11CDObjectSetI8CDObjectER16CDGroupLikeThing
00000000004a1dcc	ldr	x1, [sp, #0x10]
00000000004a1dd0	add	x0, sp, #0x8
00000000004a1dd4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004a1dd8	ldp	x29, x30, [sp, #0x50]
00000000004a1ddc	ldp	x20, x19, [sp, #0x40]
00000000004a1de0	ldp	x22, x21, [sp, #0x30]
00000000004a1de4	ldp	x24, x23, [sp, #0x20]
00000000004a1de8	add	sp, sp, #0x60
00000000004a1dec	ret
00000000004a1df0	ldr	x8, [x21]
00000000004a1df4	ldr	x8, [x8, #0x48]
00000000004a1df8	mov	x0, x21
00000000004a1dfc	mov	x1, x19
00000000004a1e00	blr	x8
00000000004a1e04	ldr	x8, [x20]
00000000004a1e08	ldr	x2, [x8, #0x48]
00000000004a1e0c	mov	x0, x20
00000000004a1e10	mov	x1, x19
00000000004a1e14	ldp	x29, x30, [sp, #0x50]
00000000004a1e18	ldp	x20, x19, [sp, #0x40]
00000000004a1e1c	ldp	x22, x21, [sp, #0x30]
00000000004a1e20	ldp	x24, x23, [sp, #0x20]
00000000004a1e24	add	sp, sp, #0x60
00000000004a1e28	br	x2
00000000004a1e2c	mov	x19, x0
00000000004a1e30	ldr	x1, [sp, #0x10]
00000000004a1e34	add	x0, sp, #0x8
00000000004a1e38	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004a1e3c	mov	x0, x19
00000000004a1e40	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDHydrogenBondedFragment::InsertObject(CDObject*)`

- **符号原名**：`__ZN24CDHydrogenBondedFragment12InsertObjectEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000004a1cb8	stp	x22, x21, [sp, #-0x30]!
00000000004a1cbc	stp	x20, x19, [sp, #0x10]
00000000004a1cc0	stp	x29, x30, [sp, #0x20]
00000000004a1cc4	add	x29, sp, #0x20
00000000004a1cc8	mov	x20, x1
00000000004a1ccc	mov	x19, x0
00000000004a1cd0	bl	__ZN16CDGroupLikeThing12InsertObjectEP8CDObject
00000000004a1cd4	cbz	x20, 0x4a1d3c
00000000004a1cd8	adrp	x1, 498 ; 0x693000
00000000004a1cdc	add	x1, x1, #0x818
00000000004a1ce0	adrp	x2, 503 ; 0x698000
00000000004a1ce4	add	x2, x2, #0x948
00000000004a1ce8	mov	x0, x20
00000000004a1cec	mov	x3, #0x0
00000000004a1cf0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004a1cf4	cbz	x0, 0x4a1d3c
00000000004a1cf8	mov	x20, x0
00000000004a1cfc	bl	__ZNK6CDBond14IsHydrogenBondEv
00000000004a1d00	cbz	w0, 0x4a1d3c
00000000004a1d04	ldr	x0, [x20, #0xf0]
00000000004a1d08	bl	__ZNK8CDObject11GetFragmentEv
00000000004a1d0c	mov	x21, x0
00000000004a1d10	ldr	x0, [x20, #0xf8]
00000000004a1d14	bl	__ZNK8CDObject11GetFragmentEv
00000000004a1d18	cmp	x21, x0
00000000004a1d1c	b.eq	0x4a1d3c
00000000004a1d20	mov	x2, x0
00000000004a1d24	mov	x0, x19
00000000004a1d28	mov	x1, x21
00000000004a1d2c	ldp	x29, x30, [sp, #0x20]
00000000004a1d30	ldp	x20, x19, [sp, #0x10]
00000000004a1d34	ldp	x22, x21, [sp], #0x30
00000000004a1d38	b	__ZN24CDHydrogenBondedFragment14GroupFragmentsER10CDFragmentS1_
00000000004a1d3c	ldp	x29, x30, [sp, #0x20]
00000000004a1d40	ldp	x20, x19, [sp, #0x10]
00000000004a1d44	ldp	x22, x21, [sp], #0x30
00000000004a1d48	ret
```

### `CDHydrogenBondedFragment::FindHydrogenBondedFragmentForObject(CDObject const&)`

- **符号原名**：`__ZN24CDHydrogenBondedFragment35FindHydrogenBondedFragmentForObjectERK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000004a2928	stp	x20, x19, [sp, #-0x20]!
00000000004a292c	stp	x29, x30, [sp, #0x10]
00000000004a2930	add	x29, sp, #0x10
00000000004a2934	mov	x19, x0
00000000004a2938	ldr	x19, [x19, #0x30]
00000000004a293c	cbz	x19, 0x4a2954
00000000004a2940	ldr	x8, [x19]
00000000004a2944	ldr	x8, [x8, #0x468]
00000000004a2948	mov	x0, x19
00000000004a294c	blr	x8
00000000004a2950	cbz	w0, 0x4a2938
00000000004a2954	mov	x0, x19
00000000004a2958	ldp	x29, x30, [sp, #0x10]
00000000004a295c	ldp	x20, x19, [sp], #0x20
00000000004a2960	ret
```

### `CDHydrogenBondedFragment::MembersDidChange(CDGroupLikeThing::MemberChangeType)`

- **符号原名**：`__ZN24CDHydrogenBondedFragment16MembersDidChangeEN16CDGroupLikeThing16MemberChangeTypeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000004a23d8	and	w8, w1, #0xfffffffe
00000000004a23dc	cmp	w8, #0x2
00000000004a23e0	b.ne	0x4a2408
00000000004a23e4	stp	x20, x19, [sp, #-0x20]!
00000000004a23e8	stp	x29, x30, [sp, #0x10]
00000000004a23ec	add	x29, sp, #0x10
00000000004a23f0	mov	x19, x0
00000000004a23f4	bl	__ZN24CDHydrogenBondedFragment27MoveIndependentFragmentsOutEv
00000000004a23f8	mov	x0, x19
00000000004a23fc	ldp	x29, x30, [sp, #0x10]
00000000004a2400	ldp	x20, x19, [sp], #0x20
00000000004a2404	b	__ZN24CDHydrogenBondedFragment23MovePartialFragmentsOutEv
00000000004a2408	ret
```

### `CDHydrogenBondedFragment::CDHydrogenBondedFragment(Page*)`

- **符号原名**：`__ZN24CDHydrogenBondedFragmentC2EP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000004a1c78	stp	x29, x30, [sp, #-0x10]!
00000000004a1c7c	mov	x29, sp
00000000004a1c80	bl	__ZN7CDGroupC2EP4Page
00000000004a1c84	adrp	x8, 521 ; 0x6aa000
00000000004a1c88	add	x8, x8, #0xff8
00000000004a1c8c	str	x8, [x0]
00000000004a1c90	ldp	x29, x30, [sp], #0x10
00000000004a1c94	ret
```

### `CDHydrogenBondedFragment::CDHydrogenBondedFragment(Page*)`

- **符号原名**：`__ZN24CDHydrogenBondedFragmentC1EP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000004a1c98	stp	x29, x30, [sp, #-0x10]!
00000000004a1c9c	mov	x29, sp
00000000004a1ca0	bl	__ZN7CDGroupC2EP4Page
00000000004a1ca4	adrp	x8, 521 ; 0x6aa000
00000000004a1ca8	add	x8, x8, #0xff8
00000000004a1cac	str	x8, [x0]
00000000004a1cb0	ldp	x29, x30, [sp], #0x10
00000000004a1cb4	ret
```

### `CDHydrogenBondedFragment::~CDHydrogenBondedFragment()`

- **符号原名**：`__ZN24CDHydrogenBondedFragmentD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a2968	stp	x29, x30, [sp, #-0x10]!
00000000004a296c	mov	x29, sp
00000000004a2970	bl	__ZN16CDGroupLikeThingD2Ev
00000000004a2974	ldp	x29, x30, [sp], #0x10
00000000004a2978	b	0x5759a4 ; symbol stub for: __ZdlPv
```

