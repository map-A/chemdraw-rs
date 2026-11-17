# 类反汇编规范：`StringRegistry`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `StringRegistry::~StringRegistry()` | 17 | Medium |
| `StringRegistry::StringRegistry()` | 5407 | Complex |
| `StringRegistry::AddString(int, char const*)` | 20 | Medium |
| `StringRegistry::AppendStringToList(int, char const*)` | 65 | Complex |
| `StringRegistry::StringRegistry()` | 1 | Trivial/Inline |
| `StringRegistry::GetString(int) const` | 23 | Medium |
| `StringRegistry::GetString(int, int) const` | 29 | Medium |
| `StringRegistry::GetStringList(int) const` | 131 | Complex |
| `StringRegistry::GetParameterizedString(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 273 | Complex |
| `StringRegistry::GetLocalizedFormattedText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, __CFString const* const&, __CFString const* const&, __CFString const* const&, __CFString const* const&) const` | 94 | Complex |
| `StringRegistry::LocalisedString(char const*) const` | 2 | Trivial/Inline |
| `StringRegistry::~StringRegistry()` | 16 | Medium |
| `StringRegistry::~StringRegistry()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `StringRegistry::StringRegistry()`

- **符号原名**：`__ZN14StringRegistryC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5407 行

```asm
00000000004a7f60	sub	sp, sp, #0x70
00000000004a7f64	stp	x26, x25, [sp, #0x20]
00000000004a7f68	stp	x24, x23, [sp, #0x30]
00000000004a7f6c	stp	x22, x21, [sp, #0x40]
00000000004a7f70	stp	x20, x19, [sp, #0x50]
00000000004a7f74	stp	x29, x30, [sp, #0x60]
00000000004a7f78	add	x29, sp, #0x60
00000000004a7f7c	mov	x19, x0
00000000004a7f80	adrp	x8, 517 ; 0x6ac000
00000000004a7f84	add	x8, x8, #0x8b8
00000000004a7f88	str	x8, [x0]
00000000004a7f8c	mov	x8, x0
00000000004a7f90	str	xzr, [x8, #0x10]!
00000000004a7f94	mov	x20, x0
00000000004a7f98	str	x8, [x20, #0x8]!
00000000004a7f9c	mov	x8, x0
00000000004a7fa0	str	xzr, [x8, #0x28]!
00000000004a7fa4	mov	x21, x0
00000000004a7fa8	str	x8, [x21, #0x20]!
00000000004a7fac	str	xzr, [x0, #0x18]
00000000004a7fb0	str	xzr, [x0, #0x30]
00000000004a7fb4	mov	w8, #0x1
00000000004a7fb8	str	w8, [sp, #0xc]
00000000004a7fbc	add	x22, sp, #0xc
00000000004a7fc0	str	x22, [sp, #0x18]
00000000004a7fc4	adrp	x2, 467 ; 0x67a000
00000000004a7fc8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004a7fcc	add	x1, sp, #0xc
00000000004a7fd0	add	x3, sp, #0x18
00000000004a7fd4	add	x4, sp, #0x10
00000000004a7fd8	mov	x0, x20
00000000004a7fdc	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004a7fe0	adrp	x8, 398 ; 0x635000
00000000004a7fe4	add	x8, x8, #0x686 ; literal pool for: "Memory Low!"
00000000004a7fe8	str	x8, [x0, #0x28]
00000000004a7fec	mov	w8, #0xd
00000000004a7ff0	str	w8, [sp, #0xc]
00000000004a7ff4	str	x22, [sp, #0x18]
00000000004a7ff8	adrp	x2, 467 ; 0x67a000
00000000004a7ffc	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004a8000	add	x1, sp, #0xc
00000000004a8004	add	x3, sp, #0x18
00000000004a8008	add	x4, sp, #0x10
00000000004a800c	mov	x0, x20
00000000004a8010	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004a8014	adrp	x8, 397 ; 0x635000
00000000004a8018	add	x8, x8, #0x692 ; literal pool for: "Untitled ^-#"
00000000004a801c	str	x8, [x0, #0x28]
00000000004a8020	mov	w8, #0xf
00000000004a8024	str	w8, [sp, #0xc]
00000000004a8028	add	x22, sp, #0xc
00000000004a802c	str	x22, [sp, #0x18]
00000000004a8030	adrp	x2, 466 ; 0x67a000
00000000004a8034	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004a8038	add	x1, sp, #0xc
00000000004a803c	add	x3, sp, #0x18
00000000004a8040	add	x4, sp, #0x10
00000000004a8044	mov	x0, x20
00000000004a8048	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004a804c	adrp	x8, 397 ; 0x635000
00000000004a8050	add	x8, x8, #0x69f ; literal pool for: "closing the window"
00000000004a8054	str	x8, [x0, #0x28]
00000000004a8058	mov	w8, #0x10
00000000004a805c	str	w8, [sp, #0xc]
00000000004a8060	str	x22, [sp, #0x18]
00000000004a8064	adrp	x2, 466 ; 0x67a000
00000000004a8068	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004a806c	add	x1, sp, #0xc
00000000004a8070	add	x3, sp, #0x18
00000000004a8074	add	x4, sp, #0x10
00000000004a8078	mov	x0, x20
00000000004a807c	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004a8080	adrp	x8, 397 ; 0x635000
00000000004a8084	add	x8, x8, #0x6b2 ; literal pool for: "quitting"
00000000004a8088	str	x8, [x0, #0x28]
00000000004a808c	mov	w8, #0x11
00000000004a8090	str	w8, [sp, #0xc]
00000000004a8094	add	x22, sp, #0xc
00000000004a8098	str	x22, [sp, #0x18]
00000000004a809c	adrp	x2, 466 ; 0x67a000
00000000004a80a0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004a80a4	add	x1, sp, #0xc
00000000004a80a8	add	x3, sp, #0x18
00000000004a80ac	add	x4, sp, #0x10
00000000004a80b0	mov	x0, x20
00000000004a80b4	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004a80b8	adrp	x8, 368 ; 0x618000
00000000004a80bc	add	x8, x8, #0x7aa ; literal pool for: "ChemDraw Items"
00000000004a80c0	str	x8, [x0, #0x28]
00000000004a80c4	mov	w8, #0x78
00000000004a80c8	str	w8, [sp, #0xc]
00000000004a80cc	str	x22, [sp, #0x18]
00000000004a80d0	adrp	x2, 466 ; 0x67a000
00000000004a80d4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004a80d8	add	x1, sp, #0xc
00000000004a80dc	add	x3, sp, #0x18
00000000004a80e0	add	x4, sp, #0x10
00000000004a80e4	mov	x0, x20
00000000004a80e8	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004a80ec	adrp	x8, 397 ; 0x635000
00000000004a80f0	add	x8, x8, #0x6bb ; literal pool for: "BioDrawResources"
00000000004a80f4	str	x8, [x0, #0x28]
00000000004a80f8	mov	w8, #0x12
00000000004a80fc	str	w8, [sp, #0xc]
00000000004a8100	add	x22, sp, #0xc
00000000004a8104	str	x22, [sp, #0x18]
00000000004a8108	adrp	x2, 466 ; 0x67a000
00000000004a810c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004a8110	add	x1, sp, #0xc
00000000004a8114	add	x3, sp, #0x18
00000000004a8118	add	x4, sp, #0x10
00000000004a811c	mov	x0, x20
00000000004a8120	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004a8124	adrp	x8, 383 ; 0x627000
00000000004a8128	add	x8, x8, #0x153 ; literal pool for: "ChemNMR"
00000000004a812c	str	x8, [x0, #0x28]
00000000004a8130	mov	w8, #0x5e6
00000000004a8134	str	w8, [sp, #0xc]
00000000004a8138	str	x22, [sp, #0x18]
00000000004a813c	adrp	x2, 466 ; 0x67a000
00000000004a8140	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004a8144	add	x1, sp, #0xc
00000000004a8148	add	x3, sp, #0x18
00000000004a814c	add	x4, sp, #0x10
00000000004a8150	mov	x0, x20
00000000004a8154	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004a8158	adrp	x8, 397 ; 0x635000
00000000004a815c	add	x8, x8, #0x6cc ; literal pool for: "CS ChemProp Pro"
00000000004a8160	str	x8, [x0, #0x28]
00000000004a8164	mov	w8, #0x6
00000000004a8168	str	w8, [sp, #0xc]
00000000004a816c	add	x22, sp, #0xc
00000000004a8170	str	x22, [sp, #0x18]
00000000004a8174	adrp	x2, 466 ; 0x67a000
00000000004a8178	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004a817c	add	x1, sp, #0xc
00000000004a8180	add	x3, sp, #0x18
00000000004a8184	add	x4, sp, #0x10
00000000004a8188	mov	x0, x20
00000000004a818c	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004a8190	adrp	x8, 397 ; 0x635000
00000000004a8194	add	x8, x8, #0x6dc ; literal pool for: "Preferences"
00000000004a8198	str	x8, [x0, #0x28]
00000000004a819c	mov	w8, #0x16
00000000004a81a0	str	w8, [sp, #0xc]
00000000004a81a4	str	x22, [sp, #0x18]
00000000004a81a8	adrp	x2, 466 ; 0x67a000
00000000004a81ac	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004a81b0	add	x1, sp, #0xc
00000000004a81b4	add	x3, sp, #0x18
00000000004a81b8	add	x4, sp, #0x10
00000000004a81bc	mov	x0, x20
00000000004a81c0	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004a81c4	adrp	x8, 397 ; 0x635000
00000000004a81c8	add	x8, x8, #0x6e8 ; literal pool for: "getting file info"
00000000004a81cc	str	x8, [x0, #0x28]
00000000004a81d0	mov	w8, #0x2f
00000000004a81d4	str	w8, [sp, #0xc]
00000000004a81d8	add	x22, sp, #0xc
00000000004a81dc	str	x22, [sp, #0x18]
00000000004a81e0	adrp	x2, 466 ; 0x67a000
00000000004a81e4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004a81e8	add	x1, sp, #0xc
00000000004a81ec	add	x3, sp, #0x18
00000000004a81f0	add	x4, sp, #0x10
00000000004a81f4	mov	x0, x20
00000000004a81f8	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004a81fc	adrp	x8, 397 ; 0x635000
00000000004a8200	add	x8, x8, #0x6fa ; literal pool for: "obtaining write permission"
00000000004a8204	str	x8, [x0, #0x28]
00000000004a8208	mov	w8, #0x1a
00000000004a820c	str	w8, [sp, #0xc]
00000000004a8210	str	x22, [sp, #0x18]
00000000004a8214	adrp	x2, 466 ; 0x67a000
00000000004a8218	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004a821c	add	x1, sp, #0xc
00000000004a8220	add	x3, sp, #0x18
00000000004a8224	add	x4, sp, #0x10
00000000004a8228	mov	x0, x20
00000000004a822c	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004a8230	adrp	x8, 397 ; 0x635000
00000000004a8234	add	x8, x8, #0x715 ; literal pool for: "Printing\342\200\246"
00000000004a8238	str	x8, [x0, #0x28]
00000000004a823c	mov	w8, #0x25
00000000004a8240	str	w8, [sp, #0xc]
00000000004a8244	add	x22, sp, #0xc
00000000004a8248	str	x22, [sp, #0x18]
00000000004a824c	adrp	x2, 466 ; 0x67a000
00000000004a8250	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004a8254	add	x1, sp, #0xc
00000000004a8258	add	x3, sp, #0x18
00000000004a825c	add	x4, sp, #0x10
00000000004a8260	mov	x0, x20
00000000004a8264	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004a8268	adrp	x8, 397 ; 0x635000
00000000004a826c	add	x8, x8, #0x721 ; literal pool for: "closing document"
00000000004a8270	str	x8, [x0, #0x28]
00000000004a8274	mov	w8, #0x28
00000000004a8278	str	w8, [sp, #0xc]
00000000004a827c	str	x22, [sp, #0x18]
00000000004a8280	adrp	x2, 466 ; 0x67a000
00000000004a8284	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004a8288	add	x1, sp, #0xc
00000000004a828c	add	x3, sp, #0x18
00000000004a8290	add	x4, sp, #0x10
00000000004a8294	mov	x0, x20
00000000004a8298	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004a829c	adrp	x8, 371 ; 0x61b000
00000000004a82a0	add	x8, x8, #0xcac ; literal pool for: "Undo"
00000000004a82a4	str	x8, [x0, #0x28]
00000000004a82a8	mov	w8, #0x29
00000000004a82ac	str	w8, [sp, #0xc]
00000000004a82b0	add	x22, sp, #0xc
00000000004a82b4	str	x22, [sp, #0x18]
00000000004a82b8	adrp	x2, 466 ; 0x67a000
00000000004a82bc	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004a82c0	add	x1, sp, #0xc
00000000004a82c4	add	x3, sp, #0x18
00000000004a82c8	add	x4, sp, #0x10
00000000004a82cc	mov	x0, x20
00000000004a82d0	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004a82d4	adrp	x8, 371 ; 0x61b000
00000000004a82d8	add	x8, x8, #0xcb6 ; literal pool for: "Redo"
00000000004a82dc	str	x8, [x0, #0x28]
00000000004a82e0	mov	w8, #0x21
00000000004a82e4	str	w8, [sp, #0xc]
00000000004a82e8	str	x22, [sp, #0x18]
00000000004a82ec	adrp	x2, 466 ; 0x67a000
00000000004a82f0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004a82f4	add	x1, sp, #0xc
00000000004a82f8	add	x3, sp, #0x18
00000000004a82fc	add	x4, sp, #0x10
00000000004a8300	mov	x0, x20
00000000004a8304	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004a8308	adrp	x8, 397 ; 0x635000
00000000004a830c	add	x8, x8, #0x732 ; literal pool for: "Repeat "
00000000004a8310	str	x8, [x0, #0x28]
00000000004a8314	mov	w8, #0x2a
00000000004a8318	str	w8, [sp, #0xc]
00000000004a831c	add	x22, sp, #0xc
00000000004a8320	str	x22, [sp, #0x18]
00000000004a8324	adrp	x2, 466 ; 0x67a000
00000000004a8328	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004a832c	add	x1, sp, #0xc
00000000004a8330	add	x3, sp, #0x18
00000000004a8334	add	x4, sp, #0x10
00000000004a8338	mov	x0, x20
00000000004a833c	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004a8340	adrp	x8, 397 ; 0x635000
00000000004a8344	add	x8, x8, #0x73a ; literal pool for: "New Document"
; ... (truncated 5157 instructions)
```

### `StringRegistry::GetParameterizedString(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK14StringRegistry22GetParameterizedStringEiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_S8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：273 行

```asm
00000000004ad810	sub	sp, sp, #0x70
00000000004ad814	stp	x28, x27, [sp, #0x10]
00000000004ad818	stp	x26, x25, [sp, #0x20]
00000000004ad81c	stp	x24, x23, [sp, #0x30]
00000000004ad820	stp	x22, x21, [sp, #0x40]
00000000004ad824	stp	x20, x19, [sp, #0x50]
00000000004ad828	stp	x29, x30, [sp, #0x60]
00000000004ad82c	add	x29, sp, #0x60
00000000004ad830	str	x5, [sp, #0x8]
00000000004ad834	mov	x21, x4
00000000004ad838	mov	x22, x3
00000000004ad83c	mov	x23, x2
00000000004ad840	mov	x19, x8
00000000004ad844	bl	__ZNK14StringRegistry9GetStringEi
00000000004ad848	mov	w25, #0x305e
00000000004ad84c	ldrb	w8, [x23, #0x17]
00000000004ad850	sxtb	w26, w8
00000000004ad854	ldr	x9, [x23, #0x8]
00000000004ad858	cmp	w26, #0x0
00000000004ad85c	csel	x24, x9, x8, lt
00000000004ad860	cbz	x24, 0x4ad938
00000000004ad864	ldrb	w8, [x19, #0x17]
00000000004ad868	sxtb	w9, w8
00000000004ad86c	cmp	w9, #0x0
00000000004ad870	ldp	x10, x9, [x19]
00000000004ad874	csel	x20, x9, x8, lt
00000000004ad878	csel	x27, x10, x19, lt
00000000004ad87c	cmp	x20, #0x2
00000000004ad880	b.lt	0x4ad938
00000000004ad884	add	x28, x27, x20
00000000004ad888	mov	x8, x20
00000000004ad88c	mov	x0, x27
00000000004ad890	sub	x2, x8, #0x1
00000000004ad894	mov	w1, #0x5e
00000000004ad898	bl	0x575e78 ; symbol stub for: _memchr
00000000004ad89c	cbz	x0, 0x4ad938
00000000004ad8a0	ldrh	w8, [x0]
00000000004ad8a4	cmp	w8, w25
00000000004ad8a8	b.eq	0x4ad8c0
00000000004ad8ac	add	x0, x0, #0x1
00000000004ad8b0	sub	x8, x28, x0
00000000004ad8b4	cmp	x8, #0x2
00000000004ad8b8	b.ge	0x4ad890
00000000004ad8bc	b	0x4ad938
00000000004ad8c0	cmp	x0, x28
00000000004ad8c4	b.eq	0x4ad938
00000000004ad8c8	sub	x8, x0, x27
00000000004ad8cc	cmn	x8, #0x1
00000000004ad8d0	b.eq	0x4ad938
00000000004ad8d4	mov	x0, x27
00000000004ad8d8	subs	x2, x20, #0x1
00000000004ad8dc	b.eq	0x4ad908
00000000004ad8e0	mov	w1, #0x5e
00000000004ad8e4	bl	0x575e78 ; symbol stub for: _memchr
00000000004ad8e8	cbz	x0, 0x4ad908
00000000004ad8ec	ldrh	w8, [x0]
00000000004ad8f0	cmp	w8, w25
00000000004ad8f4	b.eq	0x4ad90c
00000000004ad8f8	add	x0, x0, #0x1
00000000004ad8fc	sub	x20, x28, x0
00000000004ad900	cmp	x20, #0x1
00000000004ad904	b.gt	0x4ad8d8
00000000004ad908	mov	x0, x28
00000000004ad90c	sub	x8, x0, x27
00000000004ad910	cmp	x0, x28
00000000004ad914	csinv	x1, x8, xzr, ne
00000000004ad918	ldr	x8, [x23]
00000000004ad91c	cmp	w26, #0x0
00000000004ad920	csel	x3, x8, x23, lt
00000000004ad924	mov	x0, x19
00000000004ad928	mov	w2, #0x2
00000000004ad92c	mov	x4, x24
00000000004ad930	bl	0x575518 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7replaceEmmPKcm
00000000004ad934	b	0x4ad84c
00000000004ad938	mov	w24, #0x315e
00000000004ad93c	ldrb	w8, [x22, #0x17]
00000000004ad940	sxtb	w25, w8
00000000004ad944	ldr	x9, [x22, #0x8]
00000000004ad948	cmp	w25, #0x0
00000000004ad94c	csel	x23, x9, x8, lt
00000000004ad950	cbz	x23, 0x4ada28
00000000004ad954	ldrb	w8, [x19, #0x17]
00000000004ad958	sxtb	w9, w8
00000000004ad95c	cmp	w9, #0x0
00000000004ad960	ldp	x10, x9, [x19]
00000000004ad964	csel	x20, x9, x8, lt
00000000004ad968	csel	x26, x10, x19, lt
00000000004ad96c	cmp	x20, #0x2
00000000004ad970	b.lt	0x4ada28
00000000004ad974	add	x27, x26, x20
00000000004ad978	mov	x8, x20
00000000004ad97c	mov	x0, x26
00000000004ad980	sub	x2, x8, #0x1
00000000004ad984	mov	w1, #0x5e
00000000004ad988	bl	0x575e78 ; symbol stub for: _memchr
00000000004ad98c	cbz	x0, 0x4ada28
00000000004ad990	ldrh	w8, [x0]
00000000004ad994	cmp	w8, w24
00000000004ad998	b.eq	0x4ad9b0
00000000004ad99c	add	x0, x0, #0x1
00000000004ad9a0	sub	x8, x27, x0
00000000004ad9a4	cmp	x8, #0x2
00000000004ad9a8	b.ge	0x4ad980
00000000004ad9ac	b	0x4ada28
00000000004ad9b0	cmp	x0, x27
00000000004ad9b4	b.eq	0x4ada28
00000000004ad9b8	sub	x8, x0, x26
00000000004ad9bc	cmn	x8, #0x1
00000000004ad9c0	b.eq	0x4ada28
00000000004ad9c4	mov	x0, x26
00000000004ad9c8	subs	x2, x20, #0x1
00000000004ad9cc	b.eq	0x4ad9f8
00000000004ad9d0	mov	w1, #0x5e
00000000004ad9d4	bl	0x575e78 ; symbol stub for: _memchr
00000000004ad9d8	cbz	x0, 0x4ad9f8
00000000004ad9dc	ldrh	w8, [x0]
00000000004ad9e0	cmp	w8, w24
00000000004ad9e4	b.eq	0x4ad9fc
00000000004ad9e8	add	x0, x0, #0x1
00000000004ad9ec	sub	x20, x27, x0
00000000004ad9f0	cmp	x20, #0x1
00000000004ad9f4	b.gt	0x4ad9c8
00000000004ad9f8	mov	x0, x27
00000000004ad9fc	sub	x8, x0, x26
00000000004ada00	cmp	x0, x27
00000000004ada04	csinv	x1, x8, xzr, ne
00000000004ada08	ldr	x8, [x22]
00000000004ada0c	cmp	w25, #0x0
00000000004ada10	csel	x3, x8, x22, lt
00000000004ada14	mov	x0, x19
00000000004ada18	mov	w2, #0x2
00000000004ada1c	mov	x4, x23
00000000004ada20	bl	0x575518 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7replaceEmmPKcm
00000000004ada24	b	0x4ad93c
00000000004ada28	mov	w23, #0x325e
00000000004ada2c	ldrb	w8, [x21, #0x17]
00000000004ada30	sxtb	w24, w8
00000000004ada34	ldr	x9, [x21, #0x8]
00000000004ada38	cmp	w24, #0x0
00000000004ada3c	csel	x22, x9, x8, lt
00000000004ada40	cbz	x22, 0x4adb18
00000000004ada44	ldrb	w8, [x19, #0x17]
00000000004ada48	sxtb	w9, w8
00000000004ada4c	cmp	w9, #0x0
00000000004ada50	ldp	x10, x9, [x19]
00000000004ada54	csel	x20, x9, x8, lt
00000000004ada58	csel	x25, x10, x19, lt
00000000004ada5c	cmp	x20, #0x2
00000000004ada60	b.lt	0x4adb18
00000000004ada64	add	x26, x25, x20
00000000004ada68	mov	x8, x20
00000000004ada6c	mov	x0, x25
00000000004ada70	sub	x2, x8, #0x1
00000000004ada74	mov	w1, #0x5e
00000000004ada78	bl	0x575e78 ; symbol stub for: _memchr
00000000004ada7c	cbz	x0, 0x4adb18
00000000004ada80	ldrh	w8, [x0]
00000000004ada84	cmp	w8, w23
00000000004ada88	b.eq	0x4adaa0
00000000004ada8c	add	x0, x0, #0x1
00000000004ada90	sub	x8, x26, x0
00000000004ada94	cmp	x8, #0x2
00000000004ada98	b.ge	0x4ada70
00000000004ada9c	b	0x4adb18
00000000004adaa0	cmp	x0, x26
00000000004adaa4	b.eq	0x4adb18
00000000004adaa8	sub	x8, x0, x25
00000000004adaac	cmn	x8, #0x1
00000000004adab0	b.eq	0x4adb18
00000000004adab4	mov	x0, x25
00000000004adab8	subs	x2, x20, #0x1
00000000004adabc	b.eq	0x4adae8
00000000004adac0	mov	w1, #0x5e
00000000004adac4	bl	0x575e78 ; symbol stub for: _memchr
00000000004adac8	cbz	x0, 0x4adae8
00000000004adacc	ldrh	w8, [x0]
00000000004adad0	cmp	w8, w23
00000000004adad4	b.eq	0x4adaec
00000000004adad8	add	x0, x0, #0x1
00000000004adadc	sub	x20, x26, x0
00000000004adae0	cmp	x20, #0x1
00000000004adae4	b.gt	0x4adab8
00000000004adae8	mov	x0, x26
00000000004adaec	sub	x8, x0, x25
00000000004adaf0	cmp	x0, x26
00000000004adaf4	csinv	x1, x8, xzr, ne
00000000004adaf8	ldr	x8, [x21]
00000000004adafc	cmp	w24, #0x0
00000000004adb00	csel	x3, x8, x21, lt
00000000004adb04	mov	x0, x19
00000000004adb08	mov	w2, #0x2
00000000004adb0c	mov	x4, x22
00000000004adb10	bl	0x575518 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7replaceEmmPKcm
00000000004adb14	b	0x4ada2c
00000000004adb18	mov	w22, #0x335e
00000000004adb1c	ldr	x26, [sp, #0x8]
00000000004adb20	ldrb	w8, [x26, #0x17]
00000000004adb24	sxtb	w23, w8
00000000004adb28	ldr	x9, [x26, #0x8]
00000000004adb2c	cmp	w23, #0x0
00000000004adb30	csel	x21, x9, x8, lt
00000000004adb34	cbz	x21, 0x4adc0c
00000000004adb38	ldrb	w8, [x19, #0x17]
00000000004adb3c	sxtb	w9, w8
00000000004adb40	cmp	w9, #0x0
00000000004adb44	ldp	x10, x9, [x19]
00000000004adb48	csel	x20, x9, x8, lt
00000000004adb4c	csel	x24, x10, x19, lt
00000000004adb50	cmp	x20, #0x2
00000000004adb54	b.lt	0x4adc0c
00000000004adb58	add	x25, x24, x20
00000000004adb5c	mov	x8, x20
00000000004adb60	mov	x0, x24
00000000004adb64	sub	x2, x8, #0x1
00000000004adb68	mov	w1, #0x5e
00000000004adb6c	bl	0x575e78 ; symbol stub for: _memchr
00000000004adb70	cbz	x0, 0x4adc0c
00000000004adb74	ldrh	w8, [x0]
00000000004adb78	cmp	w8, w22
00000000004adb7c	b.eq	0x4adb94
00000000004adb80	add	x0, x0, #0x1
00000000004adb84	sub	x8, x25, x0
00000000004adb88	cmp	x8, #0x2
00000000004adb8c	b.ge	0x4adb64
00000000004adb90	b	0x4adc0c
00000000004adb94	cmp	x0, x25
00000000004adb98	b.eq	0x4adc0c
00000000004adb9c	sub	x8, x0, x24
00000000004adba0	cmn	x8, #0x1
00000000004adba4	b.eq	0x4adc0c
00000000004adba8	mov	x0, x24
00000000004adbac	subs	x2, x20, #0x1
00000000004adbb0	b.eq	0x4adbdc
00000000004adbb4	mov	w1, #0x5e
00000000004adbb8	bl	0x575e78 ; symbol stub for: _memchr
00000000004adbbc	cbz	x0, 0x4adbdc
00000000004adbc0	ldrh	w8, [x0]
00000000004adbc4	cmp	w8, w22
00000000004adbc8	b.eq	0x4adbe0
00000000004adbcc	add	x0, x0, #0x1
00000000004adbd0	sub	x20, x25, x0
00000000004adbd4	cmp	x20, #0x1
00000000004adbd8	b.gt	0x4adbac
00000000004adbdc	mov	x0, x25
00000000004adbe0	sub	x8, x0, x24
00000000004adbe4	cmp	x0, x25
00000000004adbe8	csinv	x1, x8, xzr, ne
00000000004adbec	ldr	x8, [x26]
00000000004adbf0	cmp	w23, #0x0
00000000004adbf4	csel	x3, x8, x26, lt
; ... (truncated 23 instructions)
```

### `StringRegistry::GetStringList(int) const`

- **符号原名**：`__ZNK14StringRegistry13GetStringListEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：131 行

```asm
00000000004ad604	sub	sp, sp, #0xa0
00000000004ad608	stp	x28, x27, [sp, #0x40]
00000000004ad60c	stp	x26, x25, [sp, #0x50]
00000000004ad610	stp	x24, x23, [sp, #0x60]
00000000004ad614	stp	x22, x21, [sp, #0x70]
00000000004ad618	stp	x20, x19, [sp, #0x80]
00000000004ad61c	stp	x29, x30, [sp, #0x90]
00000000004ad620	add	x29, sp, #0x90
00000000004ad624	mov	x19, x8
00000000004ad628	mov	x8, x0
00000000004ad62c	ldr	x9, [x8, #0x28]!
00000000004ad630	cbz	x9, 0x4ad66c
00000000004ad634	mov	x20, x0
00000000004ad638	mov	x22, x8
00000000004ad63c	ldr	w10, [x9, #0x20]
00000000004ad640	add	x11, x9, #0x8
00000000004ad644	cmp	w10, w1
00000000004ad648	csel	x10, x11, x9, lt
00000000004ad64c	csel	x22, x22, x9, lt
00000000004ad650	ldr	x9, [x10]
00000000004ad654	cbnz	x9, 0x4ad63c
00000000004ad658	cmp	x22, x8
00000000004ad65c	b.eq	0x4ad66c
00000000004ad660	ldr	w8, [x22, #0x20]
00000000004ad664	cmp	w8, w1
00000000004ad668	b.le	0x4ad694
00000000004ad66c	stp	xzr, xzr, [x19]
00000000004ad670	str	xzr, [x19, #0x10]
00000000004ad674	ldp	x29, x30, [sp, #0x90]
00000000004ad678	ldp	x20, x19, [sp, #0x80]
00000000004ad67c	ldp	x22, x21, [sp, #0x70]
00000000004ad680	ldp	x24, x23, [sp, #0x60]
00000000004ad684	ldp	x26, x25, [sp, #0x50]
00000000004ad688	ldp	x28, x27, [sp, #0x40]
00000000004ad68c	add	sp, sp, #0xa0
00000000004ad690	ret
00000000004ad694	stp	xzr, xzr, [x19, #0x8]
00000000004ad698	str	xzr, [x19]
00000000004ad69c	ldp	x23, x8, [x22, #0x28]
00000000004ad6a0	cmp	x23, x8
00000000004ad6a4	b.eq	0x4ad674
00000000004ad6a8	mov	x24, #-0x5555555555555556
00000000004ad6ac	movk	x24, #0xaaa, lsl #48
00000000004ad6b0	add	x21, x19, #0x10
00000000004ad6b4	mov	x25, #-0x5555555555555556
00000000004ad6b8	movk	x25, #0xaaab
00000000004ad6bc	mov	x26, #0x5555555555555555
00000000004ad6c0	movk	x26, #0x555, lsl #48
00000000004ad6c4	mov	w27, #0x18
00000000004ad6c8	ldr	x1, [x23]
00000000004ad6cc	ldr	x8, [x20]
00000000004ad6d0	ldr	x9, [x8, #0x30]
00000000004ad6d4	mov	x8, sp
00000000004ad6d8	mov	x0, x20
00000000004ad6dc	blr	x9
00000000004ad6e0	ldp	x9, x8, [x19, #0x8]
00000000004ad6e4	cmp	x9, x8
00000000004ad6e8	b.hs	0x4ad708
00000000004ad6ec	ldr	q0, [sp]
00000000004ad6f0	ldr	x8, [sp, #0x10]
00000000004ad6f4	str	x8, [x9, #0x10]
00000000004ad6f8	str	q0, [x9]
00000000004ad6fc	add	x8, x9, #0x18
00000000004ad700	str	x8, [x19, #0x8]
00000000004ad704	b	0x4ad7ac
00000000004ad708	ldr	x10, [x19]
00000000004ad70c	sub	x9, x9, x10
00000000004ad710	asr	x9, x9, #3
00000000004ad714	mul	x28, x9, x25
00000000004ad718	add	x9, x28, #0x1
00000000004ad71c	cmp	x9, x24
00000000004ad720	b.hi	0x4ad7c0
00000000004ad724	sub	x8, x8, x10
00000000004ad728	asr	x8, x8, #3
00000000004ad72c	mul	x8, x8, x25
00000000004ad730	lsl	x10, x8, #1
00000000004ad734	cmp	x10, x9
00000000004ad738	csel	x9, x10, x9, hi
00000000004ad73c	cmp	x8, x26
00000000004ad740	csel	x1, x9, x24, lo
00000000004ad744	str	x21, [sp, #0x38]
00000000004ad748	cbz	x1, 0x4ad758
00000000004ad74c	mov	x0, x21
00000000004ad750	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
00000000004ad754	b	0x4ad75c
00000000004ad758	mov	x0, #0x0
00000000004ad75c	madd	x8, x28, x27, x0
00000000004ad760	stp	x0, x8, [sp, #0x18]
00000000004ad764	madd	x9, x1, x27, x0
00000000004ad768	str	x9, [sp, #0x30]
00000000004ad76c	ldr	q0, [sp]
00000000004ad770	ldr	x9, [sp, #0x10]
00000000004ad774	str	x9, [x8, #0x10]
00000000004ad778	str	q0, [x8], #0x18
00000000004ad77c	stp	xzr, xzr, [sp, #0x8]
00000000004ad780	str	xzr, [sp]
00000000004ad784	str	x8, [sp, #0x28]
00000000004ad788	add	x1, sp, #0x18
00000000004ad78c	mov	x0, x19
00000000004ad790	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
00000000004ad794	add	x0, sp, #0x18
00000000004ad798	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
00000000004ad79c	ldrsb	w8, [sp, #0x17]
00000000004ad7a0	tbz	w8, #0x1f, 0x4ad7ac
00000000004ad7a4	ldr	x0, [sp]
00000000004ad7a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ad7ac	add	x23, x23, #0x8
00000000004ad7b0	ldr	x8, [x22, #0x30]
00000000004ad7b4	cmp	x23, x8
00000000004ad7b8	b.ne	0x4ad6c8
00000000004ad7bc	b	0x4ad674
00000000004ad7c0	mov	x0, x19
00000000004ad7c4	bl	__ZNKSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE20__throw_length_errorB8ue170006Ev
00000000004ad7c8	brk	#0x1
00000000004ad7cc	b	0x4ad7e0
00000000004ad7d0	mov	x20, x0
00000000004ad7d4	add	x0, sp, #0x18
00000000004ad7d8	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
00000000004ad7dc	b	0x4ad7e4
00000000004ad7e0	mov	x20, x0
00000000004ad7e4	ldrsb	w8, [sp, #0x17]
00000000004ad7e8	tbz	w8, #0x1f, 0x4ad7fc
00000000004ad7ec	ldr	x0, [sp]
00000000004ad7f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ad7f4	b	0x4ad7fc
00000000004ad7f8	mov	x20, x0
00000000004ad7fc	str	x19, [sp]
00000000004ad800	mov	x0, sp
00000000004ad804	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004ad808	mov	x0, x20
00000000004ad80c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StringRegistry::GetLocalizedFormattedText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, __CFString const* const&, __CFString const* const&, __CFString const* const&, __CFString const* const&) const`

- **符号原名**：`__ZNK14StringRegistry25GetLocalizedFormattedTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiRKPK10__CFStringSD_SD_SD_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
00000000004adc54	sub	sp, sp, #0xc0
00000000004adc58	stp	x24, x23, [sp, #0x80]
00000000004adc5c	stp	x22, x21, [sp, #0x90]
00000000004adc60	stp	x20, x19, [sp, #0xa0]
00000000004adc64	stp	x29, x30, [sp, #0xb0]
00000000004adc68	add	x29, sp, #0xb0
00000000004adc6c	mov	x21, x6
00000000004adc70	mov	x22, x5
00000000004adc74	mov	x23, x4
00000000004adc78	mov	x19, x2
00000000004adc7c	mov	x20, x0
00000000004adc80	add	x8, sp, #0x50
00000000004adc84	mov	x0, x3
00000000004adc88	bl	__Z20StringFromUserStringRKPK10__CFString
00000000004adc8c	add	x8, sp, #0x38
00000000004adc90	mov	x0, x23
00000000004adc94	bl	__Z20StringFromUserStringRKPK10__CFString
00000000004adc98	add	x8, sp, #0x20
00000000004adc9c	mov	x0, x22
00000000004adca0	bl	__Z20StringFromUserStringRKPK10__CFString
00000000004adca4	add	x8, sp, #0x8
00000000004adca8	mov	x0, x21
00000000004adcac	bl	__Z20StringFromUserStringRKPK10__CFString
00000000004adcb0	ldr	x8, [x20]
00000000004adcb4	ldr	x9, [x8, #0x20]
00000000004adcb8	sub	x8, x29, #0x48
00000000004adcbc	add	x2, sp, #0x50
00000000004adcc0	add	x3, sp, #0x38
00000000004adcc4	add	x4, sp, #0x20
00000000004adcc8	add	x5, sp, #0x8
00000000004adccc	mov	x0, x20
00000000004adcd0	mov	x1, x19
00000000004adcd4	blr	x9
00000000004adcd8	sub	x0, x29, #0x48
00000000004adcdc	bl	__Z20UserStringFromStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004adce0	mov	x19, x0
00000000004adce4	ldursb	w8, [x29, #-0x31]
00000000004adce8	tbz	w8, #0x1f, 0x4adcf4
00000000004adcec	ldur	x0, [x29, #-0x48]
00000000004adcf0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004adcf4	ldrsb	w8, [sp, #0x1f]
00000000004adcf8	tbz	w8, #0x1f, 0x4add04
00000000004adcfc	ldr	x0, [sp, #0x8]
00000000004add00	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004add04	ldrsb	w8, [sp, #0x37]
00000000004add08	tbz	w8, #0x1f, 0x4add14
00000000004add0c	ldr	x0, [sp, #0x20]
00000000004add10	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004add14	ldrsb	w8, [sp, #0x4f]
00000000004add18	tbz	w8, #0x1f, 0x4add24
00000000004add1c	ldr	x0, [sp, #0x38]
00000000004add20	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004add24	ldrsb	w8, [sp, #0x67]
00000000004add28	tbz	w8, #0x1f, 0x4add34
00000000004add2c	ldr	x0, [sp, #0x50]
00000000004add30	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004add34	mov	x0, x19
00000000004add38	ldp	x29, x30, [sp, #0xb0]
00000000004add3c	ldp	x20, x19, [sp, #0xa0]
00000000004add40	ldp	x22, x21, [sp, #0x90]
00000000004add44	ldp	x24, x23, [sp, #0x80]
00000000004add48	add	sp, sp, #0xc0
00000000004add4c	ret
00000000004add50	mov	x19, x0
00000000004add54	ldursb	w8, [x29, #-0x31]
00000000004add58	tbz	w8, #0x1f, 0x4add6c
00000000004add5c	ldur	x0, [x29, #-0x48]
00000000004add60	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004add64	b	0x4add6c
00000000004add68	mov	x19, x0
00000000004add6c	ldrsb	w8, [sp, #0x1f]
00000000004add70	tbz	w8, #0x1f, 0x4add84
00000000004add74	ldr	x0, [sp, #0x8]
00000000004add78	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004add7c	b	0x4add84
00000000004add80	mov	x19, x0
00000000004add84	ldrsb	w8, [sp, #0x37]
00000000004add88	tbz	w8, #0x1f, 0x4add9c
00000000004add8c	ldr	x0, [sp, #0x20]
00000000004add90	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004add94	b	0x4add9c
00000000004add98	mov	x19, x0
00000000004add9c	ldrsb	w8, [sp, #0x4f]
00000000004adda0	tbz	w8, #0x1f, 0x4addb4
00000000004adda4	ldr	x0, [sp, #0x38]
00000000004adda8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004addac	b	0x4addb4
00000000004addb0	mov	x19, x0
00000000004addb4	ldrsb	w8, [sp, #0x67]
00000000004addb8	tbz	w8, #0x1f, 0x4addc4
00000000004addbc	ldr	x0, [sp, #0x50]
00000000004addc0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004addc4	mov	x0, x19
00000000004addc8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StringRegistry::AppendStringToList(int, char const*)`

- **符号原名**：`__ZN14StringRegistry18AppendStringToListEiPKc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
00000000004ad42c	sub	sp, sp, #0x50
00000000004ad430	stp	x22, x21, [sp, #0x20]
00000000004ad434	stp	x20, x19, [sp, #0x30]
00000000004ad438	stp	x29, x30, [sp, #0x40]
00000000004ad43c	add	x29, sp, #0x40
00000000004ad440	mov	x20, x2
00000000004ad444	str	w1, [sp, #0xc]
00000000004ad448	add	x0, x0, #0x20
00000000004ad44c	add	x8, sp, #0xc
00000000004ad450	str	x8, [sp, #0x18]
00000000004ad454	adrp	x2, 461 ; 0x67a000
00000000004ad458	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004ad45c	add	x1, sp, #0xc
00000000004ad460	add	x3, sp, #0x18
00000000004ad464	add	x4, sp, #0x10
00000000004ad468	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIPKcNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000004ad46c	mov	x19, x0
00000000004ad470	ldr	x8, [x0, #0x30]
00000000004ad474	ldr	x9, [x0, #0x38]!
00000000004ad478	cmp	x8, x9
00000000004ad47c	b.eq	0x4ad48c
00000000004ad480	str	x20, [x8], #0x8
00000000004ad484	str	x8, [x19, #0x30]
00000000004ad488	b	0x4ad514
00000000004ad48c	add	x21, x19, #0x28
00000000004ad490	ldr	x9, [x21]
00000000004ad494	sub	x8, x8, x9
00000000004ad498	asr	x22, x8, #3
00000000004ad49c	add	x9, x22, #0x1
00000000004ad4a0	lsr	x10, x9, #61
00000000004ad4a4	cbnz	x10, 0x4ad528
00000000004ad4a8	asr	x10, x8, #2
00000000004ad4ac	cmp	x10, x9
00000000004ad4b0	csel	x9, x10, x9, hi
00000000004ad4b4	mov	x10, #0x7ffffffffffffff8
00000000004ad4b8	mov	x11, #0x1fffffffffffffff
00000000004ad4bc	cmp	x8, x10
00000000004ad4c0	csel	x1, x9, x11, lo
00000000004ad4c4	cbz	x1, 0x4ad4d0
00000000004ad4c8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPKcEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000004ad4cc	b	0x4ad4d4
00000000004ad4d0	mov	x0, #0x0
00000000004ad4d4	add	x9, x0, x22, lsl #3
00000000004ad4d8	add	x8, x0, x1, lsl #3
00000000004ad4dc	mov	x10, x9
00000000004ad4e0	str	x20, [x10], #0x8
00000000004ad4e4	ldp	x11, x0, [x19, #0x28]
00000000004ad4e8	cmp	x0, x11
00000000004ad4ec	b.eq	0x4ad504
00000000004ad4f0	ldr	x12, [x0, #-0x8]!
00000000004ad4f4	str	x12, [x9, #-0x8]!
00000000004ad4f8	cmp	x0, x11
00000000004ad4fc	b.ne	0x4ad4f0
00000000004ad500	ldr	x0, [x21]
00000000004ad504	stp	x9, x10, [x19, #0x28]
00000000004ad508	str	x8, [x19, #0x38]
00000000004ad50c	cbz	x0, 0x4ad514
00000000004ad510	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ad514	ldp	x29, x30, [sp, #0x40]
00000000004ad518	ldp	x20, x19, [sp, #0x30]
00000000004ad51c	ldp	x22, x21, [sp, #0x20]
00000000004ad520	add	sp, sp, #0x50
00000000004ad524	ret
00000000004ad528	mov	x0, x21
00000000004ad52c	bl	__ZNKSt3__16vectorIPKcNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `StringRegistry::GetString(int, int) const`

- **符号原名**：`__ZNK14StringRegistry9GetStringEii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000004ad590	mov	x10, x0
00000000004ad594	ldr	x11, [x10, #0x28]!
00000000004ad598	cbz	x11, 0x4ad5f8
00000000004ad59c	mov	x9, x10
00000000004ad5a0	ldr	w12, [x11, #0x20]
00000000004ad5a4	add	x13, x11, #0x8
00000000004ad5a8	cmp	w12, w1
00000000004ad5ac	csel	x12, x13, x11, lt
00000000004ad5b0	csel	x9, x9, x11, lt
00000000004ad5b4	ldr	x11, [x12]
00000000004ad5b8	cbnz	x11, 0x4ad5a0
00000000004ad5bc	cmp	x9, x10
00000000004ad5c0	b.eq	0x4ad5f8
00000000004ad5c4	ldr	w10, [x9, #0x20]
00000000004ad5c8	cmp	w10, w1
00000000004ad5cc	b.gt	0x4ad5f8
00000000004ad5d0	sub	w10, w2, #0x1
00000000004ad5d4	sxtw	x10, w10
00000000004ad5d8	ldp	x9, x11, [x9, #0x28]
00000000004ad5dc	sub	x11, x11, x9
00000000004ad5e0	cmp	x10, x11, asr #3
00000000004ad5e4	b.hs	0x4ad5f8
00000000004ad5e8	ldr	x1, [x9, x10, lsl #3]
00000000004ad5ec	ldr	x9, [x0]
00000000004ad5f0	ldr	x2, [x9, #0x30]
00000000004ad5f4	br	x2
00000000004ad5f8	stp	xzr, xzr, [x8]
00000000004ad5fc	str	xzr, [x8, #0x10]
00000000004ad600	ret
```

### `StringRegistry::GetString(int) const`

- **符号原名**：`__ZNK14StringRegistry9GetStringEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000004ad534	mov	x10, x0
00000000004ad538	ldr	x11, [x10, #0x10]!
00000000004ad53c	cbz	x11, 0x4ad574
00000000004ad540	mov	x9, x10
00000000004ad544	ldr	w12, [x11, #0x20]
00000000004ad548	add	x13, x11, #0x8
00000000004ad54c	cmp	w12, w1
00000000004ad550	csel	x12, x13, x11, lt
00000000004ad554	csel	x9, x9, x11, lt
00000000004ad558	ldr	x11, [x12]
00000000004ad55c	cbnz	x11, 0x4ad544
00000000004ad560	cmp	x9, x10
00000000004ad564	b.eq	0x4ad574
00000000004ad568	ldr	w10, [x9, #0x20]
00000000004ad56c	cmp	w10, w1
00000000004ad570	b.le	0x4ad580
00000000004ad574	stp	xzr, xzr, [x8]
00000000004ad578	str	xzr, [x8, #0x10]
00000000004ad57c	ret
00000000004ad580	ldr	x1, [x9, #0x28]
00000000004ad584	ldr	x9, [x0]
00000000004ad588	ldr	x2, [x9, #0x30]
00000000004ad58c	br	x2
```

### `StringRegistry::AddString(int, char const*)`

- **符号原名**：`__ZN14StringRegistry9AddStringEiPKc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000004ad3dc	sub	sp, sp, #0x40
00000000004ad3e0	stp	x20, x19, [sp, #0x20]
00000000004ad3e4	stp	x29, x30, [sp, #0x30]
00000000004ad3e8	add	x29, sp, #0x30
00000000004ad3ec	mov	x19, x2
00000000004ad3f0	str	w1, [sp, #0xc]
00000000004ad3f4	add	x0, x0, #0x8
00000000004ad3f8	add	x8, sp, #0xc
00000000004ad3fc	str	x8, [sp, #0x18]
00000000004ad400	adrp	x2, 461 ; 0x67a000
00000000004ad404	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004ad408	add	x1, sp, #0xc
00000000004ad40c	add	x3, sp, #0x18
00000000004ad410	add	x4, sp, #0x10
00000000004ad414	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004ad418	str	x19, [x0, #0x28]
00000000004ad41c	ldp	x29, x30, [sp, #0x30]
00000000004ad420	ldp	x20, x19, [sp, #0x20]
00000000004ad424	add	sp, sp, #0x40
00000000004ad428	ret
```

### `StringRegistry::~StringRegistry()`

- **符号原名**：`__ZN14StringRegistryD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000001a96d8	stp	x20, x19, [sp, #-0x20]!
00000000001a96dc	stp	x29, x30, [sp, #0x10]
00000000001a96e0	add	x29, sp, #0x10
00000000001a96e4	mov	x19, x0
00000000001a96e8	adrp	x8, 1283 ; 0x6ac000
00000000001a96ec	add	x8, x8, #0x8a8
00000000001a96f0	add	x8, x8, #0x10
00000000001a96f4	str	x8, [x0], #0x20
00000000001a96f8	ldr	x1, [x19, #0x28]
00000000001a96fc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIPKcNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000001a9700	add	x0, x19, #0x8
00000000001a9704	ldr	x1, [x19, #0x10]
00000000001a9708	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000001a970c	mov	x0, x19
00000000001a9710	ldp	x29, x30, [sp, #0x10]
00000000001a9714	ldp	x20, x19, [sp], #0x20
00000000001a9718	b	__ZN31StringResourceProviderInterfaceD2Ev
```

### `StringRegistry::~StringRegistry()`

- **符号原名**：`__ZN14StringRegistryD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000004ade14	stp	x20, x19, [sp, #-0x20]!
00000000004ade18	stp	x29, x30, [sp, #0x10]
00000000004ade1c	add	x29, sp, #0x10
00000000004ade20	mov	x19, x0
00000000004ade24	adrp	x8, 511 ; 0x6ac000
00000000004ade28	add	x8, x8, #0x8b8
00000000004ade2c	str	x8, [x0], #0x20
00000000004ade30	ldr	x1, [x19, #0x28]
00000000004ade34	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIPKcNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004ade38	add	x0, x19, #0x8
00000000004ade3c	ldr	x1, [x19, #0x10]
00000000004ade40	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004ade44	mov	x0, x19
00000000004ade48	bl	__ZN31StringResourceProviderInterfaceD2Ev
00000000004ade4c	ldp	x29, x30, [sp, #0x10]
00000000004ade50	ldp	x20, x19, [sp], #0x20
00000000004ade54	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `StringRegistry::~StringRegistry()`

- **符号原名**：`__ZN14StringRegistryD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000004addd4	stp	x20, x19, [sp, #-0x20]!
00000000004addd8	stp	x29, x30, [sp, #0x10]
00000000004adddc	add	x29, sp, #0x10
00000000004adde0	mov	x19, x0
00000000004adde4	adrp	x8, 511 ; 0x6ac000
00000000004adde8	add	x8, x8, #0x8b8
00000000004addec	str	x8, [x0], #0x20
00000000004addf0	ldr	x1, [x19, #0x28]
00000000004addf4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIPKcNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004addf8	add	x0, x19, #0x8
00000000004addfc	ldr	x1, [x19, #0x10]
00000000004ade00	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004ade04	mov	x0, x19
00000000004ade08	ldp	x29, x30, [sp, #0x10]
00000000004ade0c	ldp	x20, x19, [sp], #0x20
00000000004ade10	b	__ZN31StringResourceProviderInterfaceD2Ev
```

