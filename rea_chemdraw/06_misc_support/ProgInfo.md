# 类反汇编规范：`ProgInfo`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ProgInfo::AddValidProductAndLevel(ProdCode, LevCode)` | 62 | Complex |
| `ProgInfo::ProgInfo(ProdCode, LevCode, OfficeVer, OfficeVer, int, int, int)` | 29 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ProgInfo::AddValidProductAndLevel(ProdCode, LevCode)`

- **符号原名**：`__ZN8ProgInfo23AddValidProductAndLevelE8ProdCode7LevCode`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
0000000000438224	stp	x22, x21, [sp, #-0x30]!
0000000000438228	stp	x20, x19, [sp, #0x10]
000000000043822c	stp	x29, x30, [sp, #0x20]
0000000000438230	add	x29, sp, #0x20
0000000000438234	mov	x20, x2
0000000000438238	mov	x21, x1
000000000043823c	mov	x19, x0
0000000000438240	ldp	x9, x8, [x0]
0000000000438244	cmp	x9, x8
0000000000438248	b.ne	0x438250
000000000043824c	stp	w21, w20, [x19, #0x18]
0000000000438250	mov	x0, x19
0000000000438254	ldr	x10, [x0, #0x10]!
0000000000438258	cmp	x8, x10
000000000043825c	b.eq	0x438280
0000000000438260	mov	w9, w21
0000000000438264	bfi	x9, x20, #32, #32
0000000000438268	str	x9, [x8], #0x8
000000000043826c	str	x8, [x19, #0x8]
0000000000438270	ldp	x29, x30, [sp, #0x20]
0000000000438274	ldp	x20, x19, [sp, #0x10]
0000000000438278	ldp	x22, x21, [sp], #0x30
000000000043827c	ret
0000000000438280	sub	x8, x8, x9
0000000000438284	asr	x22, x8, #3
0000000000438288	add	x9, x22, #0x1
000000000043828c	lsr	x10, x9, #61
0000000000438290	cbnz	x10, 0x438314
0000000000438294	asr	x10, x8, #2
0000000000438298	cmp	x10, x9
000000000043829c	csel	x9, x10, x9, hi
00000000004382a0	mov	x10, #0x7ffffffffffffff8
00000000004382a4	mov	x11, #0x1fffffffffffffff
00000000004382a8	cmp	x8, x10
00000000004382ac	csel	x1, x9, x11, lo
00000000004382b0	cbz	x1, 0x4382bc
00000000004382b4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN8ProgInfo20ValidProductAndLevelEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000004382b8	b	0x4382c0
00000000004382bc	mov	x0, #0x0
00000000004382c0	add	x9, x0, x22, lsl #3
00000000004382c4	add	x8, x0, x1, lsl #3
00000000004382c8	mov	w11, w21
00000000004382cc	bfi	x11, x20, #32, #32
00000000004382d0	mov	x10, x9
00000000004382d4	str	x11, [x10], #0x8
00000000004382d8	ldp	x11, x0, [x19]
00000000004382dc	cmp	x0, x11
00000000004382e0	b.eq	0x4382f8
00000000004382e4	ldr	x12, [x0, #-0x8]!
00000000004382e8	str	x12, [x9, #-0x8]!
00000000004382ec	cmp	x0, x11
00000000004382f0	b.ne	0x4382e4
00000000004382f4	ldr	x0, [x19]
00000000004382f8	stp	x9, x10, [x19]
00000000004382fc	str	x8, [x19, #0x10]
0000000000438300	cbz	x0, 0x438270
0000000000438304	ldp	x29, x30, [sp, #0x20]
0000000000438308	ldp	x20, x19, [sp, #0x10]
000000000043830c	ldp	x22, x21, [sp], #0x30
0000000000438310	b	0x5759a4 ; symbol stub for: __ZdlPv
0000000000438314	mov	x0, x19
0000000000438318	bl	__ZNKSt3__16vectorIN8ProgInfo20ValidProductAndLevelENS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `ProgInfo::ProgInfo(ProdCode, LevCode, OfficeVer, OfficeVer, int, int, int)`

- **符号原名**：`__ZN8ProgInfoC2E8ProdCode7LevCode9OfficeVerS2_iii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
0000000000438f84	stp	x20, x19, [sp, #-0x20]!
0000000000438f88	stp	x29, x30, [sp, #0x10]
0000000000438f8c	add	x29, sp, #0x10
0000000000438f90	mov	x19, x0
0000000000438f94	stp	xzr, xzr, [x0]
0000000000438f98	str	xzr, [x0, #0x10]
0000000000438f9c	adrp	x8, 354 ; 0x59a000
0000000000438fa0	ldr	d0, [x8, #0xd00]
0000000000438fa4	str	d0, [x0, #0x18]
0000000000438fa8	stp	w3, w4, [x0, #0x20]
0000000000438fac	stp	w5, w6, [x0, #0x28]
0000000000438fb0	str	w7, [x0, #0x30]
0000000000438fb4	cmp	w1, #0x5b
0000000000438fb8	b.eq	0x438fcc
0000000000438fbc	cmp	w2, #0x7
0000000000438fc0	b.eq	0x438fcc
0000000000438fc4	mov	x0, x19
0000000000438fc8	bl	__ZN8ProgInfo23AddValidProductAndLevelE8ProdCode7LevCode
0000000000438fcc	mov	x0, x19
0000000000438fd0	ldp	x29, x30, [sp, #0x10]
0000000000438fd4	ldp	x20, x19, [sp], #0x20
0000000000438fd8	ret
0000000000438fdc	mov	x20, x0
0000000000438fe0	ldr	x0, [x19]
0000000000438fe4	cbz	x0, 0x438ff0
0000000000438fe8	str	x0, [x19, #0x8]
0000000000438fec	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000438ff0	mov	x0, x20
0000000000438ff4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

