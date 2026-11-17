# 类反汇编规范：`AttenuationVector`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AttenuationVector::~AttenuationVector()` | 16 | Medium |
| `AttenuationVector::~AttenuationVector()` | 17 | Medium |
| `AttenuationVector::Prepare()` | 32 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AttenuationVector::Prepare()`

- **符号原名**：`__ZN17AttenuationVector7PrepareEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
000000000026a164	stp	d9, d8, [sp, #-0x40]!
000000000026a168	stp	x22, x21, [sp, #0x10]
000000000026a16c	stp	x20, x19, [sp, #0x20]
000000000026a170	stp	x29, x30, [sp, #0x30]
000000000026a174	add	x29, sp, #0x30
000000000026a178	mov	x19, x0
000000000026a17c	bl	__ZNK15FrequencyVector9NormalizeEv
000000000026a180	add	x0, x19, #0x48
000000000026a184	ldp	x9, x8, [x19, #0x10]
000000000026a188	sub	x8, x8, x9
000000000026a18c	sbfx	x1, x8, #2, #32
000000000026a190	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE6resizeEm
000000000026a194	ldp	x9, x8, [x19, #0x10]
000000000026a198	sub	x8, x8, x9
000000000026a19c	lsr	x9, x8, #2
000000000026a1a0	cmp	w9, #0x1
000000000026a1a4	b.lt	0x26a1d0
000000000026a1a8	ldr	x20, [x19, #0x28]
000000000026a1ac	ldr	x19, [x19, #0x48]
000000000026a1b0	ubfx	x21, x8, #2, #32
000000000026a1b4	fmov	d8, #-2.00000000
000000000026a1b8	ldr	d0, [x20], #0x8
000000000026a1bc	fmul	d0, d0, d8
000000000026a1c0	bl	0x8894d8 ; symbol stub for: _exp
000000000026a1c4	str	d0, [x19], #0x8
000000000026a1c8	subs	x21, x21, #0x1
000000000026a1cc	b.ne	0x26a1b8
000000000026a1d0	ldp	x29, x30, [sp, #0x30]
000000000026a1d4	ldp	x20, x19, [sp, #0x20]
000000000026a1d8	ldp	x22, x21, [sp, #0x10]
000000000026a1dc	ldp	d9, d8, [sp], #0x40
000000000026a1e0	ret
```

### `AttenuationVector::~AttenuationVector()`

- **符号原名**：`__ZN17AttenuationVectorD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000026a120	stp	x20, x19, [sp, #-0x20]!
000000000026a124	stp	x29, x30, [sp, #0x10]
000000000026a128	add	x29, sp, #0x10
000000000026a12c	mov	x19, x0
000000000026a130	adrp	x8, 1881 ; 0x9c3000
000000000026a134	add	x8, x8, #0x1f8
000000000026a138	add	x8, x8, #0x10
000000000026a13c	str	x8, [x0]
000000000026a140	ldr	x0, [x0, #0x48]
000000000026a144	cbz	x0, 0x26a150
000000000026a148	str	x0, [x19, #0x50]
000000000026a14c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000026a150	mov	x0, x19
000000000026a154	bl	__ZN15FrequencyVectorD2Ev
000000000026a158	ldp	x29, x30, [sp, #0x10]
000000000026a15c	ldp	x20, x19, [sp], #0x20
000000000026a160	b	0x889280 ; symbol stub for: __ZdlPv
```

### `AttenuationVector::~AttenuationVector()`

- **符号原名**：`__ZN17AttenuationVectorD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000026a090	stp	x20, x19, [sp, #-0x20]!
000000000026a094	stp	x29, x30, [sp, #0x10]
000000000026a098	add	x29, sp, #0x10
000000000026a09c	mov	x19, x0
000000000026a0a0	adrp	x8, 1881 ; 0x9c3000
000000000026a0a4	add	x8, x8, #0x1f8
000000000026a0a8	add	x8, x8, #0x10
000000000026a0ac	str	x8, [x0]
000000000026a0b0	ldr	x0, [x0, #0x48]
000000000026a0b4	cbz	x0, 0x26a0c0
000000000026a0b8	str	x0, [x19, #0x50]
000000000026a0bc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000026a0c0	mov	x0, x19
000000000026a0c4	ldp	x29, x30, [sp, #0x10]
000000000026a0c8	ldp	x20, x19, [sp], #0x20
000000000026a0cc	b	__ZN15FrequencyVectorD2Ev
```

