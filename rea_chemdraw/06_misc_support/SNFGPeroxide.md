# 类反汇编规范：`SNFGPeroxide`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGPeroxide::UsesBaseChains(SNNamedObject const&, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>> const&) const` | 51 | Complex |
| `SNFGPeroxide::GetSubstituentName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 70 | Complex |
| `SNFGPeroxide::GetParentSuffixName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |
| `SNFGPeroxide::GetSubstituentBaseName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |
| `SNFGPeroxide::~SNFGPeroxide()` | 1 | Trivial/Inline |
| `SNFGPeroxide::~SNFGPeroxide()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGPeroxide::GetSubstituentName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK12SNFGPeroxide18GetSubstituentNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：70 行

```asm
000000000064479c	sub	sp, sp, #0x150
00000000006447a0	stp	x28, x27, [sp, #0x110]
00000000006447a4	stp	x22, x21, [sp, #0x120]
00000000006447a8	stp	x20, x19, [sp, #0x130]
00000000006447ac	stp	x29, x30, [sp, #0x140]
00000000006447b0	add	x29, sp, #0x140
00000000006447b4	mov	x20, x2
00000000006447b8	mov	x0, x1
00000000006447bc	mov	x19, x8
00000000006447c0	ldr	x8, [x1]
00000000006447c4	ldr	x8, [x8, #0x20]
00000000006447c8	blr	x8
00000000006447cc	mov	x21, x0
00000000006447d0	ldr	x8, [x20]
00000000006447d4	add	x1, x8, #0x10
00000000006447d8	sub	x8, x29, #0x88
00000000006447dc	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
00000000006447e0	ldr	x22, [x20]
00000000006447e4	add	x8, sp, #0x8
00000000006447e8	mov	x0, x21
00000000006447ec	mov	w1, #0x1
00000000006447f0	mov	w2, #0x0
00000000006447f4	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000006447f8	add	x0, x22, #0x10
00000000006447fc	add	x8, sp, #0x60
0000000000644800	add	x1, sp, #0x8
0000000000644804	bl	__ZNK5ccSetplERKS_
0000000000644808	sub	x0, x29, #0x88
000000000064480c	add	x1, sp, #0x60
0000000000644810	bl	__ZN5ccSetmIERKS_
0000000000644814	add	x0, sp, #0x60
0000000000644818	bl	__ZN5ccSetD1Ev
000000000064481c	add	x0, sp, #0x8
0000000000644820	bl	__ZN5ccSetD1Ev
0000000000644824	ldr	x8, [x20]
0000000000644828	ldr	w1, [x8, #0x8]
000000000064482c	sub	x0, x29, #0x88
0000000000644830	mov	w2, #0x0
0000000000644834	bl	__ZN5ccSet6SetMemEib
0000000000644838	ldur	w8, [x29, #-0x38]
000000000064483c	adrp	x9, 723 ; 0x917000
0000000000644840	add	x9, x9, #0x582 ; literal pool for: "peroxy"
0000000000644844	adrp	x10, 751 ; 0x933000
0000000000644848	add	x10, x10, #0xe1b ; literal pool for: "hydroperoxy"
000000000064484c	cmn	w8, #0x1
0000000000644850	csel	x1, x10, x9, eq
0000000000644854	mov	x0, x19
0000000000644858	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000064485c	sub	x0, x29, #0x88
0000000000644860	bl	__ZN5ccSetD1Ev
0000000000644864	ldp	x29, x30, [sp, #0x140]
0000000000644868	ldp	x20, x19, [sp, #0x130]
000000000064486c	ldp	x22, x21, [sp, #0x120]
0000000000644870	ldp	x28, x27, [sp, #0x110]
0000000000644874	add	sp, sp, #0x150
0000000000644878	ret
000000000064487c	mov	x19, x0
0000000000644880	add	x0, sp, #0x60
0000000000644884	bl	__ZN5ccSetD1Ev
0000000000644888	b	0x644890
000000000064488c	mov	x19, x0
0000000000644890	add	x0, sp, #0x8
0000000000644894	bl	__ZN5ccSetD1Ev
0000000000644898	b	0x6448a4
000000000064489c	b	0x6448a0
00000000006448a0	mov	x19, x0
00000000006448a4	sub	x0, x29, #0x88
00000000006448a8	bl	__ZN5ccSetD1Ev
00000000006448ac	mov	x0, x19
00000000006448b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGPeroxide::UsesBaseChains(SNNamedObject const&, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>> const&) const`

- **符号原名**：`__ZNK12SNFGPeroxide14UsesBaseChainsERK13SNNamedObjectRKNSt3__16vectorI12SNQueryMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
00000000006446d0	sub	sp, sp, #0x80
00000000006446d4	stp	x20, x19, [sp, #0x60]
00000000006446d8	stp	x29, x30, [sp, #0x70]
00000000006446dc	add	x29, sp, #0x70
00000000006446e0	mov	x19, x2
00000000006446e4	mov	x20, x1
00000000006446e8	ldr	x8, [x1]
00000000006446ec	ldr	x8, [x8, #0x10]
00000000006446f0	mov	x0, x1
00000000006446f4	blr	x8
00000000006446f8	cbz	w0, 0x644764
00000000006446fc	ldr	x8, [x20]
0000000000644700	ldr	x8, [x8, #0x220]
0000000000644704	mov	x0, x20
0000000000644708	blr	x8
000000000064470c	mov	x1, x0
0000000000644710	add	x0, sp, #0x8
0000000000644714	bl	__ZN5ccSetC1ERKS_
0000000000644718	ldp	x8, x9, [x19]
000000000064471c	cmp	x8, x9
0000000000644720	b.eq	0x64475c
0000000000644724	add	x20, x8, #0x10
0000000000644728	ldur	w1, [x20, #-0x4]
000000000064472c	add	x0, sp, #0x8
0000000000644730	bl	__ZNK5ccSet5IsMemEi
0000000000644734	tbnz	w0, #0x0, 0x64476c
0000000000644738	add	x1, sp, #0x8
000000000064473c	mov	x0, x20
0000000000644740	bl	__ZNK5ccSet10IntersectsERKS_
0000000000644744	tbnz	w0, #0x0, 0x64476c
0000000000644748	ldr	x8, [x19, #0x8]
000000000064474c	add	x9, x20, #0x170
0000000000644750	add	x20, x20, #0x180
0000000000644754	cmp	x9, x8
0000000000644758	b.ne	0x644728
000000000064475c	add	x0, sp, #0x8
0000000000644760	bl	__ZN5ccSetD1Ev
0000000000644764	mov	w0, #0x1
0000000000644768	b	0x644778
000000000064476c	add	x0, sp, #0x8
0000000000644770	bl	__ZN5ccSetD1Ev
0000000000644774	mov	w0, #0x0
0000000000644778	ldp	x29, x30, [sp, #0x70]
000000000064477c	ldp	x20, x19, [sp, #0x60]
0000000000644780	add	sp, sp, #0x80
0000000000644784	ret
0000000000644788	mov	x19, x0
000000000064478c	add	x0, sp, #0x8
0000000000644790	bl	__ZN5ccSetD1Ev
0000000000644794	mov	x0, x19
0000000000644798	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

