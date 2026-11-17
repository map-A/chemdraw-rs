# 类反汇编规范：`LinearFragProductDisconnect`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LinearFragProductDisconnect::~LinearFragProductDisconnect()` | 1 | Trivial/Inline |
| `LinearFragProductDisconnect::~LinearFragProductDisconnect()` | 1 | Trivial/Inline |
| `LinearFragProductDisconnect::AppendString(LineNotationType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LinearFragProductDisconnect::AppendString(LineNotationType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK27LinearFragProductDisconnect12AppendStringE16LineNotationTypeRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000036f4d8	cbz	w1, 0x36f500
000000000036f4dc	ldrb	w8, [x2, #0x17]
000000000036f4e0	sxtb	w9, w8
000000000036f4e4	ldr	x10, [x2, #0x8]
000000000036f4e8	cmp	w9, #0x0
000000000036f4ec	csel	x8, x10, x8, lt
000000000036f4f0	cbz	x8, 0x36f510
000000000036f4f4	adrp	x1, 1450 ; 0x919000
000000000036f4f8	add	x1, x1, #0xc5f ; literal pool for: "."
000000000036f4fc	b	0x36f508
000000000036f500	adrp	x1, 1446 ; 0x915000
000000000036f504	add	x1, x1, #0xe09 ; literal pool for: ">"
000000000036f508	mov	x0, x2
000000000036f50c	b	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000036f510	ret
```

