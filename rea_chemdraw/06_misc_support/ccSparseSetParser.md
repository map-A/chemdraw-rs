# 类反汇编规范：`ccSparseSetParser`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccSparseSetParser::ccSparseSetParser(ccSparseSet const&, unsigned int, unsigned int)` | 67 | Complex |
| `ccSparseSetParser::ccSparseSetParser(ccSparseSet const&, unsigned int, unsigned int)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccSparseSetParser::ccSparseSetParser(ccSparseSet const&, unsigned int, unsigned int)`

- **符号原名**：`__ZN17ccSparseSetParserC2ERK11ccSparseSetjj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
00000000000924f8	sub	sp, sp, #0x50
00000000000924fc	stp	x24, x23, [sp, #0x10]
0000000000092500	stp	x22, x21, [sp, #0x20]
0000000000092504	stp	x20, x19, [sp, #0x30]
0000000000092508	stp	x29, x30, [sp, #0x40]
000000000009250c	add	x29, sp, #0x40
0000000000092510	mov	x20, x3
0000000000092514	mov	x22, x2
0000000000092518	mov	x21, x1
000000000009251c	mov	x19, x0
0000000000092520	str	x1, [x0, #0x18]
0000000000092524	mov	w23, #-0x1
0000000000092528	str	w23, [x0, #0x10]
000000000009252c	add	x2, sp, #0xf
0000000000092530	mov	x0, x1
0000000000092534	mov	x1, x22
0000000000092538	bl	__ZN11ccSparseSet8FindUnitEiRb
000000000009253c	ldr	x8, [x19, #0x18]
0000000000092540	ldr	x8, [x8]
0000000000092544	sub	x8, x0, x8
0000000000092548	lsr	x8, x8, #3
000000000009254c	str	w8, [x19, #0x4]
0000000000092550	ldrb	w9, [sp, #0xf]
0000000000092554	cbz	w9, 0x92564
0000000000092558	ldr	w9, [x0]
000000000009255c	cmp	w9, w22
0000000000092560	b.ne	0x9256c
0000000000092564	str	w23, [x19]
0000000000092568	b	0x92574
000000000009256c	add	w9, w8, #0x1
0000000000092570	stp	w8, w9, [x19]
0000000000092574	add	x2, sp, #0xe
0000000000092578	mov	x0, x21
000000000009257c	mov	x1, x20
0000000000092580	bl	__ZN11ccSparseSet8FindUnitEiRb
0000000000092584	ldr	x8, [x19, #0x18]
0000000000092588	ldr	x10, [x8]
000000000009258c	sub	x11, x0, x10
0000000000092590	lsr	x8, x11, #3
0000000000092594	str	w8, [x19, #0x8]
0000000000092598	ldr	w9, [x19]
000000000009259c	ldrb	w12, [sp, #0xe]
00000000000925a0	cbz	w12, 0x925c4
00000000000925a4	sbfx	x11, x11, #0, #35
00000000000925a8	ldr	w10, [x10, x11]
00000000000925ac	add	w10, w10, #0x1f
00000000000925b0	cmp	w10, w20
00000000000925b4	ccmp	w9, w8, #0x4, ne
00000000000925b8	b.ne	0x925e4
00000000000925bc	add	w10, w8, #0x1
00000000000925c0	str	w10, [x19, #0x8]
00000000000925c4	mov	w10, #-0x1
00000000000925c8	str	w10, [x19, #0xc]
00000000000925cc	cmp	w9, w8
00000000000925d0	b.ne	0x925e8
00000000000925d4	str	w8, [x19, #0x10]
00000000000925d8	mov	x8, #-0x1
00000000000925dc	stp	x8, x8, [x19]
00000000000925e0	b	0x925e8
00000000000925e4	str	w8, [x19, #0xc]
00000000000925e8	mov	x0, x19
00000000000925ec	ldp	x29, x30, [sp, #0x40]
00000000000925f0	ldp	x20, x19, [sp, #0x30]
00000000000925f4	ldp	x22, x21, [sp, #0x20]
00000000000925f8	ldp	x24, x23, [sp, #0x10]
00000000000925fc	add	sp, sp, #0x50
0000000000092600	ret
```

