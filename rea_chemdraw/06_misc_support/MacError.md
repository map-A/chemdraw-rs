# 类反汇编规范：`MacError`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MacError::~MacError()` | 1 | Trivial/Inline |
| `MacError::MacError(short)` | 33 | Complex |
| `MacError::~MacError()` | 5 | Medium |
| `MacError::Message(short)` | 54 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MacError::Message(short)`

- **符号原名**：`__ZN8MacError7MessageEs`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
000000000070b9e4	sub	sp, sp, #0x140
000000000070b9e8	stp	x22, x21, [sp, #0x110]
000000000070b9ec	stp	x20, x19, [sp, #0x120]
000000000070b9f0	stp	x29, x30, [sp, #0x130]
000000000070b9f4	add	x29, sp, #0x130
000000000070b9f8	mov	x20, x0
000000000070b9fc	mov	x19, x8
000000000070ba00	add	x0, sp, #0x8
000000000070ba04	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000070ba08	adrp	x1, 581 ; 0x950000
000000000070ba0c	add	x1, x1, #0x843 ; literal pool for: "Mac OS error "
000000000070ba10	add	x0, sp, #0x8
000000000070ba14	mov	w2, #0xd
000000000070ba18	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000070ba1c	mov	x1, x20
000000000070ba20	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000070ba24	add	x21, sp, #0x8
000000000070ba28	add	x20, x21, #0x8
000000000070ba2c	mov	x8, x19
000000000070ba30	mov	x0, x20
000000000070ba34	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000070ba38	adrp	x19, 717 ; 0x9d8000
000000000070ba3c	add	x19, x19, #0x6c8
000000000070ba40	ldr	x8, [x19]
000000000070ba44	str	x8, [sp, #0x8]
000000000070ba48	ldr	x9, [x19, #0x18]
000000000070ba4c	ldur	x8, [x8, #-0x18]
000000000070ba50	str	x9, [x21, x8]
000000000070ba54	adrp	x8, 717 ; 0x9d8000
000000000070ba58	add	x8, x8, #0x750
000000000070ba5c	add	x8, x8, #0x10
000000000070ba60	str	x8, [sp, #0x10]
000000000070ba64	ldrsb	w8, [sp, #0x67]
000000000070ba68	tbz	w8, #0x1f, 0x70ba74
000000000070ba6c	ldr	x0, [sp, #0x50]
000000000070ba70	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070ba74	mov	x0, x20
000000000070ba78	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000070ba7c	add	x1, x19, #0x8
000000000070ba80	add	x19, sp, #0x8
000000000070ba84	add	x0, sp, #0x8
000000000070ba88	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000070ba8c	add	x0, x19, #0x70
000000000070ba90	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000070ba94	ldp	x29, x30, [sp, #0x130]
000000000070ba98	ldp	x20, x19, [sp, #0x120]
000000000070ba9c	ldp	x22, x21, [sp, #0x110]
000000000070baa0	add	sp, sp, #0x140
000000000070baa4	ret
000000000070baa8	mov	x19, x0
000000000070baac	add	x0, sp, #0x8
000000000070bab0	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000070bab4	mov	x0, x19
000000000070bab8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MacError::MacError(short)`

- **符号原名**：`__ZN8MacErrorC2Es`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
000000000013fbc4	sub	sp, sp, #0x40
000000000013fbc8	stp	x20, x19, [sp, #0x20]
000000000013fbcc	stp	x29, x30, [sp, #0x30]
000000000013fbd0	add	x29, sp, #0x30
000000000013fbd4	mov	x20, x1
000000000013fbd8	mov	x19, x0
000000000013fbdc	add	x8, sp, #0x8
000000000013fbe0	mov	x0, x1
000000000013fbe4	bl	0x574864 ; symbol stub for: __ZN8MacError7MessageEs
000000000013fbe8	add	x1, sp, #0x8
000000000013fbec	mov	x0, x19
000000000013fbf0	bl	0x575410 ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000013fbf4	ldrsb	w8, [sp, #0x1f]
000000000013fbf8	tbz	w8, #0x1f, 0x13fc04
000000000013fbfc	ldr	x0, [sp, #0x8]
000000000013fc00	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013fc04	adrp	x8, 1350 ; 0x685000
000000000013fc08	add	x8, x8, #0xaa8
000000000013fc0c	add	x8, x8, #0x10
000000000013fc10	str	x8, [x19]
000000000013fc14	strh	w20, [x19, #0x10]
000000000013fc18	mov	x0, x19
000000000013fc1c	ldp	x29, x30, [sp, #0x30]
000000000013fc20	ldp	x20, x19, [sp, #0x20]
000000000013fc24	add	sp, sp, #0x40
000000000013fc28	ret
000000000013fc2c	mov	x19, x0
000000000013fc30	ldrsb	w8, [sp, #0x1f]
000000000013fc34	tbz	w8, #0x1f, 0x13fc40
000000000013fc38	ldr	x0, [sp, #0x8]
000000000013fc3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013fc40	mov	x0, x19
000000000013fc44	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacError::~MacError()`

- **符号原名**：`__ZN8MacErrorD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000013fc48	stp	x29, x30, [sp, #-0x10]!
000000000013fc4c	mov	x29, sp
000000000013fc50	bl	0x575434 ; symbol stub for: __ZNSt13runtime_errorD2Ev
000000000013fc54	ldp	x29, x30, [sp], #0x10
000000000013fc58	b	0x5759a4 ; symbol stub for: __ZdlPv
```

