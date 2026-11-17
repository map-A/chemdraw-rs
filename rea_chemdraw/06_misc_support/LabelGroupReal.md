# 类反汇编规范：`LabelGroupReal`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：24

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LabelGroupReal::~LabelGroupReal()` | 16 | Medium |
| `LabelGroupReal::CloneAndMap(std::__1::map<LabelGroup const*, LabelGroup*, LabelGroupCompare, std::__1::allocator<std::__1::pair<LabelGroup const* const, LabelGroup*>>>&) const` | 28 | Medium |
| `LabelGroupReal::FirstRealGroup()` | 1 | Trivial/Inline |
| `LabelGroupReal::LastRealGroup()` | 1 | Trivial/Inline |
| `LabelGroupReal::LastAvailableGroup()` | 1 | Trivial/Inline |
| `LabelGroupReal::ForceStrayConnections()` | 1 | Trivial/Inline |
| `LabelGroupReal::SetRequiredOrder(int)` | 3 | Trivial/Inline |
| `LabelGroupReal::GetConnectionNodeNumber(int) const` | 2 | Trivial/Inline |
| `LabelGroupReal::IsHydrogen() const` | 2 | Trivial/Inline |
| `LabelGroupReal::GetStartChar() const` | 2 | Trivial/Inline |
| `LabelGroupReal::GetHydrogenCount() const` | 2 | Trivial/Inline |
| `LabelGroupReal::SaveAtomsAndBonds()` | 66 | Complex |
| `LabelGroupReal::RestoreAtomsAndBonds()` | 13 | Medium |
| `LabelGroupReal::GetAtomicNumber() const` | 2 | Trivial/Inline |
| `LabelGroupReal::Element() const` | 2 | Trivial/Inline |
| `LabelGroupReal::BuildGroupBonds(int)` | 1 | Trivial/Inline |
| `LabelGroupReal::AddConnection(LabelGroupReal*, int, preferredConnection)` | 66 | Complex |
| `LabelGroupReal::CopyConnectionsFrom(LabelGroupReal const*)` | 3 | Trivial/Inline |
| `LabelGroupReal::CheckLabelGroup()` | 176 | Complex |
| `LabelGroupReal::ReplaceConnections(std::__1::map<LabelGroup const*, LabelGroup*, LabelGroupCompare, std::__1::allocator<std::__1::pair<LabelGroup const* const, LabelGroup*>>> const&)` | 94 | Complex |
| `LabelGroupReal::SetBondOrder(unsigned long, int)` | 20 | Medium |
| `LabelGroupReal::HookUpConnectionBonds(AtomBondTable&)` | 300 | Complex |
| `LabelGroupReal::~LabelGroupReal()` | 1 | Trivial/Inline |
| `LabelGroupReal::~LabelGroupReal()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LabelGroupReal::HookUpConnectionBonds(AtomBondTable&)`

- **符号原名**：`__ZN14LabelGroupReal21HookUpConnectionBondsER13AtomBondTable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：300 行

```asm
00000000004aeb24	sub	sp, sp, #0xa0
00000000004aeb28	stp	x28, x27, [sp, #0x40]
00000000004aeb2c	stp	x26, x25, [sp, #0x50]
00000000004aeb30	stp	x24, x23, [sp, #0x60]
00000000004aeb34	stp	x22, x21, [sp, #0x70]
00000000004aeb38	stp	x20, x19, [sp, #0x80]
00000000004aeb3c	stp	x29, x30, [sp, #0x90]
00000000004aeb40	add	x29, sp, #0x90
00000000004aeb44	ldp	x8, x9, [x0, #0x18]
00000000004aeb48	sub	x9, x9, x8
00000000004aeb4c	lsr	x9, x9, #4
00000000004aeb50	cmp	w9, #0x1
00000000004aeb54	b.lt	0x4aeeac
00000000004aeb58	mov	x19, x1
00000000004aeb5c	mov	x20, x0
00000000004aeb60	mov	x21, #0x0
00000000004aeb64	add	x10, x1, #0x18
00000000004aeb68	add	x9, x1, #0x28
00000000004aeb6c	stp	x10, x9, [sp]
00000000004aeb70	mov	w27, #0xd0
00000000004aeb74	lsl	x9, x21, #4
00000000004aeb78	ldr	x24, [x8, x9]
00000000004aeb7c	ldr	x8, [x20]
00000000004aeb80	ldr	x8, [x8, #0x110]
00000000004aeb84	mov	x0, x20
00000000004aeb88	mov	x1, x21
00000000004aeb8c	blr	x8
00000000004aeb90	sxtw	x25, w0
00000000004aeb94	ldr	x28, [x19]
00000000004aeb98	cbz	x24, 0x4aebe8
00000000004aeb9c	ldr	x8, [x24]
00000000004aeba0	ldr	x8, [x8, #0x50]
00000000004aeba4	mov	x0, x24
00000000004aeba8	blr	x8
00000000004aebac	ldp	x9, x8, [x0, #0x18]
00000000004aebb0	sub	x10, x8, x9
00000000004aebb4	lsr	x8, x10, #4
00000000004aebb8	cmp	w8, #0x1
00000000004aebbc	b.lt	0x4aec5c
00000000004aebc0	mov	x1, #0x0
00000000004aebc4	ubfx	x10, x10, #4, #32
00000000004aebc8	ldr	x11, [x9]
00000000004aebcc	cmp	x11, x20
00000000004aebd0	b.eq	0x4aec60
00000000004aebd4	add	x1, x1, #0x1
00000000004aebd8	add	x9, x9, #0x10
00000000004aebdc	cmp	x10, x1
00000000004aebe0	b.ne	0x4aebc8
00000000004aebe4	b	0x4aef54
00000000004aebe8	smaddl	x8, w25, w27, x28
00000000004aebec	ldp	x1, x2, [x8, #0x38]
00000000004aebf0	add	x0, sp, #0x10
00000000004aebf4	bl	__ZNSt3__113unordered_setIiNS_4hashIiEENS_8equal_toIiEENS_9allocatorIiEEEC2INS_11__wrap_iterIPiEEEET_SC_
00000000004aebf8	str	wzr, [sp, #0x3c]
00000000004aebfc	ldp	x22, x8, [x19, #0x18]
00000000004aec00	cmp	x22, x8
00000000004aec04	b.eq	0x4aeecc
00000000004aec08	mov	w9, #0x0
00000000004aec0c	ldrsh	w10, [x22]
00000000004aec10	tbz	w10, #0x1f, 0x4aeef8
00000000004aec14	ldrsh	w10, [x22, #0x2]
00000000004aec18	cmp	w25, w10
00000000004aec1c	b.ne	0x4aec38
00000000004aec20	add	x0, sp, #0x10
00000000004aec24	add	x1, sp, #0x3c
00000000004aec28	bl	__ZNKSt3__112__hash_tableIiNS_4hashIiEENS_8equal_toIiEENS_9allocatorIiEEE4findIiEENS_21__hash_const_iteratorIPNS_11__hash_nodeIiPvEEEERKT_
00000000004aec2c	cbz	x0, 0x4aec50
00000000004aec30	ldr	w9, [sp, #0x3c]
00000000004aec34	ldr	x8, [x19, #0x20]
00000000004aec38	add	w9, w9, #0x1
00000000004aec3c	str	w9, [sp, #0x3c]
00000000004aec40	add	x22, x22, #0x6
00000000004aec44	cmp	x22, x8
00000000004aec48	b.ne	0x4aec0c
00000000004aec4c	b	0x4aeecc
00000000004aec50	add	x0, sp, #0x10
00000000004aec54	bl	__ZNSt3__112__hash_tableIiNS_4hashIiEENS_8equal_toIiEENS_9allocatorIiEEED2Ev
00000000004aec58	b	0x4aedd8
00000000004aec5c	mov	w1, #0x0
00000000004aec60	cmp	w1, w8
00000000004aec64	b.eq	0x4aef54
00000000004aec68	ldr	x8, [x0]
00000000004aec6c	ldr	x8, [x8, #0x110]
00000000004aec70	blr	x8
00000000004aec74	mov	x24, x0
00000000004aec78	ldp	x9, x8, [x19, #0x18]
00000000004aec7c	subs	x10, x8, x9
00000000004aec80	mov	x11, #-0x5555555555555556
00000000004aec84	movk	x11, #0xaaab
00000000004aec88	movk	x11, #0x2aaa, lsl #48
00000000004aec8c	smulh	x10, x10, x11
00000000004aec90	add	x22, x10, x10, lsr #63
00000000004aec94	mov	x15, #-0x5555555555555556
00000000004aec98	movk	x15, #0x2aaa, lsl #48
00000000004aec9c	b.eq	0x4aece8
00000000004aeca0	sub	w10, w22, #0x1
00000000004aeca4	mov	x12, x8
00000000004aeca8	mov	x11, x8
00000000004aecac	ldrsh	w13, [x11, #-0x6]!
00000000004aecb0	cmp	w25, w13
00000000004aecb4	b.ne	0x4aecc4
00000000004aecb8	ldursh	w14, [x12, #-0x4]
00000000004aecbc	cmp	w24, w14
00000000004aecc0	b.eq	0x4aed2c
00000000004aecc4	cmp	w24, w13
00000000004aecc8	b.ne	0x4aecd8
00000000004aeccc	ldursh	w12, [x12, #-0x4]
00000000004aecd0	cmp	w25, w12
00000000004aecd4	b.eq	0x4aed2c
00000000004aecd8	sub	w10, w10, #0x1
00000000004aecdc	mov	x12, x11
00000000004aece0	cmp	x11, x9
00000000004aece4	b.ne	0x4aecac
00000000004aece8	str	w22, [sp, #0x3c]
00000000004aecec	ldr	x9, [x20, #0x18]
00000000004aecf0	add	x9, x9, x21, lsl #4
00000000004aecf4	ldrb	w26, [x9, #0x8]
00000000004aecf8	cmp	w26, #0x1
00000000004aecfc	cset	w23, eq
00000000004aed00	ldr	x9, [sp, #0x8]
00000000004aed04	ldr	x9, [x9]
00000000004aed08	cmp	x8, x9
00000000004aed0c	b.eq	0x4aed34
00000000004aed10	strh	w25, [x8]
00000000004aed14	strh	w24, [x8, #0x2]
00000000004aed18	strb	w26, [x8, #0x4]
00000000004aed1c	strb	w23, [x8, #0x5]
00000000004aed20	add	x8, x8, #0x6
00000000004aed24	str	x8, [x19, #0x20]
00000000004aed28	b	0x4aedd8
00000000004aed2c	str	w10, [sp, #0x3c]
00000000004aed30	b	0x4aedd8
00000000004aed34	add	x8, x22, #0x1
00000000004aed38	cmp	x8, x15
00000000004aed3c	b.hi	0x4aef94
00000000004aed40	lsl	x9, x22, #1
00000000004aed44	cmp	x9, x8
00000000004aed48	csel	x8, x9, x8, hi
00000000004aed4c	mov	x9, #0x5555555555555555
00000000004aed50	movk	x9, #0x1555, lsl #48
00000000004aed54	cmp	x22, x9
00000000004aed58	csel	x1, x8, x15, lo
00000000004aed5c	cbz	x1, 0x4aed6c
00000000004aed60	ldr	x0, [sp, #0x8]
00000000004aed64	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI12BondTabEntryEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000004aed68	b	0x4aed70
00000000004aed6c	mov	x0, #0x0
00000000004aed70	mov	w8, #0x6
00000000004aed74	madd	x9, x22, x8, x0
00000000004aed78	strh	w25, [x9]
00000000004aed7c	strh	w24, [x9, #0x2]
00000000004aed80	strb	w26, [x9, #0x4]
00000000004aed84	strb	w23, [x9, #0x5]
00000000004aed88	ldp	x11, x8, [x19, #0x18]
00000000004aed8c	mov	x10, x9
00000000004aed90	cmp	x8, x11
00000000004aed94	b.eq	0x4aedb8
00000000004aed98	ldr	w12, [x8, #-0x6]!
00000000004aed9c	ldrh	w13, [x8, #0x4]
00000000004aeda0	str	w12, [x10, #-0x6]!
00000000004aeda4	strh	w13, [x10, #0x4]
00000000004aeda8	cmp	x8, x11
00000000004aedac	b.ne	0x4aed98
00000000004aedb0	ldr	x8, [sp]
00000000004aedb4	ldr	x8, [x8]
00000000004aedb8	mov	w11, #0x6
00000000004aedbc	madd	x11, x1, x11, x0
00000000004aedc0	add	x9, x9, #0x6
00000000004aedc4	stp	x10, x9, [x19, #0x18]
00000000004aedc8	str	x11, [x19, #0x28]
00000000004aedcc	cbz	x8, 0x4aedd8
00000000004aedd0	mov	x0, x8
00000000004aedd4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004aedd8	smaddl	x24, w25, w27, x28
00000000004aeddc	ldr	x8, [x24, #0x48]!
00000000004aede0	mov	x28, x24
00000000004aede4	ldr	x9, [x28, #-0x8]!
00000000004aede8	cmp	x9, x8
00000000004aedec	b.eq	0x4aee00
00000000004aedf0	ldr	w8, [sp, #0x3c]
00000000004aedf4	str	w8, [x9], #0x4
00000000004aedf8	str	x9, [x28]
00000000004aedfc	b	0x4aee94
00000000004aee00	sub	x25, x24, #0x10
00000000004aee04	ldr	x0, [x25]
00000000004aee08	sub	x8, x9, x0
00000000004aee0c	asr	x22, x8, #2
00000000004aee10	add	x10, x22, #0x1
00000000004aee14	lsr	x11, x10, #62
00000000004aee18	cbnz	x11, 0x4aef8c
00000000004aee1c	asr	x11, x8, #1
00000000004aee20	cmp	x11, x10
00000000004aee24	csel	x10, x11, x10, hi
00000000004aee28	mov	x11, #0x7ffffffffffffffc
00000000004aee2c	cmp	x8, x11
00000000004aee30	mov	x8, #0x3fffffffffffffff
00000000004aee34	csel	x1, x10, x8, lo
00000000004aee38	cbz	x1, 0x4aee54
00000000004aee3c	mov	x0, x24
00000000004aee40	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000004aee44	mov	x8, x0
00000000004aee48	ldr	x9, [x28]
00000000004aee4c	ldr	x0, [x25]
00000000004aee50	b	0x4aee58
00000000004aee54	mov	x8, #0x0
00000000004aee58	add	x10, x8, x22, lsl #2
00000000004aee5c	ldr	w12, [sp, #0x3c]
00000000004aee60	mov	x11, x10
00000000004aee64	str	w12, [x11], #0x4
00000000004aee68	cmp	x9, x0
00000000004aee6c	b.eq	0x4aee7c
00000000004aee70	ldr	w12, [x9, #-0x4]!
00000000004aee74	str	w12, [x10, #-0x4]!
00000000004aee78	b	0x4aee68
00000000004aee7c	str	x10, [x25]
00000000004aee80	add	x8, x8, x1, lsl #2
00000000004aee84	str	x11, [x28]
00000000004aee88	str	x8, [x24]
00000000004aee8c	cbz	x0, 0x4aee94
00000000004aee90	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004aee94	add	x21, x21, #0x1
00000000004aee98	ldp	x8, x9, [x20, #0x18]
00000000004aee9c	sub	x9, x9, x8
00000000004aeea0	lsr	x9, x9, #4
00000000004aeea4	cmp	x21, w9, sxtw
00000000004aeea8	b.lt	0x4aeb74
00000000004aeeac	ldp	x29, x30, [sp, #0x90]
00000000004aeeb0	ldp	x20, x19, [sp, #0x80]
00000000004aeeb4	ldp	x22, x21, [sp, #0x70]
00000000004aeeb8	ldp	x24, x23, [sp, #0x60]
00000000004aeebc	ldp	x26, x25, [sp, #0x50]
00000000004aeec0	ldp	x28, x27, [sp, #0x40]
00000000004aeec4	add	sp, sp, #0xa0
00000000004aeec8	ret
00000000004aeecc	mov	w0, #0x38
00000000004aeed0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004aeed4	mov	x19, x0
00000000004aeed8	adrp	x8, 463 ; 0x67d000
00000000004aeedc	add	x8, x8, #0xd78
00000000004aeee0	add	x8, x8, #0x10
00000000004aeee4	str	x8, [x0], #0x8
00000000004aeee8	adrp	x1, 358 ; 0x614000
00000000004aeeec	add	x1, x1, #0xcff ; literal pool for: ""
00000000004aeef0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004aeef4	b	0x4aef20
00000000004aeef8	mov	w0, #0x38
00000000004aeefc	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004aef00	mov	x19, x0
00000000004aef04	adrp	x8, 463 ; 0x67d000
00000000004aef08	add	x8, x8, #0xd78
; ... (truncated 50 instructions)
```

### `LabelGroupReal::CheckLabelGroup()`

- **符号原名**：`__ZN14LabelGroupReal15CheckLabelGroupEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：176 行

```asm
00000000004ae69c	sub	sp, sp, #0x40
00000000004ae6a0	stp	x22, x21, [sp, #0x10]
00000000004ae6a4	stp	x20, x19, [sp, #0x20]
00000000004ae6a8	stp	x29, x30, [sp, #0x30]
00000000004ae6ac	add	x29, sp, #0x30
00000000004ae6b0	mov	x19, x0
00000000004ae6b4	ldr	x8, [x0]
00000000004ae6b8	ldr	x8, [x8, #0x18]
00000000004ae6bc	add	x1, sp, #0xc
00000000004ae6c0	add	x2, sp, #0x8
00000000004ae6c4	blr	x8
00000000004ae6c8	ldr	x8, [x19]
00000000004ae6cc	ldr	x8, [x8, #0x20]
00000000004ae6d0	add	x1, sp, #0xc
00000000004ae6d4	add	x2, sp, #0x8
00000000004ae6d8	mov	x0, x19
00000000004ae6dc	blr	x8
00000000004ae6e0	ldr	w8, [sp, #0xc]
00000000004ae6e4	cbz	w8, 0x4ae78c
00000000004ae6e8	ldr	x8, [x19]
00000000004ae6ec	ldr	x8, [x8, #0x98]
00000000004ae6f0	mov	x0, x19
00000000004ae6f4	blr	x8
00000000004ae6f8	cmp	w0, #0x1
00000000004ae6fc	b.lt	0x4ae784
00000000004ae700	ldr	x8, [x19]
00000000004ae704	ldr	x8, [x8, #0x98]
00000000004ae708	mov	x0, x19
00000000004ae70c	blr	x8
00000000004ae710	ldr	w1, [sp, #0xc]
00000000004ae714	cmp	w1, w0, lsl #1
00000000004ae718	b.lt	0x4ae788
00000000004ae71c	sub	w8, w1, #0x2
00000000004ae720	str	w8, [sp, #0xc]
00000000004ae724	ldr	x8, [x19]
00000000004ae728	ldr	x8, [x8, #0x98]
00000000004ae72c	mov	x0, x19
00000000004ae730	blr	x8
00000000004ae734	sub	w1, w0, #0x1
00000000004ae738	ldr	x8, [x19]
00000000004ae73c	ldr	x8, [x8, #0xc8]
00000000004ae740	mov	x0, x19
00000000004ae744	blr	x8
00000000004ae748	ldr	x8, [x19]
00000000004ae74c	ldr	x8, [x8, #0x90]
00000000004ae750	mov	x0, x19
00000000004ae754	blr	x8
00000000004ae758	add	w1, w0, #0x2
00000000004ae75c	ldr	x8, [x19]
00000000004ae760	ldr	x8, [x8, #0xc0]
00000000004ae764	mov	x0, x19
00000000004ae768	blr	x8
00000000004ae76c	ldr	x8, [x19]
00000000004ae770	ldr	x8, [x8, #0x98]
00000000004ae774	mov	x0, x19
00000000004ae778	blr	x8
00000000004ae77c	cmp	w0, #0x0
00000000004ae780	b.gt	0x4ae700
00000000004ae784	ldr	w1, [sp, #0xc]
00000000004ae788	cbnz	w1, 0x4ae894
00000000004ae78c	ldr	x8, [x19]
00000000004ae790	ldr	x8, [x8, #0x98]
00000000004ae794	mov	x0, x19
00000000004ae798	blr	x8
00000000004ae79c	cmp	w0, #0x1
00000000004ae7a0	b.lt	0x4ae880
00000000004ae7a4	mov	x20, x0
00000000004ae7a8	ldr	w8, [sp, #0x8]
00000000004ae7ac	cmp	w8, w0, lsl #1
00000000004ae7b0	b.ge	0x4ae880
00000000004ae7b4	ldp	x8, x9, [x19, #0x18]
00000000004ae7b8	sub	x9, x9, x8
00000000004ae7bc	lsr	x10, x9, #4
00000000004ae7c0	cmp	w10, #0x1
00000000004ae7c4	b.lt	0x4ae7f4
00000000004ae7c8	mov	w21, #0x0
00000000004ae7cc	ubfx	x9, x9, #4, #32
00000000004ae7d0	add	x9, x9, #0x1
00000000004ae7d4	sub	w10, w9, #0x2
00000000004ae7d8	add	x10, x8, w10, uxtw #4
00000000004ae7dc	ldr	w10, [x10, #0x8]
00000000004ae7e0	add	w21, w10, w21
00000000004ae7e4	sub	x9, x9, #0x1
00000000004ae7e8	cmp	x9, #0x1
00000000004ae7ec	b.hi	0x4ae7d4
00000000004ae7f0	b	0x4ae7f8
00000000004ae7f4	mov	w21, #0x0
00000000004ae7f8	ldr	x8, [x19]
00000000004ae7fc	ldr	x8, [x8, #0x130]
00000000004ae800	mov	x0, x19
00000000004ae804	blr	x8
00000000004ae808	add	w21, w0, w21
00000000004ae80c	ldr	x8, [x19]
00000000004ae810	ldr	x8, [x8, #0x100]
00000000004ae814	mov	x0, x19
00000000004ae818	blr	x8
00000000004ae81c	sub	w8, w0, #0x1
00000000004ae820	cmp	w8, #0x1
00000000004ae824	b.hi	0x4ae870
00000000004ae828	add	w8, w21, w20
00000000004ae82c	cmp	w21, #0x1
00000000004ae830	ccmp	w8, #0x2, #0x8, le
00000000004ae834	b.lt	0x4ae880
00000000004ae838	mov	w0, #0x38
00000000004ae83c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004ae840	mov	x21, x0
00000000004ae844	ldr	x8, [x19]
00000000004ae848	ldr	x8, [x8, #0x120]
00000000004ae84c	mov	x0, x19
00000000004ae850	blr	x8
00000000004ae854	mov	x3, x0
00000000004ae858	mov	x0, x21
00000000004ae85c	mov	x1, #0x0
00000000004ae860	mov	w2, #0x16
00000000004ae864	mov	x4, x20
00000000004ae868	bl	__ZN10ParseErrorC1EPKc11ParseResultii
00000000004ae86c	b	0x4ae928
00000000004ae870	add	w8, w21, w20
00000000004ae874	lsl	w8, w8, #1
00000000004ae878	cmp	w8, #0x9
00000000004ae87c	b.ge	0x4ae8f4
00000000004ae880	ldp	x29, x30, [sp, #0x30]
00000000004ae884	ldp	x20, x19, [sp, #0x20]
00000000004ae888	ldp	x22, x21, [sp, #0x10]
00000000004ae88c	add	sp, sp, #0x40
00000000004ae890	ret
00000000004ae894	ldr	x8, [x19]
00000000004ae898	ldr	x8, [x8, #0xd0]
00000000004ae89c	mov	x0, x19
00000000004ae8a0	blr	x8
00000000004ae8a4	mov	w0, #0x38
00000000004ae8a8	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004ae8ac	mov	x21, x0
00000000004ae8b0	ldr	x8, [x19]
00000000004ae8b4	ldr	x8, [x8, #0x120]
00000000004ae8b8	mov	x0, x19
00000000004ae8bc	blr	x8
00000000004ae8c0	mov	x20, x0
00000000004ae8c4	ldr	x8, [x19]
00000000004ae8c8	ldr	x8, [x8, #0x130]
00000000004ae8cc	mov	x0, x19
00000000004ae8d0	blr	x8
00000000004ae8d4	ldr	w8, [sp, #0xc]
00000000004ae8d8	add	w4, w8, w0
00000000004ae8dc	mov	x0, x21
00000000004ae8e0	mov	x1, #0x0
00000000004ae8e4	mov	w2, #0x1
00000000004ae8e8	mov	x3, x20
00000000004ae8ec	bl	__ZN10ParseErrorC1EPKc11ParseResultii
00000000004ae8f0	b	0x4ae928
00000000004ae8f4	mov	w0, #0x38
00000000004ae8f8	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004ae8fc	mov	x21, x0
00000000004ae900	ldr	x8, [x19]
00000000004ae904	ldr	x8, [x8, #0x120]
00000000004ae908	mov	x0, x19
00000000004ae90c	blr	x8
00000000004ae910	mov	x3, x0
00000000004ae914	mov	x0, x21
00000000004ae918	mov	x1, #0x0
00000000004ae91c	mov	w2, #0x16
00000000004ae920	mov	x4, x20
00000000004ae924	bl	__ZN10ParseErrorC1EPKc11ParseResultii
00000000004ae928	adrp	x1, 463 ; 0x67d000
00000000004ae92c	add	x1, x1, #0xd50
00000000004ae930	adrp	x2, -1124 ; 0x4a000
00000000004ae934	add	x2, x2, #0x8b4
00000000004ae938	mov	x0, x21
00000000004ae93c	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004ae940	b	0x4ae948
00000000004ae944	b	0x4ae948
00000000004ae948	mov	x19, x0
00000000004ae94c	mov	x0, x21
00000000004ae950	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000004ae954	mov	x0, x19
00000000004ae958	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelGroupReal::ReplaceConnections(std::__1::map<LabelGroup const*, LabelGroup*, LabelGroupCompare, std::__1::allocator<std::__1::pair<LabelGroup const* const, LabelGroup*>>> const&)`

- **符号原名**：`__ZN14LabelGroupReal18ReplaceConnectionsERKNSt3__13mapIPK10LabelGroupPS2_17LabelGroupCompareNS0_9allocatorINS0_4pairIKS4_S5_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
00000000004ae95c	stp	x28, x27, [sp, #-0x60]!
00000000004ae960	stp	x26, x25, [sp, #0x10]
00000000004ae964	stp	x24, x23, [sp, #0x20]
00000000004ae968	stp	x22, x21, [sp, #0x30]
00000000004ae96c	stp	x20, x19, [sp, #0x40]
00000000004ae970	stp	x29, x30, [sp, #0x50]
00000000004ae974	add	x29, sp, #0x50
00000000004ae978	mov	x20, x1
00000000004ae97c	mov	x19, x0
00000000004ae980	ldp	x24, x8, [x0, #0x18]
00000000004ae984	subs	x8, x8, x24
00000000004ae988	b.eq	0x4aea30
00000000004ae98c	mov	x25, #0x0
00000000004ae990	asr	x8, x8, #4
00000000004ae994	mov	x26, x20
00000000004ae998	ldr	x23, [x26, #0x8]!
00000000004ae99c	cmp	x8, #0x1
00000000004ae9a0	csinc	x27, x8, xzr, hi
00000000004ae9a4	adrp	x21, 510 ; 0x6ac000
00000000004ae9a8	add	x21, x21, #0x960
00000000004ae9ac	adrp	x22, 510 ; 0x6ac000
00000000004ae9b0	add	x22, x22, #0x970
00000000004ae9b4	add	x28, x24, x25, lsl #4
00000000004ae9b8	ldr	x8, [x28]
00000000004ae9bc	cmp	x8, #0x0
00000000004ae9c0	ccmp	x23, #0x0, #0x4, ne
00000000004ae9c4	b.eq	0x4aea1c
00000000004ae9c8	mov	x9, x26
00000000004ae9cc	mov	x10, x23
00000000004ae9d0	ldr	x11, [x10, #0x20]
00000000004ae9d4	add	x12, x10, #0x8
00000000004ae9d8	cmp	x11, x8
00000000004ae9dc	csel	x11, x12, x10, lo
00000000004ae9e0	csel	x9, x9, x10, lo
00000000004ae9e4	ldr	x10, [x11]
00000000004ae9e8	cbnz	x10, 0x4ae9d0
00000000004ae9ec	cmp	x9, x26
00000000004ae9f0	b.eq	0x4aea1c
00000000004ae9f4	ldr	x10, [x9, #0x20]
00000000004ae9f8	cmp	x8, x10
00000000004ae9fc	b.lo	0x4aea1c
00000000004aea00	ldr	x0, [x9, #0x28]
00000000004aea04	cbz	x0, 0x4aea18
00000000004aea08	mov	x1, x21
00000000004aea0c	mov	x2, x22
00000000004aea10	mov	x3, #0x0
00000000004aea14	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004aea18	str	x0, [x28]
00000000004aea1c	add	x25, x25, #0x1
00000000004aea20	cmp	x25, x27
00000000004aea24	b.ne	0x4ae9b4
00000000004aea28	cbnz	x23, 0x4aea38
00000000004aea2c	b	0x4aeab8
00000000004aea30	ldr	x23, [x20, #0x8]
00000000004aea34	cbz	x23, 0x4aeab8
00000000004aea38	ldr	x9, [x19, #0x8]
00000000004aea3c	add	x8, x20, #0x8
00000000004aea40	mov	x10, x8
00000000004aea44	mov	x11, x23
00000000004aea48	ldr	x12, [x11, #0x20]
00000000004aea4c	add	x13, x11, #0x8
00000000004aea50	cmp	x12, x9
00000000004aea54	csel	x12, x13, x11, lo
00000000004aea58	csel	x10, x10, x11, lo
00000000004aea5c	ldr	x11, [x12]
00000000004aea60	cbnz	x11, 0x4aea48
00000000004aea64	cmp	x10, x8
00000000004aea68	b.eq	0x4aeab8
00000000004aea6c	ldr	x10, [x10, #0x20]
00000000004aea70	cmp	x9, x10
00000000004aea74	b.lo	0x4aeab8
00000000004aea78	mov	x10, x8
00000000004aea7c	ldr	x11, [x23, #0x20]
00000000004aea80	add	x12, x23, #0x8
00000000004aea84	cmp	x11, x9
00000000004aea88	csel	x11, x12, x23, lo
00000000004aea8c	csel	x10, x10, x23, lo
00000000004aea90	ldr	x23, [x11]
00000000004aea94	cbnz	x23, 0x4aea7c
00000000004aea98	cmp	x10, x8
00000000004aea9c	b.eq	0x4aeaac
00000000004aeaa0	ldr	x11, [x10, #0x20]
00000000004aeaa4	cmp	x9, x11
00000000004aeaa8	b.hs	0x4aeab0
00000000004aeaac	mov	x10, x8
00000000004aeab0	ldr	x8, [x10, #0x28]
00000000004aeab4	str	x8, [x19, #0x8]
00000000004aeab8	ldp	x29, x30, [sp, #0x50]
00000000004aeabc	ldp	x20, x19, [sp, #0x40]
00000000004aeac0	ldp	x22, x21, [sp, #0x30]
00000000004aeac4	ldp	x24, x23, [sp, #0x20]
00000000004aeac8	ldp	x26, x25, [sp, #0x10]
00000000004aeacc	ldp	x28, x27, [sp], #0x60
00000000004aead0	ret
```

### `LabelGroupReal::SaveAtomsAndBonds()`

- **符号原名**：`__ZN14LabelGroupReal17SaveAtomsAndBondsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
00000000004ae438	stp	x22, x21, [sp, #-0x30]!
00000000004ae43c	stp	x20, x19, [sp, #0x10]
00000000004ae440	stp	x29, x30, [sp, #0x20]
00000000004ae444	add	x29, sp, #0x20
00000000004ae448	adrp	x8, 609 ; 0x70f000
00000000004ae44c	ldr	w20, [x8, #0xd20]
00000000004ae450	adrp	x8, 609 ; 0x70f000
00000000004ae454	ldr	w21, [x8, #0xd24]
00000000004ae458	adrp	x9, 609 ; 0x70f000
00000000004ae45c	add	x9, x9, #0xd30
00000000004ae460	ldp	x8, x9, [x9]
00000000004ae464	cmp	x8, x9
00000000004ae468	b.eq	0x4ae48c
00000000004ae46c	bfi	x20, x21, #32, #32
00000000004ae470	str	x20, [x8], #0x8
00000000004ae474	adrp	x9, 609 ; 0x70f000
00000000004ae478	str	x8, [x9, #0xd30]
00000000004ae47c	ldp	x29, x30, [sp, #0x20]
00000000004ae480	ldp	x20, x19, [sp, #0x10]
00000000004ae484	ldp	x22, x21, [sp], #0x30
00000000004ae488	ret
00000000004ae48c	adrp	x19, 609 ; 0x70f000
00000000004ae490	ldr	x9, [x19, #0xd28]
00000000004ae494	sub	x8, x8, x9
00000000004ae498	asr	x22, x8, #3
00000000004ae49c	add	x9, x22, #0x1
00000000004ae4a0	lsr	x10, x9, #61
00000000004ae4a4	cbnz	x10, 0x4ae534
00000000004ae4a8	asr	x10, x8, #2
00000000004ae4ac	cmp	x10, x9
00000000004ae4b0	csel	x9, x10, x9, hi
00000000004ae4b4	mov	x10, #0x7ffffffffffffff8
00000000004ae4b8	mov	x11, #0x1fffffffffffffff
00000000004ae4bc	cmp	x8, x10
00000000004ae4c0	csel	x1, x9, x11, lo
00000000004ae4c4	cbz	x1, 0x4ae4d8
00000000004ae4c8	adrp	x0, 609 ; 0x70f000
00000000004ae4cc	add	x0, x0, #0xd38
00000000004ae4d0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI13AtomBondEntryEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000004ae4d4	b	0x4ae4dc
00000000004ae4d8	mov	x0, #0x0
00000000004ae4dc	add	x8, x0, x22, lsl #3
00000000004ae4e0	bfi	x20, x21, #32, #32
00000000004ae4e4	mov	x9, x8
00000000004ae4e8	str	x20, [x9], #0x8
00000000004ae4ec	add	x10, x0, x1, lsl #3
00000000004ae4f0	adrp	x11, 609 ; 0x70f000
00000000004ae4f4	add	x11, x11, #0xd28
00000000004ae4f8	ldp	x12, x0, [x11]
00000000004ae4fc	cmp	x0, x12
00000000004ae500	b.eq	0x4ae518
00000000004ae504	ldr	x13, [x0, #-0x8]!
00000000004ae508	str	x13, [x8, #-0x8]!
00000000004ae50c	cmp	x0, x12
00000000004ae510	b.ne	0x4ae504
00000000004ae514	ldr	x0, [x19, #0xd28]
00000000004ae518	stp	x8, x9, [x11]
00000000004ae51c	str	x10, [x11, #0x10]
00000000004ae520	cbz	x0, 0x4ae47c
00000000004ae524	ldp	x29, x30, [sp, #0x20]
00000000004ae528	ldp	x20, x19, [sp, #0x10]
00000000004ae52c	ldp	x22, x21, [sp], #0x30
00000000004ae530	b	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ae534	adrp	x0, 609 ; 0x70f000
00000000004ae538	add	x0, x0, #0xd28
00000000004ae53c	bl	__ZNKSt3__16vectorI13AtomBondEntryNS_9allocatorIS1_EEE20__throw_length_errorB8ue170006Ev
```

### `LabelGroupReal::AddConnection(LabelGroupReal*, int, preferredConnection)`

- **符号原名**：`__ZN14LabelGroupReal13AddConnectionEPS_i19preferredConnection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
00000000004ae588	stp	x24, x23, [sp, #-0x40]!
00000000004ae58c	stp	x22, x21, [sp, #0x10]
00000000004ae590	stp	x20, x19, [sp, #0x20]
00000000004ae594	stp	x29, x30, [sp, #0x30]
00000000004ae598	add	x29, sp, #0x30
00000000004ae59c	mov	x21, x3
00000000004ae5a0	mov	x22, x2
00000000004ae5a4	mov	x23, x1
00000000004ae5a8	mov	x19, x0
00000000004ae5ac	ldr	x9, [x0, #0x28]!
00000000004ae5b0	ldur	x8, [x0, #-0x8]
00000000004ae5b4	cmp	x8, x9
00000000004ae5b8	b.eq	0x4ae5e0
00000000004ae5bc	str	x23, [x8]
00000000004ae5c0	stp	w22, w21, [x8, #0x8]
00000000004ae5c4	add	x8, x8, #0x10
00000000004ae5c8	str	x8, [x19, #0x20]
00000000004ae5cc	ldp	x29, x30, [sp, #0x30]
00000000004ae5d0	ldp	x20, x19, [sp, #0x20]
00000000004ae5d4	ldp	x22, x21, [sp, #0x10]
00000000004ae5d8	ldp	x24, x23, [sp], #0x40
00000000004ae5dc	ret
00000000004ae5e0	sub	x20, x0, #0x10
00000000004ae5e4	ldr	x9, [x20]
00000000004ae5e8	sub	x8, x8, x9
00000000004ae5ec	asr	x24, x8, #4
00000000004ae5f0	add	x9, x24, #0x1
00000000004ae5f4	lsr	x10, x9, #60
00000000004ae5f8	cbnz	x10, 0x4ae688
00000000004ae5fc	asr	x10, x8, #3
00000000004ae600	cmp	x10, x9
00000000004ae604	csel	x9, x10, x9, hi
00000000004ae608	mov	x10, #0x7ffffffffffffff0
00000000004ae60c	mov	x11, #0xfffffffffffffff
00000000004ae610	cmp	x8, x10
00000000004ae614	csel	x1, x9, x11, lo
00000000004ae618	cbz	x1, 0x4ae624
00000000004ae61c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI18ExternalConnectionEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000004ae620	b	0x4ae628
00000000004ae624	mov	x0, #0x0
00000000004ae628	add	x10, x0, x24, lsl #4
00000000004ae62c	add	x8, x0, x1, lsl #4
00000000004ae630	str	x23, [x10]
00000000004ae634	stp	w22, w21, [x10, #0x8]
00000000004ae638	add	x9, x10, #0x10
00000000004ae63c	ldp	x11, x0, [x19, #0x18]
00000000004ae640	cmp	x0, x11
00000000004ae644	b.eq	0x4ae668
00000000004ae648	ldur	q0, [x0, #-0x10]
00000000004ae64c	sub	x12, x0, #0x10
00000000004ae650	stur	q0, [x10, #-0x10]
00000000004ae654	sub	x10, x10, #0x10
00000000004ae658	mov	x0, x12
00000000004ae65c	cmp	x12, x11
00000000004ae660	b.ne	0x4ae648
00000000004ae664	ldr	x0, [x20]
00000000004ae668	stp	x10, x9, [x19, #0x18]
00000000004ae66c	str	x8, [x19, #0x28]
00000000004ae670	cbz	x0, 0x4ae5cc
00000000004ae674	ldp	x29, x30, [sp, #0x30]
00000000004ae678	ldp	x20, x19, [sp, #0x20]
00000000004ae67c	ldp	x22, x21, [sp, #0x10]
00000000004ae680	ldp	x24, x23, [sp], #0x40
00000000004ae684	b	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ae688	mov	x0, x20
00000000004ae68c	bl	__ZNKSt3__16vectorI18ExternalConnectionNS_9allocatorIS1_EEE20__throw_length_errorB8ue170006Ev
```

### `LabelGroupReal::CloneAndMap(std::__1::map<LabelGroup const*, LabelGroup*, LabelGroupCompare, std::__1::allocator<std::__1::pair<LabelGroup const* const, LabelGroup*>>>&) const`

- **符号原名**：`__ZNK14LabelGroupReal11CloneAndMapERNSt3__13mapIPK10LabelGroupPS2_17LabelGroupCompareNS0_9allocatorINS0_4pairIKS4_S5_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000004c1c8	sub	sp, sp, #0x50
000000000004c1cc	stp	x22, x21, [sp, #0x20]
000000000004c1d0	stp	x20, x19, [sp, #0x30]
000000000004c1d4	stp	x29, x30, [sp, #0x40]
000000000004c1d8	add	x29, sp, #0x40
000000000004c1dc	mov	x19, x1
000000000004c1e0	mov	x20, x0
000000000004c1e4	ldr	x8, [x0]
000000000004c1e8	ldr	x8, [x8, #0x38]
000000000004c1ec	blr	x8
000000000004c1f0	mov	x21, x0
000000000004c1f4	str	x20, [sp, #0x8]
000000000004c1f8	add	x8, sp, #0x8
000000000004c1fc	str	x8, [sp, #0x18]
000000000004c200	adrp	x2, 1582 ; 0x67a000
000000000004c204	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000004c208	add	x1, sp, #0x8
000000000004c20c	add	x3, sp, #0x18
000000000004c210	add	x4, sp, #0x10
000000000004c214	mov	x0, x19
000000000004c218	bl	__ZNSt3__16__treeINS_12__value_typeIPK10LabelGroupPS2_EENS_19__map_value_compareIS4_S6_17LabelGroupCompareLb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJOS4_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
000000000004c21c	str	x21, [x0, #0x28]
000000000004c220	mov	x0, x21
000000000004c224	ldp	x29, x30, [sp, #0x40]
000000000004c228	ldp	x20, x19, [sp, #0x30]
000000000004c22c	ldp	x22, x21, [sp, #0x20]
000000000004c230	add	sp, sp, #0x50
000000000004c234	ret
```

### `LabelGroupReal::SetBondOrder(unsigned long, int)`

- **符号原名**：`__ZN14LabelGroupReal12SetBondOrderEmi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000004aead4	ldr	x8, [x0, #0x18]
00000000004aead8	add	x8, x8, x1, lsl #4
00000000004aeadc	str	w2, [x8, #0x8]
00000000004aeae0	ldr	x8, [x8]
00000000004aeae4	cbz	x8, 0x4aeb20
00000000004aeae8	ldp	x8, x9, [x8, #0x18]
00000000004aeaec	sub	x9, x9, x8
00000000004aeaf0	lsr	x10, x9, #4
00000000004aeaf4	ubfx	x9, x9, #4, #32
00000000004aeaf8	add	x10, x8, w10, uxtw #4
00000000004aeafc	sub	x10, x10, #0x10
00000000004aeb00	cmp	w9, #0x1
00000000004aeb04	b.lt	0x4aeb20
00000000004aeb08	sub	x9, x9, #0x1
00000000004aeb0c	ldr	x11, [x10], #-0x10
00000000004aeb10	cmp	x11, x0
00000000004aeb14	b.ne	0x4aeb00
00000000004aeb18	add	x8, x8, w9, uxtw #4
00000000004aeb1c	str	w2, [x8, #0x8]
00000000004aeb20	ret
```

### `LabelGroupReal::~LabelGroupReal()`

- **符号原名**：`__ZN14LabelGroupRealD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000004a1c4	stp	x20, x19, [sp, #-0x20]!
000000000004a1c8	stp	x29, x30, [sp, #0x10]
000000000004a1cc	add	x29, sp, #0x10
000000000004a1d0	mov	x19, x0
000000000004a1d4	adrp	x8, 1634 ; 0x6ac000
000000000004a1d8	add	x8, x8, #0xb98
000000000004a1dc	add	x8, x8, #0x10
000000000004a1e0	str	x8, [x0]
000000000004a1e4	ldr	x0, [x0, #0x18]
000000000004a1e8	cbz	x0, 0x4a1f4
000000000004a1ec	str	x0, [x19, #0x20]
000000000004a1f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000004a1f4	mov	x0, x19
000000000004a1f8	ldp	x29, x30, [sp, #0x10]
000000000004a1fc	ldp	x20, x19, [sp], #0x20
000000000004a200	b	__ZN10LabelGroupD2Ev
```

### `LabelGroupReal::RestoreAtomsAndBonds()`

- **符号原名**：`__ZN14LabelGroupReal20RestoreAtomsAndBondsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000004ae540	adrp	x8, 609 ; 0x70f000
00000000004ae544	add	x8, x8, #0xd28
00000000004ae548	ldp	x9, x8, [x8]
00000000004ae54c	cmp	x9, x8
00000000004ae550	b.eq	0x4ae570
00000000004ae554	ldp	w9, w10, [x8, #-0x8]!
00000000004ae558	adrp	x11, 609 ; 0x70f000
00000000004ae55c	str	w9, [x11, #0xd20]
00000000004ae560	adrp	x9, 609 ; 0x70f000
00000000004ae564	str	w10, [x9, #0xd24]
00000000004ae568	adrp	x9, 609 ; 0x70f000
00000000004ae56c	str	x8, [x9, #0xd30]
00000000004ae570	ret
```

