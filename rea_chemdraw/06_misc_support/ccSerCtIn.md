# 类反汇编规范：`ccSerCtIn`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：15

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccSerCtIn::ccSerCtIn(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, bool, unsigned short, unsigned int, bool, ccErr**)` | 44 | Complex |
| `ccSerCtIn::ccSerCtIn(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, bool, unsigned short, unsigned int, bool, ccErr**)` | 1 | Trivial/Inline |
| `ccSerCtIn::ccSerCtIn(char const*)` | 30 | Medium |
| `ccSerCtIn::ccSerCtIn(char const*)` | 1 | Trivial/Inline |
| `ccSerCtIn::~ccSerCtIn()` | 17 | Medium |
| `ccSerCtIn::~ccSerCtIn()` | 17 | Medium |
| `ccSerCtIn::~ccSerCtIn()` | 18 | Medium |
| `ccSerCtIn::Reinitialize(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, bool, unsigned short, unsigned int, bool, ccErr**)` | 2 | Trivial/Inline |
| `ccSerCtIn::GetOriginalAtomFromIndex() const` | 3 | Trivial/Inline |
| `ccSerCtIn::GetOriginalBondFromIndex() const` | 3 | Trivial/Inline |
| `ccSerCtIn::IsEmpty() const` | 10 | Medium |
| `ccSerCtIn::RenderMolecule(bool, ccErr**) const` | 2 | Trivial/Inline |
| `ccSerCtIn::RenderAbas(ccAbasTargetInfo&, ccErr**) const` | 2 | Trivial/Inline |
| `ccSerCtIn::LooksLikeCanonicalCode(char const*)` | 1 | Trivial/Inline |
| `ccSerCtIn::Dump() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccSerCtIn::ccSerCtIn(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, bool, unsigned short, unsigned int, bool, ccErr**)`

- **符号原名**：`__ZN9ccSerCtInC2ERKNSt3__16vectorIhNS0_9allocatorIhEEEEbtjbPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
0000000000058df4	stp	x26, x25, [sp, #-0x50]!
0000000000058df8	stp	x24, x23, [sp, #0x10]
0000000000058dfc	stp	x22, x21, [sp, #0x20]
0000000000058e00	stp	x20, x19, [sp, #0x30]
0000000000058e04	stp	x29, x30, [sp, #0x40]
0000000000058e08	add	x29, sp, #0x40
0000000000058e0c	mov	x20, x6
0000000000058e10	mov	x21, x5
0000000000058e14	mov	x22, x4
0000000000058e18	mov	x23, x3
0000000000058e1c	mov	x24, x2
0000000000058e20	mov	x26, x1
0000000000058e24	mov	x19, x0
0000000000058e28	bl	__ZN8ccObjectC2Ev
0000000000058e2c	adrp	x8, 2405 ; 0x9bd000
0000000000058e30	add	x8, x8, #0x4e8
0000000000058e34	str	x8, [x0]
0000000000058e38	mov	w0, #0x270
0000000000058e3c	bl	0x889298 ; symbol stub for: __Znwm
0000000000058e40	mov	x25, x0
0000000000058e44	mov	x1, x26
0000000000058e48	mov	x2, x24
0000000000058e4c	mov	x3, x23
0000000000058e50	mov	x4, x22
0000000000058e54	mov	x5, x21
0000000000058e58	mov	x6, x20
0000000000058e5c	bl	__ZN9cSerCtiInC2ERKNSt3__16vectorIhNS0_9allocatorIhEEEEbtjbPP5ccErr
0000000000058e60	str	x25, [x19, #0x18]
0000000000058e64	mov	x0, x19
0000000000058e68	ldp	x29, x30, [sp, #0x40]
0000000000058e6c	ldp	x20, x19, [sp, #0x30]
0000000000058e70	ldp	x22, x21, [sp, #0x20]
0000000000058e74	ldp	x24, x23, [sp, #0x10]
0000000000058e78	ldp	x26, x25, [sp], #0x50
0000000000058e7c	ret
0000000000058e80	mov	x20, x0
0000000000058e84	mov	x0, x25
0000000000058e88	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000058e8c	b	0x58e94
0000000000058e90	mov	x20, x0
0000000000058e94	mov	x0, x19
0000000000058e98	bl	__ZN8ccObjectD2Ev
0000000000058e9c	mov	x0, x20
0000000000058ea0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSerCtIn::ccSerCtIn(char const*)`

- **符号原名**：`__ZN9ccSerCtInC2EPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
0000000000058eac	stp	x22, x21, [sp, #-0x30]!
0000000000058eb0	stp	x20, x19, [sp, #0x10]
0000000000058eb4	stp	x29, x30, [sp, #0x20]
0000000000058eb8	add	x29, sp, #0x20
0000000000058ebc	mov	x20, x1
0000000000058ec0	mov	x19, x0
0000000000058ec4	bl	__ZN8ccObjectC2Ev
0000000000058ec8	adrp	x8, 2405 ; 0x9bd000
0000000000058ecc	add	x8, x8, #0x4e8
0000000000058ed0	str	x8, [x0]
0000000000058ed4	mov	w0, #0x270
0000000000058ed8	bl	0x889298 ; symbol stub for: __Znwm
0000000000058edc	mov	x21, x0
0000000000058ee0	mov	x1, x20
0000000000058ee4	bl	__ZN9cSerCtiInC2EPKc
0000000000058ee8	str	x21, [x19, #0x18]
0000000000058eec	mov	x0, x19
0000000000058ef0	ldp	x29, x30, [sp, #0x20]
0000000000058ef4	ldp	x20, x19, [sp, #0x10]
0000000000058ef8	ldp	x22, x21, [sp], #0x30
0000000000058efc	ret
0000000000058f00	mov	x20, x0
0000000000058f04	mov	x0, x21
0000000000058f08	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000058f0c	b	0x58f14
0000000000058f10	mov	x20, x0
0000000000058f14	mov	x0, x19
0000000000058f18	bl	__ZN8ccObjectD2Ev
0000000000058f1c	mov	x0, x20
0000000000058f20	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSerCtIn::~ccSerCtIn()`

- **符号原名**：`__ZN9ccSerCtInD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000058fb4	stp	x20, x19, [sp, #-0x20]!
0000000000058fb8	stp	x29, x30, [sp, #0x10]
0000000000058fbc	add	x29, sp, #0x10
0000000000058fc0	mov	x19, x0
0000000000058fc4	adrp	x8, 2405 ; 0x9bd000
0000000000058fc8	add	x8, x8, #0x4e8
0000000000058fcc	str	x8, [x0]
0000000000058fd0	ldr	x0, [x0, #0x18]
0000000000058fd4	cbz	x0, 0x58fe4
0000000000058fd8	ldr	x8, [x0]
0000000000058fdc	ldr	x8, [x8, #0x8]
0000000000058fe0	blr	x8
0000000000058fe4	str	xzr, [x19, #0x18]
0000000000058fe8	mov	x0, x19
0000000000058fec	bl	__ZN8ccObjectD2Ev
0000000000058ff0	ldp	x29, x30, [sp, #0x10]
0000000000058ff4	ldp	x20, x19, [sp], #0x20
0000000000058ff8	b	0x889280 ; symbol stub for: __ZdlPv
```

### `ccSerCtIn::~ccSerCtIn()`

- **符号原名**：`__ZN9ccSerCtInD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
0000000000058f2c	stp	x20, x19, [sp, #-0x20]!
0000000000058f30	stp	x29, x30, [sp, #0x10]
0000000000058f34	add	x29, sp, #0x10
0000000000058f38	mov	x19, x0
0000000000058f3c	adrp	x8, 2405 ; 0x9bd000
0000000000058f40	add	x8, x8, #0x4e8
0000000000058f44	str	x8, [x0]
0000000000058f48	ldr	x0, [x0, #0x18]
0000000000058f4c	cbz	x0, 0x58f5c
0000000000058f50	ldr	x8, [x0]
0000000000058f54	ldr	x8, [x8, #0x8]
0000000000058f58	blr	x8
0000000000058f5c	str	xzr, [x19, #0x18]
0000000000058f60	mov	x0, x19
0000000000058f64	ldp	x29, x30, [sp, #0x10]
0000000000058f68	ldp	x20, x19, [sp], #0x20
0000000000058f6c	b	__ZN8ccObjectD2Ev
```

### `ccSerCtIn::~ccSerCtIn()`

- **符号原名**：`__ZN9ccSerCtInD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
0000000000058f70	stp	x20, x19, [sp, #-0x20]!
0000000000058f74	stp	x29, x30, [sp, #0x10]
0000000000058f78	add	x29, sp, #0x10
0000000000058f7c	mov	x19, x0
0000000000058f80	adrp	x8, 2405 ; 0x9bd000
0000000000058f84	add	x8, x8, #0x4e8
0000000000058f88	str	x8, [x0]
0000000000058f8c	ldr	x0, [x0, #0x18]
0000000000058f90	cbz	x0, 0x58fa0
0000000000058f94	ldr	x8, [x0]
0000000000058f98	ldr	x8, [x8, #0x8]
0000000000058f9c	blr	x8
0000000000058fa0	str	xzr, [x19, #0x18]
0000000000058fa4	mov	x0, x19
0000000000058fa8	ldp	x29, x30, [sp, #0x10]
0000000000058fac	ldp	x20, x19, [sp], #0x20
0000000000058fb0	b	__ZN8ccObjectD2Ev
```

### `ccSerCtIn::IsEmpty() const`

- **符号原名**：`__ZNK9ccSerCtIn7IsEmptyEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000059128	stp	x29, x30, [sp, #-0x10]!
000000000005912c	mov	x29, sp
0000000000059130	ldr	x0, [x0, #0x18]
0000000000059134	ldr	x8, [x0]
0000000000059138	ldr	x8, [x8, #0x10]
000000000005913c	blr	x8
0000000000059140	cmp	w0, #0x1
0000000000059144	cset	w0, lt
0000000000059148	ldp	x29, x30, [sp], #0x10
000000000005914c	ret
```

