# 类反汇编规范：`EnhancedStereoData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `EnhancedStereoData::operator=(EnhancedStereoData const&)` | 25 | Medium |
| `EnhancedStereoData::CreateImplIfNeeded()` | 28 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `EnhancedStereoData::CreateImplIfNeeded()`

- **符号原名**：`__ZN18EnhancedStereoData18CreateImplIfNeededEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000006099d4	stp	x20, x19, [sp, #-0x20]!
00000000006099d8	stp	x29, x30, [sp, #0x10]
00000000006099dc	add	x29, sp, #0x10
00000000006099e0	ldr	x8, [x0]
00000000006099e4	cbnz	x8, 0x609a38
00000000006099e8	mov	x19, x0
00000000006099ec	mov	w0, #0x78
00000000006099f0	bl	0x889298 ; symbol stub for: __Znwm
00000000006099f4	mov	x8, x0
00000000006099f8	str	xzr, [x8, #0x8]!
00000000006099fc	str	x8, [x0]
0000000000609a00	mov	x8, x0
0000000000609a04	str	xzr, [x8, #0x20]!
0000000000609a08	stp	xzr, x8, [x0, #0x10]
0000000000609a0c	mov	x8, x0
0000000000609a10	str	xzr, [x8, #0x38]!
0000000000609a14	stp	xzr, x8, [x0, #0x28]
0000000000609a18	mov	x8, x0
0000000000609a1c	str	xzr, [x8, #0x50]!
0000000000609a20	stp	xzr, x8, [x0, #0x40]
0000000000609a24	str	xzr, [x0, #0x70]
0000000000609a28	mov	x8, x0
0000000000609a2c	str	xzr, [x8, #0x68]!
0000000000609a30	stp	xzr, x8, [x0, #0x58]
0000000000609a34	str	x0, [x19]
0000000000609a38	ldp	x29, x30, [sp, #0x10]
0000000000609a3c	ldp	x20, x19, [sp], #0x20
0000000000609a40	ret
```

### `EnhancedStereoData::operator=(EnhancedStereoData const&)`

- **符号原名**：`__ZN18EnhancedStereoDataaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
0000000000603c38	stp	x22, x21, [sp, #-0x30]!
0000000000603c3c	stp	x20, x19, [sp, #0x10]
0000000000603c40	stp	x29, x30, [sp, #0x20]
0000000000603c44	add	x29, sp, #0x20
0000000000603c48	mov	x20, x1
0000000000603c4c	mov	x19, x0
0000000000603c50	bl	__Z13DeleteAndNullI23EnhancedStereoData_ImplEvRPT_
0000000000603c54	ldr	x20, [x20]
0000000000603c58	cbz	x20, 0x603c74
0000000000603c5c	mov	w0, #0x78
0000000000603c60	bl	0x889298 ; symbol stub for: __Znwm
0000000000603c64	mov	x21, x0
0000000000603c68	mov	x1, x20
0000000000603c6c	bl	__ZN23EnhancedStereoData_ImplC2ERKS_
0000000000603c70	str	x21, [x19]
0000000000603c74	mov	x0, x19
0000000000603c78	ldp	x29, x30, [sp, #0x20]
0000000000603c7c	ldp	x20, x19, [sp, #0x10]
0000000000603c80	ldp	x22, x21, [sp], #0x30
0000000000603c84	ret
0000000000603c88	mov	x19, x0
0000000000603c8c	mov	x0, x21
0000000000603c90	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000603c94	mov	x0, x19
0000000000603c98	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

