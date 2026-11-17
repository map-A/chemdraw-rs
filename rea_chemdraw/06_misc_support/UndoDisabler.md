# 类反汇编规范：`UndoDisabler`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDisabler::UndoDisabler(DocumentBase*)` | 8 | Medium |
| `UndoDisabler::UndoDisabler(DocumentBase*)` | 8 | Medium |
| `UndoDisabler::UndoDisabler(CDObject const*)` | 10 | Medium |
| `UndoDisabler::UndoDisabler(CDObject const*)` | 10 | Medium |
| `UndoDisabler::~UndoDisabler()` | 9 | Medium |
| `UndoDisabler::EnableUndo()` | 9 | Medium |
| `UndoDisabler::~UndoDisabler()` | 9 | Medium |
| `UndoDisabler::DisableUndo()` | 11 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDisabler::DisableUndo()`

- **符号原名**：`__ZN12UndoDisabler11DisableUndoEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
0000000000209148	ldr	x8, [x0]
000000000020914c	cbz	x8, 0x209158
0000000000209150	ldrb	w9, [x0, #0x8]
0000000000209154	cbz	w9, 0x20915c
0000000000209158	ret
000000000020915c	ldr	w9, [x8, #0x274]
0000000000209160	add	w9, w9, #0x1
0000000000209164	str	w9, [x8, #0x274]
0000000000209168	mov	w8, #0x1
000000000020916c	strb	w8, [x0, #0x8]
0000000000209170	ret
```

### `UndoDisabler::UndoDisabler(CDObject const*)`

- **符号原名**：`__ZN12UndoDisablerC2EPK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
000000000020908c	ldr	x8, [x1, #0x70]
0000000000209090	ldr	x8, [x8, #0x8]
0000000000209094	str	x8, [x0]
0000000000209098	mov	w9, #0x1
000000000020909c	strb	w9, [x0, #0x8]
00000000002090a0	cbz	x8, 0x2090b0
00000000002090a4	ldr	w9, [x8, #0x274]
00000000002090a8	add	w9, w9, #0x1
00000000002090ac	str	w9, [x8, #0x274]
00000000002090b0	ret
```

### `UndoDisabler::UndoDisabler(CDObject const*)`

- **符号原名**：`__ZN12UndoDisablerC1EPK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000002090b4	ldr	x8, [x1, #0x70]
00000000002090b8	ldr	x8, [x8, #0x8]
00000000002090bc	str	x8, [x0]
00000000002090c0	mov	w9, #0x1
00000000002090c4	strb	w9, [x0, #0x8]
00000000002090c8	cbz	x8, 0x2090d8
00000000002090cc	ldr	w9, [x8, #0x274]
00000000002090d0	add	w9, w9, #0x1
00000000002090d4	str	w9, [x8, #0x274]
00000000002090d8	ret
```

### `UndoDisabler::~UndoDisabler()`

- **符号原名**：`__ZN12UndoDisablerD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000002090dc	ldr	x8, [x0]
00000000002090e0	cbz	x8, 0x2090fc
00000000002090e4	ldrb	w9, [x0, #0x8]
00000000002090e8	cbz	w9, 0x2090fc
00000000002090ec	ldr	w9, [x8, #0x274]
00000000002090f0	sub	w9, w9, #0x1
00000000002090f4	str	w9, [x8, #0x274]
00000000002090f8	strb	wzr, [x0, #0x8]
00000000002090fc	ret
```

### `UndoDisabler::EnableUndo()`

- **符号原名**：`__ZN12UndoDisabler10EnableUndoEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
0000000000209100	ldr	x8, [x0]
0000000000209104	cbz	x8, 0x209120
0000000000209108	ldrb	w9, [x0, #0x8]
000000000020910c	cbz	w9, 0x209120
0000000000209110	ldr	w9, [x8, #0x274]
0000000000209114	sub	w9, w9, #0x1
0000000000209118	str	w9, [x8, #0x274]
000000000020911c	strb	wzr, [x0, #0x8]
0000000000209120	ret
```

### `UndoDisabler::~UndoDisabler()`

- **符号原名**：`__ZN12UndoDisablerD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
0000000000209124	ldr	x8, [x0]
0000000000209128	cbz	x8, 0x209144
000000000020912c	ldrb	w9, [x0, #0x8]
0000000000209130	cbz	w9, 0x209144
0000000000209134	ldr	w9, [x8, #0x274]
0000000000209138	sub	w9, w9, #0x1
000000000020913c	str	w9, [x8, #0x274]
0000000000209140	strb	wzr, [x0, #0x8]
0000000000209144	ret
```

### `UndoDisabler::UndoDisabler(DocumentBase*)`

- **符号原名**：`__ZN12UndoDisablerC2EP12DocumentBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
000000000020904c	str	x1, [x0]
0000000000209050	mov	w8, #0x1
0000000000209054	strb	w8, [x0, #0x8]
0000000000209058	cbz	x1, 0x209068
000000000020905c	ldr	w8, [x1, #0x274]
0000000000209060	add	w8, w8, #0x1
0000000000209064	str	w8, [x1, #0x274]
0000000000209068	ret
```

### `UndoDisabler::UndoDisabler(DocumentBase*)`

- **符号原名**：`__ZN12UndoDisablerC1EP12DocumentBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
000000000020906c	str	x1, [x0]
0000000000209070	mov	w8, #0x1
0000000000209074	strb	w8, [x0, #0x8]
0000000000209078	cbz	x1, 0x209088
000000000020907c	ldr	w8, [x1, #0x274]
0000000000209080	add	w8, w8, #0x1
0000000000209084	str	w8, [x1, #0x274]
0000000000209088	ret
```

