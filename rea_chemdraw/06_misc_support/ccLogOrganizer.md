# 类反汇编规范：`ccLogOrganizer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：20

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccLogOrganizer::ccLogOrganizer(bool)` | 10 | Medium |
| `ccLogOrganizer::ccLogOrganizer(bool)` | 10 | Medium |
| `ccLogOrganizer::IsEmpty() const` | 13 | Medium |
| `ccLogOrganizer::NumberMessages_Total(ccLogOrganizer::Levels) const` | 14 | Medium |
| `ccLogOrganizer::NumberMessages_Distinct(ccLogOrganizer::Levels) const` | 15 | Medium |
| `ccLogOrganizer::StartSection(bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 24 | Medium |
| `ccLogOrganizer::StartSummarySection()` | 42 | Complex |
| `ccLogOrganizer::WriteErrorCount()` | 205 | Complex |
| `ccLogOrganizer::MakeNote(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 67 | Complex |
| `ccLogOrganizer::MakeNote(ccErr const*, ccLogOrganizer::Levels*, ccErr const**)` | 180 | Complex |
| `ccLogOrganizer::ConcatenateLocations(std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)` | 43 | Complex |
| `ccLogOrganizer::DumpNonXml(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const` | 433 | Complex |
| `ccLogOrganizer::DumpXml(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 179 | Complex |
| `ccLogOrganizer::StartSectionHeader(ccXmlWriter&, int) const` | 159 | Complex |
| `ccLogOrganizer::DumpXmlSection_Unsorted(ccXmlWriter&, int) const` | 109 | Complex |
| `ccLogOrganizer::DumpXmlSection_Sorted(ccXmlWriter&, int) const` | 245 | Complex |
| `ccLogOrganizer::InsertSummary()` | 171 | Complex |
| `ccLogOrganizer::DumpToXmlOrText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool) const` | 76 | Complex |
| `ccLogOrganizer::~ccLogOrganizer()` | 22 | Medium |
| `ccLogOrganizer::~ccLogOrganizer()` | 23 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccLogOrganizer::DumpNonXml(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const`

- **符号原名**：`__ZNK14ccLogOrganizer10DumpNonXmlERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：433 行

```asm
00000000006d6340	sub	sp, sp, #0xe0
00000000006d6344	stp	x28, x27, [sp, #0x80]
00000000006d6348	stp	x26, x25, [sp, #0x90]
00000000006d634c	stp	x24, x23, [sp, #0xa0]
00000000006d6350	stp	x22, x21, [sp, #0xb0]
00000000006d6354	stp	x20, x19, [sp, #0xc0]
00000000006d6358	stp	x29, x30, [sp, #0xd0]
00000000006d635c	add	x29, sp, #0xd0
00000000006d6360	str	w2, [sp, #0x24]
00000000006d6364	ldp	x8, x9, [x0, #0x8]
00000000006d6368	cmp	x8, x9
00000000006d636c	b.eq	0x6d694c
00000000006d6370	mov	x20, x1
00000000006d6374	mov	x19, x0
00000000006d6378	ldp	x10, x11, [x8, #0x70]
00000000006d637c	cmp	x10, x11
00000000006d6380	b.ne	0x6d6394
00000000006d6384	add	x8, x8, #0x88
00000000006d6388	cmp	x8, x9
00000000006d638c	b.ne	0x6d6378
00000000006d6390	b	0x6d694c
00000000006d6394	ldr	x8, [x20]
00000000006d6398	ldur	x8, [x8, #-0x18]
00000000006d639c	add	x0, x20, x8
00000000006d63a0	add	x8, sp, #0x60
00000000006d63a4	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006d63a8	adrp	x1, 718 ; 0x9a4000
00000000006d63ac	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006d63b0	add	x0, sp, #0x60
00000000006d63b4	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006d63b8	ldr	x8, [x0]
00000000006d63bc	ldr	x8, [x8, #0x38]
00000000006d63c0	mov	w1, #0xa
00000000006d63c4	blr	x8
00000000006d63c8	mov	x22, x0
00000000006d63cc	add	x0, sp, #0x60
00000000006d63d0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006d63d4	mov	x0, x20
00000000006d63d8	mov	x1, x22
00000000006d63dc	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006d63e0	mov	x0, x20
00000000006d63e4	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006d63e8	adrp	x1, 615 ; 0x93d000
00000000006d63ec	add	x1, x1, #0x3c ; literal pool for: "The following log messages were encountered:"
00000000006d63f0	mov	x0, x20
00000000006d63f4	mov	w2, #0x2c
00000000006d63f8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d63fc	mov	x22, x0
00000000006d6400	ldr	x8, [x0]
00000000006d6404	ldur	x8, [x8, #-0x18]
00000000006d6408	add	x0, x0, x8
00000000006d640c	add	x8, sp, #0x60
00000000006d6410	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006d6414	adrp	x1, 718 ; 0x9a4000
00000000006d6418	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006d641c	add	x0, sp, #0x60
00000000006d6420	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006d6424	ldr	x8, [x0]
00000000006d6428	ldr	x8, [x8, #0x38]
00000000006d642c	mov	w1, #0xa
00000000006d6430	blr	x8
00000000006d6434	mov	x23, x0
00000000006d6438	add	x0, sp, #0x60
00000000006d643c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006d6440	mov	x0, x22
00000000006d6444	mov	x1, x23
00000000006d6448	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006d644c	mov	x0, x22
00000000006d6450	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006d6454	adrp	x1, 615 ; 0x93d000
00000000006d6458	add	x1, x1, #0x69 ; literal pool for: "       #Times"
00000000006d645c	mov	x0, x20
00000000006d6460	mov	w2, #0xd
00000000006d6464	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d6468	mov	x22, x0
00000000006d646c	ldr	x8, [x0]
00000000006d6470	ldur	x8, [x8, #-0x18]
00000000006d6474	add	x0, x0, x8
00000000006d6478	add	x8, sp, #0x60
00000000006d647c	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006d6480	adrp	x1, 718 ; 0x9a4000
00000000006d6484	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006d6488	add	x0, sp, #0x60
00000000006d648c	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006d6490	ldr	x8, [x0]
00000000006d6494	ldr	x8, [x8, #0x38]
00000000006d6498	mov	w1, #0xa
00000000006d649c	blr	x8
00000000006d64a0	mov	x23, x0
00000000006d64a4	add	x0, sp, #0x60
00000000006d64a8	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006d64ac	mov	x0, x22
00000000006d64b0	mov	x1, x23
00000000006d64b4	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006d64b8	mov	x0, x22
00000000006d64bc	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006d64c0	ldp	x27, x8, [x19, #0x8]
00000000006d64c4	cmp	x27, x8
00000000006d64c8	b.eq	0x6d694c
00000000006d64cc	adrp	x23, 718 ; 0x9a4000
00000000006d64d0	ldr	x23, [x23, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006d64d4	add	x25, sp, #0x48
00000000006d64d8	adrp	x28, 576 ; 0x916000
00000000006d64dc	add	x28, x28, #0x19d ; literal pool for: ": "
00000000006d64e0	str	x19, [sp, #0x8]
00000000006d64e4	ldr	x9, [x19, #0x8]
00000000006d64e8	sub	x8, x8, x9
00000000006d64ec	asr	x8, x8, #3
00000000006d64f0	mov	x9, #-0xf0f0f0f0f0f0f10
00000000006d64f4	movk	x9, #0xf0f1
00000000006d64f8	mul	x8, x8, x9
00000000006d64fc	cmp	x8, #0x2
00000000006d6500	b.lo	0x6d65d4
00000000006d6504	mov	x0, x20
00000000006d6508	adrp	x1, 615 ; 0x93d000
00000000006d650c	add	x1, x1, #0x77 ; literal pool for: "Start section"
00000000006d6510	mov	w2, #0xd
00000000006d6514	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d6518	ldrsb	w8, [x27, #0x17]
00000000006d651c	tbnz	w8, #0x1f, 0x6d652c
00000000006d6520	and	x8, x8, #0xff
00000000006d6524	cbnz	x8, 0x6d6534
00000000006d6528	b	0x6d6584
00000000006d652c	ldr	x8, [x27, #0x8]
00000000006d6530	cbz	x8, 0x6d6584
00000000006d6534	mov	x0, x20
00000000006d6538	adrp	x1, 615 ; 0x93d000
00000000006d653c	add	x1, x1, #0x85 ; literal pool for: " '"
00000000006d6540	mov	w2, #0x2
00000000006d6544	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d6548	mov	x22, x0
00000000006d654c	ldrsb	w8, [x27, #0x17]
00000000006d6550	mov	x24, x27
00000000006d6554	tbz	w8, #0x1f, 0x6d655c
00000000006d6558	ldr	x24, [x27]
00000000006d655c	mov	x0, x24
00000000006d6560	bl	0x889ba4 ; symbol stub for: _strlen
00000000006d6564	mov	x2, x0
00000000006d6568	mov	x0, x22
00000000006d656c	mov	x1, x24
00000000006d6570	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d6574	adrp	x1, 575 ; 0x915000
00000000006d6578	add	x1, x1, #0x4b1 ; literal pool for: "'"
00000000006d657c	mov	w2, #0x1
00000000006d6580	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d6584	ldr	x8, [x20]
00000000006d6588	ldur	x8, [x8, #-0x18]
00000000006d658c	add	x0, x20, x8
00000000006d6590	add	x8, sp, #0x60
00000000006d6594	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006d6598	add	x0, sp, #0x60
00000000006d659c	mov	x1, x23
00000000006d65a0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006d65a4	ldr	x8, [x0]
00000000006d65a8	ldr	x8, [x8, #0x38]
00000000006d65ac	mov	w1, #0xa
00000000006d65b0	blr	x8
00000000006d65b4	mov	x21, x0
00000000006d65b8	add	x0, sp, #0x60
00000000006d65bc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006d65c0	mov	x0, x20
00000000006d65c4	mov	x1, x21
00000000006d65c8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006d65cc	mov	x0, x20
00000000006d65d0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006d65d4	mov	w8, #0x2
00000000006d65d8	mov	x9, x8
00000000006d65dc	mov	w8, #0x18
00000000006d65e0	str	x9, [sp, #0x10]
00000000006d65e4	madd	x8, x9, x8, x27
00000000006d65e8	ldr	x19, [x8, #0x28]
00000000006d65ec	add	x8, x8, #0x30
00000000006d65f0	str	x8, [sp, #0x28]
00000000006d65f4	cmp	x19, x8
00000000006d65f8	b.eq	0x6d692c
00000000006d65fc	ldr	x11, [sp, #0x10]
00000000006d6600	cmp	x11, #0x1
00000000006d6604	adrp	x8, 615 ; 0x93d000
00000000006d6608	add	x8, x8, #0x15a ; literal pool for: "Error"
00000000006d660c	adrp	x9, 589 ; 0x923000
00000000006d6610	add	x9, x9, #0xbc9 ; literal pool for: "Warning"
00000000006d6614	csel	x8, x9, x8, eq
00000000006d6618	adrp	x9, 615 ; 0x93d000
00000000006d661c	add	x9, x9, #0x165 ; literal pool for: "Err "
00000000006d6620	adrp	x10, 615 ; 0x93d000
00000000006d6624	add	x10, x10, #0x160 ; literal pool for: "Warn"
00000000006d6628	csel	x9, x10, x9, eq
00000000006d662c	cmp	x11, #0x0
00000000006d6630	adrp	x10, 615 ; 0x93d000
00000000006d6634	add	x10, x10, #0x155 ; literal pool for: "Note"
00000000006d6638	csel	x24, x10, x8, eq
00000000006d663c	csel	x8, x10, x9, eq
00000000006d6640	str	x8, [sp, #0x18]
00000000006d6644	ldr	w8, [sp, #0x24]
00000000006d6648	tbz	w8, #0x0, 0x6d666c
00000000006d664c	ldrsb	w8, [x19, #0x37]
00000000006d6650	tbnz	w8, #0x1f, 0x6d679c
00000000006d6654	add	x8, x19, #0x20
00000000006d6658	ldr	q0, [x8]
00000000006d665c	str	q0, [sp, #0x60]
00000000006d6660	ldr	x8, [x8, #0x10]
00000000006d6664	str	x8, [sp, #0x70]
00000000006d6668	b	0x6d67a8
00000000006d666c	ldr	x26, [x19, #0x38]
00000000006d6670	ldr	x8, [x19, #0x40]
00000000006d6674	cmp	x26, x8
00000000006d6678	b.eq	0x6d68f0
00000000006d667c	ldrsw	x8, [x26]
00000000006d6680	ldr	x9, [x27, #0x70]
00000000006d6684	mov	w10, #0x30
00000000006d6688	smaddl	x21, w8, w10, x9
00000000006d668c	add	x0, x21, #0x18
00000000006d6690	add	x8, sp, #0x60
00000000006d6694	bl	__ZN14ccLogOrganizer20ConcatenateLocationsERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE
00000000006d6698	add	x0, sp, #0x48
00000000006d669c	mov	x1, x24
00000000006d66a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d66a4	ldrb	w8, [sp, #0x5f]
00000000006d66a8	sxtb	w9, w8
00000000006d66ac	ldp	x10, x11, [sp, #0x48]
00000000006d66b0	cmp	w9, #0x0
00000000006d66b4	csel	x1, x10, x25, lt
00000000006d66b8	csel	x2, x11, x8, lt
00000000006d66bc	mov	x0, x20
00000000006d66c0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d66c4	mov	w8, #0x20
00000000006d66c8	strb	w8, [sp, #0x30]
00000000006d66cc	add	x1, sp, #0x30
00000000006d66d0	mov	w2, #0x1
00000000006d66d4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d66d8	ldrb	w8, [sp, #0x77]
00000000006d66dc	sxtb	w9, w8
00000000006d66e0	ldp	x10, x11, [sp, #0x60]
00000000006d66e4	cmp	w9, #0x0
00000000006d66e8	add	x9, sp, #0x60
00000000006d66ec	csel	x1, x10, x9, lt
00000000006d66f0	csel	x2, x11, x8, lt
00000000006d66f4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d66f8	mov	x1, x28
00000000006d66fc	mov	w2, #0x2
00000000006d6700	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d6704	ldrb	w8, [x21, #0x17]
00000000006d6708	sxtb	w9, w8
00000000006d670c	ldp	x10, x11, [x21]
00000000006d6710	cmp	w9, #0x0
00000000006d6714	csel	x1, x10, x21, lt
00000000006d6718	csel	x2, x11, x8, lt
00000000006d671c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d6720	mov	x22, x0
00000000006d6724	ldr	x8, [x0]
; ... (truncated 183 instructions)
```

### `ccLogOrganizer::DumpXmlSection_Sorted(ccXmlWriter&, int) const`

- **符号原名**：`__ZNK14ccLogOrganizer21DumpXmlSection_SortedER11ccXmlWriteri`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：245 行

```asm
00000000006d7170	sub	sp, sp, #0x110
00000000006d7174	stp	x28, x27, [sp, #0xb0]
00000000006d7178	stp	x26, x25, [sp, #0xc0]
00000000006d717c	stp	x24, x23, [sp, #0xd0]
00000000006d7180	stp	x22, x21, [sp, #0xe0]
00000000006d7184	stp	x20, x19, [sp, #0xf0]
00000000006d7188	stp	x29, x30, [sp, #0x100]
00000000006d718c	add	x29, sp, #0x100
00000000006d7190	mov	x19, x1
00000000006d7194	sxtw	x10, w2
00000000006d7198	ldr	x8, [x0, #0x8]
00000000006d719c	mov	w9, #0x88
00000000006d71a0	stp	x8, x10, [sp]
00000000006d71a4	smaddl	x8, w2, w9, x8
00000000006d71a8	add	x27, x8, #0x70
00000000006d71ac	mov	w8, #0x2
00000000006d71b0	adrp	x21, 614 ; 0x93d000
00000000006d71b4	add	x21, x21, #0xbe ; literal pool for: "Msg"
00000000006d71b8	mov	w26, #0x30
00000000006d71bc	add	x25, sp, #0x28
00000000006d71c0	mov	w28, #0x203a
00000000006d71c4	mov	x20, x8
00000000006d71c8	subs	x8, x8, #0x1
00000000006d71cc	str	x8, [sp, #0x18]
00000000006d71d0	adrp	x8, 614 ; 0x93d000
00000000006d71d4	add	x8, x8, #0x15a ; literal pool for: "Error"
00000000006d71d8	adrp	x9, 588 ; 0x923000
00000000006d71dc	add	x9, x9, #0xbc9 ; literal pool for: "Warning"
00000000006d71e0	csel	x8, x9, x8, eq
00000000006d71e4	cmp	x20, #0x0
00000000006d71e8	adrp	x9, 614 ; 0x93d000
00000000006d71ec	add	x9, x9, #0x155 ; literal pool for: "Note"
00000000006d71f0	csel	x1, x9, x8, eq
00000000006d71f4	sub	x0, x29, #0x78
00000000006d71f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d71fc	sub	x1, x29, #0x78
00000000006d7200	mov	x0, x19
00000000006d7204	mov	w2, #0x0
00000000006d7208	bl	__ZN11ccXmlWriter12StartSectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
00000000006d720c	ldp	x9, x8, [sp]
00000000006d7210	mov	w10, #0x88
00000000006d7214	smaddl	x8, w8, w10, x9
00000000006d7218	mov	w9, #0x18
00000000006d721c	str	x20, [sp, #0x10]
00000000006d7220	madd	x8, x20, x9, x8
00000000006d7224	ldr	x20, [x8, #0x28]
00000000006d7228	add	x8, x8, #0x30
00000000006d722c	str	x8, [sp, #0x20]
00000000006d7230	cmp	x20, x8
00000000006d7234	b.eq	0x6d745c
00000000006d7238	add	x0, sp, #0x70
00000000006d723c	mov	x1, x21
00000000006d7240	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d7244	add	x1, sp, #0x70
00000000006d7248	mov	x0, x19
00000000006d724c	mov	w2, #0x1
00000000006d7250	bl	__ZN11ccXmlWriter12StartSectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
00000000006d7254	ldrsb	w8, [sp, #0x87]
00000000006d7258	tbz	w8, #0x1f, 0x6d7264
00000000006d725c	ldr	x0, [sp, #0x70]
00000000006d7260	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d7264	add	x1, x20, #0x20
00000000006d7268	mov	x0, x19
00000000006d726c	bl	__ZN11ccXmlWriter8SendLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006d7270	ldrb	w8, [x19, #0x8]
00000000006d7274	cbz	w8, 0x6d7294
00000000006d7278	ldr	x0, [x19]
00000000006d727c	mov	w8, #0x3e
00000000006d7280	strb	w8, [sp, #0x70]
00000000006d7284	add	x1, sp, #0x70
00000000006d7288	mov	w2, #0x1
00000000006d728c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d7290	strb	wzr, [x19, #0x8]
00000000006d7294	ldr	x24, [x20, #0x38]
00000000006d7298	ldr	x8, [x20, #0x40]
00000000006d729c	cmp	x24, x8
00000000006d72a0	b.eq	0x6d73f0
00000000006d72a4	ldrsw	x22, [x24]
00000000006d72a8	ldr	x23, [x27]
00000000006d72ac	smaddl	x21, w22, w26, x23
00000000006d72b0	ldrsb	w8, [x21, #0x17]
00000000006d72b4	tbnz	w8, #0x1f, 0x6d72cc
00000000006d72b8	ldr	q0, [x21]
00000000006d72bc	ldr	x8, [x21, #0x10]
00000000006d72c0	str	x8, [sp, #0x80]
00000000006d72c4	str	q0, [sp, #0x70]
00000000006d72c8	b	0x6d72d8
00000000006d72cc	ldp	x1, x2, [x21]
00000000006d72d0	add	x0, sp, #0x70
00000000006d72d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000006d72d8	add	x0, sp, #0x70
00000000006d72dc	bl	__ZL17SanitizeErrorLineRNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000006d72e0	smaddl	x8, w22, w26, x23
00000000006d72e4	add	x0, x8, #0x18
00000000006d72e8	add	x8, sp, #0x58
00000000006d72ec	bl	__ZN14ccLogOrganizer20ConcatenateLocationsERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE
00000000006d72f0	ldrb	w8, [sp, #0x6f]
00000000006d72f4	sxtb	w9, w8
00000000006d72f8	ldr	x10, [sp, #0x60]
00000000006d72fc	cmp	w9, #0x0
00000000006d7300	csel	x22, x10, x8, lt
00000000006d7304	cbz	x22, 0x6d73bc
00000000006d7308	add	x1, x22, #0x2
00000000006d730c	add	x0, sp, #0x28
00000000006d7310	sub	x2, x29, #0x60
00000000006d7314	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000006d7318	ldrsb	w8, [sp, #0x3f]
00000000006d731c	ldr	x9, [sp, #0x28]
00000000006d7320	cmp	w8, #0x0
00000000006d7324	csel	x23, x9, x25, lt
00000000006d7328	ldrsb	w8, [sp, #0x6f]
00000000006d732c	ldr	x9, [sp, #0x58]
00000000006d7330	cmp	w8, #0x0
00000000006d7334	add	x8, sp, #0x58
00000000006d7338	csel	x1, x9, x8, lt
00000000006d733c	mov	x0, x23
00000000006d7340	mov	x2, x22
00000000006d7344	bl	0x889694 ; symbol stub for: _memmove
00000000006d7348	add	x8, x23, x22
00000000006d734c	strh	w28, [x8]
00000000006d7350	strb	wzr, [x8, #0x2]
00000000006d7354	ldrb	w8, [x21, #0x17]
00000000006d7358	sxtb	w9, w8
00000000006d735c	ldp	x10, x11, [x21]
00000000006d7360	cmp	w9, #0x0
00000000006d7364	csel	x1, x10, x21, lt
00000000006d7368	csel	x2, x11, x8, lt
00000000006d736c	add	x0, sp, #0x28
00000000006d7370	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006d7374	ldr	q0, [x0]
00000000006d7378	str	q0, [sp, #0x40]
00000000006d737c	ldr	x8, [x0, #0x10]
00000000006d7380	str	x8, [sp, #0x50]
00000000006d7384	stp	xzr, xzr, [x0, #0x8]
00000000006d7388	str	xzr, [x0]
00000000006d738c	add	x1, sp, #0x40
00000000006d7390	mov	x0, x19
00000000006d7394	bl	__ZN11ccXmlWriter8SendLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006d7398	ldrsb	w8, [sp, #0x57]
00000000006d739c	tbz	w8, #0x1f, 0x6d73a8
00000000006d73a0	ldr	x0, [sp, #0x40]
00000000006d73a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d73a8	ldrsb	w8, [sp, #0x3f]
00000000006d73ac	tbz	w8, #0x1f, 0x6d73c8
00000000006d73b0	ldr	x0, [sp, #0x28]
00000000006d73b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d73b8	b	0x6d73c8
00000000006d73bc	mov	x0, x19
00000000006d73c0	mov	x1, x21
00000000006d73c4	bl	__ZN11ccXmlWriter8SendLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006d73c8	ldrsb	w8, [sp, #0x6f]
00000000006d73cc	tbz	w8, #0x1f, 0x6d73d8
00000000006d73d0	ldr	x0, [sp, #0x58]
00000000006d73d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d73d8	ldrsb	w8, [sp, #0x87]
00000000006d73dc	tbz	w8, #0x1f, 0x6d73e8
00000000006d73e0	ldr	x0, [sp, #0x70]
00000000006d73e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d73e8	add	x24, x24, #0x4
00000000006d73ec	b	0x6d7298
00000000006d73f0	add	x0, sp, #0x70
00000000006d73f4	adrp	x21, 614 ; 0x93d000
00000000006d73f8	add	x21, x21, #0xbe ; literal pool for: "Msg"
00000000006d73fc	mov	x1, x21
00000000006d7400	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d7404	add	x1, sp, #0x70
00000000006d7408	mov	x0, x19
00000000006d740c	bl	__ZN11ccXmlWriter10EndSectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006d7410	ldrsb	w8, [sp, #0x87]
00000000006d7414	tbz	w8, #0x1f, 0x6d7420
00000000006d7418	ldr	x0, [sp, #0x70]
00000000006d741c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d7420	ldr	x9, [x20, #0x8]
00000000006d7424	cbz	x9, 0x6d7438
00000000006d7428	mov	x8, x9
00000000006d742c	ldr	x9, [x9]
00000000006d7430	cbnz	x9, 0x6d7428
00000000006d7434	b	0x6d744c
00000000006d7438	ldr	x8, [x20, #0x10]
00000000006d743c	ldr	x9, [x8]
00000000006d7440	cmp	x9, x20
00000000006d7444	mov	x20, x8
00000000006d7448	b.ne	0x6d7438
00000000006d744c	mov	x20, x8
00000000006d7450	ldr	x9, [sp, #0x20]
00000000006d7454	cmp	x8, x9
00000000006d7458	b.ne	0x6d7238
00000000006d745c	sub	x1, x29, #0x78
00000000006d7460	mov	x0, x19
00000000006d7464	bl	__ZN11ccXmlWriter10EndSectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006d7468	ldursb	w8, [x29, #-0x61]
00000000006d746c	ldr	x20, [sp, #0x10]
00000000006d7470	tbz	w8, #0x1f, 0x6d747c
00000000006d7474	ldur	x0, [x29, #-0x78]
00000000006d7478	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d747c	ldr	x8, [sp, #0x18]
00000000006d7480	cbnz	x20, 0x6d71c4
00000000006d7484	ldp	x29, x30, [sp, #0x100]
00000000006d7488	ldp	x20, x19, [sp, #0xf0]
00000000006d748c	ldp	x22, x21, [sp, #0xe0]
00000000006d7490	ldp	x24, x23, [sp, #0xd0]
00000000006d7494	ldp	x26, x25, [sp, #0xc0]
00000000006d7498	ldp	x28, x27, [sp, #0xb0]
00000000006d749c	add	sp, sp, #0x110
00000000006d74a0	ret
00000000006d74a4	b	0x6d74c4
00000000006d74a8	b	0x6d74c4
00000000006d74ac	b	0x6d7518
00000000006d74b0	b	0x6d74c4
00000000006d74b4	b	0x6d7518
00000000006d74b8	b	0x6d74c4
00000000006d74bc	b	0x6d74c4
00000000006d74c0	b	0x6d74fc
00000000006d74c4	mov	x19, x0
00000000006d74c8	b	0x6d752c
00000000006d74cc	mov	x19, x0
00000000006d74d0	ldrsb	w8, [sp, #0x57]
00000000006d74d4	tbz	w8, #0x1f, 0x6d74e8
00000000006d74d8	ldr	x0, [sp, #0x40]
00000000006d74dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d74e0	b	0x6d74e8
00000000006d74e4	mov	x19, x0
00000000006d74e8	ldrsb	w8, [sp, #0x3f]
00000000006d74ec	tbz	w8, #0x1f, 0x6d7500
00000000006d74f0	ldr	x0, [sp, #0x28]
00000000006d74f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d74f8	b	0x6d7500
00000000006d74fc	mov	x19, x0
00000000006d7500	ldrsb	w8, [sp, #0x6f]
00000000006d7504	tbz	w8, #0x1f, 0x6d751c
00000000006d7508	ldr	x0, [sp, #0x58]
00000000006d750c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d7510	b	0x6d751c
00000000006d7514	b	0x6d7518
00000000006d7518	mov	x19, x0
00000000006d751c	ldrsb	w8, [sp, #0x87]
00000000006d7520	tbz	w8, #0x1f, 0x6d752c
00000000006d7524	ldr	x0, [sp, #0x70]
00000000006d7528	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d752c	ldursb	w8, [x29, #-0x61]
00000000006d7530	tbz	w8, #0x1f, 0x6d753c
00000000006d7534	ldur	x0, [x29, #-0x78]
00000000006d7538	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d753c	mov	x0, x19
00000000006d7540	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccLogOrganizer::WriteErrorCount()`

- **符号原名**：`__ZN14ccLogOrganizer15WriteErrorCountEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：205 行

```asm
00000000006d59e4	sub	sp, sp, #0x140
00000000006d59e8	stp	x28, x27, [sp, #0xe0]
00000000006d59ec	stp	x26, x25, [sp, #0xf0]
00000000006d59f0	stp	x24, x23, [sp, #0x100]
00000000006d59f4	stp	x22, x21, [sp, #0x110]
00000000006d59f8	stp	x20, x19, [sp, #0x120]
00000000006d59fc	stp	x29, x30, [sp, #0x130]
00000000006d5a00	add	x29, sp, #0x130
00000000006d5a04	mov	x19, x0
00000000006d5a08	add	x23, sp, #0x90
00000000006d5a0c	mov	w8, #0x2
00000000006d5a10	mov	w24, #0x24
00000000006d5a14	mov	w25, #0x68
00000000006d5a18	adrp	x28, 616 ; 0x93d000
00000000006d5a1c	add	x28, x28, #0x155 ; literal pool for: "Note"
00000000006d5a20	add	x26, sp, #0x20
00000000006d5a24	adrp	x21, 616 ; 0x93d000
00000000006d5a28	add	x21, x21, #0x2d ; literal pool for: "s, "
00000000006d5a2c	add	x27, sp, #0x8
00000000006d5a30	adrp	x22, 616 ; 0x93d000
00000000006d5a34	add	x22, x22, #0x31 ; literal pool for: " distinct."
00000000006d5a38	mov	x20, x8
00000000006d5a3c	ldp	x8, x9, [x19, #0x8]
00000000006d5a40	cmp	x20, #0x2
00000000006d5a44	b.eq	0x6d5a70
00000000006d5a48	cmp	x8, x9
00000000006d5a4c	b.eq	0x6d5c3c
00000000006d5a50	mov	w10, #0x0
00000000006d5a54	mov	x11, x8
00000000006d5a58	ldr	w12, [x11, x24]
00000000006d5a5c	add	w10, w12, w10
00000000006d5a60	add	x11, x11, #0x88
00000000006d5a64	cmp	x11, x9
00000000006d5a68	b.ne	0x6d5a58
00000000006d5a6c	cbz	w10, 0x6d5c3c
00000000006d5a70	cmp	x8, x9
00000000006d5a74	b.eq	0x6d5a94
00000000006d5a78	mov	w0, #0x0
00000000006d5a7c	ldr	w10, [x8, x24]
00000000006d5a80	add	w0, w10, w0
00000000006d5a84	add	x8, x8, #0x88
00000000006d5a88	cmp	x8, x9
00000000006d5a8c	b.ne	0x6d5a7c
00000000006d5a90	b	0x6d5a98
00000000006d5a94	mov	w0, #0x0
00000000006d5a98	add	x8, sp, #0x38
00000000006d5a9c	adrp	x1, 616 ; 0x93d000
00000000006d5aa0	add	x1, x1, #0x28 ; literal pool for: "%6d "
00000000006d5aa4	bl	__ZN2cs8NumToStrEiPKc
00000000006d5aa8	cmp	x20, #0x1
00000000006d5aac	adrp	x8, 616 ; 0x93d000
00000000006d5ab0	add	x8, x8, #0x15a ; literal pool for: "Error"
00000000006d5ab4	adrp	x9, 590 ; 0x923000
00000000006d5ab8	add	x9, x9, #0xbc9 ; literal pool for: "Warning"
00000000006d5abc	csel	x8, x9, x8, eq
00000000006d5ac0	cmp	x20, #0x0
00000000006d5ac4	csel	x1, x28, x8, eq
00000000006d5ac8	add	x0, sp, #0x20
00000000006d5acc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d5ad0	ldrb	w8, [sp, #0x37]
00000000006d5ad4	sxtb	w9, w8
00000000006d5ad8	ldp	x10, x11, [sp, #0x20]
00000000006d5adc	cmp	w9, #0x0
00000000006d5ae0	csel	x1, x10, x26, lt
00000000006d5ae4	csel	x2, x11, x8, lt
00000000006d5ae8	add	x0, sp, #0x38
00000000006d5aec	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006d5af0	ldr	q0, [x0]
00000000006d5af4	ldr	x8, [x0, #0x10]
00000000006d5af8	str	x8, [sp, #0x60]
00000000006d5afc	str	q0, [sp, #0x50]
00000000006d5b00	stp	xzr, xzr, [x0, #0x8]
00000000006d5b04	str	xzr, [x0]
00000000006d5b08	add	x0, sp, #0x50
00000000006d5b0c	mov	x1, x21
00000000006d5b10	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006d5b14	ldr	q0, [x0]
00000000006d5b18	ldr	x8, [x0, #0x10]
00000000006d5b1c	str	x8, [sp, #0x80]
00000000006d5b20	str	q0, [sp, #0x70]
00000000006d5b24	stp	xzr, xzr, [x0, #0x8]
00000000006d5b28	str	xzr, [x0]
00000000006d5b2c	ldp	x8, x9, [x19, #0x8]
00000000006d5b30	cmp	x8, x9
00000000006d5b34	b.eq	0x6d5b54
00000000006d5b38	mov	w0, #0x0
00000000006d5b3c	ldr	w10, [x8, x25]
00000000006d5b40	add	w0, w0, w10
00000000006d5b44	add	x8, x8, #0x88
00000000006d5b48	cmp	x8, x9
00000000006d5b4c	b.ne	0x6d5b3c
00000000006d5b50	b	0x6d5b58
00000000006d5b54	mov	w0, #0x0
00000000006d5b58	add	x8, sp, #0x8
00000000006d5b5c	mov	w1, #0x0
00000000006d5b60	bl	__ZN2cs12NumToStr_locEii
00000000006d5b64	ldrb	w8, [sp, #0x1f]
00000000006d5b68	sxtb	w9, w8
00000000006d5b6c	ldp	x10, x11, [sp, #0x8]
00000000006d5b70	cmp	w9, #0x0
00000000006d5b74	csel	x1, x10, x27, lt
00000000006d5b78	csel	x2, x11, x8, lt
00000000006d5b7c	add	x0, sp, #0x70
00000000006d5b80	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006d5b84	ldr	q0, [x0]
00000000006d5b88	ldr	x8, [x0, #0x10]
00000000006d5b8c	str	x8, [sp, #0xa0]
00000000006d5b90	str	q0, [x23]
00000000006d5b94	stp	xzr, xzr, [x0, #0x8]
00000000006d5b98	str	xzr, [x0]
00000000006d5b9c	add	x0, sp, #0x90
00000000006d5ba0	mov	x1, x22
00000000006d5ba4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006d5ba8	ldr	q0, [x0]
00000000006d5bac	ldr	x8, [x0, #0x10]
00000000006d5bb0	stur	x8, [x29, #-0x70]
00000000006d5bb4	str	q0, [x23, #0x20]
00000000006d5bb8	stp	xzr, xzr, [x0, #0x8]
00000000006d5bbc	str	xzr, [x0]
00000000006d5bc0	sub	x1, x29, #0x80
00000000006d5bc4	mov	x0, x19
00000000006d5bc8	bl	__ZN14ccLogOrganizer8MakeNoteERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006d5bcc	ldursb	w8, [x29, #-0x69]
00000000006d5bd0	tbz	w8, #0x1f, 0x6d5bdc
00000000006d5bd4	ldur	x0, [x29, #-0x80]
00000000006d5bd8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d5bdc	ldrsb	w8, [sp, #0xa7]
00000000006d5be0	tbz	w8, #0x1f, 0x6d5bec
00000000006d5be4	ldr	x0, [sp, #0x90]
00000000006d5be8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d5bec	ldrsb	w8, [sp, #0x1f]
00000000006d5bf0	tbz	w8, #0x1f, 0x6d5bfc
00000000006d5bf4	ldr	x0, [sp, #0x8]
00000000006d5bf8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d5bfc	ldrsb	w8, [sp, #0x87]
00000000006d5c00	tbz	w8, #0x1f, 0x6d5c0c
00000000006d5c04	ldr	x0, [sp, #0x70]
00000000006d5c08	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d5c0c	ldrsb	w8, [sp, #0x67]
00000000006d5c10	tbz	w8, #0x1f, 0x6d5c1c
00000000006d5c14	ldr	x0, [sp, #0x50]
00000000006d5c18	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d5c1c	ldrsb	w8, [sp, #0x37]
00000000006d5c20	tbz	w8, #0x1f, 0x6d5c2c
00000000006d5c24	ldr	x0, [sp, #0x20]
00000000006d5c28	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d5c2c	ldrsb	w8, [sp, #0x4f]
00000000006d5c30	tbz	w8, #0x1f, 0x6d5c3c
00000000006d5c34	ldr	x0, [sp, #0x38]
00000000006d5c38	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d5c3c	sub	x8, x20, #0x1
00000000006d5c40	sub	x24, x24, #0x4
00000000006d5c44	sub	x25, x25, #0x18
00000000006d5c48	cbnz	x20, 0x6d5a38
00000000006d5c4c	ldp	x29, x30, [sp, #0x130]
00000000006d5c50	ldp	x20, x19, [sp, #0x120]
00000000006d5c54	ldp	x22, x21, [sp, #0x110]
00000000006d5c58	ldp	x24, x23, [sp, #0x100]
00000000006d5c5c	ldp	x26, x25, [sp, #0xf0]
00000000006d5c60	ldp	x28, x27, [sp, #0xe0]
00000000006d5c64	add	sp, sp, #0x140
00000000006d5c68	ret
00000000006d5c6c	mov	x19, x0
00000000006d5c70	ldursb	w8, [x29, #-0x69]
00000000006d5c74	tbz	w8, #0x1f, 0x6d5c88
00000000006d5c78	ldur	x0, [x29, #-0x80]
00000000006d5c7c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d5c80	b	0x6d5c88
00000000006d5c84	mov	x19, x0
00000000006d5c88	ldrsb	w8, [sp, #0xa7]
00000000006d5c8c	tbz	w8, #0x1f, 0x6d5ca0
00000000006d5c90	ldr	x0, [sp, #0x90]
00000000006d5c94	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d5c98	b	0x6d5ca0
00000000006d5c9c	mov	x19, x0
00000000006d5ca0	ldrsb	w8, [sp, #0x1f]
00000000006d5ca4	tbz	w8, #0x1f, 0x6d5cb8
00000000006d5ca8	ldr	x0, [sp, #0x8]
00000000006d5cac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d5cb0	b	0x6d5cb8
00000000006d5cb4	mov	x19, x0
00000000006d5cb8	ldrsb	w8, [sp, #0x87]
00000000006d5cbc	tbz	w8, #0x1f, 0x6d5cd0
00000000006d5cc0	ldr	x0, [sp, #0x70]
00000000006d5cc4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d5cc8	b	0x6d5cd0
00000000006d5ccc	mov	x19, x0
00000000006d5cd0	ldrsb	w8, [sp, #0x67]
00000000006d5cd4	tbz	w8, #0x1f, 0x6d5ce8
00000000006d5cd8	ldr	x0, [sp, #0x50]
00000000006d5cdc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d5ce0	b	0x6d5ce8
00000000006d5ce4	mov	x19, x0
00000000006d5ce8	ldrsb	w8, [sp, #0x37]
00000000006d5cec	tbz	w8, #0x1f, 0x6d5d00
00000000006d5cf0	ldr	x0, [sp, #0x20]
00000000006d5cf4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d5cf8	b	0x6d5d00
00000000006d5cfc	mov	x19, x0
00000000006d5d00	ldrsb	w8, [sp, #0x4f]
00000000006d5d04	tbz	w8, #0x1f, 0x6d5d10
00000000006d5d08	ldr	x0, [sp, #0x38]
00000000006d5d0c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d5d10	mov	x0, x19
00000000006d5d14	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccLogOrganizer::MakeNote(ccErr const*, ccLogOrganizer::Levels*, ccErr const**)`

- **符号原名**：`__ZN14ccLogOrganizer8MakeNoteEPK5ccErrPNS_6LevelsEPS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：180 行

```asm
00000000006d5f84	sub	sp, sp, #0x90
00000000006d5f88	stp	x24, x23, [sp, #0x50]
00000000006d5f8c	stp	x22, x21, [sp, #0x60]
00000000006d5f90	stp	x20, x19, [sp, #0x70]
00000000006d5f94	stp	x29, x30, [sp, #0x80]
00000000006d5f98	add	x29, sp, #0x80
00000000006d5f9c	mov	x19, x3
00000000006d5fa0	mov	x20, x2
00000000006d5fa4	mov	x22, x1
00000000006d5fa8	mov	x21, x0
00000000006d5fac	mov	x23, x0
00000000006d5fb0	ldp	x8, x24, [x23, #0x8]!
00000000006d5fb4	cmp	x8, x24
00000000006d5fb8	b.ne	0x6d601c
00000000006d5fbc	adrp	x1, 576 ; 0x915000
00000000006d5fc0	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000006d5fc4	add	x0, sp, #0x20
00000000006d5fc8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d5fcc	ldp	x9, x8, [x21, #0x8]
00000000006d5fd0	sub	x8, x8, x9
00000000006d5fd4	asr	x8, x8, #3
00000000006d5fd8	mov	x9, #-0xf0f0f0f0f0f0f10
00000000006d5fdc	movk	x9, #0xf0f1
00000000006d5fe0	mov	x10, #0x1
00000000006d5fe4	madd	x1, x8, x9, x10
00000000006d5fe8	mov	x0, x23
00000000006d5fec	bl	__ZNSt3__16vectorIN14ccLogOrganizer7SectionENS_9allocatorIS2_EEE6resizeEm
00000000006d5ff0	ldr	x8, [x21, #0x10]
00000000006d5ff4	sub	x0, x8, #0x88
00000000006d5ff8	mov	w9, #0x1
00000000006d5ffc	sturb	w9, [x8, #-0x70]
00000000006d6000	add	x1, sp, #0x20
00000000006d6004	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000006d6008	ldrsb	w8, [sp, #0x37]
00000000006d600c	tbz	w8, #0x1f, 0x6d6018
00000000006d6010	ldr	x0, [sp, #0x20]
00000000006d6014	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d6018	ldr	x24, [x21, #0x10]
00000000006d601c	mov	x0, x22
00000000006d6020	mov	w1, #0x1
00000000006d6024	bl	__ZNK5ccErr22KeyMessageInErrorChainEb
00000000006d6028	mov	x22, x0
00000000006d602c	add	x1, x0, #0x18
00000000006d6030	mov	x0, x21
00000000006d6034	bl	__ZN14ccLogOrganizer8MakeNoteERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006d6038	ldr	w8, [x22, #0x14]
00000000006d603c	cmp	w8, #0x1
00000000006d6040	csinc	w8, w8, wzr, gt
00000000006d6044	ldrb	w9, [x21, #0x20]
00000000006d6048	mov	w10, #0x3
00000000006d604c	cmp	w8, #0x3
00000000006d6050	csel	w8, w8, w10, lt
00000000006d6054	sub	w8, w8, #0x1
00000000006d6058	cmp	w9, #0x0
00000000006d605c	csel	w8, w8, wzr, eq
00000000006d6060	cbz	x20, 0x6d6068
00000000006d6064	str	w8, [x20]
00000000006d6068	cbz	x19, 0x6d6070
00000000006d606c	str	x22, [x19]
00000000006d6070	ldurb	w9, [x24, #-0x70]
00000000006d6074	cbz	w9, 0x6d6158
00000000006d6078	add	x21, x22, #0x30
00000000006d607c	sub	x9, x24, #0x88
00000000006d6080	ldp	x23, x22, [x24, #-0x18]
00000000006d6084	add	x10, x9, w8, uxtw #2
00000000006d6088	ldr	w11, [x10, #0x1c]
00000000006d608c	add	w11, w11, #0x1
00000000006d6090	str	w11, [x10, #0x1c]
00000000006d6094	mov	w10, #0x18
00000000006d6098	umaddl	x24, w8, w10, x9
00000000006d609c	add	x20, x24, #0x28
00000000006d60a0	mov	x0, x20
00000000006d60a4	mov	x1, x21
00000000006d60a8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_6vectorIiNS5_IiEEEEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
00000000006d60ac	mov	x19, x0
00000000006d60b0	add	x8, x24, #0x30
00000000006d60b4	cmp	x8, x0
00000000006d60b8	b.ne	0x6d6118
00000000006d60bc	stp	xzr, xzr, [sp, #0x8]
00000000006d60c0	str	xzr, [sp, #0x18]
00000000006d60c4	add	x0, sp, #0x20
00000000006d60c8	add	x2, sp, #0x8
00000000006d60cc	mov	x1, x21
00000000006d60d0	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_6vectorIiNS4_IiEEEEEC2B8ue170006IRKS6_S9_LPv0EEEOT_OT0_
00000000006d60d4	add	x1, sp, #0x20
00000000006d60d8	add	x2, sp, #0x20
00000000006d60dc	mov	x0, x20
00000000006d60e0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_6vectorIiNS5_IiEEEEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS7_SA_EEEEENSJ_INS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
00000000006d60e4	mov	x19, x0
00000000006d60e8	ldr	x0, [sp, #0x38]
00000000006d60ec	cbz	x0, 0x6d60f8
00000000006d60f0	str	x0, [sp, #0x40]
00000000006d60f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d60f8	ldrsb	w8, [sp, #0x37]
00000000006d60fc	tbz	w8, #0x1f, 0x6d6108
00000000006d6100	ldr	x0, [sp, #0x20]
00000000006d6104	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d6108	ldr	x0, [sp, #0x8]
00000000006d610c	cbz	x0, 0x6d6118
00000000006d6110	str	x0, [sp, #0x10]
00000000006d6114	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d6118	sub	x8, x22, x23
00000000006d611c	lsr	x8, x8, #4
00000000006d6120	mov	w9, #0xaaab
00000000006d6124	movk	w9, #0xaaaa, lsl #16
00000000006d6128	mov	w10, #-0x1
00000000006d612c	madd	w21, w8, w9, w10
00000000006d6130	mov	x8, x19
00000000006d6134	ldr	x10, [x8, #0x48]!
00000000006d6138	sub	x20, x8, #0x10
00000000006d613c	ldur	x9, [x8, #-0x8]
00000000006d6140	cmp	x9, x10
00000000006d6144	b.eq	0x6d6160
00000000006d6148	str	w21, [x9], #0x4
00000000006d614c	str	x9, [x19, #0x40]
00000000006d6150	mov	x8, x9
00000000006d6154	b	0x6d61e8
00000000006d6158	mov	w0, #0x1
00000000006d615c	b	0x6d61f4
00000000006d6160	ldr	x0, [x20]
00000000006d6164	sub	x10, x9, x0
00000000006d6168	asr	x22, x10, #2
00000000006d616c	add	x11, x22, #0x1
00000000006d6170	lsr	x12, x11, #62
00000000006d6174	cbnz	x12, 0x6d620c
00000000006d6178	asr	x12, x10, #1
00000000006d617c	cmp	x12, x11
00000000006d6180	csel	x11, x12, x11, hi
00000000006d6184	mov	x12, #0x7ffffffffffffffc
00000000006d6188	mov	x13, #0x3fffffffffffffff
00000000006d618c	cmp	x10, x12
00000000006d6190	csel	x1, x11, x13, lo
00000000006d6194	cbz	x1, 0x6d61ac
00000000006d6198	mov	x0, x8
00000000006d619c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000006d61a0	mov	x8, x0
00000000006d61a4	ldp	x0, x9, [x19, #0x38]
00000000006d61a8	b	0x6d61b0
00000000006d61ac	mov	x8, #0x0
00000000006d61b0	add	x11, x8, x22, lsl #2
00000000006d61b4	add	x10, x8, x1, lsl #2
00000000006d61b8	mov	x8, x11
00000000006d61bc	str	w21, [x8], #0x4
00000000006d61c0	cmp	x9, x0
00000000006d61c4	b.eq	0x6d61d4
00000000006d61c8	ldr	w12, [x9, #-0x4]!
00000000006d61cc	str	w12, [x11, #-0x4]!
00000000006d61d0	b	0x6d61c0
00000000006d61d4	stp	x11, x8, [x19, #0x38]
00000000006d61d8	str	x10, [x19, #0x48]
00000000006d61dc	cbz	x0, 0x6d61e8
00000000006d61e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d61e4	ldr	x8, [x19, #0x40]
00000000006d61e8	ldr	x9, [x20]
00000000006d61ec	sub	x8, x8, x9
00000000006d61f0	lsr	x0, x8, #2
00000000006d61f4	ldp	x29, x30, [sp, #0x80]
00000000006d61f8	ldp	x20, x19, [sp, #0x70]
00000000006d61fc	ldp	x22, x21, [sp, #0x60]
00000000006d6200	ldp	x24, x23, [sp, #0x50]
00000000006d6204	add	sp, sp, #0x90
00000000006d6208	ret
00000000006d620c	mov	x0, x20
00000000006d6210	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000006d6214	mov	x19, x0
00000000006d6218	add	x0, sp, #0x20
00000000006d621c	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_6vectorIiNS4_IiEEEEED1Ev
00000000006d6220	b	0x6d6228
00000000006d6224	mov	x19, x0
00000000006d6228	ldr	x0, [sp, #0x8]
00000000006d622c	cbz	x0, 0x6d624c
00000000006d6230	str	x0, [sp, #0x10]
00000000006d6234	b	0x6d6248
00000000006d6238	mov	x19, x0
00000000006d623c	ldrsb	w8, [sp, #0x37]
00000000006d6240	tbz	w8, #0x1f, 0x6d624c
00000000006d6244	ldr	x0, [sp, #0x20]
00000000006d6248	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d624c	mov	x0, x19
00000000006d6250	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccLogOrganizer::DumpXml(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK14ccLogOrganizer7DumpXmlERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：179 行

```asm
00000000006d6a74	sub	sp, sp, #0x90
00000000006d6a78	stp	x28, x27, [sp, #0x30]
00000000006d6a7c	stp	x26, x25, [sp, #0x40]
00000000006d6a80	stp	x24, x23, [sp, #0x50]
00000000006d6a84	stp	x22, x21, [sp, #0x60]
00000000006d6a88	stp	x20, x19, [sp, #0x70]
00000000006d6a8c	stp	x29, x30, [sp, #0x80]
00000000006d6a90	add	x29, sp, #0x80
00000000006d6a94	ldp	x8, x9, [x0, #0x8]
00000000006d6a98	cmp	x8, x9
00000000006d6a9c	b.eq	0x6d6cf0
00000000006d6aa0	mov	x19, x0
00000000006d6aa4	ldp	x10, x11, [x8, #0x70]
00000000006d6aa8	cmp	x10, x11
00000000006d6aac	b.ne	0x6d6ac0
00000000006d6ab0	add	x8, x8, #0x88
00000000006d6ab4	cmp	x8, x9
00000000006d6ab8	b.ne	0x6d6aa4
00000000006d6abc	b	0x6d6cf0
00000000006d6ac0	str	x1, [sp, #0x20]
00000000006d6ac4	strb	wzr, [sp, #0x28]
00000000006d6ac8	add	x0, sp, #0x20
00000000006d6acc	bl	__ZN11ccXmlWriter11WriteHeaderEv
00000000006d6ad0	ldrb	w8, [x19, #0x21]
00000000006d6ad4	cbz	w8, 0x6d6b50
00000000006d6ad8	ldp	x9, x8, [x19, #0x8]
00000000006d6adc	sub	x8, x8, x9
00000000006d6ae0	lsr	x8, x8, #3
00000000006d6ae4	mov	w21, #0xf0f1
00000000006d6ae8	movk	w21, #0xf0f0, lsl #16
00000000006d6aec	mov	w22, #-0x1
00000000006d6af0	madd	w2, w8, w21, w22
00000000006d6af4	add	x1, sp, #0x20
00000000006d6af8	mov	x0, x19
00000000006d6afc	bl	__ZNK14ccLogOrganizer18StartSectionHeaderER11ccXmlWriteri
00000000006d6b00	mov	x20, x0
00000000006d6b04	ldp	x9, x8, [x19, #0x8]
00000000006d6b08	sub	x8, x8, x9
00000000006d6b0c	lsr	x8, x8, #3
00000000006d6b10	madd	w2, w8, w21, w22
00000000006d6b14	add	x1, sp, #0x20
00000000006d6b18	mov	x0, x19
00000000006d6b1c	bl	__ZNK14ccLogOrganizer23DumpXmlSection_UnsortedER11ccXmlWriteri
00000000006d6b20	cbz	w20, 0x6d6b50
00000000006d6b24	adrp	x1, 615 ; 0x93d000
00000000006d6b28	add	x1, x1, #0x8d ; literal pool for: "Section"
00000000006d6b2c	add	x0, sp, #0x8
00000000006d6b30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d6b34	add	x0, sp, #0x20
00000000006d6b38	add	x1, sp, #0x8
00000000006d6b3c	bl	__ZN11ccXmlWriter10EndSectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006d6b40	ldrsb	w8, [sp, #0x1f]
00000000006d6b44	tbz	w8, #0x1f, 0x6d6b50
00000000006d6b48	ldr	x0, [sp, #0x8]
00000000006d6b4c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d6b50	ldp	x27, x8, [x19, #0x8]
00000000006d6b54	subs	x8, x8, x27
00000000006d6b58	b.eq	0x6d6ce8
00000000006d6b5c	mov	x20, #0x0
00000000006d6b60	asr	x8, x8, #3
00000000006d6b64	mov	x25, #-0xf0f0f0f0f0f0f10
00000000006d6b68	movk	x25, #0xf0f1
00000000006d6b6c	mul	x8, x8, x25
00000000006d6b70	mov	w26, #0x18
00000000006d6b74	adrp	x21, 615 ; 0x93d000
00000000006d6b78	add	x21, x21, #0x8d ; literal pool for: "Section"
00000000006d6b7c	adrp	x22, 615 ; 0x93d000
00000000006d6b80	add	x22, x22, #0x95 ; literal pool for: "Sorted_by_message"
00000000006d6b84	adrp	x23, 615 ; 0x93d000
00000000006d6b88	add	x23, x23, #0xa7 ; literal pool for: "Sorted_chronologically"
00000000006d6b8c	ldrb	w9, [x19, #0x21]
00000000006d6b90	sub	x8, x8, #0x1
00000000006d6b94	cmp	w9, #0x0
00000000006d6b98	ccmp	x20, x8, #0x0, ne
00000000006d6b9c	b.eq	0x6d6cc8
00000000006d6ba0	add	x1, sp, #0x20
00000000006d6ba4	mov	x0, x19
00000000006d6ba8	mov	x2, x20
00000000006d6bac	bl	__ZNK14ccLogOrganizer18StartSectionHeaderER11ccXmlWriteri
00000000006d6bb0	mov	x24, x0
00000000006d6bb4	ldrb	w8, [x27, x26]
00000000006d6bb8	cbz	w8, 0x6d6c8c
00000000006d6bbc	add	x0, sp, #0x8
00000000006d6bc0	mov	x1, x22
00000000006d6bc4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d6bc8	add	x0, sp, #0x20
00000000006d6bcc	add	x1, sp, #0x8
00000000006d6bd0	mov	w2, #0x0
00000000006d6bd4	bl	__ZN11ccXmlWriter12StartSectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
00000000006d6bd8	ldrsb	w8, [sp, #0x1f]
00000000006d6bdc	tbz	w8, #0x1f, 0x6d6be8
00000000006d6be0	ldr	x0, [sp, #0x8]
00000000006d6be4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d6be8	add	x1, sp, #0x20
00000000006d6bec	mov	x0, x19
00000000006d6bf0	mov	x2, x20
00000000006d6bf4	bl	__ZNK14ccLogOrganizer21DumpXmlSection_SortedER11ccXmlWriteri
00000000006d6bf8	add	x0, sp, #0x8
00000000006d6bfc	mov	x1, x22
00000000006d6c00	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d6c04	add	x0, sp, #0x20
00000000006d6c08	add	x1, sp, #0x8
00000000006d6c0c	bl	__ZN11ccXmlWriter10EndSectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006d6c10	ldrsb	w8, [sp, #0x1f]
00000000006d6c14	tbz	w8, #0x1f, 0x6d6c20
00000000006d6c18	ldr	x0, [sp, #0x8]
00000000006d6c1c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d6c20	add	x0, sp, #0x8
00000000006d6c24	mov	x1, x23
00000000006d6c28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d6c2c	add	x0, sp, #0x20
00000000006d6c30	add	x1, sp, #0x8
00000000006d6c34	mov	w2, #0x0
00000000006d6c38	bl	__ZN11ccXmlWriter12StartSectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
00000000006d6c3c	ldrsb	w8, [sp, #0x1f]
00000000006d6c40	tbz	w8, #0x1f, 0x6d6c4c
00000000006d6c44	ldr	x0, [sp, #0x8]
00000000006d6c48	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d6c4c	add	x1, sp, #0x20
00000000006d6c50	mov	x0, x19
00000000006d6c54	mov	x2, x20
00000000006d6c58	bl	__ZNK14ccLogOrganizer23DumpXmlSection_UnsortedER11ccXmlWriteri
00000000006d6c5c	add	x0, sp, #0x8
00000000006d6c60	mov	x1, x23
00000000006d6c64	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d6c68	add	x0, sp, #0x20
00000000006d6c6c	add	x1, sp, #0x8
00000000006d6c70	bl	__ZN11ccXmlWriter10EndSectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006d6c74	ldrsb	w8, [sp, #0x1f]
00000000006d6c78	tbz	w8, #0x1f, 0x6d6c84
00000000006d6c7c	ldr	x0, [sp, #0x8]
00000000006d6c80	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d6c84	cbnz	w24, 0x6d6ca0
00000000006d6c88	b	0x6d6cc8
00000000006d6c8c	add	x1, sp, #0x20
00000000006d6c90	mov	x0, x19
00000000006d6c94	mov	x2, x20
00000000006d6c98	bl	__ZNK14ccLogOrganizer23DumpXmlSection_UnsortedER11ccXmlWriteri
00000000006d6c9c	cbz	w24, 0x6d6cc8
00000000006d6ca0	add	x0, sp, #0x8
00000000006d6ca4	mov	x1, x21
00000000006d6ca8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d6cac	add	x0, sp, #0x20
00000000006d6cb0	add	x1, sp, #0x8
00000000006d6cb4	bl	__ZN11ccXmlWriter10EndSectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006d6cb8	ldrsb	w8, [sp, #0x1f]
00000000006d6cbc	tbz	w8, #0x1f, 0x6d6cc8
00000000006d6cc0	ldr	x0, [sp, #0x8]
00000000006d6cc4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d6cc8	add	x20, x20, #0x1
00000000006d6ccc	ldp	x27, x8, [x19, #0x8]
00000000006d6cd0	sub	x8, x8, x27
00000000006d6cd4	asr	x8, x8, #3
00000000006d6cd8	mul	x8, x8, x25
00000000006d6cdc	add	x26, x26, #0x88
00000000006d6ce0	cmp	x8, x20
00000000006d6ce4	b.hi	0x6d6b8c
00000000006d6ce8	add	x0, sp, #0x20
00000000006d6cec	bl	__ZN11ccXmlWriter12WriteTrailerEv
00000000006d6cf0	ldp	x29, x30, [sp, #0x80]
00000000006d6cf4	ldp	x20, x19, [sp, #0x70]
00000000006d6cf8	ldp	x22, x21, [sp, #0x60]
00000000006d6cfc	ldp	x24, x23, [sp, #0x50]
00000000006d6d00	ldp	x26, x25, [sp, #0x40]
00000000006d6d04	ldp	x28, x27, [sp, #0x30]
00000000006d6d08	add	sp, sp, #0x90
00000000006d6d0c	ret
00000000006d6d10	b	0x6d6d24
00000000006d6d14	b	0x6d6d24
00000000006d6d18	b	0x6d6d24
00000000006d6d1c	b	0x6d6d24
00000000006d6d20	b	0x6d6d24
00000000006d6d24	mov	x19, x0
00000000006d6d28	ldrsb	w8, [sp, #0x1f]
00000000006d6d2c	tbz	w8, #0x1f, 0x6d6d38
00000000006d6d30	ldr	x0, [sp, #0x8]
00000000006d6d34	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d6d38	mov	x0, x19
00000000006d6d3c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccLogOrganizer::InsertSummary()`

- **符号原名**：`__ZN14ccLogOrganizer13InsertSummaryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：171 行

```asm
00000000006d7544	sub	sp, sp, #0x110
00000000006d7548	stp	x28, x27, [sp, #0xb0]
00000000006d754c	stp	x26, x25, [sp, #0xc0]
00000000006d7550	stp	x24, x23, [sp, #0xd0]
00000000006d7554	stp	x22, x21, [sp, #0xe0]
00000000006d7558	stp	x20, x19, [sp, #0xf0]
00000000006d755c	stp	x29, x30, [sp, #0x100]
00000000006d7560	add	x29, sp, #0x100
00000000006d7564	mov	x19, x0
00000000006d7568	mov	w20, #0x2
00000000006d756c	mov	w23, #0x24
00000000006d7570	mov	w24, #0x68
00000000006d7574	adrp	x27, 614 ; 0x93d000
00000000006d7578	add	x27, x27, #0x155 ; literal pool for: "Note"
00000000006d757c	add	x28, sp, #0x20
00000000006d7580	adrp	x21, 588 ; 0x923000
00000000006d7584	add	x21, x21, #0x859 ; literal pool for: "(s)"
00000000006d7588	add	x25, sp, #0x8
00000000006d758c	adrp	x22, 614 ; 0x93d000
00000000006d7590	add	x22, x22, #0xca ; literal pool for: " (%d distinct)"
00000000006d7594	mov	x26, x20
00000000006d7598	ldp	x8, x9, [x19, #0x8]
00000000006d759c	cmp	x8, x9
00000000006d75a0	b.eq	0x6d75c0
00000000006d75a4	mov	w0, #0x0
00000000006d75a8	ldr	w10, [x8, x23]
00000000006d75ac	add	w0, w10, w0
00000000006d75b0	add	x8, x8, #0x88
00000000006d75b4	cmp	x8, x9
00000000006d75b8	b.ne	0x6d75a8
00000000006d75bc	b	0x6d75c4
00000000006d75c0	mov	w0, #0x0
00000000006d75c4	add	x8, sp, #0x38
00000000006d75c8	adrp	x1, 614 ; 0x93d000
00000000006d75cc	add	x1, x1, #0xc6 ; literal pool for: "%d "
00000000006d75d0	bl	__ZN2cs8NumToStrEiPKc
00000000006d75d4	subs	x20, x26, #0x1
00000000006d75d8	adrp	x8, 614 ; 0x93d000
00000000006d75dc	add	x8, x8, #0x15a ; literal pool for: "Error"
00000000006d75e0	adrp	x9, 588 ; 0x923000
00000000006d75e4	add	x9, x9, #0xbc9 ; literal pool for: "Warning"
00000000006d75e8	csel	x8, x9, x8, eq
00000000006d75ec	cmp	x26, #0x0
00000000006d75f0	csel	x1, x27, x8, eq
00000000006d75f4	add	x0, sp, #0x20
00000000006d75f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d75fc	ldrb	w8, [sp, #0x37]
00000000006d7600	sxtb	w9, w8
00000000006d7604	ldp	x10, x11, [sp, #0x20]
00000000006d7608	cmp	w9, #0x0
00000000006d760c	csel	x1, x10, x28, lt
00000000006d7610	csel	x2, x11, x8, lt
00000000006d7614	add	x0, sp, #0x38
00000000006d7618	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006d761c	ldr	q0, [x0]
00000000006d7620	ldr	x8, [x0, #0x10]
00000000006d7624	str	x8, [sp, #0x60]
00000000006d7628	str	q0, [sp, #0x50]
00000000006d762c	stp	xzr, xzr, [x0, #0x8]
00000000006d7630	str	xzr, [x0]
00000000006d7634	add	x0, sp, #0x50
00000000006d7638	mov	x1, x21
00000000006d763c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006d7640	ldr	q0, [x0]
00000000006d7644	ldr	x8, [x0, #0x10]
00000000006d7648	str	x8, [sp, #0x80]
00000000006d764c	str	q0, [sp, #0x70]
00000000006d7650	stp	xzr, xzr, [x0, #0x8]
00000000006d7654	str	xzr, [x0]
00000000006d7658	ldp	x8, x9, [x19, #0x8]
00000000006d765c	cmp	x8, x9
00000000006d7660	b.eq	0x6d7680
00000000006d7664	mov	w0, #0x0
00000000006d7668	ldr	w10, [x8, x24]
00000000006d766c	add	w0, w0, w10
00000000006d7670	add	x8, x8, #0x88
00000000006d7674	cmp	x8, x9
00000000006d7678	b.ne	0x6d7668
00000000006d767c	b	0x6d7684
00000000006d7680	mov	w0, #0x0
00000000006d7684	add	x8, sp, #0x8
00000000006d7688	mov	x1, x22
00000000006d768c	bl	__ZN2cs8NumToStrEiPKc
00000000006d7690	ldrb	w8, [sp, #0x1f]
00000000006d7694	sxtb	w9, w8
00000000006d7698	ldp	x10, x11, [sp, #0x8]
00000000006d769c	cmp	w9, #0x0
00000000006d76a0	csel	x1, x10, x25, lt
00000000006d76a4	csel	x2, x11, x8, lt
00000000006d76a8	add	x0, sp, #0x70
00000000006d76ac	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006d76b0	ldr	q0, [x0]
00000000006d76b4	ldr	x8, [x0, #0x10]
00000000006d76b8	stur	x8, [x29, #-0x60]
00000000006d76bc	stur	q0, [x29, #-0x70]
00000000006d76c0	stp	xzr, xzr, [x0, #0x8]
00000000006d76c4	str	xzr, [x0]
00000000006d76c8	ldrsb	w8, [sp, #0x1f]
00000000006d76cc	tbz	w8, #0x1f, 0x6d76d8
00000000006d76d0	ldr	x0, [sp, #0x8]
00000000006d76d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d76d8	ldrsb	w8, [sp, #0x87]
00000000006d76dc	tbz	w8, #0x1f, 0x6d76e8
00000000006d76e0	ldr	x0, [sp, #0x70]
00000000006d76e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d76e8	ldrsb	w8, [sp, #0x67]
00000000006d76ec	tbz	w8, #0x1f, 0x6d76f8
00000000006d76f0	ldr	x0, [sp, #0x50]
00000000006d76f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d76f8	ldrsb	w8, [sp, #0x37]
00000000006d76fc	tbz	w8, #0x1f, 0x6d7708
00000000006d7700	ldr	x0, [sp, #0x20]
00000000006d7704	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d7708	ldrsb	w8, [sp, #0x4f]
00000000006d770c	tbz	w8, #0x1f, 0x6d7718
00000000006d7710	ldr	x0, [sp, #0x38]
00000000006d7714	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d7718	sub	x1, x29, #0x70
00000000006d771c	mov	x0, x19
00000000006d7720	bl	__ZN14ccLogOrganizer8MakeNoteERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006d7724	ldursb	w8, [x29, #-0x59]
00000000006d7728	tbz	w8, #0x1f, 0x6d7734
00000000006d772c	ldur	x0, [x29, #-0x70]
00000000006d7730	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d7734	sub	x23, x23, #0x4
00000000006d7738	sub	x24, x24, #0x18
00000000006d773c	cbnz	x26, 0x6d7594
00000000006d7740	ldp	x29, x30, [sp, #0x100]
00000000006d7744	ldp	x20, x19, [sp, #0xf0]
00000000006d7748	ldp	x22, x21, [sp, #0xe0]
00000000006d774c	ldp	x24, x23, [sp, #0xd0]
00000000006d7750	ldp	x26, x25, [sp, #0xc0]
00000000006d7754	ldp	x28, x27, [sp, #0xb0]
00000000006d7758	add	sp, sp, #0x110
00000000006d775c	ret
00000000006d7760	mov	x19, x0
00000000006d7764	ldrsb	w8, [sp, #0x1f]
00000000006d7768	tbz	w8, #0x1f, 0x6d777c
00000000006d776c	ldr	x0, [sp, #0x8]
00000000006d7770	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d7774	b	0x6d777c
00000000006d7778	mov	x19, x0
00000000006d777c	ldrsb	w8, [sp, #0x87]
00000000006d7780	tbz	w8, #0x1f, 0x6d7794
00000000006d7784	ldr	x0, [sp, #0x70]
00000000006d7788	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d778c	b	0x6d7794
00000000006d7790	mov	x19, x0
00000000006d7794	ldrsb	w8, [sp, #0x67]
00000000006d7798	tbz	w8, #0x1f, 0x6d77ac
00000000006d779c	ldr	x0, [sp, #0x50]
00000000006d77a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d77a4	b	0x6d77ac
00000000006d77a8	mov	x19, x0
00000000006d77ac	ldrsb	w8, [sp, #0x37]
00000000006d77b0	tbz	w8, #0x1f, 0x6d77c4
00000000006d77b4	ldr	x0, [sp, #0x20]
00000000006d77b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d77bc	b	0x6d77c4
00000000006d77c0	mov	x19, x0
00000000006d77c4	ldrsb	w8, [sp, #0x4f]
00000000006d77c8	tbz	w8, #0x1f, 0x6d77d4
00000000006d77cc	ldr	x0, [sp, #0x38]
00000000006d77d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d77d4	mov	x0, x19
00000000006d77d8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000006d77dc	mov	x19, x0
00000000006d77e0	ldursb	w8, [x29, #-0x59]
00000000006d77e4	tbz	w8, #0x1f, 0x6d77d4
00000000006d77e8	ldur	x0, [x29, #-0x70]
00000000006d77ec	b	0x6d77d0
```

### `ccLogOrganizer::StartSectionHeader(ccXmlWriter&, int) const`

- **符号原名**：`__ZNK14ccLogOrganizer18StartSectionHeaderER11ccXmlWriteri`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：159 行

```asm
00000000006d6d40	sub	sp, sp, #0x80
00000000006d6d44	stp	x22, x21, [sp, #0x50]
00000000006d6d48	stp	x20, x19, [sp, #0x60]
00000000006d6d4c	stp	x29, x30, [sp, #0x70]
00000000006d6d50	add	x29, sp, #0x70
00000000006d6d54	mov	x19, x1
00000000006d6d58	adrp	x8, 718 ; 0x9a4000
00000000006d6d5c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006d6d60	ldr	x8, [x8]
00000000006d6d64	stur	x8, [x29, #-0x28]
00000000006d6d68	mov	w8, #0x88
00000000006d6d6c	ldp	x9, x10, [x0, #0x8]
00000000006d6d70	smaddl	x22, w2, w8, x9
00000000006d6d74	sub	x8, x10, x9
00000000006d6d78	asr	x8, x8, #3
00000000006d6d7c	mov	x9, #-0xf0f0f0f0f0f0f10
00000000006d6d80	movk	x9, #0xf0f1
00000000006d6d84	mul	x8, x8, x9
00000000006d6d88	subs	x8, x8, #0x1
00000000006d6d8c	b.hi	0x6d6da0
00000000006d6d90	ldrsb	w9, [x22, #0x17]
00000000006d6d94	tbnz	w9, #0x1f, 0x6d6f6c
00000000006d6d98	and	x9, x9, #0xff
00000000006d6d9c	cbz	x9, 0x6d6f74
00000000006d6da0	sxtw	x9, w2
00000000006d6da4	ldrb	w10, [x0, #0x21]
00000000006d6da8	add	w11, w2, #0x2
00000000006d6dac	cmp	x8, x9
00000000006d6db0	csinc	w8, w11, wzr, ne
00000000006d6db4	cmp	w10, #0x0
00000000006d6db8	csinc	w20, w8, w2, ne
00000000006d6dbc	adrp	x1, 615 ; 0x93d000
00000000006d6dc0	add	x1, x1, #0x8d ; literal pool for: "Section"
00000000006d6dc4	add	x0, sp, #0x18
00000000006d6dc8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d6dcc	add	x1, sp, #0x18
00000000006d6dd0	mov	x0, x19
00000000006d6dd4	mov	w2, #0x1
00000000006d6dd8	bl	__ZN11ccXmlWriter12StartSectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
00000000006d6ddc	ldrsb	w8, [sp, #0x2f]
00000000006d6de0	tbz	w8, #0x1f, 0x6d6dec
00000000006d6de4	ldr	x0, [sp, #0x18]
00000000006d6de8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d6dec	adrp	x1, 615 ; 0x93d000
00000000006d6df0	add	x1, x1, #0xc2 ; literal pool for: "#%d"
00000000006d6df4	add	x8, sp, #0x18
00000000006d6df8	mov	x0, x20
00000000006d6dfc	bl	__ZN2cs8NumToStrEiPKc
00000000006d6e00	ldrsb	w8, [x22, #0x17]
00000000006d6e04	tbnz	w8, #0x1f, 0x6d6e14
00000000006d6e08	and	x8, x8, #0xff
00000000006d6e0c	cbnz	x8, 0x6d6e1c
00000000006d6e10	b	0x6d6efc
00000000006d6e14	ldr	x8, [x22, #0x8]
00000000006d6e18	cbz	x8, 0x6d6efc
00000000006d6e1c	ldrb	w8, [sp, #0x2f]
00000000006d6e20	sxtb	w9, w8
00000000006d6e24	ldr	x10, [sp, #0x20]
00000000006d6e28	cmp	w9, #0x0
00000000006d6e2c	csel	x20, x10, x8, lt
00000000006d6e30	add	x1, x20, #0x1
00000000006d6e34	mov	x21, sp
00000000006d6e38	mov	x0, sp
00000000006d6e3c	add	x2, sp, #0x30
00000000006d6e40	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000006d6e44	ldrsb	w8, [sp, #0x17]
00000000006d6e48	ldr	x9, [sp]
00000000006d6e4c	cmp	w8, #0x0
00000000006d6e50	csel	x21, x9, x21, lt
00000000006d6e54	cbz	x20, 0x6d6e78
00000000006d6e58	ldrsb	w8, [sp, #0x2f]
00000000006d6e5c	ldr	x9, [sp, #0x18]
00000000006d6e60	cmp	w8, #0x0
00000000006d6e64	add	x8, sp, #0x18
00000000006d6e68	csel	x1, x9, x8, lt
00000000006d6e6c	mov	x0, x21
00000000006d6e70	mov	x2, x20
00000000006d6e74	bl	0x889694 ; symbol stub for: _memmove
00000000006d6e78	mov	w8, #0x20
00000000006d6e7c	strh	w8, [x21, x20]
00000000006d6e80	ldrb	w8, [x22, #0x17]
00000000006d6e84	sxtb	w9, w8
00000000006d6e88	ldp	x10, x11, [x22]
00000000006d6e8c	cmp	w9, #0x0
00000000006d6e90	csel	x1, x10, x22, lt
00000000006d6e94	csel	x2, x11, x8, lt
00000000006d6e98	mov	x0, sp
00000000006d6e9c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006d6ea0	add	x8, sp, #0x18
00000000006d6ea4	add	x20, x8, #0x8
00000000006d6ea8	ldp	x21, x8, [x0]
00000000006d6eac	str	x8, [sp, #0x38]
00000000006d6eb0	ldur	x8, [x0, #0xf]
00000000006d6eb4	stur	x8, [sp, #0x3f]
00000000006d6eb8	ldrb	w22, [x0, #0x17]
00000000006d6ebc	stp	xzr, xzr, [x0, #0x8]
00000000006d6ec0	str	xzr, [x0]
00000000006d6ec4	ldrsb	w8, [sp, #0x2f]
00000000006d6ec8	tbz	w8, #0x1f, 0x6d6ed4
00000000006d6ecc	ldr	x0, [sp, #0x18]
00000000006d6ed0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d6ed4	str	x21, [sp, #0x18]
00000000006d6ed8	ldr	x8, [sp, #0x38]
00000000006d6edc	str	x8, [x20]
00000000006d6ee0	ldur	x8, [sp, #0x3f]
00000000006d6ee4	stur	x8, [x20, #0x7]
00000000006d6ee8	strb	w22, [sp, #0x2f]
00000000006d6eec	ldrsb	w8, [sp, #0x17]
00000000006d6ef0	tbz	w8, #0x1f, 0x6d6efc
00000000006d6ef4	ldr	x0, [sp]
00000000006d6ef8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d6efc	add	x1, sp, #0x18
00000000006d6f00	mov	x0, x19
00000000006d6f04	bl	__ZN11ccXmlWriter8SendLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006d6f08	ldrb	w8, [x19, #0x8]
00000000006d6f0c	cbz	w8, 0x6d6f2c
00000000006d6f10	ldr	x0, [x19]
00000000006d6f14	mov	w8, #0x3e
00000000006d6f18	strb	w8, [sp]
00000000006d6f1c	mov	x1, sp
00000000006d6f20	mov	w2, #0x1
00000000006d6f24	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d6f28	strb	wzr, [x19, #0x8]
00000000006d6f2c	ldrsb	w8, [sp, #0x2f]
00000000006d6f30	tbz	w8, #0x1f, 0x6d6f3c
00000000006d6f34	ldr	x0, [sp, #0x18]
00000000006d6f38	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d6f3c	mov	w0, #0x1
00000000006d6f40	ldur	x8, [x29, #-0x28]
00000000006d6f44	adrp	x9, 718 ; 0x9a4000
00000000006d6f48	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006d6f4c	ldr	x9, [x9]
00000000006d6f50	cmp	x9, x8
00000000006d6f54	b.ne	0x6d6f7c
00000000006d6f58	ldp	x29, x30, [sp, #0x70]
00000000006d6f5c	ldp	x20, x19, [sp, #0x60]
00000000006d6f60	ldp	x22, x21, [sp, #0x50]
00000000006d6f64	add	sp, sp, #0x80
00000000006d6f68	ret
00000000006d6f6c	ldr	x9, [x22, #0x8]
00000000006d6f70	cbnz	x9, 0x6d6da0
00000000006d6f74	mov	w0, #0x0
00000000006d6f78	b	0x6d6f40
00000000006d6f7c	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000006d6f80	mov	x19, x0
00000000006d6f84	ldrsb	w8, [sp, #0x17]
00000000006d6f88	tbz	w8, #0x1f, 0x6d6fa4
00000000006d6f8c	ldr	x0, [sp]
00000000006d6f90	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d6f94	b	0x6d6fa4
00000000006d6f98	b	0x6d6fa0
00000000006d6f9c	b	0x6d6fa0
00000000006d6fa0	mov	x19, x0
00000000006d6fa4	ldrsb	w8, [sp, #0x2f]
00000000006d6fa8	tbz	w8, #0x1f, 0x6d6fb4
00000000006d6fac	ldr	x0, [sp, #0x18]
00000000006d6fb0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d6fb4	mov	x0, x19
00000000006d6fb8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccLogOrganizer::DumpXmlSection_Unsorted(ccXmlWriter&, int) const`

- **符号原名**：`__ZNK14ccLogOrganizer23DumpXmlSection_UnsortedER11ccXmlWriteri`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：109 行

```asm
00000000006d6fbc	sub	sp, sp, #0xb0
00000000006d6fc0	stp	x26, x25, [sp, #0x60]
00000000006d6fc4	stp	x24, x23, [sp, #0x70]
00000000006d6fc8	stp	x22, x21, [sp, #0x80]
00000000006d6fcc	stp	x20, x19, [sp, #0x90]
00000000006d6fd0	stp	x29, x30, [sp, #0xa0]
00000000006d6fd4	add	x29, sp, #0xa0
00000000006d6fd8	ldr	x8, [x0, #0x8]
00000000006d6fdc	mov	w9, #0x88
00000000006d6fe0	smaddl	x23, w2, w9, x8
00000000006d6fe4	ldr	x8, [x23, #0x78]!
00000000006d6fe8	ldur	x20, [x23, #-0x8]
00000000006d6fec	cmp	x20, x8
00000000006d6ff0	b.eq	0x6d7104
00000000006d6ff4	mov	x19, x1
00000000006d6ff8	add	x24, sp, #0x40
00000000006d6ffc	add	x25, sp, #0x8
00000000006d7000	mov	w26, #0x203a
00000000006d7004	add	x0, x20, #0x18
00000000006d7008	add	x8, sp, #0x40
00000000006d700c	bl	__ZN14ccLogOrganizer20ConcatenateLocationsERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE
00000000006d7010	ldrb	w8, [sp, #0x57]
00000000006d7014	sxtb	w9, w8
00000000006d7018	ldr	x10, [sp, #0x48]
00000000006d701c	cmp	w9, #0x0
00000000006d7020	csel	x21, x10, x8, lt
00000000006d7024	cbz	x21, 0x6d70d8
00000000006d7028	add	x1, x21, #0x2
00000000006d702c	add	x0, sp, #0x8
00000000006d7030	sub	x2, x29, #0x48
00000000006d7034	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000006d7038	ldrsb	w8, [sp, #0x1f]
00000000006d703c	ldr	x9, [sp, #0x8]
00000000006d7040	cmp	w8, #0x0
00000000006d7044	csel	x22, x9, x25, lt
00000000006d7048	ldrsb	w8, [sp, #0x57]
00000000006d704c	ldr	x9, [sp, #0x40]
00000000006d7050	cmp	w8, #0x0
00000000006d7054	csel	x1, x9, x24, lt
00000000006d7058	mov	x0, x22
00000000006d705c	mov	x2, x21
00000000006d7060	bl	0x889694 ; symbol stub for: _memmove
00000000006d7064	add	x8, x22, x21
00000000006d7068	strh	w26, [x8]
00000000006d706c	strb	wzr, [x8, #0x2]
00000000006d7070	ldrb	w8, [x20, #0x17]
00000000006d7074	sxtb	w9, w8
00000000006d7078	ldp	x10, x11, [x20]
00000000006d707c	cmp	w9, #0x0
00000000006d7080	csel	x1, x10, x20, lt
00000000006d7084	csel	x2, x11, x8, lt
00000000006d7088	add	x0, sp, #0x8
00000000006d708c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006d7090	ldr	q0, [x0]
00000000006d7094	str	q0, [sp, #0x20]
00000000006d7098	ldr	x8, [x0, #0x10]
00000000006d709c	str	x8, [sp, #0x30]
00000000006d70a0	stp	xzr, xzr, [x0, #0x8]
00000000006d70a4	str	xzr, [x0]
00000000006d70a8	add	x1, sp, #0x20
00000000006d70ac	mov	x0, x19
00000000006d70b0	bl	__ZN11ccXmlWriter8SendLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006d70b4	ldrsb	w8, [sp, #0x37]
00000000006d70b8	tbz	w8, #0x1f, 0x6d70c4
00000000006d70bc	ldr	x0, [sp, #0x20]
00000000006d70c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d70c4	ldrsb	w8, [sp, #0x1f]
00000000006d70c8	tbz	w8, #0x1f, 0x6d70e4
00000000006d70cc	ldr	x0, [sp, #0x8]
00000000006d70d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d70d4	b	0x6d70e4
00000000006d70d8	mov	x0, x19
00000000006d70dc	mov	x1, x20
00000000006d70e0	bl	__ZN11ccXmlWriter8SendLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006d70e4	ldrsb	w8, [sp, #0x57]
00000000006d70e8	tbz	w8, #0x1f, 0x6d70f4
00000000006d70ec	ldr	x0, [sp, #0x40]
00000000006d70f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d70f4	add	x20, x20, #0x30
00000000006d70f8	ldr	x8, [x23]
00000000006d70fc	cmp	x20, x8
00000000006d7100	b.ne	0x6d7004
00000000006d7104	ldp	x29, x30, [sp, #0xa0]
00000000006d7108	ldp	x20, x19, [sp, #0x90]
00000000006d710c	ldp	x22, x21, [sp, #0x80]
00000000006d7110	ldp	x24, x23, [sp, #0x70]
00000000006d7114	ldp	x26, x25, [sp, #0x60]
00000000006d7118	add	sp, sp, #0xb0
00000000006d711c	ret
00000000006d7120	b	0x6d712c
00000000006d7124	mov	x19, x0
00000000006d7128	b	0x6d7148
00000000006d712c	mov	x19, x0
00000000006d7130	b	0x6d7158
00000000006d7134	mov	x19, x0
00000000006d7138	ldrsb	w8, [sp, #0x37]
00000000006d713c	tbz	w8, #0x1f, 0x6d7148
00000000006d7140	ldr	x0, [sp, #0x20]
00000000006d7144	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d7148	ldrsb	w8, [sp, #0x1f]
00000000006d714c	tbz	w8, #0x1f, 0x6d7158
00000000006d7150	ldr	x0, [sp, #0x8]
00000000006d7154	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d7158	ldrsb	w8, [sp, #0x57]
00000000006d715c	tbz	w8, #0x1f, 0x6d7168
00000000006d7160	ldr	x0, [sp, #0x40]
00000000006d7164	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d7168	mov	x0, x19
00000000006d716c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccLogOrganizer::DumpToXmlOrText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool) const`

- **符号原名**：`__ZNK14ccLogOrganizer15DumpToXmlOrTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
00000000006d77f0	stp	x22, x21, [sp, #-0x30]!
00000000006d77f4	stp	x20, x19, [sp, #0x10]
00000000006d77f8	stp	x29, x30, [sp, #0x20]
00000000006d77fc	add	x29, sp, #0x20
00000000006d7800	sub	sp, sp, #0x240
00000000006d7804	mov	x20, x2
00000000006d7808	mov	x21, x1
00000000006d780c	mov	x19, x0
00000000006d7810	adrp	x8, 717 ; 0x9a4000
00000000006d7814	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006d7818	ldr	x8, [x8]
00000000006d781c	stur	x8, [x29, #-0x28]
00000000006d7820	ldrsb	w8, [x1, #0x17]
00000000006d7824	ldr	x9, [x1]
00000000006d7828	cmp	w8, #0x0
00000000006d782c	csel	x1, x9, x1, lt
00000000006d7830	mov	x0, sp
00000000006d7834	mov	w2, #0x10
00000000006d7838	bl	__ZNSt3__114basic_ofstreamIcNS_11char_traitsIcEEEC1EPKcj
00000000006d783c	ldrsb	w8, [x21, #0x17]
00000000006d7840	tbnz	w8, #0x1f, 0x6d7854
00000000006d7844	and	x8, x8, #0xff
00000000006d7848	cmp	w8, #0x4
00000000006d784c	b.hi	0x6d7864
00000000006d7850	b	0x6d7890
00000000006d7854	ldr	x8, [x21, #0x8]
00000000006d7858	cmp	x8, #0x4
00000000006d785c	b.ls	0x6d7890
00000000006d7860	ldr	x21, [x21]
00000000006d7864	add	x8, x21, x8
00000000006d7868	sub	x0, x8, #0x4
00000000006d786c	adrp	x1, 593 ; 0x928000
00000000006d7870	add	x1, x1, #0x60b ; literal pool for: ".xml"
00000000006d7874	mov	w2, #0x0
00000000006d7878	bl	__ZN2cs14str_startsWithEPKcS1_NS_11csMatchCaseE
00000000006d787c	cbz	w0, 0x6d7890
00000000006d7880	mov	x1, sp
00000000006d7884	mov	x0, x19
00000000006d7888	bl	__ZNK14ccLogOrganizer7DumpXmlERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE
00000000006d788c	b	0x6d78a0
00000000006d7890	mov	x1, sp
00000000006d7894	mov	x0, x19
00000000006d7898	mov	x2, x20
00000000006d789c	bl	__ZNK14ccLogOrganizer10DumpNonXmlERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb
00000000006d78a0	adrp	x19, 717 ; 0x9a4000
00000000006d78a4	ldr	x19, [x19, #0xa00] ; literal pool symbol address: __ZTTNSt3__114basic_ofstreamIcNS_11char_traitsIcEEEE
00000000006d78a8	ldr	x8, [x19]
00000000006d78ac	str	x8, [sp]
00000000006d78b0	ldr	x9, [x19, #0x18]
00000000006d78b4	ldur	x8, [x8, #-0x18]
00000000006d78b8	mov	x20, sp
00000000006d78bc	str	x9, [x20, x8]
00000000006d78c0	add	x0, x20, #0x8
00000000006d78c4	bl	0x888df4 ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEED1Ev
00000000006d78c8	add	x1, x19, #0x8
00000000006d78cc	mov	x0, sp
00000000006d78d0	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000006d78d4	add	x0, x20, #0x1a0
00000000006d78d8	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000006d78dc	ldur	x8, [x29, #-0x28]
00000000006d78e0	adrp	x9, 717 ; 0x9a4000
00000000006d78e4	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006d78e8	ldr	x9, [x9]
00000000006d78ec	cmp	x9, x8
00000000006d78f0	b.ne	0x6d7908
00000000006d78f4	add	sp, sp, #0x240
00000000006d78f8	ldp	x29, x30, [sp, #0x20]
00000000006d78fc	ldp	x20, x19, [sp, #0x10]
00000000006d7900	ldp	x22, x21, [sp], #0x30
00000000006d7904	ret
00000000006d7908	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000006d790c	mov	x19, x0
00000000006d7910	mov	x0, sp
00000000006d7914	bl	__ZNSt3__114basic_ofstreamIcNS_11char_traitsIcEEED1Ev
00000000006d7918	mov	x0, x19
00000000006d791c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccLogOrganizer::MakeNote(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14ccLogOrganizer8MakeNoteERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
00000000006d5d18	sub	sp, sp, #0x70
00000000006d5d1c	stp	x22, x21, [sp, #0x40]
00000000006d5d20	stp	x20, x19, [sp, #0x50]
00000000006d5d24	stp	x29, x30, [sp, #0x60]
00000000006d5d28	add	x29, sp, #0x60
00000000006d5d2c	mov	x19, x1
00000000006d5d30	mov	x20, x0
00000000006d5d34	mov	x21, x0
00000000006d5d38	ldp	x8, x22, [x21, #0x8]!
00000000006d5d3c	cmp	x8, x22
00000000006d5d40	b.ne	0x6d5da4
00000000006d5d44	adrp	x1, 576 ; 0x915000
00000000006d5d48	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000006d5d4c	add	x0, sp, #0x8
00000000006d5d50	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d5d54	ldp	x9, x8, [x20, #0x8]
00000000006d5d58	sub	x8, x8, x9
00000000006d5d5c	asr	x8, x8, #3
00000000006d5d60	mov	x9, #-0xf0f0f0f0f0f0f10
00000000006d5d64	movk	x9, #0xf0f1
00000000006d5d68	mov	x10, #0x1
00000000006d5d6c	madd	x1, x8, x9, x10
00000000006d5d70	mov	x0, x21
00000000006d5d74	bl	__ZNSt3__16vectorIN14ccLogOrganizer7SectionENS_9allocatorIS2_EEE6resizeEm
00000000006d5d78	ldr	x8, [x20, #0x10]
00000000006d5d7c	sub	x0, x8, #0x88
00000000006d5d80	mov	w9, #0x1
00000000006d5d84	sturb	w9, [x8, #-0x70]
00000000006d5d88	add	x1, sp, #0x8
00000000006d5d8c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000006d5d90	ldrsb	w8, [sp, #0x1f]
00000000006d5d94	tbz	w8, #0x1f, 0x6d5da0
00000000006d5d98	ldr	x0, [sp, #0x8]
00000000006d5d9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d5da0	ldr	x22, [x20, #0x10]
00000000006d5da4	add	x2, x20, #0x28
00000000006d5da8	add	x20, sp, #0x8
00000000006d5dac	add	x0, sp, #0x8
00000000006d5db0	mov	x1, x19
00000000006d5db4	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_6vectorIS6_NS4_IS6_EEEEEC2B8ue170006IRKS6_RS9_LPv0EEEOT_OT0_
00000000006d5db8	sub	x0, x22, #0x18
00000000006d5dbc	add	x1, sp, #0x8
00000000006d5dc0	bl	__ZNSt3__16vectorINS_4pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS0_IS7_NS5_IS7_EEEEEENS5_ISA_EEE9push_backB8ue170006ERKSA_
00000000006d5dc4	add	x8, x20, #0x18
00000000006d5dc8	stur	x8, [x29, #-0x28]
00000000006d5dcc	sub	x0, x29, #0x28
00000000006d5dd0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000006d5dd4	ldrsb	w8, [sp, #0x1f]
00000000006d5dd8	tbz	w8, #0x1f, 0x6d5de4
00000000006d5ddc	ldr	x0, [sp, #0x8]
00000000006d5de0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d5de4	ldp	x29, x30, [sp, #0x60]
00000000006d5de8	ldp	x20, x19, [sp, #0x50]
00000000006d5dec	ldp	x22, x21, [sp, #0x40]
00000000006d5df0	add	sp, sp, #0x70
00000000006d5df4	ret
00000000006d5df8	mov	x19, x0
00000000006d5dfc	ldrsb	w8, [sp, #0x1f]
00000000006d5e00	tbz	w8, #0x1f, 0x6d5e1c
00000000006d5e04	ldr	x0, [sp, #0x8]
00000000006d5e08	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d5e0c	b	0x6d5e1c
00000000006d5e10	mov	x19, x0
00000000006d5e14	add	x0, sp, #0x8
00000000006d5e18	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_6vectorIS6_NS4_IS6_EEEEED1Ev
00000000006d5e1c	mov	x0, x19
00000000006d5e20	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccLogOrganizer::ConcatenateLocations(std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)`

- **符号原名**：`__ZN14ccLogOrganizer20ConcatenateLocationsERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
00000000006d6294	stp	x22, x21, [sp, #-0x30]!
00000000006d6298	stp	x20, x19, [sp, #0x10]
00000000006d629c	stp	x29, x30, [sp, #0x20]
00000000006d62a0	add	x29, sp, #0x20
00000000006d62a4	mov	x19, x8
00000000006d62a8	stp	xzr, xzr, [x8]
00000000006d62ac	str	xzr, [x8, #0x10]
00000000006d62b0	ldp	x21, x8, [x0]
00000000006d62b4	cmp	x21, x8
00000000006d62b8	b.eq	0x6d6314
00000000006d62bc	mov	x20, x0
00000000006d62c0	ldrb	w8, [x19, #0x17]
00000000006d62c4	sxtb	w9, w8
00000000006d62c8	ldr	x10, [x19, #0x8]
00000000006d62cc	cmp	w9, #0x0
00000000006d62d0	csel	x8, x10, x8, lt
00000000006d62d4	cbz	x8, 0x6d62e4
00000000006d62d8	mov	x0, x19
00000000006d62dc	mov	w1, #0x2f
00000000006d62e0	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000006d62e4	ldrb	w8, [x21, #0x17]
00000000006d62e8	sxtb	w9, w8
00000000006d62ec	ldp	x10, x11, [x21]
00000000006d62f0	cmp	w9, #0x0
00000000006d62f4	csel	x1, x10, x21, lt
00000000006d62f8	csel	x2, x11, x8, lt
00000000006d62fc	mov	x0, x19
00000000006d6300	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006d6304	add	x21, x21, #0x18
00000000006d6308	ldr	x8, [x20, #0x8]
00000000006d630c	cmp	x21, x8
00000000006d6310	b.ne	0x6d62c0
00000000006d6314	ldp	x29, x30, [sp, #0x20]
00000000006d6318	ldp	x20, x19, [sp, #0x10]
00000000006d631c	ldp	x22, x21, [sp], #0x30
00000000006d6320	ret
00000000006d6324	mov	x20, x0
00000000006d6328	ldrsb	w8, [x19, #0x17]
00000000006d632c	tbz	w8, #0x1f, 0x6d6338
00000000006d6330	ldr	x0, [x19]
00000000006d6334	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d6338	mov	x0, x20
00000000006d633c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccLogOrganizer::StartSummarySection()`

- **符号原名**：`__ZN14ccLogOrganizer19StartSummarySectionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000006d593c	sub	sp, sp, #0x40
00000000006d5940	stp	x20, x19, [sp, #0x20]
00000000006d5944	stp	x29, x30, [sp, #0x30]
00000000006d5948	add	x29, sp, #0x30
00000000006d594c	mov	x19, x0
00000000006d5950	mov	w8, #0x1
00000000006d5954	strb	w8, [x0, #0x21]
00000000006d5958	adrp	x1, 616 ; 0x93d000
00000000006d595c	add	x1, x1, #0x20 ; literal pool for: "Summary"
00000000006d5960	add	x0, sp, #0x8
00000000006d5964	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d5968	mov	x0, x19
00000000006d596c	ldp	x8, x9, [x0, #0x8]!
00000000006d5970	sub	x8, x9, x8
00000000006d5974	asr	x8, x8, #3
00000000006d5978	mov	x9, #-0xf0f0f0f0f0f0f10
00000000006d597c	movk	x9, #0xf0f1
00000000006d5980	mov	x10, #0x1
00000000006d5984	madd	x1, x8, x9, x10
00000000006d5988	bl	__ZNSt3__16vectorIN14ccLogOrganizer7SectionENS_9allocatorIS2_EEE6resizeEm
00000000006d598c	ldr	x8, [x19, #0x10]
00000000006d5990	sub	x0, x8, #0x88
00000000006d5994	sturb	wzr, [x8, #-0x70]
00000000006d5998	add	x1, sp, #0x8
00000000006d599c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000006d59a0	ldrsb	w8, [sp, #0x1f]
00000000006d59a4	tbz	w8, #0x1f, 0x6d59b0
00000000006d59a8	ldr	x0, [sp, #0x8]
00000000006d59ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d59b0	add	x0, x19, #0x28
00000000006d59b4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE7__clearB8ue170006Ev
00000000006d59b8	ldp	x29, x30, [sp, #0x30]
00000000006d59bc	ldp	x20, x19, [sp, #0x20]
00000000006d59c0	add	sp, sp, #0x40
00000000006d59c4	ret
00000000006d59c8	mov	x19, x0
00000000006d59cc	ldrsb	w8, [sp, #0x1f]
00000000006d59d0	tbz	w8, #0x1f, 0x6d59dc
00000000006d59d4	ldr	x0, [sp, #0x8]
00000000006d59d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d59dc	mov	x0, x19
00000000006d59e0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccLogOrganizer::StartSection(bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14ccLogOrganizer12StartSectionEbRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000006d584c	stp	x22, x21, [sp, #-0x30]!
00000000006d5850	stp	x20, x19, [sp, #0x10]
00000000006d5854	stp	x29, x30, [sp, #0x20]
00000000006d5858	add	x29, sp, #0x20
00000000006d585c	mov	x19, x2
00000000006d5860	mov	x20, x1
00000000006d5864	mov	x21, x0
00000000006d5868	ldp	x8, x9, [x21, #0x8]!
00000000006d586c	sub	x8, x9, x8
00000000006d5870	asr	x8, x8, #3
00000000006d5874	mov	x9, #-0xf0f0f0f0f0f0f10
00000000006d5878	movk	x9, #0xf0f1
00000000006d587c	mov	x10, #0x1
00000000006d5880	madd	x1, x8, x9, x10
00000000006d5884	mov	x0, x21
00000000006d5888	bl	__ZNSt3__16vectorIN14ccLogOrganizer7SectionENS_9allocatorIS2_EEE6resizeEm
00000000006d588c	ldr	x8, [x21, #0x8]
00000000006d5890	sub	x0, x8, #0x88
00000000006d5894	sturb	w20, [x8, #-0x70]
00000000006d5898	mov	x1, x19
00000000006d589c	ldp	x29, x30, [sp, #0x20]
00000000006d58a0	ldp	x20, x19, [sp, #0x10]
00000000006d58a4	ldp	x22, x21, [sp], #0x30
00000000006d58a8	b	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
```

### `ccLogOrganizer::~ccLogOrganizer()`

- **符号原名**：`__ZN14ccLogOrganizerD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000006d80d0	sub	sp, sp, #0x30
00000000006d80d4	stp	x20, x19, [sp, #0x10]
00000000006d80d8	stp	x29, x30, [sp, #0x20]
00000000006d80dc	add	x29, sp, #0x20
00000000006d80e0	mov	x19, x0
00000000006d80e4	adrp	x8, 766 ; 0x9d6000
00000000006d80e8	add	x8, x8, #0x318
00000000006d80ec	add	x8, x8, #0x10
00000000006d80f0	mov	x20, x0
00000000006d80f4	str	x8, [x20], #0x8
00000000006d80f8	add	x8, x0, #0x28
00000000006d80fc	str	x8, [sp, #0x8]
00000000006d8100	add	x0, sp, #0x8
00000000006d8104	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000006d8108	str	x20, [sp, #0x8]
00000000006d810c	add	x0, sp, #0x8
00000000006d8110	bl	__ZNSt3__16vectorIN14ccLogOrganizer7SectionENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000006d8114	mov	x0, x19
00000000006d8118	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d811c	ldp	x29, x30, [sp, #0x20]
00000000006d8120	ldp	x20, x19, [sp, #0x10]
00000000006d8124	add	sp, sp, #0x30
00000000006d8128	ret
```

### `ccLogOrganizer::~ccLogOrganizer()`

- **符号原名**：`__ZN14ccLogOrganizerD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000006d8078	sub	sp, sp, #0x30
00000000006d807c	stp	x20, x19, [sp, #0x10]
00000000006d8080	stp	x29, x30, [sp, #0x20]
00000000006d8084	add	x29, sp, #0x20
00000000006d8088	mov	x19, x0
00000000006d808c	adrp	x8, 766 ; 0x9d6000
00000000006d8090	add	x8, x8, #0x318
00000000006d8094	add	x8, x8, #0x10
00000000006d8098	mov	x20, x0
00000000006d809c	str	x8, [x20], #0x8
00000000006d80a0	add	x8, x0, #0x28
00000000006d80a4	str	x8, [sp, #0x8]
00000000006d80a8	add	x0, sp, #0x8
00000000006d80ac	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000006d80b0	str	x20, [sp, #0x8]
00000000006d80b4	add	x0, sp, #0x8
00000000006d80b8	bl	__ZNSt3__16vectorIN14ccLogOrganizer7SectionENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000006d80bc	mov	x0, x19
00000000006d80c0	ldp	x29, x30, [sp, #0x20]
00000000006d80c4	ldp	x20, x19, [sp, #0x10]
00000000006d80c8	add	sp, sp, #0x30
00000000006d80cc	ret
```

### `ccLogOrganizer::NumberMessages_Distinct(ccLogOrganizer::Levels) const`

- **符号原名**：`__ZNK14ccLogOrganizer23NumberMessages_DistinctENS_6LevelsE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000006d5810	ldp	x8, x9, [x0, #0x8]
00000000006d5814	cmp	x8, x9
00000000006d5818	b.eq	0x6d5844
00000000006d581c	mov	w0, #0x0
00000000006d5820	mov	w10, #0x18
00000000006d5824	umull	x10, w1, w10
00000000006d5828	add	x10, x10, #0x38
00000000006d582c	ldr	w11, [x8, x10]
00000000006d5830	add	w0, w0, w11
00000000006d5834	add	x8, x8, #0x88
00000000006d5838	cmp	x8, x9
00000000006d583c	b.ne	0x6d582c
00000000006d5840	ret
00000000006d5844	mov	w0, #0x0
00000000006d5848	ret
```

### `ccLogOrganizer::NumberMessages_Total(ccLogOrganizer::Levels) const`

- **符号原名**：`__ZNK14ccLogOrganizer20NumberMessages_TotalENS_6LevelsE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000006d57d8	ldp	x8, x9, [x0, #0x8]
00000000006d57dc	cmp	x8, x9
00000000006d57e0	b.eq	0x6d5808
00000000006d57e4	mov	w0, #0x0
00000000006d57e8	ubfiz	x10, x1, #2, #32
00000000006d57ec	add	x10, x10, #0x1c
00000000006d57f0	ldr	w11, [x8, x10]
00000000006d57f4	add	w0, w11, w0
00000000006d57f8	add	x8, x8, #0x88
00000000006d57fc	cmp	x8, x9
00000000006d5800	b.ne	0x6d57f0
00000000006d5804	ret
00000000006d5808	mov	w0, #0x0
00000000006d580c	ret
```

### `ccLogOrganizer::IsEmpty() const`

- **符号原名**：`__ZNK14ccLogOrganizer7IsEmptyEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006d57a4	ldp	x9, x8, [x0, #0x8]
00000000006d57a8	cmp	x9, x8
00000000006d57ac	b.eq	0x6d57d0
00000000006d57b0	add	x9, x9, #0x88
00000000006d57b4	ldp	x10, x11, [x9, #-0x18]
00000000006d57b8	cmp	x10, x11
00000000006d57bc	cset	w0, eq
00000000006d57c0	ccmp	x9, x8, #0x4, eq
00000000006d57c4	add	x9, x9, #0x88
00000000006d57c8	b.ne	0x6d57b4
00000000006d57cc	ret
00000000006d57d0	mov	w0, #0x1
00000000006d57d4	ret
```

### `ccLogOrganizer::ccLogOrganizer(bool)`

- **符号原名**：`__ZN14ccLogOrganizerC2Eb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000006d5754	adrp	x8, 769 ; 0x9d6000
00000000006d5758	add	x8, x8, #0x318
00000000006d575c	add	x8, x8, #0x10
00000000006d5760	stp	x8, xzr, [x0]
00000000006d5764	stp	xzr, xzr, [x0, #0x10]
00000000006d5768	strb	w1, [x0, #0x20]
00000000006d576c	strb	wzr, [x0, #0x21]
00000000006d5770	stp	xzr, xzr, [x0, #0x30]
00000000006d5774	str	xzr, [x0, #0x28]
00000000006d5778	ret
```

### `ccLogOrganizer::ccLogOrganizer(bool)`

- **符号原名**：`__ZN14ccLogOrganizerC1Eb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000006d577c	adrp	x8, 769 ; 0x9d6000
00000000006d5780	add	x8, x8, #0x318
00000000006d5784	add	x8, x8, #0x10
00000000006d5788	stp	x8, xzr, [x0]
00000000006d578c	stp	xzr, xzr, [x0, #0x10]
00000000006d5790	strb	w1, [x0, #0x20]
00000000006d5794	strb	wzr, [x0, #0x21]
00000000006d5798	stp	xzr, xzr, [x0, #0x30]
00000000006d579c	str	xzr, [x0, #0x28]
00000000006d57a0	ret
```

