# 类反汇编规范：`ccDivertOutput`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccDivertOutput::ccDivertOutput(ccOutput&)` | 14 | Medium |
| `ccDivertOutput::ccDivertOutput(ccOutput&)` | 14 | Medium |
| `ccDivertOutput::ccDivertOutput(ccOutput&, std::__1::basic_streambuf<char, std::__1::char_traits<char>>*)` | 34 | Complex |
| `ccDivertOutput::Attach(std::__1::basic_streambuf<char, std::__1::char_traits<char>>*)` | 25 | Medium |
| `ccDivertOutput::ccDivertOutput(ccOutput&, std::__1::basic_streambuf<char, std::__1::char_traits<char>>*)` | 1 | Trivial/Inline |
| `ccDivertOutput::ccDivertOutput(ccOutput&, ccOutput&)` | 30 | Medium |
| `ccDivertOutput::Attach(ccOutput&)` | 17 | Medium |
| `ccDivertOutput::ccDivertOutput(ccOutput&, ccOutput&)` | 1 | Trivial/Inline |
| `ccDivertOutput::ccDivertOutput(ccOutput&, char const*, ccOutput::AppendMode)` | 28 | Medium |
| `ccDivertOutput::Attach(char const*, ccOutput::AppendMode)` | 23 | Medium |
| `ccDivertOutput::ccDivertOutput(ccOutput&, char const*, ccOutput::AppendMode)` | 1 | Trivial/Inline |
| `ccDivertOutput::~ccDivertOutput()` | 22 | Medium |
| `ccDivertOutput::Detach()` | 46 | Complex |
| `ccDivertOutput::~ccDivertOutput()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccDivertOutput::Detach()`

- **符号原名**：`__ZN14ccDivertOutput6DetachEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
000000000045f640	stp	x22, x21, [sp, #-0x30]!
000000000045f644	stp	x20, x19, [sp, #0x10]
000000000045f648	stp	x29, x30, [sp, #0x20]
000000000045f64c	add	x29, sp, #0x20
000000000045f650	mov	x19, x0
000000000045f654	ldr	x8, [x0]
000000000045f658	ldr	w9, [x8, #0x74]
000000000045f65c	cbnz	w9, 0x45f668
000000000045f660	add	x0, x8, #0x78
000000000045f664	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000045f668	ldrb	w8, [x19, #0x68]
000000000045f66c	cbz	w8, 0x45f6e0
000000000045f670	ldr	x0, [x19]
000000000045f674	ldr	x1, [x19, #0x70]
000000000045f678	ldrb	w2, [x19, #0x78]
000000000045f67c	mov	x3, #0x0
000000000045f680	mov	x4, #0x0
000000000045f684	bl	__ZN8ccOutput9SetStreamEPNSt3__115basic_streambufIcNS0_11char_traitsIcEEEEbPS5_Pb
000000000045f688	mov	x21, x19
000000000045f68c	ldr	x8, [x21, #0x8]!
000000000045f690	ldr	x20, [x19]
000000000045f694	mov	x22, x20
000000000045f698	str	x8, [x22, #0x18]!
000000000045f69c	add	x0, x20, #0x20
000000000045f6a0	add	x1, x19, #0x10
000000000045f6a4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000045f6a8	add	x0, x20, #0x38
000000000045f6ac	add	x1, x19, #0x28
000000000045f6b0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000045f6b4	ldr	w8, [x19, #0x40]
000000000045f6b8	str	w8, [x20, #0x50]
000000000045f6bc	cmp	x22, x21
000000000045f6c0	b.eq	0x45f6d8
000000000045f6c4	add	x0, x20, #0x58
000000000045f6c8	ldp	x1, x2, [x19, #0x48]
000000000045f6cc	sub	x8, x2, x1
000000000045f6d0	asr	x3, x8, #2
000000000045f6d4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
000000000045f6d8	ldr	x8, [x19, #0x60]
000000000045f6dc	str	x8, [x20, #0x70]
000000000045f6e0	strb	wzr, [x19, #0x68]
000000000045f6e4	str	xzr, [x19, #0x70]
000000000045f6e8	ldp	x29, x30, [sp, #0x20]
000000000045f6ec	ldp	x20, x19, [sp, #0x10]
000000000045f6f0	ldp	x22, x21, [sp], #0x30
000000000045f6f4	ret
```

### `ccDivertOutput::ccDivertOutput(ccOutput&, std::__1::basic_streambuf<char, std::__1::char_traits<char>>*)`

- **符号原名**：`__ZN14ccDivertOutputC2ER8ccOutputPNSt3__115basic_streambufIcNS2_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
000000000045f318	stp	x22, x21, [sp, #-0x30]!
000000000045f31c	stp	x20, x19, [sp, #0x10]
000000000045f320	stp	x29, x30, [sp, #0x20]
000000000045f324	add	x29, sp, #0x20
000000000045f328	mov	x21, x2
000000000045f32c	mov	x22, x1
000000000045f330	mov	x20, x0
000000000045f334	str	x1, [x0]
000000000045f338	add	x19, x0, #0x8
000000000045f33c	add	x1, x1, #0x18
000000000045f340	mov	x0, x19
000000000045f344	bl	__ZN14ccOutput_stateC2ERKS_
000000000045f348	strb	wzr, [x20, #0x68]
000000000045f34c	str	xzr, [x20, #0x70]
000000000045f350	strb	wzr, [x20, #0x78]
000000000045f354	ldr	x8, [x22, #0x78]!
000000000045f358	ldur	x8, [x8, #-0x18]
000000000045f35c	add	x8, x22, x8
000000000045f360	ldr	x8, [x8, #0x28]
000000000045f364	cmp	x8, x21
000000000045f368	b.eq	0x45f378
000000000045f36c	mov	x0, x20
000000000045f370	mov	x1, x21
000000000045f374	bl	__ZN14ccDivertOutput6AttachEPNSt3__115basic_streambufIcNS0_11char_traitsIcEEEE
000000000045f378	mov	x0, x20
000000000045f37c	ldp	x29, x30, [sp, #0x20]
000000000045f380	ldp	x20, x19, [sp, #0x10]
000000000045f384	ldp	x22, x21, [sp], #0x30
000000000045f388	ret
000000000045f38c	mov	x20, x0
000000000045f390	mov	x0, x19
000000000045f394	bl	__ZN14ccOutput_stateD1Ev
000000000045f398	mov	x0, x20
000000000045f39c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDivertOutput::ccDivertOutput(ccOutput&, ccOutput&)`

- **符号原名**：`__ZN14ccDivertOutputC2ER8ccOutputS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000045f458	stp	x22, x21, [sp, #-0x30]!
000000000045f45c	stp	x20, x19, [sp, #0x10]
000000000045f460	stp	x29, x30, [sp, #0x20]
000000000045f464	add	x29, sp, #0x20
000000000045f468	mov	x21, x2
000000000045f46c	mov	x22, x1
000000000045f470	mov	x20, x0
000000000045f474	str	x1, [x0]
000000000045f478	add	x19, x0, #0x8
000000000045f47c	add	x1, x1, #0x18
000000000045f480	mov	x0, x19
000000000045f484	bl	__ZN14ccOutput_stateC2ERKS_
000000000045f488	strb	wzr, [x20, #0x68]
000000000045f48c	str	xzr, [x20, #0x70]
000000000045f490	strb	wzr, [x20, #0x78]
000000000045f494	cmp	x21, x22
000000000045f498	b.eq	0x45f4a8
000000000045f49c	mov	x0, x20
000000000045f4a0	mov	x1, x21
000000000045f4a4	bl	__ZN14ccDivertOutput6AttachER8ccOutput
000000000045f4a8	mov	x0, x20
000000000045f4ac	ldp	x29, x30, [sp, #0x20]
000000000045f4b0	ldp	x20, x19, [sp, #0x10]
000000000045f4b4	ldp	x22, x21, [sp], #0x30
000000000045f4b8	ret
000000000045f4bc	mov	x20, x0
000000000045f4c0	mov	x0, x19
000000000045f4c4	bl	__ZN14ccOutput_stateD1Ev
000000000045f4c8	mov	x0, x20
000000000045f4cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDivertOutput::ccDivertOutput(ccOutput&, char const*, ccOutput::AppendMode)`

- **符号原名**：`__ZN14ccDivertOutputC2ER8ccOutputPKcNS0_10AppendModeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
000000000045f518	stp	x22, x21, [sp, #-0x30]!
000000000045f51c	stp	x20, x19, [sp, #0x10]
000000000045f520	stp	x29, x30, [sp, #0x20]
000000000045f524	add	x29, sp, #0x20
000000000045f528	mov	x21, x3
000000000045f52c	mov	x22, x2
000000000045f530	mov	x20, x0
000000000045f534	str	x1, [x0]
000000000045f538	add	x19, x0, #0x8
000000000045f53c	add	x1, x1, #0x18
000000000045f540	mov	x0, x19
000000000045f544	bl	__ZN14ccOutput_stateC2ERKS_
000000000045f548	strb	wzr, [x20, #0x68]
000000000045f54c	strb	wzr, [x20, #0x78]
000000000045f550	mov	x0, x20
000000000045f554	mov	x1, x22
000000000045f558	mov	x2, x21
000000000045f55c	bl	__ZN14ccDivertOutput6AttachEPKcN8ccOutput10AppendModeE
000000000045f560	mov	x0, x20
000000000045f564	ldp	x29, x30, [sp, #0x20]
000000000045f568	ldp	x20, x19, [sp, #0x10]
000000000045f56c	ldp	x22, x21, [sp], #0x30
000000000045f570	ret
000000000045f574	mov	x20, x0
000000000045f578	mov	x0, x19
000000000045f57c	bl	__ZN14ccOutput_stateD1Ev
000000000045f580	mov	x0, x20
000000000045f584	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDivertOutput::Attach(std::__1::basic_streambuf<char, std::__1::char_traits<char>>*)`

- **符号原名**：`__ZN14ccDivertOutput6AttachEPNSt3__115basic_streambufIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
000000000045f3a0	stp	x20, x19, [sp, #-0x20]!
000000000045f3a4	stp	x29, x30, [sp, #0x10]
000000000045f3a8	add	x29, sp, #0x10
000000000045f3ac	mov	x20, x1
000000000045f3b0	mov	x19, x0
000000000045f3b4	ldr	x8, [x0]
000000000045f3b8	ldr	w9, [x8, #0x74]
000000000045f3bc	cbnz	w9, 0x45f3c8
000000000045f3c0	add	x0, x8, #0x78
000000000045f3c4	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000045f3c8	cmp	x20, #0x0
000000000045f3cc	cset	w8, ne
000000000045f3d0	strb	w8, [x19, #0x68]
000000000045f3d4	cbz	x20, 0x45f3f8
000000000045f3d8	add	x3, x19, #0x70
000000000045f3dc	ldr	x0, [x19], #0x78
000000000045f3e0	mov	x1, x20
000000000045f3e4	mov	w2, #0x0
000000000045f3e8	mov	x4, x19
000000000045f3ec	ldp	x29, x30, [sp, #0x10]
000000000045f3f0	ldp	x20, x19, [sp], #0x20
000000000045f3f4	b	__ZN8ccOutput9SetStreamEPNSt3__115basic_streambufIcNS0_11char_traitsIcEEEEbPS5_Pb
000000000045f3f8	ldp	x29, x30, [sp, #0x10]
000000000045f3fc	ldp	x20, x19, [sp], #0x20
000000000045f400	ret
```

### `ccDivertOutput::Attach(char const*, ccOutput::AppendMode)`

- **符号原名**：`__ZN14ccDivertOutput6AttachEPKcN8ccOutput10AppendModeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000045f588	stp	x22, x21, [sp, #-0x30]!
000000000045f58c	stp	x20, x19, [sp, #0x10]
000000000045f590	stp	x29, x30, [sp, #0x20]
000000000045f594	add	x29, sp, #0x20
000000000045f598	mov	x20, x2
000000000045f59c	mov	x21, x1
000000000045f5a0	mov	x19, x0
000000000045f5a4	ldr	x0, [x0]
000000000045f5a8	ldr	w8, [x0, #0x74]
000000000045f5ac	cbnz	w8, 0x45f5bc
000000000045f5b0	add	x0, x0, #0x78
000000000045f5b4	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000045f5b8	ldr	x0, [x19]
000000000045f5bc	add	x3, x19, #0x70
000000000045f5c0	add	x4, x19, #0x78
000000000045f5c4	mov	x1, x21
000000000045f5c8	mov	x2, x20
000000000045f5cc	bl	__ZN8ccOutput9SetStreamEPKcNS_10AppendModeEPPNSt3__115basic_streambufIcNS3_11char_traitsIcEEEEPb
000000000045f5d0	strb	w0, [x19, #0x68]
000000000045f5d4	ldp	x29, x30, [sp, #0x20]
000000000045f5d8	ldp	x20, x19, [sp, #0x10]
000000000045f5dc	ldp	x22, x21, [sp], #0x30
000000000045f5e0	ret
```

### `ccDivertOutput::~ccDivertOutput()`

- **符号原名**：`__ZN14ccDivertOutputD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
000000000045f5e8	stp	x20, x19, [sp, #-0x20]!
000000000045f5ec	stp	x29, x30, [sp, #0x10]
000000000045f5f0	add	x29, sp, #0x10
000000000045f5f4	mov	x19, x0
000000000045f5f8	bl	__ZN14ccDivertOutput6DetachEv
000000000045f5fc	ldr	x0, [x19, #0x48]
000000000045f600	cbz	x0, 0x45f60c
000000000045f604	str	x0, [x19, #0x50]
000000000045f608	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045f60c	ldrsb	w8, [x19, #0x3f]
000000000045f610	tbz	w8, #0x1f, 0x45f61c
000000000045f614	ldr	x0, [x19, #0x28]
000000000045f618	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045f61c	ldrsb	w8, [x19, #0x27]
000000000045f620	tbz	w8, #0x1f, 0x45f62c
000000000045f624	ldr	x0, [x19, #0x10]
000000000045f628	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045f62c	mov	x0, x19
000000000045f630	ldp	x29, x30, [sp, #0x10]
000000000045f634	ldp	x20, x19, [sp], #0x20
000000000045f638	ret
000000000045f63c	bl	___clang_call_terminate
```

### `ccDivertOutput::Attach(ccOutput&)`

- **符号原名**：`__ZN14ccDivertOutput6AttachER8ccOutput`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000045f4d0	stp	x20, x19, [sp, #-0x20]!
000000000045f4d4	stp	x29, x30, [sp, #0x10]
000000000045f4d8	add	x29, sp, #0x10
000000000045f4dc	mov	x20, x1
000000000045f4e0	mov	x19, x0
000000000045f4e4	ldr	w8, [x1, #0x74]
000000000045f4e8	cbnz	w8, 0x45f4f4
000000000045f4ec	add	x0, x20, #0x78
000000000045f4f0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000045f4f4	ldr	x8, [x20, #0x78]!
000000000045f4f8	ldur	x8, [x8, #-0x18]
000000000045f4fc	add	x8, x20, x8
000000000045f500	ldr	x1, [x8, #0x28]
000000000045f504	mov	x0, x19
000000000045f508	ldp	x29, x30, [sp, #0x10]
000000000045f50c	ldp	x20, x19, [sp], #0x20
000000000045f510	b	__ZN14ccDivertOutput6AttachEPNSt3__115basic_streambufIcNS0_11char_traitsIcEEEE
```

### `ccDivertOutput::ccDivertOutput(ccOutput&)`

- **符号原名**：`__ZN14ccDivertOutputC2ER8ccOutput`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000045f2a8	stp	x20, x19, [sp, #-0x20]!
000000000045f2ac	stp	x29, x30, [sp, #0x10]
000000000045f2b0	add	x29, sp, #0x10
000000000045f2b4	mov	x19, x0
000000000045f2b8	str	x1, [x0], #0x8
000000000045f2bc	add	x1, x1, #0x18
000000000045f2c0	bl	__ZN14ccOutput_stateC2ERKS_
000000000045f2c4	strb	wzr, [x19, #0x68]
000000000045f2c8	str	xzr, [x19, #0x70]
000000000045f2cc	strb	wzr, [x19, #0x78]
000000000045f2d0	mov	x0, x19
000000000045f2d4	ldp	x29, x30, [sp, #0x10]
000000000045f2d8	ldp	x20, x19, [sp], #0x20
000000000045f2dc	ret
```

### `ccDivertOutput::ccDivertOutput(ccOutput&)`

- **符号原名**：`__ZN14ccDivertOutputC1ER8ccOutput`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000045f2e0	stp	x20, x19, [sp, #-0x20]!
000000000045f2e4	stp	x29, x30, [sp, #0x10]
000000000045f2e8	add	x29, sp, #0x10
000000000045f2ec	mov	x19, x0
000000000045f2f0	str	x1, [x0], #0x8
000000000045f2f4	add	x1, x1, #0x18
000000000045f2f8	bl	__ZN14ccOutput_stateC2ERKS_
000000000045f2fc	strb	wzr, [x19, #0x68]
000000000045f300	str	xzr, [x19, #0x70]
000000000045f304	strb	wzr, [x19, #0x78]
000000000045f308	mov	x0, x19
000000000045f30c	ldp	x29, x30, [sp, #0x10]
000000000045f310	ldp	x20, x19, [sp], #0x20
000000000045f314	ret
```

