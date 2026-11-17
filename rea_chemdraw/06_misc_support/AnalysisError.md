# 类反汇编规范：`AnalysisError`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AnalysisError::~AnalysisError()` | 16 | Medium |
| `AnalysisError::~AnalysisError()` | 16 | Medium |
| `AnalysisError::operator==(AnalysisError const&) const` | 47 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AnalysisError::operator==(AnalysisError const&) const`

- **符号原名**：`__ZNK13AnalysisErroreqERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
000000000036a0a8	stp	x29, x30, [sp, #-0x10]!
000000000036a0ac	mov	x29, sp
000000000036a0b0	ldr	x8, [x0, #0x8]
000000000036a0b4	ldr	x9, [x1, #0x8]
000000000036a0b8	cmp	x8, x9
000000000036a0bc	b.ne	0x36a13c
000000000036a0c0	ldr	w8, [x0, #0x10]
000000000036a0c4	ldr	w9, [x1, #0x10]
000000000036a0c8	cmp	w8, w9
000000000036a0cc	b.ne	0x36a13c
000000000036a0d0	ldrb	w9, [x0, #0x2f]
000000000036a0d4	sxtb	w8, w9
000000000036a0d8	ldr	x10, [x0, #0x20]
000000000036a0dc	cmp	w8, #0x0
000000000036a0e0	csel	x2, x10, x9, lt
000000000036a0e4	ldrb	w8, [x1, #0x2f]
000000000036a0e8	sxtb	w10, w8
000000000036a0ec	ldr	x11, [x1, #0x20]
000000000036a0f0	cmp	w10, #0x0
000000000036a0f4	csel	x8, x11, x8, lt
000000000036a0f8	cmp	x2, x8
000000000036a0fc	b.ne	0x36a13c
000000000036a100	add	x8, x0, #0x18
000000000036a104	ldr	x11, [x1, #0x18]!
000000000036a108	cmp	w10, #0x0
000000000036a10c	csel	x1, x11, x1, lt
000000000036a110	tbnz	w9, #0x7, 0x36a148
000000000036a114	cbz	x2, 0x36a15c
000000000036a118	sub	x9, x9, #0x1
000000000036a11c	ldrb	w10, [x8], #0x1
000000000036a120	ldrb	w11, [x1], #0x1
000000000036a124	cmp	w10, w11
000000000036a128	cset	w0, eq
000000000036a12c	ccmp	x9, #0x0, #0x4, eq
000000000036a130	sub	x9, x9, #0x1
000000000036a134	b.ne	0x36a11c
000000000036a138	b	0x36a140
000000000036a13c	mov	w0, #0x0
000000000036a140	ldp	x29, x30, [sp], #0x10
000000000036a144	ret
000000000036a148	ldr	x0, [x8]
000000000036a14c	bl	0x575e84 ; symbol stub for: _memcmp
000000000036a150	cmp	w0, #0x0
000000000036a154	cset	w0, eq
000000000036a158	b	0x36a140
000000000036a15c	mov	w0, #0x1
000000000036a160	b	0x36a140
```

### `AnalysisError::~AnalysisError()`

- **符号原名**：`__ZN13AnalysisErrorD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000071080	stp	x20, x19, [sp, #-0x20]!
0000000000071084	stp	x29, x30, [sp, #0x10]
0000000000071088	add	x29, sp, #0x10
000000000007108c	mov	x19, x0
0000000000071090	adrp	x8, 1549 ; 0x67e000
0000000000071094	add	x8, x8, #0xea0
0000000000071098	add	x8, x8, #0x10
000000000007109c	str	x8, [x0]
00000000000710a0	ldrsb	w8, [x0, #0x2f]
00000000000710a4	tbz	w8, #0x1f, 0x710b0
00000000000710a8	ldr	x0, [x19, #0x18]
00000000000710ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000710b0	mov	x0, x19
00000000000710b4	ldp	x29, x30, [sp, #0x10]
00000000000710b8	ldp	x20, x19, [sp], #0x20
00000000000710bc	ret
```

### `AnalysisError::~AnalysisError()`

- **符号原名**：`__ZN13AnalysisErrorD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000076fbc	stp	x20, x19, [sp, #-0x20]!
0000000000076fc0	stp	x29, x30, [sp, #0x10]
0000000000076fc4	add	x29, sp, #0x10
0000000000076fc8	mov	x19, x0
0000000000076fcc	adrp	x8, 1544 ; 0x67e000
0000000000076fd0	add	x8, x8, #0xea0
0000000000076fd4	add	x8, x8, #0x10
0000000000076fd8	str	x8, [x0]
0000000000076fdc	ldrsb	w8, [x0, #0x2f]
0000000000076fe0	tbz	w8, #0x1f, 0x76fec
0000000000076fe4	ldr	x0, [x19, #0x18]
0000000000076fe8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000076fec	mov	x0, x19
0000000000076ff0	ldp	x29, x30, [sp, #0x10]
0000000000076ff4	ldp	x20, x19, [sp], #0x20
0000000000076ff8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

