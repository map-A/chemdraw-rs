# 类反汇编规范：`LinearFragAgentDisconnect`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LinearFragAgentDisconnect::~LinearFragAgentDisconnect()` | 1 | Trivial/Inline |
| `LinearFragAgentDisconnect::~LinearFragAgentDisconnect()` | 1 | Trivial/Inline |
| `LinearFragAgentDisconnect::AppendString(LineNotationType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LinearFragAgentDisconnect::AppendString(LineNotationType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK25LinearFragAgentDisconnect12AppendStringE16LineNotationTypeRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000036f494	cbz	w1, 0x36f4bc
000000000036f498	ldrb	w8, [x2, #0x17]
000000000036f49c	sxtb	w9, w8
000000000036f4a0	ldr	x10, [x2, #0x8]
000000000036f4a4	cmp	w9, #0x0
000000000036f4a8	csel	x8, x10, x8, lt
000000000036f4ac	cbz	x8, 0x36f4cc
000000000036f4b0	adrp	x1, 1450 ; 0x919000
000000000036f4b4	add	x1, x1, #0xc5f ; literal pool for: "."
000000000036f4b8	b	0x36f4c4
000000000036f4bc	adrp	x1, 1446 ; 0x915000
000000000036f4c0	add	x1, x1, #0xe09 ; literal pool for: ">"
000000000036f4c4	mov	x0, x2
000000000036f4c8	b	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000036f4cc	ret
```

