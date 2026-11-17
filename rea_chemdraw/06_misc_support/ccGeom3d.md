# 类反汇编规范：`ccGeom3d`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：20

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccGeom3d::Clone() const` | 18 | Medium |
| `ccGeom3d::Validate(ccValidationPacket&, int)` | 255 | Complex |
| `ccGeom3d::ccGeom3d(ccGeom3d::GeometryType)` | 38 | Complex |
| `ccGeom3d::ccGeom3d(ccGeom3d::GeometryType)` | 1 | Trivial/Inline |
| `ccGeom3d::ccGeom3d(ccAtom const&, ccGeom3d::GeometryType)` | 35 | Complex |
| `ccGeom3d::ccGeom3d(ccAtom const&, ccGeom3d::GeometryType)` | 1 | Trivial/Inline |
| `ccGeom3d::~ccGeom3d()` | 24 | Medium |
| `ccGeom3d::~ccGeom3d()` | 1 | Trivial/Inline |
| `ccGeom3d::~ccGeom3d()` | 5 | Medium |
| `ccGeom3d::ccGeom3d(ccGeom3d const&)` | 37 | Complex |
| `ccGeom3d::ccGeom3d(ccGeom3d const&)` | 1 | Trivial/Inline |
| `ccGeom3d::operator=(ccGeom3d const&)` | 13 | Medium |
| `ccGeom3d::OnChangeExternalAtomNumbering(std::__1::vector<int, std::__1::allocator<int>> const&)` | 59 | Complex |
| `ccGeom3d::OnChangeExternalAtomNumbering(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)` | 89 | Complex |
| `ccGeom3d::OnChangeExternalAtomNumbering(int, ccSet const&)` | 34 | Complex |
| `ccGeom3d::FindAtomsReferenced() const` | 19 | Medium |
| `ccGeom3d::GeomRefType(ccAtom const*)` | 32 | Medium |
| `ccGeom3d::ObjType() const` | 2 | Trivial/Inline |
| `ccGeom3d::IsGeom3D() const` | 2 | Trivial/Inline |
| `ccGeom3d::MightChangeExternalAtomNumbering() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccGeom3d::Validate(ccValidationPacket&, int)`

- **符号原名**：`__ZN8ccGeom3d8ValidateER18ccValidationPacketi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：255 行

```asm
00000000006b2b60	sub	sp, sp, #0x80
00000000006b2b64	stp	x28, x27, [sp, #0x20]
00000000006b2b68	stp	x26, x25, [sp, #0x30]
00000000006b2b6c	stp	x24, x23, [sp, #0x40]
00000000006b2b70	stp	x22, x21, [sp, #0x50]
00000000006b2b74	stp	x20, x19, [sp, #0x60]
00000000006b2b78	stp	x29, x30, [sp, #0x70]
00000000006b2b7c	add	x29, sp, #0x70
00000000006b2b80	mov	x22, x2
00000000006b2b84	mov	x20, x1
00000000006b2b88	mov	x21, x0
00000000006b2b8c	adrp	x8, 754 ; 0x9a4000
00000000006b2b90	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006b2b94	ldr	x8, [x8]
00000000006b2b98	str	x8, [sp, #0x18]
00000000006b2b9c	ldr	x8, [x0]
00000000006b2ba0	ldr	x8, [x8, #0xa0]
00000000006b2ba4	blr	x8
00000000006b2ba8	mov	x19, x20
00000000006b2bac	ldr	x9, [x19, #0x18]!
00000000006b2bb0	cbz	x9, 0x6b2bf4
00000000006b2bb4	mov	x8, x0
00000000006b2bb8	ldr	x9, [sp, #0x18]
00000000006b2bbc	adrp	x10, 754 ; 0x9a4000
00000000006b2bc0	ldr	x10, [x10, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006b2bc4	ldr	x10, [x10]
00000000006b2bc8	cmp	x10, x9
00000000006b2bcc	b.ne	0x6b2f2c
00000000006b2bd0	mov	x0, x8
00000000006b2bd4	ldp	x29, x30, [sp, #0x70]
00000000006b2bd8	ldp	x20, x19, [sp, #0x60]
00000000006b2bdc	ldp	x22, x21, [sp, #0x50]
00000000006b2be0	ldp	x24, x23, [sp, #0x40]
00000000006b2be4	ldp	x26, x25, [sp, #0x30]
00000000006b2be8	ldp	x28, x27, [sp, #0x20]
00000000006b2bec	add	sp, sp, #0x80
00000000006b2bf0	ret
00000000006b2bf4	ldr	w23, [x21, #0x14]
00000000006b2bf8	cmp	w23, #0xf0
00000000006b2bfc	b.ne	0x6b2ce0
00000000006b2c00	ldr	w23, [x21, #0x60]
00000000006b2c04	cmn	w23, #0x9
00000000006b2c08	b.ls	0x6b2d28
00000000006b2c0c	add	w8, w23, #0x8
00000000006b2c10	mov	w9, #0xe5
00000000006b2c14	lsr	x9, x9, x8
00000000006b2c18	tbnz	w9, #0x0, 0x6b2d98
00000000006b2c1c	mov	w23, #0x0
00000000006b2c20	mov	w9, w23
00000000006b2c24	add	x8, sp, #0x8
00000000006b2c28	mov	x10, x9
00000000006b2c2c	str	xzr, [x8, x9, lsl #3]
00000000006b2c30	mov	w9, #0x1
00000000006b2c34	cbz	x10, 0x6b2c28
00000000006b2c38	ldr	w8, [x21, #0x60]
00000000006b2c3c	add	w9, w8, #0x5
00000000006b2c40	cmp	w9, #0x1
00000000006b2c44	b.hi	0x6b2e28
00000000006b2c48	add	x23, x21, #0x78
00000000006b2c4c	mov	x0, x23
00000000006b2c50	mov	w1, #-0x1
00000000006b2c54	bl	__ZNK5ccSet7NextMemEi
00000000006b2c58	cmn	w0, #0x1
00000000006b2c5c	b.eq	0x6b2c98
00000000006b2c60	mov	x24, x0
00000000006b2c64	tbnz	w24, #0x1f, 0x6b2e90
00000000006b2c68	ldr	x0, [x20, #0x8]
00000000006b2c6c	ldr	x8, [x0]
00000000006b2c70	ldr	x8, [x8, #0x130]
00000000006b2c74	blr	x8
00000000006b2c78	cmp	w0, w24
00000000006b2c7c	b.le	0x6b2e90
00000000006b2c80	mov	x0, x23
00000000006b2c84	mov	x1, x24
00000000006b2c88	bl	__ZNK5ccSet7NextMemEi
00000000006b2c8c	mov	x24, x0
00000000006b2c90	cmn	w0, #0x1
00000000006b2c94	b.ne	0x6b2c64
00000000006b2c98	ldr	w0, [x21, #0xcc]
00000000006b2c9c	tbz	w0, #0x1f, 0x6b2cac
00000000006b2ca0	mov	x0, x23
00000000006b2ca4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006b2ca8	str	w0, [x21, #0xcc]
00000000006b2cac	ldr	w8, [x21, #0x60]
00000000006b2cb0	cmn	w8, #0x4
00000000006b2cb4	mov	w9, #0x2
00000000006b2cb8	cinc	w9, w9, ne
00000000006b2cbc	cmp	w0, w9
00000000006b2cc0	b.ge	0x6b2e28
00000000006b2cc4	mov	w0, #0x60
00000000006b2cc8	bl	0x889298 ; symbol stub for: __Znwm
00000000006b2ccc	mov	x20, x0
00000000006b2cd0	adrp	x1, 650 ; 0x93c000
00000000006b2cd4	add	x1, x1, #0x7ea ; literal pool for: "Geometry must reference atoms"
00000000006b2cd8	bl	__ZN5ccErrC1EPKcz
00000000006b2cdc	b	0x6b2eac
00000000006b2ce0	mov	w0, #0x60
00000000006b2ce4	bl	0x889298 ; symbol stub for: __Znwm
00000000006b2ce8	mov	x22, x0
00000000006b2cec	str	x23, [sp]
00000000006b2cf0	adrp	x1, 650 ; 0x93c000
00000000006b2cf4	add	x1, x1, #0x774 ; literal pool for: "Geometry had unexpected atom type %d"
00000000006b2cf8	bl	__ZN5ccErrC1EPKcz
00000000006b2cfc	mov	x0, x19
00000000006b2d00	mov	x1, x22
00000000006b2d04	bl	__Z6SetFREPP5ccErrS0_
00000000006b2d08	ldrb	w8, [x20, #0x10]
00000000006b2d0c	cbz	w8, 0x6b2d84
00000000006b2d10	mov	w8, #0xf0
00000000006b2d14	str	w8, [x21, #0x14]
00000000006b2d18	ldr	x9, [x20, #0x20]
00000000006b2d1c	mov	w8, #0x1
00000000006b2d20	strb	w8, [x9]
00000000006b2d24	b	0x6b2bb8
00000000006b2d28	mov	w0, #0x60
00000000006b2d2c	bl	0x889298 ; symbol stub for: __Znwm
00000000006b2d30	mov	x20, x0
00000000006b2d34	str	x23, [sp]
00000000006b2d38	adrp	x1, 650 ; 0x93c000
00000000006b2d3c	add	x1, x1, #0x799 ; literal pool for: "Geometry has nonsensical type %d"
00000000006b2d40	bl	__ZN5ccErrC1EPKcz
00000000006b2d44	ldr	x8, [sp, #0x18]
00000000006b2d48	adrp	x9, 754 ; 0x9a4000
00000000006b2d4c	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006b2d50	ldr	x9, [x9]
00000000006b2d54	cmp	x9, x8
00000000006b2d58	b.ne	0x6b2f2c
00000000006b2d5c	mov	x0, x19
00000000006b2d60	mov	x1, x20
00000000006b2d64	ldp	x29, x30, [sp, #0x70]
00000000006b2d68	ldp	x20, x19, [sp, #0x60]
00000000006b2d6c	ldp	x22, x21, [sp, #0x50]
00000000006b2d70	ldp	x24, x23, [sp, #0x40]
00000000006b2d74	ldp	x26, x25, [sp, #0x30]
00000000006b2d78	ldp	x28, x27, [sp, #0x20]
00000000006b2d7c	add	sp, sp, #0x80
00000000006b2d80	b	__Z6SetFREPP5ccErrS0_
00000000006b2d84	ldr	x8, [x20, #0x20]
00000000006b2d88	ldrb	w8, [x8]
00000000006b2d8c	cmp	w8, #0x0
00000000006b2d90	cset	w8, ne
00000000006b2d94	b	0x6b2bb8
00000000006b2d98	adrp	x9, 695 ; 0x969000
00000000006b2d9c	add	x9, x9, #0xfd0
00000000006b2da0	ldr	w8, [x9, w8, uxtw #2]
00000000006b2da4	add	x27, x21, #0x64
00000000006b2da8	cmp	w8, #0x1
00000000006b2dac	csinc	w23, w8, wzr, gt
00000000006b2db0	add	x28, sp, #0x8
00000000006b2db4	adrp	x24, 803 ; 0x9d5000
00000000006b2db8	add	x24, x24, #0x990
00000000006b2dbc	mov	x26, x23
00000000006b2dc0	ldr	w25, [x27]
00000000006b2dc4	tbnz	w25, #0x1f, 0x6b2e70
00000000006b2dc8	ldr	x0, [x20, #0x8]
00000000006b2dcc	ldr	x8, [x0]
00000000006b2dd0	ldr	x8, [x8, #0x130]
00000000006b2dd4	blr	x8
00000000006b2dd8	cmp	w0, w25
00000000006b2ddc	b.le	0x6b2e70
00000000006b2de0	ldr	x0, [x20, #0x8]
00000000006b2de4	ldr	x8, [x0]
00000000006b2de8	ldr	x8, [x8, #0x190]
00000000006b2dec	mov	x1, x25
00000000006b2df0	blr	x8
00000000006b2df4	cbz	x0, 0x6b2e0c
00000000006b2df8	adrp	x1, 803 ; 0x9d5000
00000000006b2dfc	add	x1, x1, #0x808
00000000006b2e00	mov	x2, x24
00000000006b2e04	mov	x3, #0x0
00000000006b2e08	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006b2e0c	str	x0, [x28], #0x8
00000000006b2e10	add	x27, x27, #0x4
00000000006b2e14	subs	x26, x26, #0x1
00000000006b2e18	b.ne	0x6b2dc0
00000000006b2e1c	cmp	w23, #0x1
00000000006b2e20	b.ls	0x6b2c20
00000000006b2e24	b	0x6b2c38
00000000006b2e28	add	w8, w8, #0x8
00000000006b2e2c	cmp	w8, #0x5
00000000006b2e30	b.hi	0x6b2f0c
00000000006b2e34	adrp	x9, 695 ; 0x969000
00000000006b2e38	add	x9, x9, #0xfc4
00000000006b2e3c	adr	x10, #16
00000000006b2e40	ldrb	w11, [x9, x8]
00000000006b2e44	add	x10, x10, x11, lsl #2
00000000006b2e48	br	x10
00000000006b2e4c	ldr	x8, [sp, #0x10]
00000000006b2e50	cbz	x8, 0x6b2e64
00000000006b2e54	ldr	w8, [x8, #0x60]
00000000006b2e58	and	w8, w8, #0xfffffffe
00000000006b2e5c	cmn	w8, #0x6
00000000006b2e60	b.eq	0x6b2f0c
00000000006b2e64	adrp	x2, 650 ; 0x93c000
00000000006b2e68	add	x2, x2, #0x80f ; literal pool for: "plane"
00000000006b2e6c	b	0x6b2f1c
00000000006b2e70	mov	w0, #0x60
00000000006b2e74	bl	0x889298 ; symbol stub for: __Znwm
00000000006b2e78	mov	x20, x0
00000000006b2e7c	str	x25, [sp]
00000000006b2e80	adrp	x1, 650 ; 0x93c000
00000000006b2e84	add	x1, x1, #0x7ba ; literal pool for: "Geometry references non-existent atom number %d"
00000000006b2e88	bl	__ZN5ccErrC1EPKcz
00000000006b2e8c	b	0x6b2eac
00000000006b2e90	mov	w0, #0x60
00000000006b2e94	bl	0x889298 ; symbol stub for: __Znwm
00000000006b2e98	mov	x20, x0
00000000006b2e9c	str	x22, [sp]
00000000006b2ea0	adrp	x1, 650 ; 0x93c000
00000000006b2ea4	add	x1, x1, #0x7ba ; literal pool for: "Geometry references non-existent atom number %d"
00000000006b2ea8	bl	__ZN5ccErrC1EPKcz
00000000006b2eac	mov	x0, x19
00000000006b2eb0	mov	x1, x20
00000000006b2eb4	bl	__Z6SetFREPP5ccErrS0_
00000000006b2eb8	b	0x6b2bb4
00000000006b2ebc	add	x0, x21, #0xd0
00000000006b2ec0	mov	x1, x20
00000000006b2ec4	mov	w2, #-0x1
00000000006b2ec8	bl	__ZN15ccVarAttachAtom8ValidateER18ccValidationPacketi
00000000006b2ecc	cbnz	w0, 0x6b2f0c
00000000006b2ed0	mov	w8, #0x0
00000000006b2ed4	b	0x6b2bb8
00000000006b2ed8	ldr	x8, [sp, #0x10]
00000000006b2edc	cbz	x8, 0x6b2eec
00000000006b2ee0	ldr	w8, [x8, #0x60]
00000000006b2ee4	cmn	w8, #0x4
00000000006b2ee8	b.eq	0x6b2f0c
00000000006b2eec	adrp	x2, 614 ; 0x918000
00000000006b2ef0	add	x2, x2, #0x2dc ; literal pool for: "line"
00000000006b2ef4	b	0x6b2f1c
00000000006b2ef8	ldr	x8, [sp, #0x10]
00000000006b2efc	cbz	x8, 0x6b2f14
00000000006b2f00	ldr	w8, [x8, #0x60]
00000000006b2f04	cmn	w8, #0x8
00000000006b2f08	b.ne	0x6b2f14
00000000006b2f0c	mov	w8, #0x1
00000000006b2f10	b	0x6b2bb8
00000000006b2f14	adrp	x2, 650 ; 0x93c000
00000000006b2f18	add	x2, x2, #0x808 ; literal pool for: "normal"
00000000006b2f1c	mov	x0, x20
00000000006b2f20	mov	x1, x21
00000000006b2f24	bl	__ZL11BadGeomTypeR18ccValidationPacketP8ccGeom3diPKc
00000000006b2f28	b	0x6b2bb4
00000000006b2f2c	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000006b2f30	b	0x6b2f3c
00000000006b2f34	b	0x6b2f3c
00000000006b2f38	b	0x6b2f3c
00000000006b2f3c	mov	x19, x0
00000000006b2f40	mov	x0, x20
00000000006b2f44	b	0x6b2f50
; ... (truncated 5 instructions)
```

### `ccGeom3d::OnChangeExternalAtomNumbering(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)`

- **符号原名**：`__ZN8ccGeom3d29OnChangeExternalAtomNumberingERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：89 行

```asm
00000000006b4b48	sub	sp, sp, #0x90
00000000006b4b4c	stp	x22, x21, [sp, #0x60]
00000000006b4b50	stp	x20, x19, [sp, #0x70]
00000000006b4b54	stp	x29, x30, [sp, #0x80]
00000000006b4b58	add	x29, sp, #0x80
00000000006b4b5c	mov	x19, x1
00000000006b4b60	mov	x20, x0
00000000006b4b64	ldr	w8, [x0, #0x64]
00000000006b4b68	cmn	w8, #0x1
00000000006b4b6c	b.eq	0x6b4bb0
00000000006b4b70	mov	x10, x19
00000000006b4b74	ldr	x11, [x10, #0x8]!
00000000006b4b78	cbz	x11, 0x6b4bb0
00000000006b4b7c	mov	x9, x10
00000000006b4b80	ldr	w12, [x11, #0x1c]
00000000006b4b84	add	x13, x11, #0x8
00000000006b4b88	cmp	w12, w8
00000000006b4b8c	csel	x12, x13, x11, lt
00000000006b4b90	csel	x9, x9, x11, lt
00000000006b4b94	ldr	x11, [x12]
00000000006b4b98	cbnz	x11, 0x6b4b80
00000000006b4b9c	cmp	x9, x10
00000000006b4ba0	b.eq	0x6b4bb0
00000000006b4ba4	ldr	w10, [x9, #0x1c]
00000000006b4ba8	cmp	w8, w10
00000000006b4bac	b.ge	0x6b4c78
00000000006b4bb0	mov	w8, #0x0
00000000006b4bb4	ldr	w9, [x20, #0x68]
00000000006b4bb8	cmn	w9, #0x1
00000000006b4bbc	b.eq	0x6b4c00
00000000006b4bc0	mov	x11, x19
00000000006b4bc4	ldr	x12, [x11, #0x8]!
00000000006b4bc8	cbz	x12, 0x6b4c00
00000000006b4bcc	mov	x10, x11
00000000006b4bd0	ldr	w13, [x12, #0x1c]
00000000006b4bd4	add	x14, x12, #0x8
00000000006b4bd8	cmp	w13, w9
00000000006b4bdc	csel	x13, x14, x12, lt
00000000006b4be0	csel	x10, x10, x12, lt
00000000006b4be4	ldr	x12, [x13]
00000000006b4be8	cbnz	x12, 0x6b4bd0
00000000006b4bec	cmp	x10, x11
00000000006b4bf0	b.eq	0x6b4c00
00000000006b4bf4	ldr	w11, [x10, #0x1c]
00000000006b4bf8	cmp	w9, w11
00000000006b4bfc	b.ge	0x6b4c88
00000000006b4c00	mov	w9, #0x0
00000000006b4c04	ldr	w10, [x20, #0xc8]
00000000006b4c08	cmn	w10, #0x1
00000000006b4c0c	b.eq	0x6b4c40
00000000006b4c10	add	x21, x20, #0x78
00000000006b4c14	add	x8, sp, #0x8
00000000006b4c18	mov	x0, x21
00000000006b4c1c	mov	x1, x19
00000000006b4c20	bl	__Z15ccApplyMapToSetIiiE5ccSetRKS0_RKNSt3__13mapIT_T0_NS3_4lessIS5_EENS3_9allocatorINS3_4pairIKS5_S6_EEEEEE
00000000006b4c24	add	x1, sp, #0x8
00000000006b4c28	mov	x0, x21
00000000006b4c2c	bl	__ZN5ccSetaSERKS_
00000000006b4c30	add	x0, sp, #0x8
00000000006b4c34	bl	__ZN5ccSetD1Ev
00000000006b4c38	mov	w21, #0x1
00000000006b4c3c	b	0x6b4c44
00000000006b4c40	orr	w21, w8, w9
00000000006b4c44	ldr	w8, [x20, #0x60]
00000000006b4c48	cmn	w8, #0x7
00000000006b4c4c	b.ne	0x6b4c60
00000000006b4c50	add	x0, x20, #0xd0
00000000006b4c54	mov	x1, x19
00000000006b4c58	bl	__ZN15ccVarAttachAtom29OnChangeExternalAtomNumberingERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEE
00000000006b4c5c	orr	w21, w21, w0
00000000006b4c60	mov	x0, x21
00000000006b4c64	ldp	x29, x30, [sp, #0x80]
00000000006b4c68	ldp	x20, x19, [sp, #0x70]
00000000006b4c6c	ldp	x22, x21, [sp, #0x60]
00000000006b4c70	add	sp, sp, #0x90
00000000006b4c74	ret
00000000006b4c78	ldr	w8, [x9, #0x20]
00000000006b4c7c	str	w8, [x20, #0x64]
00000000006b4c80	mov	w8, #0x1
00000000006b4c84	b	0x6b4bb4
00000000006b4c88	ldr	w9, [x10, #0x20]
00000000006b4c8c	str	w9, [x20, #0x68]
00000000006b4c90	mov	w9, #0x1
00000000006b4c94	b	0x6b4c04
00000000006b4c98	mov	x19, x0
00000000006b4c9c	add	x0, sp, #0x8
00000000006b4ca0	bl	__ZN5ccSetD1Ev
00000000006b4ca4	mov	x0, x19
00000000006b4ca8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccGeom3d::OnChangeExternalAtomNumbering(std::__1::vector<int, std::__1::allocator<int>> const&)`

- **符号原名**：`__ZN8ccGeom3d29OnChangeExternalAtomNumberingERKNSt3__16vectorIiNS0_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
00000000006b4a5c	sub	sp, sp, #0x90
00000000006b4a60	stp	x22, x21, [sp, #0x60]
00000000006b4a64	stp	x20, x19, [sp, #0x70]
00000000006b4a68	stp	x29, x30, [sp, #0x80]
00000000006b4a6c	add	x29, sp, #0x80
00000000006b4a70	mov	x19, x1
00000000006b4a74	mov	x20, x0
00000000006b4a78	ldrsw	x8, [x0, #0x64]
00000000006b4a7c	cmn	w8, #0x1
00000000006b4a80	b.eq	0x6b4a94
00000000006b4a84	ldr	x9, [x19]
00000000006b4a88	ldr	w9, [x9, x8, lsl #2]
00000000006b4a8c	cmp	w8, w9
00000000006b4a90	b.ne	0x6b4a9c
00000000006b4a94	mov	w0, #0x0
00000000006b4a98	b	0x6b4aa4
00000000006b4a9c	str	w9, [x20, #0x64]
00000000006b4aa0	mov	w0, #0x1
00000000006b4aa4	ldrsw	x8, [x20, #0x68]
00000000006b4aa8	cmn	w8, #0x1
00000000006b4aac	b.eq	0x6b4ac8
00000000006b4ab0	ldr	x9, [x19]
00000000006b4ab4	ldr	w9, [x9, x8, lsl #2]
00000000006b4ab8	cmp	w8, w9
00000000006b4abc	b.eq	0x6b4ac8
00000000006b4ac0	str	w9, [x20, #0x68]
00000000006b4ac4	mov	w0, #0x1
00000000006b4ac8	ldr	w8, [x20, #0xc8]
00000000006b4acc	cmn	w8, #0x1
00000000006b4ad0	b.eq	0x6b4b04
00000000006b4ad4	add	x21, x20, #0x78
00000000006b4ad8	add	x8, sp, #0x8
00000000006b4adc	mov	x0, x21
00000000006b4ae0	mov	x1, x19
00000000006b4ae4	mov	w2, #-0x1
00000000006b4ae8	bl	__Z15ccApplyMapToSetIiE5ccSetRKS0_RKNSt3__16vectorIT_NS3_9allocatorIS5_EEEEi
00000000006b4aec	add	x1, sp, #0x8
00000000006b4af0	mov	x0, x21
00000000006b4af4	bl	__ZN5ccSetaSERKS_
00000000006b4af8	add	x0, sp, #0x8
00000000006b4afc	bl	__ZN5ccSetD1Ev
00000000006b4b00	mov	w0, #0x1
00000000006b4b04	ldr	w8, [x20, #0x60]
00000000006b4b08	cmn	w8, #0x7
00000000006b4b0c	b.ne	0x6b4b20
00000000006b4b10	add	x0, x20, #0xd0
00000000006b4b14	mov	x1, x19
00000000006b4b18	bl	__ZN15ccVarAttachAtom29OnChangeExternalAtomNumberingERKNSt3__16vectorIiNS0_9allocatorIiEEEE
00000000006b4b1c	mov	w0, #0x1
00000000006b4b20	ldp	x29, x30, [sp, #0x80]
00000000006b4b24	ldp	x20, x19, [sp, #0x70]
00000000006b4b28	ldp	x22, x21, [sp, #0x60]
00000000006b4b2c	add	sp, sp, #0x90
00000000006b4b30	ret
00000000006b4b34	mov	x19, x0
00000000006b4b38	add	x0, sp, #0x8
00000000006b4b3c	bl	__ZN5ccSetD1Ev
00000000006b4b40	mov	x0, x19
00000000006b4b44	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccGeom3d::ccGeom3d(ccGeom3d::GeometryType)`

- **符号原名**：`__ZN8ccGeom3dC2ENS_12GeometryTypeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
00000000006b47ec	stp	x22, x21, [sp, #-0x30]!
00000000006b47f0	stp	x20, x19, [sp, #0x10]
00000000006b47f4	stp	x29, x30, [sp, #0x20]
00000000006b47f8	add	x29, sp, #0x20
00000000006b47fc	mov	x20, x1
00000000006b4800	mov	x19, x0
00000000006b4804	movi	d0, #0000000000000000
00000000006b4808	movi	d1, #0000000000000000
00000000006b480c	movi	d2, #0000000000000000
00000000006b4810	mov	w1, #0xf0
00000000006b4814	bl	__ZN6ccAtomC2Eiddd
00000000006b4818	adrp	x8, 801 ; 0x9d5000
00000000006b481c	add	x8, x8, #0x8e8
00000000006b4820	str	x8, [x0]
00000000006b4824	str	w20, [x0, #0x60]
00000000006b4828	movi.2d	v0, #0xffffffffffffffff
00000000006b482c	stur	d0, [x0, #0x64]
00000000006b4830	str	xzr, [x0, #0x70]
00000000006b4834	add	x20, x0, #0x78
00000000006b4838	mov	x0, x20
00000000006b483c	mov	w1, #-0x1
00000000006b4840	bl	__ZN5ccSetC1Ei
00000000006b4844	add	x0, x19, #0xd0
00000000006b4848	bl	__ZN15ccVarAttachAtomC2Ev
00000000006b484c	mov	x0, x19
00000000006b4850	ldp	x29, x30, [sp, #0x20]
00000000006b4854	ldp	x20, x19, [sp, #0x10]
00000000006b4858	ldp	x22, x21, [sp], #0x30
00000000006b485c	ret
00000000006b4860	mov	x21, x0
00000000006b4864	mov	x0, x20
00000000006b4868	bl	__ZN5ccSetD1Ev
00000000006b486c	b	0x6b4874
00000000006b4870	mov	x21, x0
00000000006b4874	mov	x0, x19
00000000006b4878	bl	__ZN6ccAtomD2Ev
00000000006b487c	mov	x0, x21
00000000006b4880	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccGeom3d::ccGeom3d(ccGeom3d const&)`

- **符号原名**：`__ZN8ccGeom3dC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
00000000006b4990	stp	x22, x21, [sp, #-0x30]!
00000000006b4994	stp	x20, x19, [sp, #0x10]
00000000006b4998	stp	x29, x30, [sp, #0x20]
00000000006b499c	add	x29, sp, #0x20
00000000006b49a0	mov	x20, x1
00000000006b49a4	mov	x19, x0
00000000006b49a8	bl	__ZN6ccAtomC2ERKS_
00000000006b49ac	adrp	x8, 801 ; 0x9d5000
00000000006b49b0	add	x8, x8, #0x8e8
00000000006b49b4	str	x8, [x0]
00000000006b49b8	ldr	d0, [x20, #0x60]
00000000006b49bc	str	d0, [x0, #0x60]
00000000006b49c0	ldr	w8, [x20, #0x68]
00000000006b49c4	str	w8, [x0, #0x68]
00000000006b49c8	ldr	d0, [x20, #0x70]
00000000006b49cc	str	d0, [x0, #0x70]
00000000006b49d0	add	x21, x0, #0x78
00000000006b49d4	add	x1, x20, #0x78
00000000006b49d8	mov	x0, x21
00000000006b49dc	bl	__ZN5ccSetC1ERKS_
00000000006b49e0	add	x0, x19, #0xd0
00000000006b49e4	add	x1, x20, #0xd0
00000000006b49e8	bl	__ZN15ccVarAttachAtomC2ERKS_
00000000006b49ec	mov	x0, x19
00000000006b49f0	ldp	x29, x30, [sp, #0x20]
00000000006b49f4	ldp	x20, x19, [sp, #0x10]
00000000006b49f8	ldp	x22, x21, [sp], #0x30
00000000006b49fc	ret
00000000006b4a00	mov	x20, x0
00000000006b4a04	mov	x0, x21
00000000006b4a08	bl	__ZN5ccSetD1Ev
00000000006b4a0c	b	0x6b4a14
00000000006b4a10	mov	x20, x0
00000000006b4a14	mov	x0, x19
00000000006b4a18	bl	__ZN6ccAtomD2Ev
00000000006b4a1c	mov	x0, x20
00000000006b4a20	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccGeom3d::ccGeom3d(ccAtom const&, ccGeom3d::GeometryType)`

- **符号原名**：`__ZN8ccGeom3dC2ERK6ccAtomNS_12GeometryTypeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000006b4888	stp	x22, x21, [sp, #-0x30]!
00000000006b488c	stp	x20, x19, [sp, #0x10]
00000000006b4890	stp	x29, x30, [sp, #0x20]
00000000006b4894	add	x29, sp, #0x20
00000000006b4898	mov	x20, x2
00000000006b489c	mov	x19, x0
00000000006b48a0	bl	__ZN6ccAtomC2ERKS_
00000000006b48a4	adrp	x8, 801 ; 0x9d5000
00000000006b48a8	add	x8, x8, #0x8e8
00000000006b48ac	str	x8, [x0]
00000000006b48b0	str	w20, [x0, #0x60]
00000000006b48b4	movi.2d	v0, #0xffffffffffffffff
00000000006b48b8	stur	d0, [x0, #0x64]
00000000006b48bc	str	xzr, [x0, #0x70]
00000000006b48c0	add	x21, x0, #0x78
00000000006b48c4	mov	x0, x21
00000000006b48c8	mov	w1, #-0x1
00000000006b48cc	bl	__ZN5ccSetC1Ei
00000000006b48d0	add	x0, x19, #0xd0
00000000006b48d4	bl	__ZN15ccVarAttachAtomC2Ev
00000000006b48d8	str	w20, [x19, #0x14]
00000000006b48dc	mov	x0, x19
00000000006b48e0	ldp	x29, x30, [sp, #0x20]
00000000006b48e4	ldp	x20, x19, [sp, #0x10]
00000000006b48e8	ldp	x22, x21, [sp], #0x30
00000000006b48ec	ret
00000000006b48f0	mov	x20, x0
00000000006b48f4	mov	x0, x21
00000000006b48f8	bl	__ZN5ccSetD1Ev
00000000006b48fc	b	0x6b4904
00000000006b4900	mov	x20, x0
00000000006b4904	mov	x0, x19
00000000006b4908	bl	__ZN6ccAtomD2Ev
00000000006b490c	mov	x0, x20
00000000006b4910	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccGeom3d::OnChangeExternalAtomNumbering(int, ccSet const&)`

- **符号原名**：`__ZN8ccGeom3d29OnChangeExternalAtomNumberingEiRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000006b4cac	stp	x24, x23, [sp, #-0x40]!
00000000006b4cb0	stp	x22, x21, [sp, #0x10]
00000000006b4cb4	stp	x20, x19, [sp, #0x20]
00000000006b4cb8	stp	x29, x30, [sp, #0x30]
00000000006b4cbc	add	x29, sp, #0x30
00000000006b4cc0	mov	x19, x2
00000000006b4cc4	mov	x21, x1
00000000006b4cc8	mov	x22, x0
00000000006b4ccc	add	x23, x0, #0x78
00000000006b4cd0	mov	x0, x23
00000000006b4cd4	bl	__ZNK5ccSet5IsMemEi
00000000006b4cd8	mov	x20, x0
00000000006b4cdc	cbz	w0, 0x6b4cfc
00000000006b4ce0	mov	x0, x23
00000000006b4ce4	mov	x1, x21
00000000006b4ce8	mov	w2, #0x0
00000000006b4cec	bl	__ZN5ccSet6SetMemEib
00000000006b4cf0	mov	x0, x23
00000000006b4cf4	mov	x1, x19
00000000006b4cf8	bl	__ZN5ccSetpLERKS_
00000000006b4cfc	ldr	w8, [x22, #0x60]
00000000006b4d00	cmn	w8, #0x7
00000000006b4d04	b.ne	0x6b4d1c
00000000006b4d08	add	x0, x22, #0xd0
00000000006b4d0c	mov	x1, x21
00000000006b4d10	mov	x2, x19
00000000006b4d14	bl	__ZN15ccVarAttachAtom29OnChangeExternalAtomNumberingEiRK5ccSet
00000000006b4d18	orr	w20, w20, w0
00000000006b4d1c	mov	x0, x20
00000000006b4d20	ldp	x29, x30, [sp, #0x30]
00000000006b4d24	ldp	x20, x19, [sp, #0x20]
00000000006b4d28	ldp	x22, x21, [sp, #0x10]
00000000006b4d2c	ldp	x24, x23, [sp], #0x40
00000000006b4d30	ret
```

### `ccGeom3d::GeomRefType(ccAtom const*)`

- **符号原名**：`__ZN8ccGeom3d11GeomRefTypeEPK6ccAtom`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000006b4d80	stp	x20, x19, [sp, #-0x20]!
00000000006b4d84	stp	x29, x30, [sp, #0x10]
00000000006b4d88	add	x29, sp, #0x10
00000000006b4d8c	mov	x19, x8
00000000006b4d90	cbz	x0, 0x6b4dd0
00000000006b4d94	adrp	x1, 801 ; 0x9d5000
00000000006b4d98	add	x1, x1, #0x808
00000000006b4d9c	adrp	x2, 801 ; 0x9d5000
00000000006b4da0	add	x2, x2, #0x990
00000000006b4da4	mov	x3, #0x0
00000000006b4da8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006b4dac	adrp	x1, 648 ; 0x93c000
00000000006b4db0	add	x1, x1, #0x8c9 ; literal pool for: "point"
00000000006b4db4	cbz	x0, 0x6b4df0
00000000006b4db8	ldr	w8, [x0, #0x60]
00000000006b4dbc	cmn	w8, #0x4
00000000006b4dc0	b.ne	0x6b4ddc
00000000006b4dc4	adrp	x1, 612 ; 0x918000
00000000006b4dc8	add	x1, x1, #0x2dc ; literal pool for: "line"
00000000006b4dcc	b	0x6b4df0
00000000006b4dd0	adrp	x1, 648 ; 0x93c000
00000000006b4dd4	add	x1, x1, #0x8c9 ; literal pool for: "point"
00000000006b4dd8	b	0x6b4df0
00000000006b4ddc	and	w8, w8, #0xfffffffe
00000000006b4de0	adrp	x9, 648 ; 0x93c000
00000000006b4de4	add	x9, x9, #0x80f ; literal pool for: "plane"
00000000006b4de8	cmn	w8, #0x6
00000000006b4dec	csel	x1, x9, x1, eq
00000000006b4df0	mov	x0, x19
00000000006b4df4	ldp	x29, x30, [sp, #0x10]
00000000006b4df8	ldp	x20, x19, [sp], #0x20
00000000006b4dfc	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `ccGeom3d::~ccGeom3d()`

- **符号原名**：`__ZN8ccGeom3dD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000006b4918	stp	x22, x21, [sp, #-0x30]!
00000000006b491c	stp	x20, x19, [sp, #0x10]
00000000006b4920	stp	x29, x30, [sp, #0x20]
00000000006b4924	add	x29, sp, #0x20
00000000006b4928	mov	x19, x0
00000000006b492c	adrp	x8, 801 ; 0x9d5000
00000000006b4930	add	x8, x8, #0x8e8
00000000006b4934	mov	x20, x0
00000000006b4938	str	x8, [x20], #0x78
00000000006b493c	adrp	x8, 801 ; 0x9d5000
00000000006b4940	add	x8, x8, #0x830
00000000006b4944	mov	x21, x0
00000000006b4948	str	x8, [x21, #0xd0]!
00000000006b494c	add	x0, x0, #0x130
00000000006b4950	bl	__ZN5ccSetD1Ev
00000000006b4954	mov	x0, x21
00000000006b4958	bl	__ZN6ccAtomD2Ev
00000000006b495c	mov	x0, x20
00000000006b4960	bl	__ZN5ccSetD1Ev
00000000006b4964	mov	x0, x19
00000000006b4968	ldp	x29, x30, [sp, #0x20]
00000000006b496c	ldp	x20, x19, [sp, #0x10]
00000000006b4970	ldp	x22, x21, [sp], #0x30
00000000006b4974	b	__ZN6ccAtomD2Ev
```

### `ccGeom3d::FindAtomsReferenced() const`

- **符号原名**：`__ZNK8ccGeom3d19FindAtomsReferencedEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000006b4d34	ldr	w9, [x0, #0x60]
00000000006b4d38	add	w9, w9, #0x8
00000000006b4d3c	cmp	w9, #0x7
00000000006b4d40	b.hi	0x6b4d74
00000000006b4d44	mov	w10, #0x1
00000000006b4d48	lsl	w10, w10, w9
00000000006b4d4c	mov	w11, #0xe5
00000000006b4d50	tst	w10, w11
00000000006b4d54	b.eq	0x6b4d64
00000000006b4d58	ldp	w9, w1, [x0, #0x64]
00000000006b4d5c	mov	x0, x9
00000000006b4d60	b	__Z9ccMakeSetii
00000000006b4d64	cmp	w9, #0x1
00000000006b4d68	b.ne	0x6b4d74
00000000006b4d6c	add	x1, x0, #0x130
00000000006b4d70	b	0x6b4d78
00000000006b4d74	add	x1, x0, #0x78
00000000006b4d78	mov	x0, x8
00000000006b4d7c	b	__ZN5ccSetC1ERKS_
```

### `ccGeom3d::Clone() const`

- **符号原名**：`__ZNK8ccGeom3d5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000067d688	stp	x20, x19, [sp, #-0x20]!
000000000067d68c	stp	x29, x30, [sp, #0x10]
000000000067d690	add	x29, sp, #0x10
000000000067d694	mov	x20, x0
000000000067d698	mov	w0, #0x188
000000000067d69c	bl	0x889298 ; symbol stub for: __Znwm
000000000067d6a0	mov	x19, x0
000000000067d6a4	mov	x1, x20
000000000067d6a8	bl	__ZN8ccGeom3dC1ERKS_
000000000067d6ac	mov	x0, x19
000000000067d6b0	ldp	x29, x30, [sp, #0x10]
000000000067d6b4	ldp	x20, x19, [sp], #0x20
000000000067d6b8	ret
000000000067d6bc	mov	x20, x0
000000000067d6c0	mov	x0, x19
000000000067d6c4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000067d6c8	mov	x0, x20
000000000067d6cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccGeom3d::operator=(ccGeom3d const&)`

- **符号原名**：`__ZN8ccGeom3daSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006b4a28	stp	x20, x19, [sp, #-0x20]!
00000000006b4a2c	stp	x29, x30, [sp, #0x10]
00000000006b4a30	add	x29, sp, #0x10
00000000006b4a34	mov	x19, x1
00000000006b4a38	mov	x20, x0
00000000006b4a3c	ldr	x8, [x0]
00000000006b4a40	ldr	x8, [x8]
00000000006b4a44	blr	x8
00000000006b4a48	mov	x0, x20
00000000006b4a4c	mov	x1, x19
00000000006b4a50	ldp	x29, x30, [sp, #0x10]
00000000006b4a54	ldp	x20, x19, [sp], #0x20
00000000006b4a58	b	__ZN8ccGeom3dC2ERKS_
```

### `ccGeom3d::~ccGeom3d()`

- **符号原名**：`__ZN8ccGeom3dD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006b497c	stp	x29, x30, [sp, #-0x10]!
00000000006b4980	mov	x29, sp
00000000006b4984	bl	__ZN8ccGeom3dD2Ev
00000000006b4988	ldp	x29, x30, [sp], #0x10
00000000006b498c	b	0x889280 ; symbol stub for: __ZdlPv
```

