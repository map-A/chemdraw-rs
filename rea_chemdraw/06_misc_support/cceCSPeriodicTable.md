# 类反汇编规范：`cceCSPeriodicTable`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceCSPeriodicTable::cceCSPeriodicTable()` | 7 | Medium |
| `cceCSPeriodicTable::cceCSPeriodicTable()` | 7 | Medium |
| `cceCSPeriodicTable::~cceCSPeriodicTable()` | 13 | Medium |
| `cceCSPeriodicTable::~cceCSPeriodicTable()` | 13 | Medium |
| `cceCSPeriodicTable::~cceCSPeriodicTable()` | 13 | Medium |
| `cceCSPeriodicTable::GetElement(int, int) const` | 157 | Complex |
| `cceCSPeriodicTable::operator[](int) const` | 4 | Trivial/Inline |
| `cceCSPeriodicTable::GetInstance()` | 36 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceCSPeriodicTable::GetElement(int, int) const`

- **符号原名**：`__ZNK18cceCSPeriodicTable10GetElementEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：157 行

```asm
0000000000541948	sub	sp, sp, #0x190
000000000054194c	stp	x28, x27, [sp, #0x140]
0000000000541950	stp	x24, x23, [sp, #0x150]
0000000000541954	stp	x22, x21, [sp, #0x160]
0000000000541958	stp	x20, x19, [sp, #0x170]
000000000054195c	stp	x29, x30, [sp, #0x180]
0000000000541960	add	x29, sp, #0x180
0000000000541964	mov	x20, x2
0000000000541968	mov	x21, x1
000000000054196c	mov	x22, x0
0000000000541970	mov	w24, w1
0000000000541974	mov	x8, x24
0000000000541978	bfi	x8, x20, #32, #32
000000000054197c	stur	x8, [x29, #-0x50]
0000000000541980	add	x19, x0, #0x8
0000000000541984	sub	x23, x29, #0x50
0000000000541988	sub	x1, x29, #0x50
000000000054198c	mov	x0, x19
0000000000541990	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEE12cceCSElementEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE4findIS3_EENS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEERKT_
0000000000541994	add	x8, x22, #0x10
0000000000541998	cmp	x8, x0
000000000054199c	b.ne	0x541a74
00000000005419a0	bl	__Z11csGetPTablev
00000000005419a4	cmp	w21, #0x1
00000000005419a8	b.lt	0x541ac4
00000000005419ac	ldp	x8, x9, [x0, #0x8]
00000000005419b0	sub	x9, x9, x8
00000000005419b4	lsr	x9, x9, #3
00000000005419b8	mov	w10, #0xaf8b
00000000005419bc	movk	w10, #0x8af8, lsl #16
00000000005419c0	mul	w9, w9, w10
00000000005419c4	cmp	w9, w21
00000000005419c8	b.le	0x541ac4
00000000005419cc	mov	w9, #0x118
00000000005419d0	madd	x9, x24, x9, x8
00000000005419d4	ldrsb	w9, [x9, #0x4f]
00000000005419d8	tbnz	w9, #0x1f, 0x541ab4
00000000005419dc	and	x8, x9, #0xff
00000000005419e0	cbz	x8, 0x541ac4
00000000005419e4	mov	w0, #0x118
00000000005419e8	bl	0x889298 ; symbol stub for: __Znwm
00000000005419ec	mov	x21, x0
00000000005419f0	bl	__Z11csGetPTablev
00000000005419f4	ldr	x8, [x0, #0x8]
00000000005419f8	mov	w9, #0x118
00000000005419fc	madd	x1, x24, x9, x8
0000000000541a00	mov	x0, x21
0000000000541a04	bl	__ZN2cs9csElementC2ERKS0_
0000000000541a08	sub	x8, x29, #0x50
0000000000541a0c	str	x8, [sp, #0x18]
0000000000541a10	adrp	x2, 1123 ; 0x9a4000
0000000000541a14	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000541a18	sub	x1, x29, #0x50
0000000000541a1c	add	x3, sp, #0x18
0000000000541a20	sub	x4, x29, #0x48
0000000000541a24	mov	x0, x19
0000000000541a28	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEE12cceCSElementEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSH_IJEEEEEENS2_INS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000541a2c	add	x0, x0, #0x28
0000000000541a30	mov	x1, x21
0000000000541a34	mov	w2, #0x1
0000000000541a38	bl	__ZN12cceCSElement4InitEPN2cs9csElementEb
0000000000541a3c	cbz	w20, 0x541a74
0000000000541a40	sub	x8, x29, #0x50
0000000000541a44	str	x8, [sp, #0x18]
0000000000541a48	adrp	x2, 1123 ; 0x9a4000
0000000000541a4c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000541a50	sub	x1, x29, #0x50
0000000000541a54	add	x3, sp, #0x18
0000000000541a58	sub	x4, x29, #0x48
0000000000541a5c	mov	x0, x19
0000000000541a60	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEE12cceCSElementEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSH_IJEEEEEENS2_INS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000541a64	ldr	x8, [x0, #0x28]!
0000000000541a68	ldr	x8, [x8, #0x28]
0000000000541a6c	and	w1, w20, #0xffff
0000000000541a70	blr	x8
0000000000541a74	str	x23, [sp, #0x18]
0000000000541a78	adrp	x2, 1123 ; 0x9a4000
0000000000541a7c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000541a80	sub	x1, x29, #0x50
0000000000541a84	add	x3, sp, #0x18
0000000000541a88	mov	x4, sp
0000000000541a8c	mov	x0, x19
0000000000541a90	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEE12cceCSElementEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSH_IJEEEEEENS2_INS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000541a94	add	x0, x0, #0x28
0000000000541a98	ldp	x29, x30, [sp, #0x180]
0000000000541a9c	ldp	x20, x19, [sp, #0x170]
0000000000541aa0	ldp	x22, x21, [sp, #0x160]
0000000000541aa4	ldp	x24, x23, [sp, #0x150]
0000000000541aa8	ldp	x28, x27, [sp, #0x140]
0000000000541aac	add	sp, sp, #0x190
0000000000541ab0	ret
0000000000541ab4	mov	w9, #0x118
0000000000541ab8	madd	x8, x24, x9, x8
0000000000541abc	ldr	x8, [x8, #0x40]
0000000000541ac0	cbnz	x8, 0x5419e4
0000000000541ac4	add	x19, sp, #0x18
0000000000541ac8	add	x0, sp, #0x18
0000000000541acc	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000541ad0	add	x0, x19, #0x10
0000000000541ad4	adrp	x1, 1005 ; 0x92e000
0000000000541ad8	add	x1, x1, #0x550 ; literal pool for: "Does not exist the element with atomicNum "
0000000000541adc	mov	w2, #0x2a
0000000000541ae0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000541ae4	mov	x1, x21
0000000000541ae8	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000541aec	adrp	x1, 984 ; 0x919000
0000000000541af0	add	x1, x1, #0xc5f ; literal pool for: "."
0000000000541af4	mov	w2, #0x1
0000000000541af8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000541afc	add	x8, sp, #0x18
0000000000541b00	add	x0, x8, #0x18
0000000000541b04	mov	x19, sp
0000000000541b08	mov	x8, sp
0000000000541b0c	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000541b10	mov	w0, #0x10
0000000000541b14	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000541b18	mov	x20, x0
0000000000541b1c	ldrsb	w8, [sp, #0x17]
0000000000541b20	ldr	x9, [sp]
0000000000541b24	cmp	w8, #0x0
0000000000541b28	csel	x1, x9, x19, lt
0000000000541b2c	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000541b30	adrp	x1, 1123 ; 0x9a4000
0000000000541b34	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000541b38	adrp	x2, 1123 ; 0x9a4000
0000000000541b3c	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000541b40	mov	x0, x20
0000000000541b44	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000541b48	brk	#0x1
0000000000541b4c	mov	x19, x0
0000000000541b50	b	0x541b60
0000000000541b54	mov	x19, x0
0000000000541b58	mov	x0, x20
0000000000541b5c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000541b60	ldrsb	w8, [sp, #0x17]
0000000000541b64	tbz	w8, #0x1f, 0x541bac
0000000000541b68	ldr	x0, [sp]
0000000000541b6c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000541b70	b	0x541bac
0000000000541b74	b	0x541ba8
0000000000541b78	mov	x19, x0
0000000000541b7c	str	xzr, [sp]
0000000000541b80	mov	x0, sp
0000000000541b84	mov	x1, x21
0000000000541b88	bl	__ZNKSt3__114default_deleteIN2cs9csElementEEclB8ue170006EPS2_
0000000000541b8c	b	0x541bb4
0000000000541b90	mov	x19, x0
0000000000541b94	mov	x0, x21
0000000000541b98	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000541b9c	b	0x541bb4
0000000000541ba0	mov	x19, x0
0000000000541ba4	b	0x541bb4
0000000000541ba8	mov	x19, x0
0000000000541bac	add	x0, sp, #0x18
0000000000541bb0	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000541bb4	mov	x0, x19
0000000000541bb8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceCSPeriodicTable::GetInstance()`

- **符号原名**：`__ZN18cceCSPeriodicTable11GetInstanceEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000006da4e0	stp	x20, x19, [sp, #-0x20]!
00000000006da4e4	stp	x29, x30, [sp, #0x10]
00000000006da4e8	add	x29, sp, #0x10
00000000006da4ec	adrp	x8, 714 ; 0x9a4000
00000000006da4f0	ldr	x8, [x8, #0x168] ; literal pool symbol address: __ZGVZN18cceCSPeriodicTable11GetInstanceEvE10g_instance
00000000006da4f4	ldaprb	w8, [x8]
00000000006da4f8	tbz	w8, #0x0, 0x6da510
00000000006da4fc	adrp	x0, 714 ; 0x9a4000
00000000006da500	ldr	x0, [x0, #0xa78] ; literal pool symbol address: __ZZN18cceCSPeriodicTable11GetInstanceEvE10g_instance
00000000006da504	ldp	x29, x30, [sp, #0x10]
00000000006da508	ldp	x20, x19, [sp], #0x20
00000000006da50c	ret
00000000006da510	adrp	x0, 714 ; 0x9a4000
00000000006da514	ldr	x0, [x0, #0x168] ; literal pool symbol address: __ZGVZN18cceCSPeriodicTable11GetInstanceEvE10g_instance
00000000006da518	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000006da51c	cbz	w0, 0x6da4fc
00000000006da520	adrp	x0, 714 ; 0x9a4000
00000000006da524	ldr	x0, [x0, #0xa78] ; literal pool symbol address: __ZZN18cceCSPeriodicTable11GetInstanceEvE10g_instance
00000000006da528	bl	__ZN18cceCSPeriodicTableC1Ev
00000000006da52c	adrp	x0, -409 ; 0x541000
00000000006da530	add	x0, x0, #0x8e0
00000000006da534	adrp	x1, 714 ; 0x9a4000
00000000006da538	ldr	x1, [x1, #0xa78] ; literal pool symbol address: __ZZN18cceCSPeriodicTable11GetInstanceEvE10g_instance
00000000006da53c	adrp	x2, -1754 ; 0x0
00000000006da540	add	x2, x2, #0x0
00000000006da544	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000006da548	adrp	x0, 714 ; 0x9a4000
00000000006da54c	ldr	x0, [x0, #0x168] ; literal pool symbol address: __ZGVZN18cceCSPeriodicTable11GetInstanceEvE10g_instance
00000000006da550	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000006da554	b	0x6da4fc
00000000006da558	mov	x19, x0
00000000006da55c	adrp	x0, 714 ; 0x9a4000
00000000006da560	ldr	x0, [x0, #0x168] ; literal pool symbol address: __ZGVZN18cceCSPeriodicTable11GetInstanceEvE10g_instance
00000000006da564	bl	0x889304 ; symbol stub for: ___cxa_guard_abort
00000000006da568	mov	x0, x19
00000000006da56c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceCSPeriodicTable::~cceCSPeriodicTable()`

- **符号原名**：`__ZN18cceCSPeriodicTableD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000005418ac	stp	x20, x19, [sp, #-0x20]!
00000000005418b0	stp	x29, x30, [sp, #0x10]
00000000005418b4	add	x29, sp, #0x10
00000000005418b8	mov	x19, x0
00000000005418bc	adrp	x8, 1162 ; 0x9cb000
00000000005418c0	add	x8, x8, #0x230
00000000005418c4	str	x8, [x0], #0x8
00000000005418c8	ldr	x1, [x19, #0x10]
00000000005418cc	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEE12cceCSElementEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000005418d0	mov	x0, x19
00000000005418d4	ldp	x29, x30, [sp, #0x10]
00000000005418d8	ldp	x20, x19, [sp], #0x20
00000000005418dc	ret
```

### `cceCSPeriodicTable::~cceCSPeriodicTable()`

- **符号原名**：`__ZN18cceCSPeriodicTableD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000005418e0	stp	x20, x19, [sp, #-0x20]!
00000000005418e4	stp	x29, x30, [sp, #0x10]
00000000005418e8	add	x29, sp, #0x10
00000000005418ec	mov	x19, x0
00000000005418f0	adrp	x8, 1162 ; 0x9cb000
00000000005418f4	add	x8, x8, #0x230
00000000005418f8	str	x8, [x0], #0x8
00000000005418fc	ldr	x1, [x19, #0x10]
0000000000541900	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEE12cceCSElementEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000541904	mov	x0, x19
0000000000541908	ldp	x29, x30, [sp, #0x10]
000000000054190c	ldp	x20, x19, [sp], #0x20
0000000000541910	ret
```

### `cceCSPeriodicTable::~cceCSPeriodicTable()`

- **符号原名**：`__ZN18cceCSPeriodicTableD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
0000000000541914	stp	x20, x19, [sp, #-0x20]!
0000000000541918	stp	x29, x30, [sp, #0x10]
000000000054191c	add	x29, sp, #0x10
0000000000541920	mov	x19, x0
0000000000541924	adrp	x8, 1162 ; 0x9cb000
0000000000541928	add	x8, x8, #0x230
000000000054192c	str	x8, [x0], #0x8
0000000000541930	ldr	x1, [x19, #0x10]
0000000000541934	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEE12cceCSElementEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000541938	mov	x0, x19
000000000054193c	ldp	x29, x30, [sp, #0x10]
0000000000541940	ldp	x20, x19, [sp], #0x20
0000000000541944	b	0x889280 ; symbol stub for: __ZdlPv
```

### `cceCSPeriodicTable::cceCSPeriodicTable()`

- **符号原名**：`__ZN18cceCSPeriodicTableC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000541874	mov	x8, x0
0000000000541878	str	xzr, [x8, #0x10]!
000000000054187c	str	xzr, [x0, #0x18]
0000000000541880	adrp	x9, 1162 ; 0x9cb000
0000000000541884	add	x9, x9, #0x230
0000000000541888	stp	x9, x8, [x0]
000000000054188c	ret
```

### `cceCSPeriodicTable::cceCSPeriodicTable()`

- **符号原名**：`__ZN18cceCSPeriodicTableC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000541890	mov	x8, x0
0000000000541894	str	xzr, [x8, #0x10]!
0000000000541898	str	xzr, [x0, #0x18]
000000000054189c	adrp	x9, 1162 ; 0x9cb000
00000000005418a0	add	x9, x9, #0x230
00000000005418a4	stp	x9, x8, [x0]
00000000005418a8	ret
```

