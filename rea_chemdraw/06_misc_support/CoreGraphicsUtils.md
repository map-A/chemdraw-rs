# 类反汇编规范：`CoreGraphicsUtils`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CoreGraphicsUtils::CurRectToCGRect(cs::RectTemplate<int> const&)` | 13 | Medium |
| `CoreGraphicsUtils::CGRectToCurRect(CGRect const&)` | 11 | Medium |
| `CoreGraphicsUtils::InternRectToCGRect(cs::RectTemplate<double> const&, DocScale const*)` | 38 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CoreGraphicsUtils::InternRectToCGRect(cs::RectTemplate<double> const&, DocScale const*)`

- **符号原名**：`__ZN17CoreGraphicsUtils18InternRectToCGRectERKN2cs12RectTemplateIdEEPK8DocScale`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000004a1be0	stp	d11, d10, [sp, #-0x40]!
00000000004a1be4	stp	d9, d8, [sp, #0x10]
00000000004a1be8	stp	x20, x19, [sp, #0x20]
00000000004a1bec	stp	x29, x30, [sp, #0x30]
00000000004a1bf0	add	x29, sp, #0x30
00000000004a1bf4	mov	x19, x0
00000000004a1bf8	ldr	d8, [x0]
00000000004a1bfc	cbz	x1, 0x4a1c48
00000000004a1c00	mov	x20, x1
00000000004a1c04	mov	x0, x1
00000000004a1c08	fmov	d0, d8
00000000004a1c0c	bl	__ZNK8DocScale18InternToPortYCoordEd
00000000004a1c10	fmov	d8, d0
00000000004a1c14	ldr	d0, [x19, #0x8]
00000000004a1c18	mov	x0, x20
00000000004a1c1c	bl	__ZNK8DocScale18InternToPortXCoordEd
00000000004a1c20	fmov	d9, d0
00000000004a1c24	ldr	d0, [x19, #0x18]
00000000004a1c28	mov	x0, x20
00000000004a1c2c	bl	__ZNK8DocScale18InternToPortXCoordEd
00000000004a1c30	fsub	d10, d0, d9
00000000004a1c34	ldr	d0, [x19, #0x10]
00000000004a1c38	mov	x0, x20
00000000004a1c3c	bl	__ZNK8DocScale18InternToPortYCoordEd
00000000004a1c40	fsub	d3, d0, d8
00000000004a1c44	b	0x4a1c58
00000000004a1c48	ldp	d1, d0, [x19, #0x10]
00000000004a1c4c	ldr	d9, [x19, #0x8]
00000000004a1c50	fsub	d10, d0, d9
00000000004a1c54	fsub	d3, d1, d8
00000000004a1c58	fmov	d0, d9
00000000004a1c5c	fmov	d1, d8
00000000004a1c60	fmov	d2, d10
00000000004a1c64	ldp	x29, x30, [sp, #0x30]
00000000004a1c68	ldp	x20, x19, [sp, #0x20]
00000000004a1c6c	ldp	d9, d8, [sp, #0x10]
00000000004a1c70	ldp	d11, d10, [sp], #0x40
00000000004a1c74	ret
```

### `CoreGraphicsUtils::CurRectToCGRect(cs::RectTemplate<int> const&)`

- **符号原名**：`__ZN17CoreGraphicsUtils15CurRectToCGRectERKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000004a1b80	ldp	w9, w8, [x0]
00000000004a1b84	ldp	w11, w10, [x0, #0x8]
00000000004a1b88	sub	w11, w11, w9
00000000004a1b8c	cmp	w11, #0x1
00000000004a1b90	cset	w12, gt
00000000004a1b94	sub	w11, w11, w12
00000000004a1b98	scvtf	d3, w11
00000000004a1b9c	sub	w10, w10, w8
00000000004a1ba0	scvtf	d2, w10
00000000004a1ba4	add	w9, w9, #0x1
00000000004a1ba8	scvtf	d1, w9
00000000004a1bac	scvtf	d0, w8
00000000004a1bb0	ret
```

### `CoreGraphicsUtils::CGRectToCurRect(CGRect const&)`

- **符号原名**：`__ZN17CoreGraphicsUtils15CGRectToCurRectERK6CGRect`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000004a1bb4	ldp	q0, q1, [x0]
00000000004a1bb8	mov	d2, v0[1]
00000000004a1bbc	fcvtzs	w9, d2
00000000004a1bc0	fcvtzs	w10, d0
00000000004a1bc4	fadd.2d	v0, v0, v1
00000000004a1bc8	fcvtzs.2d	v0, v0
00000000004a1bcc	xtn.2s	v0, v0
00000000004a1bd0	stp	w9, w10, [x8]
00000000004a1bd4	rev64.2s	v0, v0
00000000004a1bd8	str	d0, [x8, #0x8]
00000000004a1bdc	ret
```

