# 类反汇编规范：`AtomPropertiesHelper`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AtomPropertiesHelper::GetDefaultIsotopeForElement(cs::ElementNumber)` | 24 | Medium |
| `AtomPropertiesHelper::GetDefaultIsotopeForElement(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 66 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AtomPropertiesHelper::GetDefaultIsotopeForElement(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN20AtomPropertiesHelper27GetDefaultIsotopeForElementERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
000000000026a5dc	ldrsb	w8, [x0, #0x17]
000000000026a5e0	tbnz	w8, #0x1f, 0x26a640
000000000026a5e4	and	w8, w8, #0xff
000000000026a5e8	cmp	w8, #0x2
000000000026a5ec	b.ne	0x26a6b4
000000000026a5f0	ldrh	w9, [x0]
000000000026a5f4	mov	w10, #0x7250
000000000026a5f8	cmp	w9, w10
000000000026a5fc	b.eq	0x26a6bc
000000000026a600	ldrh	w9, [x0]
000000000026a604	mov	w10, #0x6341
000000000026a608	cmp	w9, w10
000000000026a60c	b.eq	0x26a6c4
000000000026a610	ldrh	w9, [x0]
000000000026a614	mov	w10, #0x7354
000000000026a618	cmp	w9, w10
000000000026a61c	b.eq	0x26a6cc
000000000026a620	ldrh	w9, [x0]
000000000026a624	mov	w10, #0x704e
000000000026a628	cmp	w9, w10
000000000026a62c	b.eq	0x26a6d4
000000000026a630	tbnz	w8, #0x7, 0x26a690
000000000026a634	cmp	w8, #0x2
000000000026a638	b.eq	0x26a6a0
000000000026a63c	b	0x26a6b4
000000000026a640	ldr	x8, [x0, #0x8]
000000000026a644	cmp	x8, #0x2
000000000026a648	b.ne	0x26a6b4
000000000026a64c	ldr	x8, [x0]
000000000026a650	ldrh	w9, [x8]
000000000026a654	mov	w10, #0x7250
000000000026a658	cmp	w9, w10
000000000026a65c	b.eq	0x26a6bc
000000000026a660	ldrh	w9, [x8]
000000000026a664	mov	w10, #0x6341
000000000026a668	cmp	w9, w10
000000000026a66c	b.eq	0x26a6c4
000000000026a670	ldrh	w9, [x8]
000000000026a674	mov	w10, #0x7354
000000000026a678	cmp	w9, w10
000000000026a67c	b.eq	0x26a6cc
000000000026a680	ldrh	w8, [x8]
000000000026a684	mov	w9, #0x704e
000000000026a688	cmp	w8, w9
000000000026a68c	b.eq	0x26a6d4
000000000026a690	ldr	x8, [x0, #0x8]
000000000026a694	cmp	x8, #0x2
000000000026a698	b.ne	0x26a6b4
000000000026a69c	ldr	x0, [x0]
000000000026a6a0	ldrh	w8, [x0]
000000000026a6a4	rev	w8, w8
000000000026a6a8	mov	w9, #0x416d
000000000026a6ac	cmp	w9, w8, lsr #16
000000000026a6b0	b.eq	0x26a6dc
000000000026a6b4	mov	w0, #0x0
000000000026a6b8	ret
000000000026a6bc	mov	w0, #0x8d
000000000026a6c0	ret
000000000026a6c4	mov	w0, #0xe3
000000000026a6c8	ret
000000000026a6cc	mov	w0, #0x125
000000000026a6d0	ret
000000000026a6d4	mov	w0, #0xed
000000000026a6d8	ret
000000000026a6dc	mov	w0, #0xf3
000000000026a6e0	ret
```

### `AtomPropertiesHelper::GetDefaultIsotopeForElement(cs::ElementNumber)`

- **符号原名**：`__ZN20AtomPropertiesHelper27GetDefaultIsotopeForElementEN2cs13ElementNumberE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000026a57c	cmp	w0, #0x5c
000000000026a580	b.le	0x26a5a4
000000000026a584	cmp	w0, #0x5d
000000000026a588	b.eq	0x26a5bc
000000000026a58c	cmp	w0, #0x5f
000000000026a590	b.eq	0x26a5c4
000000000026a594	cmp	w0, #0x75
000000000026a598	b.ne	0x26a5d4
000000000026a59c	mov	w0, #0x125
000000000026a5a0	ret
000000000026a5a4	cmp	w0, #0x3b
000000000026a5a8	b.eq	0x26a5cc
000000000026a5ac	cmp	w0, #0x59
000000000026a5b0	b.ne	0x26a5d4
000000000026a5b4	mov	w0, #0xe3
000000000026a5b8	ret
000000000026a5bc	mov	w0, #0xed
000000000026a5c0	ret
000000000026a5c4	mov	w0, #0xf3
000000000026a5c8	ret
000000000026a5cc	mov	w0, #0x8d
000000000026a5d0	ret
000000000026a5d4	mov	w0, #0x0
000000000026a5d8	ret
```

