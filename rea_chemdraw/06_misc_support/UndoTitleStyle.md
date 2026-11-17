# 类反汇编规范：`UndoTitleStyle`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoTitleStyle::UndoTitleStyle(CDText*)` | 31 | Medium |
| `UndoTitleStyle::UndoTitleStyle(CDText*)` | 1 | Trivial/Inline |
| `UndoTitleStyle::Perform()` | 27 | Medium |
| `UndoTitleStyle::~UndoTitleStyle()` | 1 | Trivial/Inline |
| `UndoTitleStyle::~UndoTitleStyle()` | 5 | Medium |
| `UndoTitleStyle::~UndoTitleStyle()` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoTitleStyle::UndoTitleStyle(CDText*)`

- **符号原名**：`__ZN14UndoTitleStyleC2EP6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000002bd11c	stp	x20, x19, [sp, #-0x20]!
00000000002bd120	stp	x29, x30, [sp, #0x10]
00000000002bd124	add	x29, sp, #0x10
00000000002bd128	mov	x20, x1
00000000002bd12c	mov	x19, x0
00000000002bd130	ldr	x8, [x1, #0x70]
00000000002bd134	ldr	x1, [x8, #0x8]
00000000002bd138	mov	w2, #0xd3
00000000002bd13c	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000002bd140	adrp	x8, 990 ; 0x69b000
00000000002bd144	add	x8, x8, #0x40
00000000002bd148	str	x8, [x0]
00000000002bd14c	str	x20, [x0, #0x18]
00000000002bd150	stp	xzr, xzr, [x0, #0x28]
00000000002bd154	str	xzr, [x0, #0x20]!
00000000002bd158	ldp	x1, x2, [x20, #0x108]
00000000002bd15c	sub	x8, x2, x1
00000000002bd160	asr	x8, x8, #3
00000000002bd164	mov	x9, #-0x3333333333333334
00000000002bd168	movk	x9, #0xcccd
00000000002bd16c	mul	x3, x8, x9
00000000002bd170	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000002bd174	mov	x0, x19
00000000002bd178	ldp	x29, x30, [sp, #0x10]
00000000002bd17c	ldp	x20, x19, [sp], #0x20
00000000002bd180	ret
00000000002bd184	mov	x20, x0
00000000002bd188	mov	x0, x19
00000000002bd18c	bl	__ZN11UndoCommandD2Ev
00000000002bd190	mov	x0, x20
00000000002bd194	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoTitleStyle::Perform()`

- **符号原名**：`__ZN14UndoTitleStyle7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000002bd19c	stp	x20, x19, [sp, #-0x20]!
00000000002bd1a0	stp	x29, x30, [sp, #0x10]
00000000002bd1a4	add	x29, sp, #0x10
00000000002bd1a8	mov	x19, x0
00000000002bd1ac	mov	w0, #0x38
00000000002bd1b0	bl	0x5759bc ; symbol stub for: __Znwm
00000000002bd1b4	mov	x20, x0
00000000002bd1b8	ldr	x1, [x19, #0x18]
00000000002bd1bc	bl	__ZN14UndoTitleStyleC2EP6CDText
00000000002bd1c0	mov	x0, x19
00000000002bd1c4	mov	x1, x20
00000000002bd1c8	mov	w2, #0x1
00000000002bd1cc	bl	__ZN11UndoCommand12UndoByObjectEPS_b
00000000002bd1d0	ldr	x0, [x19, #0x18]
00000000002bd1d4	add	x1, x19, #0x20
00000000002bd1d8	bl	__ZN6CDText9SetStylesERKNSt3__16vectorI19CaptionStyleElementNS0_9allocatorIS2_EEEE
00000000002bd1dc	ldr	x0, [x19, #0x18]
00000000002bd1e0	ldr	x8, [x0]
00000000002bd1e4	ldr	x1, [x8, #0xb0]
00000000002bd1e8	ldp	x29, x30, [sp, #0x10]
00000000002bd1ec	ldp	x20, x19, [sp], #0x20
00000000002bd1f0	br	x1
00000000002bd1f4	mov	x19, x0
00000000002bd1f8	mov	x0, x20
00000000002bd1fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bd200	mov	x0, x19
00000000002bd204	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoTitleStyle::~UndoTitleStyle()`

- **符号原名**：`__ZN14UndoTitleStyleD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000002bd220	stp	x20, x19, [sp, #-0x20]!
00000000002bd224	stp	x29, x30, [sp, #0x10]
00000000002bd228	add	x29, sp, #0x10
00000000002bd22c	mov	x19, x0
00000000002bd230	adrp	x8, 990 ; 0x69b000
00000000002bd234	add	x8, x8, #0x40
00000000002bd238	str	x8, [x0]
00000000002bd23c	ldr	x0, [x0, #0x20]
00000000002bd240	cbz	x0, 0x2bd24c
00000000002bd244	str	x0, [x19, #0x28]
00000000002bd248	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bd24c	mov	x0, x19
00000000002bd250	ldp	x29, x30, [sp, #0x10]
00000000002bd254	ldp	x20, x19, [sp], #0x20
00000000002bd258	b	__ZN11UndoCommandD2Ev
```

### `UndoTitleStyle::~UndoTitleStyle()`

- **符号原名**：`__ZN14UndoTitleStyleD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002bd20c	stp	x29, x30, [sp, #-0x10]!
00000000002bd210	mov	x29, sp
00000000002bd214	bl	__ZN14UndoTitleStyleD2Ev
00000000002bd218	ldp	x29, x30, [sp], #0x10
00000000002bd21c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

