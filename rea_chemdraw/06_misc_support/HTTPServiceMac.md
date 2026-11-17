# 类反汇编规范：`HTTPServiceMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HTTPServiceMac::SendRequest(HTTPService::Request const&) const` | 247 | Complex |
| `HTTPServiceMac::SendRequestAsync(HTTPService::Request const&, std::__1::function<void (HTTPService::Response const&)>, std::__1::function<void (std::exception const&)>) const` | 162 | Complex |
| `HTTPServiceMac::SendRequestAsync(HTTPService::Request const&, std::__1::function<void (HTTPService::Response const&)>, std::__1::function<void (std::exception const&)>) const::'block-literal'::$_1::~$_1()` | 43 | Complex |
| `HTTPServiceMac::~HTTPServiceMac()` | 1 | Trivial/Inline |
| `HTTPServiceMac::~HTTPServiceMac()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HTTPServiceMac::SendRequest(HTTPService::Request const&) const`

- **符号原名**：`__ZNK14HTTPServiceMac11SendRequestERKN11HTTPService7RequestE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：247 行

```asm
00000000000ad740	sub	sp, sp, #0x160
00000000000ad744	stp	x28, x27, [sp, #0x100]
00000000000ad748	stp	x26, x25, [sp, #0x110]
00000000000ad74c	stp	x24, x23, [sp, #0x120]
00000000000ad750	stp	x22, x21, [sp, #0x130]
00000000000ad754	stp	x20, x19, [sp, #0x140]
00000000000ad758	stp	x29, x30, [sp, #0x150]
00000000000ad75c	add	x29, sp, #0x150
00000000000ad760	mov	x20, x1
00000000000ad764	mov	x22, x8
00000000000ad768	add	x26, sp, #0x80
00000000000ad76c	stp	xzr, x26, [sp, #0x80]
00000000000ad770	adrp	x8, 1245 ; 0x58a000
00000000000ad774	ldr	d0, [x8, #0x7b8]
00000000000ad778	adrp	x8, 0 ; 0xad000
00000000000ad77c	add	x8, x8, #0xb1c
00000000000ad780	str	d0, [sp, #0x90]
00000000000ad784	adrp	x9, 0 ; 0xad000
00000000000ad788	add	x9, x9, #0xb90
00000000000ad78c	adrp	x10, 1444 ; 0x651000
00000000000ad790	add	x10, x10, #0xed3 ; literal pool for: ""
00000000000ad794	stp	x8, x9, [sp, #0x98]
00000000000ad798	str	x10, [sp, #0xa8]
00000000000ad79c	str	wzr, [sp, #0xb0]
00000000000ad7a0	add	x8, x26, #0x40
00000000000ad7a4	stp	xzr, xzr, [sp, #0xc0]
00000000000ad7a8	str	x8, [sp, #0xb8]
00000000000ad7ac	movi.2d	v0, #0000000000000000
00000000000ad7b0	stp	q0, q0, [sp, #0xd0]
00000000000ad7b4	str	q0, [sp, #0xf0]
00000000000ad7b8	add	x8, sp, #0x50
00000000000ad7bc	stp	xzr, x8, [sp, #0x50]
00000000000ad7c0	adrp	x8, 1245 ; 0x58a000
00000000000ad7c4	ldr	d0, [x8, #0x190]
00000000000ad7c8	adrp	x8, 0 ; 0xad000
00000000000ad7cc	add	x8, x8, #0xbd4
00000000000ad7d0	str	d0, [sp, #0x60]
00000000000ad7d4	adrp	x9, 0 ; 0xad000
00000000000ad7d8	add	x9, x9, #0xbe4
00000000000ad7dc	stp	x8, x9, [sp, #0x68]
00000000000ad7e0	str	xzr, [sp, #0x78]
00000000000ad7e4	mov	x0, #0x0
00000000000ad7e8	bl	0x575c20 ; symbol stub for: _dispatch_semaphore_create
00000000000ad7ec	mov	x19, x0
00000000000ad7f0	mov	x0, x20
00000000000ad7f4	bl	__ZN12_GLOBAL__N_123NSURLRequestFromRequestERKN11HTTPService7RequestE
00000000000ad7f8	mov	x29, x29
00000000000ad7fc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000ad800	mov	x20, x0
00000000000ad804	adrp	x8, 1563 ; 0x6c8000
00000000000ad808	ldr	x0, [x8, #0x8b0] ; Objc class ref: bad class ref
00000000000ad80c	bl	_objc_msgSend$sharedSession
00000000000ad810	mov	x29, x29
00000000000ad814	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000ad818	mov	x24, x0
00000000000ad81c	adrp	x8, 1483 ; 0x678000
00000000000ad820	ldr	x8, [x8, #0x8e0] ; literal pool symbol address: __NSConcreteStackBlock
00000000000ad824	str	x8, [sp, #0x18]
00000000000ad828	adrp	x8, 1245 ; 0x58a000
00000000000ad82c	ldr	d0, [x8, #0x198]
00000000000ad830	str	d0, [sp, #0x20]
00000000000ad834	adrp	x8, 0 ; 0xad000
00000000000ad838	add	x8, x8, #0xf9c
00000000000ad83c	adrp	x9, 1492 ; 0x681000
00000000000ad840	add	x9, x9, #0x7b0
00000000000ad844	stp	x8, x9, [sp, #0x28]
00000000000ad848	add	x8, sp, #0x80
00000000000ad84c	add	x9, sp, #0x50
00000000000ad850	stp	x8, x9, [sp, #0x40]
00000000000ad854	mov	x0, x19
00000000000ad858	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000000ad85c	mov	x23, x0
00000000000ad860	str	x0, [sp, #0x38]
00000000000ad864	add	x3, sp, #0x18
00000000000ad868	mov	x0, x24
00000000000ad86c	mov	x2, x20
00000000000ad870	bl	"_objc_msgSend$dataTaskWithRequest:completionHandler:"
00000000000ad874	mov	x29, x29
00000000000ad878	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000ad87c	mov	x21, x0
00000000000ad880	mov	x0, x24
00000000000ad884	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000ad888	mov	x0, x21
00000000000ad88c	bl	_objc_msgSend$resume
00000000000ad890	mov	x0, x23
00000000000ad894	mov	x1, #-0x1
00000000000ad898	bl	0x575c38 ; symbol stub for: _dispatch_semaphore_wait
00000000000ad89c	ldr	x8, [sp, #0x58]
00000000000ad8a0	ldr	x8, [x8, #0x28]
00000000000ad8a4	cbnz	x8, 0xad9b0
00000000000ad8a8	ldr	x27, [sp, #0x88]
00000000000ad8ac	ldr	w8, [x27, #0x30]
00000000000ad8b0	mov	x24, x22
00000000000ad8b4	str	w8, [x24], #0x8
00000000000ad8b8	add	x1, x27, #0x38
00000000000ad8bc	mov	x0, x24
00000000000ad8c0	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_25CaseInsensitiveComparatorNS4_INS_4pairIKS6_S6_EEEEEC2B8ue170006ERKSC_
00000000000ad8c4	add	x25, x22, #0x20
00000000000ad8c8	ldrsb	w8, [x27, #0x67]
00000000000ad8cc	tbnz	w8, #0x1f, 0xad8e8
00000000000ad8d0	add	x8, x27, #0x50
00000000000ad8d4	ldr	q0, [x8]
00000000000ad8d8	ldr	x8, [x8, #0x10]
00000000000ad8dc	str	x8, [x25, #0x10]
00000000000ad8e0	str	q0, [x25]
00000000000ad8e4	b	0xad8f4
00000000000ad8e8	ldp	x1, x2, [x27, #0x50]
00000000000ad8ec	mov	x0, x25
00000000000ad8f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000ad8f4	add	x0, x22, #0x38
00000000000ad8f8	ldrsb	w8, [x27, #0x7f]
00000000000ad8fc	tbnz	w8, #0x1f, 0xad918
00000000000ad900	add	x8, x27, #0x68
00000000000ad904	ldr	q0, [x8]
00000000000ad908	ldr	x8, [x8, #0x10]
00000000000ad90c	str	x8, [x0, #0x10]
00000000000ad910	str	q0, [x0]
00000000000ad914	b	0xad920
00000000000ad918	ldp	x1, x2, [x27, #0x68]
00000000000ad91c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000ad920	add	x19, x26, #0x38
00000000000ad924	mov	x0, x21
00000000000ad928	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000ad92c	ldr	x0, [sp, #0x38]
00000000000ad930	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000ad934	mov	x0, x20
00000000000ad938	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000ad93c	mov	x0, x23
00000000000ad940	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000ad944	add	x0, sp, #0x50
00000000000ad948	mov	w1, #0x8
00000000000ad94c	bl	0x5731a8 ; symbol stub for: __Block_object_dispose
00000000000ad950	ldr	x0, [sp, #0x78]
00000000000ad954	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000ad958	add	x0, sp, #0x80
00000000000ad95c	mov	w1, #0x8
00000000000ad960	bl	0x5731a8 ; symbol stub for: __Block_object_dispose
00000000000ad964	ldrsb	w8, [sp, #0xff]
00000000000ad968	tbz	w8, #0x1f, 0xad974
00000000000ad96c	ldr	x0, [sp, #0xe8]
00000000000ad970	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ad974	ldrsb	w8, [sp, #0xe7]
00000000000ad978	tbz	w8, #0x1f, 0xad984
00000000000ad97c	ldr	x0, [sp, #0xd0]
00000000000ad980	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ad984	ldr	x1, [sp, #0xc0]
00000000000ad988	mov	x0, x19
00000000000ad98c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000000ad990	ldp	x29, x30, [sp, #0x150]
00000000000ad994	ldp	x20, x19, [sp, #0x140]
00000000000ad998	ldp	x22, x21, [sp, #0x130]
00000000000ad99c	ldp	x24, x23, [sp, #0x120]
00000000000ad9a0	ldp	x26, x25, [sp, #0x110]
00000000000ad9a4	ldp	x28, x27, [sp, #0x100]
00000000000ad9a8	add	sp, sp, #0x160
00000000000ad9ac	ret
00000000000ad9b0	mov	w0, #0x10
00000000000ad9b4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000ad9b8	mov	x22, x0
00000000000ad9bc	ldr	x8, [sp, #0x58]
00000000000ad9c0	ldr	x0, [x8, #0x28]
00000000000ad9c4	bl	_objc_msgSend$localizedDescription
00000000000ad9c8	mov	x29, x29
00000000000ad9cc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000ad9d0	mov	x24, x0
00000000000ad9d4	cbnz	x0, 0xad9e4
00000000000ad9d8	stp	xzr, xzr, [sp]
00000000000ad9dc	str	xzr, [sp, #0x10]
00000000000ad9e0	b	0xad9f0
00000000000ad9e4	mov	x8, sp
00000000000ad9e8	mov	x0, x24
00000000000ad9ec	bl	_objc_msgSend$stdUTF8String
00000000000ad9f0	mov	w25, #0x1
00000000000ad9f4	mov	x1, sp
00000000000ad9f8	mov	x0, x22
00000000000ad9fc	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000ada00	mov	w25, #0x0
00000000000ada04	adrp	x1, 1485 ; 0x67a000
00000000000ada08	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000000ada0c	adrp	x2, 1485 ; 0x67a000
00000000000ada10	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000000ada14	mov	x0, x22
00000000000ada18	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000ada1c	brk	#0x1
00000000000ada20	mov	x23, x0
00000000000ada24	mov	x0, x24
00000000000ada28	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000ada2c	b	0xada94
00000000000ada30	mov	x23, x0
00000000000ada34	ldrsb	w8, [x22, #0x37]
00000000000ada38	tbz	w8, #0x1f, 0xada4c
00000000000ada3c	ldr	x0, [x25]
00000000000ada40	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ada44	b	0xada4c
00000000000ada48	mov	x23, x0
00000000000ada4c	ldr	x1, [x22, #0x10]
00000000000ada50	mov	x0, x24
00000000000ada54	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000000ada58	b	0xadac8
00000000000ada5c	mov	x23, x0
00000000000ada60	ldrsb	w8, [sp, #0x17]
00000000000ada64	tbz	w8, #0x1f, 0xada80
00000000000ada68	ldr	x0, [sp]
00000000000ada6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ada70	mov	x0, x24
00000000000ada74	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000ada78	tbnz	w25, #0x0, 0xada94
00000000000ada7c	b	0xadac8
00000000000ada80	mov	x0, x24
00000000000ada84	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000ada88	cbnz	w25, 0xada94
00000000000ada8c	b	0xadac8
00000000000ada90	mov	x23, x0
00000000000ada94	mov	x0, x22
00000000000ada98	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000000ada9c	b	0xadac8
00000000000adaa0	mov	x23, x0
00000000000adaa4	ldr	x0, [sp, #0x38]
00000000000adaa8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000adaac	mov	x0, x24
00000000000adab0	b	0xadad4
00000000000adab4	mov	x23, x0
00000000000adab8	b	0xadad8
00000000000adabc	mov	x23, x0
00000000000adac0	b	0xadae0
00000000000adac4	mov	x23, x0
00000000000adac8	mov	x0, x21
00000000000adacc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000adad0	ldr	x0, [sp, #0x38]
00000000000adad4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000adad8	mov	x0, x20
00000000000adadc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000adae0	add	x20, x26, #0x30
00000000000adae4	mov	x0, x19
00000000000adae8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000adaec	add	x0, sp, #0x50
00000000000adaf0	mov	w1, #0x8
00000000000adaf4	bl	0x5731a8 ; symbol stub for: __Block_object_dispose
00000000000adaf8	ldr	x0, [sp, #0x78]
00000000000adafc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000adb00	add	x0, sp, #0x80
00000000000adb04	mov	w1, #0x8
00000000000adb08	bl	0x5731a8 ; symbol stub for: __Block_object_dispose
00000000000adb0c	mov	x0, x20
00000000000adb10	bl	__ZN11HTTPService8ResponseD1Ev
00000000000adb14	mov	x0, x23
00000000000adb18	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HTTPServiceMac::SendRequestAsync(HTTPService::Request const&, std::__1::function<void (HTTPService::Response const&)>, std::__1::function<void (std::exception const&)>) const`

- **符号原名**：`__ZNK14HTTPServiceMac16SendRequestAsyncERKN11HTTPService7RequestENSt3__18functionIFvRKNS0_8ResponseEEEENS5_IFvRKSt9exceptionEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：162 行

```asm
00000000000ae550	sub	sp, sp, #0xb0
00000000000ae554	stp	x24, x23, [sp, #0x70]
00000000000ae558	stp	x22, x21, [sp, #0x80]
00000000000ae55c	stp	x20, x19, [sp, #0x90]
00000000000ae560	stp	x29, x30, [sp, #0xa0]
00000000000ae564	add	x29, sp, #0xa0
00000000000ae568	mov	x21, x3
00000000000ae56c	mov	x23, x2
00000000000ae570	mov	x0, x1
00000000000ae574	adrp	x8, 1484 ; 0x67a000
00000000000ae578	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000ae57c	ldr	x8, [x8]
00000000000ae580	stur	x8, [x29, #-0x38]
00000000000ae584	bl	__ZN12_GLOBAL__N_123NSURLRequestFromRequestERKN11HTTPService7RequestE
00000000000ae588	mov	x29, x29
00000000000ae58c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000ae590	mov	x19, x0
00000000000ae594	adrp	x8, 1562 ; 0x6c8000
00000000000ae598	ldr	x0, [x8, #0x8b0] ; Objc class ref: bad class ref
00000000000ae59c	bl	_objc_msgSend$sharedSession
00000000000ae5a0	mov	x29, x29
00000000000ae5a4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000ae5a8	mov	x22, x0
00000000000ae5ac	adrp	x8, 1482 ; 0x678000
00000000000ae5b0	ldr	x8, [x8, #0x8e0] ; literal pool symbol address: __NSConcreteStackBlock
00000000000ae5b4	str	x8, [sp, #0x8]
00000000000ae5b8	adrp	x8, 1244 ; 0x58a000
00000000000ae5bc	ldr	d0, [x8, #0x7c0]
00000000000ae5c0	str	d0, [sp, #0x10]
00000000000ae5c4	adrp	x8, 0 ; 0xae000
00000000000ae5c8	add	x8, x8, #0x7d8
00000000000ae5cc	adrp	x9, 1491 ; 0x681000
00000000000ae5d0	add	x9, x9, #0x7e0
00000000000ae5d4	stp	x8, x9, [sp, #0x18]
00000000000ae5d8	add	x24, sp, #0x8
00000000000ae5dc	add	x20, x24, #0x20
00000000000ae5e0	mov	x0, x20
00000000000ae5e4	mov	x1, x21
00000000000ae5e8	bl	__ZNSt3__110__function12__value_funcIFvRKSt9exceptionEEC2B8ue170006ERKS6_
00000000000ae5ec	add	x21, x24, #0x40
00000000000ae5f0	mov	x0, x21
00000000000ae5f4	mov	x1, x23
00000000000ae5f8	bl	__ZNSt3__110__function12__value_funcIFvRKN11HTTPService8ResponseEEEC2B8ue170006ERKS7_
00000000000ae5fc	add	x3, sp, #0x8
00000000000ae600	mov	x0, x22
00000000000ae604	mov	x2, x19
00000000000ae608	bl	"_objc_msgSend$dataTaskWithRequest:completionHandler:"
00000000000ae60c	mov	x29, x29
00000000000ae610	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000ae614	mov	x23, x0
00000000000ae618	mov	x0, x22
00000000000ae61c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000ae620	mov	x0, x23
00000000000ae624	bl	_objc_msgSend$resume
00000000000ae628	mov	x0, x23
00000000000ae62c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000ae630	ldr	x9, [sp, #0x60]
00000000000ae634	cmp	x9, x21
00000000000ae638	b.eq	0xae64c
00000000000ae63c	cbz	x9, 0xae660
00000000000ae640	mov	w8, #0x5
00000000000ae644	mov	x21, x9
00000000000ae648	b	0xae650
00000000000ae64c	mov	w8, #0x4
00000000000ae650	ldr	x9, [x21]
00000000000ae654	ldr	x8, [x9, x8, lsl #3]
00000000000ae658	mov	x0, x21
00000000000ae65c	blr	x8
00000000000ae660	ldr	x9, [sp, #0x40]
00000000000ae664	cmp	x9, x20
00000000000ae668	b.eq	0xae67c
00000000000ae66c	cbz	x9, 0xae690
00000000000ae670	mov	w8, #0x5
00000000000ae674	mov	x20, x9
00000000000ae678	b	0xae680
00000000000ae67c	mov	w8, #0x4
00000000000ae680	ldr	x9, [x20]
00000000000ae684	ldr	x8, [x9, x8, lsl #3]
00000000000ae688	mov	x0, x20
00000000000ae68c	blr	x8
00000000000ae690	mov	x0, x19
00000000000ae694	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000ae698	ldur	x8, [x29, #-0x38]
00000000000ae69c	adrp	x9, 1484 ; 0x67a000
00000000000ae6a0	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000ae6a4	ldr	x9, [x9]
00000000000ae6a8	cmp	x9, x8
00000000000ae6ac	b.ne	0xae6c8
00000000000ae6b0	ldp	x29, x30, [sp, #0xa0]
00000000000ae6b4	ldp	x20, x19, [sp, #0x90]
00000000000ae6b8	ldp	x22, x21, [sp, #0x80]
00000000000ae6bc	ldp	x24, x23, [sp, #0x70]
00000000000ae6c0	add	sp, sp, #0xb0
00000000000ae6c4	ret
00000000000ae6c8	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000000ae6cc	mov	x22, x21
00000000000ae6d0	mov	x21, x0
00000000000ae6d4	mov	x0, x23
00000000000ae6d8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000ae6dc	ldr	x9, [sp, #0x60]
00000000000ae6e0	cmp	x9, x22
00000000000ae6e4	b.ne	0xae6f4
00000000000ae6e8	mov	x0, x22
00000000000ae6ec	mov	w8, #0x4
00000000000ae6f0	b	0xae700
00000000000ae6f4	cbz	x9, 0xae70c
00000000000ae6f8	mov	w8, #0x5
00000000000ae6fc	mov	x0, x9
00000000000ae700	ldr	x9, [x0]
00000000000ae704	ldr	x8, [x9, x8, lsl #3]
00000000000ae708	blr	x8
00000000000ae70c	ldr	x9, [sp, #0x40]
00000000000ae710	cmp	x9, x20
00000000000ae714	b.ne	0xae720
00000000000ae718	mov	w8, #0x4
00000000000ae71c	b	0xae72c
00000000000ae720	cbz	x9, 0xae7c8
00000000000ae724	mov	w8, #0x5
00000000000ae728	mov	x20, x9
00000000000ae72c	ldr	x9, [x20]
00000000000ae730	ldr	x8, [x9, x8, lsl #3]
00000000000ae734	mov	x0, x20
00000000000ae738	blr	x8
00000000000ae73c	b	0xae7c8
00000000000ae740	mov	x8, x21
00000000000ae744	mov	x21, x0
00000000000ae748	ldr	x9, [sp, #0x60]
00000000000ae74c	cmp	x9, x8
00000000000ae750	b.ne	0xae760
00000000000ae754	mov	x0, x8
00000000000ae758	mov	w8, #0x4
00000000000ae75c	b	0xae76c
00000000000ae760	cbz	x9, 0xae780
00000000000ae764	mov	w8, #0x5
00000000000ae768	mov	x0, x9
00000000000ae76c	ldr	x9, [x0]
00000000000ae770	ldr	x8, [x9, x8, lsl #3]
00000000000ae774	blr	x8
00000000000ae778	b	0xae780
00000000000ae77c	mov	x21, x0
00000000000ae780	ldr	x9, [sp, #0x40]
00000000000ae784	cmp	x9, x20
00000000000ae788	b.ne	0xae794
00000000000ae78c	mov	w8, #0x4
00000000000ae790	b	0xae7a0
00000000000ae794	cbz	x9, 0xae7b8
00000000000ae798	mov	w8, #0x5
00000000000ae79c	mov	x20, x9
00000000000ae7a0	ldr	x9, [x20]
00000000000ae7a4	ldr	x8, [x9, x8, lsl #3]
00000000000ae7a8	mov	x0, x20
00000000000ae7ac	blr	x8
00000000000ae7b0	b	0xae7b8
00000000000ae7b4	mov	x21, x0
00000000000ae7b8	mov	x0, x22
00000000000ae7bc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000ae7c0	b	0xae7c8
00000000000ae7c4	mov	x21, x0
00000000000ae7c8	mov	x0, x19
00000000000ae7cc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000ae7d0	mov	x0, x21
00000000000ae7d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HTTPServiceMac::SendRequestAsync(HTTPService::Request const&, std::__1::function<void (HTTPService::Response const&)>, std::__1::function<void (std::exception const&)>) const::'block-literal'::$_1::~$_1()`

- **符号原名**：`__ZZZNK14HTTPServiceMac16SendRequestAsyncERKN11HTTPService7RequestENSt3__18functionIFvRKNS0_8ResponseEEEENS5_IFvRKSt9exceptionEEEEUb_EN3$_1D1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000000aee5c	stp	x20, x19, [sp, #-0x20]!
00000000000aee60	stp	x29, x30, [sp, #0x10]
00000000000aee64	add	x29, sp, #0x10
00000000000aee68	mov	x19, x0
00000000000aee6c	add	x9, x0, #0x70
00000000000aee70	ldr	x0, [x0, #0x88]
00000000000aee74	cmp	x0, x9
00000000000aee78	b.eq	0xaee88
00000000000aee7c	cbz	x0, 0xaee9c
00000000000aee80	mov	w8, #0x5
00000000000aee84	b	0xaee90
00000000000aee88	mov	w8, #0x4
00000000000aee8c	mov	x0, x9
00000000000aee90	ldr	x9, [x0]
00000000000aee94	ldr	x8, [x9, x8, lsl #3]
00000000000aee98	blr	x8
00000000000aee9c	add	x9, x19, #0x50
00000000000aeea0	ldr	x0, [x19, #0x68]
00000000000aeea4	cmp	x0, x9
00000000000aeea8	b.eq	0xaeeb8
00000000000aeeac	cbz	x0, 0xaeecc
00000000000aeeb0	mov	w8, #0x5
00000000000aeeb4	b	0xaeec0
00000000000aeeb8	mov	w8, #0x4
00000000000aeebc	mov	x0, x9
00000000000aeec0	ldr	x9, [x0]
00000000000aeec4	ldr	x8, [x9, x8, lsl #3]
00000000000aeec8	blr	x8
00000000000aeecc	ldrsb	w8, [x19, #0x4f]
00000000000aeed0	tbz	w8, #0x1f, 0xaeedc
00000000000aeed4	ldr	x0, [x19, #0x38]
00000000000aeed8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000aeedc	ldrsb	w8, [x19, #0x37]
00000000000aeee0	tbz	w8, #0x1f, 0xaeeec
00000000000aeee4	ldr	x0, [x19, #0x20]
00000000000aeee8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000aeeec	add	x0, x19, #0x8
00000000000aeef0	ldr	x1, [x19, #0x10]
00000000000aeef4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000000aeef8	mov	x0, x19
00000000000aeefc	ldp	x29, x30, [sp, #0x10]
00000000000aef00	ldp	x20, x19, [sp], #0x20
00000000000aef04	ret
```

