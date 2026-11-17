# 类反汇编规范：`lmsException`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `lmsException::lmsException(lmsReturnCode, char const*)` | 1 | Trivial/Inline |
| `lmsException::~lmsException()` | 1 | Trivial/Inline |
| `lmsException::lmsException(lmsReturnCode, char const*)` | 100 | Complex |
| `lmsException::~lmsException()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `lmsException::lmsException(lmsReturnCode, char const*)`

- **符号原名**：`__ZN12lmsExceptionC2E13lmsReturnCodePKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：100 行

```asm
000000000014c5ac	sub	sp, sp, #0x90
000000000014c5b0	stp	x22, x21, [sp, #0x60]
000000000014c5b4	stp	x20, x19, [sp, #0x70]
000000000014c5b8	stp	x29, x30, [sp, #0x80]
000000000014c5bc	add	x29, sp, #0x80
000000000014c5c0	mov	x21, x2
000000000014c5c4	mov	x20, x1
000000000014c5c8	mov	x19, x0
000000000014c5cc	adrp	x8, 2217 ; 0x9f5000
000000000014c5d0	add	x8, x8, #0x398
000000000014c5d4	mov	w9, #0x18
000000000014c5d8	cbz	x2, 0x14c654
000000000014c5dc	umaddl	x22, w20, w9, x8
000000000014c5e0	adrp	x1, 1997 ; 0x919000
000000000014c5e4	add	x1, x1, #0x281 ; literal pool for: " - "
000000000014c5e8	add	x0, sp, #0x8
000000000014c5ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000014c5f0	ldrb	w8, [x22, #0x17]
000000000014c5f4	sxtb	w9, w8
000000000014c5f8	ldp	x10, x11, [x22]
000000000014c5fc	cmp	w9, #0x0
000000000014c600	csel	x2, x10, x22, lt
000000000014c604	csel	x3, x11, x8, lt
000000000014c608	add	x0, sp, #0x8
000000000014c60c	mov	x1, #0x0
000000000014c610	bl	0x888d34 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKcm
000000000014c614	ldr	q0, [x0]
000000000014c618	ldr	x8, [x0, #0x10]
000000000014c61c	str	x8, [sp, #0x30]
000000000014c620	str	q0, [sp, #0x20]
000000000014c624	stp	xzr, xzr, [x0, #0x8]
000000000014c628	str	xzr, [x0]
000000000014c62c	add	x0, sp, #0x20
000000000014c630	mov	x1, x21
000000000014c634	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000014c638	ldr	q0, [x0]
000000000014c63c	ldr	x8, [x0, #0x10]
000000000014c640	str	x8, [sp, #0x50]
000000000014c644	str	q0, [sp, #0x40]
000000000014c648	stp	xzr, xzr, [x0, #0x8]
000000000014c64c	str	xzr, [x0]
000000000014c650	b	0x14c680
000000000014c654	umaddl	x8, w20, w9, x8
000000000014c658	ldrsb	w9, [x8, #0x17]
000000000014c65c	tbnz	w9, #0x1f, 0x14c674
000000000014c660	ldr	q0, [x8]
000000000014c664	str	q0, [sp, #0x40]
000000000014c668	ldr	x8, [x8, #0x10]
000000000014c66c	str	x8, [sp, #0x50]
000000000014c670	b	0x14c680
000000000014c674	ldp	x1, x2, [x8]
000000000014c678	add	x0, sp, #0x40
000000000014c67c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000014c680	add	x1, sp, #0x40
000000000014c684	mov	x0, x19
000000000014c688	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000014c68c	ldrsb	w8, [sp, #0x57]
000000000014c690	tbz	w8, #0x1f, 0x14c69c
000000000014c694	ldr	x0, [sp, #0x40]
000000000014c698	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014c69c	cbz	x21, 0x14c6c0
000000000014c6a0	ldrsb	w8, [sp, #0x37]
000000000014c6a4	tbz	w8, #0x1f, 0x14c6b0
000000000014c6a8	ldr	x0, [sp, #0x20]
000000000014c6ac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014c6b0	ldrsb	w8, [sp, #0x1f]
000000000014c6b4	tbz	w8, #0x1f, 0x14c6c0
000000000014c6b8	ldr	x0, [sp, #0x8]
000000000014c6bc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014c6c0	adrp	x8, 2165 ; 0x9c1000
000000000014c6c4	add	x8, x8, #0xa50
000000000014c6c8	add	x8, x8, #0x10
000000000014c6cc	str	x8, [x19]
000000000014c6d0	str	w20, [x19, #0x10]
000000000014c6d4	mov	x0, x19
000000000014c6d8	ldp	x29, x30, [sp, #0x80]
000000000014c6dc	ldp	x20, x19, [sp, #0x70]
000000000014c6e0	ldp	x22, x21, [sp, #0x60]
000000000014c6e4	add	sp, sp, #0x90
000000000014c6e8	ret
000000000014c6ec	mov	x19, x0
000000000014c6f0	b	0x14c724
000000000014c6f4	mov	x19, x0
000000000014c6f8	b	0x14c710
000000000014c6fc	mov	x19, x0
000000000014c700	ldrsb	w8, [sp, #0x57]
000000000014c704	tbz	w8, #0x1f, 0x14c710
000000000014c708	ldr	x0, [sp, #0x40]
000000000014c70c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014c710	cbz	x21, 0x14c734
000000000014c714	ldrsb	w8, [sp, #0x37]
000000000014c718	tbz	w8, #0x1f, 0x14c724
000000000014c71c	ldr	x0, [sp, #0x20]
000000000014c720	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014c724	ldrsb	w8, [sp, #0x1f]
000000000014c728	tbz	w8, #0x1f, 0x14c734
000000000014c72c	ldr	x0, [sp, #0x8]
000000000014c730	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014c734	mov	x0, x19
000000000014c738	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lmsException::~lmsException()`

- **符号原名**：`__ZN12lmsExceptionD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000014c73c	stp	x29, x30, [sp, #-0x10]!
000000000014c740	mov	x29, sp
000000000014c744	bl	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
000000000014c748	ldp	x29, x30, [sp], #0x10
000000000014c74c	b	0x889280 ; symbol stub for: __ZdlPv
```

