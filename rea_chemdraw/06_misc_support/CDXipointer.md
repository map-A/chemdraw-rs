# 类反汇编规范：`CDXipointer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXipointer::GetBytes(char*, unsigned long)` | 35 | Complex |
| `CDXipointer::SkipBytes(unsigned long)` | 28 | Medium |
| `CDXipointer::~CDXipointer()` | 1 | Trivial/Inline |
| `CDXipointer::~CDXipointer()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXipointer::GetBytes(char*, unsigned long)`

- **符号原名**：`__ZN11CDXipointer8GetBytesEPcm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000006411a0	stp	x20, x19, [sp, #-0x20]!
00000000006411a4	stp	x29, x30, [sp, #0x10]
00000000006411a8	add	x29, sp, #0x10
00000000006411ac	ldp	x8, x9, [x0, #0x10]
00000000006411b0	add	x10, x8, x2
00000000006411b4	cmp	x10, x9
00000000006411b8	b.hi	0x6411e8
00000000006411bc	mov	x19, x2
00000000006411c0	mov	x20, x0
00000000006411c4	mov	x0, x1
00000000006411c8	mov	x1, x8
00000000006411cc	bl	0x889688 ; symbol stub for: _memcpy
00000000006411d0	ldr	x8, [x20, #0x10]
00000000006411d4	add	x8, x8, x19
00000000006411d8	str	x8, [x20, #0x10]
00000000006411dc	ldp	x29, x30, [sp, #0x10]
00000000006411e0	ldp	x20, x19, [sp], #0x20
00000000006411e4	ret
00000000006411e8	mov	w0, #0x10
00000000006411ec	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000006411f0	mov	x19, x0
00000000006411f4	adrp	x1, 760 ; 0x939000
00000000006411f8	add	x1, x1, #0xa08 ; literal pool for: "Unexpected end of input or other read error"
00000000006411fc	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000641200	adrp	x1, 867 ; 0x9a4000
0000000000641204	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000641208	adrp	x2, 867 ; 0x9a4000
000000000064120c	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000641210	mov	x0, x19
0000000000641214	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000641218	mov	x20, x0
000000000064121c	mov	x0, x19
0000000000641220	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000641224	mov	x0, x20
0000000000641228	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXipointer::SkipBytes(unsigned long)`

- **符号原名**：`__ZN11CDXipointer9SkipBytesEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000006412bc	stp	x20, x19, [sp, #-0x20]!
00000000006412c0	stp	x29, x30, [sp, #0x10]
00000000006412c4	add	x29, sp, #0x10
00000000006412c8	ldp	x8, x9, [x0, #0x10]
00000000006412cc	add	x8, x8, x1
00000000006412d0	cmp	x8, x9
00000000006412d4	b.hi	0x6412e8
00000000006412d8	str	x8, [x0, #0x10]
00000000006412dc	ldp	x29, x30, [sp, #0x10]
00000000006412e0	ldp	x20, x19, [sp], #0x20
00000000006412e4	ret
00000000006412e8	mov	w0, #0x10
00000000006412ec	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000006412f0	mov	x19, x0
00000000006412f4	adrp	x1, 760 ; 0x939000
00000000006412f8	add	x1, x1, #0xa08 ; literal pool for: "Unexpected end of input or other read error"
00000000006412fc	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000641300	adrp	x1, 867 ; 0x9a4000
0000000000641304	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000641308	adrp	x2, 867 ; 0x9a4000
000000000064130c	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000641310	mov	x0, x19
0000000000641314	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000641318	mov	x20, x0
000000000064131c	mov	x0, x19
0000000000641320	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000641324	mov	x0, x20
0000000000641328	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

