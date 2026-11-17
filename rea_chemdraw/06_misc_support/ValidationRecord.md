# 类反汇编规范：`ValidationRecord`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ValidationRecord::ValidationRecord(__CFString const* const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 1 | Trivial/Inline |
| `ValidationRecord::~ValidationRecord()` | 1 | Trivial/Inline |
| `ValidationRecord::ValidationRecord(__CFString const* const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 36 | Complex |
| `ValidationRecord::ValidationRecord(ValidationRecord const&)` | 24 | Medium |
| `ValidationRecord::operator=(ValidationRecord const&)` | 16 | Medium |
| `ValidationRecord::ValidationRecord(ValidationRecord const&)` | 1 | Trivial/Inline |
| `ValidationRecord::~ValidationRecord()` | 19 | Medium |
| `ValidationRecord::~ValidationRecord()` | 5 | Medium |
| `ValidationRecord::HasErrors() const` | 9 | Medium |
| `ValidationRecord::GetErrorMessage() const` | 2 | Trivial/Inline |
| `ValidationRecord::GetPathOfFailedValidation() const` | 11 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ValidationRecord::ValidationRecord(__CFString const* const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN16ValidationRecordC2ERKPK10__CFStringRNSt3__112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000002ec584	stp	x22, x21, [sp, #-0x30]!
00000000002ec588	stp	x20, x19, [sp, #0x10]
00000000002ec58c	stp	x29, x30, [sp, #0x20]
00000000002ec590	add	x29, sp, #0x20
00000000002ec594	mov	x19, x0
00000000002ec598	adrp	x8, 944 ; 0x69c000
00000000002ec59c	add	x8, x8, #0xb0
00000000002ec5a0	ldr	x0, [x1]
00000000002ec5a4	stp	x8, x0, [x19]
00000000002ec5a8	add	x20, x19, #0x10
00000000002ec5ac	ldrsb	w8, [x2, #0x17]
00000000002ec5b0	tbnz	w8, #0x1f, 0x2ec5cc
00000000002ec5b4	ldr	q0, [x2]
00000000002ec5b8	ldr	x8, [x2, #0x10]
00000000002ec5bc	str	x8, [x20, #0x10]
00000000002ec5c0	str	q0, [x20]
00000000002ec5c4	cbnz	x0, 0x2ec5e0
00000000002ec5c8	b	0x2ec5e4
00000000002ec5cc	ldp	x1, x2, [x2]
00000000002ec5d0	mov	x0, x20
00000000002ec5d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002ec5d8	ldr	x0, [x19, #0x8]
00000000002ec5dc	cbz	x0, 0x2ec5e4
00000000002ec5e0	bl	0x5728cc ; symbol stub for: _CFRetain
00000000002ec5e4	mov	x0, x19
00000000002ec5e8	ldp	x29, x30, [sp, #0x20]
00000000002ec5ec	ldp	x20, x19, [sp, #0x10]
00000000002ec5f0	ldp	x22, x21, [sp], #0x30
00000000002ec5f4	ret
00000000002ec5f8	mov	x21, x0
00000000002ec5fc	ldrsb	w8, [x19, #0x27]
00000000002ec600	tbz	w8, #0x1f, 0x2ec60c
00000000002ec604	ldr	x0, [x20]
00000000002ec608	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ec60c	mov	x0, x21
00000000002ec610	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ValidationRecord::ValidationRecord(ValidationRecord const&)`

- **符号原名**：`__ZN16ValidationRecordC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000002ec614	stp	x22, x21, [sp, #-0x30]!
00000000002ec618	stp	x20, x19, [sp, #0x10]
00000000002ec61c	stp	x29, x30, [sp, #0x20]
00000000002ec620	add	x29, sp, #0x20
00000000002ec624	mov	x19, x0
00000000002ec628	adrp	x8, 944 ; 0x69c000
00000000002ec62c	add	x8, x8, #0xb0
00000000002ec630	str	x8, [x0]
00000000002ec634	mov	x21, x0
00000000002ec638	str	xzr, [x21, #0x10]!
00000000002ec63c	stp	xzr, xzr, [x0, #0x18]
00000000002ec640	bl	__ZN16ValidationRecordaSERKS_
00000000002ec644	mov	x0, x19
00000000002ec648	ldp	x29, x30, [sp, #0x20]
00000000002ec64c	ldp	x20, x19, [sp, #0x10]
00000000002ec650	ldp	x22, x21, [sp], #0x30
00000000002ec654	ret
00000000002ec658	mov	x20, x0
00000000002ec65c	ldrsb	w8, [x19, #0x27]
00000000002ec660	tbz	w8, #0x1f, 0x2ec66c
00000000002ec664	ldr	x0, [x21]
00000000002ec668	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ec66c	mov	x0, x20
00000000002ec670	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ValidationRecord::~ValidationRecord()`

- **符号原名**：`__ZN16ValidationRecordD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000002ec6b8	stp	x20, x19, [sp, #-0x20]!
00000000002ec6bc	stp	x29, x30, [sp, #0x10]
00000000002ec6c0	add	x29, sp, #0x10
00000000002ec6c4	mov	x19, x0
00000000002ec6c8	adrp	x8, 944 ; 0x69c000
00000000002ec6cc	add	x8, x8, #0xb0
00000000002ec6d0	str	x8, [x0]
00000000002ec6d4	ldr	x0, [x0, #0x8]
00000000002ec6d8	cbz	x0, 0x2ec6e0
00000000002ec6dc	bl	0x5728c0 ; symbol stub for: _CFRelease
00000000002ec6e0	ldrsb	w8, [x19, #0x27]
00000000002ec6e4	tbz	w8, #0x1f, 0x2ec6f0
00000000002ec6e8	ldr	x0, [x19, #0x10]
00000000002ec6ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ec6f0	mov	x0, x19
00000000002ec6f4	ldp	x29, x30, [sp, #0x10]
00000000002ec6f8	ldp	x20, x19, [sp], #0x20
00000000002ec6fc	ret
00000000002ec700	bl	___clang_call_terminate
```

### `ValidationRecord::operator=(ValidationRecord const&)`

- **符号原名**：`__ZN16ValidationRecordaSERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000002ec674	stp	x20, x19, [sp, #-0x20]!
00000000002ec678	stp	x29, x30, [sp, #0x10]
00000000002ec67c	add	x29, sp, #0x10
00000000002ec680	mov	x20, x1
00000000002ec684	mov	x19, x0
00000000002ec688	ldr	x0, [x1, #0x8]
00000000002ec68c	str	x0, [x19, #0x8]
00000000002ec690	cbz	x0, 0x2ec698
00000000002ec694	bl	0x5728cc ; symbol stub for: _CFRetain
00000000002ec698	add	x1, x20, #0x10
00000000002ec69c	add	x0, x19, #0x10
00000000002ec6a0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002ec6a4	mov	x0, x19
00000000002ec6a8	ldp	x29, x30, [sp, #0x10]
00000000002ec6ac	ldp	x20, x19, [sp], #0x20
00000000002ec6b0	ret
```

### `ValidationRecord::GetPathOfFailedValidation() const`

- **符号原名**：`__ZNK16ValidationRecord25GetPathOfFailedValidationEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000002ec744	ldrsb	w9, [x0, #0x27]
00000000002ec748	tbnz	w9, #0x1f, 0x2ec764
00000000002ec74c	add	x9, x0, #0x10
00000000002ec750	ldr	q0, [x9]
00000000002ec754	str	q0, [x8]
00000000002ec758	ldr	x9, [x9, #0x10]
00000000002ec75c	str	x9, [x8, #0x10]
00000000002ec760	ret
00000000002ec764	ldp	x1, x2, [x0, #0x10]
00000000002ec768	mov	x0, x8
00000000002ec76c	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `ValidationRecord::HasErrors() const`

- **符号原名**：`__ZNK16ValidationRecord9HasErrorsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000002ec718	stp	x29, x30, [sp, #-0x10]!
00000000002ec71c	mov	x29, sp
00000000002ec720	ldr	x0, [x0, #0x8]
00000000002ec724	cbz	x0, 0x2ec734
00000000002ec728	bl	0x572950 ; symbol stub for: _CFStringGetLength
00000000002ec72c	cmp	x0, #0x0
00000000002ec730	cset	w0, ne
00000000002ec734	ldp	x29, x30, [sp], #0x10
00000000002ec738	ret
```

### `ValidationRecord::~ValidationRecord()`

- **符号原名**：`__ZN16ValidationRecordD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002ec704	stp	x29, x30, [sp, #-0x10]!
00000000002ec708	mov	x29, sp
00000000002ec70c	bl	__ZN16ValidationRecordD2Ev
00000000002ec710	ldp	x29, x30, [sp], #0x10
00000000002ec714	b	0x5759a4 ; symbol stub for: __ZdlPv
```

