# 类反汇编规范：`UndoChangeMonomerName`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoChangeMonomerName::UndoChangeMonomerName(CDText&)` | 35 | Complex |
| `UndoChangeMonomerName::~UndoChangeMonomerName()` | 16 | Medium |
| `UndoChangeMonomerName::~UndoChangeMonomerName()` | 17 | Medium |
| `UndoChangeMonomerName::Perform()` | 31 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoChangeMonomerName::UndoChangeMonomerName(CDText&)`

- **符号原名**：`__ZN21UndoChangeMonomerNameC2ER6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
00000000000d3dc4	stp	x22, x21, [sp, #-0x30]!
00000000000d3dc8	stp	x20, x19, [sp, #0x10]
00000000000d3dcc	stp	x29, x30, [sp, #0x20]
00000000000d3dd0	add	x29, sp, #0x20
00000000000d3dd4	mov	x21, x1
00000000000d3dd8	mov	x19, x0
00000000000d3ddc	ldr	x8, [x1, #0x70]
00000000000d3de0	ldr	x1, [x8, #0x8]
00000000000d3de4	mov	w2, #0xe5
00000000000d3de8	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000000d3dec	adrp	x8, 1455 ; 0x682000
00000000000d3df0	add	x8, x8, #0x3d8
00000000000d3df4	add	x8, x8, #0x10
00000000000d3df8	str	x8, [x0]
00000000000d3dfc	mov	x20, x0
00000000000d3e00	str	xzr, [x20, #0x20]!
00000000000d3e04	stp	xzr, xzr, [x0, #0x28]
00000000000d3e08	str	x21, [x0, #0x18]
00000000000d3e0c	add	x1, x21, #0xf0
00000000000d3e10	mov	x0, x20
00000000000d3e14	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000d3e18	mov	x0, x19
00000000000d3e1c	ldp	x29, x30, [sp, #0x20]
00000000000d3e20	ldp	x20, x19, [sp, #0x10]
00000000000d3e24	ldp	x22, x21, [sp], #0x30
00000000000d3e28	ret
00000000000d3e2c	mov	x21, x0
00000000000d3e30	ldrsb	w8, [x19, #0x37]
00000000000d3e34	tbz	w8, #0x1f, 0xd3e40
00000000000d3e38	ldr	x0, [x20]
00000000000d3e3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d3e40	mov	x0, x19
00000000000d3e44	bl	__ZN11UndoCommandD2Ev
00000000000d3e48	mov	x0, x21
00000000000d3e4c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoChangeMonomerName::Perform()`

- **符号原名**：`__ZN21UndoChangeMonomerName7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000000d3ed4	stp	x22, x21, [sp, #-0x30]!
00000000000d3ed8	stp	x20, x19, [sp, #0x10]
00000000000d3edc	stp	x29, x30, [sp, #0x20]
00000000000d3ee0	add	x29, sp, #0x20
00000000000d3ee4	mov	x19, x0
00000000000d3ee8	ldr	x20, [x0, #0x18]
00000000000d3eec	mov	w0, #0x38
00000000000d3ef0	bl	0x5759bc ; symbol stub for: __Znwm
00000000000d3ef4	mov	x21, x0
00000000000d3ef8	mov	x1, x20
00000000000d3efc	bl	__ZN21UndoChangeMonomerNameC2ER6CDText
00000000000d3f00	ldr	x8, [x20]
00000000000d3f04	ldr	x8, [x8, #0x1c8]
00000000000d3f08	mov	x0, x20
00000000000d3f0c	mov	x1, x21
00000000000d3f10	mov	w2, #0x1
00000000000d3f14	blr	x8
00000000000d3f18	ldr	x0, [x19, #0x18]
00000000000d3f1c	add	x1, x19, #0x20
00000000000d3f20	ldr	x8, [x0]
00000000000d3f24	ldr	x3, [x8, #0x480]
00000000000d3f28	mov	w2, #0x0
00000000000d3f2c	ldp	x29, x30, [sp, #0x20]
00000000000d3f30	ldp	x20, x19, [sp, #0x10]
00000000000d3f34	ldp	x22, x21, [sp], #0x30
00000000000d3f38	br	x3
00000000000d3f3c	mov	x19, x0
00000000000d3f40	mov	x0, x21
00000000000d3f44	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d3f48	mov	x0, x19
00000000000d3f4c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoChangeMonomerName::~UndoChangeMonomerName()`

- **符号原名**：`__ZN21UndoChangeMonomerNameD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000000d3e90	stp	x20, x19, [sp, #-0x20]!
00000000000d3e94	stp	x29, x30, [sp, #0x10]
00000000000d3e98	add	x29, sp, #0x10
00000000000d3e9c	mov	x19, x0
00000000000d3ea0	adrp	x8, 1455 ; 0x682000
00000000000d3ea4	add	x8, x8, #0x3d8
00000000000d3ea8	add	x8, x8, #0x10
00000000000d3eac	str	x8, [x0]
00000000000d3eb0	ldrsb	w8, [x0, #0x37]
00000000000d3eb4	tbz	w8, #0x1f, 0xd3ec0
00000000000d3eb8	ldr	x0, [x19, #0x20]
00000000000d3ebc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d3ec0	mov	x0, x19
00000000000d3ec4	bl	__ZN11UndoCommandD2Ev
00000000000d3ec8	ldp	x29, x30, [sp, #0x10]
00000000000d3ecc	ldp	x20, x19, [sp], #0x20
00000000000d3ed0	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoChangeMonomerName::~UndoChangeMonomerName()`

- **符号原名**：`__ZN21UndoChangeMonomerNameD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000000d3e50	stp	x20, x19, [sp, #-0x20]!
00000000000d3e54	stp	x29, x30, [sp, #0x10]
00000000000d3e58	add	x29, sp, #0x10
00000000000d3e5c	mov	x19, x0
00000000000d3e60	adrp	x8, 1455 ; 0x682000
00000000000d3e64	add	x8, x8, #0x3d8
00000000000d3e68	add	x8, x8, #0x10
00000000000d3e6c	str	x8, [x0]
00000000000d3e70	ldrsb	w8, [x0, #0x37]
00000000000d3e74	tbz	w8, #0x1f, 0xd3e80
00000000000d3e78	ldr	x0, [x19, #0x20]
00000000000d3e7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d3e80	mov	x0, x19
00000000000d3e84	ldp	x29, x30, [sp, #0x10]
00000000000d3e88	ldp	x20, x19, [sp], #0x20
00000000000d3e8c	b	__ZN11UndoCommandD2Ev
```

