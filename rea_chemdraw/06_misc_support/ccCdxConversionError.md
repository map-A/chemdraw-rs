# 类反汇编规范：`ccCdxConversionError`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccCdxConversionError::ccCdxConversionError(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 9 | Medium |
| `ccCdxConversionError::~ccCdxConversionError()` | 1 | Trivial/Inline |
| `ccCdxConversionError::~ccCdxConversionError()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccCdxConversionError::ccCdxConversionError(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN20ccCdxConversionErrorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
000000000071075c	stp	x29, x30, [sp, #-0x10]!
0000000000710760	mov	x29, sp
0000000000710764	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000710768	adrp	x8, 711 ; 0x9d7000
000000000071076c	add	x8, x8, #0x428
0000000000710770	add	x8, x8, #0x10
0000000000710774	str	x8, [x0]
0000000000710778	ldp	x29, x30, [sp], #0x10
000000000071077c	ret
```

### `ccCdxConversionError::~ccCdxConversionError()`

- **符号原名**：`__ZN20ccCdxConversionErrorD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000721b6c	stp	x29, x30, [sp, #-0x10]!
0000000000721b70	mov	x29, sp
0000000000721b74	bl	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
0000000000721b78	ldp	x29, x30, [sp], #0x10
0000000000721b7c	b	0x889280 ; symbol stub for: __ZdlPv
```

