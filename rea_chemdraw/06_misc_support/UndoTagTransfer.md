# 类反汇编规范：`UndoTagTransfer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoTagTransfer::UndoTagTransfer(CDObject*, CDObject*)` | 16 | Medium |
| `UndoTagTransfer::UndoTagTransfer(CDObject*, CDObject*)` | 16 | Medium |
| `UndoTagTransfer::Perform()` | 80 | Complex |
| `UndoTagTransfer::~UndoTagTransfer()` | 1 | Trivial/Inline |
| `UndoTagTransfer::~UndoTagTransfer()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoTagTransfer::Perform()`

- **符号原名**：`__ZN15UndoTagTransfer7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：80 行

```asm
00000000004cc084	stp	x22, x21, [sp, #-0x30]!
00000000004cc088	stp	x20, x19, [sp, #0x10]
00000000004cc08c	stp	x29, x30, [sp, #0x20]
00000000004cc090	add	x29, sp, #0x20
00000000004cc094	mov	x19, x0
00000000004cc098	mov	w0, #0x28
00000000004cc09c	bl	0x5759bc ; symbol stub for: __Znwm
00000000004cc0a0	mov	x20, x0
00000000004cc0a4	ldp	x22, x21, [x19, #0x18]
00000000004cc0a8	ldr	x8, [x21, #0x70]
00000000004cc0ac	ldr	x1, [x8, #0x8]
00000000004cc0b0	mov	w2, #0x121
00000000004cc0b4	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000004cc0b8	adrp	x8, 481 ; 0x6ad000
00000000004cc0bc	add	x8, x8, #0xbb0
00000000004cc0c0	str	x8, [x20]
00000000004cc0c4	stp	x21, x22, [x20, #0x18]
00000000004cc0c8	mov	x0, x19
00000000004cc0cc	mov	x1, x20
00000000004cc0d0	mov	w2, #0x1
00000000004cc0d4	bl	__ZN11UndoCommand12UndoByObjectEPS_b
00000000004cc0d8	ldp	x8, x9, [x19, #0x18]
00000000004cc0dc	add	x0, x8, #0xb0
00000000004cc0e0	add	x1, x9, #0xb0
00000000004cc0e4	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE4swapERS7_
00000000004cc0e8	ldr	x1, [x19, #0x18]
00000000004cc0ec	ldr	x20, [x1, #0xb0]
00000000004cc0f0	add	x8, x1, #0xb8
00000000004cc0f4	cmp	x20, x8
00000000004cc0f8	b.eq	0x4cc144
00000000004cc0fc	ldr	x0, [x20, #0x20]
00000000004cc100	bl	__ZN11CDObjectTag8SetOwnerEP8CDObject
00000000004cc104	ldr	x9, [x20, #0x8]
00000000004cc108	cbz	x9, 0x4cc11c
00000000004cc10c	mov	x8, x9
00000000004cc110	ldr	x9, [x9]
00000000004cc114	cbnz	x9, 0x4cc10c
00000000004cc118	b	0x4cc130
00000000004cc11c	ldr	x8, [x20, #0x10]
00000000004cc120	ldr	x9, [x8]
00000000004cc124	cmp	x9, x20
00000000004cc128	mov	x20, x8
00000000004cc12c	b.ne	0x4cc11c
00000000004cc130	ldr	x1, [x19, #0x18]
00000000004cc134	add	x9, x1, #0xb8
00000000004cc138	mov	x20, x8
00000000004cc13c	cmp	x8, x9
00000000004cc140	b.ne	0x4cc0fc
00000000004cc144	ldr	x1, [x19, #0x20]
00000000004cc148	ldr	x20, [x1, #0xb0]
00000000004cc14c	add	x8, x1, #0xb8
00000000004cc150	cmp	x20, x8
00000000004cc154	b.eq	0x4cc1a0
00000000004cc158	ldr	x0, [x20, #0x20]
00000000004cc15c	bl	__ZN11CDObjectTag8SetOwnerEP8CDObject
00000000004cc160	ldr	x9, [x20, #0x8]
00000000004cc164	cbz	x9, 0x4cc178
00000000004cc168	mov	x8, x9
00000000004cc16c	ldr	x9, [x9]
00000000004cc170	cbnz	x9, 0x4cc168
00000000004cc174	b	0x4cc18c
00000000004cc178	ldr	x8, [x20, #0x10]
00000000004cc17c	ldr	x9, [x8]
00000000004cc180	cmp	x9, x20
00000000004cc184	mov	x20, x8
00000000004cc188	b.ne	0x4cc178
00000000004cc18c	ldr	x1, [x19, #0x20]
00000000004cc190	add	x9, x1, #0xb8
00000000004cc194	mov	x20, x8
00000000004cc198	cmp	x8, x9
00000000004cc19c	b.ne	0x4cc158
00000000004cc1a0	ldp	x29, x30, [sp, #0x20]
00000000004cc1a4	ldp	x20, x19, [sp, #0x10]
00000000004cc1a8	ldp	x22, x21, [sp], #0x30
00000000004cc1ac	ret
00000000004cc1b0	mov	x19, x0
00000000004cc1b4	mov	x0, x20
00000000004cc1b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cc1bc	mov	x0, x19
00000000004cc1c0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoTagTransfer::UndoTagTransfer(CDObject*, CDObject*)`

- **符号原名**：`__ZN15UndoTagTransferC2EP8CDObjectS1_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000004cc004	stp	x20, x19, [sp, #-0x20]!
00000000004cc008	stp	x29, x30, [sp, #0x10]
00000000004cc00c	add	x29, sp, #0x10
00000000004cc010	mov	x19, x2
00000000004cc014	mov	x20, x1
00000000004cc018	ldr	x8, [x1, #0x70]
00000000004cc01c	ldr	x1, [x8, #0x8]
00000000004cc020	mov	w2, #0x121
00000000004cc024	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000004cc028	adrp	x8, 481 ; 0x6ad000
00000000004cc02c	add	x8, x8, #0xbb0
00000000004cc030	str	x8, [x0]
00000000004cc034	stp	x20, x19, [x0, #0x18]
00000000004cc038	ldp	x29, x30, [sp, #0x10]
00000000004cc03c	ldp	x20, x19, [sp], #0x20
00000000004cc040	ret
```

### `UndoTagTransfer::UndoTagTransfer(CDObject*, CDObject*)`

- **符号原名**：`__ZN15UndoTagTransferC1EP8CDObjectS1_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000004cc044	stp	x20, x19, [sp, #-0x20]!
00000000004cc048	stp	x29, x30, [sp, #0x10]
00000000004cc04c	add	x29, sp, #0x10
00000000004cc050	mov	x19, x2
00000000004cc054	mov	x20, x1
00000000004cc058	ldr	x8, [x1, #0x70]
00000000004cc05c	ldr	x1, [x8, #0x8]
00000000004cc060	mov	w2, #0x121
00000000004cc064	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000004cc068	adrp	x8, 481 ; 0x6ad000
00000000004cc06c	add	x8, x8, #0xbb0
00000000004cc070	str	x8, [x0]
00000000004cc074	stp	x20, x19, [x0, #0x18]
00000000004cc078	ldp	x29, x30, [sp, #0x10]
00000000004cc07c	ldp	x20, x19, [sp], #0x20
00000000004cc080	ret
```

### `UndoTagTransfer::~UndoTagTransfer()`

- **符号原名**：`__ZN15UndoTagTransferD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004cf354	stp	x29, x30, [sp, #-0x10]!
00000000004cf358	mov	x29, sp
00000000004cf35c	bl	__ZN11UndoCommandD2Ev
00000000004cf360	ldp	x29, x30, [sp], #0x10
00000000004cf364	b	0x5759a4 ; symbol stub for: __ZdlPv
```

