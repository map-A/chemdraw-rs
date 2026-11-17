# 类反汇编规范：`UndoAddRemovePlasmidRegion`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoAddRemovePlasmidRegion::UndoAddRemovePlasmidRegion(CDPlasmidMap*, bool)` | 36 | Complex |
| `UndoAddRemovePlasmidRegion::~UndoAddRemovePlasmidRegion()` | 16 | Medium |
| `UndoAddRemovePlasmidRegion::~UndoAddRemovePlasmidRegion()` | 17 | Medium |
| `UndoAddRemovePlasmidRegion::Perform()` | 43 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoAddRemovePlasmidRegion::Perform()`

- **符号原名**：`__ZN26UndoAddRemovePlasmidRegion7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000003ebcc0	stp	x22, x21, [sp, #-0x30]!
00000000003ebcc4	stp	x20, x19, [sp, #0x10]
00000000003ebcc8	stp	x29, x30, [sp, #0x20]
00000000003ebccc	add	x29, sp, #0x20
00000000003ebcd0	mov	x19, x0
00000000003ebcd4	ldr	x20, [x0, #0x18]
00000000003ebcd8	mov	w0, #0x40
00000000003ebcdc	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ebce0	mov	x21, x0
00000000003ebce4	ldrb	w8, [x19, #0x38]
00000000003ebce8	cmp	w8, #0x0
00000000003ebcec	cset	w2, eq
00000000003ebcf0	mov	x1, x20
00000000003ebcf4	bl	__ZN26UndoAddRemovePlasmidRegionC2EP12CDPlasmidMapb
00000000003ebcf8	ldr	x8, [x20]
00000000003ebcfc	ldr	x8, [x8, #0x1c8]
00000000003ebd00	mov	x0, x20
00000000003ebd04	mov	x1, x21
00000000003ebd08	mov	w2, #0x1
00000000003ebd0c	blr	x8
00000000003ebd10	ldr	x0, [x19, #0x18]
00000000003ebd14	add	x1, x19, #0x20
00000000003ebd18	bl	__ZN12CDPlasmidMap10SetRegionsERKNSt3__16vectorIP15CDPlasmidRegionNS0_9allocatorIS3_EEEE
00000000003ebd1c	ldr	x0, [x19, #0x18]
00000000003ebd20	ldr	x8, [x0]
00000000003ebd24	ldr	x8, [x8, #0x348]
00000000003ebd28	blr	x8
00000000003ebd2c	ldr	x0, [x19, #0x18]
00000000003ebd30	ldr	x8, [x0]
00000000003ebd34	ldr	x8, [x8, #0xb0]
00000000003ebd38	blr	x8
00000000003ebd3c	ldr	x0, [x19, #0x18]
00000000003ebd40	ldr	x8, [x0]
00000000003ebd44	ldr	x1, [x8, #0x1c0]
00000000003ebd48	ldp	x29, x30, [sp, #0x20]
00000000003ebd4c	ldp	x20, x19, [sp, #0x10]
00000000003ebd50	ldp	x22, x21, [sp], #0x30
00000000003ebd54	br	x1
00000000003ebd58	mov	x19, x0
00000000003ebd5c	mov	x0, x21
00000000003ebd60	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ebd64	mov	x0, x19
00000000003ebd68	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoAddRemovePlasmidRegion::UndoAddRemovePlasmidRegion(CDPlasmidMap*, bool)`

- **符号原名**：`__ZN26UndoAddRemovePlasmidRegionC2EP12CDPlasmidMapb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000003ebbac	stp	x22, x21, [sp, #-0x30]!
00000000003ebbb0	stp	x20, x19, [sp, #0x10]
00000000003ebbb4	stp	x29, x30, [sp, #0x20]
00000000003ebbb8	add	x29, sp, #0x20
00000000003ebbbc	mov	x20, x2
00000000003ebbc0	mov	x21, x1
00000000003ebbc4	mov	x19, x0
00000000003ebbc8	ldr	x8, [x1, #0x70]
00000000003ebbcc	ldr	x1, [x8, #0x8]
00000000003ebbd0	mov	w8, #0xcf
00000000003ebbd4	mov	w9, #0xca
00000000003ebbd8	cmp	w2, #0x0
00000000003ebbdc	csel	w2, w9, w8, ne
00000000003ebbe0	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003ebbe4	adrp	x8, 699 ; 0x6a6000
00000000003ebbe8	add	x8, x8, #0x4c0
00000000003ebbec	add	x8, x8, #0x10
00000000003ebbf0	str	x8, [x0]
00000000003ebbf4	str	x21, [x0, #0x18]
00000000003ebbf8	stp	xzr, xzr, [x0, #0x28]
00000000003ebbfc	str	xzr, [x0, #0x20]!
00000000003ebc00	ldp	x1, x2, [x21, #0xf0]
00000000003ebc04	sub	x8, x2, x1
00000000003ebc08	asr	x3, x8, #3
00000000003ebc0c	bl	__ZNSt3__16vectorIP15CDPlasmidRegionNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000003ebc10	strb	w20, [x19, #0x38]
00000000003ebc14	mov	x0, x19
00000000003ebc18	ldp	x29, x30, [sp, #0x20]
00000000003ebc1c	ldp	x20, x19, [sp, #0x10]
00000000003ebc20	ldp	x22, x21, [sp], #0x30
00000000003ebc24	ret
00000000003ebc28	mov	x20, x0
00000000003ebc2c	mov	x0, x19
00000000003ebc30	bl	__ZN11UndoCommandD2Ev
00000000003ebc34	mov	x0, x20
00000000003ebc38	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoAddRemovePlasmidRegion::~UndoAddRemovePlasmidRegion()`

- **符号原名**：`__ZN26UndoAddRemovePlasmidRegionD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000003ebc7c	stp	x20, x19, [sp, #-0x20]!
00000000003ebc80	stp	x29, x30, [sp, #0x10]
00000000003ebc84	add	x29, sp, #0x10
00000000003ebc88	mov	x19, x0
00000000003ebc8c	adrp	x8, 699 ; 0x6a6000
00000000003ebc90	add	x8, x8, #0x4c0
00000000003ebc94	add	x8, x8, #0x10
00000000003ebc98	str	x8, [x0]
00000000003ebc9c	ldr	x0, [x0, #0x20]
00000000003ebca0	cbz	x0, 0x3ebcac
00000000003ebca4	str	x0, [x19, #0x28]
00000000003ebca8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ebcac	mov	x0, x19
00000000003ebcb0	bl	__ZN11UndoCommandD2Ev
00000000003ebcb4	ldp	x29, x30, [sp, #0x10]
00000000003ebcb8	ldp	x20, x19, [sp], #0x20
00000000003ebcbc	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoAddRemovePlasmidRegion::~UndoAddRemovePlasmidRegion()`

- **符号原名**：`__ZN26UndoAddRemovePlasmidRegionD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000003ebc3c	stp	x20, x19, [sp, #-0x20]!
00000000003ebc40	stp	x29, x30, [sp, #0x10]
00000000003ebc44	add	x29, sp, #0x10
00000000003ebc48	mov	x19, x0
00000000003ebc4c	adrp	x8, 699 ; 0x6a6000
00000000003ebc50	add	x8, x8, #0x4c0
00000000003ebc54	add	x8, x8, #0x10
00000000003ebc58	str	x8, [x0]
00000000003ebc5c	ldr	x0, [x0, #0x20]
00000000003ebc60	cbz	x0, 0x3ebc6c
00000000003ebc64	str	x0, [x19, #0x28]
00000000003ebc68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ebc6c	mov	x0, x19
00000000003ebc70	ldp	x29, x30, [sp, #0x10]
00000000003ebc74	ldp	x20, x19, [sp], #0x20
00000000003ebc78	b	__ZN11UndoCommandD2Ev
```

