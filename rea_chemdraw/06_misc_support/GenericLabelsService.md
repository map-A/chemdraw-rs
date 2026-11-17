# 类反汇编规范：`GenericLabelsService`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `GenericLabelsService::GetSharedService()` | 58 | Complex |
| `GenericLabelsService::SetSharedService(std::__1::shared_ptr<GenericLabelsService>)` | 4 | Trivial/Inline |
| `GenericLabelsService::~GenericLabelsService()` | 17 | Medium |
| `GenericLabelsService::~GenericLabelsService()` | 17 | Medium |
| `GenericLabelsService::~GenericLabelsService()` | 18 | Medium |
| `GenericLabelsService::GetGenericLabels() const` | 2 | Trivial/Inline |
| `GenericLabelsService::GetGenericLabelsCount() const` | 9 | Medium |
| `GenericLabelsService::GetGenericLabelAtIndex(unsigned long) const` | 17 | Medium |
| `GenericLabelsService::IsGenericLabelAppliedToAtom(CDAtom const&) const` | 25 | Medium |
| `GenericLabelsService::LoadDefault()` | 1834 | Complex |
| `GenericLabelsService::Load()` | 1 | Trivial/Inline |
| `GenericLabelsService::LoadFromText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 271 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `GenericLabelsService::LoadDefault()`

- **符号原名**：`__ZN20GenericLabelsService11LoadDefaultEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1834 行

```asm
000000000020d184	sub	sp, sp, #0xb0
000000000020d188	stp	x24, x23, [sp, #0x70]
000000000020d18c	stp	x22, x21, [sp, #0x80]
000000000020d190	stp	x20, x19, [sp, #0x90]
000000000020d194	stp	x29, x30, [sp, #0xa0]
000000000020d198	add	x29, sp, #0xa0
000000000020d19c	mov	x19, x0
000000000020d1a0	mov	x20, x0
000000000020d1a4	ldr	x24, [x20, #0x8]!
000000000020d1a8	mov	x23, x20
000000000020d1ac	ldr	x21, [x23, #0x8]!
000000000020d1b0	cmp	x21, x24
000000000020d1b4	b.eq	0x20d1d4
000000000020d1b8	add	x22, x19, #0x18
000000000020d1bc	sub	x21, x21, #0x48
000000000020d1c0	mov	x0, x22
000000000020d1c4	mov	x1, x21
000000000020d1c8	bl	__ZNSt3__19allocatorI12GenericLabelE7destroyB8ue170006EPS1_
000000000020d1cc	cmp	x21, x24
000000000020d1d0	b.ne	0x20d1bc
000000000020d1d4	str	x24, [x23]
000000000020d1d8	mov	x0, x20
000000000020d1dc	mov	w1, #0x2b
000000000020d1e0	bl	__ZNSt3__16vectorI12GenericLabelNS_9allocatorIS1_EEE7reserveEm
000000000020d1e4	str	xzr, [sp, #0x60]
000000000020d1e8	movi.2d	v0, #0000000000000000
000000000020d1ec	stp	q0, q0, [sp, #0x40]
000000000020d1f0	stp	q0, q0, [sp, #0x20]
000000000020d1f4	adrp	x1, 1033 ; 0x616000
000000000020d1f8	add	x1, x1, #0xd80 ; literal pool for: "A"
000000000020d1fc	add	x0, sp, #0x8
000000000020d200	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020d204	add	x0, sp, #0x20
000000000020d208	add	x1, sp, #0x8
000000000020d20c	bl	__ZN12GenericLabel7SetNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000020d210	ldrsb	w8, [sp, #0x1f]
000000000020d214	tbz	w8, #0x1f, 0x20d220
000000000020d218	ldr	x0, [sp, #0x8]
000000000020d21c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020d220	adrp	x1, 1047 ; 0x624000
000000000020d224	add	x1, x1, #0x6cd ; literal pool for: "Any"
000000000020d228	add	x0, sp, #0x8
000000000020d22c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020d230	add	x0, sp, #0x20
000000000020d234	add	x1, sp, #0x8
000000000020d238	bl	__ZN12GenericLabel14SetDescriptionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000020d23c	ldrsb	w8, [sp, #0x1f]
000000000020d240	tbz	w8, #0x1f, 0x20d24c
000000000020d244	ldr	x0, [sp, #0x8]
000000000020d248	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020d24c	ldr	x8, [x19, #0x18]!
000000000020d250	ldur	x21, [x19, #-0x8]
000000000020d254	cmp	x21, x8
000000000020d258	b.eq	0x20d278
000000000020d25c	add	x2, sp, #0x20
000000000020d260	mov	x0, x19
000000000020d264	mov	x1, x21
000000000020d268	bl	__ZNSt3__19allocatorI12GenericLabelE9constructB8ue170006IS1_JRKS1_EEEvPT_DpOT0_
000000000020d26c	add	x8, x21, #0x48
000000000020d270	str	x8, [x23]
000000000020d274	b	0x20d284
000000000020d278	add	x1, sp, #0x20
000000000020d27c	mov	x0, x20
000000000020d280	bl	__ZNSt3__16vectorI12GenericLabelNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
000000000020d284	adrp	x1, 1047 ; 0x624000
000000000020d288	add	x1, x1, #0x6d1 ; literal pool for: "M"
000000000020d28c	add	x0, sp, #0x8
000000000020d290	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020d294	add	x0, sp, #0x20
000000000020d298	add	x1, sp, #0x8
000000000020d29c	bl	__ZN12GenericLabel7SetNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000020d2a0	ldrsb	w8, [sp, #0x1f]
000000000020d2a4	tbz	w8, #0x1f, 0x20d2b0
000000000020d2a8	ldr	x0, [sp, #0x8]
000000000020d2ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020d2b0	adrp	x1, 1047 ; 0x624000
000000000020d2b4	add	x1, x1, #0x6d3 ; literal pool for: "Metal"
000000000020d2b8	add	x0, sp, #0x8
000000000020d2bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020d2c0	add	x0, sp, #0x20
000000000020d2c4	add	x1, sp, #0x8
000000000020d2c8	bl	__ZN12GenericLabel14SetDescriptionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000020d2cc	ldrsb	w8, [sp, #0x1f]
000000000020d2d0	tbz	w8, #0x1f, 0x20d2dc
000000000020d2d4	ldr	x0, [sp, #0x8]
000000000020d2d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020d2dc	ldr	x21, [x23]
000000000020d2e0	ldr	x8, [x19]
000000000020d2e4	cmp	x21, x8
000000000020d2e8	b.eq	0x20d308
000000000020d2ec	add	x2, sp, #0x20
000000000020d2f0	mov	x0, x19
000000000020d2f4	mov	x1, x21
000000000020d2f8	bl	__ZNSt3__19allocatorI12GenericLabelE9constructB8ue170006IS1_JRKS1_EEEvPT_DpOT0_
000000000020d2fc	add	x8, x21, #0x48
000000000020d300	str	x8, [x23]
000000000020d304	b	0x20d314
000000000020d308	add	x1, sp, #0x20
000000000020d30c	mov	x0, x20
000000000020d310	bl	__ZNSt3__16vectorI12GenericLabelNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
000000000020d314	adrp	x1, 1047 ; 0x624000
000000000020d318	add	x1, x1, #0x6d9 ; literal pool for: "Q"
000000000020d31c	add	x0, sp, #0x8
000000000020d320	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020d324	add	x0, sp, #0x20
000000000020d328	add	x1, sp, #0x8
000000000020d32c	bl	__ZN12GenericLabel7SetNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000020d330	ldrsb	w8, [sp, #0x1f]
000000000020d334	tbz	w8, #0x1f, 0x20d340
000000000020d338	ldr	x0, [sp, #0x8]
000000000020d33c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020d340	adrp	x1, 1047 ; 0x624000
000000000020d344	add	x1, x1, #0x6db ; literal pool for: "Non-Hydrogen Heteroatom"
000000000020d348	add	x0, sp, #0x8
000000000020d34c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020d350	add	x0, sp, #0x20
000000000020d354	add	x1, sp, #0x8
000000000020d358	bl	__ZN12GenericLabel14SetDescriptionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000020d35c	ldrsb	w8, [sp, #0x1f]
000000000020d360	tbz	w8, #0x1f, 0x20d36c
000000000020d364	ldr	x0, [sp, #0x8]
000000000020d368	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020d36c	ldr	x21, [x23]
000000000020d370	ldr	x8, [x19]
000000000020d374	cmp	x21, x8
000000000020d378	b.eq	0x20d398
000000000020d37c	add	x2, sp, #0x20
000000000020d380	mov	x0, x19
000000000020d384	mov	x1, x21
000000000020d388	bl	__ZNSt3__19allocatorI12GenericLabelE9constructB8ue170006IS1_JRKS1_EEEvPT_DpOT0_
000000000020d38c	add	x8, x21, #0x48
000000000020d390	str	x8, [x23]
000000000020d394	b	0x20d3a4
000000000020d398	add	x1, sp, #0x20
000000000020d39c	mov	x0, x20
000000000020d3a0	bl	__ZNSt3__16vectorI12GenericLabelNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
000000000020d3a4	adrp	x1, 1035 ; 0x618000
000000000020d3a8	add	x1, x1, #0x76f ; literal pool for: "X"
000000000020d3ac	add	x0, sp, #0x8
000000000020d3b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020d3b4	add	x0, sp, #0x20
000000000020d3b8	add	x1, sp, #0x8
000000000020d3bc	bl	__ZN12GenericLabel7SetNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000020d3c0	ldrsb	w8, [sp, #0x1f]
000000000020d3c4	tbz	w8, #0x1f, 0x20d3d0
000000000020d3c8	ldr	x0, [sp, #0x8]
000000000020d3cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020d3d0	adrp	x1, 1047 ; 0x624000
000000000020d3d4	add	x1, x1, #0x6f3 ; literal pool for: "Halogen"
000000000020d3d8	add	x0, sp, #0x8
000000000020d3dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020d3e0	add	x0, sp, #0x20
000000000020d3e4	add	x1, sp, #0x8
000000000020d3e8	bl	__ZN12GenericLabel14SetDescriptionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000020d3ec	ldrsb	w8, [sp, #0x1f]
000000000020d3f0	tbz	w8, #0x1f, 0x20d3fc
000000000020d3f4	ldr	x0, [sp, #0x8]
000000000020d3f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020d3fc	ldr	x21, [x23]
000000000020d400	ldr	x8, [x19]
000000000020d404	cmp	x21, x8
000000000020d408	b.eq	0x20d428
000000000020d40c	add	x2, sp, #0x20
000000000020d410	mov	x0, x19
000000000020d414	mov	x1, x21
000000000020d418	bl	__ZNSt3__19allocatorI12GenericLabelE9constructB8ue170006IS1_JRKS1_EEEvPT_DpOT0_
000000000020d41c	add	x8, x21, #0x48
000000000020d420	str	x8, [x23]
000000000020d424	b	0x20d434
000000000020d428	add	x1, sp, #0x20
000000000020d42c	mov	x0, x20
000000000020d430	bl	__ZNSt3__16vectorI12GenericLabelNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
000000000020d434	adrp	x1, 1032 ; 0x615000
000000000020d438	add	x1, x1, #0xaac ; literal pool for: "R"
000000000020d43c	add	x0, sp, #0x8
000000000020d440	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020d444	add	x0, sp, #0x20
000000000020d448	add	x1, sp, #0x8
000000000020d44c	bl	__ZN12GenericLabel7SetNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000020d450	ldrsb	w8, [sp, #0x1f]
000000000020d454	tbz	w8, #0x1f, 0x20d460
000000000020d458	ldr	x0, [sp, #0x8]
000000000020d45c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020d460	adrp	x1, 1032 ; 0x615000
000000000020d464	add	x1, x1, #0xf0e ; literal pool for: "Unspecified"
000000000020d468	add	x0, sp, #0x8
000000000020d46c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020d470	add	x0, sp, #0x20
000000000020d474	add	x1, sp, #0x8
000000000020d478	bl	__ZN12GenericLabel14SetDescriptionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000020d47c	ldrsb	w8, [sp, #0x1f]
000000000020d480	tbz	w8, #0x1f, 0x20d48c
000000000020d484	ldr	x0, [sp, #0x8]
000000000020d488	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020d48c	ldr	x21, [x23]
000000000020d490	ldr	x8, [x19]
000000000020d494	cmp	x21, x8
000000000020d498	b.eq	0x20d4b8
000000000020d49c	add	x2, sp, #0x20
000000000020d4a0	mov	x0, x19
000000000020d4a4	mov	x1, x21
000000000020d4a8	bl	__ZNSt3__19allocatorI12GenericLabelE9constructB8ue170006IS1_JRKS1_EEEvPT_DpOT0_
000000000020d4ac	add	x8, x21, #0x48
000000000020d4b0	str	x8, [x23]
000000000020d4b4	b	0x20d4c4
000000000020d4b8	add	x1, sp, #0x20
000000000020d4bc	mov	x0, x20
000000000020d4c0	bl	__ZNSt3__16vectorI12GenericLabelNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
000000000020d4c4	adrp	x1, 1047 ; 0x624000
000000000020d4c8	add	x1, x1, #0x6fb ; literal pool for: "Reaxys"
000000000020d4cc	add	x0, sp, #0x8
000000000020d4d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020d4d4	add	x0, sp, #0x20
000000000020d4d8	add	x1, sp, #0x8
000000000020d4dc	bl	__ZN12GenericLabel8SetGroupERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000020d4e0	ldrsb	w8, [sp, #0x1f]
000000000020d4e4	tbz	w8, #0x1f, 0x20d4f0
000000000020d4e8	ldr	x0, [sp, #0x8]
000000000020d4ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020d4f0	adrp	x1, 1047 ; 0x624000
000000000020d4f4	add	x1, x1, #0x702 ; literal pool for: "AH"
000000000020d4f8	add	x0, sp, #0x8
000000000020d4fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020d500	add	x0, sp, #0x20
000000000020d504	add	x1, sp, #0x8
000000000020d508	bl	__ZN12GenericLabel7SetNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000020d50c	ldrsb	w8, [sp, #0x1f]
000000000020d510	tbz	w8, #0x1f, 0x20d51c
000000000020d514	ldr	x0, [sp, #0x8]
000000000020d518	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020d51c	adrp	x1, 1047 ; 0x624000
000000000020d520	add	x1, x1, #0x705 ; literal pool for: "Any or H"
000000000020d524	add	x0, sp, #0x8
000000000020d528	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020d52c	add	x0, sp, #0x20
000000000020d530	add	x1, sp, #0x8
000000000020d534	bl	__ZN12GenericLabel14SetDescriptionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000020d538	ldrsb	w8, [sp, #0x1f]
000000000020d53c	tbz	w8, #0x1f, 0x20d548
000000000020d540	ldr	x0, [sp, #0x8]
000000000020d544	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020d548	ldr	x21, [x23]
000000000020d54c	ldr	x8, [x19]
000000000020d550	cmp	x21, x8
000000000020d554	b.eq	0x20d574
000000000020d558	add	x2, sp, #0x20
000000000020d55c	mov	x0, x19
000000000020d560	mov	x1, x21
000000000020d564	bl	__ZNSt3__19allocatorI12GenericLabelE9constructB8ue170006IS1_JRKS1_EEEvPT_DpOT0_
000000000020d568	add	x8, x21, #0x48
; ... (truncated 1584 instructions)
```

### `GenericLabelsService::LoadFromText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN20GenericLabelsService12LoadFromTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：271 行

```asm
000000000020ef3c	sub	sp, sp, #0x140
000000000020ef40	stp	x28, x27, [sp, #0xf0]
000000000020ef44	stp	x24, x23, [sp, #0x100]
000000000020ef48	stp	x22, x21, [sp, #0x110]
000000000020ef4c	stp	x20, x19, [sp, #0x120]
000000000020ef50	stp	x29, x30, [sp, #0x130]
000000000020ef54	add	x29, sp, #0x130
000000000020ef58	mov	x21, x1
000000000020ef5c	mov	x19, x0
000000000020ef60	adrp	x8, 1132 ; 0x67a000
000000000020ef64	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000020ef68	ldr	x8, [x8]
000000000020ef6c	stur	x8, [x29, #-0x48]
000000000020ef70	mov	x20, x0
000000000020ef74	ldp	x24, x22, [x20, #0x8]!
000000000020ef78	cmp	x22, x24
000000000020ef7c	b.eq	0x20ef9c
000000000020ef80	add	x23, x19, #0x18
000000000020ef84	sub	x22, x22, #0x48
000000000020ef88	mov	x0, x23
000000000020ef8c	mov	x1, x22
000000000020ef90	bl	__ZNSt3__19allocatorI12GenericLabelE7destroyB8ue170006EPS1_
000000000020ef94	cmp	x22, x24
000000000020ef98	b.ne	0x20ef84
000000000020ef9c	str	x24, [x19, #0x10]
000000000020efa0	ldrsb	w8, [x21, #0x17]
000000000020efa4	tbnz	w8, #0x1f, 0x20efbc
000000000020efa8	ldr	q0, [x21]
000000000020efac	stur	q0, [x29, #-0x90]
000000000020efb0	ldr	x8, [x21, #0x10]
000000000020efb4	stur	x8, [x29, #-0x80]
000000000020efb8	b	0x20efc8
000000000020efbc	ldp	x1, x2, [x21]
000000000020efc0	sub	x0, x29, #0x90
000000000020efc4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000020efc8	sub	x0, x29, #0x90
000000000020efcc	mov	w1, #0xa
000000000020efd0	bl	0x57553c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
000000000020efd4	ldursb	w10, [x29, #-0x79]
000000000020efd8	and	x8, x10, #0xff
000000000020efdc	ldur	x9, [x29, #-0x88]
000000000020efe0	cmp	w10, #0x0
000000000020efe4	csel	x11, x9, x8, lt
000000000020efe8	cbz	x11, 0x20f038
000000000020efec	ldur	x12, [x29, #-0x90]
000000000020eff0	cmp	w10, #0x0
000000000020eff4	sub	x10, x29, #0x90
000000000020eff8	csel	x11, x12, x10, lt
000000000020effc	mov	w13, #0xa
000000000020f000	ldrb	w14, [x11]
000000000020f004	cmp	w14, #0xd
000000000020f008	b.ne	0x20f018
000000000020f00c	strb	w13, [x11]
000000000020f010	ldurb	w8, [x29, #-0x79]
000000000020f014	ldp	x12, x9, [x29, #-0x90]
000000000020f018	add	x11, x11, #0x1
000000000020f01c	sxtb	w14, w8
000000000020f020	cmp	w14, #0x0
000000000020f024	csel	x14, x12, x10, lt
000000000020f028	csel	x15, x9, x8, lt
000000000020f02c	add	x14, x14, x15
000000000020f030	cmp	x11, x14
000000000020f034	b.ne	0x20f000
000000000020f038	stp	xzr, xzr, [sp, #0x80]
000000000020f03c	str	xzr, [sp, #0x90]
000000000020f040	sub	x0, x29, #0x90
000000000020f044	mov	w1, #0xa
000000000020f048	mov	x2, #0x0
000000000020f04c	bl	0x5752d8 ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
000000000020f050	cmn	x0, #0x1
000000000020f054	b.eq	0x20f27c
000000000020f058	add	x21, x19, #0x18
000000000020f05c	adrp	x23, 1030 ; 0x615000
000000000020f060	add	x23, x23, #0xea0 ; literal pool for: "\t"
000000000020f064	add	x24, sp, #0x8
000000000020f068	sub	x0, x29, #0x90
000000000020f06c	mov	w1, #0xa
000000000020f070	mov	x2, #0x0
000000000020f074	bl	0x5752d8 ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
000000000020f078	mov	x3, x0
000000000020f07c	add	x0, sp, #0x68
000000000020f080	sub	x1, x29, #0x90
000000000020f084	add	x4, sp, #0x20
000000000020f088	mov	x2, #0x0
000000000020f08c	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000020f090	ldrb	w8, [sp, #0x7f]
000000000020f094	sxtb	w9, w8
000000000020f098	ldr	x10, [sp, #0x70]
000000000020f09c	cmp	w9, #0x0
000000000020f0a0	csel	x8, x10, x8, lt
000000000020f0a4	add	x2, x8, #0x1
000000000020f0a8	sub	x0, x29, #0x90
000000000020f0ac	mov	x1, #0x0
000000000020f0b0	bl	0x57547c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000020f0b4	ldrsb	w8, [sp, #0x7f]
000000000020f0b8	tbnz	w8, #0x1f, 0x20f11c
000000000020f0bc	and	w8, w8, #0xff
000000000020f0c0	cbz	w8, 0x20f264
000000000020f0c4	ldrb	w9, [sp, #0x68]
000000000020f0c8	cmp	w9, #0x23
000000000020f0cc	b.eq	0x20f254
000000000020f0d0	cmp	w9, #0x2d
000000000020f0d4	b.ne	0x20f140
000000000020f0d8	cmp	w8, #0x1
000000000020f0dc	b.eq	0x20f140
000000000020f0e0	add	x0, sp, #0x20
000000000020f0e4	add	x1, sp, #0x68
000000000020f0e8	add	x4, sp, #0x8
000000000020f0ec	mov	w2, #0x1
000000000020f0f0	mov	x3, #-0x1
000000000020f0f4	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000020f0f8	ldrsb	w8, [sp, #0x97]
000000000020f0fc	tbz	w8, #0x1f, 0x20f108
000000000020f100	ldr	x0, [sp, #0x80]
000000000020f104	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020f108	ldr	q0, [sp, #0x20]
000000000020f10c	str	q0, [sp, #0x80]
000000000020f110	ldr	x8, [sp, #0x30]
000000000020f114	str	x8, [sp, #0x90]
000000000020f118	b	0x20f254
000000000020f11c	ldr	x8, [sp, #0x70]
000000000020f120	cbz	x8, 0x20f25c
000000000020f124	ldr	x9, [sp, #0x68]
000000000020f128	ldrb	w9, [x9]
000000000020f12c	cmp	w9, #0x23
000000000020f130	b.eq	0x20f254
000000000020f134	cmp	w9, #0x2d
000000000020f138	ccmp	x8, #0x1, #0x4, eq
000000000020f13c	b.ne	0x20f0e0
000000000020f140	str	xzr, [sp, #0x60]
000000000020f144	movi.2d	v0, #0000000000000000
000000000020f148	stp	q0, q0, [sp, #0x40]
000000000020f14c	stp	q0, q0, [sp, #0x20]
000000000020f150	add	x0, sp, #0x20
000000000020f154	add	x1, sp, #0x80
000000000020f158	bl	__ZN12GenericLabel8SetGroupERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000020f15c	stp	xzr, xzr, [sp, #0x8]
000000000020f160	str	xzr, [sp, #0x18]
000000000020f164	add	x8, x23, #0x1
000000000020f168	stp	x23, x8, [x29, #-0x78]
000000000020f16c	sub	x0, x29, #0x60
000000000020f170	sub	x1, x29, #0x78
000000000020f174	bl	__ZN5boost9algorithm6detail10is_any_ofFIcEC2INS_14iterator_rangeIPKcEEEERKT_
000000000020f178	add	x0, sp, #0x8
000000000020f17c	add	x1, sp, #0x68
000000000020f180	sub	x2, x29, #0x60
000000000020f184	mov	w3, #0x0
000000000020f188	bl	__ZN5boost9algorithm5splitINSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEERS9_NS0_6detail10is_any_ofFIcEEEERT_SH_OT0_T1_NS0_24token_compress_mode_typeE
000000000020f18c	ldur	x8, [x29, #-0x50]
000000000020f190	cmp	x8, #0x11
000000000020f194	b.lo	0x20f1a4
000000000020f198	ldur	x0, [x29, #-0x60]
000000000020f19c	cbz	x0, 0x20f1a4
000000000020f1a0	bl	0x575998 ; symbol stub for: __ZdaPv
000000000020f1a4	ldp	x1, x8, [sp, #0x8]
000000000020f1a8	cmp	x1, x8
000000000020f1ac	b.eq	0x20f218
000000000020f1b0	sub	x8, x8, x1
000000000020f1b4	cmp	x8, #0x18
000000000020f1b8	b.ne	0x20f1cc
000000000020f1bc	add	x0, sp, #0x20
000000000020f1c0	bl	__ZN12GenericLabel7SetNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000020f1c4	ldr	x1, [sp, #0x8]
000000000020f1c8	b	0x20f1dc
000000000020f1cc	add	x0, sp, #0x20
000000000020f1d0	bl	__ZN12GenericLabel7SetNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000020f1d4	ldr	x8, [sp, #0x8]
000000000020f1d8	add	x1, x8, #0x18
000000000020f1dc	add	x0, sp, #0x20
000000000020f1e0	bl	__ZN12GenericLabel14SetDescriptionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000020f1e4	ldp	x22, x8, [x19, #0x10]
000000000020f1e8	cmp	x22, x8
000000000020f1ec	b.eq	0x20f20c
000000000020f1f0	add	x2, sp, #0x20
000000000020f1f4	mov	x0, x21
000000000020f1f8	mov	x1, x22
000000000020f1fc	bl	__ZNSt3__19allocatorI12GenericLabelE9constructB8ue170006IS1_JRKS1_EEEvPT_DpOT0_
000000000020f200	add	x8, x22, #0x48
000000000020f204	str	x8, [x19, #0x10]
000000000020f208	b	0x20f218
000000000020f20c	add	x1, sp, #0x20
000000000020f210	mov	x0, x20
000000000020f214	bl	__ZNSt3__16vectorI12GenericLabelNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
000000000020f218	stur	x24, [x29, #-0x78]
000000000020f21c	sub	x0, x29, #0x78
000000000020f220	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000020f224	ldrsb	w8, [sp, #0x67]
000000000020f228	tbz	w8, #0x1f, 0x20f234
000000000020f22c	ldr	x0, [sp, #0x50]
000000000020f230	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020f234	ldrsb	w8, [sp, #0x4f]
000000000020f238	tbz	w8, #0x1f, 0x20f244
000000000020f23c	ldr	x0, [sp, #0x38]
000000000020f240	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020f244	ldrsb	w8, [sp, #0x37]
000000000020f248	tbz	w8, #0x1f, 0x20f254
000000000020f24c	ldr	x0, [sp, #0x20]
000000000020f250	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020f254	ldrsb	w8, [sp, #0x7f]
000000000020f258	tbz	w8, #0x1f, 0x20f264
000000000020f25c	ldr	x0, [sp, #0x68]
000000000020f260	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020f264	sub	x0, x29, #0x90
000000000020f268	mov	w1, #0xa
000000000020f26c	mov	x2, #0x0
000000000020f270	bl	0x5752d8 ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
000000000020f274	cmn	x0, #0x1
000000000020f278	b.ne	0x20f068
000000000020f27c	ldrsb	w8, [sp, #0x97]
000000000020f280	tbz	w8, #0x1f, 0x20f28c
000000000020f284	ldr	x0, [sp, #0x80]
000000000020f288	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020f28c	ldursb	w8, [x29, #-0x79]
000000000020f290	tbz	w8, #0x1f, 0x20f29c
000000000020f294	ldur	x0, [x29, #-0x90]
000000000020f298	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020f29c	ldur	x8, [x29, #-0x48]
000000000020f2a0	adrp	x9, 1131 ; 0x67a000
000000000020f2a4	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000020f2a8	ldr	x9, [x9]
000000000020f2ac	cmp	x9, x8
000000000020f2b0	b.ne	0x20f2d0
000000000020f2b4	ldp	x29, x30, [sp, #0x130]
000000000020f2b8	ldp	x20, x19, [sp, #0x120]
000000000020f2bc	ldp	x22, x21, [sp, #0x110]
000000000020f2c0	ldp	x24, x23, [sp, #0x100]
000000000020f2c4	ldp	x28, x27, [sp, #0xf0]
000000000020f2c8	add	sp, sp, #0x140
000000000020f2cc	ret
000000000020f2d0	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000020f2d4	mov	x20, x0
000000000020f2d8	b	0x20f360
000000000020f2dc	b	0x20f334
000000000020f2e0	mov	x20, x0
000000000020f2e4	str	x22, [x19, #0x10]
000000000020f2e8	b	0x20f318
000000000020f2ec	mov	x20, x0
000000000020f2f0	ldur	x8, [x29, #-0x50]
000000000020f2f4	cmp	x8, #0x11
000000000020f2f8	b.lo	0x20f318
000000000020f2fc	ldur	x0, [x29, #-0x60]
000000000020f300	cbz	x0, 0x20f318
000000000020f304	bl	0x575998 ; symbol stub for: __ZdaPv
000000000020f308	b	0x20f318
000000000020f30c	mov	x20, x0
000000000020f310	b	0x20f328
000000000020f314	mov	x20, x0
000000000020f318	add	x8, sp, #0x8
000000000020f31c	stur	x8, [x29, #-0x68]
000000000020f320	sub	x0, x29, #0x68
; ... (truncated 21 instructions)
```

### `GenericLabelsService::GetSharedService()`

- **符号原名**：`__ZN20GenericLabelsService16GetSharedServiceEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
000000000020ce24	sub	sp, sp, #0x40
000000000020ce28	stp	x22, x21, [sp, #0x10]
000000000020ce2c	stp	x20, x19, [sp, #0x20]
000000000020ce30	stp	x29, x30, [sp, #0x30]
000000000020ce34	add	x29, sp, #0x30
000000000020ce38	mov	x19, x8
000000000020ce3c	adrp	x21, 1220 ; 0x6d0000
000000000020ce40	ldr	x8, [x21, #0xb10]
000000000020ce44	cbnz	x8, 0x20cedc
000000000020ce48	mov	w0, #0x40
000000000020ce4c	bl	0x5759bc ; symbol stub for: __Znwm
000000000020ce50	str	xzr, [x0, #0x10]
000000000020ce54	adrp	x8, 1160 ; 0x694000
000000000020ce58	add	x8, x8, #0x358
000000000020ce5c	add	x8, x8, #0x10
000000000020ce60	stp	x8, xzr, [x0]
000000000020ce64	stp	xzr, xzr, [x0, #0x20]
000000000020ce68	adrp	x8, 1143 ; 0x683000
000000000020ce6c	add	x8, x8, #0x258
000000000020ce70	add	x8, x8, #0x10
000000000020ce74	mov	x9, #0x7ff8000000000000
000000000020ce78	stp	xzr, x9, [x0, #0x30]
000000000020ce7c	str	x0, [sp, #0x8]
000000000020ce80	str	x8, [x0, #0x18]!
000000000020ce84	str	x0, [sp]
000000000020ce88	adrp	x0, 1220 ; 0x6d0000
000000000020ce8c	add	x0, x0, #0xb10
000000000020ce90	mov	x1, sp
000000000020ce94	bl	__ZNSt3__110shared_ptrI20GenericLabelsServiceEaSB8ue170006I29GenericLabelsFileBasedServicevEERS2_ONS0_IT_EE
000000000020ce98	ldr	x20, [sp, #0x8]
000000000020ce9c	cbz	x20, 0x20cec8
000000000020cea0	add	x8, x20, #0x8
000000000020cea4	mov	x9, #-0x1
000000000020cea8	ldaddal	x9, x8, [x8]
000000000020ceac	cbnz	x8, 0x20cec8
000000000020ceb0	ldr	x8, [x20]
000000000020ceb4	ldr	x8, [x8, #0x10]
000000000020ceb8	mov	x0, x20
000000000020cebc	blr	x8
000000000020cec0	mov	x0, x20
000000000020cec4	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000020cec8	ldr	x0, [x21, #0xb10]
000000000020cecc	ldr	x8, [x0]
000000000020ced0	ldr	x8, [x8, #0x10]
000000000020ced4	blr	x8
000000000020ced8	ldr	x8, [x21, #0xb10]
000000000020cedc	adrp	x9, 1220 ; 0x6d0000
000000000020cee0	ldr	x9, [x9, #0xb18]
000000000020cee4	stp	x8, x9, [x19]
000000000020cee8	cbz	x9, 0x20cef8
000000000020ceec	add	x8, x9, #0x8
000000000020cef0	mov	w9, #0x1
000000000020cef4	ldadd	x9, x8, [x8]
000000000020cef8	ldp	x29, x30, [sp, #0x30]
000000000020cefc	ldp	x20, x19, [sp, #0x20]
000000000020cf00	ldp	x22, x21, [sp, #0x10]
000000000020cf04	add	sp, sp, #0x40
000000000020cf08	ret
```

### `GenericLabelsService::IsGenericLabelAppliedToAtom(CDAtom const&) const`

- **符号原名**：`__ZNK20GenericLabelsService27IsGenericLabelAppliedToAtomERK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
000000000020d120	stp	x22, x21, [sp, #-0x30]!
000000000020d124	stp	x20, x19, [sp, #0x10]
000000000020d128	stp	x29, x30, [sp, #0x20]
000000000020d12c	add	x29, sp, #0x20
000000000020d130	mov	x19, x1
000000000020d134	mov	x21, x0
000000000020d138	mov	x0, x1
000000000020d13c	bl	__ZNK6CDAtom9IsLabeledEv
000000000020d140	cbz	w0, 0x20d174
000000000020d144	ldp	x20, x21, [x21, #0x8]
000000000020d148	cmp	x20, x21
000000000020d14c	b.eq	0x20d170
000000000020d150	mov	x0, x20
000000000020d154	mov	x1, x19
000000000020d158	bl	__ZNK12GenericLabel15IsAppliedToAtomERK6CDAtom
000000000020d15c	tbnz	w0, #0x0, 0x20d174
000000000020d160	add	x20, x20, #0x48
000000000020d164	cmp	x20, x21
000000000020d168	b.ne	0x20d150
000000000020d16c	b	0x20d174
000000000020d170	mov	w0, #0x0
000000000020d174	ldp	x29, x30, [sp, #0x20]
000000000020d178	ldp	x20, x19, [sp, #0x10]
000000000020d17c	ldp	x22, x21, [sp], #0x30
000000000020d180	ret
```

### `GenericLabelsService::~GenericLabelsService()`

- **符号原名**：`__ZN20GenericLabelsServiceD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000020d068	sub	sp, sp, #0x30
000000000020d06c	stp	x20, x19, [sp, #0x10]
000000000020d070	stp	x29, x30, [sp, #0x20]
000000000020d074	add	x29, sp, #0x20
000000000020d078	mov	x19, x0
000000000020d07c	adrp	x8, 1159 ; 0x694000
000000000020d080	add	x8, x8, #0x330
000000000020d084	mov	x9, x0
000000000020d088	str	x8, [x9], #0x8
000000000020d08c	str	x9, [sp, #0x8]
000000000020d090	add	x0, sp, #0x8
000000000020d094	bl	__ZNSt3__16vectorI12GenericLabelNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000020d098	mov	x0, x19
000000000020d09c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020d0a0	ldp	x29, x30, [sp, #0x20]
000000000020d0a4	ldp	x20, x19, [sp, #0x10]
000000000020d0a8	add	sp, sp, #0x30
000000000020d0ac	ret
```

### `GenericLabelsService::~GenericLabelsService()`

- **符号原名**：`__ZN20GenericLabelsServiceD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000020cfe0	sub	sp, sp, #0x30
000000000020cfe4	stp	x20, x19, [sp, #0x10]
000000000020cfe8	stp	x29, x30, [sp, #0x20]
000000000020cfec	add	x29, sp, #0x20
000000000020cff0	mov	x19, x0
000000000020cff4	adrp	x8, 1160 ; 0x694000
000000000020cff8	add	x8, x8, #0x330
000000000020cffc	mov	x9, x0
000000000020d000	str	x8, [x9], #0x8
000000000020d004	str	x9, [sp, #0x8]
000000000020d008	add	x0, sp, #0x8
000000000020d00c	bl	__ZNSt3__16vectorI12GenericLabelNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000020d010	mov	x0, x19
000000000020d014	ldp	x29, x30, [sp, #0x20]
000000000020d018	ldp	x20, x19, [sp, #0x10]
000000000020d01c	add	sp, sp, #0x30
000000000020d020	ret
```

### `GenericLabelsService::~GenericLabelsService()`

- **符号原名**：`__ZN20GenericLabelsServiceD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000020d024	sub	sp, sp, #0x30
000000000020d028	stp	x20, x19, [sp, #0x10]
000000000020d02c	stp	x29, x30, [sp, #0x20]
000000000020d030	add	x29, sp, #0x20
000000000020d034	mov	x19, x0
000000000020d038	adrp	x8, 1159 ; 0x694000
000000000020d03c	add	x8, x8, #0x330
000000000020d040	mov	x9, x0
000000000020d044	str	x8, [x9], #0x8
000000000020d048	str	x9, [sp, #0x8]
000000000020d04c	add	x0, sp, #0x8
000000000020d050	bl	__ZNSt3__16vectorI12GenericLabelNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000020d054	mov	x0, x19
000000000020d058	ldp	x29, x30, [sp, #0x20]
000000000020d05c	ldp	x20, x19, [sp, #0x10]
000000000020d060	add	sp, sp, #0x30
000000000020d064	ret
```

### `GenericLabelsService::GetGenericLabelAtIndex(unsigned long) const`

- **符号原名**：`__ZNK20GenericLabelsService22GetGenericLabelAtIndexEm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000020d0dc	stp	x29, x30, [sp, #-0x10]!
000000000020d0e0	mov	x29, sp
000000000020d0e4	ldp	x8, x9, [x0, #0x8]!
000000000020d0e8	sub	x9, x9, x8
000000000020d0ec	asr	x9, x9, #3
000000000020d0f0	mov	x10, #0x8e39
000000000020d0f4	movk	x10, #0x38e3, lsl #16
000000000020d0f8	movk	x10, #0xe38e, lsl #32
000000000020d0fc	movk	x10, #0x8e38, lsl #48
000000000020d100	mul	x9, x9, x10
000000000020d104	cmp	x9, x1
000000000020d108	b.ls	0x20d11c
000000000020d10c	mov	w9, #0x48
000000000020d110	madd	x0, x1, x9, x8
000000000020d114	ldp	x29, x30, [sp], #0x10
000000000020d118	ret
000000000020d11c	bl	__ZNKSt3__16vectorI12GenericLabelNS_9allocatorIS1_EEE20__throw_out_of_rangeB8ue170006Ev
```

### `GenericLabelsService::GetGenericLabelsCount() const`

- **符号原名**：`__ZNK20GenericLabelsService21GetGenericLabelsCountEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
000000000020d0b8	ldp	x9, x8, [x0, #0x8]
000000000020d0bc	sub	x8, x8, x9
000000000020d0c0	asr	x8, x8, #3
000000000020d0c4	mov	x9, #0x8e39
000000000020d0c8	movk	x9, #0x38e3, lsl #16
000000000020d0cc	movk	x9, #0xe38e, lsl #32
000000000020d0d0	movk	x9, #0x8e38, lsl #48
000000000020d0d4	mul	x0, x8, x9
000000000020d0d8	ret
```

