# 类反汇编规范：`CDXDataSink`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：21

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXDataSink::PutFileHeader()` | 25 | Medium |
| `CDXDataSink::PutAttribute(unsigned short, int)` | 14 | Medium |
| `CDXDataSink::PutAttribute(unsigned short, unsigned int)` | 14 | Medium |
| `CDXDataSink::PutAttribute(unsigned short, short)` | 14 | Medium |
| `CDXDataSink::PutAttribute(unsigned short, CDXPoint3D const&)` | 14 | Medium |
| `CDXDataSink::Put(CDXPoint3D const&)` | 15 | Medium |
| `CDXDataSink::PutAttribute(unsigned short, signed char)` | 21 | Medium |
| `CDXDataSink::PutAttribute(unsigned short, unsigned short)` | 14 | Medium |
| `CDXDataSink::PutAttribute(unsigned short, unsigned char)` | 21 | Medium |
| `CDXDataSink::PutAttribute(unsigned short, CDXPoint2D const&)` | 17 | Medium |
| `CDXDataSink::PutAttribute(unsigned short, double)` | 16 | Medium |
| `CDXDataSink::PutAttribute(unsigned short, CDXRectangle const&)` | 23 | Medium |
| `CDXDataSink::PutAttributeString(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 26 | Medium |
| `CDXDataSink::PutAttribute(unsigned short, std::__1::vector<CDXPropRep, std::__1::allocator<CDXPropRep>> const&)` | 32 | Medium |
| `CDXDataSink::PutAttribute(unsigned short, CDXFontStyle const&)` | 23 | Medium |
| `CDXDataSink::PutAttribute(unsigned short, signed char const*, unsigned long)` | 30 | Medium |
| `CDXDataSink::Put(unsigned short)` | 12 | Medium |
| `CDXDataSink::Put(unsigned int)` | 12 | Medium |
| `CDXDataSink::Put(double)` | 23 | Medium |
| `CDXDataSink::PutAttributeForObjectIDList(unsigned short, std::__1::vector<int, std::__1::allocator<int>> const&)` | 45 | Complex |
| `CDXDataSink::PutAttributeCDXString(unsigned short, CDXString const&)` | 39 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXDataSink::PutAttributeForObjectIDList(unsigned short, std::__1::vector<int, std::__1::allocator<int>> const&)`

- **符号原名**：`__ZN11CDXDataSink27PutAttributeForObjectIDListEtRKNSt3__16vectorIiNS0_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
00000000006413e8	sub	sp, sp, #0x40
00000000006413ec	stp	x22, x21, [sp, #0x10]
00000000006413f0	stp	x20, x19, [sp, #0x20]
00000000006413f4	stp	x29, x30, [sp, #0x30]
00000000006413f8	add	x29, sp, #0x30
00000000006413fc	ldp	x8, x9, [x2]
0000000000641400	cmp	x8, x9
0000000000641404	b.eq	0x641488
0000000000641408	mov	x20, x2
000000000064140c	mov	x19, x0
0000000000641410	sub	x21, x9, x8
0000000000641414	mov	w8, #0xb82
0000000000641418	strh	w8, [sp, #0x8]
000000000064141c	ldr	x8, [x0]
0000000000641420	ldr	x8, [x8, #0x10]
0000000000641424	add	x1, sp, #0x8
0000000000641428	mov	w2, #0x2
000000000064142c	blr	x8
0000000000641430	and	w8, w21, #0xfc
0000000000641434	lsr	x9, x21, #8
0000000000641438	strb	w9, [sp, #0xb]
000000000064143c	strb	w8, [sp, #0xa]
0000000000641440	ldr	x8, [x19]
0000000000641444	ldr	x8, [x8, #0x10]
0000000000641448	add	x1, sp, #0xa
000000000064144c	mov	x0, x19
0000000000641450	mov	w2, #0x2
0000000000641454	blr	x8
0000000000641458	ldp	x21, x20, [x20]
000000000064145c	cmp	x21, x20
0000000000641460	b.eq	0x641488
0000000000641464	ldr	w8, [x21], #0x4
0000000000641468	str	w8, [sp, #0xc]
000000000064146c	ldr	x8, [x19]
0000000000641470	ldr	x8, [x8, #0x10]
0000000000641474	add	x1, sp, #0xc
0000000000641478	mov	x0, x19
000000000064147c	mov	w2, #0x4
0000000000641480	blr	x8
0000000000641484	b	0x64145c
0000000000641488	ldp	x29, x30, [sp, #0x30]
000000000064148c	ldp	x20, x19, [sp, #0x20]
0000000000641490	ldp	x22, x21, [sp, #0x10]
0000000000641494	add	sp, sp, #0x40
0000000000641498	ret
```

### `CDXDataSink::PutAttributeCDXString(unsigned short, CDXString const&)`

- **符号原名**：`__ZN11CDXDataSink21PutAttributeCDXStringEtRK9CDXString`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
0000000000642558	sub	sp, sp, #0x30
000000000064255c	stp	x20, x19, [sp, #0x10]
0000000000642560	stp	x29, x30, [sp, #0x20]
0000000000642564	add	x29, sp, #0x20
0000000000642568	mov	x19, x2
000000000064256c	mov	x20, x0
0000000000642570	strh	w1, [sp, #0xc]
0000000000642574	ldr	x8, [x0]
0000000000642578	ldr	x8, [x8, #0x10]
000000000064257c	add	x1, sp, #0xc
0000000000642580	mov	w2, #0x2
0000000000642584	blr	x8
0000000000642588	ldr	w8, [x19, #0x20]
000000000064258c	ldr	w9, [x19, #0x18]
0000000000642590	ldrb	w10, [x19, #0x17]
0000000000642594	sxtb	w11, w10
0000000000642598	ldr	w12, [x19, #0x8]
000000000064259c	sub	w8, w8, w9
00000000006425a0	lsr	w8, w8, #1
00000000006425a4	mov	w9, #0x4926
00000000006425a8	movk	w9, #0x2492, lsl #16
00000000006425ac	cmp	w11, #0x0
00000000006425b0	csel	w10, w12, w10, lt
00000000006425b4	madd	w8, w8, w9, w10
00000000006425b8	add	w8, w8, #0x2
00000000006425bc	strh	w8, [sp, #0xe]
00000000006425c0	ldr	x8, [x20]
00000000006425c4	ldr	x8, [x8, #0x10]
00000000006425c8	add	x1, sp, #0xe
00000000006425cc	mov	x0, x20
00000000006425d0	mov	w2, #0x2
00000000006425d4	blr	x8
00000000006425d8	mov	x0, x19
00000000006425dc	mov	x1, x20
00000000006425e0	bl	__ZNK9CDXString5PutToER11CDXDataSink
00000000006425e4	ldp	x29, x30, [sp, #0x20]
00000000006425e8	ldp	x20, x19, [sp, #0x10]
00000000006425ec	add	sp, sp, #0x30
00000000006425f0	ret
```

### `CDXDataSink::PutAttribute(unsigned short, std::__1::vector<CDXPropRep, std::__1::allocator<CDXPropRep>> const&)`

- **符号原名**：`__ZN11CDXDataSink12PutAttributeEtRKNSt3__16vectorI10CDXPropRepNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000003749c0	stp	x22, x21, [sp, #-0x30]!
00000000003749c4	stp	x20, x19, [sp, #0x10]
00000000003749c8	stp	x29, x30, [sp, #0x20]
00000000003749cc	add	x29, sp, #0x20
00000000003749d0	mov	x19, x2
00000000003749d4	mov	x20, x0
00000000003749d8	bl	__ZN11CDXDataSink3PutEt
00000000003749dc	ldr	w8, [x19, #0x8]
00000000003749e0	ldr	w9, [x19]
00000000003749e4	sub	w8, w8, w9
00000000003749e8	lsr	w9, w8, #3
00000000003749ec	lsl	w9, w9, #1
00000000003749f0	add	w8, w9, w8, lsr #3
00000000003749f4	ubfiz	w1, w8, #1, #15
00000000003749f8	mov	x0, x20
00000000003749fc	bl	__ZN11CDXDataSink3PutEt
0000000000374a00	ldp	x21, x8, [x19]
0000000000374a04	cmp	x21, x8
0000000000374a08	b.eq	0x374a30
0000000000374a0c	ldr	w1, [x21]
0000000000374a10	mov	x0, x20
0000000000374a14	bl	__ZN11CDXDataSink3PutEj
0000000000374a18	ldrh	w1, [x21, #0x4]
0000000000374a1c	mov	x0, x20
0000000000374a20	bl	__ZN11CDXDataSink3PutEt
0000000000374a24	ldr	x8, [x19, #0x8]
0000000000374a28	add	x21, x21, #0x8
0000000000374a2c	b	0x374a04
0000000000374a30	ldp	x29, x30, [sp, #0x20]
0000000000374a34	ldp	x20, x19, [sp, #0x10]
0000000000374a38	ldp	x22, x21, [sp], #0x30
0000000000374a3c	ret
```

### `CDXDataSink::PutAttribute(unsigned short, signed char const*, unsigned long)`

- **符号原名**：`__ZN11CDXDataSink12PutAttributeEtPKam`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000047dd34	stp	x22, x21, [sp, #-0x30]!
000000000047dd38	stp	x20, x19, [sp, #0x10]
000000000047dd3c	stp	x29, x30, [sp, #0x20]
000000000047dd40	add	x29, sp, #0x20
000000000047dd44	mov	x19, x3
000000000047dd48	mov	x20, x2
000000000047dd4c	mov	x21, x0
000000000047dd50	bl	__ZN11CDXDataSink3PutEt
000000000047dd54	mov	w8, #0xfffe
000000000047dd58	cmp	x19, x8
000000000047dd5c	b.hi	0x47dd70
000000000047dd60	and	w1, w19, #0xffff
000000000047dd64	mov	x0, x21
000000000047dd68	bl	__ZN11CDXDataSink3PutEt
000000000047dd6c	b	0x47dd88
000000000047dd70	mov	x0, x21
000000000047dd74	mov	w1, #0xffff
000000000047dd78	bl	__ZN11CDXDataSink3PutEt
000000000047dd7c	mov	x0, x21
000000000047dd80	mov	x1, x19
000000000047dd84	bl	__ZN11CDXDataSink3PutEj
000000000047dd88	ldr	x8, [x21]
000000000047dd8c	ldr	x3, [x8, #0x10]
000000000047dd90	mov	x0, x21
000000000047dd94	mov	x1, x20
000000000047dd98	mov	x2, x19
000000000047dd9c	ldp	x29, x30, [sp, #0x20]
000000000047dda0	ldp	x20, x19, [sp, #0x10]
000000000047dda4	ldp	x22, x21, [sp], #0x30
000000000047dda8	br	x3
```

### `CDXDataSink::PutAttributeString(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11CDXDataSink18PutAttributeStringEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
000000000026713c	stp	x20, x19, [sp, #-0x20]!
0000000000267140	stp	x29, x30, [sp, #0x10]
0000000000267144	add	x29, sp, #0x10
0000000000267148	mov	x19, x2
000000000026714c	mov	x20, x0
0000000000267150	bl	__ZN11CDXDataSink3PutEt
0000000000267154	ldrb	w8, [x19, #0x17]
0000000000267158	sxtb	w9, w8
000000000026715c	ldr	w10, [x19, #0x8]
0000000000267160	cmp	w9, #0x0
0000000000267164	csel	w8, w10, w8, lt
0000000000267168	and	w1, w8, #0xffff
000000000026716c	mov	x0, x20
0000000000267170	bl	__ZN11CDXDataSink3PutEt
0000000000267174	ldrb	w8, [x19, #0x17]
0000000000267178	sxtb	w9, w8
000000000026717c	ldp	x10, x11, [x19]
0000000000267180	cmp	w9, #0x0
0000000000267184	csel	x1, x10, x19, lt
0000000000267188	csel	x2, x11, x8, lt
000000000026718c	ldr	x8, [x20]
0000000000267190	ldr	x3, [x8, #0x10]
0000000000267194	mov	x0, x20
0000000000267198	ldp	x29, x30, [sp, #0x10]
000000000026719c	ldp	x20, x19, [sp], #0x20
00000000002671a0	br	x3
```

### `CDXDataSink::PutFileHeader()`

- **符号原名**：`__ZN11CDXDataSink13PutFileHeaderEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
0000000000441654	stp	x20, x19, [sp, #-0x20]!
0000000000441658	stp	x29, x30, [sp, #0x10]
000000000044165c	add	x29, sp, #0x10
0000000000441660	mov	x19, x0
0000000000441664	ldr	x8, [x0]
0000000000441668	ldr	x8, [x8, #0x10]
000000000044166c	adrp	x1, 498 ; 0x633000
0000000000441670	add	x1, x1, #0xae0 ; literal pool for: "VjCD0100"
0000000000441674	mov	w2, #0x8
0000000000441678	blr	x8
000000000044167c	mov	x0, x19
0000000000441680	mov	w1, #0x304
0000000000441684	movk	w1, #0x102, lsl #16
0000000000441688	bl	0x5736a0 ; symbol stub for: __ZN11CDXDataSink3PutEj
000000000044168c	mov	x0, x19
0000000000441690	mov	w1, #0x0
0000000000441694	bl	0x5736a0 ; symbol stub for: __ZN11CDXDataSink3PutEj
0000000000441698	mov	x0, x19
000000000044169c	mov	w1, #0x0
00000000004416a0	bl	0x5736a0 ; symbol stub for: __ZN11CDXDataSink3PutEj
00000000004416a4	mov	x0, x19
00000000004416a8	mov	w1, #0x0
00000000004416ac	ldp	x29, x30, [sp, #0x10]
00000000004416b0	ldp	x20, x19, [sp], #0x20
00000000004416b4	b	0x5736ac ; symbol stub for: __ZN11CDXDataSink3PutEt
```

### `CDXDataSink::PutAttribute(unsigned short, CDXRectangle const&)`

- **符号原名**：`__ZN11CDXDataSink12PutAttributeEtRK12CDXRectangle`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000016d72c	stp	x20, x19, [sp, #-0x20]!
000000000016d730	stp	x29, x30, [sp, #0x10]
000000000016d734	add	x29, sp, #0x10
000000000016d738	mov	x19, x2
000000000016d73c	mov	x20, x0
000000000016d740	bl	__ZN11CDXDataSink3PutEt
000000000016d744	mov	x0, x20
000000000016d748	mov	w1, #0x10
000000000016d74c	bl	__ZN11CDXDataSink3PutEt
000000000016d750	ldr	w1, [x19]
000000000016d754	mov	x0, x20
000000000016d758	bl	__ZN11CDXDataSink3PutEj
000000000016d75c	ldr	w1, [x19, #0x4]
000000000016d760	mov	x0, x20
000000000016d764	bl	__ZN11CDXDataSink3PutEj
000000000016d768	ldr	w1, [x19, #0x8]
000000000016d76c	mov	x0, x20
000000000016d770	bl	__ZN11CDXDataSink3PutEj
000000000016d774	ldr	w1, [x19, #0xc]
000000000016d778	mov	x0, x20
000000000016d77c	ldp	x29, x30, [sp, #0x10]
000000000016d780	ldp	x20, x19, [sp], #0x20
000000000016d784	b	__ZN11CDXDataSink3PutEj
```

### `CDXDataSink::PutAttribute(unsigned short, CDXFontStyle const&)`

- **符号原名**：`__ZN11CDXDataSink12PutAttributeEtRK12CDXFontStyle`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
0000000000374a40	stp	x20, x19, [sp, #-0x20]!
0000000000374a44	stp	x29, x30, [sp, #0x10]
0000000000374a48	add	x29, sp, #0x10
0000000000374a4c	mov	x19, x2
0000000000374a50	mov	x20, x0
0000000000374a54	bl	__ZN11CDXDataSink3PutEt
0000000000374a58	mov	x0, x20
0000000000374a5c	mov	w1, #0x8
0000000000374a60	bl	__ZN11CDXDataSink3PutEt
0000000000374a64	ldrh	w1, [x19]
0000000000374a68	mov	x0, x20
0000000000374a6c	bl	__ZN11CDXDataSink3PutEt
0000000000374a70	ldrh	w1, [x19, #0x2]
0000000000374a74	mov	x0, x20
0000000000374a78	bl	__ZN11CDXDataSink3PutEt
0000000000374a7c	ldrh	w1, [x19, #0x4]
0000000000374a80	mov	x0, x20
0000000000374a84	bl	__ZN11CDXDataSink3PutEt
0000000000374a88	ldrh	w1, [x19, #0x6]
0000000000374a8c	mov	x0, x20
0000000000374a90	ldp	x29, x30, [sp, #0x10]
0000000000374a94	ldp	x20, x19, [sp], #0x20
0000000000374a98	b	__ZN11CDXDataSink3PutEt
```

### `CDXDataSink::Put(double)`

- **符号原名**：`__ZN11CDXDataSink3PutEd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000064138c	sub	sp, sp, #0x20
0000000000641390	stp	x29, x30, [sp, #0x10]
0000000000641394	add	x29, sp, #0x10
0000000000641398	adrp	x8, 867 ; 0x9a4000
000000000064139c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006413a0	ldr	x8, [x8]
00000000006413a4	str	x8, [sp, #0x8]
00000000006413a8	str	d0, [sp]
00000000006413ac	ldr	x8, [x0]
00000000006413b0	ldr	x8, [x8, #0x10]
00000000006413b4	mov	x1, sp
00000000006413b8	mov	w2, #0x8
00000000006413bc	blr	x8
00000000006413c0	ldr	x8, [sp, #0x8]
00000000006413c4	adrp	x9, 867 ; 0x9a4000
00000000006413c8	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006413cc	ldr	x9, [x9]
00000000006413d0	cmp	x9, x8
00000000006413d4	b.ne	0x6413e4
00000000006413d8	ldp	x29, x30, [sp, #0x10]
00000000006413dc	add	sp, sp, #0x20
00000000006413e0	ret
00000000006413e4	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `CDXDataSink::PutAttribute(unsigned short, signed char)`

- **符号原名**：`__ZN11CDXDataSink12PutAttributeEta`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
0000000000050360	sub	sp, sp, #0x30
0000000000050364	stp	x20, x19, [sp, #0x10]
0000000000050368	stp	x29, x30, [sp, #0x20]
000000000005036c	add	x29, sp, #0x20
0000000000050370	mov	x19, x2
0000000000050374	mov	x20, x0
0000000000050378	bl	__ZN11CDXDataSink3PutEt
000000000005037c	mov	x0, x20
0000000000050380	mov	w1, #0x1
0000000000050384	bl	__ZN11CDXDataSink3PutEt
0000000000050388	strb	w19, [sp, #0xf]
000000000005038c	ldr	x8, [x20]
0000000000050390	ldr	x8, [x8, #0x10]
0000000000050394	add	x1, sp, #0xf
0000000000050398	mov	x0, x20
000000000005039c	mov	w2, #0x1
00000000000503a0	blr	x8
00000000000503a4	ldp	x29, x30, [sp, #0x20]
00000000000503a8	ldp	x20, x19, [sp, #0x10]
00000000000503ac	add	sp, sp, #0x30
00000000000503b0	ret
```

### `CDXDataSink::PutAttribute(unsigned short, unsigned char)`

- **符号原名**：`__ZN11CDXDataSink12PutAttributeEth`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000000c129c	sub	sp, sp, #0x30
00000000000c12a0	stp	x20, x19, [sp, #0x10]
00000000000c12a4	stp	x29, x30, [sp, #0x20]
00000000000c12a8	add	x29, sp, #0x20
00000000000c12ac	mov	x19, x2
00000000000c12b0	mov	x20, x0
00000000000c12b4	bl	__ZN11CDXDataSink3PutEt
00000000000c12b8	mov	x0, x20
00000000000c12bc	mov	w1, #0x1
00000000000c12c0	bl	__ZN11CDXDataSink3PutEt
00000000000c12c4	strb	w19, [sp, #0xf]
00000000000c12c8	ldr	x8, [x20]
00000000000c12cc	ldr	x8, [x8, #0x10]
00000000000c12d0	add	x1, sp, #0xf
00000000000c12d4	mov	x0, x20
00000000000c12d8	mov	w2, #0x1
00000000000c12dc	blr	x8
00000000000c12e0	ldp	x29, x30, [sp, #0x20]
00000000000c12e4	ldp	x20, x19, [sp, #0x10]
00000000000c12e8	add	sp, sp, #0x30
00000000000c12ec	ret
```

### `CDXDataSink::PutAttribute(unsigned short, CDXPoint2D const&)`

- **符号原名**：`__ZN11CDXDataSink12PutAttributeEtRK10CDXPoint2D`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000010f7c0	stp	x20, x19, [sp, #-0x20]!
000000000010f7c4	stp	x29, x30, [sp, #0x10]
000000000010f7c8	add	x29, sp, #0x10
000000000010f7cc	mov	x19, x2
000000000010f7d0	mov	x20, x0
000000000010f7d4	bl	__ZN11CDXDataSink3PutEt
000000000010f7d8	mov	x0, x20
000000000010f7dc	mov	w1, #0x8
000000000010f7e0	bl	__ZN11CDXDataSink3PutEt
000000000010f7e4	ldr	w1, [x19, #0x4]
000000000010f7e8	mov	x0, x20
000000000010f7ec	bl	__ZN11CDXDataSink3PutEj
000000000010f7f0	ldr	w1, [x19]
000000000010f7f4	mov	x0, x20
000000000010f7f8	ldp	x29, x30, [sp, #0x10]
000000000010f7fc	ldp	x20, x19, [sp], #0x20
000000000010f800	b	__ZN11CDXDataSink3PutEj
```

### `CDXDataSink::PutAttribute(unsigned short, double)`

- **符号原名**：`__ZN11CDXDataSink12PutAttributeEtd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000110408	stp	d9, d8, [sp, #-0x30]!
000000000011040c	stp	x20, x19, [sp, #0x10]
0000000000110410	stp	x29, x30, [sp, #0x20]
0000000000110414	add	x29, sp, #0x20
0000000000110418	fmov	d8, d0
000000000011041c	mov	x19, x0
0000000000110420	bl	__ZN11CDXDataSink3PutEt
0000000000110424	mov	x0, x19
0000000000110428	mov	w1, #0x8
000000000011042c	bl	__ZN11CDXDataSink3PutEt
0000000000110430	mov	x0, x19
0000000000110434	fmov	d0, d8
0000000000110438	ldp	x29, x30, [sp, #0x20]
000000000011043c	ldp	x20, x19, [sp, #0x10]
0000000000110440	ldp	d9, d8, [sp], #0x30
0000000000110444	b	__ZN11CDXDataSink3PutEd
```

### `CDXDataSink::Put(CDXPoint3D const&)`

- **符号原名**：`__ZN11CDXDataSink3PutERK10CDXPoint3D`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000002f8b8	stp	x20, x19, [sp, #-0x20]!
000000000002f8bc	stp	x29, x30, [sp, #0x10]
000000000002f8c0	add	x29, sp, #0x10
000000000002f8c4	mov	x19, x1
000000000002f8c8	mov	x20, x0
000000000002f8cc	ldr	w1, [x1]
000000000002f8d0	bl	__ZN11CDXDataSink3PutEj
000000000002f8d4	ldr	w1, [x19, #0x4]
000000000002f8d8	mov	x0, x20
000000000002f8dc	bl	__ZN11CDXDataSink3PutEj
000000000002f8e0	ldr	w1, [x19, #0x8]
000000000002f8e4	mov	x0, x20
000000000002f8e8	ldp	x29, x30, [sp, #0x10]
000000000002f8ec	ldp	x20, x19, [sp], #0x20
000000000002f8f0	b	__ZN11CDXDataSink3PutEj
```

### `CDXDataSink::PutAttribute(unsigned short, int)`

- **符号原名**：`__ZN11CDXDataSink12PutAttributeEti`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
0000000000014710	stp	x20, x19, [sp, #-0x20]!
0000000000014714	stp	x29, x30, [sp, #0x10]
0000000000014718	add	x29, sp, #0x10
000000000001471c	mov	x19, x2
0000000000014720	mov	x20, x0
0000000000014724	bl	__ZN11CDXDataSink3PutEt
0000000000014728	mov	x0, x20
000000000001472c	mov	w1, #0x4
0000000000014730	bl	__ZN11CDXDataSink3PutEt
0000000000014734	mov	x0, x20
0000000000014738	mov	x1, x19
000000000001473c	ldp	x29, x30, [sp, #0x10]
0000000000014740	ldp	x20, x19, [sp], #0x20
0000000000014744	b	__ZN11CDXDataSink3PutEj
```

### `CDXDataSink::PutAttribute(unsigned short, unsigned int)`

- **符号原名**：`__ZN11CDXDataSink12PutAttributeEtj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
0000000000014764	stp	x20, x19, [sp, #-0x20]!
0000000000014768	stp	x29, x30, [sp, #0x10]
000000000001476c	add	x29, sp, #0x10
0000000000014770	mov	x19, x2
0000000000014774	mov	x20, x0
0000000000014778	bl	__ZN11CDXDataSink3PutEt
000000000001477c	mov	x0, x20
0000000000014780	mov	w1, #0x4
0000000000014784	bl	__ZN11CDXDataSink3PutEt
0000000000014788	mov	x0, x20
000000000001478c	mov	x1, x19
0000000000014790	ldp	x29, x30, [sp, #0x10]
0000000000014794	ldp	x20, x19, [sp], #0x20
0000000000014798	b	__ZN11CDXDataSink3PutEj
```

### `CDXDataSink::PutAttribute(unsigned short, short)`

- **符号原名**：`__ZN11CDXDataSink12PutAttributeEts`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000002eea4	stp	x20, x19, [sp, #-0x20]!
000000000002eea8	stp	x29, x30, [sp, #0x10]
000000000002eeac	add	x29, sp, #0x10
000000000002eeb0	mov	x19, x2
000000000002eeb4	mov	x20, x0
000000000002eeb8	bl	__ZN11CDXDataSink3PutEt
000000000002eebc	mov	x0, x20
000000000002eec0	mov	w1, #0x2
000000000002eec4	bl	__ZN11CDXDataSink3PutEt
000000000002eec8	and	w1, w19, #0xffff
000000000002eecc	mov	x0, x20
000000000002eed0	ldp	x29, x30, [sp, #0x10]
000000000002eed4	ldp	x20, x19, [sp], #0x20
000000000002eed8	b	__ZN11CDXDataSink3PutEt
```

### `CDXDataSink::PutAttribute(unsigned short, CDXPoint3D const&)`

- **符号原名**：`__ZN11CDXDataSink12PutAttributeEtRK10CDXPoint3D`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000002eedc	stp	x20, x19, [sp, #-0x20]!
000000000002eee0	stp	x29, x30, [sp, #0x10]
000000000002eee4	add	x29, sp, #0x10
000000000002eee8	mov	x19, x2
000000000002eeec	mov	x20, x0
000000000002eef0	bl	__ZN11CDXDataSink3PutEt
000000000002eef4	mov	x0, x20
000000000002eef8	mov	w1, #0xc
000000000002eefc	bl	__ZN11CDXDataSink3PutEt
000000000002ef00	mov	x0, x20
000000000002ef04	mov	x1, x19
000000000002ef08	ldp	x29, x30, [sp, #0x10]
000000000002ef0c	ldp	x20, x19, [sp], #0x20
000000000002ef10	b	__ZN11CDXDataSink3PutERK10CDXPoint3D
```

### `CDXDataSink::PutAttribute(unsigned short, unsigned short)`

- **符号原名**：`__ZN11CDXDataSink12PutAttributeEtt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000000c1264	stp	x20, x19, [sp, #-0x20]!
00000000000c1268	stp	x29, x30, [sp, #0x10]
00000000000c126c	add	x29, sp, #0x10
00000000000c1270	mov	x19, x2
00000000000c1274	mov	x20, x0
00000000000c1278	bl	__ZN11CDXDataSink3PutEt
00000000000c127c	mov	x0, x20
00000000000c1280	mov	w1, #0x2
00000000000c1284	bl	__ZN11CDXDataSink3PutEt
00000000000c1288	mov	x0, x20
00000000000c128c	mov	x1, x19
00000000000c1290	ldp	x29, x30, [sp, #0x10]
00000000000c1294	ldp	x20, x19, [sp], #0x20
00000000000c1298	b	__ZN11CDXDataSink3PutEt
```

### `CDXDataSink::Put(unsigned short)`

- **符号原名**：`__ZN11CDXDataSink3PutEt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000064132c	sub	sp, sp, #0x20
0000000000641330	stp	x29, x30, [sp, #0x10]
0000000000641334	add	x29, sp, #0x10
0000000000641338	sturh	w1, [x29, #-0x2]
000000000064133c	ldr	x8, [x0]
0000000000641340	ldr	x8, [x8, #0x10]
0000000000641344	sub	x1, x29, #0x2
0000000000641348	mov	w2, #0x2
000000000064134c	blr	x8
0000000000641350	ldp	x29, x30, [sp, #0x10]
0000000000641354	add	sp, sp, #0x20
0000000000641358	ret
```

### `CDXDataSink::Put(unsigned int)`

- **符号原名**：`__ZN11CDXDataSink3PutEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000064135c	sub	sp, sp, #0x20
0000000000641360	stp	x29, x30, [sp, #0x10]
0000000000641364	add	x29, sp, #0x10
0000000000641368	stur	w1, [x29, #-0x4]
000000000064136c	ldr	x8, [x0]
0000000000641370	ldr	x8, [x8, #0x10]
0000000000641374	sub	x1, x29, #0x4
0000000000641378	mov	w2, #0x4
000000000064137c	blr	x8
0000000000641380	ldp	x29, x30, [sp, #0x10]
0000000000641384	add	sp, sp, #0x20
0000000000641388	ret
```

