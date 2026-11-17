# 类反汇编规范：`UndoDeleteTag`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDeleteTag::Perform()` | 84 | Complex |
| `UndoDeleteTag::~UndoDeleteTag()` | 16 | Medium |
| `UndoDeleteTag::~UndoDeleteTag()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDeleteTag::Perform()`

- **符号原名**：`__ZN13UndoDeleteTag7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：84 行

```asm
000000000027eca0	stp	x22, x21, [sp, #-0x30]!
000000000027eca4	stp	x20, x19, [sp, #0x10]
000000000027eca8	stp	x29, x30, [sp, #0x20]
000000000027ecac	add	x29, sp, #0x20
000000000027ecb0	mov	x19, x0
000000000027ecb4	ldr	x8, [x0, #0x18]
000000000027ecb8	ldr	x20, [x8, #0x2a0]
000000000027ecbc	cbz	x20, 0x27edc8
000000000027ecc0	add	x1, x8, #0x248
000000000027ecc4	mov	x0, x20
000000000027ecc8	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000027eccc	ldr	x2, [x19, #0x18]
000000000027ecd0	cmp	x0, x2
000000000027ecd4	b.eq	0x27ed28
000000000027ecd8	add	x1, x2, #0x248
000000000027ecdc	ldr	x8, [x20]
000000000027ece0	ldr	x8, [x8, #0x150]
000000000027ece4	mov	x0, x20
000000000027ece8	mov	w3, #0x0
000000000027ecec	blr	x8
000000000027ecf0	adrp	x1, 1045 ; 0x693000
000000000027ecf4	add	x1, x1, #0x818
000000000027ecf8	adrp	x2, 1047 ; 0x695000
000000000027ecfc	add	x2, x2, #0xa68
000000000027ed00	mov	x0, x20
000000000027ed04	mov	x3, #0x0
000000000027ed08	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000027ed0c	ldr	x20, [x19, #0x18]
000000000027ed10	add	x8, x20, #0x248
000000000027ed14	ldrsb	w9, [x20, #0x25f]
000000000027ed18	tbnz	w9, #0x1f, 0x27ed38
000000000027ed1c	cmp	w9, #0x6
000000000027ed20	b.eq	0x27ed48
000000000027ed24	b	0x27ed80
000000000027ed28	ldr	x8, [x0]
000000000027ed2c	ldr	x8, [x8, #0x270]
000000000027ed30	blr	x8
000000000027ed34	b	0x27edc8
000000000027ed38	ldr	x9, [x20, #0x250]
000000000027ed3c	cmp	x9, #0x6
000000000027ed40	b.ne	0x27ed80
000000000027ed44	ldr	x8, [x8]
000000000027ed48	ldr	w9, [x8]
000000000027ed4c	mov	w10, #0x756e
000000000027ed50	movk	w10, #0x626d, lsl #16
000000000027ed54	eor	w9, w9, w10
000000000027ed58	ldrh	w8, [x8, #0x4]
000000000027ed5c	mov	w10, #0x7265
000000000027ed60	eor	w8, w8, w10
000000000027ed64	orr	w8, w9, w8
000000000027ed68	cmp	w8, #0x0
000000000027ed6c	ccmp	x0, #0x0, #0x4, eq
000000000027ed70	b.eq	0x27ed80
000000000027ed74	add	x1, x20, #0xf0
000000000027ed78	bl	__ZN6CDAtom13SetAtomNumberERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000027ed7c	ldr	x20, [x19, #0x18]
000000000027ed80	mov	w0, #0x20
000000000027ed84	bl	0x5759bc ; symbol stub for: __Znwm
000000000027ed88	mov	x21, x0
000000000027ed8c	ldr	x8, [x20, #0x70]
000000000027ed90	ldr	x1, [x8, #0x8]
000000000027ed94	mov	w2, #0xcf
000000000027ed98	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000027ed9c	adrp	x8, 1049 ; 0x697000
000000000027eda0	add	x8, x8, #0x618
000000000027eda4	add	x8, x8, #0x10
000000000027eda8	str	x8, [x21]
000000000027edac	str	x20, [x21, #0x18]
000000000027edb0	ldr	x8, [x20]
000000000027edb4	ldr	x8, [x8, #0x1c8]
000000000027edb8	mov	x0, x20
000000000027edbc	mov	x1, x21
000000000027edc0	mov	w2, #0x1
000000000027edc4	blr	x8
000000000027edc8	str	xzr, [x19, #0x18]
000000000027edcc	ldp	x29, x30, [sp, #0x20]
000000000027edd0	ldp	x20, x19, [sp, #0x10]
000000000027edd4	ldp	x22, x21, [sp], #0x30
000000000027edd8	ret
000000000027eddc	mov	x19, x0
000000000027ede0	mov	x0, x21
000000000027ede4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027ede8	mov	x0, x19
000000000027edec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeleteTag::~UndoDeleteTag()`

- **符号原名**：`__ZN13UndoDeleteTagD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000280fec	stp	x20, x19, [sp, #-0x20]!
0000000000280ff0	stp	x29, x30, [sp, #0x10]
0000000000280ff4	add	x29, sp, #0x10
0000000000280ff8	mov	x19, x0
0000000000280ffc	adrp	x8, 1047 ; 0x697000
0000000000281000	add	x8, x8, #0x560
0000000000281004	str	x8, [x0]
0000000000281008	ldr	x0, [x0, #0x18]
000000000028100c	cbz	x0, 0x28101c
0000000000281010	ldr	x8, [x0]
0000000000281014	ldr	x8, [x8, #0x8]
0000000000281018	blr	x8
000000000028101c	mov	x0, x19
0000000000281020	bl	__ZN11UndoCommandD2Ev
0000000000281024	ldp	x29, x30, [sp, #0x10]
0000000000281028	ldp	x20, x19, [sp], #0x20
000000000028102c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoDeleteTag::~UndoDeleteTag()`

- **符号原名**：`__ZN13UndoDeleteTagD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000280fac	stp	x20, x19, [sp, #-0x20]!
0000000000280fb0	stp	x29, x30, [sp, #0x10]
0000000000280fb4	add	x29, sp, #0x10
0000000000280fb8	mov	x19, x0
0000000000280fbc	adrp	x8, 1047 ; 0x697000
0000000000280fc0	add	x8, x8, #0x560
0000000000280fc4	str	x8, [x0]
0000000000280fc8	ldr	x0, [x0, #0x18]
0000000000280fcc	cbz	x0, 0x280fdc
0000000000280fd0	ldr	x8, [x0]
0000000000280fd4	ldr	x8, [x8, #0x8]
0000000000280fd8	blr	x8
0000000000280fdc	mov	x0, x19
0000000000280fe0	ldp	x29, x30, [sp, #0x10]
0000000000280fe4	ldp	x20, x19, [sp], #0x20
0000000000280fe8	b	__ZN11UndoCommandD2Ev
```

