# 类反汇编规范：`CDBasis`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDBasis::GetParentObj()` | 2 | Trivial/Inline |
| `CDBasis::SetParentObj(CDObject*)` | 2 | Trivial/Inline |
| `CDBasis::CanAddBasisObject(CDObject const*)` | 3 | Trivial/Inline |
| `CDBasis::MinBasisObjects() const` | 2 | Trivial/Inline |
| `CDBasis::DeleteIfBasisTooSmall()` | 66 | Complex |
| `CDBasis::UndoAction(UndoCommand*)` | 20 | Medium |
| `CDBasis::SetUndo()` | 21 | Medium |
| `CDBasis::~CDBasis()` | 1 | Trivial/Inline |
| `CDBasis::~CDBasis()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDBasis::DeleteIfBasisTooSmall()`

- **符号原名**：`__ZN7CDBasis21DeleteIfBasisTooSmallEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
000000000020fc54	stp	x22, x21, [sp, #-0x30]!
000000000020fc58	stp	x20, x19, [sp, #0x10]
000000000020fc5c	stp	x29, x30, [sp, #0x20]
000000000020fc60	add	x29, sp, #0x20
000000000020fc64	mov	x19, x0
000000000020fc68	ldr	x8, [x0]
000000000020fc6c	ldr	x8, [x8, #0x38]
000000000020fc70	blr	x8
000000000020fc74	mov	x20, x0
000000000020fc78	ldr	x8, [x19]
000000000020fc7c	ldr	x8, [x8, #0x10]
000000000020fc80	mov	x0, x19
000000000020fc84	blr	x8
000000000020fc88	cmp	w20, w0
000000000020fc8c	b.ge	0x20fd00
000000000020fc90	ldr	x20, [x19, #0x8]
000000000020fc94	adrp	x1, 1156 ; 0x693000
000000000020fc98	add	x1, x1, #0x818
000000000020fc9c	adrp	x2, 1138 ; 0x681000
000000000020fca0	add	x2, x2, #0xf18
000000000020fca4	mov	x0, x20
000000000020fca8	mov	x3, #0x0
000000000020fcac	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000020fcb0	cbz	x0, 0x20fd14
000000000020fcb4	mov	x21, x0
000000000020fcb8	bl	__ZNK6CDText19GetChemicalPropertyEv
000000000020fcbc	cbz	x0, 0x20fd10
000000000020fcc0	mov	x0, x21
000000000020fcc4	bl	__ZNK6CDText19GetChemicalPropertyEv
000000000020fcc8	cbz	x0, 0x20fcf0
000000000020fccc	mov	x20, x0
000000000020fcd0	ldrb	w8, [x0, #0xa0]
000000000020fcd4	cbnz	w8, 0x20fcf0
000000000020fcd8	mov	x0, x20
000000000020fcdc	bl	__ZNK18CDChemicalProperty13IsMDLPropertyEv
000000000020fce0	tbnz	w0, #0x0, 0x20fcf0
000000000020fce4	mov	x0, x20
000000000020fce8	bl	__ZNK18CDChemicalProperty14IsAttachedDataEv
000000000020fcec	tbz	w0, #0x0, 0x20fd30
000000000020fcf0	ldr	x0, [x19, #0x8]
000000000020fcf4	ldr	x8, [x0]
000000000020fcf8	ldr	x1, [x8, #0x270]
000000000020fcfc	b	0x20fd20
000000000020fd00	ldp	x29, x30, [sp, #0x20]
000000000020fd04	ldp	x20, x19, [sp, #0x10]
000000000020fd08	ldp	x22, x21, [sp], #0x30
000000000020fd0c	ret
000000000020fd10	ldr	x20, [x19, #0x8]
000000000020fd14	ldr	x8, [x20]
000000000020fd18	ldr	x1, [x8, #0x270]
000000000020fd1c	mov	x0, x20
000000000020fd20	ldp	x29, x30, [sp, #0x20]
000000000020fd24	ldp	x20, x19, [sp, #0x10]
000000000020fd28	ldp	x22, x21, [sp], #0x30
000000000020fd2c	br	x1
000000000020fd30	ldr	x0, [x20, #0xe0]
000000000020fd34	mov	w1, #0x1
000000000020fd38	bl	__ZN8CDObject10SetDeletedEb
000000000020fd3c	mov	x0, x20
000000000020fd40	bl	__ZN18CDChemicalProperty6DeleteEv
000000000020fd44	ldr	x0, [x20, #0xe0]
000000000020fd48	mov	w1, #0x0
000000000020fd4c	ldp	x29, x30, [sp, #0x20]
000000000020fd50	ldp	x20, x19, [sp, #0x10]
000000000020fd54	ldp	x22, x21, [sp], #0x30
000000000020fd58	b	__ZN8CDObject10SetDeletedEb
```

### `CDBasis::SetUndo()`

- **符号原名**：`__ZN7CDBasis7SetUndoEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000020ff50	stp	x20, x19, [sp, #-0x20]!
000000000020ff54	stp	x29, x30, [sp, #0x10]
000000000020ff58	add	x29, sp, #0x10
000000000020ff5c	mov	x19, x0
000000000020ff60	ldr	x0, [x0, #0x8]
000000000020ff64	bl	__ZNK8CDObject14IsUndoDisabledEv
000000000020ff68	tbz	w0, #0x0, 0x20ff78
000000000020ff6c	ldp	x29, x30, [sp, #0x10]
000000000020ff70	ldp	x20, x19, [sp], #0x20
000000000020ff74	ret
000000000020ff78	ldr	x8, [x19]
000000000020ff7c	ldr	x8, [x8, #0x68]
000000000020ff80	mov	x0, x19
000000000020ff84	blr	x8
000000000020ff88	mov	x1, x0
000000000020ff8c	ldr	x8, [x19]
000000000020ff90	ldr	x2, [x8, #0x30]
000000000020ff94	mov	x0, x19
000000000020ff98	ldp	x29, x30, [sp, #0x10]
000000000020ff9c	ldp	x20, x19, [sp], #0x20
000000000020ffa0	br	x2
```

### `CDBasis::UndoAction(UndoCommand*)`

- **符号原名**：`__ZN7CDBasis10UndoActionEP11UndoCommand`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
000000000020fe40	stp	x20, x19, [sp, #-0x20]!
000000000020fe44	stp	x29, x30, [sp, #0x10]
000000000020fe48	add	x29, sp, #0x10
000000000020fe4c	mov	x20, x0
000000000020fe50	ldr	x0, [x0, #0x8]
000000000020fe54	cbz	x0, 0x20fe64
000000000020fe58	mov	x19, x1
000000000020fe5c	bl	__ZNK8CDObject14IsUndoDisabledEv
000000000020fe60	tbz	w0, #0x0, 0x20fe70
000000000020fe64	ldp	x29, x30, [sp, #0x10]
000000000020fe68	ldp	x20, x19, [sp], #0x20
000000000020fe6c	ret
000000000020fe70	ldr	x0, [x20, #0x8]
000000000020fe74	ldr	x8, [x0]
000000000020fe78	ldr	x3, [x8, #0x1c8]
000000000020fe7c	mov	x1, x19
000000000020fe80	mov	w2, #0x1
000000000020fe84	ldp	x29, x30, [sp, #0x10]
000000000020fe88	ldp	x20, x19, [sp], #0x20
000000000020fe8c	br	x3
```

