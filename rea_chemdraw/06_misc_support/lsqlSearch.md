# 类反汇编规范：`lsqlSearch`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：15

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `lsqlSearch::~lsqlSearch()` | 17 | Medium |
| `lsqlSearch::IsOpen() const` | 8 | Medium |
| `lsqlSearch::Close()` | 62 | Complex |
| `lsqlSearch::~lsqlSearch()` | 1 | Trivial/Inline |
| `lsqlSearch::Open(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool)` | 44 | Complex |
| `lsqlSearch::GetUniqID()` | 98 | Complex |
| `lsqlSearch::AddOrUpdate(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, int, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, csGenericValue, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, csGenericValue>>> const&)` | 97 | Complex |
| `lsqlSearch::Delete(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, int)` | 95 | Complex |
| `lsqlSearch::Search(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, std::__1::vector<lsqlNonStructureHit, std::__1::allocator<lsqlNonStructureHit>>&, int, bool*)` | 106 | Complex |
| `lsqlSearch::Search(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, std::__1::vector<lsqlNonStructureHit, std::__1::allocator<lsqlNonStructureHit>>&, csTimeout*, bool*)` | 2 | Trivial/Inline |
| `lsqlSearch::getAllScreens(std::__1::map<int, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, csGenericValue, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, csGenericValue>>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, csGenericValue, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, csGenericValue>>>>>>&) const` | 4 | Trivial/Inline |
| `lsqlSearch::getScreens(int, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, csGenericValue, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, csGenericValue>>>&) const` | 4 | Trivial/Inline |
| `lsqlSearch::setScreens(int, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)` | 4 | Trivial/Inline |
| `lsqlSearch::getAllIDs(std::__1::vector<int, std::__1::allocator<int>>&) const` | 4 | Trivial/Inline |
| `lsqlSearch::clearScreens(int)` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `lsqlSearch::Search(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, std::__1::vector<lsqlNonStructureHit, std::__1::allocator<lsqlNonStructureHit>>&, int, bool*)`

- **符号原名**：`__ZN10lsqlSearch6SearchERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiRNS0_6vectorI19lsqlNonStructureHitNS4_ISA_EEEEiPb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：106 行

```asm
0000000000051220	sub	sp, sp, #0x70
0000000000051224	stp	x24, x23, [sp, #0x30]
0000000000051228	stp	x22, x21, [sp, #0x40]
000000000005122c	stp	x20, x19, [sp, #0x50]
0000000000051230	stp	x29, x30, [sp, #0x60]
0000000000051234	add	x29, sp, #0x60
0000000000051238	ldr	x1, [x0]
000000000005123c	cbz	x1, 0x5130c
0000000000051240	ldr	x8, [x1, #0x8]
0000000000051244	cbz	x8, 0x5130c
0000000000051248	mov	x20, x5
000000000005124c	mov	x19, x3
0000000000051250	mov	x21, x2
0000000000051254	mov	x22, x0
0000000000051258	add	x0, sp, #0x20
000000000005125c	mov	x2, x4
0000000000051260	bl	__ZN11sqlite3_cpp8deadlineC1ERKNS_8databaseEi
0000000000051264	ldp	x24, x8, [x19]
0000000000051268	cmp	x8, x24
000000000005126c	b.eq	0x51290
0000000000051270	sub	x23, x8, #0x20
0000000000051274	ldr	x1, [x23, #0x8]
0000000000051278	mov	x0, x23
000000000005127c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
0000000000051280	sub	x8, x23, #0x20
0000000000051284	cmp	x23, x24
0000000000051288	mov	x23, x8
000000000005128c	b.ne	0x51274
0000000000051290	str	x24, [x19, #0x8]
0000000000051294	ldr	x0, [x22]
0000000000051298	ldr	x8, [x0]
000000000005129c	ldr	x9, [x8, #0x98]
00000000000512a0	mov	x8, sp
00000000000512a4	mov	x1, x21
00000000000512a8	blr	x9
00000000000512ac	ldr	w8, [sp, #0x18]
00000000000512b0	cmp	w8, #0x1
00000000000512b4	b.lt	0x512c4
00000000000512b8	mov	x1, sp
00000000000512bc	mov	x0, x19
00000000000512c0	bl	__ZNSt3__16vectorI19lsqlNonStructureHitNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
00000000000512c4	cbz	x20, 0x512d0
00000000000512c8	ldrb	w8, [sp, #0x20]
00000000000512cc	strb	w8, [x20]
00000000000512d0	ldp	x9, x8, [x19]
00000000000512d4	sub	x8, x8, x9
00000000000512d8	lsr	x19, x8, #5
00000000000512dc	ldr	x1, [sp, #0x8]
00000000000512e0	mov	x0, sp
00000000000512e4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000000512e8	add	x0, sp, #0x20
00000000000512ec	bl	__ZN11sqlite3_cpp8deadlineD1Ev
00000000000512f0	mov	x0, x19
00000000000512f4	ldp	x29, x30, [sp, #0x60]
00000000000512f8	ldp	x20, x19, [sp, #0x50]
00000000000512fc	ldp	x22, x21, [sp, #0x40]
0000000000051300	ldp	x24, x23, [sp, #0x30]
0000000000051304	add	sp, sp, #0x70
0000000000051308	ret
000000000005130c	mov	w0, #0x18
0000000000051310	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000051314	mov	x19, x0
0000000000051318	adrp	x1, 2245 ; 0x916000
000000000005131c	add	x1, x1, #0x232 ; literal pool for: "database is not open"
0000000000051320	mov	x0, sp
0000000000051324	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000051328	mov	w21, #0x1
000000000005132c	mov	x1, sp
0000000000051330	mov	x0, x19
0000000000051334	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000051338	adrp	x8, 2389 ; 0x9a6000
000000000005133c	add	x8, x8, #0x3c0
0000000000051340	add	x8, x8, #0x10
0000000000051344	str	x8, [x19]
0000000000051348	str	wzr, [x19, #0x10]
000000000005134c	mov	w21, #0x0
0000000000051350	adrp	x1, 2389 ; 0x9a6000
0000000000051354	add	x1, x1, #0x3a8
0000000000051358	adrp	x2, -1 ; 0x50000
000000000005135c	add	x2, x2, #0xd64
0000000000051360	mov	x0, x19
0000000000051364	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000051368	brk	#0x1
000000000005136c	mov	x20, x0
0000000000051370	ldr	x1, [sp, #0x8]
0000000000051374	mov	x0, sp
0000000000051378	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000005137c	b	0x51384
0000000000051380	mov	x20, x0
0000000000051384	add	x0, sp, #0x20
0000000000051388	bl	__ZN11sqlite3_cpp8deadlineD1Ev
000000000005138c	b	0x513c0
0000000000051390	mov	x20, x0
0000000000051394	ldrsb	w8, [sp, #0x17]
0000000000051398	tbz	w8, #0x1f, 0x513ac
000000000005139c	ldr	x0, [sp]
00000000000513a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000513a4	tbnz	w21, #0x0, 0x513b8
00000000000513a8	b	0x513c0
00000000000513ac	cbnz	w21, 0x513b8
00000000000513b0	b	0x513c0
00000000000513b4	mov	x20, x0
00000000000513b8	mov	x0, x19
00000000000513bc	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000000513c0	mov	x0, x20
00000000000513c4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lsqlSearch::GetUniqID()`

- **符号原名**：`__ZN10lsqlSearch9GetUniqIDEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：98 行

```asm
0000000000050d68	sub	sp, sp, #0xa0
0000000000050d6c	stp	x22, x21, [sp, #0x70]
0000000000050d70	stp	x20, x19, [sp, #0x80]
0000000000050d74	stp	x29, x30, [sp, #0x90]
0000000000050d78	add	x29, sp, #0x90
0000000000050d7c	ldr	x1, [x0]
0000000000050d80	cbz	x1, 0x50e1c
0000000000050d84	ldr	x8, [x1, #0x8]
0000000000050d88	cbz	x8, 0x50e1c
0000000000050d8c	mov	x19, x0
0000000000050d90	sub	x0, x29, #0x30
0000000000050d94	mov	w2, #0x0
0000000000050d98	mov	w3, #0x0
0000000000050d9c	bl	__ZN11sqlite3_cpp11transactionC1ERKNS_8databaseEbb
0000000000050da0	ldr	x19, [x19]
0000000000050da4	adrp	x1, 2246 ; 0x916000
0000000000050da8	add	x1, x1, #0x247 ; literal pool for: "reactions"
0000000000050dac	add	x0, sp, #0x8
0000000000050db0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000050db4	add	x0, sp, #0x20
0000000000050db8	add	x2, sp, #0x8
0000000000050dbc	mov	x1, x19
0000000000050dc0	mov	w3, #-0x1
0000000000050dc4	bl	__ZN11sqlite3_cpp8sequenceC1ERNS_8databaseERKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEi
0000000000050dc8	ldrsb	w8, [sp, #0x1f]
0000000000050dcc	tbz	w8, #0x1f, 0x50dd8
0000000000050dd0	ldr	x0, [sp, #0x8]
0000000000050dd4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000050dd8	add	x0, sp, #0x20
0000000000050ddc	bl	__ZNK11sqlite3_cpp8sequence7getNextEv
0000000000050de0	mov	x19, x0
0000000000050de4	ldrsb	w8, [sp, #0x5f]
0000000000050de8	tbz	w8, #0x1f, 0x50df4
0000000000050dec	ldr	x0, [sp, #0x48]
0000000000050df0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000050df4	add	x0, sp, #0x20
0000000000050df8	bl	__ZN11sqlite3_cpp9statementD2Ev
0000000000050dfc	sub	x0, x29, #0x30
0000000000050e00	bl	__ZN11sqlite3_cpp11transactionD1Ev
0000000000050e04	mov	x0, x19
0000000000050e08	ldp	x29, x30, [sp, #0x90]
0000000000050e0c	ldp	x20, x19, [sp, #0x80]
0000000000050e10	ldp	x22, x21, [sp, #0x70]
0000000000050e14	add	sp, sp, #0xa0
0000000000050e18	ret
0000000000050e1c	mov	w0, #0x18
0000000000050e20	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000050e24	mov	x20, x0
0000000000050e28	adrp	x1, 2246 ; 0x916000
0000000000050e2c	add	x1, x1, #0x232 ; literal pool for: "database is not open"
0000000000050e30	add	x0, sp, #0x20
0000000000050e34	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000050e38	mov	w21, #0x1
0000000000050e3c	add	x1, sp, #0x20
0000000000050e40	mov	x0, x20
0000000000050e44	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000050e48	adrp	x8, 2390 ; 0x9a6000
0000000000050e4c	add	x8, x8, #0x3c0
0000000000050e50	add	x8, x8, #0x10
0000000000050e54	str	x8, [x20]
0000000000050e58	str	wzr, [x20, #0x10]
0000000000050e5c	mov	w21, #0x0
0000000000050e60	adrp	x1, 2390 ; 0x9a6000
0000000000050e64	add	x1, x1, #0x3a8
0000000000050e68	adrp	x2, 0 ; 0x50000
0000000000050e6c	add	x2, x2, #0xd64
0000000000050e70	mov	x0, x20
0000000000050e74	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000050e78	brk	#0x1
0000000000050e7c	mov	x19, x0
0000000000050e80	add	x0, sp, #0x20
0000000000050e84	bl	__ZN11sqlite3_cpp8sequenceD1Ev
0000000000050e88	b	0x50ea8
0000000000050e8c	mov	x19, x0
0000000000050e90	ldrsb	w8, [sp, #0x1f]
0000000000050e94	tbz	w8, #0x1f, 0x50ea8
0000000000050e98	ldr	x0, [sp, #0x8]
0000000000050e9c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000050ea0	b	0x50ea8
0000000000050ea4	mov	x19, x0
0000000000050ea8	sub	x0, x29, #0x30
0000000000050eac	bl	__ZN11sqlite3_cpp11transactionD1Ev
0000000000050eb0	b	0x50ee4
0000000000050eb4	mov	x19, x0
0000000000050eb8	ldrsb	w8, [sp, #0x37]
0000000000050ebc	tbz	w8, #0x1f, 0x50ed0
0000000000050ec0	ldr	x0, [sp, #0x20]
0000000000050ec4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000050ec8	tbnz	w21, #0x0, 0x50edc
0000000000050ecc	b	0x50ee4
0000000000050ed0	cbnz	w21, 0x50edc
0000000000050ed4	b	0x50ee4
0000000000050ed8	mov	x19, x0
0000000000050edc	mov	x0, x20
0000000000050ee0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000050ee4	mov	x0, x19
0000000000050ee8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
0000000000050eec	bl	___clang_call_terminate
```

### `lsqlSearch::AddOrUpdate(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, int, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, csGenericValue, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, csGenericValue>>> const&)`

- **符号原名**：`__ZN10lsqlSearch11AddOrUpdateENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiRKNS0_3mapIS6_14csGenericValueNS0_4lessIS6_EENS4_INS0_4pairIKS6_S8_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：97 行

```asm
0000000000050f20	sub	sp, sp, #0x60
0000000000050f24	stp	x22, x21, [sp, #0x30]
0000000000050f28	stp	x20, x19, [sp, #0x40]
0000000000050f2c	stp	x29, x30, [sp, #0x50]
0000000000050f30	add	x29, sp, #0x50
0000000000050f34	mov	x22, x1
0000000000050f38	ldr	x1, [x0]
0000000000050f3c	cbz	x1, 0x50fe0
0000000000050f40	ldr	x8, [x1, #0x8]
0000000000050f44	cbz	x8, 0x50fe0
0000000000050f48	mov	x19, x3
0000000000050f4c	mov	x20, x2
0000000000050f50	mov	x21, x0
0000000000050f54	add	x0, sp, #0x18
0000000000050f58	mov	w2, #0x0
0000000000050f5c	mov	w3, #0x0
0000000000050f60	bl	__ZN11sqlite3_cpp11transactionC1ERKNS_8databaseEbb
0000000000050f64	ldr	x21, [x21]
0000000000050f68	ldrsb	w8, [x22, #0x17]
0000000000050f6c	tbnz	w8, #0x1f, 0x50f84
0000000000050f70	ldr	q0, [x22]
0000000000050f74	str	q0, [sp]
0000000000050f78	ldr	x8, [x22, #0x10]
0000000000050f7c	str	x8, [sp, #0x10]
0000000000050f80	b	0x50f90
0000000000050f84	ldp	x1, x2, [x22]
0000000000050f88	mov	x0, sp
0000000000050f8c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000050f90	ldr	x8, [x21]
0000000000050f94	ldr	x8, [x8, #0xa8]
0000000000050f98	mov	x1, sp
0000000000050f9c	mov	x0, x21
0000000000050fa0	mov	x2, x20
0000000000050fa4	mov	x3, x19
0000000000050fa8	blr	x8
0000000000050fac	ldrsb	w8, [sp, #0x17]
0000000000050fb0	tbz	w8, #0x1f, 0x50fbc
0000000000050fb4	ldr	x0, [sp]
0000000000050fb8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000050fbc	add	x0, sp, #0x18
0000000000050fc0	bl	__ZN11sqlite3_cpp11transaction6commitEv
0000000000050fc4	add	x0, sp, #0x18
0000000000050fc8	bl	__ZN11sqlite3_cpp11transactionD1Ev
0000000000050fcc	ldp	x29, x30, [sp, #0x50]
0000000000050fd0	ldp	x20, x19, [sp, #0x40]
0000000000050fd4	ldp	x22, x21, [sp, #0x30]
0000000000050fd8	add	sp, sp, #0x60
0000000000050fdc	ret
0000000000050fe0	mov	w0, #0x18
0000000000050fe4	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000050fe8	mov	x19, x0
0000000000050fec	adrp	x1, 2246 ; 0x916000
0000000000050ff0	add	x1, x1, #0x232 ; literal pool for: "database is not open"
0000000000050ff4	add	x0, sp, #0x18
0000000000050ff8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000050ffc	mov	w21, #0x1
0000000000051000	add	x1, sp, #0x18
0000000000051004	mov	x0, x19
0000000000051008	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000005100c	adrp	x8, 2389 ; 0x9a6000
0000000000051010	add	x8, x8, #0x3c0
0000000000051014	add	x8, x8, #0x10
0000000000051018	str	x8, [x19]
000000000005101c	str	wzr, [x19, #0x10]
0000000000051020	mov	w21, #0x0
0000000000051024	adrp	x1, 2389 ; 0x9a6000
0000000000051028	add	x1, x1, #0x3a8
000000000005102c	adrp	x2, -1 ; 0x50000
0000000000051030	add	x2, x2, #0xd64
0000000000051034	mov	x0, x19
0000000000051038	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000005103c	brk	#0x1
0000000000051040	mov	x20, x0
0000000000051044	ldrsb	w8, [sp, #0x17]
0000000000051048	tbz	w8, #0x1f, 0x51090
000000000005104c	ldr	x0, [sp]
0000000000051050	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000051054	b	0x51090
0000000000051058	mov	x20, x0
000000000005105c	ldrsb	w8, [sp, #0x2f]
0000000000051060	tbz	w8, #0x1f, 0x51074
0000000000051064	ldr	x0, [sp, #0x18]
0000000000051068	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005106c	tbnz	w21, #0x0, 0x51080
0000000000051070	b	0x51098
0000000000051074	cbnz	w21, 0x51080
0000000000051078	b	0x51098
000000000005107c	mov	x20, x0
0000000000051080	mov	x0, x19
0000000000051084	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000051088	b	0x51098
000000000005108c	mov	x20, x0
0000000000051090	add	x0, sp, #0x18
0000000000051094	bl	__ZN11sqlite3_cpp11transactionD1Ev
0000000000051098	mov	x0, x20
000000000005109c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000000510a0	bl	___clang_call_terminate
```

### `lsqlSearch::Delete(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, int)`

- **符号原名**：`__ZN10lsqlSearch6DeleteENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：95 行

```asm
00000000000510a4	sub	sp, sp, #0x60
00000000000510a8	stp	x22, x21, [sp, #0x30]
00000000000510ac	stp	x20, x19, [sp, #0x40]
00000000000510b0	stp	x29, x30, [sp, #0x50]
00000000000510b4	add	x29, sp, #0x50
00000000000510b8	mov	x21, x1
00000000000510bc	ldr	x1, [x0]
00000000000510c0	cbz	x1, 0x5115c
00000000000510c4	ldr	x8, [x1, #0x8]
00000000000510c8	cbz	x8, 0x5115c
00000000000510cc	mov	x19, x2
00000000000510d0	mov	x20, x0
00000000000510d4	add	x0, sp, #0x18
00000000000510d8	mov	w2, #0x0
00000000000510dc	mov	w3, #0x0
00000000000510e0	bl	__ZN11sqlite3_cpp11transactionC1ERKNS_8databaseEbb
00000000000510e4	ldr	x20, [x20]
00000000000510e8	ldrsb	w8, [x21, #0x17]
00000000000510ec	tbnz	w8, #0x1f, 0x51104
00000000000510f0	ldr	q0, [x21]
00000000000510f4	str	q0, [sp]
00000000000510f8	ldr	x8, [x21, #0x10]
00000000000510fc	str	x8, [sp, #0x10]
0000000000051100	b	0x51110
0000000000051104	ldp	x1, x2, [x21]
0000000000051108	mov	x0, sp
000000000005110c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000051110	ldr	x8, [x20]
0000000000051114	ldr	x8, [x8, #0xb0]
0000000000051118	mov	x1, sp
000000000005111c	mov	x0, x20
0000000000051120	mov	x2, x19
0000000000051124	blr	x8
0000000000051128	ldrsb	w8, [sp, #0x17]
000000000005112c	tbz	w8, #0x1f, 0x51138
0000000000051130	ldr	x0, [sp]
0000000000051134	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000051138	add	x0, sp, #0x18
000000000005113c	bl	__ZN11sqlite3_cpp11transaction6commitEv
0000000000051140	add	x0, sp, #0x18
0000000000051144	bl	__ZN11sqlite3_cpp11transactionD1Ev
0000000000051148	ldp	x29, x30, [sp, #0x50]
000000000005114c	ldp	x20, x19, [sp, #0x40]
0000000000051150	ldp	x22, x21, [sp, #0x30]
0000000000051154	add	sp, sp, #0x60
0000000000051158	ret
000000000005115c	mov	w0, #0x18
0000000000051160	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000051164	mov	x19, x0
0000000000051168	adrp	x1, 2245 ; 0x916000
000000000005116c	add	x1, x1, #0x232 ; literal pool for: "database is not open"
0000000000051170	add	x0, sp, #0x18
0000000000051174	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000051178	mov	w21, #0x1
000000000005117c	add	x1, sp, #0x18
0000000000051180	mov	x0, x19
0000000000051184	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000051188	adrp	x8, 2389 ; 0x9a6000
000000000005118c	add	x8, x8, #0x3c0
0000000000051190	add	x8, x8, #0x10
0000000000051194	str	x8, [x19]
0000000000051198	str	wzr, [x19, #0x10]
000000000005119c	mov	w21, #0x0
00000000000511a0	adrp	x1, 2389 ; 0x9a6000
00000000000511a4	add	x1, x1, #0x3a8
00000000000511a8	adrp	x2, -1 ; 0x50000
00000000000511ac	add	x2, x2, #0xd64
00000000000511b0	mov	x0, x19
00000000000511b4	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000000511b8	brk	#0x1
00000000000511bc	mov	x20, x0
00000000000511c0	ldrsb	w8, [sp, #0x17]
00000000000511c4	tbz	w8, #0x1f, 0x5120c
00000000000511c8	ldr	x0, [sp]
00000000000511cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000511d0	b	0x5120c
00000000000511d4	mov	x20, x0
00000000000511d8	ldrsb	w8, [sp, #0x2f]
00000000000511dc	tbz	w8, #0x1f, 0x511f0
00000000000511e0	ldr	x0, [sp, #0x18]
00000000000511e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000511e8	tbnz	w21, #0x0, 0x511fc
00000000000511ec	b	0x51214
00000000000511f0	cbnz	w21, 0x511fc
00000000000511f4	b	0x51214
00000000000511f8	mov	x20, x0
00000000000511fc	mov	x0, x19
0000000000051200	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000051204	b	0x51214
0000000000051208	mov	x20, x0
000000000005120c	add	x0, sp, #0x18
0000000000051210	bl	__ZN11sqlite3_cpp11transactionD1Ev
0000000000051214	mov	x0, x20
0000000000051218	bl	0x888b00 ; symbol stub for: __Unwind_Resume
000000000005121c	bl	___clang_call_terminate
```

### `lsqlSearch::Close()`

- **符号原名**：`__ZN10lsqlSearch5CloseEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
0000000000050b70	sub	sp, sp, #0x50
0000000000050b74	stp	x22, x21, [sp, #0x20]
0000000000050b78	stp	x20, x19, [sp, #0x30]
0000000000050b7c	stp	x29, x30, [sp, #0x40]
0000000000050b80	add	x29, sp, #0x40
0000000000050b84	mov	x19, x0
0000000000050b88	ldr	x0, [x0]
0000000000050b8c	cbz	x0, 0x50bd0
0000000000050b90	ldr	x8, [x0, #0x8]
0000000000050b94	cbz	x8, 0x50bd0
0000000000050b98	ldr	x8, [x0]
0000000000050b9c	ldr	x8, [x8, #0x40]
0000000000050ba0	blr	x8
0000000000050ba4	ldp	x8, x9, [x19]
0000000000050ba8	stp	xzr, xzr, [x19]
0000000000050bac	add	x10, sp, #0x8
0000000000050bb0	add	x0, x10, #0x8
0000000000050bb4	stp	x8, x9, [sp, #0x8]
0000000000050bb8	bl	__ZN5boost6detail12shared_countD2Ev
0000000000050bbc	ldp	x29, x30, [sp, #0x40]
0000000000050bc0	ldp	x20, x19, [sp, #0x30]
0000000000050bc4	ldp	x22, x21, [sp, #0x20]
0000000000050bc8	add	sp, sp, #0x50
0000000000050bcc	ret
0000000000050bd0	mov	w0, #0x18
0000000000050bd4	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000050bd8	mov	x19, x0
0000000000050bdc	adrp	x1, 2246 ; 0x916000
0000000000050be0	add	x1, x1, #0x232 ; literal pool for: "database is not open"
0000000000050be4	add	x0, sp, #0x8
0000000000050be8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000050bec	mov	w21, #0x1
0000000000050bf0	add	x1, sp, #0x8
0000000000050bf4	mov	x0, x19
0000000000050bf8	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000050bfc	adrp	x8, 2390 ; 0x9a6000
0000000000050c00	add	x8, x8, #0x3c0
0000000000050c04	add	x8, x8, #0x10
0000000000050c08	str	x8, [x19]
0000000000050c0c	str	wzr, [x19, #0x10]
0000000000050c10	mov	w21, #0x0
0000000000050c14	adrp	x1, 2390 ; 0x9a6000
0000000000050c18	add	x1, x1, #0x3a8
0000000000050c1c	adrp	x2, 0 ; 0x50000
0000000000050c20	add	x2, x2, #0xd64
0000000000050c24	mov	x0, x19
0000000000050c28	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000050c2c	brk	#0x1
0000000000050c30	mov	x20, x0
0000000000050c34	ldrsb	w8, [sp, #0x1f]
0000000000050c38	tbz	w8, #0x1f, 0x50c4c
0000000000050c3c	ldr	x0, [sp, #0x8]
0000000000050c40	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000050c44	tbnz	w21, #0x0, 0x50c58
0000000000050c48	b	0x50c60
0000000000050c4c	cbnz	w21, 0x50c58
0000000000050c50	b	0x50c60
0000000000050c54	mov	x20, x0
0000000000050c58	mov	x0, x19
0000000000050c5c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000050c60	mov	x0, x20
0000000000050c64	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lsqlSearch::Open(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool)`

- **符号原名**：`__ZN10lsqlSearch4OpenERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
0000000000050c6c	stp	x24, x23, [sp, #-0x40]!
0000000000050c70	stp	x22, x21, [sp, #0x10]
0000000000050c74	stp	x20, x19, [sp, #0x20]
0000000000050c78	stp	x29, x30, [sp, #0x30]
0000000000050c7c	add	x29, sp, #0x30
0000000000050c80	mov	x19, x3
0000000000050c84	mov	x20, x2
0000000000050c88	mov	x21, x1
0000000000050c8c	mov	x22, x0
0000000000050c90	mov	w0, #0x108
0000000000050c94	bl	0x889298 ; symbol stub for: __Znwm
0000000000050c98	mov	x23, x0
0000000000050c9c	bl	__ZN11sqlite3_cpp8databaseC2Ev
0000000000050ca0	adrp	x8, 2420 ; 0x9c4000
0000000000050ca4	add	x8, x8, #0xf0
0000000000050ca8	add	x8, x8, #0x10
0000000000050cac	str	x8, [x23]
0000000000050cb0	stp	xzr, xzr, [x23, #0xe8]
0000000000050cb4	mov	x8, x23
0000000000050cb8	str	xzr, [x8, #0xe0]!
0000000000050cbc	str	x8, [x23, #0xd8]
0000000000050cc0	stp	xzr, xzr, [x23, #0xf8]
0000000000050cc4	mov	x0, x22
0000000000050cc8	mov	x1, x23
0000000000050ccc	bl	__ZN5boost10shared_ptrIN11sqlite3_cpp16reactionDatabaseEE5resetIS2_EEvPT_
0000000000050cd0	ldr	x0, [x22]
0000000000050cd4	ldrsb	w8, [x21, #0x17]
0000000000050cd8	ldr	x9, [x21]
0000000000050cdc	cmp	w8, #0x0
0000000000050ce0	csel	x1, x9, x21, lt
0000000000050ce4	ldr	x8, [x0]
0000000000050ce8	ldr	x4, [x8, #0x38]
0000000000050cec	mov	x2, x20
0000000000050cf0	mov	x3, x19
0000000000050cf4	ldp	x29, x30, [sp, #0x30]
0000000000050cf8	ldp	x20, x19, [sp, #0x20]
0000000000050cfc	ldp	x22, x21, [sp, #0x10]
0000000000050d00	ldp	x24, x23, [sp], #0x40
0000000000050d04	br	x4
0000000000050d08	mov	x19, x0
0000000000050d0c	mov	x0, x23
0000000000050d10	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000050d14	mov	x0, x19
0000000000050d18	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lsqlSearch::~lsqlSearch()`

- **符号原名**：`__ZN10lsqlSearchD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
0000000000050b0c	stp	x20, x19, [sp, #-0x20]!
0000000000050b10	stp	x29, x30, [sp, #0x10]
0000000000050b14	add	x29, sp, #0x10
0000000000050b18	mov	x19, x0
0000000000050b1c	ldr	x8, [x0]
0000000000050b20	cbz	x8, 0x50b34
0000000000050b24	ldr	x8, [x8, #0x8]
0000000000050b28	cbz	x8, 0x50b34
0000000000050b2c	mov	x0, x19
0000000000050b30	bl	__ZN10lsqlSearch5CloseEv
0000000000050b34	add	x0, x19, #0x8
0000000000050b38	bl	__ZN5boost6detail12shared_countD2Ev
0000000000050b3c	mov	x0, x19
0000000000050b40	ldp	x29, x30, [sp, #0x10]
0000000000050b44	ldp	x20, x19, [sp], #0x20
0000000000050b48	ret
0000000000050b4c	bl	___clang_call_terminate
```

### `lsqlSearch::IsOpen() const`

- **符号原名**：`__ZNK10lsqlSearch6IsOpenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
0000000000050b50	ldr	x8, [x0]
0000000000050b54	cbz	x8, 0x50b68
0000000000050b58	ldr	x8, [x8, #0x8]
0000000000050b5c	cmp	x8, #0x0
0000000000050b60	cset	w0, ne
0000000000050b64	ret
0000000000050b68	mov	w0, #0x0
0000000000050b6c	ret
```

