# 类反汇编规范：`ccIndenter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccIndenter::ccIndenter(int, ccOutput&)` | 19 | Medium |
| `ccIndenter::SetIndent(int, ccOutput&)` | 24 | Medium |
| `ccIndenter::ccIndenter(int, ccOutput&)` | 19 | Medium |
| `ccIndenter::Release()` | 15 | Medium |
| `ccIndenter::~ccIndenter()` | 19 | Medium |
| `ccIndenter::~ccIndenter()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccIndenter::SetIndent(int, ccOutput&)`

- **符号原名**：`__ZN10ccIndenter9SetIndentEiR8ccOutput`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000045f1c0	stp	x22, x21, [sp, #-0x30]!
000000000045f1c4	stp	x20, x19, [sp, #0x10]
000000000045f1c8	stp	x29, x30, [sp, #0x20]
000000000045f1cc	add	x29, sp, #0x20
000000000045f1d0	mov	x20, x2
000000000045f1d4	mov	x19, x1
000000000045f1d8	mov	x21, x0
000000000045f1dc	ldr	x8, [x0]
000000000045f1e0	ldr	x8, [x8, #0x10]
000000000045f1e4	blr	x8
000000000045f1e8	str	w19, [x21, #0x8]
000000000045f1ec	str	x20, [x21, #0x10]
000000000045f1f0	cbz	w19, 0x45f210
000000000045f1f4	strb	wzr, [x21, #0x18]
000000000045f1f8	mov	x0, x20
000000000045f1fc	mov	x1, x19
000000000045f200	ldp	x29, x30, [sp, #0x20]
000000000045f204	ldp	x20, x19, [sp, #0x10]
000000000045f208	ldp	x22, x21, [sp], #0x30
000000000045f20c	b	__ZN8ccOutput12ChangeIndentEi
000000000045f210	ldp	x29, x30, [sp, #0x20]
000000000045f214	ldp	x20, x19, [sp, #0x10]
000000000045f218	ldp	x22, x21, [sp], #0x30
000000000045f21c	ret
```

### `ccIndenter::ccIndenter(int, ccOutput&)`

- **符号原名**：`__ZN10ccIndenterC2EiR8ccOutput`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000045f174	stp	x20, x19, [sp, #-0x20]!
000000000045f178	stp	x29, x30, [sp, #0x10]
000000000045f17c	add	x29, sp, #0x10
000000000045f180	mov	x19, x0
000000000045f184	adrp	x8, 1385 ; 0x9c8000
000000000045f188	add	x8, x8, #0xed0
000000000045f18c	str	x8, [x0]
000000000045f190	mov	w8, #0x1
000000000045f194	strb	w8, [x0, #0x18]
000000000045f198	str	w1, [x0, #0x8]
000000000045f19c	str	x2, [x0, #0x10]
000000000045f1a0	cbz	w1, 0x45f1b0
000000000045f1a4	strb	wzr, [x19, #0x18]
000000000045f1a8	mov	x0, x2
000000000045f1ac	bl	__ZN8ccOutput12ChangeIndentEi
000000000045f1b0	mov	x0, x19
000000000045f1b4	ldp	x29, x30, [sp, #0x10]
000000000045f1b8	ldp	x20, x19, [sp], #0x20
000000000045f1bc	ret
```

### `ccIndenter::ccIndenter(int, ccOutput&)`

- **符号原名**：`__ZN10ccIndenterC1EiR8ccOutput`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000045f220	stp	x20, x19, [sp, #-0x20]!
000000000045f224	stp	x29, x30, [sp, #0x10]
000000000045f228	add	x29, sp, #0x10
000000000045f22c	mov	x19, x0
000000000045f230	adrp	x8, 1385 ; 0x9c8000
000000000045f234	add	x8, x8, #0xed0
000000000045f238	str	x8, [x0]
000000000045f23c	mov	w8, #0x1
000000000045f240	strb	w8, [x0, #0x18]
000000000045f244	str	w1, [x0, #0x8]
000000000045f248	str	x2, [x0, #0x10]
000000000045f24c	cbz	w1, 0x45f25c
000000000045f250	strb	wzr, [x19, #0x18]
000000000045f254	mov	x0, x2
000000000045f258	bl	__ZN8ccOutput12ChangeIndentEi
000000000045f25c	mov	x0, x19
000000000045f260	ldp	x29, x30, [sp, #0x10]
000000000045f264	ldp	x20, x19, [sp], #0x20
000000000045f268	ret
```

### `ccIndenter::~ccIndenter()`

- **符号原名**：`__ZN10ccIndenterD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
0000000000460820	stp	x20, x19, [sp, #-0x20]!
0000000000460824	stp	x29, x30, [sp, #0x10]
0000000000460828	add	x29, sp, #0x10
000000000046082c	mov	x19, x0
0000000000460830	adrp	x8, 1384 ; 0x9c8000
0000000000460834	add	x8, x8, #0xed0
0000000000460838	str	x8, [x0]
000000000046083c	ldrb	w8, [x0, #0x18]
0000000000460840	cbnz	w8, 0x46085c
0000000000460844	ldr	x0, [x19, #0x10]
0000000000460848	ldr	w8, [x19, #0x8]
000000000046084c	neg	w1, w8
0000000000460850	bl	__ZN8ccOutput12ChangeIndentEi
0000000000460854	mov	w8, #0x1
0000000000460858	strb	w8, [x19, #0x18]
000000000046085c	mov	x0, x19
0000000000460860	ldp	x29, x30, [sp, #0x10]
0000000000460864	ldp	x20, x19, [sp], #0x20
0000000000460868	ret
```

### `ccIndenter::~ccIndenter()`

- **符号原名**：`__ZN10ccIndenterD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000046086c	stp	x20, x19, [sp, #-0x20]!
0000000000460870	stp	x29, x30, [sp, #0x10]
0000000000460874	add	x29, sp, #0x10
0000000000460878	mov	x19, x0
000000000046087c	adrp	x8, 1384 ; 0x9c8000
0000000000460880	add	x8, x8, #0xed0
0000000000460884	str	x8, [x0]
0000000000460888	ldrb	w8, [x0, #0x18]
000000000046088c	cbnz	w8, 0x4608a0
0000000000460890	ldr	x0, [x19, #0x10]
0000000000460894	ldr	w8, [x19, #0x8]
0000000000460898	neg	w1, w8
000000000046089c	bl	__ZN8ccOutput12ChangeIndentEi
00000000004608a0	mov	x0, x19
00000000004608a4	ldp	x29, x30, [sp, #0x10]
00000000004608a8	ldp	x20, x19, [sp], #0x20
00000000004608ac	b	0x889280 ; symbol stub for: __ZdlPv
```

### `ccIndenter::Release()`

- **符号原名**：`__ZN10ccIndenter7ReleaseEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000045f26c	stp	x20, x19, [sp, #-0x20]!
000000000045f270	stp	x29, x30, [sp, #0x10]
000000000045f274	add	x29, sp, #0x10
000000000045f278	ldrb	w8, [x0, #0x18]
000000000045f27c	cbnz	w8, 0x45f29c
000000000045f280	mov	x19, x0
000000000045f284	ldr	x0, [x0, #0x10]
000000000045f288	ldr	w8, [x19, #0x8]
000000000045f28c	neg	w1, w8
000000000045f290	bl	__ZN8ccOutput12ChangeIndentEi
000000000045f294	mov	w8, #0x1
000000000045f298	strb	w8, [x19, #0x18]
000000000045f29c	ldp	x29, x30, [sp, #0x10]
000000000045f2a0	ldp	x20, x19, [sp], #0x20
000000000045f2a4	ret
```

