# 类反汇编规范：`OneValence`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `OneValence::AddAtom(cs::ElementNumber, int, int, int)` | 47 | Complex |
| `OneValence::AddBond(int, int, int, signed char)` | 187 | Complex |
| `OneValence::~OneValence()` | 1 | Trivial/Inline |
| `OneValence::~OneValence()` | 5 | Medium |
| `OneValence::~OneValence()` | 22 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `OneValence::AddBond(int, int, int, signed char)`

- **符号原名**：`__ZN10OneValence7AddBondEiiia`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：187 行

```asm
00000000004a2ee4	stp	x26, x25, [sp, #-0x50]!
00000000004a2ee8	stp	x24, x23, [sp, #0x10]
00000000004a2eec	stp	x22, x21, [sp, #0x20]
00000000004a2ef0	stp	x20, x19, [sp, #0x30]
00000000004a2ef4	stp	x29, x30, [sp, #0x40]
00000000004a2ef8	add	x29, sp, #0x40
00000000004a2efc	mov	x24, x4
00000000004a2f00	mov	x20, x3
00000000004a2f04	mov	x19, x2
00000000004a2f08	mov	x22, x1
00000000004a2f0c	mov	x21, x0
00000000004a2f10	ldr	x9, [x0, #0x40]!
00000000004a2f14	mov	x23, x0
00000000004a2f18	ldr	x10, [x23, #-0x10]!
00000000004a2f1c	ldur	x8, [x0, #-0x8]
00000000004a2f20	sub	x10, x8, x10
00000000004a2f24	asr	x10, x10, #1
00000000004a2f28	mov	x11, #-0x5555555555555556
00000000004a2f2c	movk	x11, #0xaaab
00000000004a2f30	mul	x25, x10, x11
00000000004a2f34	cmp	x8, x9
00000000004a2f38	b.eq	0x4a2f58
00000000004a2f3c	strh	w22, [x8]
00000000004a2f40	strh	w19, [x8, #0x2]
00000000004a2f44	strb	w20, [x8, #0x4]
00000000004a2f48	strb	w24, [x8, #0x5]
00000000004a2f4c	add	x8, x8, #0x6
00000000004a2f50	str	x8, [x21, #0x38]
00000000004a2f54	b	0x4a2ff0
00000000004a2f58	mov	x8, #-0x5555555555555556
00000000004a2f5c	movk	x8, #0x2aaa, lsl #48
00000000004a2f60	add	x9, x25, #0x1
00000000004a2f64	cmp	x9, x8
00000000004a2f68	b.hi	0x4a31b8
00000000004a2f6c	lsl	x10, x25, #1
00000000004a2f70	cmp	x10, x9
00000000004a2f74	csel	x9, x10, x9, hi
00000000004a2f78	mov	x10, #0x5555555555555555
00000000004a2f7c	movk	x10, #0x1555, lsl #48
00000000004a2f80	cmp	x25, x10
00000000004a2f84	csel	x1, x9, x8, lo
00000000004a2f88	cbz	x1, 0x4a2f94
00000000004a2f8c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI12BondTabEntryEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000004a2f90	b	0x4a2f98
00000000004a2f94	mov	x0, #0x0
00000000004a2f98	mov	w8, #0x6
00000000004a2f9c	madd	x9, x25, x8, x0
00000000004a2fa0	madd	x8, x1, x8, x0
00000000004a2fa4	strh	w22, [x9]
00000000004a2fa8	strh	w19, [x9, #0x2]
00000000004a2fac	strb	w20, [x9, #0x4]
00000000004a2fb0	strb	w24, [x9, #0x5]
00000000004a2fb4	add	x10, x9, #0x6
00000000004a2fb8	ldp	x11, x0, [x21, #0x30]
00000000004a2fbc	cmp	x0, x11
00000000004a2fc0	b.eq	0x4a2fe0
00000000004a2fc4	ldr	w12, [x0, #-0x6]!
00000000004a2fc8	ldrh	w13, [x0, #0x4]
00000000004a2fcc	str	w12, [x9, #-0x6]!
00000000004a2fd0	strh	w13, [x9, #0x4]
00000000004a2fd4	cmp	x0, x11
00000000004a2fd8	b.ne	0x4a2fc4
00000000004a2fdc	ldr	x0, [x23]
00000000004a2fe0	stp	x9, x10, [x21, #0x30]
00000000004a2fe4	str	x8, [x21, #0x40]
00000000004a2fe8	cbz	x0, 0x4a2ff0
00000000004a2fec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a2ff0	tbnz	w22, #0x1f, 0x4a3020
00000000004a2ff4	ldr	x8, [x21, #0x18]
00000000004a2ff8	mov	w9, #0xd0
00000000004a2ffc	umaddl	x22, w22, w9, x8
00000000004a3000	ldr	x8, [x22, #0x48]!
00000000004a3004	mov	x24, x22
00000000004a3008	ldr	x9, [x24, #-0x8]!
00000000004a300c	cmp	x9, x8
00000000004a3010	b.eq	0x4a3030
00000000004a3014	str	w25, [x9], #0x4
00000000004a3018	str	x9, [x24]
00000000004a301c	b	0x4a30c0
00000000004a3020	ldr	w8, [x21, #0x8]
00000000004a3024	add	w8, w8, w20
00000000004a3028	str	w8, [x21, #0x8]
00000000004a302c	b	0x4a30c0
00000000004a3030	sub	x23, x22, #0x10
00000000004a3034	ldr	x0, [x23]
00000000004a3038	sub	x8, x9, x0
00000000004a303c	asr	x26, x8, #2
00000000004a3040	add	x10, x26, #0x1
00000000004a3044	lsr	x11, x10, #62
00000000004a3048	cbnz	x11, 0x4a31c0
00000000004a304c	asr	x11, x8, #1
00000000004a3050	cmp	x11, x10
00000000004a3054	csel	x10, x11, x10, hi
00000000004a3058	mov	x11, #0x7ffffffffffffffc
00000000004a305c	mov	x12, #0x3fffffffffffffff
00000000004a3060	cmp	x8, x11
00000000004a3064	csel	x1, x10, x12, lo
00000000004a3068	cbz	x1, 0x4a3084
00000000004a306c	mov	x0, x22
00000000004a3070	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000004a3074	mov	x8, x0
00000000004a3078	ldr	x9, [x24]
00000000004a307c	ldr	x0, [x23]
00000000004a3080	b	0x4a3088
00000000004a3084	mov	x8, #0x0
00000000004a3088	add	x10, x8, x26, lsl #2
00000000004a308c	add	x8, x8, x1, lsl #2
00000000004a3090	mov	x11, x10
00000000004a3094	str	w25, [x11], #0x4
00000000004a3098	cmp	x9, x0
00000000004a309c	b.eq	0x4a30ac
00000000004a30a0	ldr	w12, [x9, #-0x4]!
00000000004a30a4	str	w12, [x10, #-0x4]!
00000000004a30a8	b	0x4a3098
00000000004a30ac	str	x10, [x23]
00000000004a30b0	str	x11, [x24]
00000000004a30b4	str	x8, [x22]
00000000004a30b8	cbz	x0, 0x4a30c0
00000000004a30bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a30c0	tbnz	w19, #0x1f, 0x4a30f0
00000000004a30c4	ldr	x8, [x21, #0x18]
00000000004a30c8	mov	w9, #0xd0
00000000004a30cc	umaddl	x19, w19, w9, x8
00000000004a30d0	ldr	x8, [x19, #0x48]!
00000000004a30d4	mov	x21, x19
00000000004a30d8	ldr	x9, [x21, #-0x8]!
00000000004a30dc	cmp	x9, x8
00000000004a30e0	b.eq	0x4a3114
00000000004a30e4	str	w25, [x9], #0x4
00000000004a30e8	str	x9, [x21]
00000000004a30ec	b	0x4a30fc
00000000004a30f0	ldr	w8, [x21, #0x8]
00000000004a30f4	add	w8, w8, w20
00000000004a30f8	str	w8, [x21, #0x8]
00000000004a30fc	ldp	x29, x30, [sp, #0x40]
00000000004a3100	ldp	x20, x19, [sp, #0x30]
00000000004a3104	ldp	x22, x21, [sp, #0x20]
00000000004a3108	ldp	x24, x23, [sp, #0x10]
00000000004a310c	ldp	x26, x25, [sp], #0x50
00000000004a3110	ret
00000000004a3114	sub	x20, x19, #0x10
00000000004a3118	ldr	x0, [x20]
00000000004a311c	sub	x8, x9, x0
00000000004a3120	asr	x22, x8, #2
00000000004a3124	add	x10, x22, #0x1
00000000004a3128	lsr	x11, x10, #62
00000000004a312c	cbnz	x11, 0x4a31c8
00000000004a3130	asr	x11, x8, #1
00000000004a3134	cmp	x11, x10
00000000004a3138	csel	x10, x11, x10, hi
00000000004a313c	mov	x11, #0x7ffffffffffffffc
00000000004a3140	mov	x12, #0x3fffffffffffffff
00000000004a3144	cmp	x8, x11
00000000004a3148	csel	x1, x10, x12, lo
00000000004a314c	cbz	x1, 0x4a3168
00000000004a3150	mov	x0, x19
00000000004a3154	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000004a3158	mov	x8, x0
00000000004a315c	ldr	x9, [x21]
00000000004a3160	ldr	x0, [x20]
00000000004a3164	b	0x4a316c
00000000004a3168	mov	x8, #0x0
00000000004a316c	add	x10, x8, x22, lsl #2
00000000004a3170	add	x8, x8, x1, lsl #2
00000000004a3174	mov	x11, x10
00000000004a3178	str	w25, [x11], #0x4
00000000004a317c	cmp	x9, x0
00000000004a3180	b.eq	0x4a3190
00000000004a3184	ldr	w12, [x9, #-0x4]!
00000000004a3188	str	w12, [x10, #-0x4]!
00000000004a318c	b	0x4a317c
00000000004a3190	str	x10, [x20]
00000000004a3194	str	x11, [x21]
00000000004a3198	str	x8, [x19]
00000000004a319c	cbz	x0, 0x4a30fc
00000000004a31a0	ldp	x29, x30, [sp, #0x40]
00000000004a31a4	ldp	x20, x19, [sp, #0x30]
00000000004a31a8	ldp	x22, x21, [sp, #0x20]
00000000004a31ac	ldp	x24, x23, [sp, #0x10]
00000000004a31b0	ldp	x26, x25, [sp], #0x50
00000000004a31b4	b	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a31b8	mov	x0, x23
00000000004a31bc	bl	__ZNKSt3__16vectorI12BondTabEntryNS_9allocatorIS1_EEE20__throw_length_errorB8ue170006Ev
00000000004a31c0	mov	x0, x23
00000000004a31c4	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000004a31c8	mov	x0, x20
00000000004a31cc	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
```

### `OneValence::AddAtom(cs::ElementNumber, int, int, int)`

- **符号原名**：`__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
00000000004a2e28	sub	sp, sp, #0x110
00000000004a2e2c	stp	x24, x23, [sp, #0xd0]
00000000004a2e30	stp	x22, x21, [sp, #0xe0]
00000000004a2e34	stp	x20, x19, [sp, #0xf0]
00000000004a2e38	stp	x29, x30, [sp, #0x100]
00000000004a2e3c	add	x29, sp, #0x100
00000000004a2e40	mov	x19, x4
00000000004a2e44	mov	x20, x3
00000000004a2e48	mov	x21, x2
00000000004a2e4c	mov	x22, x1
00000000004a2e50	mov	x23, x0
00000000004a2e54	mov	x0, sp
00000000004a2e58	bl	__ZN12AtomTabEntryC2Ev
00000000004a2e5c	strh	w22, [sp, #0x18]
00000000004a2e60	strh	wzr, [sp, #0x50]
00000000004a2e64	strh	w21, [sp, #0x52]
00000000004a2e68	strb	w20, [sp, #0x54]
00000000004a2e6c	add	x0, x23, #0x18
00000000004a2e70	strb	w19, [sp, #0x55]
00000000004a2e74	mov	x1, sp
00000000004a2e78	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
00000000004a2e7c	ldr	x0, [sp, #0xb8]
00000000004a2e80	cbz	x0, 0x4a2e8c
00000000004a2e84	str	x0, [sp, #0xc0]
00000000004a2e88	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a2e8c	mov	x8, sp
00000000004a2e90	add	x0, x8, #0x60
00000000004a2e94	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
00000000004a2e98	ldr	x0, [sp, #0x38]
00000000004a2e9c	cbz	x0, 0x4a2ea8
00000000004a2ea0	str	x0, [sp, #0x40]
00000000004a2ea4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a2ea8	ldrsb	w8, [sp, #0x17]
00000000004a2eac	tbz	w8, #0x1f, 0x4a2eb8
00000000004a2eb0	ldr	x0, [sp]
00000000004a2eb4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a2eb8	ldp	x29, x30, [sp, #0x100]
00000000004a2ebc	ldp	x20, x19, [sp, #0xf0]
00000000004a2ec0	ldp	x22, x21, [sp, #0xe0]
00000000004a2ec4	ldp	x24, x23, [sp, #0xd0]
00000000004a2ec8	add	sp, sp, #0x110
00000000004a2ecc	ret
00000000004a2ed0	mov	x19, x0
00000000004a2ed4	mov	x0, sp
00000000004a2ed8	bl	__ZN12AtomTabEntryD1Ev
00000000004a2edc	mov	x0, x19
00000000004a2ee0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `OneValence::~OneValence()`

- **符号原名**：`__ZN10OneValenceD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000004a7040	sub	sp, sp, #0x30
00000000004a7044	stp	x20, x19, [sp, #0x10]
00000000004a7048	stp	x29, x30, [sp, #0x20]
00000000004a704c	add	x29, sp, #0x20
00000000004a7050	mov	x19, x0
00000000004a7054	adrp	x8, 517 ; 0x6ac000
00000000004a7058	add	x8, x8, #0x820
00000000004a705c	add	x8, x8, #0x10
00000000004a7060	str	x8, [x0]
00000000004a7064	ldr	x0, [x0, #0x30]
00000000004a7068	cbz	x0, 0x4a7074
00000000004a706c	str	x0, [x19, #0x38]
00000000004a7070	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a7074	add	x8, x19, #0x18
00000000004a7078	str	x8, [sp, #0x8]
00000000004a707c	add	x0, sp, #0x8
00000000004a7080	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004a7084	mov	x0, x19
00000000004a7088	ldp	x29, x30, [sp, #0x20]
00000000004a708c	ldp	x20, x19, [sp, #0x10]
00000000004a7090	add	sp, sp, #0x30
00000000004a7094	ret
```

### `OneValence::~OneValence()`

- **符号原名**：`__ZN10OneValenceD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6fdc	stp	x29, x30, [sp, #-0x10]!
00000000004a6fe0	mov	x29, sp
00000000004a6fe4	bl	__ZN10OneValenceD2Ev
00000000004a6fe8	ldp	x29, x30, [sp], #0x10
00000000004a6fec	b	0x5759a4 ; symbol stub for: __ZdlPv
```

