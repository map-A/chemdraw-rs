# 类反汇编规范：`ccRepeatAtIntervals`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccRepeatAtIntervals::ccRepeatAtIntervals(int, int, bool)` | 18 | Medium |
| `ccRepeatAtIntervals::ccRepeatAtIntervals(int, int, bool)` | 18 | Medium |
| `ccRepeatAtIntervals::TryAgain()` | 38 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccRepeatAtIntervals::TryAgain()`

- **符号原名**：`__ZN19ccRepeatAtIntervals8TryAgainEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
00000000006f6690	stp	x22, x21, [sp, #-0x30]!
00000000006f6694	stp	x20, x19, [sp, #0x10]
00000000006f6698	stp	x29, x30, [sp, #0x20]
00000000006f669c	add	x29, sp, #0x20
00000000006f66a0	mov	x19, x0
00000000006f66a4	ldr	w8, [x0, #0xc]
00000000006f66a8	add	w9, w8, #0x1
00000000006f66ac	str	w9, [x0, #0xc]
00000000006f66b0	cbz	w8, 0x6f66e0
00000000006f66b4	bl	__Z16csGetRealTime_msv
00000000006f66b8	mov	x20, x0
00000000006f66bc	ldr	w8, [x19]
00000000006f66c0	ldr	w9, [x19, #0x8]
00000000006f66c4	add	w21, w9, w8
00000000006f66c8	cmp	w0, w21
00000000006f66cc	b.le	0x6f66f0
00000000006f66d0	ldr	w8, [x19, #0xc]
00000000006f66d4	sub	w8, w8, #0x1
00000000006f66d8	str	w8, [x19, #0xc]
00000000006f66dc	b	0x6f6710
00000000006f66e0	ldrb	w8, [x19, #0x14]
00000000006f66e4	cbz	w8, 0x6f66b4
00000000006f66e8	mov	w0, #0x1
00000000006f66ec	b	0x6f6718
00000000006f66f0	ldr	w8, [x19, #0x10]
00000000006f66f4	ldr	w9, [x19, #0x4]
00000000006f66f8	sub	w8, w20, w8
00000000006f66fc	subs	w0, w9, w8
00000000006f6700	b.le	0x6f6708
00000000006f6704	bl	__Z7csSleepi
00000000006f6708	bl	__Z16csGetRealTime_msv
00000000006f670c	str	w0, [x19, #0x10]
00000000006f6710	cmp	w20, w21
00000000006f6714	cset	w0, le
00000000006f6718	ldp	x29, x30, [sp, #0x20]
00000000006f671c	ldp	x20, x19, [sp, #0x10]
00000000006f6720	ldp	x22, x21, [sp], #0x30
00000000006f6724	ret
```

### `ccRepeatAtIntervals::ccRepeatAtIntervals(int, int, bool)`

- **符号原名**：`__ZN19ccRepeatAtIntervalsC2Eiib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000006f6600	stp	x22, x21, [sp, #-0x30]!
00000000006f6604	stp	x20, x19, [sp, #0x10]
00000000006f6608	stp	x29, x30, [sp, #0x20]
00000000006f660c	add	x29, sp, #0x20
00000000006f6610	mov	x19, x3
00000000006f6614	mov	x20, x2
00000000006f6618	mov	x21, x1
00000000006f661c	mov	x22, x0
00000000006f6620	bl	__Z16csGetRealTime_msv
00000000006f6624	stp	w0, w21, [x22]
00000000006f6628	stp	w20, wzr, [x22, #0x8]
00000000006f662c	strb	w19, [x22, #0x14]
00000000006f6630	str	w0, [x22, #0x10]
00000000006f6634	mov	x0, x22
00000000006f6638	ldp	x29, x30, [sp, #0x20]
00000000006f663c	ldp	x20, x19, [sp, #0x10]
00000000006f6640	ldp	x22, x21, [sp], #0x30
00000000006f6644	ret
```

### `ccRepeatAtIntervals::ccRepeatAtIntervals(int, int, bool)`

- **符号原名**：`__ZN19ccRepeatAtIntervalsC1Eiib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000006f6648	stp	x22, x21, [sp, #-0x30]!
00000000006f664c	stp	x20, x19, [sp, #0x10]
00000000006f6650	stp	x29, x30, [sp, #0x20]
00000000006f6654	add	x29, sp, #0x20
00000000006f6658	mov	x19, x3
00000000006f665c	mov	x20, x2
00000000006f6660	mov	x21, x1
00000000006f6664	mov	x22, x0
00000000006f6668	bl	__Z16csGetRealTime_msv
00000000006f666c	stp	w0, w21, [x22]
00000000006f6670	stp	w20, wzr, [x22, #0x8]
00000000006f6674	strb	w19, [x22, #0x14]
00000000006f6678	str	w0, [x22, #0x10]
00000000006f667c	mov	x0, x22
00000000006f6680	ldp	x29, x30, [sp, #0x20]
00000000006f6684	ldp	x20, x19, [sp, #0x10]
00000000006f6688	ldp	x22, x21, [sp], #0x30
00000000006f668c	ret
```

