# 类反汇编规范：`SNFGCarbonEster`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGCarbonEster::GetLocant(SNNamedObject const&, SNFunctionalGroup const*, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>>&, bool) const` | 57 | Complex |
| `SNFGCarbonEster::~SNFGCarbonEster()` | 1 | Trivial/Inline |
| `SNFGCarbonEster::~SNFGCarbonEster()` | 1 | Trivial/Inline |
| `SNFGCarbonEster::NameBaseChain() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGCarbonEster::GetLocant(SNNamedObject const&, SNFunctionalGroup const*, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>>&, bool) const`

- **符号原名**：`__ZNK15SNFGCarbonEster9GetLocantERK13SNNamedObjectPK17SNFunctionalGroupRKNSt3__16vectorIP24SNNamedObjectSubstituentNS6_9allocatorIS9_EEEERNS6_3mapIi8SNLocantNS6_4lessIiEENSA_INS6_4pairIKiSG_EEEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
0000000000662a40	sub	sp, sp, #0x60
0000000000662a44	stp	x24, x23, [sp, #0x20]
0000000000662a48	stp	x22, x21, [sp, #0x30]
0000000000662a4c	stp	x20, x19, [sp, #0x40]
0000000000662a50	stp	x29, x30, [sp, #0x50]
0000000000662a54	add	x29, sp, #0x50
0000000000662a58	mov	x20, x5
0000000000662a5c	mov	x21, x3
0000000000662a60	mov	x22, x2
0000000000662a64	mov	x23, x1
0000000000662a68	mov	x24, x0
0000000000662a6c	mov	x19, x8
0000000000662a70	adrp	x1, 691 ; 0x915000
0000000000662a74	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000662a78	mov	x0, x8
0000000000662a7c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000662a80	ldr	x8, [x23]
0000000000662a84	ldr	x8, [x8, #0x20]
0000000000662a88	mov	x0, x23
0000000000662a8c	blr	x8
0000000000662a90	mov	x1, x0
0000000000662a94	add	x2, x22, #0x238
0000000000662a98	ldr	x8, [x24]
0000000000662a9c	ldr	x8, [x8, #0x178]
0000000000662aa0	add	x3, sp, #0x1f
0000000000662aa4	mov	x0, x24
0000000000662aa8	blr	x8
0000000000662aac	cbz	w0, 0x662aec
0000000000662ab0	mov	x8, sp
0000000000662ab4	mov	x0, x24
0000000000662ab8	mov	x1, x23
0000000000662abc	mov	x2, x22
0000000000662ac0	mov	x3, x21
0000000000662ac4	mov	x5, x20
0000000000662ac8	bl	__ZNK19SNFGCarboxylicEster9GetLocantERK13SNNamedObjectPK17SNFunctionalGroupRKNSt3__16vectorIP24SNNamedObjectSubstituentNS6_9allocatorIS9_EEEERNS6_3mapIi8SNLocantNS6_4lessIiEENSA_INS6_4pairIKiSG_EEEEEEb
0000000000662acc	ldrsb	w8, [x19, #0x17]
0000000000662ad0	tbz	w8, #0x1f, 0x662adc
0000000000662ad4	ldr	x0, [x19]
0000000000662ad8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000662adc	ldr	q0, [sp]
0000000000662ae0	str	q0, [x19]
0000000000662ae4	ldr	x8, [sp, #0x10]
0000000000662ae8	str	x8, [x19, #0x10]
0000000000662aec	ldp	x29, x30, [sp, #0x50]
0000000000662af0	ldp	x20, x19, [sp, #0x40]
0000000000662af4	ldp	x22, x21, [sp, #0x30]
0000000000662af8	ldp	x24, x23, [sp, #0x20]
0000000000662afc	add	sp, sp, #0x60
0000000000662b00	ret
0000000000662b04	b	0x662b08
0000000000662b08	mov	x20, x0
0000000000662b0c	ldrsb	w8, [x19, #0x17]
0000000000662b10	tbz	w8, #0x1f, 0x662b1c
0000000000662b14	ldr	x0, [x19]
0000000000662b18	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000662b1c	mov	x0, x20
0000000000662b20	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

