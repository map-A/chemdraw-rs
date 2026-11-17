# 类反汇编规范：`UndoCreateObject`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoCreateObject::UndoCreateObject(CDObject*)` | 46 | Complex |
| `UndoCreateObject::UndoCreateObject(CDObject*)` | 1 | Trivial/Inline |
| `UndoCreateObject::Perform()` | 27 | Medium |
| `UndoCreateObject::~UndoCreateObject()` | 1 | Trivial/Inline |
| `UndoCreateObject::~UndoCreateObject()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoCreateObject::UndoCreateObject(CDObject*)`

- **符号原名**：`__ZN16UndoCreateObjectC2EP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
000000000046ec68	stp	x22, x21, [sp, #-0x30]!
000000000046ec6c	stp	x20, x19, [sp, #0x10]
000000000046ec70	stp	x29, x30, [sp, #0x20]
000000000046ec74	add	x29, sp, #0x20
000000000046ec78	mov	x19, x1
000000000046ec7c	mov	x20, x0
000000000046ec80	ldr	x8, [x1, #0x70]
000000000046ec84	ldr	x21, [x8, #0x8]
000000000046ec88	adrp	x22, 549 ; 0x693000
000000000046ec8c	add	x22, x22, #0x818
000000000046ec90	adrp	x2, 531 ; 0x681000
000000000046ec94	add	x2, x2, #0xf18
000000000046ec98	mov	x0, x1
000000000046ec9c	mov	x1, x22
000000000046eca0	mov	x3, #0x0
000000000046eca4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000046eca8	cmp	x0, #0x0
000000000046ecac	mov	w8, #0xd2
000000000046ecb0	mov	w9, #0xca
000000000046ecb4	csel	w2, w9, w8, eq
000000000046ecb8	mov	x0, x20
000000000046ecbc	mov	x1, x21
000000000046ecc0	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000046ecc4	adrp	x8, 571 ; 0x6a9000
000000000046ecc8	add	x8, x8, #0xa8
000000000046eccc	str	x8, [x20]
000000000046ecd0	str	x19, [x20, #0x18]
000000000046ecd4	adrp	x2, 551 ; 0x695000
000000000046ecd8	add	x2, x2, #0xa68
000000000046ecdc	mov	x0, x19
000000000046ece0	mov	x1, x22
000000000046ece4	mov	x3, #0x0
000000000046ece8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000046ecec	str	x0, [x20, #0x20]
000000000046ecf0	adrp	x2, 554 ; 0x698000
000000000046ecf4	add	x2, x2, #0x948
000000000046ecf8	mov	x0, x19
000000000046ecfc	mov	x1, x22
000000000046ed00	mov	x3, #0x0
000000000046ed04	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000046ed08	str	x0, [x20, #0x28]
000000000046ed0c	mov	x0, x20
000000000046ed10	ldp	x29, x30, [sp, #0x20]
000000000046ed14	ldp	x20, x19, [sp, #0x10]
000000000046ed18	ldp	x22, x21, [sp], #0x30
000000000046ed1c	ret
```

### `UndoCreateObject::Perform()`

- **符号原名**：`__ZN16UndoCreateObject7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
000000000046ed24	stp	x20, x19, [sp, #-0x20]!
000000000046ed28	stp	x29, x30, [sp, #0x10]
000000000046ed2c	add	x29, sp, #0x10
000000000046ed30	ldr	x8, [x0, #0x18]
000000000046ed34	ldrb	w8, [x8, #0x38]
000000000046ed38	cbnz	w8, 0x46ed84
000000000046ed3c	mov	x19, x0
000000000046ed40	ldr	x8, [x0, #0x28]
000000000046ed44	cbz	x8, 0x46ed70
000000000046ed48	bl	__ZN13HotkeyHandler16InvertChainAngleEv
000000000046ed4c	ldr	x0, [x19, #0x28]
000000000046ed50	bl	__ZNK6CDBond14IsHydrogenBondEv
000000000046ed54	cbz	w0, 0x46ed70
000000000046ed58	ldr	x1, [x19, #0x28]
000000000046ed5c	ldr	x0, [x1, #0xf0]
000000000046ed60	bl	__ZN6CDAtom18RemoveHydrogenBondER6CDBond
000000000046ed64	ldr	x1, [x19, #0x28]
000000000046ed68	ldr	x0, [x1, #0xf8]
000000000046ed6c	bl	__ZN6CDAtom18RemoveHydrogenBondER6CDBond
000000000046ed70	ldr	x0, [x19, #0x18]
000000000046ed74	ldr	x8, [x0]
000000000046ed78	ldr	x8, [x8, #0x270]
000000000046ed7c	blr	x8
000000000046ed80	str	xzr, [x19, #0x18]
000000000046ed84	ldp	x29, x30, [sp, #0x10]
000000000046ed88	ldp	x20, x19, [sp], #0x20
000000000046ed8c	ret
```

### `UndoCreateObject::~UndoCreateObject()`

- **符号原名**：`__ZN16UndoCreateObjectD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000046f414	stp	x29, x30, [sp, #-0x10]!
000000000046f418	mov	x29, sp
000000000046f41c	bl	__ZN11UndoCommandD2Ev
000000000046f420	ldp	x29, x30, [sp], #0x10
000000000046f424	b	0x5759a4 ; symbol stub for: __ZdlPv
```

