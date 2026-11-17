# 类反汇编规范：`ccLoggerClass`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccLoggerClass::ccLoggerClass()` | 29 | Medium |
| `ccLoggerClass::~ccLoggerClass()` | 13 | Medium |
| `ccLoggerClass::ccLoggerClass()` | 21 | Medium |
| `ccLoggerClass::~ccLoggerClass()` | 26 | Medium |
| `ccLoggerClass::~ccLoggerClass()` | 13 | Medium |
| `ccLoggerClass::Error(char const*, ...)` | 15 | Medium |
| `ccLoggerClass::Message(ccErr*)` | 1 | Trivial/Inline |
| `ccLoggerClass::Warning(char const*, ...)` | 15 | Medium |
| `ccLoggerClass::Information(char const*, ...)` | 15 | Medium |
| `ccLoggerClass::AddMessageFilter(bool (*)(ccErr*&, void*), void*)` | 17 | Medium |
| `ccLoggerClass::RemoveMessageFilter(bool (*)(ccErr*&, void*), void*)` | 49 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccLoggerClass::RemoveMessageFilter(bool (*)(ccErr*&, void*), void*)`

- **符号原名**：`__ZN13ccLoggerClass19RemoveMessageFilterEPFbRP5ccErrPvES3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
00000000006d5690	stp	x24, x23, [sp, #-0x40]!
00000000006d5694	stp	x22, x21, [sp, #0x10]
00000000006d5698	stp	x20, x19, [sp, #0x20]
00000000006d569c	stp	x29, x30, [sp, #0x30]
00000000006d56a0	add	x29, sp, #0x30
00000000006d56a4	mov	x20, x2
00000000006d56a8	mov	x21, x1
00000000006d56ac	mov	x19, x0
00000000006d56b0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006d56b4	ldp	x9, x8, [x19, #0xb8]
00000000006d56b8	cmp	x9, x8
00000000006d56bc	b.eq	0x6d5740
00000000006d56c0	mov	x22, #0x0
00000000006d56c4	ldr	x23, [x19, #0xd0]
00000000006d56c8	ldr	x10, [x9, x22]
00000000006d56cc	cmp	x10, x21
00000000006d56d0	b.ne	0x6d56e0
00000000006d56d4	ldr	x10, [x23, x22]
00000000006d56d8	cmp	x10, x20
00000000006d56dc	b.eq	0x6d56f4
00000000006d56e0	add	x22, x22, #0x8
00000000006d56e4	add	x10, x9, x22
00000000006d56e8	cmp	x10, x8
00000000006d56ec	b.ne	0x6d56c8
00000000006d56f0	b	0x6d5740
00000000006d56f4	add	x20, x9, x22
00000000006d56f8	add	x1, x20, #0x8
00000000006d56fc	subs	x21, x8, x1
00000000006d5700	b.eq	0x6d5710
00000000006d5704	mov	x0, x20
00000000006d5708	mov	x2, x21
00000000006d570c	bl	0x889694 ; symbol stub for: _memmove
00000000006d5710	add	x8, x20, x21
00000000006d5714	str	x8, [x19, #0xc0]
00000000006d5718	add	x20, x23, x22
00000000006d571c	add	x1, x20, #0x8
00000000006d5720	ldr	x8, [x19, #0xd8]
00000000006d5724	subs	x21, x8, x1
00000000006d5728	b.eq	0x6d5738
00000000006d572c	mov	x0, x20
00000000006d5730	mov	x2, x21
00000000006d5734	bl	0x889694 ; symbol stub for: _memmove
00000000006d5738	add	x8, x20, x21
00000000006d573c	str	x8, [x19, #0xd8]
00000000006d5740	ldp	x29, x30, [sp, #0x30]
00000000006d5744	ldp	x20, x19, [sp, #0x20]
00000000006d5748	ldp	x22, x21, [sp, #0x10]
00000000006d574c	ldp	x24, x23, [sp], #0x40
00000000006d5750	ret
```

### `ccLoggerClass::ccLoggerClass()`

- **符号原名**：`__ZN13ccLoggerClassC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
00000000006d4ee0	stp	x20, x19, [sp, #-0x20]!
00000000006d4ee4	stp	x29, x30, [sp, #0x10]
00000000006d4ee8	add	x29, sp, #0x10
00000000006d4eec	adrp	x8, 720 ; 0x9a4000
00000000006d4ef0	ldr	x8, [x8, #0xa38] ; literal pool symbol address: __ZTVNSt3__19basic_iosIcNS_11char_traitsIcEEEE
00000000006d4ef4	add	x8, x8, #0x10
00000000006d4ef8	mov	x19, x0
00000000006d4efc	str	x8, [x19, #0xe8]!
00000000006d4f00	adrp	x1, 770 ; 0x9d6000
00000000006d4f04	add	x1, x1, #0x2f0
00000000006d4f08	bl	__ZN13ccOstreamForkC2Ev
00000000006d4f0c	adrp	x8, 770 ; 0x9d6000
00000000006d4f10	add	x8, x8, #0x280
00000000006d4f14	add	x9, x8, #0x58
00000000006d4f18	str	x9, [x0, #0xe8]
00000000006d4f1c	add	x9, x8, #0x20
00000000006d4f20	stp	x8, x9, [x0]
00000000006d4f24	movi.2d	v0, #0000000000000000
00000000006d4f28	stur	q0, [x0, #0xb8]
00000000006d4f2c	stur	q0, [x0, #0xc8]
00000000006d4f30	stur	q0, [x0, #0xd8]
00000000006d4f34	ldp	x29, x30, [sp, #0x10]
00000000006d4f38	ldp	x20, x19, [sp], #0x20
00000000006d4f3c	ret
00000000006d4f40	mov	x20, x0
00000000006d4f44	mov	x0, x19
00000000006d4f48	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000006d4f4c	mov	x0, x20
00000000006d4f50	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccLoggerClass::~ccLoggerClass()`

- **符号原名**：`__ZN13ccLoggerClassD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000006d4fdc	stp	x20, x19, [sp, #-0x20]!
00000000006d4fe0	stp	x29, x30, [sp, #0x10]
00000000006d4fe4	add	x29, sp, #0x10
00000000006d4fe8	mov	x20, x1
00000000006d4fec	mov	x19, x0
00000000006d4ff0	ldr	x8, [x1]
00000000006d4ff4	str	x8, [x0]
00000000006d4ff8	ldr	x9, [x1, #0x28]
00000000006d4ffc	ldur	x8, [x8, #-0x18]
00000000006d5000	str	x9, [x0, x8]
00000000006d5004	adrp	x8, 769 ; 0x9d6000
00000000006d5008	add	x8, x8, #0x2a0
00000000006d500c	str	x8, [x0, #0x8]
00000000006d5010	ldr	x0, [x0, #0xd0]
00000000006d5014	cbz	x0, 0x6d5020
00000000006d5018	str	x0, [x19, #0xd8]
00000000006d501c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d5020	ldr	x0, [x19, #0xb8]
00000000006d5024	cbz	x0, 0x6d5030
00000000006d5028	str	x0, [x19, #0xc0]
00000000006d502c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d5030	add	x1, x20, #0x8
00000000006d5034	mov	x0, x19
00000000006d5038	ldp	x29, x30, [sp, #0x10]
00000000006d503c	ldp	x20, x19, [sp], #0x20
00000000006d5040	b	__ZN13ccOstreamForkD2Ev
```

### `ccLoggerClass::ccLoggerClass()`

- **符号原名**：`__ZN13ccLoggerClassC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000006d4f88	stp	x20, x19, [sp, #-0x20]!
00000000006d4f8c	stp	x29, x30, [sp, #0x10]
00000000006d4f90	add	x29, sp, #0x10
00000000006d4f94	mov	x19, x1
00000000006d4f98	add	x1, x1, #0x8
00000000006d4f9c	bl	__ZN13ccOstreamForkC2Ev
00000000006d4fa0	ldr	x8, [x19]
00000000006d4fa4	str	x8, [x0]
00000000006d4fa8	ldr	x9, [x19, #0x28]
00000000006d4fac	ldur	x8, [x8, #-0x18]
00000000006d4fb0	str	x9, [x0, x8]
00000000006d4fb4	adrp	x8, 770 ; 0x9d6000
00000000006d4fb8	add	x8, x8, #0x2a0
00000000006d4fbc	str	x8, [x0, #0x8]
00000000006d4fc0	movi.2d	v0, #0000000000000000
00000000006d4fc4	stur	q0, [x0, #0xb8]
00000000006d4fc8	stur	q0, [x0, #0xc8]
00000000006d4fcc	stur	q0, [x0, #0xd8]
00000000006d4fd0	ldp	x29, x30, [sp, #0x10]
00000000006d4fd4	ldp	x20, x19, [sp], #0x20
00000000006d4fd8	ret
```

### `ccLoggerClass::AddMessageFilter(bool (*)(ccErr*&, void*), void*)`

- **符号原名**：`__ZN13ccLoggerClass16AddMessageFilterEPFbRP5ccErrPvES3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000006d51a4	sub	sp, sp, #0x30
00000000006d51a8	stp	x20, x19, [sp, #0x10]
00000000006d51ac	stp	x29, x30, [sp, #0x20]
00000000006d51b0	add	x29, sp, #0x20
00000000006d51b4	mov	x19, x0
00000000006d51b8	stp	x2, x1, [sp]
00000000006d51bc	ldr	x1, [x0, #0xb8]!
00000000006d51c0	add	x2, sp, #0x8
00000000006d51c4	bl	__ZNSt3__16vectorIPFbRP5ccErrPvENS_9allocatorIS6_EEE6insertENS_11__wrap_iterIPKS6_EERSB_
00000000006d51c8	ldr	x1, [x19, #0xd0]!
00000000006d51cc	mov	x2, sp
00000000006d51d0	mov	x0, x19
00000000006d51d4	bl	__ZNSt3__16vectorIPvNS_9allocatorIS1_EEE6insertENS_11__wrap_iterIPKS1_EERS6_
00000000006d51d8	ldp	x29, x30, [sp, #0x20]
00000000006d51dc	ldp	x20, x19, [sp, #0x10]
00000000006d51e0	add	sp, sp, #0x30
00000000006d51e4	ret
```

### `ccLoggerClass::Error(char const*, ...)`

- **符号原名**：`__ZN13ccLoggerClass5ErrorEPKcz`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000006d50ec	sub	sp, sp, #0x80
00000000006d50f0	stp	x29, x30, [sp, #0x70]
00000000006d50f4	add	x29, sp, #0x70
00000000006d50f8	add	x8, x29, #0x10
00000000006d50fc	stur	x8, [x29, #-0x8]
00000000006d5100	add	x0, sp, #0x8
00000000006d5104	sub	x2, x29, #0x8
00000000006d5108	bl	__ZN5ccErrC1EPKcRPc
00000000006d510c	mov	w8, #0x3
00000000006d5110	str	w8, [sp, #0x1c]
00000000006d5114	add	x0, sp, #0x8
00000000006d5118	bl	__ZN5ccErrD2Ev
00000000006d511c	ldp	x29, x30, [sp, #0x70]
00000000006d5120	add	sp, sp, #0x80
00000000006d5124	ret
```

### `ccLoggerClass::Warning(char const*, ...)`

- **符号原名**：`__ZN13ccLoggerClass7WarningEPKcz`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000006d512c	sub	sp, sp, #0x80
00000000006d5130	stp	x29, x30, [sp, #0x70]
00000000006d5134	add	x29, sp, #0x70
00000000006d5138	add	x8, x29, #0x10
00000000006d513c	stur	x8, [x29, #-0x8]
00000000006d5140	add	x0, sp, #0x8
00000000006d5144	sub	x2, x29, #0x8
00000000006d5148	bl	__ZN5ccErrC1EPKcRPc
00000000006d514c	mov	w8, #0x2
00000000006d5150	str	w8, [sp, #0x1c]
00000000006d5154	add	x0, sp, #0x8
00000000006d5158	bl	__ZN5ccErrD2Ev
00000000006d515c	ldp	x29, x30, [sp, #0x70]
00000000006d5160	add	sp, sp, #0x80
00000000006d5164	ret
```

### `ccLoggerClass::Information(char const*, ...)`

- **符号原名**：`__ZN13ccLoggerClass11InformationEPKcz`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000006d5168	sub	sp, sp, #0x80
00000000006d516c	stp	x29, x30, [sp, #0x70]
00000000006d5170	add	x29, sp, #0x70
00000000006d5174	add	x8, x29, #0x10
00000000006d5178	stur	x8, [x29, #-0x8]
00000000006d517c	add	x0, sp, #0x8
00000000006d5180	sub	x2, x29, #0x8
00000000006d5184	bl	__ZN5ccErrC1EPKcRPc
00000000006d5188	mov	w8, #0x1
00000000006d518c	str	w8, [sp, #0x1c]
00000000006d5190	add	x0, sp, #0x8
00000000006d5194	bl	__ZN5ccErrD2Ev
00000000006d5198	ldp	x29, x30, [sp, #0x70]
00000000006d519c	add	sp, sp, #0x80
00000000006d51a0	ret
```

### `ccLoggerClass::~ccLoggerClass()`

- **符号原名**：`__ZN13ccLoggerClassD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006d4f54	stp	x20, x19, [sp, #-0x20]!
00000000006d4f58	stp	x29, x30, [sp, #0x10]
00000000006d4f5c	add	x29, sp, #0x10
00000000006d4f60	mov	x19, x0
00000000006d4f64	adrp	x1, 770 ; 0x9d6000
00000000006d4f68	add	x1, x1, #0x2e8
00000000006d4f6c	bl	__ZN13ccLoggerClassD2Ev
00000000006d4f70	add	x0, x0, #0xe8
00000000006d4f74	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000006d4f78	mov	x0, x19
00000000006d4f7c	ldp	x29, x30, [sp, #0x10]
00000000006d4f80	ldp	x20, x19, [sp], #0x20
00000000006d4f84	ret
```

### `ccLoggerClass::~ccLoggerClass()`

- **符号原名**：`__ZN13ccLoggerClassD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006d50a0	stp	x20, x19, [sp, #-0x20]!
00000000006d50a4	stp	x29, x30, [sp, #0x10]
00000000006d50a8	add	x29, sp, #0x10
00000000006d50ac	mov	x19, x0
00000000006d50b0	adrp	x1, 769 ; 0x9d6000
00000000006d50b4	add	x1, x1, #0x2e8
00000000006d50b8	bl	__ZN13ccLoggerClassD2Ev
00000000006d50bc	add	x0, x0, #0xe8
00000000006d50c0	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000006d50c4	mov	x0, x19
00000000006d50c8	ldp	x29, x30, [sp, #0x10]
00000000006d50cc	ldp	x20, x19, [sp], #0x20
00000000006d50d0	b	0x889280 ; symbol stub for: __ZdlPv
```

