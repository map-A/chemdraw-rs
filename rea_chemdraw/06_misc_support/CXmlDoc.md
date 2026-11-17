# 类反汇编规范：`CXmlDoc`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CXmlDoc::CreateRootNode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 27 | Medium |
| `CXmlDoc::AddInstruction(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 28 | Medium |
| `CXmlDoc::AddNonComm(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 7 | Medium |
| `CXmlDoc::AddComment(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 7 | Medium |
| `CXmlDoc::operator=(CXmlDoc const&)` | 55 | Complex |
| `CXmlDoc::Open(std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 163 | Complex |
| `CXmlDoc::Clear()` | 19 | Medium |
| `CXmlDoc::Store(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 234 | Complex |
| `CXmlDoc::GetNthInstruction(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 43 | Complex |
| `CXmlDoc::GetNthNonComm(int) const` | 25 | Medium |
| `CXmlDoc::GetNthComment(int) const` | 25 | Medium |
| `CXmlDoc::~CXmlDoc()` | 1 | Trivial/Inline |
| `CXmlDoc::~CXmlDoc()` | 5 | Medium |
| `CXmlDoc::~CXmlDoc()` | 31 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CXmlDoc::Store(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK7CXmlDoc5StoreERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：234 行

```asm
0000000000463f80	sub	sp, sp, #0xb0
0000000000463f84	stp	x28, x27, [sp, #0x50]
0000000000463f88	stp	x26, x25, [sp, #0x60]
0000000000463f8c	stp	x24, x23, [sp, #0x70]
0000000000463f90	stp	x22, x21, [sp, #0x80]
0000000000463f94	stp	x20, x19, [sp, #0x90]
0000000000463f98	stp	x29, x30, [sp, #0xa0]
0000000000463f9c	add	x29, sp, #0xa0
0000000000463fa0	mov	x19, x1
0000000000463fa4	mov	x20, x0
0000000000463fa8	ldr	x8, [x0, #0x20]
0000000000463fac	cbz	x8, 0x4640cc
0000000000463fb0	mov	x21, #0x0
0000000000463fb4	add	x25, sp, #0x38
0000000000463fb8	add	x26, sp, #0x20
0000000000463fbc	adrp	x22, 1223 ; 0x92a000
0000000000463fc0	add	x22, x22, #0x295 ; literal pool for: "<?"
0000000000463fc4	mov	w27, #0x20
0000000000463fc8	add	x28, sp, #0x8
0000000000463fcc	adrp	x23, 1223 ; 0x92a000
0000000000463fd0	add	x23, x23, #0x298 ; literal pool for: "?>"
0000000000463fd4	stp	xzr, xzr, [sp, #0x38]
0000000000463fd8	str	xzr, [sp, #0x48]
0000000000463fdc	stp	xzr, xzr, [sp, #0x20]
0000000000463fe0	str	xzr, [sp, #0x30]
0000000000463fe4	add	x2, sp, #0x38
0000000000463fe8	add	x3, sp, #0x20
0000000000463fec	mov	x0, x20
0000000000463ff0	mov	x1, x21
0000000000463ff4	bl	__ZNK7CXmlDoc17GetNthInstructionEiRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES7_
0000000000463ff8	tbz	w0, #0x0, 0x464280
0000000000463ffc	mov	x0, x19
0000000000464000	mov	x1, x22
0000000000464004	mov	w2, #0x2
0000000000464008	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000046400c	ldrb	w8, [sp, #0x4f]
0000000000464010	sxtb	w9, w8
0000000000464014	ldp	x10, x11, [sp, #0x38]
0000000000464018	cmp	w9, #0x0
000000000046401c	csel	x1, x10, x25, lt
0000000000464020	csel	x2, x11, x8, lt
0000000000464024	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000464028	strb	w27, [sp, #0x8]
000000000046402c	add	x1, sp, #0x8
0000000000464030	mov	w2, #0x1
0000000000464034	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000464038	ldrb	w8, [sp, #0x37]
000000000046403c	sxtb	w9, w8
0000000000464040	ldp	x10, x11, [sp, #0x20]
0000000000464044	cmp	w9, #0x0
0000000000464048	csel	x1, x10, x26, lt
000000000046404c	csel	x2, x11, x8, lt
0000000000464050	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000464054	mov	x1, x23
0000000000464058	mov	w2, #0x2
000000000046405c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000464060	mov	x24, x0
0000000000464064	add	x8, sp, #0x8
0000000000464068	bl	__Z10GetTextEOLv
000000000046406c	ldrb	w8, [sp, #0x1f]
0000000000464070	sxtb	w9, w8
0000000000464074	ldp	x10, x11, [sp, #0x8]
0000000000464078	cmp	w9, #0x0
000000000046407c	csel	x1, x10, x28, lt
0000000000464080	csel	x2, x11, x8, lt
0000000000464084	mov	x0, x24
0000000000464088	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000046408c	ldrsb	w8, [sp, #0x1f]
0000000000464090	tbz	w8, #0x1f, 0x46409c
0000000000464094	ldr	x0, [sp, #0x8]
0000000000464098	bl	0x889280 ; symbol stub for: __ZdlPv
000000000046409c	ldrsb	w8, [sp, #0x37]
00000000004640a0	tbz	w8, #0x1f, 0x4640ac
00000000004640a4	ldr	x0, [sp, #0x20]
00000000004640a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004640ac	ldrsb	w8, [sp, #0x4f]
00000000004640b0	tbz	w8, #0x1f, 0x4640bc
00000000004640b4	ldr	x0, [sp, #0x38]
00000000004640b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004640bc	add	x21, x21, #0x1
00000000004640c0	ldr	x8, [x20, #0x20]
00000000004640c4	cmp	x8, x21
00000000004640c8	b.hi	0x463fd4
00000000004640cc	ldp	x9, x8, [x20, #0x40]
00000000004640d0	cmp	x8, x9
00000000004640d4	b.eq	0x464184
00000000004640d8	mov	x21, #0x0
00000000004640dc	add	x23, sp, #0x38
00000000004640e0	add	x24, sp, #0x20
00000000004640e4	mov	x25, #-0x5555555555555556
00000000004640e8	movk	x25, #0xaaab
00000000004640ec	add	x8, sp, #0x38
00000000004640f0	mov	x0, x20
00000000004640f4	mov	x1, x21
00000000004640f8	bl	__ZNK7CXmlDoc13GetNthNonCommEi
00000000004640fc	ldrb	w8, [sp, #0x4f]
0000000000464100	sxtb	w9, w8
0000000000464104	ldp	x10, x11, [sp, #0x38]
0000000000464108	cmp	w9, #0x0
000000000046410c	csel	x1, x10, x23, lt
0000000000464110	csel	x2, x11, x8, lt
0000000000464114	mov	x0, x19
0000000000464118	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000046411c	mov	x22, x0
0000000000464120	add	x8, sp, #0x20
0000000000464124	bl	__Z10GetTextEOLv
0000000000464128	ldrb	w8, [sp, #0x37]
000000000046412c	sxtb	w9, w8
0000000000464130	ldp	x10, x11, [sp, #0x20]
0000000000464134	cmp	w9, #0x0
0000000000464138	csel	x1, x10, x24, lt
000000000046413c	csel	x2, x11, x8, lt
0000000000464140	mov	x0, x22
0000000000464144	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000464148	ldrsb	w8, [sp, #0x37]
000000000046414c	tbz	w8, #0x1f, 0x464158
0000000000464150	ldr	x0, [sp, #0x20]
0000000000464154	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000464158	ldrsb	w8, [sp, #0x4f]
000000000046415c	tbz	w8, #0x1f, 0x464168
0000000000464160	ldr	x0, [sp, #0x38]
0000000000464164	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000464168	add	x21, x21, #0x1
000000000046416c	ldp	x9, x8, [x20, #0x40]
0000000000464170	sub	x8, x8, x9
0000000000464174	asr	x8, x8, #3
0000000000464178	mul	x8, x8, x25
000000000046417c	cmp	x8, x21
0000000000464180	b.hi	0x4640ec
0000000000464184	ldp	x9, x8, [x20, #0x28]
0000000000464188	cmp	x8, x9
000000000046418c	b.eq	0x46426c
0000000000464190	mov	x21, #0x0
0000000000464194	adrp	x22, 1222 ; 0x92a000
0000000000464198	add	x22, x22, #0x28a ; literal pool for: "<!-- "
000000000046419c	add	x25, sp, #0x38
00000000004641a0	add	x26, sp, #0x20
00000000004641a4	mov	x27, #-0x5555555555555556
00000000004641a8	movk	x27, #0xaaab
00000000004641ac	adrp	x23, 1222 ; 0x92a000
00000000004641b0	add	x23, x23, #0x290 ; literal pool for: " -->"
00000000004641b4	mov	x0, x19
00000000004641b8	mov	x1, x22
00000000004641bc	mov	w2, #0x5
00000000004641c0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004641c4	mov	x24, x0
00000000004641c8	add	x8, sp, #0x38
00000000004641cc	mov	x0, x20
00000000004641d0	mov	x1, x21
00000000004641d4	bl	__ZNK7CXmlDoc13GetNthCommentEi
00000000004641d8	ldrb	w8, [sp, #0x4f]
00000000004641dc	sxtb	w9, w8
00000000004641e0	ldp	x10, x11, [sp, #0x38]
00000000004641e4	cmp	w9, #0x0
00000000004641e8	csel	x1, x10, x25, lt
00000000004641ec	csel	x2, x11, x8, lt
00000000004641f0	mov	x0, x24
00000000004641f4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004641f8	mov	x1, x23
00000000004641fc	mov	w2, #0x4
0000000000464200	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000464204	mov	x24, x0
0000000000464208	add	x8, sp, #0x20
000000000046420c	bl	__Z10GetTextEOLv
0000000000464210	ldrb	w8, [sp, #0x37]
0000000000464214	sxtb	w9, w8
0000000000464218	ldp	x10, x11, [sp, #0x20]
000000000046421c	cmp	w9, #0x0
0000000000464220	csel	x1, x10, x26, lt
0000000000464224	csel	x2, x11, x8, lt
0000000000464228	mov	x0, x24
000000000046422c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000464230	ldrsb	w8, [sp, #0x37]
0000000000464234	tbz	w8, #0x1f, 0x464240
0000000000464238	ldr	x0, [sp, #0x20]
000000000046423c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000464240	ldrsb	w8, [sp, #0x4f]
0000000000464244	tbz	w8, #0x1f, 0x464250
0000000000464248	ldr	x0, [sp, #0x38]
000000000046424c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000464250	add	x21, x21, #0x1
0000000000464254	ldp	x9, x8, [x20, #0x28]
0000000000464258	sub	x8, x8, x9
000000000046425c	asr	x8, x8, #3
0000000000464260	mul	x8, x8, x27
0000000000464264	cmp	x8, x21
0000000000464268	b.hi	0x4641b4
000000000046426c	ldr	x0, [x20, #0x8]
0000000000464270	cbz	x0, 0x4642a4
0000000000464274	mov	x1, x19
0000000000464278	bl	__ZNK8CXmlNode5StoreERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE
000000000046427c	b	0x4642a4
0000000000464280	ldrsb	w8, [sp, #0x37]
0000000000464284	tbz	w8, #0x1f, 0x464290
0000000000464288	ldr	x0, [sp, #0x20]
000000000046428c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000464290	ldrsb	w8, [sp, #0x4f]
0000000000464294	tbz	w8, #0x1f, 0x4642a0
0000000000464298	ldr	x0, [sp, #0x38]
000000000046429c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004642a0	mov	w0, #0x0
00000000004642a4	ldp	x29, x30, [sp, #0xa0]
00000000004642a8	ldp	x20, x19, [sp, #0x90]
00000000004642ac	ldp	x22, x21, [sp, #0x80]
00000000004642b0	ldp	x24, x23, [sp, #0x70]
00000000004642b4	ldp	x26, x25, [sp, #0x60]
00000000004642b8	ldp	x28, x27, [sp, #0x50]
00000000004642bc	add	sp, sp, #0xb0
00000000004642c0	ret
00000000004642c4	b	0x4642fc
00000000004642c8	mov	x19, x0
00000000004642cc	ldrsb	w8, [sp, #0x1f]
00000000004642d0	tbz	w8, #0x1f, 0x464300
00000000004642d4	ldr	x0, [sp, #0x8]
00000000004642d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004642dc	b	0x464300
00000000004642e0	b	0x4642fc
00000000004642e4	b	0x4642f4
00000000004642e8	b	0x4642fc
00000000004642ec	b	0x4642f4
00000000004642f0	b	0x4642f4
00000000004642f4	mov	x19, x0
00000000004642f8	b	0x464310
00000000004642fc	mov	x19, x0
0000000000464300	ldrsb	w8, [sp, #0x37]
0000000000464304	tbz	w8, #0x1f, 0x464310
0000000000464308	ldr	x0, [sp, #0x20]
000000000046430c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000464310	ldrsb	w8, [sp, #0x4f]
0000000000464314	tbz	w8, #0x1f, 0x464320
0000000000464318	ldr	x0, [sp, #0x38]
000000000046431c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000464320	mov	x0, x19
0000000000464324	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CXmlDoc::Open(std::__1::basic_istream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN7CXmlDoc4OpenERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：163 行

```asm
0000000000463c78	stp	x26, x25, [sp, #-0x50]!
0000000000463c7c	stp	x24, x23, [sp, #0x10]
0000000000463c80	stp	x22, x21, [sp, #0x20]
0000000000463c84	stp	x20, x19, [sp, #0x30]
0000000000463c88	stp	x29, x30, [sp, #0x40]
0000000000463c8c	add	x29, sp, #0x40
0000000000463c90	mov	w9, #0x20a0
0000000000463c94	adrp	x16, 1345 ; 0x9a4000
0000000000463c98	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
0000000000463c9c	blr	x16
0000000000463ca0	sub	sp, sp, #0x2, lsl #12
0000000000463ca4	sub	sp, sp, #0xa0
0000000000463ca8	mov	x21, x1
0000000000463cac	mov	x20, x0
0000000000463cb0	add	x23, sp, #0x88
0000000000463cb4	adrp	x8, 1345 ; 0x9a4000
0000000000463cb8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000463cbc	ldr	x8, [x8]
0000000000463cc0	stur	x8, [x29, #-0x48]
0000000000463cc4	add	x19, sp, #0x38
0000000000463cc8	add	x0, sp, #0x38
0000000000463ccc	mov	w1, #0x1
0000000000463cd0	bl	__ZN7expatppC2Eb
0000000000463cd4	adrp	x22, 1381 ; 0x9c8000
0000000000463cd8	add	x22, x22, #0xfd8
0000000000463cdc	str	x22, [sp, #0x38]
0000000000463ce0	str	wzr, [sp, #0x4c]
0000000000463ce4	str	x20, [sp, #0x50]
0000000000463ce8	add	x19, x19, #0x20
0000000000463cec	movi.2d	v0, #0000000000000000
0000000000463cf0	stur	q0, [sp, #0x58]
0000000000463cf4	stur	q0, [sp, #0x68]
0000000000463cf8	stur	q0, [sp, #0x78]
0000000000463cfc	add	x24, sp, #0x97
0000000000463d00	ldr	x8, [x21]
0000000000463d04	ldur	x8, [x8, #-0x18]
0000000000463d08	add	x8, x21, x8
0000000000463d0c	ldr	w8, [x8, #0x20]
0000000000463d10	cbnz	w8, 0x463e24
0000000000463d14	add	x1, sp, #0x97
0000000000463d18	mov	x0, x21
0000000000463d1c	mov	w2, #0x2000
0000000000463d20	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
0000000000463d24	ldr	x2, [x21, #0x8]
0000000000463d28	cbz	x2, 0x463e24
0000000000463d2c	strb	wzr, [x24, x2]
0000000000463d30	ldr	x8, [x21]
0000000000463d34	ldur	x8, [x8, #-0x18]
0000000000463d38	add	x8, x21, x8
0000000000463d3c	ldr	w8, [x8, #0x20]
0000000000463d40	ubfx	w3, w8, #1, #1
0000000000463d44	add	x0, sp, #0x38
0000000000463d48	add	x1, sp, #0x97
0000000000463d4c	bl	__ZN7expatpp9XML_ParseEPKcmi
0000000000463d50	cbnz	w0, 0x463d00
0000000000463d54	add	x0, sp, #0x38
0000000000463d58	bl	__ZN7expatpp24XML_GetCurrentLineNumberEv
0000000000463d5c	add	x8, sp, #0x8
0000000000463d60	mov	x1, #0x0
0000000000463d64	bl	__ZN2cs8NumToStrEiPKc
0000000000463d68	adrp	x2, 1223 ; 0x92a000
0000000000463d6c	add	x2, x2, #0x2a4 ; literal pool for: "Error: [line:"
0000000000463d70	add	x0, sp, #0x8
0000000000463d74	mov	x1, #0x0
0000000000463d78	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
0000000000463d7c	ldr	q0, [x0]
0000000000463d80	ldr	x8, [x0, #0x10]
0000000000463d84	str	x8, [sp, #0x30]
0000000000463d88	str	q0, [sp, #0x20]
0000000000463d8c	stp	xzr, xzr, [x0, #0x8]
0000000000463d90	str	xzr, [x0]
0000000000463d94	adrp	x1, 1204 ; 0x917000
0000000000463d98	add	x1, x1, #0x851 ; literal pool for: "] "
0000000000463d9c	add	x0, sp, #0x20
0000000000463da0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000463da4	ldp	x24, x8, [x0]
0000000000463da8	str	x8, [sp, #0x88]
0000000000463dac	ldur	x8, [x0, #0xf]
0000000000463db0	stur	x8, [x23, #0x7]
0000000000463db4	ldrb	w25, [x0, #0x17]
0000000000463db8	stp	xzr, xzr, [x0, #0x8]
0000000000463dbc	str	xzr, [x0]
0000000000463dc0	add	x21, x20, #0x58
0000000000463dc4	ldrsb	w8, [x20, #0x6f]
0000000000463dc8	tbz	w8, #0x1f, 0x463dd4
0000000000463dcc	ldr	x0, [x21]
0000000000463dd0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000463dd4	ldr	x8, [sp, #0x88]
0000000000463dd8	stp	x24, x8, [x20, #0x58]
0000000000463ddc	ldur	x8, [x23, #0x7]
0000000000463de0	stur	x8, [x20, #0x67]
0000000000463de4	strb	w25, [x20, #0x6f]
0000000000463de8	ldrsb	w8, [sp, #0x37]
0000000000463dec	tbz	w8, #0x1f, 0x463df8
0000000000463df0	ldr	x0, [sp, #0x20]
0000000000463df4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000463df8	ldrsb	w8, [sp, #0x1f]
0000000000463dfc	tbz	w8, #0x1f, 0x463e08
0000000000463e00	ldr	x0, [sp, #0x8]
0000000000463e04	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000463e08	add	x0, sp, #0x38
0000000000463e0c	bl	__ZN7expatpp16XML_GetErrorCodeEv
0000000000463e10	bl	_XML_ErrorString
0000000000463e14	mov	x1, x0
0000000000463e18	mov	x0, x21
0000000000463e1c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000463e20	b	0x463e48
0000000000463e24	ldr	w8, [sp, #0x4c]
0000000000463e28	ldr	x9, [sp, #0x80]
0000000000463e2c	cmp	w8, #0x0
0000000000463e30	ccmp	x9, #0x0, #0x0, eq
0000000000463e34	b.ne	0x463e48
0000000000463e38	ldr	x8, [x20, #0x8]
0000000000463e3c	cbz	x8, 0x463e48
0000000000463e40	mov	w20, #0x1
0000000000463e44	b	0x463e54
0000000000463e48	mov	x0, x20
0000000000463e4c	bl	__ZN7CXmlDoc5ClearEv
0000000000463e50	mov	w20, #0x0
0000000000463e54	str	x22, [sp, #0x38]
0000000000463e58	mov	x0, x19
0000000000463e5c	bl	__ZNSt3__15dequeIP8CXmlNodeNS_9allocatorIS2_EEED2B8ue170006Ev
0000000000463e60	add	x0, sp, #0x38
0000000000463e64	bl	__ZN7expatppD2Ev
0000000000463e68	ldur	x8, [x29, #-0x48]
0000000000463e6c	adrp	x9, 1345 ; 0x9a4000
0000000000463e70	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000463e74	ldr	x9, [x9]
0000000000463e78	cmp	x9, x8
0000000000463e7c	b.ne	0x463ea4
0000000000463e80	mov	x0, x20
0000000000463e84	add	sp, sp, #0x2, lsl #12
0000000000463e88	add	sp, sp, #0xa0
0000000000463e8c	ldp	x29, x30, [sp, #0x40]
0000000000463e90	ldp	x20, x19, [sp, #0x30]
0000000000463e94	ldp	x22, x21, [sp, #0x20]
0000000000463e98	ldp	x24, x23, [sp, #0x10]
0000000000463e9c	ldp	x26, x25, [sp], #0x50
0000000000463ea0	ret
0000000000463ea4	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
0000000000463ea8	mov	x20, x0
0000000000463eac	ldrsb	w8, [sp, #0x37]
0000000000463eb0	tbz	w8, #0x1f, 0x463ec4
0000000000463eb4	ldr	x0, [sp, #0x20]
0000000000463eb8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000463ebc	b	0x463ec4
0000000000463ec0	mov	x20, x0
0000000000463ec4	ldrsb	w8, [sp, #0x1f]
0000000000463ec8	tbz	w8, #0x1f, 0x463ee8
0000000000463ecc	ldr	x0, [sp, #0x8]
0000000000463ed0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000463ed4	b	0x463ee8
0000000000463ed8	b	0x463ee4
0000000000463edc	b	0x463ee4
0000000000463ee0	b	0x463ee4
0000000000463ee4	mov	x20, x0
0000000000463ee8	str	x22, [sp, #0x38]
0000000000463eec	mov	x0, x19
0000000000463ef0	bl	__ZNSt3__15dequeIP8CXmlNodeNS_9allocatorIS2_EEED2B8ue170006Ev
0000000000463ef4	add	x0, sp, #0x38
0000000000463ef8	bl	__ZN7expatppD2Ev
0000000000463efc	mov	x0, x20
0000000000463f00	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CXmlDoc::operator=(CXmlDoc const&)`

- **符号原名**：`__ZN7CXmlDocaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：55 行

```asm
0000000000463b9c	sub	sp, sp, #0x50
0000000000463ba0	stp	x22, x21, [sp, #0x20]
0000000000463ba4	stp	x20, x19, [sp, #0x30]
0000000000463ba8	stp	x29, x30, [sp, #0x40]
0000000000463bac	add	x29, sp, #0x40
0000000000463bb0	mov	x20, x1
0000000000463bb4	mov	x19, x0
0000000000463bb8	cmp	x0, x1
0000000000463bbc	b.eq	0x463c08
0000000000463bc0	add	x0, x19, #0x10
0000000000463bc4	ldr	x1, [x20, #0x10]
0000000000463bc8	add	x2, x20, #0x18
0000000000463bcc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE14__assign_multiINS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEEEvT_SM_
0000000000463bd0	add	x0, x19, #0x28
0000000000463bd4	ldp	x1, x2, [x20, #0x28]
0000000000463bd8	sub	x8, x2, x1
0000000000463bdc	asr	x8, x8, #3
0000000000463be0	mov	x21, #-0x5555555555555556
0000000000463be4	movk	x21, #0xaaab
0000000000463be8	mul	x3, x8, x21
0000000000463bec	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE18__assign_with_sizeB8ue170006IPS6_SA_EEvT_T0_l
0000000000463bf0	add	x0, x19, #0x40
0000000000463bf4	ldp	x1, x2, [x20, #0x40]
0000000000463bf8	sub	x8, x2, x1
0000000000463bfc	asr	x8, x8, #3
0000000000463c00	mul	x3, x8, x21
0000000000463c04	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE18__assign_with_sizeB8ue170006IPS6_SA_EEvT_T0_l
0000000000463c08	add	x1, x20, #0x58
0000000000463c0c	add	x0, x19, #0x58
0000000000463c10	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000463c14	ldr	x20, [x20, #0x8]
0000000000463c18	stp	xzr, xzr, [sp, #0x8]
0000000000463c1c	str	xzr, [sp, #0x18]
0000000000463c20	add	x1, sp, #0x8
0000000000463c24	mov	x0, x19
0000000000463c28	bl	__ZN7CXmlDoc14CreateRootNodeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000463c2c	mov	x1, x20
0000000000463c30	bl	__ZN8CXmlNodeaSERKS_
0000000000463c34	ldrsb	w8, [sp, #0x1f]
0000000000463c38	tbz	w8, #0x1f, 0x463c44
0000000000463c3c	ldr	x0, [sp, #0x8]
0000000000463c40	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000463c44	mov	x0, x19
0000000000463c48	ldp	x29, x30, [sp, #0x40]
0000000000463c4c	ldp	x20, x19, [sp, #0x30]
0000000000463c50	ldp	x22, x21, [sp, #0x20]
0000000000463c54	add	sp, sp, #0x50
0000000000463c58	ret
0000000000463c5c	mov	x19, x0
0000000000463c60	ldrsb	w8, [sp, #0x1f]
0000000000463c64	tbz	w8, #0x1f, 0x463c70
0000000000463c68	ldr	x0, [sp, #0x8]
0000000000463c6c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000463c70	mov	x0, x19
0000000000463c74	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CXmlDoc::GetNthInstruction(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK7CXmlDoc17GetNthInstructionEiRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES7_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
0000000000464328	stp	x20, x19, [sp, #-0x20]!
000000000046432c	stp	x29, x30, [sp, #0x10]
0000000000464330	add	x29, sp, #0x10
0000000000464334	tbnz	w1, #0x1f, 0x4643a4
0000000000464338	ldr	x8, [x0, #0x20]
000000000046433c	cmp	x8, w1, uxtw
0000000000464340	b.ls	0x4643a4
0000000000464344	ldr	x20, [x0, #0x10]
0000000000464348	add	x8, x0, #0x18
000000000046434c	cmp	x20, x8
0000000000464350	b.eq	0x4643c4
0000000000464354	mov	x19, x3
0000000000464358	mov	w9, #0x0
000000000046435c	cmp	w9, w1
0000000000464360	b.eq	0x4643ac
0000000000464364	ldr	x11, [x20, #0x8]
0000000000464368	cbz	x11, 0x46437c
000000000046436c	mov	x10, x11
0000000000464370	ldr	x11, [x11]
0000000000464374	cbnz	x11, 0x46436c
0000000000464378	b	0x464390
000000000046437c	ldr	x10, [x20, #0x10]
0000000000464380	ldr	x11, [x10]
0000000000464384	cmp	x11, x20
0000000000464388	mov	x20, x10
000000000046438c	b.ne	0x46437c
0000000000464390	add	w9, w9, #0x1
0000000000464394	mov	x20, x10
0000000000464398	cmp	x10, x8
000000000046439c	b.ne	0x46435c
00000000004643a0	b	0x4643c4
00000000004643a4	mov	w0, #0x0
00000000004643a8	b	0x4643c8
00000000004643ac	add	x1, x20, #0x20
00000000004643b0	mov	x0, x2
00000000004643b4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004643b8	add	x1, x20, #0x38
00000000004643bc	mov	x0, x19
00000000004643c0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004643c4	mov	w0, #0x1
00000000004643c8	ldp	x29, x30, [sp, #0x10]
00000000004643cc	ldp	x20, x19, [sp], #0x20
00000000004643d0	ret
```

### `CXmlDoc::~CXmlDoc()`

- **符号原名**：`__ZN7CXmlDocD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
0000000000634100	sub	sp, sp, #0x30
0000000000634104	stp	x20, x19, [sp, #0x10]
0000000000634108	stp	x29, x30, [sp, #0x20]
000000000063410c	add	x29, sp, #0x20
0000000000634110	mov	x19, x0
0000000000634114	adrp	x8, 922 ; 0x9ce000
0000000000634118	add	x8, x8, #0x878
000000000063411c	add	x8, x8, #0x10
0000000000634120	str	x8, [x0]
0000000000634124	bl	__ZN7CXmlDoc5ClearEv
0000000000634128	ldrsb	w8, [x19, #0x6f]
000000000063412c	tbz	w8, #0x1f, 0x634138
0000000000634130	ldr	x0, [x19, #0x58]
0000000000634134	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000634138	add	x8, x19, #0x40
000000000063413c	str	x8, [sp, #0x8]
0000000000634140	add	x0, sp, #0x8
0000000000634144	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000634148	add	x8, x19, #0x28
000000000063414c	str	x8, [sp, #0x8]
0000000000634150	add	x0, sp, #0x8
0000000000634154	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000634158	add	x0, x19, #0x10
000000000063415c	ldr	x1, [x19, #0x18]
0000000000634160	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000634164	mov	x0, x19
0000000000634168	ldp	x29, x30, [sp, #0x20]
000000000063416c	ldp	x20, x19, [sp, #0x10]
0000000000634170	add	sp, sp, #0x30
0000000000634174	ret
0000000000634178	bl	___clang_call_terminate
```

### `CXmlDoc::AddInstruction(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN7CXmlDoc14AddInstructionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
0000000000463700	sub	sp, sp, #0x50
0000000000463704	stp	x20, x19, [sp, #0x30]
0000000000463708	stp	x29, x30, [sp, #0x40]
000000000046370c	add	x29, sp, #0x40
0000000000463710	add	x19, x0, #0x10
0000000000463714	mov	x0, sp
0000000000463718	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_EC2B8ue170006ILb1ELPv0EEERKS6_SB_
000000000046371c	mov	x1, sp
0000000000463720	mov	x2, sp
0000000000463724	mov	x0, x19
0000000000463728	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS7_S7_EEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000046372c	ldrsb	w8, [sp, #0x2f]
0000000000463730	tbz	w8, #0x1f, 0x46373c
0000000000463734	ldr	x0, [sp, #0x18]
0000000000463738	bl	0x889280 ; symbol stub for: __ZdlPv
000000000046373c	ldrsb	w8, [sp, #0x17]
0000000000463740	tbz	w8, #0x1f, 0x46374c
0000000000463744	ldr	x0, [sp]
0000000000463748	bl	0x889280 ; symbol stub for: __ZdlPv
000000000046374c	ldp	x29, x30, [sp, #0x40]
0000000000463750	ldp	x20, x19, [sp, #0x30]
0000000000463754	add	sp, sp, #0x50
0000000000463758	ret
000000000046375c	mov	x19, x0
0000000000463760	mov	x0, sp
0000000000463764	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_ED1Ev
0000000000463768	mov	x0, x19
000000000046376c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CXmlDoc::CreateRootNode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN7CXmlDoc14CreateRootNodeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
0000000000463460	stp	x22, x21, [sp, #-0x30]!
0000000000463464	stp	x20, x19, [sp, #0x10]
0000000000463468	stp	x29, x30, [sp, #0x20]
000000000046346c	add	x29, sp, #0x20
0000000000463470	mov	x20, x1
0000000000463474	mov	x19, x0
0000000000463478	ldr	x0, [x0, #0x8]
000000000046347c	cbz	x0, 0x46348c
0000000000463480	ldr	x8, [x0]
0000000000463484	ldr	x8, [x8, #0x8]
0000000000463488	blr	x8
000000000046348c	mov	w0, #0x98
0000000000463490	bl	0x889298 ; symbol stub for: __Znwm
0000000000463494	mov	x21, x0
0000000000463498	mov	x1, x20
000000000046349c	bl	__ZN8CXmlNodeC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004634a0	str	x21, [x19, #0x8]
00000000004634a4	mov	x0, x21
00000000004634a8	ldp	x29, x30, [sp, #0x20]
00000000004634ac	ldp	x20, x19, [sp, #0x10]
00000000004634b0	ldp	x22, x21, [sp], #0x30
00000000004634b4	ret
00000000004634b8	mov	x19, x0
00000000004634bc	mov	x0, x21
00000000004634c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004634c4	mov	x0, x19
00000000004634c8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CXmlDoc::GetNthNonComm(int) const`

- **符号原名**：`__ZNK7CXmlDoc13GetNthNonCommEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000004643d4	tbnz	w1, #0x1f, 0x46441c
00000000004643d8	ldp	x9, x10, [x0, #0x40]
00000000004643dc	sub	x10, x10, x9
00000000004643e0	lsr	x10, x10, #3
00000000004643e4	mov	w11, #0xaaab
00000000004643e8	movk	w11, #0xaaaa, lsl #16
00000000004643ec	mul	w10, w10, w11
00000000004643f0	cmp	w10, w1
00000000004643f4	b.le	0x46441c
00000000004643f8	mov	w10, #0x18
00000000004643fc	umaddl	x9, w1, w10, x9
0000000000464400	ldrsb	w10, [x9, #0x17]
0000000000464404	tbnz	w10, #0x1f, 0x46442c
0000000000464408	ldr	q0, [x9]
000000000046440c	ldr	x9, [x9, #0x10]
0000000000464410	str	x9, [x8, #0x10]
0000000000464414	str	q0, [x8]
0000000000464418	ret
000000000046441c	adrp	x1, 1201 ; 0x915000
0000000000464420	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000464424	mov	x0, x8
0000000000464428	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000046442c	ldp	x1, x2, [x9]
0000000000464430	mov	x0, x8
0000000000464434	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `CXmlDoc::GetNthComment(int) const`

- **符号原名**：`__ZNK7CXmlDoc13GetNthCommentEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
0000000000464438	tbnz	w1, #0x1f, 0x464480
000000000046443c	ldp	x9, x10, [x0, #0x28]
0000000000464440	sub	x10, x10, x9
0000000000464444	lsr	x10, x10, #3
0000000000464448	mov	w11, #0xaaab
000000000046444c	movk	w11, #0xaaaa, lsl #16
0000000000464450	mul	w10, w10, w11
0000000000464454	cmp	w10, w1
0000000000464458	b.le	0x464480
000000000046445c	mov	w10, #0x18
0000000000464460	umaddl	x9, w1, w10, x9
0000000000464464	ldrsb	w10, [x9, #0x17]
0000000000464468	tbnz	w10, #0x1f, 0x464490
000000000046446c	ldr	q0, [x9]
0000000000464470	ldr	x9, [x9, #0x10]
0000000000464474	str	x9, [x8, #0x10]
0000000000464478	str	q0, [x8]
000000000046447c	ret
0000000000464480	adrp	x1, 1201 ; 0x915000
0000000000464484	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000464488	mov	x0, x8
000000000046448c	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000464490	ldp	x1, x2, [x9]
0000000000464494	mov	x0, x8
0000000000464498	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `CXmlDoc::Clear()`

- **符号原名**：`__ZN7CXmlDoc5ClearEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
0000000000463f04	stp	x20, x19, [sp, #-0x20]!
0000000000463f08	stp	x29, x30, [sp, #0x10]
0000000000463f0c	add	x29, sp, #0x10
0000000000463f10	mov	x19, x0
0000000000463f14	ldr	x0, [x0, #0x8]
0000000000463f18	cbz	x0, 0x463f28
0000000000463f1c	ldr	x8, [x0]
0000000000463f20	ldr	x8, [x8, #0x8]
0000000000463f24	blr	x8
0000000000463f28	ldr	x1, [x19, #0x18]!
0000000000463f2c	stur	xzr, [x19, #-0x10]
0000000000463f30	sub	x0, x19, #0x8
0000000000463f34	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000463f38	stp	x19, xzr, [x19, #-0x8]
0000000000463f3c	str	xzr, [x19, #0x8]
0000000000463f40	add	x0, x19, #0x10
0000000000463f44	ldp	x29, x30, [sp, #0x10]
0000000000463f48	ldp	x20, x19, [sp], #0x20
0000000000463f4c	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE7__clearB8ue170006Ev
```

### `CXmlDoc::AddNonComm(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN7CXmlDoc10AddNonCommERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000463b48	mov	x8, x0
0000000000463b4c	add	x0, x0, #0x40
0000000000463b50	ldp	x9, x8, [x8, #0x48]
0000000000463b54	cmp	x9, x8
0000000000463b58	b.eq	0x463b60
0000000000463b5c	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE22__construct_one_at_endB8ue170006IJRKS6_EEEvDpOT_
0000000000463b60	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
```

### `CXmlDoc::AddComment(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN7CXmlDoc10AddCommentERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000463b80	mov	x8, x0
0000000000463b84	add	x0, x0, #0x28
0000000000463b88	ldp	x9, x8, [x8, #0x30]
0000000000463b8c	cmp	x9, x8
0000000000463b90	b.eq	0x463b98
0000000000463b94	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE22__construct_one_at_endB8ue170006IJRKS6_EEEvDpOT_
0000000000463b98	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
```

### `CXmlDoc::~CXmlDoc()`

- **符号原名**：`__ZN7CXmlDocD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006340ec	stp	x29, x30, [sp, #-0x10]!
00000000006340f0	mov	x29, sp
00000000006340f4	bl	__ZN7CXmlDocD2Ev
00000000006340f8	ldp	x29, x30, [sp], #0x10
00000000006340fc	b	0x889280 ; symbol stub for: __ZdlPv
```

