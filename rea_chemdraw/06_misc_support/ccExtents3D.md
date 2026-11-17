# 类反汇编规范：`ccExtents3D`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccExtents3D::operator|=(ccExtents3D const&)` | 28 | Medium |
| `ccExtents3D::Divide(ccExtents3D const&, double const&) const` | 33 | Complex |
| `ccExtents3D::Dump(char const*, char const*) const` | 45 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccExtents3D::Dump(char const*, char const*) const`

- **符号原名**：`__ZNK11ccExtents3D4DumpEPKcS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
000000000070c8d0	sub	sp, sp, #0x50
000000000070c8d4	stp	x22, x21, [sp, #0x20]
000000000070c8d8	stp	x20, x19, [sp, #0x30]
000000000070c8dc	stp	x29, x30, [sp, #0x40]
000000000070c8e0	add	x29, sp, #0x40
000000000070c8e4	mov	x19, x2
000000000070c8e8	mov	x20, x0
000000000070c8ec	cbz	x1, 0x70c8fc
000000000070c8f0	adrp	x0, 745 ; 0x9f5000
000000000070c8f4	add	x0, x0, #0x968
000000000070c8f8	bl	__ZN8ccOutputlsEPKc
000000000070c8fc	adrp	x21, 745 ; 0x9f5000
000000000070c900	add	x21, x21, #0x968
000000000070c904	mov	x0, x21
000000000070c908	mov	w1, #0x5b
000000000070c90c	bl	__ZN8ccOutputlsEc
000000000070c910	ldr	d0, [x20, #0x20]
000000000070c914	ldr	q1, [x20]
000000000070c918	ext.16b	v1, v1, v1, #0x8
000000000070c91c	str	q1, [sp]
000000000070c920	str	d0, [sp, #0x10]
000000000070c924	mov	x0, sp
000000000070c928	mov	x1, #0x0
000000000070c92c	mov	x2, x19
000000000070c930	bl	__ZNK9ccPoint3D4DumpEPKcS1_
000000000070c934	adrp	x1, 580 ; 0x950000
000000000070c938	add	x1, x1, #0x858 ; literal pool for: "]..["
000000000070c93c	mov	x0, x21
000000000070c940	bl	__ZN8ccOutputlsEPKc
000000000070c944	ldr	d0, [x20, #0x28]
000000000070c948	ldr	q1, [x20, #0x10]
000000000070c94c	ext.16b	v1, v1, v1, #0x8
000000000070c950	str	q1, [sp]
000000000070c954	str	d0, [sp, #0x10]
000000000070c958	mov	x0, sp
000000000070c95c	mov	x1, #0x0
000000000070c960	mov	x2, x19
000000000070c964	bl	__ZNK9ccPoint3D4DumpEPKcS1_
000000000070c968	mov	x0, x21
000000000070c96c	mov	w1, #0x5d
000000000070c970	ldp	x29, x30, [sp, #0x40]
000000000070c974	ldp	x20, x19, [sp, #0x30]
000000000070c978	ldp	x22, x21, [sp, #0x20]
000000000070c97c	add	sp, sp, #0x50
000000000070c980	b	__ZN8ccOutputlsEc
```

### `ccExtents3D::Divide(ccExtents3D const&, double const&) const`

- **符号原名**：`__ZNK11ccExtents3D6DivideERKS_RKd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
0000000000386894	ldp	d1, d0, [x0, #0x20]
0000000000386898	fsub	d0, d0, d1
000000000038689c	ldp	d2, d1, [x1, #0x20]
00000000003868a0	fsub	d1, d1, d2
00000000003868a4	ldr	d2, [x2]
00000000003868a8	ldp	q4, q3, [x0]
00000000003868ac	fsub.2d	v3, v3, v4
00000000003868b0	ldp	q5, q4, [x1]
00000000003868b4	fsub.2d	v4, v4, v5
00000000003868b8	fcmlt.2d	v5, v4, #0.0
00000000003868bc	fneg.2d	v6, v4
00000000003868c0	bsl.16b	v5, v6, v4
00000000003868c4	mov	x9, #0xbdbb
00000000003868c8	movk	x9, #0xd9d7, lsl #16
00000000003868cc	movk	x9, #0x7cdf, lsl #32
00000000003868d0	movk	x9, #0x3ddb, lsl #48
00000000003868d4	dup.2d	v6, x9
00000000003868d8	fcmge.2d	v5, v6, v5
00000000003868dc	dup.2d	v6, v2[0]
00000000003868e0	bit.16b	v4, v6, v5
00000000003868e4	fdiv.2d	v3, v3, v4
00000000003868e8	ext.16b	v3, v3, v3, #0x8
00000000003868ec	str	q3, [x8]
00000000003868f0	fneg	d3, d1
00000000003868f4	fcmp	d1, #0.0
00000000003868f8	fcsel	d3, d3, d1, mi
00000000003868fc	adrp	x9, 1492 ; 0x95a000
0000000000386900	ldr	d4, [x9, #0x688]
0000000000386904	fcmp	d3, d4
0000000000386908	fcsel	d1, d2, d1, ls
000000000038690c	fdiv	d0, d0, d1
0000000000386910	str	d0, [x8, #0x10]
0000000000386914	ret
```

### `ccExtents3D::operator|=(ccExtents3D const&)`

- **符号原名**：`__ZN11ccExtents3DoRERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000002c21b8	ldr	d0, [x1]
00000000002c21bc	ldp	d1, d2, [x0]
00000000002c21c0	fcmp	d0, d1
00000000002c21c4	fcsel	d0, d0, d1, mi
00000000002c21c8	str	d0, [x0]
00000000002c21cc	ldr	d0, [x1, #0x8]
00000000002c21d0	fcmp	d0, d2
00000000002c21d4	fcsel	d0, d0, d2, mi
00000000002c21d8	str	d0, [x0, #0x8]
00000000002c21dc	ldr	d0, [x1, #0x10]
00000000002c21e0	ldp	d1, d2, [x0, #0x10]
00000000002c21e4	fcmp	d1, d0
00000000002c21e8	fcsel	d0, d0, d1, mi
00000000002c21ec	str	d0, [x0, #0x10]
00000000002c21f0	ldr	d0, [x1, #0x18]
00000000002c21f4	fcmp	d2, d0
00000000002c21f8	fcsel	d0, d0, d2, mi
00000000002c21fc	str	d0, [x0, #0x18]
00000000002c2200	ldr	d0, [x1, #0x20]
00000000002c2204	ldp	d1, d2, [x0, #0x20]
00000000002c2208	fcmp	d0, d1
00000000002c220c	fcsel	d0, d0, d1, mi
00000000002c2210	str	d0, [x0, #0x20]
00000000002c2214	ldr	d0, [x1, #0x28]
00000000002c2218	fcmp	d2, d0
00000000002c221c	fcsel	d0, d0, d2, mi
00000000002c2220	str	d0, [x0, #0x28]
00000000002c2224	ret
```

