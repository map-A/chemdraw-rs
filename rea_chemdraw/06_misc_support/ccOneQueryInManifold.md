# 类反汇编规范：`ccOneQueryInManifold`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccOneQueryInManifold::ccOneQueryInManifold()` | 12 | Medium |
| `ccOneQueryInManifold::ccOneQueryInManifold()` | 12 | Medium |
| `ccOneQueryInManifold::Delete()` | 25 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccOneQueryInManifold::Delete()`

- **符号原名**：`__ZN20ccOneQueryInManifold6DeleteEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000002789f8	stp	x20, x19, [sp, #-0x20]!
00000000002789fc	stp	x29, x30, [sp, #0x10]
0000000000278a00	add	x29, sp, #0x10
0000000000278a04	mov	x19, x0
0000000000278a08	ldr	x0, [x0, #0x8]
0000000000278a0c	cbz	x0, 0x278a1c
0000000000278a10	ldr	x8, [x0]
0000000000278a14	ldr	x8, [x8, #0x8]
0000000000278a18	blr	x8
0000000000278a1c	str	xzr, [x19, #0x8]
0000000000278a20	ldr	x0, [x19, #0x10]
0000000000278a24	cbz	x0, 0x278a34
0000000000278a28	ldr	x8, [x0]
0000000000278a2c	ldr	x8, [x8, #0x8]
0000000000278a30	blr	x8
0000000000278a34	str	xzr, [x19, #0x10]
0000000000278a38	ldr	x0, [x19, #0x18]
0000000000278a3c	cbz	x0, 0x278a4c
0000000000278a40	ldr	x8, [x0]
0000000000278a44	ldr	x8, [x8, #0x8]
0000000000278a48	blr	x8
0000000000278a4c	str	xzr, [x19, #0x18]
0000000000278a50	ldp	x29, x30, [sp, #0x10]
0000000000278a54	ldp	x20, x19, [sp], #0x20
0000000000278a58	ret
```

### `ccOneQueryInManifold::ccOneQueryInManifold()`

- **符号原名**：`__ZN20ccOneQueryInManifoldC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
0000000000278998	mov	x8, x0
000000000027899c	str	xzr, [x8, #0x28]!
00000000002789a0	movi.2d	v0, #0000000000000000
00000000002789a4	stp	q0, q0, [x0]
00000000002789a8	str	x8, [x0, #0x20]
00000000002789ac	mov	x8, x0
00000000002789b0	str	xzr, [x8, #0x40]!
00000000002789b4	str	xzr, [x0, #0x48]
00000000002789b8	stp	xzr, x8, [x0, #0x30]
00000000002789bc	mov	w8, #0x101
00000000002789c0	strh	w8, [x0, #0x50]
00000000002789c4	ret
```

### `ccOneQueryInManifold::ccOneQueryInManifold()`

- **符号原名**：`__ZN20ccOneQueryInManifoldC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000002789c8	mov	x8, x0
00000000002789cc	str	xzr, [x8, #0x28]!
00000000002789d0	movi.2d	v0, #0000000000000000
00000000002789d4	stp	q0, q0, [x0]
00000000002789d8	str	x8, [x0, #0x20]
00000000002789dc	mov	x8, x0
00000000002789e0	str	xzr, [x8, #0x40]!
00000000002789e4	str	xzr, [x0, #0x48]
00000000002789e8	stp	xzr, x8, [x0, #0x30]
00000000002789ec	mov	w8, #0x101
00000000002789f0	strh	w8, [x0, #0x50]
00000000002789f4	ret
```

