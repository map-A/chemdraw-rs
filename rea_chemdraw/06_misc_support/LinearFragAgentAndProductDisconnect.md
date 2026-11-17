# 类反汇编规范：`LinearFragAgentAndProductDisconnect`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LinearFragAgentAndProductDisconnect::~LinearFragAgentAndProductDisconnect()` | 1 | Trivial/Inline |
| `LinearFragAgentAndProductDisconnect::~LinearFragAgentAndProductDisconnect()` | 1 | Trivial/Inline |
| `LinearFragAgentAndProductDisconnect::AppendString(LineNotationType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LinearFragAgentAndProductDisconnect::AppendString(LineNotationType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK35LinearFragAgentAndProductDisconnect12AppendStringE16LineNotationTypeRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000036f450	cbz	w1, 0x36f478
000000000036f454	ldrb	w8, [x2, #0x17]
000000000036f458	sxtb	w9, w8
000000000036f45c	ldr	x10, [x2, #0x8]
000000000036f460	cmp	w9, #0x0
000000000036f464	csel	x8, x10, x8, lt
000000000036f468	cbz	x8, 0x36f488
000000000036f46c	adrp	x1, 1450 ; 0x919000
000000000036f470	add	x1, x1, #0xc5f ; literal pool for: "."
000000000036f474	b	0x36f480
000000000036f478	adrp	x1, 1458 ; 0x921000
000000000036f47c	add	x1, x1, #0x841 ; literal pool for: ">>"
000000000036f480	mov	x0, x2
000000000036f484	b	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000036f488	ret
```

