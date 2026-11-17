# 类反汇编规范：`ccComponentBond`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccComponentBond::IsLegal() const` | 19 | Medium |
| `ccComponentBond::GetBond() const` | 24 | Medium |
| `ccComponentBond::GetBond()` | 24 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccComponentBond::GetBond() const`

- **符号原名**：`__ZNK15ccComponentBond7GetBondEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000002ef2d4	stp	x20, x19, [sp, #-0x20]!
00000000002ef2d8	stp	x29, x30, [sp, #0x10]
00000000002ef2dc	add	x29, sp, #0x10
00000000002ef2e0	mov	x19, x0
00000000002ef2e4	ldr	x0, [x0]
00000000002ef2e8	cbz	x0, 0x2ef324
00000000002ef2ec	ldr	w20, [x19, #0x8]
00000000002ef2f0	tbnz	w20, #0x1f, 0x2ef324
00000000002ef2f4	ldr	x8, [x0]
00000000002ef2f8	ldr	x8, [x8, #0x138]
00000000002ef2fc	blr	x8
00000000002ef300	cmp	w0, w20
00000000002ef304	b.le	0x2ef324
00000000002ef308	ldr	x0, [x19]
00000000002ef30c	ldr	w1, [x19, #0x8]
00000000002ef310	ldr	x8, [x0]
00000000002ef314	ldr	x2, [x8, #0x1a0]
00000000002ef318	ldp	x29, x30, [sp, #0x10]
00000000002ef31c	ldp	x20, x19, [sp], #0x20
00000000002ef320	br	x2
00000000002ef324	mov	x0, #0x0
00000000002ef328	ldp	x29, x30, [sp, #0x10]
00000000002ef32c	ldp	x20, x19, [sp], #0x20
00000000002ef330	ret
```

### `ccComponentBond::GetBond()`

- **符号原名**：`__ZN15ccComponentBond7GetBondEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000002ef334	stp	x20, x19, [sp, #-0x20]!
00000000002ef338	stp	x29, x30, [sp, #0x10]
00000000002ef33c	add	x29, sp, #0x10
00000000002ef340	mov	x19, x0
00000000002ef344	ldr	x0, [x0]
00000000002ef348	cbz	x0, 0x2ef384
00000000002ef34c	ldr	w20, [x19, #0x8]
00000000002ef350	tbnz	w20, #0x1f, 0x2ef384
00000000002ef354	ldr	x8, [x0]
00000000002ef358	ldr	x8, [x8, #0x138]
00000000002ef35c	blr	x8
00000000002ef360	cmp	w0, w20
00000000002ef364	b.le	0x2ef384
00000000002ef368	ldr	x0, [x19]
00000000002ef36c	ldr	w1, [x19, #0x8]
00000000002ef370	ldr	x8, [x0]
00000000002ef374	ldr	x2, [x8, #0x1a0]
00000000002ef378	ldp	x29, x30, [sp, #0x10]
00000000002ef37c	ldp	x20, x19, [sp], #0x20
00000000002ef380	br	x2
00000000002ef384	mov	x0, #0x0
00000000002ef388	ldp	x29, x30, [sp, #0x10]
00000000002ef38c	ldp	x20, x19, [sp], #0x20
00000000002ef390	ret
```

### `ccComponentBond::IsLegal() const`

- **符号原名**：`__ZNK15ccComponentBond7IsLegalEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000002ef288	stp	x20, x19, [sp, #-0x20]!
00000000002ef28c	stp	x29, x30, [sp, #0x10]
00000000002ef290	add	x29, sp, #0x10
00000000002ef294	mov	x8, x0
00000000002ef298	ldr	x0, [x0]
00000000002ef29c	cbz	x0, 0x2ef2c8
00000000002ef2a0	ldr	w19, [x8, #0x8]
00000000002ef2a4	tbnz	w19, #0x1f, 0x2ef2c4
00000000002ef2a8	ldr	x8, [x0]
00000000002ef2ac	ldr	x8, [x8, #0x138]
00000000002ef2b0	blr	x8
00000000002ef2b4	cmp	w0, w19
00000000002ef2b8	b.le	0x2ef2c4
00000000002ef2bc	mov	w0, #0x1
00000000002ef2c0	b	0x2ef2c8
00000000002ef2c4	mov	w0, #0x0
00000000002ef2c8	ldp	x29, x30, [sp, #0x10]
00000000002ef2cc	ldp	x20, x19, [sp], #0x20
00000000002ef2d0	ret
```

