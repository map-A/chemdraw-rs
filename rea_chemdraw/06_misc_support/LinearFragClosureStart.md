# 类反汇编规范：`LinearFragClosureStart`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LinearFragClosureStart::~LinearFragClosureStart()` | 1 | Trivial/Inline |
| `LinearFragClosureStart::~LinearFragClosureStart()` | 1 | Trivial/Inline |
| `LinearFragClosureStart::AppendString(LineNotationType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 6 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LinearFragClosureStart::AppendString(LineNotationType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK22LinearFragClosureStart12AppendStringE16LineNotationTypeRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
000000000036f5cc	cbz	w1, 0x36f5e0
000000000036f5d0	adrp	x1, 1451 ; 0x91a000
000000000036f5d4	add	x1, x1, #0x5df ; literal pool for: "("
000000000036f5d8	mov	x0, x2
000000000036f5dc	b	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000036f5e0	ret
```

