# 类反汇编规范：`UndoRotateText`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoRotateText::UndoRotateText(CDText*)` | 17 | Medium |
| `UndoRotateText::UndoRotateText(CDText*)` | 17 | Medium |
| `UndoRotateText::Perform()` | 37 | Complex |
| `UndoRotateText::~UndoRotateText()` | 1 | Trivial/Inline |
| `UndoRotateText::~UndoRotateText()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoRotateText::Perform()`

- **符号原名**：`__ZN14UndoRotateText7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
000000000027a58c	stp	x22, x21, [sp, #-0x30]!
000000000027a590	stp	x20, x19, [sp, #0x10]
000000000027a594	stp	x29, x30, [sp, #0x20]
000000000027a598	add	x29, sp, #0x20
000000000027a59c	mov	x19, x0
000000000027a5a0	mov	w0, #0x28
000000000027a5a4	bl	0x5759bc ; symbol stub for: __Znwm
000000000027a5a8	mov	x20, x0
000000000027a5ac	ldr	x21, [x19, #0x18]
000000000027a5b0	ldr	x8, [x21, #0x70]
000000000027a5b4	ldr	x1, [x8, #0x8]
000000000027a5b8	mov	w2, #0xdb
000000000027a5bc	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000027a5c0	adrp	x8, 1052 ; 0x696000
000000000027a5c4	add	x8, x8, #0xff8
000000000027a5c8	str	x8, [x20]
000000000027a5cc	str	x21, [x20, #0x18]
000000000027a5d0	ldrh	w8, [x21, #0x198]
000000000027a5d4	strh	w8, [x20, #0x20]
000000000027a5d8	mov	x0, x19
000000000027a5dc	mov	x1, x20
000000000027a5e0	mov	w2, #0x1
000000000027a5e4	bl	__ZN11UndoCommand12UndoByObjectEPS_b
000000000027a5e8	ldr	x0, [x19, #0x18]
000000000027a5ec	ldrh	w8, [x19, #0x20]
000000000027a5f0	strh	w8, [x0, #0x198]
000000000027a5f4	ldr	x8, [x0]
000000000027a5f8	ldr	x1, [x8, #0xb0]
000000000027a5fc	ldp	x29, x30, [sp, #0x20]
000000000027a600	ldp	x20, x19, [sp, #0x10]
000000000027a604	ldp	x22, x21, [sp], #0x30
000000000027a608	br	x1
000000000027a60c	mov	x19, x0
000000000027a610	mov	x0, x20
000000000027a614	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027a618	mov	x0, x19
000000000027a61c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoRotateText::UndoRotateText(CDText*)`

- **符号原名**：`__ZN14UndoRotateTextC2EP6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000027a504	stp	x20, x19, [sp, #-0x20]!
000000000027a508	stp	x29, x30, [sp, #0x10]
000000000027a50c	add	x29, sp, #0x10
000000000027a510	mov	x19, x1
000000000027a514	ldr	x8, [x1, #0x70]
000000000027a518	ldr	x1, [x8, #0x8]
000000000027a51c	mov	w2, #0xdb
000000000027a520	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000027a524	adrp	x8, 1052 ; 0x696000
000000000027a528	add	x8, x8, #0xff8
000000000027a52c	str	x8, [x0]
000000000027a530	str	x19, [x0, #0x18]
000000000027a534	ldrh	w8, [x19, #0x198]
000000000027a538	strh	w8, [x0, #0x20]
000000000027a53c	ldp	x29, x30, [sp, #0x10]
000000000027a540	ldp	x20, x19, [sp], #0x20
000000000027a544	ret
```

### `UndoRotateText::UndoRotateText(CDText*)`

- **符号原名**：`__ZN14UndoRotateTextC1EP6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000027a548	stp	x20, x19, [sp, #-0x20]!
000000000027a54c	stp	x29, x30, [sp, #0x10]
000000000027a550	add	x29, sp, #0x10
000000000027a554	mov	x19, x1
000000000027a558	ldr	x8, [x1, #0x70]
000000000027a55c	ldr	x1, [x8, #0x8]
000000000027a560	mov	w2, #0xdb
000000000027a564	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000027a568	adrp	x8, 1052 ; 0x696000
000000000027a56c	add	x8, x8, #0xff8
000000000027a570	str	x8, [x0]
000000000027a574	str	x19, [x0, #0x18]
000000000027a578	ldrh	w8, [x19, #0x198]
000000000027a57c	strh	w8, [x0, #0x20]
000000000027a580	ldp	x29, x30, [sp, #0x10]
000000000027a584	ldp	x20, x19, [sp], #0x20
000000000027a588	ret
```

### `UndoRotateText::~UndoRotateText()`

- **符号原名**：`__ZN14UndoRotateTextD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000027be8c	stp	x29, x30, [sp, #-0x10]!
000000000027be90	mov	x29, sp
000000000027be94	bl	__ZN11UndoCommandD2Ev
000000000027be98	ldp	x29, x30, [sp], #0x10
000000000027be9c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

