# 类反汇编规范：`UndoTextWidthTerMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoTextWidthTerMac::UndoTextWidthTerMac(CDText&, double)` | 13 | Medium |
| `UndoTextWidthTerMac::UndoTextWidthTerMac(CDText&, double)` | 13 | Medium |
| `UndoTextWidthTerMac::Perform(Ter&)` | 60 | Complex |
| `UndoTextWidthTerMac::~UndoTextWidthTerMac()` | 1 | Trivial/Inline |
| `UndoTextWidthTerMac::~UndoTextWidthTerMac()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoTextWidthTerMac::Perform(Ter&)`

- **符号原名**：`__ZN19UndoTextWidthTerMac7PerformER3Ter`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
0000000000143090	stp	d9, d8, [sp, #-0x50]!
0000000000143094	stp	x24, x23, [sp, #0x10]
0000000000143098	stp	x22, x21, [sp, #0x20]
000000000014309c	stp	x20, x19, [sp, #0x30]
00000000001430a0	stp	x29, x30, [sp, #0x40]
00000000001430a4	add	x29, sp, #0x40
00000000001430a8	mov	x19, x1
00000000001430ac	mov	x20, x0
00000000001430b0	mov	x0, x1
00000000001430b4	bl	__ZNK3Ter9GetCDTextEv
00000000001430b8	mov	x21, x0
00000000001430bc	mov	w0, #0x28
00000000001430c0	bl	0x5759bc ; symbol stub for: __Znwm
00000000001430c4	mov	x22, x0
00000000001430c8	mov	x0, x19
00000000001430cc	bl	__ZNK3Ter9GetCDTextEv
00000000001430d0	mov	x23, x0
00000000001430d4	mov	x0, x19
00000000001430d8	bl	__ZNK3Ter9GetCDTextEv
00000000001430dc	ldr	d8, [x0, #0x1a0]
00000000001430e0	mov	x0, x22
00000000001430e4	mov	x1, x23
00000000001430e8	mov	w2, #0xdf
00000000001430ec	bl	__ZN17UndoCommandTerMacC2ER6CDTexti
00000000001430f0	adrp	x8, 1347 ; 0x686000
00000000001430f4	add	x8, x8, #0x50
00000000001430f8	str	x8, [x22]
00000000001430fc	str	d8, [x22, #0x20]
0000000000143100	ldr	x8, [x21]
0000000000143104	ldr	x8, [x8, #0x1c8]
0000000000143108	mov	x0, x21
000000000014310c	mov	x1, x22
0000000000143110	mov	w2, #0x1
0000000000143114	blr	x8
0000000000143118	mov	x0, x19
000000000014311c	bl	__ZNK3Ter9GetCDTextEv
0000000000143120	ldr	d0, [x20, #0x20]
0000000000143124	str	d0, [x0, #0x1a0]
0000000000143128	mov	x0, x19
000000000014312c	bl	__ZNK6TerMac10GetTerViewEv
0000000000143130	mov	x29, x29
0000000000143134	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000143138	mov	x20, x0
000000000014313c	bl	_objc_msgSend$handleUserFixedWidthChange
0000000000143140	mov	x0, x20
0000000000143144	ldp	x29, x30, [sp, #0x40]
0000000000143148	ldp	x20, x19, [sp, #0x30]
000000000014314c	ldp	x22, x21, [sp, #0x20]
0000000000143150	ldp	x24, x23, [sp, #0x10]
0000000000143154	ldp	d9, d8, [sp], #0x50
0000000000143158	b	0x575fd4 ; symbol stub for: _objc_release
000000000014315c	mov	x19, x0
0000000000143160	mov	x0, x20
0000000000143164	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000143168	b	0x143178
000000000014316c	mov	x19, x0
0000000000143170	mov	x0, x22
0000000000143174	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000143178	mov	x0, x19
000000000014317c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoTextWidthTerMac::UndoTextWidthTerMac(CDText&, double)`

- **符号原名**：`__ZN19UndoTextWidthTerMacC2ER6CDTextd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
0000000000143028	stp	d9, d8, [sp, #-0x20]!
000000000014302c	stp	x29, x30, [sp, #0x10]
0000000000143030	add	x29, sp, #0x10
0000000000143034	fmov	d8, d0
0000000000143038	mov	w2, #0xdf
000000000014303c	bl	__ZN17UndoCommandTerMacC2ER6CDTexti
0000000000143040	adrp	x8, 1347 ; 0x686000
0000000000143044	add	x8, x8, #0x50
0000000000143048	str	x8, [x0]
000000000014304c	str	d8, [x0, #0x20]
0000000000143050	ldp	x29, x30, [sp, #0x10]
0000000000143054	ldp	d9, d8, [sp], #0x20
0000000000143058	ret
```

### `UndoTextWidthTerMac::UndoTextWidthTerMac(CDText&, double)`

- **符号原名**：`__ZN19UndoTextWidthTerMacC1ER6CDTextd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000014305c	stp	d9, d8, [sp, #-0x20]!
0000000000143060	stp	x29, x30, [sp, #0x10]
0000000000143064	add	x29, sp, #0x10
0000000000143068	fmov	d8, d0
000000000014306c	mov	w2, #0xdf
0000000000143070	bl	__ZN17UndoCommandTerMacC2ER6CDTexti
0000000000143074	adrp	x8, 1347 ; 0x686000
0000000000143078	add	x8, x8, #0x50
000000000014307c	str	x8, [x0]
0000000000143080	str	d8, [x0, #0x20]
0000000000143084	ldp	x29, x30, [sp, #0x10]
0000000000143088	ldp	d9, d8, [sp], #0x20
000000000014308c	ret
```

### `UndoTextWidthTerMac::~UndoTextWidthTerMac()`

- **符号原名**：`__ZN19UndoTextWidthTerMacD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000147440	stp	x29, x30, [sp, #-0x10]!
0000000000147444	mov	x29, sp
0000000000147448	bl	__ZN11UndoCommandD2Ev
000000000014744c	ldp	x29, x30, [sp], #0x10
0000000000147450	b	0x5759a4 ; symbol stub for: __ZdlPv
```

