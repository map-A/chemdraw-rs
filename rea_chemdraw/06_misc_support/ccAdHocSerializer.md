# 类反汇编规范：`ccAdHocSerializer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccAdHocSerializer::Pack_AbType(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, int const&) const` | 12 | Medium |
| `ccAdHocSerializer::Pack_set(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, ccSet const&) const` | 46 | Complex |
| `ccAdHocSerializer::Pack_setArray(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, ccSetArray const&) const` | 44 | Complex |
| `ccAdHocSerializer::Pack_string(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 30 | Medium |
| `ccAdHocSerializer::WriteItemsLength(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, int) const` | 28 | Medium |
| `ccAdHocSerializer::ReadItemsLength()` | 11 | Medium |
| `ccAdHocSerializer::SkipItem()` | 14 | Medium |
| `ccAdHocSerializer::Unpack_string(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 27 | Medium |
| `ccAdHocSerializer::Unpack_AbType(int&)` | 5 | Medium |
| `ccAdHocSerializer::Unpack_set(ccSet&)` | 29 | Medium |
| `ccAdHocSerializer::Unpack_setArray(ccSetArray&)` | 28 | Medium |
| `ccAdHocSerializer::~ccAdHocSerializer()` | 20 | Medium |
| `ccAdHocSerializer::GetPackPointer(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 37 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccAdHocSerializer::Pack_set(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, ccSet const&) const`

- **符号原名**：`__ZNK17ccAdHocSerializer8Pack_setERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
00000000000ab3c8	sub	sp, sp, #0xf0
00000000000ab3cc	stp	x20, x19, [sp, #0xd0]
00000000000ab3d0	stp	x29, x30, [sp, #0xe0]
00000000000ab3d4	add	x29, sp, #0xe0
00000000000ab3d8	mov	x19, x2
00000000000ab3dc	mov	x20, x0
00000000000ab3e0	ldr	x8, [x1]
00000000000ab3e4	ldur	x8, [x8, #-0x18]
00000000000ab3e8	add	x1, x1, x8
00000000000ab3ec	add	x0, sp, #0x8
00000000000ab3f0	mov	w2, #0x2
00000000000ab3f4	bl	__ZN23csBinaryStream_OnStreamC2ERNSt3__19basic_iosIcNS0_11char_traitsIcEEEEj
00000000000ab3f8	ldrh	w3, [x20]
00000000000ab3fc	cmp	w3, #0x32
00000000000ab400	b.lo	0xab418
00000000000ab404	add	x1, sp, #0x8
00000000000ab408	mov	x0, x19
00000000000ab40c	mov	w2, #0x1
00000000000ab410	bl	__ZN5ccSet9SerializeER14csBinaryStreamb
00000000000ab414	b	0xab428
00000000000ab418	add	x1, sp, #0x8
00000000000ab41c	mov	x0, x19
00000000000ab420	mov	w2, #0x1
00000000000ab424	bl	__ZNK5ccSet17Serialize_out_oldER14csBinaryStreambi
00000000000ab428	adrp	x8, 2323 ; 0x9be000
00000000000ab42c	add	x8, x8, #0x770
00000000000ab430	add	x8, x8, #0x10
00000000000ab434	str	x8, [sp, #0x8]
00000000000ab438	add	x19, sp, #0x8
00000000000ab43c	add	x0, x19, #0x18
00000000000ab440	bl	0x889010 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED1Ev
00000000000ab444	adrp	x8, 2322 ; 0x9bd000
00000000000ab448	add	x8, x8, #0x9b8
00000000000ab44c	add	x8, x8, #0x10
00000000000ab450	str	x8, [sp, #0x8]
00000000000ab454	add	x0, x19, #0x8
00000000000ab458	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
00000000000ab45c	ldp	x29, x30, [sp, #0xe0]
00000000000ab460	ldp	x20, x19, [sp, #0xd0]
00000000000ab464	add	sp, sp, #0xf0
00000000000ab468	ret
00000000000ab46c	mov	x19, x0
00000000000ab470	add	x0, sp, #0x8
00000000000ab474	bl	__ZN23csBinaryStream_OnStreamD1Ev
00000000000ab478	mov	x0, x19
00000000000ab47c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdHocSerializer::Pack_setArray(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, ccSetArray const&) const`

- **符号原名**：`__ZNK17ccAdHocSerializer13Pack_setArrayERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERK10ccSetArray`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000000ab480	sub	sp, sp, #0xf0
00000000000ab484	stp	x20, x19, [sp, #0xd0]
00000000000ab488	stp	x29, x30, [sp, #0xe0]
00000000000ab48c	add	x29, sp, #0xe0
00000000000ab490	mov	x19, x2
00000000000ab494	mov	x20, x0
00000000000ab498	ldr	x8, [x1]
00000000000ab49c	ldur	x8, [x8, #-0x18]
00000000000ab4a0	add	x1, x1, x8
00000000000ab4a4	add	x0, sp, #0x8
00000000000ab4a8	mov	w2, #0x2
00000000000ab4ac	bl	__ZN23csBinaryStream_OnStreamC2ERNSt3__19basic_iosIcNS0_11char_traitsIcEEEEj
00000000000ab4b0	ldrh	w2, [x20]
00000000000ab4b4	cmp	w2, #0x32
00000000000ab4b8	b.lo	0xab4cc
00000000000ab4bc	add	x1, sp, #0x8
00000000000ab4c0	mov	x0, x19
00000000000ab4c4	bl	__ZN10ccSetArray11ccSerializeER14csBinaryStream
00000000000ab4c8	b	0xab4d8
00000000000ab4cc	add	x1, sp, #0x8
00000000000ab4d0	mov	x0, x19
00000000000ab4d4	bl	__ZNK10ccSetArray17Serialize_out_oldER14csBinaryStreami
00000000000ab4d8	adrp	x8, 2323 ; 0x9be000
00000000000ab4dc	add	x8, x8, #0x770
00000000000ab4e0	add	x8, x8, #0x10
00000000000ab4e4	str	x8, [sp, #0x8]
00000000000ab4e8	add	x19, sp, #0x8
00000000000ab4ec	add	x0, x19, #0x18
00000000000ab4f0	bl	0x889010 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED1Ev
00000000000ab4f4	adrp	x8, 2322 ; 0x9bd000
00000000000ab4f8	add	x8, x8, #0x9b8
00000000000ab4fc	add	x8, x8, #0x10
00000000000ab500	str	x8, [sp, #0x8]
00000000000ab504	add	x0, x19, #0x8
00000000000ab508	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
00000000000ab50c	ldp	x29, x30, [sp, #0xe0]
00000000000ab510	ldp	x20, x19, [sp, #0xd0]
00000000000ab514	add	sp, sp, #0xf0
00000000000ab518	ret
00000000000ab51c	mov	x19, x0
00000000000ab520	add	x0, sp, #0x8
00000000000ab524	bl	__ZN23csBinaryStream_OnStreamD1Ev
00000000000ab528	mov	x0, x19
00000000000ab52c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdHocSerializer::GetPackPointer(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK17ccAdHocSerializer14GetPackPointerERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
00000000000b1644	sub	sp, sp, #0xa0
00000000000b1648	stp	x29, x30, [sp, #0x90]
00000000000b164c	add	x29, sp, #0x90
00000000000b1650	adrp	x8, 2291 ; 0x9a4000
00000000000b1654	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000b1658	ldr	x8, [x8]
00000000000b165c	stur	x8, [x29, #-0x8]
00000000000b1660	ldr	x8, [x1]
00000000000b1664	ldur	x8, [x8, #-0x18]
00000000000b1668	add	x8, x1, x8
00000000000b166c	ldrb	w9, [x8, #0x20]
00000000000b1670	mov	w10, #0x5
00000000000b1674	tst	w9, w10
00000000000b1678	b.eq	0xb1684
00000000000b167c	mov	w8, #-0x1
00000000000b1680	b	0xb16a8
00000000000b1684	ldr	x0, [x8, #0x28]
00000000000b1688	ldr	x8, [x0]
00000000000b168c	ldr	x9, [x8, #0x20]
00000000000b1690	mov	x8, sp
00000000000b1694	mov	x1, #0x0
00000000000b1698	mov	w2, #0x1
00000000000b169c	mov	w3, #0x10
00000000000b16a0	blr	x9
00000000000b16a4	ldr	w8, [sp, #0x80]
00000000000b16a8	cmp	w8, #0x0
00000000000b16ac	csel	w0, w8, wzr, gt
00000000000b16b0	ldur	x8, [x29, #-0x8]
00000000000b16b4	adrp	x9, 2291 ; 0x9a4000
00000000000b16b8	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000b16bc	ldr	x9, [x9]
00000000000b16c0	cmp	x9, x8
00000000000b16c4	b.ne	0xb16d4
00000000000b16c8	ldp	x29, x30, [sp, #0x90]
00000000000b16cc	add	sp, sp, #0xa0
00000000000b16d0	ret
00000000000b16d4	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `ccAdHocSerializer::Pack_string(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK17ccAdHocSerializer11Pack_stringERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERKNS0_12basic_stringIcS3_NS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
00000000000ab530	sub	sp, sp, #0x40
00000000000ab534	stp	x22, x21, [sp, #0x10]
00000000000ab538	stp	x20, x19, [sp, #0x20]
00000000000ab53c	stp	x29, x30, [sp, #0x30]
00000000000ab540	add	x29, sp, #0x30
00000000000ab544	mov	x20, x2
00000000000ab548	mov	x19, x1
00000000000ab54c	ldrb	w8, [x2, #0x17]
00000000000ab550	sxtb	w9, w8
00000000000ab554	ldr	x10, [x2, #0x8]
00000000000ab558	cmp	w9, #0x0
00000000000ab55c	csel	x21, x10, x8, lt
00000000000ab560	strb	w21, [sp, #0xf]
00000000000ab564	add	x1, sp, #0xf
00000000000ab568	mov	x0, x19
00000000000ab56c	mov	w2, #0x1
00000000000ab570	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ab574	ands	w2, w21, #0xff
00000000000ab578	b.eq	0xab594
00000000000ab57c	ldrsb	w8, [x20, #0x17]
00000000000ab580	ldr	x9, [x20]
00000000000ab584	cmp	w8, #0x0
00000000000ab588	csel	x1, x9, x20, lt
00000000000ab58c	mov	x0, x19
00000000000ab590	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ab594	ldp	x29, x30, [sp, #0x30]
00000000000ab598	ldp	x20, x19, [sp, #0x20]
00000000000ab59c	ldp	x22, x21, [sp, #0x10]
00000000000ab5a0	add	sp, sp, #0x40
00000000000ab5a4	ret
```

### `ccAdHocSerializer::Unpack_set(ccSet&)`

- **符号原名**：`__ZN17ccAdHocSerializer10Unpack_setER5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
00000000000ab6fc	stp	x20, x19, [sp, #-0x20]!
00000000000ab700	stp	x29, x30, [sp, #0x10]
00000000000ab704	add	x29, sp, #0x10
00000000000ab708	mov	x8, x1
00000000000ab70c	mov	x19, x0
00000000000ab710	ldrh	w3, [x0]
00000000000ab714	add	x1, x0, #0x10
00000000000ab718	ldr	x9, [x0, #0x8]
00000000000ab71c	str	x9, [x0, #0x28]
00000000000ab720	stp	x9, x9, [x0, #0x38]
00000000000ab724	mov	w10, #0xffffff
00000000000ab728	add	x9, x9, x10
00000000000ab72c	str	x9, [x0, #0x48]
00000000000ab730	mov	x0, x8
00000000000ab734	mov	w2, #0x1
00000000000ab738	cmp	w3, #0x32
00000000000ab73c	b.lo	0xab748
00000000000ab740	bl	__ZN5ccSet9SerializeER14csBinaryStreamb
00000000000ab744	b	0xab74c
00000000000ab748	bl	__ZN5ccSet16Serialize_in_oldER14csBinaryStreambi
00000000000ab74c	ldr	w8, [x19, #0x40]
00000000000ab750	ldr	w9, [x19, #0x38]
00000000000ab754	sub	w8, w8, w9
00000000000ab758	ldr	x9, [x19, #0x8]
00000000000ab75c	add	x8, x9, w8, sxtw
00000000000ab760	str	x8, [x19, #0x8]
00000000000ab764	ldp	x29, x30, [sp, #0x10]
00000000000ab768	ldp	x20, x19, [sp], #0x20
00000000000ab76c	ret
```

### `ccAdHocSerializer::WriteItemsLength(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, int) const`

- **符号原名**：`__ZNK17ccAdHocSerializer16WriteItemsLengthERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000000ab5a8	sub	sp, sp, #0x30
00000000000ab5ac	stp	x20, x19, [sp, #0x10]
00000000000ab5b0	stp	x29, x30, [sp, #0x20]
00000000000ab5b4	add	x29, sp, #0x20
00000000000ab5b8	mov	x20, x2
00000000000ab5bc	mov	x19, x1
00000000000ab5c0	cmp	w2, #0xfe
00000000000ab5c4	b.gt	0xab5dc
00000000000ab5c8	strb	w20, [sp, #0xa]
00000000000ab5cc	add	x1, sp, #0xa
00000000000ab5d0	mov	x0, x19
00000000000ab5d4	mov	w2, #0x1
00000000000ab5d8	b	0xab604
00000000000ab5dc	mov	w8, #0xff
00000000000ab5e0	strb	w8, [sp, #0xb]
00000000000ab5e4	add	x1, sp, #0xb
00000000000ab5e8	mov	x0, x19
00000000000ab5ec	mov	w2, #0x1
00000000000ab5f0	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ab5f4	str	w20, [sp, #0xc]
00000000000ab5f8	add	x1, sp, #0xc
00000000000ab5fc	mov	x0, x19
00000000000ab600	mov	w2, #0x4
00000000000ab604	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ab608	ldp	x29, x30, [sp, #0x20]
00000000000ab60c	ldp	x20, x19, [sp, #0x10]
00000000000ab610	add	sp, sp, #0x30
00000000000ab614	ret
```

### `ccAdHocSerializer::Unpack_setArray(ccSetArray&)`

- **符号原名**：`__ZN17ccAdHocSerializer15Unpack_setArrayER10ccSetArray`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000000ab770	stp	x20, x19, [sp, #-0x20]!
00000000000ab774	stp	x29, x30, [sp, #0x10]
00000000000ab778	add	x29, sp, #0x10
00000000000ab77c	mov	x8, x1
00000000000ab780	mov	x19, x0
00000000000ab784	ldrh	w2, [x0]
00000000000ab788	add	x1, x0, #0x10
00000000000ab78c	ldr	x9, [x0, #0x8]
00000000000ab790	str	x9, [x0, #0x28]
00000000000ab794	stp	x9, x9, [x0, #0x38]
00000000000ab798	mov	w10, #0xffffff
00000000000ab79c	add	x9, x9, x10
00000000000ab7a0	str	x9, [x0, #0x48]
00000000000ab7a4	mov	x0, x8
00000000000ab7a8	cmp	w2, #0x32
00000000000ab7ac	b.lo	0xab7b8
00000000000ab7b0	bl	__ZN10ccSetArray11ccSerializeER14csBinaryStream
00000000000ab7b4	b	0xab7bc
00000000000ab7b8	bl	__ZN10ccSetArray16Serialize_in_oldER14csBinaryStreami
00000000000ab7bc	ldr	w8, [x19, #0x40]
00000000000ab7c0	ldr	w9, [x19, #0x38]
00000000000ab7c4	sub	w8, w8, w9
00000000000ab7c8	ldr	x9, [x19, #0x8]
00000000000ab7cc	add	x8, x9, w8, sxtw
00000000000ab7d0	str	x8, [x19, #0x8]
00000000000ab7d4	ldp	x29, x30, [sp, #0x10]
00000000000ab7d8	ldp	x20, x19, [sp], #0x20
00000000000ab7dc	ret
```

### `ccAdHocSerializer::Unpack_string(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN17ccAdHocSerializer13Unpack_stringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000000ab67c	stp	x22, x21, [sp, #-0x30]!
00000000000ab680	stp	x20, x19, [sp, #0x10]
00000000000ab684	stp	x29, x30, [sp, #0x20]
00000000000ab688	add	x29, sp, #0x20
00000000000ab68c	mov	x19, x1
00000000000ab690	mov	x20, x0
00000000000ab694	ldr	x8, [x0, #0x8]
00000000000ab698	ldrb	w21, [x8], #0x1
00000000000ab69c	str	x8, [x0, #0x8]
00000000000ab6a0	mov	x0, x1
00000000000ab6a4	mov	x1, x21
00000000000ab6a8	mov	w2, #0x0
00000000000ab6ac	bl	0x888d4c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6resizeEmc
00000000000ab6b0	ldrsb	w8, [x19, #0x17]
00000000000ab6b4	ldr	x9, [x19]
00000000000ab6b8	cmp	w8, #0x0
00000000000ab6bc	csel	x0, x9, x19, lt
00000000000ab6c0	ldr	x1, [x20, #0x8]
00000000000ab6c4	mov	x2, x21
00000000000ab6c8	bl	0x889688 ; symbol stub for: _memcpy
00000000000ab6cc	ldr	x8, [x20, #0x8]
00000000000ab6d0	add	x8, x8, x21
00000000000ab6d4	str	x8, [x20, #0x8]
00000000000ab6d8	ldp	x29, x30, [sp, #0x20]
00000000000ab6dc	ldp	x20, x19, [sp, #0x10]
00000000000ab6e0	ldp	x22, x21, [sp], #0x30
00000000000ab6e4	ret
```

### `ccAdHocSerializer::~ccAdHocSerializer()`

- **符号原名**：`__ZN17ccAdHocSerializerD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000000ae6b4	stp	x20, x19, [sp, #-0x20]!
00000000000ae6b8	stp	x29, x30, [sp, #0x10]
00000000000ae6bc	add	x29, sp, #0x10
00000000000ae6c0	mov	x19, x0
00000000000ae6c4	adrp	x8, 2319 ; 0x9bd000
00000000000ae6c8	add	x8, x8, #0x948
00000000000ae6cc	add	x8, x8, #0x10
00000000000ae6d0	str	x8, [x0, #0x10]
00000000000ae6d4	add	x0, x0, #0x30
00000000000ae6d8	bl	__Z13DeleteAndNullINSt3__16vectorIcNS0_9allocatorIcEEEEEvRPT_
00000000000ae6dc	adrp	x8, 2319 ; 0x9bd000
00000000000ae6e0	add	x8, x8, #0x9b8
00000000000ae6e4	add	x8, x8, #0x10
00000000000ae6e8	str	x8, [x19, #0x10]
00000000000ae6ec	add	x0, x19, #0x18
00000000000ae6f0	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
00000000000ae6f4	mov	x0, x19
00000000000ae6f8	ldp	x29, x30, [sp, #0x10]
00000000000ae6fc	ldp	x20, x19, [sp], #0x20
00000000000ae700	ret
```

### `ccAdHocSerializer::SkipItem()`

- **符号原名**：`__ZN17ccAdHocSerializer8SkipItemEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000000ab644	ldr	x8, [x0, #0x8]
00000000000ab648	mov	x10, x8
00000000000ab64c	ldrb	w9, [x10], #0x1
00000000000ab650	str	x10, [x0, #0x8]
00000000000ab654	cmp	w9, #0xff
00000000000ab658	b.eq	0xab664
00000000000ab65c	mov	w10, #0x1
00000000000ab660	b	0xab66c
00000000000ab664	ldr	w9, [x10]
00000000000ab668	mov	w10, #0x5
00000000000ab66c	add	x8, x8, x10
00000000000ab670	add	x8, x8, w9, sxtw
00000000000ab674	str	x8, [x0, #0x8]
00000000000ab678	ret
```

### `ccAdHocSerializer::Pack_AbType(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, int const&) const`

- **符号原名**：`__ZNK17ccAdHocSerializer11Pack_AbTypeERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERKi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000000ab398	sub	sp, sp, #0x20
00000000000ab39c	stp	x29, x30, [sp, #0x10]
00000000000ab3a0	add	x29, sp, #0x10
00000000000ab3a4	mov	x0, x1
00000000000ab3a8	ldr	w8, [x2]
00000000000ab3ac	sturh	w8, [x29, #-0x2]
00000000000ab3b0	sub	x1, x29, #0x2
00000000000ab3b4	mov	w2, #0x2
00000000000ab3b8	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ab3bc	ldp	x29, x30, [sp, #0x10]
00000000000ab3c0	add	sp, sp, #0x20
00000000000ab3c4	ret
```

### `ccAdHocSerializer::ReadItemsLength()`

- **符号原名**：`__ZN17ccAdHocSerializer15ReadItemsLengthEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000000ab618	ldr	x9, [x0, #0x8]
00000000000ab61c	mov	x10, x9
00000000000ab620	ldrb	w8, [x10], #0x1
00000000000ab624	str	x10, [x0, #0x8]
00000000000ab628	cmp	w8, #0xff
00000000000ab62c	b.ne	0xab63c
00000000000ab630	ldur	w8, [x9, #0x1]
00000000000ab634	add	x9, x9, #0x5
00000000000ab638	str	x9, [x0, #0x8]
00000000000ab63c	mov	x0, x8
00000000000ab640	ret
```

### `ccAdHocSerializer::Unpack_AbType(int&)`

- **符号原名**：`__ZN17ccAdHocSerializer13Unpack_AbTypeERi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000000ab6e8	ldr	x8, [x0, #0x8]
00000000000ab6ec	ldrsh	w9, [x8], #0x2
00000000000ab6f0	str	x8, [x0, #0x8]
00000000000ab6f4	str	w9, [x1]
00000000000ab6f8	ret
```

