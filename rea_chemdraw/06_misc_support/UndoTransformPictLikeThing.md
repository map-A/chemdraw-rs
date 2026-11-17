# 类反汇编规范：`UndoTransformPictLikeThing`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoTransformPictLikeThing::Perform()` | 34 | Complex |
| `UndoTransformPictLikeThing::~UndoTransformPictLikeThing()` | 1 | Trivial/Inline |
| `UndoTransformPictLikeThing::~UndoTransformPictLikeThing()` | 5 | Medium |
| `UndoTransformPictLikeThing::UndoTransformPictLikeThing(CDPictLikeThing*)` | 29 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoTransformPictLikeThing::Perform()`

- **符号原名**：`__ZN26UndoTransformPictLikeThing7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000008a4a0	stp	x22, x21, [sp, #-0x30]!
000000000008a4a4	stp	x20, x19, [sp, #0x10]
000000000008a4a8	stp	x29, x30, [sp, #0x20]
000000000008a4ac	add	x29, sp, #0x20
000000000008a4b0	mov	x19, x0
000000000008a4b4	ldr	x20, [x0, #0x18]
000000000008a4b8	mov	w0, #0x48
000000000008a4bc	bl	0x5759bc ; symbol stub for: __Znwm
000000000008a4c0	mov	x21, x0
000000000008a4c4	mov	x1, x20
000000000008a4c8	bl	__ZN26UndoTransformPictLikeThingC2EP15CDPictLikeThing
000000000008a4cc	ldr	x8, [x20]
000000000008a4d0	ldr	x8, [x8, #0x1c8]
000000000008a4d4	mov	x0, x20
000000000008a4d8	mov	x1, x21
000000000008a4dc	mov	w2, #0x1
000000000008a4e0	blr	x8
000000000008a4e4	ldr	x0, [x19, #0x18]
000000000008a4e8	add	x1, x19, #0x20
000000000008a4ec	ldr	x8, [x0]
000000000008a4f0	ldr	x8, [x8, #0x440]
000000000008a4f4	blr	x8
000000000008a4f8	ldr	x8, [x19, #0x18]
000000000008a4fc	ldr	d0, [x19, #0x40]
000000000008a500	str	d0, [x8, #0x110]
000000000008a504	ldp	x29, x30, [sp, #0x20]
000000000008a508	ldp	x20, x19, [sp, #0x10]
000000000008a50c	ldp	x22, x21, [sp], #0x30
000000000008a510	ret
000000000008a514	mov	x19, x0
000000000008a518	mov	x0, x21
000000000008a51c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008a520	mov	x0, x19
000000000008a524	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoTransformPictLikeThing::UndoTransformPictLikeThing(CDPictLikeThing*)`

- **符号原名**：`__ZN26UndoTransformPictLikeThingC2EP15CDPictLikeThing`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
000000000008b048	stp	x20, x19, [sp, #-0x20]!
000000000008b04c	stp	x29, x30, [sp, #0x10]
000000000008b050	add	x29, sp, #0x10
000000000008b054	mov	x20, x1
000000000008b058	mov	x19, x0
000000000008b05c	ldr	x8, [x1, #0x70]
000000000008b060	ldr	x1, [x8, #0x8]
000000000008b064	mov	w2, #0xcb
000000000008b068	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000008b06c	adrp	x8, 1524 ; 0x67f000
000000000008b070	add	x8, x8, #0xe48
000000000008b074	str	x8, [x0]
000000000008b078	str	x20, [x0, #0x18]
000000000008b07c	add	x8, x0, #0x20
000000000008b080	ldr	x9, [x20]
000000000008b084	ldr	x9, [x9, #0x448]
000000000008b088	mov	x0, x20
000000000008b08c	blr	x9
000000000008b090	ldr	d0, [x20, #0x110]
000000000008b094	str	d0, [x19, #0x40]
000000000008b098	mov	x0, x19
000000000008b09c	ldp	x29, x30, [sp, #0x10]
000000000008b0a0	ldp	x20, x19, [sp], #0x20
000000000008b0a4	ret
000000000008b0a8	mov	x20, x0
000000000008b0ac	mov	x0, x19
000000000008b0b0	bl	__ZN11UndoCommandD2Ev
000000000008b0b4	mov	x0, x20
000000000008b0b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoTransformPictLikeThing::~UndoTransformPictLikeThing()`

- **符号原名**：`__ZN26UndoTransformPictLikeThingD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000008b034	stp	x29, x30, [sp, #-0x10]!
000000000008b038	mov	x29, sp
000000000008b03c	bl	__ZN11UndoCommandD2Ev
000000000008b040	ldp	x29, x30, [sp], #0x10
000000000008b044	b	0x5759a4 ; symbol stub for: __ZdlPv
```

