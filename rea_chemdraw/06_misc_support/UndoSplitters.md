# 类反汇编规范：`UndoSplitters`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoSplitters::Perform()` | 28 | Medium |
| `UndoSplitters::~UndoSplitters()` | 18 | Medium |
| `UndoSplitters::~UndoSplitters()` | 19 | Medium |
| `UndoSplitters::UndoSplitters(Page*, int)` | 33 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoSplitters::UndoSplitters(Page*, int)`

- **符号原名**：`__ZN13UndoSplittersC2EP4Pagei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
00000000002b8b24	stp	x20, x19, [sp, #-0x20]!
00000000002b8b28	stp	x29, x30, [sp, #0x10]
00000000002b8b2c	add	x29, sp, #0x10
00000000002b8b30	mov	x20, x1
00000000002b8b34	mov	x19, x0
00000000002b8b38	ldr	x1, [x1, #0x8]
00000000002b8b3c	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000002b8b40	adrp	x8, 994 ; 0x69a000
00000000002b8b44	add	x8, x8, #0xbb8
00000000002b8b48	str	x8, [x0]
00000000002b8b4c	str	x20, [x0, #0x18]
00000000002b8b50	mov	x0, x20
00000000002b8b54	bl	__ZNK4Page12GetSplittersEv
00000000002b8b58	mov	x8, x19
00000000002b8b5c	str	xzr, [x8, #0x20]!
00000000002b8b60	stp	xzr, xzr, [x8, #0x8]
00000000002b8b64	ldp	x1, x2, [x0]
00000000002b8b68	sub	x9, x2, x1
00000000002b8b6c	asr	x9, x9, #3
00000000002b8b70	mov	x10, #-0x5555555555555556
00000000002b8b74	movk	x10, #0xaaab
00000000002b8b78	mul	x3, x9, x10
00000000002b8b7c	mov	x0, x8
00000000002b8b80	bl	__ZNSt3__16vectorI8SplitterNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000002b8b84	mov	x0, x19
00000000002b8b88	ldp	x29, x30, [sp, #0x10]
00000000002b8b8c	ldp	x20, x19, [sp], #0x20
00000000002b8b90	ret
00000000002b8b94	mov	x20, x0
00000000002b8b98	mov	x0, x19
00000000002b8b9c	bl	__ZN11UndoCommandD2Ev
00000000002b8ba0	mov	x0, x20
00000000002b8ba4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoSplitters::Perform()`

- **符号原名**：`__ZN13UndoSplitters7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
00000000002b8a20	stp	x20, x19, [sp, #-0x20]!
00000000002b8a24	stp	x29, x30, [sp, #0x10]
00000000002b8a28	add	x29, sp, #0x10
00000000002b8a2c	mov	x19, x0
00000000002b8a30	mov	w0, #0x38
00000000002b8a34	bl	0x5759bc ; symbol stub for: __Znwm
00000000002b8a38	mov	x20, x0
00000000002b8a3c	ldr	x1, [x19, #0x18]
00000000002b8a40	ldr	w2, [x19, #0x8]
00000000002b8a44	bl	__ZN13UndoSplittersC2EP4Pagei
00000000002b8a48	mov	x0, x19
00000000002b8a4c	mov	x1, x20
00000000002b8a50	mov	w2, #0x1
00000000002b8a54	bl	__ZN11UndoCommand12UndoByObjectEPS_b
00000000002b8a58	ldr	x0, [x19, #0x18]
00000000002b8a5c	add	x1, x19, #0x20
00000000002b8a60	bl	__ZN4Page12SetSplittersERKNSt3__16vectorI8SplitterNS0_9allocatorIS2_EEEE
00000000002b8a64	ldr	x0, [x19, #0x10]
00000000002b8a68	ldr	x8, [x0]
00000000002b8a6c	ldr	x1, [x8, #0x38]
00000000002b8a70	ldp	x29, x30, [sp, #0x10]
00000000002b8a74	ldp	x20, x19, [sp], #0x20
00000000002b8a78	br	x1
00000000002b8a7c	mov	x19, x0
00000000002b8a80	mov	x0, x20
00000000002b8a84	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b8a88	mov	x0, x19
00000000002b8a8c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoSplitters::~UndoSplitters()`

- **符号原名**：`__ZN13UndoSplittersD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000002b8ad8	sub	sp, sp, #0x30
00000000002b8adc	stp	x20, x19, [sp, #0x10]
00000000002b8ae0	stp	x29, x30, [sp, #0x20]
00000000002b8ae4	add	x29, sp, #0x20
00000000002b8ae8	mov	x19, x0
00000000002b8aec	adrp	x8, 994 ; 0x69a000
00000000002b8af0	add	x8, x8, #0xbb8
00000000002b8af4	mov	x9, x0
00000000002b8af8	str	x8, [x9], #0x20
00000000002b8afc	str	x9, [sp, #0x8]
00000000002b8b00	add	x0, sp, #0x8
00000000002b8b04	bl	__ZNSt3__16vectorI8SplitterNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002b8b08	mov	x0, x19
00000000002b8b0c	bl	__ZN11UndoCommandD2Ev
00000000002b8b10	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b8b14	ldp	x29, x30, [sp, #0x20]
00000000002b8b18	ldp	x20, x19, [sp, #0x10]
00000000002b8b1c	add	sp, sp, #0x30
00000000002b8b20	ret
```

### `UndoSplitters::~UndoSplitters()`

- **符号原名**：`__ZN13UndoSplittersD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000002b8a90	sub	sp, sp, #0x30
00000000002b8a94	stp	x20, x19, [sp, #0x10]
00000000002b8a98	stp	x29, x30, [sp, #0x20]
00000000002b8a9c	add	x29, sp, #0x20
00000000002b8aa0	mov	x19, x0
00000000002b8aa4	adrp	x8, 994 ; 0x69a000
00000000002b8aa8	add	x8, x8, #0xbb8
00000000002b8aac	mov	x9, x0
00000000002b8ab0	str	x8, [x9], #0x20
00000000002b8ab4	str	x9, [sp, #0x8]
00000000002b8ab8	add	x0, sp, #0x8
00000000002b8abc	bl	__ZNSt3__16vectorI8SplitterNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002b8ac0	mov	x0, x19
00000000002b8ac4	bl	__ZN11UndoCommandD2Ev
00000000002b8ac8	ldp	x29, x30, [sp, #0x20]
00000000002b8acc	ldp	x20, x19, [sp, #0x10]
00000000002b8ad0	add	sp, sp, #0x30
00000000002b8ad4	ret
```

