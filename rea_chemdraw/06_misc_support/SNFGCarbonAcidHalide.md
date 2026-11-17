# 类反汇编规范：`SNFGCarbonAcidHalide`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGCarbonAcidHalide::GetReplacements(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 71 | Complex |
| `SNFGCarbonAcidHalide::~SNFGCarbonAcidHalide()` | 1 | Trivial/Inline |
| `SNFGCarbonAcidHalide::~SNFGCarbonAcidHalide()` | 1 | Trivial/Inline |
| `SNFGCarbonAcidHalide::NameBaseChain() const` | 2 | Trivial/Inline |
| `SNFGCarbonAcidHalide::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGCarbonAcidHalide::GetReplacements(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK20SNFGCarbonAcidHalide15GetReplacementsERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
0000000000668104	sub	sp, sp, #0xf0
0000000000668108	stp	x24, x23, [sp, #0xb0]
000000000066810c	stp	x22, x21, [sp, #0xc0]
0000000000668110	stp	x20, x19, [sp, #0xd0]
0000000000668114	stp	x29, x30, [sp, #0xe0]
0000000000668118	add	x29, sp, #0xe0
000000000066811c	mov	x21, x2
0000000000668120	mov	x0, x1
0000000000668124	mov	x19, x8
0000000000668128	ldr	x8, [x1]
000000000066812c	ldr	x8, [x8, #0x20]
0000000000668130	blr	x8
0000000000668134	mov	x20, x0
0000000000668138	ldr	x8, [x21]
000000000066813c	add	x21, x8, #0x10
0000000000668140	bl	__Z15GetChalcogenSetv
0000000000668144	mov	x1, x0
0000000000668148	mov	x8, sp
000000000066814c	mov	x0, x20
0000000000668150	mov	w2, #0x0
0000000000668154	bl	__ZNK10ccMolecule14GetAtomsOfTypeERK5ccSetb
0000000000668158	add	x8, sp, #0x58
000000000066815c	mov	x1, sp
0000000000668160	mov	x0, x21
0000000000668164	bl	__ZNK5ccSetanERKS_
0000000000668168	mov	x0, sp
000000000066816c	bl	__ZN5ccSetD1Ev
0000000000668170	add	x0, sp, #0x58
0000000000668174	mov	w1, #-0x1
0000000000668178	bl	__ZNK5ccSet7NextMemEi
000000000066817c	mov	x22, x0
0000000000668180	adrp	x21, 685 ; 0x915000
0000000000668184	add	x21, x21, #0x2f9 ; literal pool for: ""
0000000000668188	adrp	x23, 692 ; 0x91c000
000000000066818c	add	x23, x23, #0x3c0 ; literal pool for: "o"
0000000000668190	cmn	w22, #0x1
0000000000668194	b.eq	0x6681d0
0000000000668198	ldr	x8, [x20]
000000000066819c	ldr	x8, [x8, #0x198]
00000000006681a0	mov	x0, x20
00000000006681a4	mov	x1, x22
00000000006681a8	blr	x8
00000000006681ac	ldr	w8, [x0, #0x14]
00000000006681b0	cmp	w8, #0x8
00000000006681b4	b.ne	0x6681cc
00000000006681b8	add	x0, sp, #0x58
00000000006681bc	mov	x1, x22
00000000006681c0	bl	__ZNK5ccSet7NextMemEi
00000000006681c4	mov	x22, x0
00000000006681c8	b	0x668190
00000000006681cc	mov	x21, x23
00000000006681d0	mov	x0, x19
00000000006681d4	mov	x1, x21
00000000006681d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006681dc	add	x0, sp, #0x58
00000000006681e0	bl	__ZN5ccSetD1Ev
00000000006681e4	ldp	x29, x30, [sp, #0xe0]
00000000006681e8	ldp	x20, x19, [sp, #0xd0]
00000000006681ec	ldp	x22, x21, [sp, #0xc0]
00000000006681f0	ldp	x24, x23, [sp, #0xb0]
00000000006681f4	add	sp, sp, #0xf0
00000000006681f8	ret
00000000006681fc	mov	x19, x0
0000000000668200	mov	x0, sp
0000000000668204	b	0x668214
0000000000668208	b	0x66820c
000000000066820c	mov	x19, x0
0000000000668210	add	x0, sp, #0x58
0000000000668214	bl	__ZN5ccSetD1Ev
0000000000668218	mov	x0, x19
000000000066821c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

