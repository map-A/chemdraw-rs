# 类反汇编规范：`ccMatrix`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：22

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccMatrix::~ccMatrix()` | 16 | Medium |
| `ccMatrix::~ccMatrix()` | 16 | Medium |
| `ccMatrix::~ccMatrix()` | 16 | Medium |
| `ccMatrix::~ccMatrix()` | 16 | Medium |
| `ccMatrix::ccMatrix(int, int)` | 28 | Medium |
| `ccMatrix::Dimension(int, int, double const&)` | 27 | Medium |
| `ccMatrix::ccMatrix(int, int)` | 1 | Trivial/Inline |
| `ccMatrix::LocantToRowCol(double const*, int&, int&) const` | 11 | Medium |
| `ccMatrix::ccMatrix(ccMatrix const&)` | 24 | Medium |
| `ccMatrix::operator=(ccMatrix const&)` | 25 | Medium |
| `ccMatrix::ccMatrix(ccMatrix const&)` | 1 | Trivial/Inline |
| `ccMatrix::operator*=(double const&)` | 9 | Medium |
| `ccMatrix::operator*=(ccMatrix const&)` | 37 | Complex |
| `ccMatrix::IsZero(double) const` | 15 | Medium |
| `ccMatrix::Equals(ccMatrix const&, double) const` | 27 | Medium |
| `ccMatrix::MakeUnitMatrix(int)` | 44 | Complex |
| `ccMatrix::FindExtremeValue(bool (*)(double const&, double const&)) const` | 24 | Medium |
| `ccMatrix::Invert()` | 107 | Complex |
| `ccMatrix::LUDecomposition(std::__1::vector<int, std::__1::allocator<int>>*, int*)` | 212 | Complex |
| `ccMatrix::LUBackSub(std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<double, std::__1::allocator<double>>&) const` | 69 | Complex |
| `ccMatrix::Determinant() const` | 57 | Complex |
| `ccMatrix::ccSerialize(csBinaryStream&) const` | 26 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccMatrix::LUDecomposition(std::__1::vector<int, std::__1::allocator<int>>*, int*)`

- **符号原名**：`__ZN8ccMatrix15LUDecompositionEPNSt3__16vectorIiNS0_9allocatorIiEEEEPi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：212 行

```asm
00000000001f6a98	sub	sp, sp, #0x70
00000000001f6a9c	stp	d9, d8, [sp, #0x20]
00000000001f6aa0	stp	x24, x23, [sp, #0x30]
00000000001f6aa4	stp	x22, x21, [sp, #0x40]
00000000001f6aa8	stp	x20, x19, [sp, #0x50]
00000000001f6aac	stp	x29, x30, [sp, #0x60]
00000000001f6ab0	add	x29, sp, #0x60
00000000001f6ab4	mov	x21, x2
00000000001f6ab8	mov	x19, x1
00000000001f6abc	mov	x20, x0
00000000001f6ac0	ldp	w8, w9, [x0, #0x20]
00000000001f6ac4	cmp	w8, w9
00000000001f6ac8	b.eq	0x1f6ad8
00000000001f6acc	adrp	x0, 1830 ; 0x91c000
00000000001f6ad0	add	x0, x0, #0xde3 ; literal pool for: "Matrix must be square"
00000000001f6ad4	bl	__ZN5ccErr5ThrowEPKcz
00000000001f6ad8	add	x8, sp, #0x1c
00000000001f6adc	cmp	x21, #0x0
00000000001f6ae0	csel	x22, x8, x21, eq
00000000001f6ae4	cbz	x19, 0x1f6af4
00000000001f6ae8	ldrsw	x1, [x20, #0x20]
00000000001f6aec	mov	x0, x19
00000000001f6af0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000001f6af4	ldrsw	x1, [x20, #0x20]
00000000001f6af8	mov	x0, sp
00000000001f6afc	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEEC2Em
00000000001f6b00	mov	w8, #0x1
00000000001f6b04	str	w8, [x22]
00000000001f6b08	ldr	w13, [x20, #0x20]
00000000001f6b0c	cmp	w13, #0x1
00000000001f6b10	b.lt	0x1f6da0
00000000001f6b14	mov	x23, #0x0
00000000001f6b18	adrp	x21, 1830 ; 0x91c000
00000000001f6b1c	add	x21, x21, #0xdf9 ; literal pool for: "Singular matrix"
00000000001f6b20	fmov	d8, #1.00000000
00000000001f6b24	movi	d9, #0000000000000000
00000000001f6b28	cmp	x23, w13, sxtw
00000000001f6b2c	b.ge	0x1f6b70
00000000001f6b30	sxtw	x8, w13
00000000001f6b34	ldrsw	x10, [x20, #0x24]
00000000001f6b38	ldr	x11, [x20, #0x8]
00000000001f6b3c	mov	w9, w13
00000000001f6b40	smaddl	x10, w10, w23, x23
00000000001f6b44	add	x10, x11, x10, lsl #3
00000000001f6b48	movi	d9, #0000000000000000
00000000001f6b4c	ldr	d0, [x10], #0x8
00000000001f6b50	fabs	d0, d0
00000000001f6b54	fcmp	d0, d9
00000000001f6b58	fcsel	d9, d0, d9, gt
00000000001f6b5c	sub	x9, x9, #0x1
00000000001f6b60	cmp	x23, x9
00000000001f6b64	b.ne	0x1f6b4c
00000000001f6b68	fcmp	d9, #0.0
00000000001f6b6c	b.ne	0x1f6b80
00000000001f6b70	mov	x0, x21
00000000001f6b74	bl	__ZN5ccErr5ThrowEPKcz
00000000001f6b78	ldr	w13, [x20, #0x20]
00000000001f6b7c	sxtw	x8, w13
00000000001f6b80	fdiv	d0, d8, d9
00000000001f6b84	ldr	x9, [sp]
00000000001f6b88	str	d0, [x9, x23, lsl #3]
00000000001f6b8c	add	x23, x23, #0x1
00000000001f6b90	cmp	x23, x8
00000000001f6b94	b.lt	0x1f6b24
00000000001f6b98	cmp	w13, #0x1
00000000001f6b9c	b.lt	0x1f6da0
00000000001f6ba0	mov	x12, #0x0
00000000001f6ba4	ldr	x8, [sp]
00000000001f6ba8	ldr	x9, [x20, #0x8]
00000000001f6bac	mov	w10, #0x1
00000000001f6bb0	mov	x11, #0x4223
00000000001f6bb4	movk	x11, #0xc92, lsl #16
00000000001f6bb8	movk	x11, #0x9ca1, lsl #32
00000000001f6bbc	movk	x11, #0x3bc7, lsl #48
00000000001f6bc0	fmov	d0, #1.00000000
00000000001f6bc4	adrp	x14, 1897 ; 0x95f000
00000000001f6bc8	ldr	d1, [x14, #0x420]
00000000001f6bcc	cbz	x12, 0x1f6c28
00000000001f6bd0	mov	x14, #0x0
00000000001f6bd4	ldrsw	x15, [x20, #0x24]
00000000001f6bd8	lsl	x16, x15, #3
00000000001f6bdc	add	x17, x9, x12, lsl #3
00000000001f6be0	mov	x0, x9
00000000001f6be4	madd	x1, x14, x15, x12
00000000001f6be8	ldr	d2, [x9, x1, lsl #3]
00000000001f6bec	cbz	x14, 0x1f6c14
00000000001f6bf0	mov	x2, #0x0
00000000001f6bf4	mov	x3, x17
00000000001f6bf8	ldr	d3, [x0, x2, lsl #3]
00000000001f6bfc	ldr	d4, [x3]
00000000001f6c00	fmsub	d2, d3, d4, d2
00000000001f6c04	add	x2, x2, #0x1
00000000001f6c08	add	x3, x3, x16
00000000001f6c0c	cmp	x14, x2
00000000001f6c10	b.ne	0x1f6bf8
00000000001f6c14	str	d2, [x9, x1, lsl #3]
00000000001f6c18	add	x14, x14, #0x1
00000000001f6c1c	add	x0, x0, x16
00000000001f6c20	cmp	x14, x12
00000000001f6c24	b.ne	0x1f6be4
00000000001f6c28	cmp	x12, w13, sxtw
00000000001f6c2c	b.ge	0x1f6cb4
00000000001f6c30	mov	w14, #0x0
00000000001f6c34	ldrsw	x15, [x20, #0x24]
00000000001f6c38	mov	w16, w13
00000000001f6c3c	lsl	x17, x12, #3
00000000001f6c40	madd	x17, x17, x15, x9
00000000001f6c44	lsl	x0, x15, #3
00000000001f6c48	add	x1, x9, x12, lsl #3
00000000001f6c4c	movi	d2, #0000000000000000
00000000001f6c50	mov	x2, x12
00000000001f6c54	madd	x3, x2, x15, x12
00000000001f6c58	ldr	d3, [x9, x3, lsl #3]
00000000001f6c5c	cbz	x12, 0x1f6c84
00000000001f6c60	mov	x4, x12
00000000001f6c64	mov	x5, x1
00000000001f6c68	mov	x6, x17
00000000001f6c6c	ldr	d4, [x6], #0x8
00000000001f6c70	ldr	d5, [x5]
00000000001f6c74	fmsub	d3, d4, d5, d3
00000000001f6c78	add	x5, x5, x0
00000000001f6c7c	subs	x4, x4, #0x1
00000000001f6c80	b.ne	0x1f6c6c
00000000001f6c84	str	d3, [x9, x3, lsl #3]
00000000001f6c88	ldr	d4, [x8, x2, lsl #3]
00000000001f6c8c	fabs	d3, d3
00000000001f6c90	fmul	d3, d3, d4
00000000001f6c94	fcmp	d3, d2
00000000001f6c98	csel	w14, w14, w2, lt
00000000001f6c9c	fcsel	d2, d2, d3, lt
00000000001f6ca0	add	x2, x2, #0x1
00000000001f6ca4	add	x17, x17, x0
00000000001f6ca8	cmp	x2, x16
00000000001f6cac	b.ne	0x1f6c54
00000000001f6cb0	b	0x1f6cb8
00000000001f6cb4	mov	w14, #0x0
00000000001f6cb8	cmp	x12, w14, uxtw
00000000001f6cbc	b.eq	0x1f6d0c
00000000001f6cc0	cmp	w13, #0x1
00000000001f6cc4	b.lt	0x1f6cf8
00000000001f6cc8	ldrsw	x16, [x20, #0x24]
00000000001f6ccc	mul	w15, w16, w14
00000000001f6cd0	mov	w13, w13
00000000001f6cd4	add	x15, x9, w15, sxtw #3
00000000001f6cd8	mul	x16, x12, x16
00000000001f6cdc	add	x16, x9, x16, lsl #3
00000000001f6ce0	ldr	d2, [x15]
00000000001f6ce4	ldr	d3, [x16]
00000000001f6ce8	str	d3, [x15], #0x8
00000000001f6cec	str	d2, [x16], #0x8
00000000001f6cf0	subs	x13, x13, #0x1
00000000001f6cf4	b.ne	0x1f6ce0
00000000001f6cf8	ldr	w13, [x22]
00000000001f6cfc	neg	w13, w13
00000000001f6d00	str	w13, [x22]
00000000001f6d04	ldr	d2, [x8, x12, lsl #3]
00000000001f6d08	str	d2, [x8, w14, sxtw #3]
00000000001f6d0c	cbz	x19, 0x1f6d18
00000000001f6d10	ldr	x13, [x19]
00000000001f6d14	str	w14, [x13, x12, lsl #2]
00000000001f6d18	ldrsw	x16, [x20, #0x24]
00000000001f6d1c	madd	w13, w12, w16, w12
00000000001f6d20	ldr	d2, [x9, w13, sxtw #3]
00000000001f6d24	fcmp	d2, #0.0
00000000001f6d28	b.ne	0x1f6d38
00000000001f6d2c	sxtw	x13, w13
00000000001f6d30	str	x11, [x9, x13, lsl #3]
00000000001f6d34	fmov	d2, d1
00000000001f6d38	ldr	w13, [x20, #0x20]
00000000001f6d3c	sxtw	x14, w13
00000000001f6d40	sub	w15, w13, #0x1
00000000001f6d44	cmp	x12, x15
00000000001f6d48	b.ne	0x1f6d54
00000000001f6d4c	add	x15, x12, #0x1
00000000001f6d50	b	0x1f6d90
00000000001f6d54	add	x15, x12, #0x1
00000000001f6d58	cmp	x15, x14
00000000001f6d5c	b.ge	0x1f6d90
00000000001f6d60	madd	x12, x10, x16, x12
00000000001f6d64	add	x12, x9, x12, lsl #3
00000000001f6d68	lsl	x16, x16, #3
00000000001f6d6c	mov	x17, x13
00000000001f6d70	fdiv	d2, d0, d2
00000000001f6d74	ldr	d3, [x12]
00000000001f6d78	fmul	d3, d2, d3
00000000001f6d7c	str	d3, [x12]
00000000001f6d80	add	x12, x12, x16
00000000001f6d84	sub	x17, x17, #0x1
00000000001f6d88	cmp	x10, x17
00000000001f6d8c	b.ne	0x1f6d74
00000000001f6d90	add	x10, x10, #0x1
00000000001f6d94	mov	x12, x15
00000000001f6d98	cmp	x15, x14
00000000001f6d9c	b.lt	0x1f6bcc
00000000001f6da0	ldr	x0, [sp]
00000000001f6da4	cbz	x0, 0x1f6db0
00000000001f6da8	str	x0, [sp, #0x8]
00000000001f6dac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f6db0	ldp	x29, x30, [sp, #0x60]
00000000001f6db4	ldp	x20, x19, [sp, #0x50]
00000000001f6db8	ldp	x22, x21, [sp, #0x40]
00000000001f6dbc	ldp	x24, x23, [sp, #0x30]
00000000001f6dc0	ldp	d9, d8, [sp, #0x20]
00000000001f6dc4	add	sp, sp, #0x70
00000000001f6dc8	ret
00000000001f6dcc	mov	x19, x0
00000000001f6dd0	ldr	x0, [sp]
00000000001f6dd4	cbz	x0, 0x1f6de0
00000000001f6dd8	str	x0, [sp, #0x8]
00000000001f6ddc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f6de0	mov	x0, x19
00000000001f6de4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMatrix::Invert()`

- **符号原名**：`__ZN8ccMatrix6InvertEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：107 行

```asm
00000000001f68ec	sub	sp, sp, #0xb0
00000000001f68f0	stp	x24, x23, [sp, #0x70]
00000000001f68f4	stp	x22, x21, [sp, #0x80]
00000000001f68f8	stp	x20, x19, [sp, #0x90]
00000000001f68fc	stp	x29, x30, [sp, #0xa0]
00000000001f6900	add	x29, sp, #0xa0
00000000001f6904	mov	x19, x0
00000000001f6908	ldrsw	x1, [x0, #0x20]
00000000001f690c	sub	x0, x29, #0x48
00000000001f6910	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEEC2Em
00000000001f6914	stp	xzr, xzr, [sp, #0x40]
00000000001f6918	str	xzr, [sp, #0x50]
00000000001f691c	ldr	w1, [x19, #0x20]
00000000001f6920	add	x0, sp, #0x8
00000000001f6924	mov	x2, x1
00000000001f6928	bl	__ZN8ccMatrixC2Eii
00000000001f692c	add	x1, sp, #0x40
00000000001f6930	mov	x0, x19
00000000001f6934	mov	x2, #0x0
00000000001f6938	bl	__ZN8ccMatrix15LUDecompositionEPNSt3__16vectorIiNS0_9allocatorIiEEEEPi
00000000001f693c	ldr	w8, [x19, #0x20]
00000000001f6940	cmp	w8, #0x1
00000000001f6944	b.lt	0x1f69e0
00000000001f6948	mov	x21, #0x0
00000000001f694c	mov	x22, #0x0
00000000001f6950	mov	x23, #0x3ff0000000000000
00000000001f6954	ldp	x20, x8, [x29, #-0x48]
00000000001f6958	sub	x8, x8, x20
00000000001f695c	cmp	x8, #0x1
00000000001f6960	b.lt	0x1f6984
00000000001f6964	lsr	x9, x8, #3
00000000001f6968	cmp	x8, #0x7
00000000001f696c	cset	w8, hi
00000000001f6970	sub	x8, x9, x8
00000000001f6974	lsl	x8, x8, #3
00000000001f6978	add	x1, x8, #0x8
00000000001f697c	mov	x0, x20
00000000001f6980	bl	0x889454 ; symbol stub for: _bzero
00000000001f6984	str	x23, [x20, x22, lsl #3]
00000000001f6988	add	x1, sp, #0x40
00000000001f698c	sub	x2, x29, #0x48
00000000001f6990	mov	x0, x19
00000000001f6994	bl	__ZNK8ccMatrix9LUBackSubERKNSt3__16vectorIiNS0_9allocatorIiEEEERNS1_IdNS2_IdEEEE
00000000001f6998	ldr	w8, [x19, #0x20]
00000000001f699c	cmp	w8, #0x1
00000000001f69a0	b.lt	0x1f69d0
00000000001f69a4	ldur	x9, [x29, #-0x48]
00000000001f69a8	ldrsw	x11, [sp, #0x2c]
00000000001f69ac	ldr	x10, [sp, #0x10]
00000000001f69b0	add	x10, x10, x21
00000000001f69b4	lsl	x11, x11, #3
00000000001f69b8	mov	x12, x8
00000000001f69bc	ldr	d0, [x9], #0x8
00000000001f69c0	str	d0, [x10]
00000000001f69c4	add	x10, x10, x11
00000000001f69c8	subs	x12, x12, #0x1
00000000001f69cc	b.ne	0x1f69bc
00000000001f69d0	add	x22, x22, #0x1
00000000001f69d4	add	x21, x21, #0x8
00000000001f69d8	cmp	x22, w8, sxtw
00000000001f69dc	b.lt	0x1f6954
00000000001f69e0	add	x1, sp, #0x8
00000000001f69e4	mov	x0, x19
00000000001f69e8	bl	__ZN8ccMatrixaSERKS_
00000000001f69ec	adrp	x8, 1967 ; 0x9a5000
00000000001f69f0	add	x8, x8, #0x8b8
00000000001f69f4	add	x8, x8, #0x10
00000000001f69f8	str	x8, [sp, #0x8]
00000000001f69fc	ldr	x0, [sp, #0x10]
00000000001f6a00	cbz	x0, 0x1f6a0c
00000000001f6a04	str	x0, [sp, #0x18]
00000000001f6a08	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f6a0c	ldr	x0, [sp, #0x40]
00000000001f6a10	cbz	x0, 0x1f6a1c
00000000001f6a14	str	x0, [sp, #0x48]
00000000001f6a18	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f6a1c	ldur	x0, [x29, #-0x48]
00000000001f6a20	cbz	x0, 0x1f6a2c
00000000001f6a24	stur	x0, [x29, #-0x40]
00000000001f6a28	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f6a2c	ldp	x29, x30, [sp, #0xa0]
00000000001f6a30	ldp	x20, x19, [sp, #0x90]
00000000001f6a34	ldp	x22, x21, [sp, #0x80]
00000000001f6a38	ldp	x24, x23, [sp, #0x70]
00000000001f6a3c	add	sp, sp, #0xb0
00000000001f6a40	ret
00000000001f6a44	mov	x19, x0
00000000001f6a48	b	0x1f6a70
00000000001f6a4c	mov	x19, x0
00000000001f6a50	adrp	x8, 1967 ; 0x9a5000
00000000001f6a54	add	x8, x8, #0x8b8
00000000001f6a58	add	x8, x8, #0x10
00000000001f6a5c	str	x8, [sp, #0x8]
00000000001f6a60	ldr	x0, [sp, #0x10]
00000000001f6a64	cbz	x0, 0x1f6a70
00000000001f6a68	str	x0, [sp, #0x18]
00000000001f6a6c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f6a70	ldr	x0, [sp, #0x40]
00000000001f6a74	cbz	x0, 0x1f6a80
00000000001f6a78	str	x0, [sp, #0x48]
00000000001f6a7c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f6a80	ldur	x0, [x29, #-0x48]
00000000001f6a84	cbz	x0, 0x1f6a90
00000000001f6a88	stur	x0, [x29, #-0x40]
00000000001f6a8c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f6a90	mov	x0, x19
00000000001f6a94	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMatrix::LUBackSub(std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<double, std::__1::allocator<double>>&) const`

- **符号原名**：`__ZNK8ccMatrix9LUBackSubERKNSt3__16vectorIiNS0_9allocatorIiEEEERNS1_IdNS2_IdEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：69 行

```asm
00000000001f6de8	ldr	w8, [x0, #0x20]
00000000001f6dec	cmp	w8, #0x1
00000000001f6df0	b.lt	0x1f6ef8
00000000001f6df4	mov	x9, #0x0
00000000001f6df8	mov	x10, #0x0
00000000001f6dfc	ldr	x11, [x1]
00000000001f6e00	ldr	x12, [x2]
00000000001f6e04	mov	w13, #-0x1
00000000001f6e08	ldrsw	x14, [x11, x10, lsl #2]
00000000001f6e0c	ldr	d0, [x12, x14, lsl #3]
00000000001f6e10	ldr	d1, [x12, x10, lsl #3]
00000000001f6e14	str	d1, [x12, x14, lsl #3]
00000000001f6e18	tbnz	w13, #0x1f, 0x1f6e50
00000000001f6e1c	cmp	x10, x13
00000000001f6e20	b.ls	0x1f6e5c
00000000001f6e24	ldrsw	x14, [x0, #0x24]
00000000001f6e28	ldr	x15, [x0, #0x8]
00000000001f6e2c	madd	x14, x9, x14, x15
00000000001f6e30	mov	x15, x13
00000000001f6e34	ldr	d1, [x14, x15, lsl #3]
00000000001f6e38	ldr	d2, [x12, x15, lsl #3]
00000000001f6e3c	fmsub	d0, d1, d2, d0
00000000001f6e40	add	x15, x15, #0x1
00000000001f6e44	cmp	x10, x15
00000000001f6e48	b.ne	0x1f6e34
00000000001f6e4c	b	0x1f6e5c
00000000001f6e50	fcmp	d0, #0.0
00000000001f6e54	and	x14, x10, #0xffffffff
00000000001f6e58	csel	x13, x13, x14, eq
00000000001f6e5c	str	d0, [x12, x10, lsl #3]
00000000001f6e60	add	x10, x10, #0x1
00000000001f6e64	add	x9, x9, #0x8
00000000001f6e68	cmp	x10, x8
00000000001f6e6c	b.ne	0x1f6e08
00000000001f6e70	mov	x9, #0x0
00000000001f6e74	ldr	x10, [x2]
00000000001f6e78	ldrsw	x15, [x0, #0x24]
00000000001f6e7c	add	w11, w15, #0x1
00000000001f6e80	ldr	x12, [x0, #0x8]
00000000001f6e84	add	x13, x10, x8, lsl #3
00000000001f6e88	sub	x14, x8, #0x1
00000000001f6e8c	mul	x14, x14, x15
00000000001f6e90	lsl	x14, x14, #3
00000000001f6e94	add	x14, x14, x8, lsl #3
00000000001f6e98	add	x14, x12, x14
00000000001f6e9c	mvn	x15, x15
00000000001f6ea0	lsl	x15, x15, #3
00000000001f6ea4	mov	x16, x8
00000000001f6ea8	sub	x17, x16, #0x1
00000000001f6eac	ldr	d0, [x10, x17, lsl #3]
00000000001f6eb0	mov	x0, x14
00000000001f6eb4	mov	x1, x9
00000000001f6eb8	cmp	x16, x8
00000000001f6ebc	b.ge	0x1f6ed4
00000000001f6ec0	ldr	d1, [x0], #0x8
00000000001f6ec4	ldr	d2, [x13, x1, lsl #3]
00000000001f6ec8	fmsub	d0, d1, d2, d0
00000000001f6ecc	add	x1, x1, #0x1
00000000001f6ed0	cbnz	w1, 0x1f6ec0
00000000001f6ed4	mul	w0, w11, w17
00000000001f6ed8	ldr	d1, [x12, w0, sxtw #3]
00000000001f6edc	fdiv	d0, d0, d1
00000000001f6ee0	str	d0, [x10, x17, lsl #3]
00000000001f6ee4	sub	x9, x9, #0x1
00000000001f6ee8	add	x14, x14, x15
00000000001f6eec	cmp	x16, #0x1
00000000001f6ef0	mov	x16, x17
00000000001f6ef4	b.gt	0x1f6ea8
00000000001f6ef8	ret
```

### `ccMatrix::Determinant() const`

- **符号原名**：`__ZNK8ccMatrix11DeterminantEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
00000000001f6efc	sub	sp, sp, #0x70
00000000001f6f00	stp	d9, d8, [sp, #0x40]
00000000001f6f04	stp	x20, x19, [sp, #0x50]
00000000001f6f08	stp	x29, x30, [sp, #0x60]
00000000001f6f0c	add	x29, sp, #0x60
00000000001f6f10	mov	x19, x0
00000000001f6f14	mov	x0, sp
00000000001f6f18	mov	x1, x19
00000000001f6f1c	bl	__ZN8ccMatrixC2ERKS_
00000000001f6f20	mov	x0, sp
00000000001f6f24	sub	x2, x29, #0x24
00000000001f6f28	mov	x1, #0x0
00000000001f6f2c	bl	__ZN8ccMatrix15LUDecompositionEPNSt3__16vectorIiNS0_9allocatorIiEEEEPi
00000000001f6f30	ldur	w8, [x29, #-0x24]
00000000001f6f34	scvtf	d8, w8
00000000001f6f38	ldr	w8, [x19, #0x20]
00000000001f6f3c	cmp	w8, #0x1
00000000001f6f40	b.lt	0x1f6f7c
00000000001f6f44	mov	w9, #0x0
00000000001f6f48	ldr	w10, [sp, #0x24]
00000000001f6f4c	add	w10, w10, #0x1
00000000001f6f50	ldr	x0, [sp, #0x8]
00000000001f6f54	ldr	d0, [x0, w9, sxtw #3]
00000000001f6f58	fmul	d8, d8, d0
00000000001f6f5c	add	w9, w9, w10
00000000001f6f60	subs	x8, x8, #0x1
00000000001f6f64	b.ne	0x1f6f54
00000000001f6f68	adrp	x8, 1967 ; 0x9a5000
00000000001f6f6c	add	x8, x8, #0x8b8
00000000001f6f70	add	x8, x8, #0x10
00000000001f6f74	str	x8, [sp]
00000000001f6f78	b	0x1f6f94
00000000001f6f7c	ldr	x0, [sp, #0x8]
00000000001f6f80	adrp	x8, 1967 ; 0x9a5000
00000000001f6f84	add	x8, x8, #0x8b8
00000000001f6f88	add	x8, x8, #0x10
00000000001f6f8c	str	x8, [sp]
00000000001f6f90	cbz	x0, 0x1f6f9c
00000000001f6f94	str	x0, [sp, #0x10]
00000000001f6f98	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f6f9c	fmov	d0, d8
00000000001f6fa0	ldp	x29, x30, [sp, #0x60]
00000000001f6fa4	ldp	x20, x19, [sp, #0x50]
00000000001f6fa8	ldp	d9, d8, [sp, #0x40]
00000000001f6fac	add	sp, sp, #0x70
00000000001f6fb0	ret
00000000001f6fb4	mov	x19, x0
00000000001f6fb8	adrp	x8, 1967 ; 0x9a5000
00000000001f6fbc	add	x8, x8, #0x8b8
00000000001f6fc0	add	x8, x8, #0x10
00000000001f6fc4	str	x8, [sp]
00000000001f6fc8	ldr	x0, [sp, #0x8]
00000000001f6fcc	cbz	x0, 0x1f6fd8
00000000001f6fd0	str	x0, [sp, #0x10]
00000000001f6fd4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f6fd8	mov	x0, x19
00000000001f6fdc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMatrix::MakeUnitMatrix(int)`

- **符号原名**：`__ZN8ccMatrix14MakeUnitMatrixEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000001f67dc	sub	sp, sp, #0x30
00000000001f67e0	stp	x20, x19, [sp, #0x10]
00000000001f67e4	stp	x29, x30, [sp, #0x20]
00000000001f67e8	add	x29, sp, #0x20
00000000001f67ec	mov	x19, x0
00000000001f67f0	tbnz	w1, #0x1f, 0x1f6808
00000000001f67f4	str	xzr, [sp, #0x8]
00000000001f67f8	add	x3, sp, #0x8
00000000001f67fc	mov	x0, x19
00000000001f6800	mov	x2, x1
00000000001f6804	bl	__ZN8ccMatrix9DimensionEiiRKd
00000000001f6808	ldp	w8, w9, [x19, #0x20]
00000000001f680c	cmp	w8, w9
00000000001f6810	b.eq	0x1f6820
00000000001f6814	adrp	x0, 1830 ; 0x91c000
00000000001f6818	add	x0, x0, #0xdc1 ; literal pool for: "Mismatching row/column dimensions"
00000000001f681c	bl	__ZN5ccErr5ThrowEPKcz
00000000001f6820	ldp	x20, x8, [x19, #0x8]
00000000001f6824	sub	x8, x8, x20
00000000001f6828	cmp	x8, #0x1
00000000001f682c	b.lt	0x1f6850
00000000001f6830	lsr	x9, x8, #3
00000000001f6834	cmp	x8, #0x7
00000000001f6838	cset	w8, hi
00000000001f683c	sub	x8, x9, x8
00000000001f6840	lsl	x8, x8, #3
00000000001f6844	add	x1, x8, #0x8
00000000001f6848	mov	x0, x20
00000000001f684c	bl	0x889454 ; symbol stub for: _bzero
00000000001f6850	ldr	w8, [x19, #0x20]
00000000001f6854	cmp	w8, #0x1
00000000001f6858	b.lt	0x1f687c
00000000001f685c	mov	w9, #0x0
00000000001f6860	ldr	w10, [x19, #0x24]
00000000001f6864	add	w10, w10, #0x1
00000000001f6868	mov	x11, #0x3ff0000000000000
00000000001f686c	str	x11, [x20, w9, sxtw #3]
00000000001f6870	add	w9, w9, w10
00000000001f6874	subs	x8, x8, #0x1
00000000001f6878	b.ne	0x1f686c
00000000001f687c	ldp	x29, x30, [sp, #0x20]
00000000001f6880	ldp	x20, x19, [sp, #0x10]
00000000001f6884	add	sp, sp, #0x30
00000000001f6888	ret
```

### `ccMatrix::operator*=(ccMatrix const&)`

- **符号原名**：`__ZN8ccMatrixmLERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
00000000001f6590	sub	sp, sp, #0x70
00000000001f6594	stp	x22, x21, [sp, #0x40]
00000000001f6598	stp	x20, x19, [sp, #0x50]
00000000001f659c	stp	x29, x30, [sp, #0x60]
00000000001f65a0	add	x29, sp, #0x60
00000000001f65a4	mov	x19, x0
00000000001f65a8	adrp	x21, 1967 ; 0x9a5000
00000000001f65ac	add	x21, x21, #0x8b8
00000000001f65b0	add	x20, x21, #0x10
00000000001f65b4	str	x20, [sp, #0x8]
00000000001f65b8	movi.2d	v0, #0000000000000000
00000000001f65bc	stp	q0, q0, [sp, #0x10]
00000000001f65c0	stur	q0, [sp, #0x30]
00000000001f65c4	add	x2, sp, #0x8
00000000001f65c8	bl	__Z8MultiplyRK8ccMatrixS1_RS_
00000000001f65cc	add	x1, sp, #0x8
00000000001f65d0	mov	x0, x19
00000000001f65d4	bl	__ZN8ccMatrixaSERKS_
00000000001f65d8	add	x8, x21, #0x10
00000000001f65dc	str	x8, [sp, #0x8]
00000000001f65e0	ldr	x0, [sp, #0x10]
00000000001f65e4	cbz	x0, 0x1f65f0
00000000001f65e8	str	x0, [sp, #0x18]
00000000001f65ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f65f0	ldp	x29, x30, [sp, #0x60]
00000000001f65f4	ldp	x20, x19, [sp, #0x50]
00000000001f65f8	ldp	x22, x21, [sp, #0x40]
00000000001f65fc	add	sp, sp, #0x70
00000000001f6600	ret
00000000001f6604	mov	x19, x0
00000000001f6608	str	x20, [sp, #0x8]
00000000001f660c	ldr	x0, [sp, #0x10]
00000000001f6610	cbz	x0, 0x1f661c
00000000001f6614	str	x0, [sp, #0x18]
00000000001f6618	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f661c	mov	x0, x19
00000000001f6620	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMatrix::ccMatrix(int, int)`

- **符号原名**：`__ZN8ccMatrixC2Eii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000001f6398	sub	sp, sp, #0x30
00000000001f639c	stp	x20, x19, [sp, #0x10]
00000000001f63a0	stp	x29, x30, [sp, #0x20]
00000000001f63a4	add	x29, sp, #0x20
00000000001f63a8	mov	x19, x0
00000000001f63ac	adrp	x8, 1967 ; 0x9a5000
00000000001f63b0	add	x8, x8, #0x8b8
00000000001f63b4	add	x8, x8, #0x10
00000000001f63b8	str	x8, [x0]
00000000001f63bc	mov	x20, x0
00000000001f63c0	str	xzr, [x20, #0x8]!
00000000001f63c4	stp	xzr, xzr, [x0, #0x10]
00000000001f63c8	str	xzr, [sp, #0x8]
00000000001f63cc	add	x3, sp, #0x8
00000000001f63d0	bl	__ZN8ccMatrix9DimensionEiiRKd
00000000001f63d4	mov	x0, x19
00000000001f63d8	ldp	x29, x30, [sp, #0x20]
00000000001f63dc	ldp	x20, x19, [sp, #0x10]
00000000001f63e0	add	sp, sp, #0x30
00000000001f63e4	ret
00000000001f63e8	mov	x8, x20
00000000001f63ec	mov	x20, x0
00000000001f63f0	ldr	x0, [x8]
00000000001f63f4	cbz	x0, 0x1f6400
00000000001f63f8	str	x0, [x19, #0x10]
00000000001f63fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f6400	mov	x0, x20
00000000001f6404	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMatrix::Dimension(int, int, double const&)`

- **符号原名**：`__ZN8ccMatrix9DimensionEiiRKd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000001f6408	stp	x22, x21, [sp, #-0x30]!
00000000001f640c	stp	x20, x19, [sp, #0x10]
00000000001f6410	stp	x29, x30, [sp, #0x20]
00000000001f6414	add	x29, sp, #0x20
00000000001f6418	mov	x19, x3
00000000001f641c	mov	x20, x0
00000000001f6420	stp	w1, w2, [x0, #0x20]
00000000001f6424	add	x21, x0, #0x8
00000000001f6428	mov	x0, x21
00000000001f642c	mov	x1, #0x0
00000000001f6430	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE6resizeEm
00000000001f6434	ldpsw	x8, x9, [x20, #0x20]
00000000001f6438	smull	x1, w9, w8
00000000001f643c	mov	x0, x21
00000000001f6440	mov	x2, x19
00000000001f6444	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE6resizeEmRKd
00000000001f6448	ldp	x8, x9, [x20, #0x8]
00000000001f644c	cmp	x8, x9
00000000001f6450	csel	x8, xzr, x8, eq
00000000001f6454	ldp	w9, w10, [x20, #0x20]
00000000001f6458	mul	w9, w10, w9
00000000001f645c	add	x9, x8, w9, sxtw #3
00000000001f6460	stp	x8, x9, [x20, #0x28]
00000000001f6464	ldp	x29, x30, [sp, #0x20]
00000000001f6468	ldp	x20, x19, [sp, #0x10]
00000000001f646c	ldp	x22, x21, [sp], #0x30
00000000001f6470	ret
```

### `ccMatrix::Equals(ccMatrix const&, double) const`

- **符号原名**：`__ZNK8ccMatrix6EqualsERKS_d`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000001f6770	ldr	w8, [x0, #0x20]
00000000001f6774	ldr	w9, [x1, #0x20]
00000000001f6778	cmp	w8, w9
00000000001f677c	b.ne	0x1f67cc
00000000001f6780	ldr	w8, [x0, #0x24]
00000000001f6784	ldr	w9, [x1, #0x24]
00000000001f6788	cmp	w8, w9
00000000001f678c	b.ne	0x1f67cc
00000000001f6790	ldp	x10, x8, [x0, #0x28]
00000000001f6794	cmp	x10, x8
00000000001f6798	b.eq	0x1f67d4
00000000001f679c	ldr	x9, [x1, #0x28]
00000000001f67a0	add	x10, x10, #0x8
00000000001f67a4	ldr	d1, [x9], #0x8
00000000001f67a8	ldur	d2, [x10, #-0x8]
00000000001f67ac	fabd	d1, d2, d1
00000000001f67b0	fcmp	d1, d0
00000000001f67b4	ccmp	x10, x8, #0x4, le
00000000001f67b8	add	x10, x10, #0x8
00000000001f67bc	b.ne	0x1f67a4
00000000001f67c0	fcmp	d1, d0
00000000001f67c4	cset	w0, le
00000000001f67c8	ret
00000000001f67cc	mov	w0, #0x0
00000000001f67d0	ret
00000000001f67d4	mov	w0, #0x1
00000000001f67d8	ret
```

### `ccMatrix::ccSerialize(csBinaryStream&) const`

- **符号原名**：`__ZNK8ccMatrix11ccSerializeER14csBinaryStream`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000001f6fe0	stp	x20, x19, [sp, #-0x20]!
00000000001f6fe4	stp	x29, x30, [sp, #0x10]
00000000001f6fe8	add	x29, sp, #0x10
00000000001f6fec	mov	x20, x1
00000000001f6ff0	mov	x19, x0
00000000001f6ff4	add	x1, x0, #0x20
00000000001f6ff8	mov	x0, x20
00000000001f6ffc	bl	__ZleIiER14csBinaryStreamS1_RT_
00000000001f7000	add	x1, x19, #0x24
00000000001f7004	bl	__ZleIiER14csBinaryStreamS1_RT_
00000000001f7008	add	x1, x19, #0x8
00000000001f700c	mov	x0, x20
00000000001f7010	mov	w2, #0x1
00000000001f7014	bl	__Z21csSerializeVector_ExtIdtdEvR14csBinaryStreamRNSt3__16vectorIT_NS2_9allocatorIS4_EEEEb
00000000001f7018	ldrb	w8, [x20, #0x10]
00000000001f701c	tbz	w8, #0x0, 0x1f703c
00000000001f7020	ldp	x8, x9, [x19, #0x8]
00000000001f7024	cmp	x8, x9
00000000001f7028	csel	x8, xzr, x8, eq
00000000001f702c	ldp	w9, w10, [x19, #0x20]
00000000001f7030	mul	w9, w10, w9
00000000001f7034	add	x9, x8, w9, sxtw #3
00000000001f7038	stp	x8, x9, [x19, #0x28]
00000000001f703c	ldp	x29, x30, [sp, #0x10]
00000000001f7040	ldp	x20, x19, [sp], #0x20
00000000001f7044	ret
```

### `ccMatrix::operator=(ccMatrix const&)`

- **符号原名**：`__ZN8ccMatrixaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000001f6504	stp	x20, x19, [sp, #-0x20]!
00000000001f6508	stp	x29, x30, [sp, #0x10]
00000000001f650c	add	x29, sp, #0x10
00000000001f6510	mov	x19, x0
00000000001f6514	ldr	d0, [x1, #0x20]
00000000001f6518	str	d0, [x0, #0x20]
00000000001f651c	cmp	x0, x1
00000000001f6520	b.eq	0x1f653c
00000000001f6524	add	x0, x19, #0x8
00000000001f6528	ldp	x8, x2, [x1, #0x8]
00000000001f652c	sub	x9, x2, x8
00000000001f6530	asr	x3, x9, #3
00000000001f6534	mov	x1, x8
00000000001f6538	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE18__assign_with_sizeB8ue170006IPdS5_EEvT_T0_l
00000000001f653c	ldp	x8, x9, [x19, #0x8]
00000000001f6540	cmp	x8, x9
00000000001f6544	csel	x8, xzr, x8, eq
00000000001f6548	ldp	w9, w10, [x19, #0x20]
00000000001f654c	mul	w9, w10, w9
00000000001f6550	add	x9, x8, w9, sxtw #3
00000000001f6554	stp	x8, x9, [x19, #0x28]
00000000001f6558	mov	x0, x19
00000000001f655c	ldp	x29, x30, [sp, #0x10]
00000000001f6560	ldp	x20, x19, [sp], #0x20
00000000001f6564	ret
```

### `ccMatrix::ccMatrix(ccMatrix const&)`

- **符号原名**：`__ZN8ccMatrixC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000001f64a4	stp	x20, x19, [sp, #-0x20]!
00000000001f64a8	stp	x29, x30, [sp, #0x10]
00000000001f64ac	add	x29, sp, #0x10
00000000001f64b0	mov	x19, x0
00000000001f64b4	adrp	x8, 1967 ; 0x9a5000
00000000001f64b8	add	x8, x8, #0x8b8
00000000001f64bc	add	x8, x8, #0x10
00000000001f64c0	str	x8, [x0]
00000000001f64c4	mov	x20, x0
00000000001f64c8	str	xzr, [x20, #0x8]!
00000000001f64cc	stp	xzr, xzr, [x0, #0x10]
00000000001f64d0	bl	__ZN8ccMatrixaSERKS_
00000000001f64d4	mov	x0, x19
00000000001f64d8	ldp	x29, x30, [sp, #0x10]
00000000001f64dc	ldp	x20, x19, [sp], #0x20
00000000001f64e0	ret
00000000001f64e4	mov	x8, x20
00000000001f64e8	mov	x20, x0
00000000001f64ec	ldr	x0, [x8]
00000000001f64f0	cbz	x0, 0x1f64fc
00000000001f64f4	str	x0, [x19, #0x10]
00000000001f64f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f64fc	mov	x0, x20
00000000001f6500	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMatrix::FindExtremeValue(bool (*)(double const&, double const&)) const`

- **符号原名**：`__ZNK8ccMatrix16FindExtremeValueEPFbRKdS1_E`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000001f688c	stp	x22, x21, [sp, #-0x30]!
00000000001f6890	stp	x20, x19, [sp, #0x10]
00000000001f6894	stp	x29, x30, [sp, #0x20]
00000000001f6898	add	x29, sp, #0x20
00000000001f689c	ldp	x19, x8, [x0, #0x28]
00000000001f68a0	add	x22, x19, #0x8
00000000001f68a4	cmp	x22, x8
00000000001f68a8	b.eq	0x1f68d8
00000000001f68ac	mov	x20, x1
00000000001f68b0	mov	x21, x0
00000000001f68b4	mov	x0, x22
00000000001f68b8	mov	x1, x19
00000000001f68bc	blr	x20
00000000001f68c0	cmp	w0, #0x0
00000000001f68c4	csel	x19, x22, x19, ne
00000000001f68c8	add	x22, x22, #0x8
00000000001f68cc	ldr	x8, [x21, #0x30]
00000000001f68d0	cmp	x22, x8
00000000001f68d4	b.ne	0x1f68b4
00000000001f68d8	mov	x0, x19
00000000001f68dc	ldp	x29, x30, [sp, #0x20]
00000000001f68e0	ldp	x20, x19, [sp, #0x10]
00000000001f68e4	ldp	x22, x21, [sp], #0x30
00000000001f68e8	ret
```

### `ccMatrix::~ccMatrix()`

- **符号原名**：`__ZN8ccMatrixD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000000fe304	stp	x20, x19, [sp, #-0x20]!
00000000000fe308	stp	x29, x30, [sp, #0x10]
00000000000fe30c	add	x29, sp, #0x10
00000000000fe310	mov	x19, x0
00000000000fe314	adrp	x8, 1413 ; 0x683000
00000000000fe318	add	x8, x8, #0xc48
00000000000fe31c	add	x8, x8, #0x10
00000000000fe320	str	x8, [x0]
00000000000fe324	ldr	x0, [x0, #0x8]
00000000000fe328	cbz	x0, 0xfe334
00000000000fe32c	str	x0, [x19, #0x10]
00000000000fe330	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000fe334	mov	x0, x19
00000000000fe338	ldp	x29, x30, [sp, #0x10]
00000000000fe33c	ldp	x20, x19, [sp], #0x20
00000000000fe340	ret
```

### `ccMatrix::~ccMatrix()`

- **符号原名**：`__ZN8ccMatrixD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000101124	stp	x20, x19, [sp, #-0x20]!
0000000000101128	stp	x29, x30, [sp, #0x10]
000000000010112c	add	x29, sp, #0x10
0000000000101130	mov	x19, x0
0000000000101134	adrp	x8, 1410 ; 0x683000
0000000000101138	add	x8, x8, #0xc48
000000000010113c	add	x8, x8, #0x10
0000000000101140	str	x8, [x0]
0000000000101144	ldr	x0, [x0, #0x8]
0000000000101148	cbz	x0, 0x101154
000000000010114c	str	x0, [x19, #0x10]
0000000000101150	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000101154	mov	x0, x19
0000000000101158	ldp	x29, x30, [sp, #0x10]
000000000010115c	ldp	x20, x19, [sp], #0x20
0000000000101160	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `ccMatrix::~ccMatrix()`

- **符号原名**：`__ZN8ccMatrixD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000022060	stp	x20, x19, [sp, #-0x20]!
0000000000022064	stp	x29, x30, [sp, #0x10]
0000000000022068	add	x29, sp, #0x10
000000000002206c	mov	x19, x0
0000000000022070	adrp	x8, 2435 ; 0x9a5000
0000000000022074	add	x8, x8, #0x8b8
0000000000022078	add	x8, x8, #0x10
000000000002207c	str	x8, [x0]
0000000000022080	ldr	x0, [x0, #0x8]
0000000000022084	cbz	x0, 0x22090
0000000000022088	str	x0, [x19, #0x10]
000000000002208c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000022090	mov	x0, x19
0000000000022094	ldp	x29, x30, [sp, #0x10]
0000000000022098	ldp	x20, x19, [sp], #0x20
000000000002209c	ret
```

### `ccMatrix::~ccMatrix()`

- **符号原名**：`__ZN8ccMatrixD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000023c00	stp	x20, x19, [sp, #-0x20]!
0000000000023c04	stp	x29, x30, [sp, #0x10]
0000000000023c08	add	x29, sp, #0x10
0000000000023c0c	mov	x19, x0
0000000000023c10	adrp	x8, 2434 ; 0x9a5000
0000000000023c14	add	x8, x8, #0x8b8
0000000000023c18	add	x8, x8, #0x10
0000000000023c1c	str	x8, [x0]
0000000000023c20	ldr	x0, [x0, #0x8]
0000000000023c24	cbz	x0, 0x23c30
0000000000023c28	str	x0, [x19, #0x10]
0000000000023c2c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000023c30	mov	x0, x19
0000000000023c34	ldp	x29, x30, [sp, #0x10]
0000000000023c38	ldp	x20, x19, [sp], #0x20
0000000000023c3c	b	0x889280 ; symbol stub for: __ZdlPv
```

### `ccMatrix::IsZero(double) const`

- **符号原名**：`__ZNK8ccMatrix6IsZeroEd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000001f6734	ldp	x9, x8, [x0, #0x28]
00000000001f6738	cmp	x9, x8
00000000001f673c	b.eq	0x1f6768
00000000001f6740	add	x9, x9, #0x8
00000000001f6744	ldur	d1, [x9, #-0x8]
00000000001f6748	fabs	d1, d1
00000000001f674c	fcmp	d1, d0
00000000001f6750	ccmp	x9, x8, #0x4, le
00000000001f6754	add	x9, x9, #0x8
00000000001f6758	b.ne	0x1f6744
00000000001f675c	fcmp	d1, d0
00000000001f6760	cset	w0, le
00000000001f6764	ret
00000000001f6768	mov	w0, #0x1
00000000001f676c	ret
```

### `ccMatrix::LocantToRowCol(double const*, int&, int&) const`

- **符号原名**：`__ZNK8ccMatrix14LocantToRowColEPKdRiS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000001f6478	ldr	x8, [x0, #0x28]
00000000001f647c	sub	x8, x1, x8
00000000001f6480	lsr	x8, x8, #3
00000000001f6484	ldr	w9, [x0, #0x24]
00000000001f6488	sdiv	w9, w8, w9
00000000001f648c	str	w9, [x2]
00000000001f6490	ldr	w9, [x0, #0x24]
00000000001f6494	sdiv	w10, w8, w9
00000000001f6498	msub	w8, w10, w9, w8
00000000001f649c	str	w8, [x3]
00000000001f64a0	ret
```

### `ccMatrix::operator*=(double const&)`

- **符号原名**：`__ZN8ccMatrixmLERKd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000001f656c	ldp	x8, x9, [x0, #0x28]
00000000001f6570	cmp	x8, x9
00000000001f6574	b.eq	0x1f658c
00000000001f6578	ldr	d0, [x1]
00000000001f657c	ldr	d1, [x8]
00000000001f6580	fmul	d0, d0, d1
00000000001f6584	str	d0, [x8], #0x8
00000000001f6588	b	0x1f6570
00000000001f658c	ret
```

