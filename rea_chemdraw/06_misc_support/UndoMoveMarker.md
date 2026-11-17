# 类反汇编规范：`UndoMoveMarker`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoMoveMarker::UndoMoveMarker(CDPlasmidMarker*)` | 37 | Complex |
| `UndoMoveMarker::UndoMoveMarker(CDPlasmidMarker*)` | 1 | Trivial/Inline |
| `UndoMoveMarker::Perform()` | 50 | Complex |
| `UndoMoveMarker::~UndoMoveMarker()` | 1 | Trivial/Inline |
| `UndoMoveMarker::~UndoMoveMarker()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoMoveMarker::Perform()`

- **符号原名**：`__ZN14UndoMoveMarker7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
00000000003e6060	stp	x22, x21, [sp, #-0x30]!
00000000003e6064	stp	x20, x19, [sp, #0x10]
00000000003e6068	stp	x29, x30, [sp, #0x20]
00000000003e606c	add	x29, sp, #0x20
00000000003e6070	mov	x19, x0
00000000003e6074	ldr	x20, [x0, #0x40]
00000000003e6078	mov	w0, #0x60
00000000003e607c	bl	0x5759bc ; symbol stub for: __Znwm
00000000003e6080	mov	x21, x0
00000000003e6084	ldr	x1, [x19, #0x18]
00000000003e6088	bl	__ZN14UndoMoveMarkerC2EP15CDPlasmidMarker
00000000003e608c	ldr	x8, [x20]
00000000003e6090	ldr	x8, [x8, #0x1c8]
00000000003e6094	mov	x0, x20
00000000003e6098	mov	x1, x21
00000000003e609c	mov	w2, #0x1
00000000003e60a0	blr	x8
00000000003e60a4	ldr	x0, [x19, #0x18]
00000000003e60a8	ldr	w1, [x19, #0x20]
00000000003e60ac	ldr	x8, [x0]
00000000003e60b0	ldr	x8, [x8, #0x4f0]
00000000003e60b4	movi	d0, #0000000000000000
00000000003e60b8	mov	w2, #0x0
00000000003e60bc	blr	x8
00000000003e60c0	ldr	x0, [x19, #0x18]
00000000003e60c4	add	x1, x19, #0x48
00000000003e60c8	ldr	x8, [x0]
00000000003e60cc	ldr	x8, [x8, #0x200]
00000000003e60d0	blr	x8
00000000003e60d4	ldr	x8, [x19, #0x18]
00000000003e60d8	add	x0, x8, #0x210
00000000003e60dc	add	x1, x19, #0x28
00000000003e60e0	bl	__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE
00000000003e60e4	ldr	x0, [x19, #0x18]
00000000003e60e8	ldr	x8, [x0]
00000000003e60ec	ldr	x8, [x8, #0xb0]
00000000003e60f0	blr	x8
00000000003e60f4	ldr	x8, [x19, #0x18]
00000000003e60f8	ldr	x0, [x8, #0x2c0]
00000000003e60fc	ldr	x8, [x0]
00000000003e6100	ldr	x1, [x8, #0xb0]
00000000003e6104	ldp	x29, x30, [sp, #0x20]
00000000003e6108	ldp	x20, x19, [sp, #0x10]
00000000003e610c	ldp	x22, x21, [sp], #0x30
00000000003e6110	br	x1
00000000003e6114	mov	x19, x0
00000000003e6118	mov	x0, x21
00000000003e611c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e6120	mov	x0, x19
00000000003e6124	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoMoveMarker::UndoMoveMarker(CDPlasmidMarker*)`

- **符号原名**：`__ZN14UndoMoveMarkerC2EP15CDPlasmidMarker`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000003e5fc8	stp	x20, x19, [sp, #-0x20]!
00000000003e5fcc	stp	x29, x30, [sp, #0x10]
00000000003e5fd0	add	x29, sp, #0x10
00000000003e5fd4	mov	x20, x1
00000000003e5fd8	mov	x19, x0
00000000003e5fdc	ldr	x8, [x1, #0x70]
00000000003e5fe0	ldr	x1, [x8, #0x8]
00000000003e5fe4	mov	w2, #0xcb
00000000003e5fe8	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003e5fec	adrp	x8, 704 ; 0x6a5000
00000000003e5ff0	add	x8, x8, #0x408
00000000003e5ff4	str	x8, [x0]
00000000003e5ff8	str	x20, [x0, #0x18]
00000000003e5ffc	mov	x0, x20
00000000003e6000	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000003e6004	str	w0, [x19, #0x20]
00000000003e6008	add	x8, x20, #0x228
00000000003e600c	ldr	q0, [x8]
00000000003e6010	stur	q0, [x19, #0x28]
00000000003e6014	ldr	d0, [x20, #0x238]
00000000003e6018	str	d0, [x19, #0x38]
00000000003e601c	ldr	x8, [x20, #0x2c0]
00000000003e6020	str	x8, [x19, #0x40]
00000000003e6024	add	x8, x19, #0x48
00000000003e6028	ldr	x9, [x20]
00000000003e602c	ldr	x9, [x9, #0x1f8]
00000000003e6030	mov	x0, x20
00000000003e6034	blr	x9
00000000003e6038	mov	x0, x19
00000000003e603c	ldp	x29, x30, [sp, #0x10]
00000000003e6040	ldp	x20, x19, [sp], #0x20
00000000003e6044	ret
00000000003e6048	mov	x20, x0
00000000003e604c	mov	x0, x19
00000000003e6050	bl	__ZN11UndoCommandD2Ev
00000000003e6054	mov	x0, x20
00000000003e6058	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoMoveMarker::~UndoMoveMarker()`

- **符号原名**：`__ZN14UndoMoveMarkerD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003eb6dc	stp	x29, x30, [sp, #-0x10]!
00000000003eb6e0	mov	x29, sp
00000000003eb6e4	bl	__ZN11UndoCommandD2Ev
00000000003eb6e8	ldp	x29, x30, [sp], #0x10
00000000003eb6ec	b	0x5759a4 ; symbol stub for: __ZdlPv
```

