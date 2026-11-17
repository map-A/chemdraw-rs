# 类反汇编规范：`Enableable`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Enableable::GetCommandID() const` | 2 | Trivial/Inline |
| `Enableable::Enableable(unsigned int)` | 6 | Medium |
| `Enableable::Enableable(unsigned int)` | 6 | Medium |
| `Enableable::~Enableable()` | 1 | Trivial/Inline |
| `Enableable::~Enableable()` | 1 | Trivial/Inline |
| `Enableable::~Enableable()` | 1 | Trivial/Inline |
| `Enableable::GetEnableIndex() const` | 19 | Medium |
| `Enableable::Enable(EnableStatus)` | 1 | Trivial/Inline |
| `Enableable::Select(SelectionStatus)` | 1 | Trivial/Inline |
| `Enableable::GetAuxData() const` | 11 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Enableable::GetEnableIndex() const`

- **符号原名**：`__ZNK10Enableable14GetEnableIndexEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000000e163c	stp	x20, x19, [sp, #-0x20]!
00000000000e1640	stp	x29, x30, [sp, #0x10]
00000000000e1644	add	x29, sp, #0x10
00000000000e1648	mov	x19, x0
00000000000e164c	ldr	w0, [x0, #0x8]
00000000000e1650	cmn	w0, #0x1
00000000000e1654	b.ne	0xe167c
00000000000e1658	ldr	x8, [x19]
00000000000e165c	ldr	x8, [x8, #0x10]
00000000000e1660	mov	x0, x19
00000000000e1664	blr	x8
00000000000e1668	mov	x20, x0
00000000000e166c	bl	__ZN12CommandStash8InstanceEv
00000000000e1670	mov	x1, x20
00000000000e1674	bl	__ZNK12CommandStash23GetEnableIndexForComandEj
00000000000e1678	str	w0, [x19, #0x8]
00000000000e167c	ldp	x29, x30, [sp, #0x10]
00000000000e1680	ldp	x20, x19, [sp], #0x20
00000000000e1684	ret
```

### `Enableable::GetAuxData() const`

- **符号原名**：`__ZNK10Enableable10GetAuxDataEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
0000000000117f94	stp	x20, x19, [sp, #-0x20]!
0000000000117f98	stp	x29, x30, [sp, #0x10]
0000000000117f9c	add	x29, sp, #0x10
0000000000117fa0	mov	x19, x8
0000000000117fa4	ldr	x8, [x0]
0000000000117fa8	ldr	x8, [x8, #0x10]
0000000000117fac	blr	x8
0000000000117fb0	mov	x8, x19
0000000000117fb4	ldp	x29, x30, [sp, #0x10]
0000000000117fb8	ldp	x20, x19, [sp], #0x20
0000000000117fbc	b	__ZN14ToolbarContext7Command21SGetAuxDataForCommandEj
```

### `Enableable::Enableable(unsigned int)`

- **符号原名**：`__ZN10EnableableC2Ej`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000000e1600	adrp	x8, 1441 ; 0x682000
00000000000e1604	add	x8, x8, #0x570
00000000000e1608	str	x8, [x0]
00000000000e160c	mov	w8, #-0x1
00000000000e1610	stp	w8, w1, [x0, #0x8]
00000000000e1614	ret
```

### `Enableable::Enableable(unsigned int)`

- **符号原名**：`__ZN10EnableableC1Ej`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000000e1618	adrp	x8, 1441 ; 0x682000
00000000000e161c	add	x8, x8, #0x570
00000000000e1620	str	x8, [x0]
00000000000e1624	mov	w8, #-0x1
00000000000e1628	stp	w8, w1, [x0, #0x8]
00000000000e162c	ret
```

