# 类反汇编规范：`UndoLineBreaks`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoLineBreaks::UndoLineBreaks(CDText*)` | 39 | Complex |
| `UndoLineBreaks::UndoLineBreaks(CDText*)` | 1 | Trivial/Inline |
| `UndoLineBreaks::Perform()` | 23 | Medium |
| `UndoLineBreaks::~UndoLineBreaks()` | 1 | Trivial/Inline |
| `UndoLineBreaks::~UndoLineBreaks()` | 5 | Medium |
| `UndoLineBreaks::~UndoLineBreaks()` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoLineBreaks::UndoLineBreaks(CDText*)`

- **符号原名**：`__ZN14UndoLineBreaksC2EP6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
00000000000b5eac	stp	x22, x21, [sp, #-0x30]!
00000000000b5eb0	stp	x20, x19, [sp, #0x10]
00000000000b5eb4	stp	x29, x30, [sp, #0x20]
00000000000b5eb8	add	x29, sp, #0x20
00000000000b5ebc	mov	x21, x1
00000000000b5ec0	mov	x19, x0
00000000000b5ec4	ldr	x8, [x1, #0x70]
00000000000b5ec8	ldr	x1, [x8, #0x8]
00000000000b5ecc	mov	w2, #0xd2
00000000000b5ed0	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000000b5ed4	adrp	x8, 1484 ; 0x681000
00000000000b5ed8	add	x8, x8, #0x9f0
00000000000b5edc	str	x8, [x0]
00000000000b5ee0	str	x21, [x0, #0x18]
00000000000b5ee4	mov	x20, x0
00000000000b5ee8	str	xzr, [x20, #0x20]!
00000000000b5eec	stp	xzr, xzr, [x0, #0x28]
00000000000b5ef0	add	x8, x21, #0x138
00000000000b5ef4	cmp	x20, x8
00000000000b5ef8	b.eq	0xb5f10
00000000000b5efc	ldp	x1, x2, [x21, #0x138]
00000000000b5f00	sub	x8, x2, x1
00000000000b5f04	asr	x3, x8, #1
00000000000b5f08	mov	x0, x20
00000000000b5f0c	bl	__ZNSt3__16vectorItNS_9allocatorItEEE18__assign_with_sizeB8ue170006IPtS5_EEvT_T0_l
00000000000b5f10	mov	x0, x19
00000000000b5f14	ldp	x29, x30, [sp, #0x20]
00000000000b5f18	ldp	x20, x19, [sp, #0x10]
00000000000b5f1c	ldp	x22, x21, [sp], #0x30
00000000000b5f20	ret
00000000000b5f24	mov	x21, x0
00000000000b5f28	ldr	x0, [x20]
00000000000b5f2c	cbz	x0, 0xb5f38
00000000000b5f30	str	x0, [x19, #0x28]
00000000000b5f34	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b5f38	mov	x0, x19
00000000000b5f3c	bl	__ZN11UndoCommandD2Ev
00000000000b5f40	mov	x0, x21
00000000000b5f44	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoLineBreaks::Perform()`

- **符号原名**：`__ZN14UndoLineBreaks7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000000b5f4c	stp	x20, x19, [sp, #-0x20]!
00000000000b5f50	stp	x29, x30, [sp, #0x10]
00000000000b5f54	add	x29, sp, #0x10
00000000000b5f58	mov	x19, x0
00000000000b5f5c	mov	w0, #0x38
00000000000b5f60	bl	0x5759bc ; symbol stub for: __Znwm
00000000000b5f64	mov	x20, x0
00000000000b5f68	ldr	x1, [x19, #0x18]
00000000000b5f6c	bl	__ZN14UndoLineBreaksC2EP6CDText
00000000000b5f70	mov	x0, x19
00000000000b5f74	mov	x1, x20
00000000000b5f78	mov	w2, #0x1
00000000000b5f7c	bl	__ZN11UndoCommand12UndoByObjectEPS_b
00000000000b5f80	ldr	x0, [x19, #0x18]
00000000000b5f84	add	x1, x19, #0x20
00000000000b5f88	ldp	x29, x30, [sp, #0x10]
00000000000b5f8c	ldp	x20, x19, [sp], #0x20
00000000000b5f90	b	__ZN6CDText13SetLineStartsERKNSt3__16vectorItNS0_9allocatorItEEEE
00000000000b5f94	mov	x19, x0
00000000000b5f98	mov	x0, x20
00000000000b5f9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b5fa0	mov	x0, x19
00000000000b5fa4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoLineBreaks::~UndoLineBreaks()`

- **符号原名**：`__ZN14UndoLineBreaksD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000000bbba0	stp	x20, x19, [sp, #-0x20]!
00000000000bbba4	stp	x29, x30, [sp, #0x10]
00000000000bbba8	add	x29, sp, #0x10
00000000000bbbac	mov	x19, x0
00000000000bbbb0	adrp	x8, 1478 ; 0x681000
00000000000bbbb4	add	x8, x8, #0x9f0
00000000000bbbb8	str	x8, [x0]
00000000000bbbbc	ldr	x0, [x0, #0x20]
00000000000bbbc0	cbz	x0, 0xbbbcc
00000000000bbbc4	str	x0, [x19, #0x28]
00000000000bbbc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000bbbcc	mov	x0, x19
00000000000bbbd0	ldp	x29, x30, [sp, #0x10]
00000000000bbbd4	ldp	x20, x19, [sp], #0x20
00000000000bbbd8	b	__ZN11UndoCommandD2Ev
```

### `UndoLineBreaks::~UndoLineBreaks()`

- **符号原名**：`__ZN14UndoLineBreaksD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000bb4a0	stp	x29, x30, [sp, #-0x10]!
00000000000bb4a4	mov	x29, sp
00000000000bb4a8	bl	__ZN14UndoLineBreaksD2Ev
00000000000bb4ac	ldp	x29, x30, [sp], #0x10
00000000000bb4b0	b	0x5759a4 ; symbol stub for: __ZdlPv
```

