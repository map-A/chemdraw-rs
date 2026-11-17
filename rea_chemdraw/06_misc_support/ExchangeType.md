# 类反汇编规范：`ExchangeType`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：22

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ExchangeType::ExchangeType(int)` | 11 | Medium |
| `ExchangeType::ExchangeType(int)` | 11 | Medium |
| `ExchangeType::~ExchangeType()` | 50 | Complex |
| `ExchangeType::~ExchangeType()` | 1 | Trivial/Inline |
| `ExchangeType::NewAtom()` | 67 | Complex |
| `ExchangeType::DeleteLastAtom()` | 12 | Medium |
| `ExchangeType::NewBond()` | 64 | Complex |
| `ExchangeType::DeleteLastBond()` | 7 | Medium |
| `ExchangeType::FindBond(int, int, bool&)` | 25 | Medium |
| `ExchangeType::MakeCanonical()` | 17 | Medium |
| `ExchangeType::RenumberIndices()` | 27 | Medium |
| `ExchangeType::PrepareNeighborArrays()` | 164 | Complex |
| `ExchangeType::FillAtomicNumbers()` | 31 | Medium |
| `ExchangeType::FindRingAtoms()` | 116 | Complex |
| `ExchangeType::CalcSortWeight()` | 93 | Complex |
| `ExchangeType::SortByWeight()` | 29 | Medium |
| `ExchangeType::FindIndex(int)` | 24 | Medium |
| `ExchangeType::VisitNeighbor(int, int, int&, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<int, std::__1::allocator<int>>&)` | 116 | Complex |
| `ExchangeType::CalcSortWeightRecursive(int, int, int, int, SortWeight*, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<int, std::__1::allocator<int>>&)` | 110 | Complex |
| `ExchangeType::PrintWeight(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)` | 54 | Complex |
| `ExchangeType::ToString()` | 65 | Complex |
| `ExchangeType::PrintOutExchange()` | 278 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ExchangeType::PrintOutExchange()`

- **符号原名**：`__ZN12ExchangeType16PrintOutExchangeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：278 行

```asm
000000000037be20	sub	sp, sp, #0x70
000000000037be24	stp	x28, x27, [sp, #0x10]
000000000037be28	stp	x26, x25, [sp, #0x20]
000000000037be2c	stp	x24, x23, [sp, #0x30]
000000000037be30	stp	x22, x21, [sp, #0x40]
000000000037be34	stp	x20, x19, [sp, #0x50]
000000000037be38	stp	x29, x30, [sp, #0x60]
000000000037be3c	add	x29, sp, #0x60
000000000037be40	mov	x19, x0
000000000037be44	adrp	x0, 691 ; 0x62e000
000000000037be48	add	x0, x0, #0x8ed ; literal pool for: "temp\\iotest.txt"
000000000037be4c	adrp	x1, 667 ; 0x616000
000000000037be50	add	x1, x1, #0x76a ; literal pool for: "w"
000000000037be54	bl	0x575d10 ; symbol stub for: _fopen
000000000037be58	cbz	x0, 0x37c254
000000000037be5c	mov	x20, x0
000000000037be60	ldr	w8, [x19, #0x20]
000000000037be64	str	x8, [sp]
000000000037be68	adrp	x1, 691 ; 0x62e000
000000000037be6c	add	x1, x1, #0x8fd ; literal pool for: "exchange->nucleus =  %i\n"
000000000037be70	bl	0x575d1c ; symbol stub for: _fprintf
000000000037be74	ldr	w8, [x19, #0x24]
000000000037be78	str	x8, [sp]
000000000037be7c	adrp	x1, 691 ; 0x62e000
000000000037be80	add	x1, x1, #0x916 ; literal pool for: "exchange->keepData =  %i\n"
000000000037be84	mov	x0, x20
000000000037be88	bl	0x575d1c ; symbol stub for: _fprintf
000000000037be8c	ldp	x9, x8, [x19, #0x28]
000000000037be90	sub	x8, x8, x9
000000000037be94	lsr	x8, x8, #3
000000000037be98	str	x8, [sp]
000000000037be9c	adrp	x1, 691 ; 0x62e000
000000000037bea0	add	x1, x1, #0x930 ; literal pool for: "exchange->nAtoms =  %i\n"
000000000037bea4	mov	x0, x20
000000000037bea8	bl	0x575d1c ; symbol stub for: _fprintf
000000000037beac	ldp	x9, x8, [x19, #0x40]
000000000037beb0	sub	x8, x8, x9
000000000037beb4	lsr	x8, x8, #3
000000000037beb8	str	x8, [sp]
000000000037bebc	adrp	x1, 691 ; 0x62e000
000000000037bec0	add	x1, x1, #0x948 ; literal pool for: "exchange->nBonds =  %i\n"
000000000037bec4	mov	x0, x20
000000000037bec8	bl	0x575d1c ; symbol stub for: _fprintf
000000000037becc	ldr	w8, [x19, #0x58]
000000000037bed0	str	x8, [sp]
000000000037bed4	adrp	x1, 691 ; 0x62e000
000000000037bed8	add	x1, x1, #0x960 ; literal pool for: "exchange->status =  %i\n"
000000000037bedc	mov	x0, x20
000000000037bee0	bl	0x575d1c ; symbol stub for: _fprintf
000000000037bee4	add	x8, x19, #0x60
000000000037bee8	ldrsb	w9, [x19, #0x77]
000000000037beec	tbz	w9, #0x1f, 0x37bef4
000000000037bef0	ldr	x8, [x8]
000000000037bef4	str	x8, [sp]
000000000037bef8	adrp	x1, 691 ; 0x62e000
000000000037befc	add	x1, x1, #0x978 ; literal pool for: "exchange->errMssg =  %s\n"
000000000037bf00	mov	x0, x20
000000000037bf04	bl	0x575d1c ; symbol stub for: _fprintf
000000000037bf08	ldr	w8, [x19, #0x58]
000000000037bf0c	tbnz	w8, #0x1f, 0x37c244
000000000037bf10	ldp	x8, x9, [x19, #0x28]
000000000037bf14	sub	x9, x9, x8
000000000037bf18	lsr	x9, x9, #3
000000000037bf1c	cmp	w9, #0x1
000000000037bf20	b.lt	0x37c148
000000000037bf24	mov	x22, #0x0
000000000037bf28	adrp	x25, 691 ; 0x62e000
000000000037bf2c	add	x25, x25, #0xabf ; literal pool for: "exchange->a[i].coupl[].partner ="
000000000037bf30	adrp	x26, 691 ; 0x62e000
000000000037bf34	add	x26, x26, #0xae0 ; literal pool for: "%d "
000000000037bf38	adrp	x27, 691 ; 0x62e000
000000000037bf3c	add	x27, x27, #0xae4 ; literal pool for: "\nexchange->a[i].coupl[].constant ="
000000000037bf40	adrp	x28, 691 ; 0x62e000
000000000037bf44	add	x28, x28, #0xb07 ; literal pool for: "%6.1f "
000000000037bf48	adrp	x21, 691 ; 0x62e000
000000000037bf4c	add	x21, x21, #0xb0e ; literal pool for: "exchange->a[i].protocol =  %s\n"
000000000037bf50	ldr	x23, [x8, x22, lsl #3]
000000000037bf54	str	x22, [sp]
000000000037bf58	mov	x0, x20
000000000037bf5c	adrp	x1, 691 ; 0x62e000
000000000037bf60	add	x1, x1, #0x991 ; literal pool for: "i =  %i\n"
000000000037bf64	bl	0x575d1c ; symbol stub for: _fprintf
000000000037bf68	ldr	w8, [x23]
000000000037bf6c	str	x8, [sp]
000000000037bf70	mov	x0, x20
000000000037bf74	adrp	x1, 691 ; 0x62e000
000000000037bf78	add	x1, x1, #0x99a ; literal pool for: "exchange->a[i].id =  %i\n"
000000000037bf7c	bl	0x575d1c ; symbol stub for: _fprintf
000000000037bf80	add	x8, x23, #0x8
000000000037bf84	ldrsb	w9, [x23, #0x1f]
000000000037bf88	tbz	w9, #0x1f, 0x37bf90
000000000037bf8c	ldr	x8, [x8]
000000000037bf90	str	x8, [sp]
000000000037bf94	mov	x0, x20
000000000037bf98	adrp	x1, 691 ; 0x62e000
000000000037bf9c	add	x1, x1, #0x9b3 ; literal pool for: "exchange->a[i].s =  %s\n"
000000000037bfa0	bl	0x575d1c ; symbol stub for: _fprintf
000000000037bfa4	ldr	d0, [x23, #0x20]
000000000037bfa8	str	d0, [sp]
000000000037bfac	mov	x0, x20
000000000037bfb0	adrp	x1, 691 ; 0x62e000
000000000037bfb4	add	x1, x1, #0x9cb ; literal pool for: "exchange->a[i].x =  %f\n"
000000000037bfb8	bl	0x575d1c ; symbol stub for: _fprintf
000000000037bfbc	ldr	d0, [x23, #0x28]
000000000037bfc0	str	d0, [sp]
000000000037bfc4	mov	x0, x20
000000000037bfc8	adrp	x1, 691 ; 0x62e000
000000000037bfcc	add	x1, x1, #0x9e3 ; literal pool for: "exchange->a[i].y =  %f\n"
000000000037bfd0	bl	0x575d1c ; symbol stub for: _fprintf
000000000037bfd4	ldr	d0, [x23, #0x30]
000000000037bfd8	str	d0, [sp]
000000000037bfdc	mov	x0, x20
000000000037bfe0	adrp	x1, 691 ; 0x62e000
000000000037bfe4	add	x1, x1, #0x9fb ; literal pool for: "exchange->a[i].z =  %f\n"
000000000037bfe8	bl	0x575d1c ; symbol stub for: _fprintf
000000000037bfec	ldr	w8, [x23, #0x58]
000000000037bff0	str	x8, [sp]
000000000037bff4	mov	x0, x20
000000000037bff8	adrp	x1, 691 ; 0x62e000
000000000037bffc	add	x1, x1, #0xa13 ; literal pool for: "exchange->a[i].valence =  %i\n"
000000000037c000	bl	0x575d1c ; symbol stub for: _fprintf
000000000037c004	ldr	w8, [x23, #0x5c]
000000000037c008	str	x8, [sp]
000000000037c00c	mov	x0, x20
000000000037c010	adrp	x1, 690 ; 0x62e000
000000000037c014	add	x1, x1, #0xa31 ; literal pool for: "exchange->a[i].charge =  %i\n"
000000000037c018	bl	0x575d1c ; symbol stub for: _fprintf
000000000037c01c	ldr	d0, [x23, #0x68]
000000000037c020	str	d0, [sp]
000000000037c024	mov	x0, x20
000000000037c028	adrp	x1, 690 ; 0x62e000
000000000037c02c	add	x1, x1, #0xa4e ; literal pool for: "exchange->a[i].shift =  %f\n"
000000000037c030	bl	0x575d1c ; symbol stub for: _fprintf
000000000037c034	ldr	w8, [x23, #0x70]
000000000037c038	str	x8, [sp]
000000000037c03c	mov	x0, x20
000000000037c040	adrp	x1, 690 ; 0x62e000
000000000037c044	add	x1, x1, #0xa6a ; literal pool for: "exchange->a[i].quality =  %i\n"
000000000037c048	bl	0x575d1c ; symbol stub for: _fprintf
000000000037c04c	ldr	w8, [x23, #0x7c]
000000000037c050	str	x8, [sp]
000000000037c054	mov	x0, x20
000000000037c058	adrp	x1, 690 ; 0x62e000
000000000037c05c	add	x1, x1, #0xa88 ; literal pool for: "exchange->a[i].nH =  %i\n"
000000000037c060	bl	0x575d1c ; symbol stub for: _fprintf
000000000037c064	ldr	w8, [x23, #0x78]
000000000037c068	str	x8, [sp]
000000000037c06c	mov	x0, x20
000000000037c070	adrp	x1, 690 ; 0x62e000
000000000037c074	add	x1, x1, #0xaa1 ; literal pool for: "exchange->a[i].nNuclei =  %i\n"
000000000037c078	bl	0x575d1c ; symbol stub for: _fprintf
000000000037c07c	mov	x0, x25
000000000037c080	mov	w1, #0x20
000000000037c084	mov	w2, #0x1
000000000037c088	mov	x3, x20
000000000037c08c	bl	0x575db8 ; symbol stub for: _fwrite
000000000037c090	mov	x24, #0x0
000000000037c094	ldr	x8, [x23, #0xc8]
000000000037c098	ldr	w8, [x8, x24]
000000000037c09c	tbnz	w8, #0x1f, 0x37c0bc
000000000037c0a0	str	x8, [sp]
000000000037c0a4	mov	x0, x20
000000000037c0a8	mov	x1, x26
000000000037c0ac	bl	0x575d1c ; symbol stub for: _fprintf
000000000037c0b0	add	x24, x24, #0x28
000000000037c0b4	cmp	x24, #0x3e8
000000000037c0b8	b.ne	0x37c094
000000000037c0bc	mov	x0, x27
000000000037c0c0	mov	w1, #0x22
000000000037c0c4	mov	w2, #0x1
000000000037c0c8	mov	x3, x20
000000000037c0cc	bl	0x575db8 ; symbol stub for: _fwrite
000000000037c0d0	mov	x24, #0x0
000000000037c0d4	ldr	x8, [x23, #0xc8]
000000000037c0d8	ldr	w9, [x8, x24]
000000000037c0dc	tbnz	w9, #0x1f, 0x37c104
000000000037c0e0	add	x8, x8, x24
000000000037c0e4	ldr	d0, [x8, #0x20]
000000000037c0e8	str	d0, [sp]
000000000037c0ec	mov	x0, x20
000000000037c0f0	mov	x1, x28
000000000037c0f4	bl	0x575d1c ; symbol stub for: _fprintf
000000000037c0f8	add	x24, x24, #0x28
000000000037c0fc	cmp	x24, #0x3e8
000000000037c100	b.ne	0x37c0d4
000000000037c104	mov	w0, #0xa
000000000037c108	mov	x1, x20
000000000037c10c	bl	0x575d28 ; symbol stub for: _fputc
000000000037c110	add	x8, x23, #0x98
000000000037c114	ldrsb	w9, [x23, #0xaf]
000000000037c118	tbz	w9, #0x1f, 0x37c120
000000000037c11c	ldr	x8, [x8]
000000000037c120	str	x8, [sp]
000000000037c124	mov	x0, x20
000000000037c128	mov	x1, x21
000000000037c12c	bl	0x575d1c ; symbol stub for: _fprintf
000000000037c130	add	x22, x22, #0x1
000000000037c134	ldp	x8, x9, [x19, #0x28]
000000000037c138	sub	x9, x9, x8
000000000037c13c	lsr	x9, x9, #3
000000000037c140	cmp	x22, w9, sxtw
000000000037c144	b.lt	0x37bf50
000000000037c148	mov	w0, #0xa
000000000037c14c	mov	x1, x20
000000000037c150	bl	0x575d28 ; symbol stub for: _fputc
000000000037c154	ldp	x8, x9, [x19, #0x40]
000000000037c158	sub	x9, x9, x8
000000000037c15c	lsr	x9, x9, #3
000000000037c160	cmp	w9, #0x1
000000000037c164	b.lt	0x37c244
000000000037c168	mov	x28, #0x0
000000000037c16c	adrp	x22, 690 ; 0x62e000
000000000037c170	add	x22, x22, #0xb2d ; literal pool for: "exchange->b[i].id1 =  %i\n"
000000000037c174	adrp	x23, 690 ; 0x62e000
000000000037c178	add	x23, x23, #0xb47 ; literal pool for: "exchange->b[i].id2 =  %i\n"
000000000037c17c	adrp	x24, 690 ; 0x62e000
000000000037c180	add	x24, x24, #0xb61 ; literal pool for: "exchange->b[i].atom1 =  %i\n"
000000000037c184	adrp	x25, 690 ; 0x62e000
000000000037c188	add	x25, x25, #0xb7d ; literal pool for: "exchange->b[i].atom2 =  %i\n"
000000000037c18c	adrp	x26, 690 ; 0x62e000
000000000037c190	add	x26, x26, #0xb99 ; literal pool for: "exchange->b[i].type =  %i\n"
000000000037c194	adrp	x27, 690 ; 0x62e000
000000000037c198	add	x27, x27, #0xbb4 ; literal pool for: "exchange->b[i].draw =  %i\n"
000000000037c19c	ldr	x21, [x8, x28, lsl #3]
000000000037c1a0	str	x28, [sp]
000000000037c1a4	mov	x0, x20
000000000037c1a8	adrp	x1, 690 ; 0x62e000
000000000037c1ac	add	x1, x1, #0x991 ; literal pool for: "i =  %i\n"
000000000037c1b0	bl	0x575d1c ; symbol stub for: _fprintf
000000000037c1b4	ldr	w8, [x21, #0x10]
000000000037c1b8	str	x8, [sp]
000000000037c1bc	mov	x0, x20
000000000037c1c0	mov	x1, x22
000000000037c1c4	bl	0x575d1c ; symbol stub for: _fprintf
000000000037c1c8	ldr	w8, [x21, #0x14]
000000000037c1cc	str	x8, [sp]
000000000037c1d0	mov	x0, x20
000000000037c1d4	mov	x1, x23
000000000037c1d8	bl	0x575d1c ; symbol stub for: _fprintf
000000000037c1dc	ldr	w8, [x21]
000000000037c1e0	str	x8, [sp]
000000000037c1e4	mov	x0, x20
000000000037c1e8	mov	x1, x24
000000000037c1ec	bl	0x575d1c ; symbol stub for: _fprintf
000000000037c1f0	ldr	w8, [x21, #0x4]
000000000037c1f4	str	x8, [sp]
000000000037c1f8	mov	x0, x20
000000000037c1fc	mov	x1, x25
000000000037c200	bl	0x575d1c ; symbol stub for: _fprintf
000000000037c204	ldr	w8, [x21, #0x8]
; ... (truncated 28 instructions)
```

### `ExchangeType::PrepareNeighborArrays()`

- **符号原名**：`__ZN12ExchangeType21PrepareNeighborArraysEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：164 行

```asm
000000000037b144	sub	sp, sp, #0x60
000000000037b148	stp	x26, x25, [sp, #0x10]
000000000037b14c	stp	x24, x23, [sp, #0x20]
000000000037b150	stp	x22, x21, [sp, #0x30]
000000000037b154	stp	x20, x19, [sp, #0x40]
000000000037b158	stp	x29, x30, [sp, #0x50]
000000000037b15c	add	x29, sp, #0x50
000000000037b160	ldp	x8, x9, [x0, #0x28]
000000000037b164	sub	x11, x9, x8
000000000037b168	lsr	x10, x11, #3
000000000037b16c	cmp	w10, #0x1
000000000037b170	b.lt	0x37b3b0
000000000037b174	mov	x19, x0
000000000037b178	mov	x10, #0x0
000000000037b17c	ubfx	x11, x11, #3, #32
000000000037b180	lsl	x11, x11, #3
000000000037b184	ldr	x12, [x8, x10]
000000000037b188	ldr	x13, [x12, #0x40]
000000000037b18c	str	x13, [x12, #0x48]
000000000037b190	add	x10, x10, #0x8
000000000037b194	cmp	x11, x10
000000000037b198	b.ne	0x37b184
000000000037b19c	mov	x20, #0x0
000000000037b1a0	ldp	x10, x11, [x19, #0x40]
000000000037b1a4	mov	x21, #0x7ffffffffffffffc
000000000037b1a8	mov	x22, #0x3fffffffffffffff
000000000037b1ac	sub	x12, x11, x10
000000000037b1b0	lsr	x12, x12, #3
000000000037b1b4	cmp	w12, #0x1
000000000037b1b8	b.lt	0x37b348
000000000037b1bc	mov	x23, #0x0
000000000037b1c0	ldr	x24, [x10, x23, lsl #3]
000000000037b1c4	ldr	w11, [x24]
000000000037b1c8	cmp	x20, x11
000000000037b1cc	b.ne	0x37b1f8
000000000037b1d0	ldr	x8, [x19, #0x28]
000000000037b1d4	ldr	x25, [x8, x20, lsl #3]
000000000037b1d8	ldr	x10, [x25, #0x48]
000000000037b1dc	mov	x8, x25
000000000037b1e0	ldr	x9, [x8, #0x50]!
000000000037b1e4	cmp	x10, x9
000000000037b1e8	b.eq	0x37b22c
000000000037b1ec	ldr	w8, [x24, #0x4]
000000000037b1f0	str	w8, [x10], #0x4
000000000037b1f4	b	0x37b224
000000000037b1f8	ldr	w8, [x24, #0x4]
000000000037b1fc	cmp	x20, x8
000000000037b200	b.ne	0x37b32c
000000000037b204	ldr	x8, [x19, #0x28]
000000000037b208	ldr	x25, [x8, x20, lsl #3]
000000000037b20c	ldr	x10, [x25, #0x48]
000000000037b210	mov	x8, x25
000000000037b214	ldr	x9, [x8, #0x50]!
000000000037b218	cmp	x10, x9
000000000037b21c	b.eq	0x37b274
000000000037b220	str	w11, [x10], #0x4
000000000037b224	str	x10, [x25, #0x48]
000000000037b228	b	0x37b32c
000000000037b22c	add	x9, x25, #0x40
000000000037b230	ldr	x0, [x9]
000000000037b234	sub	x11, x10, x0
000000000037b238	asr	x26, x11, #2
000000000037b23c	add	x12, x26, #0x1
000000000037b240	lsr	x13, x12, #62
000000000037b244	cbnz	x13, 0x37b3cc
000000000037b248	asr	x9, x11, #1
000000000037b24c	cmp	x9, x12
000000000037b250	csel	x9, x9, x12, hi
000000000037b254	cmp	x11, x21
000000000037b258	csel	x1, x9, x22, lo
000000000037b25c	cbz	x1, 0x37b2c0
000000000037b260	mov	x0, x8
000000000037b264	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000037b268	mov	x8, x0
000000000037b26c	ldp	x0, x10, [x25, #0x40]
000000000037b270	b	0x37b2c4
000000000037b274	add	x9, x25, #0x40
000000000037b278	ldr	x0, [x9]
000000000037b27c	sub	x12, x10, x0
000000000037b280	asr	x26, x12, #2
000000000037b284	add	x13, x26, #0x1
000000000037b288	lsr	x14, x13, #62
000000000037b28c	cbnz	x14, 0x37b3cc
000000000037b290	asr	x9, x12, #1
000000000037b294	cmp	x9, x13
000000000037b298	csel	x9, x9, x13, hi
000000000037b29c	cmp	x12, x21
000000000037b2a0	csel	x1, x9, x22, lo
000000000037b2a4	cbz	x1, 0x37b2f4
000000000037b2a8	mov	x0, x8
000000000037b2ac	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000037b2b0	mov	x8, x0
000000000037b2b4	ldp	x0, x10, [x25, #0x40]
000000000037b2b8	ldr	w11, [x24]
000000000037b2bc	b	0x37b2f8
000000000037b2c0	mov	x8, #0x0
000000000037b2c4	add	x9, x8, x26, lsl #2
000000000037b2c8	ldr	w12, [x24, #0x4]
000000000037b2cc	mov	x11, x9
000000000037b2d0	str	w12, [x11], #0x4
000000000037b2d4	cmp	x10, x0
000000000037b2d8	b.eq	0x37b2e8
000000000037b2dc	ldr	w12, [x10, #-0x4]!
000000000037b2e0	str	w12, [x9, #-0x4]!
000000000037b2e4	b	0x37b2d4
000000000037b2e8	add	x8, x8, x1, lsl #2
000000000037b2ec	stp	x9, x11, [x25, #0x40]
000000000037b2f0	b	0x37b320
000000000037b2f4	mov	x8, #0x0
000000000037b2f8	add	x9, x8, x26, lsl #2
000000000037b2fc	mov	x12, x9
000000000037b300	str	w11, [x12], #0x4
000000000037b304	cmp	x10, x0
000000000037b308	b.eq	0x37b318
000000000037b30c	ldr	w11, [x10, #-0x4]!
000000000037b310	str	w11, [x9, #-0x4]!
000000000037b314	b	0x37b304
000000000037b318	add	x8, x8, x1, lsl #2
000000000037b31c	stp	x9, x12, [x25, #0x40]
000000000037b320	str	x8, [x25, #0x50]
000000000037b324	cbz	x0, 0x37b32c
000000000037b328	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037b32c	add	x23, x23, #0x1
000000000037b330	ldp	x10, x11, [x19, #0x40]
000000000037b334	sub	x8, x11, x10
000000000037b338	lsr	x8, x8, #3
000000000037b33c	cmp	x23, w8, sxtw
000000000037b340	b.lt	0x37b1c0
000000000037b344	ldp	x8, x9, [x19, #0x28]
000000000037b348	add	x20, x20, #0x1
000000000037b34c	sub	x12, x9, x8
000000000037b350	lsr	x12, x12, #3
000000000037b354	cmp	x20, w12, sxtw
000000000037b358	b.lt	0x37b1ac
000000000037b35c	cmp	w12, #0x1
000000000037b360	b.lt	0x37b3b0
000000000037b364	mov	x20, #0x0
000000000037b368	mov	w21, #0x7e
000000000037b36c	ldr	x8, [x8, x20, lsl #3]
000000000037b370	ldp	x0, x1, [x8, #0x40]
000000000037b374	subs	x8, x1, x0
000000000037b378	asr	x8, x8, #2
000000000037b37c	clz	x8, x8
000000000037b380	sub	x8, x21, x8, lsl #1
000000000037b384	cmp	x1, x0
000000000037b388	csel	x3, xzr, x8, eq
000000000037b38c	add	x2, sp, #0x8
000000000037b390	mov	w4, #0x1
000000000037b394	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER12SortNeighborIiEPiLb0EEEvT1_S6_T0_NS_15iterator_traitsIS6_E15difference_typeEb
000000000037b398	add	x20, x20, #0x1
000000000037b39c	ldp	x8, x9, [x19, #0x28]
000000000037b3a0	sub	x9, x9, x8
000000000037b3a4	lsr	x9, x9, #3
000000000037b3a8	cmp	x20, w9, sxtw
000000000037b3ac	b.lt	0x37b36c
000000000037b3b0	ldp	x29, x30, [sp, #0x50]
000000000037b3b4	ldp	x20, x19, [sp, #0x40]
000000000037b3b8	ldp	x22, x21, [sp, #0x30]
000000000037b3bc	ldp	x24, x23, [sp, #0x20]
000000000037b3c0	ldp	x26, x25, [sp, #0x10]
000000000037b3c4	add	sp, sp, #0x60
000000000037b3c8	ret
000000000037b3cc	mov	x0, x9
000000000037b3d0	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
```

### `ExchangeType::FindRingAtoms()`

- **符号原名**：`__ZN12ExchangeType13FindRingAtomsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：116 行

```asm
000000000037b450	sub	sp, sp, #0x80
000000000037b454	stp	x22, x21, [sp, #0x50]
000000000037b458	stp	x20, x19, [sp, #0x60]
000000000037b45c	stp	x29, x30, [sp, #0x70]
000000000037b460	add	x29, sp, #0x70
000000000037b464	mov	x19, x0
000000000037b468	adrp	x8, 854 ; 0x6d1000
000000000037b46c	str	xzr, [x8, #0xc0]
000000000037b470	ldp	x9, x8, [x0, #0x28]
000000000037b474	sub	x8, x8, x9
000000000037b478	sbfx	x1, x8, #3, #32
000000000037b47c	str	wzr, [sp, #0x20]
000000000037b480	add	x0, sp, #0x38
000000000037b484	add	x2, sp, #0x20
000000000037b488	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
000000000037b48c	ldp	x9, x8, [x19, #0x28]
000000000037b490	sub	x10, x8, x9
000000000037b494	lsr	x11, x10, #3
000000000037b498	cmp	w11, #0x1
000000000037b49c	b.lt	0x37b528
000000000037b4a0	mov	x20, #0x0
000000000037b4a4	ldr	x11, [sp, #0x38]
000000000037b4a8	ldr	w11, [x11, x20, lsl #2]
000000000037b4ac	cbnz	w11, 0x37b514
000000000037b4b0	stp	xzr, xzr, [sp, #0x20]
000000000037b4b4	str	xzr, [sp, #0x30]
000000000037b4b8	sbfx	x1, x10, #3, #32
000000000037b4bc	str	wzr, [sp, #0x4]
000000000037b4c0	add	x0, sp, #0x8
000000000037b4c4	add	x2, sp, #0x4
000000000037b4c8	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
000000000037b4cc	str	wzr, [sp, #0x4]
000000000037b4d0	add	x3, sp, #0x4
000000000037b4d4	add	x4, sp, #0x20
000000000037b4d8	add	x5, sp, #0x8
000000000037b4dc	add	x6, sp, #0x38
000000000037b4e0	mov	x0, x19
000000000037b4e4	mov	x1, x20
000000000037b4e8	mov	w2, #-0x1
000000000037b4ec	bl	__ZN12ExchangeType13VisitNeighborEiiRiRNSt3__16vectorIiNS1_9allocatorIiEEEES6_S6_
000000000037b4f0	ldr	x0, [sp, #0x8]
000000000037b4f4	cbz	x0, 0x37b500
000000000037b4f8	str	x0, [sp, #0x10]
000000000037b4fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037b500	ldr	x0, [sp, #0x20]
000000000037b504	cbz	x0, 0x37b510
000000000037b508	str	x0, [sp, #0x28]
000000000037b50c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037b510	ldp	x9, x8, [x19, #0x28]
000000000037b514	add	x20, x20, #0x1
000000000037b518	sub	x10, x8, x9
000000000037b51c	lsr	x11, x10, #3
000000000037b520	cmp	x20, w11, sxtw
000000000037b524	b.lt	0x37b4a4
000000000037b528	ldp	x0, x1, [x19, #0x8]
000000000037b52c	subs	x8, x1, x0
000000000037b530	asr	x8, x8, #3
000000000037b534	clz	x8, x8
000000000037b538	mov	w9, #0x7e
000000000037b53c	sub	x8, x9, x8, lsl #1
000000000037b540	cmp	x1, x0
000000000037b544	csel	x3, xzr, x8, eq
000000000037b548	add	x2, sp, #0x20
000000000037b54c	mov	w4, #0x1
000000000037b550	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER9CompareToIPN12CycleManager8MolCycleEEPS5_Lb0EEEvT1_S9_T0_NS_15iterator_traitsIS9_E15difference_typeEb
000000000037b554	ldp	x21, x8, [x19, #0x28]
000000000037b558	sub	x8, x8, x21
000000000037b55c	lsr	x9, x8, #3
000000000037b560	cmp	w9, #0x1
000000000037b564	b.lt	0x37b5b0
000000000037b568	mov	x20, #0x0
000000000037b56c	ubfx	x22, x8, #3, #32
000000000037b570	mov	x0, x19
000000000037b574	mov	x1, x20
000000000037b578	bl	__ZNK12CycleManager17FindSmallestCycleEi
000000000037b57c	tbnz	w0, #0x1f, 0x37b598
000000000037b580	ldr	x8, [x19, #0x8]
000000000037b584	ldr	x8, [x8, w0, uxtw #3]
000000000037b588	ldp	x8, x9, [x8]
000000000037b58c	sub	x8, x9, x8
000000000037b590	lsr	x8, x8, #2
000000000037b594	b	0x37b59c
000000000037b598	mov	w8, #0x0
000000000037b59c	ldr	x9, [x21, x20, lsl #3]
000000000037b5a0	str	w8, [x9, #0xe0]
000000000037b5a4	add	x20, x20, #0x1
000000000037b5a8	cmp	x22, x20
000000000037b5ac	b.ne	0x37b570
000000000037b5b0	ldr	x0, [sp, #0x38]
000000000037b5b4	cbz	x0, 0x37b5c0
000000000037b5b8	str	x0, [sp, #0x40]
000000000037b5bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037b5c0	ldp	x29, x30, [sp, #0x70]
000000000037b5c4	ldp	x20, x19, [sp, #0x60]
000000000037b5c8	ldp	x22, x21, [sp, #0x50]
000000000037b5cc	add	sp, sp, #0x80
000000000037b5d0	ret
000000000037b5d4	mov	x19, x0
000000000037b5d8	b	0x37b608
000000000037b5dc	mov	x19, x0
000000000037b5e0	b	0x37b5f8
000000000037b5e4	mov	x19, x0
000000000037b5e8	ldr	x0, [sp, #0x8]
000000000037b5ec	cbz	x0, 0x37b5f8
000000000037b5f0	str	x0, [sp, #0x10]
000000000037b5f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037b5f8	ldr	x0, [sp, #0x20]
000000000037b5fc	cbz	x0, 0x37b608
000000000037b600	str	x0, [sp, #0x28]
000000000037b604	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037b608	ldr	x0, [sp, #0x38]
000000000037b60c	cbz	x0, 0x37b618
000000000037b610	str	x0, [sp, #0x40]
000000000037b614	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037b618	mov	x0, x19
000000000037b61c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ExchangeType::VisitNeighbor(int, int, int&, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<int, std::__1::allocator<int>>&)`

- **符号原名**：`__ZN12ExchangeType13VisitNeighborEiiRiRNSt3__16vectorIiNS1_9allocatorIiEEEES6_S6_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：116 行

```asm
000000000037b868	stp	x28, x27, [sp, #-0x60]!
000000000037b86c	stp	x26, x25, [sp, #0x10]
000000000037b870	stp	x24, x23, [sp, #0x20]
000000000037b874	stp	x22, x21, [sp, #0x30]
000000000037b878	stp	x20, x19, [sp, #0x40]
000000000037b87c	stp	x29, x30, [sp, #0x50]
000000000037b880	add	x29, sp, #0x50
000000000037b884	mov	x21, x6
000000000037b888	mov	x20, x5
000000000037b88c	mov	x19, x4
000000000037b890	mov	x22, x3
000000000037b894	mov	x23, x2
000000000037b898	mov	x24, x1
000000000037b89c	mov	x25, x0
000000000037b8a0	ldr	w8, [x3]
000000000037b8a4	add	w8, w8, #0x1
000000000037b8a8	str	w8, [x3]
000000000037b8ac	ldr	x8, [x6]
000000000037b8b0	mov	w9, #0x1
000000000037b8b4	str	w9, [x8, w1, sxtw #2]
000000000037b8b8	adrp	x8, 854 ; 0x6d1000
000000000037b8bc	ldr	x9, [x8, #0xc0]
000000000037b8c0	add	x9, x9, #0x1
000000000037b8c4	str	x9, [x8, #0xc0]
000000000037b8c8	mov	x8, x4
000000000037b8cc	ldr	x10, [x8, #0x10]!
000000000037b8d0	ldur	x9, [x8, #-0x8]
000000000037b8d4	cmp	x9, x10
000000000037b8d8	b.eq	0x37b8e8
000000000037b8dc	str	w24, [x9], #0x4
000000000037b8e0	str	x9, [x19, #0x8]
000000000037b8e4	b	0x37b96c
000000000037b8e8	ldr	x0, [x19]
000000000037b8ec	sub	x10, x9, x0
000000000037b8f0	asr	x26, x10, #2
000000000037b8f4	add	x11, x26, #0x1
000000000037b8f8	lsr	x12, x11, #62
000000000037b8fc	cbnz	x12, 0x37ba30
000000000037b900	asr	x12, x10, #1
000000000037b904	cmp	x12, x11
000000000037b908	csel	x11, x12, x11, hi
000000000037b90c	mov	x12, #0x7ffffffffffffffc
000000000037b910	mov	x13, #0x3fffffffffffffff
000000000037b914	cmp	x10, x12
000000000037b918	csel	x1, x11, x13, lo
000000000037b91c	cbz	x1, 0x37b934
000000000037b920	mov	x0, x8
000000000037b924	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000037b928	mov	x8, x0
000000000037b92c	ldp	x0, x9, [x19]
000000000037b930	b	0x37b938
000000000037b934	mov	x8, #0x0
000000000037b938	add	x10, x8, x26, lsl #2
000000000037b93c	add	x8, x8, x1, lsl #2
000000000037b940	mov	x11, x10
000000000037b944	str	w24, [x11], #0x4
000000000037b948	cmp	x9, x0
000000000037b94c	b.eq	0x37b95c
000000000037b950	ldr	w12, [x9, #-0x4]!
000000000037b954	str	w12, [x10, #-0x4]!
000000000037b958	b	0x37b948
000000000037b95c	stp	x10, x11, [x19]
000000000037b960	str	x8, [x19, #0x10]
000000000037b964	cbz	x0, 0x37b96c
000000000037b968	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037b96c	sxtw	x26, w24
000000000037b970	ldr	x8, [x20]
000000000037b974	mov	w9, #0x1
000000000037b978	str	w9, [x8, x26, lsl #2]
000000000037b97c	ldr	x9, [x25, #0x28]
000000000037b980	ldr	x9, [x9, x26, lsl #3]
000000000037b984	ldp	x9, x10, [x9, #0x40]
000000000037b988	sub	x9, x10, x9
000000000037b98c	lsr	x10, x9, #2
000000000037b990	cmp	w10, #0x1
000000000037b994	b.lt	0x37ba04
000000000037b998	mov	x27, #0x0
000000000037b99c	ubfx	x8, x9, #2, #32
000000000037b9a0	lsl	x28, x8, #2
000000000037b9a4	ldr	x8, [x25, #0x28]
000000000037b9a8	ldr	x8, [x8, x26, lsl #3]
000000000037b9ac	ldr	x8, [x8, #0x40]
000000000037b9b0	ldrsw	x1, [x8, x27]
000000000037b9b4	cmp	w1, w23
000000000037b9b8	b.eq	0x37b9f4
000000000037b9bc	ldr	x8, [x20]
000000000037b9c0	ldr	w8, [x8, x1, lsl #2]
000000000037b9c4	cbz	w8, 0x37b9d8
000000000037b9c8	mov	x0, x25
000000000037b9cc	mov	x2, x19
000000000037b9d0	bl	__ZN12CycleManager10StoreCycleEiRNSt3__16vectorIiNS0_9allocatorIiEEEE
000000000037b9d4	b	0x37b9f4
000000000037b9d8	mov	x0, x25
000000000037b9dc	mov	x2, x24
000000000037b9e0	mov	x3, x22
000000000037b9e4	mov	x4, x19
000000000037b9e8	mov	x5, x20
000000000037b9ec	mov	x6, x21
000000000037b9f0	bl	__ZN12ExchangeType13VisitNeighborEiiRiRNSt3__16vectorIiNS1_9allocatorIiEEEES6_S6_
000000000037b9f4	add	x27, x27, #0x4
000000000037b9f8	cmp	x28, x27
000000000037b9fc	b.ne	0x37b9a4
000000000037ba00	ldr	x8, [x20]
000000000037ba04	str	wzr, [x8, x26, lsl #2]
000000000037ba08	ldr	x8, [x19, #0x8]
000000000037ba0c	sub	x8, x8, #0x4
000000000037ba10	str	x8, [x19, #0x8]
000000000037ba14	ldp	x29, x30, [sp, #0x50]
000000000037ba18	ldp	x20, x19, [sp, #0x40]
000000000037ba1c	ldp	x22, x21, [sp, #0x30]
000000000037ba20	ldp	x24, x23, [sp, #0x20]
000000000037ba24	ldp	x26, x25, [sp, #0x10]
000000000037ba28	ldp	x28, x27, [sp], #0x60
000000000037ba2c	ret
000000000037ba30	mov	x0, x19
000000000037ba34	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
```

### `ExchangeType::CalcSortWeightRecursive(int, int, int, int, SortWeight*, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<int, std::__1::allocator<int>>&)`

- **符号原名**：`__ZN12ExchangeType23CalcSortWeightRecursiveEiiiiP10SortWeightRNSt3__16vectorIiNS2_9allocatorIiEEEES7_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：110 行

```asm
000000000037ba8c	sub	sp, sp, #0x80
000000000037ba90	stp	x28, x27, [sp, #0x20]
000000000037ba94	stp	x26, x25, [sp, #0x30]
000000000037ba98	stp	x24, x23, [sp, #0x40]
000000000037ba9c	stp	x22, x21, [sp, #0x50]
000000000037baa0	stp	x20, x19, [sp, #0x60]
000000000037baa4	stp	x29, x30, [sp, #0x70]
000000000037baa8	add	x29, sp, #0x70
000000000037baac	adrp	x8, 854 ; 0x6d1000
000000000037bab0	ldr	x9, [x8, #0xc8]
000000000037bab4	add	x9, x9, #0x1
000000000037bab8	str	x9, [x8, #0xc8]
000000000037babc	str	x7, [sp, #0x10]
000000000037bac0	ldr	x8, [x7]
000000000037bac4	ldr	w9, [x8, w1, sxtw #2]
000000000037bac8	cmp	w9, w3
000000000037bacc	b.le	0x37bc1c
000000000037bad0	mov	x23, x3
000000000037bad4	mov	x26, x0
000000000037bad8	sxtw	x19, w1
000000000037badc	str	w3, [x8, x19, lsl #2]
000000000037bae0	ldr	x8, [x0, #0x28]
000000000037bae4	ldr	x9, [x8, x19, lsl #3]
000000000037bae8	ldp	x10, x11, [x9, #0x40]
000000000037baec	sub	x11, x11, x10
000000000037baf0	lsr	x11, x11, #2
000000000037baf4	cmp	w11, #0x1
000000000037baf8	b.lt	0x37bc1c
000000000037bafc	mov	x20, x6
000000000037bb00	mov	x21, x5
000000000037bb04	mov	x22, x4
000000000037bb08	mov	x24, x2
000000000037bb0c	str	x1, [sp, #0x8]
000000000037bb10	mov	x25, #0x0
000000000037bb14	mov	w27, #0x0
000000000037bb18	add	w11, w23, #0x1
000000000037bb1c	str	w11, [sp, #0x4]
000000000037bb20	ldrsw	x28, [x10, x25, lsl #2]
000000000037bb24	cmp	w28, w24
000000000037bb28	b.eq	0x37bbf8
000000000037bb2c	cmp	w23, w22
000000000037bb30	b.ne	0x37bb90
000000000037bb34	ldr	w1, [x9]
000000000037bb38	ldr	x8, [x8, x28, lsl #3]
000000000037bb3c	ldr	w2, [x8]
000000000037bb40	add	x3, sp, #0x1f
000000000037bb44	mov	x0, x26
000000000037bb48	bl	__ZN12ExchangeType8FindBondEiiRb
000000000037bb4c	ldr	x8, [x20]
000000000037bb50	ldr	w8, [x8, x28, lsl #2]
000000000037bb54	tbnz	w8, #0x1f, 0x37bbb8
000000000037bb58	cmp	w8, w23
000000000037bb5c	b.ne	0x37bbf8
000000000037bb60	ldr	x8, [x26, #0x28]
000000000037bb64	ldr	x9, [x8, x19, lsl #3]
000000000037bb68	ldr	w2, [x9]
000000000037bb6c	ldr	x8, [x8, x28, lsl #3]
000000000037bb70	ldr	w3, [x8]
000000000037bb74	ldr	x8, [x26, #0x40]
000000000037bb78	ldr	x8, [x8, w0, sxtw #3]
000000000037bb7c	ldp	w4, w5, [x8, #0x8]
000000000037bb80	mov	x0, x21
000000000037bb84	mov	x1, x23
000000000037bb88	bl	__ZN10SortWeight8LinkNodeEiiiii
000000000037bb8c	b	0x37bbf8
000000000037bb90	mov	x0, x26
000000000037bb94	mov	x1, x28
000000000037bb98	ldp	x2, x7, [sp, #0x8]
000000000037bb9c	ldr	w3, [sp, #0x4]
000000000037bba0	mov	x4, x22
000000000037bba4	mov	x5, x21
000000000037bba8	mov	x6, x20
000000000037bbac	bl	__ZN12ExchangeType23CalcSortWeightRecursiveEiiiiP10SortWeightRNSt3__16vectorIiNS2_9allocatorIiEEEES7_
000000000037bbb0	add	w27, w0, w27
000000000037bbb4	b	0x37bbf8
000000000037bbb8	ldr	x8, [x26, #0x28]
000000000037bbbc	ldr	x9, [x8, x28, lsl #3]
000000000037bbc0	ldr	w7, [x9, #0xe0]
000000000037bbc4	ldr	x8, [x8, x19, lsl #3]
000000000037bbc8	ldr	w2, [x8]
000000000037bbcc	ldr	w3, [x9]
000000000037bbd0	ldr	w4, [x9, #0x38]
000000000037bbd4	ldr	x8, [x26, #0x40]
000000000037bbd8	ldr	x8, [x8, w0, sxtw #3]
000000000037bbdc	ldp	w5, w6, [x8, #0x8]
000000000037bbe0	mov	x0, x21
000000000037bbe4	mov	x1, x23
000000000037bbe8	bl	__ZN10SortWeight7AddNodeEiiiiiii
000000000037bbec	ldr	x8, [x20]
000000000037bbf0	str	w23, [x8, x28, lsl #2]
000000000037bbf4	add	w27, w27, #0x1
000000000037bbf8	ldr	x8, [x26, #0x28]
000000000037bbfc	ldr	x9, [x8, x19, lsl #3]
000000000037bc00	add	x25, x25, #0x1
000000000037bc04	ldp	x10, x11, [x9, #0x40]
000000000037bc08	sub	x11, x11, x10
000000000037bc0c	lsr	x11, x11, #2
000000000037bc10	cmp	x25, w11, sxtw
000000000037bc14	b.lt	0x37bb20
000000000037bc18	b	0x37bc20
000000000037bc1c	mov	w27, #0x0
000000000037bc20	mov	x0, x27
000000000037bc24	ldp	x29, x30, [sp, #0x70]
000000000037bc28	ldp	x20, x19, [sp, #0x60]
000000000037bc2c	ldp	x22, x21, [sp, #0x50]
000000000037bc30	ldp	x24, x23, [sp, #0x40]
000000000037bc34	ldp	x26, x25, [sp, #0x30]
000000000037bc38	ldp	x28, x27, [sp, #0x20]
000000000037bc3c	add	sp, sp, #0x80
000000000037bc40	ret
```

### `ExchangeType::CalcSortWeight()`

- **符号原名**：`__ZN12ExchangeType14CalcSortWeightEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：93 行

```asm
000000000037b620	sub	sp, sp, #0x90
000000000037b624	stp	x26, x25, [sp, #0x40]
000000000037b628	stp	x24, x23, [sp, #0x50]
000000000037b62c	stp	x22, x21, [sp, #0x60]
000000000037b630	stp	x20, x19, [sp, #0x70]
000000000037b634	stp	x29, x30, [sp, #0x80]
000000000037b638	add	x29, sp, #0x80
000000000037b63c	adrp	x8, 854 ; 0x6d1000
000000000037b640	str	xzr, [x8, #0xc8]
000000000037b644	ldp	x9, x8, [x0, #0x28]
000000000037b648	sub	x8, x8, x9
000000000037b64c	lsr	x9, x8, #3
000000000037b650	cmp	w9, #0x1
000000000037b654	b.lt	0x37b740
000000000037b658	mov	x19, x0
000000000037b65c	mov	x20, #0x0
000000000037b660	mov	w23, #-0x1
000000000037b664	mov	w24, #0x86a0
000000000037b668	movk	w24, #0x1, lsl #16
000000000037b66c	sbfx	x1, x8, #3, #32
000000000037b670	str	w23, [sp, #0x10]
000000000037b674	add	x0, sp, #0x28
000000000037b678	add	x2, sp, #0x10
000000000037b67c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
000000000037b680	ldr	x8, [x19, #0x28]
000000000037b684	ldr	x0, [x8, x20, lsl #3]
000000000037b688	bl	__ZN16AtomExchangeType14InitSortWeightEv
000000000037b68c	mov	x21, x0
000000000037b690	mov	w22, #0x0
000000000037b694	ldp	x9, x8, [x19, #0x28]
000000000037b698	sub	x8, x8, x9
000000000037b69c	sbfx	x1, x8, #3, #32
000000000037b6a0	str	w24, [sp, #0xc]
000000000037b6a4	add	x0, sp, #0x10
000000000037b6a8	add	x2, sp, #0xc
000000000037b6ac	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
000000000037b6b0	cbz	w22, 0x37b6e4
000000000037b6b4	add	x6, sp, #0x28
000000000037b6b8	add	x7, sp, #0x10
000000000037b6bc	mov	x0, x19
000000000037b6c0	mov	x1, x20
000000000037b6c4	mov	w2, #-0x1
000000000037b6c8	mov	w3, #0x1
000000000037b6cc	mov	x4, x22
000000000037b6d0	mov	x5, x21
000000000037b6d4	bl	__ZN12ExchangeType23CalcSortWeightRecursiveEiiiiP10SortWeightRNSt3__16vectorIiNS2_9allocatorIiEEEES7_
000000000037b6d8	cbnz	w0, 0x37b6f4
000000000037b6dc	mov	w25, #0x0
000000000037b6e0	b	0x37b6f8
000000000037b6e4	ldr	x8, [sp, #0x28]
000000000037b6e8	str	wzr, [x8, x20, lsl #2]
000000000037b6ec	ldr	x8, [sp, #0x10]
000000000037b6f0	str	wzr, [x8, x20, lsl #2]
000000000037b6f4	mov	w25, #0x1
000000000037b6f8	ldr	x0, [sp, #0x10]
000000000037b6fc	cbz	x0, 0x37b708
000000000037b700	str	x0, [sp, #0x18]
000000000037b704	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037b708	add	w22, w22, #0x1
000000000037b70c	tbnz	w25, #0x0, 0x37b694
000000000037b710	mov	x0, x21
000000000037b714	bl	__ZN10SortWeight7SortAllEv
000000000037b718	ldr	x0, [sp, #0x28]
000000000037b71c	cbz	x0, 0x37b728
000000000037b720	str	x0, [sp, #0x30]
000000000037b724	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037b728	add	x20, x20, #0x1
000000000037b72c	ldp	x9, x8, [x19, #0x28]
000000000037b730	sub	x8, x8, x9
000000000037b734	lsr	x9, x8, #3
000000000037b738	cmp	x20, w9, sxtw
000000000037b73c	b.lt	0x37b66c
000000000037b740	ldp	x29, x30, [sp, #0x80]
000000000037b744	ldp	x20, x19, [sp, #0x70]
000000000037b748	ldp	x22, x21, [sp, #0x60]
000000000037b74c	ldp	x24, x23, [sp, #0x50]
000000000037b750	ldp	x26, x25, [sp, #0x40]
000000000037b754	add	sp, sp, #0x90
000000000037b758	ret
000000000037b75c	b	0x37b778
000000000037b760	mov	x19, x0
000000000037b764	ldr	x0, [sp, #0x10]
000000000037b768	cbz	x0, 0x37b77c
000000000037b76c	str	x0, [sp, #0x18]
000000000037b770	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037b774	b	0x37b77c
000000000037b778	mov	x19, x0
000000000037b77c	ldr	x0, [sp, #0x28]
000000000037b780	cbz	x0, 0x37b78c
000000000037b784	str	x0, [sp, #0x30]
000000000037b788	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037b78c	mov	x0, x19
000000000037b790	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ExchangeType::NewAtom()`

- **符号原名**：`__ZN12ExchangeType7NewAtomEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
000000000037add8	stp	x22, x21, [sp, #-0x30]!
000000000037addc	stp	x20, x19, [sp, #0x10]
000000000037ade0	stp	x29, x30, [sp, #0x20]
000000000037ade4	add	x29, sp, #0x20
000000000037ade8	mov	x19, x0
000000000037adec	mov	w0, #0xf0
000000000037adf0	bl	0x5759bc ; symbol stub for: __Znwm
000000000037adf4	mov	x21, x0
000000000037adf8	bl	__ZN16AtomExchangeTypeC2Ev
000000000037adfc	mov	x0, x19
000000000037ae00	ldr	x9, [x0, #0x38]!
000000000037ae04	sub	x20, x0, #0x10
000000000037ae08	ldur	x8, [x0, #-0x8]
000000000037ae0c	cmp	x8, x9
000000000037ae10	b.eq	0x37ae20
000000000037ae14	str	x21, [x8], #0x8
000000000037ae18	str	x8, [x19, #0x30]
000000000037ae1c	b	0x37aea8
000000000037ae20	ldr	x9, [x20]
000000000037ae24	sub	x8, x8, x9
000000000037ae28	asr	x22, x8, #3
000000000037ae2c	add	x9, x22, #0x1
000000000037ae30	lsr	x10, x9, #61
000000000037ae34	cbnz	x10, 0x37aec8
000000000037ae38	asr	x10, x8, #2
000000000037ae3c	cmp	x10, x9
000000000037ae40	csel	x9, x10, x9, hi
000000000037ae44	mov	x10, #0x7ffffffffffffff8
000000000037ae48	mov	x11, #0x1fffffffffffffff
000000000037ae4c	cmp	x8, x10
000000000037ae50	csel	x1, x9, x11, lo
000000000037ae54	cbz	x1, 0x37ae60
000000000037ae58	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP16AtomExchangeTypeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000037ae5c	b	0x37ae64
000000000037ae60	mov	x0, #0x0
000000000037ae64	add	x10, x0, x22, lsl #3
000000000037ae68	add	x9, x0, x1, lsl #3
000000000037ae6c	mov	x8, x10
000000000037ae70	str	x21, [x8], #0x8
000000000037ae74	ldp	x11, x0, [x19, #0x28]
000000000037ae78	cmp	x0, x11
000000000037ae7c	b.eq	0x37ae94
000000000037ae80	ldr	x12, [x0, #-0x8]!
000000000037ae84	str	x12, [x10, #-0x8]!
000000000037ae88	cmp	x0, x11
000000000037ae8c	b.ne	0x37ae80
000000000037ae90	ldr	x0, [x20]
000000000037ae94	stp	x10, x8, [x19, #0x28]
000000000037ae98	str	x9, [x19, #0x38]
000000000037ae9c	cbz	x0, 0x37aea8
000000000037aea0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037aea4	ldr	x8, [x19, #0x30]
000000000037aea8	ldr	x9, [x20]
000000000037aeac	sub	x8, x8, x9
000000000037aeb0	lsr	x8, x8, #3
000000000037aeb4	sub	w0, w8, #0x1
000000000037aeb8	ldp	x29, x30, [sp, #0x20]
000000000037aebc	ldp	x20, x19, [sp, #0x10]
000000000037aec0	ldp	x22, x21, [sp], #0x30
000000000037aec4	ret
000000000037aec8	mov	x0, x20
000000000037aecc	bl	__ZNKSt3__16vectorIP16AtomExchangeTypeNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000037aed0	mov	x19, x0
000000000037aed4	mov	x0, x21
000000000037aed8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037aedc	mov	x0, x19
000000000037aee0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ExchangeType::ToString()`

- **符号原名**：`__ZN12ExchangeType8ToStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
000000000037bd1c	sub	sp, sp, #0x60
000000000037bd20	stp	x24, x23, [sp, #0x20]
000000000037bd24	stp	x22, x21, [sp, #0x30]
000000000037bd28	stp	x20, x19, [sp, #0x40]
000000000037bd2c	stp	x29, x30, [sp, #0x50]
000000000037bd30	add	x29, sp, #0x50
000000000037bd34	mov	x20, x0
000000000037bd38	mov	x19, x8
000000000037bd3c	adrp	x1, 691 ; 0x62e000
000000000037bd40	add	x1, x1, #0x8db ; literal pool for: "AtomExchangeType\n"
000000000037bd44	mov	x0, x8
000000000037bd48	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000037bd4c	ldp	x8, x9, [x20, #0x28]
000000000037bd50	sub	x9, x9, x8
000000000037bd54	lsr	x9, x9, #3
000000000037bd58	cmp	w9, #0x1
000000000037bd5c	b.lt	0x37bdd0
000000000037bd60	mov	x22, #0x0
000000000037bd64	add	x23, sp, #0x8
000000000037bd68	adrp	x21, 666 ; 0x615000
000000000037bd6c	add	x21, x21, #0x98b ; literal pool for: "\n"
000000000037bd70	ldr	x0, [x8, x22, lsl #3]
000000000037bd74	add	x8, sp, #0x8
000000000037bd78	bl	__ZN16AtomExchangeType8ToStringEv
000000000037bd7c	ldrb	w8, [sp, #0x1f]
000000000037bd80	sxtb	w9, w8
000000000037bd84	ldp	x10, x11, [sp, #0x8]
000000000037bd88	cmp	w9, #0x0
000000000037bd8c	csel	x1, x10, x23, lt
000000000037bd90	csel	x2, x11, x8, lt
000000000037bd94	mov	x0, x19
000000000037bd98	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000037bd9c	ldrsb	w8, [sp, #0x1f]
000000000037bda0	tbz	w8, #0x1f, 0x37bdac
000000000037bda4	ldr	x0, [sp, #0x8]
000000000037bda8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037bdac	mov	x0, x19
000000000037bdb0	mov	x1, x21
000000000037bdb4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000037bdb8	add	x22, x22, #0x1
000000000037bdbc	ldp	x8, x9, [x20, #0x28]
000000000037bdc0	sub	x9, x9, x8
000000000037bdc4	lsr	x9, x9, #3
000000000037bdc8	cmp	x22, w9, sxtw
000000000037bdcc	b.lt	0x37bd70
000000000037bdd0	ldp	x29, x30, [sp, #0x50]
000000000037bdd4	ldp	x20, x19, [sp, #0x40]
000000000037bdd8	ldp	x22, x21, [sp, #0x30]
000000000037bddc	ldp	x24, x23, [sp, #0x20]
000000000037bde0	add	sp, sp, #0x60
000000000037bde4	ret
000000000037bde8	mov	x20, x0
000000000037bdec	ldrsb	w8, [sp, #0x1f]
000000000037bdf0	tbz	w8, #0x1f, 0x37be08
000000000037bdf4	ldr	x0, [sp, #0x8]
000000000037bdf8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037bdfc	b	0x37be08
000000000037be00	b	0x37be04
000000000037be04	mov	x20, x0
000000000037be08	ldrsb	w8, [x19, #0x17]
000000000037be0c	tbz	w8, #0x1f, 0x37be18
000000000037be10	ldr	x0, [x19]
000000000037be14	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037be18	mov	x0, x20
000000000037be1c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ExchangeType::NewBond()`

- **符号原名**：`__ZN12ExchangeType7NewBondEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
000000000037af14	stp	x22, x21, [sp, #-0x30]!
000000000037af18	stp	x20, x19, [sp, #0x10]
000000000037af1c	stp	x29, x30, [sp, #0x20]
000000000037af20	add	x29, sp, #0x20
000000000037af24	mov	x19, x0
000000000037af28	mov	w0, #0x18
000000000037af2c	bl	0x5759bc ; symbol stub for: __Znwm
000000000037af30	mov	x21, x0
000000000037af34	mov	x8, #-0x1
000000000037af38	stp	x8, x8, [x0]
000000000037af3c	str	x8, [x0, #0x10]
000000000037af40	mov	x0, x19
000000000037af44	ldr	x9, [x0, #0x50]!
000000000037af48	sub	x20, x0, #0x10
000000000037af4c	ldur	x8, [x0, #-0x8]
000000000037af50	cmp	x8, x9
000000000037af54	b.eq	0x37af64
000000000037af58	str	x21, [x8], #0x8
000000000037af5c	str	x8, [x19, #0x48]
000000000037af60	b	0x37afec
000000000037af64	ldr	x9, [x20]
000000000037af68	sub	x8, x8, x9
000000000037af6c	asr	x22, x8, #3
000000000037af70	add	x9, x22, #0x1
000000000037af74	lsr	x10, x9, #61
000000000037af78	cbnz	x10, 0x37b00c
000000000037af7c	asr	x10, x8, #2
000000000037af80	cmp	x10, x9
000000000037af84	csel	x9, x10, x9, hi
000000000037af88	mov	x10, #0x7ffffffffffffff8
000000000037af8c	mov	x11, #0x1fffffffffffffff
000000000037af90	cmp	x8, x10
000000000037af94	csel	x1, x9, x11, lo
000000000037af98	cbz	x1, 0x37afa4
000000000037af9c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP16BondExchangeTypeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000037afa0	b	0x37afa8
000000000037afa4	mov	x0, #0x0
000000000037afa8	add	x10, x0, x22, lsl #3
000000000037afac	add	x9, x0, x1, lsl #3
000000000037afb0	mov	x8, x10
000000000037afb4	str	x21, [x8], #0x8
000000000037afb8	ldp	x11, x0, [x19, #0x40]
000000000037afbc	cmp	x0, x11
000000000037afc0	b.eq	0x37afd8
000000000037afc4	ldr	x12, [x0, #-0x8]!
000000000037afc8	str	x12, [x10, #-0x8]!
000000000037afcc	cmp	x0, x11
000000000037afd0	b.ne	0x37afc4
000000000037afd4	ldr	x0, [x20]
000000000037afd8	stp	x10, x8, [x19, #0x40]
000000000037afdc	str	x9, [x19, #0x50]
000000000037afe0	cbz	x0, 0x37afec
000000000037afe4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037afe8	ldr	x8, [x19, #0x48]
000000000037afec	ldr	x9, [x20]
000000000037aff0	sub	x8, x8, x9
000000000037aff4	lsr	x8, x8, #3
000000000037aff8	sub	w0, w8, #0x1
000000000037affc	ldp	x29, x30, [sp, #0x20]
000000000037b000	ldp	x20, x19, [sp, #0x10]
000000000037b004	ldp	x22, x21, [sp], #0x30
000000000037b008	ret
000000000037b00c	mov	x0, x20
000000000037b010	bl	__ZNKSt3__16vectorIP16BondExchangeTypeNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `ExchangeType::PrintWeight(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN12ExchangeType11PrintWeightERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
000000000037bc44	sub	sp, sp, #0x50
000000000037bc48	stp	x24, x23, [sp, #0x10]
000000000037bc4c	stp	x22, x21, [sp, #0x20]
000000000037bc50	stp	x20, x19, [sp, #0x30]
000000000037bc54	stp	x29, x30, [sp, #0x40]
000000000037bc58	add	x29, sp, #0x40
000000000037bc5c	ldp	x8, x9, [x0, #0x28]
000000000037bc60	cmp	x9, x8
000000000037bc64	b.eq	0x37bcf0
000000000037bc68	mov	x19, x1
000000000037bc6c	mov	x20, x0
000000000037bc70	mov	x21, #0x0
000000000037bc74	adrp	x22, 767 ; 0x67a000
000000000037bc78	ldr	x22, [x22, #0x588] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000037bc7c	ldr	x0, [x8, x21, lsl #3]
000000000037bc80	mov	x1, x19
000000000037bc84	mov	x2, x21
000000000037bc88	bl	__ZN16AtomExchangeType11PrintWeightERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEi
000000000037bc8c	ldr	x8, [x19]
000000000037bc90	ldur	x8, [x8, #-0x18]
000000000037bc94	add	x0, x19, x8
000000000037bc98	add	x8, sp, #0x8
000000000037bc9c	bl	0x575350 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000037bca0	add	x0, sp, #0x8
000000000037bca4	mov	x1, x22
000000000037bca8	bl	0x575338 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000037bcac	ldr	x8, [x0]
000000000037bcb0	ldr	x8, [x8, #0x38]
000000000037bcb4	mov	w1, #0xa
000000000037bcb8	blr	x8
000000000037bcbc	mov	x23, x0
000000000037bcc0	add	x0, sp, #0x8
000000000037bcc4	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000037bcc8	mov	x0, x19
000000000037bccc	mov	x1, x23
000000000037bcd0	bl	0x575644 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000037bcd4	mov	x0, x19
000000000037bcd8	bl	0x575650 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000037bcdc	add	w21, w21, #0x1
000000000037bce0	ldp	x8, x9, [x20, #0x28]
000000000037bce4	sub	x9, x9, x8
000000000037bce8	cmp	x21, x9, asr #3
000000000037bcec	b.lo	0x37bc7c
000000000037bcf0	ldp	x29, x30, [sp, #0x40]
000000000037bcf4	ldp	x20, x19, [sp, #0x30]
000000000037bcf8	ldp	x22, x21, [sp, #0x20]
000000000037bcfc	ldp	x24, x23, [sp, #0x10]
000000000037bd00	add	sp, sp, #0x50
000000000037bd04	ret
000000000037bd08	mov	x19, x0
000000000037bd0c	add	x0, sp, #0x8
000000000037bd10	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000037bd14	mov	x0, x19
000000000037bd18	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ExchangeType::~ExchangeType()`

- **符号原名**：`__ZN12ExchangeTypeD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
000000000037ad0c	stp	x20, x19, [sp, #-0x20]!
000000000037ad10	stp	x29, x30, [sp, #0x10]
000000000037ad14	add	x29, sp, #0x10
000000000037ad18	mov	x19, x0
000000000037ad1c	ldp	x9, x8, [x0, #0x28]
000000000037ad20	cmp	x8, x9
000000000037ad24	b.eq	0x37ad50
000000000037ad28	mov	x20, #0x0
000000000037ad2c	ldr	x0, [x9, x20, lsl #3]
000000000037ad30	cbz	x0, 0x37ad40
000000000037ad34	bl	__ZN16AtomExchangeTypeD2Ev
000000000037ad38	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037ad3c	ldp	x9, x8, [x19, #0x28]
000000000037ad40	add	w20, w20, #0x1
000000000037ad44	sub	x10, x8, x9
000000000037ad48	cmp	x20, x10, asr #3
000000000037ad4c	b.lo	0x37ad2c
000000000037ad50	ldp	x0, x9, [x19, #0x40]
000000000037ad54	cmp	x9, x0
000000000037ad58	b.eq	0x37ad88
000000000037ad5c	mov	x20, #0x0
000000000037ad60	ldr	x8, [x0, x20, lsl #3]
000000000037ad64	cbz	x8, 0x37ad74
000000000037ad68	mov	x0, x8
000000000037ad6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037ad70	ldp	x0, x9, [x19, #0x40]
000000000037ad74	add	w20, w20, #0x1
000000000037ad78	sub	x8, x9, x0
000000000037ad7c	cmp	x20, x8, asr #3
000000000037ad80	b.lo	0x37ad60
000000000037ad84	b	0x37ad8c
000000000037ad88	mov	x0, x9
000000000037ad8c	ldrsb	w8, [x19, #0x77]
000000000037ad90	tbnz	w8, #0x1f, 0x37adc0
000000000037ad94	cbz	x0, 0x37ada0
000000000037ad98	str	x0, [x19, #0x48]
000000000037ad9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037ada0	ldr	x0, [x19, #0x28]
000000000037ada4	cbz	x0, 0x37adb0
000000000037ada8	str	x0, [x19, #0x30]
000000000037adac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037adb0	mov	x0, x19
000000000037adb4	ldp	x29, x30, [sp, #0x10]
000000000037adb8	ldp	x20, x19, [sp], #0x20
000000000037adbc	b	__ZN12CycleManagerD2Ev
000000000037adc0	ldr	x0, [x19, #0x60]
000000000037adc4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037adc8	ldr	x0, [x19, #0x40]
000000000037adcc	cbnz	x0, 0x37ad98
000000000037add0	b	0x37ada0
```

### `ExchangeType::FillAtomicNumbers()`

- **符号原名**：`__ZN12ExchangeType17FillAtomicNumbersEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
000000000037b3d4	sub	sp, sp, #0x30
000000000037b3d8	stp	x20, x19, [sp, #0x10]
000000000037b3dc	stp	x29, x30, [sp, #0x20]
000000000037b3e0	add	x29, sp, #0x20
000000000037b3e4	ldp	x8, x9, [x0, #0x28]
000000000037b3e8	sub	x9, x9, x8
000000000037b3ec	lsr	x9, x9, #3
000000000037b3f0	cmp	w9, #0x1
000000000037b3f4	b.lt	0x37b440
000000000037b3f8	mov	x19, x0
000000000037b3fc	mov	x20, #0x0
000000000037b400	ldr	x8, [x8, x20, lsl #3]
000000000037b404	add	x0, x8, #0x8
000000000037b408	ldrsb	w8, [x8, #0x1f]
000000000037b40c	tbz	w8, #0x1f, 0x37b414
000000000037b410	ldr	x0, [x0]
000000000037b414	add	x1, sp, #0xc
000000000037b418	bl	__Z17Convert_to_SymbolPKcPi
000000000037b41c	bl	__Z21Convert_Symbol_to_TGFi
000000000037b420	ldp	x8, x9, [x19, #0x28]
000000000037b424	ldr	x10, [x8, x20, lsl #3]
000000000037b428	str	w0, [x10, #0x38]
000000000037b42c	add	x20, x20, #0x1
000000000037b430	sub	x9, x9, x8
000000000037b434	lsr	x9, x9, #3
000000000037b438	cmp	x20, w9, sxtw
000000000037b43c	b.lt	0x37b400
000000000037b440	ldp	x29, x30, [sp, #0x20]
000000000037b444	ldp	x20, x19, [sp, #0x10]
000000000037b448	add	sp, sp, #0x30
000000000037b44c	ret
```

### `ExchangeType::SortByWeight()`

- **符号原名**：`__ZN12ExchangeType12SortByWeightEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
000000000037b794	sub	sp, sp, #0x30
000000000037b798	stp	x20, x19, [sp, #0x10]
000000000037b79c	stp	x29, x30, [sp, #0x20]
000000000037b7a0	add	x29, sp, #0x20
000000000037b7a4	mov	x19, x0
000000000037b7a8	ldr	x0, [x0, #0x28]
000000000037b7ac	ldr	x1, [x19, #0x30]
000000000037b7b0	subs	x8, x1, x0
000000000037b7b4	asr	x8, x8, #3
000000000037b7b8	clz	x8, x8
000000000037b7bc	mov	w9, #0x7e
000000000037b7c0	sub	x8, x9, x8, lsl #1
000000000037b7c4	adrp	x9, 854 ; 0x6d1000
000000000037b7c8	str	xzr, [x9, #0xa8]
000000000037b7cc	adrp	x9, 854 ; 0x6d1000
000000000037b7d0	str	xzr, [x9, #0xb0]
000000000037b7d4	cmp	x1, x0
000000000037b7d8	csel	x3, xzr, x8, eq
000000000037b7dc	add	x2, sp, #0x8
000000000037b7e0	mov	w4, #0x1
000000000037b7e4	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER9CompareToIP16AtomExchangeTypeEPS4_Lb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb
000000000037b7e8	mov	x0, x19
000000000037b7ec	bl	__ZN12ExchangeType15RenumberIndicesEv
000000000037b7f0	mov	x0, x19
000000000037b7f4	bl	__ZN12ExchangeType21PrepareNeighborArraysEv
000000000037b7f8	ldp	x29, x30, [sp, #0x20]
000000000037b7fc	ldp	x20, x19, [sp, #0x10]
000000000037b800	add	sp, sp, #0x30
000000000037b804	ret
```

### `ExchangeType::RenumberIndices()`

- **符号原名**：`__ZN12ExchangeType15RenumberIndicesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
000000000037b0d8	stp	x22, x21, [sp, #-0x30]!
000000000037b0dc	stp	x20, x19, [sp, #0x10]
000000000037b0e0	stp	x29, x30, [sp, #0x20]
000000000037b0e4	add	x29, sp, #0x20
000000000037b0e8	ldp	x20, x8, [x0, #0x40]
000000000037b0ec	sub	x8, x8, x20
000000000037b0f0	lsr	x9, x8, #3
000000000037b0f4	cmp	w9, #0x1
000000000037b0f8	b.lt	0x37b130
000000000037b0fc	mov	x19, x0
000000000037b100	ubfx	x21, x8, #3, #32
000000000037b104	ldr	x22, [x20], #0x8
000000000037b108	ldr	w1, [x22, #0x10]
000000000037b10c	mov	x0, x19
000000000037b110	bl	__ZN12ExchangeType9FindIndexEi
000000000037b114	str	w0, [x22]
000000000037b118	ldr	w1, [x22, #0x14]
000000000037b11c	mov	x0, x19
000000000037b120	bl	__ZN12ExchangeType9FindIndexEi
000000000037b124	str	w0, [x22, #0x4]
000000000037b128	subs	x21, x21, #0x1
000000000037b12c	b.ne	0x37b104
000000000037b130	mov	w0, #0x0
000000000037b134	ldp	x29, x30, [sp, #0x20]
000000000037b138	ldp	x20, x19, [sp, #0x10]
000000000037b13c	ldp	x22, x21, [sp], #0x30
000000000037b140	ret
```

### `ExchangeType::FindBond(int, int, bool&)`

- **符号原名**：`__ZN12ExchangeType8FindBondEiiRb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
000000000037b030	ldp	x8, x9, [x0, #0x40]
000000000037b034	sub	x9, x9, x8
000000000037b038	lsr	x10, x9, #3
000000000037b03c	cmp	w10, #0x1
000000000037b040	b.lt	0x37b078
000000000037b044	mov	x0, #0x0
000000000037b048	ubfx	x9, x9, #3, #32
000000000037b04c	ldr	x11, [x8, x0, lsl #3]
000000000037b050	ldp	w10, w11, [x11, #0x10]
000000000037b054	cmp	w10, w1
000000000037b058	ccmp	w11, w2, #0x0, eq
000000000037b05c	b.eq	0x37b080
000000000037b060	cmp	w11, w1
000000000037b064	ccmp	w10, w2, #0x0, eq
000000000037b068	b.eq	0x37b088
000000000037b06c	add	x0, x0, #0x1
000000000037b070	cmp	x9, x0
000000000037b074	b.ne	0x37b04c
000000000037b078	mov	w0, #-0x1
000000000037b07c	ret
000000000037b080	mov	w8, #0x0
000000000037b084	b	0x37b08c
000000000037b088	mov	w8, #0x1
000000000037b08c	strb	w8, [x3]
000000000037b090	ret
```

### `ExchangeType::FindIndex(int)`

- **符号原名**：`__ZN12ExchangeType9FindIndexEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000037b808	ldp	x8, x9, [x0, #0x28]
000000000037b80c	sub	x9, x9, x8
000000000037b810	lsr	x9, x9, #3
000000000037b814	cmp	w9, #0x2
000000000037b818	b.lt	0x37b844
000000000037b81c	mov	x10, #0x0
000000000037b820	sub	w9, w9, #0x1
000000000037b824	ldr	x11, [x8, x10, lsl #3]
000000000037b828	ldr	w11, [x11]
000000000037b82c	cmp	w11, w1
000000000037b830	b.eq	0x37b84c
000000000037b834	add	x10, x10, #0x1
000000000037b838	cmp	x9, x10
000000000037b83c	b.ne	0x37b824
000000000037b840	b	0x37b850
000000000037b844	mov	w9, #0x0
000000000037b848	b	0x37b850
000000000037b84c	mov	x9, x10
000000000037b850	ldr	x8, [x8, w9, uxtw #3]
000000000037b854	ldr	w8, [x8]
000000000037b858	mov	w10, #0xbb8
000000000037b85c	cmp	w8, w1
000000000037b860	csel	w0, w9, w10, eq
000000000037b864	ret
```

### `ExchangeType::MakeCanonical()`

- **符号原名**：`__ZN12ExchangeType13MakeCanonicalEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000037b094	stp	x20, x19, [sp, #-0x20]!
000000000037b098	stp	x29, x30, [sp, #0x10]
000000000037b09c	add	x29, sp, #0x10
000000000037b0a0	mov	x19, x0
000000000037b0a4	bl	__ZN12ExchangeType15RenumberIndicesEv
000000000037b0a8	mov	x0, x19
000000000037b0ac	bl	__ZN12ExchangeType21PrepareNeighborArraysEv
000000000037b0b0	mov	x0, x19
000000000037b0b4	bl	__ZN12ExchangeType17FillAtomicNumbersEv
000000000037b0b8	mov	x0, x19
000000000037b0bc	bl	__ZN12ExchangeType13FindRingAtomsEv
000000000037b0c0	mov	x0, x19
000000000037b0c4	bl	__ZN12ExchangeType14CalcSortWeightEv
000000000037b0c8	mov	x0, x19
000000000037b0cc	ldp	x29, x30, [sp, #0x10]
000000000037b0d0	ldp	x20, x19, [sp], #0x20
000000000037b0d4	b	__ZN12ExchangeType12SortByWeightEv
```

### `ExchangeType::DeleteLastAtom()`

- **符号原名**：`__ZN12ExchangeType14DeleteLastAtomEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
000000000037aee4	stp	x29, x30, [sp, #-0x10]!
000000000037aee8	mov	x29, sp
000000000037aeec	mov	x8, x0
000000000037aef0	ldr	x9, [x0, #0x30]
000000000037aef4	ldr	x0, [x9, #-0x8]!
000000000037aef8	str	x9, [x8, #0x30]
000000000037aefc	cbz	x0, 0x37af0c
000000000037af00	bl	__ZN16AtomExchangeTypeD2Ev
000000000037af04	ldp	x29, x30, [sp], #0x10
000000000037af08	b	0x5759a4 ; symbol stub for: __ZdlPv
000000000037af0c	ldp	x29, x30, [sp], #0x10
000000000037af10	ret
```

### `ExchangeType::ExchangeType(int)`

- **符号原名**：`__ZN12ExchangeTypeC2Ei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
000000000037acb4	stp	xzr, xzr, [x0, #0x10]
000000000037acb8	stp	xzr, xzr, [x0, #0x68]
000000000037acbc	str	xzr, [x0, #0x60]
000000000037acc0	movi.2d	v0, #0000000000000000
000000000037acc4	stur	q0, [x0, #0x28]
000000000037acc8	stur	q0, [x0, #0x38]
000000000037accc	stur	q0, [x0, #0x48]
000000000037acd0	stp	w1, wzr, [x0, #0x20]
000000000037acd4	str	wzr, [x0, #0x58]
000000000037acd8	stp	x0, xzr, [x0]
000000000037acdc	ret
```

### `ExchangeType::ExchangeType(int)`

- **符号原名**：`__ZN12ExchangeTypeC1Ei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
000000000037ace0	stp	xzr, xzr, [x0, #0x10]
000000000037ace4	stp	xzr, xzr, [x0, #0x68]
000000000037ace8	str	xzr, [x0, #0x60]
000000000037acec	movi.2d	v0, #0000000000000000
000000000037acf0	stur	q0, [x0, #0x28]
000000000037acf4	stur	q0, [x0, #0x38]
000000000037acf8	stur	q0, [x0, #0x48]
000000000037acfc	stp	w1, wzr, [x0, #0x20]
000000000037ad00	str	wzr, [x0, #0x58]
000000000037ad04	stp	x0, xzr, [x0]
000000000037ad08	ret
```

### `ExchangeType::DeleteLastBond()`

- **符号原名**：`__ZN12ExchangeType14DeleteLastBondEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
000000000037b014	mov	x8, x0
000000000037b018	ldr	x9, [x0, #0x48]
000000000037b01c	ldr	x0, [x9, #-0x8]!
000000000037b020	str	x9, [x8, #0x48]
000000000037b024	cbz	x0, 0x37b02c
000000000037b028	b	0x5759a4 ; symbol stub for: __ZdlPv
000000000037b02c	ret
```

