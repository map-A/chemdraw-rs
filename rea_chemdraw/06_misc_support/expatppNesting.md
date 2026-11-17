# 类反汇编规范：`expatppNesting`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：28

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `expatppNesting::expatppNesting(expatppNesting*)` | 55 | Complex |
| `expatppNesting::RegisterWithParentXMLParser()` | 5 | Medium |
| `expatppNesting::nestedStartElementCallback(void*, char const*, char const**)` | 6 | Medium |
| `expatppNesting::nestedEndElementCallback(void*, char const*)` | 24 | Medium |
| `expatppNesting::expatppNesting(expatppNesting*)` | 1 | Trivial/Inline |
| `expatppNesting::~expatppNesting()` | 17 | Medium |
| `expatppNesting::~expatppNesting()` | 17 | Medium |
| `expatppNesting::~expatppNesting()` | 18 | Medium |
| `expatppNesting::SetupHandlers()` | 13 | Medium |
| `expatppNesting::DeleteChild()` | 13 | Medium |
| `expatppNesting::AdoptChild(expatppNesting*)` | 16 | Medium |
| `expatppNesting::switchToNewSubParser(expatppNesting*)` | 13 | Medium |
| `expatppNesting::BeAdopted(expatppNesting*)` | 20 | Medium |
| `expatppNesting::returnToParent()` | 21 | Medium |
| `expatppNesting::expatppNesting(expatppNesting*)` | 55 | Complex |
| `expatppNesting::RegisterWithParentXMLParser()` | 5 | Medium |
| `expatppNesting::nestedStartElementCallback(void*, char const*, char const**)` | 6 | Medium |
| `expatppNesting::nestedEndElementCallback(void*, char const*)` | 24 | Medium |
| `expatppNesting::expatppNesting(expatppNesting*)` | 1 | Trivial/Inline |
| `expatppNesting::~expatppNesting()` | 17 | Medium |
| `expatppNesting::~expatppNesting()` | 17 | Medium |
| `expatppNesting::~expatppNesting()` | 18 | Medium |
| `expatppNesting::SetupHandlers()` | 13 | Medium |
| `expatppNesting::DeleteChild()` | 13 | Medium |
| `expatppNesting::AdoptChild(expatppNesting*)` | 16 | Medium |
| `expatppNesting::switchToNewSubParser(expatppNesting*)` | 13 | Medium |
| `expatppNesting::BeAdopted(expatppNesting*)` | 20 | Medium |
| `expatppNesting::returnToParent()` | 21 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `expatppNesting::expatppNesting(expatppNesting*)`

- **符号原名**：`__ZN14expatppNestingC2EPS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
000000000055f854	stp	x20, x19, [sp, #-0x20]!
000000000055f858	stp	x29, x30, [sp, #0x10]
000000000055f85c	add	x29, sp, #0x10
000000000055f860	mov	x19, x0
000000000055f864	adrp	x8, 336 ; 0x6af000
000000000055f868	add	x8, x8, #0xe98
000000000055f86c	stp	x8, xzr, [x0]
000000000055f870	strb	wzr, [x0, #0x10]
000000000055f874	cbz	x1, 0x55f8bc
000000000055f878	mov	x20, x1
000000000055f87c	adrp	x8, 336 ; 0x6af000
000000000055f880	add	x8, x8, #0xf88
000000000055f884	str	wzr, [x19, #0x14]
000000000055f888	mov	w9, #0x1
000000000055f88c	strb	w9, [x19, #0x18]
000000000055f890	stp	x1, xzr, [x19, #0x20]
000000000055f894	ldr	x0, [x1, #0x8]
000000000055f898	stp	x8, x0, [x19]
000000000055f89c	mov	x1, x19
000000000055f8a0	bl	_XML_SetUserData
000000000055f8a4	ldr	x8, [x20]
000000000055f8a8	ldr	x8, [x8, #0xe0]
000000000055f8ac	mov	x0, x20
000000000055f8b0	mov	x1, x19
000000000055f8b4	blr	x8
000000000055f8b8	b	0x55f90c
000000000055f8bc	mov	x0, #0x0
000000000055f8c0	bl	_XML_ParserCreate
000000000055f8c4	str	x0, [x19, #0x8]
000000000055f8c8	ldr	x8, [x19]
000000000055f8cc	ldr	x8, [x8, #0xd0]
000000000055f8d0	mov	x0, x19
000000000055f8d4	blr	x8
000000000055f8d8	adrp	x8, 336 ; 0x6af000
000000000055f8dc	add	x8, x8, #0xf88
000000000055f8e0	str	x8, [x19]
000000000055f8e4	str	wzr, [x19, #0x14]
000000000055f8e8	mov	w8, #0x1
000000000055f8ec	strb	w8, [x19, #0x18]
000000000055f8f0	stp	xzr, xzr, [x19, #0x20]
000000000055f8f4	ldr	x0, [x19, #0x8]
000000000055f8f8	adrp	x1, 0 ; 0x55f000
000000000055f8fc	add	x1, x1, #0x944
000000000055f900	adrp	x2, 0 ; 0x55f000
000000000055f904	add	x2, x2, #0x95c
000000000055f908	bl	_XML_SetElementHandler
000000000055f90c	mov	x0, x19
000000000055f910	ldp	x29, x30, [sp, #0x10]
000000000055f914	ldp	x20, x19, [sp], #0x20
000000000055f918	ret
000000000055f91c	mov	x20, x0
000000000055f920	mov	x0, x19
000000000055f924	bl	__ZN7expatppD2Ev
000000000055f928	mov	x0, x20
000000000055f92c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `expatppNesting::expatppNesting(expatppNesting*)`

- **符号原名**：`__ZN14expatppNestingC2EPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：55 行

```asm
000000000086b914	stp	x20, x19, [sp, #-0x20]!
000000000086b918	stp	x29, x30, [sp, #0x10]
000000000086b91c	add	x29, sp, #0x10
000000000086b920	mov	x19, x0
000000000086b924	adrp	x8, 368 ; 0x9db000
000000000086b928	add	x8, x8, #0x710
000000000086b92c	stp	x8, xzr, [x0]
000000000086b930	strb	wzr, [x0, #0x10]
000000000086b934	cbz	x1, 0x86b97c
000000000086b938	mov	x20, x1
000000000086b93c	adrp	x8, 368 ; 0x9db000
000000000086b940	add	x8, x8, #0x800
000000000086b944	str	wzr, [x19, #0x14]
000000000086b948	mov	w9, #0x1
000000000086b94c	strb	w9, [x19, #0x18]
000000000086b950	stp	x1, xzr, [x19, #0x20]
000000000086b954	ldr	x0, [x1, #0x8]
000000000086b958	stp	x8, x0, [x19]
000000000086b95c	mov	x1, x19
000000000086b960	bl	_XML_SetUserData
000000000086b964	ldr	x8, [x20]
000000000086b968	ldr	x8, [x8, #0xe0]
000000000086b96c	mov	x0, x20
000000000086b970	mov	x1, x19
000000000086b974	blr	x8
000000000086b978	b	0x86b9cc
000000000086b97c	mov	x0, #0x0
000000000086b980	bl	_XML_ParserCreate
000000000086b984	str	x0, [x19, #0x8]
000000000086b988	ldr	x8, [x19]
000000000086b98c	ldr	x8, [x8, #0xd0]
000000000086b990	mov	x0, x19
000000000086b994	blr	x8
000000000086b998	adrp	x8, 368 ; 0x9db000
000000000086b99c	add	x8, x8, #0x800
000000000086b9a0	str	x8, [x19]
000000000086b9a4	str	wzr, [x19, #0x14]
000000000086b9a8	mov	w8, #0x1
000000000086b9ac	strb	w8, [x19, #0x18]
000000000086b9b0	stp	xzr, xzr, [x19, #0x20]
000000000086b9b4	ldr	x0, [x19, #0x8]
000000000086b9b8	adrp	x1, 0 ; 0x86b000
000000000086b9bc	add	x1, x1, #0xa04
000000000086b9c0	adrp	x2, 0 ; 0x86b000
000000000086b9c4	add	x2, x2, #0xa1c
000000000086b9c8	bl	_XML_SetElementHandler
000000000086b9cc	mov	x0, x19
000000000086b9d0	ldp	x29, x30, [sp, #0x10]
000000000086b9d4	ldp	x20, x19, [sp], #0x20
000000000086b9d8	ret
000000000086b9dc	mov	x20, x0
000000000086b9e0	mov	x0, x19
000000000086b9e4	bl	__ZN7expatppD2Ev
000000000086b9e8	mov	x0, x20
000000000086b9ec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `expatppNesting::nestedEndElementCallback(void*, char const*)`

- **符号原名**：`__ZN14expatppNesting24nestedEndElementCallbackEPvPKc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000055f95c	stp	x20, x19, [sp, #-0x20]!
000000000055f960	stp	x29, x30, [sp, #0x10]
000000000055f964	add	x29, sp, #0x10
000000000055f968	cbz	x0, 0x55f9b0
000000000055f96c	mov	x20, x1
000000000055f970	mov	x19, x0
000000000055f974	ldr	w8, [x19, #0x14]
000000000055f978	cbnz	w8, 0x55f990
000000000055f97c	mov	x0, x19
000000000055f980	bl	__ZN14expatppNesting14returnToParentEv
000000000055f984	mov	x19, x0
000000000055f988	cbnz	x0, 0x55f974
000000000055f98c	b	0x55f9b0
000000000055f990	ldr	x8, [x19]
000000000055f994	ldr	x8, [x8, #0x18]
000000000055f998	mov	x0, x19
000000000055f99c	mov	x1, x20
000000000055f9a0	blr	x8
000000000055f9a4	ldr	w8, [x19, #0x14]
000000000055f9a8	sub	w8, w8, #0x1
000000000055f9ac	str	w8, [x19, #0x14]
000000000055f9b0	ldp	x29, x30, [sp, #0x10]
000000000055f9b4	ldp	x20, x19, [sp], #0x20
000000000055f9b8	ret
```

### `expatppNesting::nestedEndElementCallback(void*, char const*)`

- **符号原名**：`__ZN14expatppNesting24nestedEndElementCallbackEPvPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000086ba1c	stp	x20, x19, [sp, #-0x20]!
000000000086ba20	stp	x29, x30, [sp, #0x10]
000000000086ba24	add	x29, sp, #0x10
000000000086ba28	cbz	x0, 0x86ba70
000000000086ba2c	mov	x20, x1
000000000086ba30	mov	x19, x0
000000000086ba34	ldr	w8, [x19, #0x14]
000000000086ba38	cbnz	w8, 0x86ba50
000000000086ba3c	mov	x0, x19
000000000086ba40	bl	__ZN14expatppNesting14returnToParentEv
000000000086ba44	mov	x19, x0
000000000086ba48	cbnz	x0, 0x86ba34
000000000086ba4c	b	0x86ba70
000000000086ba50	ldr	x8, [x19]
000000000086ba54	ldr	x8, [x8, #0x18]
000000000086ba58	mov	x0, x19
000000000086ba5c	mov	x1, x20
000000000086ba60	blr	x8
000000000086ba64	ldr	w8, [x19, #0x14]
000000000086ba68	sub	w8, w8, #0x1
000000000086ba6c	str	w8, [x19, #0x14]
000000000086ba70	ldp	x29, x30, [sp, #0x10]
000000000086ba74	ldp	x20, x19, [sp], #0x20
000000000086ba78	ret
```

### `expatppNesting::returnToParent()`

- **符号原名**：`__ZN14expatppNesting14returnToParentEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000055fbbc	stp	x20, x19, [sp, #-0x20]!
000000000055fbc0	stp	x29, x30, [sp, #0x10]
000000000055fbc4	add	x29, sp, #0x10
000000000055fbc8	mov	x20, x0
000000000055fbcc	ldr	x19, [x0, #0x20]
000000000055fbd0	ldr	x0, [x0, #0x8]
000000000055fbd4	mov	x1, x19
000000000055fbd8	bl	_XML_SetUserData
000000000055fbdc	str	xzr, [x20, #0x20]
000000000055fbe0	str	xzr, [x20, #0x8]
000000000055fbe4	ldrb	w8, [x20, #0x18]
000000000055fbe8	cbz	w8, 0x55fc00
000000000055fbec	str	xzr, [x19, #0x28]
000000000055fbf0	ldr	x8, [x20]
000000000055fbf4	ldr	x8, [x8, #0x8]
000000000055fbf8	mov	x0, x20
000000000055fbfc	blr	x8
000000000055fc00	mov	x0, x19
000000000055fc04	ldp	x29, x30, [sp, #0x10]
000000000055fc08	ldp	x20, x19, [sp], #0x20
000000000055fc0c	ret
```

### `expatppNesting::returnToParent()`

- **符号原名**：`__ZN14expatppNesting14returnToParentEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000086bc7c	stp	x20, x19, [sp, #-0x20]!
000000000086bc80	stp	x29, x30, [sp, #0x10]
000000000086bc84	add	x29, sp, #0x10
000000000086bc88	mov	x20, x0
000000000086bc8c	ldr	x19, [x0, #0x20]
000000000086bc90	ldr	x0, [x0, #0x8]
000000000086bc94	mov	x1, x19
000000000086bc98	bl	_XML_SetUserData
000000000086bc9c	str	xzr, [x20, #0x20]
000000000086bca0	str	xzr, [x20, #0x8]
000000000086bca4	ldrb	w8, [x20, #0x18]
000000000086bca8	cbz	w8, 0x86bcc0
000000000086bcac	str	xzr, [x19, #0x28]
000000000086bcb0	ldr	x8, [x20]
000000000086bcb4	ldr	x8, [x8, #0x8]
000000000086bcb8	mov	x0, x20
000000000086bcbc	blr	x8
000000000086bcc0	mov	x0, x19
000000000086bcc4	ldp	x29, x30, [sp, #0x10]
000000000086bcc8	ldp	x20, x19, [sp], #0x20
000000000086bccc	ret
```

### `expatppNesting::BeAdopted(expatppNesting*)`

- **符号原名**：`__ZN14expatppNesting9BeAdoptedEPS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
000000000055fb6c	stp	x20, x19, [sp, #-0x20]!
000000000055fb70	stp	x29, x30, [sp, #0x10]
000000000055fb74	add	x29, sp, #0x10
000000000055fb78	mov	x19, x0
000000000055fb7c	ldr	x8, [x0, #0x20]
000000000055fb80	cbnz	x8, 0x55fbac
000000000055fb84	mov	x20, x1
000000000055fb88	ldr	x8, [x19]
000000000055fb8c	ldr	x8, [x8, #0xc0]
000000000055fb90	mov	x0, x19
000000000055fb94	blr	x8
000000000055fb98	str	x20, [x19, #0x20]
000000000055fb9c	ldr	x0, [x20, #0x8]
000000000055fba0	str	x0, [x19, #0x8]
000000000055fba4	mov	x1, x19
000000000055fba8	bl	_XML_SetUserData
000000000055fbac	strb	wzr, [x19, #0x18]
000000000055fbb0	ldp	x29, x30, [sp, #0x10]
000000000055fbb4	ldp	x20, x19, [sp], #0x20
000000000055fbb8	ret
```

### `expatppNesting::BeAdopted(expatppNesting*)`

- **符号原名**：`__ZN14expatppNesting9BeAdoptedEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000086bc2c	stp	x20, x19, [sp, #-0x20]!
000000000086bc30	stp	x29, x30, [sp, #0x10]
000000000086bc34	add	x29, sp, #0x10
000000000086bc38	mov	x19, x0
000000000086bc3c	ldr	x8, [x0, #0x20]
000000000086bc40	cbnz	x8, 0x86bc6c
000000000086bc44	mov	x20, x1
000000000086bc48	ldr	x8, [x19]
000000000086bc4c	ldr	x8, [x8, #0xc0]
000000000086bc50	mov	x0, x19
000000000086bc54	blr	x8
000000000086bc58	str	x20, [x19, #0x20]
000000000086bc5c	ldr	x0, [x20, #0x8]
000000000086bc60	str	x0, [x19, #0x8]
000000000086bc64	mov	x1, x19
000000000086bc68	bl	_XML_SetUserData
000000000086bc6c	strb	wzr, [x19, #0x18]
000000000086bc70	ldp	x29, x30, [sp, #0x10]
000000000086bc74	ldp	x20, x19, [sp], #0x20
000000000086bc78	ret
```

### `expatppNesting::~expatppNesting()`

- **符号原名**：`__ZN14expatppNestingD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000055fa48	stp	x20, x19, [sp, #-0x20]!
000000000055fa4c	stp	x29, x30, [sp, #0x10]
000000000055fa50	add	x29, sp, #0x10
000000000055fa54	mov	x19, x0
000000000055fa58	adrp	x8, 336 ; 0x6af000
000000000055fa5c	add	x8, x8, #0xf88
000000000055fa60	str	x8, [x0]
000000000055fa64	ldr	x0, [x0, #0x28]
000000000055fa68	cbz	x0, 0x55fa78
000000000055fa6c	ldr	x8, [x0]
000000000055fa70	ldr	x8, [x8, #0x8]
000000000055fa74	blr	x8
000000000055fa78	str	xzr, [x19, #0x28]
000000000055fa7c	mov	x0, x19
000000000055fa80	bl	__ZN7expatppD2Ev
000000000055fa84	ldp	x29, x30, [sp, #0x10]
000000000055fa88	ldp	x20, x19, [sp], #0x20
000000000055fa8c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `expatppNesting::~expatppNesting()`

- **符号原名**：`__ZN14expatppNestingD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000086bb08	stp	x20, x19, [sp, #-0x20]!
000000000086bb0c	stp	x29, x30, [sp, #0x10]
000000000086bb10	add	x29, sp, #0x10
000000000086bb14	mov	x19, x0
000000000086bb18	adrp	x8, 368 ; 0x9db000
000000000086bb1c	add	x8, x8, #0x800
000000000086bb20	str	x8, [x0]
000000000086bb24	ldr	x0, [x0, #0x28]
000000000086bb28	cbz	x0, 0x86bb38
000000000086bb2c	ldr	x8, [x0]
000000000086bb30	ldr	x8, [x8, #0x8]
000000000086bb34	blr	x8
000000000086bb38	str	xzr, [x19, #0x28]
000000000086bb3c	mov	x0, x19
000000000086bb40	bl	__ZN7expatppD2Ev
000000000086bb44	ldp	x29, x30, [sp, #0x10]
000000000086bb48	ldp	x20, x19, [sp], #0x20
000000000086bb4c	b	0x889280 ; symbol stub for: __ZdlPv
```

### `expatppNesting::~expatppNesting()`

- **符号原名**：`__ZN14expatppNestingD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000055f9c0	stp	x20, x19, [sp, #-0x20]!
000000000055f9c4	stp	x29, x30, [sp, #0x10]
000000000055f9c8	add	x29, sp, #0x10
000000000055f9cc	mov	x19, x0
000000000055f9d0	adrp	x8, 336 ; 0x6af000
000000000055f9d4	add	x8, x8, #0xf88
000000000055f9d8	str	x8, [x0]
000000000055f9dc	ldr	x0, [x0, #0x28]
000000000055f9e0	cbz	x0, 0x55f9f0
000000000055f9e4	ldr	x8, [x0]
000000000055f9e8	ldr	x8, [x8, #0x8]
000000000055f9ec	blr	x8
000000000055f9f0	str	xzr, [x19, #0x28]
000000000055f9f4	mov	x0, x19
000000000055f9f8	ldp	x29, x30, [sp, #0x10]
000000000055f9fc	ldp	x20, x19, [sp], #0x20
000000000055fa00	b	__ZN7expatppD2Ev
```

### `expatppNesting::~expatppNesting()`

- **符号原名**：`__ZN14expatppNestingD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000055fa04	stp	x20, x19, [sp, #-0x20]!
000000000055fa08	stp	x29, x30, [sp, #0x10]
000000000055fa0c	add	x29, sp, #0x10
000000000055fa10	mov	x19, x0
000000000055fa14	adrp	x8, 336 ; 0x6af000
000000000055fa18	add	x8, x8, #0xf88
000000000055fa1c	str	x8, [x0]
000000000055fa20	ldr	x0, [x0, #0x28]
000000000055fa24	cbz	x0, 0x55fa34
000000000055fa28	ldr	x8, [x0]
000000000055fa2c	ldr	x8, [x8, #0x8]
000000000055fa30	blr	x8
000000000055fa34	str	xzr, [x19, #0x28]
000000000055fa38	mov	x0, x19
000000000055fa3c	ldp	x29, x30, [sp, #0x10]
000000000055fa40	ldp	x20, x19, [sp], #0x20
000000000055fa44	b	__ZN7expatppD2Ev
```

### `expatppNesting::~expatppNesting()`

- **符号原名**：`__ZN14expatppNestingD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000086ba80	stp	x20, x19, [sp, #-0x20]!
000000000086ba84	stp	x29, x30, [sp, #0x10]
000000000086ba88	add	x29, sp, #0x10
000000000086ba8c	mov	x19, x0
000000000086ba90	adrp	x8, 368 ; 0x9db000
000000000086ba94	add	x8, x8, #0x800
000000000086ba98	str	x8, [x0]
000000000086ba9c	ldr	x0, [x0, #0x28]
000000000086baa0	cbz	x0, 0x86bab0
000000000086baa4	ldr	x8, [x0]
000000000086baa8	ldr	x8, [x8, #0x8]
000000000086baac	blr	x8
000000000086bab0	str	xzr, [x19, #0x28]
000000000086bab4	mov	x0, x19
000000000086bab8	ldp	x29, x30, [sp, #0x10]
000000000086babc	ldp	x20, x19, [sp], #0x20
000000000086bac0	b	__ZN7expatppD2Ev
```

### `expatppNesting::~expatppNesting()`

- **符号原名**：`__ZN14expatppNestingD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000086bac4	stp	x20, x19, [sp, #-0x20]!
000000000086bac8	stp	x29, x30, [sp, #0x10]
000000000086bacc	add	x29, sp, #0x10
000000000086bad0	mov	x19, x0
000000000086bad4	adrp	x8, 368 ; 0x9db000
000000000086bad8	add	x8, x8, #0x800
000000000086badc	str	x8, [x0]
000000000086bae0	ldr	x0, [x0, #0x28]
000000000086bae4	cbz	x0, 0x86baf4
000000000086bae8	ldr	x8, [x0]
000000000086baec	ldr	x8, [x8, #0x8]
000000000086baf0	blr	x8
000000000086baf4	str	xzr, [x19, #0x28]
000000000086baf8	mov	x0, x19
000000000086bafc	ldp	x29, x30, [sp, #0x10]
000000000086bb00	ldp	x20, x19, [sp], #0x20
000000000086bb04	b	__ZN7expatppD2Ev
```

### `expatppNesting::AdoptChild(expatppNesting*)`

- **符号原名**：`__ZN14expatppNesting10AdoptChildEPS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000055faf8	stp	x20, x19, [sp, #-0x20]!
000000000055fafc	stp	x29, x30, [sp, #0x10]
000000000055fb00	add	x29, sp, #0x10
000000000055fb04	mov	x20, x0
000000000055fb08	ldr	x0, [x0, #0x28]
000000000055fb0c	cmp	x0, x1
000000000055fb10	b.eq	0x55fb2c
000000000055fb14	mov	x19, x1
000000000055fb18	cbz	x0, 0x55fb28
000000000055fb1c	ldr	x8, [x0]
000000000055fb20	ldr	x8, [x8, #0x8]
000000000055fb24	blr	x8
000000000055fb28	str	x19, [x20, #0x28]
000000000055fb2c	ldp	x29, x30, [sp, #0x10]
000000000055fb30	ldp	x20, x19, [sp], #0x20
000000000055fb34	ret
```

### `expatppNesting::AdoptChild(expatppNesting*)`

- **符号原名**：`__ZN14expatppNesting10AdoptChildEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000086bbb8	stp	x20, x19, [sp, #-0x20]!
000000000086bbbc	stp	x29, x30, [sp, #0x10]
000000000086bbc0	add	x29, sp, #0x10
000000000086bbc4	mov	x20, x0
000000000086bbc8	ldr	x0, [x0, #0x28]
000000000086bbcc	cmp	x0, x1
000000000086bbd0	b.eq	0x86bbec
000000000086bbd4	mov	x19, x1
000000000086bbd8	cbz	x0, 0x86bbe8
000000000086bbdc	ldr	x8, [x0]
000000000086bbe0	ldr	x8, [x8, #0x8]
000000000086bbe4	blr	x8
000000000086bbe8	str	x19, [x20, #0x28]
000000000086bbec	ldp	x29, x30, [sp, #0x10]
000000000086bbf0	ldp	x20, x19, [sp], #0x20
000000000086bbf4	ret
```

### `expatppNesting::SetupHandlers()`

- **符号原名**：`__ZN14expatppNesting13SetupHandlersEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000055fa90	stp	x20, x19, [sp, #-0x20]!
000000000055fa94	stp	x29, x30, [sp, #0x10]
000000000055fa98	add	x29, sp, #0x10
000000000055fa9c	mov	x19, x0
000000000055faa0	bl	__ZN7expatpp13SetupHandlersEv
000000000055faa4	adrp	x1, 0 ; 0x55f000
000000000055faa8	add	x1, x1, #0x944
000000000055faac	ldr	x0, [x19, #0x8]
000000000055fab0	adrp	x2, 0 ; 0x55f000
000000000055fab4	add	x2, x2, #0x95c
000000000055fab8	ldp	x29, x30, [sp, #0x10]
000000000055fabc	ldp	x20, x19, [sp], #0x20
000000000055fac0	b	_XML_SetElementHandler
```

### `expatppNesting::DeleteChild()`

- **符号原名**：`__ZN14expatppNesting11DeleteChildEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000055fac4	stp	x20, x19, [sp, #-0x20]!
000000000055fac8	stp	x29, x30, [sp, #0x10]
000000000055facc	add	x29, sp, #0x10
000000000055fad0	mov	x19, x0
000000000055fad4	ldr	x0, [x0, #0x28]
000000000055fad8	cbz	x0, 0x55fae8
000000000055fadc	ldr	x8, [x0]
000000000055fae0	ldr	x8, [x8, #0x8]
000000000055fae4	blr	x8
000000000055fae8	str	xzr, [x19, #0x28]
000000000055faec	ldp	x29, x30, [sp, #0x10]
000000000055faf0	ldp	x20, x19, [sp], #0x20
000000000055faf4	ret
```

### `expatppNesting::switchToNewSubParser(expatppNesting*)`

- **符号原名**：`__ZN14expatppNesting20switchToNewSubParserEPS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000055fb38	stp	x20, x19, [sp, #-0x20]!
000000000055fb3c	stp	x29, x30, [sp, #0x10]
000000000055fb40	add	x29, sp, #0x10
000000000055fb44	mov	x19, x1
000000000055fb48	mov	x20, x0
000000000055fb4c	ldr	x8, [x0]
000000000055fb50	ldr	x8, [x8, #0xe0]
000000000055fb54	blr	x8
000000000055fb58	mov	x0, x19
000000000055fb5c	mov	x1, x20
000000000055fb60	ldp	x29, x30, [sp, #0x10]
000000000055fb64	ldp	x20, x19, [sp], #0x20
000000000055fb68	b	__ZN14expatppNesting9BeAdoptedEPS_
```

### `expatppNesting::SetupHandlers()`

- **符号原名**：`__ZN14expatppNesting13SetupHandlersEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
000000000086bb50	stp	x20, x19, [sp, #-0x20]!
000000000086bb54	stp	x29, x30, [sp, #0x10]
000000000086bb58	add	x29, sp, #0x10
000000000086bb5c	mov	x19, x0
000000000086bb60	bl	__ZN7expatpp13SetupHandlersEv
000000000086bb64	adrp	x1, 0 ; 0x86b000
000000000086bb68	add	x1, x1, #0xa04
000000000086bb6c	ldr	x0, [x19, #0x8]
000000000086bb70	adrp	x2, 0 ; 0x86b000
000000000086bb74	add	x2, x2, #0xa1c
000000000086bb78	ldp	x29, x30, [sp, #0x10]
000000000086bb7c	ldp	x20, x19, [sp], #0x20
000000000086bb80	b	_XML_SetElementHandler
```

### `expatppNesting::DeleteChild()`

- **符号原名**：`__ZN14expatppNesting11DeleteChildEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
000000000086bb84	stp	x20, x19, [sp, #-0x20]!
000000000086bb88	stp	x29, x30, [sp, #0x10]
000000000086bb8c	add	x29, sp, #0x10
000000000086bb90	mov	x19, x0
000000000086bb94	ldr	x0, [x0, #0x28]
000000000086bb98	cbz	x0, 0x86bba8
000000000086bb9c	ldr	x8, [x0]
000000000086bba0	ldr	x8, [x8, #0x8]
000000000086bba4	blr	x8
000000000086bba8	str	xzr, [x19, #0x28]
000000000086bbac	ldp	x29, x30, [sp, #0x10]
000000000086bbb0	ldp	x20, x19, [sp], #0x20
000000000086bbb4	ret
```

### `expatppNesting::switchToNewSubParser(expatppNesting*)`

- **符号原名**：`__ZN14expatppNesting20switchToNewSubParserEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
000000000086bbf8	stp	x20, x19, [sp, #-0x20]!
000000000086bbfc	stp	x29, x30, [sp, #0x10]
000000000086bc00	add	x29, sp, #0x10
000000000086bc04	mov	x19, x1
000000000086bc08	mov	x20, x0
000000000086bc0c	ldr	x8, [x0]
000000000086bc10	ldr	x8, [x8, #0xe0]
000000000086bc14	blr	x8
000000000086bc18	mov	x0, x19
000000000086bc1c	mov	x1, x20
000000000086bc20	ldp	x29, x30, [sp, #0x10]
000000000086bc24	ldp	x20, x19, [sp], #0x20
000000000086bc28	b	__ZN14expatppNesting9BeAdoptedEPS_
```

### `expatppNesting::nestedStartElementCallback(void*, char const*, char const**)`

- **符号原名**：`__ZN14expatppNesting26nestedStartElementCallbackEPvPKcPS2_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000055f944	ldr	w8, [x0, #0x14]
000000000055f948	add	w8, w8, #0x1
000000000055f94c	str	w8, [x0, #0x14]
000000000055f950	ldr	x8, [x0]
000000000055f954	ldr	x3, [x8, #0x10]
000000000055f958	br	x3
```

### `expatppNesting::nestedStartElementCallback(void*, char const*, char const**)`

- **符号原名**：`__ZN14expatppNesting26nestedStartElementCallbackEPvPKcPS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
000000000086ba04	ldr	w8, [x0, #0x14]
000000000086ba08	add	w8, w8, #0x1
000000000086ba0c	str	w8, [x0, #0x14]
000000000086ba10	ldr	x8, [x0]
000000000086ba14	ldr	x3, [x8, #0x10]
000000000086ba18	br	x3
```

### `expatppNesting::RegisterWithParentXMLParser()`

- **符号原名**：`__ZN14expatppNesting27RegisterWithParentXMLParserEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000055f930	mov	x1, x0
000000000055f934	ldr	x8, [x0, #0x20]
000000000055f938	ldr	x0, [x8, #0x8]
000000000055f93c	str	x0, [x1, #0x8]
000000000055f940	b	_XML_SetUserData
```

### `expatppNesting::RegisterWithParentXMLParser()`

- **符号原名**：`__ZN14expatppNesting27RegisterWithParentXMLParserEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000086b9f0	mov	x1, x0
000000000086b9f4	ldr	x8, [x0, #0x20]
000000000086b9f8	ldr	x0, [x8, #0x8]
000000000086b9fc	str	x0, [x1, #0x8]
000000000086ba00	b	_XML_SetUserData
```

