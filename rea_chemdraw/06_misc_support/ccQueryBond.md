# 类反汇编规范：`ccQueryBond`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccQueryBond::operator=(ccQueryBond const&)` | 18 | Medium |
| `ccQueryBond::ccQueryBond()` | 20 | Medium |
| `ccQueryBond::ccQueryBond()` | 1 | Trivial/Inline |
| `ccQueryBond::ccQueryBond(int, int, int)` | 20 | Medium |
| `ccQueryBond::ccQueryBond(int, int, int)` | 1 | Trivial/Inline |
| `ccQueryBond::Validate(ccValidationPacket&, int)` | 126 | Complex |
| `ccQueryBond::ShouldBeQueryBondType() const` | 9 | Medium |
| `ccQueryBond::~ccQueryBond()` | 12 | Medium |
| `ccQueryBond::~ccQueryBond()` | 13 | Medium |
| `ccQueryBond::ObjType() const` | 2 | Trivial/Inline |
| `ccQueryBond::Clone() const` | 18 | Medium |
| `ccQueryBond::IsQuery() const` | 2 | Trivial/Inline |
| `ccQueryBond::ccQueryBond(ccQueryBond const&)` | 31 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccQueryBond::Validate(ccValidationPacket&, int)`

- **符号原名**：`__ZN11ccQueryBond8ValidateER18ccValidationPacketi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：126 行

```asm
00000000006b3c60	sub	sp, sp, #0x50
00000000006b3c64	stp	x24, x23, [sp, #0x10]
00000000006b3c68	stp	x22, x21, [sp, #0x20]
00000000006b3c6c	stp	x20, x19, [sp, #0x30]
00000000006b3c70	stp	x29, x30, [sp, #0x40]
00000000006b3c74	add	x29, sp, #0x40
00000000006b3c78	mov	x21, x2
00000000006b3c7c	mov	x19, x1
00000000006b3c80	mov	x22, x0
00000000006b3c84	bl	__ZN6ccBond16ValidateAllTypesER18ccValidationPacketi
00000000006b3c88	mov	x20, x19
00000000006b3c8c	ldr	x9, [x20, #0x18]!
00000000006b3c90	cbz	x9, 0x6b3cb4
00000000006b3c94	mov	x8, x0
00000000006b3c98	mov	x0, x8
00000000006b3c9c	ldp	x29, x30, [sp, #0x40]
00000000006b3ca0	ldp	x20, x19, [sp, #0x30]
00000000006b3ca4	ldp	x22, x21, [sp, #0x20]
00000000006b3ca8	ldp	x24, x23, [sp, #0x10]
00000000006b3cac	add	sp, sp, #0x50
00000000006b3cb0	ret
00000000006b3cb4	ldr	w8, [x22, #0x1c]
00000000006b3cb8	cmp	w8, #0x7
00000000006b3cbc	b.ne	0x6b3d0c
00000000006b3cc0	ldr	w9, [x22, #0x80]
00000000006b3cc4	cmn	w9, #0x1
00000000006b3cc8	b.ne	0x6b3d60
00000000006b3ccc	mov	w0, #0x60
00000000006b3cd0	bl	0x889298 ; symbol stub for: __Znwm
00000000006b3cd4	mov	x23, x0
00000000006b3cd8	str	x21, [sp]
00000000006b3cdc	adrp	x1, 649 ; 0x93c000
00000000006b3ce0	add	x1, x1, #0x998 ; literal pool for: "(Query) bond %d is flex, but its flex list was empty"
00000000006b3ce4	bl	__ZN5ccErrC1EPKcz
00000000006b3ce8	mov	x0, x20
00000000006b3cec	mov	x1, x23
00000000006b3cf0	bl	__Z6SetFREPP5ccErrS0_
00000000006b3cf4	ldrb	w8, [x19, #0x10]
00000000006b3cf8	cbz	w8, 0x6b3e28
00000000006b3cfc	mov	w8, #0x1
00000000006b3d00	str	w8, [x22, #0x1c]
00000000006b3d04	ldr	x9, [x19, #0x20]
00000000006b3d08	b	0x6b3d58
00000000006b3d0c	ldr	w9, [x22, #0x80]
00000000006b3d10	cmn	w9, #0x1
00000000006b3d14	b.eq	0x6b3d60
00000000006b3d18	mov	w0, #0x60
00000000006b3d1c	bl	0x889298 ; symbol stub for: __Znwm
00000000006b3d20	mov	x23, x0
00000000006b3d24	str	x21, [sp]
00000000006b3d28	adrp	x1, 649 ; 0x93c000
00000000006b3d2c	add	x1, x1, #0x9cd ; literal pool for: "(Query) bond %d is not flex, but its flex list was defined"
00000000006b3d30	bl	__ZN5ccErrC1EPKcz
00000000006b3d34	mov	x0, x20
00000000006b3d38	mov	x1, x23
00000000006b3d3c	bl	__Z6SetFREPP5ccErrS0_
00000000006b3d40	ldrb	w8, [x19, #0x10]
00000000006b3d44	cbz	w8, 0x6b3e28
00000000006b3d48	add	x0, x22, #0x30
00000000006b3d4c	bl	__ZN5ccSet5clearEv
00000000006b3d50	ldr	x9, [x19, #0x20]
00000000006b3d54	mov	w8, #0x1
00000000006b3d58	strb	w8, [x9]
00000000006b3d5c	b	0x6b3c98
00000000006b3d60	ldr	w10, [x22, #0x88]
00000000006b3d64	sub	w9, w10, #0x1
00000000006b3d68	cmp	w9, #0x2
00000000006b3d6c	b.lo	0x6b3d88
00000000006b3d70	ldrb	w9, [x19, #0x10]
00000000006b3d74	cbz	w10, 0x6b3d80
00000000006b3d78	cbz	w9, 0x6b3d80
00000000006b3d7c	str	wzr, [x22, #0x88]
00000000006b3d80	cmp	w8, #0x7
00000000006b3d84	b.ne	0x6b3d90
00000000006b3d88	mov	w8, #0x1
00000000006b3d8c	b	0x6b3c98
00000000006b3d90	cbz	w9, 0x6b3e04
00000000006b3d94	cmn	w21, #0x1
00000000006b3d98	b.eq	0x6b3e04
00000000006b3d9c	ldr	x8, [x19, #0x8]
00000000006b3da0	cbz	x8, 0x6b3e04
00000000006b3da4	mov	w24, #0x1
00000000006b3da8	mov	w0, #-0x1
00000000006b3dac	mov	w1, #-0x1
00000000006b3db0	mov	w2, #0x1
00000000006b3db4	bl	__ZN10ccMolecule8MakeBondEiii
00000000006b3db8	mov	x23, x0
00000000006b3dbc	mov	x1, x22
00000000006b3dc0	bl	__ZN6ccBondaSERKS_
00000000006b3dc4	ldr	x22, [x19, #0x8]
00000000006b3dc8	ldr	x8, [x22]
00000000006b3dcc	ldr	x8, [x8, #0x1a0]
00000000006b3dd0	mov	x0, x22
00000000006b3dd4	mov	x1, x21
00000000006b3dd8	blr	x8
00000000006b3ddc	cbz	x0, 0x6b3dec
00000000006b3de0	ldr	x8, [x0]
00000000006b3de4	ldr	x8, [x8, #0x8]
00000000006b3de8	blr	x8
00000000006b3dec	ldr	x8, [x22, #0xf8]
00000000006b3df0	str	xzr, [x8, w21, sxtw #3]
00000000006b3df4	ldr	x8, [x22, #0xf8]
00000000006b3df8	str	x23, [x8, w21, sxtw #3]
00000000006b3dfc	ldr	x8, [x19, #0x20]
00000000006b3e00	strb	w24, [x8]
00000000006b3e04	mov	w0, #0x60
00000000006b3e08	bl	0x889298 ; symbol stub for: __Znwm
00000000006b3e0c	mov	x23, x0
00000000006b3e10	str	x21, [sp]
00000000006b3e14	mov	w1, #0x82b
00000000006b3e18	bl	__ZN5ccErrC1Eiz
00000000006b3e1c	mov	x0, x20
00000000006b3e20	mov	x1, x23
00000000006b3e24	bl	__Z6SetFREPP5ccErrS0_
00000000006b3e28	ldr	x8, [x19, #0x20]
00000000006b3e2c	ldrb	w8, [x8]
00000000006b3e30	cmp	w8, #0x0
00000000006b3e34	cset	w8, ne
00000000006b3e38	b	0x6b3c98
00000000006b3e3c	b	0x6b3e44
00000000006b3e40	b	0x6b3e44
00000000006b3e44	mov	x19, x0
00000000006b3e48	mov	x0, x23
00000000006b3e4c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b3e50	mov	x0, x19
00000000006b3e54	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryBond::ccQueryBond(ccQueryBond const&)`

- **符号原名**：`__ZN11ccQueryBondC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000006bee2c	stp	x22, x21, [sp, #-0x30]!
00000000006bee30	stp	x20, x19, [sp, #0x10]
00000000006bee34	stp	x29, x30, [sp, #0x20]
00000000006bee38	add	x29, sp, #0x20
00000000006bee3c	mov	x21, x1
00000000006bee40	mov	x19, x0
00000000006bee44	bl	__ZN6ccBondC2Ev
00000000006bee48	adrp	x8, 791 ; 0x9d5000
00000000006bee4c	add	x8, x8, #0x7c8
00000000006bee50	mov	x20, x0
00000000006bee54	str	x8, [x20], #0x30
00000000006bee58	mov	x0, x20
00000000006bee5c	mov	w1, #-0x1
00000000006bee60	bl	__ZN5ccSetC1Ei
00000000006bee64	mov	x0, x19
00000000006bee68	mov	x1, x21
00000000006bee6c	bl	__ZN11ccQueryBondaSERKS_
00000000006bee70	mov	x0, x19
00000000006bee74	ldp	x29, x30, [sp, #0x20]
00000000006bee78	ldp	x20, x19, [sp, #0x10]
00000000006bee7c	ldp	x22, x21, [sp], #0x30
00000000006bee80	ret
00000000006bee84	mov	x21, x0
00000000006bee88	mov	x0, x20
00000000006bee8c	bl	__ZN5ccSetD1Ev
00000000006bee90	b	0x6bee98
00000000006bee94	mov	x21, x0
00000000006bee98	mov	x0, x19
00000000006bee9c	bl	__ZN8ccObjectD2Ev
00000000006beea0	mov	x0, x21
00000000006beea4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryBond::ccQueryBond()`

- **符号原名**：`__ZN11ccQueryBondC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000006b0984	stp	x20, x19, [sp, #-0x20]!
00000000006b0988	stp	x29, x30, [sp, #0x10]
00000000006b098c	add	x29, sp, #0x10
00000000006b0990	mov	x19, x0
00000000006b0994	bl	__ZN6ccBondC2Ev
00000000006b0998	adrp	x8, 805 ; 0x9d5000
00000000006b099c	add	x8, x8, #0x7c8
00000000006b09a0	str	x8, [x0], #0x30
00000000006b09a4	mov	w1, #-0x1
00000000006b09a8	bl	__ZN5ccSetC1Ei
00000000006b09ac	str	wzr, [x19, #0x88]
00000000006b09b0	mov	x0, x19
00000000006b09b4	ldp	x29, x30, [sp, #0x10]
00000000006b09b8	ldp	x20, x19, [sp], #0x20
00000000006b09bc	ret
00000000006b09c0	mov	x20, x0
00000000006b09c4	mov	x0, x19
00000000006b09c8	bl	__ZN8ccObjectD2Ev
00000000006b09cc	mov	x0, x20
00000000006b09d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryBond::ccQueryBond(int, int, int)`

- **符号原名**：`__ZN11ccQueryBondC2Eiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000006b09d8	stp	x20, x19, [sp, #-0x20]!
00000000006b09dc	stp	x29, x30, [sp, #0x10]
00000000006b09e0	add	x29, sp, #0x10
00000000006b09e4	mov	x19, x0
00000000006b09e8	bl	__ZN6ccBondC2Eiii
00000000006b09ec	adrp	x8, 805 ; 0x9d5000
00000000006b09f0	add	x8, x8, #0x7c8
00000000006b09f4	str	x8, [x0], #0x30
00000000006b09f8	mov	w1, #-0x1
00000000006b09fc	bl	__ZN5ccSetC1Ei
00000000006b0a00	str	wzr, [x19, #0x88]
00000000006b0a04	mov	x0, x19
00000000006b0a08	ldp	x29, x30, [sp, #0x10]
00000000006b0a0c	ldp	x20, x19, [sp], #0x20
00000000006b0a10	ret
00000000006b0a14	mov	x20, x0
00000000006b0a18	mov	x0, x19
00000000006b0a1c	bl	__ZN8ccObjectD2Ev
00000000006b0a20	mov	x0, x20
00000000006b0a24	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryBond::operator=(ccQueryBond const&)`

- **符号原名**：`__ZN11ccQueryBondaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000006b0928	stp	x20, x19, [sp, #-0x20]!
00000000006b092c	stp	x29, x30, [sp, #0x10]
00000000006b0930	add	x29, sp, #0x10
00000000006b0934	mov	x19, x0
00000000006b0938	cmp	x1, x0
00000000006b093c	b.eq	0x6b0960
00000000006b0940	mov	x20, x1
00000000006b0944	mov	x0, x19
00000000006b0948	bl	__ZN6ccBondaSERKS_
00000000006b094c	add	x1, x20, #0x30
00000000006b0950	add	x0, x19, #0x30
00000000006b0954	bl	__ZN5ccSetaSERKS_
00000000006b0958	ldr	w8, [x20, #0x88]
00000000006b095c	str	w8, [x19, #0x88]
00000000006b0960	mov	x0, x19
00000000006b0964	ldp	x29, x30, [sp, #0x10]
00000000006b0968	ldp	x20, x19, [sp], #0x20
00000000006b096c	ret
```

### `ccQueryBond::Clone() const`

- **符号原名**：`__ZNK11ccQueryBond5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000006be844	stp	x20, x19, [sp, #-0x20]!
00000000006be848	stp	x29, x30, [sp, #0x10]
00000000006be84c	add	x29, sp, #0x10
00000000006be850	mov	x20, x0
00000000006be854	mov	w0, #0x90
00000000006be858	bl	0x889298 ; symbol stub for: __Znwm
00000000006be85c	mov	x19, x0
00000000006be860	mov	x1, x20
00000000006be864	bl	__ZN11ccQueryBondC2ERKS_
00000000006be868	mov	x0, x19
00000000006be86c	ldp	x29, x30, [sp, #0x10]
00000000006be870	ldp	x20, x19, [sp], #0x20
00000000006be874	ret
00000000006be878	mov	x20, x0
00000000006be87c	mov	x0, x19
00000000006be880	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006be884	mov	x0, x20
00000000006be888	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryBond::~ccQueryBond()`

- **符号原名**：`__ZN11ccQueryBondD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006be808	stp	x20, x19, [sp, #-0x20]!
00000000006be80c	stp	x29, x30, [sp, #0x10]
00000000006be810	add	x29, sp, #0x10
00000000006be814	mov	x19, x0
00000000006be818	adrp	x8, 791 ; 0x9d5000
00000000006be81c	add	x8, x8, #0x7c8
00000000006be820	str	x8, [x0], #0x30
00000000006be824	bl	__ZN5ccSetD1Ev
00000000006be828	mov	x0, x19
00000000006be82c	bl	__ZN8ccObjectD2Ev
00000000006be830	ldp	x29, x30, [sp, #0x10]
00000000006be834	ldp	x20, x19, [sp], #0x20
00000000006be838	b	0x889280 ; symbol stub for: __ZdlPv
```

### `ccQueryBond::~ccQueryBond()`

- **符号原名**：`__ZN11ccQueryBondD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000006be7d8	stp	x20, x19, [sp, #-0x20]!
00000000006be7dc	stp	x29, x30, [sp, #0x10]
00000000006be7e0	add	x29, sp, #0x10
00000000006be7e4	mov	x19, x0
00000000006be7e8	adrp	x8, 791 ; 0x9d5000
00000000006be7ec	add	x8, x8, #0x7c8
00000000006be7f0	str	x8, [x0], #0x30
00000000006be7f4	bl	__ZN5ccSetD1Ev
00000000006be7f8	mov	x0, x19
00000000006be7fc	ldp	x29, x30, [sp, #0x10]
00000000006be800	ldp	x20, x19, [sp], #0x20
00000000006be804	b	__ZN8ccObjectD2Ev
```

### `ccQueryBond::ShouldBeQueryBondType() const`

- **符号原名**：`__ZNK11ccQueryBond21ShouldBeQueryBondTypeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000006b3eb8	ldr	w8, [x0, #0x80]
00000000006b3ebc	cmn	w8, #0x1
00000000006b3ec0	b.eq	0x6b3ecc
00000000006b3ec4	mov	w0, #0x1
00000000006b3ec8	ret
00000000006b3ecc	ldr	w8, [x0, #0x88]
00000000006b3ed0	cmp	w8, #0x0
00000000006b3ed4	cset	w0, ne
00000000006b3ed8	ret
```

