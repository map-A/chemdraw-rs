# 类反汇编规范：`UndoDeleteChemicalProperty`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDeleteChemicalProperty::UndoDeleteChemicalProperty(Page*, CDChemicalProperty*)` | 15 | Medium |
| `UndoDeleteChemicalProperty::UndoDeleteChemicalProperty(Page*, CDChemicalProperty*)` | 15 | Medium |
| `UndoDeleteChemicalProperty::Perform()` | 78 | Complex |
| `UndoDeleteChemicalProperty::~UndoDeleteChemicalProperty()` | 16 | Medium |
| `UndoDeleteChemicalProperty::~UndoDeleteChemicalProperty()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDeleteChemicalProperty::Perform()`

- **符号原名**：`__ZN26UndoDeleteChemicalProperty7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：78 行

```asm
00000000001e7574	sub	sp, sp, #0x60
00000000001e7578	stp	x24, x23, [sp, #0x20]
00000000001e757c	stp	x22, x21, [sp, #0x30]
00000000001e7580	stp	x20, x19, [sp, #0x40]
00000000001e7584	stp	x29, x30, [sp, #0x50]
00000000001e7588	add	x29, sp, #0x50
00000000001e758c	mov	x19, x0
00000000001e7590	ldr	x1, [x0, #0x20]
00000000001e7594	strb	wzr, [x1, #0xa1]
00000000001e7598	ldr	x0, [x0, #0x18]
00000000001e759c	bl	__ZN4Page11AddPropertyEP18CDChemicalProperty
00000000001e75a0	ldr	x8, [x19, #0x20]
00000000001e75a4	ldr	x0, [x8, #0xe0]
00000000001e75a8	ldr	x8, [x0]
00000000001e75ac	ldr	x8, [x8, #0xb0]
00000000001e75b0	blr	x8
00000000001e75b4	ldr	x1, [x19, #0x20]
00000000001e75b8	ldr	x0, [x1, #0xe0]
00000000001e75bc	bl	__ZN8CDObject16RegisterPropertyEP18CDChemicalProperty
00000000001e75c0	ldr	x22, [x19, #0x18]
00000000001e75c4	ldr	x20, [x22, #0x8]
00000000001e75c8	mov	w0, #0x40
00000000001e75cc	bl	0x5759bc ; symbol stub for: __Znwm
00000000001e75d0	mov	x21, x0
00000000001e75d4	ldr	x23, [x19, #0x20]
00000000001e75d8	ldr	x1, [x22, #0x8]
00000000001e75dc	mov	w2, #0x110
00000000001e75e0	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001e75e4	adrp	x8, 1195 ; 0x692000
00000000001e75e8	add	x8, x8, #0x910
00000000001e75ec	str	x8, [x21]
00000000001e75f0	stp	x22, x23, [x21, #0x18]
00000000001e75f4	str	xzr, [x21, #0x38]
00000000001e75f8	mov	x8, x21
00000000001e75fc	str	xzr, [x8, #0x30]!
00000000001e7600	str	x8, [x21, #0x28]
00000000001e7604	mov	x0, x20
00000000001e7608	mov	x1, x21
00000000001e760c	mov	w2, #0x1
00000000001e7610	bl	__ZN12DocumentBase12UndoByObjectEP11UndoCommandb
00000000001e7614	ldr	x8, [x19, #0x20]
00000000001e7618	add	x1, x8, #0x10
00000000001e761c	add	x0, sp, #0x8
00000000001e7620	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001e7624	ldr	x20, [x19, #0x18]
00000000001e7628	add	x0, x20, #0x518
00000000001e762c	ldr	x8, [x20, #0x518]
00000000001e7630	ldr	x8, [x8, #0xf8]
00000000001e7634	blr	x8
00000000001e7638	ldr	x1, [x20, #0x570]
00000000001e763c	add	x0, sp, #0x8
00000000001e7640	bl	0x573664 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE12IntersectionEPKS1_
00000000001e7644	ldr	x8, [sp, #0x18]
00000000001e7648	cbz	x8, 0x1e765c
00000000001e764c	ldr	x8, [x19, #0x18]
00000000001e7650	add	x0, x8, #0xd98
00000000001e7654	add	x1, sp, #0x8
00000000001e7658	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
00000000001e765c	str	xzr, [x19, #0x20]
00000000001e7660	ldr	x1, [sp, #0x10]
00000000001e7664	add	x0, sp, #0x8
00000000001e7668	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e766c	ldp	x29, x30, [sp, #0x50]
00000000001e7670	ldp	x20, x19, [sp, #0x40]
00000000001e7674	ldp	x22, x21, [sp, #0x30]
00000000001e7678	ldp	x24, x23, [sp, #0x20]
00000000001e767c	add	sp, sp, #0x60
00000000001e7680	ret
00000000001e7684	mov	x19, x0
00000000001e7688	mov	x0, x21
00000000001e768c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e7690	b	0x1e76a4
00000000001e7694	mov	x19, x0
00000000001e7698	ldr	x1, [sp, #0x10]
00000000001e769c	add	x0, sp, #0x8
00000000001e76a0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001e76a4	mov	x0, x19
00000000001e76a8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeleteChemicalProperty::~UndoDeleteChemicalProperty()`

- **符号原名**：`__ZN26UndoDeleteChemicalPropertyD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000001ea5c4	stp	x20, x19, [sp, #-0x20]!
00000000001ea5c8	stp	x29, x30, [sp, #0x10]
00000000001ea5cc	add	x29, sp, #0x10
00000000001ea5d0	mov	x19, x0
00000000001ea5d4	adrp	x8, 1192 ; 0x692000
00000000001ea5d8	add	x8, x8, #0x940
00000000001ea5dc	str	x8, [x0]
00000000001ea5e0	ldr	x0, [x0, #0x20]
00000000001ea5e4	cbz	x0, 0x1ea5f4
00000000001ea5e8	ldr	x8, [x0]
00000000001ea5ec	ldr	x8, [x8, #0x8]
00000000001ea5f0	blr	x8
00000000001ea5f4	mov	x0, x19
00000000001ea5f8	bl	__ZN11UndoCommandD2Ev
00000000001ea5fc	ldp	x29, x30, [sp, #0x10]
00000000001ea600	ldp	x20, x19, [sp], #0x20
00000000001ea604	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoDeleteChemicalProperty::~UndoDeleteChemicalProperty()`

- **符号原名**：`__ZN26UndoDeleteChemicalPropertyD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000001ea584	stp	x20, x19, [sp, #-0x20]!
00000000001ea588	stp	x29, x30, [sp, #0x10]
00000000001ea58c	add	x29, sp, #0x10
00000000001ea590	mov	x19, x0
00000000001ea594	adrp	x8, 1192 ; 0x692000
00000000001ea598	add	x8, x8, #0x940
00000000001ea59c	str	x8, [x0]
00000000001ea5a0	ldr	x0, [x0, #0x20]
00000000001ea5a4	cbz	x0, 0x1ea5b4
00000000001ea5a8	ldr	x8, [x0]
00000000001ea5ac	ldr	x8, [x8, #0x8]
00000000001ea5b0	blr	x8
00000000001ea5b4	mov	x0, x19
00000000001ea5b8	ldp	x29, x30, [sp, #0x10]
00000000001ea5bc	ldp	x20, x19, [sp], #0x20
00000000001ea5c0	b	__ZN11UndoCommandD2Ev
```

### `UndoDeleteChemicalProperty::UndoDeleteChemicalProperty(Page*, CDChemicalProperty*)`

- **符号原名**：`__ZN26UndoDeleteChemicalPropertyC2EP4PageP18CDChemicalProperty`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000001e74fc	stp	x20, x19, [sp, #-0x20]!
00000000001e7500	stp	x29, x30, [sp, #0x10]
00000000001e7504	add	x29, sp, #0x10
00000000001e7508	mov	x19, x2
00000000001e750c	mov	x20, x1
00000000001e7510	ldr	x1, [x1, #0x8]
00000000001e7514	mov	w2, #0xcf
00000000001e7518	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001e751c	adrp	x8, 1195 ; 0x692000
00000000001e7520	add	x8, x8, #0x940
00000000001e7524	str	x8, [x0]
00000000001e7528	stp	x20, x19, [x0, #0x18]
00000000001e752c	ldp	x29, x30, [sp, #0x10]
00000000001e7530	ldp	x20, x19, [sp], #0x20
00000000001e7534	ret
```

### `UndoDeleteChemicalProperty::UndoDeleteChemicalProperty(Page*, CDChemicalProperty*)`

- **符号原名**：`__ZN26UndoDeleteChemicalPropertyC1EP4PageP18CDChemicalProperty`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000001e7538	stp	x20, x19, [sp, #-0x20]!
00000000001e753c	stp	x29, x30, [sp, #0x10]
00000000001e7540	add	x29, sp, #0x10
00000000001e7544	mov	x19, x2
00000000001e7548	mov	x20, x1
00000000001e754c	ldr	x1, [x1, #0x8]
00000000001e7550	mov	w2, #0xcf
00000000001e7554	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001e7558	adrp	x8, 1195 ; 0x692000
00000000001e755c	add	x8, x8, #0x940
00000000001e7560	str	x8, [x0]
00000000001e7564	stp	x20, x19, [x0, #0x18]
00000000001e7568	ldp	x29, x30, [sp, #0x10]
00000000001e756c	ldp	x20, x19, [sp], #0x20
00000000001e7570	ret
```

