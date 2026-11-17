# 类反汇编规范：`LinearFragBond`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LinearFragBond::AppendString(LineNotationType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 162 | Complex |
| `LinearFragBond::~LinearFragBond()` | 15 | Medium |
| `LinearFragBond::~LinearFragBond()` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LinearFragBond::AppendString(LineNotationType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK14LinearFragBond12AppendStringE16LineNotationTypeRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：162 行

```asm
000000000036d440	stp	x24, x23, [sp, #-0x40]!
000000000036d444	stp	x22, x21, [sp, #0x10]
000000000036d448	stp	x20, x19, [sp, #0x20]
000000000036d44c	stp	x29, x30, [sp, #0x30]
000000000036d450	add	x29, sp, #0x30
000000000036d454	mov	x19, x2
000000000036d458	mov	x20, x1
000000000036d45c	ldrb	w8, [x2, #0x17]
000000000036d460	sxtb	w9, w8
000000000036d464	ldr	x10, [x2, #0x8]
000000000036d468	cmp	w9, #0x0
000000000036d46c	csel	x23, x10, x8, lt
000000000036d470	ldr	x8, [x0, #0x8]
000000000036d474	ldr	x8, [x8]
000000000036d478	ldrsw	x9, [x0, #0x10]
000000000036d47c	ldr	x8, [x8, #0x18]
000000000036d480	mov	w10, #0x30
000000000036d484	smaddl	x8, w9, w10, x8
000000000036d488	ldr	w22, [x8, #0x28]
000000000036d48c	ldr	w8, [x8, #0x4]
000000000036d490	sub	w8, w8, #0x1
000000000036d494	cmp	w8, #0xc
000000000036d498	b.hi	0x36d5dc
000000000036d49c	mov	x21, x0
000000000036d4a0	adrp	x1, 1453 ; 0x91a000
000000000036d4a4	add	x1, x1, #0x5f3 ; literal pool for: "="
000000000036d4a8	adrp	x9, 1526 ; 0x963000
000000000036d4ac	add	x9, x9, #0x439
000000000036d4b0	adr	x10, #16
000000000036d4b4	ldrb	w11, [x9, x8]
000000000036d4b8	add	x10, x10, x11, lsl #2
000000000036d4bc	br	x10
000000000036d4c0	cbz	w20, 0x36d608
000000000036d4c4	cmp	w20, #0x1
000000000036d4c8	b.ne	0x36d5e0
000000000036d4cc	ldrb	w8, [x21, #0x14]
000000000036d4d0	cbnz	w8, 0x36d614
000000000036d4d4	b	0x36d5e0
000000000036d4d8	adrp	x1, 1453 ; 0x91a000
000000000036d4dc	add	x1, x1, #0x5f3 ; literal pool for: "="
000000000036d4e0	mov	x0, x19
000000000036d4e4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000036d4e8	cbz	w20, 0x36d620
000000000036d4ec	cmp	w20, #0x1
000000000036d4f0	b.ne	0x36d5e0
000000000036d4f4	ldr	x8, [x21, #0x18]!
000000000036d4f8	ldrb	w9, [x21, #0x17]
000000000036d4fc	sxtb	w10, w9
000000000036d500	ldr	x11, [x21, #0x8]
000000000036d504	cmp	w10, #0x0
000000000036d508	csel	x1, x8, x21, lt
000000000036d50c	csel	x2, x11, x9, lt
000000000036d510	mov	x0, x19
000000000036d514	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000036d518	b	0x36d5e0
000000000036d51c	cbnz	w20, 0x36d5e0
000000000036d520	adrp	x1, 1451 ; 0x918000
000000000036d524	add	x1, x1, #0x65e ; literal pool for: "/"
000000000036d528	b	0x36d59c
000000000036d52c	adrp	x8, 1466 ; 0x927000
000000000036d530	add	x8, x8, #0x67f ; literal pool for: "-:"
000000000036d534	adrp	x9, 1466 ; 0x927000
000000000036d538	add	x9, x9, #0x67b ; literal pool for: "-,:"
000000000036d53c	b	0x36d5cc
000000000036d540	cbz	w20, 0x36d620
000000000036d544	adrp	x1, 1451 ; 0x918000
000000000036d548	add	x1, x1, #0x660 ; literal pool for: ":"
000000000036d54c	mov	x0, x19
000000000036d550	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000036d554	b	0x36d5e0
000000000036d558	adrp	x1, 1453 ; 0x91a000
000000000036d55c	add	x1, x1, #0x650 ; literal pool for: "~"
000000000036d560	b	0x36d5d4
000000000036d564	adrp	x1, 1453 ; 0x91a000
000000000036d568	add	x1, x1, #0x5f5 ; literal pool for: "#"
000000000036d56c	b	0x36d5d4
000000000036d570	cbnz	w20, 0x36d5e0
000000000036d574	adrp	x1, 1452 ; 0x919000
000000000036d578	add	x1, x1, #0xe ; literal pool for: "\\"
000000000036d57c	b	0x36d59c
000000000036d580	cbnz	w20, 0x36d5e0
000000000036d584	adrp	x1, 1466 ; 0x927000
000000000036d588	add	x1, x1, #0x671 ; literal pool for: "/?"
000000000036d58c	b	0x36d59c
000000000036d590	cbnz	w20, 0x36d5e0
000000000036d594	adrp	x1, 1466 ; 0x927000
000000000036d598	add	x1, x1, #0x674 ; literal pool for: "\\?"
000000000036d59c	mov	x0, x19
000000000036d5a0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000036d5a4	b	0x36d620
000000000036d5a8	adrp	x8, 1450 ; 0x917000
000000000036d5ac	add	x8, x8, #0x892 ; literal pool for: "-="
000000000036d5b0	adrp	x9, 1466 ; 0x927000
000000000036d5b4	add	x9, x9, #0x677 ; literal pool for: "-,="
000000000036d5b8	b	0x36d5cc
000000000036d5bc	adrp	x8, 1466 ; 0x927000
000000000036d5c0	add	x8, x8, #0x686 ; literal pool for: "=:"
000000000036d5c4	adrp	x9, 1466 ; 0x927000
000000000036d5c8	add	x9, x9, #0x682 ; literal pool for: "=,:"
000000000036d5cc	cmp	w20, #0x0
000000000036d5d0	csel	x1, x9, x8, eq
000000000036d5d4	mov	x0, x19
000000000036d5d8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000036d5dc	cbz	w20, 0x36d620
000000000036d5e0	cmp	w22, #0x1
000000000036d5e4	b.eq	0x36d5fc
000000000036d5e8	cmp	w22, #0x2
000000000036d5ec	b.ne	0x36d668
000000000036d5f0	adrp	x1, 1466 ; 0x927000
000000000036d5f4	add	x1, x1, #0x690 ; literal pool for: "[!R]"
000000000036d5f8	b	0x36d6b0
000000000036d5fc	adrp	x1, 1466 ; 0x927000
000000000036d600	add	x1, x1, #0x68c ; literal pool for: "[R]"
000000000036d604	b	0x36d6b0
000000000036d608	sub	w8, w22, #0x1
000000000036d60c	cmp	w8, #0x1
000000000036d610	b.hi	0x36d620
000000000036d614	adrp	x1, 1451 ; 0x918000
000000000036d618	add	x1, x1, #0xe77 ; literal pool for: "-"
000000000036d61c	b	0x36d5d4
000000000036d620	cmp	w22, #0x2
000000000036d624	b.eq	0x36d67c
000000000036d628	cmp	w22, #0x1
000000000036d62c	b.ne	0x36d668
000000000036d630	ldrb	w8, [x19, #0x17]
000000000036d634	sxtb	w9, w8
000000000036d638	ldr	x10, [x19, #0x8]
000000000036d63c	cmp	w9, #0x0
000000000036d640	csel	x8, x10, x8, lt
000000000036d644	cmp	x23, x8
000000000036d648	b.eq	0x36d65c
000000000036d64c	adrp	x1, 1454 ; 0x91b000
000000000036d650	add	x1, x1, #0xa4b ; literal pool for: ";"
000000000036d654	mov	x0, x19
000000000036d658	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000036d65c	adrp	x1, 1453 ; 0x91a000
000000000036d660	add	x1, x1, #0x5f7 ; literal pool for: "@"
000000000036d664	b	0x36d6b0
000000000036d668	ldp	x29, x30, [sp, #0x30]
000000000036d66c	ldp	x20, x19, [sp, #0x20]
000000000036d670	ldp	x22, x21, [sp, #0x10]
000000000036d674	ldp	x24, x23, [sp], #0x40
000000000036d678	ret
000000000036d67c	ldrb	w8, [x19, #0x17]
000000000036d680	sxtb	w9, w8
000000000036d684	ldr	x10, [x19, #0x8]
000000000036d688	cmp	w9, #0x0
000000000036d68c	csel	x8, x10, x8, lt
000000000036d690	cmp	x23, x8
000000000036d694	b.eq	0x36d6a8
000000000036d698	adrp	x1, 1454 ; 0x91b000
000000000036d69c	add	x1, x1, #0xa4b ; literal pool for: ";"
000000000036d6a0	mov	x0, x19
000000000036d6a4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000036d6a8	adrp	x1, 1466 ; 0x927000
000000000036d6ac	add	x1, x1, #0x689 ; literal pool for: "!@"
000000000036d6b0	mov	x0, x19
000000000036d6b4	ldp	x29, x30, [sp, #0x30]
000000000036d6b8	ldp	x20, x19, [sp, #0x20]
000000000036d6bc	ldp	x22, x21, [sp, #0x10]
000000000036d6c0	ldp	x24, x23, [sp], #0x40
000000000036d6c4	b	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
```

### `LinearFragBond::~LinearFragBond()`

- **符号原名**：`__ZN14LinearFragBondD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000036f360	stp	x20, x19, [sp, #-0x20]!
000000000036f364	stp	x29, x30, [sp, #0x10]
000000000036f368	add	x29, sp, #0x10
000000000036f36c	mov	x19, x0
000000000036f370	adrp	x8, 1623 ; 0x9c6000
000000000036f374	add	x8, x8, #0xe68
000000000036f378	str	x8, [x0]
000000000036f37c	ldrsb	w8, [x0, #0x2f]
000000000036f380	tbz	w8, #0x1f, 0x36f38c
000000000036f384	ldr	x0, [x19, #0x18]
000000000036f388	bl	0x889280 ; symbol stub for: __ZdlPv
000000000036f38c	mov	x0, x19
000000000036f390	ldp	x29, x30, [sp, #0x10]
000000000036f394	ldp	x20, x19, [sp], #0x20
000000000036f398	ret
```

### `LinearFragBond::~LinearFragBond()`

- **符号原名**：`__ZN14LinearFragBondD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000036f39c	stp	x20, x19, [sp, #-0x20]!
000000000036f3a0	stp	x29, x30, [sp, #0x10]
000000000036f3a4	add	x29, sp, #0x10
000000000036f3a8	mov	x19, x0
000000000036f3ac	adrp	x8, 1623 ; 0x9c6000
000000000036f3b0	add	x8, x8, #0xe68
000000000036f3b4	str	x8, [x0]
000000000036f3b8	ldrsb	w8, [x0, #0x2f]
000000000036f3bc	tbz	w8, #0x1f, 0x36f3c8
000000000036f3c0	ldr	x0, [x19, #0x18]
000000000036f3c4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000036f3c8	mov	x0, x19
000000000036f3cc	ldp	x29, x30, [sp, #0x10]
000000000036f3d0	ldp	x20, x19, [sp], #0x20
000000000036f3d4	b	0x889280 ; symbol stub for: __ZdlPv
```

