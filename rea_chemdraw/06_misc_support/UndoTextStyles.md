# 类反汇编规范：`UndoTextStyles`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoTextStyles::UndoTextStyles(CDText*, int)` | 30 | Medium |
| `UndoTextStyles::UndoTextStyles(CDText*, int)` | 1 | Trivial/Inline |
| `UndoTextStyles::~UndoTextStyles()` | 15 | Medium |
| `UndoTextStyles::~UndoTextStyles()` | 1 | Trivial/Inline |
| `UndoTextStyles::~UndoTextStyles()` | 5 | Medium |
| `UndoTextStyles::Perform()` | 29 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoTextStyles::UndoTextStyles(CDText*, int)`

- **符号原名**：`__ZN14UndoTextStylesC2EP6CDTexti`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
0000000000061824	stp	x20, x19, [sp, #-0x20]!
0000000000061828	stp	x29, x30, [sp, #0x10]
000000000006182c	add	x29, sp, #0x10
0000000000061830	mov	x20, x1
0000000000061834	mov	x19, x0
0000000000061838	ldr	x8, [x1, #0x70]
000000000006183c	ldr	x1, [x8, #0x8]
0000000000061840	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000061844	adrp	x8, 1565 ; 0x67e000
0000000000061848	add	x8, x8, #0x9e8
000000000006184c	str	x8, [x0]
0000000000061850	str	x20, [x0, #0x18]
0000000000061854	stp	xzr, xzr, [x0, #0x28]
0000000000061858	str	xzr, [x0, #0x20]!
000000000006185c	ldp	x1, x2, [x20, #0x108]
0000000000061860	sub	x8, x2, x1
0000000000061864	asr	x8, x8, #3
0000000000061868	mov	x9, #-0x3333333333333334
000000000006186c	movk	x9, #0xcccd
0000000000061870	mul	x3, x8, x9
0000000000061874	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000061878	mov	x0, x19
000000000006187c	ldp	x29, x30, [sp, #0x10]
0000000000061880	ldp	x20, x19, [sp], #0x20
0000000000061884	ret
0000000000061888	mov	x20, x0
000000000006188c	mov	x0, x19
0000000000061890	bl	__ZN11UndoCommandD2Ev
0000000000061894	mov	x0, x20
0000000000061898	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoTextStyles::Perform()`

- **符号原名**：`__ZN14UndoTextStyles7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000000618f4	stp	x22, x21, [sp, #-0x30]!
00000000000618f8	stp	x20, x19, [sp, #0x10]
00000000000618fc	stp	x29, x30, [sp, #0x20]
0000000000061900	add	x29, sp, #0x20
0000000000061904	mov	x19, x0
0000000000061908	ldr	x20, [x0, #0x18]
000000000006190c	mov	w0, #0x38
0000000000061910	bl	0x5759bc ; symbol stub for: __Znwm
0000000000061914	mov	x21, x0
0000000000061918	ldr	w2, [x19, #0x8]
000000000006191c	mov	x1, x20
0000000000061920	bl	__ZN14UndoTextStylesC2EP6CDTexti
0000000000061924	ldr	x8, [x20]
0000000000061928	ldr	x8, [x8, #0x1c8]
000000000006192c	mov	x0, x20
0000000000061930	mov	x1, x21
0000000000061934	mov	w2, #0x1
0000000000061938	blr	x8
000000000006193c	ldr	x0, [x19, #0x18]
0000000000061940	add	x1, x19, #0x20
0000000000061944	ldp	x29, x30, [sp, #0x20]
0000000000061948	ldp	x20, x19, [sp, #0x10]
000000000006194c	ldp	x22, x21, [sp], #0x30
0000000000061950	b	__ZN6CDText9SetStylesERKNSt3__16vectorI19CaptionStyleElementNS0_9allocatorIS2_EEEE
0000000000061954	mov	x19, x0
0000000000061958	mov	x0, x21
000000000006195c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000061960	mov	x0, x19
0000000000061964	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoTextStyles::~UndoTextStyles()`

- **符号原名**：`__ZN14UndoTextStylesD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000000618a0	stp	x20, x19, [sp, #-0x20]!
00000000000618a4	stp	x29, x30, [sp, #0x10]
00000000000618a8	add	x29, sp, #0x10
00000000000618ac	mov	x19, x0
00000000000618b0	adrp	x8, 1565 ; 0x67e000
00000000000618b4	add	x8, x8, #0x9e8
00000000000618b8	str	x8, [x0]
00000000000618bc	ldr	x0, [x0, #0x20]
00000000000618c0	cbz	x0, 0x618cc
00000000000618c4	str	x0, [x19, #0x28]
00000000000618c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000618cc	mov	x0, x19
00000000000618d0	ldp	x29, x30, [sp, #0x10]
00000000000618d4	ldp	x20, x19, [sp], #0x20
00000000000618d8	b	__ZN11UndoCommandD2Ev
```

### `UndoTextStyles::~UndoTextStyles()`

- **符号原名**：`__ZN14UndoTextStylesD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000618e0	stp	x29, x30, [sp, #-0x10]!
00000000000618e4	mov	x29, sp
00000000000618e8	bl	__ZN14UndoTextStylesD2Ev
00000000000618ec	ldp	x29, x30, [sp], #0x10
00000000000618f0	b	0x5759a4 ; symbol stub for: __ZdlPv
```

