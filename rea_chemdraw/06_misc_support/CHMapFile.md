# 类反汇编规范：`CHMapFile`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CHMapFile::CHMapFile()` | 78 | Complex |
| `CHMapFile::Open(int, ccErr**)` | 66 | Complex |
| `CHMapFile::CHMapFile()` | 1 | Trivial/Inline |
| `CHMapFile::Close()` | 22 | Medium |
| `CHMapFile::IsOpen()` | 14 | Medium |
| `CHMapFile::~CHMapFile()` | 48 | Complex |
| `CHMapFile::~CHMapFile()` | 1 | Trivial/Inline |
| `CHMapFile::DeleteHMap(unsigned long)` | 57 | Complex |
| `CHMapFile::IsDeleted(unsigned long)` | 14 | Medium |
| `CHMapFile::GetHMap(unsigned long, AbasHitMapPerComponent&)` | 88 | Complex |
| `CHMapFile::ReadNextItem(unsigned long*, AbasHitMapPerComponent&)` | 227 | Complex |
| `CHMapFile::PutHMap(unsigned long, AbasHitMapPerComponent const&)` | 159 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CHMapFile::ReadNextItem(unsigned long*, AbasHitMapPerComponent&)`

- **符号原名**：`__ZN9CHMapFile12ReadNextItemEPmR22AbasHitMapPerComponent`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：227 行

```asm
000000000004dba0	stp	x28, x27, [sp, #-0x60]!
000000000004dba4	stp	x26, x25, [sp, #0x10]
000000000004dba8	stp	x24, x23, [sp, #0x20]
000000000004dbac	stp	x22, x21, [sp, #0x30]
000000000004dbb0	stp	x20, x19, [sp, #0x40]
000000000004dbb4	stp	x29, x30, [sp, #0x50]
000000000004dbb8	add	x29, sp, #0x50
000000000004dbbc	sub	sp, sp, #0x1a0
000000000004dbc0	mov	x20, x2
000000000004dbc4	add	x19, x0, #0x18
000000000004dbc8	mov	x0, x19
000000000004dbcc	mov	w2, #0x4
000000000004dbd0	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
000000000004dbd4	stur	wzr, [x29, #-0x64]
000000000004dbd8	sub	x1, x29, #0x64
000000000004dbdc	mov	x0, x19
000000000004dbe0	mov	w2, #0x4
000000000004dbe4	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
000000000004dbe8	ldur	w1, [x29, #-0x64]
000000000004dbec	cbz	w1, 0x4de64
000000000004dbf0	mov	x0, x20
000000000004dbf4	bl	__ZNSt3__16vectorI10AbasHitMapNS_9allocatorIS1_EEE6resizeEm
000000000004dbf8	ldur	w8, [x29, #-0x64]
000000000004dbfc	cbz	w8, 0x4de64
000000000004dc00	mov	x24, #0x0
000000000004dc04	add	x25, sp, #0xd0
000000000004dc08	sub	x8, x29, #0xa8
000000000004dc0c	add	x10, x8, #0x18
000000000004dc10	add	x26, x8, #0x20
000000000004dc14	sub	x8, x29, #0xd8
000000000004dc18	add	x9, x8, #0x18
000000000004dc1c	stp	x9, x10, [sp, #0x8]
000000000004dc20	add	x27, x8, #0x20
000000000004dc24	mov	w28, #0x178
000000000004dc28	sub	x1, x29, #0x68
000000000004dc2c	mov	x0, x19
000000000004dc30	mov	w2, #0x4
000000000004dc34	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
000000000004dc38	sub	x1, x29, #0x6c
000000000004dc3c	mov	x0, x19
000000000004dc40	mov	w2, #0x4
000000000004dc44	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
000000000004dc48	sub	x1, x29, #0x70
000000000004dc4c	mov	x0, x19
000000000004dc50	mov	w2, #0x4
000000000004dc54	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
000000000004dc58	sub	x1, x29, #0x74
000000000004dc5c	mov	x0, x19
000000000004dc60	mov	w2, #0x4
000000000004dc64	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
000000000004dc68	sub	x1, x29, #0x78
000000000004dc6c	mov	x0, x19
000000000004dc70	mov	w2, #0x4
000000000004dc74	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
000000000004dc78	ldr	x8, [x19]
000000000004dc7c	ldur	x8, [x8, #-0x18]
000000000004dc80	add	x0, x19, x8
000000000004dc84	ldrb	w8, [x0, #0x20]
000000000004dc88	mov	w9, #0x5
000000000004dc8c	tst	w8, w9
000000000004dc90	b.ne	0x4de80
000000000004dc94	ldur	w8, [x29, #-0x78]
000000000004dc98	cmp	w8, #0x65
000000000004dc9c	b.hs	0x4de80
000000000004dca0	ldursw	x1, [x29, #-0x68]
000000000004dca4	str	wzr, [sp, #0x70]
000000000004dca8	sub	x0, x29, #0xa8
000000000004dcac	add	x2, sp, #0x70
000000000004dcb0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
000000000004dcb4	stp	xzr, xzr, [x26]
000000000004dcb8	stur	x26, [x29, #-0x90]
000000000004dcbc	ldursw	x1, [x29, #-0x6c]
000000000004dcc0	str	wzr, [sp, #0x70]
000000000004dcc4	sub	x0, x29, #0xd8
000000000004dcc8	add	x2, sp, #0x70
000000000004dccc	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
000000000004dcd0	stp	xzr, xzr, [x27]
000000000004dcd4	stur	x27, [x29, #-0xc0]
000000000004dcd8	ldur	w8, [x29, #-0x68]
000000000004dcdc	cbz	w8, 0x4dd10
000000000004dce0	mov	x21, #0x0
000000000004dce4	mov	x23, #0x0
000000000004dce8	ldur	x8, [x29, #-0xa8]
000000000004dcec	add	x1, x8, x21
000000000004dcf0	mov	x0, x19
000000000004dcf4	mov	w2, #0x4
000000000004dcf8	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
000000000004dcfc	add	x23, x23, #0x1
000000000004dd00	ldur	w8, [x29, #-0x68]
000000000004dd04	add	x21, x21, #0x4
000000000004dd08	cmp	x23, x8
000000000004dd0c	b.lo	0x4dce8
000000000004dd10	ldur	w8, [x29, #-0x6c]
000000000004dd14	cbz	w8, 0x4dd48
000000000004dd18	mov	x21, #0x0
000000000004dd1c	mov	x23, #0x0
000000000004dd20	ldur	x8, [x29, #-0xd8]
000000000004dd24	add	x1, x8, x21
000000000004dd28	mov	x0, x19
000000000004dd2c	mov	w2, #0x4
000000000004dd30	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
000000000004dd34	add	x23, x23, #0x1
000000000004dd38	ldur	w8, [x29, #-0x6c]
000000000004dd3c	add	x21, x21, #0x4
000000000004dd40	cmp	x23, x8
000000000004dd44	b.lo	0x4dd20
000000000004dd48	ldr	x8, [x20]
000000000004dd4c	madd	x0, x24, x28, x8
000000000004dd50	ldp	w4, w3, [x29, #-0x74]
000000000004dd54	sub	x1, x29, #0xa8
000000000004dd58	sub	x2, x29, #0xd8
000000000004dd5c	bl	__ZN10AbasHitMap10InitializeERKNS_3MapES2_ii
000000000004dd60	ldur	w8, [x29, #-0x78]
000000000004dd64	cbz	w8, 0x4de1c
000000000004dd68	mov	w21, #0x0
000000000004dd6c	movi.2d	v0, #0000000000000000
000000000004dd70	stp	q0, q0, [x25, #0x20]
000000000004dd74	stp	q0, q0, [x25]
000000000004dd78	add	x1, sp, #0xcc
000000000004dd7c	mov	x0, x19
000000000004dd80	mov	w2, #0x4
000000000004dd84	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
000000000004dd88	add	x0, sp, #0xf0
000000000004dd8c	mov	x1, x19
000000000004dd90	mov	x2, #0x0
000000000004dd94	bl	__ZN11ccSparseSet4ReadERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEPP5ccErr
000000000004dd98	add	x0, sp, #0xd0
000000000004dd9c	mov	x1, x19
000000000004dda0	mov	x2, #0x0
000000000004dda4	bl	__ZN11ccSparseSet4ReadERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEPP5ccErr
000000000004dda8	ldr	x22, [x20]
000000000004ddac	ldr	w23, [sp, #0xcc]
000000000004ddb0	add	x8, sp, #0x70
000000000004ddb4	add	x0, sp, #0xf0
000000000004ddb8	bl	__ZNK11ccSparseSetcv5ccSetEv
000000000004ddbc	add	x8, sp, #0x18
000000000004ddc0	add	x0, sp, #0xd0
000000000004ddc4	bl	__ZNK11ccSparseSetcv5ccSetEv
000000000004ddc8	madd	x0, x24, x28, x22
000000000004ddcc	add	x2, sp, #0x70
000000000004ddd0	add	x3, sp, #0x18
000000000004ddd4	mov	x1, x23
000000000004ddd8	bl	__ZN10AbasHitMap7AddLumpEiRK5ccSetS2_
000000000004dddc	add	x0, sp, #0x18
000000000004dde0	bl	__ZN5ccSetD1Ev
000000000004dde4	add	x0, sp, #0x70
000000000004dde8	bl	__ZN5ccSetD1Ev
000000000004ddec	ldr	x0, [sp, #0xd0]
000000000004ddf0	cbz	x0, 0x4ddfc
000000000004ddf4	str	x0, [sp, #0xd8]
000000000004ddf8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004ddfc	ldr	x0, [sp, #0xf0]
000000000004de00	cbz	x0, 0x4de0c
000000000004de04	str	x0, [sp, #0xf8]
000000000004de08	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004de0c	add	w21, w21, #0x1
000000000004de10	ldur	w8, [x29, #-0x78]
000000000004de14	cmp	w21, w8
000000000004de18	b.lo	0x4dd6c
000000000004de1c	ldur	x1, [x29, #-0xb8]
000000000004de20	ldr	x0, [sp, #0x8]
000000000004de24	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000004de28	ldur	x0, [x29, #-0xd8]
000000000004de2c	cbz	x0, 0x4de38
000000000004de30	stur	x0, [x29, #-0xd0]
000000000004de34	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004de38	ldur	x1, [x29, #-0x88]
000000000004de3c	ldr	x0, [sp, #0x10]
000000000004de40	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000004de44	ldur	x0, [x29, #-0xa8]
000000000004de48	cbz	x0, 0x4de54
000000000004de4c	stur	x0, [x29, #-0xa0]
000000000004de50	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004de54	add	x24, x24, #0x1
000000000004de58	ldur	w8, [x29, #-0x64]
000000000004de5c	cmp	x24, x8
000000000004de60	b.lo	0x4dc28
000000000004de64	ldr	x8, [x19]
000000000004de68	ldur	x8, [x8, #-0x18]
000000000004de6c	add	x0, x19, x8
000000000004de70	ldrb	w8, [x0, #0x20]
000000000004de74	mov	w9, #0x5
000000000004de78	tst	w8, w9
000000000004de7c	b.eq	0x4de90
000000000004de80	mov	w1, #0x0
000000000004de84	bl	0x8891a8 ; symbol stub for: __ZNSt3__18ios_base5clearEj
000000000004de88	mov	w0, #0x0
000000000004de8c	b	0x4de94
000000000004de90	mov	w0, #0x1
000000000004de94	add	sp, sp, #0x1a0
000000000004de98	ldp	x29, x30, [sp, #0x50]
000000000004de9c	ldp	x20, x19, [sp, #0x40]
000000000004dea0	ldp	x22, x21, [sp, #0x30]
000000000004dea4	ldp	x24, x23, [sp, #0x20]
000000000004dea8	ldp	x26, x25, [sp, #0x10]
000000000004deac	ldp	x28, x27, [sp], #0x60
000000000004deb0	ret
000000000004deb4	b	0x4dee8
000000000004deb8	mov	x19, x0
000000000004debc	b	0x4df1c
000000000004dec0	mov	x19, x0
000000000004dec4	add	x0, sp, #0x18
000000000004dec8	bl	__ZN5ccSetD1Ev
000000000004decc	b	0x4ded4
000000000004ded0	mov	x19, x0
000000000004ded4	add	x0, sp, #0x70
000000000004ded8	bl	__ZN5ccSetD1Ev
000000000004dedc	b	0x4def4
000000000004dee0	b	0x4def0
000000000004dee4	b	0x4dee8
000000000004dee8	mov	x19, x0
000000000004deec	b	0x4df14
000000000004def0	mov	x19, x0
000000000004def4	ldr	x0, [sp, #0xd0]
000000000004def8	cbz	x0, 0x4df04
000000000004defc	str	x0, [sp, #0xd8]
000000000004df00	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004df04	ldr	x0, [sp, #0xf0]
000000000004df08	cbz	x0, 0x4df14
000000000004df0c	str	x0, [sp, #0xf8]
000000000004df10	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004df14	sub	x0, x29, #0xd8
000000000004df18	bl	__ZN10AbasHitMap3MapD1Ev
000000000004df1c	sub	x0, x29, #0xa8
000000000004df20	bl	__ZN10AbasHitMap3MapD1Ev
000000000004df24	mov	x0, x19
000000000004df28	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CHMapFile::PutHMap(unsigned long, AbasHitMapPerComponent const&)`

- **符号原名**：`__ZN9CHMapFile7PutHMapEmRK22AbasHitMapPerComponent`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：159 行

```asm
000000000004e0a0	sub	sp, sp, #0xc0
000000000004e0a4	stp	d9, d8, [sp, #0x50]
000000000004e0a8	stp	x28, x27, [sp, #0x60]
000000000004e0ac	stp	x26, x25, [sp, #0x70]
000000000004e0b0	stp	x24, x23, [sp, #0x80]
000000000004e0b4	stp	x22, x21, [sp, #0x90]
000000000004e0b8	stp	x20, x19, [sp, #0xa0]
000000000004e0bc	stp	x29, x30, [sp, #0xb0]
000000000004e0c0	add	x29, sp, #0xb0
000000000004e0c4	mov	x19, x2
000000000004e0c8	mov	x20, x0
000000000004e0cc	str	x1, [sp, #0x48]
000000000004e0d0	ldrb	w8, [x0, #0x278]
000000000004e0d4	tbnz	w8, #0x4, 0x4e0f0
000000000004e0d8	mov	x0, x20
000000000004e0dc	bl	__ZN9CHMapFile5CloseEv
000000000004e0e0	mov	x0, x20
000000000004e0e4	mov	w1, #0x10
000000000004e0e8	mov	x2, #0x0
000000000004e0ec	bl	__ZN9CHMapFile4OpenEiPP5ccErr
000000000004e0f0	add	x21, x20, #0x28
000000000004e0f4	add	x1, sp, #0x48
000000000004e0f8	mov	x0, x21
000000000004e0fc	mov	w2, #0x4
000000000004e100	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
000000000004e104	ldp	x9, x8, [x19]
000000000004e108	sub	x8, x8, x9
000000000004e10c	lsr	x8, x8, #3
000000000004e110	mov	w9, #0x46cf
000000000004e114	movk	w9, #0x677d, lsl #16
000000000004e118	mul	w8, w8, w9
000000000004e11c	str	w8, [sp, #0x44]
000000000004e120	add	x1, sp, #0x44
000000000004e124	mov	x0, x21
000000000004e128	mov	w2, #0x4
000000000004e12c	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
000000000004e130	ldp	x24, x8, [x19]
000000000004e134	cmp	x24, x8
000000000004e138	b.eq	0x4e2c4
000000000004e13c	add	x22, x20, #0x260
000000000004e140	ldp	x9, x10, [x24]
000000000004e144	sub	x26, x10, x9
000000000004e148	ldp	x11, x8, [x24, #0x30]
000000000004e14c	ldr	d8, [x24, #0x170]
000000000004e150	ldr	w25, [x24, #0x28]
000000000004e154	sub	x27, x8, x11
000000000004e158	add	w8, w26, w27
000000000004e15c	add	w8, w8, #0x14
000000000004e160	ldr	x11, [x20, #0x268]
000000000004e164	ldr	x1, [x20, #0x260]
000000000004e168	sxtw	x23, w8
000000000004e16c	sub	x8, x11, x1
000000000004e170	subs	x8, x23, x8
000000000004e174	b.ls	0x4e18c
000000000004e178	mov	x0, x22
000000000004e17c	mov	x1, x8
000000000004e180	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEE8__appendEm
000000000004e184	ldr	x1, [x22]
000000000004e188	ldp	x9, x10, [x24]
000000000004e18c	lsr	x8, x26, #2
000000000004e190	lsr	x11, x27, #2
000000000004e194	stp	w8, w11, [x1]
000000000004e198	str	d8, [x1, #0x8]
000000000004e19c	str	w25, [x1, #0x10]
000000000004e1a0	cmp	x9, x10
000000000004e1a4	b.eq	0x4e1d0
000000000004e1a8	mov	x8, #0x0
000000000004e1ac	ldr	w11, [x9, x8]
000000000004e1b0	add	w12, w8, #0x14
000000000004e1b4	str	w11, [x1, w12, sxtw]
000000000004e1b8	add	x8, x8, #0x4
000000000004e1bc	add	x11, x9, x8
000000000004e1c0	cmp	x11, x10
000000000004e1c4	b.ne	0x4e1ac
000000000004e1c8	add	w8, w8, #0x14
000000000004e1cc	b	0x4e1d4
000000000004e1d0	mov	w8, #0x14
000000000004e1d4	ldp	x9, x10, [x24, #0x30]
000000000004e1d8	cmp	x9, x10
000000000004e1dc	b.eq	0x4e1f0
000000000004e1e0	ldr	w11, [x9], #0x4
000000000004e1e4	str	w11, [x1, w8, sxtw]
000000000004e1e8	add	w8, w8, #0x4
000000000004e1ec	b	0x4e1d8
000000000004e1f0	mov	x0, x21
000000000004e1f4	mov	x2, x23
000000000004e1f8	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
000000000004e1fc	ldr	x25, [x24, #0x18]
000000000004e200	add	x23, x24, #0x20
000000000004e204	cmp	x25, x23
000000000004e208	b.eq	0x4e2b4
000000000004e20c	ldr	w8, [x25, #0x20]
000000000004e210	str	w8, [sp, #0x40]
000000000004e214	add	x1, x25, #0x28
000000000004e218	add	x0, sp, #0x20
000000000004e21c	bl	__ZN11ccSparseSetC1ERK5ccSet
000000000004e220	add	x1, x25, #0x80
000000000004e224	mov	x0, sp
000000000004e228	bl	__ZN11ccSparseSetC1ERK5ccSet
000000000004e22c	add	x1, sp, #0x40
000000000004e230	mov	x0, x21
000000000004e234	mov	w2, #0x4
000000000004e238	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
000000000004e23c	add	x0, sp, #0x20
000000000004e240	mov	x1, x21
000000000004e244	mov	w2, #0x0
000000000004e248	bl	__ZNK11ccSparseSet5WriteERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb
000000000004e24c	mov	x0, sp
000000000004e250	mov	x1, x21
000000000004e254	mov	w2, #0x0
000000000004e258	bl	__ZNK11ccSparseSet5WriteERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb
000000000004e25c	ldr	x0, [sp]
000000000004e260	cbz	x0, 0x4e26c
000000000004e264	str	x0, [sp, #0x8]
000000000004e268	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004e26c	ldr	x0, [sp, #0x20]
000000000004e270	cbz	x0, 0x4e27c
000000000004e274	str	x0, [sp, #0x28]
000000000004e278	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004e27c	ldr	x9, [x25, #0x8]
000000000004e280	cbz	x9, 0x4e294
000000000004e284	mov	x8, x9
000000000004e288	ldr	x9, [x9]
000000000004e28c	cbnz	x9, 0x4e284
000000000004e290	b	0x4e2a8
000000000004e294	ldr	x8, [x25, #0x10]
000000000004e298	ldr	x9, [x8]
000000000004e29c	cmp	x9, x25
000000000004e2a0	mov	x25, x8
000000000004e2a4	b.ne	0x4e294
000000000004e2a8	mov	x25, x8
000000000004e2ac	cmp	x8, x23
000000000004e2b0	b.ne	0x4e20c
000000000004e2b4	add	x24, x24, #0x178
000000000004e2b8	ldr	x8, [x19, #0x8]
000000000004e2bc	cmp	x24, x8
000000000004e2c0	b.ne	0x4e140
000000000004e2c4	ldp	x29, x30, [sp, #0xb0]
000000000004e2c8	ldp	x20, x19, [sp, #0xa0]
000000000004e2cc	ldp	x22, x21, [sp, #0x90]
000000000004e2d0	ldp	x24, x23, [sp, #0x80]
000000000004e2d4	ldp	x26, x25, [sp, #0x70]
000000000004e2d8	ldp	x28, x27, [sp, #0x60]
000000000004e2dc	ldp	d9, d8, [sp, #0x50]
000000000004e2e0	add	sp, sp, #0xc0
000000000004e2e4	ret
000000000004e2e8	mov	x19, x0
000000000004e2ec	b	0x4e304
000000000004e2f0	mov	x19, x0
000000000004e2f4	ldr	x0, [sp]
000000000004e2f8	cbz	x0, 0x4e304
000000000004e2fc	str	x0, [sp, #0x8]
000000000004e300	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004e304	ldr	x0, [sp, #0x20]
000000000004e308	cbz	x0, 0x4e314
000000000004e30c	str	x0, [sp, #0x28]
000000000004e310	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004e314	mov	x0, x19
000000000004e318	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CHMapFile::GetHMap(unsigned long, AbasHitMapPerComponent&)`

- **符号原名**：`__ZN9CHMapFile7GetHMapEmR22AbasHitMapPerComponent`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：88 行

```asm
000000000004da40	sub	sp, sp, #0x170
000000000004da44	stp	x28, x27, [sp, #0x120]
000000000004da48	stp	x24, x23, [sp, #0x130]
000000000004da4c	stp	x22, x21, [sp, #0x140]
000000000004da50	stp	x20, x19, [sp, #0x150]
000000000004da54	stp	x29, x30, [sp, #0x160]
000000000004da58	add	x29, sp, #0x160
000000000004da5c	mov	x19, x2
000000000004da60	mov	x20, x1
000000000004da64	mov	x21, x0
000000000004da68	adrp	x8, 2391 ; 0x9a4000
000000000004da6c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000004da70	ldr	x8, [x8]
000000000004da74	stur	x8, [x29, #-0x48]
000000000004da78	ldrb	w8, [x0, #0x278]
000000000004da7c	tbz	w8, #0x4, 0x4da98
000000000004da80	mov	x0, x21
000000000004da84	bl	__ZN9CHMapFile5CloseEv
000000000004da88	mov	x0, x21
000000000004da8c	mov	w1, #0x8
000000000004da90	mov	x2, #0x0
000000000004da94	bl	__ZN9CHMapFile4OpenEiPP5ccErr
000000000004da98	ldr	x8, [x21, #0x280]
000000000004da9c	ldr	x9, [x21, #0x288]
000000000004daa0	cmp	x8, x9
000000000004daa4	b.eq	0x4dac4
000000000004daa8	ldr	x10, [x8]
000000000004daac	cmp	x10, x20
000000000004dab0	b.eq	0x4dac4
000000000004dab4	add	x8, x8, #0x8
000000000004dab8	cmp	x8, x9
000000000004dabc	b.ne	0x4daa8
000000000004dac0	mov	x8, x9
000000000004dac4	cmp	x8, x9
000000000004dac8	b.eq	0x4db04
000000000004dacc	mov	w0, #0x0
000000000004dad0	ldur	x8, [x29, #-0x48]
000000000004dad4	adrp	x9, 2391 ; 0x9a4000
000000000004dad8	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000004dadc	ldr	x9, [x9]
000000000004dae0	cmp	x9, x8
000000000004dae4	b.ne	0x4db9c
000000000004dae8	ldp	x29, x30, [sp, #0x160]
000000000004daec	ldp	x20, x19, [sp, #0x150]
000000000004daf0	ldp	x22, x21, [sp, #0x140]
000000000004daf4	ldp	x24, x23, [sp, #0x130]
000000000004daf8	ldp	x28, x27, [sp, #0x120]
000000000004dafc	add	sp, sp, #0x170
000000000004db00	ret
000000000004db04	mov	w24, #0x0
000000000004db08	add	x22, x21, #0x30
000000000004db0c	mov	x23, #-0x1
000000000004db10	mov	x1, sp
000000000004db14	mov	x0, x21
000000000004db18	mov	x2, x19
000000000004db1c	bl	__ZN9CHMapFile12ReadNextItemEPmR22AbasHitMapPerComponent
000000000004db20	tbnz	w0, #0x0, 0x4db74
000000000004db24	tbnz	w24, #0x0, 0x4dacc
000000000004db28	str	xzr, [sp, #0x110]
000000000004db2c	movi.2d	v0, #0000000000000000
000000000004db30	stp	q0, q0, [sp, #0xf0]
000000000004db34	stp	q0, q0, [sp, #0xd0]
000000000004db38	stp	q0, q0, [sp, #0xb0]
000000000004db3c	stp	q0, q0, [sp, #0x90]
000000000004db40	ldr	x8, [x21, #0x30]
000000000004db44	ldr	x9, [x8, #0x28]
000000000004db48	add	x8, sp, #0x8
000000000004db4c	add	x1, sp, #0x90
000000000004db50	mov	x0, x22
000000000004db54	mov	w2, #0x18
000000000004db58	blr	x9
000000000004db5c	mov	x1, sp
000000000004db60	mov	x0, x21
000000000004db64	mov	x2, x19
000000000004db68	bl	__ZN9CHMapFile12ReadNextItemEPmR22AbasHitMapPerComponent
000000000004db6c	cbz	w0, 0x4dad0
000000000004db70	mov	w24, #0x1
000000000004db74	ldr	x8, [sp]
000000000004db78	cmp	x8, x20
000000000004db7c	b.eq	0x4db94
000000000004db80	cmp	x8, x23
000000000004db84	b.eq	0x4dacc
000000000004db88	cmn	x23, #0x1
000000000004db8c	csel	x23, x8, x23, eq
000000000004db90	b	0x4db10
000000000004db94	mov	w0, #0x1
000000000004db98	b	0x4dad0
000000000004db9c	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `CHMapFile::CHMapFile()`

- **符号原名**：`__ZN9CHMapFileC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：78 行

```asm
000000000004d4dc	stp	x24, x23, [sp, #-0x40]!
000000000004d4e0	stp	x22, x21, [sp, #0x10]
000000000004d4e4	stp	x20, x19, [sp, #0x20]
000000000004d4e8	stp	x29, x30, [sp, #0x30]
000000000004d4ec	add	x29, sp, #0x30
000000000004d4f0	mov	x19, x0
000000000004d4f4	stp	xzr, xzr, [x0]
000000000004d4f8	str	xzr, [x0, #0x10]
000000000004d4fc	adrp	x8, 2393 ; 0x9a6000
000000000004d500	add	x8, x8, #0x1b0
000000000004d504	add	x9, x8, #0x18
000000000004d508	mov	x20, x0
000000000004d50c	str	x9, [x20, #0x18]!
000000000004d510	add	x22, x0, #0x1c8
000000000004d514	adrp	x24, 2393 ; 0x9a6000
000000000004d518	add	x24, x24, #0x70
000000000004d51c	add	x23, x24, #0x40
000000000004d520	add	x21, x0, #0x30
000000000004d524	add	x8, x8, #0x40
000000000004d528	str	x8, [x0, #0x1c8]
000000000004d52c	stp	xzr, x23, [x0, #0x20]
000000000004d530	mov	x0, x22
000000000004d534	mov	x1, x21
000000000004d538	bl	0x889190 ; symbol stub for: __ZNSt3__18ios_base4initEPv
000000000004d53c	str	xzr, [x19, #0x250]
000000000004d540	mov	w8, #-0x1
000000000004d544	str	w8, [x19, #0x258]
000000000004d548	add	x8, x24, #0x18
000000000004d54c	str	x8, [x19, #0x18]
000000000004d550	add	x8, x24, #0x68
000000000004d554	str	x8, [x19, #0x1c8]
000000000004d558	str	x23, [x19, #0x28]
000000000004d55c	mov	x0, x21
000000000004d560	bl	0x888de8 ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEEC1Ev
000000000004d564	add	x22, x19, #0x260
000000000004d568	str	xzr, [x19, #0x270]
000000000004d56c	movi.2d	v0, #0000000000000000
000000000004d570	str	q0, [x19, #0x260]
000000000004d574	add	x23, x19, #0x280
000000000004d578	stp	q0, q0, [x19, #0x280]
000000000004d57c	mov	x0, x19
000000000004d580	mov	w1, #0x10
000000000004d584	mov	w2, #0x20
000000000004d588	bl	__ZN9CHMapFile4OpenEiPP5ccErr
000000000004d58c	mov	x0, x19
000000000004d590	ldp	x29, x30, [sp, #0x30]
000000000004d594	ldp	x20, x19, [sp, #0x20]
000000000004d598	ldp	x22, x21, [sp, #0x10]
000000000004d59c	ldp	x24, x23, [sp], #0x40
000000000004d5a0	ret
000000000004d5a4	mov	x21, x0
000000000004d5a8	ldr	x0, [x23]
000000000004d5ac	cbz	x0, 0x4d5b8
000000000004d5b0	str	x0, [x19, #0x288]
000000000004d5b4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004d5b8	ldr	x0, [x22]
000000000004d5bc	cbz	x0, 0x4d5c8
000000000004d5c0	str	x0, [x19, #0x268]
000000000004d5c4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004d5c8	mov	x0, x20
000000000004d5cc	bl	__ZNSt3__113basic_fstreamIcNS_11char_traitsIcEEED1Ev
000000000004d5d0	b	0x4d5fc
000000000004d5d4	mov	x21, x0
000000000004d5d8	adrp	x8, 2393 ; 0x9a6000
000000000004d5dc	add	x8, x8, #0xe8
000000000004d5e0	add	x1, x8, #0x8
000000000004d5e4	mov	x0, x20
000000000004d5e8	bl	0x88901c ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
000000000004d5ec	b	0x4d5f4
000000000004d5f0	mov	x21, x0
000000000004d5f4	mov	x0, x22
000000000004d5f8	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000004d5fc	ldrsb	w8, [x19, #0x17]
000000000004d600	tbz	w8, #0x1f, 0x4d60c
000000000004d604	ldr	x0, [x19]
000000000004d608	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004d60c	mov	x0, x21
000000000004d610	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CHMapFile::Open(int, ccErr**)`

- **符号原名**：`__ZN9CHMapFile4OpenEiPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
000000000004d614	sub	sp, sp, #0x50
000000000004d618	stp	x22, x21, [sp, #0x20]
000000000004d61c	stp	x20, x19, [sp, #0x30]
000000000004d620	stp	x29, x30, [sp, #0x40]
000000000004d624	add	x29, sp, #0x40
000000000004d628	mov	x19, x2
000000000004d62c	mov	x21, x1
000000000004d630	mov	x20, x0
000000000004d634	bl	__ZN9CHMapFile5CloseEv
000000000004d638	ldrsb	w8, [x20, #0x17]
000000000004d63c	tbnz	w8, #0x1f, 0x4d64c
000000000004d640	and	x9, x8, #0xff
000000000004d644	cbnz	x9, 0x4d694
000000000004d648	b	0x4d654
000000000004d64c	ldr	x9, [x20, #0x8]
000000000004d650	cbnz	x9, 0x4d694
000000000004d654	adrp	x0, 2249 ; 0x916000
000000000004d658	add	x0, x0, #0x1b8 ; literal pool for: ".hmp"
000000000004d65c	adrp	x1, 2249 ; 0x916000
000000000004d660	add	x1, x1, #0x1bd ; literal pool for: "CS$"
000000000004d664	add	x8, sp, #0x8
000000000004d668	mov	x2, #0x0
000000000004d66c	bl	__Z18CreateTempFilenamePKcS0_S0_
000000000004d670	ldrsb	w8, [x20, #0x17]
000000000004d674	tbz	w8, #0x1f, 0x4d680
000000000004d678	ldr	x0, [x20]
000000000004d67c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004d680	ldur	q0, [sp, #0x8]
000000000004d684	str	q0, [x20]
000000000004d688	ldr	x8, [sp, #0x18]
000000000004d68c	str	x8, [x20, #0x10]
000000000004d690	lsr	x8, x8, #56
000000000004d694	orr	w2, w21, #0x4
000000000004d698	str	w2, [x20, #0x278]
000000000004d69c	add	x21, x20, #0x18
000000000004d6a0	mov	x1, x20
000000000004d6a4	tbz	w8, #0x7, 0x4d6ac
000000000004d6a8	ldr	x1, [x20]
000000000004d6ac	mov	x0, x21
000000000004d6b0	bl	__ZNSt3__113basic_fstreamIcNS_11char_traitsIcEEE4openEPKcj
000000000004d6b4	ldr	x8, [x20, #0x18]
000000000004d6b8	ldur	x8, [x8, #-0x18]
000000000004d6bc	add	x8, x21, x8
000000000004d6c0	ldrb	w8, [x8, #0x20]
000000000004d6c4	mov	w9, #0x5
000000000004d6c8	tst	w8, w9
000000000004d6cc	b.eq	0x4d704
000000000004d6d0	mov	w0, #0x0
000000000004d6d4	bl	__ZN5ccErr12GetLastErrnoEi
000000000004d6d8	mov	x21, x0
000000000004d6dc	mov	x0, x20
000000000004d6e0	bl	__ZN9CHMapFile5CloseEv
000000000004d6e4	adrp	x1, 2249 ; 0x916000
000000000004d6e8	add	x1, x1, #0x1c1 ; literal pool for: "Couldn't open hit map file"
000000000004d6ec	mov	x0, x21
000000000004d6f0	bl	__ZN5ccErr5ChainEPKcz
000000000004d6f4	mov	x1, x0
000000000004d6f8	mov	x0, x19
000000000004d6fc	bl	__Z6SetFREPP5ccErrS0_
000000000004d700	b	0x4d708
000000000004d704	mov	w0, #0x1
000000000004d708	ldp	x29, x30, [sp, #0x40]
000000000004d70c	ldp	x20, x19, [sp, #0x30]
000000000004d710	ldp	x22, x21, [sp, #0x20]
000000000004d714	add	sp, sp, #0x50
000000000004d718	ret
```

### `CHMapFile::DeleteHMap(unsigned long)`

- **符号原名**：`__ZN9CHMapFile10DeleteHMapEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
000000000004d924	stp	x22, x21, [sp, #-0x30]!
000000000004d928	stp	x20, x19, [sp, #0x10]
000000000004d92c	stp	x29, x30, [sp, #0x20]
000000000004d930	add	x29, sp, #0x20
000000000004d934	mov	x20, x1
000000000004d938	mov	x19, x0
000000000004d93c	ldr	x9, [x0, #0x288]
000000000004d940	ldr	x8, [x0, #0x290]
000000000004d944	cmp	x9, x8
000000000004d948	b.eq	0x4d964
000000000004d94c	str	x20, [x9], #0x8
000000000004d950	str	x9, [x19, #0x288]
000000000004d954	ldp	x29, x30, [sp, #0x20]
000000000004d958	ldp	x20, x19, [sp, #0x10]
000000000004d95c	ldp	x22, x21, [sp], #0x30
000000000004d960	ret
000000000004d964	add	x8, x19, #0x280
000000000004d968	ldr	x0, [x8]
000000000004d96c	sub	x10, x9, x0
000000000004d970	asr	x21, x10, #3
000000000004d974	add	x11, x21, #0x1
000000000004d978	lsr	x12, x11, #61
000000000004d97c	cbnz	x12, 0x4da00
000000000004d980	asr	x8, x10, #2
000000000004d984	cmp	x8, x11
000000000004d988	csel	x8, x8, x11, hi
000000000004d98c	mov	x11, #0x7ffffffffffffff8
000000000004d990	mov	x12, #0x1fffffffffffffff
000000000004d994	cmp	x10, x11
000000000004d998	csel	x1, x8, x12, lo
000000000004d99c	cbz	x1, 0x4d9b8
000000000004d9a0	add	x0, x19, #0x290
000000000004d9a4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorImEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000004d9a8	mov	x8, x0
000000000004d9ac	ldr	x9, [x19, #0x288]
000000000004d9b0	ldr	x0, [x19, #0x280]
000000000004d9b4	b	0x4d9bc
000000000004d9b8	mov	x8, #0x0
000000000004d9bc	add	x10, x8, x21, lsl #3
000000000004d9c0	add	x8, x8, x1, lsl #3
000000000004d9c4	mov	x11, x10
000000000004d9c8	str	x20, [x11], #0x8
000000000004d9cc	cmp	x9, x0
000000000004d9d0	b.eq	0x4d9e0
000000000004d9d4	ldr	x12, [x9, #-0x8]!
000000000004d9d8	str	x12, [x10, #-0x8]!
000000000004d9dc	b	0x4d9cc
000000000004d9e0	str	x10, [x19, #0x280]
000000000004d9e4	str	x11, [x19, #0x288]
000000000004d9e8	str	x8, [x19, #0x290]
000000000004d9ec	cbz	x0, 0x4d954
000000000004d9f0	ldp	x29, x30, [sp, #0x20]
000000000004d9f4	ldp	x20, x19, [sp, #0x10]
000000000004d9f8	ldp	x22, x21, [sp], #0x30
000000000004d9fc	b	0x889280 ; symbol stub for: __ZdlPv
000000000004da00	mov	x0, x8
000000000004da04	bl	__ZNKSt3__16vectorImNS_9allocatorImEEE20__throw_length_errorB8ue170006Ev
```

### `CHMapFile::~CHMapFile()`

- **符号原名**：`__ZN9CHMapFileD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
000000000004d860	stp	x22, x21, [sp, #-0x30]!
000000000004d864	stp	x20, x19, [sp, #0x10]
000000000004d868	stp	x29, x30, [sp, #0x20]
000000000004d86c	add	x29, sp, #0x20
000000000004d870	mov	x19, x0
000000000004d874	bl	__ZN9CHMapFile5CloseEv
000000000004d878	ldrsb	w8, [x19, #0x17]
000000000004d87c	mov	x0, x19
000000000004d880	tbz	w8, #0x1f, 0x4d888
000000000004d884	ldr	x0, [x19]
000000000004d888	bl	0x8898f8 ; symbol stub for: _remove
000000000004d88c	ldr	x0, [x19, #0x280]
000000000004d890	cbz	x0, 0x4d89c
000000000004d894	str	x0, [x19, #0x288]
000000000004d898	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004d89c	ldr	x0, [x19, #0x260]
000000000004d8a0	cbz	x0, 0x4d8ac
000000000004d8a4	str	x0, [x19, #0x268]
000000000004d8a8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004d8ac	adrp	x8, 2393 ; 0x9a6000
000000000004d8b0	add	x8, x8, #0x70
000000000004d8b4	add	x9, x8, #0x18
000000000004d8b8	mov	x20, x19
000000000004d8bc	str	x9, [x20, #0x18]!
000000000004d8c0	add	x21, x20, #0x1b0
000000000004d8c4	add	x9, x8, #0x68
000000000004d8c8	str	x9, [x20, #0x1b0]
000000000004d8cc	add	x8, x8, #0x40
000000000004d8d0	str	x8, [x20, #0x10]
000000000004d8d4	add	x0, x20, #0x18
000000000004d8d8	bl	0x888df4 ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEED1Ev
000000000004d8dc	adrp	x8, 2393 ; 0x9a6000
000000000004d8e0	add	x8, x8, #0xe8
000000000004d8e4	add	x1, x8, #0x8
000000000004d8e8	mov	x0, x20
000000000004d8ec	bl	0x88901c ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
000000000004d8f0	mov	x0, x21
000000000004d8f4	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000004d8f8	ldursb	w8, [x20, #-0x1]
000000000004d8fc	tbz	w8, #0x1f, 0x4d908
000000000004d900	ldr	x0, [x19]
000000000004d904	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004d908	mov	x0, x19
000000000004d90c	ldp	x29, x30, [sp, #0x20]
000000000004d910	ldp	x20, x19, [sp, #0x10]
000000000004d914	ldp	x22, x21, [sp], #0x30
000000000004d918	ret
000000000004d91c	bl	___clang_call_terminate
```

### `CHMapFile::Close()`

- **符号原名**：`__ZN9CHMapFile5CloseEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
000000000004d788	stp	x20, x19, [sp, #-0x20]!
000000000004d78c	stp	x29, x30, [sp, #0x10]
000000000004d790	add	x29, sp, #0x10
000000000004d794	add	x19, x0, #0x18
000000000004d798	ldr	x8, [x0, #0xa8]
000000000004d79c	cbz	x8, 0x4d7c4
000000000004d7a0	add	x0, x0, #0x30
000000000004d7a4	bl	0x888ddc ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEE5closeEv
000000000004d7a8	cbnz	x0, 0x4d7c4
000000000004d7ac	ldr	x8, [x19]
000000000004d7b0	ldur	x8, [x8, #-0x18]
000000000004d7b4	add	x0, x19, x8
000000000004d7b8	ldr	w8, [x0, #0x20]
000000000004d7bc	orr	w1, w8, #0x4
000000000004d7c0	bl	0x8891a8 ; symbol stub for: __ZNSt3__18ios_base5clearEj
000000000004d7c4	ldr	x8, [x19]
000000000004d7c8	ldur	x8, [x8, #-0x18]
000000000004d7cc	add	x0, x19, x8
000000000004d7d0	mov	w1, #0x0
000000000004d7d4	ldp	x29, x30, [sp, #0x10]
000000000004d7d8	ldp	x20, x19, [sp], #0x20
000000000004d7dc	b	0x8891a8 ; symbol stub for: __ZNSt3__18ios_base5clearEj
```

### `CHMapFile::IsOpen()`

- **符号原名**：`__ZN9CHMapFile6IsOpenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000004d828	mov	x8, x0
000000000004d82c	ldr	x9, [x8, #0x18]!
000000000004d830	ldur	x9, [x9, #-0x18]
000000000004d834	add	x8, x8, x9
000000000004d838	ldrb	w8, [x8, #0x20]
000000000004d83c	mov	w9, #0x5
000000000004d840	tst	w8, w9
000000000004d844	b.eq	0x4d850
000000000004d848	mov	w0, #0x0
000000000004d84c	ret
000000000004d850	ldr	x8, [x0, #0xa8]
000000000004d854	cmp	x8, #0x0
000000000004d858	cset	w0, ne
000000000004d85c	ret
```

### `CHMapFile::IsDeleted(unsigned long)`

- **符号原名**：`__ZN9CHMapFile9IsDeletedEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000004da08	ldr	x8, [x0, #0x280]
000000000004da0c	ldr	x9, [x0, #0x288]
000000000004da10	cmp	x8, x9
000000000004da14	b.eq	0x4da34
000000000004da18	ldr	x10, [x8]
000000000004da1c	cmp	x10, x1
000000000004da20	b.eq	0x4da34
000000000004da24	add	x8, x8, #0x8
000000000004da28	cmp	x8, x9
000000000004da2c	b.ne	0x4da18
000000000004da30	mov	x8, x9
000000000004da34	cmp	x8, x9
000000000004da38	cset	w0, ne
000000000004da3c	ret
```

