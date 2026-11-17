# 类反汇编规范：`MToolbarButtonModel`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MToolbarButtonModel::RemoveWidgetController(CDXMLToolbarWidgetController*)` | 144 | Complex |
| `MToolbarButtonModel::AddWidgetController(CDXMLToolbarWidgetController*)` | 1229 | Complex |
| `MToolbarButtonModel::~MToolbarButtonModel()` | 17 | Medium |
| `MToolbarButtonModel::~MToolbarButtonModel()` | 18 | Medium |
| `MToolbarButtonModel::Accept(GUIVisitor*, int)` | 126 | Complex |
| `MToolbarButtonModel::HandleToggleChange()` | 1 | Trivial/Inline |
| `MToolbarButtonModel::HandleDataSourceChange(unsigned int, ToolbarContext::DataSourceType)` | 47 | Complex |
| `MToolbarButtonModel::HandleEnableChange()` | 1 | Trivial/Inline |
| `MToolbarButtonModel::HandleVisibilityChange()` | 1 | Trivial/Inline |
| `MToolbarButtonModel::HandleStateChange()` | 39 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MToolbarButtonModel::AddWidgetController(CDXMLToolbarWidgetController*)`

- **符号原名**：`__ZN19MToolbarButtonModel19AddWidgetControllerEP28CDXMLToolbarWidgetController`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1229 行

```asm
0000000000357e44	sub	sp, sp, #0x30
0000000000357e48	stp	x20, x19, [sp, #0x10]
0000000000357e4c	stp	x29, x30, [sp, #0x20]
0000000000357e50	add	x29, sp, #0x20
0000000000357e54	mov	x19, x0
0000000000357e58	mov	x0, x1
0000000000357e5c	bl	0x575fe0 ; symbol stub for: _objc_retain
0000000000357e60	str	x0, [sp, #0x8]
0000000000357e64	add	x0, x19, #0x168
0000000000357e68	add	x1, sp, #0x8
0000000000357e6c	add	x2, sp, #0x8
0000000000357e70	bl	__ZNSt3__16__treeIP28CDXMLToolbarWidgetControllerNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS2_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000357e74	ldr	x0, [sp, #0x8]
0000000000357e78	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000357e7c	ldp	x29, x30, [sp, #0x20]
0000000000357e80	ldp	x20, x19, [sp, #0x10]
0000000000357e84	add	sp, sp, #0x30
0000000000357e88	ret
0000000000357e8c	mov	x19, x0
0000000000357e90	ldr	x0, [sp, #0x8]
0000000000357e94	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000357e98	mov	x0, x19
0000000000357e9c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDXMLToolbarWidgetController buildPushButtonFromModel:]:
0000000000357ea0	sub	sp, sp, #0x50
0000000000357ea4	stp	x24, x23, [sp, #0x10]
0000000000357ea8	stp	x22, x21, [sp, #0x20]
0000000000357eac	stp	x20, x19, [sp, #0x30]
0000000000357eb0	stp	x29, x30, [sp, #0x40]
0000000000357eb4	add	x29, sp, #0x40
0000000000357eb8	mov	x23, x2
0000000000357ebc	mov	x22, x1
0000000000357ec0	mov	x20, x0
0000000000357ec4	adrp	x8, 881 ; 0x6c8000
0000000000357ec8	ldr	x0, [x8, #0xb70] ; Objc class ref: bad class ref
0000000000357ecc	bl	0x575ed8 ; symbol stub for: _objc_alloc
0000000000357ed0	adrp	x8, 801 ; 0x678000
0000000000357ed4	ldr	x8, [x8, #0x830] ; literal pool symbol address: _NSZeroRect
0000000000357ed8	ldp	d0, d1, [x8]
0000000000357edc	ldp	d2, d3, [x8, #0x10]
0000000000357ee0	bl	"_objc_msgSend$initWithFrame:"
0000000000357ee4	mov	x19, x0
0000000000357ee8	mov	w2, #0x0
0000000000357eec	bl	"_objc_msgSend$setEnabled:"
0000000000357ef0	mov	x0, x19
0000000000357ef4	mov	w2, #0x1
0000000000357ef8	bl	"_objc_msgSend$setButtonStyle:"
0000000000357efc	adrp	x8, 882 ; 0x6c9000
0000000000357f00	ldrsw	x8, [x8, #0x68]
0000000000357f04	add	x21, x20, x8
0000000000357f08	mov	x0, x21
0000000000357f0c	mov	x1, x19
0000000000357f10	bl	0x576034 ; symbol stub for: _objc_storeStrong
0000000000357f14	mov	x8, sp
0000000000357f18	mov	x0, x23
0000000000357f1c	bl	__ZNK11XMLToolbars14XMLToolbarItem21GetAppropriateGraphicEv
0000000000357f20	ldr	x0, [sp]
0000000000357f24	cbz	x0, 0x357f70
0000000000357f28	adrp	x1, 854 ; 0x6ad000
0000000000357f2c	add	x1, x1, #0x890
0000000000357f30	adrp	x2, 846 ; 0x6a5000
0000000000357f34	add	x2, x2, #0x310
0000000000357f38	mov	x3, #0x0
0000000000357f3c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000357f40	mov	x23, x0
0000000000357f44	cbz	x0, 0x357fb8
0000000000357f48	mov	x0, x23
0000000000357f4c	bl	__ZNK10MacGraphic10GetNSImageEv
0000000000357f50	mov	x29, x29
0000000000357f54	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000357f58	mov	x22, x0
0000000000357f5c	ldr	x0, [x21]
0000000000357f60	mov	x2, x22
0000000000357f64	bl	"_objc_msgSend$setImage:"
0000000000357f68	mov	x0, x22
0000000000357f6c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000357f70	ldr	x0, [x21]
0000000000357f74	mov	x2, x20
0000000000357f78	bl	"_objc_msgSend$setTarget:"
0000000000357f7c	adrp	x8, 878 ; 0x6c5000
0000000000357f80	ldr	x2, [x8, #0x210]
0000000000357f84	ldr	x0, [x21]
0000000000357f88	bl	"_objc_msgSend$setAction:"
0000000000357f8c	mov	x8, sp
0000000000357f90	add	x0, x8, #0x8
0000000000357f94	bl	__ZN5boost6detail12shared_countD2Ev
0000000000357f98	mov	x0, x19
0000000000357f9c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000357fa0	ldp	x29, x30, [sp, #0x40]
0000000000357fa4	ldp	x20, x19, [sp, #0x30]
0000000000357fa8	ldp	x22, x21, [sp, #0x20]
0000000000357fac	ldp	x24, x23, [sp, #0x10]
0000000000357fb0	add	sp, sp, #0x50
0000000000357fb4	ret
0000000000357fb8	adrp	x8, 881 ; 0x6c8000
0000000000357fbc	ldr	x0, [x8, #0x860] ; Objc class ref: bad class ref
0000000000357fc0	bl	_objc_msgSend$currentHandler
0000000000357fc4	mov	x29, x29
0000000000357fc8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000357fcc	mov	x24, x0
0000000000357fd0	adrp	x4, 860 ; 0x6b3000
0000000000357fd4	add	x4, x4, #0xf38 ; Objc cfstring ref: @"bad cfstring ref"
0000000000357fd8	adrp	x6, 859 ; 0x6b2000
0000000000357fdc	add	x6, x6, #0xb98 ; Objc cfstring ref: @"bad cfstring ref"
0000000000357fe0	mov	x2, x22
0000000000357fe4	mov	x3, x20
0000000000357fe8	mov	w5, #0x115
0000000000357fec	bl	"_objc_msgSend$handleFailureInMethod:object:file:lineNumber:description:"
0000000000357ff0	mov	x0, x24
0000000000357ff4	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000357ff8	b	0x357f48
0000000000357ffc	mov	x20, x0
0000000000358000	mov	x0, x24
0000000000358004	b	0x358010
0000000000358008	mov	x20, x0
000000000035800c	mov	x0, x22
0000000000358010	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000358014	b	0x358024
0000000000358018	b	0x358020
000000000035801c	b	0x358034
0000000000358020	mov	x20, x0
0000000000358024	mov	x8, sp
0000000000358028	add	x0, x8, #0x8
000000000035802c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000358030	b	0x358038
0000000000358034	mov	x20, x0
0000000000358038	mov	x0, x19
000000000035803c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000358040	mov	x0, x20
0000000000358044	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDXMLToolbarWidgetController buildPopupButtonFromModel:]:
0000000000358048	sub	sp, sp, #0x70
000000000035804c	stp	x26, x25, [sp, #0x20]
0000000000358050	stp	x24, x23, [sp, #0x30]
0000000000358054	stp	x22, x21, [sp, #0x40]
0000000000358058	stp	x20, x19, [sp, #0x50]
000000000035805c	stp	x29, x30, [sp, #0x60]
0000000000358060	add	x29, sp, #0x60
0000000000358064	mov	x20, x2
0000000000358068	mov	x21, x0
000000000035806c	adrp	x8, 880 ; 0x6c8000
0000000000358070	ldr	x0, [x8, #0xb78] ; Objc class ref: bad class ref
0000000000358074	bl	0x575ed8 ; symbol stub for: _objc_alloc
0000000000358078	adrp	x8, 800 ; 0x678000
000000000035807c	ldr	x8, [x8, #0x830] ; literal pool symbol address: _NSZeroRect
0000000000358080	ldp	d0, d1, [x8]
0000000000358084	ldp	d2, d3, [x8, #0x10]
0000000000358088	bl	"_objc_msgSend$initWithFrame:"
000000000035808c	adrp	x8, 881 ; 0x6c9000
0000000000358090	ldrsw	x25, [x8, #0x6c]
0000000000358094	ldr	x8, [x21, x25]
0000000000358098	str	x0, [x21, x25]
000000000035809c	mov	x0, x8
00000000003580a0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003580a4	ldr	x1, [x21, x25]
00000000003580a8	adrp	x8, 881 ; 0x6c9000
00000000003580ac	ldrsw	x8, [x8, #0x68]
00000000003580b0	add	x0, x21, x8
00000000003580b4	bl	0x576034 ; symbol stub for: _objc_storeStrong
00000000003580b8	ldr	x0, [x21, x25]
00000000003580bc	bl	_objc_msgSend$cell
00000000003580c0	mov	x29, x29
00000000003580c4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003580c8	mov	x19, x0
00000000003580cc	mov	w2, #0x0
00000000003580d0	bl	"_objc_msgSend$setUsesItemFromMenu:"
00000000003580d4	add	x8, sp, #0x10
00000000003580d8	mov	x0, x20
00000000003580dc	bl	__ZNK11XMLToolbars16XMLToolbarButton18GetAppropriateMenuEv
00000000003580e0	adrp	x8, 880 ; 0x6c8000
00000000003580e4	ldr	x0, [x8, #0x938] ; Objc class ref: bad class ref
00000000003580e8	bl	_objc_msgSend$sharedInstance
00000000003580ec	mov	x29, x29
00000000003580f0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003580f4	mov	x22, x0
00000000003580f8	mov	x8, sp
00000000003580fc	add	x23, x8, #0x8
0000000000358100	ldp	x9, x8, [sp, #0x10]
0000000000358104	stp	x9, x8, [sp]
0000000000358108	cbz	x8, 0x358118
000000000035810c	add	x8, x8, #0x8
0000000000358110	mov	w9, #0x1
0000000000358114	ldadd	w9, w8, [x8]
0000000000358118	ldr	x0, [x21, x25]
000000000035811c	bl	_objc_msgSend$menu
0000000000358120	mov	x29, x29
0000000000358124	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000358128	mov	x24, x0
000000000035812c	mov	x2, sp
0000000000358130	mov	x0, x22
0000000000358134	mov	x3, x24
0000000000358138	bl	"_objc_msgSend$addMenuItemsWithModel:toNSMenu:"
000000000035813c	mov	x0, x24
0000000000358140	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000358144	mov	x0, x23
0000000000358148	bl	__ZN5boost6detail12shared_countD2Ev
000000000035814c	mov	x0, x22
0000000000358150	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000358154	ldr	x0, [x21, x25]
0000000000358158	ldrsw	x8, [x20, #0x110]
000000000035815c	sub	x2, x8, #0x1
0000000000358160	bl	"_objc_msgSend$selectItemAtIndex:"
0000000000358164	add	x8, sp, #0x10
0000000000358168	add	x0, x8, #0x8
000000000035816c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000358170	mov	x0, x19
0000000000358174	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000358178	ldp	x29, x30, [sp, #0x60]
000000000035817c	ldp	x20, x19, [sp, #0x50]
0000000000358180	ldp	x22, x21, [sp, #0x40]
0000000000358184	ldp	x24, x23, [sp, #0x30]
0000000000358188	ldp	x26, x25, [sp, #0x20]
000000000035818c	add	sp, sp, #0x70
0000000000358190	ret
0000000000358194	mov	x20, x0
0000000000358198	mov	x0, x24
000000000035819c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003581a0	b	0x3581a8
00000000003581a4	mov	x20, x0
00000000003581a8	mov	x0, x23
00000000003581ac	bl	__ZN5boost6detail12shared_countD2Ev
00000000003581b0	mov	x0, x22
00000000003581b4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003581b8	b	0x3581cc
00000000003581bc	b	0x3581c0
00000000003581c0	mov	x20, x0
00000000003581c4	b	0x3581d8
00000000003581c8	mov	x20, x0
00000000003581cc	add	x8, sp, #0x10
00000000003581d0	add	x0, x8, #0x8
00000000003581d4	bl	__ZN5boost6detail12shared_countD2Ev
00000000003581d8	mov	x0, x19
00000000003581dc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003581e0	mov	x0, x20
00000000003581e4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDXMLToolbarWidgetController buildSubToolbarButtonFromModel:]:
00000000003581e8	stp	x20, x19, [sp, #-0x20]!
00000000003581ec	stp	x29, x30, [sp, #0x10]
00000000003581f0	add	x29, sp, #0x10
00000000003581f4	mov	x19, x0
00000000003581f8	bl	"_objc_msgSend$buildPushButtonFromModel:"
00000000003581fc	adrp	x8, 881 ; 0x6c9000
0000000000358200	ldrsw	x8, [x8, #0x68]
0000000000358204	ldr	x0, [x19, x8]
0000000000358208	bl	0x575fe0 ; symbol stub for: _objc_retain
000000000035820c	mov	x19, x0
0000000000358210	mov	w2, #0x2
0000000000358214	bl	"_objc_msgSend$setButtonStyle:"
0000000000358218	adrp	x8, 877 ; 0x6c5000
000000000035821c	ldr	x2, [x8, #0x228]
; ... (truncated 979 instructions)
```

### `MToolbarButtonModel::RemoveWidgetController(CDXMLToolbarWidgetController*)`

- **符号原名**：`__ZN19MToolbarButtonModel22RemoveWidgetControllerEP28CDXMLToolbarWidgetController`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：144 行

```asm
0000000000357c08	sub	sp, sp, #0x30
0000000000357c0c	stp	x20, x19, [sp, #0x10]
0000000000357c10	stp	x29, x30, [sp, #0x20]
0000000000357c14	add	x29, sp, #0x20
0000000000357c18	mov	x19, x0
0000000000357c1c	mov	x0, x1
0000000000357c20	bl	0x575fe0 ; symbol stub for: _objc_retain
0000000000357c24	str	x0, [sp, #0x8]
0000000000357c28	add	x0, x19, #0x168
0000000000357c2c	add	x1, sp, #0x8
0000000000357c30	bl	__ZNSt3__16__treeIP28CDXMLToolbarWidgetControllerNS_4lessIS3_EENS_9allocatorIS3_EEE14__erase_uniqueIS3_EEmRKT_
0000000000357c34	ldr	x0, [sp, #0x8]
0000000000357c38	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000357c3c	ldp	x29, x30, [sp, #0x20]
0000000000357c40	ldp	x20, x19, [sp, #0x10]
0000000000357c44	add	sp, sp, #0x30
0000000000357c48	ret
0000000000357c4c	mov	x19, x0
0000000000357c50	ldr	x0, [sp, #0x8]
0000000000357c54	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000357c58	mov	x0, x19
0000000000357c5c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDXMLToolbarWidgetController buildButtonFromModel:]:
0000000000357c60	sub	sp, sp, #0x50
0000000000357c64	stp	x24, x23, [sp, #0x10]
0000000000357c68	stp	x22, x21, [sp, #0x20]
0000000000357c6c	stp	x20, x19, [sp, #0x30]
0000000000357c70	stp	x29, x30, [sp, #0x40]
0000000000357c74	add	x29, sp, #0x40
0000000000357c78	mov	x20, x2
0000000000357c7c	mov	x21, x1
0000000000357c80	mov	x19, x0
0000000000357c84	adrp	x8, 882 ; 0x6c9000
0000000000357c88	ldrsw	x8, [x8, #0x60]
0000000000357c8c	ldr	x8, [x0, x8]
0000000000357c90	ldr	w8, [x8, #0x78]
0000000000357c94	add	x9, x2, #0x108
0000000000357c98	add	x10, x2, #0x10c
0000000000357c9c	cmp	w8, #0x0
0000000000357ca0	csel	x8, x9, x10, eq
0000000000357ca4	ldr	w8, [x8]
0000000000357ca8	sub	w8, w8, #0x1
0000000000357cac	cmp	w8, #0x4
0000000000357cb0	b.hi	0x357cf8
0000000000357cb4	adrp	x9, 576 ; 0x597000
0000000000357cb8	add	x9, x9, #0x8c1
0000000000357cbc	adr	x10, #16
0000000000357cc0	ldrb	w11, [x9, x8]
0000000000357cc4	add	x10, x10, x11, lsl #2
0000000000357cc8	br	x10
0000000000357ccc	mov	x0, x19
0000000000357cd0	mov	x2, x20
0000000000357cd4	bl	"_objc_msgSend$buildPushButtonFromModel:"
0000000000357cd8	b	0x357cf8
0000000000357cdc	mov	x0, x19
0000000000357ce0	mov	x2, x20
0000000000357ce4	bl	"_objc_msgSend$buildSubToolbarButtonFromModel:"
0000000000357ce8	b	0x357cf8
0000000000357cec	mov	x0, x19
0000000000357cf0	mov	x2, x20
0000000000357cf4	bl	"_objc_msgSend$buildPopupButtonFromModel:"
0000000000357cf8	adrp	x8, 882 ; 0x6c9000
0000000000357cfc	ldrsw	x23, [x8, #0x68]
0000000000357d00	ldr	x8, [x19, x23]
0000000000357d04	cbz	x8, 0x357dd8
0000000000357d08	mov	x8, sp
0000000000357d0c	mov	x0, x20
0000000000357d10	bl	__ZNK11XMLToolbars16XMLToolbarButton19GetAppropriateTitleEv
0000000000357d14	ldr	x8, [sp]
0000000000357d18	cbz	x8, 0x357d38
0000000000357d1c	ldr	x0, [x19, x23]
0000000000357d20	bl	_objc_msgSend$image
0000000000357d24	mov	x29, x29
0000000000357d28	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000357d2c	mov	x20, x0
0000000000357d30	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000357d34	cbz	x20, 0x357d98
0000000000357d38	ldr	x0, [x19, x23]
0000000000357d3c	adrp	x2, 857 ; 0x6b0000
0000000000357d40	add	x2, x2, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
0000000000357d44	bl	"_objc_msgSend$setTitle:"
0000000000357d48	ldr	x0, [x19, x23]
0000000000357d4c	mov	w2, #0x1
0000000000357d50	bl	"_objc_msgSend$setRefusesFirstResponder:"
0000000000357d54	ldr	x2, [x19, x23]
0000000000357d58	mov	x0, x19
0000000000357d5c	bl	"_objc_msgSend$setView:"
0000000000357d60	adrp	x8, 882 ; 0x6c9000
0000000000357d64	ldrsw	x8, [x8, #0x64]
0000000000357d68	ldr	x0, [x19, x8]
0000000000357d6c	mov	x1, x19
0000000000357d70	bl	__ZN19MToolbarButtonModel19AddWidgetControllerEP28CDXMLToolbarWidgetController
0000000000357d74	mov	x8, sp
0000000000357d78	add	x0, x8, #0x8
0000000000357d7c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000357d80	ldp	x29, x30, [sp, #0x40]
0000000000357d84	ldp	x20, x19, [sp, #0x30]
0000000000357d88	ldp	x22, x21, [sp, #0x20]
0000000000357d8c	ldp	x24, x23, [sp, #0x10]
0000000000357d90	add	sp, sp, #0x50
0000000000357d94	ret
0000000000357d98	adrp	x8, 882 ; 0x6c9000
0000000000357d9c	ldrsw	x8, [x8, #0x6c]
0000000000357da0	ldr	x8, [x19, x8]
0000000000357da4	ldr	x0, [sp]
0000000000357da8	cbz	x8, 0x357dbc
0000000000357dac	ldr	w2, [x0, #0x88]
0000000000357db0	mov	x0, x19
0000000000357db4	bl	"_objc_msgSend$updateSelectedPopupItem:"
0000000000357db8	b	0x357d48
0000000000357dbc	ldr	x8, [x0]
0000000000357dc0	ldr	x8, [x8, #0x50]
0000000000357dc4	blr	x8
0000000000357dc8	mov	x2, x0
0000000000357dcc	ldr	x0, [x19, x23]
0000000000357dd0	bl	"_objc_msgSend$setTitle:"
0000000000357dd4	b	0x357d48
0000000000357dd8	adrp	x8, 881 ; 0x6c8000
0000000000357ddc	ldr	x0, [x8, #0x860] ; Objc class ref: bad class ref
0000000000357de0	bl	_objc_msgSend$currentHandler
0000000000357de4	mov	x29, x29
0000000000357de8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000357dec	mov	x22, x0
0000000000357df0	adrp	x4, 860 ; 0x6b3000
0000000000357df4	add	x4, x4, #0xf38 ; Objc cfstring ref: @"bad cfstring ref"
0000000000357df8	adrp	x6, 860 ; 0x6b3000
0000000000357dfc	add	x6, x6, #0xf58 ; Objc cfstring ref: @"bad cfstring ref"
0000000000357e00	mov	x2, x21
0000000000357e04	mov	x3, x19
0000000000357e08	mov	w5, #0xe4
0000000000357e0c	bl	"_objc_msgSend$handleFailureInMethod:object:file:lineNumber:description:"
0000000000357e10	mov	x0, x22
0000000000357e14	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000357e18	b	0x357d08
0000000000357e1c	mov	x19, x0
0000000000357e20	mov	x0, x22
0000000000357e24	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000357e28	b	0x357e3c
0000000000357e2c	mov	x19, x0
0000000000357e30	mov	x8, sp
0000000000357e34	add	x0, x8, #0x8
0000000000357e38	bl	__ZN5boost6detail12shared_countD2Ev
0000000000357e3c	mov	x0, x19
0000000000357e40	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MToolbarButtonModel::Accept(GUIVisitor*, int)`

- **符号原名**：`__ZN19MToolbarButtonModel6AcceptEP10GUIVisitori`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：126 行

```asm
00000000003591bc	sub	sp, sp, #0x70
00000000003591c0	stp	x24, x23, [sp, #0x30]
00000000003591c4	stp	x22, x21, [sp, #0x40]
00000000003591c8	stp	x20, x19, [sp, #0x50]
00000000003591cc	stp	x29, x30, [sp, #0x60]
00000000003591d0	add	x29, sp, #0x60
00000000003591d4	mov	x19, x2
00000000003591d8	mov	x20, x1
00000000003591dc	mov	x21, x0
00000000003591e0	add	x22, sp, #0x10
00000000003591e4	add	x8, sp, #0x10
00000000003591e8	bl	__ZNK11XMLToolbars16XMLToolbarButton18GetAppropriateMenuEv
00000000003591ec	ldr	x23, [sp, #0x10]
00000000003591f0	add	x0, x22, #0x8
00000000003591f4	bl	__ZN5boost6detail12shared_countD2Ev
00000000003591f8	cbz	x23, 0x359228
00000000003591fc	mov	x8, sp
0000000000359200	mov	x0, x21
0000000000359204	bl	__ZNK11XMLToolbars16XMLToolbarButton18GetAppropriateMenuEv
0000000000359208	ldr	x8, [sp]
000000000035920c	ldrsb	w9, [x8, #0x1f]
0000000000359210	tbnz	w9, #0x1f, 0x35923c
0000000000359214	ldr	q0, [x8, #0x8]!
0000000000359218	ldr	x8, [x8, #0x10]
000000000035921c	str	x8, [sp, #0x20]
0000000000359220	str	q0, [sp, #0x10]
0000000000359224	b	0x359248
0000000000359228	ldrsb	w8, [x21, #0x15f]
000000000035922c	tbnz	w8, #0x1f, 0x35930c
0000000000359230	and	x8, x8, #0xff
0000000000359234	cbnz	x8, 0x359314
0000000000359238	b	0x359328
000000000035923c	ldp	x1, x2, [x8, #0x8]
0000000000359240	add	x0, sp, #0x10
0000000000359244	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000359248	mov	x8, sp
000000000035924c	add	x0, x8, #0x8
0000000000359250	bl	__ZN5boost6detail12shared_countD2Ev
0000000000359254	adrp	x8, 879 ; 0x6c8000
0000000000359258	ldr	x0, [x8, #0x938] ; Objc class ref: bad class ref
000000000035925c	bl	_objc_msgSend$sharedInstance
0000000000359260	mov	x29, x29
0000000000359264	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000359268	mov	x23, x0
000000000035926c	add	x2, sp, #0x10
0000000000359270	bl	"_objc_msgSend$menuItemWithID:"
0000000000359274	mov	x29, x29
0000000000359278	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000035927c	mov	x22, x0
0000000000359280	mov	x0, x23
0000000000359284	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000359288	cbz	x22, 0x3592ec
000000000035928c	mov	x0, x22
0000000000359290	bl	_objc_msgSend$submenu
0000000000359294	mov	x29, x29
0000000000359298	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000035929c	mov	x23, x0
00000000003592a0	mov	x0, x22
00000000003592a4	bl	_objc_msgSend$isHidden
00000000003592a8	mov	w24, #0x0
00000000003592ac	mov	w1, #0x2
00000000003592b0	tbnz	w0, #0x0, 0x3592d0
00000000003592b4	cbz	x23, 0x3592d0
00000000003592b8	mov	x0, x23
00000000003592bc	bl	_objc_msgSend$numberOfItems
00000000003592c0	cmp	x0, #0x0
00000000003592c4	cset	w24, gt
00000000003592c8	mov	w8, #0x1
00000000003592cc	cinc	w1, w8, le
00000000003592d0	mov	x0, x21
00000000003592d4	ldr	x8, [x0, #0x38]!
00000000003592d8	ldr	x8, [x8, #0x18]
00000000003592dc	blr	x8
00000000003592e0	mov	x0, x23
00000000003592e4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003592e8	b	0x3592ec
00000000003592ec	mov	x0, x22
00000000003592f0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003592f4	ldrsb	w8, [sp, #0x27]
00000000003592f8	tbz	w8, #0x1f, 0x359304
00000000003592fc	ldr	x0, [sp, #0x10]
0000000000359300	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000359304	cbnz	x22, 0x35933c
0000000000359308	b	0x359328
000000000035930c	ldr	x8, [x21, #0x150]
0000000000359310	cbz	x8, 0x359328
0000000000359314	add	x1, x21, #0x38
0000000000359318	ldr	x8, [x20]
000000000035931c	ldr	x8, [x8, #0x10]
0000000000359320	mov	x0, x20
0000000000359324	blr	x8
0000000000359328	mov	x0, x21
000000000035932c	mov	x1, x20
0000000000359330	mov	x2, x19
0000000000359334	bl	__ZN11XMLToolbars16XMLToolbarButton6AcceptEP10GUIVisitori
0000000000359338	mov	x24, x0
000000000035933c	and	w0, w24, #0x1
0000000000359340	ldp	x29, x30, [sp, #0x60]
0000000000359344	ldp	x20, x19, [sp, #0x50]
0000000000359348	ldp	x22, x21, [sp, #0x40]
000000000035934c	ldp	x24, x23, [sp, #0x30]
0000000000359350	add	sp, sp, #0x70
0000000000359354	ret
0000000000359358	mov	x19, x0
000000000035935c	mov	x8, sp
0000000000359360	add	x0, x8, #0x8
0000000000359364	bl	__ZN5boost6detail12shared_countD2Ev
0000000000359368	b	0x3593ac
000000000035936c	mov	x19, x0
0000000000359370	b	0x359394
0000000000359374	mov	x19, x0
0000000000359378	mov	x0, x23
000000000035937c	b	0x359398
0000000000359380	mov	x19, x0
0000000000359384	b	0x35939c
0000000000359388	mov	x19, x0
000000000035938c	mov	x0, x23
0000000000359390	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000359394	mov	x0, x22
0000000000359398	bl	0x575fd4 ; symbol stub for: _objc_release
000000000035939c	ldrsb	w8, [sp, #0x27]
00000000003593a0	tbz	w8, #0x1f, 0x3593ac
00000000003593a4	ldr	x0, [sp, #0x10]
00000000003593a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003593ac	mov	x0, x19
00000000003593b0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MToolbarButtonModel::HandleDataSourceChange(unsigned int, ToolbarContext::DataSourceType)`

- **符号原名**：`__ZN19MToolbarButtonModel22HandleDataSourceChangeEjN14ToolbarContext14DataSourceTypeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
00000000003593b8	stp	x24, x23, [sp, #-0x40]!
00000000003593bc	stp	x22, x21, [sp, #0x10]
00000000003593c0	stp	x20, x19, [sp, #0x20]
00000000003593c4	stp	x29, x30, [sp, #0x30]
00000000003593c8	add	x29, sp, #0x30
00000000003593cc	ldr	x24, [x0, #0x168]
00000000003593d0	add	x23, x0, #0x170
00000000003593d4	cmp	x24, x23
00000000003593d8	b.eq	0x35944c
00000000003593dc	mov	x19, x2
00000000003593e0	mov	x20, x1
00000000003593e4	add	x21, x0, #0x38
00000000003593e8	ldr	x0, [x24, #0x20]
00000000003593ec	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000003593f0	mov	x22, x0
00000000003593f4	mov	x2, x20
00000000003593f8	mov	x3, x19
00000000003593fc	bl	"_objc_msgSend$updateFromSource:type:"
0000000000359400	mov	x0, x22
0000000000359404	mov	x2, x21
0000000000359408	bl	"_objc_msgSend$updateState:"
000000000035940c	mov	x0, x22
0000000000359410	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000359414	ldr	x9, [x24, #0x8]
0000000000359418	cbz	x9, 0x35942c
000000000035941c	mov	x8, x9
0000000000359420	ldr	x9, [x9]
0000000000359424	cbnz	x9, 0x35941c
0000000000359428	b	0x359440
000000000035942c	ldr	x8, [x24, #0x10]
0000000000359430	ldr	x9, [x8]
0000000000359434	cmp	x9, x24
0000000000359438	mov	x24, x8
000000000035943c	b.ne	0x35942c
0000000000359440	mov	x24, x8
0000000000359444	cmp	x8, x23
0000000000359448	b.ne	0x3593e8
000000000035944c	ldp	x29, x30, [sp, #0x30]
0000000000359450	ldp	x20, x19, [sp, #0x20]
0000000000359454	ldp	x22, x21, [sp, #0x10]
0000000000359458	ldp	x24, x23, [sp], #0x40
000000000035945c	ret
0000000000359460	mov	x19, x0
0000000000359464	mov	x0, x22
0000000000359468	bl	0x575fd4 ; symbol stub for: _objc_release
000000000035946c	mov	x0, x19
0000000000359470	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MToolbarButtonModel::HandleStateChange()`

- **符号原名**：`__ZN19MToolbarButtonModel17HandleStateChangeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
0000000000359568	stp	x22, x21, [sp, #-0x30]!
000000000035956c	stp	x20, x19, [sp, #0x10]
0000000000359570	stp	x29, x30, [sp, #0x20]
0000000000359574	add	x29, sp, #0x20
0000000000359578	ldr	x22, [x0, #0x168]
000000000035957c	add	x21, x0, #0x170
0000000000359580	cmp	x22, x21
0000000000359584	b.eq	0x3595e0
0000000000359588	add	x19, x0, #0x38
000000000035958c	ldr	x0, [x22, #0x20]
0000000000359590	bl	0x575fe0 ; symbol stub for: _objc_retain
0000000000359594	mov	x20, x0
0000000000359598	mov	x2, x19
000000000035959c	bl	"_objc_msgSend$updateState:"
00000000003595a0	mov	x0, x20
00000000003595a4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003595a8	ldr	x9, [x22, #0x8]
00000000003595ac	cbz	x9, 0x3595c0
00000000003595b0	mov	x8, x9
00000000003595b4	ldr	x9, [x9]
00000000003595b8	cbnz	x9, 0x3595b0
00000000003595bc	b	0x3595d4
00000000003595c0	ldr	x8, [x22, #0x10]
00000000003595c4	ldr	x9, [x8]
00000000003595c8	cmp	x9, x22
00000000003595cc	mov	x22, x8
00000000003595d0	b.ne	0x3595c0
00000000003595d4	mov	x22, x8
00000000003595d8	cmp	x8, x21
00000000003595dc	b.ne	0x35958c
00000000003595e0	ldp	x29, x30, [sp, #0x20]
00000000003595e4	ldp	x20, x19, [sp, #0x10]
00000000003595e8	ldp	x22, x21, [sp], #0x30
00000000003595ec	ret
00000000003595f0	mov	x19, x0
00000000003595f4	mov	x0, x20
00000000003595f8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003595fc	mov	x0, x19
0000000000359600	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MToolbarButtonModel::~MToolbarButtonModel()`

- **符号原名**：`__ZN19MToolbarButtonModelD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
0000000000359174	stp	x20, x19, [sp, #-0x20]!
0000000000359178	stp	x29, x30, [sp, #0x10]
000000000035917c	add	x29, sp, #0x10
0000000000359180	mov	x19, x0
0000000000359184	adrp	x8, 838 ; 0x69f000
0000000000359188	add	x8, x8, #0x9d0
000000000035918c	add	x9, x8, #0x10
0000000000359190	str	x9, [x0]
0000000000359194	add	x8, x8, #0xb8
0000000000359198	str	x8, [x0, #0x38]
000000000035919c	add	x0, x0, #0x168
00000000003591a0	ldr	x1, [x19, #0x170]
00000000003591a4	bl	__ZNSt3__16__treeIP28CDXMLToolbarWidgetControllerNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000003591a8	mov	x0, x19
00000000003591ac	bl	__ZN11XMLToolbars16XMLToolbarButtonD2Ev
00000000003591b0	ldp	x29, x30, [sp, #0x10]
00000000003591b4	ldp	x20, x19, [sp], #0x20
00000000003591b8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `MToolbarButtonModel::~MToolbarButtonModel()`

- **符号原名**：`__ZN19MToolbarButtonModelD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000359130	stp	x20, x19, [sp, #-0x20]!
0000000000359134	stp	x29, x30, [sp, #0x10]
0000000000359138	add	x29, sp, #0x10
000000000035913c	mov	x19, x0
0000000000359140	adrp	x8, 838 ; 0x69f000
0000000000359144	add	x8, x8, #0x9d0
0000000000359148	add	x9, x8, #0x10
000000000035914c	str	x9, [x0]
0000000000359150	add	x8, x8, #0xb8
0000000000359154	str	x8, [x0, #0x38]
0000000000359158	add	x0, x0, #0x168
000000000035915c	ldr	x1, [x19, #0x170]
0000000000359160	bl	__ZNSt3__16__treeIP28CDXMLToolbarWidgetControllerNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000359164	mov	x0, x19
0000000000359168	ldp	x29, x30, [sp, #0x10]
000000000035916c	ldp	x20, x19, [sp], #0x20
0000000000359170	b	__ZN11XMLToolbars16XMLToolbarButtonD2Ev
```

