# 类反汇编规范：`CDXistream`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXistream::GetBytes(char*, unsigned long)` | 35 | Complex |
| `CDXistream::SkipBytes(unsigned long)` | 36 | Complex |
| `CDXistream::~CDXistream()` | 1 | Trivial/Inline |
| `CDXistream::~CDXistream()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXistream::SkipBytes(unsigned long)`

- **符号原名**：`__ZN10CDXistream9SkipBytesEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
000000000064122c	stp	x20, x19, [sp, #-0x20]!
0000000000641230	stp	x29, x30, [sp, #0x10]
0000000000641234	add	x29, sp, #0x10
0000000000641238	mov	x19, x0
000000000064123c	ldr	x0, [x0, #0x10]
0000000000641240	sxtw	x1, w1
0000000000641244	mov	w2, #-0x1
0000000000641248	bl	0x888e54 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE6ignoreEli
000000000064124c	ldr	x8, [x19, #0x10]
0000000000641250	ldr	x9, [x8]
0000000000641254	ldur	x9, [x9, #-0x18]
0000000000641258	add	x8, x8, x9
000000000064125c	ldrb	w8, [x8, #0x20]
0000000000641260	mov	w9, #0x5
0000000000641264	tst	w8, w9
0000000000641268	b.ne	0x641278
000000000064126c	ldp	x29, x30, [sp, #0x10]
0000000000641270	ldp	x20, x19, [sp], #0x20
0000000000641274	ret
0000000000641278	mov	w0, #0x10
000000000064127c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000641280	mov	x19, x0
0000000000641284	adrp	x1, 760 ; 0x939000
0000000000641288	add	x1, x1, #0xa08 ; literal pool for: "Unexpected end of input or other read error"
000000000064128c	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000641290	adrp	x1, 867 ; 0x9a4000
0000000000641294	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000641298	adrp	x2, 867 ; 0x9a4000
000000000064129c	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000006412a0	mov	x0, x19
00000000006412a4	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000006412a8	mov	x20, x0
00000000006412ac	mov	x0, x19
00000000006412b0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000006412b4	mov	x0, x20
00000000006412b8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXistream::GetBytes(char*, unsigned long)`

- **符号原名**：`__ZN10CDXistream8GetBytesEPcm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
0000000000641114	stp	x20, x19, [sp, #-0x20]!
0000000000641118	stp	x29, x30, [sp, #0x10]
000000000064111c	add	x29, sp, #0x10
0000000000641120	mov	x19, x0
0000000000641124	ldr	x0, [x0, #0x10]
0000000000641128	sxtw	x2, w2
000000000064112c	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
0000000000641130	ldr	x8, [x19, #0x10]
0000000000641134	ldr	x9, [x8]
0000000000641138	ldur	x9, [x9, #-0x18]
000000000064113c	add	x8, x8, x9
0000000000641140	ldrb	w8, [x8, #0x20]
0000000000641144	mov	w9, #0x5
0000000000641148	tst	w8, w9
000000000064114c	b.ne	0x64115c
0000000000641150	ldp	x29, x30, [sp, #0x10]
0000000000641154	ldp	x20, x19, [sp], #0x20
0000000000641158	ret
000000000064115c	mov	w0, #0x10
0000000000641160	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000641164	mov	x19, x0
0000000000641168	adrp	x1, 760 ; 0x939000
000000000064116c	add	x1, x1, #0xa08 ; literal pool for: "Unexpected end of input or other read error"
0000000000641170	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000641174	adrp	x1, 867 ; 0x9a4000
0000000000641178	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
000000000064117c	adrp	x2, 867 ; 0x9a4000
0000000000641180	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000641184	mov	x0, x19
0000000000641188	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000064118c	mov	x20, x0
0000000000641190	mov	x0, x19
0000000000641194	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000641198	mov	x0, x20
000000000064119c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

