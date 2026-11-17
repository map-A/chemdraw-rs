# 类反汇编规范：`UndoReactionMapping`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoReactionMapping::Perform()` | 72 | Complex |
| `UndoReactionMapping::~UndoReactionMapping()` | 1 | Trivial/Inline |
| `UndoReactionMapping::~UndoReactionMapping()` | 5 | Medium |
| `UndoReactionMapping::UndoReactionMapping(Page*, MappedAtomList, int)` | 55 | Complex |
| `UndoReactionMapping::~UndoReactionMapping()` | 26 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoReactionMapping::Perform()`

- **符号原名**：`__ZN19UndoReactionMapping7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
00000000001b6dc8	sub	sp, sp, #0x90
00000000001b6dcc	stp	x24, x23, [sp, #0x50]
00000000001b6dd0	stp	x22, x21, [sp, #0x60]
00000000001b6dd4	stp	x20, x19, [sp, #0x70]
00000000001b6dd8	stp	x29, x30, [sp, #0x80]
00000000001b6ddc	add	x29, sp, #0x80
00000000001b6de0	mov	x19, x0
00000000001b6de4	ldr	x8, [x0, #0x18]
00000000001b6de8	ldr	x0, [x8, #0xdd0]
00000000001b6dec	bl	__ZNK10RxnMapList11SaveForUndoEv
00000000001b6df0	ldr	x8, [x19, #0x18]
00000000001b6df4	ldr	x21, [x8, #0xdd0]
00000000001b6df8	adrp	x23, 1237 ; 0x68b000
00000000001b6dfc	add	x23, x23, #0x698
00000000001b6e00	add	x8, x23, #0x10
00000000001b6e04	ldp	x9, x1, [x19, #0x28]
00000000001b6e08	stp	x8, x9, [sp, #0x8]
00000000001b6e0c	add	x22, sp, #0x8
00000000001b6e10	add	x20, x22, #0x10
00000000001b6e14	stp	xzr, xzr, [sp, #0x20]
00000000001b6e18	str	xzr, [sp, #0x18]
00000000001b6e1c	ldr	x2, [x19, #0x38]
00000000001b6e20	sub	x8, x2, x1
00000000001b6e24	asr	x8, x8, #3
00000000001b6e28	mov	x24, #-0x3333333333333334
00000000001b6e2c	movk	x24, #0xcccd
00000000001b6e30	mul	x3, x8, x24
00000000001b6e34	mov	x0, x20
00000000001b6e38	bl	__ZNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000001b6e3c	add	x22, x22, #0x28
00000000001b6e40	stp	xzr, xzr, [sp, #0x30]
00000000001b6e44	str	xzr, [sp, #0x40]
00000000001b6e48	ldp	x1, x2, [x19, #0x48]
00000000001b6e4c	sub	x8, x2, x1
00000000001b6e50	asr	x8, x8, #3
00000000001b6e54	mul	x3, x8, x24
00000000001b6e58	mov	x0, x22
00000000001b6e5c	bl	__ZNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000001b6e60	add	x1, sp, #0x8
00000000001b6e64	mov	x0, x21
00000000001b6e68	bl	__ZN10RxnMapList6SetMapE14MappedAtomList
00000000001b6e6c	add	x8, x23, #0x10
00000000001b6e70	str	x8, [sp, #0x8]
00000000001b6e74	stur	x22, [x29, #-0x38]
00000000001b6e78	sub	x0, x29, #0x38
00000000001b6e7c	bl	__ZNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001b6e80	stur	x20, [x29, #-0x38]
00000000001b6e84	sub	x0, x29, #0x38
00000000001b6e88	bl	__ZNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001b6e8c	ldr	x8, [x19, #0x18]
00000000001b6e90	ldr	x0, [x8, #0x8]
00000000001b6e94	ldr	x8, [x0]
00000000001b6e98	ldr	x8, [x8, #0x220]
00000000001b6e9c	mov	w1, #0xd
00000000001b6ea0	mov	w2, #0x0
00000000001b6ea4	blr	x8
00000000001b6ea8	ldp	x29, x30, [sp, #0x80]
00000000001b6eac	ldp	x20, x19, [sp, #0x70]
00000000001b6eb0	ldp	x22, x21, [sp, #0x60]
00000000001b6eb4	ldp	x24, x23, [sp, #0x50]
00000000001b6eb8	add	sp, sp, #0x90
00000000001b6ebc	ret
00000000001b6ec0	mov	x19, x0
00000000001b6ec4	add	x0, sp, #0x8
00000000001b6ec8	bl	__ZN14MappedAtomListD1Ev
00000000001b6ecc	b	0x1b6ee0
00000000001b6ed0	mov	x19, x0
00000000001b6ed4	stur	x20, [x29, #-0x38]
00000000001b6ed8	sub	x0, x29, #0x38
00000000001b6edc	bl	__ZNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001b6ee0	mov	x0, x19
00000000001b6ee4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoReactionMapping::UndoReactionMapping(Page*, MappedAtomList, int)`

- **符号原名**：`__ZN19UndoReactionMappingC2EP4Page14MappedAtomListi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
00000000001b9b24	sub	sp, sp, #0x40
00000000001b9b28	stp	x22, x21, [sp, #0x10]
00000000001b9b2c	stp	x20, x19, [sp, #0x20]
00000000001b9b30	stp	x29, x30, [sp, #0x30]
00000000001b9b34	add	x29, sp, #0x30
00000000001b9b38	mov	x20, x2
00000000001b9b3c	mov	x21, x1
00000000001b9b40	mov	x19, x0
00000000001b9b44	ldr	x1, [x1, #0x8]
00000000001b9b48	mov	x2, x3
00000000001b9b4c	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001b9b50	adrp	x8, 1234 ; 0x68b000
00000000001b9b54	add	x8, x8, #0x610
00000000001b9b58	str	x8, [x0]
00000000001b9b5c	adrp	x8, 1234 ; 0x68b000
00000000001b9b60	add	x8, x8, #0x698
00000000001b9b64	add	x8, x8, #0x10
00000000001b9b68	stp	x21, x8, [x0, #0x18]
00000000001b9b6c	ldr	x8, [x20, #0x8]
00000000001b9b70	str	x8, [x0, #0x28]
00000000001b9b74	mov	x21, x0
00000000001b9b78	str	xzr, [x21, #0x30]!
00000000001b9b7c	stp	xzr, xzr, [x0, #0x38]
00000000001b9b80	ldp	x1, x2, [x20, #0x10]
00000000001b9b84	sub	x8, x2, x1
00000000001b9b88	asr	x8, x8, #3
00000000001b9b8c	mov	x22, #-0x3333333333333334
00000000001b9b90	movk	x22, #0xcccd
00000000001b9b94	mul	x3, x8, x22
00000000001b9b98	mov	x0, x21
00000000001b9b9c	bl	__ZNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000001b9ba0	mov	x0, x19
00000000001b9ba4	str	xzr, [x0, #0x48]!
00000000001b9ba8	stp	xzr, xzr, [x0, #0x8]
00000000001b9bac	ldp	x1, x2, [x20, #0x28]
00000000001b9bb0	sub	x8, x2, x1
00000000001b9bb4	asr	x8, x8, #3
00000000001b9bb8	mul	x3, x8, x22
00000000001b9bbc	bl	__ZNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000001b9bc0	mov	x0, x19
00000000001b9bc4	ldp	x29, x30, [sp, #0x30]
00000000001b9bc8	ldp	x20, x19, [sp, #0x20]
00000000001b9bcc	ldp	x22, x21, [sp, #0x10]
00000000001b9bd0	add	sp, sp, #0x40
00000000001b9bd4	ret
00000000001b9bd8	mov	x20, x0
00000000001b9bdc	str	x21, [sp, #0x8]
00000000001b9be0	add	x0, sp, #0x8
00000000001b9be4	bl	__ZNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001b9be8	b	0x1b9bf0
00000000001b9bec	mov	x20, x0
00000000001b9bf0	mov	x0, x19
00000000001b9bf4	bl	__ZN11UndoCommandD2Ev
00000000001b9bf8	mov	x0, x20
00000000001b9bfc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoReactionMapping::~UndoReactionMapping()`

- **符号原名**：`__ZN19UndoReactionMappingD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000001b9fc8	sub	sp, sp, #0x30
00000000001b9fcc	stp	x20, x19, [sp, #0x10]
00000000001b9fd0	stp	x29, x30, [sp, #0x20]
00000000001b9fd4	add	x29, sp, #0x20
00000000001b9fd8	mov	x19, x0
00000000001b9fdc	adrp	x8, 1234 ; 0x68b000
00000000001b9fe0	add	x8, x8, #0x610
00000000001b9fe4	str	x8, [x0]
00000000001b9fe8	adrp	x8, 1234 ; 0x68b000
00000000001b9fec	add	x8, x8, #0x698
00000000001b9ff0	add	x8, x8, #0x10
00000000001b9ff4	str	x8, [x0, #0x20]
00000000001b9ff8	add	x8, x0, #0x48
00000000001b9ffc	str	x8, [sp, #0x8]
00000000001ba000	add	x0, sp, #0x8
00000000001ba004	bl	__ZNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001ba008	add	x8, x19, #0x30
00000000001ba00c	str	x8, [sp, #0x8]
00000000001ba010	add	x0, sp, #0x8
00000000001ba014	bl	__ZNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001ba018	mov	x0, x19
00000000001ba01c	bl	__ZN11UndoCommandD2Ev
00000000001ba020	ldp	x29, x30, [sp, #0x20]
00000000001ba024	ldp	x20, x19, [sp, #0x10]
00000000001ba028	add	sp, sp, #0x30
00000000001ba02c	ret
```

### `UndoReactionMapping::~UndoReactionMapping()`

- **符号原名**：`__ZN19UndoReactionMappingD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001b94c4	stp	x29, x30, [sp, #-0x10]!
00000000001b94c8	mov	x29, sp
00000000001b94cc	bl	__ZN19UndoReactionMappingD2Ev
00000000001b94d0	ldp	x29, x30, [sp], #0x10
00000000001b94d4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

