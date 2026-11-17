# 类反汇编规范：`FASTAPeptideFileImporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FASTAPeptideFileImporter::GetMimeTypes() const` | 59 | Complex |
| `FASTAPeptideFileImporter::GetFileExtensions() const` | 59 | Complex |
| `FASTAPeptideFileImporter::ConvertToHELM(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 8 | Medium |
| `FASTAPeptideFileImporter::~FASTAPeptideFileImporter()` | 1 | Trivial/Inline |
| `FASTAPeptideFileImporter::~FASTAPeptideFileImporter()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FASTAPeptideFileImporter::GetMimeTypes() const`

- **符号原名**：`__ZNK24FASTAPeptideFileImporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
0000000000370324	sub	sp, sp, #0x60
0000000000370328	stp	x22, x21, [sp, #0x30]
000000000037032c	stp	x20, x19, [sp, #0x40]
0000000000370330	stp	x29, x30, [sp, #0x50]
0000000000370334	add	x29, sp, #0x50
0000000000370338	mov	x19, x8
000000000037033c	adrp	x8, 778 ; 0x67a000
0000000000370340	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000370344	ldr	x8, [x8]
0000000000370348	str	x8, [sp, #0x28]
000000000037034c	adrp	x1, 680 ; 0x618000
0000000000370350	add	x1, x1, #0x64d ; literal pool for: "chemical/seq-aa-fasta"
0000000000370354	add	x21, sp, #0x10
0000000000370358	add	x0, sp, #0x10
000000000037035c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000370360	stp	xzr, xzr, [x19]
0000000000370364	str	xzr, [x19, #0x10]
0000000000370368	str	x19, [sp]
000000000037036c	strb	wzr, [sp, #0x8]
0000000000370370	mov	w0, #0x18
0000000000370374	bl	0x5759bc ; symbol stub for: __Znwm
0000000000370378	mov	x20, x0
000000000037037c	stp	x0, x0, [x19]
0000000000370380	add	x8, x0, #0x18
0000000000370384	mov	x0, x19
0000000000370388	str	x8, [x0, #0x10]!
000000000037038c	add	x2, x21, #0x18
0000000000370390	add	x1, sp, #0x10
0000000000370394	mov	x3, x20
0000000000370398	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
000000000037039c	str	x0, [x19, #0x8]
00000000003703a0	ldrsb	w8, [sp, #0x27]
00000000003703a4	tbz	w8, #0x1f, 0x3703b0
00000000003703a8	ldr	x0, [sp, #0x10]
00000000003703ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003703b0	ldr	x8, [sp, #0x28]
00000000003703b4	adrp	x9, 778 ; 0x67a000
00000000003703b8	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003703bc	ldr	x9, [x9]
00000000003703c0	cmp	x9, x8
00000000003703c4	b.ne	0x3703dc
00000000003703c8	ldp	x29, x30, [sp, #0x50]
00000000003703cc	ldp	x20, x19, [sp, #0x40]
00000000003703d0	ldp	x22, x21, [sp, #0x30]
00000000003703d4	add	sp, sp, #0x60
00000000003703d8	ret
00000000003703dc	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000003703e0	mov	x21, x0
00000000003703e4	str	x20, [x19, #0x8]
00000000003703e8	b	0x3703f0
00000000003703ec	mov	x21, x0
00000000003703f0	mov	x0, sp
00000000003703f4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000003703f8	ldrsb	w8, [sp, #0x27]
00000000003703fc	tbz	w8, #0x1f, 0x370408
0000000000370400	ldr	x0, [sp, #0x10]
0000000000370404	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000370408	mov	x0, x21
000000000037040c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FASTAPeptideFileImporter::GetFileExtensions() const`

- **符号原名**：`__ZNK24FASTAPeptideFileImporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
0000000000370410	sub	sp, sp, #0x60
0000000000370414	stp	x22, x21, [sp, #0x30]
0000000000370418	stp	x20, x19, [sp, #0x40]
000000000037041c	stp	x29, x30, [sp, #0x50]
0000000000370420	add	x29, sp, #0x50
0000000000370424	mov	x19, x8
0000000000370428	adrp	x8, 778 ; 0x67a000
000000000037042c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000370430	ldr	x8, [x8]
0000000000370434	str	x8, [sp, #0x28]
0000000000370438	adrp	x1, 702 ; 0x62e000
000000000037043c	add	x1, x1, #0x79e ; literal pool for: "faa"
0000000000370440	add	x21, sp, #0x10
0000000000370444	add	x0, sp, #0x10
0000000000370448	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000037044c	stp	xzr, xzr, [x19]
0000000000370450	str	xzr, [x19, #0x10]
0000000000370454	str	x19, [sp]
0000000000370458	strb	wzr, [sp, #0x8]
000000000037045c	mov	w0, #0x18
0000000000370460	bl	0x5759bc ; symbol stub for: __Znwm
0000000000370464	mov	x20, x0
0000000000370468	stp	x0, x0, [x19]
000000000037046c	add	x8, x0, #0x18
0000000000370470	mov	x0, x19
0000000000370474	str	x8, [x0, #0x10]!
0000000000370478	add	x2, x21, #0x18
000000000037047c	add	x1, sp, #0x10
0000000000370480	mov	x3, x20
0000000000370484	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
0000000000370488	str	x0, [x19, #0x8]
000000000037048c	ldrsb	w8, [sp, #0x27]
0000000000370490	tbz	w8, #0x1f, 0x37049c
0000000000370494	ldr	x0, [sp, #0x10]
0000000000370498	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037049c	ldr	x8, [sp, #0x28]
00000000003704a0	adrp	x9, 778 ; 0x67a000
00000000003704a4	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003704a8	ldr	x9, [x9]
00000000003704ac	cmp	x9, x8
00000000003704b0	b.ne	0x3704c8
00000000003704b4	ldp	x29, x30, [sp, #0x50]
00000000003704b8	ldp	x20, x19, [sp, #0x40]
00000000003704bc	ldp	x22, x21, [sp, #0x30]
00000000003704c0	add	sp, sp, #0x60
00000000003704c4	ret
00000000003704c8	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000003704cc	mov	x21, x0
00000000003704d0	str	x20, [x19, #0x8]
00000000003704d4	b	0x3704dc
00000000003704d8	mov	x21, x0
00000000003704dc	mov	x0, sp
00000000003704e0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000003704e4	ldrsb	w8, [sp, #0x27]
00000000003704e8	tbz	w8, #0x1f, 0x3704f4
00000000003704ec	ldr	x0, [sp, #0x10]
00000000003704f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003704f4	mov	x0, x21
00000000003704f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FASTAPeptideFileImporter::ConvertToHELM(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN24FASTAPeptideFileImporter13ConvertToHELMERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000003704fc	sub	sp, sp, #0x20
0000000000370500	stp	x29, x30, [sp, #0x10]
0000000000370504	add	x29, sp, #0x10
0000000000370508	add	x0, sp, #0x8
000000000037050c	bl	__ZNK20FASTAToHELMConverter14ConvertPeptideERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000370510	ldp	x29, x30, [sp, #0x10]
0000000000370514	add	sp, sp, #0x20
0000000000370518	ret
```

### `FASTAPeptideFileImporter::~FASTAPeptideFileImporter()`

- **符号原名**：`__ZN24FASTAPeptideFileImporterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000370520	stp	x29, x30, [sp, #-0x10]!
0000000000370524	mov	x29, sp
0000000000370528	bl	__ZN12FileImporterD2Ev
000000000037052c	ldp	x29, x30, [sp], #0x10
0000000000370530	b	0x5759a4 ; symbol stub for: __ZdlPv
```

