# 类反汇编规范：`LabelGroupElement`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：30

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LabelGroupElement::LabelGroupElement(cs::ElementNumber, int, int, int, int, int, int, int, bool, int)` | 74 | Complex |
| `LabelGroupElement::LabelGroupElement(cs::ElementNumber, int, int, int, int, int, int, int, bool, int)` | 7 | Medium |
| `LabelGroupElement::GetAvailableValences(int*, int*) const` | 108 | Complex |
| `LabelGroupElement::IsExpandedValence() const` | 38 | Complex |
| `LabelGroupElement::ApplyFreeSitesToAvailValence(int*, int*)` | 72 | Complex |
| `LabelGroupElement::TestConnection(LabelGroupReal*, int, preferredConnection) const` | 53 | Complex |
| `LabelGroupElement::Clone() const` | 43 | Complex |
| `LabelGroupElement::ConvertLGNode(AtomBondTable&)` | 38 | Complex |
| `LabelGroupElement::RepeatGroup(int*, int)` | 10 | Medium |
| `LabelGroupElement::~LabelGroupElement()` | 1 | Trivial/Inline |
| `LabelGroupElement::~LabelGroupElement()` | 5 | Medium |
| `LabelGroupElement::GetCharge() const` | 2 | Trivial/Inline |
| `LabelGroupElement::GetPseudoCharge() const` | 2 | Trivial/Inline |
| `LabelGroupElement::GetRadical() const` | 2 | Trivial/Inline |
| `LabelGroupElement::GetLonePair() const` | 2 | Trivial/Inline |
| `LabelGroupElement::GetFreeSiteCount() const` | 2 | Trivial/Inline |
| `LabelGroupElement::GetHydrogensHidden() const` | 2 | Trivial/Inline |
| `LabelGroupElement::SetCharge(int)` | 14 | Medium |
| `LabelGroupElement::SetPseudoCharge(int)` | 14 | Medium |
| `LabelGroupElement::SetRadical(int)` | 3 | Trivial/Inline |
| `LabelGroupElement::SetLonePair(int)` | 3 | Trivial/Inline |
| `LabelGroupElement::SetFreeSiteCount(int)` | 3 | Trivial/Inline |
| `LabelGroupElement::SetHydrogensHidden(bool)` | 3 | Trivial/Inline |
| `LabelGroupElement::GetAtomicNumber() const` | 3 | Trivial/Inline |
| `LabelGroupElement::IsHydrogen() const` | 14 | Medium |
| `LabelGroupElement::GetStartChar() const` | 2 | Trivial/Inline |
| `LabelGroupElement::Element() const` | 3 | Trivial/Inline |
| `LabelGroupElement::GetHydrogenCount() const` | 2 | Trivial/Inline |
| `LabelGroupElement::IsExactMode() const` | 2 | Trivial/Inline |
| `LabelGroupElement::SetExactMode(bool)` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LabelGroupElement::GetAvailableValences(int*, int*) const`

- **符号原名**：`__ZNK17LabelGroupElement20GetAvailableValencesEPiS0_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
000000000004a69c	stp	x24, x23, [sp, #-0x40]!
000000000004a6a0	stp	x22, x21, [sp, #0x10]
000000000004a6a4	stp	x20, x19, [sp, #0x20]
000000000004a6a8	stp	x29, x30, [sp, #0x30]
000000000004a6ac	add	x29, sp, #0x30
000000000004a6b0	mov	x19, x2
000000000004a6b4	mov	x21, x1
000000000004a6b8	adrp	x8, 1733 ; 0x70f000
000000000004a6bc	add	x8, x8, #0xd40
000000000004a6c0	ldrb	w8, [x8]
000000000004a6c4	cbz	w8, 0x4a720
000000000004a6c8	mov	x20, x0
000000000004a6cc	ldr	x0, [x0, #0x78]
000000000004a6d0	ldp	x9, x8, [x0]
000000000004a6d4	sub	x8, x8, x9
000000000004a6d8	tst	x8, #0x3fffffffc
000000000004a6dc	b.eq	0x4a720
000000000004a6e0	ldp	x8, x9, [x20, #0x18]
000000000004a6e4	sub	x10, x9, x8
000000000004a6e8	lsr	x9, x10, #4
000000000004a6ec	cmp	w9, #0x1
000000000004a6f0	b.lt	0x4a72c
000000000004a6f4	mov	w9, #0x0
000000000004a6f8	ubfx	x10, x10, #4, #32
000000000004a6fc	add	x10, x10, #0x1
000000000004a700	sub	w11, w10, #0x2
000000000004a704	add	x11, x8, w11, uxtw #4
000000000004a708	ldr	w11, [x11, #0x8]
000000000004a70c	add	w9, w11, w9
000000000004a710	sub	x10, x10, #0x1
000000000004a714	cmp	x10, #0x1
000000000004a718	b.hi	0x4a700
000000000004a71c	b	0x4a730
000000000004a720	str	wzr, [x21]
000000000004a724	mov	w8, #0x63
000000000004a728	b	0x4a820
000000000004a72c	mov	w9, #0x0
000000000004a730	ldr	w8, [x20, #0x50]
000000000004a734	ldr	w10, [x20, #0x58]
000000000004a738	add	w8, w8, w9
000000000004a73c	add	w22, w8, w10
000000000004a740	ldr	w1, [x20, #0x68]
000000000004a744	tbz	w1, #0x1f, 0x4a754
000000000004a748	mov	x1, x22
000000000004a74c	bl	0x575008 ; symbol stub for: __ZNK2cs13csValenceList12FindSmallestEi
000000000004a750	mov	x1, x0
000000000004a754	subs	w8, w1, w22
000000000004a758	str	w8, [x21]
000000000004a75c	b.pl	0x4a7f8
000000000004a760	ldrb	w8, [x20, #0x30]
000000000004a764	ldr	x23, [x20, #0x78]
000000000004a768	cbz	w8, 0x4a7dc
000000000004a76c	sub	w24, w22, #0x1
000000000004a770	mov	x0, x23
000000000004a774	mov	x1, x24
000000000004a778	bl	0x575008 ; symbol stub for: __ZNK2cs13csValenceList12FindSmallestEi
000000000004a77c	ldr	w8, [x20, #0x68]
000000000004a780	cmp	w8, #0x0
000000000004a784	b.gt	0x4a790
000000000004a788	sub	w8, w0, w24
000000000004a78c	tbz	w8, #0x1f, 0x4a7f4
000000000004a790	mov	w0, #0x38
000000000004a794	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000004a798	mov	x19, x0
000000000004a79c	ldr	x8, [x20]
000000000004a7a0	ldr	x8, [x8, #0x120]
000000000004a7a4	mov	x0, x20
000000000004a7a8	blr	x8
000000000004a7ac	mov	x3, x0
000000000004a7b0	ldr	w4, [x21]
000000000004a7b4	mov	x0, x19
000000000004a7b8	mov	x1, #0x0
000000000004a7bc	mov	w2, #0x1
000000000004a7c0	bl	__ZN10ParseErrorC1EPKc11ParseResultii
000000000004a7c4	adrp	x1, 1587 ; 0x67d000
000000000004a7c8	add	x1, x1, #0xd50
000000000004a7cc	adrp	x2, 0 ; 0x4a000
000000000004a7d0	add	x2, x2, #0x8b4
000000000004a7d4	mov	x0, x19
000000000004a7d8	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000004a7dc	mov	x0, x23
000000000004a7e0	bl	0x575008 ; symbol stub for: __ZNK2cs13csValenceList12FindSmallestEi
000000000004a7e4	ldr	w8, [x23, #0x18]
000000000004a7e8	cmp	w0, w8
000000000004a7ec	csel	w8, w0, w8, gt
000000000004a7f0	sub	w8, w8, w22
000000000004a7f4	str	w8, [x21]
000000000004a7f8	ldr	x10, [x20, #0x78]
000000000004a7fc	ldp	x10, x9, [x10]
000000000004a800	sub	x10, x9, x10
000000000004a804	lsr	x10, x10, #2
000000000004a808	cmp	w10, #0x2
000000000004a80c	b.lt	0x4a820
000000000004a810	ldr	w10, [x20, #0x68]
000000000004a814	tbz	w10, #0x1f, 0x4a820
000000000004a818	ldur	w8, [x9, #-0x4]
000000000004a81c	sub	w8, w8, w22
000000000004a820	str	w8, [x19]
000000000004a824	ldp	x29, x30, [sp, #0x30]
000000000004a828	ldp	x20, x19, [sp, #0x20]
000000000004a82c	ldp	x22, x21, [sp, #0x10]
000000000004a830	ldp	x24, x23, [sp], #0x40
000000000004a834	ret
000000000004a838	mov	x20, x0
000000000004a83c	mov	x0, x19
000000000004a840	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000004a844	mov	x0, x20
000000000004a848	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelGroupElement::LabelGroupElement(cs::ElementNumber, int, int, int, int, int, int, int, bool, int)`

- **符号原名**：`__ZN17LabelGroupElementC2EN2cs13ElementNumberEiiiiiiibi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
000000000004a09c	stp	x26, x25, [sp, #-0x50]!
000000000004a0a0	stp	x24, x23, [sp, #0x10]
000000000004a0a4	stp	x22, x21, [sp, #0x20]
000000000004a0a8	stp	x20, x19, [sp, #0x30]
000000000004a0ac	stp	x29, x30, [sp, #0x40]
000000000004a0b0	add	x29, sp, #0x40
000000000004a0b4	mov	x21, x7
000000000004a0b8	mov	x22, x6
000000000004a0bc	mov	x23, x5
000000000004a0c0	mov	x25, x4
000000000004a0c4	mov	x20, x3
000000000004a0c8	mov	x24, x2
000000000004a0cc	mov	x26, x1
000000000004a0d0	mov	x19, x0
000000000004a0d4	adrp	x8, 1733 ; 0x70f000
000000000004a0d8	add	x8, x8, #0xd20
000000000004a0dc	ldr	w9, [x8]
000000000004a0e0	str	w9, [x0, #0x10]
000000000004a0e4	stp	xzr, xzr, [x0, #0x20]
000000000004a0e8	str	xzr, [x0, #0x18]
000000000004a0ec	strb	wzr, [x0, #0x30]
000000000004a0f0	add	w9, w9, #0x1
000000000004a0f4	str	w9, [x8]
000000000004a0f8	adrp	x8, 1733 ; 0x70f000
000000000004a0fc	add	x8, x8, #0xd24
000000000004a100	ldr	w9, [x8]
000000000004a104	add	w9, w9, #0x1
000000000004a108	str	w9, [x8]
000000000004a10c	adrp	x8, 1587 ; 0x67d000
000000000004a110	add	x8, x8, #0xc08
000000000004a114	stp	x8, x0, [x0]
000000000004a118	movi	d0, #0x000000ffffffff
000000000004a11c	stur	d0, [x0, #0x34]
000000000004a120	bl	0x573214 ; symbol stub for: __Z11csGetPTablev
000000000004a124	ldr	w8, [x29, #0x18]
000000000004a128	ldr	w9, [x29, #0x10]
000000000004a12c	ldrb	w10, [x29, #0x14]
000000000004a130	cmp	w26, #0x1
000000000004a134	b.lt	0x4a164
000000000004a138	ldp	x11, x12, [x0, #0x8]
000000000004a13c	sub	x12, x12, x11
000000000004a140	lsr	x12, x12, #3
000000000004a144	mov	w13, #0xaf8b
000000000004a148	movk	w13, #0x8af8, lsl #16
000000000004a14c	mul	w12, w12, w13
000000000004a150	cmp	w12, w26
000000000004a154	b.le	0x4a164
000000000004a158	mov	w12, #0x118
000000000004a15c	umaddl	x0, w26, w12, x11
000000000004a160	b	0x4a168
000000000004a164	mov	x0, #0x0
000000000004a168	str	x0, [x19, #0x40]
000000000004a16c	stp	w20, wzr, [x19, #0x48]
000000000004a170	stp	w25, w23, [x19, #0x50]
000000000004a174	stp	w24, w22, [x19, #0x58]
000000000004a178	str	w21, [x19, #0x60]
000000000004a17c	strb	w10, [x19, #0x64]
000000000004a180	stp	w9, w8, [x19, #0x68]
000000000004a184	strb	wzr, [x19, #0x70]
000000000004a188	mov	x1, x20
000000000004a18c	bl	0x5750c8 ; symbol stub for: __ZNK2cs9csElement11GetValencesEi
000000000004a190	str	x0, [x19, #0x78]
000000000004a194	mov	x0, x19
000000000004a198	ldp	x29, x30, [sp, #0x40]
000000000004a19c	ldp	x20, x19, [sp, #0x30]
000000000004a1a0	ldp	x22, x21, [sp, #0x20]
000000000004a1a4	ldp	x24, x23, [sp, #0x10]
000000000004a1a8	ldp	x26, x25, [sp], #0x50
000000000004a1ac	ret
000000000004a1b0	mov	x20, x0
000000000004a1b4	mov	x0, x19
000000000004a1b8	bl	__ZN14LabelGroupRealD2Ev
000000000004a1bc	mov	x0, x20
000000000004a1c0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelGroupElement::ApplyFreeSitesToAvailValence(int*, int*)`

- **符号原名**：`__ZN17LabelGroupElement28ApplyFreeSitesToAvailValenceEPiS0_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
000000000004a98c	stp	x20, x19, [sp, #-0x20]!
000000000004a990	stp	x29, x30, [sp, #0x10]
000000000004a994	add	x29, sp, #0x10
000000000004a998	mov	x20, x1
000000000004a99c	mov	x19, x0
000000000004a9a0	ldrb	w8, [x0, #0x64]
000000000004a9a4	cbz	w8, 0x4a9c8
000000000004a9a8	ldp	x9, x8, [x19, #0x18]
000000000004a9ac	sub	x8, x8, x9
000000000004a9b0	lsr	x8, x8, #4
000000000004a9b4	ldr	w9, [x19, #0x50]
000000000004a9b8	ldr	w10, [x19, #0x60]
000000000004a9bc	add	w8, w9, w8
000000000004a9c0	cmp	w8, w10
000000000004a9c4	b.gt	0x4aa2c
000000000004a9c8	ldr	w8, [x20]
000000000004a9cc	cmp	w8, #0x1
000000000004a9d0	b.lt	0x4a9f0
000000000004a9d4	ldr	w9, [x19, #0x60]
000000000004a9d8	cmp	w9, #0x1
000000000004a9dc	b.lt	0x4a9f0
000000000004a9e0	sub	w8, w8, w9
000000000004a9e4	cmp	w8, #0x0
000000000004a9e8	csel	w8, w8, wzr, gt
000000000004a9ec	str	w8, [x20]
000000000004a9f0	ldr	w8, [x19, #0x58]
000000000004a9f4	cbnz	w8, 0x4aa20
000000000004a9f8	ldr	x8, [x19]
000000000004a9fc	ldr	x8, [x8, #0xa8]
000000000004aa00	mov	x0, x19
000000000004aa04	blr	x8
000000000004aa08	cbz	w0, 0x4aa20
000000000004aa0c	ldr	w8, [x20]
000000000004aa10	cmp	w8, #0x1
000000000004aa14	b.lt	0x4aa20
000000000004aa18	str	w8, [x19, #0x58]
000000000004aa1c	str	wzr, [x20]
000000000004aa20	ldp	x29, x30, [sp, #0x10]
000000000004aa24	ldp	x20, x19, [sp], #0x20
000000000004aa28	ret
000000000004aa2c	mov	w0, #0x38
000000000004aa30	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000004aa34	mov	x20, x0
000000000004aa38	ldr	x8, [x19]
000000000004aa3c	ldr	x8, [x8, #0x120]
000000000004aa40	mov	x0, x19
000000000004aa44	blr	x8
000000000004aa48	mov	x3, x0
000000000004aa4c	ldr	w8, [x19, #0x60]
000000000004aa50	ldp	x10, x9, [x19, #0x18]
000000000004aa54	sub	x9, x9, x10
000000000004aa58	lsr	x9, x9, #4
000000000004aa5c	ldr	w10, [x19, #0x50]
000000000004aa60	ldr	w11, [x19, #0x58]
000000000004aa64	add	w10, w10, w11
000000000004aa68	sub	w8, w8, w10
000000000004aa6c	sub	w4, w8, w9
000000000004aa70	mov	x0, x20
000000000004aa74	mov	x1, #0x0
000000000004aa78	mov	w2, #0x1
000000000004aa7c	bl	__ZN10ParseErrorC1EPKc11ParseResultii
000000000004aa80	adrp	x1, 1587 ; 0x67d000
000000000004aa84	add	x1, x1, #0xd50
000000000004aa88	adrp	x2, 0 ; 0x4a000
000000000004aa8c	add	x2, x2, #0x8b4
000000000004aa90	mov	x0, x20
000000000004aa94	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000004aa98	mov	x19, x0
000000000004aa9c	mov	x0, x20
000000000004aaa0	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000004aaa4	mov	x0, x19
000000000004aaa8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelGroupElement::TestConnection(LabelGroupReal*, int, preferredConnection) const`

- **符号原名**：`__ZNK17LabelGroupElement14TestConnectionEP14LabelGroupReali19preferredConnection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
000000000004aaac	sub	sp, sp, #0x40
000000000004aab0	stp	x22, x21, [sp, #0x10]
000000000004aab4	stp	x20, x19, [sp, #0x20]
000000000004aab8	stp	x29, x30, [sp, #0x30]
000000000004aabc	add	x29, sp, #0x30
000000000004aac0	mov	x19, x2
000000000004aac4	mov	x20, x0
000000000004aac8	cmp	w2, #0x3
000000000004aacc	b.eq	0x4aaf8
000000000004aad0	cmp	w19, #0x2
000000000004aad4	b.ne	0x4aae4
000000000004aad8	mov	x0, x20
000000000004aadc	bl	__Z13CanDoubleBondPK14LabelGroupRealS1_
000000000004aae0	tbz	w0, #0x0, 0x4ab04
000000000004aae4	ldp	x29, x30, [sp, #0x30]
000000000004aae8	ldp	x20, x19, [sp, #0x20]
000000000004aaec	ldp	x22, x21, [sp, #0x10]
000000000004aaf0	add	sp, sp, #0x40
000000000004aaf4	ret
000000000004aaf8	mov	x0, x20
000000000004aafc	bl	__Z13CanTripleBondPK14LabelGroupRealS1_
000000000004ab00	tbnz	w0, #0x0, 0x4aae4
000000000004ab04	ldr	x8, [x20]
000000000004ab08	ldr	x8, [x8, #0x18]
000000000004ab0c	add	x1, sp, #0xc
000000000004ab10	add	x2, sp, #0x8
000000000004ab14	mov	x0, x20
000000000004ab18	blr	x8
000000000004ab1c	mov	w0, #0x38
000000000004ab20	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000004ab24	mov	x21, x0
000000000004ab28	ldr	x8, [x20]
000000000004ab2c	ldr	x8, [x8, #0x120]
000000000004ab30	mov	x0, x20
000000000004ab34	blr	x8
000000000004ab38	mov	x3, x0
000000000004ab3c	ldr	w8, [sp, #0xc]
000000000004ab40	sub	w4, w8, w19
000000000004ab44	mov	x0, x21
000000000004ab48	mov	x1, #0x0
000000000004ab4c	mov	w2, #0x1
000000000004ab50	bl	__ZN10ParseErrorC1EPKc11ParseResultii
000000000004ab54	adrp	x1, 1587 ; 0x67d000
000000000004ab58	add	x1, x1, #0xd50
000000000004ab5c	adrp	x2, 0 ; 0x4a000
000000000004ab60	add	x2, x2, #0x8b4
000000000004ab64	mov	x0, x21
000000000004ab68	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000004ab6c	mov	x19, x0
000000000004ab70	mov	x0, x21
000000000004ab74	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000004ab78	mov	x0, x19
000000000004ab7c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelGroupElement::Clone() const`

- **符号原名**：`__ZNK17LabelGroupElement5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
000000000004ab80	sub	sp, sp, #0x30
000000000004ab84	stp	x20, x19, [sp, #0x10]
000000000004ab88	stp	x29, x30, [sp, #0x20]
000000000004ab8c	add	x29, sp, #0x20
000000000004ab90	mov	x20, x0
000000000004ab94	mov	w0, #0x80
000000000004ab98	bl	0x5759bc ; symbol stub for: __Znwm
000000000004ab9c	mov	x19, x0
000000000004aba0	ldr	x8, [x20, #0x40]
000000000004aba4	ldr	w1, [x8, #0x30]
000000000004aba8	ldr	w3, [x20, #0x48]
000000000004abac	ldp	w4, w5, [x20, #0x50]
000000000004abb0	ldp	w2, w6, [x20, #0x58]
000000000004abb4	ldr	w7, [x20, #0x60]
000000000004abb8	ldrb	w8, [x20, #0x64]
000000000004abbc	ldp	w9, w10, [x20, #0x68]
000000000004abc0	str	w10, [sp, #0x8]
000000000004abc4	strb	w8, [sp, #0x4]
000000000004abc8	str	w9, [sp]
000000000004abcc	bl	__ZN17LabelGroupElementC2EN2cs13ElementNumberEiiiiiiibi
000000000004abd0	ldr	w8, [x20, #0x38]
000000000004abd4	str	w8, [x19, #0x38]
000000000004abd8	mov	x0, x19
000000000004abdc	mov	x1, x20
000000000004abe0	bl	__ZN14LabelGroupReal19CopyConnectionsFromEPKS_
000000000004abe4	ldr	x8, [x20, #0x8]
000000000004abe8	str	x8, [x19, #0x8]
000000000004abec	mov	x0, x19
000000000004abf0	ldp	x29, x30, [sp, #0x20]
000000000004abf4	ldp	x20, x19, [sp, #0x10]
000000000004abf8	add	sp, sp, #0x30
000000000004abfc	ret
000000000004ac00	mov	x20, x0
000000000004ac04	ldr	x8, [x19]
000000000004ac08	ldr	x8, [x8, #0x10]
000000000004ac0c	mov	x0, x19
000000000004ac10	blr	x8
000000000004ac14	b	0x4ac24
000000000004ac18	mov	x20, x0
000000000004ac1c	mov	x0, x19
000000000004ac20	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000004ac24	mov	x0, x20
000000000004ac28	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelGroupElement::IsExpandedValence() const`

- **符号原名**：`__ZNK17LabelGroupElement17IsExpandedValenceEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
000000000004a8f4	ldr	x8, [x0, #0x78]
000000000004a8f8	ldp	x8, x9, [x8]
000000000004a8fc	sub	x9, x9, x8
000000000004a900	lsr	x9, x9, #2
000000000004a904	cmp	w9, #0x2
000000000004a908	b.ge	0x4a914
000000000004a90c	mov	w0, #0x0
000000000004a910	ret
000000000004a914	ldp	x10, x11, [x0, #0x18]
000000000004a918	sub	x12, x11, x10
000000000004a91c	lsr	x11, x12, #4
000000000004a920	cmp	w11, #0x0
000000000004a924	b.le	0x4a970
000000000004a928	mov	w11, #0x0
000000000004a92c	ubfx	x12, x12, #4, #32
000000000004a930	add	x12, x12, #0x1
000000000004a934	sub	w13, w12, #0x2
000000000004a938	add	x13, x10, w13, uxtw #4
000000000004a93c	ldr	w13, [x13, #0x8]
000000000004a940	add	w11, w13, w11
000000000004a944	sub	x12, x12, #0x1
000000000004a948	cmp	x12, #0x1
000000000004a94c	b.hi	0x4a934
000000000004a950	ldr	w10, [x0, #0x50]
000000000004a954	ldr	w12, [x0, #0x58]
000000000004a958	add	w10, w10, w11
000000000004a95c	add	w10, w10, w12
000000000004a960	cmp	w9, #0x1
000000000004a964	b.ge	0x4a97c
000000000004a968	mov	w8, #0x0
000000000004a96c	b	0x4a980
000000000004a970	ldr	w9, [x0, #0x50]
000000000004a974	ldr	w10, [x0, #0x58]
000000000004a978	add	w10, w10, w9
000000000004a97c	ldr	w8, [x8]
000000000004a980	cmp	w10, w8
000000000004a984	cset	w0, gt
000000000004a988	ret
```

### `LabelGroupElement::ConvertLGNode(AtomBondTable&)`

- **符号原名**：`__ZN17LabelGroupElement13ConvertLGNodeER13AtomBondTable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
000000000004ac2c	stp	x22, x21, [sp, #-0x30]!
000000000004ac30	stp	x20, x19, [sp, #0x10]
000000000004ac34	stp	x29, x30, [sp, #0x20]
000000000004ac38	add	x29, sp, #0x20
000000000004ac3c	mov	x19, x1
000000000004ac40	mov	x20, x0
000000000004ac44	ldrsw	x8, [x0, #0x10]
000000000004ac48	ldr	x9, [x1]
000000000004ac4c	mov	w10, #0xd0
000000000004ac50	smaddl	x21, w8, w10, x9
000000000004ac54	ldr	x8, [x0, #0x40]
000000000004ac58	add	x1, x8, #0x38
000000000004ac5c	mov	x0, x21
000000000004ac60	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000004ac64	ldr	x8, [x20, #0x40]
000000000004ac68	ldr	w8, [x8, #0x30]
000000000004ac6c	strh	w8, [x21, #0x18]
000000000004ac70	ldr	w8, [x20, #0x50]
000000000004ac74	strb	w8, [x21, #0x54]
000000000004ac78	ldr	w8, [x20, #0x48]
000000000004ac7c	strb	w8, [x21, #0x55]
000000000004ac80	ldp	w9, w8, [x20, #0x58]
000000000004ac84	strh	w8, [x21, #0x50]
000000000004ac88	strh	w9, [x21, #0x52]
000000000004ac8c	adrp	x8, 1733 ; 0x70f000
000000000004ac90	add	x8, x8, #0xd40
000000000004ac94	ldrb	w8, [x8]
000000000004ac98	cbz	w8, 0x4acb4
000000000004ac9c	mov	x0, x20
000000000004aca0	mov	x1, x19
000000000004aca4	ldp	x29, x30, [sp, #0x20]
000000000004aca8	ldp	x20, x19, [sp, #0x10]
000000000004acac	ldp	x22, x21, [sp], #0x30
000000000004acb0	b	__ZN14LabelGroupReal21HookUpConnectionBondsER13AtomBondTable
000000000004acb4	ldp	x29, x30, [sp, #0x20]
000000000004acb8	ldp	x20, x19, [sp, #0x10]
000000000004acbc	ldp	x22, x21, [sp], #0x30
000000000004acc0	ret
```

### `LabelGroupElement::SetCharge(int)`

- **符号原名**：`__ZN17LabelGroupElement9SetChargeEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000004c278	stp	x20, x19, [sp, #-0x20]!
000000000004c27c	stp	x29, x30, [sp, #0x10]
000000000004c280	add	x29, sp, #0x10
000000000004c284	mov	x19, x0
000000000004c288	str	w1, [x0, #0x48]
000000000004c28c	ldr	x0, [x0, #0x40]
000000000004c290	ldr	w8, [x19, #0x4c]
000000000004c294	add	w1, w8, w1
000000000004c298	bl	0x5750c8 ; symbol stub for: __ZNK2cs9csElement11GetValencesEi
000000000004c29c	str	x0, [x19, #0x78]
000000000004c2a0	mov	w0, #0x1
000000000004c2a4	ldp	x29, x30, [sp, #0x10]
000000000004c2a8	ldp	x20, x19, [sp], #0x20
000000000004c2ac	ret
```

### `LabelGroupElement::SetPseudoCharge(int)`

- **符号原名**：`__ZN17LabelGroupElement15SetPseudoChargeEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000004c2b0	stp	x20, x19, [sp, #-0x20]!
000000000004c2b4	stp	x29, x30, [sp, #0x10]
000000000004c2b8	add	x29, sp, #0x10
000000000004c2bc	mov	x19, x0
000000000004c2c0	str	w1, [x0, #0x4c]
000000000004c2c4	ldr	x0, [x0, #0x40]
000000000004c2c8	ldr	w8, [x19, #0x48]
000000000004c2cc	add	w1, w8, w1
000000000004c2d0	bl	0x5750c8 ; symbol stub for: __ZNK2cs9csElement11GetValencesEi
000000000004c2d4	str	x0, [x19, #0x78]
000000000004c2d8	mov	w0, #0x1
000000000004c2dc	ldp	x29, x30, [sp, #0x10]
000000000004c2e0	ldp	x20, x19, [sp], #0x20
000000000004c2e4	ret
```

### `LabelGroupElement::IsHydrogen() const`

- **符号原名**：`__ZNK17LabelGroupElement10IsHydrogenEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000004c344	ldr	x8, [x0, #0x40]
000000000004c348	ldr	w8, [x8, #0x30]
000000000004c34c	cmp	w8, #0x1
000000000004c350	b.ne	0x4c364
000000000004c354	ldr	w8, [x0, #0x5c]
000000000004c358	cbnz	w8, 0x4c364
000000000004c35c	ldr	w8, [x0, #0x48]
000000000004c360	cbz	w8, 0x4c36c
000000000004c364	mov	w0, #0x0
000000000004c368	ret
000000000004c36c	ldr	w8, [x0, #0x50]
000000000004c370	cmp	w8, #0x0
000000000004c374	cset	w0, eq
000000000004c378	ret
```

### `LabelGroupElement::RepeatGroup(int*, int)`

- **符号原名**：`__ZN17LabelGroupElement11RepeatGroupEPii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
000000000004acc4	ldr	x8, [x0, #0x78]
000000000004acc8	ldrsw	x9, [x0, #0x38]
000000000004accc	ldr	x8, [x8]
000000000004acd0	ldr	w8, [x8, x9, lsl #2]
000000000004acd4	cmp	w8, w2
000000000004acd8	csel	w8, w8, w2, lt
000000000004acdc	str	w8, [x1]
000000000004ace0	cmp	w8, #0x0
000000000004ace4	cset	w0, eq
000000000004ace8	ret
```

### `LabelGroupElement::LabelGroupElement(cs::ElementNumber, int, int, int, int, int, int, int, bool, int)`

- **符号原名**：`__ZN17LabelGroupElementC1EN2cs13ElementNumberEiiiiiiibi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
000000000004a204	ldr	w8, [sp]
000000000004a208	ldr	w9, [sp, #0x8]
000000000004a20c	ldrb	w10, [sp, #0x4]
000000000004a210	strb	w10, [sp, #0x4]
000000000004a214	str	w9, [sp, #0x8]
000000000004a218	str	w8, [sp]
000000000004a21c	b	__ZN17LabelGroupElementC2EN2cs13ElementNumberEiiiiiiibi
```

### `LabelGroupElement::~LabelGroupElement()`

- **符号原名**：`__ZN17LabelGroupElementD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000004c1b4	stp	x29, x30, [sp, #-0x10]!
000000000004c1b8	mov	x29, sp
000000000004c1bc	bl	__ZN14LabelGroupRealD2Ev
000000000004c1c0	ldp	x29, x30, [sp], #0x10
000000000004c1c4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

