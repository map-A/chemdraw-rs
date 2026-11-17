# 类反汇编规范：`UndoRotateLaneLabel`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoRotateLaneLabel::UndoRotateLaneLabel(CDGEPPlate*)` | 17 | Medium |
| `UndoRotateLaneLabel::UndoRotateLaneLabel(CDGEPPlate*)` | 17 | Medium |
| `UndoRotateLaneLabel::Perform()` | 35 | Complex |
| `UndoRotateLaneLabel::~UndoRotateLaneLabel()` | 1 | Trivial/Inline |
| `UndoRotateLaneLabel::~UndoRotateLaneLabel()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoRotateLaneLabel::Perform()`

- **符号原名**：`__ZN19UndoRotateLaneLabel7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
00000000003c2be4	stp	x22, x21, [sp, #-0x30]!
00000000003c2be8	stp	x20, x19, [sp, #0x10]
00000000003c2bec	stp	x29, x30, [sp, #0x20]
00000000003c2bf0	add	x29, sp, #0x20
00000000003c2bf4	mov	x19, x0
00000000003c2bf8	mov	w0, #0x28
00000000003c2bfc	bl	0x5759bc ; symbol stub for: __Znwm
00000000003c2c00	mov	x20, x0
00000000003c2c04	ldr	x21, [x19, #0x18]
00000000003c2c08	ldr	x8, [x21, #0x70]
00000000003c2c0c	ldr	x1, [x8, #0x8]
00000000003c2c10	mov	w2, #0xdb
00000000003c2c14	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003c2c18	adrp	x8, 738 ; 0x6a4000
00000000003c2c1c	add	x8, x8, #0x270
00000000003c2c20	str	x8, [x20]
00000000003c2c24	str	x21, [x20, #0x18]
00000000003c2c28	ldr	w8, [x21, #0x1bc]
00000000003c2c2c	strh	w8, [x20, #0x20]
00000000003c2c30	mov	x0, x19
00000000003c2c34	mov	x1, x20
00000000003c2c38	mov	w2, #0x1
00000000003c2c3c	bl	__ZN11UndoCommand12UndoByObjectEPS_b
00000000003c2c40	ldr	x8, [x19, #0x18]
00000000003c2c44	ldrsh	w9, [x19, #0x20]
00000000003c2c48	str	w9, [x8, #0x1bc]
00000000003c2c4c	ldp	x29, x30, [sp, #0x20]
00000000003c2c50	ldp	x20, x19, [sp, #0x10]
00000000003c2c54	ldp	x22, x21, [sp], #0x30
00000000003c2c58	ret
00000000003c2c5c	mov	x19, x0
00000000003c2c60	mov	x0, x20
00000000003c2c64	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c2c68	mov	x0, x19
00000000003c2c6c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoRotateLaneLabel::UndoRotateLaneLabel(CDGEPPlate*)`

- **符号原名**：`__ZN19UndoRotateLaneLabelC2EP10CDGEPPlate`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000003c2b5c	stp	x20, x19, [sp, #-0x20]!
00000000003c2b60	stp	x29, x30, [sp, #0x10]
00000000003c2b64	add	x29, sp, #0x10
00000000003c2b68	mov	x19, x1
00000000003c2b6c	ldr	x8, [x1, #0x70]
00000000003c2b70	ldr	x1, [x8, #0x8]
00000000003c2b74	mov	w2, #0xdb
00000000003c2b78	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003c2b7c	adrp	x8, 738 ; 0x6a4000
00000000003c2b80	add	x8, x8, #0x270
00000000003c2b84	str	x8, [x0]
00000000003c2b88	str	x19, [x0, #0x18]
00000000003c2b8c	ldr	w8, [x19, #0x1bc]
00000000003c2b90	strh	w8, [x0, #0x20]
00000000003c2b94	ldp	x29, x30, [sp, #0x10]
00000000003c2b98	ldp	x20, x19, [sp], #0x20
00000000003c2b9c	ret
```

### `UndoRotateLaneLabel::UndoRotateLaneLabel(CDGEPPlate*)`

- **符号原名**：`__ZN19UndoRotateLaneLabelC1EP10CDGEPPlate`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000003c2ba0	stp	x20, x19, [sp, #-0x20]!
00000000003c2ba4	stp	x29, x30, [sp, #0x10]
00000000003c2ba8	add	x29, sp, #0x10
00000000003c2bac	mov	x19, x1
00000000003c2bb0	ldr	x8, [x1, #0x70]
00000000003c2bb4	ldr	x1, [x8, #0x8]
00000000003c2bb8	mov	w2, #0xdb
00000000003c2bbc	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003c2bc0	adrp	x8, 738 ; 0x6a4000
00000000003c2bc4	add	x8, x8, #0x270
00000000003c2bc8	str	x8, [x0]
00000000003c2bcc	str	x19, [x0, #0x18]
00000000003c2bd0	ldr	w8, [x19, #0x1bc]
00000000003c2bd4	strh	w8, [x0, #0x20]
00000000003c2bd8	ldp	x29, x30, [sp, #0x10]
00000000003c2bdc	ldp	x20, x19, [sp], #0x20
00000000003c2be0	ret
```

### `UndoRotateLaneLabel::~UndoRotateLaneLabel()`

- **符号原名**：`__ZN19UndoRotateLaneLabelD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003c2c74	stp	x29, x30, [sp, #-0x10]!
00000000003c2c78	mov	x29, sp
00000000003c2c7c	bl	__ZN11UndoCommandD2Ev
00000000003c2c80	ldp	x29, x30, [sp], #0x10
00000000003c2c84	b	0x5759a4 ; symbol stub for: __ZdlPv
```

