# 类反汇编规范：`MDLSketchObjectIDTranslator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchObjectIDTranslator::MDLSketchObjectIDTranslator()` | 2225 | Complex |
| `MDLSketchObjectIDTranslator::MDLSketchObjectIDTranslator()` | 1 | Trivial/Inline |
| `MDLSketchObjectIDTranslator::GetTranslator()` | 36 | Complex |
| `MDLSketchObjectIDTranslator::~MDLSketchObjectIDTranslator()` | 14 | Medium |
| `MDLSketchObjectIDTranslator::SketchID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 19 | Medium |
| `MDLSketchObjectIDTranslator::SketchName(MDLSketchID const&)` | 45 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchObjectIDTranslator::MDLSketchObjectIDTranslator()`

- **符号原名**：`__ZN27MDLSketchObjectIDTranslatorC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2225 行

```asm
000000000009d388	sub	sp, sp, #0x60
000000000009d38c	stp	x24, x23, [sp, #0x20]
000000000009d390	stp	x22, x21, [sp, #0x30]
000000000009d394	stp	x20, x19, [sp, #0x40]
000000000009d398	stp	x29, x30, [sp, #0x50]
000000000009d39c	add	x29, sp, #0x50
000000000009d3a0	mov	x19, x0
000000000009d3a4	mov	x22, x0
000000000009d3a8	str	xzr, [x22, #0x8]!
000000000009d3ac	str	xzr, [x0, #0x10]
000000000009d3b0	str	x22, [x0]
000000000009d3b4	mov	x8, x0
000000000009d3b8	str	xzr, [x8, #0x20]!
000000000009d3bc	mov	x20, x0
000000000009d3c0	str	x8, [x20, #0x18]!
000000000009d3c4	str	xzr, [x0, #0x28]
000000000009d3c8	adrp	x1, 2170 ; 0x917000
000000000009d3cc	add	x1, x1, #0xb08 ; literal pool for: "$Unknown:"
000000000009d3d0	mov	x0, sp
000000000009d3d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009d3d8	str	wzr, [sp, #0x18]
000000000009d3dc	mov	x1, sp
000000000009d3e0	mov	x2, sp
000000000009d3e4	mov	x0, x19
000000000009d3e8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE11MDLSketchIDEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009d3ec	ldrsb	w8, [sp, #0x17]
000000000009d3f0	tbz	w8, #0x1f, 0x9d3fc
000000000009d3f4	ldr	x0, [sp]
000000000009d3f8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009d3fc	adrp	x1, 2170 ; 0x917000
000000000009d400	add	x1, x1, #0xb12 ; literal pool for: "$Version:"
000000000009d404	mov	x0, sp
000000000009d408	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009d40c	mov	w8, #0x1
000000000009d410	str	w8, [sp, #0x18]
000000000009d414	mov	x1, sp
000000000009d418	mov	x2, sp
000000000009d41c	mov	x0, x19
000000000009d420	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE11MDLSketchIDEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009d424	ldrsb	w8, [sp, #0x17]
000000000009d428	tbz	w8, #0x1f, 0x9d434
000000000009d42c	ldr	x0, [sp]
000000000009d430	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009d434	adrp	x1, 2170 ; 0x917000
000000000009d438	add	x1, x1, #0xb1c ; literal pool for: "$Totobjs:"
000000000009d43c	mov	x0, sp
000000000009d440	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009d444	mov	w8, #0x2
000000000009d448	str	w8, [sp, #0x18]
000000000009d44c	mov	x1, sp
000000000009d450	mov	x2, sp
000000000009d454	mov	x0, x19
000000000009d458	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE11MDLSketchIDEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009d45c	ldrsb	w8, [sp, #0x17]
000000000009d460	tbz	w8, #0x1f, 0x9d46c
000000000009d464	ldr	x0, [sp]
000000000009d468	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009d46c	adrp	x1, 2170 ; 0x917000
000000000009d470	add	x1, x1, #0xb26 ; literal pool for: "$Obj:"
000000000009d474	mov	x0, sp
000000000009d478	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009d47c	mov	w8, #0x3
000000000009d480	str	w8, [sp, #0x18]
000000000009d484	mov	x1, sp
000000000009d488	mov	x2, sp
000000000009d48c	mov	x0, x19
000000000009d490	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE11MDLSketchIDEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009d494	ldrsb	w8, [sp, #0x17]
000000000009d498	tbz	w8, #0x1f, 0x9d4a4
000000000009d49c	ldr	x0, [sp]
000000000009d4a0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009d4a4	adrp	x1, 2170 ; 0x917000
000000000009d4a8	add	x1, x1, #0xb2c ; literal pool for: "$Locked:"
000000000009d4ac	mov	x0, sp
000000000009d4b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009d4b4	mov	w8, #0x4
000000000009d4b8	str	w8, [sp, #0x18]
000000000009d4bc	mov	x1, sp
000000000009d4c0	mov	x2, sp
000000000009d4c4	mov	x0, x19
000000000009d4c8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE11MDLSketchIDEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009d4cc	ldrsb	w8, [sp, #0x17]
000000000009d4d0	tbz	w8, #0x1f, 0x9d4dc
000000000009d4d4	ldr	x0, [sp]
000000000009d4d8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009d4dc	adrp	x1, 2170 ; 0x917000
000000000009d4e0	add	x1, x1, #0xb35 ; literal pool for: "$Pen_width:"
000000000009d4e4	mov	x0, sp
000000000009d4e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009d4ec	mov	w8, #0x5
000000000009d4f0	str	w8, [sp, #0x18]
000000000009d4f4	mov	x1, sp
000000000009d4f8	mov	x2, sp
000000000009d4fc	mov	x0, x19
000000000009d500	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE11MDLSketchIDEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009d504	ldrsb	w8, [sp, #0x17]
000000000009d508	tbz	w8, #0x1f, 0x9d514
000000000009d50c	ldr	x0, [sp]
000000000009d510	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009d514	adrp	x1, 2170 ; 0x917000
000000000009d518	add	x1, x1, #0xb41 ; literal pool for: "$Pen_style:"
000000000009d51c	mov	x0, sp
000000000009d520	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009d524	mov	w8, #0x6
000000000009d528	str	w8, [sp, #0x18]
000000000009d52c	mov	x1, sp
000000000009d530	mov	x2, sp
000000000009d534	mov	x0, x19
000000000009d538	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE11MDLSketchIDEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009d53c	ldrsb	w8, [sp, #0x17]
000000000009d540	tbz	w8, #0x1f, 0x9d54c
000000000009d544	ldr	x0, [sp]
000000000009d548	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009d54c	adrp	x1, 2170 ; 0x917000
000000000009d550	add	x1, x1, #0xb4d ; literal pool for: "$Pen_color:"
000000000009d554	mov	x0, sp
000000000009d558	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009d55c	mov	w8, #0x7
000000000009d560	str	w8, [sp, #0x18]
000000000009d564	mov	x1, sp
000000000009d568	mov	x2, sp
000000000009d56c	mov	x0, x19
000000000009d570	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE11MDLSketchIDEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009d574	ldrsb	w8, [sp, #0x17]
000000000009d578	tbz	w8, #0x1f, 0x9d584
000000000009d57c	ldr	x0, [sp]
000000000009d580	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009d584	adrp	x1, 2170 ; 0x917000
000000000009d588	add	x1, x1, #0xb59 ; literal pool for: "$Transparent:"
000000000009d58c	mov	x0, sp
000000000009d590	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009d594	mov	w8, #0x8
000000000009d598	str	w8, [sp, #0x18]
000000000009d59c	mov	x1, sp
000000000009d5a0	mov	x2, sp
000000000009d5a4	mov	x0, x19
000000000009d5a8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE11MDLSketchIDEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009d5ac	ldrsb	w8, [sp, #0x17]
000000000009d5b0	tbz	w8, #0x1f, 0x9d5bc
000000000009d5b4	ldr	x0, [sp]
000000000009d5b8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009d5bc	adrp	x1, 2170 ; 0x917000
000000000009d5c0	add	x1, x1, #0xb67 ; literal pool for: "$Fill_style:"
000000000009d5c4	mov	x0, sp
000000000009d5c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009d5cc	mov	w8, #0x9
000000000009d5d0	str	w8, [sp, #0x18]
000000000009d5d4	mov	x1, sp
000000000009d5d8	mov	x2, sp
000000000009d5dc	mov	x0, x19
000000000009d5e0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE11MDLSketchIDEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009d5e4	ldrsb	w8, [sp, #0x17]
000000000009d5e8	tbz	w8, #0x1f, 0x9d5f4
000000000009d5ec	ldr	x0, [sp]
000000000009d5f0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009d5f4	adrp	x1, 2170 ; 0x917000
000000000009d5f8	add	x1, x1, #0xb74 ; literal pool for: "$Fill_color:"
000000000009d5fc	mov	x0, sp
000000000009d600	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009d604	mov	w8, #0xa
000000000009d608	str	w8, [sp, #0x18]
000000000009d60c	mov	x1, sp
000000000009d610	mov	x2, sp
000000000009d614	mov	x0, x19
000000000009d618	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE11MDLSketchIDEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009d61c	ldrsb	w8, [sp, #0x17]
000000000009d620	tbz	w8, #0x1f, 0x9d62c
000000000009d624	ldr	x0, [sp]
000000000009d628	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009d62c	adrp	x1, 2170 ; 0x917000
000000000009d630	add	x1, x1, #0xb81 ; literal pool for: "$Font:"
000000000009d634	mov	x0, sp
000000000009d638	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009d63c	mov	w8, #0xb
000000000009d640	str	w8, [sp, #0x18]
000000000009d644	mov	x1, sp
000000000009d648	mov	x2, sp
000000000009d64c	mov	x0, x19
000000000009d650	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE11MDLSketchIDEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009d654	ldrsb	w8, [sp, #0x17]
000000000009d658	tbz	w8, #0x1f, 0x9d664
000000000009d65c	ldr	x0, [sp]
000000000009d660	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009d664	adrp	x1, 2170 ; 0x917000
000000000009d668	add	x1, x1, #0xb88 ; literal pool for: "$Parent:"
000000000009d66c	mov	x0, sp
000000000009d670	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009d674	mov	w8, #0xc
000000000009d678	str	w8, [sp, #0x18]
000000000009d67c	mov	x1, sp
000000000009d680	mov	x2, sp
000000000009d684	mov	x0, x19
000000000009d688	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE11MDLSketchIDEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009d68c	ldrsb	w8, [sp, #0x17]
000000000009d690	tbz	w8, #0x1f, 0x9d69c
000000000009d694	ldr	x0, [sp]
000000000009d698	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009d69c	adrp	x1, 2170 ; 0x917000
000000000009d6a0	add	x1, x1, #0xb91 ; literal pool for: "$Obj_coords:"
000000000009d6a4	mov	x0, sp
000000000009d6a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009d6ac	mov	w8, #0xd
000000000009d6b0	str	w8, [sp, #0x18]
000000000009d6b4	mov	x1, sp
000000000009d6b8	mov	x2, sp
000000000009d6bc	mov	x0, x19
000000000009d6c0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE11MDLSketchIDEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009d6c4	ldrsb	w8, [sp, #0x17]
000000000009d6c8	tbz	w8, #0x1f, 0x9d6d4
000000000009d6cc	ldr	x0, [sp]
000000000009d6d0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009d6d4	adrp	x1, 2170 ; 0x917000
000000000009d6d8	add	x1, x1, #0xb9e ; literal pool for: "$Crop_coords:"
000000000009d6dc	mov	x0, sp
000000000009d6e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009d6e4	mov	w8, #0xe
000000000009d6e8	str	w8, [sp, #0x18]
000000000009d6ec	mov	x1, sp
000000000009d6f0	mov	x2, sp
000000000009d6f4	mov	x0, x19
000000000009d6f8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE11MDLSketchIDEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009d6fc	ldrsb	w8, [sp, #0x17]
000000000009d700	tbz	w8, #0x1f, 0x9d70c
000000000009d704	ldr	x0, [sp]
000000000009d708	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009d70c	adrp	x1, 2170 ; 0x917000
000000000009d710	add	x1, x1, #0xbac ; literal pool for: "$Roundrect_curve:"
000000000009d714	mov	x0, sp
000000000009d718	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009d71c	mov	w8, #0xf
000000000009d720	str	w8, [sp, #0x18]
000000000009d724	mov	x1, sp
000000000009d728	mov	x2, sp
000000000009d72c	mov	x0, x19
000000000009d730	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE11MDLSketchIDEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009d734	ldrsb	w8, [sp, #0x17]
000000000009d738	tbz	w8, #0x1f, 0x9d744
000000000009d73c	ldr	x0, [sp]
000000000009d740	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009d744	adrp	x1, 2170 ; 0x917000
000000000009d748	add	x1, x1, #0xbbe ; literal pool for: "$Arc_endpts:"
000000000009d74c	mov	x0, sp
000000000009d750	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009d754	mov	w8, #0x10
000000000009d758	str	w8, [sp, #0x18]
000000000009d75c	mov	x1, sp
000000000009d760	mov	x2, sp
000000000009d764	mov	x0, x19
000000000009d768	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE11MDLSketchIDEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009d76c	ldrsb	w8, [sp, #0x17]
; ... (truncated 1975 instructions)
```

### `MDLSketchObjectIDTranslator::SketchName(MDLSketchID const&)`

- **符号原名**：`__ZN27MDLSketchObjectIDTranslator10SketchNameERK11MDLSketchID`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
000000000009f764	stp	x20, x19, [sp, #-0x20]!
000000000009f768	stp	x29, x30, [sp, #0x10]
000000000009f76c	add	x29, sp, #0x10
000000000009f770	mov	x20, x0
000000000009f774	mov	x19, x8
000000000009f778	bl	__ZN27MDLSketchObjectIDTranslator13GetTranslatorEv
000000000009f77c	adrp	x8, 2378 ; 0x9e9000
000000000009f780	ldr	x10, [x8, #0x848]
000000000009f784	cbz	x10, 0x9f7c8
000000000009f788	ldr	w9, [x20]
000000000009f78c	adrp	x11, 2378 ; 0x9e9000
000000000009f790	add	x11, x11, #0x848
000000000009f794	mov	x8, x11
000000000009f798	ldr	w12, [x10, #0x20]
000000000009f79c	add	x13, x10, #0x8
000000000009f7a0	cmp	w12, w9
000000000009f7a4	csel	x12, x13, x10, lt
000000000009f7a8	csel	x8, x8, x10, lt
000000000009f7ac	ldr	x10, [x12]
000000000009f7b0	cbnz	x10, 0x9f798
000000000009f7b4	cmp	x8, x11
000000000009f7b8	b.eq	0x9f7c8
000000000009f7bc	ldr	w10, [x8, #0x20]
000000000009f7c0	cmp	w9, w10
000000000009f7c4	b.ge	0x9f7e0
000000000009f7c8	adrp	x1, 2168 ; 0x917000
000000000009f7cc	add	x1, x1, #0xb08 ; literal pool for: "$Unknown:"
000000000009f7d0	mov	x0, x19
000000000009f7d4	ldp	x29, x30, [sp, #0x10]
000000000009f7d8	ldp	x20, x19, [sp], #0x20
000000000009f7dc	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009f7e0	ldrsb	w9, [x8, #0x3f]
000000000009f7e4	tbnz	w9, #0x1f, 0x9f804
000000000009f7e8	ldr	q0, [x8, #0x28]!
000000000009f7ec	ldr	x8, [x8, #0x10]
000000000009f7f0	str	x8, [x19, #0x10]
000000000009f7f4	str	q0, [x19]
000000000009f7f8	ldp	x29, x30, [sp, #0x10]
000000000009f7fc	ldp	x20, x19, [sp], #0x20
000000000009f800	ret
000000000009f804	ldp	x1, x2, [x8, #0x28]
000000000009f808	mov	x0, x19
000000000009f80c	ldp	x29, x30, [sp, #0x10]
000000000009f810	ldp	x20, x19, [sp], #0x20
000000000009f814	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `MDLSketchObjectIDTranslator::GetTranslator()`

- **符号原名**：`__ZN27MDLSketchObjectIDTranslator13GetTranslatorEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
000000000009f650	stp	x20, x19, [sp, #-0x20]!
000000000009f654	stp	x29, x30, [sp, #0x10]
000000000009f658	add	x29, sp, #0x10
000000000009f65c	adrp	x8, 2378 ; 0x9e9000
000000000009f660	add	x8, x8, #0x858
000000000009f664	ldaprb	w8, [x8]
000000000009f668	tbz	w8, #0x0, 0x9f680
000000000009f66c	adrp	x0, 2378 ; 0x9e9000
000000000009f670	add	x0, x0, #0x828
000000000009f674	ldp	x29, x30, [sp, #0x10]
000000000009f678	ldp	x20, x19, [sp], #0x20
000000000009f67c	ret
000000000009f680	adrp	x0, 2378 ; 0x9e9000
000000000009f684	add	x0, x0, #0x858
000000000009f688	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
000000000009f68c	cbz	w0, 0x9f66c
000000000009f690	adrp	x0, 2378 ; 0x9e9000
000000000009f694	add	x0, x0, #0x828
000000000009f698	bl	__ZN27MDLSketchObjectIDTranslatorC2Ev
000000000009f69c	adrp	x0, 0 ; 0x9f000
000000000009f6a0	add	x0, x0, #0x6e0
000000000009f6a4	adrp	x1, 2378 ; 0x9e9000
000000000009f6a8	add	x1, x1, #0x828
000000000009f6ac	adrp	x2, -159 ; 0x0
000000000009f6b0	add	x2, x2, #0x0
000000000009f6b4	bl	0x8892bc ; symbol stub for: ___cxa_atexit
000000000009f6b8	adrp	x0, 2378 ; 0x9e9000
000000000009f6bc	add	x0, x0, #0x858
000000000009f6c0	bl	0x88931c ; symbol stub for: ___cxa_guard_release
000000000009f6c4	b	0x9f66c
000000000009f6c8	mov	x19, x0
000000000009f6cc	adrp	x0, 2378 ; 0x9e9000
000000000009f6d0	add	x0, x0, #0x858
000000000009f6d4	bl	0x889304 ; symbol stub for: ___cxa_guard_abort
000000000009f6d8	mov	x0, x19
000000000009f6dc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchObjectIDTranslator::SketchID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN27MDLSketchObjectIDTranslator8SketchIDERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000009f718	stp	x20, x19, [sp, #-0x20]!
000000000009f71c	stp	x29, x30, [sp, #0x10]
000000000009f720	add	x29, sp, #0x10
000000000009f724	mov	x19, x0
000000000009f728	bl	__ZN27MDLSketchObjectIDTranslator13GetTranslatorEv
000000000009f72c	adrp	x20, 2378 ; 0x9e9000
000000000009f730	add	x20, x20, #0x828
000000000009f734	mov	x0, x20
000000000009f738	mov	x1, x19
000000000009f73c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE11MDLSketchIDEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE4findIS7_EENS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
000000000009f740	add	x8, x20, #0x8
000000000009f744	cmp	x0, x8
000000000009f748	b.eq	0x9f754
000000000009f74c	ldr	w0, [x0, #0x38]
000000000009f750	b	0x9f758
000000000009f754	mov	w0, #0x0
000000000009f758	ldp	x29, x30, [sp, #0x10]
000000000009f75c	ldp	x20, x19, [sp], #0x20
000000000009f760	ret
```

### `MDLSketchObjectIDTranslator::~MDLSketchObjectIDTranslator()`

- **符号原名**：`__ZN27MDLSketchObjectIDTranslatorD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000009f6e0	stp	x20, x19, [sp, #-0x20]!
000000000009f6e4	stp	x29, x30, [sp, #0x10]
000000000009f6e8	add	x29, sp, #0x10
000000000009f6ec	mov	x19, x0
000000000009f6f0	add	x0, x0, #0x18
000000000009f6f4	ldr	x1, [x19, #0x20]
000000000009f6f8	bl	__ZNSt3__16__treeINS_12__value_typeI11MDLSketchIDNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000009f6fc	ldr	x1, [x19, #0x8]
000000000009f700	mov	x0, x19
000000000009f704	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE11MDLSketchIDEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000009f708	mov	x0, x19
000000000009f70c	ldp	x29, x30, [sp, #0x10]
000000000009f710	ldp	x20, x19, [sp], #0x20
000000000009f714	ret
```

