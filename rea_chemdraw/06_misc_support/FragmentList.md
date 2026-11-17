# 类反汇编规范：`FragmentList`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FragmentList::FragmentList(CDObjectSet<CDAtom> const&)` | 131 | Complex |
| `FragmentList::FragmentList(CDObjectSet<CDAtom> const&)` | 1 | Trivial/Inline |
| `FragmentList::GetComponents(CDObjectSet<CDAtom>&, CDObjectSet<CDAtom>&)` | 75 | Complex |
| `FragmentList::~FragmentList()` | 18 | Medium |
| `FragmentList::~FragmentList()` | 19 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FragmentList::FragmentList(CDObjectSet<CDAtom> const&)`

- **符号原名**：`__ZN12FragmentListC2ERK11CDObjectSetI6CDAtomE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：131 行

```asm
00000000001b803c	sub	sp, sp, #0xc0
00000000001b8040	stp	x24, x23, [sp, #0x80]
00000000001b8044	stp	x22, x21, [sp, #0x90]
00000000001b8048	stp	x20, x19, [sp, #0xa0]
00000000001b804c	stp	x29, x30, [sp, #0xb0]
00000000001b8050	add	x29, sp, #0xb0
00000000001b8054	mov	x20, x0
00000000001b8058	adrp	x8, 1235 ; 0x68b000
00000000001b805c	add	x8, x8, #0x5e0
00000000001b8060	add	x8, x8, #0x10
00000000001b8064	str	x8, [x0]
00000000001b8068	mov	x19, x0
00000000001b806c	str	xzr, [x19, #0x8]!
00000000001b8070	stp	xzr, xzr, [x0, #0x10]
00000000001b8074	adrp	x8, 983 ; 0x58f000
00000000001b8078	ldr	q0, [x8, #0xcf0]
00000000001b807c	stp	q0, q0, [x0, #0x20]
00000000001b8080	sub	x0, x29, #0x48
00000000001b8084	bl	__ZNSt3__13setIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001b8088	ldur	x8, [x29, #-0x38]
00000000001b808c	cbz	x8, 0x1b8198
00000000001b8090	add	x8, sp, #0x30
00000000001b8094	add	x21, x8, #0x8
00000000001b8098	adrp	x22, 1235 ; 0x68b000
00000000001b809c	add	x22, x22, #0x5c0
00000000001b80a0	add	x23, x22, #0x10
00000000001b80a4	ldur	x8, [x29, #-0x48]
00000000001b80a8	ldr	x0, [x8, #0x20]
00000000001b80ac	mov	x8, sp
00000000001b80b0	mov	x1, #0x0
00000000001b80b4	mov	w2, #0x0
00000000001b80b8	bl	__Z22StructureSetContainingPK8CDObjectP11CDObjectSetI6CDAtomEb
00000000001b80bc	add	x8, sp, #0x18
00000000001b80c0	mov	x0, sp
00000000001b80c4	bl	__Z16AtomsInObjectSetRK11CDObjectSetI8CDObjectE
00000000001b80c8	add	x0, sp, #0x30
00000000001b80cc	add	x1, sp, #0x18
00000000001b80d0	bl	__ZN14FragmentKeeperC2ERK11CDObjectSetI6CDAtomE
00000000001b80d4	ldp	x8, x9, [x20, #0x10]
00000000001b80d8	cmp	x8, x9
00000000001b80dc	b.hs	0x1b80f0
00000000001b80e0	add	x1, sp, #0x30
00000000001b80e4	mov	x0, x19
00000000001b80e8	bl	__ZNSt3__16vectorI14FragmentKeeperNS_9allocatorIS1_EEE22__construct_one_at_endB8ue170006IJS1_EEEvDpOT_
00000000001b80ec	b	0x1b80fc
00000000001b80f0	add	x1, sp, #0x30
00000000001b80f4	mov	x0, x19
00000000001b80f8	bl	__ZNSt3__16vectorI14FragmentKeeperNS_9allocatorIS1_EEE21__push_back_slow_pathIS1_EEvOT_
00000000001b80fc	str	x23, [sp, #0x30]
00000000001b8100	ldr	x1, [sp, #0x40]
00000000001b8104	mov	x0, x21
00000000001b8108	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b810c	ldr	x1, [sp, #0x20]
00000000001b8110	add	x0, sp, #0x18
00000000001b8114	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b8118	ldr	x1, [sp, #0x8]
00000000001b811c	mov	x0, sp
00000000001b8120	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b8124	ldr	x8, [x20, #0x10]
00000000001b8128	ldp	d1, d0, [x8, #-0x18]
00000000001b812c	ldr	d2, [x20, #0x20]
00000000001b8130	fcmp	d1, d2
00000000001b8134	b.pl	0x1b813c
00000000001b8138	str	d1, [x20, #0x20]
00000000001b813c	ldr	d2, [x20, #0x28]
00000000001b8140	fcmp	d1, d2
00000000001b8144	b.le	0x1b814c
00000000001b8148	str	d1, [x20, #0x28]
00000000001b814c	ldr	d1, [x20, #0x30]
00000000001b8150	fcmp	d0, d1
00000000001b8154	b.pl	0x1b815c
00000000001b8158	str	d0, [x20, #0x30]
00000000001b815c	ldr	d1, [x20, #0x38]
00000000001b8160	fcmp	d0, d1
00000000001b8164	b.le	0x1b816c
00000000001b8168	str	d0, [x20, #0x38]
00000000001b816c	sub	x1, x8, #0x30
00000000001b8170	add	x0, sp, #0x30
00000000001b8174	bl	__ZNSt3__13setIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001b8178	sub	x0, x29, #0x48
00000000001b817c	add	x1, sp, #0x30
00000000001b8180	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE8SubtractERKS3_
00000000001b8184	ldr	x1, [sp, #0x38]
00000000001b8188	add	x0, sp, #0x30
00000000001b818c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b8190	ldur	x8, [x29, #-0x38]
00000000001b8194	cbnz	x8, 0x1b80a4
00000000001b8198	ldur	x1, [x29, #-0x40]
00000000001b819c	sub	x0, x29, #0x48
00000000001b81a0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b81a4	mov	x0, x20
00000000001b81a8	ldp	x29, x30, [sp, #0xb0]
00000000001b81ac	ldp	x20, x19, [sp, #0xa0]
00000000001b81b0	ldp	x22, x21, [sp, #0x90]
00000000001b81b4	ldp	x24, x23, [sp, #0x80]
00000000001b81b8	add	sp, sp, #0xc0
00000000001b81bc	ret
00000000001b81c0	mov	x20, x0
00000000001b81c4	b	0x1b8234
00000000001b81c8	mov	x20, x0
00000000001b81cc	ldr	x1, [sp, #0x38]
00000000001b81d0	add	x0, sp, #0x30
00000000001b81d4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b81d8	b	0x1b8228
00000000001b81dc	b	0x1b8224
00000000001b81e0	mov	x20, x0
00000000001b81e4	add	x8, x22, #0x10
00000000001b81e8	str	x8, [sp, #0x30]
00000000001b81ec	ldr	x1, [sp, #0x40]
00000000001b81f0	mov	x0, x21
00000000001b81f4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b81f8	b	0x1b8200
00000000001b81fc	mov	x20, x0
00000000001b8200	ldr	x1, [sp, #0x20]
00000000001b8204	add	x0, sp, #0x18
00000000001b8208	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b820c	b	0x1b8214
00000000001b8210	mov	x20, x0
00000000001b8214	ldr	x1, [sp, #0x8]
00000000001b8218	mov	x0, sp
00000000001b821c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b8220	b	0x1b8228
00000000001b8224	mov	x20, x0
00000000001b8228	ldur	x1, [x29, #-0x40]
00000000001b822c	sub	x0, x29, #0x48
00000000001b8230	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b8234	str	x19, [sp, #0x30]
00000000001b8238	add	x0, sp, #0x30
00000000001b823c	bl	__ZNSt3__16vectorI14FragmentKeeperNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001b8240	mov	x0, x20
00000000001b8244	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentList::GetComponents(CDObjectSet<CDAtom>&, CDObjectSet<CDAtom>&)`

- **符号原名**：`__ZN12FragmentList13GetComponentsER11CDObjectSetI6CDAtomES3_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：75 行

```asm
00000000001b8284	sub	sp, sp, #0x60
00000000001b8288	stp	x24, x23, [sp, #0x20]
00000000001b828c	stp	x22, x21, [sp, #0x30]
00000000001b8290	stp	x20, x19, [sp, #0x40]
00000000001b8294	stp	x29, x30, [sp, #0x50]
00000000001b8298	add	x29, sp, #0x50
00000000001b829c	mov	x19, x2
00000000001b82a0	mov	x22, x1
00000000001b82a4	mov	x20, x0
00000000001b82a8	ldp	x23, x2, [x0, #0x8]
00000000001b82ac	sub	x8, x2, x23
00000000001b82b0	asr	x8, x8, #3
00000000001b82b4	mov	x9, #0x6db7
00000000001b82b8	movk	x9, #0xb6db, lsl #16
00000000001b82bc	movk	x9, #0xdb6d, lsl #32
00000000001b82c0	movk	x9, #0x6db6, lsl #48
00000000001b82c4	mov	x10, #0x1
00000000001b82c8	madd	x8, x8, x9, x10
00000000001b82cc	lsr	x8, x8, #1
00000000001b82d0	mov	w9, #0x38
00000000001b82d4	madd	x21, x8, x9, x23
00000000001b82d8	ldp	d1, d0, [x0, #0x30]
00000000001b82dc	fsub	d0, d0, d1
00000000001b82e0	ldp	d2, d1, [x0, #0x20]
00000000001b82e4	fsub	d1, d1, d2
00000000001b82e8	fcmp	d0, d1
00000000001b82ec	cset	w8, gt
00000000001b82f0	strb	w8, [sp, #0x8]
00000000001b82f4	cmp	x21, x2
00000000001b82f8	b.eq	0x1b833c
00000000001b82fc	add	x3, sp, #0x8
00000000001b8300	mov	x0, x23
00000000001b8304	mov	x1, x21
00000000001b8308	bl	__ZNSt3__113__nth_elementB8ue170006INS_17_ClassicAlgPolicyER15FragmentCompareNS_11__wrap_iterIP14FragmentKeeperEEEEvT1_S8_S8_T0_
00000000001b830c	ldr	x23, [x20, #0x8]
00000000001b8310	b	0x1b833c
00000000001b8314	add	x1, x23, #0x8
00000000001b8318	add	x0, sp, #0x8
00000000001b831c	bl	__ZNSt3__13setIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001b8320	add	x1, sp, #0x8
00000000001b8324	mov	x0, x22
00000000001b8328	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE5UnionERKS3_
00000000001b832c	ldr	x1, [sp, #0x10]
00000000001b8330	add	x0, sp, #0x8
00000000001b8334	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b8338	add	x23, x23, #0x38
00000000001b833c	cmp	x23, x21
00000000001b8340	b.ne	0x1b8314
00000000001b8344	b	0x1b8370
00000000001b8348	add	x1, x21, #0x8
00000000001b834c	add	x0, sp, #0x8
00000000001b8350	bl	__ZNSt3__13setIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001b8354	add	x1, sp, #0x8
00000000001b8358	mov	x0, x19
00000000001b835c	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE5UnionERKS3_
00000000001b8360	ldr	x1, [sp, #0x10]
00000000001b8364	add	x0, sp, #0x8
00000000001b8368	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b836c	add	x21, x21, #0x38
00000000001b8370	ldr	x8, [x20, #0x10]
00000000001b8374	cmp	x21, x8
00000000001b8378	b.ne	0x1b8348
00000000001b837c	ldp	x29, x30, [sp, #0x50]
00000000001b8380	ldp	x20, x19, [sp, #0x40]
00000000001b8384	ldp	x22, x21, [sp, #0x30]
00000000001b8388	ldp	x24, x23, [sp, #0x20]
00000000001b838c	add	sp, sp, #0x60
00000000001b8390	ret
00000000001b8394	b	0x1b8398
00000000001b8398	mov	x19, x0
00000000001b839c	ldr	x1, [sp, #0x10]
00000000001b83a0	add	x0, sp, #0x8
00000000001b83a4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b83a8	mov	x0, x19
00000000001b83ac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentList::~FragmentList()`

- **符号原名**：`__ZN12FragmentListD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000001b9558	sub	sp, sp, #0x30
00000000001b955c	stp	x20, x19, [sp, #0x10]
00000000001b9560	stp	x29, x30, [sp, #0x20]
00000000001b9564	add	x29, sp, #0x20
00000000001b9568	mov	x19, x0
00000000001b956c	adrp	x8, 1234 ; 0x68b000
00000000001b9570	add	x8, x8, #0x5e0
00000000001b9574	add	x8, x8, #0x10
00000000001b9578	mov	x9, x0
00000000001b957c	str	x8, [x9], #0x8
00000000001b9580	str	x9, [sp, #0x8]
00000000001b9584	add	x0, sp, #0x8
00000000001b9588	bl	__ZNSt3__16vectorI14FragmentKeeperNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001b958c	mov	x0, x19
00000000001b9590	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b9594	ldp	x29, x30, [sp, #0x20]
00000000001b9598	ldp	x20, x19, [sp, #0x10]
00000000001b959c	add	sp, sp, #0x30
00000000001b95a0	ret
```

### `FragmentList::~FragmentList()`

- **符号原名**：`__ZN12FragmentListD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000001b9510	sub	sp, sp, #0x30
00000000001b9514	stp	x20, x19, [sp, #0x10]
00000000001b9518	stp	x29, x30, [sp, #0x20]
00000000001b951c	add	x29, sp, #0x20
00000000001b9520	mov	x19, x0
00000000001b9524	adrp	x8, 1234 ; 0x68b000
00000000001b9528	add	x8, x8, #0x5e0
00000000001b952c	add	x8, x8, #0x10
00000000001b9530	mov	x9, x0
00000000001b9534	str	x8, [x9], #0x8
00000000001b9538	str	x9, [sp, #0x8]
00000000001b953c	add	x0, sp, #0x8
00000000001b9540	bl	__ZNSt3__16vectorI14FragmentKeeperNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001b9544	mov	x0, x19
00000000001b9548	ldp	x29, x30, [sp, #0x20]
00000000001b954c	ldp	x20, x19, [sp, #0x10]
00000000001b9550	add	sp, sp, #0x30
00000000001b9554	ret
```

