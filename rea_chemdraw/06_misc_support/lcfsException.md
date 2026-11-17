# 类反汇编规范：`lcfsException`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `lcfsException::lcfsException(lcfsReturnCode, char const*)` | 1 | Trivial/Inline |
| `lcfsException::~lcfsException()` | 1 | Trivial/Inline |
| `lcfsException::lcfsException(lcfsReturnCode, char const*)` | 100 | Complex |
| `lcfsException::~lcfsException()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `lcfsException::lcfsException(lcfsReturnCode, char const*)`

- **符号原名**：`__ZN13lcfsExceptionC2E14lcfsReturnCodePKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：100 行

```asm
00000000000d092c	sub	sp, sp, #0x90
00000000000d0930	stp	x22, x21, [sp, #0x60]
00000000000d0934	stp	x20, x19, [sp, #0x70]
00000000000d0938	stp	x29, x30, [sp, #0x80]
00000000000d093c	add	x29, sp, #0x80
00000000000d0940	mov	x21, x2
00000000000d0944	mov	x20, x1
00000000000d0948	mov	x19, x0
00000000000d094c	adrp	x8, 2341 ; 0x9f5000
00000000000d0950	add	x8, x8, #0x270
00000000000d0954	mov	w9, #0x18
00000000000d0958	cbz	x2, 0xd09d4
00000000000d095c	umaddl	x22, w20, w9, x8
00000000000d0960	adrp	x1, 2121 ; 0x919000
00000000000d0964	add	x1, x1, #0x281 ; literal pool for: " - "
00000000000d0968	add	x0, sp, #0x8
00000000000d096c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000d0970	ldrb	w8, [x22, #0x17]
00000000000d0974	sxtb	w9, w8
00000000000d0978	ldp	x10, x11, [x22]
00000000000d097c	cmp	w9, #0x0
00000000000d0980	csel	x2, x10, x22, lt
00000000000d0984	csel	x3, x11, x8, lt
00000000000d0988	add	x0, sp, #0x8
00000000000d098c	mov	x1, #0x0
00000000000d0990	bl	0x888d34 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKcm
00000000000d0994	ldr	q0, [x0]
00000000000d0998	ldr	x8, [x0, #0x10]
00000000000d099c	str	x8, [sp, #0x30]
00000000000d09a0	str	q0, [sp, #0x20]
00000000000d09a4	stp	xzr, xzr, [x0, #0x8]
00000000000d09a8	str	xzr, [x0]
00000000000d09ac	add	x0, sp, #0x20
00000000000d09b0	mov	x1, x21
00000000000d09b4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000000d09b8	ldr	q0, [x0]
00000000000d09bc	ldr	x8, [x0, #0x10]
00000000000d09c0	str	x8, [sp, #0x50]
00000000000d09c4	str	q0, [sp, #0x40]
00000000000d09c8	stp	xzr, xzr, [x0, #0x8]
00000000000d09cc	str	xzr, [x0]
00000000000d09d0	b	0xd0a00
00000000000d09d4	umaddl	x8, w20, w9, x8
00000000000d09d8	ldrsb	w9, [x8, #0x17]
00000000000d09dc	tbnz	w9, #0x1f, 0xd09f4
00000000000d09e0	ldr	q0, [x8]
00000000000d09e4	str	q0, [sp, #0x40]
00000000000d09e8	ldr	x8, [x8, #0x10]
00000000000d09ec	str	x8, [sp, #0x50]
00000000000d09f0	b	0xd0a00
00000000000d09f4	ldp	x1, x2, [x8]
00000000000d09f8	add	x0, sp, #0x40
00000000000d09fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000d0a00	add	x1, sp, #0x40
00000000000d0a04	mov	x0, x19
00000000000d0a08	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000d0a0c	ldrsb	w8, [sp, #0x57]
00000000000d0a10	tbz	w8, #0x1f, 0xd0a1c
00000000000d0a14	ldr	x0, [sp, #0x40]
00000000000d0a18	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000d0a1c	cbz	x21, 0xd0a40
00000000000d0a20	ldrsb	w8, [sp, #0x37]
00000000000d0a24	tbz	w8, #0x1f, 0xd0a30
00000000000d0a28	ldr	x0, [sp, #0x20]
00000000000d0a2c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000d0a30	ldrsb	w8, [sp, #0x1f]
00000000000d0a34	tbz	w8, #0x1f, 0xd0a40
00000000000d0a38	ldr	x0, [sp, #0x8]
00000000000d0a3c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000d0a40	adrp	x8, 2286 ; 0x9be000
00000000000d0a44	add	x8, x8, #0xe48
00000000000d0a48	add	x8, x8, #0x10
00000000000d0a4c	str	x8, [x19]
00000000000d0a50	str	w20, [x19, #0x10]
00000000000d0a54	mov	x0, x19
00000000000d0a58	ldp	x29, x30, [sp, #0x80]
00000000000d0a5c	ldp	x20, x19, [sp, #0x70]
00000000000d0a60	ldp	x22, x21, [sp, #0x60]
00000000000d0a64	add	sp, sp, #0x90
00000000000d0a68	ret
00000000000d0a6c	mov	x19, x0
00000000000d0a70	b	0xd0aa4
00000000000d0a74	mov	x19, x0
00000000000d0a78	b	0xd0a90
00000000000d0a7c	mov	x19, x0
00000000000d0a80	ldrsb	w8, [sp, #0x57]
00000000000d0a84	tbz	w8, #0x1f, 0xd0a90
00000000000d0a88	ldr	x0, [sp, #0x40]
00000000000d0a8c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000d0a90	cbz	x21, 0xd0ab4
00000000000d0a94	ldrsb	w8, [sp, #0x37]
00000000000d0a98	tbz	w8, #0x1f, 0xd0aa4
00000000000d0a9c	ldr	x0, [sp, #0x20]
00000000000d0aa0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000d0aa4	ldrsb	w8, [sp, #0x1f]
00000000000d0aa8	tbz	w8, #0x1f, 0xd0ab4
00000000000d0aac	ldr	x0, [sp, #0x8]
00000000000d0ab0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000d0ab4	mov	x0, x19
00000000000d0ab8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lcfsException::~lcfsException()`

- **符号原名**：`__ZN13lcfsExceptionD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000000d0abc	stp	x29, x30, [sp, #-0x10]!
00000000000d0ac0	mov	x29, sp
00000000000d0ac4	bl	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
00000000000d0ac8	ldp	x29, x30, [sp], #0x10
00000000000d0acc	b	0x889280 ; symbol stub for: __ZdlPv
```

