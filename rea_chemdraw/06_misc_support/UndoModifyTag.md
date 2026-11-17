# 类反汇编规范：`UndoModifyTag`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoModifyTag::UndoModifyTag(CDObjectTag&)` | 26 | Medium |
| `UndoModifyTag::~UndoModifyTag()` | 1 | Trivial/Inline |
| `UndoModifyTag::~UndoModifyTag()` | 5 | Medium |
| `UndoModifyTag::Perform()` | 28 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoModifyTag::Perform()`

- **符号原名**：`__ZN13UndoModifyTag7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
00000000000d3fd0	stp	x22, x21, [sp, #-0x30]!
00000000000d3fd4	stp	x20, x19, [sp, #0x10]
00000000000d3fd8	stp	x29, x30, [sp, #0x20]
00000000000d3fdc	add	x29, sp, #0x20
00000000000d3fe0	mov	x19, x0
00000000000d3fe4	ldr	x20, [x0, #0x18]
00000000000d3fe8	mov	w0, #0x28
00000000000d3fec	bl	0x5759bc ; symbol stub for: __Znwm
00000000000d3ff0	mov	x21, x0
00000000000d3ff4	mov	x1, x20
00000000000d3ff8	bl	__ZN13UndoModifyTagC2ER11CDObjectTag
00000000000d3ffc	ldr	x8, [x20]
00000000000d4000	ldr	x8, [x8, #0x1c8]
00000000000d4004	mov	x0, x20
00000000000d4008	mov	x1, x21
00000000000d400c	mov	w2, #0x1
00000000000d4010	blr	x8
00000000000d4014	ldr	x0, [x19, #0x18]
00000000000d4018	ldr	w1, [x19, #0x20]
00000000000d401c	ldp	x29, x30, [sp, #0x20]
00000000000d4020	ldp	x20, x19, [sp, #0x10]
00000000000d4024	ldp	x22, x21, [sp], #0x30
00000000000d4028	b	__ZN11CDObjectTag11SetTagValueEi
00000000000d402c	mov	x19, x0
00000000000d4030	mov	x0, x21
00000000000d4034	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d4038	mov	x0, x19
00000000000d403c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoModifyTag::UndoModifyTag(CDObjectTag&)`

- **符号原名**：`__ZN13UndoModifyTagC2ER11CDObjectTag`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000000d3f50	stp	x20, x19, [sp, #-0x20]!
00000000000d3f54	stp	x29, x30, [sp, #0x10]
00000000000d3f58	add	x29, sp, #0x10
00000000000d3f5c	mov	x20, x1
00000000000d3f60	mov	x19, x0
00000000000d3f64	ldr	x8, [x1, #0x70]
00000000000d3f68	ldr	x1, [x8, #0x8]
00000000000d3f6c	mov	w2, #0xfb
00000000000d3f70	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000000d3f74	adrp	x8, 1455 ; 0x682000
00000000000d3f78	add	x8, x8, #0x420
00000000000d3f7c	add	x8, x8, #0x10
00000000000d3f80	str	x8, [x0]
00000000000d3f84	str	x20, [x0, #0x18]
00000000000d3f88	mov	x0, x20
00000000000d3f8c	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000000d3f90	str	w0, [x19, #0x20]
00000000000d3f94	mov	x0, x19
00000000000d3f98	ldp	x29, x30, [sp, #0x10]
00000000000d3f9c	ldp	x20, x19, [sp], #0x20
00000000000d3fa0	ret
00000000000d3fa4	mov	x20, x0
00000000000d3fa8	mov	x0, x19
00000000000d3fac	bl	__ZN11UndoCommandD2Ev
00000000000d3fb0	mov	x0, x20
00000000000d3fb4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoModifyTag::~UndoModifyTag()`

- **符号原名**：`__ZN13UndoModifyTagD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000d3fbc	stp	x29, x30, [sp, #-0x10]!
00000000000d3fc0	mov	x29, sp
00000000000d3fc4	bl	__ZN11UndoCommandD2Ev
00000000000d3fc8	ldp	x29, x30, [sp], #0x10
00000000000d3fcc	b	0x5759a4 ; symbol stub for: __ZdlPv
```

