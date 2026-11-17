# 类反汇编规范：`SNFGAminoAcid`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGAminoAcid::GetTrivialName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&, ccSet&, ccSet&, bool, bool&, ccSet*, SNFixedLocants**) const` | 3 | Trivial/Inline |
| `SNFGAminoAcid::GetSubstituentRootName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const` | 51 | Complex |
| `SNFGAminoAcid::GetLocant(SNNamedObject const&, SNFunctionalGroup const*, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>>&, bool) const` | 12 | Medium |
| `SNFGAminoAcid::~SNFGAminoAcid()` | 1 | Trivial/Inline |
| `SNFGAminoAcid::~SNFGAminoAcid()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGAminoAcid::GetSubstituentRootName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const`

- **符号原名**：`__ZNK13SNFGAminoAcid22GetSubstituentRootNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEERb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
000000000066823c	sub	sp, sp, #0x110
0000000000668240	stp	x28, x27, [sp, #0xd0]
0000000000668244	stp	x22, x21, [sp, #0xe0]
0000000000668248	stp	x20, x19, [sp, #0xf0]
000000000066824c	stp	x29, x30, [sp, #0x100]
0000000000668250	add	x29, sp, #0x100
0000000000668254	mov	x19, x2
0000000000668258	mov	x20, x1
000000000066825c	mov	x21, x0
0000000000668260	mov	x22, x8
0000000000668264	mov	w8, #0x1
0000000000668268	sturb	w8, [x29, #-0x31]
000000000066826c	sturb	wzr, [x29, #-0x32]
0000000000668270	add	x0, sp, #0x70
0000000000668274	mov	w1, #-0x1
0000000000668278	bl	__ZN5ccSetC1Ei
000000000066827c	add	x0, sp, #0x18
0000000000668280	mov	w1, #-0x1
0000000000668284	bl	__ZN5ccSetC1Ei
0000000000668288	ldr	x8, [x21]
000000000066828c	ldr	x9, [x8, #0x118]
0000000000668290	stp	xzr, xzr, [sp]
0000000000668294	sub	x3, x29, #0x31
0000000000668298	add	x4, sp, #0x70
000000000066829c	add	x5, sp, #0x18
00000000006682a0	sub	x7, x29, #0x32
00000000006682a4	mov	x8, x22
00000000006682a8	mov	x0, x21
00000000006682ac	mov	x1, x20
00000000006682b0	mov	x2, x19
00000000006682b4	mov	w6, #0x1
00000000006682b8	blr	x9
00000000006682bc	add	x0, sp, #0x18
00000000006682c0	bl	__ZN5ccSetD1Ev
00000000006682c4	add	x0, sp, #0x70
00000000006682c8	bl	__ZN5ccSetD1Ev
00000000006682cc	ldp	x29, x30, [sp, #0x100]
00000000006682d0	ldp	x20, x19, [sp, #0xf0]
00000000006682d4	ldp	x22, x21, [sp, #0xe0]
00000000006682d8	ldp	x28, x27, [sp, #0xd0]
00000000006682dc	add	sp, sp, #0x110
00000000006682e0	ret
00000000006682e4	mov	x19, x0
00000000006682e8	add	x0, sp, #0x18
00000000006682ec	bl	__ZN5ccSetD1Ev
00000000006682f0	b	0x6682f8
00000000006682f4	mov	x19, x0
00000000006682f8	add	x0, sp, #0x70
00000000006682fc	bl	__ZN5ccSetD1Ev
0000000000668300	mov	x0, x19
0000000000668304	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGAminoAcid::GetLocant(SNNamedObject const&, SNFunctionalGroup const*, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>>&, bool) const`

- **符号原名**：`__ZNK13SNFGAminoAcid9GetLocantERK13SNNamedObjectPK17SNFunctionalGroupRKNSt3__16vectorIP24SNNamedObjectSubstituentNS6_9allocatorIS9_EEEERNS6_3mapIi8SNLocantNS6_4lessIiEENSA_INS6_4pairIKiSG_EEEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
0000000000669b40	ldr	x9, [x1, #0x258]
0000000000669b44	add	x10, x1, #0x260
0000000000669b48	cmp	x9, #0x0
0000000000669b4c	csel	x9, x10, x9, eq
0000000000669b50	ldr	x9, [x9, #0x528]
0000000000669b54	cbz	x9, 0x669b6c
0000000000669b58	ldrb	w9, [x9, #0x1c]
0000000000669b5c	cbz	w9, 0x669b6c
0000000000669b60	ldr	x9, [x0]
0000000000669b64	ldr	x6, [x9, #0x180]
0000000000669b68	br	x6
0000000000669b6c	b	__ZNK8SNFGAcid9GetLocantERK13SNNamedObjectPK17SNFunctionalGroupRKNSt3__16vectorIP24SNNamedObjectSubstituentNS6_9allocatorIS9_EEEERNS6_3mapIi8SNLocantNS6_4lessIiEENSA_INS6_4pairIKiSG_EEEEEEb
```

