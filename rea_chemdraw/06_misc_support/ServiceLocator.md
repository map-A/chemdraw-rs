# 类反汇编规范：`ServiceLocator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ServiceLocator::ServiceLocator()` | 5 | Medium |
| `ServiceLocator::ServiceLocator()` | 5 | Medium |
| `ServiceLocator::GetServiceInternal(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 217 | Complex |
| `ServiceLocator::ServiceExists(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 11 | Medium |
| `ServiceLocator::ServiceData::~ServiceData()` | 21 | Medium |
| `ServiceLocator::GetLocator()` | 29 | Medium |
| `ServiceLocator::~ServiceLocator()` | 10 | Medium |
| `ServiceLocator::BindService(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::function<LocatableService* ()> const&)` | 131 | Complex |
| `ServiceLocator::BindServiceToInstance(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::shared_ptr<LocatableService>)` | 95 | Complex |
| `ServiceLocator::Shutdown()` | 13 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ServiceLocator::GetServiceInternal(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK14ServiceLocator18GetServiceInternalERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：217 行

```asm
000000000000403c	sub	sp, sp, #0xb0
0000000000004040	stp	x24, x23, [sp, #0x70]
0000000000004044	stp	x22, x21, [sp, #0x80]
0000000000004048	stp	x20, x19, [sp, #0x90]
000000000000404c	stp	x29, x30, [sp, #0xa0]
0000000000004050	add	x29, sp, #0xa0
0000000000004054	mov	x20, x1
0000000000004058	mov	x21, x0
000000000000405c	mov	x19, x8
0000000000004060	adrp	x8, 2464 ; 0x9a4000
0000000000004064	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000004068	ldr	x8, [x8]
000000000000406c	stur	x8, [x29, #-0x38]
0000000000004070	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ServiceLocator11ServiceDataEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE4findIS7_EENS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEERKT_
0000000000004074	add	x8, x21, #0x8
0000000000004078	cmp	x8, x0
000000000000407c	b.eq	0x4260
0000000000004080	mov	x0, x21
0000000000004084	mov	x1, x20
0000000000004088	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ServiceLocator11ServiceDataENS_4lessIS6_EENS4_INS_4pairIKS6_S8_EEEEE2atERSC_
000000000000408c	mov	x22, x0
0000000000004090	add	x23, sp, #0x30
0000000000004094	add	x0, sp, #0x30
0000000000004098	mov	x1, x22
000000000000409c	bl	__ZNSt3__110__function12__value_funcIFP16LocatableServicevEEC2B8ue170006ERKS5_
00000000000040a0	ldp	x8, x9, [x22, #0x20]
00000000000040a4	stp	x8, x9, [sp, #0x50]
00000000000040a8	cbz	x9, 0x40bc
00000000000040ac	add	x8, x9, #0x8
00000000000040b0	mov	w9, #0x1
00000000000040b4	ldadd	x9, x8, [x8]
00000000000040b8	ldr	x8, [sp, #0x50]
00000000000040bc	cbz	x8, 0x40dc
00000000000040c0	ldr	x9, [sp, #0x58]
00000000000040c4	stp	x8, x9, [x19]
00000000000040c8	cbz	x9, 0x4200
00000000000040cc	add	x8, x9, #0x8
00000000000040d0	mov	w9, #0x1
00000000000040d4	ldadd	x9, x8, [x8]
00000000000040d8	b	0x41d0
00000000000040dc	ldr	x0, [sp, #0x48]
00000000000040e0	cbz	x0, 0x42dc
00000000000040e4	add	x8, sp, #0x30
00000000000040e8	cmp	x0, x8
00000000000040ec	b.eq	0x4108
00000000000040f0	ldr	x8, [x0]
00000000000040f4	ldr	x8, [x8, #0x10]
00000000000040f8	blr	x8
00000000000040fc	str	x0, [sp, #0x28]
0000000000004100	cbnz	x0, 0x412c
0000000000004104	b	0x42e0
0000000000004108	add	x8, sp, #0x10
000000000000410c	str	x8, [sp, #0x28]
0000000000004110	ldr	x8, [sp, #0x30]
0000000000004114	ldr	x8, [x8, #0x18]
0000000000004118	add	x0, sp, #0x30
000000000000411c	add	x1, sp, #0x10
0000000000004120	blr	x8
0000000000004124	ldr	x0, [sp, #0x28]
0000000000004128	cbz	x0, 0x42e0
000000000000412c	ldr	x8, [x0]
0000000000004130	ldr	x8, [x8, #0x30]
0000000000004134	blr	x8
0000000000004138	mov	x1, x0
000000000000413c	mov	x0, x19
0000000000004140	bl	__ZNSt3__110shared_ptrI16LocatableServiceEC2B8ue170006IS1_vEEPT_
0000000000004144	add	x22, x23, #0x20
0000000000004148	mov	x0, x22
000000000000414c	mov	x1, x19
0000000000004150	bl	__ZNSt3__110shared_ptrI16LocatableServiceEaSB8ue170006ERKS2_
0000000000004154	str	x20, [sp, #0x8]
0000000000004158	adrp	x2, 2464 ; 0x9a4000
000000000000415c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000004160	add	x3, sp, #0x8
0000000000004164	mov	x4, sp
0000000000004168	mov	x0, x21
000000000000416c	mov	x1, x20
0000000000004170	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ServiceLocator11ServiceDataEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
0000000000004174	mov	x20, x0
0000000000004178	add	x0, x0, #0x38
000000000000417c	add	x1, sp, #0x30
0000000000004180	bl	__ZNSt3__18functionIFP16LocatableServicevEEaSERKS4_
0000000000004184	add	x0, x20, #0x58
0000000000004188	mov	x1, x22
000000000000418c	bl	__ZNSt3__110shared_ptrI16LocatableServiceEaSB8ue170006ERKS2_
0000000000004190	ldr	x0, [x19]
0000000000004194	ldr	x8, [x0]
0000000000004198	ldr	x8, [x8, #0x10]
000000000000419c	blr	x8
00000000000041a0	ldr	x0, [sp, #0x28]
00000000000041a4	add	x8, sp, #0x10
00000000000041a8	cmp	x0, x8
00000000000041ac	b.eq	0x41bc
00000000000041b0	cbz	x0, 0x41d0
00000000000041b4	mov	w8, #0x5
00000000000041b8	b	0x41c4
00000000000041bc	mov	w8, #0x4
00000000000041c0	add	x0, sp, #0x10
00000000000041c4	ldr	x9, [x0]
00000000000041c8	ldr	x8, [x9, x8, lsl #3]
00000000000041cc	blr	x8
00000000000041d0	ldr	x19, [sp, #0x58]
00000000000041d4	cbz	x19, 0x4200
00000000000041d8	add	x8, x19, #0x8
00000000000041dc	mov	x9, #-0x1
00000000000041e0	ldaddal	x9, x8, [x8]
00000000000041e4	cbnz	x8, 0x4200
00000000000041e8	ldr	x8, [x19]
00000000000041ec	ldr	x8, [x8, #0x10]
00000000000041f0	mov	x0, x19
00000000000041f4	blr	x8
00000000000041f8	mov	x0, x19
00000000000041fc	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000004200	ldr	x0, [sp, #0x48]
0000000000004204	add	x8, sp, #0x30
0000000000004208	cmp	x0, x8
000000000000420c	b.eq	0x421c
0000000000004210	cbz	x0, 0x4230
0000000000004214	mov	w8, #0x5
0000000000004218	b	0x4224
000000000000421c	mov	w8, #0x4
0000000000004220	add	x0, sp, #0x30
0000000000004224	ldr	x9, [x0]
0000000000004228	ldr	x8, [x9, x8, lsl #3]
000000000000422c	blr	x8
0000000000004230	ldur	x8, [x29, #-0x38]
0000000000004234	adrp	x9, 2464 ; 0x9a4000
0000000000004238	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000000423c	ldr	x9, [x9]
0000000000004240	cmp	x9, x8
0000000000004244	b.ne	0x42d8
0000000000004248	ldp	x29, x30, [sp, #0xa0]
000000000000424c	ldp	x20, x19, [sp, #0x90]
0000000000004250	ldp	x22, x21, [sp, #0x80]
0000000000004254	ldp	x24, x23, [sp, #0x70]
0000000000004258	add	sp, sp, #0xb0
000000000000425c	ret
0000000000004260	mov	w0, #0x10
0000000000004264	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000004268	mov	x19, x0
000000000000426c	adrp	x0, 2321 ; 0x915000
0000000000004270	add	x0, x0, #0x34a ; literal pool for: "Invalid service identifier \""
0000000000004274	add	x8, sp, #0x10
0000000000004278	mov	x1, x20
000000000000427c	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
0000000000004280	adrp	x1, 2321 ; 0x915000
0000000000004284	add	x1, x1, #0x2e4 ; literal pool for: "\""
0000000000004288	add	x0, sp, #0x10
000000000000428c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000004290	ldr	q0, [x0]
0000000000004294	ldr	x8, [x0, #0x10]
0000000000004298	str	x8, [sp, #0x40]
000000000000429c	str	q0, [sp, #0x30]
00000000000042a0	stp	xzr, xzr, [x0, #0x8]
00000000000042a4	str	xzr, [x0]
00000000000042a8	mov	w21, #0x1
00000000000042ac	add	x1, sp, #0x30
00000000000042b0	mov	x0, x19
00000000000042b4	bl	0x888c38 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000042b8	mov	w21, #0x0
00000000000042bc	adrp	x1, 2464 ; 0x9a4000
00000000000042c0	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000000042c4	adrp	x2, 2464 ; 0x9a4000
00000000000042c8	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000000042cc	mov	x0, x19
00000000000042d0	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000000042d4	b	0x42e4
00000000000042d8	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000000042dc	str	xzr, [sp, #0x28]
00000000000042e0	bl	__ZNSt3__125__throw_bad_function_callB8ue170006Ev
00000000000042e4	brk	#0x1
00000000000042e8	mov	x20, x0
00000000000042ec	ldrsb	w8, [sp, #0x47]
00000000000042f0	tbz	w8, #0x1f, 0x42fc
00000000000042f4	ldr	x0, [sp, #0x30]
00000000000042f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000042fc	ldrsb	w8, [sp, #0x27]
0000000000004300	tbz	w8, #0x1f, 0x4314
0000000000004304	ldr	x0, [sp, #0x10]
0000000000004308	bl	0x889280 ; symbol stub for: __ZdlPv
000000000000430c	tbnz	w21, #0x0, 0x4340
0000000000004310	b	0x4398
0000000000004314	cbnz	w21, 0x4340
0000000000004318	b	0x4398
000000000000431c	mov	x20, x0
0000000000004320	ldrsb	w8, [sp, #0x27]
0000000000004324	tbz	w8, #0x1f, 0x4340
0000000000004328	ldr	x0, [sp, #0x10]
000000000000432c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000004330	b	0x4340
0000000000004334	mov	x20, x0
0000000000004338	b	0x4390
000000000000433c	mov	x20, x0
0000000000004340	mov	x0, x19
0000000000004344	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000004348	b	0x4398
000000000000434c	mov	x20, x0
0000000000004350	mov	x0, x19
0000000000004354	bl	__ZNSt3__110shared_ptrI16LocatableServiceED2B8ue170006Ev
0000000000004358	b	0x4360
000000000000435c	mov	x20, x0
0000000000004360	ldr	x0, [sp, #0x28]
0000000000004364	add	x8, sp, #0x10
0000000000004368	cmp	x0, x8
000000000000436c	b.ne	0x437c
0000000000004370	mov	w8, #0x4
0000000000004374	add	x0, sp, #0x10
0000000000004378	b	0x4384
000000000000437c	cbz	x0, 0x4390
0000000000004380	mov	w8, #0x5
0000000000004384	ldr	x9, [x0]
0000000000004388	ldr	x8, [x9, x8, lsl #3]
000000000000438c	blr	x8
0000000000004390	add	x0, sp, #0x30
0000000000004394	bl	__ZN14ServiceLocator11ServiceDataD1Ev
0000000000004398	mov	x0, x20
000000000000439c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ServiceLocator::BindService(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::function<LocatableService* ()> const&)`

- **符号原名**：`__ZN14ServiceLocator11BindServiceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_8functionIFP16LocatableServicevEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：131 行

```asm
0000000000004560	sub	sp, sp, #0x90
0000000000004564	stp	x22, x21, [sp, #0x60]
0000000000004568	stp	x20, x19, [sp, #0x70]
000000000000456c	stp	x29, x30, [sp, #0x80]
0000000000004570	add	x29, sp, #0x80
0000000000004574	mov	x21, x2
0000000000004578	mov	x20, x1
000000000000457c	mov	x19, x0
0000000000004580	adrp	x8, 2464 ; 0x9a4000
0000000000004584	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000004588	ldr	x8, [x8]
000000000000458c	stur	x8, [x29, #-0x28]
0000000000004590	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ServiceLocator11ServiceDataEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE4findIS7_EENS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEERKT_
0000000000004594	add	x8, x19, #0x8
0000000000004598	cmp	x8, x0
000000000000459c	b.ne	0x4680
00000000000045a0	stp	xzr, xzr, [sp, #0x38]
00000000000045a4	str	xzr, [sp, #0x48]
00000000000045a8	add	x0, sp, #0x20
00000000000045ac	mov	x1, x21
00000000000045b0	bl	__ZNSt3__18functionIFP16LocatableServicevEEaSERKS4_
00000000000045b4	str	x20, [sp]
00000000000045b8	adrp	x2, 2464 ; 0x9a4000
00000000000045bc	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000045c0	mov	x3, sp
00000000000045c4	add	x4, sp, #0x18
00000000000045c8	mov	x0, x19
00000000000045cc	mov	x1, x20
00000000000045d0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ServiceLocator11ServiceDataEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000000045d4	mov	x19, x0
00000000000045d8	add	x0, x0, #0x38
00000000000045dc	add	x20, sp, #0x20
00000000000045e0	add	x1, sp, #0x20
00000000000045e4	bl	__ZNSt3__18functionIFP16LocatableServicevEEaSERKS4_
00000000000045e8	add	x0, x19, #0x58
00000000000045ec	add	x1, x20, #0x20
00000000000045f0	bl	__ZNSt3__110shared_ptrI16LocatableServiceEaSB8ue170006ERKS2_
00000000000045f4	ldr	x19, [sp, #0x48]
00000000000045f8	cbz	x19, 0x4624
00000000000045fc	add	x8, x19, #0x8
0000000000004600	mov	x9, #-0x1
0000000000004604	ldaddal	x9, x8, [x8]
0000000000004608	cbnz	x8, 0x4624
000000000000460c	ldr	x8, [x19]
0000000000004610	ldr	x8, [x8, #0x10]
0000000000004614	mov	x0, x19
0000000000004618	blr	x8
000000000000461c	mov	x0, x19
0000000000004620	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000004624	ldr	x0, [sp, #0x38]
0000000000004628	add	x8, sp, #0x20
000000000000462c	cmp	x0, x8
0000000000004630	b.eq	0x4640
0000000000004634	cbz	x0, 0x4654
0000000000004638	mov	w8, #0x5
000000000000463c	b	0x4648
0000000000004640	mov	w8, #0x4
0000000000004644	add	x0, sp, #0x20
0000000000004648	ldr	x9, [x0]
000000000000464c	ldr	x8, [x9, x8, lsl #3]
0000000000004650	blr	x8
0000000000004654	ldur	x8, [x29, #-0x28]
0000000000004658	adrp	x9, 2464 ; 0x9a4000
000000000000465c	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000004660	ldr	x9, [x9]
0000000000004664	cmp	x9, x8
0000000000004668	b.ne	0x46f8
000000000000466c	ldp	x29, x30, [sp, #0x80]
0000000000004670	ldp	x20, x19, [sp, #0x70]
0000000000004674	ldp	x22, x21, [sp, #0x60]
0000000000004678	add	sp, sp, #0x90
000000000000467c	ret
0000000000004680	mov	w0, #0x10
0000000000004684	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000004688	mov	x19, x0
000000000000468c	adrp	x0, 2321 ; 0x915000
0000000000004690	add	x0, x0, #0x367 ; literal pool for: "The service identifier \""
0000000000004694	mov	x8, sp
0000000000004698	mov	x1, x20
000000000000469c	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000000046a0	adrp	x1, 2321 ; 0x915000
00000000000046a4	add	x1, x1, #0x380 ; literal pool for: "\" already exists"
00000000000046a8	mov	x0, sp
00000000000046ac	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000000046b0	ldr	q0, [x0]
00000000000046b4	ldr	x8, [x0, #0x10]
00000000000046b8	str	x8, [sp, #0x30]
00000000000046bc	str	q0, [sp, #0x20]
00000000000046c0	stp	xzr, xzr, [x0, #0x8]
00000000000046c4	str	xzr, [x0]
00000000000046c8	mov	w21, #0x1
00000000000046cc	add	x1, sp, #0x20
00000000000046d0	mov	x0, x19
00000000000046d4	bl	0x888c38 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000046d8	mov	w21, #0x0
00000000000046dc	adrp	x1, 2464 ; 0x9a4000
00000000000046e0	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000000046e4	adrp	x2, 2464 ; 0x9a4000
00000000000046e8	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000000046ec	mov	x0, x19
00000000000046f0	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000000046f4	brk	#0x1
00000000000046f8	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000000046fc	mov	x20, x0
0000000000004700	ldrsb	w8, [sp, #0x37]
0000000000004704	tbz	w8, #0x1f, 0x4710
0000000000004708	ldr	x0, [sp, #0x20]
000000000000470c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000004710	ldrsb	w8, [sp, #0x17]
0000000000004714	tbz	w8, #0x1f, 0x4728
0000000000004718	ldr	x0, [sp]
000000000000471c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000004720	tbnz	w21, #0x0, 0x474c
0000000000004724	b	0x4764
0000000000004728	cbnz	w21, 0x474c
000000000000472c	b	0x4764
0000000000004730	mov	x20, x0
0000000000004734	ldrsb	w8, [sp, #0x17]
0000000000004738	tbz	w8, #0x1f, 0x474c
000000000000473c	ldr	x0, [sp]
0000000000004740	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000004744	b	0x474c
0000000000004748	mov	x20, x0
000000000000474c	mov	x0, x19
0000000000004750	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000004754	b	0x4764
0000000000004758	mov	x20, x0
000000000000475c	add	x0, sp, #0x20
0000000000004760	bl	__ZN14ServiceLocator11ServiceDataD1Ev
0000000000004764	mov	x0, x20
0000000000004768	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ServiceLocator::BindServiceToInstance(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::shared_ptr<LocatableService>)`

- **符号原名**：`__ZN14ServiceLocator21BindServiceToInstanceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS0_10shared_ptrI16LocatableServiceEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：95 行

```asm
0000000000004804	sub	sp, sp, #0x80
0000000000004808	stp	x22, x21, [sp, #0x50]
000000000000480c	stp	x20, x19, [sp, #0x60]
0000000000004810	stp	x29, x30, [sp, #0x70]
0000000000004814	add	x29, sp, #0x70
0000000000004818	mov	x22, x2
000000000000481c	mov	x20, x1
0000000000004820	mov	x21, x0
0000000000004824	adrp	x8, 2464 ; 0x9a4000
0000000000004828	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000000482c	ldr	x8, [x8]
0000000000004830	stur	x8, [x29, #-0x28]
0000000000004834	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ServiceLocator11ServiceDataEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE4findIS7_EENS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEERKT_
0000000000004838	add	x8, x21, #0x8
000000000000483c	cmp	x8, x0
0000000000004840	b.ne	0x4928
0000000000004844	stp	xzr, xzr, [sp, #0x30]
0000000000004848	str	xzr, [sp, #0x40]
000000000000484c	add	x8, sp, #0x18
0000000000004850	add	x19, x8, #0x20
0000000000004854	mov	x0, x19
0000000000004858	mov	x1, x22
000000000000485c	bl	__ZNSt3__110shared_ptrI16LocatableServiceEaSB8ue170006ERKS2_
0000000000004860	str	x20, [sp, #0x10]
0000000000004864	adrp	x2, 2464 ; 0x9a4000
0000000000004868	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000000486c	add	x3, sp, #0x10
0000000000004870	add	x4, sp, #0x8
0000000000004874	mov	x0, x21
0000000000004878	mov	x1, x20
000000000000487c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ServiceLocator11ServiceDataEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
0000000000004880	mov	x20, x0
0000000000004884	add	x0, x0, #0x38
0000000000004888	add	x1, sp, #0x18
000000000000488c	bl	__ZNSt3__18functionIFP16LocatableServicevEEaSERKS4_
0000000000004890	add	x0, x20, #0x58
0000000000004894	mov	x1, x19
0000000000004898	bl	__ZNSt3__110shared_ptrI16LocatableServiceEaSB8ue170006ERKS2_
000000000000489c	ldr	x19, [sp, #0x40]
00000000000048a0	cbz	x19, 0x48cc
00000000000048a4	add	x8, x19, #0x8
00000000000048a8	mov	x9, #-0x1
00000000000048ac	ldaddal	x9, x8, [x8]
00000000000048b0	cbnz	x8, 0x48cc
00000000000048b4	ldr	x8, [x19]
00000000000048b8	ldr	x8, [x8, #0x10]
00000000000048bc	mov	x0, x19
00000000000048c0	blr	x8
00000000000048c4	mov	x0, x19
00000000000048c8	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000000048cc	ldr	x0, [sp, #0x30]
00000000000048d0	add	x8, sp, #0x18
00000000000048d4	cmp	x0, x8
00000000000048d8	b.eq	0x48e8
00000000000048dc	cbz	x0, 0x48fc
00000000000048e0	mov	w8, #0x5
00000000000048e4	b	0x48f0
00000000000048e8	mov	w8, #0x4
00000000000048ec	add	x0, sp, #0x18
00000000000048f0	ldr	x9, [x0]
00000000000048f4	ldr	x8, [x9, x8, lsl #3]
00000000000048f8	blr	x8
00000000000048fc	ldur	x8, [x29, #-0x28]
0000000000004900	adrp	x9, 2464 ; 0x9a4000
0000000000004904	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000004908	ldr	x9, [x9]
000000000000490c	cmp	x9, x8
0000000000004910	b.ne	0x4958
0000000000004914	ldp	x29, x30, [sp, #0x70]
0000000000004918	ldp	x20, x19, [sp, #0x60]
000000000000491c	ldp	x22, x21, [sp, #0x50]
0000000000004920	add	sp, sp, #0x80
0000000000004924	ret
0000000000004928	mov	w0, #0x10
000000000000492c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000004930	mov	x19, x0
0000000000004934	adrp	x1, 2321 ; 0x915000
0000000000004938	add	x1, x1, #0x391 ; literal pool for: "The service identifier already exists"
000000000000493c	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000004940	adrp	x1, 2464 ; 0x9a4000
0000000000004944	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000004948	adrp	x2, 2464 ; 0x9a4000
000000000000494c	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000004950	mov	x0, x19
0000000000004954	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000004958	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
000000000000495c	mov	x20, x0
0000000000004960	mov	x0, x19
0000000000004964	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000004968	b	0x4978
000000000000496c	mov	x20, x0
0000000000004970	add	x0, sp, #0x18
0000000000004974	bl	__ZN14ServiceLocator11ServiceDataD1Ev
0000000000004978	mov	x0, x20
000000000000497c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ServiceLocator::GetLocator()`

- **符号原名**：`__ZN14ServiceLocator10GetLocatorEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
00000000000044c4	stp	x29, x30, [sp, #-0x10]!
00000000000044c8	mov	x29, sp
00000000000044cc	adrp	x8, 2533 ; 0x9e9000
00000000000044d0	add	x8, x8, #0x748
00000000000044d4	ldaprb	w8, [x8]
00000000000044d8	tbz	w8, #0x0, 0x44ec
00000000000044dc	adrp	x0, 2533 ; 0x9e9000
00000000000044e0	add	x0, x0, #0x730
00000000000044e4	ldp	x29, x30, [sp], #0x10
00000000000044e8	ret
00000000000044ec	adrp	x0, 2533 ; 0x9e9000
00000000000044f0	add	x0, x0, #0x748
00000000000044f4	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000000044f8	cbz	w0, 0x44dc
00000000000044fc	adrp	x1, 2533 ; 0x9e9000
0000000000004500	add	x1, x1, #0x730
0000000000004504	str	xzr, [x1, #0x10]
0000000000004508	mov	x8, x1
000000000000450c	str	xzr, [x8, #0x8]!
0000000000004510	str	x8, [x1]
0000000000004514	adrp	x0, 0 ; 0x4000
0000000000004518	add	x0, x0, #0x538
000000000000451c	adrp	x2, -4 ; 0x0
0000000000004520	add	x2, x2, #0x0
0000000000004524	bl	0x8892bc ; symbol stub for: ___cxa_atexit
0000000000004528	adrp	x0, 2533 ; 0x9e9000
000000000000452c	add	x0, x0, #0x748
0000000000004530	bl	0x88931c ; symbol stub for: ___cxa_guard_release
0000000000004534	b	0x44dc
```

### `ServiceLocator::ServiceData::~ServiceData()`

- **符号原名**：`__ZN14ServiceLocator11ServiceDataD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
0000000000004470	stp	x20, x19, [sp, #-0x20]!
0000000000004474	stp	x29, x30, [sp, #0x10]
0000000000004478	add	x29, sp, #0x10
000000000000447c	mov	x19, x0
0000000000004480	add	x0, x0, #0x20
0000000000004484	bl	__ZNSt3__110shared_ptrI16LocatableServiceED2B8ue170006Ev
0000000000004488	ldr	x0, [x19, #0x18]
000000000000448c	cmp	x0, x19
0000000000004490	b.eq	0x44a0
0000000000004494	cbz	x0, 0x44b4
0000000000004498	mov	w8, #0x5
000000000000449c	b	0x44a8
00000000000044a0	mov	w8, #0x4
00000000000044a4	mov	x0, x19
00000000000044a8	ldr	x9, [x0]
00000000000044ac	ldr	x8, [x9, x8, lsl #3]
00000000000044b0	blr	x8
00000000000044b4	mov	x0, x19
00000000000044b8	ldp	x29, x30, [sp, #0x10]
00000000000044bc	ldp	x20, x19, [sp], #0x20
00000000000044c0	ret
```

### `ServiceLocator::Shutdown()`

- **符号原名**：`__ZN14ServiceLocator8ShutdownEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
0000000000004980	stp	x20, x19, [sp, #-0x20]!
0000000000004984	stp	x29, x30, [sp, #0x10]
0000000000004988	add	x29, sp, #0x10
000000000000498c	mov	x19, x0
0000000000004990	mov	x20, x0
0000000000004994	ldr	x1, [x20, #0x8]!
0000000000004998	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ServiceLocator11ServiceDataEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
000000000000499c	str	x20, [x19]
00000000000049a0	str	xzr, [x19, #0x10]
00000000000049a4	str	xzr, [x20]
00000000000049a8	ldp	x29, x30, [sp, #0x10]
00000000000049ac	ldp	x20, x19, [sp], #0x20
00000000000049b0	ret
```

### `ServiceLocator::ServiceExists(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK14ServiceLocator13ServiceExistsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000000043a0	stp	x20, x19, [sp, #-0x20]!
00000000000043a4	stp	x29, x30, [sp, #0x10]
00000000000043a8	add	x29, sp, #0x10
00000000000043ac	mov	x19, x0
00000000000043b0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ServiceLocator11ServiceDataEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE4findIS7_EENS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEERKT_
00000000000043b4	add	x8, x19, #0x8
00000000000043b8	cmp	x8, x0
00000000000043bc	cset	w0, ne
00000000000043c0	ldp	x29, x30, [sp, #0x10]
00000000000043c4	ldp	x20, x19, [sp], #0x20
00000000000043c8	ret
```

### `ServiceLocator::~ServiceLocator()`

- **符号原名**：`__ZN14ServiceLocatorD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000004538	stp	x20, x19, [sp, #-0x20]!
000000000000453c	stp	x29, x30, [sp, #0x10]
0000000000004540	add	x29, sp, #0x10
0000000000004544	mov	x19, x0
0000000000004548	ldr	x1, [x0, #0x8]
000000000000454c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ServiceLocator11ServiceDataEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
0000000000004550	mov	x0, x19
0000000000004554	ldp	x29, x30, [sp, #0x10]
0000000000004558	ldp	x20, x19, [sp], #0x20
000000000000455c	ret
```

### `ServiceLocator::ServiceLocator()`

- **符号原名**：`__ZN14ServiceLocatorC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000004014	str	xzr, [x0, #0x10]
0000000000004018	mov	x8, x0
000000000000401c	str	xzr, [x8, #0x8]!
0000000000004020	str	x8, [x0]
0000000000004024	ret
```

### `ServiceLocator::ServiceLocator()`

- **符号原名**：`__ZN14ServiceLocatorC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000004028	str	xzr, [x0, #0x10]
000000000000402c	mov	x8, x0
0000000000004030	str	xzr, [x8, #0x8]!
0000000000004034	str	x8, [x0]
0000000000004038	ret
```

