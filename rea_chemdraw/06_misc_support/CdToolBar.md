# 类反汇编规范：`CdToolBar`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdToolBar::SelectNewTool(ToolID, short, bool)` | 15 | Medium |
| `CdToolBar::SelectNewTool(DocumentMac*, ToolID, short, bool)` | 288 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdToolBar::SelectNewTool(DocumentMac*, ToolID, short, bool)`

- **符号原名**：`__ZN9CdToolBar13SelectNewToolEP11DocumentMac6ToolIDsb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：288 行

```asm
00000000002c8478	sub	sp, sp, #0xc0
00000000002c847c	stp	x28, x27, [sp, #0x60]
00000000002c8480	stp	x26, x25, [sp, #0x70]
00000000002c8484	stp	x24, x23, [sp, #0x80]
00000000002c8488	stp	x22, x21, [sp, #0x90]
00000000002c848c	stp	x20, x19, [sp, #0xa0]
00000000002c8490	stp	x29, x30, [sp, #0xb0]
00000000002c8494	add	x29, sp, #0xb0
00000000002c8498	mov	x19, x3
00000000002c849c	mov	x20, x1
00000000002c84a0	adrp	x8, 946 ; 0x67a000
00000000002c84a4	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002c84a8	ldr	x8, [x8]
00000000002c84ac	str	x8, [sp, #0x58]
00000000002c84b0	adrp	x27, 1027 ; 0x6cb000
00000000002c84b4	ldr	w22, [x27, #0xb10]
00000000002c84b8	adrp	x26, 1027 ; 0x6cb000
00000000002c84bc	ldrh	w24, [x26, #0xb14]
00000000002c84c0	cmn	w2, #0x1
00000000002c84c4	ccmp	w1, #0x6, #0x0, eq
00000000002c84c8	adrp	x8, 1092 ; 0x70c000
00000000002c84cc	ldrh	w8, [x8, #0xb20]
00000000002c84d0	csel	w21, w8, w2, eq
00000000002c84d4	cbz	x0, 0x2c84e4
00000000002c84d8	ldr	x0, [x0, #0x260]
00000000002c84dc	mov	x1, x20
00000000002c84e0	bl	__ZN15SequenceHandler11ToolChangedE6ToolID
00000000002c84e4	sxth	w21, w21
00000000002c84e8	mov	x0, x20
00000000002c84ec	mov	x1, x21
00000000002c84f0	bl	__Z24SetCurrentToolAndSubType6ToolIDs
00000000002c84f4	mov	x0, x20
00000000002c84f8	mov	x1, x21
00000000002c84fc	bl	__Z16SelectNewXMLTool6ToolIDs
00000000002c8500	adrp	x25, 1024 ; 0x6c8000
00000000002c8504	ldr	x0, [x25, #0x748] ; Objc class ref: bad class ref
00000000002c8508	bl	_objc_msgSend$sharedInstance
00000000002c850c	mov	x29, x29
00000000002c8510	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002c8514	mov	x23, x0
00000000002c8518	bl	_objc_msgSend$savePrefs
00000000002c851c	mov	x0, x23
00000000002c8520	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002c8524	adrp	x8, 1092 ; 0x70c000
00000000002c8528	add	x8, x8, #0x76e
00000000002c852c	strb	wzr, [x8]
00000000002c8530	ldr	w9, [x27, #0xb10]
00000000002c8534	cmp	w9, #0x3
00000000002c8538	b.eq	0x2c8578
00000000002c853c	cmp	w9, #0x7
00000000002c8540	b.ne	0x2c85b8
00000000002c8544	ldrh	w9, [x26, #0xb14]
00000000002c8548	sub	w11, w9, #0xf
00000000002c854c	adrp	x10, 1092 ; 0x70c000
00000000002c8550	add	x10, x10, #0x774
00000000002c8554	cmp	w11, #0x3
00000000002c8558	b.lo	0x2c85fc
00000000002c855c	sub	w11, w9, #0xd
00000000002c8560	cmp	w11, #0x2
00000000002c8564	b.hs	0x2c8608
00000000002c8568	mov	w9, #0xb
00000000002c856c	sub	w9, w9, #0x6
00000000002c8570	mov	w11, #0x1
00000000002c8574	b	0x2c8618
00000000002c8578	ldrh	w8, [x26, #0xb14]
00000000002c857c	sub	w9, w8, #0xe
00000000002c8580	and	w9, w9, #0xffff
00000000002c8584	cmp	w9, #0x4
00000000002c8588	mov	w9, #0xfff
00000000002c858c	ccmp	w8, w9, #0x2, hs
00000000002c8590	add	w8, w8, #0xc7
00000000002c8594	mov	w9, #0xc8
00000000002c8598	csel	w8, w9, w8, hi
00000000002c859c	adrp	x9, 1092 ; 0x70c000
00000000002c85a0	add	x9, x9, #0x7a4
00000000002c85a4	strh	w8, [x9]
00000000002c85a8	mov	w8, #0x2
00000000002c85ac	adrp	x9, 1027 ; 0x6cb000
00000000002c85b0	strh	w8, [x9, #0xb1e]
00000000002c85b4	b	0x2c8658
00000000002c85b8	adrp	x8, 1092 ; 0x70c000
00000000002c85bc	add	x8, x8, #0x7a4
00000000002c85c0	strh	wzr, [x8]
00000000002c85c4	sub	w8, w9, #0x4
00000000002c85c8	cmp	w8, #0x7
00000000002c85cc	b.hi	0x2c85a8
00000000002c85d0	adrp	x9, 717 ; 0x595000
00000000002c85d4	add	x9, x9, #0x7dd
00000000002c85d8	adr	x10, #-48
00000000002c85dc	ldrb	w11, [x9, x8]
00000000002c85e0	add	x10, x10, x11, lsl #2
00000000002c85e4	br	x10
00000000002c85e8	mov	w0, #0x38
00000000002c85ec	bl	__Z18IsFeatureAvailable7Feature
00000000002c85f0	cbz	w0, 0x2c8658
00000000002c85f4	mov	w8, #0x12e
00000000002c85f8	b	0x2c85ac
00000000002c85fc	mov	w11, #0x0
00000000002c8600	mov	w9, #0x5
00000000002c8604	b	0x2c8618
00000000002c8608	cmp	w9, #0x12
00000000002c860c	b.ne	0x2c8840
00000000002c8610	mov	w11, #0x0
00000000002c8614	mov	w9, #0x3
00000000002c8618	strh	w9, [x10]
00000000002c861c	strb	w11, [x8]
00000000002c8620	add	w8, w9, #0x100
00000000002c8624	adrp	x10, 1027 ; 0x6cb000
00000000002c8628	strh	w8, [x10, #0xb1e]
00000000002c862c	add	w10, w9, #0x10e
00000000002c8630	adrp	x8, 1092 ; 0x70c000
00000000002c8634	add	x8, x8, #0x7a4
00000000002c8638	strh	w10, [x8]
00000000002c863c	and	w9, w9, #0xffff
00000000002c8640	cmp	w9, #0xa
00000000002c8644	b.eq	0x2c8650
00000000002c8648	cmp	w9, #0x9
00000000002c864c	b.ne	0x2c8658
00000000002c8650	mov	w9, #0x10b
00000000002c8654	strh	w9, [x8]
00000000002c8658	adrp	x8, 1003 ; 0x6b3000
00000000002c865c	add	x8, x8, #0x6b8 ; Objc cfstring ref: @"bad cfstring ref"
00000000002c8660	str	x8, [sp, #0x8]
00000000002c8664	adrp	x26, 1024 ; 0x6c8000
00000000002c8668	ldr	x0, [x26, #0x830] ; Objc class ref: bad class ref
00000000002c866c	mov	x2, x22
00000000002c8670	bl	"_objc_msgSend$numberWithUnsignedInt:"
00000000002c8674	mov	x29, x29
00000000002c8678	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002c867c	mov	x22, x0
00000000002c8680	str	x0, [sp, #0x30]
00000000002c8684	adrp	x8, 1003 ; 0x6b3000
00000000002c8688	add	x8, x8, #0x6d8 ; Objc cfstring ref: @"bad cfstring ref"
00000000002c868c	str	x8, [sp, #0x10]
00000000002c8690	ldr	x0, [x26, #0x830]
00000000002c8694	sxth	w2, w24
00000000002c8698	bl	"_objc_msgSend$numberWithShort:"
00000000002c869c	mov	x29, x29
00000000002c86a0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002c86a4	mov	x23, x0
00000000002c86a8	str	x0, [sp, #0x38]
00000000002c86ac	adrp	x8, 1003 ; 0x6b3000
00000000002c86b0	add	x8, x8, #0x6f8 ; Objc cfstring ref: @"bad cfstring ref"
00000000002c86b4	str	x8, [sp, #0x18]
00000000002c86b8	ldr	x0, [x26, #0x830]
00000000002c86bc	mov	x2, x20
00000000002c86c0	bl	"_objc_msgSend$numberWithUnsignedInt:"
00000000002c86c4	mov	x29, x29
00000000002c86c8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002c86cc	mov	x24, x0
00000000002c86d0	str	x0, [sp, #0x40]
00000000002c86d4	adrp	x8, 1003 ; 0x6b3000
00000000002c86d8	add	x8, x8, #0x718 ; Objc cfstring ref: @"bad cfstring ref"
00000000002c86dc	str	x8, [sp, #0x20]
00000000002c86e0	ldr	x0, [x26, #0x830]
00000000002c86e4	mov	x2, x21
00000000002c86e8	bl	"_objc_msgSend$numberWithShort:"
00000000002c86ec	mov	x29, x29
00000000002c86f0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002c86f4	mov	x21, x0
00000000002c86f8	str	x0, [sp, #0x48]
00000000002c86fc	adrp	x8, 1003 ; 0x6b3000
00000000002c8700	add	x8, x8, #0x738 ; Objc cfstring ref: @"bad cfstring ref"
00000000002c8704	str	x8, [sp, #0x28]
00000000002c8708	ldr	x0, [x26, #0x830]
00000000002c870c	mov	x2, x19
00000000002c8710	bl	"_objc_msgSend$numberWithBool:"
00000000002c8714	mov	x29, x29
00000000002c8718	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002c871c	mov	x20, x0
00000000002c8720	str	x0, [sp, #0x50]
00000000002c8724	adrp	x8, 1024 ; 0x6c8000
00000000002c8728	ldr	x0, [x8, #0x828] ; Objc class ref: bad class ref
00000000002c872c	add	x2, sp, #0x30
00000000002c8730	add	x3, sp, #0x8
00000000002c8734	mov	w4, #0x5
00000000002c8738	bl	"_objc_msgSend$dictionaryWithObjects:forKeys:count:"
00000000002c873c	mov	x29, x29
00000000002c8740	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002c8744	mov	x19, x0
00000000002c8748	mov	x0, x20
00000000002c874c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002c8750	mov	x0, x21
00000000002c8754	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002c8758	mov	x0, x24
00000000002c875c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002c8760	mov	x0, x23
00000000002c8764	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002c8768	mov	x0, x22
00000000002c876c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002c8770	adrp	x8, 1024 ; 0x6c8000
00000000002c8774	ldr	x20, [x8, #0x7b8] ; Objc class ref: bad class ref
00000000002c8778	ldr	x0, [x25, #0x748]
00000000002c877c	bl	_objc_msgSend$sharedInstance
00000000002c8780	mov	x29, x29
00000000002c8784	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002c8788	mov	x22, x0
00000000002c878c	adrp	x2, 1003 ; 0x6b3000
00000000002c8790	add	x2, x2, #0x698 ; Objc cfstring ref: @"bad cfstring ref"
00000000002c8794	mov	x0, x20
00000000002c8798	mov	x3, x22
00000000002c879c	mov	x4, x19
00000000002c87a0	bl	"_objc_msgSend$notificationWithName:object:userInfo:"
00000000002c87a4	mov	x29, x29
00000000002c87a8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002c87ac	mov	x21, x0
00000000002c87b0	mov	x0, x22
00000000002c87b4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002c87b8	adrp	x8, 1024 ; 0x6c8000
00000000002c87bc	ldr	x0, [x8, #0x970] ; Objc class ref: bad class ref
00000000002c87c0	bl	_objc_msgSend$defaultCenter
00000000002c87c4	mov	x29, x29
00000000002c87c8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002c87cc	mov	x22, x0
00000000002c87d0	mov	x2, x21
00000000002c87d4	bl	"_objc_msgSend$postNotification:"
00000000002c87d8	mov	x0, x22
00000000002c87dc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002c87e0	mov	x0, x21
00000000002c87e4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002c87e8	mov	x0, x19
00000000002c87ec	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002c87f0	ldr	x8, [sp, #0x58]
00000000002c87f4	adrp	x9, 946 ; 0x67a000
00000000002c87f8	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002c87fc	ldr	x9, [x9]
00000000002c8800	cmp	x9, x8
00000000002c8804	b.ne	0x2c8858
00000000002c8808	ldp	x29, x30, [sp, #0xb0]
00000000002c880c	ldp	x20, x19, [sp, #0xa0]
00000000002c8810	ldp	x22, x21, [sp, #0x90]
00000000002c8814	ldp	x24, x23, [sp, #0x80]
00000000002c8818	ldp	x26, x25, [sp, #0x70]
00000000002c881c	ldp	x28, x27, [sp, #0x60]
00000000002c8820	add	sp, sp, #0xc0
00000000002c8824	ret
00000000002c8828	mov	w8, #0x12d
00000000002c882c	b	0x2c85ac
00000000002c8830	mov	w8, #0x12c
00000000002c8834	b	0x2c85ac
00000000002c8838	mov	w8, #0x130
00000000002c883c	b	0x2c85ac
00000000002c8840	sxth	w9, w9
00000000002c8844	strh	w9, [x10]
00000000002c8848	cmp	w9, #0xb
00000000002c884c	b.ge	0x2c856c
00000000002c8850	mov	w11, #0x0
00000000002c8854	b	0x2c861c
00000000002c8858	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000002c885c	mov	x20, x0
; ... (truncated 38 instructions)
```

### `CdToolBar::SelectNewTool(ToolID, short, bool)`

- **符号原名**：`__ZN9CdToolBar13SelectNewToolE6ToolIDsb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000002c843c	stp	x22, x21, [sp, #-0x30]!
00000000002c8440	stp	x20, x19, [sp, #0x10]
00000000002c8444	stp	x29, x30, [sp, #0x20]
00000000002c8448	add	x29, sp, #0x20
00000000002c844c	mov	x19, x2
00000000002c8450	mov	x20, x1
00000000002c8454	mov	x21, x0
00000000002c8458	bl	__Z13FrontDocumentv
00000000002c845c	mov	x1, x21
00000000002c8460	mov	x2, x20
00000000002c8464	mov	x3, x19
00000000002c8468	ldp	x29, x30, [sp, #0x20]
00000000002c846c	ldp	x20, x19, [sp, #0x10]
00000000002c8470	ldp	x22, x21, [sp], #0x30
00000000002c8474	b	__ZN9CdToolBar13SelectNewToolEP11DocumentMac6ToolIDsb
```

