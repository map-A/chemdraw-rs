# 类反汇编规范：`UndoShowItemValue`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoShowItemValue::~UndoShowItemValue()` | 1 | Trivial/Inline |
| `UndoShowItemValue::~UndoShowItemValue()` | 5 | Medium |
| `UndoShowItemValue::Perform()` | 45 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoShowItemValue::Perform()`

- **符号原名**：`__ZN17UndoShowItemValue7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：45 行

```asm
000000000018778c	stp	x22, x21, [sp, #-0x30]!
0000000000187790	stp	x20, x19, [sp, #0x10]
0000000000187794	stp	x29, x30, [sp, #0x20]
0000000000187798	add	x29, sp, #0x20
000000000018779c	mov	x19, x0
00000000001877a0	ldr	x22, [x0, #0x18]
00000000001877a4	ldr	x8, [x22, #0x8]
00000000001877a8	ldr	x20, [x8, #0x30]
00000000001877ac	mov	w0, #0x30
00000000001877b0	bl	0x5759bc ; symbol stub for: __Znwm
00000000001877b4	mov	x21, x0
00000000001877b8	ldr	x8, [x22, #0x8]
00000000001877bc	ldr	x8, [x8, #0x30]
00000000001877c0	ldr	x8, [x8, #0x70]
00000000001877c4	ldr	x1, [x8, #0x8]
00000000001877c8	mov	w2, #0xfa
00000000001877cc	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001877d0	adrp	x8, 1282 ; 0x689000
00000000001877d4	add	x8, x8, #0x398
00000000001877d8	add	x8, x8, #0x10
00000000001877dc	str	x8, [x21]
00000000001877e0	str	x22, [x21, #0x18]
00000000001877e4	ldrb	w8, [x22, #0x59]
00000000001877e8	strb	w8, [x21, #0x20]
00000000001877ec	ldr	x8, [x22, #0x18]
00000000001877f0	str	x8, [x21, #0x28]
00000000001877f4	ldr	x8, [x20]
00000000001877f8	ldr	x8, [x8, #0x1c8]
00000000001877fc	mov	x0, x20
0000000000187800	mov	x1, x21
0000000000187804	mov	w2, #0x1
0000000000187808	blr	x8
000000000018780c	ldr	x0, [x19, #0x18]
0000000000187810	ldr	x8, [x19, #0x28]
0000000000187814	str	x8, [x0, #0x18]
0000000000187818	ldrb	w1, [x19, #0x20]
000000000018781c	ldp	x29, x30, [sp, #0x20]
0000000000187820	ldp	x20, x19, [sp, #0x10]
0000000000187824	ldp	x22, x21, [sp], #0x30
0000000000187828	b	__ZN13PlateItemBase12SetShowValueEb
000000000018782c	mov	x19, x0
0000000000187830	mov	x0, x21
0000000000187834	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000187838	mov	x0, x19
000000000018783c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoShowItemValue::~UndoShowItemValue()`

- **符号原名**：`__ZN17UndoShowItemValueD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000187778	stp	x29, x30, [sp, #-0x10]!
000000000018777c	mov	x29, sp
0000000000187780	bl	__ZN11UndoCommandD2Ev
0000000000187784	ldp	x29, x30, [sp], #0x10
0000000000187788	b	0x5759a4 ; symbol stub for: __ZdlPv
```

