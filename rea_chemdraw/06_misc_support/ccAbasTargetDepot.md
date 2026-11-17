# 类反汇编规范：`ccAbasTargetDepot`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccAbasTargetDepot::ccAbasTargetDepot(ccAbasQuery const&, void*, void const* (*)(void*), std::__1::pair<void const*, bool> (*)(void*), ScreenParameters const&, unsigned int)` | 16 | Medium |
| `ccAbasTargetDepot::ccAbasTargetDepot(ccAbasQuery const&, void*, void const* (*)(void*), std::__1::pair<void const*, bool> (*)(void*), ScreenParameters const&, unsigned int)` | 16 | Medium |
| `ccAbasTargetDepot::ccAbasTargetDepot(ccAbasQuery const&, void*, void const* (*)(void*), unsigned int)` | 22 | Medium |
| `ccAbasTargetDepot::ccAbasTargetDepot(ccAbasQuery const&, void*, void const* (*)(void*), unsigned int)` | 22 | Medium |
| `ccAbasTargetDepot::~ccAbasTargetDepot()` | 10 | Medium |
| `ccAbasTargetDepot::~ccAbasTargetDepot()` | 10 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccAbasTargetDepot::ccAbasTargetDepot(ccAbasQuery const&, void*, void const* (*)(void*), unsigned int)`

- **符号原名**：`__ZN17ccAbasTargetDepotC2ERK11ccAbasQueryPvPFPKvS3_Ej`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
0000000000278898	stp	x20, x19, [sp, #-0x20]!
000000000027889c	stp	x29, x30, [sp, #0x10]
00000000002788a0	add	x29, sp, #0x10
00000000002788a4	mov	x19, x0
00000000002788a8	str	x1, [x0]
00000000002788ac	str	wzr, [x0, #0x8]
00000000002788b0	stp	x2, x3, [x0, #0x10]
00000000002788b4	str	xzr, [x0, #0x20]
00000000002788b8	str	w4, [x0, #0x28]
00000000002788bc	add	x0, x0, #0x30
00000000002788c0	ldr	w1, [x1, #0x78]
00000000002788c4	adrp	x8, 1903 ; 0x9e7000
00000000002788c8	add	x8, x8, #0xe86
00000000002788cc	ldrh	w2, [x8]
00000000002788d0	mov	w3, #0x0
00000000002788d4	mov	w4, #-0x1
00000000002788d8	mov	w5, #0x0
00000000002788dc	bl	__ZN16ScreenParametersC1E11mstFileTypetiij
00000000002788e0	mov	x0, x19
00000000002788e4	ldp	x29, x30, [sp, #0x10]
00000000002788e8	ldp	x20, x19, [sp], #0x20
00000000002788ec	ret
```

### `ccAbasTargetDepot::ccAbasTargetDepot(ccAbasQuery const&, void*, void const* (*)(void*), unsigned int)`

- **符号原名**：`__ZN17ccAbasTargetDepotC1ERK11ccAbasQueryPvPFPKvS3_Ej`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000002788f0	stp	x20, x19, [sp, #-0x20]!
00000000002788f4	stp	x29, x30, [sp, #0x10]
00000000002788f8	add	x29, sp, #0x10
00000000002788fc	mov	x19, x0
0000000000278900	str	x1, [x0]
0000000000278904	str	wzr, [x0, #0x8]
0000000000278908	stp	x2, x3, [x0, #0x10]
000000000027890c	str	xzr, [x0, #0x20]
0000000000278910	str	w4, [x0, #0x28]
0000000000278914	add	x0, x0, #0x30
0000000000278918	ldr	w1, [x1, #0x78]
000000000027891c	adrp	x8, 1903 ; 0x9e7000
0000000000278920	add	x8, x8, #0xe86
0000000000278924	ldrh	w2, [x8]
0000000000278928	mov	w3, #0x0
000000000027892c	mov	w4, #-0x1
0000000000278930	mov	w5, #0x0
0000000000278934	bl	__ZN16ScreenParametersC1E11mstFileTypetiij
0000000000278938	mov	x0, x19
000000000027893c	ldp	x29, x30, [sp, #0x10]
0000000000278940	ldp	x20, x19, [sp], #0x20
0000000000278944	ret
```

### `ccAbasTargetDepot::ccAbasTargetDepot(ccAbasQuery const&, void*, void const* (*)(void*), std::__1::pair<void const*, bool> (*)(void*), ScreenParameters const&, unsigned int)`

- **符号原名**：`__ZN17ccAbasTargetDepotC2ERK11ccAbasQueryPvPFPKvS3_EPFNSt3__14pairIS5_bEES3_ERK16ScreenParametersj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000278818	stp	x20, x19, [sp, #-0x20]!
000000000027881c	stp	x29, x30, [sp, #0x10]
0000000000278820	add	x29, sp, #0x10
0000000000278824	mov	x19, x0
0000000000278828	str	x1, [x0]
000000000027882c	str	wzr, [x0, #0x8]
0000000000278830	stp	x2, x3, [x0, #0x10]
0000000000278834	str	x4, [x0, #0x20]
0000000000278838	add	x0, x0, #0x30
000000000027883c	str	w6, [x19, #0x28]
0000000000278840	mov	x1, x5
0000000000278844	bl	__ZN16ScreenParametersC1ERKS_
0000000000278848	mov	x0, x19
000000000027884c	ldp	x29, x30, [sp, #0x10]
0000000000278850	ldp	x20, x19, [sp], #0x20
0000000000278854	ret
```

### `ccAbasTargetDepot::ccAbasTargetDepot(ccAbasQuery const&, void*, void const* (*)(void*), std::__1::pair<void const*, bool> (*)(void*), ScreenParameters const&, unsigned int)`

- **符号原名**：`__ZN17ccAbasTargetDepotC1ERK11ccAbasQueryPvPFPKvS3_EPFNSt3__14pairIS5_bEES3_ERK16ScreenParametersj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000278858	stp	x20, x19, [sp, #-0x20]!
000000000027885c	stp	x29, x30, [sp, #0x10]
0000000000278860	add	x29, sp, #0x10
0000000000278864	mov	x19, x0
0000000000278868	str	x1, [x0]
000000000027886c	str	wzr, [x0, #0x8]
0000000000278870	stp	x2, x3, [x0, #0x10]
0000000000278874	str	x4, [x0, #0x20]
0000000000278878	add	x0, x0, #0x30
000000000027887c	str	w6, [x19, #0x28]
0000000000278880	mov	x1, x5
0000000000278884	bl	__ZN16ScreenParametersC1ERKS_
0000000000278888	mov	x0, x19
000000000027888c	ldp	x29, x30, [sp, #0x10]
0000000000278890	ldp	x20, x19, [sp], #0x20
0000000000278894	ret
```

### `ccAbasTargetDepot::~ccAbasTargetDepot()`

- **符号原名**：`__ZN17ccAbasTargetDepotD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000278948	stp	x20, x19, [sp, #-0x20]!
000000000027894c	stp	x29, x30, [sp, #0x10]
0000000000278950	add	x29, sp, #0x10
0000000000278954	mov	x19, x0
0000000000278958	add	x0, x0, #0x30
000000000027895c	bl	__ZN16ScreenParametersD1Ev
0000000000278960	mov	x0, x19
0000000000278964	ldp	x29, x30, [sp, #0x10]
0000000000278968	ldp	x20, x19, [sp], #0x20
000000000027896c	ret
```

### `ccAbasTargetDepot::~ccAbasTargetDepot()`

- **符号原名**：`__ZN17ccAbasTargetDepotD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000278970	stp	x20, x19, [sp, #-0x20]!
0000000000278974	stp	x29, x30, [sp, #0x10]
0000000000278978	add	x29, sp, #0x10
000000000027897c	mov	x19, x0
0000000000278980	add	x0, x0, #0x30
0000000000278984	bl	__ZN16ScreenParametersD1Ev
0000000000278988	mov	x0, x19
000000000027898c	ldp	x29, x30, [sp, #0x10]
0000000000278990	ldp	x20, x19, [sp], #0x20
0000000000278994	ret
```

