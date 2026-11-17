# 类反汇编规范：`ChemNameExceptionVerbose`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ChemNameExceptionVerbose::~ChemNameExceptionVerbose()` | 1 | Trivial/Inline |
| `ChemNameExceptionVerbose::~ChemNameExceptionVerbose()` | 5 | Medium |
| `ChemNameExceptionVerbose::ErrMsg() const` | 100 | Complex |
| `ChemNameExceptionVerbose::ChemNameExceptionVerbose(ChemNameExceptionVerbose::ExceptionTypeVerbose, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ChemNameExceptionVerbose::ErrMsg() const`

- **符号原名**：`__ZNK24ChemNameExceptionVerbose6ErrMsgEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：100 行

```asm
00000000002bd60c	sub	sp, sp, #0x80
00000000002bd610	stp	x22, x21, [sp, #0x50]
00000000002bd614	stp	x20, x19, [sp, #0x60]
00000000002bd618	stp	x29, x30, [sp, #0x70]
00000000002bd61c	add	x29, sp, #0x70
00000000002bd620	mov	x20, x0
00000000002bd624	mov	x19, x8
00000000002bd628	stp	xzr, xzr, [sp, #0x38]
00000000002bd62c	str	xzr, [sp, #0x48]
00000000002bd630	ldrsw	x21, [x0, #0x10]
00000000002bd634	cmp	w21, #0x5
00000000002bd638	b.hs	0x2bd64c
00000000002bd63c	adrp	x8, 1798 ; 0x9c3000
00000000002bd640	add	x8, x8, #0xee8
00000000002bd644	ldr	x1, [x8, x21, lsl #3]
00000000002bd648	b	0x2bd654
00000000002bd64c	adrp	x1, 1635 ; 0x920000
00000000002bd650	add	x1, x1, #0xc85 ; literal pool for: "Program error"
00000000002bd654	add	x0, sp, #0x38
00000000002bd658	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002bd65c	ldrsb	w8, [sp, #0x4f]
00000000002bd660	tbnz	w8, #0x1f, 0x2bd678
00000000002bd664	ldur	q0, [sp, #0x38]
00000000002bd668	str	q0, [x19]
00000000002bd66c	ldr	x8, [sp, #0x48]
00000000002bd670	str	x8, [x19, #0x10]
00000000002bd674	b	0x2bd684
00000000002bd678	ldp	x1, x2, [sp, #0x38]
00000000002bd67c	mov	x0, x19
00000000002bd680	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002bd684	cmp	w21, #0x4
00000000002bd688	b.hi	0x2bd714
00000000002bd68c	adrp	x1, 1625 ; 0x916000
00000000002bd690	add	x1, x1, #0x19d ; literal pool for: ": "
00000000002bd694	add	x0, sp, #0x8
00000000002bd698	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002bd69c	ldr	x8, [x20]
00000000002bd6a0	ldr	x8, [x8, #0x10]
00000000002bd6a4	mov	x0, x20
00000000002bd6a8	blr	x8
00000000002bd6ac	mov	x1, x0
00000000002bd6b0	add	x0, sp, #0x8
00000000002bd6b4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002bd6b8	ldr	q0, [x0]
00000000002bd6bc	ldr	x8, [x0, #0x10]
00000000002bd6c0	str	x8, [sp, #0x30]
00000000002bd6c4	str	q0, [sp, #0x20]
00000000002bd6c8	stp	xzr, xzr, [x0, #0x8]
00000000002bd6cc	str	xzr, [x0]
00000000002bd6d0	ldrb	w8, [sp, #0x37]
00000000002bd6d4	sxtb	w9, w8
00000000002bd6d8	ldp	x10, x11, [sp, #0x20]
00000000002bd6dc	cmp	w9, #0x0
00000000002bd6e0	add	x9, sp, #0x20
00000000002bd6e4	csel	x1, x10, x9, lt
00000000002bd6e8	csel	x2, x11, x8, lt
00000000002bd6ec	mov	x0, x19
00000000002bd6f0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002bd6f4	ldrsb	w8, [sp, #0x37]
00000000002bd6f8	tbz	w8, #0x1f, 0x2bd704
00000000002bd6fc	ldr	x0, [sp, #0x20]
00000000002bd700	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bd704	ldrsb	w8, [sp, #0x1f]
00000000002bd708	tbz	w8, #0x1f, 0x2bd714
00000000002bd70c	ldr	x0, [sp, #0x8]
00000000002bd710	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bd714	ldrsb	w8, [sp, #0x4f]
00000000002bd718	tbz	w8, #0x1f, 0x2bd724
00000000002bd71c	ldr	x0, [sp, #0x38]
00000000002bd720	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bd724	ldp	x29, x30, [sp, #0x70]
00000000002bd728	ldp	x20, x19, [sp, #0x60]
00000000002bd72c	ldp	x22, x21, [sp, #0x50]
00000000002bd730	add	sp, sp, #0x80
00000000002bd734	ret
00000000002bd738	mov	x20, x0
00000000002bd73c	ldrsb	w8, [sp, #0x37]
00000000002bd740	tbz	w8, #0x1f, 0x2bd754
00000000002bd744	ldr	x0, [sp, #0x20]
00000000002bd748	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bd74c	b	0x2bd754
00000000002bd750	mov	x20, x0
00000000002bd754	ldrsb	w8, [sp, #0x1f]
00000000002bd758	tbz	w8, #0x1f, 0x2bd76c
00000000002bd75c	ldr	x0, [sp, #0x8]
00000000002bd760	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bd764	b	0x2bd76c
00000000002bd768	mov	x20, x0
00000000002bd76c	ldrsb	w8, [x19, #0x17]
00000000002bd770	tbz	w8, #0x1f, 0x2bd784
00000000002bd774	ldr	x0, [x19]
00000000002bd778	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bd77c	b	0x2bd784
00000000002bd780	mov	x20, x0
00000000002bd784	ldrsb	w8, [sp, #0x4f]
00000000002bd788	tbz	w8, #0x1f, 0x2bd794
00000000002bd78c	ldr	x0, [sp, #0x38]
00000000002bd790	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bd794	mov	x0, x20
00000000002bd798	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ChemNameExceptionVerbose::ChemNameExceptionVerbose(ChemNameExceptionVerbose::ExceptionTypeVerbose, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN24ChemNameExceptionVerboseC1ENS_20ExceptionTypeVerboseERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000003f27ec	stp	x20, x19, [sp, #-0x20]!
00000000003f27f0	stp	x29, x30, [sp, #0x10]
00000000003f27f4	add	x29, sp, #0x10
00000000003f27f8	mov	x19, x1
00000000003f27fc	mov	x1, x2
00000000003f2800	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003f2804	adrp	x8, 1459 ; 0x9a5000
00000000003f2808	add	x8, x8, #0x4a0
00000000003f280c	add	x8, x8, #0x10
00000000003f2810	str	x8, [x0]
00000000003f2814	str	w19, [x0, #0x10]
00000000003f2818	ldp	x29, x30, [sp, #0x10]
00000000003f281c	ldp	x20, x19, [sp], #0x20
00000000003f2820	ret
```

### `ChemNameExceptionVerbose::~ChemNameExceptionVerbose()`

- **符号原名**：`__ZN24ChemNameExceptionVerboseD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000000bd30	stp	x29, x30, [sp, #-0x10]!
000000000000bd34	mov	x29, sp
000000000000bd38	bl	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
000000000000bd3c	ldp	x29, x30, [sp], #0x10
000000000000bd40	b	0x889280 ; symbol stub for: __ZdlPv
```

