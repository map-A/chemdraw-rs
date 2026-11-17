# 类反汇编规范：`UndoCreateChemicalProperty`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoCreateChemicalProperty::UndoCreateChemicalProperty(Page*, CDObjectSet<CDObject> const&)` | 38 | Complex |
| `UndoCreateChemicalProperty::UndoCreateChemicalProperty(Page*, CDObjectSet<CDObject> const&)` | 1 | Trivial/Inline |
| `UndoCreateChemicalProperty::UndoCreateChemicalProperty(Page*, CDChemicalProperty*)` | 19 | Medium |
| `UndoCreateChemicalProperty::UndoCreateChemicalProperty(Page*, CDChemicalProperty*)` | 19 | Medium |
| `UndoCreateChemicalProperty::Perform()` | 72 | Complex |
| `UndoCreateChemicalProperty::~UndoCreateChemicalProperty()` | 13 | Medium |
| `UndoCreateChemicalProperty::~UndoCreateChemicalProperty()` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoCreateChemicalProperty::Perform()`

- **符号原名**：`__ZN26UndoCreateChemicalProperty7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
00000000001e73dc	sub	sp, sp, #0x60
00000000001e73e0	stp	x22, x21, [sp, #0x30]
00000000001e73e4	stp	x20, x19, [sp, #0x40]
00000000001e73e8	stp	x29, x30, [sp, #0x50]
00000000001e73ec	add	x29, sp, #0x50
00000000001e73f0	mov	x20, x0
00000000001e73f4	ldr	x0, [x0, #0x20]
00000000001e73f8	cbz	x0, 0x1e7404
00000000001e73fc	ldrb	w8, [x0, #0xa1]
00000000001e7400	cbz	w8, 0x1e74b8
00000000001e7404	ldr	x8, [x20, #0x38]
00000000001e7408	cbz	x8, 0x1e74a4
00000000001e740c	ldr	x0, [x20, #0x18]
00000000001e7410	mov	w1, #0x0
00000000001e7414	bl	__ZN4Page26ProcessAllChangedChemistryEb
00000000001e7418	ldr	x8, [x20, #0x18]
00000000001e741c	stp	xzr, xzr, [sp, #0x20]
00000000001e7420	str	xzr, [sp, #0x18]
00000000001e7424	ldr	x1, [x8, #0x1690]
00000000001e7428	ldr	x2, [x8, #0x1698]
00000000001e742c	sub	x8, x2, x1
00000000001e7430	asr	x3, x8, #3
00000000001e7434	add	x0, sp, #0x18
00000000001e7438	bl	__ZNSt3__16vectorIP18CDChemicalPropertyNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000001e743c	ldp	x19, x22, [sp, #0x18]
00000000001e7440	cmp	x19, x22
00000000001e7444	b.eq	0x1e7494
00000000001e7448	add	x20, x20, #0x28
00000000001e744c	ldr	x21, [x19]
00000000001e7450	mov	x0, sp
00000000001e7454	mov	x1, x20
00000000001e7458	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001e745c	add	x1, x21, #0x10
00000000001e7460	mov	x0, sp
00000000001e7464	bl	0x573670 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE12IntersectionERKS1_
00000000001e7468	ldr	x8, [sp, #0x10]
00000000001e746c	cbz	x8, 0x1e7478
00000000001e7470	mov	x0, x21
00000000001e7474	bl	__ZN18CDChemicalProperty6DeleteEv
00000000001e7478	ldr	x1, [sp, #0x8]
00000000001e747c	mov	x0, sp
00000000001e7480	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e7484	add	x19, x19, #0x8
00000000001e7488	cmp	x19, x22
00000000001e748c	b.ne	0x1e744c
00000000001e7490	ldr	x19, [sp, #0x18]
00000000001e7494	cbz	x19, 0x1e74a4
00000000001e7498	str	x19, [sp, #0x20]
00000000001e749c	mov	x0, x19
00000000001e74a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e74a4	ldp	x29, x30, [sp, #0x50]
00000000001e74a8	ldp	x20, x19, [sp, #0x40]
00000000001e74ac	ldp	x22, x21, [sp, #0x30]
00000000001e74b0	add	sp, sp, #0x60
00000000001e74b4	ret
00000000001e74b8	ldp	x29, x30, [sp, #0x50]
00000000001e74bc	ldp	x20, x19, [sp, #0x40]
00000000001e74c0	ldp	x22, x21, [sp, #0x30]
00000000001e74c4	add	sp, sp, #0x60
00000000001e74c8	b	__ZN18CDChemicalProperty6DeleteEv
00000000001e74cc	mov	x19, x0
00000000001e74d0	b	0x1e74e4
00000000001e74d4	mov	x19, x0
00000000001e74d8	ldr	x1, [sp, #0x8]
00000000001e74dc	mov	x0, sp
00000000001e74e0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e74e4	ldr	x0, [sp, #0x18]
00000000001e74e8	cbz	x0, 0x1e74f4
00000000001e74ec	str	x0, [sp, #0x20]
00000000001e74f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e74f4	mov	x0, x19
00000000001e74f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoCreateChemicalProperty::UndoCreateChemicalProperty(Page*, CDObjectSet<CDObject> const&)`

- **符号原名**：`__ZN26UndoCreateChemicalPropertyC2EP4PageRK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000001e72a8	stp	x22, x21, [sp, #-0x30]!
00000000001e72ac	stp	x20, x19, [sp, #0x10]
00000000001e72b0	stp	x29, x30, [sp, #0x20]
00000000001e72b4	add	x29, sp, #0x20
00000000001e72b8	mov	x20, x2
00000000001e72bc	mov	x21, x1
00000000001e72c0	mov	x19, x0
00000000001e72c4	ldr	x1, [x1, #0x8]
00000000001e72c8	mov	w2, #0x110
00000000001e72cc	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001e72d0	adrp	x8, 1195 ; 0x692000
00000000001e72d4	add	x8, x8, #0x910
00000000001e72d8	str	x8, [x0]
00000000001e72dc	mov	x8, x0
00000000001e72e0	str	xzr, [x8, #0x30]!
00000000001e72e4	stp	x21, xzr, [x0, #0x18]
00000000001e72e8	mov	x21, x0
00000000001e72ec	str	x8, [x21, #0x28]!
00000000001e72f0	str	xzr, [x0, #0x38]
00000000001e72f4	cmp	x21, x20
00000000001e72f8	b.eq	0x1e730c
00000000001e72fc	ldr	x1, [x20], #0x8
00000000001e7300	mov	x0, x21
00000000001e7304	mov	x2, x20
00000000001e7308	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000001e730c	mov	x0, x19
00000000001e7310	ldp	x29, x30, [sp, #0x20]
00000000001e7314	ldp	x20, x19, [sp, #0x10]
00000000001e7318	ldp	x22, x21, [sp], #0x30
00000000001e731c	ret
00000000001e7320	mov	x20, x0
00000000001e7324	ldr	x1, [x19, #0x30]
00000000001e7328	mov	x0, x21
00000000001e732c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e7330	mov	x0, x19
00000000001e7334	bl	__ZN11UndoCommandD2Ev
00000000001e7338	mov	x0, x20
00000000001e733c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoCreateChemicalProperty::UndoCreateChemicalProperty(Page*, CDChemicalProperty*)`

- **符号原名**：`__ZN26UndoCreateChemicalPropertyC2EP4PageP18CDChemicalProperty`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000001e7344	stp	x20, x19, [sp, #-0x20]!
00000000001e7348	stp	x29, x30, [sp, #0x10]
00000000001e734c	add	x29, sp, #0x10
00000000001e7350	mov	x19, x2
00000000001e7354	mov	x20, x1
00000000001e7358	ldr	x1, [x1, #0x8]
00000000001e735c	mov	w2, #0x110
00000000001e7360	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001e7364	adrp	x8, 1195 ; 0x692000
00000000001e7368	add	x8, x8, #0x910
00000000001e736c	str	x8, [x0]
00000000001e7370	stp	x20, x19, [x0, #0x18]
00000000001e7374	str	xzr, [x0, #0x38]
00000000001e7378	mov	x8, x0
00000000001e737c	str	xzr, [x8, #0x30]!
00000000001e7380	str	x8, [x0, #0x28]
00000000001e7384	ldp	x29, x30, [sp, #0x10]
00000000001e7388	ldp	x20, x19, [sp], #0x20
00000000001e738c	ret
```

### `UndoCreateChemicalProperty::UndoCreateChemicalProperty(Page*, CDChemicalProperty*)`

- **符号原名**：`__ZN26UndoCreateChemicalPropertyC1EP4PageP18CDChemicalProperty`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000001e7390	stp	x20, x19, [sp, #-0x20]!
00000000001e7394	stp	x29, x30, [sp, #0x10]
00000000001e7398	add	x29, sp, #0x10
00000000001e739c	mov	x19, x2
00000000001e73a0	mov	x20, x1
00000000001e73a4	ldr	x1, [x1, #0x8]
00000000001e73a8	mov	w2, #0x110
00000000001e73ac	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001e73b0	adrp	x8, 1195 ; 0x692000
00000000001e73b4	add	x8, x8, #0x910
00000000001e73b8	str	x8, [x0]
00000000001e73bc	stp	x20, x19, [x0, #0x18]
00000000001e73c0	str	xzr, [x0, #0x38]
00000000001e73c4	mov	x8, x0
00000000001e73c8	str	xzr, [x8, #0x30]!
00000000001e73cc	str	x8, [x0, #0x28]
00000000001e73d0	ldp	x29, x30, [sp, #0x10]
00000000001e73d4	ldp	x20, x19, [sp], #0x20
00000000001e73d8	ret
```

### `UndoCreateChemicalProperty::~UndoCreateChemicalProperty()`

- **符号原名**：`__ZN26UndoCreateChemicalPropertyD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000001ea6f0	stp	x20, x19, [sp, #-0x20]!
00000000001ea6f4	stp	x29, x30, [sp, #0x10]
00000000001ea6f8	add	x29, sp, #0x10
00000000001ea6fc	mov	x19, x0
00000000001ea700	adrp	x8, 1192 ; 0x692000
00000000001ea704	add	x8, x8, #0x910
00000000001ea708	str	x8, [x0], #0x28
00000000001ea70c	ldr	x1, [x19, #0x30]
00000000001ea710	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001ea714	mov	x0, x19
00000000001ea718	bl	__ZN11UndoCommandD2Ev
00000000001ea71c	ldp	x29, x30, [sp, #0x10]
00000000001ea720	ldp	x20, x19, [sp], #0x20
00000000001ea724	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoCreateChemicalProperty::~UndoCreateChemicalProperty()`

- **符号原名**：`__ZN26UndoCreateChemicalPropertyD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000001ea6bc	stp	x20, x19, [sp, #-0x20]!
00000000001ea6c0	stp	x29, x30, [sp, #0x10]
00000000001ea6c4	add	x29, sp, #0x10
00000000001ea6c8	mov	x19, x0
00000000001ea6cc	adrp	x8, 1192 ; 0x692000
00000000001ea6d0	add	x8, x8, #0x910
00000000001ea6d4	str	x8, [x0], #0x28
00000000001ea6d8	ldr	x1, [x19, #0x30]
00000000001ea6dc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001ea6e0	mov	x0, x19
00000000001ea6e4	ldp	x29, x30, [sp, #0x10]
00000000001ea6e8	ldp	x20, x19, [sp], #0x20
00000000001ea6ec	b	__ZN11UndoCommandD2Ev
```

