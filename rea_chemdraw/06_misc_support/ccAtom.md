# 类反汇编规范：`ccAtom`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：42

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccAtom::GetAtomNumberString() const` | 33 | Complex |
| `ccAtom::SetLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 51 | Complex |
| `ccAtom::GetLabel() const` | 33 | Complex |
| `ccAtom::GetLabel() const` | 33 | Complex |
| `ccAtom::SetLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 51 | Complex |
| `ccAtom::~ccAtom()` | 17 | Medium |
| `ccAtom::GetAtomNumberString() const` | 33 | Complex |
| `ccAtom::SetAtomNumberString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 51 | Complex |
| `ccAtom::ccAtom()` | 25 | Medium |
| `ccAtom::ccAtom()` | 1 | Trivial/Inline |
| `ccAtom::ccAtom(int, double, double, double)` | 33 | Complex |
| `ccAtom::ccAtom(int, double, double, double)` | 1 | Trivial/Inline |
| `ccAtom::ccAtom(ccAtom const&)` | 54 | Complex |
| `ccAtom::ccAtom(ccAtom const&)` | 1 | Trivial/Inline |
| `ccAtom::operator=(ccAtom const&)` | 51 | Complex |
| `ccAtom::IsVariableAtom() const` | 22 | Medium |
| `ccAtom::IsIndeterminateHFromAtomType() const` | 33 | Complex |
| `ccAtom::AsLinkNode() const` | 16 | Medium |
| `ccAtom::Delete()` | 5 | Medium |
| `ccAtom::IsSimple() const` | 22 | Medium |
| `ccAtom::IsSimpleHydrogen() const` | 6 | Medium |
| `ccAtom::ValidateAllTypes(ccValidationPacket&, int)` | 208 | Complex |
| `ccAtom::Validate(ccValidationPacket&, int)` | 103 | Complex |
| `ccAtom::GetAtomLabel() const` | 13 | Medium |
| `ccAtom::~ccAtom()` | 1 | Trivial/Inline |
| `ccAtom::~ccAtom()` | 5 | Medium |
| `ccAtom::ObjType() const` | 2 | Trivial/Inline |
| `ccAtom::Clone() const` | 18 | Medium |
| `ccAtom::IsQuery() const` | 2 | Trivial/Inline |
| `ccAtom::ShouldBeQueryAtomType() const` | 2 | Trivial/Inline |
| `ccAtom::IsSuperatom() const` | 2 | Trivial/Inline |
| `ccAtom::IsDelocNode() const` | 2 | Trivial/Inline |
| `ccAtom::IsVarAttach() const` | 2 | Trivial/Inline |
| `ccAtom::IsGeom3D() const` | 2 | Trivial/Inline |
| `ccAtom::IsDummy() const` | 2 | Trivial/Inline |
| `ccAtom::QueryCouldMatchH() const` | 4 | Trivial/Inline |
| `ccAtom::MightChangeExternalAtomNumbering() const` | 2 | Trivial/Inline |
| `ccAtom::MightChangeExternalBondNumbering() const` | 2 | Trivial/Inline |
| `ccAtom::OnChangeExternalAtomNumbering(std::__1::vector<int, std::__1::allocator<int>> const&)` | 2 | Trivial/Inline |
| `ccAtom::OnChangeExternalAtomNumbering(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)` | 2 | Trivial/Inline |
| `ccAtom::OnChangeExternalAtomNumbering(int, ccSet const&)` | 2 | Trivial/Inline |
| `ccAtom::OnChangeExternalBondNumbering(std::__1::vector<int, std::__1::allocator<int>> const&)` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccAtom::ValidateAllTypes(ccValidationPacket&, int)`

- **符号原名**：`__ZN6ccAtom16ValidateAllTypesER18ccValidationPacketi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：208 行

```asm
00000000006b0a6c	sub	sp, sp, #0x60
00000000006b0a70	stp	x24, x23, [sp, #0x20]
00000000006b0a74	stp	x22, x21, [sp, #0x30]
00000000006b0a78	stp	x20, x19, [sp, #0x40]
00000000006b0a7c	stp	x29, x30, [sp, #0x50]
00000000006b0a80	add	x29, sp, #0x50
00000000006b0a84	mov	x22, x2
00000000006b0a88	mov	x19, x1
00000000006b0a8c	mov	x20, x0
00000000006b0a90	ldr	x8, [x0]
00000000006b0a94	ldr	x8, [x8, #0x40]
00000000006b0a98	blr	x8
00000000006b0a9c	tbnz	w0, #0x0, 0x6b0af4
00000000006b0aa0	ldr	w8, [x20, #0x14]
00000000006b0aa4	cmp	w8, #0xe6
00000000006b0aa8	b.ne	0x6b0af4
00000000006b0aac	ldrb	w8, [x19, #0x10]
00000000006b0ab0	cbz	w8, 0x6b0ac8
00000000006b0ab4	mov	w8, #0x6
00000000006b0ab8	str	w8, [x20, #0x14]
00000000006b0abc	ldr	x8, [x19, #0x20]
00000000006b0ac0	mov	w9, #0x1
00000000006b0ac4	strb	w9, [x8]
00000000006b0ac8	mov	w0, #0x60
00000000006b0acc	bl	0x889298 ; symbol stub for: __Znwm
00000000006b0ad0	mov	x21, x0
00000000006b0ad4	str	x22, [sp]
00000000006b0ad8	adrp	x1, 652 ; 0x93c000
00000000006b0adc	add	x1, x1, #0x56a ; literal pool for: "(Program Error) Atom %d thought it was a delocalized region -- changed to carbon"
00000000006b0ae0	bl	__ZN5ccErrC1EPKcz
00000000006b0ae4	add	x0, x19, #0x18
00000000006b0ae8	mov	x1, x21
00000000006b0aec	bl	__Z6SetFREPP5ccErrS0_
00000000006b0af0	b	0x6b0cd4
00000000006b0af4	ldr	w23, [x20, #0x30]
00000000006b0af8	add	w8, w23, #0xfff
00000000006b0afc	mov	w9, #0x1ffd
00000000006b0b00	cmp	w8, w9
00000000006b0b04	b.lo	0x6b0b4c
00000000006b0b08	and	w8, w23, #0xfffffffe
00000000006b0b0c	cmp	w8, #0xffe
00000000006b0b10	b.eq	0x6b0b4c
00000000006b0b14	mov	w0, #0x60
00000000006b0b18	bl	0x889298 ; symbol stub for: __Znwm
00000000006b0b1c	mov	x21, x0
00000000006b0b20	stp	x22, x23, [sp]
00000000006b0b24	adrp	x1, 652 ; 0x93c000
00000000006b0b28	add	x1, x1, #0x5bb ; literal pool for: "Atom %d has illegal charge %d"
00000000006b0b2c	bl	__ZN5ccErrC1EPKcz
00000000006b0b30	add	x0, x19, #0x18
00000000006b0b34	mov	x1, x21
00000000006b0b38	bl	__Z6SetFREPP5ccErrS0_
00000000006b0b3c	ldrb	w8, [x19, #0x10]
00000000006b0b40	cbz	w8, 0x6b0ce0
00000000006b0b44	str	wzr, [x20, #0x30]
00000000006b0b48	b	0x6b0cc8
00000000006b0b4c	ldr	w23, [x20, #0x48]
00000000006b0b50	ubfx	w24, w23, #11, #3
00000000006b0b54	cmp	w24, #0x4
00000000006b0b58	b.hs	0x6b0c00
00000000006b0b5c	ldr	w8, [x20, #0x40]
00000000006b0b60	subs	w8, w8, #0x3
00000000006b0b64	b.lo	0x6b0b7c
00000000006b0b68	cmp	w8, #0x2
00000000006b0b6c	b.hs	0x6b0cfc
00000000006b0b70	ldr	w24, [x20, #0x44]
00000000006b0b74	cmp	w24, #0x0
00000000006b0b78	b.le	0x6b0d30
00000000006b0b7c	cmp	w23, #0x20, lsl #12
00000000006b0b80	b.hs	0x6b0c44
00000000006b0b84	ubfx	w23, w23, #2, #4
00000000006b0b88	cmp	w23, #0x5
00000000006b0b8c	b.hs	0x6b0c80
00000000006b0b90	mov	w8, #0x1
00000000006b0b94	cmn	w22, #0x1
00000000006b0b98	b.eq	0x6b0ce0
00000000006b0b9c	ldr	x0, [x19, #0x8]
00000000006b0ba0	cbz	x0, 0x6b0ce0
00000000006b0ba4	ldr	w21, [x20, #0x3c]
00000000006b0ba8	cbz	w21, 0x6b0d74
00000000006b0bac	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000006b0bb0	ldr	x8, [x0, #0x30]
00000000006b0bb4	ldr	w23, [x8, w22, sxtw #2]
00000000006b0bb8	cmp	w21, w23
00000000006b0bbc	b.gt	0x6b0d74
00000000006b0bc0	sub	w24, w21, #0x1
00000000006b0bc4	mov	w0, #0x60
00000000006b0bc8	bl	0x889298 ; symbol stub for: __Znwm
00000000006b0bcc	mov	x21, x0
00000000006b0bd0	stp	x23, x24, [sp, #0x8]
00000000006b0bd4	str	x22, [sp]
00000000006b0bd8	adrp	x1, 652 ; 0x93c000
00000000006b0bdc	add	x1, x1, #0x604 ; literal pool for: "Atom %d's bonding gives it a valence of at least %d, but its valence override is only %d"
00000000006b0be0	bl	__ZN5ccErrC1EPKcz
00000000006b0be4	ldrb	w8, [x19, #0x10]
00000000006b0be8	cbz	w8, 0x6b0d64
00000000006b0bec	add	x0, x19, #0x18
00000000006b0bf0	mov	x1, x21
00000000006b0bf4	bl	__Z6SetFREPP5ccErrS0_
00000000006b0bf8	str	wzr, [x20, #0x3c]
00000000006b0bfc	b	0x6b0cc8
00000000006b0c00	mov	w0, #0x60
00000000006b0c04	bl	0x889298 ; symbol stub for: __Znwm
00000000006b0c08	mov	x21, x0
00000000006b0c0c	adrp	x8, 652 ; 0x93c000
00000000006b0c10	add	x8, x8, #0x5d9 ; literal pool for: "Atom[X]"
00000000006b0c14	stp	x22, x24, [sp, #0x8]
00000000006b0c18	str	x8, [sp]
00000000006b0c1c	mov	w1, #0x82f
00000000006b0c20	bl	__ZN5ccErrC1Eiz
00000000006b0c24	add	x0, x19, #0x18
00000000006b0c28	mov	x1, x21
00000000006b0c2c	bl	__Z6SetFREPP5ccErrS0_
00000000006b0c30	ldrb	w8, [x19, #0x10]
00000000006b0c34	cbz	w8, 0x6b0ce0
00000000006b0c38	ldr	w8, [x20, #0x48]
00000000006b0c3c	and	w8, w8, #0xffffc7ff
00000000006b0c40	b	0x6b0cc4
00000000006b0c44	mov	w0, #0x60
00000000006b0c48	bl	0x889298 ; symbol stub for: __Znwm
00000000006b0c4c	mov	x21, x0
00000000006b0c50	stp	x22, x23, [sp]
00000000006b0c54	adrp	x1, 652 ; 0x93c000
00000000006b0c58	add	x1, x1, #0x5e1 ; literal pool for: "Atom %d has unknown flags %ld"
00000000006b0c5c	bl	__ZN5ccErrC1EPKcz
00000000006b0c60	add	x0, x19, #0x18
00000000006b0c64	mov	x1, x21
00000000006b0c68	bl	__Z6SetFREPP5ccErrS0_
00000000006b0c6c	ldrb	w8, [x19, #0x10]
00000000006b0c70	cbz	w8, 0x6b0ce0
00000000006b0c74	ldr	w8, [x20, #0x48]
00000000006b0c78	and	w8, w8, #0x1ffff
00000000006b0c7c	b	0x6b0cc4
00000000006b0c80	mov	w0, #0x60
00000000006b0c84	bl	0x889298 ; symbol stub for: __Znwm
00000000006b0c88	mov	x21, x0
00000000006b0c8c	adrp	x8, 652 ; 0x93c000
00000000006b0c90	add	x8, x8, #0x5ff ; literal pool for: "Atom"
00000000006b0c94	stp	x22, x23, [sp, #0x8]
00000000006b0c98	str	x8, [sp]
00000000006b0c9c	mov	w1, #0x82f
00000000006b0ca0	bl	__ZN5ccErrC1Eiz
00000000006b0ca4	add	x0, x19, #0x18
00000000006b0ca8	mov	x1, x21
00000000006b0cac	bl	__Z6SetFREPP5ccErrS0_
00000000006b0cb0	ldrb	w8, [x19, #0x10]
00000000006b0cb4	cbz	w8, 0x6b0ce0
00000000006b0cb8	ldr	w8, [x20, #0x48]
00000000006b0cbc	and	w8, w8, #0xffffffc3
00000000006b0cc0	orr	w8, w8, #0x10
00000000006b0cc4	str	w8, [x20, #0x48]
00000000006b0cc8	ldr	x8, [x19, #0x20]
00000000006b0ccc	mov	w9, #0x1
00000000006b0cd0	strb	w9, [x8]
00000000006b0cd4	ldrb	w8, [x19, #0x10]
00000000006b0cd8	cmp	w8, #0x0
00000000006b0cdc	cset	w8, ne
00000000006b0ce0	mov	x0, x8
00000000006b0ce4	ldp	x29, x30, [sp, #0x50]
00000000006b0ce8	ldp	x20, x19, [sp, #0x40]
00000000006b0cec	ldp	x22, x21, [sp, #0x30]
00000000006b0cf0	ldp	x24, x23, [sp, #0x20]
00000000006b0cf4	add	sp, sp, #0x60
00000000006b0cf8	ret
00000000006b0cfc	mov	w0, #0x60
00000000006b0d00	bl	0x889298 ; symbol stub for: __Znwm
00000000006b0d04	mov	x21, x0
00000000006b0d08	str	x22, [sp]
00000000006b0d0c	mov	w1, #0x834
00000000006b0d10	bl	__ZN5ccErrC1Eiz
00000000006b0d14	add	x0, x19, #0x18
00000000006b0d18	mov	x1, x21
00000000006b0d1c	bl	__Z6SetFREPP5ccErrS0_
00000000006b0d20	ldrb	w8, [x19, #0x10]
00000000006b0d24	cbz	w8, 0x6b0ce0
00000000006b0d28	str	wzr, [x20, #0x40]
00000000006b0d2c	b	0x6b0cc8
00000000006b0d30	mov	w0, #0x60
00000000006b0d34	bl	0x889298 ; symbol stub for: __Znwm
00000000006b0d38	mov	x21, x0
00000000006b0d3c	stp	x22, x24, [sp]
00000000006b0d40	mov	w1, #0x834
00000000006b0d44	bl	__ZN5ccErrC1Eiz
00000000006b0d48	add	x0, x19, #0x18
00000000006b0d4c	mov	x1, x21
00000000006b0d50	bl	__Z6SetFREPP5ccErrS0_
00000000006b0d54	ldrb	w8, [x19, #0x10]
00000000006b0d58	cbz	w8, 0x6b0ce0
00000000006b0d5c	str	wzr, [x20, #0x44]
00000000006b0d60	b	0x6b0cc8
00000000006b0d64	mov	x0, x21
00000000006b0d68	mov	w1, #0x10
00000000006b0d6c	mov	w2, #0x0
00000000006b0d70	bl	__Z15ccShowAndDeleteP5ccErrj10ccFlowType
00000000006b0d74	mov	w8, #0x1
00000000006b0d78	b	0x6b0ce0
00000000006b0d7c	b	0x6b0d98
00000000006b0d80	b	0x6b0d98
00000000006b0d84	b	0x6b0d98
00000000006b0d88	b	0x6b0d98
00000000006b0d8c	b	0x6b0d98
00000000006b0d90	b	0x6b0d98
00000000006b0d94	b	0x6b0d98
00000000006b0d98	mov	x19, x0
00000000006b0d9c	mov	x0, x21
00000000006b0da0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b0da4	mov	x0, x19
00000000006b0da8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAtom::Validate(ccValidationPacket&, int)`

- **符号原名**：`__ZN6ccAtom8ValidateER18ccValidationPacketi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：103 行

```asm
00000000006b0e1c	sub	sp, sp, #0x50
00000000006b0e20	stp	x22, x21, [sp, #0x20]
00000000006b0e24	stp	x20, x19, [sp, #0x30]
00000000006b0e28	stp	x29, x30, [sp, #0x40]
00000000006b0e2c	add	x29, sp, #0x40
00000000006b0e30	mov	x21, x2
00000000006b0e34	mov	x19, x1
00000000006b0e38	mov	x22, x0
00000000006b0e3c	ldr	x8, [x0]
00000000006b0e40	ldr	x8, [x8, #0xa0]
00000000006b0e44	blr	x8
00000000006b0e48	mov	x20, x19
00000000006b0e4c	ldr	x8, [x20, #0x18]!
00000000006b0e50	cbnz	x8, 0x6b0f8c
00000000006b0e54	ldr	w8, [x22, #0x14]
00000000006b0e58	cmp	w8, #0xf0
00000000006b0e5c	b.eq	0x6b0eec
00000000006b0e60	cmp	w8, #0xdd
00000000006b0e64	b.ne	0x6b0f88
00000000006b0e68	ldrb	w8, [x19, #0x10]
00000000006b0e6c	cbz	w8, 0x6b0ec0
00000000006b0e70	cmn	w21, #0x1
00000000006b0e74	b.eq	0x6b0ec0
00000000006b0e78	ldr	x0, [x19, #0x8]
00000000006b0e7c	cbz	x0, 0x6b0ec0
00000000006b0e80	mov	x1, x21
00000000006b0e84	bl	__ZN10ccMolecule18ConvertToQueryAtomEi
00000000006b0e88	ldr	x8, [x0]
00000000006b0e8c	ldr	x8, [x8, #0x68]
00000000006b0e90	mov	x1, x19
00000000006b0e94	mov	x2, x21
00000000006b0e98	blr	x8
00000000006b0e9c	ldr	x0, [x19, #0x18]
00000000006b0ea0	cbz	x0, 0x6b0eb0
00000000006b0ea4	ldr	x8, [x0]
00000000006b0ea8	ldr	x8, [x8, #0x8]
00000000006b0eac	blr	x8
00000000006b0eb0	str	xzr, [x19, #0x18]
00000000006b0eb4	ldr	x8, [x19, #0x20]
00000000006b0eb8	mov	w9, #0x1
00000000006b0ebc	strb	w9, [x8]
00000000006b0ec0	mov	w0, #0x60
00000000006b0ec4	bl	0x889298 ; symbol stub for: __Znwm
00000000006b0ec8	mov	x22, x0
00000000006b0ecc	mov	w9, #0xdd
00000000006b0ed0	adrp	x8, 652 ; 0x93c000
00000000006b0ed4	add	x8, x8, #0x65d ; literal pool for: "query"
00000000006b0ed8	stp	x8, x9, [sp, #0x8]
00000000006b0edc	str	x21, [sp]
00000000006b0ee0	mov	w1, #0x80c
00000000006b0ee4	bl	__ZN5ccErrC1Eiz
00000000006b0ee8	b	0x6b0f68
00000000006b0eec	ldrb	w8, [x19, #0x10]
00000000006b0ef0	cbz	w8, 0x6b0f40
00000000006b0ef4	cmn	w21, #0x1
00000000006b0ef8	b.eq	0x6b0f40
00000000006b0efc	ldr	x0, [x19, #0x8]
00000000006b0f00	cbz	x0, 0x6b0f40
00000000006b0f04	ldr	x8, [x0]
00000000006b0f08	ldr	x8, [x8, #0x190]
00000000006b0f0c	mov	x1, x21
00000000006b0f10	blr	x8
00000000006b0f14	mov	w8, #0xe5
00000000006b0f18	str	w8, [x0, #0x14]
00000000006b0f1c	ldr	x0, [x20]
00000000006b0f20	cbz	x0, 0x6b0f30
00000000006b0f24	ldr	x8, [x0]
00000000006b0f28	ldr	x8, [x8, #0x8]
00000000006b0f2c	blr	x8
00000000006b0f30	str	xzr, [x19, #0x18]
00000000006b0f34	ldr	x8, [x19, #0x20]
00000000006b0f38	mov	w9, #0x1
00000000006b0f3c	strb	w9, [x8]
00000000006b0f40	mov	w0, #0x60
00000000006b0f44	bl	0x889298 ; symbol stub for: __Znwm
00000000006b0f48	mov	x22, x0
00000000006b0f4c	mov	w8, #0xf0
00000000006b0f50	adrp	x9, 652 ; 0x93c000
00000000006b0f54	add	x9, x9, #0x663 ; literal pool for: "unexpected"
00000000006b0f58	stp	x9, x8, [sp, #0x8]
00000000006b0f5c	str	x21, [sp]
00000000006b0f60	mov	w1, #0x80c
00000000006b0f64	bl	__ZN5ccErrC1Eiz
00000000006b0f68	mov	x0, x20
00000000006b0f6c	mov	x1, x22
00000000006b0f70	bl	__Z6SetFREPP5ccErrS0_
00000000006b0f74	ldr	x8, [x19, #0x20]
00000000006b0f78	ldrb	w8, [x8]
00000000006b0f7c	cmp	w8, #0x0
00000000006b0f80	cset	w0, ne
00000000006b0f84	b	0x6b0f8c
00000000006b0f88	mov	w0, #0x1
00000000006b0f8c	ldp	x29, x30, [sp, #0x40]
00000000006b0f90	ldp	x20, x19, [sp, #0x30]
00000000006b0f94	ldp	x22, x21, [sp, #0x20]
00000000006b0f98	add	sp, sp, #0x50
00000000006b0f9c	ret
00000000006b0fa0	b	0x6b0fa4
00000000006b0fa4	mov	x19, x0
00000000006b0fa8	mov	x0, x22
00000000006b0fac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b0fb0	mov	x0, x19
00000000006b0fb4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAtom::ccAtom(ccAtom const&)`

- **符号原名**：`__ZN6ccAtomC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
00000000006af03c	stp	x20, x19, [sp, #-0x20]!
00000000006af040	stp	x29, x30, [sp, #0x10]
00000000006af044	add	x29, sp, #0x10
00000000006af048	mov	x20, x1
00000000006af04c	mov	x19, x0
00000000006af050	bl	__ZN8ccObjectC2ERKS_
00000000006af054	adrp	x8, 806 ; 0x9d5000
00000000006af058	add	x8, x8, #0x548
00000000006af05c	str	x8, [x0]
00000000006af060	ldr	w8, [x20, #0x14]
00000000006af064	str	w8, [x0, #0x14]
00000000006af068	ldur	q0, [x20, #0x18]
00000000006af06c	stur	q0, [x0, #0x18]
00000000006af070	ldr	d0, [x20, #0x28]
00000000006af074	str	d0, [x0, #0x28]
00000000006af078	ldr	q0, [x20, #0x30]
00000000006af07c	str	q0, [x0, #0x30]
00000000006af080	ldr	d0, [x20, #0x40]
00000000006af084	str	d0, [x0, #0x40]
00000000006af088	add	x0, x0, #0x48
00000000006af08c	add	x1, x20, #0x48
00000000006af090	bl	__ZN11ccAtomFlagsC1ERKS_
00000000006af094	stp	xzr, xzr, [x19, #0x50]
00000000006af098	ldr	x1, [x20, #0x50]
00000000006af09c	cbz	x1, 0x6af0c4
00000000006af0a0	ldrsb	w8, [x1, #0x17]
00000000006af0a4	tbnz	w8, #0x1f, 0x6af0b4
00000000006af0a8	and	x8, x8, #0xff
00000000006af0ac	cbnz	x8, 0x6af0bc
00000000006af0b0	b	0x6af0c4
00000000006af0b4	ldr	x8, [x1, #0x8]
00000000006af0b8	cbz	x8, 0x6af0c4
00000000006af0bc	mov	x0, x19
00000000006af0c0	bl	__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006af0c4	ldr	x1, [x20, #0x58]
00000000006af0c8	cbz	x1, 0x6af0f0
00000000006af0cc	ldrsb	w8, [x1, #0x17]
00000000006af0d0	tbnz	w8, #0x1f, 0x6af0e0
00000000006af0d4	and	x8, x8, #0xff
00000000006af0d8	cbnz	x8, 0x6af0e8
00000000006af0dc	b	0x6af0f0
00000000006af0e0	ldr	x8, [x1, #0x8]
00000000006af0e4	cbz	x8, 0x6af0f0
00000000006af0e8	mov	x0, x19
00000000006af0ec	bl	__ZN6ccAtom19SetAtomNumberStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006af0f0	mov	x0, x19
00000000006af0f4	ldp	x29, x30, [sp, #0x10]
00000000006af0f8	ldp	x20, x19, [sp], #0x20
00000000006af0fc	ret
00000000006af100	mov	x20, x0
00000000006af104	mov	x0, x19
00000000006af108	bl	__ZN8ccObjectD2Ev
00000000006af10c	mov	x0, x20
00000000006af110	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAtom::SetLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
00000000003ed1a8	stp	x24, x23, [sp, #-0x40]!
00000000003ed1ac	stp	x22, x21, [sp, #0x10]
00000000003ed1b0	stp	x20, x19, [sp, #0x20]
00000000003ed1b4	stp	x29, x30, [sp, #0x30]
00000000003ed1b8	add	x29, sp, #0x30
00000000003ed1bc	ldrb	w8, [x1, #0x17]
00000000003ed1c0	sxtb	w23, w8
00000000003ed1c4	ldr	x21, [x1, #0x8]
00000000003ed1c8	cmp	w23, #0x0
00000000003ed1cc	csel	x8, x21, x8, lt
00000000003ed1d0	add	x19, x0, #0x50
00000000003ed1d4	cbz	x8, 0x3ed1fc
00000000003ed1d8	mov	x20, x1
00000000003ed1dc	ldr	x0, [x19]
00000000003ed1e0	cbz	x0, 0x3ed214
00000000003ed1e4	mov	x1, x20
00000000003ed1e8	ldp	x29, x30, [sp, #0x30]
00000000003ed1ec	ldp	x20, x19, [sp, #0x20]
00000000003ed1f0	ldp	x22, x21, [sp, #0x10]
00000000003ed1f4	ldp	x24, x23, [sp], #0x40
00000000003ed1f8	b	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003ed1fc	mov	x0, x19
00000000003ed200	ldp	x29, x30, [sp, #0x30]
00000000003ed204	ldp	x20, x19, [sp, #0x20]
00000000003ed208	ldp	x22, x21, [sp, #0x10]
00000000003ed20c	ldp	x24, x23, [sp], #0x40
00000000003ed210	b	__Z13DeleteAndNullINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvRPT_
00000000003ed214	mov	w0, #0x18
00000000003ed218	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ed21c	mov	x22, x0
00000000003ed220	tbnz	w23, #0x1f, 0x3ed238
00000000003ed224	ldr	q0, [x20]
00000000003ed228	str	q0, [x22]
00000000003ed22c	ldr	x8, [x20, #0x10]
00000000003ed230	str	x8, [x22, #0x10]
00000000003ed234	b	0x3ed248
00000000003ed238	ldr	x1, [x20]
00000000003ed23c	mov	x0, x22
00000000003ed240	mov	x2, x21
00000000003ed244	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003ed248	str	x22, [x19]
00000000003ed24c	ldp	x29, x30, [sp, #0x30]
00000000003ed250	ldp	x20, x19, [sp, #0x20]
00000000003ed254	ldp	x22, x21, [sp, #0x10]
00000000003ed258	ldp	x24, x23, [sp], #0x40
00000000003ed25c	ret
00000000003ed260	mov	x19, x0
00000000003ed264	mov	x0, x22
00000000003ed268	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ed26c	mov	x0, x19
00000000003ed270	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ccAtom::SetLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
000000000006a6ec	stp	x24, x23, [sp, #-0x40]!
000000000006a6f0	stp	x22, x21, [sp, #0x10]
000000000006a6f4	stp	x20, x19, [sp, #0x20]
000000000006a6f8	stp	x29, x30, [sp, #0x30]
000000000006a6fc	add	x29, sp, #0x30
000000000006a700	ldrb	w8, [x1, #0x17]
000000000006a704	sxtb	w23, w8
000000000006a708	ldr	x21, [x1, #0x8]
000000000006a70c	cmp	w23, #0x0
000000000006a710	csel	x8, x21, x8, lt
000000000006a714	add	x19, x0, #0x50
000000000006a718	cbz	x8, 0x6a740
000000000006a71c	mov	x20, x1
000000000006a720	ldr	x0, [x19]
000000000006a724	cbz	x0, 0x6a758
000000000006a728	mov	x1, x20
000000000006a72c	ldp	x29, x30, [sp, #0x30]
000000000006a730	ldp	x20, x19, [sp, #0x20]
000000000006a734	ldp	x22, x21, [sp, #0x10]
000000000006a738	ldp	x24, x23, [sp], #0x40
000000000006a73c	b	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000006a740	mov	x0, x19
000000000006a744	ldp	x29, x30, [sp, #0x30]
000000000006a748	ldp	x20, x19, [sp, #0x20]
000000000006a74c	ldp	x22, x21, [sp, #0x10]
000000000006a750	ldp	x24, x23, [sp], #0x40
000000000006a754	b	__Z13DeleteAndNullINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvRPT_
000000000006a758	mov	w0, #0x18
000000000006a75c	bl	0x889298 ; symbol stub for: __Znwm
000000000006a760	mov	x22, x0
000000000006a764	tbnz	w23, #0x1f, 0x6a77c
000000000006a768	ldr	q0, [x20]
000000000006a76c	str	q0, [x22]
000000000006a770	ldr	x8, [x20, #0x10]
000000000006a774	str	x8, [x22, #0x10]
000000000006a778	b	0x6a78c
000000000006a77c	ldr	x1, [x20]
000000000006a780	mov	x0, x22
000000000006a784	mov	x2, x21
000000000006a788	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000006a78c	str	x22, [x19]
000000000006a790	ldp	x29, x30, [sp, #0x30]
000000000006a794	ldp	x20, x19, [sp, #0x20]
000000000006a798	ldp	x22, x21, [sp, #0x10]
000000000006a79c	ldp	x24, x23, [sp], #0x40
000000000006a7a0	ret
000000000006a7a4	mov	x19, x0
000000000006a7a8	mov	x0, x22
000000000006a7ac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006a7b0	mov	x0, x19
000000000006a7b4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAtom::SetAtomNumberString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN6ccAtom19SetAtomNumberStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
00000000001b09dc	stp	x24, x23, [sp, #-0x40]!
00000000001b09e0	stp	x22, x21, [sp, #0x10]
00000000001b09e4	stp	x20, x19, [sp, #0x20]
00000000001b09e8	stp	x29, x30, [sp, #0x30]
00000000001b09ec	add	x29, sp, #0x30
00000000001b09f0	ldrb	w8, [x1, #0x17]
00000000001b09f4	sxtb	w23, w8
00000000001b09f8	ldr	x21, [x1, #0x8]
00000000001b09fc	cmp	w23, #0x0
00000000001b0a00	csel	x8, x21, x8, lt
00000000001b0a04	add	x19, x0, #0x58
00000000001b0a08	cbz	x8, 0x1b0a30
00000000001b0a0c	mov	x20, x1
00000000001b0a10	ldr	x0, [x19]
00000000001b0a14	cbz	x0, 0x1b0a48
00000000001b0a18	mov	x1, x20
00000000001b0a1c	ldp	x29, x30, [sp, #0x30]
00000000001b0a20	ldp	x20, x19, [sp, #0x20]
00000000001b0a24	ldp	x22, x21, [sp, #0x10]
00000000001b0a28	ldp	x24, x23, [sp], #0x40
00000000001b0a2c	b	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001b0a30	mov	x0, x19
00000000001b0a34	ldp	x29, x30, [sp, #0x30]
00000000001b0a38	ldp	x20, x19, [sp, #0x20]
00000000001b0a3c	ldp	x22, x21, [sp, #0x10]
00000000001b0a40	ldp	x24, x23, [sp], #0x40
00000000001b0a44	b	__Z13DeleteAndNullINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvRPT_
00000000001b0a48	mov	w0, #0x18
00000000001b0a4c	bl	0x889298 ; symbol stub for: __Znwm
00000000001b0a50	mov	x22, x0
00000000001b0a54	tbnz	w23, #0x1f, 0x1b0a6c
00000000001b0a58	ldr	q0, [x20]
00000000001b0a5c	str	q0, [x22]
00000000001b0a60	ldr	x8, [x20, #0x10]
00000000001b0a64	str	x8, [x22, #0x10]
00000000001b0a68	b	0x1b0a7c
00000000001b0a6c	ldr	x1, [x20]
00000000001b0a70	mov	x0, x22
00000000001b0a74	mov	x2, x21
00000000001b0a78	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001b0a7c	str	x22, [x19]
00000000001b0a80	ldp	x29, x30, [sp, #0x30]
00000000001b0a84	ldp	x20, x19, [sp, #0x20]
00000000001b0a88	ldp	x22, x21, [sp, #0x10]
00000000001b0a8c	ldp	x24, x23, [sp], #0x40
00000000001b0a90	ret
00000000001b0a94	mov	x19, x0
00000000001b0a98	mov	x0, x22
00000000001b0a9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001b0aa0	mov	x0, x19
00000000001b0aa4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAtom::operator=(ccAtom const&)`

- **符号原名**：`__ZN6ccAtomaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
00000000006af118	stp	x20, x19, [sp, #-0x20]!
00000000006af11c	stp	x29, x30, [sp, #0x10]
00000000006af120	add	x29, sp, #0x10
00000000006af124	mov	x19, x0
00000000006af128	cmp	x1, x0
00000000006af12c	b.eq	0x6af1bc
00000000006af130	mov	x20, x1
00000000006af134	mov	x0, x19
00000000006af138	bl	__ZN8ccObjectaSERKS_
00000000006af13c	ldr	w8, [x20, #0x14]
00000000006af140	str	w8, [x19, #0x14]
00000000006af144	ldur	q0, [x20, #0x18]
00000000006af148	stur	q0, [x19, #0x18]
00000000006af14c	ldr	d0, [x20, #0x28]
00000000006af150	str	d0, [x19, #0x28]
00000000006af154	ldr	q0, [x20, #0x30]
00000000006af158	str	q0, [x19, #0x30]
00000000006af15c	ldr	d0, [x20, #0x40]
00000000006af160	str	d0, [x19, #0x40]
00000000006af164	ldr	w8, [x20, #0x48]
00000000006af168	str	w8, [x19, #0x48]
00000000006af16c	add	x0, x19, #0x50
00000000006af170	bl	__Z13DeleteAndNullINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvRPT_
00000000006af174	ldr	x1, [x20, #0x50]
00000000006af178	cbz	x1, 0x6af194
00000000006af17c	ldrsb	w8, [x1, #0x17]
00000000006af180	tbnz	w8, #0x1f, 0x6af1cc
00000000006af184	and	x8, x8, #0xff
00000000006af188	cbz	x8, 0x6af194
00000000006af18c	mov	x0, x19
00000000006af190	bl	__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006af194	add	x0, x19, #0x58
00000000006af198	bl	__Z13DeleteAndNullINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvRPT_
00000000006af19c	ldr	x1, [x20, #0x58]
00000000006af1a0	cbz	x1, 0x6af1bc
00000000006af1a4	ldrsb	w8, [x1, #0x17]
00000000006af1a8	tbnz	w8, #0x1f, 0x6af1d8
00000000006af1ac	and	x8, x8, #0xff
00000000006af1b0	cbz	x8, 0x6af1bc
00000000006af1b4	mov	x0, x19
00000000006af1b8	bl	__ZN6ccAtom19SetAtomNumberStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006af1bc	mov	x0, x19
00000000006af1c0	ldp	x29, x30, [sp, #0x10]
00000000006af1c4	ldp	x20, x19, [sp], #0x20
00000000006af1c8	ret
00000000006af1cc	ldr	x8, [x1, #0x8]
00000000006af1d0	cbnz	x8, 0x6af18c
00000000006af1d4	b	0x6af194
00000000006af1d8	ldr	x8, [x1, #0x8]
00000000006af1dc	cbnz	x8, 0x6af1b4
00000000006af1e0	b	0x6af1bc
```

### `ccAtom::GetAtomNumberString() const`

- **符号原名**：`__ZNK6ccAtom19GetAtomNumberStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
0000000000139ed8	stp	x20, x19, [sp, #-0x20]!
0000000000139edc	stp	x29, x30, [sp, #0x10]
0000000000139ee0	add	x29, sp, #0x10
0000000000139ee4	ldr	x0, [x0, #0x58]
0000000000139ee8	cbnz	x0, 0x139f04
0000000000139eec	adrp	x8, 1343 ; 0x678000
0000000000139ef0	ldr	x8, [x8, #0xb48] ; literal pool symbol address: __ZGVZNK6ccAtom19GetAtomNumberStringEvE16emptyAtNumString
0000000000139ef4	ldaprb	w8, [x8]
0000000000139ef8	tbz	w8, #0x0, 0x139f10
0000000000139efc	adrp	x0, 1345 ; 0x67a000
0000000000139f00	ldr	x0, [x0, #0xc60] ; literal pool symbol address: __ZZNK6ccAtom19GetAtomNumberStringEvE16emptyAtNumString
0000000000139f04	ldp	x29, x30, [sp, #0x10]
0000000000139f08	ldp	x20, x19, [sp], #0x20
0000000000139f0c	ret
0000000000139f10	adrp	x0, 1343 ; 0x678000
0000000000139f14	ldr	x0, [x0, #0xb48] ; literal pool symbol address: __ZGVZNK6ccAtom19GetAtomNumberStringEvE16emptyAtNumString
0000000000139f18	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
0000000000139f1c	adrp	x19, 1345 ; 0x67a000
0000000000139f20	ldr	x19, [x19, #0xc60] ; literal pool symbol address: __ZZNK6ccAtom19GetAtomNumberStringEvE16emptyAtNumString
0000000000139f24	cbz	w0, 0x139f54
0000000000139f28	stp	xzr, xzr, [x19]
0000000000139f2c	str	xzr, [x19, #0x10]
0000000000139f30	adrp	x0, 1345 ; 0x67a000
0000000000139f34	ldr	x0, [x0, #0x3c0] ; literal pool symbol address: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000139f38	adrp	x2, -313 ; 0x0
0000000000139f3c	add	x2, x2, #0x0
0000000000139f40	mov	x1, x19
0000000000139f44	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
0000000000139f48	adrp	x0, 1343 ; 0x678000
0000000000139f4c	ldr	x0, [x0, #0xb48] ; literal pool symbol address: __ZGVZNK6ccAtom19GetAtomNumberStringEvE16emptyAtNumString
0000000000139f50	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
0000000000139f54	mov	x0, x19
0000000000139f58	b	0x139f04
```

### `ccAtom::GetLabel() const`

- **符号原名**：`__ZNK6ccAtom8GetLabelEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
00000000003ed834	stp	x20, x19, [sp, #-0x20]!
00000000003ed838	stp	x29, x30, [sp, #0x10]
00000000003ed83c	add	x29, sp, #0x10
00000000003ed840	ldr	x0, [x0, #0x50]
00000000003ed844	cbnz	x0, 0x3ed860
00000000003ed848	adrp	x8, 651 ; 0x678000
00000000003ed84c	ldr	x8, [x8, #0xb50] ; literal pool symbol address: __ZGVZNK6ccAtom8GetLabelEvE10emptyLabel
00000000003ed850	ldaprb	w8, [x8]
00000000003ed854	tbz	w8, #0x0, 0x3ed86c
00000000003ed858	adrp	x0, 653 ; 0x67a000
00000000003ed85c	ldr	x0, [x0, #0xc68] ; literal pool symbol address: __ZZNK6ccAtom8GetLabelEvE10emptyLabel
00000000003ed860	ldp	x29, x30, [sp, #0x10]
00000000003ed864	ldp	x20, x19, [sp], #0x20
00000000003ed868	ret
00000000003ed86c	adrp	x0, 651 ; 0x678000
00000000003ed870	ldr	x0, [x0, #0xb50] ; literal pool symbol address: __ZGVZNK6ccAtom8GetLabelEvE10emptyLabel
00000000003ed874	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
00000000003ed878	adrp	x19, 653 ; 0x67a000
00000000003ed87c	ldr	x19, [x19, #0xc68] ; literal pool symbol address: __ZZNK6ccAtom8GetLabelEvE10emptyLabel
00000000003ed880	cbz	w0, 0x3ed8b0
00000000003ed884	stp	xzr, xzr, [x19]
00000000003ed888	str	xzr, [x19, #0x10]
00000000003ed88c	adrp	x0, 653 ; 0x67a000
00000000003ed890	ldr	x0, [x0, #0x3c0] ; literal pool symbol address: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000003ed894	adrp	x2, -1005 ; 0x0
00000000003ed898	add	x2, x2, #0x0
00000000003ed89c	mov	x1, x19
00000000003ed8a0	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
00000000003ed8a4	adrp	x0, 651 ; 0x678000
00000000003ed8a8	ldr	x0, [x0, #0xb50] ; literal pool symbol address: __ZGVZNK6ccAtom8GetLabelEvE10emptyLabel
00000000003ed8ac	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
00000000003ed8b0	mov	x0, x19
00000000003ed8b4	b	0x3ed860
```

### `ccAtom::GetLabel() const`

- **符号原名**：`__ZNK6ccAtom8GetLabelEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000000189b8	stp	x20, x19, [sp, #-0x20]!
00000000000189bc	stp	x29, x30, [sp, #0x10]
00000000000189c0	add	x29, sp, #0x10
00000000000189c4	ldr	x0, [x0, #0x50]
00000000000189c8	cbnz	x0, 0x189e4
00000000000189cc	adrp	x8, 2444 ; 0x9a4000
00000000000189d0	ldr	x8, [x8, #0x1b0] ; literal pool symbol address: __ZGVZNK6ccAtom8GetLabelEvE10emptyLabel
00000000000189d4	ldaprb	w8, [x8]
00000000000189d8	tbz	w8, #0x0, 0x189f0
00000000000189dc	adrp	x0, 2444 ; 0x9a4000
00000000000189e0	ldr	x0, [x0, #0xb20] ; literal pool symbol address: __ZZNK6ccAtom8GetLabelEvE10emptyLabel
00000000000189e4	ldp	x29, x30, [sp, #0x10]
00000000000189e8	ldp	x20, x19, [sp], #0x20
00000000000189ec	ret
00000000000189f0	adrp	x0, 2444 ; 0x9a4000
00000000000189f4	ldr	x0, [x0, #0x1b0] ; literal pool symbol address: __ZGVZNK6ccAtom8GetLabelEvE10emptyLabel
00000000000189f8	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000000189fc	adrp	x19, 2444 ; 0x9a4000
0000000000018a00	ldr	x19, [x19, #0xb20] ; literal pool symbol address: __ZZNK6ccAtom8GetLabelEvE10emptyLabel
0000000000018a04	cbz	w0, 0x18a34
0000000000018a08	stp	xzr, xzr, [x19]
0000000000018a0c	str	xzr, [x19, #0x10]
0000000000018a10	adrp	x0, 2444 ; 0x9a4000
0000000000018a14	ldr	x0, [x0, #0x540] ; literal pool symbol address: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000018a18	adrp	x2, -24 ; 0x0
0000000000018a1c	add	x2, x2, #0x0
0000000000018a20	mov	x1, x19
0000000000018a24	bl	0x8892bc ; symbol stub for: ___cxa_atexit
0000000000018a28	adrp	x0, 2444 ; 0x9a4000
0000000000018a2c	ldr	x0, [x0, #0x1b0] ; literal pool symbol address: __ZGVZNK6ccAtom8GetLabelEvE10emptyLabel
0000000000018a30	bl	0x88931c ; symbol stub for: ___cxa_guard_release
0000000000018a34	mov	x0, x19
0000000000018a38	b	0x189e4
```

### `ccAtom::GetAtomNumberString() const`

- **符号原名**：`__ZNK6ccAtom19GetAtomNumberStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000001b0958	stp	x20, x19, [sp, #-0x20]!
00000000001b095c	stp	x29, x30, [sp, #0x10]
00000000001b0960	add	x29, sp, #0x10
00000000001b0964	ldr	x0, [x0, #0x58]
00000000001b0968	cbnz	x0, 0x1b0984
00000000001b096c	adrp	x8, 2036 ; 0x9a4000
00000000001b0970	ldr	x8, [x8, #0x1a8] ; literal pool symbol address: __ZGVZNK6ccAtom19GetAtomNumberStringEvE16emptyAtNumString
00000000001b0974	ldaprb	w8, [x8]
00000000001b0978	tbz	w8, #0x0, 0x1b0990
00000000001b097c	adrp	x0, 2036 ; 0x9a4000
00000000001b0980	ldr	x0, [x0, #0xb18] ; literal pool symbol address: __ZZNK6ccAtom19GetAtomNumberStringEvE16emptyAtNumString
00000000001b0984	ldp	x29, x30, [sp, #0x10]
00000000001b0988	ldp	x20, x19, [sp], #0x20
00000000001b098c	ret
00000000001b0990	adrp	x0, 2036 ; 0x9a4000
00000000001b0994	ldr	x0, [x0, #0x1a8] ; literal pool symbol address: __ZGVZNK6ccAtom19GetAtomNumberStringEvE16emptyAtNumString
00000000001b0998	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000001b099c	adrp	x19, 2036 ; 0x9a4000
00000000001b09a0	ldr	x19, [x19, #0xb18] ; literal pool symbol address: __ZZNK6ccAtom19GetAtomNumberStringEvE16emptyAtNumString
00000000001b09a4	cbz	w0, 0x1b09d4
00000000001b09a8	stp	xzr, xzr, [x19]
00000000001b09ac	str	xzr, [x19, #0x10]
00000000001b09b0	adrp	x0, 2036 ; 0x9a4000
00000000001b09b4	ldr	x0, [x0, #0x540] ; literal pool symbol address: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000001b09b8	adrp	x2, -432 ; 0x0
00000000001b09bc	add	x2, x2, #0x0
00000000001b09c0	mov	x1, x19
00000000001b09c4	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000001b09c8	adrp	x0, 2036 ; 0x9a4000
00000000001b09cc	ldr	x0, [x0, #0x1a8] ; literal pool symbol address: __ZGVZNK6ccAtom19GetAtomNumberStringEvE16emptyAtNumString
00000000001b09d0	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000001b09d4	mov	x0, x19
00000000001b09d8	b	0x1b0984
```

### `ccAtom::ccAtom(int, double, double, double)`

- **符号原名**：`__ZN6ccAtomC2Eiddd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000006aefb4	stp	d11, d10, [sp, #-0x40]!
00000000006aefb8	stp	d9, d8, [sp, #0x10]
00000000006aefbc	stp	x20, x19, [sp, #0x20]
00000000006aefc0	stp	x29, x30, [sp, #0x30]
00000000006aefc4	add	x29, sp, #0x30
00000000006aefc8	fmov	d8, d2
00000000006aefcc	fmov	d9, d1
00000000006aefd0	fmov	d10, d0
00000000006aefd4	mov	x20, x1
00000000006aefd8	mov	x19, x0
00000000006aefdc	bl	__ZN8ccObjectC2Ev
00000000006aefe0	adrp	x8, 807 ; 0x9d5000
00000000006aefe4	add	x8, x8, #0x548
00000000006aefe8	str	x8, [x0]
00000000006aefec	str	w20, [x0, #0x14]
00000000006aeff0	stp	d10, d9, [x0, #0x18]
00000000006aeff4	str	d8, [x0, #0x28]
00000000006aeff8	add	x0, x0, #0x48
00000000006aeffc	stp	xzr, xzr, [x19, #0x38]
00000000006af000	str	xzr, [x19, #0x30]
00000000006af004	bl	__ZN11ccAtomFlagsC1Ev
00000000006af008	stp	xzr, xzr, [x19, #0x50]
00000000006af00c	mov	x0, x19
00000000006af010	ldp	x29, x30, [sp, #0x30]
00000000006af014	ldp	x20, x19, [sp, #0x20]
00000000006af018	ldp	d9, d8, [sp, #0x10]
00000000006af01c	ldp	d11, d10, [sp], #0x40
00000000006af020	ret
00000000006af024	mov	x20, x0
00000000006af028	mov	x0, x19
00000000006af02c	bl	__ZN8ccObjectD2Ev
00000000006af030	mov	x0, x20
00000000006af034	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAtom::IsIndeterminateHFromAtomType() const`

- **符号原名**：`__ZNK6ccAtom28IsIndeterminateHFromAtomTypeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000006af23c	stp	x20, x19, [sp, #-0x20]!
00000000006af240	stp	x29, x30, [sp, #0x10]
00000000006af244	add	x29, sp, #0x10
00000000006af248	ldr	w8, [x0, #0x14]
00000000006af24c	cmp	w8, #0xda
00000000006af250	b.gt	0x6af268
00000000006af254	sub	w9, w8, #0x80
00000000006af258	cmp	w9, #0x5b
00000000006af25c	b.hs	0x6af288
00000000006af260	mov	w0, #0x1
00000000006af264	b	0x6af2b4
00000000006af268	sub	w8, w8, #0xde
00000000006af26c	mov	w9, #0x1
00000000006af270	mov	w10, #0x6
00000000006af274	lsr	w10, w10, w8
00000000006af278	and	w10, w10, #0x1
00000000006af27c	cmp	w8, #0x4
00000000006af280	csel	w0, w9, w10, hi
00000000006af284	b	0x6af2b4
00000000006af288	cmp	w8, #0x6
00000000006af28c	b.ne	0x6af2b0
00000000006af290	mov	x19, x0
00000000006af294	ldr	x8, [x0]
00000000006af298	ldr	x8, [x8, #0x28]
00000000006af29c	blr	x8
00000000006af2a0	cbz	w0, 0x6af2b0
00000000006af2a4	ldr	w8, [x19, #0x6c]
00000000006af2a8	cmn	w8, #0x1e7
00000000006af2ac	b.ne	0x6af260
00000000006af2b0	mov	w0, #0x0
00000000006af2b4	ldp	x29, x30, [sp, #0x10]
00000000006af2b8	ldp	x20, x19, [sp], #0x20
00000000006af2bc	ret
```

### `ccAtom::ccAtom()`

- **符号原名**：`__ZN6ccAtomC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000006aef4c	stp	x20, x19, [sp, #-0x20]!
00000000006aef50	stp	x29, x30, [sp, #0x10]
00000000006aef54	add	x29, sp, #0x10
00000000006aef58	mov	x19, x0
00000000006aef5c	bl	__ZN8ccObjectC2Ev
00000000006aef60	adrp	x8, 807 ; 0x9d5000
00000000006aef64	add	x8, x8, #0x548
00000000006aef68	str	x8, [x0]
00000000006aef6c	movi.2d	v0, #0000000000000000
00000000006aef70	stur	q0, [x0, #0x14]
00000000006aef74	add	x0, x0, #0x48
00000000006aef78	stur	q0, [x19, #0x24]
00000000006aef7c	stur	q0, [x19, #0x34]
00000000006aef80	str	wzr, [x19, #0x44]
00000000006aef84	bl	__ZN11ccAtomFlagsC1Ev
00000000006aef88	stp	xzr, xzr, [x19, #0x50]
00000000006aef8c	mov	x0, x19
00000000006aef90	ldp	x29, x30, [sp, #0x10]
00000000006aef94	ldp	x20, x19, [sp], #0x20
00000000006aef98	ret
00000000006aef9c	mov	x20, x0
00000000006aefa0	mov	x0, x19
00000000006aefa4	bl	__ZN8ccObjectD2Ev
00000000006aefa8	mov	x0, x20
00000000006aefac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAtom::IsVariableAtom() const`

- **符号原名**：`__ZNK6ccAtom14IsVariableAtomEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000006af1e4	stp	x20, x19, [sp, #-0x20]!
00000000006af1e8	stp	x29, x30, [sp, #0x10]
00000000006af1ec	add	x29, sp, #0x10
00000000006af1f0	mov	x19, x0
00000000006af1f4	ldr	x8, [x0]
00000000006af1f8	ldr	x8, [x8, #0x28]
00000000006af1fc	blr	x8
00000000006af200	tbnz	w0, #0x0, 0x6af214
00000000006af204	ldr	w8, [x19, #0x30]
00000000006af208	and	w8, w8, #0xfffffffe
00000000006af20c	cmp	w8, #0xffe
00000000006af210	b.ne	0x6af224
00000000006af214	mov	w0, #0x1
00000000006af218	ldp	x29, x30, [sp, #0x10]
00000000006af21c	ldp	x20, x19, [sp], #0x20
00000000006af220	ret
00000000006af224	bl	__Z6ccGlobv
00000000006af228	add	x0, x0, #0x170
00000000006af22c	ldr	w1, [x19, #0x14]
00000000006af230	ldp	x29, x30, [sp, #0x10]
00000000006af234	ldp	x20, x19, [sp], #0x20
00000000006af238	b	__ZNK5ccSet5IsMemEi
```

### `ccAtom::IsSimple() const`

- **符号原名**：`__ZNK6ccAtom8IsSimpleEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000006af314	ldr	w8, [x0, #0x38]
00000000006af318	cbnz	w8, 0x6af334
00000000006af31c	ldr	w8, [x0, #0x30]
00000000006af320	cbnz	w8, 0x6af334
00000000006af324	ldr	w8, [x0, #0x34]
00000000006af328	cbnz	w8, 0x6af334
00000000006af32c	ldr	w8, [x0, #0x3c]
00000000006af330	cbz	w8, 0x6af33c
00000000006af334	mov	w0, #0x0
00000000006af338	ret
00000000006af33c	ldr	x8, [x0, #0x50]
00000000006af340	cbz	x8, 0x6af354
00000000006af344	ldrsb	w9, [x8, #0x17]
00000000006af348	tbnz	w9, #0x1f, 0x6af35c
00000000006af34c	and	x8, x9, #0xff
00000000006af350	b	0x6af360
00000000006af354	mov	w0, #0x1
00000000006af358	ret
00000000006af35c	ldr	x8, [x8, #0x8]
00000000006af360	cmp	x8, #0x0
00000000006af364	cset	w0, eq
00000000006af368	ret
```

### `ccAtom::Clone() const`

- **符号原名**：`__ZNK6ccAtom5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000006be600	stp	x20, x19, [sp, #-0x20]!
00000000006be604	stp	x29, x30, [sp, #0x10]
00000000006be608	add	x29, sp, #0x10
00000000006be60c	mov	x20, x0
00000000006be610	mov	w0, #0x60
00000000006be614	bl	0x889298 ; symbol stub for: __Znwm
00000000006be618	mov	x19, x0
00000000006be61c	mov	x1, x20
00000000006be620	bl	__ZN6ccAtomC2ERKS_
00000000006be624	mov	x0, x19
00000000006be628	ldp	x29, x30, [sp, #0x10]
00000000006be62c	ldp	x20, x19, [sp], #0x20
00000000006be630	ret
00000000006be634	mov	x20, x0
00000000006be638	mov	x0, x19
00000000006be63c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006be640	mov	x0, x20
00000000006be644	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAtom::~ccAtom()`

- **符号原名**：`__ZN6ccAtomD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000006fed8	stp	x20, x19, [sp, #-0x20]!
000000000006fedc	stp	x29, x30, [sp, #0x10]
000000000006fee0	add	x29, sp, #0x10
000000000006fee4	mov	x19, x0
000000000006fee8	adrp	x8, 2406 ; 0x9d5000
000000000006feec	add	x8, x8, #0x538
000000000006fef0	add	x8, x8, #0x10
000000000006fef4	mov	x20, x0
000000000006fef8	str	x8, [x20], #0x58
000000000006fefc	add	x0, x0, #0x50
000000000006ff00	bl	__Z13DeleteAndNullINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvRPT_
000000000006ff04	mov	x0, x20
000000000006ff08	bl	__Z13DeleteAndNullINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvRPT_
000000000006ff0c	mov	x0, x19
000000000006ff10	ldp	x29, x30, [sp, #0x10]
000000000006ff14	ldp	x20, x19, [sp], #0x20
000000000006ff18	b	__ZN8ccObjectD2Ev
```

### `ccAtom::AsLinkNode() const`

- **符号原名**：`__ZNK6ccAtom10AsLinkNodeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000006af2c0	stp	x20, x19, [sp, #-0x20]!
00000000006af2c4	stp	x29, x30, [sp, #0x10]
00000000006af2c8	add	x29, sp, #0x10
00000000006af2cc	mov	x19, x0
00000000006af2d0	ldr	x8, [x0]
00000000006af2d4	ldr	x8, [x8, #0x28]
00000000006af2d8	blr	x8
00000000006af2dc	cbz	w0, 0x6af2f0
00000000006af2e0	ldr	w8, [x19, #0x6c]
00000000006af2e4	cmn	w8, #0x1e7
00000000006af2e8	csel	x0, xzr, x19, eq
00000000006af2ec	b	0x6af2f4
00000000006af2f0	mov	x0, #0x0
00000000006af2f4	ldp	x29, x30, [sp, #0x10]
00000000006af2f8	ldp	x20, x19, [sp], #0x20
00000000006af2fc	ret
```

### `ccAtom::GetAtomLabel() const`

- **符号原名**：`__ZNK6ccAtom12GetAtomLabelEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006b1098	ldr	x8, [x0, #0x50]
00000000006b109c	cbz	x8, 0x6b10bc
00000000006b10a0	ldrsb	w9, [x8, #0x17]
00000000006b10a4	tbnz	w9, #0x1f, 0x6b10b4
00000000006b10a8	and	x8, x9, #0xff
00000000006b10ac	cbz	x8, 0x6b10bc
00000000006b10b0	b	__ZNK6ccAtom8GetLabelEv
00000000006b10b4	ldr	x8, [x8, #0x8]
00000000006b10b8	cbnz	x8, 0x6b10b0
00000000006b10bc	ldr	w1, [x0, #0x14]
00000000006b10c0	adrp	x0, 836 ; 0x9f5000
00000000006b10c4	add	x0, x0, #0x780
00000000006b10c8	b	__ZNK15ccPeriodicTable9GetSymbolEi
```

### `ccAtom::IsSimpleHydrogen() const`

- **符号原名**：`__ZNK6ccAtom16IsSimpleHydrogenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000006af36c	ldr	w8, [x0, #0x14]
00000000006af370	cmp	w8, #0x1
00000000006af374	b.ne	0x6af37c
00000000006af378	b	__ZNK6ccAtom8IsSimpleEv
00000000006af37c	mov	w0, #0x0
00000000006af380	ret
```

### `ccAtom::Delete()`

- **符号原名**：`__ZN6ccAtom6DeleteEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006af300	cbz	x0, 0x6af310
00000000006af304	ldr	x8, [x0]
00000000006af308	ldr	x1, [x8, #0x8]
00000000006af30c	br	x1
00000000006af310	ret
```

### `ccAtom::~ccAtom()`

- **符号原名**：`__ZN6ccAtomD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006be5e4	stp	x29, x30, [sp, #-0x10]!
00000000006be5e8	mov	x29, sp
00000000006be5ec	bl	__ZN6ccAtomD2Ev
00000000006be5f0	ldp	x29, x30, [sp], #0x10
00000000006be5f4	b	0x889280 ; symbol stub for: __ZdlPv
```

