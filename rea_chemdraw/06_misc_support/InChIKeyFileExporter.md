# 类反汇编规范：`InChIKeyFileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `InChIKeyFileExporter::GetMimeTypes() const` | 59 | Complex |
| `InChIKeyFileExporter::GetFileExtensions() const` | 59 | Complex |
| `InChIKeyFileExporter::GetFromCDXObject(CDXObject const&)` | 2 | Trivial/Inline |
| `InChIKeyFileExporter::~InChIKeyFileExporter()` | 1 | Trivial/Inline |
| `InChIKeyFileExporter::~InChIKeyFileExporter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `InChIKeyFileExporter::GetMimeTypes() const`

- **符号原名**：`__ZNK20InChIKeyFileExporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
000000000026b670	sub	sp, sp, #0x60
000000000026b674	stp	x22, x21, [sp, #0x30]
000000000026b678	stp	x20, x19, [sp, #0x40]
000000000026b67c	stp	x29, x30, [sp, #0x50]
000000000026b680	add	x29, sp, #0x50
000000000026b684	mov	x19, x8
000000000026b688	adrp	x8, 1039 ; 0x67a000
000000000026b68c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000026b690	ldr	x8, [x8]
000000000026b694	str	x8, [sp, #0x28]
000000000026b698	adrp	x1, 941 ; 0x618000
000000000026b69c	add	x1, x1, #0x346 ; literal pool for: "chemical/x-inchikey"
000000000026b6a0	add	x21, sp, #0x10
000000000026b6a4	add	x0, sp, #0x10
000000000026b6a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000026b6ac	stp	xzr, xzr, [x19]
000000000026b6b0	str	xzr, [x19, #0x10]
000000000026b6b4	str	x19, [sp]
000000000026b6b8	strb	wzr, [sp, #0x8]
000000000026b6bc	mov	w0, #0x18
000000000026b6c0	bl	0x5759bc ; symbol stub for: __Znwm
000000000026b6c4	mov	x20, x0
000000000026b6c8	stp	x0, x0, [x19]
000000000026b6cc	add	x8, x0, #0x18
000000000026b6d0	mov	x0, x19
000000000026b6d4	str	x8, [x0, #0x10]!
000000000026b6d8	add	x2, x21, #0x18
000000000026b6dc	add	x1, sp, #0x10
000000000026b6e0	mov	x3, x20
000000000026b6e4	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
000000000026b6e8	str	x0, [x19, #0x8]
000000000026b6ec	ldrsb	w8, [sp, #0x27]
000000000026b6f0	tbz	w8, #0x1f, 0x26b6fc
000000000026b6f4	ldr	x0, [sp, #0x10]
000000000026b6f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026b6fc	ldr	x8, [sp, #0x28]
000000000026b700	adrp	x9, 1039 ; 0x67a000
000000000026b704	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000026b708	ldr	x9, [x9]
000000000026b70c	cmp	x9, x8
000000000026b710	b.ne	0x26b728
000000000026b714	ldp	x29, x30, [sp, #0x50]
000000000026b718	ldp	x20, x19, [sp, #0x40]
000000000026b71c	ldp	x22, x21, [sp, #0x30]
000000000026b720	add	sp, sp, #0x60
000000000026b724	ret
000000000026b728	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000026b72c	mov	x21, x0
000000000026b730	str	x20, [x19, #0x8]
000000000026b734	b	0x26b73c
000000000026b738	mov	x21, x0
000000000026b73c	mov	x0, sp
000000000026b740	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000026b744	ldrsb	w8, [sp, #0x27]
000000000026b748	tbz	w8, #0x1f, 0x26b754
000000000026b74c	ldr	x0, [sp, #0x10]
000000000026b750	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026b754	mov	x0, x21
000000000026b758	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `InChIKeyFileExporter::GetFileExtensions() const`

- **符号原名**：`__ZNK20InChIKeyFileExporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
000000000026b75c	sub	sp, sp, #0x60
000000000026b760	stp	x22, x21, [sp, #0x30]
000000000026b764	stp	x20, x19, [sp, #0x40]
000000000026b768	stp	x29, x30, [sp, #0x50]
000000000026b76c	add	x29, sp, #0x50
000000000026b770	mov	x19, x8
000000000026b774	adrp	x8, 1039 ; 0x67a000
000000000026b778	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000026b77c	ldr	x8, [x8]
000000000026b780	str	x8, [sp, #0x28]
000000000026b784	adrp	x1, 956 ; 0x627000
000000000026b788	add	x1, x1, #0xea5 ; literal pool for: "inchikey"
000000000026b78c	add	x21, sp, #0x10
000000000026b790	add	x0, sp, #0x10
000000000026b794	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000026b798	stp	xzr, xzr, [x19]
000000000026b79c	str	xzr, [x19, #0x10]
000000000026b7a0	str	x19, [sp]
000000000026b7a4	strb	wzr, [sp, #0x8]
000000000026b7a8	mov	w0, #0x18
000000000026b7ac	bl	0x5759bc ; symbol stub for: __Znwm
000000000026b7b0	mov	x20, x0
000000000026b7b4	stp	x0, x0, [x19]
000000000026b7b8	add	x8, x0, #0x18
000000000026b7bc	mov	x0, x19
000000000026b7c0	str	x8, [x0, #0x10]!
000000000026b7c4	add	x2, x21, #0x18
000000000026b7c8	add	x1, sp, #0x10
000000000026b7cc	mov	x3, x20
000000000026b7d0	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
000000000026b7d4	str	x0, [x19, #0x8]
000000000026b7d8	ldrsb	w8, [sp, #0x27]
000000000026b7dc	tbz	w8, #0x1f, 0x26b7e8
000000000026b7e0	ldr	x0, [sp, #0x10]
000000000026b7e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026b7e8	ldr	x8, [sp, #0x28]
000000000026b7ec	adrp	x9, 1039 ; 0x67a000
000000000026b7f0	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000026b7f4	ldr	x9, [x9]
000000000026b7f8	cmp	x9, x8
000000000026b7fc	b.ne	0x26b814
000000000026b800	ldp	x29, x30, [sp, #0x50]
000000000026b804	ldp	x20, x19, [sp, #0x40]
000000000026b808	ldp	x22, x21, [sp, #0x30]
000000000026b80c	add	sp, sp, #0x60
000000000026b810	ret
000000000026b814	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000026b818	mov	x21, x0
000000000026b81c	str	x20, [x19, #0x8]
000000000026b820	b	0x26b828
000000000026b824	mov	x21, x0
000000000026b828	mov	x0, sp
000000000026b82c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000026b830	ldrsb	w8, [sp, #0x27]
000000000026b834	tbz	w8, #0x1f, 0x26b840
000000000026b838	ldr	x0, [sp, #0x10]
000000000026b83c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026b840	mov	x0, x21
000000000026b844	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

