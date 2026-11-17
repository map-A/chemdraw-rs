# 类反汇编规范：`MDLConnTabRGroupLogic`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLConnTabRGroupLogic::MDLConnTabRGroupLogic()` | 5 | Medium |
| `MDLConnTabRGroupLogic::MDLConnTabRGroupLogic()` | 5 | Medium |
| `MDLConnTabRGroupLogic::IsDefault() const` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLConnTabRGroupLogic::IsDefault() const`

- **符号原名**：`__ZNK21MDLConnTabRGroupLogic9IsDefaultEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000059bbd4	ldr	w8, [x0, #0x4]
000000000059bbd8	cbnz	w8, 0x59bbe4
000000000059bbdc	ldrb	w8, [x0, #0x8]
000000000059bbe0	cbz	w8, 0x59bbec
000000000059bbe4	mov	w0, #0x0
000000000059bbe8	ret
000000000059bbec	ldrsb	w8, [x0, #0x27]
000000000059bbf0	tbnz	w8, #0x1f, 0x59bbfc
000000000059bbf4	and	x8, x8, #0xff
000000000059bbf8	b	0x59bc00
000000000059bbfc	ldr	x8, [x0, #0x18]
000000000059bc00	cmp	x8, #0x0
000000000059bc04	cset	w0, eq
000000000059bc08	ret
```

### `MDLConnTabRGroupLogic::MDLConnTabRGroupLogic()`

- **符号原名**：`__ZN21MDLConnTabRGroupLogicC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000059bbac	stp	xzr, xzr, [x0, #0x10]
000000000059bbb0	str	xzr, [x0, #0x20]
000000000059bbb4	str	xzr, [x0]
000000000059bbb8	strb	wzr, [x0, #0x8]
000000000059bbbc	ret
```

### `MDLConnTabRGroupLogic::MDLConnTabRGroupLogic()`

- **符号原名**：`__ZN21MDLConnTabRGroupLogicC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000059bbc0	stp	xzr, xzr, [x0, #0x10]
000000000059bbc4	str	xzr, [x0, #0x20]
000000000059bbc8	str	xzr, [x0]
000000000059bbcc	strb	wzr, [x0, #0x8]
000000000059bbd0	ret
```

