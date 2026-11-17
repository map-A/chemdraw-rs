# 类反汇编规范：`UndoChangeItemDisplay`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoChangeItemDisplay::UndoChangeItemDisplay(PlateItemBase*)` | 24 | Medium |
| `UndoChangeItemDisplay::~UndoChangeItemDisplay()` | 1 | Trivial/Inline |
| `UndoChangeItemDisplay::~UndoChangeItemDisplay()` | 5 | Medium |
| `UndoChangeItemDisplay::Perform()` | 39 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoChangeItemDisplay::Perform()`

- **符号原名**：`__ZN21UndoChangeItemDisplay7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
00000000001875d8	stp	x22, x21, [sp, #-0x30]!
00000000001875dc	stp	x20, x19, [sp, #0x10]
00000000001875e0	stp	x29, x30, [sp, #0x20]
00000000001875e4	add	x29, sp, #0x20
00000000001875e8	mov	x19, x0
00000000001875ec	ldr	x22, [x0, #0x18]
00000000001875f0	ldr	x8, [x22, #0x8]
00000000001875f4	ldr	x20, [x8, #0x30]
00000000001875f8	mov	w0, #0x30
00000000001875fc	bl	0x5759bc ; symbol stub for: __Znwm
0000000000187600	mov	x21, x0
0000000000187604	mov	x1, x22
0000000000187608	bl	__ZN21UndoChangeItemDisplayC2EP13PlateItemBase
000000000018760c	ldr	x8, [x20]
0000000000187610	ldr	x8, [x8, #0x1c8]
0000000000187614	mov	x0, x20
0000000000187618	mov	x1, x21
000000000018761c	mov	w2, #0x1
0000000000187620	blr	x8
0000000000187624	ldr	x0, [x19, #0x18]
0000000000187628	ldr	d0, [x19, #0x20]
000000000018762c	bl	__ZN13PlateItemBase10SetSpacingEd
0000000000187630	ldr	x0, [x19, #0x18]
0000000000187634	ldrb	w1, [x19, #0x28]
0000000000187638	bl	__ZN13PlateItemBase7SetBoldEb
000000000018763c	ldr	x0, [x19, #0x18]
0000000000187640	ldrb	w1, [x19, #0x29]
0000000000187644	bl	__ZN13PlateItemBase9SetDashedEb
0000000000187648	ldr	x0, [x19, #0x18]
000000000018764c	ldrb	w1, [x19, #0x2a]
0000000000187650	ldp	x29, x30, [sp, #0x20]
0000000000187654	ldp	x20, x19, [sp, #0x10]
0000000000187658	ldp	x22, x21, [sp], #0x30
000000000018765c	b	__ZN13PlateItemBase9SetFilledEb
0000000000187660	mov	x19, x0
0000000000187664	mov	x0, x21
0000000000187668	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018766c	mov	x0, x19
0000000000187670	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoChangeItemDisplay::UndoChangeItemDisplay(PlateItemBase*)`

- **符号原名**：`__ZN21UndoChangeItemDisplayC2EP13PlateItemBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
0000000000187560	stp	x20, x19, [sp, #-0x20]!
0000000000187564	stp	x29, x30, [sp, #0x10]
0000000000187568	add	x29, sp, #0x10
000000000018756c	mov	x19, x1
0000000000187570	ldr	x8, [x1, #0x8]
0000000000187574	ldr	x8, [x8, #0x30]
0000000000187578	ldr	x8, [x8, #0x70]
000000000018757c	ldr	x1, [x8, #0x8]
0000000000187580	mov	w2, #0xd3
0000000000187584	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000187588	adrp	x8, 1282 ; 0x689000
000000000018758c	add	x8, x8, #0x308
0000000000187590	add	x8, x8, #0x10
0000000000187594	str	x8, [x0]
0000000000187598	str	x19, [x0, #0x18]
000000000018759c	ldr	d0, [x19, #0x40]
00000000001875a0	str	d0, [x0, #0x20]
00000000001875a4	ldrb	w8, [x19, #0x48]
00000000001875a8	strb	w8, [x0, #0x28]
00000000001875ac	ldurh	w8, [x19, #0x49]
00000000001875b0	sturh	w8, [x0, #0x29]
00000000001875b4	ldp	x29, x30, [sp, #0x10]
00000000001875b8	ldp	x20, x19, [sp], #0x20
00000000001875bc	ret
```

### `UndoChangeItemDisplay::~UndoChangeItemDisplay()`

- **符号原名**：`__ZN21UndoChangeItemDisplayD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001875c4	stp	x29, x30, [sp, #-0x10]!
00000000001875c8	mov	x29, sp
00000000001875cc	bl	__ZN11UndoCommandD2Ev
00000000001875d0	ldp	x29, x30, [sp], #0x10
00000000001875d4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

