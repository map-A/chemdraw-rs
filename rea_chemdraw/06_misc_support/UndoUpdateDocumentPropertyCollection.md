# 类反汇编规范：`UndoUpdateDocumentPropertyCollection`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoUpdateDocumentPropertyCollection::UndoUpdateDocumentPropertyCollection(DocumentMac&, DocumentPropertyCollection const&)` | 34 | Complex |
| `UndoUpdateDocumentPropertyCollection::UndoUpdateDocumentPropertyCollection(DocumentMac&, DocumentPropertyCollection const&)` | 1 | Trivial/Inline |
| `UndoUpdateDocumentPropertyCollection::Perform()` | 65 | Complex |
| `UndoUpdateDocumentPropertyCollection::~UndoUpdateDocumentPropertyCollection()` | 18 | Medium |
| `UndoUpdateDocumentPropertyCollection::~UndoUpdateDocumentPropertyCollection()` | 19 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoUpdateDocumentPropertyCollection::Perform()`

- **符号原名**：`__ZN36UndoUpdateDocumentPropertyCollection7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
0000000000349b58	sub	sp, sp, #0x50
0000000000349b5c	stp	x22, x21, [sp, #0x20]
0000000000349b60	stp	x20, x19, [sp, #0x30]
0000000000349b64	stp	x29, x30, [sp, #0x40]
0000000000349b68	add	x29, sp, #0x40
0000000000349b6c	mov	x19, x0
0000000000349b70	ldr	x8, [x0, #0x18]
0000000000349b74	stp	xzr, xzr, [sp, #0x8]
0000000000349b78	str	xzr, [sp]
0000000000349b7c	ldr	x1, [x8, #0x2c8]
0000000000349b80	ldr	x2, [x8, #0x2d0]
0000000000349b84	sub	x8, x2, x1
0000000000349b88	asr	x8, x8, #3
0000000000349b8c	mov	x9, #0x6db7
0000000000349b90	movk	x9, #0xb6db, lsl #16
0000000000349b94	movk	x9, #0xdb6d, lsl #32
0000000000349b98	movk	x9, #0x6db6, lsl #48
0000000000349b9c	mul	x3, x8, x9
0000000000349ba0	mov	x0, sp
0000000000349ba4	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000349ba8	ldr	x20, [x19, #0x18]
0000000000349bac	mov	w0, #0x38
0000000000349bb0	bl	0x5759bc ; symbol stub for: __Znwm
0000000000349bb4	mov	x21, x0
0000000000349bb8	mov	x2, sp
0000000000349bbc	mov	x1, x20
0000000000349bc0	bl	__ZN36UndoUpdateDocumentPropertyCollectionC2ER11DocumentMacRK26DocumentPropertyCollection
0000000000349bc4	mov	x0, x20
0000000000349bc8	mov	x1, x21
0000000000349bcc	mov	w2, #0x1
0000000000349bd0	bl	__ZN12DocumentBase12UndoByObjectEP11UndoCommandb
0000000000349bd4	ldr	x8, [x19, #0x18]
0000000000349bd8	add	x9, x19, #0x20
0000000000349bdc	add	x0, x8, #0x2c8
0000000000349be0	cmp	x0, x9
0000000000349be4	b.eq	0x349c0c
0000000000349be8	ldp	x1, x2, [x19, #0x20]
0000000000349bec	sub	x8, x2, x1
0000000000349bf0	asr	x8, x8, #3
0000000000349bf4	mov	x9, #0x6db7
0000000000349bf8	movk	x9, #0xb6db, lsl #16
0000000000349bfc	movk	x9, #0xdb6d, lsl #32
0000000000349c00	movk	x9, #0x6db6, lsl #48
0000000000349c04	mul	x3, x8, x9
0000000000349c08	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000349c0c	mov	x8, sp
0000000000349c10	str	x8, [sp, #0x18]
0000000000349c14	add	x0, sp, #0x18
0000000000349c18	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000349c1c	ldp	x29, x30, [sp, #0x40]
0000000000349c20	ldp	x20, x19, [sp, #0x30]
0000000000349c24	ldp	x22, x21, [sp, #0x20]
0000000000349c28	add	sp, sp, #0x50
0000000000349c2c	ret
0000000000349c30	mov	x19, x0
0000000000349c34	mov	x0, x21
0000000000349c38	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000349c3c	b	0x349c44
0000000000349c40	mov	x19, x0
0000000000349c44	mov	x8, sp
0000000000349c48	str	x8, [sp, #0x18]
0000000000349c4c	add	x0, sp, #0x18
0000000000349c50	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000349c54	mov	x0, x19
0000000000349c58	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoUpdateDocumentPropertyCollection::UndoUpdateDocumentPropertyCollection(DocumentMac&, DocumentPropertyCollection const&)`

- **符号原名**：`__ZN36UndoUpdateDocumentPropertyCollectionC2ER11DocumentMacRK26DocumentPropertyCollection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
0000000000349acc	stp	x22, x21, [sp, #-0x30]!
0000000000349ad0	stp	x20, x19, [sp, #0x10]
0000000000349ad4	stp	x29, x30, [sp, #0x20]
0000000000349ad8	add	x29, sp, #0x20
0000000000349adc	mov	x20, x2
0000000000349ae0	mov	x21, x1
0000000000349ae4	mov	x19, x0
0000000000349ae8	mov	w2, #0x120
0000000000349aec	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000349af0	adrp	x8, 854 ; 0x69f000
0000000000349af4	add	x8, x8, #0x350
0000000000349af8	str	x8, [x0]
0000000000349afc	str	x21, [x0, #0x18]
0000000000349b00	stp	xzr, xzr, [x0, #0x28]
0000000000349b04	str	xzr, [x0, #0x20]!
0000000000349b08	ldp	x1, x2, [x20]
0000000000349b0c	sub	x8, x2, x1
0000000000349b10	asr	x8, x8, #3
0000000000349b14	mov	x9, #0x6db7
0000000000349b18	movk	x9, #0xb6db, lsl #16
0000000000349b1c	movk	x9, #0xdb6d, lsl #32
0000000000349b20	movk	x9, #0x6db6, lsl #48
0000000000349b24	mul	x3, x8, x9
0000000000349b28	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000349b2c	mov	x0, x19
0000000000349b30	ldp	x29, x30, [sp, #0x20]
0000000000349b34	ldp	x20, x19, [sp, #0x10]
0000000000349b38	ldp	x22, x21, [sp], #0x30
0000000000349b3c	ret
0000000000349b40	mov	x20, x0
0000000000349b44	mov	x0, x19
0000000000349b48	bl	__ZN11UndoCommandD2Ev
0000000000349b4c	mov	x0, x20
0000000000349b50	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoUpdateDocumentPropertyCollection::~UndoUpdateDocumentPropertyCollection()`

- **符号原名**：`__ZN36UndoUpdateDocumentPropertyCollectionD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
0000000000349ca4	sub	sp, sp, #0x30
0000000000349ca8	stp	x20, x19, [sp, #0x10]
0000000000349cac	stp	x29, x30, [sp, #0x20]
0000000000349cb0	add	x29, sp, #0x20
0000000000349cb4	mov	x19, x0
0000000000349cb8	adrp	x8, 854 ; 0x69f000
0000000000349cbc	add	x8, x8, #0x350
0000000000349cc0	mov	x9, x0
0000000000349cc4	str	x8, [x9], #0x20
0000000000349cc8	str	x9, [sp, #0x8]
0000000000349ccc	add	x0, sp, #0x8
0000000000349cd0	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000349cd4	mov	x0, x19
0000000000349cd8	bl	__ZN11UndoCommandD2Ev
0000000000349cdc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000349ce0	ldp	x29, x30, [sp, #0x20]
0000000000349ce4	ldp	x20, x19, [sp, #0x10]
0000000000349ce8	add	sp, sp, #0x30
0000000000349cec	ret
```

### `UndoUpdateDocumentPropertyCollection::~UndoUpdateDocumentPropertyCollection()`

- **符号原名**：`__ZN36UndoUpdateDocumentPropertyCollectionD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
0000000000349c5c	sub	sp, sp, #0x30
0000000000349c60	stp	x20, x19, [sp, #0x10]
0000000000349c64	stp	x29, x30, [sp, #0x20]
0000000000349c68	add	x29, sp, #0x20
0000000000349c6c	mov	x19, x0
0000000000349c70	adrp	x8, 854 ; 0x69f000
0000000000349c74	add	x8, x8, #0x350
0000000000349c78	mov	x9, x0
0000000000349c7c	str	x8, [x9], #0x20
0000000000349c80	str	x9, [sp, #0x8]
0000000000349c84	add	x0, sp, #0x8
0000000000349c88	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000349c8c	mov	x0, x19
0000000000349c90	bl	__ZN11UndoCommandD2Ev
0000000000349c94	ldp	x29, x30, [sp, #0x20]
0000000000349c98	ldp	x20, x19, [sp, #0x10]
0000000000349c9c	add	sp, sp, #0x30
0000000000349ca0	ret
```

