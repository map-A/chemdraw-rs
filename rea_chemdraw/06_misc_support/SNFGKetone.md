# 类反汇编规范：`SNFGKetone`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGKetone::GetSubstituentName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 106 | Complex |
| `SNFGKetone::GetParentSuffixName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 75 | Complex |
| `SNFGKetone::~SNFGKetone()` | 1 | Trivial/Inline |
| `SNFGKetone::~SNFGKetone()` | 1 | Trivial/Inline |
| `SNFGKetone::GetSubstituentBaseName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGKetone::GetSubstituentName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK10SNFGKetone18GetSubstituentNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：106 行

```asm
00000000006448d4	sub	sp, sp, #0x60
00000000006448d8	stp	x22, x21, [sp, #0x30]
00000000006448dc	stp	x20, x19, [sp, #0x40]
00000000006448e0	stp	x29, x30, [sp, #0x50]
00000000006448e4	add	x29, sp, #0x50
00000000006448e8	mov	x20, x1
00000000006448ec	mov	x19, x8
00000000006448f0	ldr	x22, [x2]
00000000006448f4	add	x21, x22, #0x10
00000000006448f8	ldr	w0, [x22, #0x64]
00000000006448fc	tbz	w0, #0x1f, 0x64490c
0000000000644900	mov	x0, x21
0000000000644904	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000644908	str	w0, [x22, #0x64]
000000000064490c	cmp	w0, #0x1
0000000000644910	b.ne	0x644958
0000000000644914	ldr	x8, [x20]
0000000000644918	ldr	x8, [x8, #0x10]
000000000064491c	mov	x0, x20
0000000000644920	blr	x8
0000000000644924	cbz	w0, 0x644960
0000000000644928	ldr	x8, [x20]
000000000064492c	ldr	x8, [x8, #0x208]
0000000000644930	mov	x0, x20
0000000000644934	blr	x8
0000000000644938	mov	x22, x0
000000000064493c	ldr	w0, [x0, #0x54]
0000000000644940	tbz	w0, #0x1f, 0x644950
0000000000644944	mov	x0, x22
0000000000644948	bl	__ZNK5ccSet14CountTotalBitsEv
000000000064494c	str	w0, [x22, #0x54]
0000000000644950	cmp	w0, #0x1
0000000000644954	b.eq	0x644960
0000000000644958	mov	w0, #0x494
000000000064495c	bl	__Z16ThrowSNExceptioni
0000000000644960	stp	xzr, xzr, [sp, #0x10]
0000000000644964	str	xzr, [sp, #0x20]
0000000000644968	mov	x0, x21
000000000064496c	mov	w1, #-0x1
0000000000644970	bl	__ZNK5ccSet7NextMemEi
0000000000644974	mov	x21, x0
0000000000644978	ldr	x8, [x20]
000000000064497c	ldr	x8, [x8, #0x20]
0000000000644980	mov	x0, x20
0000000000644984	blr	x8
0000000000644988	ldr	x8, [x0]
000000000064498c	ldr	x8, [x8, #0x198]
0000000000644990	mov	x1, x21
0000000000644994	blr	x8
0000000000644998	ldr	w8, [x0, #0x14]
000000000064499c	str	w8, [sp, #0xc]
00000000006449a0	cmp	w8, #0x8
00000000006449a4	b.eq	0x644a2c
00000000006449a8	add	x0, sp, #0xc
00000000006449ac	bl	__Z20GetChalcogenBaseNameRKi
00000000006449b0	mov	x1, x0
00000000006449b4	add	x0, sp, #0x10
00000000006449b8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000006449bc	ldrb	w8, [sp, #0x27]
00000000006449c0	sxtb	w9, w8
00000000006449c4	ldr	x10, [sp, #0x18]
00000000006449c8	and	x8, x8, #0xff
00000000006449cc	cmp	w9, #0x0
00000000006449d0	csel	x20, x10, x8, lt
00000000006449d4	cbz	x20, 0x644a2c
00000000006449d8	add	x1, x20, #0x2
00000000006449dc	add	x2, sp, #0x28
00000000006449e0	mov	x0, x19
00000000006449e4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000006449e8	ldrsb	w8, [x19, #0x17]
00000000006449ec	ldr	x9, [x19]
00000000006449f0	cmp	w8, #0x0
00000000006449f4	csel	x19, x9, x19, lt
00000000006449f8	ldrsb	w8, [sp, #0x27]
00000000006449fc	ldr	x9, [sp, #0x10]
0000000000644a00	cmp	w8, #0x0
0000000000644a04	add	x8, sp, #0x10
0000000000644a08	csel	x1, x9, x8, lt
0000000000644a0c	mov	x0, x19
0000000000644a10	mov	x2, x20
0000000000644a14	bl	0x889694 ; symbol stub for: _memmove
0000000000644a18	add	x8, x19, x20
0000000000644a1c	mov	w9, #0x6f78
0000000000644a20	strh	w9, [x8]
0000000000644a24	strb	wzr, [x8, #0x2]
0000000000644a28	b	0x644a3c
0000000000644a2c	adrp	x1, 757 ; 0x939000
0000000000644a30	add	x1, x1, #0xc64 ; literal pool for: "oxo"
0000000000644a34	mov	x0, x19
0000000000644a38	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000644a3c	ldrsb	w8, [sp, #0x27]
0000000000644a40	tbz	w8, #0x1f, 0x644a4c
0000000000644a44	ldr	x0, [sp, #0x10]
0000000000644a48	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000644a4c	ldp	x29, x30, [sp, #0x50]
0000000000644a50	ldp	x20, x19, [sp, #0x40]
0000000000644a54	ldp	x22, x21, [sp, #0x30]
0000000000644a58	add	sp, sp, #0x60
0000000000644a5c	ret
0000000000644a60	mov	x19, x0
0000000000644a64	ldrsb	w8, [sp, #0x27]
0000000000644a68	tbz	w8, #0x1f, 0x644a74
0000000000644a6c	ldr	x0, [sp, #0x10]
0000000000644a70	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000644a74	mov	x0, x19
0000000000644a78	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGKetone::GetParentSuffixName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK10SNFGKetone19GetParentSuffixNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：75 行

```asm
0000000000644a7c	sub	sp, sp, #0x40
0000000000644a80	stp	x22, x21, [sp, #0x10]
0000000000644a84	stp	x20, x19, [sp, #0x20]
0000000000644a88	stp	x29, x30, [sp, #0x30]
0000000000644a8c	add	x29, sp, #0x30
0000000000644a90	mov	x20, x1
0000000000644a94	mov	x19, x8
0000000000644a98	ldr	x22, [x2]
0000000000644a9c	add	x21, x22, #0x10
0000000000644aa0	ldr	w0, [x22, #0x64]
0000000000644aa4	tbz	w0, #0x1f, 0x644ab4
0000000000644aa8	mov	x0, x21
0000000000644aac	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000644ab0	str	w0, [x22, #0x64]
0000000000644ab4	cmp	w0, #0x1
0000000000644ab8	b.eq	0x644ac4
0000000000644abc	mov	w0, #0x494
0000000000644ac0	bl	__Z16ThrowSNExceptioni
0000000000644ac4	mov	x0, x21
0000000000644ac8	mov	w1, #-0x1
0000000000644acc	bl	__ZNK5ccSet7NextMemEi
0000000000644ad0	mov	x21, x0
0000000000644ad4	ldr	x8, [x20]
0000000000644ad8	ldr	x8, [x8, #0x20]
0000000000644adc	mov	x0, x20
0000000000644ae0	blr	x8
0000000000644ae4	ldr	x8, [x0]
0000000000644ae8	ldr	x8, [x8, #0x198]
0000000000644aec	mov	x1, x21
0000000000644af0	blr	x8
0000000000644af4	ldr	w8, [x0, #0x14]
0000000000644af8	str	w8, [sp, #0x4]
0000000000644afc	cmp	w8, #0x8
0000000000644b00	b.ne	0x644b24
0000000000644b04	adrp	x1, 732 ; 0x920000
0000000000644b08	add	x1, x1, #0xdce ; literal pool for: "one"
0000000000644b0c	mov	x0, x19
0000000000644b10	ldp	x29, x30, [sp, #0x30]
0000000000644b14	ldp	x20, x19, [sp, #0x20]
0000000000644b18	ldp	x22, x21, [sp, #0x10]
0000000000644b1c	add	sp, sp, #0x40
0000000000644b20	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000644b24	add	x0, sp, #0x4
0000000000644b28	bl	__Z20GetChalcogenBaseNameRKi
0000000000644b2c	mov	x21, x0
0000000000644b30	ldrb	w8, [x0, #0x17]
0000000000644b34	sxtb	w9, w8
0000000000644b38	ldr	x10, [x0, #0x8]
0000000000644b3c	cmp	w9, #0x0
0000000000644b40	csel	x20, x10, x8, lt
0000000000644b44	add	x1, x20, #0x2
0000000000644b48	add	x2, sp, #0x8
0000000000644b4c	mov	x0, x19
0000000000644b50	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
0000000000644b54	ldrsb	w8, [x19, #0x17]
0000000000644b58	ldr	x9, [x19]
0000000000644b5c	cmp	w8, #0x0
0000000000644b60	csel	x19, x9, x19, lt
0000000000644b64	cbz	x20, 0x644b84
0000000000644b68	ldrsb	w8, [x21, #0x17]
0000000000644b6c	ldr	x9, [x21]
0000000000644b70	cmp	w8, #0x0
0000000000644b74	csel	x1, x9, x21, lt
0000000000644b78	mov	x0, x19
0000000000644b7c	mov	x2, x20
0000000000644b80	bl	0x889694 ; symbol stub for: _memmove
0000000000644b84	add	x8, x19, x20
0000000000644b88	mov	w9, #0x656e
0000000000644b8c	strh	w9, [x8]
0000000000644b90	strb	wzr, [x8, #0x2]
0000000000644b94	ldp	x29, x30, [sp, #0x30]
0000000000644b98	ldp	x20, x19, [sp, #0x20]
0000000000644b9c	ldp	x22, x21, [sp, #0x10]
0000000000644ba0	add	sp, sp, #0x40
0000000000644ba4	ret
```

