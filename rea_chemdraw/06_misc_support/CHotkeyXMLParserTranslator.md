# 类反汇编规范：`CHotkeyXMLParserTranslator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CHotkeyXMLParserTranslator::GetTranslator()` | 36 | Complex |
| `CHotkeyXMLParserTranslator::CHotkeyXMLParserTranslator()` | 78 | Complex |
| `CHotkeyXMLParserTranslator::CHotkeyXMLParserTranslator()` | 1 | Trivial/Inline |
| `CHotkeyXMLParserTranslator::~CHotkeyXMLParserTranslator()` | 10 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CHotkeyXMLParserTranslator::CHotkeyXMLParserTranslator()`

- **符号原名**：`__ZN26CHotkeyXMLParserTranslatorC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：78 行

```asm
000000000038aec4	sub	sp, sp, #0x30
000000000038aec8	stp	x20, x19, [sp, #0x10]
000000000038aecc	stp	x29, x30, [sp, #0x20]
000000000038aed0	add	x29, sp, #0x20
000000000038aed4	mov	x19, x0
000000000038aed8	str	xzr, [x0, #0x10]
000000000038aedc	mov	x8, x0
000000000038aee0	str	xzr, [x8, #0x8]!
000000000038aee4	str	x8, [x0]
000000000038aee8	adrp	x8, 677 ; 0x62f000
000000000038aeec	add	x8, x8, #0x799 ; literal pool for: "Objects"
000000000038aef0	str	x8, [sp]
000000000038aef4	mov	w8, #0x3e8
000000000038aef8	str	w8, [sp, #0x8]
000000000038aefc	mov	x1, sp
000000000038af00	mov	x2, sp
000000000038af04	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000038af08	adrp	x8, 677 ; 0x62f000
000000000038af0c	add	x8, x8, #0x7a1 ; literal pool for: "Object"
000000000038af10	str	x8, [sp]
000000000038af14	mov	w8, #0x3e9
000000000038af18	str	w8, [sp, #0x8]
000000000038af1c	mov	x1, sp
000000000038af20	mov	x2, sp
000000000038af24	mov	x0, x19
000000000038af28	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000038af2c	adrp	x8, 677 ; 0x62f000
000000000038af30	add	x8, x8, #0x7ab ; literal pool for: "Commands"
000000000038af34	str	x8, [sp]
000000000038af38	mov	w8, #0x3ea
000000000038af3c	str	w8, [sp, #0x8]
000000000038af40	mov	x1, sp
000000000038af44	mov	x2, sp
000000000038af48	mov	x0, x19
000000000038af4c	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000038af50	adrp	x8, 659 ; 0x61d000
000000000038af54	add	x8, x8, #0xa92 ; literal pool for: "Command"
000000000038af58	str	x8, [sp]
000000000038af5c	mov	w8, #0x3eb
000000000038af60	str	w8, [sp, #0x8]
000000000038af64	mov	x1, sp
000000000038af68	mov	x2, sp
000000000038af6c	mov	x0, x19
000000000038af70	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000038af74	adrp	x8, 677 ; 0x62f000
000000000038af78	add	x8, x8, #0x7b8 ; literal pool for: "Hotkeys"
000000000038af7c	str	x8, [sp]
000000000038af80	mov	w8, #0x3ec
000000000038af84	str	w8, [sp, #0x8]
000000000038af88	mov	x1, sp
000000000038af8c	mov	x2, sp
000000000038af90	mov	x0, x19
000000000038af94	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000038af98	adrp	x8, 677 ; 0x62f000
000000000038af9c	add	x8, x8, #0x7c0 ; literal pool for: "Hotkey"
000000000038afa0	str	x8, [sp]
000000000038afa4	mov	w8, #0x3ed
000000000038afa8	str	w8, [sp, #0x8]
000000000038afac	mov	x1, sp
000000000038afb0	mov	x2, sp
000000000038afb4	mov	x0, x19
000000000038afb8	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000038afbc	mov	x0, x19
000000000038afc0	ldp	x29, x30, [sp, #0x20]
000000000038afc4	ldp	x20, x19, [sp, #0x10]
000000000038afc8	add	sp, sp, #0x30
000000000038afcc	ret
000000000038afd0	b	0x38afe4
000000000038afd4	b	0x38afe4
000000000038afd8	b	0x38afe4
000000000038afdc	b	0x38afe4
000000000038afe0	b	0x38afe4
000000000038afe4	mov	x20, x0
000000000038afe8	ldr	x1, [x19, #0x8]
000000000038afec	mov	x0, x19
000000000038aff0	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000038aff4	mov	x0, x20
000000000038aff8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CHotkeyXMLParserTranslator::GetTranslator()`

- **符号原名**：`__ZN26CHotkeyXMLParserTranslator13GetTranslatorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
0000000000380700	stp	x20, x19, [sp, #-0x20]!
0000000000380704	stp	x29, x30, [sp, #0x10]
0000000000380708	add	x29, sp, #0x10
000000000038070c	adrp	x8, 849 ; 0x6d1000
0000000000380710	add	x8, x8, #0x128
0000000000380714	ldaprb	w8, [x8]
0000000000380718	tbz	w8, #0x0, 0x380730
000000000038071c	adrp	x0, 849 ; 0x6d1000
0000000000380720	add	x0, x0, #0x110
0000000000380724	ldp	x29, x30, [sp, #0x10]
0000000000380728	ldp	x20, x19, [sp], #0x20
000000000038072c	ret
0000000000380730	adrp	x0, 849 ; 0x6d1000
0000000000380734	add	x0, x0, #0x128
0000000000380738	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
000000000038073c	cbz	w0, 0x38071c
0000000000380740	adrp	x0, 849 ; 0x6d1000
0000000000380744	add	x0, x0, #0x110
0000000000380748	bl	__ZN26CHotkeyXMLParserTranslatorC2Ev
000000000038074c	adrp	x0, 11 ; 0x38b000
0000000000380750	add	x0, x0, #0x0
0000000000380754	adrp	x1, 849 ; 0x6d1000
0000000000380758	add	x1, x1, #0x110
000000000038075c	adrp	x2, -896 ; 0x0
0000000000380760	add	x2, x2, #0x0
0000000000380764	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
0000000000380768	adrp	x0, 849 ; 0x6d1000
000000000038076c	add	x0, x0, #0x128
0000000000380770	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
0000000000380774	b	0x38071c
0000000000380778	mov	x19, x0
000000000038077c	adrp	x0, 849 ; 0x6d1000
0000000000380780	add	x0, x0, #0x128
0000000000380784	bl	0x575a28 ; symbol stub for: ___cxa_guard_abort
0000000000380788	mov	x0, x19
000000000038078c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CHotkeyXMLParserTranslator::~CHotkeyXMLParserTranslator()`

- **符号原名**：`__ZN26CHotkeyXMLParserTranslatorD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
000000000038b000	stp	x20, x19, [sp, #-0x20]!
000000000038b004	stp	x29, x30, [sp, #0x10]
000000000038b008	add	x29, sp, #0x10
000000000038b00c	mov	x19, x0
000000000038b010	ldr	x1, [x0, #0x8]
000000000038b014	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000038b018	mov	x0, x19
000000000038b01c	ldp	x29, x30, [sp, #0x10]
000000000038b020	ldp	x20, x19, [sp], #0x20
000000000038b024	ret
```

