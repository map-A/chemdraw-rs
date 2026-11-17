# 类反汇编规范：`ChemNameException`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ChemNameException::~ChemNameException()` | 1 | Trivial/Inline |
| `ChemNameException::~ChemNameException()` | 5 | Medium |
| `ChemNameException::ErrMsg() const` | 103 | Complex |
| `ChemNameException::ChemNameException(ChemNameException::ExceptionType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ChemNameException::ErrMsg() const`

- **符号原名**：`__ZNK17ChemNameException6ErrMsgEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：103 行

```asm
00000000002bd470	sub	sp, sp, #0x80
00000000002bd474	stp	x22, x21, [sp, #0x50]
00000000002bd478	stp	x20, x19, [sp, #0x60]
00000000002bd47c	stp	x29, x30, [sp, #0x70]
00000000002bd480	add	x29, sp, #0x70
00000000002bd484	mov	x20, x0
00000000002bd488	mov	x19, x8
00000000002bd48c	stp	xzr, xzr, [sp, #0x38]
00000000002bd490	str	xzr, [sp, #0x48]
00000000002bd494	ldrsw	x21, [x0, #0x10]
00000000002bd498	cmp	w21, #0x15
00000000002bd49c	b.hs	0x2bd4b0
00000000002bd4a0	adrp	x8, 1798 ; 0x9c3000
00000000002bd4a4	add	x8, x8, #0xe40
00000000002bd4a8	ldr	x1, [x8, x21, lsl #3]
00000000002bd4ac	b	0x2bd4b8
00000000002bd4b0	adrp	x1, 1635 ; 0x920000
00000000002bd4b4	add	x1, x1, #0xc85 ; literal pool for: "Program error"
00000000002bd4b8	add	x0, sp, #0x38
00000000002bd4bc	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002bd4c0	ldrsb	w8, [sp, #0x4f]
00000000002bd4c4	tbnz	w8, #0x1f, 0x2bd4dc
00000000002bd4c8	ldur	q0, [sp, #0x38]
00000000002bd4cc	str	q0, [x19]
00000000002bd4d0	ldr	x8, [sp, #0x48]
00000000002bd4d4	str	x8, [x19, #0x10]
00000000002bd4d8	b	0x2bd4e8
00000000002bd4dc	ldp	x1, x2, [sp, #0x38]
00000000002bd4e0	mov	x0, x19
00000000002bd4e4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002bd4e8	cmp	w21, #0x14
00000000002bd4ec	b.hi	0x2bd584
00000000002bd4f0	ldr	w8, [x20, #0x10]
00000000002bd4f4	cmp	w8, #0x14
00000000002bd4f8	b.eq	0x2bd584
00000000002bd4fc	adrp	x1, 1625 ; 0x916000
00000000002bd500	add	x1, x1, #0x19d ; literal pool for: ": "
00000000002bd504	add	x0, sp, #0x8
00000000002bd508	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002bd50c	ldr	x8, [x20]
00000000002bd510	ldr	x8, [x8, #0x10]
00000000002bd514	mov	x0, x20
00000000002bd518	blr	x8
00000000002bd51c	mov	x1, x0
00000000002bd520	add	x0, sp, #0x8
00000000002bd524	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002bd528	ldr	q0, [x0]
00000000002bd52c	ldr	x8, [x0, #0x10]
00000000002bd530	str	x8, [sp, #0x30]
00000000002bd534	str	q0, [sp, #0x20]
00000000002bd538	stp	xzr, xzr, [x0, #0x8]
00000000002bd53c	str	xzr, [x0]
00000000002bd540	ldrb	w8, [sp, #0x37]
00000000002bd544	sxtb	w9, w8
00000000002bd548	ldp	x10, x11, [sp, #0x20]
00000000002bd54c	cmp	w9, #0x0
00000000002bd550	add	x9, sp, #0x20
00000000002bd554	csel	x1, x10, x9, lt
00000000002bd558	csel	x2, x11, x8, lt
00000000002bd55c	mov	x0, x19
00000000002bd560	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002bd564	ldrsb	w8, [sp, #0x37]
00000000002bd568	tbz	w8, #0x1f, 0x2bd574
00000000002bd56c	ldr	x0, [sp, #0x20]
00000000002bd570	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bd574	ldrsb	w8, [sp, #0x1f]
00000000002bd578	tbz	w8, #0x1f, 0x2bd584
00000000002bd57c	ldr	x0, [sp, #0x8]
00000000002bd580	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bd584	ldrsb	w8, [sp, #0x4f]
00000000002bd588	tbz	w8, #0x1f, 0x2bd594
00000000002bd58c	ldr	x0, [sp, #0x38]
00000000002bd590	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bd594	ldp	x29, x30, [sp, #0x70]
00000000002bd598	ldp	x20, x19, [sp, #0x60]
00000000002bd59c	ldp	x22, x21, [sp, #0x50]
00000000002bd5a0	add	sp, sp, #0x80
00000000002bd5a4	ret
00000000002bd5a8	mov	x20, x0
00000000002bd5ac	ldrsb	w8, [sp, #0x37]
00000000002bd5b0	tbz	w8, #0x1f, 0x2bd5c4
00000000002bd5b4	ldr	x0, [sp, #0x20]
00000000002bd5b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bd5bc	b	0x2bd5c4
00000000002bd5c0	mov	x20, x0
00000000002bd5c4	ldrsb	w8, [sp, #0x1f]
00000000002bd5c8	tbz	w8, #0x1f, 0x2bd5dc
00000000002bd5cc	ldr	x0, [sp, #0x8]
00000000002bd5d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bd5d4	b	0x2bd5dc
00000000002bd5d8	mov	x20, x0
00000000002bd5dc	ldrsb	w8, [x19, #0x17]
00000000002bd5e0	tbz	w8, #0x1f, 0x2bd5f4
00000000002bd5e4	ldr	x0, [x19]
00000000002bd5e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bd5ec	b	0x2bd5f4
00000000002bd5f0	mov	x20, x0
00000000002bd5f4	ldrsb	w8, [sp, #0x4f]
00000000002bd5f8	tbz	w8, #0x1f, 0x2bd604
00000000002bd5fc	ldr	x0, [sp, #0x38]
00000000002bd600	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bd604	mov	x0, x20
00000000002bd608	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChemNameException::ChemNameException(ChemNameException::ExceptionType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17ChemNameExceptionC1ENS_13ExceptionTypeERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000003f9330	stp	x20, x19, [sp, #-0x20]!
00000000003f9334	stp	x29, x30, [sp, #0x10]
00000000003f9338	add	x29, sp, #0x10
00000000003f933c	mov	x19, x1
00000000003f9340	mov	x1, x2
00000000003f9344	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003f9348	adrp	x8, 1481 ; 0x9c2000
00000000003f934c	add	x8, x8, #0xb48
00000000003f9350	add	x8, x8, #0x10
00000000003f9354	str	x8, [x0]
00000000003f9358	str	w19, [x0, #0x10]
00000000003f935c	ldp	x29, x30, [sp, #0x10]
00000000003f9360	ldp	x20, x19, [sp], #0x20
00000000003f9364	ret
```

### `ChemNameException::~ChemNameException()`

- **符号原名**：`__ZN17ChemNameExceptionD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000021b628	stp	x29, x30, [sp, #-0x10]!
000000000021b62c	mov	x29, sp
000000000021b630	bl	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
000000000021b634	ldp	x29, x30, [sp], #0x10
000000000021b638	b	0x889280 ; symbol stub for: __ZdlPv
```

