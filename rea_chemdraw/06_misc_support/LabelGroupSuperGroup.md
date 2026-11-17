# 类反汇编规范：`LabelGroupSuperGroup`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：18

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LabelGroupSuperGroup::AddGroupToSuperGroup(LabelGroup*)` | 55 | Complex |
| `LabelGroupSuperGroup::LabelGroupSuperGroup()` | 6 | Medium |
| `LabelGroupSuperGroup::LabelGroupSuperGroup()` | 6 | Medium |
| `LabelGroupSuperGroup::GetAvailableValences(int*, int*) const` | 40 | Complex |
| `LabelGroupSuperGroup::LastAvailableGroup()` | 43 | Complex |
| `LabelGroupSuperGroup::~LabelGroupSuperGroup()` | 28 | Medium |
| `LabelGroupSuperGroup::~LabelGroupSuperGroup()` | 1 | Trivial/Inline |
| `LabelGroupSuperGroup::~LabelGroupSuperGroup()` | 5 | Medium |
| `LabelGroupSuperGroup::Clone() const` | 31 | Medium |
| `LabelGroupSuperGroup::CloneAndMap(std::__1::map<LabelGroup const*, LabelGroup*, LabelGroupCompare, std::__1::allocator<std::__1::pair<LabelGroup const* const, LabelGroup*>>>&) const` | 55 | Complex |
| `LabelGroupSuperGroup::ReplaceConnections(std::__1::map<LabelGroup const*, LabelGroup*, LabelGroupCompare, std::__1::allocator<std::__1::pair<LabelGroup const* const, LabelGroup*>>> const&)` | 53 | Complex |
| `LabelGroupSuperGroup::FirstRealGroup()` | 9 | Medium |
| `LabelGroupSuperGroup::LastRealGroup()` | 9 | Medium |
| `LabelGroupSuperGroup::FindExtraValences(std::__1::vector<LabelGroup*, std::__1::allocator<LabelGroup*>>&)` | 82 | Complex |
| `LabelGroupSuperGroup::ConvertLGNode(AtomBondTable&)` | 25 | Medium |
| `LabelGroupSuperGroup::CheckLabelGroup()` | 21 | Medium |
| `LabelGroupSuperGroup::ForceStrayConnections()` | 272 | Complex |
| `LabelGroupSuperGroup::BuildGroupBonds(int)` | 702 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LabelGroupSuperGroup::BuildGroupBonds(int)`

- **符号原名**：`__ZN20LabelGroupSuperGroup15BuildGroupBondsEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：702 行

```asm
00000000004afa8c	sub	sp, sp, #0xb0
00000000004afa90	stp	x28, x27, [sp, #0x50]
00000000004afa94	stp	x26, x25, [sp, #0x60]
00000000004afa98	stp	x24, x23, [sp, #0x70]
00000000004afa9c	stp	x22, x21, [sp, #0x80]
00000000004afaa0	stp	x20, x19, [sp, #0x90]
00000000004afaa4	stp	x29, x30, [sp, #0xa0]
00000000004afaa8	add	x29, sp, #0xa0
00000000004afaac	ldp	x9, x8, [x0, #0x10]
00000000004afab0	sub	x8, x8, x9
00000000004afab4	cmp	x8, #0x10
00000000004afab8	b.lo	0x4b03c4
00000000004afabc	mov	x19, x1
00000000004afac0	mov	x20, x0
00000000004afac4	ldr	x8, [x0]
00000000004afac8	ldr	x8, [x8, #0x50]
00000000004afacc	blr	x8
00000000004afad0	mov	w8, #0x0
00000000004afad4	cbz	x0, 0x4afb10
00000000004afad8	ldp	x9, x10, [x0, #0x18]
00000000004afadc	sub	x10, x10, x9
00000000004afae0	lsr	x10, x10, #4
00000000004afae4	cmp	w10, #0x0
00000000004afae8	csel	w10, w10, wzr, gt
00000000004afaec	add	x10, x10, #0x1
00000000004afaf0	subs	x10, x10, #0x1
00000000004afaf4	b.eq	0x4afb08
00000000004afaf8	ldr	x11, [x9], #0x10
00000000004afafc	cmp	x11, #0x0
00000000004afb00	csinc	w8, w8, wzr, ne
00000000004afb04	tbz	w8, #0x0, 0x4afaf0
00000000004afb08	cmp	x10, #0x0
00000000004afb0c	cset	w8, ne
00000000004afb10	ldr	x24, [x20, #0x18]
00000000004afb14	cmp	w19, #0x0
00000000004afb18	cset	w9, ne
00000000004afb1c	orr	w8, w9, w8
00000000004afb20	str	w8, [sp, #0x4]
00000000004afb24	tbnz	w8, #0x0, 0x4afbc0
00000000004afb28	ldr	x8, [x20, #0x10]
00000000004afb2c	sub	x9, x24, x8
00000000004afb30	cmp	x9, #0x11
00000000004afb34	b.lo	0x4afbc0
00000000004afb38	ldp	x8, x9, [x8]
00000000004afb3c	ldr	x0, [x9, #0x8]
00000000004afb40	cmp	x0, x8
00000000004afb44	b.ne	0x4afbc0
00000000004afb48	ldr	x8, [x0]
00000000004afb4c	ldr	x8, [x8, #0x18]
00000000004afb50	add	x1, sp, #0x3c
00000000004afb54	add	x2, sp, #0x38
00000000004afb58	blr	x8
00000000004afb5c	ldr	w8, [sp, #0x3c]
00000000004afb60	cmp	w8, #0x1
00000000004afb64	b.ne	0x4afbc0
00000000004afb68	ldp	x21, x8, [x20, #0x10]
00000000004afb6c	cmp	x21, x8
00000000004afb70	b.eq	0x4afbc0
00000000004afb74	mov	w22, #0x0
00000000004afb78	ldr	x9, [x21]
00000000004afb7c	ldr	x0, [x21]
00000000004afb80	ldr	x10, [x0, #0x8]
00000000004afb84	cmp	x10, x9
00000000004afb88	b.ne	0x4afba0
00000000004afb8c	add	w22, w22, #0x1
00000000004afb90	add	x21, x21, #0x8
00000000004afb94	cmp	x21, x8
00000000004afb98	b.ne	0x4afb7c
00000000004afb9c	b	0x4afbc0
00000000004afba0	ldr	x8, [x0]
00000000004afba4	ldr	x8, [x8, #0x18]
00000000004afba8	add	x1, sp, #0x3c
00000000004afbac	add	x2, sp, #0x38
00000000004afbb0	blr	x8
00000000004afbb4	ldr	w8, [sp, #0x38]
00000000004afbb8	cmp	w8, w22
00000000004afbbc	csel	x24, x24, x21, lt
00000000004afbc0	add	x8, sp, #0x18
00000000004afbc4	add	x8, x8, #0x8
00000000004afbc8	stp	xzr, xzr, [sp, #0x20]
00000000004afbcc	str	x8, [sp, #0x18]
00000000004afbd0	ldp	x28, x9, [x20, #0x10]
00000000004afbd4	add	x8, x28, #0x8
00000000004afbd8	cmp	x8, x9
00000000004afbdc	b.eq	0x4b03b8
00000000004afbe0	mov	w27, #0x0
00000000004afbe4	mov	x26, x28
00000000004afbe8	mov	x25, x26
00000000004afbec	mov	x26, x8
00000000004afbf0	ldr	x0, [x25, #0x8]
00000000004afbf4	ldr	x8, [x0]
00000000004afbf8	ldr	x8, [x8, #0x68]
00000000004afbfc	mov	w1, #0x1
00000000004afc00	blr	x8
00000000004afc04	ldr	x0, [x26]
00000000004afc08	ldr	x8, [x0]
00000000004afc0c	ldr	x8, [x8, #0x18]
00000000004afc10	add	x1, sp, #0x3c
00000000004afc14	add	x2, sp, #0x38
00000000004afc18	blr	x8
00000000004afc1c	cmp	x26, x24
00000000004afc20	b.ne	0x4afc28
00000000004afc24	ldr	x24, [x20, #0x18]
00000000004afc28	ldr	w8, [sp, #0x38]
00000000004afc2c	cmp	w8, #0x0
00000000004afc30	cset	w9, ne
00000000004afc34	ldr	w10, [sp, #0x4]
00000000004afc38	orr	w9, w9, w10
00000000004afc3c	tbz	w9, #0x0, 0x4afc48
00000000004afc40	str	xzr, [sp, #0x30]
00000000004afc44	b	0x4afc78
00000000004afc48	ldr	x0, [x28]
00000000004afc4c	ldr	x8, [x0]
00000000004afc50	ldr	x8, [x8, #0x18]
00000000004afc54	add	x1, sp, #0x34
00000000004afc58	add	x2, sp, #0x30
00000000004afc5c	blr	x8
00000000004afc60	ldr	w8, [sp, #0x34]
00000000004afc64	cmp	w8, #0x0
00000000004afc68	b.le	0x4afc74
00000000004afc6c	str	w8, [sp, #0x38]
00000000004afc70	b	0x4afc80
00000000004afc74	ldr	w8, [sp, #0x38]
00000000004afc78	cmp	w8, #0x0
00000000004afc7c	b.le	0x4afd40
00000000004afc80	ldp	x8, x9, [x20, #0x10]
00000000004afc84	cmp	x28, x8
00000000004afc88	mov	x8, #-0x8
00000000004afc8c	csel	x8, x8, xzr, ne
00000000004afc90	add	x8, x28, x8
00000000004afc94	cmp	x24, x9
00000000004afc98	csel	x21, x8, x24, eq
00000000004afc9c	ldr	x0, [x26]
00000000004afca0	ldr	x8, [x0]
00000000004afca4	ldr	x8, [x8, #0x50]
00000000004afca8	blr	x8
00000000004afcac	str	x0, [sp, #0x10]
00000000004afcb0	ldr	w8, [sp, #0x3c]
00000000004afcb4	cmp	w8, #0x1
00000000004afcb8	b.lt	0x4afcd0
00000000004afcbc	ldr	x0, [x26]
00000000004afcc0	ldr	x8, [x0]
00000000004afcc4	ldr	x8, [x8, #0x60]
00000000004afcc8	blr	x8
00000000004afccc	str	x0, [sp, #0x10]
00000000004afcd0	str	xzr, [sp, #0x8]
00000000004afcd4	cbz	x0, 0x4b04b8
00000000004afcd8	ldr	w8, [x0, #0x34]
00000000004afcdc	tbnz	w8, #0x1f, 0x4afd34
00000000004afce0	ldr	x0, [x25]
00000000004afce4	ldr	x8, [x0]
00000000004afce8	ldr	x8, [x8, #0x18]
00000000004afcec	add	x1, sp, #0x34
00000000004afcf0	add	x2, sp, #0x30
00000000004afcf4	blr	x8
00000000004afcf8	ldr	x9, [x20, #0x10]
00000000004afcfc	ldr	w8, [sp, #0x34]
00000000004afd00	cmp	x25, x9
00000000004afd04	b.ne	0x4afd18
00000000004afd08	sub	w8, w8, w19
00000000004afd0c	ldr	w9, [sp, #0x30]
00000000004afd10	sub	w9, w9, w19
00000000004afd14	stp	w9, w8, [sp, #0x30]
00000000004afd18	ldr	x9, [sp, #0x10]
00000000004afd1c	ldr	w9, [x9, #0x34]
00000000004afd20	cmp	w8, w9
00000000004afd24	b.ge	0x4afdfc
00000000004afd28	ldr	x22, [sp, #0x8]
00000000004afd2c	cbz	x22, 0x4afe1c
00000000004afd30	b	0x4afeb4
00000000004afd34	mov	x22, #0x0
00000000004afd38	cbz	x22, 0x4afe1c
00000000004afd3c	b	0x4afeb4
00000000004afd40	ldr	x0, [x26]
00000000004afd44	ldr	x8, [x0]
00000000004afd48	ldr	x8, [x8, #0x50]
00000000004afd4c	blr	x8
00000000004afd50	ldp	x9, x8, [x0, #0x18]
00000000004afd54	sub	x8, x8, x9
00000000004afd58	lsr	x8, x8, #4
00000000004afd5c	cmp	w8, #0x1
00000000004afd60	b.lt	0x4b02ec
00000000004afd64	ldr	x0, [x26]
00000000004afd68	ldr	x8, [x0]
00000000004afd6c	ldr	x8, [x8, #0x50]
00000000004afd70	blr	x8
00000000004afd74	ldr	x8, [x0]
00000000004afd78	ldr	x8, [x8, #0x130]
00000000004afd7c	blr	x8
00000000004afd80	cmp	w0, #0x1
00000000004afd84	b.lt	0x4b02ec
00000000004afd88	ldr	x0, [x26]
00000000004afd8c	ldr	x8, [x0]
00000000004afd90	ldr	x8, [x8, #0x50]
00000000004afd94	blr	x8
00000000004afd98	ldp	x9, x8, [x0, #0x18]
00000000004afd9c	sub	x8, x8, x9
00000000004afda0	lsr	x9, x8, #4
00000000004afda4	subs	w21, w9, #0x1
00000000004afda8	b.lt	0x4afc80
00000000004afdac	mov	w22, #0x0
00000000004afdb0	ubfx	x23, x8, #4, #32
00000000004afdb4	ldr	x0, [x26]
00000000004afdb8	ldr	x8, [x0]
00000000004afdbc	ldr	x8, [x8, #0x50]
00000000004afdc0	blr	x8
00000000004afdc4	ldr	x8, [x0, #0x18]
00000000004afdc8	ubfiz	x9, x21, #4, #32
00000000004afdcc	ldr	x8, [x8, x9]
00000000004afdd0	cmp	x8, #0x0
00000000004afdd4	cset	w8, ne
00000000004afdd8	orr	w22, w8, w22
00000000004afddc	tbnz	w22, #0x0, 0x4afdf4
00000000004afde0	sub	x8, x23, #0x1
00000000004afde4	sub	w21, w21, #0x1
00000000004afde8	cmp	x23, #0x1
00000000004afdec	mov	x23, x8
00000000004afdf0	b.gt	0x4afdb4
00000000004afdf4	tbz	w22, #0x0, 0x4afc80
00000000004afdf8	b	0x4b02ec
00000000004afdfc	ldr	x0, [x25]
00000000004afe00	ldr	x8, [x0]
00000000004afe04	ldr	x8, [x8, #0x50]
00000000004afe08	blr	x8
00000000004afe0c	mov	x22, x0
00000000004afe10	str	x0, [sp, #0x8]
00000000004afe14	mov	x21, x25
00000000004afe18	cbnz	x22, 0x4afeb4
00000000004afe1c	ldr	w8, [sp, #0x3c]
00000000004afe20	cmp	w8, #0x1
00000000004afe24	b.ne	0x4afeb4
00000000004afe28	ldr	x8, [sp, #0x10]
00000000004afe2c	ldr	x0, [x8, #0x8]
00000000004afe30	cmp	x0, x8
00000000004afe34	b.eq	0x4afeb0
00000000004afe38	ldr	x8, [x0]
00000000004afe3c	ldr	x8, [x8, #0x50]
00000000004afe40	blr	x8
00000000004afe44	mov	x23, x0
00000000004afe48	ldr	x8, [x0]
00000000004afe4c	ldr	x8, [x8, #0x118]
00000000004afe50	blr	x8
00000000004afe54	tbnz	w0, #0x0, 0x4afeb0
00000000004afe58	ldp	x8, x9, [x23, #0x18]
00000000004afe5c	sub	x9, x9, x8
00000000004afe60	lsr	x10, x9, #4
00000000004afe64	cmp	w10, #0x1
00000000004afe68	b.lt	0x4afeb0
00000000004afe6c	ubfx	x9, x9, #4, #32
00000000004afe70	add	x9, x9, #0x1
; ... (truncated 452 instructions)
```

### `LabelGroupSuperGroup::ForceStrayConnections()`

- **符号原名**：`__ZN20LabelGroupSuperGroup21ForceStrayConnectionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：272 行

```asm
00000000004af64c	sub	sp, sp, #0x60
00000000004af650	stp	x26, x25, [sp, #0x10]
00000000004af654	stp	x24, x23, [sp, #0x20]
00000000004af658	stp	x22, x21, [sp, #0x30]
00000000004af65c	stp	x20, x19, [sp, #0x40]
00000000004af660	stp	x29, x30, [sp, #0x50]
00000000004af664	add	x29, sp, #0x50
00000000004af668	ldp	x23, x8, [x0, #0x10]
00000000004af66c	sub	x9, x8, x23
00000000004af670	cmp	x9, #0x10
00000000004af674	ccmp	x23, x8, #0x4, hs
00000000004af678	b.eq	0x4afa70
00000000004af67c	mov	x19, x0
00000000004af680	mov	w24, #0x1
00000000004af684	ldr	x0, [x23]
00000000004af688	ldr	x8, [x0]
00000000004af68c	ldr	x8, [x8, #0x70]
00000000004af690	blr	x8
00000000004af694	ldr	x0, [x23]
00000000004af698	ldr	x8, [x0]
00000000004af69c	ldr	x8, [x8, #0x18]
00000000004af6a0	add	x1, sp, #0xc
00000000004af6a4	add	x2, sp, #0x8
00000000004af6a8	blr	x8
00000000004af6ac	ldr	x8, [x19, #0x10]
00000000004af6b0	cmp	x23, x8
00000000004af6b4	b.eq	0x4af704
00000000004af6b8	ldr	w21, [sp, #0xc]
00000000004af6bc	ldr	x0, [x23]
00000000004af6c0	ldr	x8, [x0]
00000000004af6c4	ldr	x8, [x8, #0x50]
00000000004af6c8	blr	x8
00000000004af6cc	cbz	x0, 0x4af6fc
00000000004af6d0	ldr	x0, [x23]
00000000004af6d4	ldr	x8, [x0]
00000000004af6d8	ldr	x8, [x8, #0x50]
00000000004af6dc	blr	x8
00000000004af6e0	mov	x20, x0
00000000004af6e4	ldr	x0, [x23]
00000000004af6e8	ldr	x8, [x0]
00000000004af6ec	ldr	x8, [x8, #0x58]
00000000004af6f0	blr	x8
00000000004af6f4	cmp	x20, x0
00000000004af6f8	b.eq	0x4af710
00000000004af6fc	mov	w20, #0x0
00000000004af700	b	0x4af730
00000000004af704	mov	w20, #0x0
00000000004af708	mov	w21, #0x0
00000000004af70c	b	0x4af73c
00000000004af710	ldr	x0, [x23]
00000000004af714	ldr	x8, [x0]
00000000004af718	ldr	x8, [x8, #0x50]
00000000004af71c	blr	x8
00000000004af720	ldr	x8, [x0]
00000000004af724	ldr	x8, [x8, #0xe8]
00000000004af728	blr	x8
00000000004af72c	mov	x20, x0
00000000004af730	cmp	w21, #0x0
00000000004af734	cset	w8, gt
00000000004af738	orr	w21, w20, w8
00000000004af73c	ldr	x0, [x23]
00000000004af740	ldr	x8, [x0]
00000000004af744	ldr	x8, [x8, #0x50]
00000000004af748	blr	x8
00000000004af74c	cbz	w21, 0x4af7b0
00000000004af750	sub	x25, x23, #0x8
00000000004af754	ldp	x8, x9, [x0, #0x18]
00000000004af758	sub	x11, x9, x8
00000000004af75c	lsr	x9, x11, #4
00000000004af760	subs	w9, w9, #0x1
00000000004af764	b.lt	0x4af7c0
00000000004af768	mov	w10, #0x0
00000000004af76c	ubfx	x11, x11, #4, #32
00000000004af770	ubfiz	x12, x9, #4, #32
00000000004af774	ldr	x12, [x8, x12]
00000000004af778	cbz	x12, 0x4af78c
00000000004af77c	ldr	w12, [x12, #0x10]
00000000004af780	ldr	w13, [x0, #0x10]
00000000004af784	cmp	w12, w13
00000000004af788	csinc	w10, w10, wzr, ge
00000000004af78c	and	w12, w10, #0x1
00000000004af790	tbnz	w10, #0x0, 0x4af7a8
00000000004af794	sub	x13, x11, #0x1
00000000004af798	sub	w9, w9, #0x1
00000000004af79c	cmp	x11, #0x1
00000000004af7a0	mov	x11, x13
00000000004af7a4	b.gt	0x4af770
00000000004af7a8	cbnz	w20, 0x4af7c8
00000000004af7ac	b	0x4af7d8
00000000004af7b0	ldr	w8, [sp, #0xc]
00000000004af7b4	cmp	w8, #0x0
00000000004af7b8	b.gt	0x4af7e8
00000000004af7bc	b	0x4afa60
00000000004af7c0	mov	w12, #0x0
00000000004af7c4	cbz	w20, 0x4af7d8
00000000004af7c8	cbnz	w12, 0x4af7d8
00000000004af7cc	mov	w22, #0x0
00000000004af7d0	stp	w24, w24, [sp, #0x8]
00000000004af7d4	b	0x4af924
00000000004af7d8	ldr	w8, [sp, #0xc]
00000000004af7dc	cmp	w8, #0x0
00000000004af7e0	b.le	0x4afa60
00000000004af7e4	cbz	w12, 0x4af920
00000000004af7e8	add	x21, x23, #0x8
00000000004af7ec	mov	x25, x21
00000000004af7f0	ldr	x8, [x19, #0x18]
00000000004af7f4	cmp	x25, x8
00000000004af7f8	b.eq	0x4af884
00000000004af7fc	ldr	x0, [x25]
00000000004af800	ldr	x8, [x0]
00000000004af804	ldr	x8, [x8, #0x50]
00000000004af808	blr	x8
00000000004af80c	mov	x20, x0
00000000004af810	ldr	x8, [x0]
00000000004af814	ldr	x8, [x8, #0x80]
00000000004af818	blr	x8
00000000004af81c	cbz	w0, 0x4af878
00000000004af820	ldp	x8, x9, [x20, #0x18]
00000000004af824	sub	x11, x9, x8
00000000004af828	lsr	x9, x11, #4
00000000004af82c	subs	w9, w9, #0x1
00000000004af830	b.lt	0x4af918
00000000004af834	mov	w10, #0x0
00000000004af838	ubfx	x11, x11, #4, #32
00000000004af83c	ubfiz	x12, x9, #4, #32
00000000004af840	ldr	x12, [x8, x12]
00000000004af844	cbz	x12, 0x4af85c
00000000004af848	ldr	w12, [x12, #0x10]
00000000004af84c	ldr	w13, [x20, #0x10]
00000000004af850	cmp	w12, w13
00000000004af854	cset	w12, lt
00000000004af858	orr	w10, w12, w10
00000000004af85c	tbnz	w10, #0x0, 0x4af874
00000000004af860	sub	x12, x11, #0x1
00000000004af864	sub	w9, w9, #0x1
00000000004af868	cmp	x11, #0x1
00000000004af86c	mov	x11, x12
00000000004af870	b.gt	0x4af83c
00000000004af874	tbz	w10, #0x0, 0x4af918
00000000004af878	add	x25, x25, #0x8
00000000004af87c	cbz	w0, 0x4af7f0
00000000004af880	ldr	x25, [x19, #0x18]
00000000004af884	cmp	x21, x25
00000000004af888	b.eq	0x4afa60
00000000004af88c	ldr	x0, [x21]
00000000004af890	ldr	x8, [x0]
00000000004af894	ldr	x8, [x8, #0x50]
00000000004af898	blr	x8
00000000004af89c	ldp	x8, x9, [x0, #0x18]
00000000004af8a0	sub	x11, x9, x8
00000000004af8a4	lsr	x9, x11, #4
00000000004af8a8	subs	w9, w9, #0x1
00000000004af8ac	b.lt	0x4af8f4
00000000004af8b0	mov	w10, #0x0
00000000004af8b4	ubfx	x11, x11, #4, #32
00000000004af8b8	ubfiz	x12, x9, #4, #32
00000000004af8bc	ldr	x12, [x8, x12]
00000000004af8c0	cbz	x12, 0x4af8d8
00000000004af8c4	ldr	w12, [x12, #0x10]
00000000004af8c8	ldr	w13, [x0, #0x10]
00000000004af8cc	cmp	w12, w13
00000000004af8d0	cset	w12, lt
00000000004af8d4	orr	w10, w12, w10
00000000004af8d8	tbnz	w10, #0x0, 0x4af8f0
00000000004af8dc	sub	x12, x11, #0x1
00000000004af8e0	sub	w9, w9, #0x1
00000000004af8e4	cmp	x11, #0x1
00000000004af8e8	mov	x11, x12
00000000004af8ec	b.gt	0x4af8b8
00000000004af8f0	tbnz	w10, #0x0, 0x4afa60
00000000004af8f4	ldr	x8, [x0]
00000000004af8f8	ldr	x8, [x8, #0x130]
00000000004af8fc	blr	x8
00000000004af900	ldr	w8, [sp, #0xc]
00000000004af904	cmp	w0, w8
00000000004af908	b.lt	0x4afa60
00000000004af90c	mov	w22, #0x0
00000000004af910	mov	x25, x21
00000000004af914	b	0x4af924
00000000004af918	mov	w22, #0x1
00000000004af91c	b	0x4af924
00000000004af920	mov	w22, #0x0
00000000004af924	ldr	x0, [x23]
00000000004af928	ldr	x8, [x0]
00000000004af92c	ldr	x8, [x8, #0x60]
00000000004af930	blr	x8
00000000004af934	mov	x20, x0
00000000004af938	ldr	x0, [x25]
00000000004af93c	ldr	x8, [x0]
00000000004af940	ldr	x8, [x8, #0x50]
00000000004af944	blr	x8
00000000004af948	cmp	x20, #0x0
00000000004af94c	ccmp	x0, #0x0, #0x4, ne
00000000004af950	b.eq	0x4afa60
00000000004af954	mov	x21, x0
00000000004af958	ldr	w8, [x0, #0x34]
00000000004af95c	cbz	w8, 0x4afa60
00000000004af960	cbz	w22, 0x4af9d4
00000000004af964	ldr	x8, [x21]
00000000004af968	ldr	x8, [x8, #0x130]
00000000004af96c	mov	x0, x21
00000000004af970	blr	x8
00000000004af974	cmp	w0, #0x0
00000000004af978	b.gt	0x4af9d4
00000000004af97c	ldr	w8, [x21, #0x34]
00000000004af980	tbz	w8, #0x1f, 0x4af9d4
00000000004af984	ldr	x8, [x21]
00000000004af988	ldr	x8, [x8, #0x80]
00000000004af98c	mov	x0, x21
00000000004af990	blr	x8
00000000004af994	mov	x1, x0
00000000004af998	ldr	x8, [x20]
00000000004af99c	ldr	x8, [x8, #0xb0]
00000000004af9a0	mov	x0, x20
00000000004af9a4	blr	x8
00000000004af9a8	ldr	x8, [x21]
00000000004af9ac	ldr	x8, [x8, #0xb0]
00000000004af9b0	mov	x0, x21
00000000004af9b4	mov	w1, #0x0
00000000004af9b8	blr	x8
00000000004af9bc	ldr	x0, [x23]
00000000004af9c0	ldr	x8, [x0]
00000000004af9c4	ldr	x8, [x8, #0x18]
00000000004af9c8	add	x1, sp, #0xc
00000000004af9cc	add	x2, sp, #0x8
00000000004af9d0	blr	x8
00000000004af9d4	ldr	w26, [sp, #0xc]
00000000004af9d8	cmp	w26, #0x1
00000000004af9dc	b.lt	0x4afa60
00000000004af9e0	ldr	w22, [x21, #0x34]
00000000004af9e4	cmp	w22, #0x0
00000000004af9e8	b.gt	0x4afa28
00000000004af9ec	cmp	w26, #0x2
00000000004af9f0	b.lo	0x4afa24
00000000004af9f4	str	xzr, [sp]
00000000004af9f8	ldr	x0, [x25]
00000000004af9fc	ldr	x8, [x0]
00000000004afa00	ldr	x8, [x8, #0x18]
00000000004afa04	add	x1, sp, #0x4
00000000004afa08	mov	x2, sp
00000000004afa0c	blr	x8
00000000004afa10	ldr	w8, [sp]
00000000004afa14	cmp	w8, w26
00000000004afa18	ccmp	w8, #0x0, #0x4, lt
00000000004afa1c	csel	w22, w8, w26, gt
00000000004afa20	b	0x4afa28
00000000004afa24	mov	w22, #0x1
00000000004afa28	ldr	x8, [x20]
00000000004afa2c	ldr	x8, [x8, #0xf8]
00000000004afa30	mov	x0, x20
; ... (truncated 22 instructions)
```

### `LabelGroupSuperGroup::FindExtraValences(std::__1::vector<LabelGroup*, std::__1::allocator<LabelGroup*>>&)`

- **符号原名**：`__ZN20LabelGroupSuperGroup17FindExtraValencesERNSt3__16vectorIP10LabelGroupNS0_9allocatorIS3_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：82 行

```asm
00000000004af44c	sub	sp, sp, #0x60
00000000004af450	stp	x26, x25, [sp, #0x10]
00000000004af454	stp	x24, x23, [sp, #0x20]
00000000004af458	stp	x22, x21, [sp, #0x30]
00000000004af45c	stp	x20, x19, [sp, #0x40]
00000000004af460	stp	x29, x30, [sp, #0x50]
00000000004af464	add	x29, sp, #0x50
00000000004af468	ldp	x8, x9, [x0, #0x10]
00000000004af46c	sub	x9, x9, x8
00000000004af470	cmp	x9, #0x9
00000000004af474	b.lo	0x4af570
00000000004af478	mov	x19, x1
00000000004af47c	mov	x20, x0
00000000004af480	add	x21, x1, #0x10
00000000004af484	mov	w23, #0x1
00000000004af488	mov	x24, #0x7ffffffffffffff8
00000000004af48c	mov	x25, #0x1fffffffffffffff
00000000004af490	ldr	x0, [x8, x23, lsl #3]
00000000004af494	ldr	x8, [x0]
00000000004af498	ldr	x8, [x8, #0x50]
00000000004af49c	blr	x8
00000000004af4a0	mov	x22, x0
00000000004af4a4	ldr	x8, [x0]
00000000004af4a8	ldr	x8, [x8, #0x18]
00000000004af4ac	add	x1, sp, #0xc
00000000004af4b0	add	x2, sp, #0x8
00000000004af4b4	blr	x8
00000000004af4b8	ldr	w8, [sp, #0xc]
00000000004af4bc	cbz	w8, 0x4af55c
00000000004af4c0	ldp	x8, x9, [x19, #0x8]
00000000004af4c4	cmp	x8, x9
00000000004af4c8	b.eq	0x4af4d8
00000000004af4cc	str	x22, [x8], #0x8
00000000004af4d0	str	x8, [x19, #0x8]
00000000004af4d4	b	0x4af55c
00000000004af4d8	ldr	x9, [x19]
00000000004af4dc	sub	x8, x8, x9
00000000004af4e0	asr	x26, x8, #3
00000000004af4e4	add	x9, x26, #0x1
00000000004af4e8	lsr	x10, x9, #61
00000000004af4ec	cbnz	x10, 0x4af58c
00000000004af4f0	asr	x10, x8, #2
00000000004af4f4	cmp	x10, x9
00000000004af4f8	csel	x9, x10, x9, hi
00000000004af4fc	cmp	x8, x24
00000000004af500	csel	x1, x9, x25, lo
00000000004af504	cbz	x1, 0x4af514
00000000004af508	mov	x0, x21
00000000004af50c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10LabelGroupEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000004af510	b	0x4af518
00000000004af514	mov	x0, #0x0
00000000004af518	add	x9, x0, x26, lsl #3
00000000004af51c	mov	x10, x9
00000000004af520	str	x22, [x10], #0x8
00000000004af524	ldp	x11, x8, [x19]
00000000004af528	cmp	x8, x11
00000000004af52c	b.eq	0x4af544
00000000004af530	ldr	x12, [x8, #-0x8]!
00000000004af534	str	x12, [x9, #-0x8]!
00000000004af538	cmp	x8, x11
00000000004af53c	b.ne	0x4af530
00000000004af540	ldr	x8, [x19]
00000000004af544	add	x11, x0, x1, lsl #3
00000000004af548	stp	x9, x10, [x19]
00000000004af54c	str	x11, [x19, #0x10]
00000000004af550	cbz	x8, 0x4af55c
00000000004af554	mov	x0, x8
00000000004af558	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004af55c	add	w23, w23, #0x1
00000000004af560	ldp	x8, x9, [x20, #0x10]
00000000004af564	sub	x9, x9, x8
00000000004af568	cmp	x23, x9, asr #3
00000000004af56c	b.lo	0x4af490
00000000004af570	ldp	x29, x30, [sp, #0x50]
00000000004af574	ldp	x20, x19, [sp, #0x40]
00000000004af578	ldp	x22, x21, [sp, #0x30]
00000000004af57c	ldp	x24, x23, [sp, #0x20]
00000000004af580	ldp	x26, x25, [sp, #0x10]
00000000004af584	add	sp, sp, #0x60
00000000004af588	ret
00000000004af58c	mov	x0, x19
00000000004af590	bl	__ZNKSt3__16vectorIP10LabelGroupNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `LabelGroupSuperGroup::AddGroupToSuperGroup(LabelGroup*)`

- **符号原名**：`__ZN20LabelGroupSuperGroup20AddGroupToSuperGroupEP10LabelGroup`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
0000000000308d34	stp	x22, x21, [sp, #-0x30]!
0000000000308d38	stp	x20, x19, [sp, #0x10]
0000000000308d3c	stp	x29, x30, [sp, #0x20]
0000000000308d40	add	x29, sp, #0x20
0000000000308d44	mov	x21, x1
0000000000308d48	mov	x19, x0
0000000000308d4c	ldr	x9, [x0, #0x20]!
0000000000308d50	ldur	x8, [x0, #-0x8]
0000000000308d54	cmp	x8, x9
0000000000308d58	b.eq	0x308d74
0000000000308d5c	str	x21, [x8], #0x8
0000000000308d60	str	x8, [x19, #0x18]
0000000000308d64	ldp	x29, x30, [sp, #0x20]
0000000000308d68	ldp	x20, x19, [sp, #0x10]
0000000000308d6c	ldp	x22, x21, [sp], #0x30
0000000000308d70	ret
0000000000308d74	sub	x20, x0, #0x10
0000000000308d78	ldr	x9, [x20]
0000000000308d7c	sub	x8, x8, x9
0000000000308d80	asr	x22, x8, #3
0000000000308d84	add	x9, x22, #0x1
0000000000308d88	lsr	x10, x9, #61
0000000000308d8c	cbnz	x10, 0x308e08
0000000000308d90	asr	x10, x8, #2
0000000000308d94	cmp	x10, x9
0000000000308d98	csel	x9, x10, x9, hi
0000000000308d9c	mov	x10, #0x7ffffffffffffff8
0000000000308da0	mov	x11, #0x1fffffffffffffff
0000000000308da4	cmp	x8, x10
0000000000308da8	csel	x1, x9, x11, lo
0000000000308dac	cbz	x1, 0x308db8
0000000000308db0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10LabelGroupEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000308db4	b	0x308dbc
0000000000308db8	mov	x0, #0x0
0000000000308dbc	add	x9, x0, x22, lsl #3
0000000000308dc0	add	x8, x0, x1, lsl #3
0000000000308dc4	mov	x10, x9
0000000000308dc8	str	x21, [x10], #0x8
0000000000308dcc	ldp	x11, x0, [x19, #0x10]
0000000000308dd0	cmp	x0, x11
0000000000308dd4	b.eq	0x308dec
0000000000308dd8	ldr	x12, [x0, #-0x8]!
0000000000308ddc	str	x12, [x9, #-0x8]!
0000000000308de0	cmp	x0, x11
0000000000308de4	b.ne	0x308dd8
0000000000308de8	ldr	x0, [x20]
0000000000308dec	stp	x9, x10, [x19, #0x10]
0000000000308df0	str	x8, [x19, #0x20]
0000000000308df4	cbz	x0, 0x308d64
0000000000308df8	ldp	x29, x30, [sp, #0x20]
0000000000308dfc	ldp	x20, x19, [sp, #0x10]
0000000000308e00	ldp	x22, x21, [sp], #0x30
0000000000308e04	b	0x5759a4 ; symbol stub for: __ZdlPv
0000000000308e08	mov	x0, x20
0000000000308e0c	bl	__ZNKSt3__16vectorIP10LabelGroupNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `LabelGroupSuperGroup::CloneAndMap(std::__1::map<LabelGroup const*, LabelGroup*, LabelGroupCompare, std::__1::allocator<std::__1::pair<LabelGroup const* const, LabelGroup*>>>&) const`

- **符号原名**：`__ZNK20LabelGroupSuperGroup11CloneAndMapERNSt3__13mapIPK10LabelGroupPS2_17LabelGroupCompareNS0_9allocatorINS0_4pairIKS4_S5_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
00000000004af254	sub	sp, sp, #0x50
00000000004af258	stp	x22, x21, [sp, #0x20]
00000000004af25c	stp	x20, x19, [sp, #0x30]
00000000004af260	stp	x29, x30, [sp, #0x40]
00000000004af264	add	x29, sp, #0x40
00000000004af268	mov	x20, x1
00000000004af26c	mov	x21, x0
00000000004af270	mov	w0, #0x28
00000000004af274	bl	0x5759bc ; symbol stub for: __Znwm
00000000004af278	mov	x19, x0
00000000004af27c	adrp	x8, 509 ; 0x6ac000
00000000004af280	add	x8, x8, #0x998
00000000004af284	stp	x8, x0, [x0]
00000000004af288	stp	xzr, xzr, [x0, #0x18]
00000000004af28c	str	xzr, [x0, #0x10]
00000000004af290	str	x21, [sp, #0x8]
00000000004af294	add	x8, sp, #0x8
00000000004af298	str	x8, [sp, #0x18]
00000000004af29c	adrp	x2, 459 ; 0x67a000
00000000004af2a0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004af2a4	add	x1, sp, #0x8
00000000004af2a8	add	x3, sp, #0x18
00000000004af2ac	add	x4, sp, #0x10
00000000004af2b0	mov	x0, x20
00000000004af2b4	bl	__ZNSt3__16__treeINS_12__value_typeIPK10LabelGroupPS2_EENS_19__map_value_compareIS4_S6_17LabelGroupCompareLb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJOS4_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000004af2b8	str	x19, [x0, #0x28]
00000000004af2bc	ldp	x8, x22, [x21, #0x8]
00000000004af2c0	str	x8, [x19, #0x8]
00000000004af2c4	ldr	x8, [x21, #0x18]
00000000004af2c8	cmp	x22, x8
00000000004af2cc	b.eq	0x4af2f8
00000000004af2d0	ldr	x0, [x22]
00000000004af2d4	ldr	x8, [x0]
00000000004af2d8	ldr	x8, [x8, #0x40]
00000000004af2dc	mov	x1, x20
00000000004af2e0	blr	x8
00000000004af2e4	mov	x1, x0
00000000004af2e8	mov	x0, x19
00000000004af2ec	bl	__ZN20LabelGroupSuperGroup20AddGroupToSuperGroupEP10LabelGroup
00000000004af2f0	add	x22, x22, #0x8
00000000004af2f4	b	0x4af2c4
00000000004af2f8	mov	x0, x19
00000000004af2fc	ldp	x29, x30, [sp, #0x40]
00000000004af300	ldp	x20, x19, [sp, #0x30]
00000000004af304	ldp	x22, x21, [sp, #0x20]
00000000004af308	add	sp, sp, #0x50
00000000004af30c	ret
00000000004af310	b	0x4af314
00000000004af314	mov	x20, x0
00000000004af318	ldr	x8, [x19]
00000000004af31c	ldr	x8, [x8, #0x10]
00000000004af320	mov	x0, x19
00000000004af324	blr	x8
00000000004af328	mov	x0, x20
00000000004af32c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelGroupSuperGroup::ReplaceConnections(std::__1::map<LabelGroup const*, LabelGroup*, LabelGroupCompare, std::__1::allocator<std::__1::pair<LabelGroup const* const, LabelGroup*>>> const&)`

- **符号原名**：`__ZN20LabelGroupSuperGroup18ReplaceConnectionsERKNSt3__13mapIPK10LabelGroupPS2_17LabelGroupCompareNS0_9allocatorINS0_4pairIKS4_S5_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
00000000004af330	stp	x22, x21, [sp, #-0x30]!
00000000004af334	stp	x20, x19, [sp, #0x10]
00000000004af338	stp	x29, x30, [sp, #0x20]
00000000004af33c	add	x29, sp, #0x20
00000000004af340	mov	x20, x1
00000000004af344	mov	x19, x0
00000000004af348	ldp	x21, x8, [x0, #0x10]
00000000004af34c	cmp	x21, x8
00000000004af350	b.eq	0x4af370
00000000004af354	ldr	x0, [x21], #0x8
00000000004af358	ldr	x8, [x0]
00000000004af35c	ldr	x8, [x8, #0x48]
00000000004af360	mov	x1, x20
00000000004af364	blr	x8
00000000004af368	ldr	x8, [x19, #0x18]
00000000004af36c	b	0x4af34c
00000000004af370	ldr	x9, [x20, #0x8]!
00000000004af374	cbz	x9, 0x4af3f4
00000000004af378	ldr	x8, [x19, #0x8]
00000000004af37c	mov	x10, x20
00000000004af380	mov	x11, x9
00000000004af384	ldr	x12, [x11, #0x20]
00000000004af388	add	x13, x11, #0x8
00000000004af38c	cmp	x12, x8
00000000004af390	csel	x12, x13, x11, lo
00000000004af394	csel	x10, x10, x11, lo
00000000004af398	ldr	x11, [x12]
00000000004af39c	cbnz	x11, 0x4af384
00000000004af3a0	cmp	x10, x20
00000000004af3a4	b.eq	0x4af3f4
00000000004af3a8	ldr	x10, [x10, #0x20]
00000000004af3ac	cmp	x8, x10
00000000004af3b0	b.lo	0x4af3f4
00000000004af3b4	mov	x10, x20
00000000004af3b8	ldr	x11, [x9, #0x20]
00000000004af3bc	add	x12, x9, #0x8
00000000004af3c0	cmp	x11, x8
00000000004af3c4	csel	x11, x12, x9, lo
00000000004af3c8	csel	x10, x10, x9, lo
00000000004af3cc	ldr	x9, [x11]
00000000004af3d0	cbnz	x9, 0x4af3b8
00000000004af3d4	cmp	x10, x20
00000000004af3d8	b.eq	0x4af3e8
00000000004af3dc	ldr	x9, [x10, #0x20]
00000000004af3e0	cmp	x8, x9
00000000004af3e4	b.hs	0x4af3ec
00000000004af3e8	mov	x10, x20
00000000004af3ec	ldr	x8, [x10, #0x28]
00000000004af3f0	str	x8, [x19, #0x8]
00000000004af3f4	ldp	x29, x30, [sp, #0x20]
00000000004af3f8	ldp	x20, x19, [sp, #0x10]
00000000004af3fc	ldp	x22, x21, [sp], #0x30
00000000004af400	ret
```

### `LabelGroupSuperGroup::LastAvailableGroup()`

- **符号原名**：`__ZN20LabelGroupSuperGroup18LastAvailableGroupEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000004af0a4	sub	sp, sp, #0x40
00000000004af0a8	stp	x22, x21, [sp, #0x10]
00000000004af0ac	stp	x20, x19, [sp, #0x20]
00000000004af0b0	stp	x29, x30, [sp, #0x30]
00000000004af0b4	add	x29, sp, #0x30
00000000004af0b8	ldp	x21, x8, [x0, #0x10]
00000000004af0bc	cmp	x21, x8
00000000004af0c0	b.eq	0x4af12c
00000000004af0c4	mov	x19, x0
00000000004af0c8	mov	x20, #0x0
00000000004af0cc	ldr	x0, [x21]
00000000004af0d0	ldr	x8, [x0]
00000000004af0d4	ldr	x8, [x8, #0x18]
00000000004af0d8	add	x1, sp, #0xc
00000000004af0dc	add	x2, sp, #0x8
00000000004af0e0	blr	x8
00000000004af0e4	ldp	w8, w9, [sp, #0x8]
00000000004af0e8	cmp	w8, #0x0
00000000004af0ec	ccmp	w9, #0x1, #0x0, le
00000000004af0f0	b.lt	0x4af118
00000000004af0f4	ldr	x0, [x21]
00000000004af0f8	ldr	x8, [x0]
00000000004af0fc	ldr	x8, [x8, #0x60]
00000000004af100	blr	x8
00000000004af104	ldr	w8, [sp, #0xc]
00000000004af108	cmp	x20, #0x0
00000000004af10c	csel	x20, x0, x20, eq
00000000004af110	cmp	w8, #0x1
00000000004af114	b.ge	0x4af134
00000000004af118	add	x21, x21, #0x8
00000000004af11c	ldr	x8, [x19, #0x18]
00000000004af120	cmp	x21, x8
00000000004af124	b.ne	0x4af0cc
00000000004af128	b	0x4af138
00000000004af12c	mov	x20, #0x0
00000000004af130	b	0x4af138
00000000004af134	mov	x20, x0
00000000004af138	mov	x0, x20
00000000004af13c	ldp	x29, x30, [sp, #0x30]
00000000004af140	ldp	x20, x19, [sp, #0x20]
00000000004af144	ldp	x22, x21, [sp, #0x10]
00000000004af148	add	sp, sp, #0x40
00000000004af14c	ret
```

### `LabelGroupSuperGroup::GetAvailableValences(int*, int*) const`

- **符号原名**：`__ZNK20LabelGroupSuperGroup20GetAvailableValencesEPiS0_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000004af004	sub	sp, sp, #0x50
00000000004af008	stp	x24, x23, [sp, #0x10]
00000000004af00c	stp	x22, x21, [sp, #0x20]
00000000004af010	stp	x20, x19, [sp, #0x30]
00000000004af014	stp	x29, x30, [sp, #0x40]
00000000004af018	add	x29, sp, #0x40
00000000004af01c	mov	x20, x2
00000000004af020	mov	x19, x1
00000000004af024	ldp	x8, x9, [x0, #0x10]
00000000004af028	cmp	x9, x8
00000000004af02c	b.eq	0x4af080
00000000004af030	mov	x21, x0
00000000004af034	mov	x23, #0x0
00000000004af038	mov	w22, #0x0
00000000004af03c	ldr	x0, [x8, x23, lsl #3]
00000000004af040	ldr	x8, [x0]
00000000004af044	ldr	x8, [x8, #0x18]
00000000004af048	add	x1, sp, #0xc
00000000004af04c	add	x2, sp, #0x8
00000000004af050	blr	x8
00000000004af054	ldr	w8, [sp, #0xc]
00000000004af058	add	w22, w8, w22
00000000004af05c	add	x23, x23, #0x1
00000000004af060	ldp	x8, x9, [x21, #0x10]
00000000004af064	sub	x9, x9, x8
00000000004af068	cmp	x23, x9, asr #3
00000000004af06c	b.lo	0x4af03c
00000000004af070	tst	w22, #0x1
00000000004af074	mov	w8, #0x1
00000000004af078	cinc	w8, w8, eq
00000000004af07c	cbnz	w22, 0x4af084
00000000004af080	mov	w8, #0x0
00000000004af084	str	w8, [x20]
00000000004af088	str	w8, [x19]
00000000004af08c	ldp	x29, x30, [sp, #0x40]
00000000004af090	ldp	x20, x19, [sp, #0x30]
00000000004af094	ldp	x22, x21, [sp, #0x20]
00000000004af098	ldp	x24, x23, [sp, #0x10]
00000000004af09c	add	sp, sp, #0x50
00000000004af0a0	ret
```

### `LabelGroupSuperGroup::Clone() const`

- **符号原名**：`__ZNK20LabelGroupSuperGroup5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000004af1d8	sub	sp, sp, #0x40
00000000004af1dc	stp	x20, x19, [sp, #0x20]
00000000004af1e0	stp	x29, x30, [sp, #0x30]
00000000004af1e4	add	x29, sp, #0x30
00000000004af1e8	add	x8, sp, #0x8
00000000004af1ec	add	x8, x8, #0x8
00000000004af1f0	stp	xzr, xzr, [sp, #0x10]
00000000004af1f4	str	x8, [sp, #0x8]
00000000004af1f8	ldr	x8, [x0]
00000000004af1fc	ldr	x8, [x8, #0x40]
00000000004af200	add	x1, sp, #0x8
00000000004af204	blr	x8
00000000004af208	mov	x19, x0
00000000004af20c	ldr	x8, [x0]
00000000004af210	ldr	x8, [x8, #0x48]
00000000004af214	add	x1, sp, #0x8
00000000004af218	blr	x8
00000000004af21c	ldr	x1, [sp, #0x10]
00000000004af220	add	x0, sp, #0x8
00000000004af224	bl	__ZNSt3__16__treeINS_12__value_typeIPK10LabelGroupPS2_EENS_19__map_value_compareIS4_S6_17LabelGroupCompareLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000004af228	mov	x0, x19
00000000004af22c	ldp	x29, x30, [sp, #0x30]
00000000004af230	ldp	x20, x19, [sp, #0x20]
00000000004af234	add	sp, sp, #0x40
00000000004af238	ret
00000000004af23c	mov	x19, x0
00000000004af240	ldr	x1, [sp, #0x10]
00000000004af244	add	x0, sp, #0x8
00000000004af248	bl	__ZNSt3__16__treeINS_12__value_typeIPK10LabelGroupPS2_EENS_19__map_value_compareIS4_S6_17LabelGroupCompareLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000004af24c	mov	x0, x19
00000000004af250	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelGroupSuperGroup::~LabelGroupSuperGroup()`

- **符号原名**：`__ZN20LabelGroupSuperGroupD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
00000000004af150	stp	x20, x19, [sp, #-0x20]!
00000000004af154	stp	x29, x30, [sp, #0x10]
00000000004af158	add	x29, sp, #0x10
00000000004af15c	mov	x19, x0
00000000004af160	adrp	x8, 509 ; 0x6ac000
00000000004af164	add	x8, x8, #0x998
00000000004af168	str	x8, [x0]
00000000004af16c	ldp	x20, x8, [x0, #0x10]
00000000004af170	cmp	x20, x8
00000000004af174	b.eq	0x4af1a0
00000000004af178	ldr	x0, [x20]
00000000004af17c	cbz	x0, 0x4af190
00000000004af180	ldr	x8, [x0]
00000000004af184	ldr	x8, [x8, #0x10]
00000000004af188	blr	x8
00000000004af18c	ldr	x8, [x19, #0x18]
00000000004af190	add	x20, x20, #0x8
00000000004af194	cmp	x20, x8
00000000004af198	b.ne	0x4af178
00000000004af19c	ldr	x20, [x19, #0x10]
00000000004af1a0	cbz	x20, 0x4af1b0
00000000004af1a4	str	x20, [x19, #0x18]
00000000004af1a8	mov	x0, x20
00000000004af1ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004af1b0	mov	x0, x19
00000000004af1b4	ldp	x29, x30, [sp, #0x10]
00000000004af1b8	ldp	x20, x19, [sp], #0x20
00000000004af1bc	ret
```

### `LabelGroupSuperGroup::ConvertLGNode(AtomBondTable&)`

- **符号原名**：`__ZN20LabelGroupSuperGroup13ConvertLGNodeER13AtomBondTable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
00000000004af594	stp	x22, x21, [sp, #-0x30]!
00000000004af598	stp	x20, x19, [sp, #0x10]
00000000004af59c	stp	x29, x30, [sp, #0x20]
00000000004af5a0	add	x29, sp, #0x20
00000000004af5a4	ldp	x9, x8, [x0, #0x10]
00000000004af5a8	cmp	x8, x9
00000000004af5ac	b.eq	0x4af5e8
00000000004af5b0	mov	x19, x1
00000000004af5b4	mov	x20, x0
00000000004af5b8	mov	x21, #0x0
00000000004af5bc	ldr	x0, [x9, x21, lsl #3]
00000000004af5c0	cbz	x0, 0x4af5d8
00000000004af5c4	ldr	x8, [x0]
00000000004af5c8	ldr	x8, [x8, #0x30]
00000000004af5cc	mov	x1, x19
00000000004af5d0	blr	x8
00000000004af5d4	ldp	x9, x8, [x20, #0x10]
00000000004af5d8	add	x21, x21, #0x1
00000000004af5dc	sub	x10, x8, x9
00000000004af5e0	cmp	x21, x10, asr #3
00000000004af5e4	b.lo	0x4af5bc
00000000004af5e8	ldp	x29, x30, [sp, #0x20]
00000000004af5ec	ldp	x20, x19, [sp, #0x10]
00000000004af5f0	ldp	x22, x21, [sp], #0x30
00000000004af5f4	ret
```

### `LabelGroupSuperGroup::CheckLabelGroup()`

- **符号原名**：`__ZN20LabelGroupSuperGroup15CheckLabelGroupEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000004af5f8	stp	x20, x19, [sp, #-0x20]!
00000000004af5fc	stp	x29, x30, [sp, #0x10]
00000000004af600	add	x29, sp, #0x10
00000000004af604	ldp	x9, x8, [x0, #0x10]
00000000004af608	cmp	x8, x9
00000000004af60c	b.eq	0x4af640
00000000004af610	mov	x19, x0
00000000004af614	mov	x20, #0x0
00000000004af618	ldr	x0, [x9, x20, lsl #3]
00000000004af61c	cbz	x0, 0x4af630
00000000004af620	ldr	x8, [x0]
00000000004af624	ldr	x8, [x8, #0x78]
00000000004af628	blr	x8
00000000004af62c	ldp	x9, x8, [x19, #0x10]
00000000004af630	add	x20, x20, #0x1
00000000004af634	sub	x10, x8, x9
00000000004af638	cmp	x20, x10, asr #3
00000000004af63c	b.lo	0x4af618
00000000004af640	ldp	x29, x30, [sp, #0x10]
00000000004af644	ldp	x20, x19, [sp], #0x20
00000000004af648	ret
```

### `LabelGroupSuperGroup::FirstRealGroup()`

- **符号原名**：`__ZN20LabelGroupSuperGroup14FirstRealGroupEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000004af404	ldp	x8, x9, [x0, #0x10]
00000000004af408	cmp	x9, x8
00000000004af40c	b.eq	0x4af420
00000000004af410	ldr	x0, [x8]
00000000004af414	ldr	x8, [x0]
00000000004af418	ldr	x1, [x8, #0x50]
00000000004af41c	br	x1
00000000004af420	mov	x0, #0x0
00000000004af424	ret
```

### `LabelGroupSuperGroup::LastRealGroup()`

- **符号原名**：`__ZN20LabelGroupSuperGroup13LastRealGroupEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000004af428	ldp	x9, x8, [x0, #0x10]
00000000004af42c	cmp	x8, x9
00000000004af430	b.eq	0x4af444
00000000004af434	ldur	x0, [x8, #-0x8]
00000000004af438	ldr	x8, [x0]
00000000004af43c	ldr	x1, [x8, #0x58]
00000000004af440	br	x1
00000000004af444	mov	x0, #0x0
00000000004af448	ret
```

### `LabelGroupSuperGroup::LabelGroupSuperGroup()`

- **符号原名**：`__ZN20LabelGroupSuperGroupC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000004aefd4	adrp	x8, 510 ; 0x6ac000
00000000004aefd8	add	x8, x8, #0x998
00000000004aefdc	stp	x8, x0, [x0]
00000000004aefe0	stp	xzr, xzr, [x0, #0x18]
00000000004aefe4	str	xzr, [x0, #0x10]
00000000004aefe8	ret
```

### `LabelGroupSuperGroup::LabelGroupSuperGroup()`

- **符号原名**：`__ZN20LabelGroupSuperGroupC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000004aefec	adrp	x8, 510 ; 0x6ac000
00000000004aeff0	add	x8, x8, #0x998
00000000004aeff4	stp	x8, x0, [x0]
00000000004aeff8	stp	xzr, xzr, [x0, #0x18]
00000000004aeffc	str	xzr, [x0, #0x10]
00000000004af000	ret
```

### `LabelGroupSuperGroup::~LabelGroupSuperGroup()`

- **符号原名**：`__ZN20LabelGroupSuperGroupD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004af1c4	stp	x29, x30, [sp, #-0x10]!
00000000004af1c8	mov	x29, sp
00000000004af1cc	bl	__ZN20LabelGroupSuperGroupD2Ev
00000000004af1d0	ldp	x29, x30, [sp], #0x10
00000000004af1d4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

