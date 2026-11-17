# 类反汇编规范：`ccAngle`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccAngle::GetEqualityTolerance()` | 3 | Trivial/Inline |
| `ccAngle::IsAboutEqualTo(ccAngle const&, double const&, bool) const` | 32 | Medium |
| `ccAngle::Separation(ccAngle const&, ccAngle const&, bool*)` | 18 | Medium |
| `ccAngle::Reflect(ccAngle const&)` | 22 | Medium |
| `ccAngle::operator==(double const&) const` | 31 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccAngle::IsAboutEqualTo(ccAngle const&, double const&, bool) const`

- **符号原名**：`__ZNK7ccAngle14IsAboutEqualToERKS_RKdb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
0000000000016dc8	ldr	d0, [x1]
0000000000016dcc	ldr	d1, [x0]
0000000000016dd0	fsub	d1, d0, d1
0000000000016dd4	adrp	x8, 2370 ; 0x958000
0000000000016dd8	ldr	d0, [x8, #0x3c8]
0000000000016ddc	fadd	d2, d1, d0
0000000000016de0	fcmp	d1, #0.0
0000000000016de4	fcsel	d2, d2, d1, mi
0000000000016de8	ldr	d1, [x2]
0000000000016dec	fcmp	d2, d1
0000000000016df0	cset	w8, mi
0000000000016df4	fsub	d3, d0, d2
0000000000016df8	fcmp	d3, d1
0000000000016dfc	cset	w9, mi
0000000000016e00	orr	w0, w8, w9
0000000000016e04	tbnz	w0, #0x0, 0x16e44
0000000000016e08	cbz	w3, 0x16e44
0000000000016e0c	adrp	x8, 2370 ; 0x958000
0000000000016e10	ldr	d3, [x8, #0x3d0]
0000000000016e14	fadd	d2, d2, d3
0000000000016e18	adrp	x8, 2370 ; 0x958000
0000000000016e1c	ldr	d3, [x8, #0x3d8]
0000000000016e20	fadd	d3, d2, d3
0000000000016e24	fcmp	d2, d0
0000000000016e28	fcsel	d2, d3, d2, gt
0000000000016e2c	fcmp	d2, d1
0000000000016e30	cset	w8, mi
0000000000016e34	fsub	d0, d0, d2
0000000000016e38	fcmp	d0, d1
0000000000016e3c	cset	w9, mi
0000000000016e40	orr	w0, w8, w9
0000000000016e44	ret
```

### `ccAngle::operator==(double const&) const`

- **符号原名**：`__ZNK7ccAngleeqERKd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000005ba4e4	sub	sp, sp, #0x30
00000000005ba4e8	stp	x20, x19, [sp, #0x10]
00000000005ba4ec	stp	x29, x30, [sp, #0x20]
00000000005ba4f0	add	x29, sp, #0x20
00000000005ba4f4	mov	x19, x0
00000000005ba4f8	ldr	d0, [x1]
00000000005ba4fc	adrp	x8, 926 ; 0x958000
00000000005ba500	ldr	d1, [x8, #0x3c8]
00000000005ba504	fcmp	d0, d1
00000000005ba508	b.lt	0x5ba528
00000000005ba50c	adrp	x8, 926 ; 0x958000
00000000005ba510	ldr	d2, [x8, #0x3d8]
00000000005ba514	fadd	d0, d0, d2
00000000005ba518	fcmp	d0, d1
00000000005ba51c	b.ge	0x5ba514
00000000005ba520	b	0x5ba528
00000000005ba524	fadd	d0, d0, d1
00000000005ba528	fcmp	d0, #0.0
00000000005ba52c	b.mi	0x5ba524
00000000005ba530	str	d0, [sp]
00000000005ba534	bl	__ZN7ccAngle20GetEqualityToleranceEv
00000000005ba538	str	d0, [sp, #0x8]
00000000005ba53c	mov	x1, sp
00000000005ba540	add	x2, sp, #0x8
00000000005ba544	mov	x0, x19
00000000005ba548	mov	w3, #0x0
00000000005ba54c	bl	__ZNK7ccAngle14IsAboutEqualToERKS_RKdb
00000000005ba550	ldp	x29, x30, [sp, #0x20]
00000000005ba554	ldp	x20, x19, [sp, #0x10]
00000000005ba558	add	sp, sp, #0x30
00000000005ba55c	ret
```

### `ccAngle::Reflect(ccAngle const&)`

- **符号原名**：`__ZN7ccAngle7ReflectERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
0000000000016e90	ldr	d1, [x0]
0000000000016e94	ldr	d0, [x1]
0000000000016e98	fsub	d1, d1, d0
0000000000016e9c	adrp	x8, 2370 ; 0x958000
0000000000016ea0	ldr	d2, [x8, #0x3c8]
0000000000016ea4	fcmp	d1, d2
0000000000016ea8	b.lt	0x16ec8
0000000000016eac	adrp	x8, 2370 ; 0x958000
0000000000016eb0	ldr	d3, [x8, #0x3d8]
0000000000016eb4	fadd	d1, d1, d3
0000000000016eb8	fcmp	d1, d2
0000000000016ebc	b.ge	0x16eb4
0000000000016ec0	b	0x16ec8
0000000000016ec4	fadd	d1, d1, d2
0000000000016ec8	fcmp	d1, #0.0
0000000000016ecc	b.mi	0x16ec4
0000000000016ed0	fsub	d0, d0, d1
0000000000016ed4	fadd	d1, d0, d2
0000000000016ed8	fcmp	d0, #0.0
0000000000016edc	fcsel	d0, d1, d0, mi
0000000000016ee0	str	d0, [x0]
0000000000016ee4	ret
```

### `ccAngle::Separation(ccAngle const&, ccAngle const&, bool*)`

- **符号原名**：`__ZN7ccAngle10SeparationERKS_S1_Pb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000016e48	ldr	d0, [x1]
0000000000016e4c	ldr	d1, [x0]
0000000000016e50	fsub	d0, d0, d1
0000000000016e54	adrp	x9, 2370 ; 0x958000
0000000000016e58	ldr	d1, [x9, #0x3c8]
0000000000016e5c	fadd	d2, d0, d1
0000000000016e60	fcmp	d0, #0.0
0000000000016e64	fcsel	d0, d2, d0, mi
0000000000016e68	fsub	d1, d1, d0
0000000000016e6c	adrp	x9, 2370 ; 0x958000
0000000000016e70	ldr	d2, [x9, #0x3d0]
0000000000016e74	fcmp	d0, d2
0000000000016e78	fcsel	d0, d0, d1, mi
0000000000016e7c	str	d0, [x8]
0000000000016e80	cbz	x2, 0x16e8c
0000000000016e84	cset	w8, mi
0000000000016e88	strb	w8, [x2]
0000000000016e8c	ret
```

