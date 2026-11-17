# 类反汇编规范：`LinearFragFrag`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LinearFragFrag::~LinearFragFrag()` | 26 | Medium |
| `LinearFragFrag::~LinearFragFrag()` | 1 | Trivial/Inline |
| `LinearFragFrag::~LinearFragFrag()` | 5 | Medium |
| `LinearFragFrag::AppendString(LineNotationType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 30 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LinearFragFrag::AppendString(LineNotationType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK14LinearFragFrag12AppendStringE16LineNotationTypeRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000036a4a8	stp	x22, x21, [sp, #-0x30]!
000000000036a4ac	stp	x20, x19, [sp, #0x10]
000000000036a4b0	stp	x29, x30, [sp, #0x20]
000000000036a4b4	add	x29, sp, #0x20
000000000036a4b8	mov	x19, x2
000000000036a4bc	mov	x20, x1
000000000036a4c0	mov	x21, x0
000000000036a4c4	adrp	x1, 1456 ; 0x91a000
000000000036a4c8	add	x1, x1, #0x5df ; literal pool for: "("
000000000036a4cc	mov	x0, x2
000000000036a4d0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000036a4d4	add	x22, x21, #0x10
000000000036a4d8	ldr	x21, [x21, #0x18]
000000000036a4dc	cmp	x21, x22
000000000036a4e0	b.eq	0x36a504
000000000036a4e4	ldr	x0, [x21, #0x10]
000000000036a4e8	ldr	x8, [x0]
000000000036a4ec	ldr	x8, [x8, #0x10]
000000000036a4f0	mov	x1, x20
000000000036a4f4	mov	x2, x19
000000000036a4f8	blr	x8
000000000036a4fc	ldr	x21, [x21, #0x8]
000000000036a500	b	0x36a4dc
000000000036a504	adrp	x1, 1452 ; 0x916000
000000000036a508	add	x1, x1, #0x395 ; literal pool for: ")"
000000000036a50c	mov	x0, x19
000000000036a510	ldp	x29, x30, [sp, #0x20]
000000000036a514	ldp	x20, x19, [sp, #0x10]
000000000036a518	ldp	x22, x21, [sp], #0x30
000000000036a51c	b	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
```

### `LinearFragFrag::~LinearFragFrag()`

- **符号原名**：`__ZN14LinearFragFragD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
000000000036a428	stp	x22, x21, [sp, #-0x30]!
000000000036a42c	stp	x20, x19, [sp, #0x10]
000000000036a430	stp	x29, x30, [sp, #0x20]
000000000036a434	add	x29, sp, #0x20
000000000036a438	mov	x19, x0
000000000036a43c	adrp	x8, 1628 ; 0x9c6000
000000000036a440	add	x8, x8, #0xd00
000000000036a444	str	x8, [x0]
000000000036a448	add	x20, x0, #0x10
000000000036a44c	ldr	x21, [x0, #0x18]
000000000036a450	cmp	x21, x20
000000000036a454	b.eq	0x36a474
000000000036a458	ldr	x0, [x21, #0x10]
000000000036a45c	cbz	x0, 0x36a46c
000000000036a460	ldr	x8, [x0]
000000000036a464	ldr	x8, [x8, #0x8]
000000000036a468	blr	x8
000000000036a46c	ldr	x21, [x21, #0x8]
000000000036a470	b	0x36a450
000000000036a474	mov	x0, x20
000000000036a478	bl	__ZNSt3__110__list_impIP10LinearFragNS_9allocatorIS2_EEE5clearEv
000000000036a47c	mov	x0, x19
000000000036a480	ldp	x29, x30, [sp, #0x20]
000000000036a484	ldp	x20, x19, [sp, #0x10]
000000000036a488	ldp	x22, x21, [sp], #0x30
000000000036a48c	ret
```

### `LinearFragFrag::~LinearFragFrag()`

- **符号原名**：`__ZN14LinearFragFragD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000036a494	stp	x29, x30, [sp, #-0x10]!
000000000036a498	mov	x29, sp
000000000036a49c	bl	__ZN14LinearFragFragD2Ev
000000000036a4a0	ldp	x29, x30, [sp], #0x10
000000000036a4a4	b	0x889280 ; symbol stub for: __ZdlPv
```

