# 类反汇编规范：`UndoAddRemoveLaneLabel`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoAddRemoveLaneLabel::UndoAddRemoveLaneLabel(DocumentMac*, GEPLane*, bool)` | 20 | Medium |
| `UndoAddRemoveLaneLabel::UndoAddRemoveLaneLabel(DocumentMac*, GEPLane*, bool)` | 20 | Medium |
| `UndoAddRemoveLaneLabel::Perform()` | 51 | Complex |
| `UndoAddRemoveLaneLabel::~UndoAddRemoveLaneLabel()` | 1 | Trivial/Inline |
| `UndoAddRemoveLaneLabel::~UndoAddRemoveLaneLabel()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoAddRemoveLaneLabel::Perform()`

- **符号原名**：`__ZN22UndoAddRemoveLaneLabel7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
000000000018822c	stp	x24, x23, [sp, #-0x40]!
0000000000188230	stp	x22, x21, [sp, #0x10]
0000000000188234	stp	x20, x19, [sp, #0x20]
0000000000188238	stp	x29, x30, [sp, #0x30]
000000000018823c	add	x29, sp, #0x30
0000000000188240	mov	x19, x0
0000000000188244	ldr	x20, [x0, #0x18]
0000000000188248	mov	w0, #0x30
000000000018824c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000188250	mov	x21, x0
0000000000188254	ldr	x22, [x19, #0x20]
0000000000188258	ldrb	w23, [x19, #0x28]
000000000018825c	cmp	w23, #0x0
0000000000188260	mov	w8, #0x119
0000000000188264	cinc	w2, w8, ne
0000000000188268	mov	x1, x20
000000000018826c	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000188270	adrp	x8, 1281 ; 0x689000
0000000000188274	add	x8, x8, #0x478
0000000000188278	str	x8, [x21]
000000000018827c	eor	w8, w23, #0x1
0000000000188280	stp	x20, x22, [x21, #0x18]
0000000000188284	strb	w8, [x21, #0x28]
0000000000188288	mov	x0, x20
000000000018828c	mov	x1, x21
0000000000188290	mov	w2, #0x1
0000000000188294	bl	__ZN12DocumentBase12UndoByObjectEP11UndoCommandb
0000000000188298	ldr	x8, [x19, #0x20]
000000000018829c	cbz	x8, 0x1882d0
00000000001882a0	ldr	x0, [x8, #0x38]
00000000001882a4	cbz	x0, 0x1882d0
00000000001882a8	ldrb	w8, [x19, #0x28]
00000000001882ac	cmp	w8, #0x0
00000000001882b0	cset	w1, eq
00000000001882b4	ldr	x8, [x0]
00000000001882b8	ldr	x2, [x8, #0x28]
00000000001882bc	ldp	x29, x30, [sp, #0x30]
00000000001882c0	ldp	x20, x19, [sp, #0x20]
00000000001882c4	ldp	x22, x21, [sp, #0x10]
00000000001882c8	ldp	x24, x23, [sp], #0x40
00000000001882cc	br	x2
00000000001882d0	ldp	x29, x30, [sp, #0x30]
00000000001882d4	ldp	x20, x19, [sp, #0x20]
00000000001882d8	ldp	x22, x21, [sp, #0x10]
00000000001882dc	ldp	x24, x23, [sp], #0x40
00000000001882e0	ret
00000000001882e4	mov	x19, x0
00000000001882e8	mov	x0, x21
00000000001882ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001882f0	mov	x0, x19
00000000001882f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoAddRemoveLaneLabel::UndoAddRemoveLaneLabel(DocumentMac*, GEPLane*, bool)`

- **符号原名**：`__ZN22UndoAddRemoveLaneLabelC2EP11DocumentMacP7GEPLaneb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
000000000018818c	stp	x22, x21, [sp, #-0x30]!
0000000000188190	stp	x20, x19, [sp, #0x10]
0000000000188194	stp	x29, x30, [sp, #0x20]
0000000000188198	add	x29, sp, #0x20
000000000018819c	mov	x19, x3
00000000001881a0	mov	x20, x2
00000000001881a4	mov	x21, x1
00000000001881a8	cmp	w3, #0x0
00000000001881ac	mov	w8, #0x119
00000000001881b0	cinc	w2, w8, eq
00000000001881b4	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001881b8	adrp	x8, 1281 ; 0x689000
00000000001881bc	add	x8, x8, #0x478
00000000001881c0	str	x8, [x0]
00000000001881c4	stp	x21, x20, [x0, #0x18]
00000000001881c8	strb	w19, [x0, #0x28]
00000000001881cc	ldp	x29, x30, [sp, #0x20]
00000000001881d0	ldp	x20, x19, [sp, #0x10]
00000000001881d4	ldp	x22, x21, [sp], #0x30
00000000001881d8	ret
```

### `UndoAddRemoveLaneLabel::UndoAddRemoveLaneLabel(DocumentMac*, GEPLane*, bool)`

- **符号原名**：`__ZN22UndoAddRemoveLaneLabelC1EP11DocumentMacP7GEPLaneb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000001881dc	stp	x22, x21, [sp, #-0x30]!
00000000001881e0	stp	x20, x19, [sp, #0x10]
00000000001881e4	stp	x29, x30, [sp, #0x20]
00000000001881e8	add	x29, sp, #0x20
00000000001881ec	mov	x19, x3
00000000001881f0	mov	x20, x2
00000000001881f4	mov	x21, x1
00000000001881f8	cmp	w3, #0x0
00000000001881fc	mov	w8, #0x119
0000000000188200	cinc	w2, w8, eq
0000000000188204	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000188208	adrp	x8, 1281 ; 0x689000
000000000018820c	add	x8, x8, #0x478
0000000000188210	str	x8, [x0]
0000000000188214	stp	x21, x20, [x0, #0x18]
0000000000188218	strb	w19, [x0, #0x28]
000000000018821c	ldp	x29, x30, [sp, #0x20]
0000000000188220	ldp	x20, x19, [sp, #0x10]
0000000000188224	ldp	x22, x21, [sp], #0x30
0000000000188228	ret
```

### `UndoAddRemoveLaneLabel::~UndoAddRemoveLaneLabel()`

- **符号原名**：`__ZN22UndoAddRemoveLaneLabelD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000188388	stp	x29, x30, [sp, #-0x10]!
000000000018838c	mov	x29, sp
0000000000188390	bl	__ZN11UndoCommandD2Ev
0000000000188394	ldp	x29, x30, [sp], #0x10
0000000000188398	b	0x5759a4 ; symbol stub for: __ZdlPv
```

