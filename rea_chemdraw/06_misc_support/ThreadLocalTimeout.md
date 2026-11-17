# 类反汇编规范：`ThreadLocalTimeout`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ThreadLocalTimeout::IsTimerExpired()` | 71 | Complex |
| `ThreadLocalTimeout::ThrowIfTimerIsExpired()` | 49 | Complex |
| `ThreadLocalTimeout::TimeoutException::~TimeoutException()` | 1 | Trivial/Inline |
| `ThreadLocalTimeout::ThreadLocalTimeout(std::__1::chrono::duration<long long, std::__1::ratio<1l, 1000l>>)` | 86 | Complex |
| `ThreadLocalTimeout::ThreadLocalTimeout(std::__1::chrono::duration<long long, std::__1::ratio<1l, 1000l>>)` | 1 | Trivial/Inline |
| `ThreadLocalTimeout::~ThreadLocalTimeout()` | 39 | Complex |
| `ThreadLocalTimeout::~ThreadLocalTimeout()` | 1 | Trivial/Inline |
| `ThreadLocalTimeout::TimeoutException::~TimeoutException()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ThreadLocalTimeout::ThreadLocalTimeout(std::__1::chrono::duration<long long, std::__1::ratio<1l, 1000l>>)`

- **符号原名**：`__ZN18ThreadLocalTimeoutC2ENSt3__16chrono8durationIxNS0_5ratioILl1ELl1000EEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：86 行

```asm
000000000048e800	stp	x24, x23, [sp, #-0x40]!
000000000048e804	stp	x22, x21, [sp, #0x10]
000000000048e808	stp	x20, x19, [sp, #0x20]
000000000048e80c	stp	x29, x30, [sp, #0x30]
000000000048e810	add	x29, sp, #0x30
000000000048e814	mov	x20, x1
000000000048e818	mov	x19, x0
000000000048e81c	adrp	x21, 1371 ; 0x9e9000
000000000048e820	add	x21, x21, #0x6f0
000000000048e824	ldr	x24, [x21]
000000000048e828	mov	x0, x21
000000000048e82c	blr	x24
000000000048e830	ldrb	w8, [x0]
000000000048e834	adrp	x23, 1371 ; 0x9e9000
000000000048e838	add	x23, x23, #0x6d8
000000000048e83c	cbz	w8, 0x48e8a8
000000000048e840	ldr	x8, [x23]
000000000048e844	mov	x0, x23
000000000048e848	blr	x8
000000000048e84c	ldr	x9, [x0]
000000000048e850	cbnz	x9, 0x48e914
000000000048e854	mov	x22, x0
000000000048e858	mov	x0, x21
000000000048e85c	blr	x24
000000000048e860	ldrb	w9, [x0]
000000000048e864	cbz	w9, 0x48e8e0
000000000048e868	mov	w0, #0x10
000000000048e86c	bl	0x889298 ; symbol stub for: __Znwm
000000000048e870	mov	x21, x0
000000000048e874	str	x20, [x0, #0x8]
000000000048e878	bl	0x889100 ; symbol stub for: __ZNSt3__16chrono12steady_clock3nowEv
000000000048e87c	str	x0, [x21]
000000000048e880	ldr	x0, [x22]
000000000048e884	str	x21, [x22]
000000000048e888	cbz	x0, 0x48e890
000000000048e88c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000048e890	mov	x0, x19
000000000048e894	ldp	x29, x30, [sp, #0x30]
000000000048e898	ldp	x20, x19, [sp, #0x20]
000000000048e89c	ldp	x22, x21, [sp, #0x10]
000000000048e8a0	ldp	x24, x23, [sp], #0x40
000000000048e8a4	ret
000000000048e8a8	mov	x0, x21
000000000048e8ac	blr	x24
000000000048e8b0	mov	w8, #0x1
000000000048e8b4	strb	w8, [x0]
000000000048e8b8	ldr	x8, [x23]
000000000048e8bc	mov	x0, x23
000000000048e8c0	blr	x8
000000000048e8c4	mov	x1, x0
000000000048e8c8	adrp	x0, 0 ; 0x48e000
000000000048e8cc	add	x0, x0, #0x5ec
000000000048e8d0	adrp	x2, -1166 ; 0x0
000000000048e8d4	add	x2, x2, #0x0
000000000048e8d8	bl	0x8893dc ; symbol stub for: __tlv_atexit
000000000048e8dc	b	0x48e840
000000000048e8e0	mov	x0, x21
000000000048e8e4	blr	x24
000000000048e8e8	mov	w9, #0x1
000000000048e8ec	strb	w9, [x0]
000000000048e8f0	mov	x0, x23
000000000048e8f4	blr	x8
000000000048e8f8	mov	x1, x0
000000000048e8fc	adrp	x0, 0 ; 0x48e000
000000000048e900	add	x0, x0, #0x5ec
000000000048e904	adrp	x2, -1166 ; 0x0
000000000048e908	add	x2, x2, #0x0
000000000048e90c	bl	0x8893dc ; symbol stub for: __tlv_atexit
000000000048e910	b	0x48e868
000000000048e914	mov	w0, #0x10
000000000048e918	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000048e91c	mov	x19, x0
000000000048e920	adrp	x1, 1180 ; 0x92a000
000000000048e924	add	x1, x1, #0x68c ; literal pool for: "The local timer is already initialized"
000000000048e928	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000048e92c	adrp	x1, 1302 ; 0x9a4000
000000000048e930	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
000000000048e934	adrp	x2, 1302 ; 0x9a4000
000000000048e938	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000048e93c	mov	x0, x19
000000000048e940	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000048e944	mov	x20, x0
000000000048e948	mov	x0, x19
000000000048e94c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000048e950	mov	x0, x20
000000000048e954	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ThreadLocalTimeout::IsTimerExpired()`

- **符号原名**：`__ZN18ThreadLocalTimeout14IsTimerExpiredEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
000000000048e61c	stp	x24, x23, [sp, #-0x40]!
000000000048e620	stp	x22, x21, [sp, #0x10]
000000000048e624	stp	x20, x19, [sp, #0x20]
000000000048e628	stp	x29, x30, [sp, #0x30]
000000000048e62c	add	x29, sp, #0x30
000000000048e630	adrp	x19, 1371 ; 0x9e9000
000000000048e634	add	x19, x19, #0x6f0
000000000048e638	ldr	x22, [x19]
000000000048e63c	mov	x0, x19
000000000048e640	blr	x22
000000000048e644	ldrb	w8, [x0]
000000000048e648	adrp	x20, 1371 ; 0x9e9000
000000000048e64c	add	x20, x20, #0x6d8
000000000048e650	cbz	w8, 0x48e6c8
000000000048e654	ldr	x8, [x20]
000000000048e658	mov	x0, x20
000000000048e65c	blr	x8
000000000048e660	ldr	x23, [x0]
000000000048e664	cbz	x23, 0x48e6b0
000000000048e668	mov	x21, x0
000000000048e66c	mov	x0, x19
000000000048e670	blr	x22
000000000048e674	ldrb	w9, [x0]
000000000048e678	cbz	w9, 0x48e700
000000000048e67c	bl	0x889100 ; symbol stub for: __ZNSt3__16chrono12steady_clock3nowEv
000000000048e680	ldp	x8, x9, [x23]
000000000048e684	sub	x8, x0, x8
000000000048e688	mov	x10, #0x34db
000000000048e68c	movk	x10, #0xd7b6, lsl #16
000000000048e690	movk	x10, #0xde82, lsl #32
000000000048e694	movk	x10, #0x431b, lsl #48
000000000048e698	smulh	x8, x8, x10
000000000048e69c	asr	x10, x8, #18
000000000048e6a0	add	x8, x10, x8, lsr #63
000000000048e6a4	cmp	x8, x9
000000000048e6a8	cset	w0, gt
000000000048e6ac	b	0x48e6b4
000000000048e6b0	mov	w0, #0x0
000000000048e6b4	ldp	x29, x30, [sp, #0x30]
000000000048e6b8	ldp	x20, x19, [sp, #0x20]
000000000048e6bc	ldp	x22, x21, [sp, #0x10]
000000000048e6c0	ldp	x24, x23, [sp], #0x40
000000000048e6c4	ret
000000000048e6c8	mov	x0, x19
000000000048e6cc	blr	x22
000000000048e6d0	mov	w8, #0x1
000000000048e6d4	strb	w8, [x0]
000000000048e6d8	ldr	x8, [x20]
000000000048e6dc	mov	x0, x20
000000000048e6e0	blr	x8
000000000048e6e4	mov	x1, x0
000000000048e6e8	adrp	x0, 0 ; 0x48e000
000000000048e6ec	add	x0, x0, #0x5ec
000000000048e6f0	adrp	x2, -1166 ; 0x0
000000000048e6f4	add	x2, x2, #0x0
000000000048e6f8	bl	0x8893dc ; symbol stub for: __tlv_atexit
000000000048e6fc	b	0x48e654
000000000048e700	mov	x0, x19
000000000048e704	blr	x22
000000000048e708	mov	w9, #0x1
000000000048e70c	strb	w9, [x0]
000000000048e710	mov	x0, x20
000000000048e714	blr	x8
000000000048e718	mov	x1, x0
000000000048e71c	adrp	x0, 0 ; 0x48e000
000000000048e720	add	x0, x0, #0x5ec
000000000048e724	adrp	x2, -1166 ; 0x0
000000000048e728	add	x2, x2, #0x0
000000000048e72c	bl	0x8893dc ; symbol stub for: __tlv_atexit
000000000048e730	ldr	x23, [x21]
000000000048e734	b	0x48e67c
```

### `ThreadLocalTimeout::ThrowIfTimerIsExpired()`

- **符号原名**：`__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
000000000048e738	sub	sp, sp, #0x50
000000000048e73c	stp	x22, x21, [sp, #0x20]
000000000048e740	stp	x20, x19, [sp, #0x30]
000000000048e744	stp	x29, x30, [sp, #0x40]
000000000048e748	add	x29, sp, #0x40
000000000048e74c	bl	__ZN18ThreadLocalTimeout14IsTimerExpiredEv
000000000048e750	cbnz	w0, 0x48e768
000000000048e754	ldp	x29, x30, [sp, #0x40]
000000000048e758	ldp	x20, x19, [sp, #0x30]
000000000048e75c	ldp	x22, x21, [sp, #0x20]
000000000048e760	add	sp, sp, #0x50
000000000048e764	ret
000000000048e768	mov	w0, #0x10
000000000048e76c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000048e770	mov	x19, x0
000000000048e774	adrp	x1, 1180 ; 0x92a000
000000000048e778	add	x1, x1, #0x66b ; literal pool for: "Thread local timer has timed out"
000000000048e77c	add	x0, sp, #0x8
000000000048e780	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000048e784	mov	w21, #0x1
000000000048e788	add	x1, sp, #0x8
000000000048e78c	mov	x0, x19
000000000048e790	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000048e794	adrp	x8, 1339 ; 0x9c9000
000000000048e798	add	x8, x8, #0x8f8
000000000048e79c	add	x8, x8, #0x10
000000000048e7a0	str	x8, [x19]
000000000048e7a4	mov	w21, #0x0
000000000048e7a8	adrp	x1, 1337 ; 0x9c7000
000000000048e7ac	add	x1, x1, #0x910
000000000048e7b0	adrp	x2, 0 ; 0x48e000
000000000048e7b4	add	x2, x2, #0x7fc
000000000048e7b8	mov	x0, x19
000000000048e7bc	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000048e7c0	brk	#0x1
000000000048e7c4	mov	x20, x0
000000000048e7c8	ldrsb	w8, [sp, #0x1f]
000000000048e7cc	tbz	w8, #0x1f, 0x48e7e0
000000000048e7d0	ldr	x0, [sp, #0x8]
000000000048e7d4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000048e7d8	tbnz	w21, #0x0, 0x48e7ec
000000000048e7dc	b	0x48e7f4
000000000048e7e0	cbnz	w21, 0x48e7ec
000000000048e7e4	b	0x48e7f4
000000000048e7e8	mov	x20, x0
000000000048e7ec	mov	x0, x19
000000000048e7f0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000048e7f4	mov	x0, x20
000000000048e7f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ThreadLocalTimeout::~ThreadLocalTimeout()`

- **符号原名**：`__ZN18ThreadLocalTimeoutD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
000000000048e95c	stp	x20, x19, [sp, #-0x20]!
000000000048e960	stp	x29, x30, [sp, #0x10]
000000000048e964	add	x29, sp, #0x10
000000000048e968	mov	x19, x0
000000000048e96c	adrp	x8, 1371 ; 0x9e9000
000000000048e970	add	x8, x8, #0x6f0
000000000048e974	ldr	x9, [x8]
000000000048e978	mov	x0, x8
000000000048e97c	blr	x9
000000000048e980	ldrb	w10, [x0]
000000000048e984	adrp	x20, 1371 ; 0x9e9000
000000000048e988	add	x20, x20, #0x6d8
000000000048e98c	cbz	w10, 0x48e9c0
000000000048e990	ldr	x8, [x20]
000000000048e994	mov	x0, x20
000000000048e998	blr	x8
000000000048e99c	mov	x8, x0
000000000048e9a0	ldr	x0, [x0]
000000000048e9a4	str	xzr, [x8]
000000000048e9a8	cbz	x0, 0x48e9b0
000000000048e9ac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000048e9b0	mov	x0, x19
000000000048e9b4	ldp	x29, x30, [sp, #0x10]
000000000048e9b8	ldp	x20, x19, [sp], #0x20
000000000048e9bc	ret
000000000048e9c0	mov	x0, x8
000000000048e9c4	blr	x9
000000000048e9c8	mov	w8, #0x1
000000000048e9cc	strb	w8, [x0]
000000000048e9d0	ldr	x8, [x20]
000000000048e9d4	mov	x0, x20
000000000048e9d8	blr	x8
000000000048e9dc	mov	x1, x0
000000000048e9e0	adrp	x0, 0 ; 0x48e000
000000000048e9e4	add	x0, x0, #0x5ec
000000000048e9e8	adrp	x2, -1166 ; 0x0
000000000048e9ec	add	x2, x2, #0x0
000000000048e9f0	bl	0x8893dc ; symbol stub for: __tlv_atexit
000000000048e9f4	b	0x48e990
```

### `ThreadLocalTimeout::TimeoutException::~TimeoutException()`

- **符号原名**：`__ZN18ThreadLocalTimeout16TimeoutExceptionD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000048e9fc	stp	x29, x30, [sp, #-0x10]!
000000000048ea00	mov	x29, sp
000000000048ea04	bl	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
000000000048ea08	ldp	x29, x30, [sp], #0x10
000000000048ea0c	b	0x889280 ; symbol stub for: __ZdlPv
```

