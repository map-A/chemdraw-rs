# 类反汇编规范：`ccCoordinateSource_Geom_Mol`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccCoordinateSource_Geom_Mol::ccCoordinateSource_Geom_Mol(ccMolecule const&)` | 28 | Medium |
| `ccCoordinateSource_Geom_Mol::ccCoordinateSource_Geom_Mol(ccMolecule const&)` | 28 | Medium |
| `ccCoordinateSource_Geom_Mol::GetAtom(int) const` | 4 | Trivial/Inline |
| `ccCoordinateSource_Geom_Mol::~ccCoordinateSource_Geom_Mol()` | 1 | Trivial/Inline |
| `ccCoordinateSource_Geom_Mol::~ccCoordinateSource_Geom_Mol()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccCoordinateSource_Geom_Mol::ccCoordinateSource_Geom_Mol(ccMolecule const&)`

- **符号原名**：`__ZN27ccCoordinateSource_Geom_MolC2ERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
000000000038343c	stp	x22, x21, [sp, #-0x30]!
0000000000383440	stp	x20, x19, [sp, #0x10]
0000000000383444	stp	x29, x30, [sp, #0x20]
0000000000383448	add	x29, sp, #0x20
000000000038344c	mov	x19, x1
0000000000383450	mov	x20, x0
0000000000383454	adrp	x22, 1604 ; 0x9c7000
0000000000383458	add	x22, x22, #0x430
000000000038345c	str	x22, [x0]
0000000000383460	add	x21, x0, #0xd8
0000000000383464	ldr	x8, [x1]
0000000000383468	ldr	x8, [x8, #0x130]
000000000038346c	mov	x0, x1
0000000000383470	blr	x8
0000000000383474	mov	x2, x0
0000000000383478	mov	x0, x20
000000000038347c	mov	x1, x21
0000000000383480	bl	__ZN23ccCoordinateSource_GeomC2ERK18ccCoordinateSourcei
0000000000383484	str	x22, [x20]
0000000000383488	adrp	x8, 1604 ; 0x9c7000
000000000038348c	add	x8, x8, #0x370
0000000000383490	stp	x8, x19, [x20, #0xd8]
0000000000383494	strb	wzr, [x20, #0xe8]
0000000000383498	mov	x0, x20
000000000038349c	ldp	x29, x30, [sp, #0x20]
00000000003834a0	ldp	x20, x19, [sp, #0x10]
00000000003834a4	ldp	x22, x21, [sp], #0x30
00000000003834a8	ret
```

### `ccCoordinateSource_Geom_Mol::ccCoordinateSource_Geom_Mol(ccMolecule const&)`

- **符号原名**：`__ZN27ccCoordinateSource_Geom_MolC1ERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000003834ac	stp	x22, x21, [sp, #-0x30]!
00000000003834b0	stp	x20, x19, [sp, #0x10]
00000000003834b4	stp	x29, x30, [sp, #0x20]
00000000003834b8	add	x29, sp, #0x20
00000000003834bc	mov	x19, x1
00000000003834c0	mov	x20, x0
00000000003834c4	adrp	x22, 1604 ; 0x9c7000
00000000003834c8	add	x22, x22, #0x430
00000000003834cc	str	x22, [x0]
00000000003834d0	add	x21, x0, #0xd8
00000000003834d4	ldr	x8, [x1]
00000000003834d8	ldr	x8, [x8, #0x130]
00000000003834dc	mov	x0, x1
00000000003834e0	blr	x8
00000000003834e4	mov	x2, x0
00000000003834e8	mov	x0, x20
00000000003834ec	mov	x1, x21
00000000003834f0	bl	__ZN23ccCoordinateSource_GeomC2ERK18ccCoordinateSourcei
00000000003834f4	str	x22, [x20]
00000000003834f8	adrp	x8, 1604 ; 0x9c7000
00000000003834fc	add	x8, x8, #0x370
0000000000383500	stp	x8, x19, [x20, #0xd8]
0000000000383504	strb	wzr, [x20, #0xe8]
0000000000383508	mov	x0, x20
000000000038350c	ldp	x29, x30, [sp, #0x20]
0000000000383510	ldp	x20, x19, [sp, #0x10]
0000000000383514	ldp	x22, x21, [sp], #0x30
0000000000383518	ret
```

### `ccCoordinateSource_Geom_Mol::~ccCoordinateSource_Geom_Mol()`

- **符号原名**：`__ZN27ccCoordinateSource_Geom_MolD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000383608	stp	x29, x30, [sp, #-0x10]!
000000000038360c	mov	x29, sp
0000000000383610	bl	__ZN23ccCoordinateSource_GeomD2Ev
0000000000383614	ldp	x29, x30, [sp], #0x10
0000000000383618	b	0x889280 ; symbol stub for: __ZdlPv
```

