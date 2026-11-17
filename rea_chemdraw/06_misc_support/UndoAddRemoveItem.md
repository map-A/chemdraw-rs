# 类反汇编规范：`UndoAddRemoveItem`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoAddRemoveItem::UndoAddRemoveItem(PlateLane*, PlateItemBase*, bool)` | 48 | Complex |
| `UndoAddRemoveItem::~UndoAddRemoveItem()` | 1 | Trivial/Inline |
| `UndoAddRemoveItem::~UndoAddRemoveItem()` | 5 | Medium |
| `UndoAddRemoveItem::Perform()` | 41 | Complex |
| `UndoAddRemoveItem::~UndoAddRemoveItem()` | 23 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoAddRemoveItem::UndoAddRemoveItem(PlateLane*, PlateItemBase*, bool)`

- **符号原名**：`__ZN17UndoAddRemoveItemC2EP9PlateLaneP13PlateItemBaseb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
0000000000167bb0	stp	x24, x23, [sp, #-0x40]!
0000000000167bb4	stp	x22, x21, [sp, #0x10]
0000000000167bb8	stp	x20, x19, [sp, #0x20]
0000000000167bbc	stp	x29, x30, [sp, #0x30]
0000000000167bc0	add	x29, sp, #0x30
0000000000167bc4	mov	x20, x3
0000000000167bc8	mov	x21, x2
0000000000167bcc	mov	x22, x1
0000000000167bd0	mov	x19, x0
0000000000167bd4	ldr	x8, [x1, #0x30]
0000000000167bd8	ldr	x8, [x8, #0x70]
0000000000167bdc	ldr	x23, [x8, #0x8]
0000000000167be0	ldr	x8, [x2]
0000000000167be4	cmp	w3, #0x0
0000000000167be8	mov	w9, #0xa0
0000000000167bec	mov	w10, #0x98
0000000000167bf0	csel	x9, x10, x9, ne
0000000000167bf4	ldr	x8, [x8, x9]
0000000000167bf8	mov	x0, x2
0000000000167bfc	blr	x8
0000000000167c00	mov	x2, x0
0000000000167c04	mov	x0, x19
0000000000167c08	mov	x1, x23
0000000000167c0c	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000167c10	adrp	x8, 1311 ; 0x686000
0000000000167c14	add	x8, x8, #0xf98
0000000000167c18	add	x8, x8, #0x10
0000000000167c1c	str	x8, [x19]
0000000000167c20	str	x22, [x19, #0x18]
0000000000167c24	stp	xzr, xzr, [x19, #0x28]
0000000000167c28	str	xzr, [x0, #0x20]!
0000000000167c2c	ldp	x1, x2, [x22, #0x10]
0000000000167c30	sub	x8, x2, x1
0000000000167c34	asr	x3, x8, #3
0000000000167c38	bl	__ZNSt3__16vectorIP13PlateItemBaseNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000167c3c	str	x21, [x19, #0x38]
0000000000167c40	strb	w20, [x19, #0x40]
0000000000167c44	mov	x0, x19
0000000000167c48	ldp	x29, x30, [sp, #0x30]
0000000000167c4c	ldp	x20, x19, [sp, #0x20]
0000000000167c50	ldp	x22, x21, [sp, #0x10]
0000000000167c54	ldp	x24, x23, [sp], #0x40
0000000000167c58	ret
0000000000167c5c	mov	x20, x0
0000000000167c60	mov	x0, x19
0000000000167c64	bl	__ZN11UndoCommandD2Ev
0000000000167c68	mov	x0, x20
0000000000167c6c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoAddRemoveItem::Perform()`

- **符号原名**：`__ZN17UndoAddRemoveItem7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
0000000000167c88	stp	x22, x21, [sp, #-0x30]!
0000000000167c8c	stp	x20, x19, [sp, #0x10]
0000000000167c90	stp	x29, x30, [sp, #0x20]
0000000000167c94	add	x29, sp, #0x20
0000000000167c98	mov	x19, x0
0000000000167c9c	ldr	x22, [x0, #0x18]
0000000000167ca0	ldr	x20, [x22, #0x30]
0000000000167ca4	mov	w0, #0x48
0000000000167ca8	bl	0x5759bc ; symbol stub for: __Znwm
0000000000167cac	mov	x21, x0
0000000000167cb0	ldr	x2, [x19, #0x38]
0000000000167cb4	ldrb	w8, [x19, #0x40]
0000000000167cb8	cmp	w8, #0x0
0000000000167cbc	cset	w3, eq
0000000000167cc0	mov	x1, x22
0000000000167cc4	bl	__ZN17UndoAddRemoveItemC2EP9PlateLaneP13PlateItemBaseb
0000000000167cc8	ldr	x8, [x20]
0000000000167ccc	ldr	x8, [x8, #0x1c8]
0000000000167cd0	mov	x0, x20
0000000000167cd4	mov	x1, x21
0000000000167cd8	mov	w2, #0x1
0000000000167cdc	blr	x8
0000000000167ce0	ldr	x8, [x19, #0x18]
0000000000167ce4	add	x9, x19, #0x20
0000000000167ce8	add	x0, x8, #0x10
0000000000167cec	cmp	x0, x9
0000000000167cf0	b.eq	0x167d04
0000000000167cf4	ldp	x1, x2, [x19, #0x20]
0000000000167cf8	sub	x8, x2, x1
0000000000167cfc	asr	x3, x8, #3
0000000000167d00	bl	__ZNSt3__16vectorIP13PlateItemBaseNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
0000000000167d04	str	xzr, [x19, #0x38]
0000000000167d08	ldp	x29, x30, [sp, #0x20]
0000000000167d0c	ldp	x20, x19, [sp, #0x10]
0000000000167d10	ldp	x22, x21, [sp], #0x30
0000000000167d14	ret
0000000000167d18	mov	x19, x0
0000000000167d1c	mov	x0, x21
0000000000167d20	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000167d24	mov	x0, x19
0000000000167d28	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoAddRemoveItem::~UndoAddRemoveItem()`

- **符号原名**：`__ZN17UndoAddRemoveItemD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
0000000000167e2c	stp	x20, x19, [sp, #-0x20]!
0000000000167e30	stp	x29, x30, [sp, #0x10]
0000000000167e34	add	x29, sp, #0x10
0000000000167e38	mov	x19, x0
0000000000167e3c	adrp	x8, 1311 ; 0x686000
0000000000167e40	add	x8, x8, #0xf98
0000000000167e44	add	x8, x8, #0x10
0000000000167e48	str	x8, [x0]
0000000000167e4c	ldrb	w8, [x0, #0x40]
0000000000167e50	cbnz	w8, 0x167e68
0000000000167e54	ldr	x0, [x19, #0x38]
0000000000167e58	cbz	x0, 0x167e68
0000000000167e5c	ldr	x8, [x0]
0000000000167e60	ldr	x8, [x8, #0x8]
0000000000167e64	blr	x8
0000000000167e68	ldr	x0, [x19, #0x20]
0000000000167e6c	cbz	x0, 0x167e78
0000000000167e70	str	x0, [x19, #0x28]
0000000000167e74	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000167e78	mov	x0, x19
0000000000167e7c	ldp	x29, x30, [sp, #0x10]
0000000000167e80	ldp	x20, x19, [sp], #0x20
0000000000167e84	b	__ZN11UndoCommandD2Ev
```

### `UndoAddRemoveItem::~UndoAddRemoveItem()`

- **符号原名**：`__ZN17UndoAddRemoveItemD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000167c74	stp	x29, x30, [sp, #-0x10]!
0000000000167c78	mov	x29, sp
0000000000167c7c	bl	__ZN17UndoAddRemoveItemD2Ev
0000000000167c80	ldp	x29, x30, [sp], #0x10
0000000000167c84	b	0x5759a4 ; symbol stub for: __ZdlPv
```

