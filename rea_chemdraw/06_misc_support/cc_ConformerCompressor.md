# 类反汇编规范：`cc_ConformerCompressor`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cc_ConformerCompressor::compressConformer(ccMolecule const&, std::__1::vector<float, std::__1::allocator<float>>&, int, int, ccBitVector&, std::__1::vector<bool, std::__1::allocator<bool>>&)` | 74 | Complex |
| `cc_ConformerCompressor::packCoordsIncremental(std::__1::vector<float, std::__1::allocator<float>>&, int, int, ccBitVector&)` | 106 | Complex |
| `cc_ConformerCompressor::cc_compressConformer(ccMolecule const&, std::__1::vector<float, std::__1::allocator<float>>&, ccBitVector&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 296 | Complex |
| `cc_ConformerCompressor::packCoordsFull(std::__1::vector<float, std::__1::allocator<float>>&, int, ccBitVector&)` | 74 | Complex |
| `cc_ConformerCompressor::cc_compressConformer(ccMolecule const&, ccBitVector&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 70 | Complex |
| `cc_ConformerCompressor::decompressConformer(ccMolecule const&, std::__1::vector<float, std::__1::allocator<float>>&, int, int, int&, ccBitVector&, std::__1::vector<bool, std::__1::allocator<bool>>&)` | 114 | Complex |
| `cc_ConformerCompressor::cc_decompressConformer(ccMolecule const&, ccBitVector&, std::__1::vector<float, std::__1::allocator<float>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 241 | Complex |
| `cc_ConformerCompressor::unpackCoordsFull(std::__1::vector<float, std::__1::allocator<float>>&, int, int&, ccBitVector&)` | 86 | Complex |
| `cc_ConformerCompressor::cc_decompressConformer(ccMolecule const&, ccBitVector&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 64 | Complex |
| `cc_ConformerCompressor::gatherStats(cc_ConformerCompressor::cc_ConformerCompressorDim, int)` | 24 | Medium |
| `cc_ConformerCompressor::cc_dumpStatistics(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)` | 65 | Complex |
| `cc_ConformerCompressor::packDelta(int, ccBitVector&)` | 49 | Complex |
| `cc_ConformerCompressor::unpackDelta(int&, ccBitVector&, float&)` | 88 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cc_ConformerCompressor::cc_compressConformer(ccMolecule const&, std::__1::vector<float, std::__1::allocator<float>>&, ccBitVector&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN22cc_ConformerCompressor20cc_compressConformerERK10ccMoleculeRNSt3__16vectorIfNS3_9allocatorIfEEEER11ccBitVectorRNS3_12basic_stringIcNS3_11char_traitsIcEENS5_IcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：296 行

```asm
00000000002f6fc4	sub	sp, sp, #0x160
00000000002f6fc8	stp	x28, x27, [sp, #0x100]
00000000002f6fcc	stp	x26, x25, [sp, #0x110]
00000000002f6fd0	stp	x24, x23, [sp, #0x120]
00000000002f6fd4	stp	x22, x21, [sp, #0x130]
00000000002f6fd8	stp	x20, x19, [sp, #0x140]
00000000002f6fdc	stp	x29, x30, [sp, #0x150]
00000000002f6fe0	add	x29, sp, #0x150
00000000002f6fe4	mov	x19, x4
00000000002f6fe8	mov	x21, x3
00000000002f6fec	mov	x20, x2
00000000002f6ff0	mov	x22, x1
00000000002f6ff4	mov	x23, x0
00000000002f6ff8	add	x26, sp, #0x90
00000000002f6ffc	adrp	x8, 1710 ; 0x9a4000
00000000002f7000	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002f7004	ldr	x8, [x8]
00000000002f7008	stur	x8, [x29, #-0x58]
00000000002f700c	ldr	x8, [x1]
00000000002f7010	ldr	x8, [x8, #0x130]
00000000002f7014	mov	x0, x1
00000000002f7018	blr	x8
00000000002f701c	mov	x24, x0
00000000002f7020	stp	xzr, xzr, [x29, #-0x80]
00000000002f7024	stur	xzr, [x29, #-0x70]
00000000002f7028	ldp	x9, x8, [x20]
00000000002f702c	sub	x8, x8, x9
00000000002f7030	lsr	x8, x8, #2
00000000002f7034	add	w25, w0, w0, lsl #1
00000000002f7038	cmp	w25, w8
00000000002f703c	b.le	0x2f720c
00000000002f7040	add	x8, sp, #0x38
00000000002f7044	mov	x0, x24
00000000002f7048	mov	x1, #0x0
00000000002f704c	bl	__ZN2cs8NumToStrEiPKc
00000000002f7050	adrp	x2, 1580 ; 0x923000
00000000002f7054	add	x2, x2, #0x6f8 ; literal pool for: "cc_compressConformer: Molecule has "
00000000002f7058	add	x0, sp, #0x38
00000000002f705c	mov	x1, #0x0
00000000002f7060	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000002f7064	ldr	q0, [x0]
00000000002f7068	ldr	x8, [x0, #0x10]
00000000002f706c	str	x8, [sp, #0x60]
00000000002f7070	str	q0, [sp, #0x50]
00000000002f7074	stp	xzr, xzr, [x0, #0x8]
00000000002f7078	str	xzr, [x0]
00000000002f707c	adrp	x1, 1580 ; 0x923000
00000000002f7080	add	x1, x1, #0x71c ; literal pool for: " atoms. Expected "
00000000002f7084	add	x0, sp, #0x50
00000000002f7088	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002f708c	ldr	q0, [x0]
00000000002f7090	ldr	x8, [x0, #0x10]
00000000002f7094	str	x8, [sp, #0x80]
00000000002f7098	str	q0, [sp, #0x70]
00000000002f709c	stp	xzr, xzr, [x0, #0x8]
00000000002f70a0	str	xzr, [x0]
00000000002f70a4	add	x21, sp, #0x20
00000000002f70a8	add	x8, sp, #0x20
00000000002f70ac	mov	x0, x25
00000000002f70b0	mov	x1, #0x0
00000000002f70b4	bl	__ZN2cs8NumToStrEiPKc
00000000002f70b8	ldrb	w8, [sp, #0x37]
00000000002f70bc	sxtb	w9, w8
00000000002f70c0	ldp	x10, x11, [sp, #0x20]
00000000002f70c4	cmp	w9, #0x0
00000000002f70c8	csel	x1, x10, x21, lt
00000000002f70cc	csel	x2, x11, x8, lt
00000000002f70d0	add	x0, sp, #0x70
00000000002f70d4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002f70d8	ldr	q0, [x0]
00000000002f70dc	ldr	x8, [x0, #0x10]
00000000002f70e0	str	x8, [sp, #0xa0]
00000000002f70e4	str	q0, [x26]
00000000002f70e8	stp	xzr, xzr, [x0, #0x8]
00000000002f70ec	str	xzr, [x0]
00000000002f70f0	adrp	x1, 1580 ; 0x923000
00000000002f70f4	add	x1, x1, #0x72e ; literal pool for: " coordinates. Coord vector passed has size "
00000000002f70f8	add	x0, sp, #0x90
00000000002f70fc	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002f7100	ldr	q0, [x0]
00000000002f7104	ldr	x8, [x0, #0x10]
00000000002f7108	stur	x8, [x29, #-0x90]
00000000002f710c	str	q0, [x26, #0x20]
00000000002f7110	stp	xzr, xzr, [x0, #0x8]
00000000002f7114	str	xzr, [x0]
00000000002f7118	ldp	x9, x8, [x20]
00000000002f711c	sub	x8, x8, x9
00000000002f7120	lsr	x0, x8, #2
00000000002f7124	add	x20, sp, #0x8
00000000002f7128	add	x8, sp, #0x8
00000000002f712c	mov	x1, #0x0
00000000002f7130	bl	__ZN2cs8NumToStrEiPKc
00000000002f7134	ldrb	w8, [sp, #0x1f]
00000000002f7138	sxtb	w9, w8
00000000002f713c	ldp	x10, x11, [sp, #0x8]
00000000002f7140	cmp	w9, #0x0
00000000002f7144	csel	x1, x10, x20, lt
00000000002f7148	csel	x2, x11, x8, lt
00000000002f714c	sub	x0, x29, #0xa0
00000000002f7150	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002f7154	ldp	x20, x8, [x0]
00000000002f7158	stur	x8, [x29, #-0x68]
00000000002f715c	ldur	x8, [x0, #0xf]
00000000002f7160	stur	x8, [x26, #0x5f]
00000000002f7164	ldrb	w21, [x0, #0x17]
00000000002f7168	stp	xzr, xzr, [x0, #0x8]
00000000002f716c	str	xzr, [x0]
00000000002f7170	ldrsb	w8, [x19, #0x17]
00000000002f7174	tbz	w8, #0x1f, 0x2f7180
00000000002f7178	ldr	x0, [x19]
00000000002f717c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7180	ldur	x8, [x29, #-0x68]
00000000002f7184	stp	x20, x8, [x19]
00000000002f7188	ldur	x8, [x26, #0x5f]
00000000002f718c	stur	x8, [x19, #0xf]
00000000002f7190	strb	w21, [x19, #0x17]
00000000002f7194	ldrsb	w8, [sp, #0x1f]
00000000002f7198	tbz	w8, #0x1f, 0x2f71a4
00000000002f719c	ldr	x0, [sp, #0x8]
00000000002f71a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f71a4	ldursb	w8, [x29, #-0x89]
00000000002f71a8	tbz	w8, #0x1f, 0x2f71b4
00000000002f71ac	ldur	x0, [x29, #-0xa0]
00000000002f71b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f71b4	ldrsb	w8, [sp, #0xa7]
00000000002f71b8	tbz	w8, #0x1f, 0x2f71c4
00000000002f71bc	ldr	x0, [sp, #0x90]
00000000002f71c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f71c4	ldrsb	w8, [sp, #0x37]
00000000002f71c8	tbz	w8, #0x1f, 0x2f71d4
00000000002f71cc	ldr	x0, [sp, #0x20]
00000000002f71d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f71d4	ldrsb	w8, [sp, #0x87]
00000000002f71d8	tbz	w8, #0x1f, 0x2f71e4
00000000002f71dc	ldr	x0, [sp, #0x70]
00000000002f71e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f71e4	ldrsb	w8, [sp, #0x67]
00000000002f71e8	tbz	w8, #0x1f, 0x2f71f4
00000000002f71ec	ldr	x0, [sp, #0x50]
00000000002f71f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f71f4	ldrsb	w8, [sp, #0x4f]
00000000002f71f8	tbz	w8, #0x1f, 0x2f7204
00000000002f71fc	ldr	x0, [sp, #0x38]
00000000002f7200	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7204	mov	x19, #-0x1
00000000002f7208	b	0x2f72c8
00000000002f720c	sxtw	x1, w24
00000000002f7210	sub	x0, x29, #0x80
00000000002f7214	mov	w2, #0x0
00000000002f7218	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEE6resizeEmb
00000000002f721c	add	w8, w24, w24, lsl #1
00000000002f7220	lsl	w8, w8, #3
00000000002f7224	sub	w9, w8, #0x1
00000000002f7228	lsr	w9, w9, #5
00000000002f722c	cmp	w8, #0x0
00000000002f7230	csel	w25, wzr, w9, eq
00000000002f7234	add	w1, w25, #0x1
00000000002f7238	mov	x0, x21
00000000002f723c	bl	__ZNSt3__16vectorIjNS_9allocatorIjEEE6resizeEm
00000000002f7240	ldr	x0, [x21]
00000000002f7244	lsl	w8, w25, #2
00000000002f7248	add	w1, w8, #0x4
00000000002f724c	bl	0x889454 ; symbol stub for: _bzero
00000000002f7250	str	wzr, [x21, #0x18]
00000000002f7254	cmp	w24, #0x1
00000000002f7258	b.lt	0x2f72c4
00000000002f725c	mov	x25, #0x0
00000000002f7260	mov	w24, w24
00000000002f7264	ldur	x8, [x29, #-0x80]
00000000002f7268	lsr	x9, x25, #3
00000000002f726c	and	x9, x9, #0x1ffffffffffffff8
00000000002f7270	ldr	x8, [x8, x9]
00000000002f7274	lsr	x8, x8, x25
00000000002f7278	tbnz	w8, #0x0, 0x2f72ac
00000000002f727c	mov	x0, x23
00000000002f7280	mov	x1, x20
00000000002f7284	mov	x2, x25
00000000002f7288	mov	x3, x21
00000000002f728c	bl	__ZN22cc_ConformerCompressor14packCoordsFullERNSt3__16vectorIfNS0_9allocatorIfEEEEiR11ccBitVector
00000000002f7290	sub	x6, x29, #0x80
00000000002f7294	mov	x0, x23
00000000002f7298	mov	x1, x22
00000000002f729c	mov	x2, x20
00000000002f72a0	mov	x4, x25
00000000002f72a4	mov	x5, x21
00000000002f72a8	bl	__ZN22cc_ConformerCompressor17compressConformerERK10ccMoleculeRNSt3__16vectorIfNS3_9allocatorIfEEEEiiR11ccBitVectorRNS4_IbNS5_IbEEEE
00000000002f72ac	add	x25, x25, #0x1
00000000002f72b0	cmp	x24, x25
00000000002f72b4	b.ne	0x2f7264
00000000002f72b8	ldr	w8, [x21, #0x18]
00000000002f72bc	add	w19, w8, #0x1
00000000002f72c0	b	0x2f72c8
00000000002f72c4	mov	w19, #0x1
00000000002f72c8	ldur	x0, [x29, #-0x80]
00000000002f72cc	cbz	x0, 0x2f72d4
00000000002f72d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f72d4	ldur	x8, [x29, #-0x58]
00000000002f72d8	adrp	x9, 1709 ; 0x9a4000
00000000002f72dc	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002f72e0	ldr	x9, [x9]
00000000002f72e4	cmp	x9, x8
00000000002f72e8	b.ne	0x2f7310
00000000002f72ec	mov	x0, x19
00000000002f72f0	ldp	x29, x30, [sp, #0x150]
00000000002f72f4	ldp	x20, x19, [sp, #0x140]
00000000002f72f8	ldp	x22, x21, [sp, #0x130]
00000000002f72fc	ldp	x24, x23, [sp, #0x120]
00000000002f7300	ldp	x26, x25, [sp, #0x110]
00000000002f7304	ldp	x28, x27, [sp, #0x100]
00000000002f7308	add	sp, sp, #0x160
00000000002f730c	ret
00000000002f7310	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000002f7314	mov	x20, x0
00000000002f7318	ldrsb	w8, [sp, #0x1f]
00000000002f731c	tbz	w8, #0x1f, 0x2f7330
00000000002f7320	ldr	x0, [sp, #0x8]
00000000002f7324	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7328	b	0x2f7330
00000000002f732c	mov	x20, x0
00000000002f7330	ldursb	w8, [x29, #-0x89]
00000000002f7334	tbz	w8, #0x1f, 0x2f7348
00000000002f7338	ldur	x0, [x29, #-0xa0]
00000000002f733c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7340	b	0x2f7348
00000000002f7344	mov	x20, x0
00000000002f7348	ldrsb	w8, [sp, #0xa7]
00000000002f734c	tbz	w8, #0x1f, 0x2f7360
00000000002f7350	ldr	x0, [sp, #0x90]
00000000002f7354	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7358	b	0x2f7360
00000000002f735c	mov	x20, x0
00000000002f7360	ldrsb	w8, [sp, #0x37]
00000000002f7364	tbz	w8, #0x1f, 0x2f7378
00000000002f7368	ldr	x0, [sp, #0x20]
00000000002f736c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7370	b	0x2f7378
00000000002f7374	mov	x20, x0
00000000002f7378	ldrsb	w8, [sp, #0x87]
00000000002f737c	tbz	w8, #0x1f, 0x2f7390
00000000002f7380	ldr	x0, [sp, #0x70]
00000000002f7384	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7388	b	0x2f7390
00000000002f738c	mov	x20, x0
00000000002f7390	ldrsb	w8, [sp, #0x67]
00000000002f7394	tbz	w8, #0x1f, 0x2f73a8
00000000002f7398	ldr	x0, [sp, #0x50]
00000000002f739c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f73a0	b	0x2f73a8
00000000002f73a4	mov	x20, x0
00000000002f73a8	ldrsb	w8, [sp, #0x4f]
; ... (truncated 46 instructions)
```

### `cc_ConformerCompressor::cc_decompressConformer(ccMolecule const&, ccBitVector&, std::__1::vector<float, std::__1::allocator<float>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN22cc_ConformerCompressor22cc_decompressConformerERK10ccMoleculeR11ccBitVectorRNSt3__16vectorIfNS5_9allocatorIfEEEERNS5_12basic_stringIcNS5_11char_traitsIcEENS7_IcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：241 行

```asm
00000000002f7898	sub	sp, sp, #0x110
00000000002f789c	stp	x26, x25, [sp, #0xc0]
00000000002f78a0	stp	x24, x23, [sp, #0xd0]
00000000002f78a4	stp	x22, x21, [sp, #0xe0]
00000000002f78a8	stp	x20, x19, [sp, #0xf0]
00000000002f78ac	stp	x29, x30, [sp, #0x100]
00000000002f78b0	add	x29, sp, #0x100
00000000002f78b4	mov	x19, x4
00000000002f78b8	mov	x21, x3
00000000002f78bc	mov	x20, x2
00000000002f78c0	mov	x22, x1
00000000002f78c4	mov	x23, x0
00000000002f78c8	adrp	x8, 1709 ; 0x9a4000
00000000002f78cc	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002f78d0	ldr	x8, [x8]
00000000002f78d4	stur	x8, [x29, #-0x48]
00000000002f78d8	ldr	x8, [x1]
00000000002f78dc	ldr	x8, [x8, #0x130]
00000000002f78e0	mov	x0, x1
00000000002f78e4	blr	x8
00000000002f78e8	sxtw	x25, w0
00000000002f78ec	stp	xzr, xzr, [x29, #-0x78]
00000000002f78f0	stur	xzr, [x29, #-0x68]
00000000002f78f4	sub	x0, x29, #0x78
00000000002f78f8	mov	x1, x25
00000000002f78fc	mov	w2, #0x0
00000000002f7900	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEE6resizeEmb
00000000002f7904	add	x1, x25, x25, lsl #1
00000000002f7908	mov	x0, x21
00000000002f790c	bl	__ZNSt3__16vectorIfNS_9allocatorIfEEE6resizeEm
00000000002f7910	stur	wzr, [x29, #-0x5c]
00000000002f7914	cmp	w25, #0x1
00000000002f7918	b.lt	0x2f7988
00000000002f791c	mov	x24, #0x0
00000000002f7920	and	x25, x25, #0xffffffff
00000000002f7924	ldur	x8, [x29, #-0x78]
00000000002f7928	lsr	x9, x24, #3
00000000002f792c	and	x9, x9, #0x1ffffffffffffff8
00000000002f7930	ldr	x8, [x8, x9]
00000000002f7934	lsr	x8, x8, x24
00000000002f7938	tbnz	w8, #0x0, 0x2f7974
00000000002f793c	sub	x3, x29, #0x5c
00000000002f7940	mov	x0, x23
00000000002f7944	mov	x1, x21
00000000002f7948	mov	x2, x24
00000000002f794c	mov	x4, x20
00000000002f7950	bl	__ZN22cc_ConformerCompressor16unpackCoordsFullERNSt3__16vectorIfNS0_9allocatorIfEEEEiRiR11ccBitVector
00000000002f7954	sub	x5, x29, #0x5c
00000000002f7958	sub	x7, x29, #0x78
00000000002f795c	mov	x0, x23
00000000002f7960	mov	x1, x22
00000000002f7964	mov	x2, x21
00000000002f7968	mov	x4, x24
00000000002f796c	mov	x6, x20
00000000002f7970	bl	__ZN22cc_ConformerCompressor19decompressConformerERK10ccMoleculeRNSt3__16vectorIfNS3_9allocatorIfEEEEiiRiR11ccBitVectorRNS4_IbNS5_IbEEEE
00000000002f7974	add	x24, x24, #0x1
00000000002f7978	cmp	x25, x24
00000000002f797c	b.ne	0x2f7924
00000000002f7980	ldur	w8, [x29, #-0x5c]
00000000002f7984	b	0x2f798c
00000000002f7988	mov	w8, #0x0
00000000002f798c	ldr	w9, [x20, #0x18]
00000000002f7990	add	w20, w9, #0x1
00000000002f7994	cmp	w8, w9
00000000002f7998	b.eq	0x2f7af4
00000000002f799c	add	x8, sp, #0x18
00000000002f79a0	mov	x0, x20
00000000002f79a4	mov	x1, #0x0
00000000002f79a8	bl	__ZN2cs8NumToStrEjPKc
00000000002f79ac	adrp	x2, 1580 ; 0x923000
00000000002f79b0	add	x2, x2, #0x75a ; literal pool for: "cc_decompressConformer: Bit vector has "
00000000002f79b4	add	x0, sp, #0x18
00000000002f79b8	mov	x1, #0x0
00000000002f79bc	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000002f79c0	ldr	q0, [x0]
00000000002f79c4	ldr	x8, [x0, #0x10]
00000000002f79c8	str	x8, [sp, #0x40]
00000000002f79cc	str	q0, [sp, #0x30]
00000000002f79d0	stp	xzr, xzr, [x0, #0x8]
00000000002f79d4	str	xzr, [x0]
00000000002f79d8	adrp	x1, 1580 ; 0x923000
00000000002f79dc	add	x1, x1, #0x782 ; literal pool for: " bits. Actually unpacked "
00000000002f79e0	add	x0, sp, #0x30
00000000002f79e4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002f79e8	ldr	q0, [x0]
00000000002f79ec	ldr	x8, [x0, #0x10]
00000000002f79f0	str	x8, [sp, #0x60]
00000000002f79f4	str	q0, [sp, #0x50]
00000000002f79f8	stp	xzr, xzr, [x0, #0x8]
00000000002f79fc	str	xzr, [x0]
00000000002f7a00	ldur	w0, [x29, #-0x5c]
00000000002f7a04	mov	x20, sp
00000000002f7a08	mov	x8, sp
00000000002f7a0c	mov	x1, #0x0
00000000002f7a10	bl	__ZN2cs8NumToStrEiPKc
00000000002f7a14	ldrb	w8, [sp, #0x17]
00000000002f7a18	sxtb	w9, w8
00000000002f7a1c	ldp	x10, x11, [sp]
00000000002f7a20	cmp	w9, #0x0
00000000002f7a24	csel	x1, x10, x20, lt
00000000002f7a28	csel	x2, x11, x8, lt
00000000002f7a2c	add	x0, sp, #0x50
00000000002f7a30	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002f7a34	ldr	q0, [x0]
00000000002f7a38	ldr	x8, [x0, #0x10]
00000000002f7a3c	str	x8, [sp, #0x80]
00000000002f7a40	str	q0, [sp, #0x70]
00000000002f7a44	stp	xzr, xzr, [x0, #0x8]
00000000002f7a48	str	xzr, [x0]
00000000002f7a4c	adrp	x1, 1580 ; 0x923000
00000000002f7a50	add	x1, x1, #0x79c ; literal pool for: " bits."
00000000002f7a54	add	x0, sp, #0x70
00000000002f7a58	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002f7a5c	sub	x20, x29, #0x58
00000000002f7a60	ldp	x21, x8, [x0]
00000000002f7a64	stur	x8, [x29, #-0x58]
00000000002f7a68	ldur	x8, [x0, #0xf]
00000000002f7a6c	stur	x8, [x20, #0x7]
00000000002f7a70	ldrb	w22, [x0, #0x17]
00000000002f7a74	stp	xzr, xzr, [x0, #0x8]
00000000002f7a78	str	xzr, [x0]
00000000002f7a7c	ldrsb	w8, [x19, #0x17]
00000000002f7a80	tbz	w8, #0x1f, 0x2f7a8c
00000000002f7a84	ldr	x0, [x19]
00000000002f7a88	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7a8c	ldur	x8, [x29, #-0x58]
00000000002f7a90	stp	x21, x8, [x19]
00000000002f7a94	ldur	x8, [x20, #0x7]
00000000002f7a98	stur	x8, [x19, #0xf]
00000000002f7a9c	strb	w22, [x19, #0x17]
00000000002f7aa0	ldrsb	w8, [sp, #0x87]
00000000002f7aa4	tbz	w8, #0x1f, 0x2f7ab0
00000000002f7aa8	ldr	x0, [sp, #0x70]
00000000002f7aac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7ab0	ldrsb	w8, [sp, #0x17]
00000000002f7ab4	tbz	w8, #0x1f, 0x2f7ac0
00000000002f7ab8	ldr	x0, [sp]
00000000002f7abc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7ac0	ldrsb	w8, [sp, #0x67]
00000000002f7ac4	tbz	w8, #0x1f, 0x2f7ad0
00000000002f7ac8	ldr	x0, [sp, #0x50]
00000000002f7acc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7ad0	ldrsb	w8, [sp, #0x47]
00000000002f7ad4	tbz	w8, #0x1f, 0x2f7ae0
00000000002f7ad8	ldr	x0, [sp, #0x30]
00000000002f7adc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7ae0	ldrsb	w8, [sp, #0x2f]
00000000002f7ae4	tbz	w8, #0x1f, 0x2f7af0
00000000002f7ae8	ldr	x0, [sp, #0x18]
00000000002f7aec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7af0	mov	x20, #-0x1
00000000002f7af4	ldur	x0, [x29, #-0x78]
00000000002f7af8	cbz	x0, 0x2f7b00
00000000002f7afc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7b00	ldur	x8, [x29, #-0x48]
00000000002f7b04	adrp	x9, 1709 ; 0x9a4000
00000000002f7b08	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002f7b0c	ldr	x9, [x9]
00000000002f7b10	cmp	x9, x8
00000000002f7b14	b.ne	0x2f7b38
00000000002f7b18	mov	x0, x20
00000000002f7b1c	ldp	x29, x30, [sp, #0x100]
00000000002f7b20	ldp	x20, x19, [sp, #0xf0]
00000000002f7b24	ldp	x22, x21, [sp, #0xe0]
00000000002f7b28	ldp	x24, x23, [sp, #0xd0]
00000000002f7b2c	ldp	x26, x25, [sp, #0xc0]
00000000002f7b30	add	sp, sp, #0x110
00000000002f7b34	ret
00000000002f7b38	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000002f7b3c	mov	x20, x0
00000000002f7b40	ldrsb	w8, [sp, #0x87]
00000000002f7b44	tbz	w8, #0x1f, 0x2f7b58
00000000002f7b48	ldr	x0, [sp, #0x70]
00000000002f7b4c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7b50	b	0x2f7b58
00000000002f7b54	mov	x20, x0
00000000002f7b58	ldrsb	w8, [sp, #0x17]
00000000002f7b5c	tbz	w8, #0x1f, 0x2f7b70
00000000002f7b60	ldr	x0, [sp]
00000000002f7b64	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7b68	b	0x2f7b70
00000000002f7b6c	mov	x20, x0
00000000002f7b70	ldrsb	w8, [sp, #0x67]
00000000002f7b74	tbz	w8, #0x1f, 0x2f7b88
00000000002f7b78	ldr	x0, [sp, #0x50]
00000000002f7b7c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7b80	b	0x2f7b88
00000000002f7b84	mov	x20, x0
00000000002f7b88	ldrsb	w8, [sp, #0x47]
00000000002f7b8c	tbz	w8, #0x1f, 0x2f7ba0
00000000002f7b90	ldr	x0, [sp, #0x30]
00000000002f7b94	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7b98	b	0x2f7ba0
00000000002f7b9c	mov	x20, x0
00000000002f7ba0	ldrsb	w8, [sp, #0x2f]
00000000002f7ba4	tbz	w8, #0x1f, 0x2f7bbc
00000000002f7ba8	ldr	x0, [sp, #0x18]
00000000002f7bac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7bb0	b	0x2f7bbc
00000000002f7bb4	b	0x2f7bb8
00000000002f7bb8	mov	x20, x0
00000000002f7bbc	ldur	x0, [x29, #-0x78]
00000000002f7bc0	cbz	x0, 0x2f7bc8
00000000002f7bc4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7bc8	mov	x0, x20
00000000002f7bcc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000002f7bd0	mov	x20, x0
00000000002f7bd4	cmp	w1, #0x1
00000000002f7bd8	b.ne	0x2f7bbc
00000000002f7bdc	mov	x0, x20
00000000002f7be0	bl	0x8892f8 ; symbol stub for: ___cxa_get_exception_ptr
00000000002f7be4	ldrsb	w8, [x0, #0x17]
00000000002f7be8	tbnz	w8, #0x1f, 0x2f7c00
00000000002f7bec	ldr	q0, [x0]
00000000002f7bf0	ldr	x8, [x0, #0x10]
00000000002f7bf4	str	x8, [sp, #0x80]
00000000002f7bf8	str	q0, [sp, #0x70]
00000000002f7bfc	b	0x2f7c0c
00000000002f7c00	ldp	x1, x2, [x0]
00000000002f7c04	add	x0, sp, #0x70
00000000002f7c08	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002f7c0c	mov	x0, x20
00000000002f7c10	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000002f7c14	add	x1, sp, #0x70
00000000002f7c18	mov	x0, x19
00000000002f7c1c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002f7c20	ldrsb	w8, [sp, #0x87]
00000000002f7c24	tbz	w8, #0x1f, 0x2f7c30
00000000002f7c28	ldr	x0, [sp, #0x70]
00000000002f7c2c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7c30	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000002f7c34	b	0x2f7af0
00000000002f7c38	b	0x2f7bb8
00000000002f7c3c	mov	x20, x0
00000000002f7c40	ldrsb	w8, [sp, #0x87]
00000000002f7c44	tbz	w8, #0x1f, 0x2f7c50
00000000002f7c48	ldr	x0, [sp, #0x70]
00000000002f7c4c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7c50	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000002f7c54	b	0x2f7bbc
00000000002f7c58	bl	___clang_call_terminate
```

### `cc_ConformerCompressor::decompressConformer(ccMolecule const&, std::__1::vector<float, std::__1::allocator<float>>&, int, int, int&, ccBitVector&, std::__1::vector<bool, std::__1::allocator<bool>>&)`

- **符号原名**：`__ZN22cc_ConformerCompressor19decompressConformerERK10ccMoleculeRNSt3__16vectorIfNS3_9allocatorIfEEEEiiRiR11ccBitVectorRNS4_IbNS5_IbEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：114 行

```asm
00000000002f76d0	sub	sp, sp, #0xc0
00000000002f76d4	stp	x28, x27, [sp, #0x60]
00000000002f76d8	stp	x26, x25, [sp, #0x70]
00000000002f76dc	stp	x24, x23, [sp, #0x80]
00000000002f76e0	stp	x22, x21, [sp, #0x90]
00000000002f76e4	stp	x20, x19, [sp, #0xa0]
00000000002f76e8	stp	x29, x30, [sp, #0xb0]
00000000002f76ec	add	x29, sp, #0xb0
00000000002f76f0	mov	x23, x7
00000000002f76f4	stp	x5, x6, [sp, #0x40]
00000000002f76f8	mov	x26, x4
00000000002f76fc	stp	x0, x2, [sp, #0x30]
00000000002f7700	str	x1, [sp, #0x50]
00000000002f7704	mov	x0, x1
00000000002f7708	mov	w1, #0x20
00000000002f770c	mov	w2, #0x10
00000000002f7710	mov	w3, #0x0
00000000002f7714	mov	x4, #0x0
00000000002f7718	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000002f771c	sxtw	x12, w26
00000000002f7720	ldr	x8, [x23]
00000000002f7724	lsr	x9, x12, #3
00000000002f7728	and	x9, x9, #0x1ffffffffffffff8
00000000002f772c	mov	w10, #0x1
00000000002f7730	lsl	x10, x10, x12
00000000002f7734	ldr	x11, [x8, x9]
00000000002f7738	orr	x10, x11, x10
00000000002f773c	str	x10, [x8, x9]
00000000002f7740	ldr	x8, [x0, #0x38]
00000000002f7744	mov	w9, #0x38
00000000002f7748	smull	x9, w26, w9
00000000002f774c	ldr	w8, [x8, x9]
00000000002f7750	cmp	w8, #0x1
00000000002f7754	b.lt	0x2f7878
00000000002f7758	mov	x28, #0x0
00000000002f775c	add	x9, x12, x12, lsl #1
00000000002f7760	stp	x9, x0, [sp, #0x20]
00000000002f7764	sxtw	x9, w9
00000000002f7768	add	x10, x9, #0x1
00000000002f776c	add	x9, x9, #0x2
00000000002f7770	stp	x9, x10, [sp, #0x10]
00000000002f7774	lsl	x20, x8, #2
00000000002f7778	mov	w11, #0x38
00000000002f777c	str	x12, [sp, #0x8]
00000000002f7780	ldp	x19, x24, [sp, #0x30]
00000000002f7784	ldp	x22, x21, [sp, #0x40]
00000000002f7788	ldr	x8, [x0, #0x38]
00000000002f778c	smaddl	x8, w12, w11, x8
00000000002f7790	ldr	x8, [x8, #0x28]
00000000002f7794	ldrsw	x26, [x8, x28]
00000000002f7798	ldr	x8, [x23]
00000000002f779c	lsr	x9, x26, #3
00000000002f77a0	and	x9, x9, #0x1ffffffffffffff8
00000000002f77a4	ldr	x8, [x8, x9]
00000000002f77a8	lsr	x8, x8, x26
00000000002f77ac	tbnz	w8, #0x0, 0x2f786c
00000000002f77b0	add	w25, w26, w26, lsl #1
00000000002f77b4	sub	x3, x29, #0x54
00000000002f77b8	mov	x0, x19
00000000002f77bc	mov	x1, x22
00000000002f77c0	mov	x2, x21
00000000002f77c4	bl	__ZN22cc_ConformerCompressor11unpackDeltaERiR11ccBitVectorRf
00000000002f77c8	ldr	x8, [x24]
00000000002f77cc	ldr	x9, [sp, #0x20]
00000000002f77d0	ldr	s0, [x8, x9, lsl #2]
00000000002f77d4	ldur	s1, [x29, #-0x54]
00000000002f77d8	fadd	s0, s0, s1
00000000002f77dc	add	w27, w25, #0x1
00000000002f77e0	str	s0, [x8, w25, sxtw #2]
00000000002f77e4	sub	x3, x29, #0x54
00000000002f77e8	mov	x0, x19
00000000002f77ec	mov	x1, x22
00000000002f77f0	mov	x2, x21
00000000002f77f4	bl	__ZN22cc_ConformerCompressor11unpackDeltaERiR11ccBitVectorRf
00000000002f77f8	ldr	x8, [x24]
00000000002f77fc	ldr	x9, [sp, #0x18]
00000000002f7800	ldr	s0, [x8, x9, lsl #2]
00000000002f7804	ldur	s1, [x29, #-0x54]
00000000002f7808	fadd	s0, s0, s1
00000000002f780c	add	w25, w25, #0x2
00000000002f7810	str	s0, [x8, w27, sxtw #2]
00000000002f7814	sub	x3, x29, #0x54
00000000002f7818	mov	x0, x19
00000000002f781c	mov	x1, x22
00000000002f7820	mov	x2, x21
00000000002f7824	bl	__ZN22cc_ConformerCompressor11unpackDeltaERiR11ccBitVectorRf
00000000002f7828	ldr	x8, [x24]
00000000002f782c	ldr	x9, [sp, #0x10]
00000000002f7830	ldr	s0, [x8, x9, lsl #2]
00000000002f7834	ldur	s1, [x29, #-0x54]
00000000002f7838	fadd	s0, s0, s1
00000000002f783c	str	s0, [x8, w25, sxtw #2]
00000000002f7840	mov	x0, x19
00000000002f7844	ldr	x1, [sp, #0x50]
00000000002f7848	mov	x2, x24
00000000002f784c	mov	x4, x26
00000000002f7850	mov	x5, x22
00000000002f7854	mov	x6, x21
00000000002f7858	mov	x7, x23
00000000002f785c	bl	__ZN22cc_ConformerCompressor19decompressConformerERK10ccMoleculeRNSt3__16vectorIfNS3_9allocatorIfEEEEiiRiR11ccBitVectorRNS4_IbNS5_IbEEEE
00000000002f7860	mov	w11, #0x38
00000000002f7864	ldr	x12, [sp, #0x8]
00000000002f7868	ldr	x0, [sp, #0x28]
00000000002f786c	add	x28, x28, #0x4
00000000002f7870	cmp	x20, x28
00000000002f7874	b.ne	0x2f7788
00000000002f7878	ldp	x29, x30, [sp, #0xb0]
00000000002f787c	ldp	x20, x19, [sp, #0xa0]
00000000002f7880	ldp	x22, x21, [sp, #0x90]
00000000002f7884	ldp	x24, x23, [sp, #0x80]
00000000002f7888	ldp	x26, x25, [sp, #0x70]
00000000002f788c	ldp	x28, x27, [sp, #0x60]
00000000002f7890	add	sp, sp, #0xc0
00000000002f7894	ret
```

### `cc_ConformerCompressor::packCoordsIncremental(std::__1::vector<float, std::__1::allocator<float>>&, int, int, ccBitVector&)`

- **符号原名**：`__ZN22cc_ConformerCompressor21packCoordsIncrementalERNSt3__16vectorIfNS0_9allocatorIfEEEEiiR11ccBitVector`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：106 行

```asm
00000000002f6e1c	stp	x26, x25, [sp, #-0x50]!
00000000002f6e20	stp	x24, x23, [sp, #0x10]
00000000002f6e24	stp	x22, x21, [sp, #0x20]
00000000002f6e28	stp	x20, x19, [sp, #0x30]
00000000002f6e2c	stp	x29, x30, [sp, #0x40]
00000000002f6e30	add	x29, sp, #0x40
00000000002f6e34	mov	x19, x4
00000000002f6e38	mov	x21, x1
00000000002f6e3c	mov	x20, x0
00000000002f6e40	add	w8, w2, w2, lsl #1
00000000002f6e44	sxtw	x22, w8
00000000002f6e48	add	w9, w3, w3, lsl #1
00000000002f6e4c	sxtw	x24, w9
00000000002f6e50	add	x23, x24, #0x1
00000000002f6e54	ldr	x8, [x1]
00000000002f6e58	ldr	s2, [x8, w9, sxtw #2]
00000000002f6e5c	ldp	s0, s1, [x0]
00000000002f6e60	fcmp	s2, #0.0
00000000002f6e64	b.pl	0x2f6e78
00000000002f6e68	fsub	s2, s2, s1
00000000002f6e6c	fdiv	s2, s2, s0
00000000002f6e70	frintp	s2, s2
00000000002f6e74	b	0x2f6e84
00000000002f6e78	fadd	s2, s2, s1
00000000002f6e7c	fdiv	s2, s2, s0
00000000002f6e80	frintm	s2, s2
00000000002f6e84	fcvtzs	w9, s2
00000000002f6e88	add	x25, x22, #0x1
00000000002f6e8c	ldr	s2, [x8, x22, lsl #2]
00000000002f6e90	fcmp	s2, #0.0
00000000002f6e94	b.pl	0x2f6ea8
00000000002f6e98	fsub	s1, s2, s1
00000000002f6e9c	fdiv	s0, s1, s0
00000000002f6ea0	frintp	s0, s0
00000000002f6ea4	b	0x2f6eb4
00000000002f6ea8	fadd	s1, s1, s2
00000000002f6eac	fdiv	s0, s1, s0
00000000002f6eb0	frintm	s0, s0
00000000002f6eb4	fcvtzs	w8, s0
00000000002f6eb8	sub	w1, w9, w8
00000000002f6ebc	mov	x0, x20
00000000002f6ec0	mov	x2, x19
00000000002f6ec4	bl	__ZN22cc_ConformerCompressor9packDeltaEiR11ccBitVector
00000000002f6ec8	add	x24, x24, #0x2
00000000002f6ecc	ldr	x8, [x21]
00000000002f6ed0	ldr	s2, [x8, x23, lsl #2]
00000000002f6ed4	ldp	s0, s1, [x20]
00000000002f6ed8	fcmp	s2, #0.0
00000000002f6edc	b.pl	0x2f6ef0
00000000002f6ee0	fsub	s2, s2, s1
00000000002f6ee4	fdiv	s2, s2, s0
00000000002f6ee8	frintp	s2, s2
00000000002f6eec	b	0x2f6efc
00000000002f6ef0	fadd	s2, s2, s1
00000000002f6ef4	fdiv	s2, s2, s0
00000000002f6ef8	frintm	s2, s2
00000000002f6efc	fcvtzs	w9, s2
00000000002f6f00	add	x22, x22, #0x2
00000000002f6f04	ldr	s2, [x8, x25, lsl #2]
00000000002f6f08	fcmp	s2, #0.0
00000000002f6f0c	b.pl	0x2f6f20
00000000002f6f10	fsub	s1, s2, s1
00000000002f6f14	fdiv	s0, s1, s0
00000000002f6f18	frintp	s0, s0
00000000002f6f1c	b	0x2f6f2c
00000000002f6f20	fadd	s1, s1, s2
00000000002f6f24	fdiv	s0, s1, s0
00000000002f6f28	frintm	s0, s0
00000000002f6f2c	fcvtzs	w8, s0
00000000002f6f30	sub	w1, w9, w8
00000000002f6f34	mov	x0, x20
00000000002f6f38	mov	x2, x19
00000000002f6f3c	bl	__ZN22cc_ConformerCompressor9packDeltaEiR11ccBitVector
00000000002f6f40	ldr	x8, [x21]
00000000002f6f44	ldr	s2, [x8, x24, lsl #2]
00000000002f6f48	ldp	s0, s1, [x20]
00000000002f6f4c	fcmp	s2, #0.0
00000000002f6f50	b.pl	0x2f6f64
00000000002f6f54	fsub	s2, s2, s1
00000000002f6f58	fdiv	s2, s2, s0
00000000002f6f5c	frintp	s2, s2
00000000002f6f60	b	0x2f6f70
00000000002f6f64	fadd	s2, s2, s1
00000000002f6f68	fdiv	s2, s2, s0
00000000002f6f6c	frintm	s2, s2
00000000002f6f70	ldr	s3, [x8, x22, lsl #2]
00000000002f6f74	fcmp	s3, #0.0
00000000002f6f78	b.pl	0x2f6f8c
00000000002f6f7c	fsub	s1, s3, s1
00000000002f6f80	fdiv	s0, s1, s0
00000000002f6f84	frintp	s0, s0
00000000002f6f88	b	0x2f6f98
00000000002f6f8c	fadd	s1, s1, s3
00000000002f6f90	fdiv	s0, s1, s0
00000000002f6f94	frintm	s0, s0
00000000002f6f98	fcvtzs	w8, s2
00000000002f6f9c	fcvtzs	w9, s0
00000000002f6fa0	sub	w1, w8, w9
00000000002f6fa4	mov	x0, x20
00000000002f6fa8	mov	x2, x19
00000000002f6fac	ldp	x29, x30, [sp, #0x40]
00000000002f6fb0	ldp	x20, x19, [sp, #0x30]
00000000002f6fb4	ldp	x22, x21, [sp, #0x20]
00000000002f6fb8	ldp	x24, x23, [sp, #0x10]
00000000002f6fbc	ldp	x26, x25, [sp], #0x50
00000000002f6fc0	b	__ZN22cc_ConformerCompressor9packDeltaEiR11ccBitVector
```

### `cc_ConformerCompressor::unpackDelta(int&, ccBitVector&, float&)`

- **符号原名**：`__ZN22cc_ConformerCompressor11unpackDeltaERiR11ccBitVectorRf`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：88 行

```asm
00000000002f80dc	sub	sp, sp, #0x40
00000000002f80e0	stp	x22, x21, [sp, #0x10]
00000000002f80e4	stp	x20, x19, [sp, #0x20]
00000000002f80e8	stp	x29, x30, [sp, #0x30]
00000000002f80ec	add	x29, sp, #0x30
00000000002f80f0	mov	x19, x3
00000000002f80f4	mov	x22, x2
00000000002f80f8	mov	x21, x1
00000000002f80fc	mov	x20, x0
00000000002f8100	ldr	w1, [x1]
00000000002f8104	add	x3, sp, #0x8
00000000002f8108	mov	x0, x2
00000000002f810c	mov	w2, #0x8
00000000002f8110	bl	__ZN11ccBitVector7GetBitsEjjRj
00000000002f8114	tbz	w0, #0x0, 0x2f81d4
00000000002f8118	ldr	w8, [x21]
00000000002f811c	add	w1, w8, #0x8
00000000002f8120	str	w1, [x21]
00000000002f8124	ldr	w8, [sp, #0x8]
00000000002f8128	ldr	w9, [x20, #0x50]
00000000002f812c	cmp	w8, w9
00000000002f8130	b.ne	0x2f8190
00000000002f8134	add	x3, sp, #0x8
00000000002f8138	mov	x0, x22
00000000002f813c	mov	w2, #0xa
00000000002f8140	bl	__ZN11ccBitVector7GetBitsEjjRj
00000000002f8144	tbz	w0, #0x0, 0x2f81d8
00000000002f8148	ldr	w8, [x21]
00000000002f814c	add	w1, w8, #0xa
00000000002f8150	str	w1, [x21]
00000000002f8154	ldr	w8, [sp, #0x8]
00000000002f8158	ldr	w9, [x20, #0x54]
00000000002f815c	cmp	w8, w9
00000000002f8160	b.ne	0x2f81a0
00000000002f8164	add	x3, sp, #0x8
00000000002f8168	mov	x0, x22
00000000002f816c	mov	w2, #0x20
00000000002f8170	bl	__ZN11ccBitVector7GetBitsEjjRj
00000000002f8174	tbz	w0, #0x0, 0x2f81f4
00000000002f8178	ldr	w8, [x21]
00000000002f817c	add	w8, w8, #0x20
00000000002f8180	str	w8, [x21]
00000000002f8184	ldr	s0, [sp, #0x8]
00000000002f8188	scvtf	s0, s0
00000000002f818c	b	0x2f81b4
00000000002f8190	scvtf	s0, w8
00000000002f8194	ldr	x8, [x20, #0x20]
00000000002f8198	ldr	s1, [x8, #0x20]
00000000002f819c	b	0x2f81ac
00000000002f81a0	scvtf	s0, w8
00000000002f81a4	ldr	x8, [x20, #0x20]
00000000002f81a8	ldr	s1, [x8, #0x28]
00000000002f81ac	ucvtf	s1, s1
00000000002f81b0	fsub	s0, s0, s1
00000000002f81b4	ldr	s1, [x20]
00000000002f81b8	fmul	s0, s1, s0
00000000002f81bc	str	s0, [x19]
00000000002f81c0	ldp	x29, x30, [sp, #0x30]
00000000002f81c4	ldp	x20, x19, [sp, #0x20]
00000000002f81c8	ldp	x22, x21, [sp, #0x10]
00000000002f81cc	add	sp, sp, #0x40
00000000002f81d0	ret
00000000002f81d4	bl	0x889328 ; symbol stub for: ___cxa_rethrow
00000000002f81d8	mov	w0, #0x18
00000000002f81dc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002f81e0	mov	x19, x0
00000000002f81e4	adrp	x1, 1579 ; 0x923000
00000000002f81e8	add	x1, x1, #0x7a8 ; literal pool for: "Failed to unpack bit vector"
00000000002f81ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ILi0EEEPKc
00000000002f81f0	b	0x2f820c
00000000002f81f4	mov	w0, #0x18
00000000002f81f8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002f81fc	mov	x19, x0
00000000002f8200	adrp	x1, 1579 ; 0x923000
00000000002f8204	add	x1, x1, #0x7a8 ; literal pool for: "Failed to unpack bit vector"
00000000002f8208	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ILi0EEEPKc
00000000002f820c	adrp	x1, 1741 ; 0x9c5000
00000000002f8210	add	x1, x1, #0x9c0
00000000002f8214	adrp	x2, 1708 ; 0x9a4000
00000000002f8218	ldr	x2, [x2, #0x540] ; literal pool symbol address: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000002f821c	mov	x0, x19
00000000002f8220	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002f8224	b	0x2f8228
00000000002f8228	mov	x20, x0
00000000002f822c	mov	x0, x19
00000000002f8230	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002f8234	mov	x0, x20
00000000002f8238	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cc_ConformerCompressor::unpackCoordsFull(std::__1::vector<float, std::__1::allocator<float>>&, int, int&, ccBitVector&)`

- **符号原名**：`__ZN22cc_ConformerCompressor16unpackCoordsFullERNSt3__16vectorIfNS0_9allocatorIfEEEEiRiR11ccBitVector`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：86 行

```asm
00000000002f7c5c	sub	sp, sp, #0x40
00000000002f7c60	stp	x22, x21, [sp, #0x10]
00000000002f7c64	stp	x20, x19, [sp, #0x20]
00000000002f7c68	stp	x29, x30, [sp, #0x30]
00000000002f7c6c	add	x29, sp, #0x30
00000000002f7c70	mov	x21, x4
00000000002f7c74	mov	x19, x3
00000000002f7c78	mov	x22, x2
00000000002f7c7c	mov	x20, x1
00000000002f7c80	ldr	w1, [x3]
00000000002f7c84	add	x3, sp, #0x8
00000000002f7c88	mov	x0, x4
00000000002f7c8c	mov	w2, #0x20
00000000002f7c90	bl	__ZN11ccBitVector7GetBitsEjjRj
00000000002f7c94	tbz	w0, #0x0, 0x2f7d30
00000000002f7c98	sbfiz	x8, x22, #1, #32
00000000002f7c9c	add	x22, x8, w22, sxtw
00000000002f7ca0	ldr	s0, [sp, #0x8]
00000000002f7ca4	ldr	x8, [x20]
00000000002f7ca8	str	s0, [x8, w22, sxtw #2]
00000000002f7cac	ldr	w8, [x19]
00000000002f7cb0	add	w1, w8, #0x20
00000000002f7cb4	str	w1, [x19]
00000000002f7cb8	add	x3, sp, #0x8
00000000002f7cbc	mov	x0, x21
00000000002f7cc0	mov	w2, #0x20
00000000002f7cc4	bl	__ZN11ccBitVector7GetBitsEjjRj
00000000002f7cc8	tbz	w0, #0x0, 0x2f7d4c
00000000002f7ccc	ldr	s0, [sp, #0x8]
00000000002f7cd0	ldr	x8, [x20]
00000000002f7cd4	add	x8, x8, x22, lsl #2
00000000002f7cd8	str	s0, [x8, #0x4]
00000000002f7cdc	ldr	w8, [x19]
00000000002f7ce0	add	w1, w8, #0x20
00000000002f7ce4	str	w1, [x19]
00000000002f7ce8	add	x3, sp, #0x8
00000000002f7cec	mov	x0, x21
00000000002f7cf0	mov	w2, #0x20
00000000002f7cf4	bl	__ZN11ccBitVector7GetBitsEjjRj
00000000002f7cf8	tbz	w0, #0x0, 0x2f7d68
00000000002f7cfc	sxtw	x8, w22
00000000002f7d00	ldr	s0, [sp, #0x8]
00000000002f7d04	ldr	x9, [x20]
00000000002f7d08	add	x8, x9, x8, lsl #2
00000000002f7d0c	str	s0, [x8, #0x8]
00000000002f7d10	ldr	w8, [x19]
00000000002f7d14	add	w8, w8, #0x20
00000000002f7d18	str	w8, [x19]
00000000002f7d1c	ldp	x29, x30, [sp, #0x30]
00000000002f7d20	ldp	x20, x19, [sp, #0x20]
00000000002f7d24	ldp	x22, x21, [sp, #0x10]
00000000002f7d28	add	sp, sp, #0x40
00000000002f7d2c	ret
00000000002f7d30	mov	w0, #0x18
00000000002f7d34	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002f7d38	mov	x19, x0
00000000002f7d3c	adrp	x1, 1580 ; 0x923000
00000000002f7d40	add	x1, x1, #0x7a8 ; literal pool for: "Failed to unpack bit vector"
00000000002f7d44	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ILi0EEEPKc
00000000002f7d48	b	0x2f7d80
00000000002f7d4c	mov	w0, #0x18
00000000002f7d50	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002f7d54	mov	x19, x0
00000000002f7d58	adrp	x1, 1580 ; 0x923000
00000000002f7d5c	add	x1, x1, #0x7a8 ; literal pool for: "Failed to unpack bit vector"
00000000002f7d60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ILi0EEEPKc
00000000002f7d64	b	0x2f7d80
00000000002f7d68	mov	w0, #0x18
00000000002f7d6c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002f7d70	mov	x19, x0
00000000002f7d74	adrp	x1, 1580 ; 0x923000
00000000002f7d78	add	x1, x1, #0x7a8 ; literal pool for: "Failed to unpack bit vector"
00000000002f7d7c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ILi0EEEPKc
00000000002f7d80	adrp	x1, 1742 ; 0x9c5000
00000000002f7d84	add	x1, x1, #0x9c0
00000000002f7d88	adrp	x2, 1709 ; 0x9a4000
00000000002f7d8c	ldr	x2, [x2, #0x540] ; literal pool symbol address: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000002f7d90	mov	x0, x19
00000000002f7d94	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002f7d98	b	0x2f7da0
00000000002f7d9c	b	0x2f7da0
00000000002f7da0	mov	x20, x0
00000000002f7da4	mov	x0, x19
00000000002f7da8	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002f7dac	mov	x0, x20
00000000002f7db0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cc_ConformerCompressor::compressConformer(ccMolecule const&, std::__1::vector<float, std::__1::allocator<float>>&, int, int, ccBitVector&, std::__1::vector<bool, std::__1::allocator<bool>>&)`

- **符号原名**：`__ZN22cc_ConformerCompressor17compressConformerERK10ccMoleculeRNSt3__16vectorIfNS3_9allocatorIfEEEEiiR11ccBitVectorRNS4_IbNS5_IbEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
00000000002f6cf4	sub	sp, sp, #0x70
00000000002f6cf8	stp	x28, x27, [sp, #0x10]
00000000002f6cfc	stp	x26, x25, [sp, #0x20]
00000000002f6d00	stp	x24, x23, [sp, #0x30]
00000000002f6d04	stp	x22, x21, [sp, #0x40]
00000000002f6d08	stp	x20, x19, [sp, #0x50]
00000000002f6d0c	stp	x29, x30, [sp, #0x60]
00000000002f6d10	add	x29, sp, #0x60
00000000002f6d14	mov	x19, x6
00000000002f6d18	mov	x20, x5
00000000002f6d1c	mov	x21, x4
00000000002f6d20	mov	x22, x2
00000000002f6d24	mov	x24, x0
00000000002f6d28	str	x1, [sp]
00000000002f6d2c	mov	x0, x1
00000000002f6d30	mov	w1, #0x20
00000000002f6d34	mov	w2, #0x10
00000000002f6d38	mov	w3, #0x0
00000000002f6d3c	mov	x4, #0x0
00000000002f6d40	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000002f6d44	sxtw	x27, w21
00000000002f6d48	ldr	x8, [x19]
00000000002f6d4c	lsr	x9, x27, #3
00000000002f6d50	and	x9, x9, #0x1ffffffffffffff8
00000000002f6d54	mov	w10, #0x1
00000000002f6d58	lsl	x10, x10, x27
00000000002f6d5c	ldr	x11, [x8, x9]
00000000002f6d60	orr	x10, x11, x10
00000000002f6d64	str	x10, [x8, x9]
00000000002f6d68	ldr	x8, [x0, #0x38]
00000000002f6d6c	mov	w9, #0x38
00000000002f6d70	str	x21, [sp, #0x8]
00000000002f6d74	smull	x9, w21, w9
00000000002f6d78	ldr	w8, [x8, x9]
00000000002f6d7c	cmp	w8, #0x1
00000000002f6d80	b.lt	0x2f6dfc
00000000002f6d84	mov	x25, x0
00000000002f6d88	mov	x28, #0x0
00000000002f6d8c	lsl	x23, x8, #2
00000000002f6d90	mov	w21, #0x38
00000000002f6d94	ldr	x8, [x25, #0x38]
00000000002f6d98	smaddl	x8, w27, w21, x8
00000000002f6d9c	ldr	x8, [x8, #0x28]
00000000002f6da0	ldrsw	x26, [x8, x28]
00000000002f6da4	ldr	x8, [x19]
00000000002f6da8	lsr	x9, x26, #3
00000000002f6dac	and	x9, x9, #0x1ffffffffffffff8
00000000002f6db0	ldr	x8, [x8, x9]
00000000002f6db4	lsr	x8, x8, x26
00000000002f6db8	tbnz	w8, #0x0, 0x2f6df0
00000000002f6dbc	mov	x0, x24
00000000002f6dc0	mov	x1, x22
00000000002f6dc4	ldr	x2, [sp, #0x8]
00000000002f6dc8	mov	x3, x26
00000000002f6dcc	mov	x4, x20
00000000002f6dd0	bl	__ZN22cc_ConformerCompressor21packCoordsIncrementalERNSt3__16vectorIfNS0_9allocatorIfEEEEiiR11ccBitVector
00000000002f6dd4	mov	x0, x24
00000000002f6dd8	ldr	x1, [sp]
00000000002f6ddc	mov	x2, x22
00000000002f6de0	mov	x4, x26
00000000002f6de4	mov	x5, x20
00000000002f6de8	mov	x6, x19
00000000002f6dec	bl	__ZN22cc_ConformerCompressor17compressConformerERK10ccMoleculeRNSt3__16vectorIfNS3_9allocatorIfEEEEiiR11ccBitVectorRNS4_IbNS5_IbEEEE
00000000002f6df0	add	x28, x28, #0x4
00000000002f6df4	cmp	x23, x28
00000000002f6df8	b.ne	0x2f6d94
00000000002f6dfc	ldp	x29, x30, [sp, #0x60]
00000000002f6e00	ldp	x20, x19, [sp, #0x50]
00000000002f6e04	ldp	x22, x21, [sp, #0x40]
00000000002f6e08	ldp	x24, x23, [sp, #0x30]
00000000002f6e0c	ldp	x26, x25, [sp, #0x20]
00000000002f6e10	ldp	x28, x27, [sp, #0x10]
00000000002f6e14	add	sp, sp, #0x70
00000000002f6e18	ret
```

### `cc_ConformerCompressor::packCoordsFull(std::__1::vector<float, std::__1::allocator<float>>&, int, ccBitVector&)`

- **符号原名**：`__ZN22cc_ConformerCompressor14packCoordsFullERNSt3__16vectorIfNS0_9allocatorIfEEEEiR11ccBitVector`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
00000000002f7464	stp	x24, x23, [sp, #-0x40]!
00000000002f7468	stp	x22, x21, [sp, #0x10]
00000000002f746c	stp	x20, x19, [sp, #0x20]
00000000002f7470	stp	x29, x30, [sp, #0x30]
00000000002f7474	add	x29, sp, #0x30
00000000002f7478	mov	x19, x3
00000000002f747c	mov	x21, x1
00000000002f7480	mov	x20, x0
00000000002f7484	sbfiz	x8, x2, #1, #32
00000000002f7488	add	x8, x8, w2, sxtw
00000000002f748c	add	x22, x8, #0x1
00000000002f7490	sxtw	x23, w8
00000000002f7494	ldr	x9, [x1]
00000000002f7498	ldr	s0, [x9, w8, sxtw #2]
00000000002f749c	ldp	s2, s1, [x0]
00000000002f74a0	fcmp	s0, #0.0
00000000002f74a4	fadd	s3, s0, s1
00000000002f74a8	fdiv	s3, s3, s2
00000000002f74ac	frintm	s3, s3
00000000002f74b0	fsub	s0, s0, s1
00000000002f74b4	fdiv	s0, s0, s2
00000000002f74b8	frintp	s0, s0
00000000002f74bc	fcsel	s0, s3, s0, pl
00000000002f74c0	fcvtzs	s0, s0
00000000002f74c4	scvtf	s0, s0
00000000002f74c8	fmul	s0, s2, s0
00000000002f74cc	fmov	w3, s0
00000000002f74d0	ldr	w1, [x19, #0x18]
00000000002f74d4	mov	x0, x19
00000000002f74d8	mov	w2, #0x20
00000000002f74dc	bl	__ZN11ccBitVector7SetBitsEjjj
00000000002f74e0	add	x23, x23, #0x2
00000000002f74e4	ldr	x8, [x21]
00000000002f74e8	ldr	s0, [x8, x22, lsl #2]
00000000002f74ec	ldp	s2, s1, [x20]
00000000002f74f0	fcmp	s0, #0.0
00000000002f74f4	fadd	s3, s0, s1
00000000002f74f8	fdiv	s3, s3, s2
00000000002f74fc	frintm	s3, s3
00000000002f7500	fsub	s0, s0, s1
00000000002f7504	fdiv	s0, s0, s2
00000000002f7508	frintp	s0, s0
00000000002f750c	fcsel	s0, s3, s0, pl
00000000002f7510	fcvtzs	s0, s0
00000000002f7514	scvtf	s0, s0
00000000002f7518	fmul	s0, s2, s0
00000000002f751c	fmov	w3, s0
00000000002f7520	ldr	w1, [x19, #0x18]
00000000002f7524	mov	x0, x19
00000000002f7528	mov	w2, #0x20
00000000002f752c	bl	__ZN11ccBitVector7SetBitsEjjj
00000000002f7530	ldr	x8, [x21]
00000000002f7534	ldr	s0, [x8, x23, lsl #2]
00000000002f7538	ldp	s2, s1, [x20]
00000000002f753c	fcmp	s0, #0.0
00000000002f7540	fadd	s3, s0, s1
00000000002f7544	fdiv	s3, s3, s2
00000000002f7548	frintm	s3, s3
00000000002f754c	fsub	s0, s0, s1
00000000002f7550	fdiv	s0, s0, s2
00000000002f7554	frintp	s0, s0
00000000002f7558	fcsel	s0, s3, s0, pl
00000000002f755c	fcvtzs	s0, s0
00000000002f7560	scvtf	s0, s0
00000000002f7564	fmul	s0, s2, s0
00000000002f7568	fmov	w3, s0
00000000002f756c	ldr	w1, [x19, #0x18]
00000000002f7570	mov	x0, x19
00000000002f7574	mov	w2, #0x20
00000000002f7578	ldp	x29, x30, [sp, #0x30]
00000000002f757c	ldp	x20, x19, [sp, #0x20]
00000000002f7580	ldp	x22, x21, [sp, #0x10]
00000000002f7584	ldp	x24, x23, [sp], #0x40
00000000002f7588	b	__ZN11ccBitVector7SetBitsEjjj
```

### `cc_ConformerCompressor::cc_compressConformer(ccMolecule const&, ccBitVector&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN22cc_ConformerCompressor20cc_compressConformerERK10ccMoleculeR11ccBitVectorRNSt3__112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：70 行

```asm
00000000002f758c	sub	sp, sp, #0x70
00000000002f7590	stp	x26, x25, [sp, #0x20]
00000000002f7594	stp	x24, x23, [sp, #0x30]
00000000002f7598	stp	x22, x21, [sp, #0x40]
00000000002f759c	stp	x20, x19, [sp, #0x50]
00000000002f75a0	stp	x29, x30, [sp, #0x60]
00000000002f75a4	add	x29, sp, #0x60
00000000002f75a8	mov	x19, x3
00000000002f75ac	mov	x20, x2
00000000002f75b0	mov	x21, x1
00000000002f75b4	mov	x22, x0
00000000002f75b8	stp	xzr, xzr, [sp, #0x8]
00000000002f75bc	str	xzr, [sp, #0x18]
00000000002f75c0	ldr	x8, [x1]
00000000002f75c4	ldr	x8, [x8, #0x130]
00000000002f75c8	mov	x0, x1
00000000002f75cc	blr	x8
00000000002f75d0	mov	x23, x0
00000000002f75d4	add	w8, w0, w0, lsl #1
00000000002f75d8	sxtw	x1, w8
00000000002f75dc	add	x0, sp, #0x8
00000000002f75e0	bl	__ZNSt3__16vectorIfNS_9allocatorIfEEE6resizeEm
00000000002f75e4	cmp	w23, #0x1
00000000002f75e8	b.lt	0x2f7638
00000000002f75ec	mov	x25, #0x0
00000000002f75f0	mov	w24, #0x0
00000000002f75f4	ldr	x8, [x21]
00000000002f75f8	ldr	x8, [x8, #0x198]
00000000002f75fc	mov	x0, x21
00000000002f7600	mov	x1, x24
00000000002f7604	blr	x8
00000000002f7608	ldr	x8, [sp, #0x8]
00000000002f760c	add	x8, x8, x25
00000000002f7610	ldur	q0, [x0, #0x18]
00000000002f7614	fcvtn	v0.2s, v0.2d
00000000002f7618	str	d0, [x8]
00000000002f761c	ldr	d0, [x0, #0x28]
00000000002f7620	fcvt	s0, d0
00000000002f7624	str	s0, [x8, #0x8]
00000000002f7628	add	w24, w24, #0x1
00000000002f762c	add	x25, x25, #0xc
00000000002f7630	cmp	w23, w24
00000000002f7634	b.ne	0x2f75f4
00000000002f7638	add	x2, sp, #0x8
00000000002f763c	mov	x0, x22
00000000002f7640	mov	x1, x21
00000000002f7644	mov	x3, x20
00000000002f7648	mov	x4, x19
00000000002f764c	bl	__ZN22cc_ConformerCompressor20cc_compressConformerERK10ccMoleculeRNSt3__16vectorIfNS3_9allocatorIfEEEER11ccBitVectorRNS3_12basic_stringIcNS3_11char_traitsIcEENS5_IcEEEE
00000000002f7650	mov	x19, x0
00000000002f7654	ldr	x0, [sp, #0x8]
00000000002f7658	cbz	x0, 0x2f7664
00000000002f765c	str	x0, [sp, #0x10]
00000000002f7660	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7664	mov	x0, x19
00000000002f7668	ldp	x29, x30, [sp, #0x60]
00000000002f766c	ldp	x20, x19, [sp, #0x50]
00000000002f7670	ldp	x22, x21, [sp, #0x40]
00000000002f7674	ldp	x24, x23, [sp, #0x30]
00000000002f7678	ldp	x26, x25, [sp, #0x20]
00000000002f767c	add	sp, sp, #0x70
00000000002f7680	ret
00000000002f7684	b	0x2f7688
00000000002f7688	mov	x19, x0
00000000002f768c	ldr	x0, [sp, #0x8]
00000000002f7690	cbz	x0, 0x2f769c
00000000002f7694	str	x0, [sp, #0x10]
00000000002f7698	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f769c	mov	x0, x19
00000000002f76a0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cc_ConformerCompressor::cc_dumpStatistics(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN22cc_ConformerCompressor17cc_dumpStatisticsERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
00000000002f7f14	stp	x28, x27, [sp, #-0x60]!
00000000002f7f18	stp	x26, x25, [sp, #0x10]
00000000002f7f1c	stp	x24, x23, [sp, #0x20]
00000000002f7f20	stp	x22, x21, [sp, #0x30]
00000000002f7f24	stp	x20, x19, [sp, #0x40]
00000000002f7f28	stp	x29, x30, [sp, #0x50]
00000000002f7f2c	add	x29, sp, #0x50
00000000002f7f30	ldp	x26, x8, [x0, #0x38]
00000000002f7f34	cmp	x8, x26
00000000002f7f38	b.eq	0x2f7ffc
00000000002f7f3c	mov	x19, x1
00000000002f7f40	mov	x20, x0
00000000002f7f44	mov	x21, #0x0
00000000002f7f48	adrp	x22, 1580 ; 0x923000
00000000002f7f4c	add	x22, x22, #0x7a3 ; literal pool for: "dim "
00000000002f7f50	adrp	x23, 1569 ; 0x918000
00000000002f7f54	add	x23, x23, #0x660 ; literal pool for: ":"
00000000002f7f58	adrp	x24, 1569 ; 0x918000
00000000002f7f5c	add	x24, x24, #0xff8 ; literal pool for: "\n"
00000000002f7f60	adrp	x25, 1566 ; 0x915000
00000000002f7f64	add	x25, x25, #0x6c1 ; literal pool for: " "
00000000002f7f68	mov	x0, x19
00000000002f7f6c	mov	x1, x22
00000000002f7f70	mov	w2, #0x4
00000000002f7f74	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002f7f78	mov	x1, x21
00000000002f7f7c	bl	0x888f8c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEj
00000000002f7f80	mov	x1, x23
00000000002f7f84	mov	w2, #0x1
00000000002f7f88	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002f7f8c	add	x26, x26, x21, lsl #5
00000000002f7f90	ldr	x8, [x26, #0x8]!
00000000002f7f94	mov	x27, x26
00000000002f7f98	ldr	x9, [x27, #0x8]!
00000000002f7f9c	cmp	x9, x8
00000000002f7fa0	b.eq	0x2f7fd8
00000000002f7fa4	mov	x28, #0x0
00000000002f7fa8	ldr	w1, [x8, x28, lsl #2]
00000000002f7fac	mov	x0, x19
00000000002f7fb0	bl	0x888f8c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEj
00000000002f7fb4	mov	x1, x25
00000000002f7fb8	mov	w2, #0x1
00000000002f7fbc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002f7fc0	add	w28, w28, #0x1
00000000002f7fc4	ldr	x9, [x27]
00000000002f7fc8	ldr	x8, [x26]
00000000002f7fcc	sub	x9, x9, x8
00000000002f7fd0	cmp	x28, x9, asr #2
00000000002f7fd4	b.lo	0x2f7fa8
00000000002f7fd8	mov	x0, x19
00000000002f7fdc	mov	x1, x24
00000000002f7fe0	mov	w2, #0x1
00000000002f7fe4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002f7fe8	add	w21, w21, #0x1
00000000002f7fec	ldp	x26, x8, [x20, #0x38]
00000000002f7ff0	sub	x8, x8, x26
00000000002f7ff4	cmp	x21, x8, asr #5
00000000002f7ff8	b.lo	0x2f7f68
00000000002f7ffc	ldp	x29, x30, [sp, #0x50]
00000000002f8000	ldp	x20, x19, [sp, #0x40]
00000000002f8004	ldp	x22, x21, [sp, #0x30]
00000000002f8008	ldp	x24, x23, [sp, #0x20]
00000000002f800c	ldp	x26, x25, [sp, #0x10]
00000000002f8010	ldp	x28, x27, [sp], #0x60
00000000002f8014	ret
```

### `cc_ConformerCompressor::cc_decompressConformer(ccMolecule const&, ccBitVector&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN22cc_ConformerCompressor22cc_decompressConformerERK10ccMoleculeR11ccBitVectorRNSt3__112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
00000000002f7db4	sub	sp, sp, #0x60
00000000002f7db8	stp	x24, x23, [sp, #0x20]
00000000002f7dbc	stp	x22, x21, [sp, #0x30]
00000000002f7dc0	stp	x20, x19, [sp, #0x40]
00000000002f7dc4	stp	x29, x30, [sp, #0x50]
00000000002f7dc8	add	x29, sp, #0x50
00000000002f7dcc	mov	x4, x3
00000000002f7dd0	mov	x19, x1
00000000002f7dd4	stp	xzr, xzr, [sp, #0x8]
00000000002f7dd8	str	xzr, [sp, #0x18]
00000000002f7ddc	add	x3, sp, #0x8
00000000002f7de0	bl	__ZN22cc_ConformerCompressor22cc_decompressConformerERK10ccMoleculeR11ccBitVectorRNSt3__16vectorIfNS5_9allocatorIfEEEERNS5_12basic_stringIcNS5_11char_traitsIcEENS7_IcEEEE
00000000002f7de4	mov	x20, x0
00000000002f7de8	cmp	x0, #0x1
00000000002f7dec	b.lt	0x2f7e64
00000000002f7df0	ldr	x8, [x19]
00000000002f7df4	ldr	x8, [x8, #0x130]
00000000002f7df8	mov	x0, x19
00000000002f7dfc	blr	x8
00000000002f7e00	mov	x21, x0
00000000002f7e04	cbz	w0, 0x2f7e64
00000000002f7e08	mov	w22, #0x0
00000000002f7e0c	mov	w23, #0x1
00000000002f7e10	ldr	x8, [x19]
00000000002f7e14	ldr	x8, [x8, #0x198]
00000000002f7e18	mov	x0, x19
00000000002f7e1c	mov	x1, x22
00000000002f7e20	blr	x8
00000000002f7e24	sub	w8, w23, #0x1
00000000002f7e28	ldr	x9, [sp, #0x8]
00000000002f7e2c	ldr	s0, [x9, w8, uxtw #2]
00000000002f7e30	fcvt	d0, s0
00000000002f7e34	str	d0, [x0, #0x18]
00000000002f7e38	add	w8, w23, #0x1
00000000002f7e3c	ldr	s0, [x9, w23, uxtw #2]
00000000002f7e40	fcvt	d0, s0
00000000002f7e44	str	d0, [x0, #0x20]
00000000002f7e48	ldr	s0, [x9, w8, uxtw #2]
00000000002f7e4c	fcvt	d0, s0
00000000002f7e50	str	d0, [x0, #0x28]
00000000002f7e54	add	w22, w22, #0x1
00000000002f7e58	add	w23, w23, #0x3
00000000002f7e5c	cmp	w21, w22
00000000002f7e60	b.ne	0x2f7e10
00000000002f7e64	ldr	x0, [sp, #0x8]
00000000002f7e68	cbz	x0, 0x2f7e74
00000000002f7e6c	str	x0, [sp, #0x10]
00000000002f7e70	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7e74	mov	x0, x20
00000000002f7e78	ldp	x29, x30, [sp, #0x50]
00000000002f7e7c	ldp	x20, x19, [sp, #0x40]
00000000002f7e80	ldp	x22, x21, [sp, #0x30]
00000000002f7e84	ldp	x24, x23, [sp, #0x20]
00000000002f7e88	add	sp, sp, #0x60
00000000002f7e8c	ret
00000000002f7e90	b	0x2f7e98
00000000002f7e94	b	0x2f7e98
00000000002f7e98	mov	x19, x0
00000000002f7e9c	ldr	x0, [sp, #0x8]
00000000002f7ea0	cbz	x0, 0x2f7eac
00000000002f7ea4	str	x0, [sp, #0x10]
00000000002f7ea8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f7eac	mov	x0, x19
00000000002f7eb0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cc_ConformerCompressor::packDelta(int, ccBitVector&)`

- **符号原名**：`__ZN22cc_ConformerCompressor9packDeltaEiR11ccBitVector`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
00000000002f8018	stp	x22, x21, [sp, #-0x30]!
00000000002f801c	stp	x20, x19, [sp, #0x10]
00000000002f8020	stp	x29, x30, [sp, #0x20]
00000000002f8024	add	x29, sp, #0x20
00000000002f8028	mov	x19, x2
00000000002f802c	mov	x20, x1
00000000002f8030	mov	x21, x0
00000000002f8034	ldr	x8, [x0, #0x20]
00000000002f8038	ldr	w8, [x8, #0x20]
00000000002f803c	adds	w3, w8, w1
00000000002f8040	b.mi	0x2f8064
00000000002f8044	ldr	x8, [x21, #0x8]
00000000002f8048	ldr	w8, [x8, #0x20]
00000000002f804c	cmp	w3, w8
00000000002f8050	b.hs	0x2f8064
00000000002f8054	ldr	w1, [x19, #0x18]
00000000002f8058	mov	x0, x19
00000000002f805c	mov	w2, #0x8
00000000002f8060	b	0x2f80cc
00000000002f8064	ldr	w3, [x21, #0x50]
00000000002f8068	ldr	w1, [x19, #0x18]
00000000002f806c	mov	x0, x19
00000000002f8070	mov	w2, #0x8
00000000002f8074	bl	__ZN11ccBitVector7SetBitsEjjj
00000000002f8078	ldr	x8, [x21, #0x20]
00000000002f807c	ldr	w8, [x8, #0x28]
00000000002f8080	adds	w3, w8, w20
00000000002f8084	b.mi	0x2f80a8
00000000002f8088	ldr	x8, [x21, #0x8]
00000000002f808c	ldr	w8, [x8, #0x28]
00000000002f8090	cmp	w3, w8
00000000002f8094	b.hs	0x2f80a8
00000000002f8098	ldr	w1, [x19, #0x18]
00000000002f809c	mov	x0, x19
00000000002f80a0	mov	w2, #0xa
00000000002f80a4	b	0x2f80cc
00000000002f80a8	ldr	w3, [x21, #0x54]
00000000002f80ac	ldr	w1, [x19, #0x18]
00000000002f80b0	mov	x0, x19
00000000002f80b4	mov	w2, #0xa
00000000002f80b8	bl	__ZN11ccBitVector7SetBitsEjjj
00000000002f80bc	ldr	w1, [x19, #0x18]
00000000002f80c0	mov	x0, x19
00000000002f80c4	mov	w2, #0x20
00000000002f80c8	mov	x3, x20
00000000002f80cc	ldp	x29, x30, [sp, #0x20]
00000000002f80d0	ldp	x20, x19, [sp, #0x10]
00000000002f80d4	ldp	x22, x21, [sp], #0x30
00000000002f80d8	b	__ZN11ccBitVector7SetBitsEjjj
```

### `cc_ConformerCompressor::gatherStats(cc_ConformerCompressor::cc_ConformerCompressorDim, int)`

- **符号原名**：`__ZN22cc_ConformerCompressor11gatherStatsENS_25cc_ConformerCompressorDimEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000002f7eb4	mov	w8, w1
00000000002f7eb8	ldr	x9, [x0, #0x38]
00000000002f7ebc	add	x8, x9, x8, lsl #5
00000000002f7ec0	ldr	w9, [x8]
00000000002f7ec4	add	w9, w9, #0x1
00000000002f7ec8	str	w9, [x8], #0x8
00000000002f7ecc	ldr	x9, [x0, #0x20]
00000000002f7ed0	mov	w10, #0xf
00000000002f7ed4	ldr	w11, [x9, x10, lsl #2]
00000000002f7ed8	adds	w11, w11, w2
00000000002f7edc	b.mi	0x2f7f10
00000000002f7ee0	ldr	x12, [x0, #0x8]
00000000002f7ee4	ldr	w12, [x12, x10, lsl #2]
00000000002f7ee8	cmp	w11, w12
00000000002f7eec	b.hs	0x2f7f10
00000000002f7ef0	ldr	x11, [x8]
00000000002f7ef4	ldr	w12, [x11, x10, lsl #2]
00000000002f7ef8	add	w12, w12, #0x1
00000000002f7efc	str	w12, [x11, x10, lsl #2]
00000000002f7f00	sub	x10, x10, #0x1
00000000002f7f04	add	w11, w10, #0x1
00000000002f7f08	cmp	w11, #0x1
00000000002f7f0c	b.hi	0x2f7ed4
00000000002f7f10	ret
```

