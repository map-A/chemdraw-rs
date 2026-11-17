# 类反汇编规范：`csNumericListParser`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csNumericListParser::csNumericListParser(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool)` | 28 | Medium |
| `csNumericListParser::csNumericListParser(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool)` | 1 | Trivial/Inline |
| `csNumericListParser::~csNumericListParser()` | 14 | Medium |
| `csNumericListParser::~csNumericListParser()` | 1 | Trivial/Inline |
| `csNumericListParser::Next(int&, int&)` | 2 | Trivial/Inline |
| `csNumericListParser::IncurredError()` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csNumericListParser::csNumericListParser(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool)`

- **符号原名**：`__ZN19csNumericListParserC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000005bac8c	stp	x24, x23, [sp, #-0x40]!
00000000005bac90	stp	x22, x21, [sp, #0x10]
00000000005bac94	stp	x20, x19, [sp, #0x20]
00000000005bac98	stp	x29, x30, [sp, #0x30]
00000000005bac9c	add	x29, sp, #0x30
00000000005baca0	mov	x21, x3
00000000005baca4	mov	x22, x2
00000000005baca8	mov	x23, x1
00000000005bacac	mov	x19, x0
00000000005bacb0	mov	w0, #0xe8
00000000005bacb4	bl	0x889298 ; symbol stub for: __Znwm
00000000005bacb8	mov	x20, x0
00000000005bacbc	mov	x1, x23
00000000005bacc0	mov	x2, x22
00000000005bacc4	mov	x3, x21
00000000005bacc8	bl	__ZN24csNumericListParser_ImplC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbb
00000000005baccc	str	x20, [x19]
00000000005bacd0	mov	x0, x19
00000000005bacd4	ldp	x29, x30, [sp, #0x30]
00000000005bacd8	ldp	x20, x19, [sp, #0x20]
00000000005bacdc	ldp	x22, x21, [sp, #0x10]
00000000005bace0	ldp	x24, x23, [sp], #0x40
00000000005bace4	ret
00000000005bace8	mov	x19, x0
00000000005bacec	mov	x0, x20
00000000005bacf0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005bacf4	mov	x0, x19
00000000005bacf8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csNumericListParser::~csNumericListParser()`

- **符号原名**：`__ZN19csNumericListParserD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000005bad04	stp	x20, x19, [sp, #-0x20]!
00000000005bad08	stp	x29, x30, [sp, #0x10]
00000000005bad0c	add	x29, sp, #0x10
00000000005bad10	mov	x19, x0
00000000005bad14	ldr	x20, [x0]
00000000005bad18	cbz	x20, 0x5bad2c
00000000005bad1c	add	x0, x20, #0x8
00000000005bad20	bl	__ZN2cs11csTokenizerD2Ev
00000000005bad24	mov	x0, x20
00000000005bad28	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005bad2c	mov	x0, x19
00000000005bad30	ldp	x29, x30, [sp, #0x10]
00000000005bad34	ldp	x20, x19, [sp], #0x20
00000000005bad38	ret
```

