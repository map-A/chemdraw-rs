# 类反汇编规范：`ccCoordinateSource_Geom_Gen`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccCoordinateSource_Geom_Gen::ccCoordinateSource_Geom_Gen(ccMolecule const&, ccCoordinateSource const&)` | 24 | Medium |
| `ccCoordinateSource_Geom_Gen::ccCoordinateSource_Geom_Gen(ccMolecule const&, ccCoordinateSource const&)` | 24 | Medium |
| `ccCoordinateSource_Geom_Gen::GetAtom(int) const` | 4 | Trivial/Inline |
| `ccCoordinateSource_Geom_Gen::~ccCoordinateSource_Geom_Gen()` | 1 | Trivial/Inline |
| `ccCoordinateSource_Geom_Gen::~ccCoordinateSource_Geom_Gen()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccCoordinateSource_Geom_Gen::ccCoordinateSource_Geom_Gen(ccMolecule const&, ccCoordinateSource const&)`

- **符号原名**：`__ZN27ccCoordinateSource_Geom_GenC2ERK10ccMoleculeRK18ccCoordinateSource`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000038352c	stp	x22, x21, [sp, #-0x30]!
0000000000383530	stp	x20, x19, [sp, #0x10]
0000000000383534	stp	x29, x30, [sp, #0x20]
0000000000383538	add	x29, sp, #0x20
000000000038353c	mov	x19, x2
0000000000383540	mov	x20, x1
0000000000383544	mov	x21, x0
0000000000383548	ldr	x8, [x1]
000000000038354c	ldr	x8, [x8, #0x130]
0000000000383550	mov	x0, x1
0000000000383554	blr	x8
0000000000383558	mov	x2, x0
000000000038355c	mov	x0, x21
0000000000383560	mov	x1, x19
0000000000383564	bl	__ZN23ccCoordinateSource_GeomC2ERK18ccCoordinateSourcei
0000000000383568	adrp	x8, 1604 ; 0x9c7000
000000000038356c	add	x8, x8, #0x460
0000000000383570	str	x8, [x21]
0000000000383574	str	x20, [x21, #0xd8]
0000000000383578	mov	x0, x21
000000000038357c	ldp	x29, x30, [sp, #0x20]
0000000000383580	ldp	x20, x19, [sp, #0x10]
0000000000383584	ldp	x22, x21, [sp], #0x30
0000000000383588	ret
```

### `ccCoordinateSource_Geom_Gen::ccCoordinateSource_Geom_Gen(ccMolecule const&, ccCoordinateSource const&)`

- **符号原名**：`__ZN27ccCoordinateSource_Geom_GenC1ERK10ccMoleculeRK18ccCoordinateSource`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000038358c	stp	x22, x21, [sp, #-0x30]!
0000000000383590	stp	x20, x19, [sp, #0x10]
0000000000383594	stp	x29, x30, [sp, #0x20]
0000000000383598	add	x29, sp, #0x20
000000000038359c	mov	x19, x2
00000000003835a0	mov	x20, x1
00000000003835a4	mov	x21, x0
00000000003835a8	ldr	x8, [x1]
00000000003835ac	ldr	x8, [x8, #0x130]
00000000003835b0	mov	x0, x1
00000000003835b4	blr	x8
00000000003835b8	mov	x2, x0
00000000003835bc	mov	x0, x21
00000000003835c0	mov	x1, x19
00000000003835c4	bl	__ZN23ccCoordinateSource_GeomC2ERK18ccCoordinateSourcei
00000000003835c8	adrp	x8, 1604 ; 0x9c7000
00000000003835cc	add	x8, x8, #0x460
00000000003835d0	str	x8, [x21]
00000000003835d4	str	x20, [x21, #0xd8]
00000000003835d8	mov	x0, x21
00000000003835dc	ldp	x29, x30, [sp, #0x20]
00000000003835e0	ldp	x20, x19, [sp, #0x10]
00000000003835e4	ldp	x22, x21, [sp], #0x30
00000000003835e8	ret
```

### `ccCoordinateSource_Geom_Gen::~ccCoordinateSource_Geom_Gen()`

- **符号原名**：`__ZN27ccCoordinateSource_Geom_GenD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000383620	stp	x29, x30, [sp, #-0x10]!
0000000000383624	mov	x29, sp
0000000000383628	bl	__ZN23ccCoordinateSource_GeomD2Ev
000000000038362c	ldp	x29, x30, [sp], #0x10
0000000000383630	b	0x889280 ; symbol stub for: __ZdlPv
```

