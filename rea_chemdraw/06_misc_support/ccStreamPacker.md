# 类反汇编规范：`ccStreamPacker`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：48

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccStreamPacker::~ccStreamPacker()` | 16 | Medium |
| `ccStreamPacker::DataAsVectorWithBitCount(ccVecWithBitCount&, TransferOwnership) const` | 98 | Complex |
| `ccStreamPacker::DataAsVector(bool) const` | 31 | Medium |
| `ccStreamPacker::IsPacking() const` | 2 | Trivial/Inline |
| `ccStreamPacker::GetPosition() const` | 2 | Trivial/Inline |
| `ccStreamPacker::MoveToByteBoundary()` | 6 | Medium |
| `ccStreamPacker::GetDataAsBuffer() const` | 10 | Medium |
| `ccStreamPacker::~ccStreamPacker()` | 16 | Medium |
| `ccStreamPacker::operator<(ccStreamPacker const&) const` | 32 | Medium |
| `ccStreamPacker::Initialize()` | 7 | Medium |
| `ccStreamPacker::ccStreamPacker()` | 19 | Medium |
| `ccStreamPacker::ccStreamPacker()` | 19 | Medium |
| `ccStreamPacker::ccStreamPacker(ccStreamPacker const&)` | 37 | Complex |
| `ccStreamPacker::ccStreamPacker(ccStreamPacker const&)` | 1 | Trivial/Inline |
| `ccStreamPacker::operator=(ccStreamPacker const&)` | 13 | Medium |
| `ccStreamPacker::Swap(ccStreamPacker&)` | 39 | Complex |
| `ccStreamPacker::ccStreamPacker(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>&)` | 16 | Medium |
| `ccStreamPacker::ccStreamPacker(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>&)` | 16 | Medium |
| `ccStreamPacker::ccStreamPacker(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)` | 16 | Medium |
| `ccStreamPacker::ccStreamPacker(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)` | 16 | Medium |
| `ccStreamPacker::ccStreamPacker(csBinaryStream&)` | 16 | Medium |
| `ccStreamPacker::ccStreamPacker(csBinaryStream&)` | 16 | Medium |
| `ccStreamPacker::LoadFullyFormed(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&)` | 26 | Medium |
| `ccStreamPacker::Empty()` | 44 | Complex |
| `ccStreamPacker::LoadFullyFormed(void const*, int)` | 30 | Medium |
| `ccStreamPacker::FlushWord()` | 85 | Complex |
| `ccStreamPacker::Write_MoveTo(int)` | 126 | Complex |
| `ccStreamPacker::DoneWriting()` | 12 | Medium |
| `ccStreamPacker::Append_Word(int, unsigned char)` | 45 | Complex |
| `ccStreamPacker::Append_16(int, unsigned short)` | 17 | Medium |
| `ccStreamPacker::Append_32(int, unsigned int)` | 26 | Medium |
| `ccStreamPacker::Append_Var(int, void const*)` | 58 | Complex |
| `ccStreamPacker::_VarOnByteBoundary(int, void const*)` | 19 | Medium |
| `ccStreamPacker::_Compactly(unsigned int, unsigned int, int)` | 80 | Complex |
| `ccStreamPacker::_KnownCeiling(unsigned int, unsigned int)` | 19 | Medium |
| `ccStreamPacker::_Float_32(float const&)` | 3 | Trivial/Inline |
| `ccStreamPacker::_Float_64(double const&)` | 3 | Trivial/Inline |
| `ccStreamPacker::_Mark(char)` | 54 | Complex |
| `ccStreamPacker::Append_BinaryString(void const*, int, int, int)` | 28 | Medium |
| `ccStreamPacker::_AsciiString(char const*, int, int, int)` | 40 | Complex |
| `ccStreamPacker::Append_Vbi(ccVecWithBitCount const&, int, int)` | 27 | Medium |
| `ccStreamPacker::Append_Stream(ccStreamUnpacker&)` | 71 | Complex |
| `ccStreamPacker::Append_Stream(ccStreamPacker&)` | 41 | Complex |
| `ccStreamPacker::Data(bool) const` | 22 | Medium |
| `ccStreamPacker::_Boolean(bool)` | 11 | Medium |
| `ccStreamPacker::ByteCountString() const` | 35 | Complex |
| `ccStreamPacker::MakeString() const` | 8 | Medium |
| `ccStreamPacker::ReleaseVector(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>&)` | 28 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccStreamPacker::Write_MoveTo(int)`

- **符号原名**：`__ZN14ccStreamPacker12Write_MoveToEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：126 行

```asm
00000000003b121c	sub	sp, sp, #0xc0
00000000003b1220	stp	x20, x19, [sp, #0xa0]
00000000003b1224	stp	x29, x30, [sp, #0xb0]
00000000003b1228	add	x29, sp, #0xb0
00000000003b122c	mov	x19, x0
00000000003b1230	adrp	x8, 1523 ; 0x9a4000
00000000003b1234	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003b1238	ldr	x8, [x8]
00000000003b123c	stur	x8, [x29, #-0x18]
00000000003b1240	ldr	w8, [x0, #0x8]
00000000003b1244	sub	w9, w8, #0x1
00000000003b1248	add	w10, w8, #0x6
00000000003b124c	cmp	w9, #0x0
00000000003b1250	csel	w9, w10, w9, lt
00000000003b1254	asr	w9, w9, #3
00000000003b1258	cmp	w8, #0x0
00000000003b125c	csinc	w20, wzr, w9, eq
00000000003b1260	str	w1, [x0, #0x8]
00000000003b1264	sub	w8, w1, #0x1
00000000003b1268	add	w9, w1, #0x6
00000000003b126c	cmp	w8, #0x0
00000000003b1270	csel	w9, w9, w8, lt
00000000003b1274	asr	w9, w9, #3
00000000003b1278	cmp	w1, #0x0
00000000003b127c	csinc	w9, wzr, w9, eq
00000000003b1280	str	w9, [x0, #0x48]
00000000003b1284	cmp	w9, w20
00000000003b1288	b.eq	0x3b13c4
00000000003b128c	ldr	w9, [x19, #0x10]
00000000003b1290	cmp	w9, #0x3
00000000003b1294	b.eq	0x3b12e8
00000000003b1298	cmp	w9, #0x2
00000000003b129c	b.ne	0x3b13c4
00000000003b12a0	ldr	x0, [x19, #0x18]
00000000003b12a4	cbz	w1, 0x3b135c
00000000003b12a8	add	w9, w1, #0x6
00000000003b12ac	cmp	w8, #0x0
00000000003b12b0	csel	w8, w9, w8, lt
00000000003b12b4	asr	w8, w8, #3
00000000003b12b8	add	w12, w8, #0x1
00000000003b12bc	sxtw	x8, w12
00000000003b12c0	mov	x9, x0
00000000003b12c4	ldr	x11, [x9, #0x8]!
00000000003b12c8	ldr	x10, [x0]
00000000003b12cc	sub	x11, x11, x10
00000000003b12d0	cmp	x11, w12, sxtw
00000000003b12d4	b.hs	0x3b1370
00000000003b12d8	sub	x1, x8, x11
00000000003b12dc	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE8__appendEm
00000000003b12e0	ldr	w1, [x19, #0x8]
00000000003b12e4	b	0x3b1380
00000000003b12e8	ldr	x8, [x19, #0x38]
00000000003b12ec	ldr	x9, [x8]
00000000003b12f0	ldur	x9, [x9, #-0x18]
00000000003b12f4	add	x0, x8, x9
00000000003b12f8	mov	w1, #0x0
00000000003b12fc	bl	0x8891a8 ; symbol stub for: __ZNSt3__18ios_base5clearEj
00000000003b1300	ldr	x8, [x19, #0x38]
00000000003b1304	ldr	x9, [x8]
00000000003b1308	ldur	x9, [x9, #-0x18]
00000000003b130c	add	x8, x8, x9
00000000003b1310	ldr	x0, [x8, #0x28]
00000000003b1314	ldr	x8, [x0]
00000000003b1318	ldr	x9, [x8, #0x20]
00000000003b131c	add	x8, sp, #0x10
00000000003b1320	mov	x1, #0x0
00000000003b1324	mov	w2, #0x0
00000000003b1328	mov	w3, #0x8
00000000003b132c	blr	x9
00000000003b1330	ldr	x8, [x19, #0x38]
00000000003b1334	ldr	x9, [x8]
00000000003b1338	ldur	x9, [x9, #-0x18]
00000000003b133c	add	x8, x8, x9
00000000003b1340	ldr	w8, [x8, #0x20]
00000000003b1344	cbz	w8, 0x3b13c4
00000000003b1348	mov	w8, #0x44
00000000003b134c	str	x8, [sp]
00000000003b1350	mov	w0, #0x87a
00000000003b1354	bl	__ZN5ccErr5ThrowEiz
00000000003b1358	b	0x3b13c4
00000000003b135c	mov	x8, #0x0
00000000003b1360	mov	x9, x0
00000000003b1364	ldr	x11, [x9, #0x8]!
00000000003b1368	ldr	x10, [x0]
00000000003b136c	sub	x11, x11, x10
00000000003b1370	cmp	x8, x11
00000000003b1374	b.hs	0x3b1380
00000000003b1378	add	x8, x10, x8
00000000003b137c	str	x8, [x9]
00000000003b1380	sub	w8, w1, #0x1
00000000003b1384	add	w9, w1, #0x6
00000000003b1388	cmp	w8, #0x0
00000000003b138c	csel	w8, w9, w8, lt
00000000003b1390	asr	w8, w8, #3
00000000003b1394	cmp	w1, #0x0
00000000003b1398	csinc	w8, wzr, w8, eq
00000000003b139c	cmp	w20, w8
00000000003b13a0	b.ge	0x3b13b4
00000000003b13a4	ldrb	w8, [x19, #0xc]
00000000003b13a8	ldr	x9, [x19, #0x18]
00000000003b13ac	ldr	x9, [x9]
00000000003b13b0	strb	w8, [x9, w20, sxtw]
00000000003b13b4	ldr	x8, [x19, #0x18]
00000000003b13b8	ldr	x8, [x8, #0x8]
00000000003b13bc	ldurb	w8, [x8, #-0x1]
00000000003b13c0	strb	w8, [x19, #0xc]
00000000003b13c4	ldr	w8, [x19, #0x8]
00000000003b13c8	and	w8, w8, #0x7
00000000003b13cc	mov	w9, #0x8
00000000003b13d0	sub	w8, w9, w8
00000000003b13d4	mov	w9, #-0x1
00000000003b13d8	lsl	w8, w9, w8
00000000003b13dc	ldrb	w9, [x19, #0xc]
00000000003b13e0	and	w8, w9, w8
00000000003b13e4	strb	w8, [x19, #0xc]
00000000003b13e8	ldur	x8, [x29, #-0x18]
00000000003b13ec	adrp	x9, 1523 ; 0x9a4000
00000000003b13f0	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003b13f4	ldr	x9, [x9]
00000000003b13f8	cmp	x9, x8
00000000003b13fc	b.ne	0x3b1410
00000000003b1400	ldp	x29, x30, [sp, #0xb0]
00000000003b1404	ldp	x20, x19, [sp, #0xa0]
00000000003b1408	add	sp, sp, #0xc0
00000000003b140c	ret
00000000003b1410	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `ccStreamPacker::DataAsVectorWithBitCount(ccVecWithBitCount&, TransferOwnership) const`

- **符号原名**：`__ZNK14ccStreamPacker24DataAsVectorWithBitCountER17ccVecWithBitCount17TransferOwnership`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：98 行

```asm
000000000005cd14	stp	x24, x23, [sp, #-0x40]!
000000000005cd18	stp	x22, x21, [sp, #0x10]
000000000005cd1c	stp	x20, x19, [sp, #0x20]
000000000005cd20	stp	x29, x30, [sp, #0x30]
000000000005cd24	add	x29, sp, #0x30
000000000005cd28	mov	x19, x1
000000000005cd2c	mov	x20, x0
000000000005cd30	ldr	w8, [x0, #0x8]
000000000005cd34	sub	w9, w8, #0x1
000000000005cd38	and	w9, w9, #0x7
000000000005cd3c	cmp	w8, #0x0
000000000005cd40	csinc	w8, wzr, w9, eq
000000000005cd44	str	w8, [x1, #0x18]
000000000005cd48	cmp	w2, #0x1
000000000005cd4c	b.ne	0x5cd90
000000000005cd50	bl	__ZN14ccStreamPacker11DoneWritingEv
000000000005cd54	ldr	x8, [x19]
000000000005cd58	ldr	x9, [x20, #0x20]
000000000005cd5c	str	x9, [x19]
000000000005cd60	str	x8, [x20, #0x20]
000000000005cd64	ldr	x8, [x19, #0x8]
000000000005cd68	ldr	x9, [x20, #0x28]
000000000005cd6c	str	x9, [x19, #0x8]
000000000005cd70	str	x8, [x20, #0x28]
000000000005cd74	ldr	x8, [x19, #0x10]
000000000005cd78	ldr	x9, [x20, #0x30]
000000000005cd7c	str	x9, [x19, #0x10]
000000000005cd80	str	x8, [x20, #0x30]
000000000005cd84	str	xzr, [x20, #0x18]
000000000005cd88	str	wzr, [x20, #0x10]
000000000005cd8c	b	0x5cdd8
000000000005cd90	mov	w1, #0x0
000000000005cd94	bl	__ZNK14ccStreamPacker12DataAsVectorEb
000000000005cd98	cmp	x0, x19
000000000005cd9c	b.eq	0x5cdb0
000000000005cda0	ldp	x1, x2, [x0]
000000000005cda4	sub	x3, x2, x1
000000000005cda8	mov	x0, x19
000000000005cdac	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE18__assign_with_sizeB8ue170006IPhS5_EEvT_T0_l
000000000005cdb0	ldr	w8, [x20, #0x8]
000000000005cdb4	cbz	w8, 0x5cdd8
000000000005cdb8	ldrb	w8, [x20, #0x4c]
000000000005cdbc	cbnz	w8, 0x5cdd8
000000000005cdc0	ldp	x21, x8, [x19, #0x8]
000000000005cdc4	cmp	x21, x8
000000000005cdc8	b.eq	0x5cdec
000000000005cdcc	ldrb	w8, [x20, #0xc]
000000000005cdd0	strb	w8, [x21], #0x1
000000000005cdd4	str	x21, [x19, #0x8]
000000000005cdd8	ldp	x29, x30, [sp, #0x30]
000000000005cddc	ldp	x20, x19, [sp, #0x20]
000000000005cde0	ldp	x22, x21, [sp, #0x10]
000000000005cde4	ldp	x24, x23, [sp], #0x40
000000000005cde8	ret
000000000005cdec	ldr	x23, [x19]
000000000005cdf0	sub	x24, x21, x23
000000000005cdf4	adds	x8, x24, #0x1
000000000005cdf8	b.mi	0x5ce94
000000000005cdfc	lsl	x9, x24, #1
000000000005ce00	cmp	x9, x8
000000000005ce04	csel	x8, x9, x8, hi
000000000005ce08	mov	x9, #0x3fffffffffffffff
000000000005ce0c	mov	x10, #0x7fffffffffffffff
000000000005ce10	cmp	x24, x9
000000000005ce14	csel	x22, x8, x10, lo
000000000005ce18	cbz	x22, 0x5ce28
000000000005ce1c	mov	x0, x22
000000000005ce20	bl	0x889298 ; symbol stub for: __Znwm
000000000005ce24	b	0x5ce2c
000000000005ce28	mov	x0, #0x0
000000000005ce2c	add	x10, x0, x24
000000000005ce30	add	x8, x0, x22
000000000005ce34	ldrb	w11, [x20, #0xc]
000000000005ce38	mov	x9, x10
000000000005ce3c	strb	w11, [x9], #0x1
000000000005ce40	cmp	x21, x23
000000000005ce44	b.eq	0x5ce6c
000000000005ce48	mvn	x10, x23
000000000005ce4c	add	x10, x10, x21
000000000005ce50	ldrb	w11, [x21, #-0x1]!
000000000005ce54	strb	w11, [x0, x10]
000000000005ce58	sub	x10, x10, #0x1
000000000005ce5c	cmp	x21, x23
000000000005ce60	b.ne	0x5ce50
000000000005ce64	ldr	x21, [x19]
000000000005ce68	b	0x5ce70
000000000005ce6c	mov	x0, x10
000000000005ce70	stp	x0, x9, [x19]
000000000005ce74	str	x8, [x19, #0x10]
000000000005ce78	cbz	x21, 0x5cdd8
000000000005ce7c	mov	x0, x21
000000000005ce80	ldp	x29, x30, [sp, #0x30]
000000000005ce84	ldp	x20, x19, [sp, #0x20]
000000000005ce88	ldp	x22, x21, [sp, #0x10]
000000000005ce8c	ldp	x24, x23, [sp], #0x40
000000000005ce90	b	0x889280 ; symbol stub for: __ZdlPv
000000000005ce94	mov	x0, x19
000000000005ce98	bl	__ZNKSt3__16vectorIhNS_9allocatorIhEEE20__throw_length_errorB8ue170006Ev
```

### `ccStreamPacker::FlushWord()`

- **符号原名**：`__ZN14ccStreamPacker9FlushWordEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：85 行

```asm
00000000003b10c8	stp	x24, x23, [sp, #-0x40]!
00000000003b10cc	stp	x22, x21, [sp, #0x10]
00000000003b10d0	stp	x20, x19, [sp, #0x20]
00000000003b10d4	stp	x29, x30, [sp, #0x30]
00000000003b10d8	add	x29, sp, #0x30
00000000003b10dc	mov	x19, x0
00000000003b10e0	ldr	w8, [x0, #0x8]
00000000003b10e4	cmp	w8, #0x1
00000000003b10e8	b.lt	0x3b1160
00000000003b10ec	ldr	w8, [x19, #0x10]
00000000003b10f0	cmp	w8, #0x4
00000000003b10f4	b.eq	0x3b1128
00000000003b10f8	cmp	w8, #0x3
00000000003b10fc	b.eq	0x3b1144
00000000003b1100	cmp	w8, #0x2
00000000003b1104	b.ne	0x3b1154
00000000003b1108	ldr	x20, [x19, #0x18]
00000000003b110c	ldp	x21, x8, [x20, #0x8]
00000000003b1110	cmp	x21, x8
00000000003b1114	b.eq	0x3b1178
00000000003b1118	ldrb	w8, [x19, #0xc]
00000000003b111c	strb	w8, [x21], #0x1
00000000003b1120	str	x21, [x20, #0x8]
00000000003b1124	b	0x3b1154
00000000003b1128	ldr	x0, [x19, #0x40]
00000000003b112c	add	x1, x19, #0xc
00000000003b1130	ldr	x8, [x0]
00000000003b1134	ldr	x8, [x8, #0x18]
00000000003b1138	mov	w2, #0x1
00000000003b113c	blr	x8
00000000003b1140	b	0x3b1154
00000000003b1144	ldr	x0, [x19, #0x38]
00000000003b1148	add	x1, x19, #0xc
00000000003b114c	mov	w2, #0x1
00000000003b1150	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000003b1154	ldr	w8, [x19, #0x48]
00000000003b1158	add	w8, w8, #0x1
00000000003b115c	str	w8, [x19, #0x48]
00000000003b1160	strb	wzr, [x19, #0xc]
00000000003b1164	ldp	x29, x30, [sp, #0x30]
00000000003b1168	ldp	x20, x19, [sp, #0x20]
00000000003b116c	ldp	x22, x21, [sp, #0x10]
00000000003b1170	ldp	x24, x23, [sp], #0x40
00000000003b1174	ret
00000000003b1178	ldr	x23, [x20]
00000000003b117c	sub	x24, x21, x23
00000000003b1180	adds	x8, x24, #0x1
00000000003b1184	b.mi	0x3b1214
00000000003b1188	lsl	x9, x24, #1
00000000003b118c	cmp	x9, x8
00000000003b1190	csel	x8, x9, x8, hi
00000000003b1194	mov	x9, #0x3fffffffffffffff
00000000003b1198	mov	x10, #0x7fffffffffffffff
00000000003b119c	cmp	x24, x9
00000000003b11a0	csel	x22, x8, x10, lo
00000000003b11a4	cbz	x22, 0x3b11b4
00000000003b11a8	mov	x0, x22
00000000003b11ac	bl	0x889298 ; symbol stub for: __Znwm
00000000003b11b0	b	0x3b11b8
00000000003b11b4	mov	x0, #0x0
00000000003b11b8	add	x10, x0, x24
00000000003b11bc	add	x8, x0, x22
00000000003b11c0	ldrb	w11, [x19, #0xc]
00000000003b11c4	mov	x9, x10
00000000003b11c8	strb	w11, [x9], #0x1
00000000003b11cc	cmp	x21, x23
00000000003b11d0	b.eq	0x3b11f8
00000000003b11d4	mvn	x10, x23
00000000003b11d8	add	x10, x10, x21
00000000003b11dc	ldrb	w11, [x21, #-0x1]!
00000000003b11e0	strb	w11, [x0, x10]
00000000003b11e4	sub	x10, x10, #0x1
00000000003b11e8	cmp	x21, x23
00000000003b11ec	b.ne	0x3b11dc
00000000003b11f0	ldr	x21, [x20]
00000000003b11f4	b	0x3b11fc
00000000003b11f8	mov	x0, x10
00000000003b11fc	stp	x0, x9, [x20]
00000000003b1200	str	x8, [x20, #0x10]
00000000003b1204	cbz	x21, 0x3b1154
00000000003b1208	mov	x0, x21
00000000003b120c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b1210	b	0x3b1154
00000000003b1214	mov	x0, x20
00000000003b1218	bl	__ZNKSt3__16vectorIhNS_9allocatorIhEEE20__throw_length_errorB8ue170006Ev
```

### `ccStreamPacker::_Compactly(unsigned int, unsigned int, int)`

- **符号原名**：`__ZN14ccStreamPacker10_CompactlyEjji`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
00000000003b1720	stp	x22, x21, [sp, #-0x30]!
00000000003b1724	stp	x20, x19, [sp, #0x10]
00000000003b1728	stp	x29, x30, [sp, #0x20]
00000000003b172c	add	x29, sp, #0x20
00000000003b1730	mov	x19, x1
00000000003b1734	mov	x20, x0
00000000003b1738	cbz	w1, 0x3b174c
00000000003b173c	cmp	w19, #0x1
00000000003b1740	b.ne	0x3b1754
00000000003b1744	mov	w8, #0x0
00000000003b1748	b	0x3b1770
00000000003b174c	mov	w8, #-0x1
00000000003b1750	b	0x3b1770
00000000003b1754	mov	w8, #0x0
00000000003b1758	mov	x9, x19
00000000003b175c	lsr	w10, w9, #1
00000000003b1760	add	w8, w8, #0x1
00000000003b1764	cmp	w9, #0x4
00000000003b1768	mov	x9, x10
00000000003b176c	b.hs	0x3b175c
00000000003b1770	cmp	w8, #0x0
00000000003b1774	csel	w8, w8, wzr, gt
00000000003b1778	cbz	w2, 0x3b178c
00000000003b177c	cmp	w2, #0x1
00000000003b1780	b.ne	0x3b1794
00000000003b1784	mov	w9, #0x0
00000000003b1788	b	0x3b17ac
00000000003b178c	mov	w9, #-0x1
00000000003b1790	b	0x3b17ac
00000000003b1794	mov	w9, #0x0
00000000003b1798	lsr	w10, w2, #1
00000000003b179c	add	w9, w9, #0x1
00000000003b17a0	cmp	w2, #0x4
00000000003b17a4	mov	x2, x10
00000000003b17a8	b.hs	0x3b1798
00000000003b17ac	cmp	w9, #0x0
00000000003b17b0	csel	w9, w9, wzr, gt
00000000003b17b4	cmp	w9, w8
00000000003b17b8	b.hs	0x3b1804
00000000003b17bc	add	w10, w9, w3
00000000003b17c0	add	w10, w10, #0x1
00000000003b17c4	add	w11, w8, #0x1
00000000003b17c8	cmp	w10, w11
00000000003b17cc	csinc	w8, w10, w8, gt
00000000003b17d0	mvn	w10, w3
00000000003b17d4	add	w8, w8, w10
00000000003b17d8	cmp	w8, w9
00000000003b17dc	cinc	w10, w9, ne
00000000003b17e0	sub	w10, w8, w10
00000000003b17e4	cmp	w3, #0x1
00000000003b17e8	csinc	w11, w3, wzr, hi
00000000003b17ec	cmp	w8, w9
00000000003b17f0	udiv	w8, w10, w11
00000000003b17f4	cinc	w8, w8, ne
00000000003b17f8	add	w21, w8, #0x1
00000000003b17fc	madd	w9, w21, w3, w9
00000000003b1800	b	0x3b1808
00000000003b1804	mov	w21, #0x0
00000000003b1808	add	w8, w9, #0x1
00000000003b180c	cmp	w8, #0x20
00000000003b1810	mov	w8, #0x20
00000000003b1814	csinc	w22, w8, w9, ge
00000000003b1818	mov	x0, x20
00000000003b181c	mov	x1, x21
00000000003b1820	mov	w2, #0x0
00000000003b1824	bl	__ZN14ccStreamPacker9Append_16Eit
00000000003b1828	mov	x0, x20
00000000003b182c	mov	w1, #0x1
00000000003b1830	mov	w2, #0x1
00000000003b1834	bl	__ZN14ccStreamPacker11Append_WordEih
00000000003b1838	mov	x0, x20
00000000003b183c	mov	x1, x22
00000000003b1840	mov	x2, x19
00000000003b1844	bl	__ZN14ccStreamPacker9Append_32Eij
00000000003b1848	add	w8, w21, w22
00000000003b184c	add	w0, w8, #0x1
00000000003b1850	ldp	x29, x30, [sp, #0x20]
00000000003b1854	ldp	x20, x19, [sp, #0x10]
00000000003b1858	ldp	x22, x21, [sp], #0x30
00000000003b185c	ret
```

### `ccStreamPacker::Append_Stream(ccStreamUnpacker&)`

- **符号原名**：`__ZN14ccStreamPacker13Append_StreamER16ccStreamUnpacker`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
00000000003b2038	stp	x24, x23, [sp, #-0x40]!
00000000003b203c	stp	x22, x21, [sp, #0x10]
00000000003b2040	stp	x20, x19, [sp, #0x20]
00000000003b2044	stp	x29, x30, [sp, #0x30]
00000000003b2048	add	x29, sp, #0x30
00000000003b204c	mov	x19, x1
00000000003b2050	mov	x20, x0
00000000003b2054	ldr	w9, [x1, #0x8]
00000000003b2058	add	w8, w9, #0x7
00000000003b205c	cmp	w9, #0x0
00000000003b2060	csel	w8, w8, w9, lt
00000000003b2064	asr	w8, w8, #3
00000000003b2068	and	w21, w9, #0x7
00000000003b206c	ldr	w10, [x0, #0x10]
00000000003b2070	ldr	w11, [x1, #0x10]
00000000003b2074	cmp	w10, #0x2
00000000003b2078	ccmp	w11, #0x1, #0x0, eq
00000000003b207c	b.ne	0x3b2088
00000000003b2080	ldr	w10, [x19, #0x18]
00000000003b2084	cbz	w10, 0x3b20e8
00000000003b2088	cmp	w9, #0x8
00000000003b208c	b.lt	0x3b20bc
00000000003b2090	add	w22, w8, #0x1
00000000003b2094	mov	x0, x19
00000000003b2098	mov	w1, #0x8
00000000003b209c	bl	__ZN16ccStreamUnpacker6Read_8Ej
00000000003b20a0	mov	x2, x0
00000000003b20a4	mov	x0, x20
00000000003b20a8	mov	w1, #0x8
00000000003b20ac	bl	__ZN14ccStreamPacker11Append_WordEih
00000000003b20b0	sub	w22, w22, #0x1
00000000003b20b4	cmp	w22, #0x1
00000000003b20b8	b.gt	0x3b2094
00000000003b20bc	mov	x0, x19
00000000003b20c0	mov	x1, x21
00000000003b20c4	bl	__ZN16ccStreamUnpacker6Read_8Ej
00000000003b20c8	mov	x2, x0
00000000003b20cc	mov	x0, x20
00000000003b20d0	mov	x1, x21
00000000003b20d4	ldp	x29, x30, [sp, #0x30]
00000000003b20d8	ldp	x20, x19, [sp, #0x20]
00000000003b20dc	ldp	x22, x21, [sp, #0x10]
00000000003b20e0	ldp	x24, x23, [sp], #0x40
00000000003b20e4	b	__ZN14ccStreamPacker11Append_WordEih
00000000003b20e8	ldr	x22, [x19, #0x28]
00000000003b20ec	cmp	w9, #0x8
00000000003b20f0	b.lt	0x3b2114
00000000003b20f4	add	w23, w8, #0x1
00000000003b20f8	ldrb	w2, [x22], #0x1
00000000003b20fc	mov	x0, x20
00000000003b2100	mov	w1, #0x8
00000000003b2104	bl	__ZN14ccStreamPacker11Append_WordEih
00000000003b2108	sub	w23, w23, #0x1
00000000003b210c	cmp	w23, #0x1
00000000003b2110	b.gt	0x3b20f8
00000000003b2114	cbz	w21, 0x3b2138
00000000003b2118	ldr	w8, [x19, #0x8]
00000000003b211c	and	w1, w8, #0x7
00000000003b2120	ldrb	w8, [x22]
00000000003b2124	mov	w9, #0x8
00000000003b2128	sub	w9, w9, w1
00000000003b212c	lsr	w2, w8, w9
00000000003b2130	mov	x0, x20
00000000003b2134	bl	__ZN14ccStreamPacker11Append_WordEih
00000000003b2138	ldr	w8, [x19, #0x8]
00000000003b213c	str	w8, [x19, #0x18]
00000000003b2140	ldp	x29, x30, [sp, #0x30]
00000000003b2144	ldp	x20, x19, [sp, #0x20]
00000000003b2148	ldp	x22, x21, [sp, #0x10]
00000000003b214c	ldp	x24, x23, [sp], #0x40
00000000003b2150	ret
```

### `ccStreamPacker::Append_Var(int, void const*)`

- **符号原名**：`__ZN14ccStreamPacker10Append_VarEiPKv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
00000000003b15a4	stp	x24, x23, [sp, #-0x40]!
00000000003b15a8	stp	x22, x21, [sp, #0x10]
00000000003b15ac	stp	x20, x19, [sp, #0x20]
00000000003b15b0	stp	x29, x30, [sp, #0x30]
00000000003b15b4	add	x29, sp, #0x30
00000000003b15b8	mov	x20, x2
00000000003b15bc	mov	x21, x1
00000000003b15c0	mov	x19, x0
00000000003b15c4	ldr	x8, [x0]
00000000003b15c8	ldr	x8, [x8, #0x8]
00000000003b15cc	blr	x8
00000000003b15d0	tst	w0, #0x7
00000000003b15d4	b.eq	0x3b1604
00000000003b15d8	cmp	w21, #0x8
00000000003b15dc	b.lt	0x3b1670
00000000003b15e0	ldrb	w2, [x20], #0x1
00000000003b15e4	mov	x0, x19
00000000003b15e8	mov	w1, #0x8
00000000003b15ec	bl	__ZN14ccStreamPacker11Append_WordEih
00000000003b15f0	sub	w1, w21, #0x8
00000000003b15f4	cmp	w21, #0xf
00000000003b15f8	mov	x21, x1
00000000003b15fc	b.hi	0x3b15e0
00000000003b1600	b	0x3b1644
00000000003b1604	add	w8, w21, #0x7
00000000003b1608	cmp	w21, #0x0
00000000003b160c	csel	w8, w8, w21, lt
00000000003b1610	asr	w22, w8, #3
00000000003b1614	cmp	w21, #0x8
00000000003b1618	b.lt	0x3b163c
00000000003b161c	mov	x23, x22
00000000003b1620	mov	x24, x20
00000000003b1624	ldrb	w2, [x24], #0x1
00000000003b1628	mov	x0, x19
00000000003b162c	mov	w1, #0x8
00000000003b1630	bl	__ZN14ccStreamPacker11Append_WordEih
00000000003b1634	subs	w23, w23, #0x1
00000000003b1638	b.ne	0x3b1624
00000000003b163c	add	x20, x20, w22, sxtw
00000000003b1640	and	w1, w21, #0x7
00000000003b1644	cbz	w1, 0x3b1678
00000000003b1648	ldrb	w8, [x20]
00000000003b164c	mov	w9, #0x8
00000000003b1650	sub	w9, w9, w1
00000000003b1654	lsr	w2, w8, w9
00000000003b1658	mov	x0, x19
00000000003b165c	ldp	x29, x30, [sp, #0x30]
00000000003b1660	ldp	x20, x19, [sp, #0x20]
00000000003b1664	ldp	x22, x21, [sp, #0x10]
00000000003b1668	ldp	x24, x23, [sp], #0x40
00000000003b166c	b	__ZN14ccStreamPacker11Append_WordEih
00000000003b1670	mov	x1, x21
00000000003b1674	cbnz	w1, 0x3b1648
00000000003b1678	ldp	x29, x30, [sp, #0x30]
00000000003b167c	ldp	x20, x19, [sp, #0x20]
00000000003b1680	ldp	x22, x21, [sp, #0x10]
00000000003b1684	ldp	x24, x23, [sp], #0x40
00000000003b1688	ret
```

### `ccStreamPacker::_Mark(char)`

- **符号原名**：`__ZN14ccStreamPacker5_MarkEc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
00000000003b19a8	sub	sp, sp, #0x60
00000000003b19ac	stp	x20, x19, [sp, #0x40]
00000000003b19b0	stp	x29, x30, [sp, #0x50]
00000000003b19b4	add	x29, sp, #0x50
00000000003b19b8	mov	x19, x1
00000000003b19bc	and	w2, w1, #0xff
00000000003b19c0	mov	w1, #0x8
00000000003b19c4	bl	__ZN14ccStreamPacker11Append_WordEih
00000000003b19c8	adrp	x1, 1382 ; 0x917000
00000000003b19cc	add	x1, x1, #0x84f ; literal pool for: "["
00000000003b19d0	add	x0, sp, #0x8
00000000003b19d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003b19d8	add	x0, sp, #0x8
00000000003b19dc	mov	x1, x19
00000000003b19e0	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000003b19e4	ldur	q0, [sp, #0x8]
00000000003b19e8	str	q0, [sp, #0x20]
00000000003b19ec	ldr	x8, [sp, #0x18]
00000000003b19f0	str	x8, [sp, #0x30]
00000000003b19f4	stp	xzr, xzr, [sp, #0x10]
00000000003b19f8	str	xzr, [sp, #0x8]
00000000003b19fc	add	x0, sp, #0x20
00000000003b1a00	mov	w1, #0x5d
00000000003b1a04	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000003b1a08	ldr	x19, [sp, #0x20]
00000000003b1a0c	ldrsb	w20, [sp, #0x37]
00000000003b1a10	stp	xzr, xzr, [sp, #0x28]
00000000003b1a14	str	xzr, [sp, #0x20]
00000000003b1a18	ldrsb	w8, [sp, #0x1f]
00000000003b1a1c	tbnz	w8, #0x1f, 0x3b1a34
00000000003b1a20	tbnz	w20, #0x1f, 0x3b1a40
00000000003b1a24	ldp	x29, x30, [sp, #0x50]
00000000003b1a28	ldp	x20, x19, [sp, #0x40]
00000000003b1a2c	add	sp, sp, #0x60
00000000003b1a30	ret
00000000003b1a34	ldr	x0, [sp, #0x8]
00000000003b1a38	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b1a3c	tbz	w20, #0x1f, 0x3b1a24
00000000003b1a40	mov	x0, x19
00000000003b1a44	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b1a48	b	0x3b1a24
00000000003b1a4c	mov	x19, x0
00000000003b1a50	ldrsb	w8, [sp, #0x37]
00000000003b1a54	tbz	w8, #0x1f, 0x3b1a68
00000000003b1a58	ldr	x0, [sp, #0x20]
00000000003b1a5c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b1a60	b	0x3b1a68
00000000003b1a64	mov	x19, x0
00000000003b1a68	ldrsb	w8, [sp, #0x1f]
00000000003b1a6c	tbz	w8, #0x1f, 0x3b1a78
00000000003b1a70	ldr	x0, [sp, #0x8]
00000000003b1a74	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b1a78	mov	x0, x19
00000000003b1a7c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccStreamPacker::Append_Word(int, unsigned char)`

- **符号原名**：`__ZN14ccStreamPacker11Append_WordEih`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
00000000003b1444	stp	x24, x23, [sp, #-0x40]!
00000000003b1448	stp	x22, x21, [sp, #0x10]
00000000003b144c	stp	x20, x19, [sp, #0x20]
00000000003b1450	stp	x29, x30, [sp, #0x30]
00000000003b1454	add	x29, sp, #0x30
00000000003b1458	cmp	w1, #0x1
00000000003b145c	b.lt	0x3b14e4
00000000003b1460	mov	x19, x2
00000000003b1464	mov	x20, x1
00000000003b1468	mov	x21, x0
00000000003b146c	ldr	w8, [x0, #0x8]
00000000003b1470	mov	w22, #0x8
00000000003b1474	adrp	x23, 1458 ; 0x963000
00000000003b1478	add	x23, x23, #0x9d0
00000000003b147c	ands	w9, w8, #0x7
00000000003b1480	b.ne	0x3b1494
00000000003b1484	mov	x0, x21
00000000003b1488	bl	__ZN14ccStreamPacker9FlushWordEv
00000000003b148c	ldr	w8, [x21, #0x8]
00000000003b1490	and	w9, w8, #0x7
00000000003b1494	sub	w9, w22, w9
00000000003b1498	subs	w10, w9, w20
00000000003b149c	csel	w11, w9, w20, lo
00000000003b14a0	neg	w9, w10
00000000003b14a4	lsr	w12, w19, w9
00000000003b14a8	lsl	w13, w19, w10
00000000003b14ac	sub	w20, w20, w11
00000000003b14b0	ldr	w9, [x23, w20, sxtw #2]
00000000003b14b4	ldrb	w14, [x21, #0xc]
00000000003b14b8	cmp	w10, #0x0
00000000003b14bc	csel	w12, w12, w13, lt
00000000003b14c0	orr	w12, w14, w12
00000000003b14c4	strb	w12, [x21, #0xc]
00000000003b14c8	add	w8, w11, w8
00000000003b14cc	str	w8, [x21, #0x8]
00000000003b14d0	tbz	w10, #0x1f, 0x3b14e4
00000000003b14d4	and	w9, w9, w19
00000000003b14d8	and	w19, w9, #0xff
00000000003b14dc	cmp	w20, #0x0
00000000003b14e0	b.gt	0x3b147c
00000000003b14e4	ldp	x29, x30, [sp, #0x30]
00000000003b14e8	ldp	x20, x19, [sp, #0x20]
00000000003b14ec	ldp	x22, x21, [sp, #0x10]
00000000003b14f0	ldp	x24, x23, [sp], #0x40
00000000003b14f4	ret
```

### `ccStreamPacker::Empty()`

- **符号原名**：`__ZN14ccStreamPacker5EmptyEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000003b0450	sub	sp, sp, #0xb0
00000000003b0454	stp	x20, x19, [sp, #0x90]
00000000003b0458	stp	x29, x30, [sp, #0xa0]
00000000003b045c	add	x29, sp, #0xa0
00000000003b0460	mov	x19, x0
00000000003b0464	adrp	x8, 1524 ; 0x9a4000
00000000003b0468	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003b046c	ldr	x8, [x8]
00000000003b0470	stur	x8, [x29, #-0x18]
00000000003b0474	ldr	w8, [x0, #0x10]
00000000003b0478	cmp	w8, #0x3
00000000003b047c	b.eq	0x3b04a0
00000000003b0480	cmp	w8, #0x2
00000000003b0484	b.ne	0x3b04d0
00000000003b0488	ldr	x8, [x19, #0x18]
00000000003b048c	ldp	x9, x10, [x8]
00000000003b0490	cmp	x10, x9
00000000003b0494	b.eq	0x3b04d0
00000000003b0498	str	x9, [x8, #0x8]
00000000003b049c	b	0x3b04d0
00000000003b04a0	ldr	x8, [x19, #0x38]
00000000003b04a4	ldr	x9, [x8]
00000000003b04a8	ldur	x9, [x9, #-0x18]
00000000003b04ac	add	x8, x8, x9
00000000003b04b0	ldr	x0, [x8, #0x28]
00000000003b04b4	ldr	x8, [x0]
00000000003b04b8	ldr	x9, [x8, #0x20]
00000000003b04bc	mov	x8, sp
00000000003b04c0	mov	x1, #0x0
00000000003b04c4	mov	w2, #0x0
00000000003b04c8	mov	w3, #0x18
00000000003b04cc	blr	x9
00000000003b04d0	str	wzr, [x19, #0x8]
00000000003b04d4	ldur	x8, [x29, #-0x18]
00000000003b04d8	adrp	x9, 1524 ; 0x9a4000
00000000003b04dc	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003b04e0	ldr	x9, [x9]
00000000003b04e4	cmp	x9, x8
00000000003b04e8	b.ne	0x3b04fc
00000000003b04ec	ldp	x29, x30, [sp, #0xa0]
00000000003b04f0	ldp	x20, x19, [sp, #0x90]
00000000003b04f4	add	sp, sp, #0xb0
00000000003b04f8	ret
00000000003b04fc	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `ccStreamPacker::Append_Stream(ccStreamPacker&)`

- **符号原名**：`__ZN14ccStreamPacker13Append_StreamERS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
00000000003b2154	stp	x24, x23, [sp, #-0x40]!
00000000003b2158	stp	x22, x21, [sp, #0x10]
00000000003b215c	stp	x20, x19, [sp, #0x20]
00000000003b2160	stp	x29, x30, [sp, #0x30]
00000000003b2164	add	x29, sp, #0x30
00000000003b2168	mov	x19, x0
00000000003b216c	ldr	w23, [x1, #0x8]
00000000003b2170	add	w8, w23, #0x7
00000000003b2174	cmp	w23, #0x0
00000000003b2178	csel	w22, w8, w23, lt
00000000003b217c	and	w20, w23, #0x7
00000000003b2180	mov	x0, x1
00000000003b2184	mov	w1, #0x1
00000000003b2188	bl	__ZNK14ccStreamPacker4DataEb
00000000003b218c	mov	x21, x0
00000000003b2190	cmp	w23, #0x8
00000000003b2194	b.lt	0x3b21b4
00000000003b2198	asr	w22, w22, #3
00000000003b219c	ldrb	w2, [x21], #0x1
00000000003b21a0	mov	x0, x19
00000000003b21a4	mov	w1, #0x8
00000000003b21a8	bl	__ZN14ccStreamPacker11Append_WordEih
00000000003b21ac	subs	w22, w22, #0x1
00000000003b21b0	b.ne	0x3b219c
00000000003b21b4	cbz	w20, 0x3b21e4
00000000003b21b8	ldrb	w8, [x21]
00000000003b21bc	mov	w9, #0x8
00000000003b21c0	sub	w9, w9, w20
00000000003b21c4	lsr	w2, w8, w9
00000000003b21c8	mov	x0, x19
00000000003b21cc	mov	x1, x20
00000000003b21d0	ldp	x29, x30, [sp, #0x30]
00000000003b21d4	ldp	x20, x19, [sp, #0x20]
00000000003b21d8	ldp	x22, x21, [sp, #0x10]
00000000003b21dc	ldp	x24, x23, [sp], #0x40
00000000003b21e0	b	__ZN14ccStreamPacker11Append_WordEih
00000000003b21e4	ldp	x29, x30, [sp, #0x30]
00000000003b21e8	ldp	x20, x19, [sp, #0x20]
00000000003b21ec	ldp	x22, x21, [sp, #0x10]
00000000003b21f0	ldp	x24, x23, [sp], #0x40
00000000003b21f4	ret
```

### `ccStreamPacker::_AsciiString(char const*, int, int, int)`

- **符号原名**：`__ZN14ccStreamPacker12_AsciiStringEPKciii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
00000000003b1dd0	stp	x22, x21, [sp, #-0x30]!
00000000003b1dd4	stp	x20, x19, [sp, #0x10]
00000000003b1dd8	stp	x29, x30, [sp, #0x20]
00000000003b1ddc	add	x29, sp, #0x20
00000000003b1de0	mov	x21, x2
00000000003b1de4	mov	x19, x1
00000000003b1de8	mov	x20, x0
00000000003b1dec	mov	w8, #0x1f
00000000003b1df0	cmp	w3, #0x0
00000000003b1df4	csel	w2, w8, w3, eq
00000000003b1df8	mov	w8, #0x3
00000000003b1dfc	cmp	w4, #0x0
00000000003b1e00	csel	w3, w8, w4, eq
00000000003b1e04	mov	x1, x21
00000000003b1e08	bl	__ZN14ccStreamPacker10_CompactlyEjji
00000000003b1e0c	cmp	w21, #0x1
00000000003b1e10	b.lt	0x3b1e60
00000000003b1e14	mov	w21, w21
00000000003b1e18	ldrsb	w22, [x19]
00000000003b1e1c	tbnz	w22, #0x1f, 0x3b1e34
00000000003b1e20	and	w2, w22, #0x7f
00000000003b1e24	cbz	w2, 0x3b1e34
00000000003b1e28	mov	x0, x20
00000000003b1e2c	mov	w1, #0x7
00000000003b1e30	b	0x3b1e50
00000000003b1e34	mov	x0, x20
00000000003b1e38	mov	w1, #0x7
00000000003b1e3c	mov	w2, #0x0
00000000003b1e40	bl	__ZN14ccStreamPacker11Append_WordEih
00000000003b1e44	and	w2, w22, #0xff
00000000003b1e48	mov	x0, x20
00000000003b1e4c	mov	w1, #0x8
00000000003b1e50	bl	__ZN14ccStreamPacker11Append_WordEih
00000000003b1e54	add	x19, x19, #0x1
00000000003b1e58	subs	x21, x21, #0x1
00000000003b1e5c	b.ne	0x3b1e18
00000000003b1e60	ldp	x29, x30, [sp, #0x20]
00000000003b1e64	ldp	x20, x19, [sp, #0x10]
00000000003b1e68	ldp	x22, x21, [sp], #0x30
00000000003b1e6c	ret
```

### `ccStreamPacker::Swap(ccStreamPacker&)`

- **符号原名**：`__ZN14ccStreamPacker4SwapERS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
00000000003b01cc	ldr	x8, [x0, #0x18]
00000000003b01d0	ldr	x9, [x1, #0x18]
00000000003b01d4	ldr	x10, [x8]
00000000003b01d8	ldr	x11, [x9]
00000000003b01dc	str	x11, [x8]
00000000003b01e0	str	x10, [x9]
00000000003b01e4	ldr	x10, [x8, #0x8]
00000000003b01e8	ldr	x11, [x9, #0x8]
00000000003b01ec	str	x11, [x8, #0x8]
00000000003b01f0	str	x10, [x9, #0x8]
00000000003b01f4	ldr	x10, [x8, #0x10]
00000000003b01f8	ldr	x11, [x9, #0x10]
00000000003b01fc	str	x11, [x8, #0x10]
00000000003b0200	str	x10, [x9, #0x10]
00000000003b0204	ldr	x8, [x0, #0x38]
00000000003b0208	ldr	x9, [x1, #0x38]
00000000003b020c	str	x9, [x0, #0x38]
00000000003b0210	str	x8, [x1, #0x38]
00000000003b0214	ldr	w8, [x0, #0x48]
00000000003b0218	ldr	w9, [x1, #0x48]
00000000003b021c	str	w9, [x0, #0x48]
00000000003b0220	str	w8, [x1, #0x48]
00000000003b0224	ldrb	w8, [x0, #0x4c]
00000000003b0228	ldrb	w9, [x1, #0x4c]
00000000003b022c	strb	w9, [x0, #0x4c]
00000000003b0230	strb	w8, [x1, #0x4c]
00000000003b0234	ldr	w8, [x0, #0x8]
00000000003b0238	ldr	w9, [x1, #0x8]
00000000003b023c	str	w9, [x0, #0x8]
00000000003b0240	str	w8, [x1, #0x8]
00000000003b0244	ldrb	w8, [x0, #0xc]
00000000003b0248	ldrb	w9, [x1, #0xc]
00000000003b024c	strb	w9, [x0, #0xc]
00000000003b0250	strb	w8, [x1, #0xc]
00000000003b0254	ldr	w8, [x0, #0x10]
00000000003b0258	ldr	w9, [x1, #0x10]
00000000003b025c	str	w9, [x0, #0x10]
00000000003b0260	str	w8, [x1, #0x10]
00000000003b0264	ret
```

### `ccStreamPacker::ccStreamPacker(ccStreamPacker const&)`

- **符号原名**：`__ZN14ccStreamPackerC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
00000000003b0100	stp	x20, x19, [sp, #-0x20]!
00000000003b0104	stp	x29, x30, [sp, #0x10]
00000000003b0108	add	x29, sp, #0x10
00000000003b010c	mov	x19, x1
00000000003b0110	mov	x20, x0
00000000003b0114	ldr	w8, [x1, #0x8]
00000000003b0118	str	w8, [x0, #0x8]
00000000003b011c	ldrb	w8, [x1, #0xc]
00000000003b0120	strb	w8, [x0, #0xc]
00000000003b0124	ldr	w8, [x1, #0x10]
00000000003b0128	str	w8, [x0, #0x10]
00000000003b012c	ldrb	w8, [x1, #0x14]
00000000003b0130	strb	w8, [x0, #0x14]
00000000003b0134	adrp	x8, 1549 ; 0x9bd000
00000000003b0138	add	x8, x8, #0x818
00000000003b013c	add	x8, x8, #0x10
00000000003b0140	ldr	x9, [x1, #0x18]
00000000003b0144	stp	xzr, xzr, [x0, #0x28]
00000000003b0148	str	xzr, [x0, #0x20]!
00000000003b014c	ldr	x1, [x19, #0x20]!
00000000003b0150	str	x8, [x20]
00000000003b0154	cmp	x9, x19
00000000003b0158	csel	x8, x0, x9, eq
00000000003b015c	str	x8, [x20, #0x18]
00000000003b0160	ldr	x2, [x19, #0x8]
00000000003b0164	sub	x3, x2, x1
00000000003b0168	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE16__init_with_sizeB8ue170006IPhS5_EEvT_T0_m
00000000003b016c	ldp	x8, x9, [x19, #0x18]
00000000003b0170	stp	x8, x9, [x20, #0x38]
00000000003b0174	ldr	w8, [x19, #0x28]
00000000003b0178	str	w8, [x20, #0x48]
00000000003b017c	ldrb	w8, [x19, #0x2c]
00000000003b0180	strb	w8, [x20, #0x4c]
00000000003b0184	mov	x0, x20
00000000003b0188	ldp	x29, x30, [sp, #0x10]
00000000003b018c	ldp	x20, x19, [sp], #0x20
00000000003b0190	ret
```

### `ccStreamPacker::ByteCountString() const`

- **符号原名**：`__ZNK14ccStreamPacker15ByteCountStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000003b22f0	sub	sp, sp, #0x80
00000000003b22f4	stp	x20, x19, [sp, #0x60]
00000000003b22f8	stp	x29, x30, [sp, #0x70]
00000000003b22fc	add	x29, sp, #0x70
00000000003b2300	mov	x19, x8
00000000003b2304	adrp	x8, 1522 ; 0x9a4000
00000000003b2308	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003b230c	ldr	x8, [x8]
00000000003b2310	stur	x8, [x29, #-0x18]
00000000003b2314	ldr	w8, [x0, #0x8]
00000000003b2318	add	w9, w8, #0x7
00000000003b231c	cmp	w8, #0x0
00000000003b2320	csel	w9, w9, w8, lt
00000000003b2324	asr	w9, w9, #3
00000000003b2328	and	w8, w8, #0x7
00000000003b232c	stp	x9, x8, [sp]
00000000003b2330	adrp	x2, 1398 ; 0x928000
00000000003b2334	add	x2, x2, #0x174 ; literal pool for: "%d bytes + %d bits"
00000000003b2338	add	x0, sp, #0x18
00000000003b233c	mov	w1, #0x40
00000000003b2340	bl	0x889940 ; symbol stub for: _snprintf
00000000003b2344	add	x1, sp, #0x18
00000000003b2348	mov	x0, x19
00000000003b234c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003b2350	ldur	x8, [x29, #-0x18]
00000000003b2354	adrp	x9, 1522 ; 0x9a4000
00000000003b2358	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003b235c	ldr	x9, [x9]
00000000003b2360	cmp	x9, x8
00000000003b2364	b.ne	0x3b2378
00000000003b2368	ldp	x29, x30, [sp, #0x70]
00000000003b236c	ldp	x20, x19, [sp, #0x60]
00000000003b2370	add	sp, sp, #0x80
00000000003b2374	ret
00000000003b2378	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `ccStreamPacker::operator<(ccStreamPacker const&) const`

- **符号原名**：`__ZNK14ccStreamPackerltERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
000000000006ff1c	stp	x20, x19, [sp, #-0x20]!
000000000006ff20	stp	x29, x30, [sp, #0x10]
000000000006ff24	add	x29, sp, #0x10
000000000006ff28	mov	x20, x1
000000000006ff2c	mov	w1, #0x1
000000000006ff30	bl	__ZNK14ccStreamPacker12DataAsVectorEb
000000000006ff34	mov	x19, x0
000000000006ff38	mov	x0, x20
000000000006ff3c	mov	w1, #0x1
000000000006ff40	bl	__ZNK14ccStreamPacker12DataAsVectorEb
000000000006ff44	ldp	x11, x8, [x0]
000000000006ff48	cmp	x11, x8
000000000006ff4c	b.eq	0x6ff84
000000000006ff50	ldp	x10, x9, [x19]
000000000006ff54	add	x11, x11, #0x1
000000000006ff58	cmp	x10, x9
000000000006ff5c	b.eq	0x6ff8c
000000000006ff60	ldrb	w12, [x10]
000000000006ff64	ldurb	w13, [x11, #-0x1]
000000000006ff68	cmp	w12, w13
000000000006ff6c	b.lo	0x6ff8c
000000000006ff70	add	x10, x10, #0x1
000000000006ff74	cmp	w13, w12
000000000006ff78	ccmp	x11, x8, #0x4, hs
000000000006ff7c	add	x11, x11, #0x1
000000000006ff80	b.ne	0x6ff58
000000000006ff84	mov	w0, #0x0
000000000006ff88	b	0x6ff90
000000000006ff8c	mov	w0, #0x1
000000000006ff90	ldp	x29, x30, [sp, #0x10]
000000000006ff94	ldp	x20, x19, [sp], #0x20
000000000006ff98	ret
```

### `ccStreamPacker::DataAsVector(bool) const`

- **符号原名**：`__ZNK14ccStreamPacker12DataAsVectorEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
0000000000060ab8	stp	x20, x19, [sp, #-0x20]!
0000000000060abc	stp	x29, x30, [sp, #0x10]
0000000000060ac0	add	x29, sp, #0x10
0000000000060ac4	ldr	w8, [x0, #0x10]
0000000000060ac8	cmp	w8, #0x2
0000000000060acc	b.ne	0x60af0
0000000000060ad0	mov	x19, x0
0000000000060ad4	cbz	w1, 0x60ae0
0000000000060ad8	mov	x0, x19
0000000000060adc	bl	__ZN14ccStreamPacker11DoneWritingEv
0000000000060ae0	ldr	x0, [x19, #0x18]
0000000000060ae4	ldp	x29, x30, [sp, #0x10]
0000000000060ae8	ldp	x20, x19, [sp], #0x20
0000000000060aec	ret
0000000000060af0	mov	w0, #0x10
0000000000060af4	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000060af8	mov	x19, x0
0000000000060afc	adrp	x1, 2231 ; 0x917000
0000000000060b00	add	x1, x1, #0x450 ; literal pool for: "DataAsVector"
0000000000060b04	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000060b08	adrp	x1, 2372 ; 0x9a4000
0000000000060b0c	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000060b10	adrp	x2, 2372 ; 0x9a4000
0000000000060b14	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000060b18	mov	x0, x19
0000000000060b1c	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000060b20	mov	x20, x0
0000000000060b24	mov	x0, x19
0000000000060b28	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000060b2c	mov	x0, x20
0000000000060b30	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccStreamPacker::LoadFullyFormed(void const*, int)`

- **符号原名**：`__ZN14ccStreamPacker15LoadFullyFormedEPKvi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
00000000003b0500	stp	x22, x21, [sp, #-0x30]!
00000000003b0504	stp	x20, x19, [sp, #0x10]
00000000003b0508	stp	x29, x30, [sp, #0x20]
00000000003b050c	add	x29, sp, #0x20
00000000003b0510	mov	x19, x2
00000000003b0514	mov	x20, x1
00000000003b0518	mov	x21, x0
00000000003b051c	bl	__ZN14ccStreamPacker5EmptyEv
00000000003b0520	mov	w8, #0x2
00000000003b0524	str	w8, [x21, #0x10]
00000000003b0528	add	x0, x21, #0x20
00000000003b052c	str	x0, [x21, #0x18]
00000000003b0530	add	w8, w19, #0x7
00000000003b0534	add	w9, w19, #0xe
00000000003b0538	cmp	w8, #0x0
00000000003b053c	csel	w8, w9, w8, lt
00000000003b0540	asr	w9, w8, #3
00000000003b0544	str	w9, [x21, #0x48]
00000000003b0548	ldr	x1, [x21, #0x28]
00000000003b054c	sbfx	x4, x8, #3, #29
00000000003b0550	add	x3, x20, w9, sxtw
00000000003b0554	mov	x2, x20
00000000003b0558	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE18__insert_with_sizeB8ue170006IPhS5_EENS_11__wrap_iterIS5_EENS6_IPKhEET_T0_l
00000000003b055c	str	w19, [x21, #0x8]
00000000003b0560	mov	w8, #0x1
00000000003b0564	strb	w8, [x21, #0x4c]
00000000003b0568	ldp	x29, x30, [sp, #0x20]
00000000003b056c	ldp	x20, x19, [sp, #0x10]
00000000003b0570	ldp	x22, x21, [sp], #0x30
00000000003b0574	ret
```

### `ccStreamPacker::Append_BinaryString(void const*, int, int, int)`

- **符号原名**：`__ZN14ccStreamPacker19Append_BinaryStringEPKviii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000003b1bc8	stp	x22, x21, [sp, #-0x30]!
00000000003b1bcc	stp	x20, x19, [sp, #0x10]
00000000003b1bd0	stp	x29, x30, [sp, #0x20]
00000000003b1bd4	add	x29, sp, #0x20
00000000003b1bd8	mov	x21, x2
00000000003b1bdc	mov	x19, x1
00000000003b1be0	mov	x20, x0
00000000003b1be4	mov	w8, #0x1f
00000000003b1be8	cmp	w3, #0x0
00000000003b1bec	csel	w2, w8, w3, eq
00000000003b1bf0	mov	w8, #0x3
00000000003b1bf4	cmp	w4, #0x0
00000000003b1bf8	csel	w3, w8, w4, eq
00000000003b1bfc	mov	x1, x21
00000000003b1c00	bl	__ZN14ccStreamPacker10_CompactlyEjji
00000000003b1c04	cmp	w21, #0x1
00000000003b1c08	b.lt	0x3b1c28
00000000003b1c0c	mov	w21, w21
00000000003b1c10	ldrb	w2, [x19], #0x1
00000000003b1c14	mov	x0, x20
00000000003b1c18	mov	w1, #0x8
00000000003b1c1c	bl	__ZN14ccStreamPacker11Append_WordEih
00000000003b1c20	subs	x21, x21, #0x1
00000000003b1c24	b.ne	0x3b1c10
00000000003b1c28	ldp	x29, x30, [sp, #0x20]
00000000003b1c2c	ldp	x20, x19, [sp, #0x10]
00000000003b1c30	ldp	x22, x21, [sp], #0x30
00000000003b1c34	ret
```

### `ccStreamPacker::ReleaseVector(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>&)`

- **符号原名**：`__ZN14ccStreamPacker13ReleaseVectorERNSt3__16vectorIhNS0_9allocatorIhEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000003b3a60	stp	x20, x19, [sp, #-0x20]!
00000000003b3a64	stp	x29, x30, [sp, #0x10]
00000000003b3a68	add	x29, sp, #0x10
00000000003b3a6c	mov	x20, x1
00000000003b3a70	mov	x19, x0
00000000003b3a74	ldrb	w8, [x0, #0x4c]
00000000003b3a78	cbnz	w8, 0x3b3a8c
00000000003b3a7c	mov	x0, x19
00000000003b3a80	bl	__ZN14ccStreamPacker9FlushWordEv
00000000003b3a84	mov	w8, #0x1
00000000003b3a88	strb	w8, [x19, #0x4c]
00000000003b3a8c	ldr	x8, [x20]
00000000003b3a90	ldr	x9, [x19, #0x20]
00000000003b3a94	str	x9, [x20]
00000000003b3a98	str	x8, [x19, #0x20]
00000000003b3a9c	ldr	x8, [x20, #0x8]
00000000003b3aa0	ldr	x9, [x19, #0x28]
00000000003b3aa4	str	x9, [x20, #0x8]
00000000003b3aa8	str	x8, [x19, #0x28]
00000000003b3aac	ldr	x8, [x20, #0x10]
00000000003b3ab0	ldr	x9, [x19, #0x30]
00000000003b3ab4	str	x9, [x20, #0x10]
00000000003b3ab8	str	x8, [x19, #0x30]
00000000003b3abc	str	xzr, [x19, #0x18]
00000000003b3ac0	str	wzr, [x19, #0x10]
00000000003b3ac4	ldp	x29, x30, [sp, #0x10]
00000000003b3ac8	ldp	x20, x19, [sp], #0x20
00000000003b3acc	ret
```

### `ccStreamPacker::Append_Vbi(ccVecWithBitCount const&, int, int)`

- **符号原名**：`__ZN14ccStreamPacker10Append_VbiERK17ccVecWithBitCountii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000003b1f3c	stp	x20, x19, [sp, #-0x20]!
00000000003b1f40	stp	x29, x30, [sp, #0x10]
00000000003b1f44	add	x29, sp, #0x10
00000000003b1f48	mov	x4, x3
00000000003b1f4c	mov	x3, x2
00000000003b1f50	mov	x20, x1
00000000003b1f54	mov	x19, x0
00000000003b1f58	ldp	x8, x9, [x1]
00000000003b1f5c	cmp	x8, x9
00000000003b1f60	csel	x1, xzr, x8, eq
00000000003b1f64	sub	w2, w9, w8
00000000003b1f68	bl	__ZN14ccStreamPacker19Append_BinaryStringEPKviii
00000000003b1f6c	ldp	x8, x9, [x20]
00000000003b1f70	cmp	x8, x9
00000000003b1f74	b.eq	0x3b1f9c
00000000003b1f78	ldr	w8, [x20, #0x18]
00000000003b1f7c	cmp	w8, #0x8
00000000003b1f80	csel	w8, wzr, w8, eq
00000000003b1f84	and	w2, w8, #0xff
00000000003b1f88	mov	x0, x19
00000000003b1f8c	mov	w1, #0x3
00000000003b1f90	ldp	x29, x30, [sp, #0x10]
00000000003b1f94	ldp	x20, x19, [sp], #0x20
00000000003b1f98	b	__ZN14ccStreamPacker11Append_WordEih
00000000003b1f9c	ldp	x29, x30, [sp, #0x10]
00000000003b1fa0	ldp	x20, x19, [sp], #0x20
00000000003b1fa4	ret
```

### `ccStreamPacker::LoadFullyFormed(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&)`

- **符号原名**：`__ZN14ccStreamPacker15LoadFullyFormedERKNSt3__16vectorIhNS0_9allocatorIhEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000003b03e8	stp	x20, x19, [sp, #-0x20]!
00000000003b03ec	stp	x29, x30, [sp, #0x10]
00000000003b03f0	add	x29, sp, #0x10
00000000003b03f4	mov	x20, x1
00000000003b03f8	mov	x19, x0
00000000003b03fc	bl	__ZN14ccStreamPacker5EmptyEv
00000000003b0400	mov	w8, #0x2
00000000003b0404	str	w8, [x19, #0x10]
00000000003b0408	add	x0, x19, #0x20
00000000003b040c	str	x0, [x19, #0x18]
00000000003b0410	cmp	x0, x20
00000000003b0414	b.eq	0x3b0424
00000000003b0418	ldp	x1, x2, [x20]
00000000003b041c	sub	x3, x2, x1
00000000003b0420	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE18__assign_with_sizeB8ue170006IPhS5_EEvT_T0_l
00000000003b0424	ldr	w8, [x20, #0x8]
00000000003b0428	ldr	w9, [x20]
00000000003b042c	sub	w8, w8, w9
00000000003b0430	str	w8, [x19, #0x48]
00000000003b0434	lsl	w8, w8, #3
00000000003b0438	str	w8, [x19, #0x8]
00000000003b043c	mov	w8, #0x1
00000000003b0440	strb	w8, [x19, #0x4c]
00000000003b0444	ldp	x29, x30, [sp, #0x10]
00000000003b0448	ldp	x20, x19, [sp], #0x20
00000000003b044c	ret
```

### `ccStreamPacker::Append_32(int, unsigned int)`

- **符号原名**：`__ZN14ccStreamPacker9Append_32Eij`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000003b153c	stp	x20, x19, [sp, #-0x20]!
00000000003b1540	stp	x29, x30, [sp, #0x10]
00000000003b1544	add	x29, sp, #0x10
00000000003b1548	mov	x20, x2
00000000003b154c	mov	x19, x0
00000000003b1550	subs	w8, w1, #0x10
00000000003b1554	b.gt	0x3b156c
00000000003b1558	and	w2, w20, #0xffff
00000000003b155c	mov	x0, x19
00000000003b1560	ldp	x29, x30, [sp, #0x10]
00000000003b1564	ldp	x20, x19, [sp], #0x20
00000000003b1568	b	__ZN14ccStreamPacker9Append_16Eit
00000000003b156c	lsr	w2, w20, #16
00000000003b1570	mov	x0, x19
00000000003b1574	mov	x1, x8
00000000003b1578	bl	__ZN14ccStreamPacker9Append_16Eit
00000000003b157c	ubfx	w2, w20, #8, #8
00000000003b1580	mov	x0, x19
00000000003b1584	mov	w1, #0x8
00000000003b1588	bl	__ZN14ccStreamPacker11Append_WordEih
00000000003b158c	and	w2, w20, #0xff
00000000003b1590	mov	x0, x19
00000000003b1594	mov	w1, #0x8
00000000003b1598	ldp	x29, x30, [sp, #0x10]
00000000003b159c	ldp	x20, x19, [sp], #0x20
00000000003b15a0	b	__ZN14ccStreamPacker11Append_WordEih
```

### `ccStreamPacker::Data(bool) const`

- **符号原名**：`__ZNK14ccStreamPacker4DataEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000003b21f8	stp	x20, x19, [sp, #-0x20]!
00000000003b21fc	stp	x29, x30, [sp, #0x10]
00000000003b2200	add	x29, sp, #0x10
00000000003b2204	mov	x19, x0
00000000003b2208	cbz	w1, 0x3b2224
00000000003b220c	ldrb	w8, [x19, #0x4c]
00000000003b2210	cbnz	w8, 0x3b2224
00000000003b2214	mov	x0, x19
00000000003b2218	bl	__ZN14ccStreamPacker9FlushWordEv
00000000003b221c	mov	w8, #0x1
00000000003b2220	strb	w8, [x19, #0x4c]
00000000003b2224	ldr	w8, [x19, #0x8]
00000000003b2228	cbz	w8, 0x3b2240
00000000003b222c	ldr	x8, [x19, #0x18]
00000000003b2230	ldp	x9, x8, [x8]
00000000003b2234	cmp	x9, x8
00000000003b2238	csel	x0, xzr, x9, eq
00000000003b223c	b	0x3b2244
00000000003b2240	mov	x0, #0x0
00000000003b2244	ldp	x29, x30, [sp, #0x10]
00000000003b2248	ldp	x20, x19, [sp], #0x20
00000000003b224c	ret
```

### `ccStreamPacker::ccStreamPacker()`

- **符号原名**：`__ZN14ccStreamPackerC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000003b0068	str	wzr, [x0, #0x8]
00000000003b006c	strb	wzr, [x0, #0xc]
00000000003b0070	mov	w8, #0x2
00000000003b0074	str	w8, [x0, #0x10]
00000000003b0078	adrp	x8, 1549 ; 0x9bd000
00000000003b007c	add	x8, x8, #0x818
00000000003b0080	add	x8, x8, #0x10
00000000003b0084	str	x8, [x0]
00000000003b0088	movi.2d	v0, #0000000000000000
00000000003b008c	str	q0, [x0, #0x30]
00000000003b0090	str	xzr, [x0, #0x40]
00000000003b0094	mov	x8, x0
00000000003b0098	str	q0, [x8, #0x20]!
00000000003b009c	mov	w9, #0x1
00000000003b00a0	strb	w9, [x0, #0x14]
00000000003b00a4	str	wzr, [x0, #0x48]
00000000003b00a8	strb	wzr, [x0, #0x4c]
00000000003b00ac	str	x8, [x0, #0x18]
00000000003b00b0	ret
```

### `ccStreamPacker::ccStreamPacker()`

- **符号原名**：`__ZN14ccStreamPackerC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000003b00b4	str	wzr, [x0, #0x8]
00000000003b00b8	strb	wzr, [x0, #0xc]
00000000003b00bc	mov	w8, #0x2
00000000003b00c0	str	w8, [x0, #0x10]
00000000003b00c4	adrp	x8, 1549 ; 0x9bd000
00000000003b00c8	add	x8, x8, #0x818
00000000003b00cc	add	x8, x8, #0x10
00000000003b00d0	str	x8, [x0]
00000000003b00d4	movi.2d	v0, #0000000000000000
00000000003b00d8	str	q0, [x0, #0x30]
00000000003b00dc	str	xzr, [x0, #0x40]
00000000003b00e0	mov	x8, x0
00000000003b00e4	str	q0, [x8, #0x20]!
00000000003b00e8	mov	w9, #0x1
00000000003b00ec	strb	w9, [x0, #0x14]
00000000003b00f0	str	wzr, [x0, #0x48]
00000000003b00f4	strb	wzr, [x0, #0x4c]
00000000003b00f8	str	x8, [x0, #0x18]
00000000003b00fc	ret
```

### `ccStreamPacker::_VarOnByteBoundary(int, void const*)`

- **符号原名**：`__ZN14ccStreamPacker18_VarOnByteBoundaryEiPKv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000003b168c	stp	x22, x21, [sp, #-0x30]!
00000000003b1690	stp	x20, x19, [sp, #0x10]
00000000003b1694	stp	x29, x30, [sp, #0x20]
00000000003b1698	add	x29, sp, #0x20
00000000003b169c	cmp	w1, #0x1
00000000003b16a0	b.lt	0x3b16c8
00000000003b16a4	mov	x19, x2
00000000003b16a8	mov	x20, x1
00000000003b16ac	mov	x21, x0
00000000003b16b0	ldrb	w2, [x19], #0x1
00000000003b16b4	mov	x0, x21
00000000003b16b8	mov	w1, #0x8
00000000003b16bc	bl	__ZN14ccStreamPacker11Append_WordEih
00000000003b16c0	subs	w20, w20, #0x1
00000000003b16c4	b.ne	0x3b16b0
00000000003b16c8	ldp	x29, x30, [sp, #0x20]
00000000003b16cc	ldp	x20, x19, [sp, #0x10]
00000000003b16d0	ldp	x22, x21, [sp], #0x30
00000000003b16d4	ret
```

### `ccStreamPacker::_KnownCeiling(unsigned int, unsigned int)`

- **符号原名**：`__ZN14ccStreamPacker13_KnownCeilingEjj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000003b18e8	mov	x8, x1
00000000003b18ec	cbz	w2, 0x3b1900
00000000003b18f0	cmp	w2, #0x1
00000000003b18f4	b.ne	0x3b1908
00000000003b18f8	mov	w9, #0x0
00000000003b18fc	b	0x3b1920
00000000003b1900	mov	w9, #-0x1
00000000003b1904	b	0x3b1920
00000000003b1908	mov	w9, #0x0
00000000003b190c	lsr	w10, w2, #1
00000000003b1910	add	w9, w9, #0x1
00000000003b1914	cmp	w2, #0x4
00000000003b1918	mov	x2, x10
00000000003b191c	b.hs	0x3b190c
00000000003b1920	cmp	w9, #0x0
00000000003b1924	csel	w9, w9, wzr, gt
00000000003b1928	add	w1, w9, #0x1
00000000003b192c	mov	x2, x8
00000000003b1930	b	__ZN14ccStreamPacker9Append_32Eij
```

### `ccStreamPacker::Append_16(int, unsigned short)`

- **符号原名**：`__ZN14ccStreamPacker9Append_16Eit`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000003b14f8	stp	x20, x19, [sp, #-0x20]!
00000000003b14fc	stp	x29, x30, [sp, #0x10]
00000000003b1500	add	x29, sp, #0x10
00000000003b1504	mov	x19, x2
00000000003b1508	mov	x20, x0
00000000003b150c	cmp	w1, #0x9
00000000003b1510	b.lt	0x3b1528
00000000003b1514	sub	w1, w1, #0x8
00000000003b1518	lsr	w2, w19, #8
00000000003b151c	mov	x0, x20
00000000003b1520	bl	__ZN14ccStreamPacker11Append_WordEih
00000000003b1524	mov	w1, #0x8
00000000003b1528	and	w2, w19, #0xff
00000000003b152c	mov	x0, x20
00000000003b1530	ldp	x29, x30, [sp, #0x10]
00000000003b1534	ldp	x20, x19, [sp], #0x20
00000000003b1538	b	__ZN14ccStreamPacker11Append_WordEih
```

### `ccStreamPacker::~ccStreamPacker()`

- **符号原名**：`__ZN14ccStreamPackerD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000005ccd4	stp	x20, x19, [sp, #-0x20]!
000000000005ccd8	stp	x29, x30, [sp, #0x10]
000000000005ccdc	add	x29, sp, #0x10
000000000005cce0	mov	x19, x0
000000000005cce4	adrp	x8, 2401 ; 0x9bd000
000000000005cce8	add	x8, x8, #0x818
000000000005ccec	add	x8, x8, #0x10
000000000005ccf0	str	x8, [x0]
000000000005ccf4	ldr	x0, [x0, #0x20]
000000000005ccf8	cbz	x0, 0x5cd04
000000000005ccfc	str	x0, [x19, #0x28]
000000000005cd00	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005cd04	mov	x0, x19
000000000005cd08	ldp	x29, x30, [sp, #0x10]
000000000005cd0c	ldp	x20, x19, [sp], #0x20
000000000005cd10	ret
```

### `ccStreamPacker::~ccStreamPacker()`

- **符号原名**：`__ZN14ccStreamPackerD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000006ea5c	stp	x20, x19, [sp, #-0x20]!
000000000006ea60	stp	x29, x30, [sp, #0x10]
000000000006ea64	add	x29, sp, #0x10
000000000006ea68	mov	x19, x0
000000000006ea6c	adrp	x8, 2383 ; 0x9bd000
000000000006ea70	add	x8, x8, #0x818
000000000006ea74	add	x8, x8, #0x10
000000000006ea78	str	x8, [x0]
000000000006ea7c	ldr	x0, [x0, #0x20]
000000000006ea80	cbz	x0, 0x6ea8c
000000000006ea84	str	x0, [x19, #0x28]
000000000006ea88	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006ea8c	mov	x0, x19
000000000006ea90	ldp	x29, x30, [sp, #0x10]
000000000006ea94	ldp	x20, x19, [sp], #0x20
000000000006ea98	b	0x889280 ; symbol stub for: __ZdlPv
```

### `ccStreamPacker::ccStreamPacker(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>&)`

- **符号原名**：`__ZN14ccStreamPackerC2ERNSt3__16vectorIhNS0_9allocatorIhEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000003b0268	str	wzr, [x0, #0x8]
00000000003b026c	strb	wzr, [x0, #0xc]
00000000003b0270	adrp	x8, 1549 ; 0x9bd000
00000000003b0274	add	x8, x8, #0x818
00000000003b0278	add	x8, x8, #0x10
00000000003b027c	str	x8, [x0]
00000000003b0280	stp	xzr, xzr, [x0, #0x28]
00000000003b0284	mov	w8, #0x1
00000000003b0288	strb	w8, [x0, #0x14]
00000000003b028c	str	wzr, [x0, #0x48]
00000000003b0290	strb	wzr, [x0, #0x4c]
00000000003b0294	mov	w8, #0x2
00000000003b0298	str	w8, [x0, #0x10]
00000000003b029c	stp	x1, xzr, [x0, #0x18]
00000000003b02a0	stp	xzr, xzr, [x0, #0x38]
00000000003b02a4	ret
```

### `ccStreamPacker::ccStreamPacker(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>&)`

- **符号原名**：`__ZN14ccStreamPackerC1ERNSt3__16vectorIhNS0_9allocatorIhEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000003b02a8	str	wzr, [x0, #0x8]
00000000003b02ac	strb	wzr, [x0, #0xc]
00000000003b02b0	adrp	x8, 1549 ; 0x9bd000
00000000003b02b4	add	x8, x8, #0x818
00000000003b02b8	add	x8, x8, #0x10
00000000003b02bc	str	x8, [x0]
00000000003b02c0	stp	xzr, xzr, [x0, #0x28]
00000000003b02c4	mov	w8, #0x1
00000000003b02c8	strb	w8, [x0, #0x14]
00000000003b02cc	str	wzr, [x0, #0x48]
00000000003b02d0	strb	wzr, [x0, #0x4c]
00000000003b02d4	mov	w8, #0x2
00000000003b02d8	str	w8, [x0, #0x10]
00000000003b02dc	stp	x1, xzr, [x0, #0x18]
00000000003b02e0	stp	xzr, xzr, [x0, #0x38]
00000000003b02e4	ret
```

### `ccStreamPacker::ccStreamPacker(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN14ccStreamPackerC2ERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000003b02e8	str	wzr, [x0, #0x8]
00000000003b02ec	strb	wzr, [x0, #0xc]
00000000003b02f0	adrp	x8, 1549 ; 0x9bd000
00000000003b02f4	add	x8, x8, #0x818
00000000003b02f8	add	x8, x8, #0x10
00000000003b02fc	str	x8, [x0]
00000000003b0300	stp	xzr, xzr, [x0, #0x28]
00000000003b0304	mov	w8, #0x1
00000000003b0308	strb	w8, [x0, #0x14]
00000000003b030c	str	wzr, [x0, #0x48]
00000000003b0310	strb	wzr, [x0, #0x4c]
00000000003b0314	mov	w8, #0x3
00000000003b0318	str	w8, [x0, #0x10]
00000000003b031c	stp	xzr, xzr, [x0, #0x18]
00000000003b0320	stp	x1, xzr, [x0, #0x38]
00000000003b0324	ret
```

### `ccStreamPacker::ccStreamPacker(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN14ccStreamPackerC1ERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000003b0328	str	wzr, [x0, #0x8]
00000000003b032c	strb	wzr, [x0, #0xc]
00000000003b0330	adrp	x8, 1549 ; 0x9bd000
00000000003b0334	add	x8, x8, #0x818
00000000003b0338	add	x8, x8, #0x10
00000000003b033c	str	x8, [x0]
00000000003b0340	stp	xzr, xzr, [x0, #0x28]
00000000003b0344	mov	w8, #0x1
00000000003b0348	strb	w8, [x0, #0x14]
00000000003b034c	str	wzr, [x0, #0x48]
00000000003b0350	strb	wzr, [x0, #0x4c]
00000000003b0354	mov	w8, #0x3
00000000003b0358	str	w8, [x0, #0x10]
00000000003b035c	stp	xzr, xzr, [x0, #0x18]
00000000003b0360	stp	x1, xzr, [x0, #0x38]
00000000003b0364	ret
```

### `ccStreamPacker::ccStreamPacker(csBinaryStream&)`

- **符号原名**：`__ZN14ccStreamPackerC2ER14csBinaryStream`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000003b0368	str	wzr, [x0, #0x8]
00000000003b036c	strb	wzr, [x0, #0xc]
00000000003b0370	adrp	x8, 1549 ; 0x9bd000
00000000003b0374	add	x8, x8, #0x818
00000000003b0378	add	x8, x8, #0x10
00000000003b037c	str	x8, [x0]
00000000003b0380	stp	xzr, xzr, [x0, #0x28]
00000000003b0384	mov	w8, #0x1
00000000003b0388	strb	w8, [x0, #0x14]
00000000003b038c	str	wzr, [x0, #0x48]
00000000003b0390	strb	wzr, [x0, #0x4c]
00000000003b0394	mov	w8, #0x4
00000000003b0398	str	w8, [x0, #0x10]
00000000003b039c	stp	xzr, xzr, [x0, #0x18]
00000000003b03a0	stp	xzr, x1, [x0, #0x38]
00000000003b03a4	ret
```

### `ccStreamPacker::ccStreamPacker(csBinaryStream&)`

- **符号原名**：`__ZN14ccStreamPackerC1ER14csBinaryStream`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000003b03a8	str	wzr, [x0, #0x8]
00000000003b03ac	strb	wzr, [x0, #0xc]
00000000003b03b0	adrp	x8, 1549 ; 0x9bd000
00000000003b03b4	add	x8, x8, #0x818
00000000003b03b8	add	x8, x8, #0x10
00000000003b03bc	str	x8, [x0]
00000000003b03c0	stp	xzr, xzr, [x0, #0x28]
00000000003b03c4	mov	w8, #0x1
00000000003b03c8	strb	w8, [x0, #0x14]
00000000003b03cc	str	wzr, [x0, #0x48]
00000000003b03d0	strb	wzr, [x0, #0x4c]
00000000003b03d4	mov	w8, #0x4
00000000003b03d8	str	w8, [x0, #0x10]
00000000003b03dc	stp	xzr, xzr, [x0, #0x18]
00000000003b03e0	stp	xzr, x1, [x0, #0x38]
00000000003b03e4	ret
```

### `ccStreamPacker::operator=(ccStreamPacker const&)`

- **符号原名**：`__ZN14ccStreamPackeraSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000003b0198	stp	x20, x19, [sp, #-0x20]!
00000000003b019c	stp	x29, x30, [sp, #0x10]
00000000003b01a0	add	x29, sp, #0x10
00000000003b01a4	mov	x19, x1
00000000003b01a8	mov	x20, x0
00000000003b01ac	ldr	x8, [x0]
00000000003b01b0	ldr	x8, [x8, #0x20]
00000000003b01b4	blr	x8
00000000003b01b8	mov	x0, x20
00000000003b01bc	mov	x1, x19
00000000003b01c0	ldp	x29, x30, [sp, #0x10]
00000000003b01c4	ldp	x20, x19, [sp], #0x20
00000000003b01c8	b	__ZN14ccStreamPackerC2ERKS_
```

### `ccStreamPacker::DoneWriting()`

- **符号原名**：`__ZN14ccStreamPacker11DoneWritingEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000003b1414	stp	x20, x19, [sp, #-0x20]!
00000000003b1418	stp	x29, x30, [sp, #0x10]
00000000003b141c	add	x29, sp, #0x10
00000000003b1420	ldrb	w8, [x0, #0x4c]
00000000003b1424	cbnz	w8, 0x3b1438
00000000003b1428	mov	x19, x0
00000000003b142c	bl	__ZN14ccStreamPacker9FlushWordEv
00000000003b1430	mov	w8, #0x1
00000000003b1434	strb	w8, [x19, #0x4c]
00000000003b1438	ldp	x29, x30, [sp, #0x10]
00000000003b143c	ldp	x20, x19, [sp], #0x20
00000000003b1440	ret
```

### `ccStreamPacker::_Boolean(bool)`

- **符号原名**：`__ZN14ccStreamPacker8_BooleanEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000003b2250	stp	x20, x19, [sp, #-0x20]!
00000000003b2254	stp	x29, x30, [sp, #0x10]
00000000003b2258	add	x29, sp, #0x10
00000000003b225c	mov	x19, x1
00000000003b2260	mov	w1, #0x1
00000000003b2264	mov	x2, x19
00000000003b2268	bl	__ZN14ccStreamPacker11Append_WordEih
00000000003b226c	mov	x0, x19
00000000003b2270	ldp	x29, x30, [sp, #0x10]
00000000003b2274	ldp	x20, x19, [sp], #0x20
00000000003b2278	ret
```

### `ccStreamPacker::GetDataAsBuffer() const`

- **符号原名**：`__ZNK14ccStreamPacker15GetDataAsBufferEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
000000000006ea34	ldr	w8, [x0, #0x10]
000000000006ea38	cmp	w8, #0x3
000000000006ea3c	b.ne	0x6ea48
000000000006ea40	mov	x0, #0x0
000000000006ea44	ret
000000000006ea48	ldr	x8, [x0, #0x18]
000000000006ea4c	ldp	x9, x8, [x8]
000000000006ea50	cmp	x9, x8
000000000006ea54	csel	x0, xzr, x9, eq
000000000006ea58	ret
```

