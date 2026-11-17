# 类反汇编规范：`MDLSketchObjectTypeTranslator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchObjectTypeTranslator::MDLSketchObjectTypeTranslator()` | 785 | Complex |
| `MDLSketchObjectTypeTranslator::MDLSketchObjectTypeTranslator()` | 1 | Trivial/Inline |
| `MDLSketchObjectTypeTranslator::GetTranslator()` | 36 | Complex |
| `MDLSketchObjectTypeTranslator::~MDLSketchObjectTypeTranslator()` | 14 | Medium |
| `MDLSketchObjectTypeTranslator::SketchObjType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 19 | Medium |
| `MDLSketchObjectTypeTranslator::SketchObjName(MDLSketchObjType const&)` | 45 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchObjectTypeTranslator::MDLSketchObjectTypeTranslator()`

- **符号原名**：`__ZN29MDLSketchObjectTypeTranslatorC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：785 行

```asm
000000000009f818	sub	sp, sp, #0x60
000000000009f81c	stp	x24, x23, [sp, #0x20]
000000000009f820	stp	x22, x21, [sp, #0x30]
000000000009f824	stp	x20, x19, [sp, #0x40]
000000000009f828	stp	x29, x30, [sp, #0x50]
000000000009f82c	add	x29, sp, #0x50
000000000009f830	mov	x19, x0
000000000009f834	mov	x22, x0
000000000009f838	str	xzr, [x22, #0x8]!
000000000009f83c	str	xzr, [x0, #0x10]
000000000009f840	str	x22, [x0]
000000000009f844	mov	x8, x0
000000000009f848	str	xzr, [x8, #0x20]!
000000000009f84c	mov	x20, x0
000000000009f850	str	x8, [x20, #0x18]!
000000000009f854	str	xzr, [x0, #0x28]
000000000009f858	adrp	x1, 2169 ; 0x918000
000000000009f85c	add	x1, x1, #0x2c2 ; literal pool for: "unknown"
000000000009f860	mov	x0, sp
000000000009f864	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009f868	str	wzr, [sp, #0x18]
000000000009f86c	mov	x1, sp
000000000009f870	mov	x2, sp
000000000009f874	mov	x0, x19
000000000009f878	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE16MDLSketchObjTypeEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009f87c	ldrsb	w8, [sp, #0x17]
000000000009f880	tbz	w8, #0x1f, 0x9f88c
000000000009f884	ldr	x0, [sp]
000000000009f888	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009f88c	adrp	x1, 2169 ; 0x918000
000000000009f890	add	x1, x1, #0x2ca ; literal pool for: "rect"
000000000009f894	mov	x0, sp
000000000009f898	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009f89c	mov	w8, #0x2
000000000009f8a0	str	w8, [sp, #0x18]
000000000009f8a4	mov	x1, sp
000000000009f8a8	mov	x2, sp
000000000009f8ac	mov	x0, x19
000000000009f8b0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE16MDLSketchObjTypeEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009f8b4	ldrsb	w8, [sp, #0x17]
000000000009f8b8	tbz	w8, #0x1f, 0x9f8c4
000000000009f8bc	ldr	x0, [sp]
000000000009f8c0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009f8c4	adrp	x1, 2169 ; 0x918000
000000000009f8c8	add	x1, x1, #0x2cf ; literal pool for: "rounded_rect"
000000000009f8cc	mov	x0, sp
000000000009f8d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009f8d4	mov	w8, #0x3
000000000009f8d8	str	w8, [sp, #0x18]
000000000009f8dc	mov	x1, sp
000000000009f8e0	mov	x2, sp
000000000009f8e4	mov	x0, x19
000000000009f8e8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE16MDLSketchObjTypeEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009f8ec	ldrsb	w8, [sp, #0x17]
000000000009f8f0	tbz	w8, #0x1f, 0x9f8fc
000000000009f8f4	ldr	x0, [sp]
000000000009f8f8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009f8fc	adrp	x1, 2169 ; 0x918000
000000000009f900	add	x1, x1, #0x2dc ; literal pool for: "line"
000000000009f904	mov	x0, sp
000000000009f908	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009f90c	mov	w8, #0x4
000000000009f910	str	w8, [sp, #0x18]
000000000009f914	mov	x1, sp
000000000009f918	mov	x2, sp
000000000009f91c	mov	x0, x19
000000000009f920	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE16MDLSketchObjTypeEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009f924	ldrsb	w8, [sp, #0x17]
000000000009f928	tbz	w8, #0x1f, 0x9f934
000000000009f92c	ldr	x0, [sp]
000000000009f930	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009f934	adrp	x1, 2169 ; 0x918000
000000000009f938	add	x1, x1, #0x2e1 ; literal pool for: "polygon"
000000000009f93c	mov	x0, sp
000000000009f940	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009f944	mov	w8, #0x5
000000000009f948	str	w8, [sp, #0x18]
000000000009f94c	mov	x1, sp
000000000009f950	mov	x2, sp
000000000009f954	mov	x0, x19
000000000009f958	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE16MDLSketchObjTypeEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009f95c	ldrsb	w8, [sp, #0x17]
000000000009f960	tbz	w8, #0x1f, 0x9f96c
000000000009f964	ldr	x0, [sp]
000000000009f968	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009f96c	adrp	x1, 2169 ; 0x918000
000000000009f970	add	x1, x1, #0x2e9 ; literal pool for: "ellipse"
000000000009f974	mov	x0, sp
000000000009f978	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009f97c	mov	w8, #0x6
000000000009f980	str	w8, [sp, #0x18]
000000000009f984	mov	x1, sp
000000000009f988	mov	x2, sp
000000000009f98c	mov	x0, x19
000000000009f990	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE16MDLSketchObjTypeEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009f994	ldrsb	w8, [sp, #0x17]
000000000009f998	tbz	w8, #0x1f, 0x9f9a4
000000000009f99c	ldr	x0, [sp]
000000000009f9a0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009f9a4	adrp	x1, 2169 ; 0x918000
000000000009f9a8	add	x1, x1, #0x2f1 ; literal pool for: "arc"
000000000009f9ac	mov	x0, sp
000000000009f9b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009f9b4	mov	w8, #0x7
000000000009f9b8	str	w8, [sp, #0x18]
000000000009f9bc	mov	x1, sp
000000000009f9c0	mov	x2, sp
000000000009f9c4	mov	x0, x19
000000000009f9c8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE16MDLSketchObjTypeEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009f9cc	ldrsb	w8, [sp, #0x17]
000000000009f9d0	tbz	w8, #0x1f, 0x9f9dc
000000000009f9d4	ldr	x0, [sp]
000000000009f9d8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009f9dc	adrp	x1, 2169 ; 0x918000
000000000009f9e0	add	x1, x1, #0x2f5 ; literal pool for: "spline"
000000000009f9e4	mov	x0, sp
000000000009f9e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009f9ec	mov	w8, #0x8
000000000009f9f0	str	w8, [sp, #0x18]
000000000009f9f4	mov	x1, sp
000000000009f9f8	mov	x2, sp
000000000009f9fc	mov	x0, x19
000000000009fa00	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE16MDLSketchObjTypeEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009fa04	ldrsb	w8, [sp, #0x17]
000000000009fa08	tbz	w8, #0x1f, 0x9fa14
000000000009fa0c	ldr	x0, [sp]
000000000009fa10	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009fa14	adrp	x1, 2169 ; 0x918000
000000000009fa18	add	x1, x1, #0x2fc ; literal pool for: "text"
000000000009fa1c	mov	x0, sp
000000000009fa20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009fa24	mov	w8, #0x9
000000000009fa28	str	w8, [sp, #0x18]
000000000009fa2c	mov	x1, sp
000000000009fa30	mov	x2, sp
000000000009fa34	mov	x0, x19
000000000009fa38	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE16MDLSketchObjTypeEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009fa3c	ldrsb	w8, [sp, #0x17]
000000000009fa40	tbz	w8, #0x1f, 0x9fa4c
000000000009fa44	ldr	x0, [sp]
000000000009fa48	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009fa4c	adrp	x1, 2169 ; 0x918000
000000000009fa50	add	x1, x1, #0x301 ; literal pool for: "subsketch"
000000000009fa54	mov	x0, sp
000000000009fa58	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009fa5c	mov	w8, #0xa
000000000009fa60	str	w8, [sp, #0x18]
000000000009fa64	mov	x1, sp
000000000009fa68	mov	x2, sp
000000000009fa6c	mov	x0, x19
000000000009fa70	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE16MDLSketchObjTypeEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009fa74	ldrsb	w8, [sp, #0x17]
000000000009fa78	tbz	w8, #0x1f, 0x9fa84
000000000009fa7c	ldr	x0, [sp]
000000000009fa80	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009fa84	adrp	x1, 2169 ; 0x918000
000000000009fa88	add	x1, x1, #0x30b ; literal pool for: "meta"
000000000009fa8c	mov	x0, sp
000000000009fa90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009fa94	mov	w8, #0xb
000000000009fa98	str	w8, [sp, #0x18]
000000000009fa9c	mov	x1, sp
000000000009faa0	mov	x2, sp
000000000009faa4	mov	x0, x19
000000000009faa8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE16MDLSketchObjTypeEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009faac	ldrsb	w8, [sp, #0x17]
000000000009fab0	tbz	w8, #0x1f, 0x9fabc
000000000009fab4	ldr	x0, [sp]
000000000009fab8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009fabc	adrp	x1, 2169 ; 0x918000
000000000009fac0	add	x1, x1, #0x310 ; literal pool for: "mol"
000000000009fac4	mov	x0, sp
000000000009fac8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009facc	mov	w8, #0xc
000000000009fad0	str	w8, [sp, #0x18]
000000000009fad4	mov	x1, sp
000000000009fad8	mov	x2, sp
000000000009fadc	mov	x0, x19
000000000009fae0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE16MDLSketchObjTypeEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009fae4	ldrsb	w8, [sp, #0x17]
000000000009fae8	tbz	w8, #0x1f, 0x9faf4
000000000009faec	ldr	x0, [sp]
000000000009faf0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009faf4	adrp	x1, 2169 ; 0x918000
000000000009faf8	add	x1, x1, #0x314 ; literal pool for: "rxnplus"
000000000009fafc	mov	x0, sp
000000000009fb00	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009fb04	mov	w8, #0xd
000000000009fb08	str	w8, [sp, #0x18]
000000000009fb0c	mov	x1, sp
000000000009fb10	mov	x2, sp
000000000009fb14	mov	x0, x19
000000000009fb18	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE16MDLSketchObjTypeEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009fb1c	ldrsb	w8, [sp, #0x17]
000000000009fb20	tbz	w8, #0x1f, 0x9fb2c
000000000009fb24	ldr	x0, [sp]
000000000009fb28	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009fb2c	adrp	x1, 2169 ; 0x918000
000000000009fb30	add	x1, x1, #0x31c ; literal pool for: "rxnarrow"
000000000009fb34	mov	x0, sp
000000000009fb38	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009fb3c	mov	w8, #0xe
000000000009fb40	str	w8, [sp, #0x18]
000000000009fb44	mov	x1, sp
000000000009fb48	mov	x2, sp
000000000009fb4c	mov	x0, x19
000000000009fb50	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE16MDLSketchObjTypeEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009fb54	ldrsb	w8, [sp, #0x17]
000000000009fb58	tbz	w8, #0x1f, 0x9fb64
000000000009fb5c	ldr	x0, [sp]
000000000009fb60	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009fb64	adrp	x1, 2169 ; 0x918000
000000000009fb68	add	x1, x1, #0x325 ; literal pool for: "ole"
000000000009fb6c	mov	x0, sp
000000000009fb70	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009fb74	mov	w8, #0xf
000000000009fb78	str	w8, [sp, #0x18]
000000000009fb7c	mov	x1, sp
000000000009fb80	mov	x2, sp
000000000009fb84	mov	x0, x19
000000000009fb88	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE16MDLSketchObjTypeEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009fb8c	ldrsb	w8, [sp, #0x17]
000000000009fb90	tbz	w8, #0x1f, 0x9fb9c
000000000009fb94	ldr	x0, [sp]
000000000009fb98	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009fb9c	adrp	x1, 2169 ; 0x918000
000000000009fba0	add	x1, x1, #0x329 ; literal pool for: "rgroupid"
000000000009fba4	mov	x0, sp
000000000009fba8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009fbac	mov	w8, #0x11
000000000009fbb0	str	w8, [sp, #0x18]
000000000009fbb4	mov	x1, sp
000000000009fbb8	mov	x2, sp
000000000009fbbc	mov	x0, x19
000000000009fbc0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE16MDLSketchObjTypeEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009fbc4	ldrsb	w8, [sp, #0x17]
000000000009fbc8	tbz	w8, #0x1f, 0x9fbd4
000000000009fbcc	ldr	x0, [sp]
000000000009fbd0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009fbd4	adrp	x1, 2169 ; 0x918000
000000000009fbd8	add	x1, x1, #0x332 ; literal pool for: "chiral"
000000000009fbdc	mov	x0, sp
000000000009fbe0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009fbe4	mov	w8, #0x13
000000000009fbe8	str	w8, [sp, #0x18]
000000000009fbec	mov	x1, sp
000000000009fbf0	mov	x2, sp
000000000009fbf4	mov	x0, x19
000000000009fbf8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE16MDLSketchObjTypeEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000009fbfc	ldrsb	w8, [sp, #0x17]
; ... (truncated 535 instructions)
```

### `MDLSketchObjectTypeTranslator::SketchObjName(MDLSketchObjType const&)`

- **符号原名**：`__ZN29MDLSketchObjectTypeTranslator13SketchObjNameERK16MDLSketchObjType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
00000000000a0574	stp	x20, x19, [sp, #-0x20]!
00000000000a0578	stp	x29, x30, [sp, #0x10]
00000000000a057c	add	x29, sp, #0x10
00000000000a0580	mov	x20, x0
00000000000a0584	mov	x19, x8
00000000000a0588	bl	__ZN29MDLSketchObjectTypeTranslator13GetTranslatorEv
00000000000a058c	adrp	x8, 2377 ; 0x9e9000
00000000000a0590	ldr	x10, [x8, #0x880]
00000000000a0594	cbz	x10, 0xa05d8
00000000000a0598	ldr	w9, [x20]
00000000000a059c	adrp	x11, 2377 ; 0x9e9000
00000000000a05a0	add	x11, x11, #0x880
00000000000a05a4	mov	x8, x11
00000000000a05a8	ldr	w12, [x10, #0x20]
00000000000a05ac	add	x13, x10, #0x8
00000000000a05b0	cmp	w12, w9
00000000000a05b4	csel	x12, x13, x10, lt
00000000000a05b8	csel	x8, x8, x10, lt
00000000000a05bc	ldr	x10, [x12]
00000000000a05c0	cbnz	x10, 0xa05a8
00000000000a05c4	cmp	x8, x11
00000000000a05c8	b.eq	0xa05d8
00000000000a05cc	ldr	w10, [x8, #0x20]
00000000000a05d0	cmp	w9, w10
00000000000a05d4	b.ge	0xa05f0
00000000000a05d8	adrp	x1, 2168 ; 0x918000
00000000000a05dc	add	x1, x1, #0x2c2 ; literal pool for: "unknown"
00000000000a05e0	mov	x0, x19
00000000000a05e4	ldp	x29, x30, [sp, #0x10]
00000000000a05e8	ldp	x20, x19, [sp], #0x20
00000000000a05ec	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000a05f0	ldrsb	w9, [x8, #0x3f]
00000000000a05f4	tbnz	w9, #0x1f, 0xa0614
00000000000a05f8	ldr	q0, [x8, #0x28]!
00000000000a05fc	ldr	x8, [x8, #0x10]
00000000000a0600	str	x8, [x19, #0x10]
00000000000a0604	str	q0, [x19]
00000000000a0608	ldp	x29, x30, [sp, #0x10]
00000000000a060c	ldp	x20, x19, [sp], #0x20
00000000000a0610	ret
00000000000a0614	ldp	x1, x2, [x8, #0x28]
00000000000a0618	mov	x0, x19
00000000000a061c	ldp	x29, x30, [sp, #0x10]
00000000000a0620	ldp	x20, x19, [sp], #0x20
00000000000a0624	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `MDLSketchObjectTypeTranslator::GetTranslator()`

- **符号原名**：`__ZN29MDLSketchObjectTypeTranslator13GetTranslatorEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000000a0460	stp	x20, x19, [sp, #-0x20]!
00000000000a0464	stp	x29, x30, [sp, #0x10]
00000000000a0468	add	x29, sp, #0x10
00000000000a046c	adrp	x8, 2377 ; 0x9e9000
00000000000a0470	add	x8, x8, #0x890
00000000000a0474	ldaprb	w8, [x8]
00000000000a0478	tbz	w8, #0x0, 0xa0490
00000000000a047c	adrp	x0, 2377 ; 0x9e9000
00000000000a0480	add	x0, x0, #0x860
00000000000a0484	ldp	x29, x30, [sp, #0x10]
00000000000a0488	ldp	x20, x19, [sp], #0x20
00000000000a048c	ret
00000000000a0490	adrp	x0, 2377 ; 0x9e9000
00000000000a0494	add	x0, x0, #0x890
00000000000a0498	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000000a049c	cbz	w0, 0xa047c
00000000000a04a0	adrp	x0, 2377 ; 0x9e9000
00000000000a04a4	add	x0, x0, #0x860
00000000000a04a8	bl	__ZN29MDLSketchObjectTypeTranslatorC2Ev
00000000000a04ac	adrp	x0, 0 ; 0xa0000
00000000000a04b0	add	x0, x0, #0x4f0
00000000000a04b4	adrp	x1, 2377 ; 0x9e9000
00000000000a04b8	add	x1, x1, #0x860
00000000000a04bc	adrp	x2, -160 ; 0x0
00000000000a04c0	add	x2, x2, #0x0
00000000000a04c4	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000000a04c8	adrp	x0, 2377 ; 0x9e9000
00000000000a04cc	add	x0, x0, #0x890
00000000000a04d0	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000000a04d4	b	0xa047c
00000000000a04d8	mov	x19, x0
00000000000a04dc	adrp	x0, 2377 ; 0x9e9000
00000000000a04e0	add	x0, x0, #0x890
00000000000a04e4	bl	0x889304 ; symbol stub for: ___cxa_guard_abort
00000000000a04e8	mov	x0, x19
00000000000a04ec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchObjectTypeTranslator::SketchObjType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN29MDLSketchObjectTypeTranslator13SketchObjTypeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000000a0528	stp	x20, x19, [sp, #-0x20]!
00000000000a052c	stp	x29, x30, [sp, #0x10]
00000000000a0530	add	x29, sp, #0x10
00000000000a0534	mov	x19, x0
00000000000a0538	bl	__ZN29MDLSketchObjectTypeTranslator13GetTranslatorEv
00000000000a053c	adrp	x20, 2377 ; 0x9e9000
00000000000a0540	add	x20, x20, #0x860
00000000000a0544	mov	x0, x20
00000000000a0548	mov	x1, x19
00000000000a054c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE16MDLSketchObjTypeEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE4findIS7_EENS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
00000000000a0550	add	x8, x20, #0x8
00000000000a0554	cmp	x0, x8
00000000000a0558	b.eq	0xa0564
00000000000a055c	ldr	w0, [x0, #0x38]
00000000000a0560	b	0xa0568
00000000000a0564	mov	w0, #0x0
00000000000a0568	ldp	x29, x30, [sp, #0x10]
00000000000a056c	ldp	x20, x19, [sp], #0x20
00000000000a0570	ret
```

### `MDLSketchObjectTypeTranslator::~MDLSketchObjectTypeTranslator()`

- **符号原名**：`__ZN29MDLSketchObjectTypeTranslatorD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000000a04f0	stp	x20, x19, [sp, #-0x20]!
00000000000a04f4	stp	x29, x30, [sp, #0x10]
00000000000a04f8	add	x29, sp, #0x10
00000000000a04fc	mov	x19, x0
00000000000a0500	add	x0, x0, #0x18
00000000000a0504	ldr	x1, [x19, #0x20]
00000000000a0508	bl	__ZNSt3__16__treeINS_12__value_typeI16MDLSketchObjTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000000a050c	ldr	x1, [x19, #0x8]
00000000000a0510	mov	x0, x19
00000000000a0514	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE16MDLSketchObjTypeEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000000a0518	mov	x0, x19
00000000000a051c	ldp	x29, x30, [sp, #0x10]
00000000000a0520	ldp	x20, x19, [sp], #0x20
00000000000a0524	ret
```

