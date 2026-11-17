# 类反汇编规范：`ccFileReadBuffer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccFileReadBuffer::ccFileReadBuffer(ccFile&, int)` | 34 | Complex |
| `ccFileReadBuffer::ccFileReadBuffer(ccFile&, int)` | 1 | Trivial/Inline |
| `ccFileReadBuffer::TakeBytes(int, ccErr**)` | 91 | Complex |
| `ccFileReadBuffer::Seek(long long const&, ccErr**)` | 9 | Medium |
| `ccFileReadBuffer::Close()` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccFileReadBuffer::TakeBytes(int, ccErr**)`

- **符号原名**：`__ZN16ccFileReadBuffer9TakeBytesEiPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：91 行

```asm
00000000002b94cc	stp	x24, x23, [sp, #-0x40]!
00000000002b94d0	stp	x22, x21, [sp, #0x10]
00000000002b94d4	stp	x20, x19, [sp, #0x20]
00000000002b94d8	stp	x29, x30, [sp, #0x30]
00000000002b94dc	add	x29, sp, #0x30
00000000002b94e0	mov	x20, x2
00000000002b94e4	mov	x22, x1
00000000002b94e8	mov	x19, x0
00000000002b94ec	mov	x21, x0
00000000002b94f0	ldp	x8, x9, [x21, #0x30]!
00000000002b94f4	cmp	x8, x9
00000000002b94f8	b.eq	0x2b9518
00000000002b94fc	ldp	x10, x1, [x19, #0x18]
00000000002b9500	sub	x10, x10, x1
00000000002b9504	cmp	x10, w22, sxtw
00000000002b9508	b.lt	0x2b951c
00000000002b950c	sxtw	x23, w22
00000000002b9510	ldr	x10, [x19, #0x10]
00000000002b9514	b	0x2b95f8
00000000002b9518	ldr	x1, [x19, #0x20]
00000000002b951c	ldr	x8, [x19, #0x28]
00000000002b9520	cmp	x1, x8
00000000002b9524	b.ge	0x2b9578
00000000002b9528	ldr	w0, [x19]
00000000002b952c	mov	w2, #0x0
00000000002b9530	mov	w3, #0x20
00000000002b9534	bl	__ZL10ccFileSeekixiPP5ccErr
00000000002b9538	sxtw	x23, w22
00000000002b953c	ldr	x8, [x19, #0x8]
00000000002b9540	cmp	x8, w22, sxtw
00000000002b9544	b.ge	0x2b9550
00000000002b9548	str	x23, [x19, #0x8]
00000000002b954c	mov	x8, x23
00000000002b9550	and	x11, x8, #0xffffffff
00000000002b9554	ldp	x9, x10, [x19, #0x30]
00000000002b9558	sub	x12, x10, x9
00000000002b955c	subs	x1, x11, x12
00000000002b9560	b.ls	0x2b95a0
00000000002b9564	mov	x0, x21
00000000002b9568	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE8__appendEm
00000000002b956c	ldr	x8, [x19, #0x8]
00000000002b9570	ldp	x9, x10, [x19, #0x30]
00000000002b9574	b	0x2b95ac
00000000002b9578	mov	w0, #0x60
00000000002b957c	bl	0x889298 ; symbol stub for: __Znwm
00000000002b9580	mov	x19, x0
00000000002b9584	mov	w1, #0x869
00000000002b9588	bl	__ZN5ccErrC1Eiz
00000000002b958c	mov	x0, x20
00000000002b9590	mov	x1, x19
00000000002b9594	bl	__Z6SetFREPP5ccErrS0_
00000000002b9598	mov	x0, #0x0
00000000002b959c	b	0x2b9610
00000000002b95a0	b.hs	0x2b95ac
00000000002b95a4	add	x10, x9, x11
00000000002b95a8	str	x10, [x19, #0x38]
00000000002b95ac	ldp	x12, x11, [x19, #0x20]
00000000002b95b0	sub	x11, x11, x12
00000000002b95b4	cmp	x11, x8
00000000002b95b8	csel	x21, x11, x8, lt
00000000002b95bc	ldr	w0, [x19]
00000000002b95c0	cmp	x9, x10
00000000002b95c4	csel	x1, xzr, x9, eq
00000000002b95c8	mov	x2, x21
00000000002b95cc	mov	x3, x20
00000000002b95d0	mov	x4, #0x0
00000000002b95d4	bl	__ZL10ccFileReadiPvxPP5ccErrPx
00000000002b95d8	mov	x8, x0
00000000002b95dc	mov	x0, #0x0
00000000002b95e0	cbz	w8, 0x2b9610
00000000002b95e4	ldr	x10, [x19, #0x20]
00000000002b95e8	add	x8, x10, x21
00000000002b95ec	stp	x10, x8, [x19, #0x10]
00000000002b95f0	ldp	x8, x9, [x19, #0x30]
00000000002b95f4	mov	x1, x10
00000000002b95f8	add	x11, x1, x23
00000000002b95fc	str	x11, [x19, #0x20]
00000000002b9600	cmp	x8, x9
00000000002b9604	csel	x8, xzr, x8, eq
00000000002b9608	sub	x9, x1, x10
00000000002b960c	add	x0, x8, x9
00000000002b9610	ldp	x29, x30, [sp, #0x30]
00000000002b9614	ldp	x20, x19, [sp, #0x20]
00000000002b9618	ldp	x22, x21, [sp, #0x10]
00000000002b961c	ldp	x24, x23, [sp], #0x40
00000000002b9620	ret
00000000002b9624	mov	x20, x0
00000000002b9628	mov	x0, x19
00000000002b962c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b9630	mov	x0, x20
00000000002b9634	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFileReadBuffer::ccFileReadBuffer(ccFile&, int)`

- **符号原名**：`__ZN16ccFileReadBufferC2ER6ccFilei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000002b9440	stp	x22, x21, [sp, #-0x30]!
00000000002b9444	stp	x20, x19, [sp, #0x10]
00000000002b9448	stp	x29, x30, [sp, #0x20]
00000000002b944c	add	x29, sp, #0x20
00000000002b9450	mov	x19, x0
00000000002b9454	ldr	w8, [x1, #0xc]
00000000002b9458	str	w8, [x0]
00000000002b945c	sxtw	x1, w2
00000000002b9460	str	x1, [x0, #0x8]
00000000002b9464	add	x20, x0, #0x30
00000000002b9468	movi.2d	v0, #0000000000000000
00000000002b946c	stp	q0, q0, [x0, #0x10]
00000000002b9470	mov	x0, x20
00000000002b9474	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEEC2Em
00000000002b9478	ldr	w0, [x19]
00000000002b947c	mov	x1, #0x0
00000000002b9480	mov	w2, #0x1
00000000002b9484	bl	0x889640 ; symbol stub for: _lseek
00000000002b9488	str	x0, [x19, #0x20]
00000000002b948c	ldr	w0, [x19]
00000000002b9490	bl	__ZL12ccFileLengthi
00000000002b9494	str	x0, [x19, #0x28]
00000000002b9498	mov	x0, x19
00000000002b949c	ldp	x29, x30, [sp, #0x20]
00000000002b94a0	ldp	x20, x19, [sp, #0x10]
00000000002b94a4	ldp	x22, x21, [sp], #0x30
00000000002b94a8	ret
00000000002b94ac	mov	x21, x0
00000000002b94b0	ldr	x0, [x20]
00000000002b94b4	cbz	x0, 0x2b94c0
00000000002b94b8	str	x0, [x19, #0x38]
00000000002b94bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b94c0	mov	x0, x21
00000000002b94c4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFileReadBuffer::Close()`

- **符号原名**：`__ZN16ccFileReadBuffer5CloseEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000002b965c	stp	x20, x19, [sp, #-0x20]!
00000000002b9660	stp	x29, x30, [sp, #0x10]
00000000002b9664	add	x29, sp, #0x10
00000000002b9668	mov	x19, x0
00000000002b966c	ldr	w0, [x0]
00000000002b9670	cmp	w0, #0x1
00000000002b9674	b.lt	0x2b9688
00000000002b9678	ldr	x1, [x19, #0x20]
00000000002b967c	mov	w2, #0x0
00000000002b9680	mov	w3, #0x20
00000000002b9684	bl	__ZL10ccFileSeekixiPP5ccErr
00000000002b9688	str	wzr, [x19]
00000000002b968c	ldp	x29, x30, [sp, #0x10]
00000000002b9690	ldp	x20, x19, [sp], #0x20
00000000002b9694	ret
```

### `ccFileReadBuffer::Seek(long long const&, ccErr**)`

- **符号原名**：`__ZN16ccFileReadBuffer4SeekERKxPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000002b9638	ldr	x8, [x1]
00000000002b963c	ldp	x10, x9, [x0, #0x10]
00000000002b9640	cmp	x8, x10
00000000002b9644	ccmp	x8, x9, #0x0, ge
00000000002b9648	b.lt	0x2b9654
00000000002b964c	ldr	x9, [x0, #0x30]
00000000002b9650	str	x9, [x0, #0x38]
00000000002b9654	str	x8, [x0, #0x20]
00000000002b9658	ret
```

