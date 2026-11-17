# 类反汇编规范：`UndoSetDrawSetting`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoSetDrawSetting::UndoSetDrawSetting(CDObject*, CDXDatumID, int)` | 52 | Complex |
| `UndoSetDrawSetting::UndoSetDrawSetting(CDObject*, CDXDatumID, int)` | 1 | Trivial/Inline |
| `UndoSetDrawSetting::Perform()` | 28 | Medium |
| `UndoSetDrawSetting::~UndoSetDrawSetting()` | 12 | Medium |
| `UndoSetDrawSetting::~UndoSetDrawSetting()` | 13 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoSetDrawSetting::UndoSetDrawSetting(CDObject*, CDXDatumID, int)`

- **符号原名**：`__ZN18UndoSetDrawSettingC2EP8CDObject10CDXDatumIDi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
0000000000201ce0	sub	sp, sp, #0x80
0000000000201ce4	stp	x22, x21, [sp, #0x50]
0000000000201ce8	stp	x20, x19, [sp, #0x60]
0000000000201cec	stp	x29, x30, [sp, #0x70]
0000000000201cf0	add	x29, sp, #0x70
0000000000201cf4	mov	x21, x2
0000000000201cf8	mov	x22, x1
0000000000201cfc	mov	x19, x0
0000000000201d00	ldr	x8, [x1, #0x70]
0000000000201d04	ldr	x1, [x8, #0x8]
0000000000201d08	mov	x2, x3
0000000000201d0c	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000201d10	adrp	x8, 1170 ; 0x693000
0000000000201d14	add	x8, x8, #0x8e0
0000000000201d18	str	x8, [x0]
0000000000201d1c	str	x22, [x0, #0x18]
0000000000201d20	str	w21, [x0, #0x20]
0000000000201d24	add	x20, x0, #0x28
0000000000201d28	mov	x0, x20
0000000000201d2c	bl	__ZN9CDVariantC1Ev
0000000000201d30	ldr	x8, [x22]
0000000000201d34	ldr	x8, [x8, #0x50]
0000000000201d38	mov	x0, x22
0000000000201d3c	mov	x1, x21
0000000000201d40	blr	x8
0000000000201d44	mov	x1, x0
0000000000201d48	add	x0, sp, #0x8
0000000000201d4c	bl	__ZN9CDVariantC1ERKS_
0000000000201d50	add	x1, sp, #0x8
0000000000201d54	mov	x0, x20
0000000000201d58	bl	__ZN9CDVariantaSERKS_
0000000000201d5c	add	x0, sp, #0x8
0000000000201d60	bl	__ZN9CDVariantD1Ev
0000000000201d64	mov	x0, x19
0000000000201d68	ldp	x29, x30, [sp, #0x70]
0000000000201d6c	ldp	x20, x19, [sp, #0x60]
0000000000201d70	ldp	x22, x21, [sp, #0x50]
0000000000201d74	add	sp, sp, #0x80
0000000000201d78	ret
0000000000201d7c	mov	x21, x0
0000000000201d80	add	x0, sp, #0x8
0000000000201d84	bl	__ZN9CDVariantD1Ev
0000000000201d88	b	0x201d98
0000000000201d8c	mov	x21, x0
0000000000201d90	b	0x201da0
0000000000201d94	mov	x21, x0
0000000000201d98	mov	x0, x20
0000000000201d9c	bl	__ZN9CDVariantD1Ev
0000000000201da0	mov	x0, x19
0000000000201da4	bl	__ZN11UndoCommandD2Ev
0000000000201da8	mov	x0, x21
0000000000201dac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoSetDrawSetting::Perform()`

- **符号原名**：`__ZN18UndoSetDrawSetting7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
0000000000201db4	stp	x20, x19, [sp, #-0x20]!
0000000000201db8	stp	x29, x30, [sp, #0x10]
0000000000201dbc	add	x29, sp, #0x10
0000000000201dc0	mov	x19, x0
0000000000201dc4	mov	w0, #0x70
0000000000201dc8	bl	0x5759bc ; symbol stub for: __Znwm
0000000000201dcc	mov	x20, x0
0000000000201dd0	ldr	x1, [x19, #0x18]
0000000000201dd4	ldr	w2, [x19, #0x20]
0000000000201dd8	ldr	w3, [x19, #0x8]
0000000000201ddc	bl	__ZN18UndoSetDrawSettingC2EP8CDObject10CDXDatumIDi
0000000000201de0	mov	x0, x19
0000000000201de4	mov	x1, x20
0000000000201de8	mov	w2, #0x1
0000000000201dec	bl	__ZN11UndoCommand12UndoByObjectEPS_b
0000000000201df0	ldr	x0, [x19, #0x18]
0000000000201df4	ldr	w1, [x19, #0x20]
0000000000201df8	add	x2, x19, #0x28
0000000000201dfc	ldr	x8, [x0]
0000000000201e00	ldr	x3, [x8, #0x58]
0000000000201e04	ldp	x29, x30, [sp, #0x10]
0000000000201e08	ldp	x20, x19, [sp], #0x20
0000000000201e0c	br	x3
0000000000201e10	mov	x19, x0
0000000000201e14	mov	x0, x20
0000000000201e18	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000201e1c	mov	x0, x19
0000000000201e20	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoSetDrawSetting::~UndoSetDrawSetting()`

- **符号原名**：`__ZN18UndoSetDrawSettingD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000002056c4	stp	x20, x19, [sp, #-0x20]!
00000000002056c8	stp	x29, x30, [sp, #0x10]
00000000002056cc	add	x29, sp, #0x10
00000000002056d0	mov	x19, x0
00000000002056d4	adrp	x8, 1166 ; 0x693000
00000000002056d8	add	x8, x8, #0x8e0
00000000002056dc	str	x8, [x0], #0x28
00000000002056e0	bl	__ZN9CDVariantD1Ev
00000000002056e4	mov	x0, x19
00000000002056e8	bl	__ZN11UndoCommandD2Ev
00000000002056ec	ldp	x29, x30, [sp, #0x10]
00000000002056f0	ldp	x20, x19, [sp], #0x20
00000000002056f4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoSetDrawSetting::~UndoSetDrawSetting()`

- **符号原名**：`__ZN18UndoSetDrawSettingD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
0000000000205694	stp	x20, x19, [sp, #-0x20]!
0000000000205698	stp	x29, x30, [sp, #0x10]
000000000020569c	add	x29, sp, #0x10
00000000002056a0	mov	x19, x0
00000000002056a4	adrp	x8, 1166 ; 0x693000
00000000002056a8	add	x8, x8, #0x8e0
00000000002056ac	str	x8, [x0], #0x28
00000000002056b0	bl	__ZN9CDVariantD1Ev
00000000002056b4	mov	x0, x19
00000000002056b8	ldp	x29, x30, [sp, #0x10]
00000000002056bc	ldp	x20, x19, [sp], #0x20
00000000002056c0	b	__ZN11UndoCommandD2Ev
```

