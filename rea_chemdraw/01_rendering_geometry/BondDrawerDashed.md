# 类反汇编规范：`BondDrawerDashed`

- **所属子系统**：`01_rendering_geometry`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BondDrawerDashed::BondDrawerDashed(CDBond const&)` | 8 | Medium |
| `BondDrawerDashed::BondDrawerDashed(CDBond const&)` | 8 | Medium |
| `BondDrawerDashed::GenerateBondPartsSelf(bool, bool) const` | 75 | Complex |
| `BondDrawerDashed::~BondDrawerDashed()` | 1 | Trivial/Inline |
| `BondDrawerDashed::~BondDrawerDashed()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BondDrawerDashed::GenerateBondPartsSelf(bool, bool) const`

- **符号原名**：`__ZNK16BondDrawerDashed21GenerateBondPartsSelfEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：75 行

```asm
0000000000333e24	sub	sp, sp, #0xb0
0000000000333e28	stp	d9, d8, [sp, #0x60]
0000000000333e2c	stp	x24, x23, [sp, #0x70]
0000000000333e30	stp	x22, x21, [sp, #0x80]
0000000000333e34	stp	x20, x19, [sp, #0x90]
0000000000333e38	stp	x29, x30, [sp, #0xa0]
0000000000333e3c	add	x29, sp, #0xa0
0000000000333e40	mov	x21, x2
0000000000333e44	mov	x22, x1
0000000000333e48	mov	x19, x0
0000000000333e4c	mov	x20, x8
0000000000333e50	ldr	x24, [x0, #0x8]
0000000000333e54	ldrb	w8, [x24, #0x208]
0000000000333e58	mov	x23, x24
0000000000333e5c	cbnz	w8, 0x333e6c
0000000000333e60	add	x0, x24, #0x1f0
0000000000333e64	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
0000000000333e68	ldr	x23, [x19, #0x8]
0000000000333e6c	ldr	q0, [x24, #0x1f0]
0000000000333e70	str	q0, [sp, #0x40]
0000000000333e74	ldr	d0, [x24, #0x200]
0000000000333e78	str	d0, [sp, #0x50]
0000000000333e7c	ldrb	w9, [x23, #0x268]
0000000000333e80	mov	x8, x23
0000000000333e84	cbnz	w9, 0x333e94
0000000000333e88	add	x0, x23, #0x250
0000000000333e8c	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
0000000000333e90	ldr	x8, [x19, #0x8]
0000000000333e94	ldr	q0, [x23, #0x250]
0000000000333e98	str	q0, [sp, #0x20]
0000000000333e9c	ldr	d0, [x23, #0x260]
0000000000333ea0	str	d0, [sp, #0x30]
0000000000333ea4	add	x23, x8, #0x2b0
0000000000333ea8	ldrb	w8, [x8, #0x2b8]
0000000000333eac	cbnz	w8, 0x333eb8
0000000000333eb0	mov	x0, x23
0000000000333eb4	bl	__ZNK9LazyValueIdE11RecalculateEv
0000000000333eb8	ldr	d8, [x23]
0000000000333ebc	mov	x0, x19
0000000000333ec0	bl	__ZNK10BondDrawer20GetDashedBondSpacingEv
0000000000333ec4	fmov	d9, d0
0000000000333ec8	cbz	w22, 0x333ef0
0000000000333ecc	fadd	d0, d8, d8
0000000000333ed0	mov	x8, sp
0000000000333ed4	add	x0, sp, #0x20
0000000000333ed8	add	x1, sp, #0x40
0000000000333edc	bl	__ZN10BondDrawer24CalculateExtendedLineEndERKN2cs15PointTemplate3DIdEES4_d
0000000000333ee0	ldr	q0, [sp]
0000000000333ee4	str	q0, [sp, #0x40]
0000000000333ee8	ldr	d0, [sp, #0x10]
0000000000333eec	str	d0, [sp, #0x50]
0000000000333ef0	cbz	w21, 0x333f18
0000000000333ef4	fadd	d0, d8, d8
0000000000333ef8	mov	x8, sp
0000000000333efc	add	x0, sp, #0x40
0000000000333f00	add	x1, sp, #0x20
0000000000333f04	bl	__ZN10BondDrawer24CalculateExtendedLineEndERKN2cs15PointTemplate3DIdEES4_d
0000000000333f08	ldr	q0, [sp]
0000000000333f0c	str	q0, [sp, #0x20]
0000000000333f10	ldr	d0, [sp, #0x10]
0000000000333f14	str	d0, [sp, #0x30]
0000000000333f18	add	x1, sp, #0x40
0000000000333f1c	add	x2, sp, #0x20
0000000000333f20	mov	x8, x20
0000000000333f24	mov	x0, x19
0000000000333f28	fmov	d0, d8
0000000000333f2c	fmov	d1, d9
0000000000333f30	bl	__ZNK10BondDrawer18GenerateDashedLineERKN2cs15PointTemplate3DIdEES4_dd
0000000000333f34	ldp	x29, x30, [sp, #0xa0]
0000000000333f38	ldp	x20, x19, [sp, #0x90]
0000000000333f3c	ldp	x22, x21, [sp, #0x80]
0000000000333f40	ldp	x24, x23, [sp, #0x70]
0000000000333f44	ldp	d9, d8, [sp, #0x60]
0000000000333f48	add	sp, sp, #0xb0
0000000000333f4c	ret
```

### `BondDrawerDashed::BondDrawerDashed(CDBond const&)`

- **符号原名**：`__ZN16BondDrawerDashedC2ERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000333de4	stp	x29, x30, [sp, #-0x10]!
0000000000333de8	mov	x29, sp
0000000000333dec	bl	__ZN10BondDrawerC2ERK6CDBond
0000000000333df0	adrp	x8, 874 ; 0x69d000
0000000000333df4	add	x8, x8, #0x768
0000000000333df8	str	x8, [x0]
0000000000333dfc	ldp	x29, x30, [sp], #0x10
0000000000333e00	ret
```

### `BondDrawerDashed::BondDrawerDashed(CDBond const&)`

- **符号原名**：`__ZN16BondDrawerDashedC1ERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000333e04	stp	x29, x30, [sp, #-0x10]!
0000000000333e08	mov	x29, sp
0000000000333e0c	bl	__ZN10BondDrawerC2ERK6CDBond
0000000000333e10	adrp	x8, 874 ; 0x69d000
0000000000333e14	add	x8, x8, #0x768
0000000000333e18	str	x8, [x0]
0000000000333e1c	ldp	x29, x30, [sp], #0x10
0000000000333e20	ret
```

