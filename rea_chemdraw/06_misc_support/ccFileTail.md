# 类反汇编规范：`ccFileTail`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccFileTail::ccFileTail()` | 23 | Medium |
| `ccFileTail::ccFileTail()` | 23 | Medium |
| `ccFileTail::~ccFileTail()` | 23 | Medium |
| `ccFileTail::~ccFileTail()` | 1 | Trivial/Inline |
| `ccFileTail::Open(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)` | 6 | Medium |
| `ccFileTail::Previous(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 2 | Trivial/Inline |
| `ccFileTail::Next(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 20 | Medium |
| `ccFileTail::Refresh()` | 13 | Medium |
| `ccFileTail::GetLines() const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccFileTail::ccFileTail()`

- **符号原名**：`__ZN10ccFileTailC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000002b9730	stp	x20, x19, [sp, #-0x20]!
00000000002b9734	stp	x29, x30, [sp, #0x10]
00000000002b9738	add	x29, sp, #0x10
00000000002b973c	mov	x19, x0
00000000002b9740	mov	w0, #0x68
00000000002b9744	bl	0x889298 ; symbol stub for: __Znwm
00000000002b9748	mov	w8, #0x1
00000000002b974c	str	w8, [x0]
00000000002b9750	strb	wzr, [x0, #0x4]
00000000002b9754	stp	xzr, xzr, [x0, #0x48]
00000000002b9758	stp	xzr, xzr, [x0, #0x58]
00000000002b975c	movi.2d	v0, #0000000000000000
00000000002b9760	stur	q0, [x0, #0x8]
00000000002b9764	stur	q0, [x0, #0x18]
00000000002b9768	stur	q0, [x0, #0x28]
00000000002b976c	str	xzr, [x0, #0x38]
00000000002b9770	mov	w8, #-0x1
00000000002b9774	str	w8, [x0, #0x40]
00000000002b9778	str	x0, [x19]
00000000002b977c	mov	x0, x19
00000000002b9780	ldp	x29, x30, [sp, #0x10]
00000000002b9784	ldp	x20, x19, [sp], #0x20
00000000002b9788	ret
```

### `ccFileTail::ccFileTail()`

- **符号原名**：`__ZN10ccFileTailC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000002b978c	stp	x20, x19, [sp, #-0x20]!
00000000002b9790	stp	x29, x30, [sp, #0x10]
00000000002b9794	add	x29, sp, #0x10
00000000002b9798	mov	x19, x0
00000000002b979c	mov	w0, #0x68
00000000002b97a0	bl	0x889298 ; symbol stub for: __Znwm
00000000002b97a4	mov	w8, #0x1
00000000002b97a8	str	w8, [x0]
00000000002b97ac	strb	wzr, [x0, #0x4]
00000000002b97b0	stp	xzr, xzr, [x0, #0x48]
00000000002b97b4	stp	xzr, xzr, [x0, #0x58]
00000000002b97b8	movi.2d	v0, #0000000000000000
00000000002b97bc	stur	q0, [x0, #0x8]
00000000002b97c0	stur	q0, [x0, #0x18]
00000000002b97c4	stur	q0, [x0, #0x28]
00000000002b97c8	str	xzr, [x0, #0x38]
00000000002b97cc	mov	w8, #-0x1
00000000002b97d0	str	w8, [x0, #0x40]
00000000002b97d4	str	x0, [x19]
00000000002b97d8	mov	x0, x19
00000000002b97dc	ldp	x29, x30, [sp, #0x10]
00000000002b97e0	ldp	x20, x19, [sp], #0x20
00000000002b97e4	ret
```

### `ccFileTail::~ccFileTail()`

- **符号原名**：`__ZN10ccFileTailD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000002b97e8	sub	sp, sp, #0x30
00000000002b97ec	stp	x20, x19, [sp, #0x10]
00000000002b97f0	stp	x29, x30, [sp, #0x20]
00000000002b97f4	add	x29, sp, #0x20
00000000002b97f8	mov	x19, x0
00000000002b97fc	ldr	x20, [x0]
00000000002b9800	cbz	x20, 0x2b9830
00000000002b9804	ldr	x0, [x20, #0x48]
00000000002b9808	cbz	x0, 0x2b9814
00000000002b980c	str	x0, [x20, #0x50]
00000000002b9810	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b9814	add	x8, x20, #0x28
00000000002b9818	str	x8, [sp, #0x8]
00000000002b981c	add	x0, sp, #0x8
00000000002b9820	bl	__ZNSt3__16vectorIN10ccFileTail8LineInfoENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000002b9824	mov	x0, x20
00000000002b9828	bl	__ZN6ccFileD2Ev
00000000002b982c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b9830	mov	x0, x19
00000000002b9834	ldp	x29, x30, [sp, #0x20]
00000000002b9838	ldp	x20, x19, [sp, #0x10]
00000000002b983c	add	sp, sp, #0x30
00000000002b9840	ret
```

### `ccFileTail::Next(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN10ccFileTail4NextERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000002b9900	stp	x20, x19, [sp, #-0x20]!
00000000002b9904	stp	x29, x30, [sp, #0x10]
00000000002b9908	add	x29, sp, #0x10
00000000002b990c	ldr	x8, [x0]
00000000002b9910	ldr	w19, [x8, #0x40]
00000000002b9914	cbz	w19, 0x2b993c
00000000002b9918	sub	w9, w19, #0x1
00000000002b991c	str	w9, [x8, #0x40]
00000000002b9920	ldr	x8, [x8, #0x28]
00000000002b9924	mov	w10, #0x28
00000000002b9928	smaddl	x8, w9, w10, x8
00000000002b992c	add	x8, x8, #0x10
00000000002b9930	mov	x0, x1
00000000002b9934	mov	x1, x8
00000000002b9938	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002b993c	cmp	w19, #0x0
00000000002b9940	cset	w0, ne
00000000002b9944	ldp	x29, x30, [sp, #0x10]
00000000002b9948	ldp	x20, x19, [sp], #0x20
00000000002b994c	ret
```

### `ccFileTail::Refresh()`

- **符号原名**：`__ZN10ccFileTail7RefreshEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000002b999c	stp	x20, x19, [sp, #-0x20]!
00000000002b99a0	stp	x29, x30, [sp, #0x10]
00000000002b99a4	add	x29, sp, #0x10
00000000002b99a8	ldr	x19, [x0]
00000000002b99ac	add	x0, x19, #0x28
00000000002b99b0	bl	__ZNSt3__16vectorIN10ccFileTail8LineInfoENS_9allocatorIS2_EEE7__clearB8ue170006Ev
00000000002b99b4	ldr	x8, [x19, #0x48]
00000000002b99b8	str	x8, [x19, #0x50]
00000000002b99bc	mov	w8, #-0x1
00000000002b99c0	str	w8, [x19, #0x40]
00000000002b99c4	ldp	x29, x30, [sp, #0x10]
00000000002b99c8	ldp	x20, x19, [sp], #0x20
00000000002b99cc	ret
```

### `ccFileTail::Open(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)`

- **符号原名**：`__ZN10ccFileTail4OpenERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000002b9848	mov	x5, x2
00000000002b984c	ldr	x0, [x0]
00000000002b9850	mov	w2, #0x1
00000000002b9854	mov	w3, #0x1
00000000002b9858	mov	w4, #0x0
00000000002b985c	b	__ZN6ccFile4OpenERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE10ccOpenModeNS_10BinaryModeEbPP5ccErr
```

