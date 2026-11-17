# 类反汇编规范：`MDLAtomProperty`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLAtomProperty::Add(int, int)` | 100 | Complex |
| `MDLAtomProperty::str() const` | 161 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLAtomProperty::str() const`

- **符号原名**：`__ZNK15MDLAtomProperty3strEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：161 行

```asm
000000000017cdcc	sub	sp, sp, #0x190
000000000017cdd0	stp	x28, x27, [sp, #0x130]
000000000017cdd4	stp	x26, x25, [sp, #0x140]
000000000017cdd8	stp	x24, x23, [sp, #0x150]
000000000017cddc	stp	x22, x21, [sp, #0x160]
000000000017cde0	stp	x20, x19, [sp, #0x170]
000000000017cde4	stp	x29, x30, [sp, #0x180]
000000000017cde8	add	x29, sp, #0x180
000000000017cdec	mov	x20, x0
000000000017cdf0	mov	x0, x8
000000000017cdf4	ldp	x8, x9, [x20, #0x20]
000000000017cdf8	cmp	x8, x9
000000000017cdfc	b.eq	0x17cfe8
000000000017ce00	str	x0, [sp]
000000000017ce04	sub	x8, x9, x8
000000000017ce08	lsr	x8, x8, #2
000000000017ce0c	ldp	w9, w10, [x20, #0x18]
000000000017ce10	add	w9, w9, #0x1
000000000017ce14	sdiv	w8, w8, w9
000000000017ce18	sdiv	w9, w8, w10
000000000017ce1c	msub	w8, w9, w10, w8
000000000017ce20	cmp	w8, #0x0
000000000017ce24	cinc	w23, w9, ne
000000000017ce28	add	x0, sp, #0x20
000000000017ce2c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000017ce30	cmp	w23, #0x1
000000000017ce34	b.lt	0x17cf58
000000000017ce38	mov	w19, #0x0
000000000017ce3c	ldr	x25, [x20, #0x20]
000000000017ce40	adrp	x21, 1951 ; 0x91b000
000000000017ce44	add	x21, x21, #0x9cd ; literal pool for: "M  "
000000000017ce48	mov	w26, #0x3
000000000017ce4c	add	x27, sp, #0x8
000000000017ce50	adrp	x22, 1945 ; 0x915000
000000000017ce54	add	x22, x22, #0x6c1 ; literal pool for: " "
000000000017ce58	add	x0, sp, #0x20
000000000017ce5c	mov	x1, x21
000000000017ce60	mov	w2, #0x3
000000000017ce64	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000017ce68	ldrb	w8, [x20, #0x17]
000000000017ce6c	sxtb	w9, w8
000000000017ce70	ldp	x10, x11, [x20]
000000000017ce74	cmp	w9, #0x0
000000000017ce78	csel	x1, x10, x20, lt
000000000017ce7c	csel	x2, x11, x8, lt
000000000017ce80	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000017ce84	ldp	w9, w8, [x20, #0x18]
000000000017ce88	add	w9, w9, #0x1
000000000017ce8c	mul	w8, w9, w8
000000000017ce90	add	w28, w19, #0x1
000000000017ce94	mul	w10, w8, w28
000000000017ce98	ldp	x12, x11, [x20, #0x20]
000000000017ce9c	sub	x11, x11, x12
000000000017cea0	lsr	x11, x11, #2
000000000017cea4	msub	w12, w8, w19, w11
000000000017cea8	cmp	w10, w11
000000000017ceac	csel	w19, w12, w8, gt
000000000017ceb0	ldr	x8, [sp, #0x20]
000000000017ceb4	ldur	x8, [x8, #-0x18]
000000000017ceb8	add	x10, sp, #0x20
000000000017cebc	add	x8, x10, x8
000000000017cec0	str	x26, [x8, #0x18]
000000000017cec4	sdiv	w1, w19, w9
000000000017cec8	add	x0, sp, #0x20
000000000017cecc	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000017ced0	cmp	w19, #0x1
000000000017ced4	b.lt	0x17cf14
000000000017ced8	mov	w24, #0x0
000000000017cedc	add	x0, sp, #0x20
000000000017cee0	mov	x1, x22
000000000017cee4	mov	w2, #0x1
000000000017cee8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000017ceec	ldr	x8, [x0]
000000000017cef0	ldur	x8, [x8, #-0x18]
000000000017cef4	add	x8, x0, x8
000000000017cef8	str	x26, [x8, #0x18]
000000000017cefc	ldr	w1, [x25]
000000000017cf00	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000017cf04	add	w24, w24, #0x1
000000000017cf08	add	x25, x25, #0x4
000000000017cf0c	cmp	w24, w19
000000000017cf10	b.lt	0x17cedc
000000000017cf14	add	x8, sp, #0x8
000000000017cf18	bl	__Z10GetTextEOLv
000000000017cf1c	ldrb	w8, [sp, #0x1f]
000000000017cf20	sxtb	w9, w8
000000000017cf24	ldp	x10, x11, [sp, #0x8]
000000000017cf28	cmp	w9, #0x0
000000000017cf2c	csel	x1, x10, x27, lt
000000000017cf30	csel	x2, x11, x8, lt
000000000017cf34	add	x0, sp, #0x20
000000000017cf38	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000017cf3c	ldrsb	w8, [sp, #0x1f]
000000000017cf40	tbz	w8, #0x1f, 0x17cf4c
000000000017cf44	ldr	x0, [sp, #0x8]
000000000017cf48	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017cf4c	mov	x19, x28
000000000017cf50	cmp	w28, w23
000000000017cf54	b.ne	0x17ce58
000000000017cf58	add	x8, sp, #0x20
000000000017cf5c	add	x20, x8, #0x8
000000000017cf60	ldr	x8, [sp]
000000000017cf64	mov	x0, x20
000000000017cf68	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000017cf6c	adrp	x19, 2140 ; 0x9d8000
000000000017cf70	add	x19, x19, #0x6c8
000000000017cf74	ldr	x8, [x19]
000000000017cf78	str	x8, [sp, #0x20]
000000000017cf7c	ldr	x9, [x19, #0x18]
000000000017cf80	ldur	x8, [x8, #-0x18]
000000000017cf84	add	x21, sp, #0x20
000000000017cf88	str	x9, [x21, x8]
000000000017cf8c	adrp	x8, 2140 ; 0x9d8000
000000000017cf90	add	x8, x8, #0x750
000000000017cf94	add	x8, x8, #0x10
000000000017cf98	str	x8, [sp, #0x28]
000000000017cf9c	ldrsb	w8, [sp, #0x7f]
000000000017cfa0	tbz	w8, #0x1f, 0x17cfac
000000000017cfa4	ldr	x0, [sp, #0x68]
000000000017cfa8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017cfac	mov	x0, x20
000000000017cfb0	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000017cfb4	add	x1, x19, #0x8
000000000017cfb8	add	x0, sp, #0x20
000000000017cfbc	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000017cfc0	add	x0, x21, #0x70
000000000017cfc4	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000017cfc8	ldp	x29, x30, [sp, #0x180]
000000000017cfcc	ldp	x20, x19, [sp, #0x170]
000000000017cfd0	ldp	x22, x21, [sp, #0x160]
000000000017cfd4	ldp	x24, x23, [sp, #0x150]
000000000017cfd8	ldp	x26, x25, [sp, #0x140]
000000000017cfdc	ldp	x28, x27, [sp, #0x130]
000000000017cfe0	add	sp, sp, #0x190
000000000017cfe4	ret
000000000017cfe8	adrp	x1, 1945 ; 0x915000
000000000017cfec	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000017cff0	ldp	x29, x30, [sp, #0x180]
000000000017cff4	ldp	x20, x19, [sp, #0x170]
000000000017cff8	ldp	x22, x21, [sp, #0x160]
000000000017cffc	ldp	x24, x23, [sp, #0x150]
000000000017d000	ldp	x26, x25, [sp, #0x140]
000000000017d004	ldp	x28, x27, [sp, #0x130]
000000000017d008	add	sp, sp, #0x190
000000000017d00c	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000017d010	b	0x17d03c
000000000017d014	mov	x19, x0
000000000017d018	ldrsb	w8, [sp, #0x1f]
000000000017d01c	tbz	w8, #0x1f, 0x17d040
000000000017d020	ldr	x0, [sp, #0x8]
000000000017d024	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017d028	b	0x17d040
000000000017d02c	b	0x17d03c
000000000017d030	b	0x17d03c
000000000017d034	b	0x17d03c
000000000017d038	b	0x17d03c
000000000017d03c	mov	x19, x0
000000000017d040	add	x0, sp, #0x20
000000000017d044	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000017d048	mov	x0, x19
000000000017d04c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLAtomProperty::Add(int, int)`

- **符号原名**：`__ZN15MDLAtomProperty3AddEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：100 行

```asm
000000000017cc3c	stp	x24, x23, [sp, #-0x40]!
000000000017cc40	stp	x22, x21, [sp, #0x10]
000000000017cc44	stp	x20, x19, [sp, #0x20]
000000000017cc48	stp	x29, x30, [sp, #0x30]
000000000017cc4c	add	x29, sp, #0x30
000000000017cc50	mov	x20, x2
000000000017cc54	mov	x23, x1
000000000017cc58	mov	x19, x0
000000000017cc5c	mov	x21, x0
000000000017cc60	ldr	x9, [x21, #0x30]!
000000000017cc64	sub	x22, x21, #0x10
000000000017cc68	ldur	x10, [x21, #-0x8]
000000000017cc6c	cmp	x10, x9
000000000017cc70	b.eq	0x17cc84
000000000017cc74	str	w23, [x10], #0x4
000000000017cc78	str	x10, [x19, #0x28]
000000000017cc7c	mov	x8, x10
000000000017cc80	b	0x17cd0c
000000000017cc84	ldr	x0, [x22]
000000000017cc88	sub	x8, x10, x0
000000000017cc8c	asr	x24, x8, #2
000000000017cc90	add	x9, x24, #0x1
000000000017cc94	lsr	x11, x9, #62
000000000017cc98	cbnz	x11, 0x17cdc4
000000000017cc9c	asr	x11, x8, #1
000000000017cca0	cmp	x11, x9
000000000017cca4	csel	x9, x11, x9, hi
000000000017cca8	mov	x11, #0x7ffffffffffffffc
000000000017ccac	mov	x12, #0x3fffffffffffffff
000000000017ccb0	cmp	x8, x11
000000000017ccb4	csel	x1, x9, x12, lo
000000000017ccb8	cbz	x1, 0x17ccd0
000000000017ccbc	mov	x0, x21
000000000017ccc0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000017ccc4	mov	x8, x0
000000000017ccc8	ldp	x0, x10, [x19, #0x20]
000000000017cccc	b	0x17ccd4
000000000017ccd0	mov	x8, #0x0
000000000017ccd4	add	x11, x8, x24, lsl #2
000000000017ccd8	add	x9, x8, x1, lsl #2
000000000017ccdc	mov	x8, x11
000000000017cce0	str	w23, [x8], #0x4
000000000017cce4	cmp	x10, x0
000000000017cce8	b.eq	0x17ccf8
000000000017ccec	ldr	w12, [x10, #-0x4]!
000000000017ccf0	str	w12, [x11, #-0x4]!
000000000017ccf4	b	0x17cce4
000000000017ccf8	stp	x11, x8, [x19, #0x20]
000000000017ccfc	str	x9, [x19, #0x30]
000000000017cd00	cbz	x0, 0x17cd0c
000000000017cd04	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017cd08	ldp	x8, x9, [x19, #0x28]
000000000017cd0c	cmp	x8, x9
000000000017cd10	b.eq	0x17cd30
000000000017cd14	str	w20, [x8], #0x4
000000000017cd18	str	x8, [x19, #0x28]
000000000017cd1c	ldp	x29, x30, [sp, #0x30]
000000000017cd20	ldp	x20, x19, [sp, #0x20]
000000000017cd24	ldp	x22, x21, [sp, #0x10]
000000000017cd28	ldp	x24, x23, [sp], #0x40
000000000017cd2c	ret
000000000017cd30	ldr	x0, [x22]
000000000017cd34	sub	x8, x9, x0
000000000017cd38	asr	x23, x8, #2
000000000017cd3c	add	x10, x23, #0x1
000000000017cd40	lsr	x11, x10, #62
000000000017cd44	cbnz	x11, 0x17cdc4
000000000017cd48	asr	x11, x8, #1
000000000017cd4c	cmp	x11, x10
000000000017cd50	csel	x10, x11, x10, hi
000000000017cd54	mov	x11, #0x7ffffffffffffffc
000000000017cd58	mov	x12, #0x3fffffffffffffff
000000000017cd5c	cmp	x8, x11
000000000017cd60	csel	x1, x10, x12, lo
000000000017cd64	cbz	x1, 0x17cd7c
000000000017cd68	mov	x0, x21
000000000017cd6c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000017cd70	mov	x8, x0
000000000017cd74	ldp	x0, x9, [x19, #0x20]
000000000017cd78	b	0x17cd80
000000000017cd7c	mov	x8, #0x0
000000000017cd80	add	x10, x8, x23, lsl #2
000000000017cd84	add	x8, x8, x1, lsl #2
000000000017cd88	mov	x11, x10
000000000017cd8c	str	w20, [x11], #0x4
000000000017cd90	cmp	x9, x0
000000000017cd94	b.eq	0x17cda4
000000000017cd98	ldr	w12, [x9, #-0x4]!
000000000017cd9c	str	w12, [x10, #-0x4]!
000000000017cda0	b	0x17cd90
000000000017cda4	stp	x10, x11, [x19, #0x20]
000000000017cda8	str	x8, [x19, #0x30]
000000000017cdac	cbz	x0, 0x17cd1c
000000000017cdb0	ldp	x29, x30, [sp, #0x30]
000000000017cdb4	ldp	x20, x19, [sp, #0x20]
000000000017cdb8	ldp	x22, x21, [sp, #0x10]
000000000017cdbc	ldp	x24, x23, [sp], #0x40
000000000017cdc0	b	0x889280 ; symbol stub for: __ZdlPv
000000000017cdc4	mov	x0, x22
000000000017cdc8	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
```

