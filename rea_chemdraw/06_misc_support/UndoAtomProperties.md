# 类反汇编规范：`UndoAtomProperties`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoAtomProperties::UndoAtomProperties(CDAtom*)` | 10 | Medium |
| `UndoAtomProperties::UndoAtomProperties(CDAtom*)` | 10 | Medium |
| `UndoAtomProperties::Perform()` | 31 | Medium |
| `UndoAtomProperties::~UndoAtomProperties()` | 1 | Trivial/Inline |
| `UndoAtomProperties::~UndoAtomProperties()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoAtomProperties::Perform()`

- **符号原名**：`__ZN18UndoAtomProperties7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
0000000000018400	stp	x22, x21, [sp, #-0x30]!
0000000000018404	stp	x20, x19, [sp, #0x10]
0000000000018408	stp	x29, x30, [sp, #0x20]
000000000001840c	add	x29, sp, #0x20
0000000000018410	mov	x19, x0
0000000000018414	ldr	x20, [x0, #0x18]
0000000000018418	mov	w0, #0x78
000000000001841c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000018420	mov	x21, x0
0000000000018424	mov	w1, #0xd5
0000000000018428	mov	x2, x20
000000000001842c	bl	__ZN14UndoAtomValuesC2EiP6CDAtom
0000000000018430	adrp	x8, 1636 ; 0x67c000
0000000000018434	add	x8, x8, #0xa8
0000000000018438	str	x8, [x21]
000000000001843c	ldr	x8, [x20]
0000000000018440	ldr	x8, [x8, #0x1c8]
0000000000018444	mov	x0, x20
0000000000018448	mov	x1, x21
000000000001844c	mov	w2, #0x1
0000000000018450	blr	x8
0000000000018454	mov	x0, x19
0000000000018458	ldp	x29, x30, [sp, #0x20]
000000000001845c	ldp	x20, x19, [sp, #0x10]
0000000000018460	ldp	x22, x21, [sp], #0x30
0000000000018464	b	__ZN14UndoAtomValues7PerformEv
0000000000018468	mov	x19, x0
000000000001846c	mov	x0, x21
0000000000018470	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000018474	mov	x0, x19
0000000000018478	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoAtomProperties::UndoAtomProperties(CDAtom*)`

- **符号原名**：`__ZN18UndoAtomPropertiesC2EP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000000183b0	stp	x29, x30, [sp, #-0x10]!
00000000000183b4	mov	x29, sp
00000000000183b8	mov	x2, x1
00000000000183bc	mov	w1, #0xd5
00000000000183c0	bl	__ZN14UndoAtomValuesC2EiP6CDAtom
00000000000183c4	adrp	x8, 1636 ; 0x67c000
00000000000183c8	add	x8, x8, #0xa8
00000000000183cc	str	x8, [x0]
00000000000183d0	ldp	x29, x30, [sp], #0x10
00000000000183d4	ret
```

### `UndoAtomProperties::UndoAtomProperties(CDAtom*)`

- **符号原名**：`__ZN18UndoAtomPropertiesC1EP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000000183d8	stp	x29, x30, [sp, #-0x10]!
00000000000183dc	mov	x29, sp
00000000000183e0	mov	x2, x1
00000000000183e4	mov	w1, #0xd5
00000000000183e8	bl	__ZN14UndoAtomValuesC2EiP6CDAtom
00000000000183ec	adrp	x8, 1636 ; 0x67c000
00000000000183f0	add	x8, x8, #0xa8
00000000000183f4	str	x8, [x0]
00000000000183f8	ldp	x29, x30, [sp], #0x10
00000000000183fc	ret
```

### `UndoAtomProperties::~UndoAtomProperties()`

- **符号原名**：`__ZN18UndoAtomPropertiesD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000019094	stp	x29, x30, [sp, #-0x10]!
0000000000019098	mov	x29, sp
000000000001909c	bl	__ZN11UndoCommandD2Ev
00000000000190a0	ldp	x29, x30, [sp], #0x10
00000000000190a4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

