# 类反汇编规范：`CwPrintInterface`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CwPrintInterface::IsLandscapeOrientation() const` | 28 | Medium |
| `CwPrintInterface::~CwPrintInterface()` | 1 | Trivial/Inline |
| `CwPrintInterface::~CwPrintInterface()` | 1 | Trivial/Inline |
| `CwPrintInterface::~CwPrintInterface()` | 1 | Trivial/Inline |
| `CwPrintInterface::Externalize()` | 25 | Medium |
| `CwPrintInterface::ConvertToClassicMacPrintRecord() const` | 182 | Complex |
| `CwPrintInterface::WriteClassicMacPrintRecordToBuffer(CwPrintInterface::TPrint const&)` | 57 | Complex |
| `CwPrintInterface::PreConvertToClassicMacPrintRecord() const` | 1 | Trivial/Inline |
| `CwPrintInterface::PostConvertToClassicMacPrintRecord(CwPrintInterface::TPrint const&) const` | 11 | Medium |
| `CwPrintInterface::ReadClassicMacPrintRecordFromBuffer(char const*)` | 27 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CwPrintInterface::ConvertToClassicMacPrintRecord() const`

- **符号原名**：`__ZNK16CwPrintInterface30ConvertToClassicMacPrintRecordEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：182 行

```asm
00000000004b8cd4	sub	sp, sp, #0x130
00000000004b8cd8	stp	d9, d8, [sp, #0xe0]
00000000004b8cdc	stp	x24, x23, [sp, #0xf0]
00000000004b8ce0	stp	x22, x21, [sp, #0x100]
00000000004b8ce4	stp	x20, x19, [sp, #0x110]
00000000004b8ce8	stp	x29, x30, [sp, #0x120]
00000000004b8cec	add	x29, sp, #0x120
00000000004b8cf0	mov	x19, x0
00000000004b8cf4	mov	x20, x8
00000000004b8cf8	adrp	x8, 450 ; 0x67a000
00000000004b8cfc	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004b8d00	ldr	x8, [x8]
00000000004b8d04	stur	x8, [x29, #-0x48]
00000000004b8d08	ldr	x8, [x0]
00000000004b8d0c	ldr	x8, [x8, #0x48]
00000000004b8d10	blr	x8
00000000004b8d14	adrp	x8, 228 ; 0x59c000
00000000004b8d18	add	x8, x8, #0xa70
00000000004b8d1c	ldp	q0, q1, [x8, #0x40]
00000000004b8d20	stp	q0, q1, [sp, #0xa0]
00000000004b8d24	ldr	q0, [x8, #0x60]
00000000004b8d28	str	q0, [sp, #0xc0]
00000000004b8d2c	ldp	q0, q1, [x8]
00000000004b8d30	stp	q0, q1, [sp, #0x60]
00000000004b8d34	ldp	q1, q0, [x8, #0x20]
00000000004b8d38	stp	q1, q0, [sp, #0x80]
00000000004b8d3c	str	xzr, [sp, #0xd0]
00000000004b8d40	ldr	x8, [x19]
00000000004b8d44	ldr	x9, [x8, #0x10]
00000000004b8d48	add	x8, sp, #0x40
00000000004b8d4c	mov	x0, x19
00000000004b8d50	blr	x9
00000000004b8d54	ldr	x8, [x19]
00000000004b8d58	ldr	x9, [x8, #0x18]
00000000004b8d5c	add	x8, sp, #0x20
00000000004b8d60	mov	x0, x19
00000000004b8d64	blr	x9
00000000004b8d68	ldp	q0, q1, [sp, #0x40]
00000000004b8d6c	fcmgt.2d	v2, v0, #0.0
00000000004b8d70	fmov.2d	v3, #-0.50000000
00000000004b8d74	fmov.2d	v4, #0.50000000
00000000004b8d78	bsl.16b	v2, v4, v3
00000000004b8d7c	fadd.2d	v0, v0, v2
00000000004b8d80	fcvtzs.2d	v0, v0
00000000004b8d84	xtn.2s	v2, v0
00000000004b8d88	sshll.2d	v2, v2, #0x0
00000000004b8d8c	scvtf.2d	v2, v2
00000000004b8d90	fcmgt.2d	v5, v1, #0.0
00000000004b8d94	bsl.16b	v5, v4, v3
00000000004b8d98	fadd.2d	v1, v1, v5
00000000004b8d9c	fcvtzs.2d	v1, v1
00000000004b8da0	xtn.2s	v5, v1
00000000004b8da4	sshll.2d	v5, v5, #0x0
00000000004b8da8	scvtf.2d	v5, v5
00000000004b8dac	stp	q2, q5, [sp, #0x40]
00000000004b8db0	ldp	q2, q5, [sp, #0x20]
00000000004b8db4	fcmgt.2d	v6, v2, #0.0
00000000004b8db8	bsl.16b	v6, v4, v3
00000000004b8dbc	fadd.2d	v2, v2, v6
00000000004b8dc0	fcvtzs.2d	v2, v2
00000000004b8dc4	fcmgt.2d	v6, v5, #0.0
00000000004b8dc8	bit.16b	v3, v4, v6
00000000004b8dcc	xtn.2s	v4, v2
00000000004b8dd0	sshll.2d	v4, v4, #0x0
00000000004b8dd4	scvtf.2d	v4, v4
00000000004b8dd8	fadd.2d	v3, v5, v3
00000000004b8ddc	fcvtzs.2d	v3, v3
00000000004b8de0	xtn.2s	v5, v3
00000000004b8de4	sshll.2d	v5, v5, #0x0
00000000004b8de8	scvtf.2d	v5, v5
00000000004b8dec	stp	q4, q5, [sp, #0x20]
00000000004b8df0	uzp1.4s	v0, v0, v1
00000000004b8df4	xtn.4h	v0, v0
00000000004b8df8	uzp1.4s	v1, v2, v3
00000000004b8dfc	xtn.4h	v1, v1
00000000004b8e00	stp	d0, d1, [sp, #0x68]
00000000004b8e04	ldr	x8, [x19]
00000000004b8e08	ldr	x8, [x8, #0x20]
00000000004b8e0c	mov	x0, x19
00000000004b8e10	blr	x8
00000000004b8e14	fcvtzs	w8, d0
00000000004b8e18	strh	w8, [sp, #0x64]
00000000004b8e1c	ldr	x8, [x19]
00000000004b8e20	ldr	x8, [x8, #0x28]
00000000004b8e24	mov	x0, x19
00000000004b8e28	blr	x8
00000000004b8e2c	fcvtzs	w21, d0
00000000004b8e30	strh	w21, [sp, #0x66]
00000000004b8e34	ldr	x8, [x19]
00000000004b8e38	ldr	x9, [x8, #0x18]
00000000004b8e3c	mov	x8, sp
00000000004b8e40	mov	x0, x19
00000000004b8e44	blr	x9
00000000004b8e48	ldr	d0, [sp, #0x10]
00000000004b8e4c	ldr	d1, [sp]
00000000004b8e50	fsub	d8, d0, d1
00000000004b8e54	ldr	x8, [x19]
00000000004b8e58	ldr	x8, [x8, #0x20]
00000000004b8e5c	mov	x0, x19
00000000004b8e60	blr	x8
00000000004b8e64	mov	x8, #0x405e000000000000
00000000004b8e68	fmov	d9, x8
00000000004b8e6c	fdiv	d0, d9, d0
00000000004b8e70	fmul	d0, d8, d0
00000000004b8e74	fcvtzs	w22, d0
00000000004b8e78	ldr	x8, [x19]
00000000004b8e7c	ldr	x9, [x8, #0x18]
00000000004b8e80	mov	x8, sp
00000000004b8e84	mov	x0, x19
00000000004b8e88	blr	x9
00000000004b8e8c	ldr	d0, [sp, #0x18]
00000000004b8e90	ldr	d1, [sp, #0x8]
00000000004b8e94	fsub	d8, d0, d1
00000000004b8e98	ldr	x8, [x19]
00000000004b8e9c	ldr	x8, [x8, #0x28]
00000000004b8ea0	mov	x0, x19
00000000004b8ea4	blr	x8
00000000004b8ea8	fdiv	d0, d9, d0
00000000004b8eac	fmul	d0, d8, d0
00000000004b8eb0	fcvtzs	w23, d0
00000000004b8eb4	ldr	x8, [x19]
00000000004b8eb8	ldr	x8, [x8, #0x30]
00000000004b8ebc	mov	x0, x19
00000000004b8ec0	blr	x8
00000000004b8ec4	mov	x8, #0x4059000000000000
00000000004b8ec8	fmov	d1, x8
00000000004b8ecc	fdiv	d0, d0, d1
00000000004b8ed0	scvtf	d1, w22
00000000004b8ed4	fmul	d1, d0, d1
00000000004b8ed8	fcvtzs	w22, d1
00000000004b8edc	strh	w22, [sp, #0x7a]
00000000004b8ee0	scvtf	d1, w23
00000000004b8ee4	fmul	d0, d0, d1
00000000004b8ee8	fcvtzs	w23, d0
00000000004b8eec	strh	w23, [sp, #0x7c]
00000000004b8ef0	ldr	x8, [x19]
00000000004b8ef4	ldr	x8, [x8, #0x40]
00000000004b8ef8	mov	x0, x19
00000000004b8efc	blr	x8
00000000004b8f00	cbz	w0, 0x4b8f14
00000000004b8f04	strh	w23, [sp, #0x7a]
00000000004b8f08	strh	w22, [sp, #0x7c]
00000000004b8f0c	mov	w8, #0x365
00000000004b8f10	strh	w8, [sp, #0x78]
00000000004b8f14	ldr	x8, [x19]
00000000004b8f18	ldr	x8, [x8, #0x30]
00000000004b8f1c	mov	x0, x19
00000000004b8f20	blr	x8
00000000004b8f24	mov	x8, #0x4059000000000000
00000000004b8f28	fmov	d1, x8
00000000004b8f2c	fcmp	d0, d1
00000000004b8f30	b.eq	0x4b8f4c
00000000004b8f34	ldr	x8, [x19]
00000000004b8f38	ldr	x8, [x8, #0x30]
00000000004b8f3c	mov	x0, x19
00000000004b8f40	blr	x8
00000000004b8f44	fcvtzs	w8, d0
00000000004b8f48	strh	w8, [sp, #0x90]
00000000004b8f4c	ldr	x8, [sp, #0x68]
00000000004b8f50	stur	x8, [sp, #0x86]
00000000004b8f54	strh	w21, [sp, #0x82]
00000000004b8f58	strh	w21, [sp, #0x84]
00000000004b8f5c	ldr	x8, [x19]
00000000004b8f60	ldr	x9, [x8, #0x50]
00000000004b8f64	add	x1, sp, #0x60
00000000004b8f68	mov	x8, x20
00000000004b8f6c	mov	x0, x19
00000000004b8f70	blr	x9
00000000004b8f74	ldur	x8, [x29, #-0x48]
00000000004b8f78	adrp	x9, 450 ; 0x67a000
00000000004b8f7c	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004b8f80	ldr	x9, [x9]
00000000004b8f84	cmp	x9, x8
00000000004b8f88	b.ne	0x4b8fa8
00000000004b8f8c	ldp	x29, x30, [sp, #0x120]
00000000004b8f90	ldp	x20, x19, [sp, #0x110]
00000000004b8f94	ldp	x22, x21, [sp, #0x100]
00000000004b8f98	ldp	x24, x23, [sp, #0xf0]
00000000004b8f9c	ldp	d9, d8, [sp, #0xe0]
00000000004b8fa0	add	sp, sp, #0x130
00000000004b8fa4	ret
00000000004b8fa8	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
```

### `CwPrintInterface::WriteClassicMacPrintRecordToBuffer(CwPrintInterface::TPrint const&)`

- **符号原名**：`__ZN16CwPrintInterface34WriteClassicMacPrintRecordToBufferERKNS_6TPrintE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
00000000004b8fac	sub	sp, sp, #0xb0
00000000004b8fb0	stp	x22, x21, [sp, #0x80]
00000000004b8fb4	stp	x20, x19, [sp, #0x90]
00000000004b8fb8	stp	x29, x30, [sp, #0xa0]
00000000004b8fbc	add	x29, sp, #0xa0
00000000004b8fc0	mov	x19, x8
00000000004b8fc4	mov	x20, #0x0
00000000004b8fc8	adrp	x8, 450 ; 0x67a000
00000000004b8fcc	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004b8fd0	ldr	x8, [x8]
00000000004b8fd4	stur	x8, [x29, #-0x28]
00000000004b8fd8	ldr	x8, [x0, #0x70]
00000000004b8fdc	str	x8, [sp, #0x70]
00000000004b8fe0	ldp	q0, q1, [x0, #0x40]
00000000004b8fe4	stp	q0, q1, [sp, #0x40]
00000000004b8fe8	ldr	q0, [x0, #0x60]
00000000004b8fec	str	q0, [sp, #0x60]
00000000004b8ff0	ldp	q0, q1, [x0]
00000000004b8ff4	stp	q0, q1, [sp]
00000000004b8ff8	ldp	q0, q1, [x0, #0x20]
00000000004b8ffc	stp	q0, q1, [sp, #0x20]
00000000004b9000	mov	x21, sp
00000000004b9004	add	x0, x21, x20
00000000004b9008	ldrsh	w1, [x0]
00000000004b900c	bl	__Z17INT16_ExternalizePvs
00000000004b9010	add	x20, x20, #0x2
00000000004b9014	cmp	x20, #0x78
00000000004b9018	b.ne	0x4b9004
00000000004b901c	mov	w0, #0x80
00000000004b9020	bl	0x5759bc ; symbol stub for: __Znwm
00000000004b9024	str	x0, [x19]
00000000004b9028	adrp	x8, 227 ; 0x59c000
00000000004b902c	ldr	q0, [x8, #0xa60]
00000000004b9030	stur	q0, [x19, #0x8]
00000000004b9034	ldp	q0, q1, [sp, #0x40]
00000000004b9038	stp	q0, q1, [x0, #0x40]
00000000004b903c	ldr	q0, [sp, #0x60]
00000000004b9040	str	q0, [x0, #0x60]
00000000004b9044	ldr	x8, [sp, #0x70]
00000000004b9048	str	x8, [x0, #0x70]
00000000004b904c	ldp	q0, q1, [sp]
00000000004b9050	stp	q0, q1, [x0]
00000000004b9054	ldp	q0, q1, [sp, #0x20]
00000000004b9058	stp	q0, q1, [x0, #0x20]
00000000004b905c	strb	wzr, [x0, #0x78]
00000000004b9060	adrp	x8, 449 ; 0x67a000
00000000004b9064	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004b9068	ldr	x8, [x8]
00000000004b906c	ldur	x9, [x29, #-0x28]
00000000004b9070	cmp	x8, x9
00000000004b9074	b.ne	0x4b908c
00000000004b9078	ldp	x29, x30, [sp, #0xa0]
00000000004b907c	ldp	x20, x19, [sp, #0x90]
00000000004b9080	ldp	x22, x21, [sp, #0x80]
00000000004b9084	add	sp, sp, #0xb0
00000000004b9088	ret
00000000004b908c	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
```

### `CwPrintInterface::IsLandscapeOrientation() const`

- **符号原名**：`__ZNK16CwPrintInterface22IsLandscapeOrientationEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
0000000000137844	sub	sp, sp, #0x70
0000000000137848	stp	d9, d8, [sp, #0x40]
000000000013784c	stp	x20, x19, [sp, #0x50]
0000000000137850	stp	x29, x30, [sp, #0x60]
0000000000137854	add	x29, sp, #0x60
0000000000137858	mov	x19, x0
000000000013785c	ldr	x8, [x0]
0000000000137860	ldr	x9, [x8, #0x18]
0000000000137864	add	x8, sp, #0x20
0000000000137868	blr	x9
000000000013786c	ldr	d0, [sp, #0x38]
0000000000137870	ldr	d1, [sp, #0x28]
0000000000137874	fsub	d8, d0, d1
0000000000137878	ldr	x8, [x19]
000000000013787c	ldr	x9, [x8, #0x18]
0000000000137880	mov	x8, sp
0000000000137884	mov	x0, x19
0000000000137888	blr	x9
000000000013788c	ldr	d0, [sp, #0x10]
0000000000137890	ldr	d1, [sp]
0000000000137894	fsub	d0, d0, d1
0000000000137898	fcmp	d8, d0
000000000013789c	cset	w0, gt
00000000001378a0	ldp	x29, x30, [sp, #0x60]
00000000001378a4	ldp	x20, x19, [sp, #0x50]
00000000001378a8	ldp	d9, d8, [sp, #0x40]
00000000001378ac	add	sp, sp, #0x70
00000000001378b0	ret
```

### `CwPrintInterface::ReadClassicMacPrintRecordFromBuffer(char const*)`

- **符号原名**：`__ZN16CwPrintInterface35ReadClassicMacPrintRecordFromBufferEPKc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000004b90c0	stp	x22, x21, [sp, #-0x30]!
00000000004b90c4	stp	x20, x19, [sp, #0x10]
00000000004b90c8	stp	x29, x30, [sp, #0x20]
00000000004b90cc	add	x29, sp, #0x20
00000000004b90d0	mov	x19, x8
00000000004b90d4	mov	x21, #0x0
00000000004b90d8	ldr	x8, [x0, #0x70]
00000000004b90dc	str	x8, [x19, #0x70]
00000000004b90e0	ldp	q0, q1, [x0, #0x40]
00000000004b90e4	stp	q0, q1, [x19, #0x40]
00000000004b90e8	ldr	q0, [x0, #0x60]
00000000004b90ec	str	q0, [x19, #0x60]
00000000004b90f0	ldp	q0, q1, [x0]
00000000004b90f4	stp	q0, q1, [x19]
00000000004b90f8	ldp	q0, q1, [x0, #0x20]
00000000004b90fc	stp	q0, q1, [x19, #0x20]
00000000004b9100	add	x20, x19, x21
00000000004b9104	mov	x0, x20
00000000004b9108	bl	__Z17INT16_InternalizePKv
00000000004b910c	strh	w0, [x20]
00000000004b9110	add	x21, x21, #0x2
00000000004b9114	cmp	x21, #0x78
00000000004b9118	b.ne	0x4b9100
00000000004b911c	ldp	x29, x30, [sp, #0x20]
00000000004b9120	ldp	x20, x19, [sp, #0x10]
00000000004b9124	ldp	x22, x21, [sp], #0x30
00000000004b9128	ret
```

### `CwPrintInterface::Externalize()`

- **符号原名**：`__ZN16CwPrintInterface11ExternalizeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
00000000004b8c70	sub	sp, sp, #0xa0
00000000004b8c74	stp	x20, x19, [sp, #0x80]
00000000004b8c78	stp	x29, x30, [sp, #0x90]
00000000004b8c7c	add	x29, sp, #0x90
00000000004b8c80	mov	x19, x8
00000000004b8c84	adrp	x8, 450 ; 0x67a000
00000000004b8c88	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004b8c8c	ldr	x8, [x8]
00000000004b8c90	stur	x8, [x29, #-0x18]
00000000004b8c94	mov	x8, sp
00000000004b8c98	bl	__ZNK16CwPrintInterface30ConvertToClassicMacPrintRecordEv
00000000004b8c9c	mov	x0, sp
00000000004b8ca0	mov	x8, x19
00000000004b8ca4	bl	__ZN16CwPrintInterface34WriteClassicMacPrintRecordToBufferERKNS_6TPrintE
00000000004b8ca8	ldur	x8, [x29, #-0x18]
00000000004b8cac	adrp	x9, 450 ; 0x67a000
00000000004b8cb0	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004b8cb4	ldr	x9, [x9]
00000000004b8cb8	cmp	x9, x8
00000000004b8cbc	b.ne	0x4b8cd0
00000000004b8cc0	ldp	x29, x30, [sp, #0x90]
00000000004b8cc4	ldp	x20, x19, [sp, #0x80]
00000000004b8cc8	add	sp, sp, #0xa0
00000000004b8ccc	ret
00000000004b8cd0	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
```

### `CwPrintInterface::PostConvertToClassicMacPrintRecord(CwPrintInterface::TPrint const&) const`

- **符号原名**：`__ZNK16CwPrintInterface34PostConvertToClassicMacPrintRecordERKNS_6TPrintE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000004b9094	ldp	q0, q1, [x1, #0x40]
00000000004b9098	stp	q0, q1, [x8, #0x40]
00000000004b909c	ldr	q0, [x1, #0x60]
00000000004b90a0	str	q0, [x8, #0x60]
00000000004b90a4	ldr	x9, [x1, #0x70]
00000000004b90a8	str	x9, [x8, #0x70]
00000000004b90ac	ldp	q0, q1, [x1]
00000000004b90b0	stp	q0, q1, [x8]
00000000004b90b4	ldp	q0, q1, [x1, #0x20]
00000000004b90b8	stp	q0, q1, [x8, #0x20]
00000000004b90bc	ret
```

