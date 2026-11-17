# 类反汇编规范：`SNTrivialName`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNTrivialName::~SNTrivialName()` | 10 | Medium |
| `SNTrivialName::~SNTrivialName()` | 11 | Medium |
| `SNTrivialName::SNTrivialName(SNTrivialNameSpec const&, SNQueryMatch const&)` | 24 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNTrivialName::SNTrivialName(SNTrivialNameSpec const&, SNQueryMatch const&)`

- **符号原名**：`__ZN13SNTrivialNameC2ERK17SNTrivialNameSpecRK12SNQueryMatch`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
0000000000326ff4	stp	x20, x19, [sp, #-0x20]!
0000000000326ff8	stp	x29, x30, [sp, #0x10]
0000000000326ffc	add	x29, sp, #0x10
0000000000327000	mov	x20, x2
0000000000327004	mov	x19, x0
0000000000327008	bl	__ZN17SNTrivialNameSpecC2ERKS_
000000000032700c	add	x0, x0, #0x6d8
0000000000327010	mov	x1, x20
0000000000327014	bl	__ZN12SNQueryMatchC2ERKS_
0000000000327018	adrp	x8, 1691 ; 0x9c2000
000000000032701c	add	x8, x8, #0x788
0000000000327020	add	x9, x8, #0x10
0000000000327024	str	x9, [x19]
0000000000327028	add	x8, x8, #0x30
000000000032702c	str	x8, [x19, #0x6d8]
0000000000327030	mov	x0, x19
0000000000327034	ldp	x29, x30, [sp, #0x10]
0000000000327038	ldp	x20, x19, [sp], #0x20
000000000032703c	ret
0000000000327040	mov	x20, x0
0000000000327044	mov	x0, x19
0000000000327048	bl	__ZN17SNTrivialNameSpecD2Ev
000000000032704c	mov	x0, x20
0000000000327050	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNTrivialName::~SNTrivialName()`

- **符号原名**：`__ZN13SNTrivialNameD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000001cfd10	stp	x20, x19, [sp, #-0x20]!
00000000001cfd14	stp	x29, x30, [sp, #0x10]
00000000001cfd18	add	x29, sp, #0x10
00000000001cfd1c	mov	x19, x0
00000000001cfd20	add	x0, x0, #0x6d8
00000000001cfd24	bl	__ZN12SNQueryMatchD2Ev
00000000001cfd28	mov	x0, x19
00000000001cfd2c	bl	__ZN17SNTrivialNameSpecD2Ev
00000000001cfd30	ldp	x29, x30, [sp, #0x10]
00000000001cfd34	ldp	x20, x19, [sp], #0x20
00000000001cfd38	b	0x889280 ; symbol stub for: __ZdlPv
```

### `SNTrivialName::~SNTrivialName()`

- **符号原名**：`__ZN13SNTrivialNameD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000001cfce8	stp	x20, x19, [sp, #-0x20]!
00000000001cfcec	stp	x29, x30, [sp, #0x10]
00000000001cfcf0	add	x29, sp, #0x10
00000000001cfcf4	mov	x19, x0
00000000001cfcf8	add	x0, x0, #0x6d8
00000000001cfcfc	bl	__ZN12SNQueryMatchD2Ev
00000000001cfd00	mov	x0, x19
00000000001cfd04	ldp	x29, x30, [sp, #0x10]
00000000001cfd08	ldp	x20, x19, [sp], #0x20
00000000001cfd0c	b	__ZN17SNTrivialNameSpecD2Ev
```

