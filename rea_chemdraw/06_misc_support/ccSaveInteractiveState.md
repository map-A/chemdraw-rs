# 类反汇编规范：`ccSaveInteractiveState`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccSaveInteractiveState::ccSaveInteractiveState()` | 7 | Medium |
| `ccSaveInteractiveState::ccSaveInteractiveState()` | 7 | Medium |
| `ccSaveInteractiveState::ccSaveInteractiveState(unsigned int)` | 8 | Medium |
| `ccSaveInteractiveState::ccSaveInteractiveState(unsigned int)` | 8 | Medium |
| `ccSaveInteractiveState::~ccSaveInteractiveState()` | 5 | Medium |
| `ccSaveInteractiveState::Release()` | 5 | Medium |
| `ccSaveInteractiveState::~ccSaveInteractiveState()` | 5 | Medium |
| `ccSaveInteractiveState::GoNonInteractive()` | 6 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccSaveInteractiveState::ccSaveInteractiveState(unsigned int)`

- **符号原名**：`__ZN22ccSaveInteractiveStateC2Ej`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000007046c0	adrp	x8, 741 ; 0x9e9000
00000000007046c4	ldr	x8, [x8, #0x420]
00000000007046c8	ldr	w9, [x8, #0x8]
00000000007046cc	cmp	w9, #0x0
00000000007046d0	cset	w9, ne
00000000007046d4	str	w9, [x0]
00000000007046d8	str	w1, [x8, #0x8]
00000000007046dc	ret
```

### `ccSaveInteractiveState::ccSaveInteractiveState(unsigned int)`

- **符号原名**：`__ZN22ccSaveInteractiveStateC1Ej`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000007046e0	adrp	x8, 741 ; 0x9e9000
00000000007046e4	ldr	x8, [x8, #0x420]
00000000007046e8	ldr	w9, [x8, #0x8]
00000000007046ec	cmp	w9, #0x0
00000000007046f0	cset	w9, ne
00000000007046f4	str	w9, [x0]
00000000007046f8	str	w1, [x8, #0x8]
00000000007046fc	ret
```

### `ccSaveInteractiveState::ccSaveInteractiveState()`

- **符号原名**：`__ZN22ccSaveInteractiveStateC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000704688	adrp	x8, 741 ; 0x9e9000
000000000070468c	ldr	x8, [x8, #0x420]
0000000000704690	ldr	w8, [x8, #0x8]
0000000000704694	cmp	w8, #0x0
0000000000704698	cset	w8, ne
000000000070469c	str	w8, [x0]
00000000007046a0	ret
```

### `ccSaveInteractiveState::ccSaveInteractiveState()`

- **符号原名**：`__ZN22ccSaveInteractiveStateC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
00000000007046a4	adrp	x8, 741 ; 0x9e9000
00000000007046a8	ldr	x8, [x8, #0x420]
00000000007046ac	ldr	w8, [x8, #0x8]
00000000007046b0	cmp	w8, #0x0
00000000007046b4	cset	w8, ne
00000000007046b8	str	w8, [x0]
00000000007046bc	ret
```

### `ccSaveInteractiveState::GoNonInteractive()`

- **符号原名**：`__ZN22ccSaveInteractiveState16GoNonInteractiveEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
000000000070473c	adrp	x8, 741 ; 0x9e9000
0000000000704740	ldr	x8, [x8, #0x420]
0000000000704744	ldr	w9, [x8, #0x8]
0000000000704748	add	w9, w9, #0x1
000000000070474c	str	w9, [x8, #0x8]
0000000000704750	ret
```

### `ccSaveInteractiveState::~ccSaveInteractiveState()`

- **符号原名**：`__ZN22ccSaveInteractiveStateD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000704700	adrp	x8, 741 ; 0x9e9000
0000000000704704	ldr	x8, [x8, #0x420]
0000000000704708	ldr	w9, [x0]
000000000070470c	str	w9, [x8, #0x8]
0000000000704710	ret
```

### `ccSaveInteractiveState::Release()`

- **符号原名**：`__ZN22ccSaveInteractiveState7ReleaseEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000704714	adrp	x8, 741 ; 0x9e9000
0000000000704718	ldr	x8, [x8, #0x420]
000000000070471c	ldr	w9, [x0]
0000000000704720	str	w9, [x8, #0x8]
0000000000704724	ret
```

### `ccSaveInteractiveState::~ccSaveInteractiveState()`

- **符号原名**：`__ZN22ccSaveInteractiveStateD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000704728	adrp	x8, 741 ; 0x9e9000
000000000070472c	ldr	x8, [x8, #0x420]
0000000000704730	ldr	w9, [x0]
0000000000704734	str	w9, [x8, #0x8]
0000000000704738	ret
```

