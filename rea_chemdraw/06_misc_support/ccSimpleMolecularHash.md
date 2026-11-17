# 类反汇编规范：`ccSimpleMolecularHash`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccSimpleMolecularHash::ccSimpleMolecularHash(ccMolecule const&, ccSimpleMolecularHash::HashStrength, unsigned int, std::__1::vector<unsigned int, std::__1::allocator<unsigned int>> const*)` | 77 | Complex |
| `ccSimpleMolecularHash::ccSimpleMolecularHash(ccMolecule const&, ccSimpleMolecularHash::HashStrength, unsigned int, std::__1::vector<unsigned int, std::__1::allocator<unsigned int>> const*)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccSimpleMolecularHash::ccSimpleMolecularHash(ccMolecule const&, ccSimpleMolecularHash::HashStrength, unsigned int, std::__1::vector<unsigned int, std::__1::allocator<unsigned int>> const*)`

- **符号原名**：`__ZN21ccSimpleMolecularHashC2ERK10ccMoleculeNS_12HashStrengthEjPKNSt3__16vectorIjNS4_9allocatorIjEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
00000000000c4c4c	stp	x22, x21, [sp, #-0x30]!
00000000000c4c50	stp	x20, x19, [sp, #0x10]
00000000000c4c54	stp	x29, x30, [sp, #0x20]
00000000000c4c58	add	x29, sp, #0x20
00000000000c4c5c	mov	x21, x3
00000000000c4c60	mov	x20, x1
00000000000c4c64	mov	x19, x0
00000000000c4c68	str	x1, [x0]
00000000000c4c6c	stp	w3, w2, [x0, #0x8]
00000000000c4c70	str	wzr, [x0, #0x10]
00000000000c4c74	ldr	x8, [x1]
00000000000c4c78	ldr	x8, [x8, #0x130]
00000000000c4c7c	mov	x0, x1
00000000000c4c80	blr	x8
00000000000c4c84	cmp	w0, #0x1
00000000000c4c88	b.lt	0xc4d0c
00000000000c4c8c	mov	w22, #0x0
00000000000c4c90	ldr	x8, [x20]
00000000000c4c94	ldr	x8, [x8, #0x198]
00000000000c4c98	mov	x0, x20
00000000000c4c9c	mov	x1, x22
00000000000c4ca0	blr	x8
00000000000c4ca4	ldr	w8, [x0, #0x14]
00000000000c4ca8	cmp	w8, #0x1
00000000000c4cac	b.eq	0xc4cc8
00000000000c4cb0	ldr	w9, [x19, #0x10]
00000000000c4cb4	add	w9, w9, #0x1
00000000000c4cb8	str	w9, [x19, #0x10]
00000000000c4cbc	tbnz	w21, #0x0, 0xc4cc8
00000000000c4cc0	eor	w8, w9, w8, lsl #7
00000000000c4cc4	str	w8, [x19, #0x10]
00000000000c4cc8	tbnz	w21, #0x1, 0xc4cdc
00000000000c4ccc	ldr	w8, [x0, #0x30]
00000000000c4cd0	ldr	w9, [x19, #0x10]
00000000000c4cd4	orr	w8, w9, w8, lsl #15
00000000000c4cd8	str	w8, [x19, #0x10]
00000000000c4cdc	tbnz	w21, #0x3, 0xc4cf0
00000000000c4ce0	ldr	w8, [x0, #0x38]
00000000000c4ce4	ldr	w9, [x19, #0x10]
00000000000c4ce8	eor	w8, w9, w8, lsl #19
00000000000c4cec	str	w8, [x19, #0x10]
00000000000c4cf0	add	w22, w22, #0x1
00000000000c4cf4	ldr	x8, [x20]
00000000000c4cf8	ldr	x8, [x8, #0x130]
00000000000c4cfc	mov	x0, x20
00000000000c4d00	blr	x8
00000000000c4d04	cmp	w22, w0
00000000000c4d08	b.lt	0xc4c90
00000000000c4d0c	tbnz	w21, #0x9, 0xc4d6c
00000000000c4d10	ldr	x8, [x20]
00000000000c4d14	ldr	x8, [x8, #0x138]
00000000000c4d18	mov	x0, x20
00000000000c4d1c	blr	x8
00000000000c4d20	cmp	w0, #0x1
00000000000c4d24	b.lt	0xc4d6c
00000000000c4d28	mov	w21, #0x0
00000000000c4d2c	ldr	x8, [x20]
00000000000c4d30	ldr	x8, [x8, #0x1a8]
00000000000c4d34	mov	x0, x20
00000000000c4d38	mov	x1, x21
00000000000c4d3c	blr	x8
00000000000c4d40	ldr	w8, [x0, #0x1c]
00000000000c4d44	ldr	w9, [x19, #0x10]
00000000000c4d48	orr	w8, w9, w8, lsl #25
00000000000c4d4c	str	w8, [x19, #0x10]
00000000000c4d50	add	w21, w21, #0x1
00000000000c4d54	ldr	x8, [x20]
00000000000c4d58	ldr	x8, [x8, #0x138]
00000000000c4d5c	mov	x0, x20
00000000000c4d60	blr	x8
00000000000c4d64	cmp	w21, w0
00000000000c4d68	b.lt	0xc4d2c
00000000000c4d6c	mov	x0, x19
00000000000c4d70	ldp	x29, x30, [sp, #0x20]
00000000000c4d74	ldp	x20, x19, [sp, #0x10]
00000000000c4d78	ldp	x22, x21, [sp], #0x30
00000000000c4d7c	ret
```

