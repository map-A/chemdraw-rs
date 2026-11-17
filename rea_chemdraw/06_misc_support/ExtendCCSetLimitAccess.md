# 类反汇编规范：`ExtendCCSetLimitAccess`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ExtendCCSetLimitAccess::ExtendCCSetLimitAccess(int)` | 15 | Medium |
| `ExtendCCSetLimitAccess::ExtendCCSetLimitAccess(int)` | 15 | Medium |
| `ExtendCCSetLimitAccess::~ExtendCCSetLimitAccess()` | 14 | Medium |
| `ExtendCCSetLimitAccess::~ExtendCCSetLimitAccess()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ExtendCCSetLimitAccess::ExtendCCSetLimitAccess(int)`

- **符号原名**：`__ZN22ExtendCCSetLimitAccessC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000053c868	stp	x20, x19, [sp, #-0x20]!
000000000053c86c	stp	x29, x30, [sp, #0x10]
000000000053c870	add	x29, sp, #0x10
000000000053c874	mov	x19, x1
000000000053c878	mov	x20, x0
000000000053c87c	adrp	x0, 1204 ; 0x9f0000
000000000053c880	add	x0, x0, #0xa30
000000000053c884	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
000000000053c888	mov	x0, x19
000000000053c88c	bl	__ZN5ccSet19SetLimitOnSetAccessEi
000000000053c890	str	w0, [x20]
000000000053c894	mov	x0, x20
000000000053c898	ldp	x29, x30, [sp, #0x10]
000000000053c89c	ldp	x20, x19, [sp], #0x20
000000000053c8a0	ret
```

### `ExtendCCSetLimitAccess::ExtendCCSetLimitAccess(int)`

- **符号原名**：`__ZN22ExtendCCSetLimitAccessC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000053c8a4	stp	x20, x19, [sp, #-0x20]!
000000000053c8a8	stp	x29, x30, [sp, #0x10]
000000000053c8ac	add	x29, sp, #0x10
000000000053c8b0	mov	x19, x1
000000000053c8b4	mov	x20, x0
000000000053c8b8	adrp	x0, 1204 ; 0x9f0000
000000000053c8bc	add	x0, x0, #0xa30
000000000053c8c0	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
000000000053c8c4	mov	x0, x19
000000000053c8c8	bl	__ZN5ccSet19SetLimitOnSetAccessEi
000000000053c8cc	str	w0, [x20]
000000000053c8d0	mov	x0, x20
000000000053c8d4	ldp	x29, x30, [sp, #0x10]
000000000053c8d8	ldp	x20, x19, [sp], #0x20
000000000053c8dc	ret
```

### `ExtendCCSetLimitAccess::~ExtendCCSetLimitAccess()`

- **符号原名**：`__ZN22ExtendCCSetLimitAccessD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000053c8e0	stp	x20, x19, [sp, #-0x20]!
000000000053c8e4	stp	x29, x30, [sp, #0x10]
000000000053c8e8	add	x29, sp, #0x10
000000000053c8ec	mov	x19, x0
000000000053c8f0	ldr	w0, [x0]
000000000053c8f4	bl	__ZN5ccSet19SetLimitOnSetAccessEi
000000000053c8f8	adrp	x0, 1204 ; 0x9f0000
000000000053c8fc	add	x0, x0, #0xa30
000000000053c900	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
000000000053c904	mov	x0, x19
000000000053c908	ldp	x29, x30, [sp, #0x10]
000000000053c90c	ldp	x20, x19, [sp], #0x20
000000000053c910	ret
000000000053c914	bl	___clang_call_terminate
```

