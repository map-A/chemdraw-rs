# 类反汇编规范：`UndoChangeChemicalPropertyTypes`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoChangeChemicalPropertyTypes::UndoChangeChemicalPropertyTypes(Page*, CDObjectSet<CDObject> const&, std::__1::set<CDXChemicalPropertyType, std::__1::less<CDXChemicalPropertyType>, std::__1::allocator<CDXChemicalPropertyType>> const&, bool)` | 57 | Complex |
| `UndoChangeChemicalPropertyTypes::UndoChangeChemicalPropertyTypes(Page*, CDObjectSet<CDObject> const&, std::__1::set<CDXChemicalPropertyType, std::__1::less<CDXChemicalPropertyType>, std::__1::allocator<CDXChemicalPropertyType>> const&, bool)` | 1 | Trivial/Inline |
| `UndoChangeChemicalPropertyTypes::Perform()` | 70 | Complex |
| `UndoChangeChemicalPropertyTypes::~UndoChangeChemicalPropertyTypes()` | 16 | Medium |
| `UndoChangeChemicalPropertyTypes::~UndoChangeChemicalPropertyTypes()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoChangeChemicalPropertyTypes::Perform()`

- **符号原名**：`__ZN31UndoChangeChemicalPropertyTypes7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
00000000001e6ed0	sub	sp, sp, #0x70
00000000001e6ed4	stp	x24, x23, [sp, #0x30]
00000000001e6ed8	stp	x22, x21, [sp, #0x40]
00000000001e6edc	stp	x20, x19, [sp, #0x50]
00000000001e6ee0	stp	x29, x30, [sp, #0x60]
00000000001e6ee4	add	x29, sp, #0x60
00000000001e6ee8	ldr	x8, [x0, #0x38]
00000000001e6eec	cbz	x8, 0x1e6fa0
00000000001e6ef0	mov	x19, x0
00000000001e6ef4	ldr	x8, [x0, #0x18]
00000000001e6ef8	stp	xzr, xzr, [sp, #0x20]
00000000001e6efc	str	xzr, [sp, #0x18]
00000000001e6f00	ldr	x1, [x8, #0x1690]
00000000001e6f04	ldr	x2, [x8, #0x1698]
00000000001e6f08	sub	x8, x2, x1
00000000001e6f0c	asr	x3, x8, #3
00000000001e6f10	add	x0, sp, #0x18
00000000001e6f14	bl	__ZNSt3__16vectorIP18CDChemicalPropertyNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000001e6f18	ldp	x20, x24, [sp, #0x18]
00000000001e6f1c	cmp	x20, x24
00000000001e6f20	b.eq	0x1e6f90
00000000001e6f24	add	x21, x19, #0x28
00000000001e6f28	add	x22, x19, #0x40
00000000001e6f2c	ldr	x23, [x20]
00000000001e6f30	mov	x0, sp
00000000001e6f34	mov	x1, x21
00000000001e6f38	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001e6f3c	add	x1, x23, #0x10
00000000001e6f40	mov	x0, sp
00000000001e6f44	bl	0x573670 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE12IntersectionERKS1_
00000000001e6f48	ldr	x8, [sp, #0x10]
00000000001e6f4c	cbz	x8, 0x1e6f74
00000000001e6f50	ldrb	w8, [x19, #0x20]
00000000001e6f54	cbz	w8, 0x1e6f68
00000000001e6f58	mov	x0, x23
00000000001e6f5c	mov	x1, x22
00000000001e6f60	bl	__ZN18CDChemicalProperty19RemovePropertyTypesERKNSt3__13setI23CDXChemicalPropertyTypeNS0_4lessIS2_EENS0_9allocatorIS2_EEEE
00000000001e6f64	b	0x1e6f74
00000000001e6f68	mov	x0, x23
00000000001e6f6c	mov	x1, x22
00000000001e6f70	bl	__ZN18CDChemicalProperty16AddPropertyTypesERKNSt3__13setI23CDXChemicalPropertyTypeNS0_4lessIS2_EENS0_9allocatorIS2_EEEE
00000000001e6f74	ldr	x1, [sp, #0x8]
00000000001e6f78	mov	x0, sp
00000000001e6f7c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e6f80	add	x20, x20, #0x8
00000000001e6f84	cmp	x20, x24
00000000001e6f88	b.ne	0x1e6f2c
00000000001e6f8c	ldr	x20, [sp, #0x18]
00000000001e6f90	cbz	x20, 0x1e6fa0
00000000001e6f94	str	x20, [sp, #0x20]
00000000001e6f98	mov	x0, x20
00000000001e6f9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e6fa0	ldp	x29, x30, [sp, #0x60]
00000000001e6fa4	ldp	x20, x19, [sp, #0x50]
00000000001e6fa8	ldp	x22, x21, [sp, #0x40]
00000000001e6fac	ldp	x24, x23, [sp, #0x30]
00000000001e6fb0	add	sp, sp, #0x70
00000000001e6fb4	ret
00000000001e6fb8	mov	x19, x0
00000000001e6fbc	b	0x1e6fd0
00000000001e6fc0	mov	x19, x0
00000000001e6fc4	ldr	x1, [sp, #0x8]
00000000001e6fc8	mov	x0, sp
00000000001e6fcc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e6fd0	ldr	x0, [sp, #0x18]
00000000001e6fd4	cbz	x0, 0x1e6fe0
00000000001e6fd8	str	x0, [sp, #0x20]
00000000001e6fdc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e6fe0	mov	x0, x19
00000000001e6fe4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoChangeChemicalPropertyTypes::UndoChangeChemicalPropertyTypes(Page*, CDObjectSet<CDObject> const&, std::__1::set<CDXChemicalPropertyType, std::__1::less<CDXChemicalPropertyType>, std::__1::allocator<CDXChemicalPropertyType>> const&, bool)`

- **符号原名**：`__ZN31UndoChangeChemicalPropertyTypesC2EP4PageRK11CDObjectSetI8CDObjectERKNSt3__13setI23CDXChemicalPropertyTypeNS7_4lessIS9_EENS7_9allocatorIS9_EEEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
00000000001e6de8	stp	x24, x23, [sp, #-0x40]!
00000000001e6dec	stp	x22, x21, [sp, #0x10]
00000000001e6df0	stp	x20, x19, [sp, #0x20]
00000000001e6df4	stp	x29, x30, [sp, #0x30]
00000000001e6df8	add	x29, sp, #0x30
00000000001e6dfc	mov	x21, x4
00000000001e6e00	mov	x23, x3
00000000001e6e04	mov	x20, x2
00000000001e6e08	mov	x22, x1
00000000001e6e0c	mov	x19, x0
00000000001e6e10	ldr	x1, [x1, #0x8]
00000000001e6e14	mov	w2, #0x110
00000000001e6e18	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001e6e1c	adrp	x8, 1196 ; 0x692000
00000000001e6e20	add	x8, x8, #0x8e0
00000000001e6e24	str	x8, [x0]
00000000001e6e28	str	x22, [x0, #0x18]
00000000001e6e2c	strb	w21, [x0, #0x20]
00000000001e6e30	mov	x8, x0
00000000001e6e34	str	xzr, [x8, #0x30]!
00000000001e6e38	mov	x21, x0
00000000001e6e3c	str	x8, [x21, #0x28]!
00000000001e6e40	mov	x8, x0
00000000001e6e44	str	xzr, [x8, #0x48]!
00000000001e6e48	str	xzr, [x0, #0x38]
00000000001e6e4c	mov	x22, x0
00000000001e6e50	str	x8, [x22, #0x40]!
00000000001e6e54	str	xzr, [x0, #0x50]
00000000001e6e58	cmp	x22, x23
00000000001e6e5c	b.eq	0x1e6e70
00000000001e6e60	ldr	x1, [x23], #0x8
00000000001e6e64	mov	x0, x22
00000000001e6e68	mov	x2, x23
00000000001e6e6c	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE14__assign_multiINS_21__tree_const_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEEEvT_SE_
00000000001e6e70	cmp	x21, x20
00000000001e6e74	b.eq	0x1e6e88
00000000001e6e78	ldr	x1, [x20], #0x8
00000000001e6e7c	mov	x0, x21
00000000001e6e80	mov	x2, x20
00000000001e6e84	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000001e6e88	mov	x0, x19
00000000001e6e8c	ldp	x29, x30, [sp, #0x30]
00000000001e6e90	ldp	x20, x19, [sp, #0x20]
00000000001e6e94	ldp	x22, x21, [sp, #0x10]
00000000001e6e98	ldp	x24, x23, [sp], #0x40
00000000001e6e9c	ret
00000000001e6ea0	mov	x20, x0
00000000001e6ea4	ldr	x1, [x19, #0x48]
00000000001e6ea8	mov	x0, x22
00000000001e6eac	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000001e6eb0	ldr	x1, [x19, #0x30]
00000000001e6eb4	mov	x0, x21
00000000001e6eb8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e6ebc	mov	x0, x19
00000000001e6ec0	bl	__ZN11UndoCommandD2Ev
00000000001e6ec4	mov	x0, x20
00000000001e6ec8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoChangeChemicalPropertyTypes::~UndoChangeChemicalPropertyTypes()`

- **符号原名**：`__ZN31UndoChangeChemicalPropertyTypesD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000001ea678	stp	x20, x19, [sp, #-0x20]!
00000000001ea67c	stp	x29, x30, [sp, #0x10]
00000000001ea680	add	x29, sp, #0x10
00000000001ea684	mov	x19, x0
00000000001ea688	adrp	x8, 1192 ; 0x692000
00000000001ea68c	add	x8, x8, #0x8e0
00000000001ea690	str	x8, [x0], #0x40
00000000001ea694	ldr	x1, [x19, #0x48]
00000000001ea698	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000001ea69c	add	x0, x19, #0x28
00000000001ea6a0	ldr	x1, [x19, #0x30]
00000000001ea6a4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001ea6a8	mov	x0, x19
00000000001ea6ac	bl	__ZN11UndoCommandD2Ev
00000000001ea6b0	ldp	x29, x30, [sp, #0x10]
00000000001ea6b4	ldp	x20, x19, [sp], #0x20
00000000001ea6b8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoChangeChemicalPropertyTypes::~UndoChangeChemicalPropertyTypes()`

- **符号原名**：`__ZN31UndoChangeChemicalPropertyTypesD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000001ea638	stp	x20, x19, [sp, #-0x20]!
00000000001ea63c	stp	x29, x30, [sp, #0x10]
00000000001ea640	add	x29, sp, #0x10
00000000001ea644	mov	x19, x0
00000000001ea648	adrp	x8, 1192 ; 0x692000
00000000001ea64c	add	x8, x8, #0x8e0
00000000001ea650	str	x8, [x0], #0x40
00000000001ea654	ldr	x1, [x19, #0x48]
00000000001ea658	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000001ea65c	add	x0, x19, #0x28
00000000001ea660	ldr	x1, [x19, #0x30]
00000000001ea664	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001ea668	mov	x0, x19
00000000001ea66c	ldp	x29, x30, [sp, #0x10]
00000000001ea670	ldp	x20, x19, [sp], #0x20
00000000001ea674	b	__ZN11UndoCommandD2Ev
```

