# 类反汇编规范：`CwPrintMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：27

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CwPrintMac::CwPrintMac()` | 26 | Medium |
| `CwPrintMac::SetDefaults()` | 26 | Medium |
| `CwPrintMac::CwPrintMac()` | 1 | Trivial/Inline |
| `CwPrintMac::CwPrintMac(NSPrintInfo*)` | 13 | Medium |
| `CwPrintMac::CwPrintMac(NSPrintInfo*)` | 13 | Medium |
| `CwPrintMac::CwPrintMac(char const*)` | 51 | Complex |
| `CwPrintMac::ReadClassicMacPrintRecord(CwPrintInterface::TPrint const&)` | 130 | Complex |
| `CwPrintMac::CwPrintMac(char const*)` | 1 | Trivial/Inline |
| `CwPrintMac::CwPrintMac(CwPrintMac const&)` | 24 | Medium |
| `CwPrintMac::operator=(CwPrintMac const&)` | 14 | Medium |
| `CwPrintMac::CwPrintMac(CwPrintMac const&)` | 1 | Trivial/Inline |
| `CwPrintMac::~CwPrintMac()` | 15 | Medium |
| `CwPrintMac::~CwPrintMac()` | 1 | Trivial/Inline |
| `CwPrintMac::~CwPrintMac()` | 5 | Medium |
| `CwPrintMac::SetNSPrintInfo(NSPrintInfo*)` | 56 | Complex |
| `CwPrintMac::GetNSPrintInfo() const` | 2 | Trivial/Inline |
| `CwPrintMac::GetVRes() const` | 3 | Trivial/Inline |
| `CwPrintMac::GetHRes() const` | 3 | Trivial/Inline |
| `CwPrintMac::GetScaleFactor() const` | 9 | Medium |
| `CwPrintMac::GetPaperRect() const` | 20 | Medium |
| `CwPrintMac::GetPMPageFormat() const` | 2 | Trivial/Inline |
| `CwPrintMac::GetPageRect() const` | 20 | Medium |
| `CwPrintMac::Validate()` | 32 | Medium |
| `CwPrintMac::GetPMPrintSession() const` | 2 | Trivial/Inline |
| `CwPrintMac::GetPMPrintSettings() const` | 2 | Trivial/Inline |
| `CwPrintMac::MyPrOpen() const` | 191 | Complex |
| `CwPrintMac::MyPrClose() const` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CwPrintMac::MyPrOpen() const`

- **符号原名**：`__ZNK10CwPrintMac8MyPrOpenEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：191 行

```asm
000000000024fe98	sub	sp, sp, #0x1c0
000000000024fe9c	stp	x28, x27, [sp, #0x180]
000000000024fea0	stp	x22, x21, [sp, #0x190]
000000000024fea4	stp	x20, x19, [sp, #0x1a0]
000000000024fea8	stp	x29, x30, [sp, #0x1b0]
000000000024feac	add	x29, sp, #0x1b0
000000000024feb0	ldr	x0, [x0, #0x8]
000000000024feb4	bl	_objc_msgSend$PMPrintSession
000000000024feb8	cbz	x0, 0x24fec4
000000000024febc	mov	w19, #0x0
000000000024fec0	b	0x250078
000000000024fec4	adrp	x1, 965 ; 0x614000
000000000024fec8	add	x1, x1, #0xcff ; literal pool for: ""
000000000024fecc	add	x0, sp, #0x18
000000000024fed0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000024fed4	adrp	x1, 965 ; 0x614000
000000000024fed8	add	x1, x1, #0xcff ; literal pool for: ""
000000000024fedc	sub	x0, x29, #0x60
000000000024fee0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000024fee4	adrp	x1, 965 ; 0x614000
000000000024fee8	add	x1, x1, #0xcff ; literal pool for: ""
000000000024feec	sub	x0, x29, #0x78
000000000024fef0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000024fef4	adrp	x1, 965 ; 0x614000
000000000024fef8	add	x1, x1, #0xcff ; literal pool for: ""
000000000024fefc	sub	x0, x29, #0x90
000000000024ff00	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000024ff04	sub	x8, x29, #0x48
000000000024ff08	add	x1, sp, #0x18
000000000024ff0c	sub	x2, x29, #0x60
000000000024ff10	sub	x3, x29, #0x78
000000000024ff14	sub	x4, x29, #0x90
000000000024ff18	mov	w0, #0xe000
000000000024ff1c	bl	__Z14Rsrc_GetStringiRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
000000000024ff20	ldursb	w8, [x29, #-0x79]
000000000024ff24	tbz	w8, #0x1f, 0x24ff30
000000000024ff28	ldur	x0, [x29, #-0x90]
000000000024ff2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000024ff30	ldursb	w8, [x29, #-0x61]
000000000024ff34	tbz	w8, #0x1f, 0x24ff40
000000000024ff38	ldur	x0, [x29, #-0x78]
000000000024ff3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000024ff40	ldursb	w8, [x29, #-0x49]
000000000024ff44	tbz	w8, #0x1f, 0x24ff50
000000000024ff48	ldur	x0, [x29, #-0x60]
000000000024ff4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000024ff50	ldrsb	w8, [sp, #0x2f]
000000000024ff54	tbz	w8, #0x1f, 0x24ff60
000000000024ff58	ldr	x0, [sp, #0x18]
000000000024ff5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000024ff60	sub	x8, x29, #0x60
000000000024ff64	mov	w0, #-0x32
000000000024ff68	bl	__ZN14OSErrException17ErrorCodeToStringEs
000000000024ff6c	add	x0, sp, #0x18
000000000024ff70	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000024ff74	add	x0, sp, #0x18
000000000024ff78	mov	w1, #-0x32
000000000024ff7c	bl	0x5756ec ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEs
000000000024ff80	adrp	x1, 965 ; 0x614000
000000000024ff84	add	x1, x1, #0xcff ; literal pool for: ""
000000000024ff88	sub	x0, x29, #0x90
000000000024ff8c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000024ff90	add	x8, sp, #0x18
000000000024ff94	add	x20, x8, #0x8
000000000024ff98	mov	x8, sp
000000000024ff9c	mov	x0, x20
000000000024ffa0	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000024ffa4	sub	x8, x29, #0x78
000000000024ffa8	sub	x1, x29, #0x48
000000000024ffac	sub	x2, x29, #0x60
000000000024ffb0	sub	x3, x29, #0x90
000000000024ffb4	mov	x4, sp
000000000024ffb8	mov	w0, #0x24f
000000000024ffbc	bl	__Z14Rsrc_GetStringiRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
000000000024ffc0	sub	x0, x29, #0x78
000000000024ffc4	bl	__ZN14OSErrException18CustomErrorMessageERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000024ffc8	mov	x19, x0
000000000024ffcc	ldursb	w8, [x29, #-0x61]
000000000024ffd0	tbz	w8, #0x1f, 0x24ffdc
000000000024ffd4	ldur	x0, [x29, #-0x78]
000000000024ffd8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000024ffdc	ldrsb	w8, [sp, #0x17]
000000000024ffe0	tbz	w8, #0x1f, 0x24ffec
000000000024ffe4	ldr	x0, [sp]
000000000024ffe8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000024ffec	ldursb	w8, [x29, #-0x79]
000000000024fff0	tbz	w8, #0x1f, 0x24fffc
000000000024fff4	ldur	x0, [x29, #-0x90]
000000000024fff8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000024fffc	adrp	x21, 1067 ; 0x67a000
0000000000250000	ldr	x21, [x21, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000250004	ldr	x8, [x21]
0000000000250008	str	x8, [sp, #0x18]
000000000025000c	ldr	x9, [x21, #0x18]
0000000000250010	ldur	x8, [x8, #-0x18]
0000000000250014	add	x22, sp, #0x18
0000000000250018	str	x9, [x22, x8]
000000000025001c	adrp	x8, 1066 ; 0x67a000
0000000000250020	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000250024	add	x8, x8, #0x10
0000000000250028	str	x8, [sp, #0x20]
000000000025002c	ldrsb	w8, [sp, #0x77]
0000000000250030	tbz	w8, #0x1f, 0x25003c
0000000000250034	ldr	x0, [sp, #0x60]
0000000000250038	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025003c	mov	x0, x20
0000000000250040	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000250044	add	x1, x21, #0x8
0000000000250048	add	x0, sp, #0x18
000000000025004c	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000250050	add	x0, x22, #0x70
0000000000250054	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000250058	ldursb	w8, [x29, #-0x49]
000000000025005c	tbz	w8, #0x1f, 0x250068
0000000000250060	ldur	x0, [x29, #-0x60]
0000000000250064	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000250068	ldursb	w8, [x29, #-0x31]
000000000025006c	tbz	w8, #0x1f, 0x250078
0000000000250070	ldur	x0, [x29, #-0x48]
0000000000250074	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000250078	mov	x0, x19
000000000025007c	ldp	x29, x30, [sp, #0x1b0]
0000000000250080	ldp	x20, x19, [sp, #0x1a0]
0000000000250084	ldp	x22, x21, [sp, #0x190]
0000000000250088	ldp	x28, x27, [sp, #0x180]
000000000025008c	add	sp, sp, #0x1c0
0000000000250090	ret
0000000000250094	mov	x19, x0
0000000000250098	ldursb	w8, [x29, #-0x61]
000000000025009c	tbz	w8, #0x1f, 0x2500b0
00000000002500a0	ldur	x0, [x29, #-0x78]
00000000002500a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002500a8	b	0x2500b0
00000000002500ac	mov	x19, x0
00000000002500b0	ldrsb	w8, [sp, #0x17]
00000000002500b4	tbz	w8, #0x1f, 0x2500c8
00000000002500b8	ldr	x0, [sp]
00000000002500bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002500c0	b	0x2500c8
00000000002500c4	mov	x19, x0
00000000002500c8	ldursb	w8, [x29, #-0x79]
00000000002500cc	tbz	w8, #0x1f, 0x2500e4
00000000002500d0	ldur	x0, [x29, #-0x90]
00000000002500d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002500d8	b	0x2500e4
00000000002500dc	b	0x2500e0
00000000002500e0	mov	x19, x0
00000000002500e4	add	x0, sp, #0x18
00000000002500e8	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000002500ec	ldursb	w8, [x29, #-0x49]
00000000002500f0	tbz	w8, #0x1f, 0x25010c
00000000002500f4	ldur	x0, [x29, #-0x60]
00000000002500f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002500fc	b	0x25010c
0000000000250100	mov	x19, x0
0000000000250104	b	0x2500ec
0000000000250108	mov	x19, x0
000000000025010c	ldursb	w8, [x29, #-0x31]
0000000000250110	tbz	w8, #0x1f, 0x250178
0000000000250114	ldur	x0, [x29, #-0x48]
0000000000250118	b	0x250174
000000000025011c	mov	x19, x0
0000000000250120	ldursb	w8, [x29, #-0x79]
0000000000250124	tbz	w8, #0x1f, 0x250138
0000000000250128	ldur	x0, [x29, #-0x90]
000000000025012c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000250130	b	0x250138
0000000000250134	mov	x19, x0
0000000000250138	ldursb	w8, [x29, #-0x61]
000000000025013c	tbz	w8, #0x1f, 0x250150
0000000000250140	ldur	x0, [x29, #-0x78]
0000000000250144	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000250148	b	0x250150
000000000025014c	mov	x19, x0
0000000000250150	ldursb	w8, [x29, #-0x49]
0000000000250154	tbz	w8, #0x1f, 0x250168
0000000000250158	ldur	x0, [x29, #-0x60]
000000000025015c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000250160	b	0x250168
0000000000250164	mov	x19, x0
0000000000250168	ldrsb	w8, [sp, #0x2f]
000000000025016c	tbz	w8, #0x1f, 0x250178
0000000000250170	ldr	x0, [sp, #0x18]
0000000000250174	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000250178	mov	x0, x19
000000000025017c	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000250180	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000250184	mov	w19, #0x250
0000000000250188	b	0x250078
000000000025018c	mov	x19, x0
0000000000250190	b	0x250178
```

### `CwPrintMac::ReadClassicMacPrintRecord(CwPrintInterface::TPrint const&)`

- **符号原名**：`__ZN10CwPrintMac25ReadClassicMacPrintRecordERKN16CwPrintInterface6TPrintE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：130 行

```asm
000000000024f940	sub	sp, sp, #0x150
000000000024f944	stp	d9, d8, [sp, #0x100]
000000000024f948	stp	x24, x23, [sp, #0x110]
000000000024f94c	stp	x22, x21, [sp, #0x120]
000000000024f950	stp	x20, x19, [sp, #0x130]
000000000024f954	stp	x29, x30, [sp, #0x140]
000000000024f958	add	x29, sp, #0x140
000000000024f95c	mov	x19, x0
000000000024f960	add	x0, sp, #0x60
000000000024f964	bl	__ZN14CwPrintGenericC1ERKN16CwPrintInterface6TPrintE
000000000024f968	mov	x8, #0x4052000000000000
000000000024f96c	fmov	d0, x8
000000000024f970	add	x8, sp, #0x40
000000000024f974	add	x0, sp, #0x60
000000000024f978	fmov	d1, d0
000000000024f97c	bl	__ZNK14CwPrintGeneric26GetPaperRectWithResolutionEdd
000000000024f980	ldr	q1, [sp, #0x50]
000000000024f984	ldr	q0, [sp, #0x40]
000000000024f988	stp	q0, q1, [sp]
000000000024f98c	str	xzr, [sp, #0x38]
000000000024f990	add	x0, sp, #0x38
000000000024f994	bl	0x5730e8 ; symbol stub for: _PMCreateGenericPrinter
000000000024f998	ldr	x0, [sp, #0x38]
000000000024f99c	cbz	x0, 0x24faf4
000000000024f9a0	str	xzr, [sp, #0x30]
000000000024f9a4	add	x1, sp, #0x30
000000000024f9a8	bl	0x573124 ; symbol stub for: _PMPrinterGetPaperList
000000000024f9ac	ldr	x0, [sp, #0x30]
000000000024f9b0	cbz	x0, 0x24faec
000000000024f9b4	mov	x21, #0x0
000000000024f9b8	mov	x20, #0x0
000000000024f9bc	ldp	q1, q0, [sp]
000000000024f9c0	fsub.2d	v0, v0, v1
000000000024f9c4	str	q0, [sp, #0x10]
000000000024f9c8	mov	x8, #0x7ff0000000000000
000000000024f9cc	fmov	d8, x8
000000000024f9d0	sub	x23, x29, #0x60
000000000024f9d4	bl	0x572788 ; symbol stub for: _CFArrayGetCount
000000000024f9d8	cmp	x21, x0
000000000024f9dc	b.ge	0x24fa38
000000000024f9e0	ldr	x0, [sp, #0x30]
000000000024f9e4	mov	x1, x21
000000000024f9e8	bl	0x572794 ; symbol stub for: _CFArrayGetValueAtIndex
000000000024f9ec	mov	x22, x0
000000000024f9f0	stur	xzr, [x29, #-0x60]
000000000024f9f4	sub	x1, x29, #0x60
000000000024f9f8	bl	0x573118 ; symbol stub for: _PMPaperGetWidth
000000000024f9fc	stur	xzr, [x29, #-0x80]
000000000024fa00	sub	x1, x29, #0x80
000000000024fa04	mov	x0, x22
000000000024fa08	bl	0x57310c ; symbol stub for: _PMPaperGetHeight
000000000024fa0c	ldur	d0, [x29, #-0x80]
000000000024fa10	ld1.d	{ v0 }[1], [x23]
000000000024fa14	ldr	q1, [sp, #0x10]
000000000024fa18	fabd.2d	v0, v1, v0
000000000024fa1c	faddp.2d	d0, v0
000000000024fa20	fcmp	d0, d8
000000000024fa24	fcsel	d8, d0, d8, mi
000000000024fa28	csel	x20, x22, x20, mi
000000000024fa2c	add	x21, x21, #0x1
000000000024fa30	ldr	x0, [sp, #0x30]
000000000024fa34	b	0x24f9d4
000000000024fa38	cbz	x20, 0x24faec
000000000024fa3c	adrp	x8, 1065 ; 0x678000
000000000024fa40	ldr	x8, [x8, #0x838] ; literal pool symbol address: _NSZeroSize
000000000024fa44	ldr	q0, [x8]
000000000024fa48	str	q0, [sp, #0x20]
000000000024fa4c	add	x21, sp, #0x20
000000000024fa50	add	x1, sp, #0x20
000000000024fa54	mov	x0, x20
000000000024fa58	bl	0x573118 ; symbol stub for: _PMPaperGetWidth
000000000024fa5c	orr	x1, x21, #0x8
000000000024fa60	mov	x0, x20
000000000024fa64	bl	0x57310c ; symbol stub for: _PMPaperGetHeight
000000000024fa68	ldp	d0, d1, [sp, #0x20]
000000000024fa6c	ldr	x0, [x19, #0x8]
000000000024fa70	bl	"_objc_msgSend$setPaperSize:"
000000000024fa74	ldr	x8, [sp, #0x60]
000000000024fa78	ldr	x9, [x8, #0x18]
000000000024fa7c	sub	x8, x29, #0x60
000000000024fa80	add	x0, sp, #0x60
000000000024fa84	blr	x9
000000000024fa88	ldur	d8, [x29, #-0x48]
000000000024fa8c	ldur	d9, [x29, #-0x58]
000000000024fa90	ldr	x8, [sp, #0x60]
000000000024fa94	ldr	x9, [x8, #0x18]
000000000024fa98	sub	x8, x29, #0x80
000000000024fa9c	add	x0, sp, #0x60
000000000024faa0	blr	x9
000000000024faa4	fsub	d0, d8, d9
000000000024faa8	ldur	d1, [x29, #-0x70]
000000000024faac	ldur	d2, [x29, #-0x80]
000000000024fab0	fsub	d1, d1, d2
000000000024fab4	fcmp	d0, d1
000000000024fab8	cset	w2, gt
000000000024fabc	ldr	x0, [x19, #0x8]
000000000024fac0	bl	"_objc_msgSend$setOrientation:"
000000000024fac4	ldr	d0, [sp, #0xb8]
000000000024fac8	mov	x8, #0x4059000000000000
000000000024facc	fmov	d1, x8
000000000024fad0	ldr	x0, [x19, #0x8]
000000000024fad4	fdiv	d0, d0, d1
000000000024fad8	bl	"_objc_msgSend$setScalingFactor:"
000000000024fadc	ldr	x8, [x19]
000000000024fae0	ldr	x8, [x8, #0x38]
000000000024fae4	mov	x0, x19
000000000024fae8	blr	x8
000000000024faec	ldr	x0, [sp, #0x38]
000000000024faf0	bl	0x573130 ; symbol stub for: _PMRelease
000000000024faf4	add	x0, sp, #0x60
000000000024faf8	bl	__ZN16CwPrintInterfaceD2Ev
000000000024fafc	ldp	x29, x30, [sp, #0x140]
000000000024fb00	ldp	x20, x19, [sp, #0x130]
000000000024fb04	ldp	x22, x21, [sp, #0x120]
000000000024fb08	ldp	x24, x23, [sp, #0x110]
000000000024fb0c	ldp	d9, d8, [sp, #0x100]
000000000024fb10	add	sp, sp, #0x150
000000000024fb14	ret
000000000024fb18	b	0x24fb34
000000000024fb1c	b	0x24fb34
000000000024fb20	b	0x24fb34
000000000024fb24	b	0x24fb34
000000000024fb28	b	0x24fb34
000000000024fb2c	b	0x24fb34
000000000024fb30	b	0x24fb34
000000000024fb34	mov	x19, x0
000000000024fb38	add	x0, sp, #0x60
000000000024fb3c	bl	__ZN16CwPrintInterfaceD2Ev
000000000024fb40	mov	x0, x19
000000000024fb44	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwPrintMac::SetNSPrintInfo(NSPrintInfo*)`

- **符号原名**：`__ZN10CwPrintMac14SetNSPrintInfoEP11NSPrintInfo`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
000000000024fc3c	sub	sp, sp, #0x40
000000000024fc40	stp	x22, x21, [sp, #0x10]
000000000024fc44	stp	x20, x19, [sp, #0x20]
000000000024fc48	stp	x29, x30, [sp, #0x30]
000000000024fc4c	add	x29, sp, #0x30
000000000024fc50	mov	x19, x0
000000000024fc54	mov	x0, x1
000000000024fc58	bl	0x575fe0 ; symbol stub for: _objc_retain
000000000024fc5c	mov	x21, x0
000000000024fc60	cbz	x0, 0x24fc80
000000000024fc64	ldr	x0, [x19, #0x8]
000000000024fc68	str	x21, [x19, #0x8]
000000000024fc6c	ldp	x29, x30, [sp, #0x30]
000000000024fc70	ldp	x20, x19, [sp, #0x20]
000000000024fc74	ldp	x22, x21, [sp, #0x10]
000000000024fc78	add	sp, sp, #0x40
000000000024fc7c	b	0x575fd4 ; symbol stub for: _objc_release
000000000024fc80	adrp	x8, 1145 ; 0x6c8000
000000000024fc84	ldr	x0, [x8, #0x860] ; Objc class ref: bad class ref
000000000024fc88	bl	_objc_msgSend$currentHandler
000000000024fc8c	mov	x29, x29
000000000024fc90	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000024fc94	mov	x20, x0
000000000024fc98	adrp	x8, 1145 ; 0x6c8000
000000000024fc9c	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
000000000024fca0	adrp	x2, 983 ; 0x626000
000000000024fca4	add	x2, x2, #0x367 ; literal pool for: "void CwPrintMac::SetNSPrintInfo(NSPrintInfo *__strong)"
000000000024fca8	bl	"_objc_msgSend$stringWithUTF8String:"
000000000024fcac	mov	x29, x29
000000000024fcb0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000024fcb4	mov	x22, x0
000000000024fcb8	adrp	x8, 1124 ; 0x6b3000
000000000024fcbc	add	x8, x8, #0x38 ; Objc cfstring ref: @"bad cfstring ref"
000000000024fcc0	adrp	x3, 1124 ; 0x6b3000
000000000024fcc4	add	x3, x3, #0x18 ; Objc cfstring ref: @"bad cfstring ref"
000000000024fcc8	adrp	x5, 1122 ; 0x6b1000
000000000024fccc	add	x5, x5, #0x4b8 ; Objc cfstring ref: @"bad cfstring ref"
000000000024fcd0	str	x8, [sp]
000000000024fcd4	mov	x0, x20
000000000024fcd8	mov	x2, x22
000000000024fcdc	mov	w4, #0x57
000000000024fce0	bl	"_objc_msgSend$handleFailureInFunction:file:lineNumber:description:"
000000000024fce4	mov	x0, x22
000000000024fce8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000024fcec	mov	x0, x20
000000000024fcf0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000024fcf4	b	0x24fc64
000000000024fcf8	mov	x19, x0
000000000024fcfc	mov	x0, x22
000000000024fd00	bl	0x575fd4 ; symbol stub for: _objc_release
000000000024fd04	b	0x24fd0c
000000000024fd08	mov	x19, x0
000000000024fd0c	mov	x0, x20
000000000024fd10	bl	0x575fd4 ; symbol stub for: _objc_release
000000000024fd14	mov	x0, x19
000000000024fd18	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwPrintMac::CwPrintMac(char const*)`

- **符号原名**：`__ZN10CwPrintMacC2EPKc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
000000000024f874	sub	sp, sp, #0xa0
000000000024f878	stp	x20, x19, [sp, #0x80]
000000000024f87c	stp	x29, x30, [sp, #0x90]
000000000024f880	add	x29, sp, #0x90
000000000024f884	mov	x20, x1
000000000024f888	mov	x19, x0
000000000024f88c	adrp	x8, 1067 ; 0x67a000
000000000024f890	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000024f894	ldr	x8, [x8]
000000000024f898	stur	x8, [x29, #-0x18]
000000000024f89c	adrp	x8, 1094 ; 0x695000
000000000024f8a0	add	x8, x8, #0xe78
000000000024f8a4	str	x8, [x0]
000000000024f8a8	adrp	x8, 1145 ; 0x6c8000
000000000024f8ac	ldr	x0, [x8, #0xa40] ; Objc class ref: bad class ref
000000000024f8b0	bl	0x575ee4 ; symbol stub for: _objc_alloc_init
000000000024f8b4	str	x0, [x19, #0x8]
000000000024f8b8	mov	x0, x19
000000000024f8bc	bl	__ZN10CwPrintMac11SetDefaultsEv
000000000024f8c0	cbz	x20, 0x24f8e8
000000000024f8c4	mov	x8, sp
000000000024f8c8	mov	x0, x20
000000000024f8cc	bl	__ZN16CwPrintInterface35ReadClassicMacPrintRecordFromBufferEPKc
000000000024f8d0	ldrsh	w8, [sp]
000000000024f8d4	cmn	w8, #0x1
000000000024f8d8	b.eq	0x24f8e8
000000000024f8dc	mov	x1, sp
000000000024f8e0	mov	x0, x19
000000000024f8e4	bl	__ZN10CwPrintMac25ReadClassicMacPrintRecordERKN16CwPrintInterface6TPrintE
000000000024f8e8	ldur	x8, [x29, #-0x18]
000000000024f8ec	adrp	x9, 1067 ; 0x67a000
000000000024f8f0	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000024f8f4	ldr	x9, [x9]
000000000024f8f8	cmp	x9, x8
000000000024f8fc	b.ne	0x24f914
000000000024f900	mov	x0, x19
000000000024f904	ldp	x29, x30, [sp, #0x90]
000000000024f908	ldp	x20, x19, [sp, #0x80]
000000000024f90c	add	sp, sp, #0xa0
000000000024f910	ret
000000000024f914	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000024f918	b	0x24f91c
000000000024f91c	mov	x20, x0
000000000024f920	ldr	x0, [x19, #0x8]
000000000024f924	bl	0x575fd4 ; symbol stub for: _objc_release
000000000024f928	b	0x24f930
000000000024f92c	mov	x20, x0
000000000024f930	mov	x0, x19
000000000024f934	bl	__ZN16CwPrintInterfaceD2Ev
000000000024f938	mov	x0, x20
000000000024f93c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwPrintMac::Validate()`

- **符号原名**：`__ZN10CwPrintMac8ValidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
000000000024fe08	sub	sp, sp, #0x30
000000000024fe0c	stp	x20, x19, [sp, #0x10]
000000000024fe10	stp	x29, x30, [sp, #0x20]
000000000024fe14	add	x29, sp, #0x20
000000000024fe18	mov	x19, x0
000000000024fe1c	strb	wzr, [sp, #0xf]
000000000024fe20	ldr	x0, [x0, #0x8]
000000000024fe24	bl	_objc_msgSend$PMPrintSession
000000000024fe28	mov	x20, x0
000000000024fe2c	ldr	x0, [x19, #0x8]
000000000024fe30	bl	_objc_msgSend$PMPageFormat
000000000024fe34	mov	x1, x0
000000000024fe38	add	x2, sp, #0xf
000000000024fe3c	mov	x0, x20
000000000024fe40	bl	0x573154 ; symbol stub for: _PMSessionValidatePageFormat
000000000024fe44	ldr	x0, [x19, #0x8]
000000000024fe48	bl	_objc_msgSend$updateFromPMPageFormat
000000000024fe4c	ldr	x0, [x19, #0x8]
000000000024fe50	bl	_objc_msgSend$PMPrintSession
000000000024fe54	mov	x20, x0
000000000024fe58	ldr	x0, [x19, #0x8]
000000000024fe5c	bl	_objc_msgSend$PMPrintSettings
000000000024fe60	mov	x1, x0
000000000024fe64	add	x2, sp, #0xf
000000000024fe68	mov	x0, x20
000000000024fe6c	bl	0x573160 ; symbol stub for: _PMSessionValidatePrintSettings
000000000024fe70	ldr	x0, [x19, #0x8]
000000000024fe74	bl	_objc_msgSend$updateFromPMPrintSettings
000000000024fe78	ldp	x29, x30, [sp, #0x20]
000000000024fe7c	ldp	x20, x19, [sp, #0x10]
000000000024fe80	add	sp, sp, #0x30
000000000024fe84	ret
```

### `CwPrintMac::CwPrintMac()`

- **符号原名**：`__ZN10CwPrintMacC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
000000000024f738	stp	x20, x19, [sp, #-0x20]!
000000000024f73c	stp	x29, x30, [sp, #0x10]
000000000024f740	add	x29, sp, #0x10
000000000024f744	mov	x19, x0
000000000024f748	adrp	x8, 1094 ; 0x695000
000000000024f74c	add	x8, x8, #0xe78
000000000024f750	str	x8, [x0]
000000000024f754	adrp	x8, 1145 ; 0x6c8000
000000000024f758	ldr	x0, [x8, #0xa40] ; Objc class ref: bad class ref
000000000024f75c	bl	0x575ee4 ; symbol stub for: _objc_alloc_init
000000000024f760	str	x0, [x19, #0x8]
000000000024f764	mov	x0, x19
000000000024f768	bl	__ZN10CwPrintMac11SetDefaultsEv
000000000024f76c	mov	x0, x19
000000000024f770	ldp	x29, x30, [sp, #0x10]
000000000024f774	ldp	x20, x19, [sp], #0x20
000000000024f778	ret
000000000024f77c	mov	x20, x0
000000000024f780	ldr	x0, [x19, #0x8]
000000000024f784	bl	0x575fd4 ; symbol stub for: _objc_release
000000000024f788	b	0x24f790
000000000024f78c	mov	x20, x0
000000000024f790	mov	x0, x19
000000000024f794	bl	__ZN16CwPrintInterfaceD2Ev
000000000024f798	mov	x0, x20
000000000024f79c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwPrintMac::SetDefaults()`

- **符号原名**：`__ZN10CwPrintMac11SetDefaultsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
000000000024f7a0	stp	x20, x19, [sp, #-0x20]!
000000000024f7a4	stp	x29, x30, [sp, #0x10]
000000000024f7a8	add	x29, sp, #0x10
000000000024f7ac	mov	x19, x0
000000000024f7b0	ldr	x0, [x0, #0x8]
000000000024f7b4	bl	_objc_msgSend$PMPrintSession
000000000024f7b8	mov	x20, x0
000000000024f7bc	ldr	x0, [x19, #0x8]
000000000024f7c0	bl	_objc_msgSend$PMPageFormat
000000000024f7c4	mov	x1, x0
000000000024f7c8	mov	x0, x20
000000000024f7cc	bl	0x57313c ; symbol stub for: _PMSessionDefaultPageFormat
000000000024f7d0	ldr	x0, [x19, #0x8]
000000000024f7d4	bl	_objc_msgSend$updateFromPMPageFormat
000000000024f7d8	ldr	x0, [x19, #0x8]
000000000024f7dc	bl	_objc_msgSend$PMPrintSession
000000000024f7e0	mov	x20, x0
000000000024f7e4	ldr	x0, [x19, #0x8]
000000000024f7e8	bl	_objc_msgSend$PMPrintSettings
000000000024f7ec	mov	x1, x0
000000000024f7f0	mov	x0, x20
000000000024f7f4	bl	0x573148 ; symbol stub for: _PMSessionDefaultPrintSettings
000000000024f7f8	ldr	x0, [x19, #0x8]
000000000024f7fc	ldp	x29, x30, [sp, #0x10]
000000000024f800	ldp	x20, x19, [sp], #0x20
000000000024f804	b	_objc_msgSend$updateFromPMPrintSettings
```

### `CwPrintMac::CwPrintMac(CwPrintMac const&)`

- **符号原名**：`__ZN10CwPrintMacC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000024fb4c	stp	x20, x19, [sp, #-0x20]!
000000000024fb50	stp	x29, x30, [sp, #0x10]
000000000024fb54	add	x29, sp, #0x10
000000000024fb58	mov	x19, x0
000000000024fb5c	adrp	x8, 1094 ; 0x695000
000000000024fb60	add	x8, x8, #0xe78
000000000024fb64	stp	x8, xzr, [x0]
000000000024fb68	ldr	x0, [x1, #0x8]
000000000024fb6c	bl	_objc_msgSend$copy
000000000024fb70	ldr	x8, [x19, #0x8]
000000000024fb74	str	x0, [x19, #0x8]
000000000024fb78	mov	x0, x8
000000000024fb7c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000024fb80	mov	x0, x19
000000000024fb84	ldp	x29, x30, [sp, #0x10]
000000000024fb88	ldp	x20, x19, [sp], #0x20
000000000024fb8c	ret
000000000024fb90	mov	x20, x0
000000000024fb94	ldr	x0, [x19, #0x8]
000000000024fb98	bl	0x575fd4 ; symbol stub for: _objc_release
000000000024fb9c	mov	x0, x19
000000000024fba0	bl	__ZN16CwPrintInterfaceD2Ev
000000000024fba4	mov	x0, x20
000000000024fba8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwPrintMac::GetPaperRect() const`

- **符号原名**：`__ZNK10CwPrintMac12GetPaperRectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
000000000024fd60	sub	sp, sp, #0x40
000000000024fd64	stp	x20, x19, [sp, #0x20]
000000000024fd68	stp	x29, x30, [sp, #0x30]
000000000024fd6c	add	x29, sp, #0x30
000000000024fd70	mov	x19, x8
000000000024fd74	ldr	x0, [x0, #0x8]
000000000024fd78	bl	_objc_msgSend$PMPageFormat
000000000024fd7c	mov	x1, sp
000000000024fd80	bl	0x573100 ; symbol stub for: _PMGetAdjustedPaperRect
000000000024fd84	tst	w0, #0xffff
000000000024fd88	b.eq	0x24fd98
000000000024fd8c	movi.2d	v0, #0000000000000000
000000000024fd90	stp	q0, q0, [x19]
000000000024fd94	b	0x24fda0
000000000024fd98	ldp	q0, q1, [sp]
000000000024fd9c	stp	q0, q1, [x19]
000000000024fda0	ldp	x29, x30, [sp, #0x30]
000000000024fda4	ldp	x20, x19, [sp, #0x20]
000000000024fda8	add	sp, sp, #0x40
000000000024fdac	ret
```

### `CwPrintMac::GetPageRect() const`

- **符号原名**：`__ZNK10CwPrintMac11GetPageRectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
000000000024fdb8	sub	sp, sp, #0x40
000000000024fdbc	stp	x20, x19, [sp, #0x20]
000000000024fdc0	stp	x29, x30, [sp, #0x30]
000000000024fdc4	add	x29, sp, #0x30
000000000024fdc8	mov	x19, x8
000000000024fdcc	ldr	x0, [x0, #0x8]
000000000024fdd0	bl	_objc_msgSend$PMPageFormat
000000000024fdd4	mov	x1, sp
000000000024fdd8	bl	0x5730f4 ; symbol stub for: _PMGetAdjustedPageRect
000000000024fddc	tst	w0, #0xffff
000000000024fde0	b.eq	0x24fdf0
000000000024fde4	movi.2d	v0, #0000000000000000
000000000024fde8	stp	q0, q0, [x19]
000000000024fdec	b	0x24fdf8
000000000024fdf0	ldp	q0, q1, [sp]
000000000024fdf4	stp	q0, q1, [x19]
000000000024fdf8	ldp	x29, x30, [sp, #0x30]
000000000024fdfc	ldp	x20, x19, [sp, #0x20]
000000000024fe00	add	sp, sp, #0x40
000000000024fe04	ret
```

### `CwPrintMac::~CwPrintMac()`

- **符号原名**：`__ZN10CwPrintMacD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
000000000024fbe8	stp	x20, x19, [sp, #-0x20]!
000000000024fbec	stp	x29, x30, [sp, #0x10]
000000000024fbf0	add	x29, sp, #0x10
000000000024fbf4	mov	x19, x0
000000000024fbf8	ldr	x0, [x0, #0x8]
000000000024fbfc	adrp	x8, 1094 ; 0x695000
000000000024fc00	add	x8, x8, #0xe78
000000000024fc04	stp	x8, xzr, [x19]
000000000024fc08	bl	0x575fd4 ; symbol stub for: _objc_release
000000000024fc0c	ldr	x0, [x19, #0x8]
000000000024fc10	bl	0x575fd4 ; symbol stub for: _objc_release
000000000024fc14	mov	x0, x19
000000000024fc18	ldp	x29, x30, [sp, #0x10]
000000000024fc1c	ldp	x20, x19, [sp], #0x20
000000000024fc20	b	__ZN16CwPrintInterfaceD2Ev
```

### `CwPrintMac::operator=(CwPrintMac const&)`

- **符号原名**：`__ZN10CwPrintMacaSERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000024fbac	stp	x20, x19, [sp, #-0x20]!
000000000024fbb0	stp	x29, x30, [sp, #0x10]
000000000024fbb4	add	x29, sp, #0x10
000000000024fbb8	mov	x19, x0
000000000024fbbc	ldr	x0, [x1, #0x8]
000000000024fbc0	bl	_objc_msgSend$copy
000000000024fbc4	ldr	x8, [x19, #0x8]
000000000024fbc8	str	x0, [x19, #0x8]
000000000024fbcc	mov	x0, x8
000000000024fbd0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000024fbd4	mov	x0, x19
000000000024fbd8	ldp	x29, x30, [sp, #0x10]
000000000024fbdc	ldp	x20, x19, [sp], #0x20
000000000024fbe0	ret
```

### `CwPrintMac::CwPrintMac(NSPrintInfo*)`

- **符号原名**：`__ZN10CwPrintMacC2EP11NSPrintInfo`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000024f80c	stp	x20, x19, [sp, #-0x20]!
000000000024f810	stp	x29, x30, [sp, #0x10]
000000000024f814	add	x29, sp, #0x10
000000000024f818	mov	x19, x0
000000000024f81c	mov	x0, x1
000000000024f820	bl	0x575fe0 ; symbol stub for: _objc_retain
000000000024f824	adrp	x8, 1094 ; 0x695000
000000000024f828	add	x8, x8, #0xe78
000000000024f82c	stp	x8, x0, [x19]
000000000024f830	mov	x0, x19
000000000024f834	ldp	x29, x30, [sp, #0x10]
000000000024f838	ldp	x20, x19, [sp], #0x20
000000000024f83c	ret
```

### `CwPrintMac::CwPrintMac(NSPrintInfo*)`

- **符号原名**：`__ZN10CwPrintMacC1EP11NSPrintInfo`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000024f840	stp	x20, x19, [sp, #-0x20]!
000000000024f844	stp	x29, x30, [sp, #0x10]
000000000024f848	add	x29, sp, #0x10
000000000024f84c	mov	x19, x0
000000000024f850	mov	x0, x1
000000000024f854	bl	0x575fe0 ; symbol stub for: _objc_retain
000000000024f858	adrp	x8, 1094 ; 0x695000
000000000024f85c	add	x8, x8, #0xe78
000000000024f860	stp	x8, x0, [x19]
000000000024f864	mov	x0, x19
000000000024f868	ldp	x29, x30, [sp, #0x10]
000000000024f86c	ldp	x20, x19, [sp], #0x20
000000000024f870	ret
```

### `CwPrintMac::GetScaleFactor() const`

- **符号原名**：`__ZNK10CwPrintMac14GetScaleFactorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
000000000024fd3c	stp	x29, x30, [sp, #-0x10]!
000000000024fd40	mov	x29, sp
000000000024fd44	ldr	x0, [x0, #0x8]
000000000024fd48	bl	_objc_msgSend$scalingFactor
000000000024fd4c	mov	x8, #0x4059000000000000
000000000024fd50	fmov	d1, x8
000000000024fd54	fmul	d0, d0, d1
000000000024fd58	ldp	x29, x30, [sp], #0x10
000000000024fd5c	ret
```

### `CwPrintMac::~CwPrintMac()`

- **符号原名**：`__ZN10CwPrintMacD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000024fc28	stp	x29, x30, [sp, #-0x10]!
000000000024fc2c	mov	x29, sp
000000000024fc30	bl	__ZN10CwPrintMacD2Ev
000000000024fc34	ldp	x29, x30, [sp], #0x10
000000000024fc38	b	0x5759a4 ; symbol stub for: __ZdlPv
```

