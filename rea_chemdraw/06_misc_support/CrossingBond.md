# 类反汇编规范：`CrossingBond`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CrossingBond::CrossingBond(CDBond const*, CDAtom const*)` | 2 | Trivial/Inline |
| `CrossingBond::GetCenter() const` | 40 | Complex |
| `CrossingBond::CrossingBond(CDBond const*, CDAtom const*)` | 2 | Trivial/Inline |
| `CrossingBond::operator==(CDBond const*) const` | 4 | Trivial/Inline |
| `CrossingBond::operator==(CrossingBond const&) const` | 11 | Medium |
| `CrossingBond::operator<(CrossingBond const&) const` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CrossingBond::GetCenter() const`

- **符号原名**：`__ZNK12CrossingBond9GetCenterEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
0000000000487c24	sub	sp, sp, #0x60
0000000000487c28	stp	x20, x19, [sp, #0x40]
0000000000487c2c	stp	x29, x30, [sp, #0x50]
0000000000487c30	add	x29, sp, #0x50
0000000000487c34	mov	x20, x0
0000000000487c38	mov	x19, x8
0000000000487c3c	ldr	x8, [x0]
0000000000487c40	ldr	x0, [x8, #0xf0]
0000000000487c44	cbz	x0, 0x487cac
0000000000487c48	ldr	x8, [x8, #0xf8]
0000000000487c4c	cbz	x8, 0x487cac
0000000000487c50	ldr	x8, [x0]
0000000000487c54	ldr	x9, [x8, #0x1f8]
0000000000487c58	add	x8, sp, #0x20
0000000000487c5c	blr	x9
0000000000487c60	ldr	x8, [x20]
0000000000487c64	ldr	x0, [x8, #0xf8]
0000000000487c68	ldr	x8, [x0]
0000000000487c6c	ldr	x9, [x8, #0x1f8]
0000000000487c70	mov	x8, sp
0000000000487c74	blr	x9
0000000000487c78	ldr	d0, [sp, #0x30]
0000000000487c7c	ldr	d1, [sp, #0x10]
0000000000487c80	fadd	d0, d0, d1
0000000000487c84	fmov	d1, #0.50000000
0000000000487c88	fmul	d0, d0, d1
0000000000487c8c	ldr	q1, [sp, #0x20]
0000000000487c90	ldr	q2, [sp]
0000000000487c94	fadd.2d	v1, v1, v2
0000000000487c98	fmov.2d	v2, #0.50000000
0000000000487c9c	fmul.2d	v1, v1, v2
0000000000487ca0	str	q1, [x19]
0000000000487ca4	str	d0, [x19, #0x10]
0000000000487ca8	b	0x487cb4
0000000000487cac	stp	xzr, xzr, [x19]
0000000000487cb0	str	xzr, [x19, #0x10]
0000000000487cb4	ldp	x29, x30, [sp, #0x50]
0000000000487cb8	ldp	x20, x19, [sp, #0x40]
0000000000487cbc	add	sp, sp, #0x60
0000000000487cc0	ret
```

### `CrossingBond::operator<(CrossingBond const&) const`

- **符号原名**：`__ZNK12CrossingBondltERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
0000000000487d98	ldr	x8, [x0]
0000000000487d9c	ldr	x9, [x1]
0000000000487da0	cmp	x8, x9
0000000000487da4	b.hs	0x487db0
0000000000487da8	mov	w0, #0x1
0000000000487dac	ret
0000000000487db0	b.eq	0x487dbc
0000000000487db4	mov	w0, #0x0
0000000000487db8	ret
0000000000487dbc	ldr	x8, [x0, #0x8]
0000000000487dc0	ldr	x9, [x1, #0x8]
0000000000487dc4	cmp	x8, x9
0000000000487dc8	cset	w0, lo
0000000000487dcc	ret
```

### `CrossingBond::operator==(CrossingBond const&) const`

- **符号原名**：`__ZNK12CrossingBondeqERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
0000000000487d6c	ldr	x8, [x0]
0000000000487d70	ldr	x9, [x1]
0000000000487d74	cmp	x8, x9
0000000000487d78	b.eq	0x487d84
0000000000487d7c	mov	w0, #0x0
0000000000487d80	ret
0000000000487d84	ldr	x8, [x0, #0x8]
0000000000487d88	ldr	x9, [x1, #0x8]
0000000000487d8c	cmp	x8, x9
0000000000487d90	cset	w0, eq
0000000000487d94	ret
```

