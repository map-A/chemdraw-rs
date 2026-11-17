# 类反汇编规范：`UndoMovePlasmidMap`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoMovePlasmidMap::UndoMovePlasmidMap(CDPlasmidMap*)` | 28 | Medium |
| `UndoMovePlasmidMap::~UndoMovePlasmidMap()` | 1 | Trivial/Inline |
| `UndoMovePlasmidMap::~UndoMovePlasmidMap()` | 5 | Medium |
| `UndoMovePlasmidMap::Perform()` | 30 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoMovePlasmidMap::Perform()`

- **符号原名**：`__ZN18UndoMovePlasmidMap7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000003ebb34	stp	x22, x21, [sp, #-0x30]!
00000000003ebb38	stp	x20, x19, [sp, #0x10]
00000000003ebb3c	stp	x29, x30, [sp, #0x20]
00000000003ebb40	add	x29, sp, #0x20
00000000003ebb44	mov	x19, x0
00000000003ebb48	ldr	x20, [x0, #0x18]
00000000003ebb4c	mov	w0, #0x38
00000000003ebb50	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ebb54	mov	x21, x0
00000000003ebb58	mov	x1, x20
00000000003ebb5c	bl	__ZN18UndoMovePlasmidMapC2EP12CDPlasmidMap
00000000003ebb60	ldr	x8, [x20]
00000000003ebb64	ldr	x8, [x8, #0x1c8]
00000000003ebb68	mov	x0, x20
00000000003ebb6c	mov	x1, x21
00000000003ebb70	mov	w2, #0x1
00000000003ebb74	blr	x8
00000000003ebb78	ldr	x0, [x19, #0x18]
00000000003ebb7c	add	x1, x19, #0x20
00000000003ebb80	ldr	x8, [x0]
00000000003ebb84	ldr	x2, [x8, #0x200]
00000000003ebb88	ldp	x29, x30, [sp, #0x20]
00000000003ebb8c	ldp	x20, x19, [sp, #0x10]
00000000003ebb90	ldp	x22, x21, [sp], #0x30
00000000003ebb94	br	x2
00000000003ebb98	mov	x19, x0
00000000003ebb9c	mov	x0, x21
00000000003ebba0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ebba4	mov	x0, x19
00000000003ebba8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoMovePlasmidMap::UndoMovePlasmidMap(CDPlasmidMap*)`

- **符号原名**：`__ZN18UndoMovePlasmidMapC2EP12CDPlasmidMap`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
00000000003ebaac	stp	x20, x19, [sp, #-0x20]!
00000000003ebab0	stp	x29, x30, [sp, #0x10]
00000000003ebab4	add	x29, sp, #0x10
00000000003ebab8	mov	x20, x1
00000000003ebabc	mov	x19, x0
00000000003ebac0	ldr	x8, [x1, #0x70]
00000000003ebac4	ldr	x1, [x8, #0x8]
00000000003ebac8	mov	w2, #0xcb
00000000003ebacc	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003ebad0	adrp	x8, 699 ; 0x6a6000
00000000003ebad4	add	x8, x8, #0x478
00000000003ebad8	add	x8, x8, #0x10
00000000003ebadc	str	x8, [x0]
00000000003ebae0	str	x20, [x0, #0x18]
00000000003ebae4	add	x8, x0, #0x20
00000000003ebae8	ldr	x9, [x20]
00000000003ebaec	ldr	x9, [x9, #0x1f8]
00000000003ebaf0	mov	x0, x20
00000000003ebaf4	blr	x9
00000000003ebaf8	mov	x0, x19
00000000003ebafc	ldp	x29, x30, [sp, #0x10]
00000000003ebb00	ldp	x20, x19, [sp], #0x20
00000000003ebb04	ret
00000000003ebb08	mov	x20, x0
00000000003ebb0c	mov	x0, x19
00000000003ebb10	bl	__ZN11UndoCommandD2Ev
00000000003ebb14	mov	x0, x20
00000000003ebb18	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoMovePlasmidMap::~UndoMovePlasmidMap()`

- **符号原名**：`__ZN18UndoMovePlasmidMapD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003ebb20	stp	x29, x30, [sp, #-0x10]!
00000000003ebb24	mov	x29, sp
00000000003ebb28	bl	__ZN11UndoCommandD2Ev
00000000003ebb2c	ldp	x29, x30, [sp], #0x10
00000000003ebb30	b	0x5759a4 ; symbol stub for: __ZdlPv
```

