# 类反汇编规范：`JcampToken`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `JcampToken::Value() const` | 85 | Complex |
| `JcampToken::~JcampToken()` | 1 | Trivial/Inline |
| `JcampToken::~JcampToken()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `JcampToken::Value() const`

- **符号原名**：`__ZNK10JcampToken5ValueEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：85 行

```asm
00000000003bf69c	sub	sp, sp, #0x80
00000000003bf6a0	stp	x29, x30, [sp, #0x70]
00000000003bf6a4	add	x29, sp, #0x70
00000000003bf6a8	adrp	x8, 699 ; 0x67a000
00000000003bf6ac	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003bf6b0	ldr	x8, [x8]
00000000003bf6b4	stur	x8, [x29, #-0x8]
00000000003bf6b8	add	x9, x0, #0x8
00000000003bf6bc	ldr	w8, [x0, #0x28]
00000000003bf6c0	sub	w8, w8, #0x1
00000000003bf6c4	cmp	w8, #0x3
00000000003bf6c8	b.hi	0x3bf704
00000000003bf6cc	adrp	x10, 473 ; 0x598000
00000000003bf6d0	add	x10, x10, #0x9fe
00000000003bf6d4	adr	x11, #16
00000000003bf6d8	ldrb	w12, [x10, x8]
00000000003bf6dc	add	x11, x11, x12, lsl #2
00000000003bf6e0	br	x11
00000000003bf6e4	ldrb	w8, [x9]
00000000003bf6e8	cmp	w8, #0x40
00000000003bf6ec	b.eq	0x3bf718
00000000003bf6f0	sub	w9, w8, #0x41
00000000003bf6f4	cmp	w9, #0x8
00000000003bf6f8	b.hi	0x3bf788
00000000003bf6fc	sub	w9, w8, #0x10
00000000003bf700	b	0x3bf760
00000000003bf704	add	x8, sp, #0x4
00000000003bf708	b	0x3bf7b4
00000000003bf70c	ldrb	w8, [x9]
00000000003bf710	cmp	w8, #0x25
00000000003bf714	b.ne	0x3bf750
00000000003bf718	add	x8, sp, #0x4
00000000003bf71c	add	x8, x8, #0x1
00000000003bf720	mov	w9, #0x30
00000000003bf724	b	0x3bf768
00000000003bf728	ldrb	w8, [x9]
00000000003bf72c	cmp	w8, #0x73
00000000003bf730	b.ne	0x3bf770
00000000003bf734	add	x8, sp, #0x4
00000000003bf738	add	x8, x8, #0x1
00000000003bf73c	mov	w10, #0x39
00000000003bf740	b	0x3bf780
00000000003bf744	add	x9, x0, #0x9
00000000003bf748	ldrb	w10, [x0, #0x8]
00000000003bf74c	b	0x3bf778
00000000003bf750	sub	w9, w8, #0x4a
00000000003bf754	cmp	w9, #0x8
00000000003bf758	b.hi	0x3bf798
00000000003bf75c	sub	w9, w8, #0x19
00000000003bf760	add	x8, sp, #0x4
00000000003bf764	add	x8, x8, #0x1
00000000003bf768	strb	w9, [sp, #0x4]
00000000003bf76c	b	0x3bf7b0
00000000003bf770	add	x9, x0, #0x9
00000000003bf774	sub	w10, w8, #0x22
00000000003bf778	add	x8, sp, #0x4
00000000003bf77c	add	x8, x8, #0x1
00000000003bf780	strb	w10, [sp, #0x4]
00000000003bf784	b	0x3bf7b4
00000000003bf788	mov	w9, #0x2d
00000000003bf78c	strb	w9, [sp, #0x4]
00000000003bf790	sub	w9, w8, #0x30
00000000003bf794	b	0x3bf7a4
00000000003bf798	mov	w9, #0x2d
00000000003bf79c	strb	w9, [sp, #0x4]
00000000003bf7a0	sub	w9, w8, #0x39
00000000003bf7a4	add	x8, sp, #0x4
00000000003bf7a8	add	x8, x8, #0x2
00000000003bf7ac	strb	w9, [sp, #0x5]
00000000003bf7b0	add	x9, x0, #0x9
00000000003bf7b4	ldrb	w10, [x9], #0x1
00000000003bf7b8	strb	w10, [x8], #0x1
00000000003bf7bc	cbnz	w10, 0x3bf7b4
00000000003bf7c0	add	x0, sp, #0x4
00000000003bf7c4	bl	0x5743f0 ; symbol stub for: __ZN2cs8StrToDubEPKc
00000000003bf7c8	ldur	x8, [x29, #-0x8]
00000000003bf7cc	adrp	x9, 699 ; 0x67a000
00000000003bf7d0	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003bf7d4	ldr	x9, [x9]
00000000003bf7d8	cmp	x9, x8
00000000003bf7dc	b.ne	0x3bf7ec
00000000003bf7e0	ldp	x29, x30, [sp, #0x70]
00000000003bf7e4	add	sp, sp, #0x80
00000000003bf7e8	ret
00000000003bf7ec	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
```

