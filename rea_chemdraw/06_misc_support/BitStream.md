# 类反汇编规范：`BitStream`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BitStream::BitStream(unsigned char*, int)` | 21 | Medium |
| `BitStream::BitStream(unsigned char*, int)` | 21 | Medium |
| `BitStream::PopBits(int)` | 21 | Medium |
| `BitStream::PopBit()` | 30 | Medium |
| `BitStream::PushBits(unsigned char, int)` | 19 | Medium |
| `BitStream::PushBit(unsigned char)` | 27 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BitStream::PopBit()`

- **符号原名**：`__ZN9BitStream6PopBitEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
0000000000446480	ldr	x9, [x0]
0000000000446484	ldrb	w8, [x9]
0000000000446488	ldrsw	x10, [x0, #0x8]
000000000044648c	cmp	w10, #0x2
0000000000446490	b.lt	0x4464e0
0000000000446494	mov	x9, #0x0
0000000000446498	ldr	x10, [x0]
000000000044649c	ldrb	w11, [x10, x9]
00000000004464a0	lsl	w11, w11, #1
00000000004464a4	strb	w11, [x10, x9]
00000000004464a8	ldr	x10, [x0]
00000000004464ac	add	x10, x10, x9
00000000004464b0	add	x11, x9, #0x1
00000000004464b4	ldrb	w9, [x10, #0x1]
00000000004464b8	ldrb	w12, [x10]
00000000004464bc	orr	w9, w12, w9, lsr #7
00000000004464c0	strb	w9, [x10]
00000000004464c4	ldrsw	x9, [x0, #0x8]
00000000004464c8	sub	x10, x9, #0x1
00000000004464cc	mov	x9, x11
00000000004464d0	cmp	x11, x10
00000000004464d4	b.lt	0x446498
00000000004464d8	ldr	x9, [x0]
00000000004464dc	b	0x4464e4
00000000004464e0	sub	x10, x10, #0x1
00000000004464e4	lsr	w0, w8, #7
00000000004464e8	ldrb	w8, [x9, x10]
00000000004464ec	lsl	w8, w8, #1
00000000004464f0	strb	w8, [x9, x10]
00000000004464f4	ret
```

### `BitStream::PushBit(unsigned char)`

- **符号原名**：`__ZN9BitStream7PushBitEh`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
0000000000446544	ldr	x8, [x0]
0000000000446548	ldrsw	x9, [x0, #0x8]
000000000044654c	add	x8, x9, x8
0000000000446550	ldurb	w9, [x8, #-0x1]
0000000000446554	lsr	w9, w9, #1
0000000000446558	sturb	w9, [x8, #-0x1]
000000000044655c	ldr	w8, [x0, #0x8]
0000000000446560	subs	w8, w8, #0x2
0000000000446564	b.lt	0x44659c
0000000000446568	ldr	x9, [x0]
000000000044656c	add	x9, x9, x8
0000000000446570	ldrb	w10, [x9]
0000000000446574	ldrb	w11, [x9, #0x1]
0000000000446578	orr	w10, w11, w10, lsl #7
000000000044657c	strb	w10, [x9, #0x1]
0000000000446580	ldr	x9, [x0]
0000000000446584	ldrb	w10, [x9, x8]
0000000000446588	lsr	w10, w10, #1
000000000044658c	strb	w10, [x9, x8]
0000000000446590	sub	x8, x8, #0x1
0000000000446594	cmn	x8, #0x1
0000000000446598	b.ne	0x446568
000000000044659c	ldr	x8, [x0]
00000000004465a0	ldrb	w9, [x8]
00000000004465a4	orr	w9, w9, w1, lsl #7
00000000004465a8	strb	w9, [x8]
00000000004465ac	ret
```

### `BitStream::BitStream(unsigned char*, int)`

- **符号原名**：`__ZN9BitStreamC2EPhi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
0000000000446384	stp	x22, x21, [sp, #-0x30]!
0000000000446388	stp	x20, x19, [sp, #0x10]
000000000044638c	stp	x29, x30, [sp, #0x20]
0000000000446390	add	x29, sp, #0x20
0000000000446394	mov	x19, x2
0000000000446398	mov	x21, x1
000000000044639c	mov	x20, x0
00000000004463a0	sxtw	x22, w19
00000000004463a4	mov	x0, x22
00000000004463a8	bl	0x5759b0 ; symbol stub for: __Znam
00000000004463ac	str	x0, [x20]
00000000004463b0	cbz	x21, 0x4463c0
00000000004463b4	mov	x1, x21
00000000004463b8	mov	x2, x22
00000000004463bc	bl	0x575e90 ; symbol stub for: _memcpy
00000000004463c0	str	w19, [x20, #0x8]
00000000004463c4	mov	x0, x20
00000000004463c8	ldp	x29, x30, [sp, #0x20]
00000000004463cc	ldp	x20, x19, [sp, #0x10]
00000000004463d0	ldp	x22, x21, [sp], #0x30
00000000004463d4	ret
```

### `BitStream::BitStream(unsigned char*, int)`

- **符号原名**：`__ZN9BitStreamC1EPhi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000004463d8	stp	x22, x21, [sp, #-0x30]!
00000000004463dc	stp	x20, x19, [sp, #0x10]
00000000004463e0	stp	x29, x30, [sp, #0x20]
00000000004463e4	add	x29, sp, #0x20
00000000004463e8	mov	x19, x2
00000000004463ec	mov	x21, x1
00000000004463f0	mov	x20, x0
00000000004463f4	sxtw	x22, w19
00000000004463f8	mov	x0, x22
00000000004463fc	bl	0x5759b0 ; symbol stub for: __Znam
0000000000446400	str	x0, [x20]
0000000000446404	cbz	x21, 0x446414
0000000000446408	mov	x1, x21
000000000044640c	mov	x2, x22
0000000000446410	bl	0x575e90 ; symbol stub for: _memcpy
0000000000446414	str	w19, [x20, #0x8]
0000000000446418	mov	x0, x20
000000000044641c	ldp	x29, x30, [sp, #0x20]
0000000000446420	ldp	x20, x19, [sp, #0x10]
0000000000446424	ldp	x22, x21, [sp], #0x30
0000000000446428	ret
```

### `BitStream::PopBits(int)`

- **符号原名**：`__ZN9BitStream7PopBitsEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000044642c	stp	x22, x21, [sp, #-0x30]!
0000000000446430	stp	x20, x19, [sp, #0x10]
0000000000446434	stp	x29, x30, [sp, #0x20]
0000000000446438	add	x29, sp, #0x20
000000000044643c	cmp	w1, #0x1
0000000000446440	b.lt	0x446468
0000000000446444	mov	x19, x1
0000000000446448	mov	x20, x0
000000000044644c	mov	w21, #0x0
0000000000446450	mov	x0, x20
0000000000446454	bl	__ZN9BitStream6PopBitEv
0000000000446458	orr	w21, w0, w21, lsl #1
000000000044645c	subs	w19, w19, #0x1
0000000000446460	b.ne	0x446450
0000000000446464	b	0x44646c
0000000000446468	mov	w21, #0x0
000000000044646c	and	w0, w21, #0xff
0000000000446470	ldp	x29, x30, [sp, #0x20]
0000000000446474	ldp	x20, x19, [sp, #0x10]
0000000000446478	ldp	x22, x21, [sp], #0x30
000000000044647c	ret
```

### `BitStream::PushBits(unsigned char, int)`

- **符号原名**：`__ZN9BitStream8PushBitsEhi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000004464f8	stp	x22, x21, [sp, #-0x30]!
00000000004464fc	stp	x20, x19, [sp, #0x10]
0000000000446500	stp	x29, x30, [sp, #0x20]
0000000000446504	add	x29, sp, #0x20
0000000000446508	cmp	w2, #0x1
000000000044650c	b.lt	0x446534
0000000000446510	mov	x19, x2
0000000000446514	mov	x20, x1
0000000000446518	mov	x21, x0
000000000044651c	and	w1, w20, #0x1
0000000000446520	mov	x0, x21
0000000000446524	bl	__ZN9BitStream7PushBitEh
0000000000446528	ubfx	w20, w20, #1, #7
000000000044652c	subs	w19, w19, #0x1
0000000000446530	b.ne	0x44651c
0000000000446534	ldp	x29, x30, [sp, #0x20]
0000000000446538	ldp	x20, x19, [sp, #0x10]
000000000044653c	ldp	x22, x21, [sp], #0x30
0000000000446540	ret
```

