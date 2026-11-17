# 类反汇编规范：`LabelGroupException`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LabelGroupException::SumCharges() const` | 30 | Medium |
| `LabelGroupException::LabelGroupException(ParseException const*)` | 1 | Trivial/Inline |
| `LabelGroupException::AddIsotope(unsigned long, CDXIsotope)` | 17 | Medium |
| `LabelGroupException::AddCharge(unsigned long, int)` | 19 | Medium |
| `LabelGroupException::AddRadical(unsigned long, int)` | 19 | Medium |
| `LabelGroupException::LabelGroupException(ParseException const*)` | 75 | Complex |
| `LabelGroupException::GetAvailableValences(int*, int*) const` | 42 | Complex |
| `LabelGroupException::TestConnection(LabelGroupReal*, int, preferredConnection) const` | 8 | Medium |
| `LabelGroupException::AddConnection(LabelGroupReal*, int, preferredConnection)` | 1 | Trivial/Inline |
| `LabelGroupException::Clone() const` | 5 | Medium |
| `LabelGroupException::GetConnectionNodeNumber(int) const` | 6 | Medium |
| `LabelGroupException::ConvertLGNode(AtomBondTable&)` | 6 | Medium |
| `LabelGroupException::~LabelGroupException()` | 1 | Trivial/Inline |
| `LabelGroupException::~LabelGroupException()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LabelGroupException::LabelGroupException(ParseException const*)`

- **符号原名**：`__ZN19LabelGroupExceptionC2EPK14ParseException`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：75 行

```asm
00000000004a63cc	stp	x22, x21, [sp, #-0x30]!
00000000004a63d0	stp	x20, x19, [sp, #0x10]
00000000004a63d4	stp	x29, x30, [sp, #0x20]
00000000004a63d8	add	x29, sp, #0x20
00000000004a63dc	mov	x20, x1
00000000004a63e0	mov	x19, x0
00000000004a63e4	ldr	x8, [x1]
00000000004a63e8	ldr	x8, [x8, #0x20]
00000000004a63ec	mov	x0, x1
00000000004a63f0	blr	x8
00000000004a63f4	mov	x21, x0
00000000004a63f8	ldr	x8, [x20]
00000000004a63fc	ldr	x8, [x8, #0x28]
00000000004a6400	mov	x0, x20
00000000004a6404	blr	x8
00000000004a6408	adrp	x8, 617 ; 0x70f000
00000000004a640c	add	x8, x8, #0xd20
00000000004a6410	ldr	w9, [x8]
00000000004a6414	str	w9, [x19, #0x10]
00000000004a6418	strb	wzr, [x19, #0x30]
00000000004a641c	stp	xzr, xzr, [x19, #0x20]
00000000004a6420	str	xzr, [x19, #0x18]
00000000004a6424	mov	w10, #-0x1
00000000004a6428	str	w10, [x19, #0x34]
00000000004a642c	add	w9, w9, w21
00000000004a6430	str	w9, [x8]
00000000004a6434	adrp	x8, 617 ; 0x70f000
00000000004a6438	add	x8, x8, #0xd24
00000000004a643c	ldr	w9, [x8]
00000000004a6440	add	w9, w9, w0
00000000004a6444	adrp	x10, 518 ; 0x6ac000
00000000004a6448	add	x10, x10, #0x318
00000000004a644c	str	w9, [x8]
00000000004a6450	stp	x10, x19, [x19]
00000000004a6454	str	x20, [x19, #0x38]
00000000004a6458	ldr	x8, [x20]
00000000004a645c	ldr	x8, [x8, #0x20]
00000000004a6460	mov	x0, x20
00000000004a6464	blr	x8
00000000004a6468	cmp	w0, #0x1
00000000004a646c	b.lt	0x4a6480
00000000004a6470	add	x8, x19, #0x40
00000000004a6474	ubfiz	x1, x0, #2, #32
00000000004a6478	mov	x0, x8
00000000004a647c	bl	0x575b84 ; symbol stub for: _bzero
00000000004a6480	ldr	x8, [x20]
00000000004a6484	ldr	x8, [x8, #0x20]
00000000004a6488	mov	x0, x20
00000000004a648c	blr	x8
00000000004a6490	cmp	w0, #0x1
00000000004a6494	b.lt	0x4a64a8
00000000004a6498	add	x8, x19, #0x5c
00000000004a649c	ubfiz	x1, x0, #2, #32
00000000004a64a0	mov	x0, x8
00000000004a64a4	bl	0x575b84 ; symbol stub for: _bzero
00000000004a64a8	ldr	x8, [x20]
00000000004a64ac	ldr	x8, [x8, #0x20]
00000000004a64b0	mov	x0, x20
00000000004a64b4	blr	x8
00000000004a64b8	cmp	w0, #0x1
00000000004a64bc	b.lt	0x4a64d0
00000000004a64c0	add	x8, x19, #0x78
00000000004a64c4	ubfiz	x1, x0, #2, #32
00000000004a64c8	mov	x0, x8
00000000004a64cc	bl	0x575b84 ; symbol stub for: _bzero
00000000004a64d0	mov	x0, x19
00000000004a64d4	ldp	x29, x30, [sp, #0x20]
00000000004a64d8	ldp	x20, x19, [sp, #0x10]
00000000004a64dc	ldp	x22, x21, [sp], #0x30
00000000004a64e0	ret
00000000004a64e4	mov	x20, x0
00000000004a64e8	mov	x0, x19
00000000004a64ec	bl	__ZN14LabelGroupRealD2Ev
00000000004a64f0	mov	x0, x20
00000000004a64f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelGroupException::GetAvailableValences(int*, int*) const`

- **符号原名**：`__ZNK19LabelGroupException20GetAvailableValencesEPiS0_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
00000000004a64f8	stp	x22, x21, [sp, #-0x30]!
00000000004a64fc	stp	x20, x19, [sp, #0x10]
00000000004a6500	stp	x29, x30, [sp, #0x20]
00000000004a6504	add	x29, sp, #0x20
00000000004a6508	mov	x19, x2
00000000004a650c	mov	x20, x1
00000000004a6510	mov	x21, x0
00000000004a6514	ldr	x0, [x0, #0x38]
00000000004a6518	ldr	x8, [x0]
00000000004a651c	ldr	x8, [x8]
00000000004a6520	blr	x8
00000000004a6524	ldp	x9, x8, [x21, #0x18]
00000000004a6528	sub	x10, x8, x9
00000000004a652c	lsr	x8, x10, #4
00000000004a6530	cmp	w8, #0x1
00000000004a6534	b.lt	0x4a6564
00000000004a6538	mov	w8, #0x0
00000000004a653c	ubfx	x10, x10, #4, #32
00000000004a6540	add	x10, x10, #0x1
00000000004a6544	sub	w11, w10, #0x2
00000000004a6548	add	x11, x9, w11, uxtw #4
00000000004a654c	ldr	w11, [x11, #0x8]
00000000004a6550	add	w8, w11, w8
00000000004a6554	sub	x10, x10, #0x1
00000000004a6558	cmp	x10, #0x1
00000000004a655c	b.hi	0x4a6544
00000000004a6560	b	0x4a6568
00000000004a6564	mov	w8, #0x0
00000000004a6568	ldr	w9, [x20]
00000000004a656c	sub	w9, w9, w8
00000000004a6570	cmp	w9, #0x0
00000000004a6574	csel	w9, w9, wzr, gt
00000000004a6578	str	w9, [x20]
00000000004a657c	ldr	w9, [x19]
00000000004a6580	sub	w8, w9, w8
00000000004a6584	cmp	w8, #0x0
00000000004a6588	csel	w8, w8, wzr, gt
00000000004a658c	str	w8, [x19]
00000000004a6590	ldp	x29, x30, [sp, #0x20]
00000000004a6594	ldp	x20, x19, [sp, #0x10]
00000000004a6598	ldp	x22, x21, [sp], #0x30
00000000004a659c	ret
```

### `LabelGroupException::SumCharges() const`

- **符号原名**：`__ZNK19LabelGroupException10SumChargesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000004a4dd0	stp	x22, x21, [sp, #-0x30]!
00000000004a4dd4	stp	x20, x19, [sp, #0x10]
00000000004a4dd8	stp	x29, x30, [sp, #0x20]
00000000004a4ddc	add	x29, sp, #0x20
00000000004a4de0	mov	x19, x0
00000000004a4de4	ldr	x0, [x0, #0x38]
00000000004a4de8	ldr	x8, [x0]
00000000004a4dec	ldr	x8, [x8, #0x20]
00000000004a4df0	blr	x8
00000000004a4df4	cmp	w0, #0x1
00000000004a4df8	b.lt	0x4a4e30
00000000004a4dfc	mov	x21, #0x0
00000000004a4e00	mov	w20, #0x0
00000000004a4e04	add	x22, x19, #0x5c
00000000004a4e08	ldr	w8, [x22, x21, lsl #2]
00000000004a4e0c	add	w20, w8, w20
00000000004a4e10	add	x21, x21, #0x1
00000000004a4e14	ldr	x0, [x19, #0x38]
00000000004a4e18	ldr	x8, [x0]
00000000004a4e1c	ldr	x8, [x8, #0x20]
00000000004a4e20	blr	x8
00000000004a4e24	cmp	x21, w0, sxtw
00000000004a4e28	b.lt	0x4a4e08
00000000004a4e2c	b	0x4a4e34
00000000004a4e30	mov	w20, #0x0
00000000004a4e34	mov	x0, x20
00000000004a4e38	ldp	x29, x30, [sp, #0x20]
00000000004a4e3c	ldp	x20, x19, [sp, #0x10]
00000000004a4e40	ldp	x22, x21, [sp], #0x30
00000000004a4e44	ret
```

### `LabelGroupException::AddCharge(unsigned long, int)`

- **符号原名**：`__ZN19LabelGroupException9AddChargeEmi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000004a5fb0	stp	x20, x19, [sp, #-0x20]!
00000000004a5fb4	stp	x29, x30, [sp, #0x10]
00000000004a5fb8	add	x29, sp, #0x10
00000000004a5fbc	mov	x19, x2
00000000004a5fc0	mov	x20, x0
00000000004a5fc4	ldr	x0, [x0, #0x38]
00000000004a5fc8	ldr	x8, [x0]
00000000004a5fcc	ldr	x8, [x8, #0x8]
00000000004a5fd0	blr	x8
00000000004a5fd4	tbnz	w0, #0x1f, 0x4a5fe8
00000000004a5fd8	add	x8, x20, w0, uxtw #2
00000000004a5fdc	ldr	w9, [x8, #0x5c]
00000000004a5fe0	add	w9, w9, w19
00000000004a5fe4	str	w9, [x8, #0x5c]
00000000004a5fe8	mvn	w8, w0
00000000004a5fec	lsr	w0, w8, #31
00000000004a5ff0	ldp	x29, x30, [sp, #0x10]
00000000004a5ff4	ldp	x20, x19, [sp], #0x20
00000000004a5ff8	ret
```

### `LabelGroupException::AddRadical(unsigned long, int)`

- **符号原名**：`__ZN19LabelGroupException10AddRadicalEmi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000004a5ffc	stp	x20, x19, [sp, #-0x20]!
00000000004a6000	stp	x29, x30, [sp, #0x10]
00000000004a6004	add	x29, sp, #0x10
00000000004a6008	mov	x19, x2
00000000004a600c	mov	x20, x0
00000000004a6010	ldr	x0, [x0, #0x38]
00000000004a6014	ldr	x8, [x0]
00000000004a6018	ldr	x8, [x8, #0x8]
00000000004a601c	blr	x8
00000000004a6020	tbnz	w0, #0x1f, 0x4a6034
00000000004a6024	add	x8, x20, w0, uxtw #2
00000000004a6028	ldr	w9, [x8, #0x78]
00000000004a602c	add	w9, w9, w19
00000000004a6030	str	w9, [x8, #0x78]
00000000004a6034	mvn	w8, w0
00000000004a6038	lsr	w0, w8, #31
00000000004a603c	ldp	x29, x30, [sp, #0x10]
00000000004a6040	ldp	x20, x19, [sp], #0x20
00000000004a6044	ret
```

### `LabelGroupException::AddIsotope(unsigned long, CDXIsotope)`

- **符号原名**：`__ZN19LabelGroupException10AddIsotopeEm10CDXIsotope`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000004a5f6c	stp	x20, x19, [sp, #-0x20]!
00000000004a5f70	stp	x29, x30, [sp, #0x10]
00000000004a5f74	add	x29, sp, #0x10
00000000004a5f78	mov	x19, x2
00000000004a5f7c	mov	x20, x0
00000000004a5f80	ldr	x0, [x0, #0x38]
00000000004a5f84	ldr	x8, [x0]
00000000004a5f88	ldr	x8, [x8, #0x8]
00000000004a5f8c	blr	x8
00000000004a5f90	tbnz	w0, #0x1f, 0x4a5f9c
00000000004a5f94	add	x8, x20, w0, uxtw #2
00000000004a5f98	str	w19, [x8, #0x40]
00000000004a5f9c	mvn	w8, w0
00000000004a5fa0	lsr	w0, w8, #31
00000000004a5fa4	ldp	x29, x30, [sp, #0x10]
00000000004a5fa8	ldp	x20, x19, [sp], #0x20
00000000004a5fac	ret
```

### `LabelGroupException::TestConnection(LabelGroupReal*, int, preferredConnection) const`

- **符号原名**：`__ZNK19LabelGroupException14TestConnectionEP14LabelGroupReali19preferredConnection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000004a65a0	mov	x4, x3
00000000004a65a4	mov	x3, x2
00000000004a65a8	mov	x2, x1
00000000004a65ac	mov	x1, x0
00000000004a65b0	ldr	x0, [x0, #0x38]
00000000004a65b4	ldr	x8, [x0]
00000000004a65b8	ldr	x5, [x8, #0x50]
00000000004a65bc	br	x5
```

### `LabelGroupException::GetConnectionNodeNumber(int) const`

- **符号原名**：`__ZNK19LabelGroupException23GetConnectionNodeNumberEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000004a65d8	mov	x2, x1
00000000004a65dc	mov	x1, x0
00000000004a65e0	ldr	x0, [x0, #0x38]
00000000004a65e4	ldr	x8, [x0]
00000000004a65e8	ldr	x3, [x8, #0x60]
00000000004a65ec	br	x3
```

### `LabelGroupException::ConvertLGNode(AtomBondTable&)`

- **符号原名**：`__ZN19LabelGroupException13ConvertLGNodeER13AtomBondTable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000004a65f0	mov	x2, x1
00000000004a65f4	mov	x1, x0
00000000004a65f8	ldr	x0, [x0, #0x38]
00000000004a65fc	ldr	x8, [x0]
00000000004a6600	ldr	x3, [x8, #0x48]
00000000004a6604	br	x3
```

### `LabelGroupException::Clone() const`

- **符号原名**：`__ZNK19LabelGroupException5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a65c4	mov	x1, x0
00000000004a65c8	ldr	x0, [x0, #0x38]
00000000004a65cc	ldr	x8, [x0]
00000000004a65d0	ldr	x2, [x8, #0x68]
00000000004a65d4	br	x2
```

### `LabelGroupException::~LabelGroupException()`

- **符号原名**：`__ZN19LabelGroupExceptionD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6a7c	stp	x29, x30, [sp, #-0x10]!
00000000004a6a80	mov	x29, sp
00000000004a6a84	bl	__ZN14LabelGroupRealD2Ev
00000000004a6a88	ldp	x29, x30, [sp], #0x10
00000000004a6a8c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

