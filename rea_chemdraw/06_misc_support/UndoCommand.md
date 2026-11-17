# 类反汇编规范：`UndoCommand`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoCommand::GetMovedObject() const` | 2 | Trivial/Inline |
| `UndoCommand::~UndoCommand()` | 1 | Trivial/Inline |
| `UndoCommand::UndoCommand(DocumentMac*, int)` | 6 | Medium |
| `UndoCommand::UndoCommand(DocumentBase*, int)` | 6 | Medium |
| `UndoCommand::~UndoCommand()` | 1 | Trivial/Inline |
| `UndoCommand::~UndoCommand()` | 1 | Trivial/Inline |
| `UndoCommand::UndoByObject(UndoCommand*, bool)` | 18 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoCommand::UndoByObject(UndoCommand*, bool)`

- **符号原名**：`__ZN11UndoCommand12UndoByObjectEPS_b`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000020a1fc	stp	x20, x19, [sp, #-0x20]!
000000000020a200	stp	x29, x30, [sp, #0x10]
000000000020a204	add	x29, sp, #0x10
000000000020a208	mov	x19, x2
000000000020a20c	mov	x20, x1
000000000020a210	ldr	x0, [x0, #0x10]
000000000020a214	cbz	x0, 0x20a230
000000000020a218	adrp	x1, 1178 ; 0x6a4000
000000000020a21c	add	x1, x1, #0x700
000000000020a220	adrp	x2, 1169 ; 0x69b000
000000000020a224	add	x2, x2, #0x4d8
000000000020a228	mov	x3, #0x0
000000000020a22c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000020a230	mov	x1, x20
000000000020a234	mov	x2, x19
000000000020a238	ldp	x29, x30, [sp, #0x10]
000000000020a23c	ldp	x20, x19, [sp], #0x20
000000000020a240	b	__ZN12DocumentBase12UndoByObjectEP11UndoCommandb
```

### `UndoCommand::UndoCommand(DocumentMac*, int)`

- **符号原名**：`__ZN11UndoCommandC2EP11DocumentMaci`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
0000000000209788	adrp	x8, 1162 ; 0x693000
000000000020978c	add	x8, x8, #0xd58
0000000000209790	str	x8, [x0]
0000000000209794	str	w2, [x0, #0x8]
0000000000209798	str	x1, [x0, #0x10]
000000000020979c	ret
```

### `UndoCommand::UndoCommand(DocumentBase*, int)`

- **符号原名**：`__ZN11UndoCommandC2EP12DocumentBasei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000020a1dc	adrp	x8, 1161 ; 0x693000
000000000020a1e0	add	x8, x8, #0xd58
000000000020a1e4	str	x8, [x0]
000000000020a1e8	str	w2, [x0, #0x8]
000000000020a1ec	str	x1, [x0, #0x10]
000000000020a1f0	ret
```

