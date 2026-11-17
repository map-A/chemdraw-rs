# 类反汇编规范：`CdxStructureWithExplicitHydrogens`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdxStructureWithExplicitHydrogens::CdxStructureWithExplicitHydrogens(CdxMol const&)` | 54 | Complex |
| `CdxStructureWithExplicitHydrogens::CdxStructureWithExplicitHydrogens(CdxMol const&)` | 1 | Trivial/Inline |
| `CdxStructureWithExplicitHydrogens::~CdxStructureWithExplicitHydrogens()` | 14 | Medium |
| `CdxStructureWithExplicitHydrogens::~CdxStructureWithExplicitHydrogens()` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdxStructureWithExplicitHydrogens::CdxStructureWithExplicitHydrogens(CdxMol const&)`

- **符号原名**：`__ZN33CdxStructureWithExplicitHydrogensC2ERK6CdxMol`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
000000000022f4fc	stp	x20, x19, [sp, #-0x20]!
000000000022f500	stp	x29, x30, [sp, #0x10]
000000000022f504	add	x29, sp, #0x10
000000000022f508	mov	x19, x0
000000000022f50c	stp	x1, x1, [x0]
000000000022f510	str	xzr, [x0, #0x10]
000000000022f514	mov	x0, x1
000000000022f518	mov	w1, #0x1
000000000022f51c	mov	x2, #0x0
000000000022f520	mov	x3, #0x0
000000000022f524	bl	__ZN6CdxMol3MolEbPP5ccErrPNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
000000000022f528	adrp	x1, 1939 ; 0x9c2000
000000000022f52c	add	x1, x1, #0x98
000000000022f530	adrp	x2, 1958 ; 0x9d5000
000000000022f534	add	x2, x2, #0xc68
000000000022f538	mov	x3, #0x0
000000000022f53c	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000022f540	bl	__Z31ccStructureHasImplicitHydrogensRK10ccMolecule
000000000022f544	cbz	w0, 0x22f5b0
000000000022f548	mov	w0, #0x98
000000000022f54c	bl	0x889298 ; symbol stub for: __Znwm
000000000022f550	mov	x20, x0
000000000022f554	ldr	x0, [x19]
000000000022f558	mov	w1, #0x1
000000000022f55c	mov	x2, #0x0
000000000022f560	mov	x3, #0x0
000000000022f564	bl	__ZN6CdxMol3MolEbPP5ccErrPNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
000000000022f568	mov	x1, x0
000000000022f56c	mov	x0, x20
000000000022f570	mov	w2, #0x0
000000000022f574	bl	__ZN6CdxMolC1EPK20ccMoleculeOrReaction17TransferOwnership
000000000022f578	stp	x20, x20, [x19, #0x8]
000000000022f57c	mov	x0, x20
000000000022f580	mov	w1, #0x1
000000000022f584	mov	x2, #0x0
000000000022f588	mov	x3, #0x0
000000000022f58c	bl	__ZN6CdxMol3MolEbPP5ccErrPNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
000000000022f590	adrp	x1, 1939 ; 0x9c2000
000000000022f594	add	x1, x1, #0x98
000000000022f598	adrp	x2, 1958 ; 0x9d5000
000000000022f59c	add	x2, x2, #0xc68
000000000022f5a0	mov	x3, #0x0
000000000022f5a4	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000022f5a8	mov	x1, #0x0
000000000022f5ac	bl	__Z23ccMakeHydrogensExplicitR10ccMoleculePKNSt3__16vectorIiNS1_9allocatorIiEEEE
000000000022f5b0	mov	x0, x19
000000000022f5b4	ldp	x29, x30, [sp, #0x10]
000000000022f5b8	ldp	x20, x19, [sp], #0x20
000000000022f5bc	ret
000000000022f5c0	mov	x19, x0
000000000022f5c4	mov	x0, x20
000000000022f5c8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022f5cc	mov	x0, x19
000000000022f5d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxStructureWithExplicitHydrogens::~CdxStructureWithExplicitHydrogens()`

- **符号原名**：`__ZN33CdxStructureWithExplicitHydrogensD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000022f5d8	stp	x20, x19, [sp, #-0x20]!
000000000022f5dc	stp	x29, x30, [sp, #0x10]
000000000022f5e0	add	x29, sp, #0x10
000000000022f5e4	mov	x19, x0
000000000022f5e8	ldr	x0, [x0, #0x10]
000000000022f5ec	cbz	x0, 0x22f5fc
000000000022f5f0	ldr	x8, [x0]
000000000022f5f4	ldr	x8, [x8, #0x8]
000000000022f5f8	blr	x8
000000000022f5fc	str	xzr, [x19, #0x10]
000000000022f600	mov	x0, x19
000000000022f604	ldp	x29, x30, [sp, #0x10]
000000000022f608	ldp	x20, x19, [sp], #0x20
000000000022f60c	ret
```

### `CdxStructureWithExplicitHydrogens::~CdxStructureWithExplicitHydrogens()`

- **符号原名**：`__ZN33CdxStructureWithExplicitHydrogensD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000022f610	stp	x20, x19, [sp, #-0x20]!
000000000022f614	stp	x29, x30, [sp, #0x10]
000000000022f618	add	x29, sp, #0x10
000000000022f61c	mov	x19, x0
000000000022f620	ldr	x0, [x0, #0x10]
000000000022f624	cbz	x0, 0x22f634
000000000022f628	ldr	x8, [x0]
000000000022f62c	ldr	x8, [x8, #0x8]
000000000022f630	blr	x8
000000000022f634	str	xzr, [x19, #0x10]
000000000022f638	mov	x0, x19
000000000022f63c	ldp	x29, x30, [sp, #0x10]
000000000022f640	ldp	x20, x19, [sp], #0x20
000000000022f644	ret
```

