# 类反汇编规范：`FASTARNAFileImporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FASTARNAFileImporter::GetMimeTypes() const` | 59 | Complex |
| `FASTARNAFileImporter::GetFileExtensions() const` | 59 | Complex |
| `FASTARNAFileImporter::ConvertToHELM(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 8 | Medium |
| `FASTARNAFileImporter::~FASTARNAFileImporter()` | 1 | Trivial/Inline |
| `FASTARNAFileImporter::~FASTARNAFileImporter()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FASTARNAFileImporter::GetMimeTypes() const`

- **符号原名**：`__ZNK20FASTARNAFileImporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
000000000010aac4	sub	sp, sp, #0x60
000000000010aac8	stp	x22, x21, [sp, #0x30]
000000000010aacc	stp	x20, x19, [sp, #0x40]
000000000010aad0	stp	x29, x30, [sp, #0x50]
000000000010aad4	add	x29, sp, #0x50
000000000010aad8	mov	x19, x8
000000000010aadc	adrp	x8, 1392 ; 0x67a000
000000000010aae0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000010aae4	ldr	x8, [x8]
000000000010aae8	str	x8, [sp, #0x28]
000000000010aaec	adrp	x1, 1294 ; 0x618000
000000000010aaf0	add	x1, x1, #0x67a ; literal pool for: "chemical/seq-rna-fasta"
000000000010aaf4	add	x21, sp, #0x10
000000000010aaf8	add	x0, sp, #0x10
000000000010aafc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000010ab00	stp	xzr, xzr, [x19]
000000000010ab04	str	xzr, [x19, #0x10]
000000000010ab08	str	x19, [sp]
000000000010ab0c	strb	wzr, [sp, #0x8]
000000000010ab10	mov	w0, #0x18
000000000010ab14	bl	0x5759bc ; symbol stub for: __Znwm
000000000010ab18	mov	x20, x0
000000000010ab1c	stp	x0, x0, [x19]
000000000010ab20	add	x8, x0, #0x18
000000000010ab24	mov	x0, x19
000000000010ab28	str	x8, [x0, #0x10]!
000000000010ab2c	add	x2, x21, #0x18
000000000010ab30	add	x1, sp, #0x10
000000000010ab34	mov	x3, x20
000000000010ab38	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
000000000010ab3c	str	x0, [x19, #0x8]
000000000010ab40	ldrsb	w8, [sp, #0x27]
000000000010ab44	tbz	w8, #0x1f, 0x10ab50
000000000010ab48	ldr	x0, [sp, #0x10]
000000000010ab4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000010ab50	ldr	x8, [sp, #0x28]
000000000010ab54	adrp	x9, 1392 ; 0x67a000
000000000010ab58	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000010ab5c	ldr	x9, [x9]
000000000010ab60	cmp	x9, x8
000000000010ab64	b.ne	0x10ab7c
000000000010ab68	ldp	x29, x30, [sp, #0x50]
000000000010ab6c	ldp	x20, x19, [sp, #0x40]
000000000010ab70	ldp	x22, x21, [sp, #0x30]
000000000010ab74	add	sp, sp, #0x60
000000000010ab78	ret
000000000010ab7c	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000010ab80	mov	x21, x0
000000000010ab84	str	x20, [x19, #0x8]
000000000010ab88	b	0x10ab90
000000000010ab8c	mov	x21, x0
000000000010ab90	mov	x0, sp
000000000010ab94	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000010ab98	ldrsb	w8, [sp, #0x27]
000000000010ab9c	tbz	w8, #0x1f, 0x10aba8
000000000010aba0	ldr	x0, [sp, #0x10]
000000000010aba4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000010aba8	mov	x0, x21
000000000010abac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FASTARNAFileImporter::GetFileExtensions() const`

- **符号原名**：`__ZNK20FASTARNAFileImporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
000000000010abb0	sub	sp, sp, #0x60
000000000010abb4	stp	x22, x21, [sp, #0x30]
000000000010abb8	stp	x20, x19, [sp, #0x40]
000000000010abbc	stp	x29, x30, [sp, #0x50]
000000000010abc0	add	x29, sp, #0x50
000000000010abc4	mov	x19, x8
000000000010abc8	adrp	x8, 1392 ; 0x67a000
000000000010abcc	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000010abd0	ldr	x8, [x8]
000000000010abd4	str	x8, [sp, #0x28]
000000000010abd8	adrp	x1, 1294 ; 0x618000
000000000010abdc	add	x1, x1, #0xb22 ; literal pool for: "fna"
000000000010abe0	add	x21, sp, #0x10
000000000010abe4	add	x0, sp, #0x10
000000000010abe8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000010abec	stp	xzr, xzr, [x19]
000000000010abf0	str	xzr, [x19, #0x10]
000000000010abf4	str	x19, [sp]
000000000010abf8	strb	wzr, [sp, #0x8]
000000000010abfc	mov	w0, #0x18
000000000010ac00	bl	0x5759bc ; symbol stub for: __Znwm
000000000010ac04	mov	x20, x0
000000000010ac08	stp	x0, x0, [x19]
000000000010ac0c	add	x8, x0, #0x18
000000000010ac10	mov	x0, x19
000000000010ac14	str	x8, [x0, #0x10]!
000000000010ac18	add	x2, x21, #0x18
000000000010ac1c	add	x1, sp, #0x10
000000000010ac20	mov	x3, x20
000000000010ac24	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
000000000010ac28	str	x0, [x19, #0x8]
000000000010ac2c	ldrsb	w8, [sp, #0x27]
000000000010ac30	tbz	w8, #0x1f, 0x10ac3c
000000000010ac34	ldr	x0, [sp, #0x10]
000000000010ac38	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000010ac3c	ldr	x8, [sp, #0x28]
000000000010ac40	adrp	x9, 1392 ; 0x67a000
000000000010ac44	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000010ac48	ldr	x9, [x9]
000000000010ac4c	cmp	x9, x8
000000000010ac50	b.ne	0x10ac68
000000000010ac54	ldp	x29, x30, [sp, #0x50]
000000000010ac58	ldp	x20, x19, [sp, #0x40]
000000000010ac5c	ldp	x22, x21, [sp, #0x30]
000000000010ac60	add	sp, sp, #0x60
000000000010ac64	ret
000000000010ac68	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000010ac6c	mov	x21, x0
000000000010ac70	str	x20, [x19, #0x8]
000000000010ac74	b	0x10ac7c
000000000010ac78	mov	x21, x0
000000000010ac7c	mov	x0, sp
000000000010ac80	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000010ac84	ldrsb	w8, [sp, #0x27]
000000000010ac88	tbz	w8, #0x1f, 0x10ac94
000000000010ac8c	ldr	x0, [sp, #0x10]
000000000010ac90	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000010ac94	mov	x0, x21
000000000010ac98	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FASTARNAFileImporter::ConvertToHELM(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN20FASTARNAFileImporter13ConvertToHELMERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
000000000010ac9c	sub	sp, sp, #0x20
000000000010aca0	stp	x29, x30, [sp, #0x10]
000000000010aca4	add	x29, sp, #0x10
000000000010aca8	add	x0, sp, #0x8
000000000010acac	bl	__ZNK20FASTAToHELMConverter10ConvertRNAERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000010acb0	ldp	x29, x30, [sp, #0x10]
000000000010acb4	add	sp, sp, #0x20
000000000010acb8	ret
```

### `FASTARNAFileImporter::~FASTARNAFileImporter()`

- **符号原名**：`__ZN20FASTARNAFileImporterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000010acc0	stp	x29, x30, [sp, #-0x10]!
000000000010acc4	mov	x29, sp
000000000010acc8	bl	__ZN12FileImporterD2Ev
000000000010accc	ldp	x29, x30, [sp], #0x10
000000000010acd0	b	0x5759a4 ; symbol stub for: __ZdlPv
```

