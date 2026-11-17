# 类反汇编规范：`sdgException`

- **所属子系统**：`03_layout_cleanup`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `sdgException::~sdgException()` | 1 | Trivial/Inline |
| `sdgException::sdgException(sdgException::Type, char const*)` | 40 | Complex |
| `sdgException::~sdgException()` | 5 | Medium |
| `sdgException::~sdgException()` | 1 | Trivial/Inline |
| `sdgException::FormMessage(sdgException::Type, char const*)` | 61 | Complex |
| `sdgException::sdgException(sdgException::Type, char const*)` | 40 | Complex |
| `sdgException::~sdgException()` | 5 | Medium |
| `sdgException::sdgException(sdgException::Type, char const*)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `sdgException::FormMessage(sdgException::Type, char const*)`

- **符号原名**：`__ZN12sdgException11FormMessageENS_4TypeEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
0000000000151e00	sub	sp, sp, #0x40
0000000000151e04	stp	x20, x19, [sp, #0x20]
0000000000151e08	stp	x29, x30, [sp, #0x30]
0000000000151e0c	add	x29, sp, #0x30
0000000000151e10	mov	x19, x8
0000000000151e14	stp	xzr, xzr, [sp, #0x8]
0000000000151e18	str	xzr, [sp, #0x18]
0000000000151e1c	cbz	w1, 0x151e40
0000000000151e20	mov	x20, x2
0000000000151e24	cmp	w1, #0x2
0000000000151e28	b.eq	0x151e54
0000000000151e2c	cmp	w1, #0x1
0000000000151e30	b.ne	0x151e68
0000000000151e34	adrp	x8, 1994 ; 0x91b000
0000000000151e38	add	x8, x8, #0x396 ; literal pool for: "Preemptive bailout to avoid memory corruption"
0000000000151e3c	b	0x151e5c
0000000000151e40	adrp	x1, 1994 ; 0x91b000
0000000000151e44	add	x1, x1, #0x3d2 ; literal pool for: "No error"
0000000000151e48	mov	x0, x19
0000000000151e4c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000151e50	b	0x151ec8
0000000000151e54	adrp	x8, 1994 ; 0x91b000
0000000000151e58	add	x8, x8, #0x3c4 ; literal pool for: "Took too long"
0000000000151e5c	add	x0, sp, #0x8
0000000000151e60	mov	x1, x8
0000000000151e64	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000151e68	ldrb	w8, [sp, #0x1f]
0000000000151e6c	sxtb	w9, w8
0000000000151e70	ldr	x10, [sp, #0x10]
0000000000151e74	cmp	w9, #0x0
0000000000151e78	csel	x8, x10, x8, lt
0000000000151e7c	cbz	x20, 0x151ea4
0000000000151e80	cbz	x8, 0x151e94
0000000000151e84	adrp	x1, 1989 ; 0x916000
0000000000151e88	add	x1, x1, #0x19d ; literal pool for: ": "
0000000000151e8c	add	x0, sp, #0x8
0000000000151e90	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000151e94	add	x0, sp, #0x8
0000000000151e98	mov	x1, x20
0000000000151e9c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000151ea0	b	0x151eb8
0000000000151ea4	cbnz	x8, 0x151eb8
0000000000151ea8	adrp	x1, 1994 ; 0x91b000
0000000000151eac	add	x1, x1, #0x3db ; literal pool for: "SDG error"
0000000000151eb0	add	x0, sp, #0x8
0000000000151eb4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000151eb8	ldur	q0, [sp, #0x8]
0000000000151ebc	str	q0, [x19]
0000000000151ec0	ldr	x8, [sp, #0x18]
0000000000151ec4	str	x8, [x19, #0x10]
0000000000151ec8	ldp	x29, x30, [sp, #0x30]
0000000000151ecc	ldp	x20, x19, [sp, #0x20]
0000000000151ed0	add	sp, sp, #0x40
0000000000151ed4	ret
0000000000151ed8	mov	x19, x0
0000000000151edc	ldrsb	w8, [sp, #0x1f]
0000000000151ee0	tbz	w8, #0x1f, 0x151eec
0000000000151ee4	ldr	x0, [sp, #0x8]
0000000000151ee8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000151eec	mov	x0, x19
0000000000151ef0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sdgException::sdgException(sdgException::Type, char const*)`

- **符号原名**：`__ZN12sdgExceptionC2ENS_4TypeEPKc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
000000000002f42c	sub	sp, sp, #0x50
000000000002f430	stp	x22, x21, [sp, #0x20]
000000000002f434	stp	x20, x19, [sp, #0x30]
000000000002f438	stp	x29, x30, [sp, #0x40]
000000000002f43c	add	x29, sp, #0x40
000000000002f440	mov	x20, x1
000000000002f444	mov	x19, x0
000000000002f448	adrp	x21, 1613 ; 0x67c000
000000000002f44c	add	x21, x21, #0x6d0
000000000002f450	add	x8, x21, #0x10
000000000002f454	str	x8, [x0]
000000000002f458	add	x22, sp, #0x8
000000000002f45c	add	x8, sp, #0x8
000000000002f460	bl	0x5738a4 ; symbol stub for: __ZN12sdgException11FormMessageENS_4TypeEPKc
000000000002f464	ldrsb	w8, [sp, #0x1f]
000000000002f468	ldr	x9, [sp, #0x8]
000000000002f46c	cmp	w8, #0x0
000000000002f470	csel	x1, x9, x22, lt
000000000002f474	mov	x0, x19
000000000002f478	bl	0x575404 ; symbol stub for: __ZNSt13runtime_errorC2EPKc
000000000002f47c	ldrsb	w8, [sp, #0x1f]
000000000002f480	tbz	w8, #0x1f, 0x2f48c
000000000002f484	ldr	x0, [sp, #0x8]
000000000002f488	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000002f48c	add	x8, x21, #0x10
000000000002f490	str	x8, [x19]
000000000002f494	str	w20, [x19, #0x10]
000000000002f498	mov	x0, x19
000000000002f49c	ldp	x29, x30, [sp, #0x40]
000000000002f4a0	ldp	x20, x19, [sp, #0x30]
000000000002f4a4	ldp	x22, x21, [sp, #0x20]
000000000002f4a8	add	sp, sp, #0x50
000000000002f4ac	ret
000000000002f4b0	mov	x19, x0
000000000002f4b4	ldrsb	w8, [sp, #0x1f]
000000000002f4b8	tbz	w8, #0x1f, 0x2f4c4
000000000002f4bc	ldr	x0, [sp, #0x8]
000000000002f4c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000002f4c4	mov	x0, x19
000000000002f4c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `sdgException::sdgException(sdgException::Type, char const*)`

- **符号原名**：`__ZN12sdgExceptionC2ENS_4TypeEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
0000000000151ef4	sub	sp, sp, #0x50
0000000000151ef8	stp	x22, x21, [sp, #0x20]
0000000000151efc	stp	x20, x19, [sp, #0x30]
0000000000151f00	stp	x29, x30, [sp, #0x40]
0000000000151f04	add	x29, sp, #0x40
0000000000151f08	mov	x20, x1
0000000000151f0c	mov	x19, x0
0000000000151f10	adrp	x21, 2160 ; 0x9c1000
0000000000151f14	add	x21, x21, #0xe58
0000000000151f18	add	x8, x21, #0x10
0000000000151f1c	str	x8, [x0]
0000000000151f20	add	x22, sp, #0x8
0000000000151f24	add	x8, sp, #0x8
0000000000151f28	bl	__ZN12sdgException11FormMessageENS_4TypeEPKc
0000000000151f2c	ldrsb	w8, [sp, #0x1f]
0000000000151f30	ldr	x9, [sp, #0x8]
0000000000151f34	cmp	w8, #0x0
0000000000151f38	csel	x1, x9, x22, lt
0000000000151f3c	mov	x0, x19
0000000000151f40	bl	0x888c50 ; symbol stub for: __ZNSt13runtime_errorC2EPKc
0000000000151f44	ldrsb	w8, [sp, #0x1f]
0000000000151f48	tbz	w8, #0x1f, 0x151f54
0000000000151f4c	ldr	x0, [sp, #0x8]
0000000000151f50	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000151f54	add	x8, x21, #0x10
0000000000151f58	str	x8, [x19]
0000000000151f5c	str	w20, [x19, #0x10]
0000000000151f60	mov	x0, x19
0000000000151f64	ldp	x29, x30, [sp, #0x40]
0000000000151f68	ldp	x20, x19, [sp, #0x30]
0000000000151f6c	ldp	x22, x21, [sp, #0x20]
0000000000151f70	add	sp, sp, #0x50
0000000000151f74	ret
0000000000151f78	mov	x19, x0
0000000000151f7c	ldrsb	w8, [sp, #0x1f]
0000000000151f80	tbz	w8, #0x1f, 0x151f8c
0000000000151f84	ldr	x0, [sp, #0x8]
0000000000151f88	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000151f8c	mov	x0, x19
0000000000151f90	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sdgException::~sdgException()`

- **符号原名**：`__ZN12sdgExceptionD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000002f4cc	stp	x29, x30, [sp, #-0x10]!
000000000002f4d0	mov	x29, sp
000000000002f4d4	bl	0x575434 ; symbol stub for: __ZNSt13runtime_errorD2Ev
000000000002f4d8	ldp	x29, x30, [sp], #0x10
000000000002f4dc	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `sdgException::~sdgException()`

- **符号原名**：`__ZN12sdgExceptionD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000151f94	stp	x29, x30, [sp, #-0x10]!
0000000000151f98	mov	x29, sp
0000000000151f9c	bl	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
0000000000151fa0	ldp	x29, x30, [sp], #0x10
0000000000151fa4	b	0x889280 ; symbol stub for: __ZdlPv
```

