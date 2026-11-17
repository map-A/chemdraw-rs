# 类反汇编规范：`SNException`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNException::SNException(SNException const&)` | 31 | Medium |
| `SNException::~SNException()` | 1 | Trivial/Inline |
| `SNException::~SNException()` | 5 | Medium |
| `SNException::~SNException()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNException::SNException(SNException const&)`

- **符号原名**：`__ZN11SNExceptionC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
0000000000103ec0	stp	x20, x19, [sp, #-0x20]!
0000000000103ec4	stp	x29, x30, [sp, #0x10]
0000000000103ec8	add	x29, sp, #0x10
0000000000103ecc	mov	x19, x0
0000000000103ed0	adrp	x8, 2237 ; 0x9c0000
0000000000103ed4	add	x8, x8, #0xf8
0000000000103ed8	add	x8, x8, #0x10
0000000000103edc	str	x8, [x0]
0000000000103ee0	ldr	w8, [x1, #0x8]
0000000000103ee4	str	w8, [x0, #0x8]
0000000000103ee8	add	x0, x0, #0x10
0000000000103eec	ldrsb	w8, [x1, #0x27]
0000000000103ef0	tbnz	w8, #0x1f, 0x103f0c
0000000000103ef4	add	x8, x1, #0x10
0000000000103ef8	ldr	q0, [x8]
0000000000103efc	ldr	x8, [x8, #0x10]
0000000000103f00	str	x8, [x0, #0x10]
0000000000103f04	str	q0, [x0]
0000000000103f08	b	0x103f18
0000000000103f0c	ldp	x8, x2, [x1, #0x10]
0000000000103f10	mov	x1, x8
0000000000103f14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000103f18	mov	x0, x19
0000000000103f1c	ldp	x29, x30, [sp, #0x10]
0000000000103f20	ldp	x20, x19, [sp], #0x20
0000000000103f24	ret
0000000000103f28	mov	x20, x0
0000000000103f2c	mov	x0, x19
0000000000103f30	bl	0x889244 ; symbol stub for: __ZNSt9exceptionD2Ev
0000000000103f34	mov	x0, x20
0000000000103f38	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNException::~SNException()`

- **符号原名**：`__ZN11SNExceptionD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000103f88	stp	x20, x19, [sp, #-0x20]!
0000000000103f8c	stp	x29, x30, [sp, #0x10]
0000000000103f90	add	x29, sp, #0x10
0000000000103f94	mov	x19, x0
0000000000103f98	adrp	x8, 2237 ; 0x9c0000
0000000000103f9c	add	x8, x8, #0xf8
0000000000103fa0	add	x8, x8, #0x10
0000000000103fa4	str	x8, [x0]
0000000000103fa8	ldrsb	w8, [x0, #0x27]
0000000000103fac	tbz	w8, #0x1f, 0x103fb8
0000000000103fb0	ldr	x0, [x19, #0x10]
0000000000103fb4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000103fb8	mov	x0, x19
0000000000103fbc	ldp	x29, x30, [sp, #0x10]
0000000000103fc0	ldp	x20, x19, [sp], #0x20
0000000000103fc4	b	0x889244 ; symbol stub for: __ZNSt9exceptionD2Ev
```

### `SNException::~SNException()`

- **符号原名**：`__ZN11SNExceptionD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000103f74	stp	x29, x30, [sp, #-0x10]!
0000000000103f78	mov	x29, sp
0000000000103f7c	bl	__ZN11SNExceptionD2Ev
0000000000103f80	ldp	x29, x30, [sp], #0x10
0000000000103f84	b	0x889280 ; symbol stub for: __ZdlPv
```

