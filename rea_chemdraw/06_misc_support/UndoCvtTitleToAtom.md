# 类反汇编规范：`UndoCvtTitleToAtom`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoCvtTitleToAtom::Perform()` | 81 | Complex |
| `UndoCvtTitleToAtom::~UndoCvtTitleToAtom()` | 1 | Trivial/Inline |
| `UndoCvtTitleToAtom::~UndoCvtTitleToAtom()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoCvtTitleToAtom::Perform()`

- **符号原名**：`__ZN18UndoCvtTitleToAtom7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：81 行

```asm
000000000008b1f4	stp	x22, x21, [sp, #-0x30]!
000000000008b1f8	stp	x20, x19, [sp, #0x10]
000000000008b1fc	stp	x29, x30, [sp, #0x20]
000000000008b200	add	x29, sp, #0x20
000000000008b204	mov	x19, x0
000000000008b208	ldrb	w8, [x0, #0x18]
000000000008b20c	ldr	x1, [x0, #0x20]
000000000008b210	cbz	w8, 0x8b28c
000000000008b214	str	xzr, [x1, #0xf8]
000000000008b218	ldr	x0, [x19, #0x28]
000000000008b21c	mov	x1, #0x0
000000000008b220	bl	__ZN6CDText7SetAtomEP6CDAtom
000000000008b224	ldr	x0, [x19, #0x28]
000000000008b228	ldr	x1, [x0, #0x70]
000000000008b22c	ldr	x8, [x0]
000000000008b230	ldr	x8, [x8, #0x360]
000000000008b234	blr	x8
000000000008b238	ldrb	w8, [x19, #0x30]
000000000008b23c	cbz	w8, 0x8b24c
000000000008b240	ldr	x1, [x19, #0x20]
000000000008b244	ldr	x0, [x1, #0x70]
000000000008b248	bl	__ZN4Page12RemoveObjectEP8CDObject
000000000008b24c	ldr	x21, [x19, #0x28]
000000000008b250	mov	w0, #0x38
000000000008b254	bl	0x5759bc ; symbol stub for: __Znwm
000000000008b258	mov	x20, x0
000000000008b25c	ldr	x22, [x19, #0x20]
000000000008b260	ldrb	w19, [x19, #0x30]
000000000008b264	ldr	x8, [x22, #0x70]
000000000008b268	ldr	x1, [x8, #0x8]
000000000008b26c	mov	w2, #0xd2
000000000008b270	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000008b274	adrp	x8, 1524 ; 0x67f000
000000000008b278	add	x8, x8, #0xf20
000000000008b27c	str	x8, [x20]
000000000008b280	strb	wzr, [x20, #0x18]
000000000008b284	stp	x22, x21, [x20, #0x20]
000000000008b288	b	0x8b2f8
000000000008b28c	ldr	x0, [x19, #0x28]
000000000008b290	str	x0, [x1, #0xf8]
000000000008b294	bl	__ZN6CDText7SetAtomEP6CDAtom
000000000008b298	ldr	x1, [x19, #0x28]
000000000008b29c	ldr	x0, [x1, #0x70]
000000000008b2a0	bl	__ZN4Page12RemoveObjectEP8CDObject
000000000008b2a4	ldrb	w8, [x19, #0x30]
000000000008b2a8	cbz	w8, 0x8b2b8
000000000008b2ac	ldr	x1, [x19, #0x20]
000000000008b2b0	ldr	x0, [x1, #0x70]
000000000008b2b4	bl	__ZN4Page12InsertObjectEP6CDAtom
000000000008b2b8	ldr	x21, [x19, #0x20]
000000000008b2bc	mov	w0, #0x38
000000000008b2c0	bl	0x5759bc ; symbol stub for: __Znwm
000000000008b2c4	mov	x20, x0
000000000008b2c8	ldr	x22, [x19, #0x28]
000000000008b2cc	ldrb	w19, [x19, #0x30]
000000000008b2d0	ldr	x8, [x21, #0x70]
000000000008b2d4	ldr	x1, [x8, #0x8]
000000000008b2d8	mov	w2, #0xd2
000000000008b2dc	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000008b2e0	adrp	x8, 1524 ; 0x67f000
000000000008b2e4	add	x8, x8, #0xf20
000000000008b2e8	str	x8, [x20]
000000000008b2ec	mov	w8, #0x1
000000000008b2f0	strb	w8, [x20, #0x18]
000000000008b2f4	stp	x21, x22, [x20, #0x20]
000000000008b2f8	strb	w19, [x20, #0x30]
000000000008b2fc	ldr	x8, [x21]
000000000008b300	ldr	x3, [x8, #0x1c8]
000000000008b304	mov	x0, x21
000000000008b308	mov	x1, x20
000000000008b30c	mov	w2, #0x1
000000000008b310	ldp	x29, x30, [sp, #0x20]
000000000008b314	ldp	x20, x19, [sp, #0x10]
000000000008b318	ldp	x22, x21, [sp], #0x30
000000000008b31c	br	x3
000000000008b320	b	0x8b324
000000000008b324	mov	x19, x0
000000000008b328	mov	x0, x20
000000000008b32c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008b330	mov	x0, x19
000000000008b334	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoCvtTitleToAtom::~UndoCvtTitleToAtom()`

- **符号原名**：`__ZN18UndoCvtTitleToAtomD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000008d6c4	stp	x29, x30, [sp, #-0x10]!
000000000008d6c8	mov	x29, sp
000000000008d6cc	bl	__ZN11UndoCommandD2Ev
000000000008d6d0	ldp	x29, x30, [sp], #0x10
000000000008d6d4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

