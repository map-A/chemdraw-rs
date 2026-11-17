# 类反汇编规范：`UndoTextJustTerMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoTextJustTerMac::UndoTextJustTerMac(CDText&, JustificationCode)` | 17 | Medium |
| `UndoTextJustTerMac::UndoTextJustTerMac(CDText&, JustificationCode)` | 17 | Medium |
| `UndoTextJustTerMac::Perform(Ter&)` | 6 | Medium |
| `UndoTextJustTerMac::~UndoTextJustTerMac()` | 1 | Trivial/Inline |
| `UndoTextJustTerMac::~UndoTextJustTerMac()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoTextJustTerMac::UndoTextJustTerMac(CDText&, JustificationCode)`

- **符号原名**：`__ZN18UndoTextJustTerMacC2ER6CDText17JustificationCode`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000349e3c	stp	x20, x19, [sp, #-0x20]!
0000000000349e40	stp	x29, x30, [sp, #0x10]
0000000000349e44	add	x29, sp, #0x10
0000000000349e48	mov	x19, x2
0000000000349e4c	mov	x20, x1
0000000000349e50	ldr	x8, [x1, #0x70]
0000000000349e54	ldr	x1, [x8, #0x8]
0000000000349e58	mov	w2, #0xdd
0000000000349e5c	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000349e60	str	x20, [x0, #0x18]
0000000000349e64	adrp	x8, 854 ; 0x69f000
0000000000349e68	add	x8, x8, #0x3d0
0000000000349e6c	str	x8, [x0]
0000000000349e70	str	w19, [x0, #0x20]
0000000000349e74	ldp	x29, x30, [sp, #0x10]
0000000000349e78	ldp	x20, x19, [sp], #0x20
0000000000349e7c	ret
```

### `UndoTextJustTerMac::UndoTextJustTerMac(CDText&, JustificationCode)`

- **符号原名**：`__ZN18UndoTextJustTerMacC1ER6CDText17JustificationCode`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000349e80	stp	x20, x19, [sp, #-0x20]!
0000000000349e84	stp	x29, x30, [sp, #0x10]
0000000000349e88	add	x29, sp, #0x10
0000000000349e8c	mov	x19, x2
0000000000349e90	mov	x20, x1
0000000000349e94	ldr	x8, [x1, #0x70]
0000000000349e98	ldr	x1, [x8, #0x8]
0000000000349e9c	mov	w2, #0xdd
0000000000349ea0	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000349ea4	str	x20, [x0, #0x18]
0000000000349ea8	adrp	x8, 854 ; 0x69f000
0000000000349eac	add	x8, x8, #0x3d0
0000000000349eb0	str	x8, [x0]
0000000000349eb4	str	w19, [x0, #0x20]
0000000000349eb8	ldp	x29, x30, [sp, #0x10]
0000000000349ebc	ldp	x20, x19, [sp], #0x20
0000000000349ec0	ret
```

### `UndoTextJustTerMac::Perform(Ter&)`

- **符号原名**：`__ZN18UndoTextJustTerMac7PerformER3Ter`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
0000000000349ec4	mov	x8, x1
0000000000349ec8	ldr	w1, [x0, #0x20]
0000000000349ecc	ldr	x9, [x8]
0000000000349ed0	ldr	x2, [x9, #0x130]
0000000000349ed4	mov	x0, x8
0000000000349ed8	br	x2
```

### `UndoTextJustTerMac::~UndoTextJustTerMac()`

- **符号原名**：`__ZN18UndoTextJustTerMacD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000034ca24	stp	x29, x30, [sp, #-0x10]!
000000000034ca28	mov	x29, sp
000000000034ca2c	bl	__ZN11UndoCommandD2Ev
000000000034ca30	ldp	x29, x30, [sp], #0x10
000000000034ca34	b	0x5759a4 ; symbol stub for: __ZdlPv
```

