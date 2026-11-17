# 类反汇编规范：`ccOutput_state`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccOutput_state::~ccOutput_state()` | 20 | Medium |
| `ccOutput_state::~ccOutput_state()` | 20 | Medium |
| `ccOutput_state::ccOutput_state(ccOutput_state const&)` | 61 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccOutput_state::ccOutput_state(ccOutput_state const&)`

- **符号原名**：`__ZN14ccOutput_stateC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
00000000004608b0	stp	x22, x21, [sp, #-0x30]!
00000000004608b4	stp	x20, x19, [sp, #0x10]
00000000004608b8	stp	x29, x30, [sp, #0x20]
00000000004608bc	add	x29, sp, #0x20
00000000004608c0	mov	x21, x1
00000000004608c4	mov	x19, x0
00000000004608c8	ldr	x8, [x1]
00000000004608cc	mov	x20, x0
00000000004608d0	str	x8, [x20], #0x8
00000000004608d4	ldrsb	w8, [x1, #0x1f]
00000000004608d8	tbnz	w8, #0x1f, 0x4608f4
00000000004608dc	add	x8, x21, #0x8
00000000004608e0	ldr	q0, [x8]
00000000004608e4	ldr	x8, [x8, #0x10]
00000000004608e8	str	x8, [x20, #0x10]
00000000004608ec	str	q0, [x20]
00000000004608f0	b	0x460900
00000000004608f4	ldp	x1, x2, [x21, #0x8]
00000000004608f8	mov	x0, x20
00000000004608fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000460900	add	x22, x19, #0x20
0000000000460904	ldrsb	w8, [x21, #0x37]
0000000000460908	tbnz	w8, #0x1f, 0x460924
000000000046090c	add	x8, x21, #0x20
0000000000460910	ldr	q0, [x8]
0000000000460914	ldr	x8, [x8, #0x10]
0000000000460918	str	x8, [x22, #0x10]
000000000046091c	str	q0, [x22]
0000000000460920	b	0x460930
0000000000460924	ldp	x1, x2, [x21, #0x20]
0000000000460928	mov	x0, x22
000000000046092c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000460930	ldr	w8, [x21, #0x38]
0000000000460934	mov	x0, x19
0000000000460938	str	xzr, [x0, #0x40]!
000000000046093c	stur	w8, [x0, #-0x8]
0000000000460940	stp	xzr, xzr, [x0, #0x8]
0000000000460944	ldp	x1, x2, [x21, #0x40]
0000000000460948	sub	x8, x2, x1
000000000046094c	asr	x3, x8, #2
0000000000460950	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
0000000000460954	ldr	x8, [x21, #0x58]
0000000000460958	str	x8, [x19, #0x58]
000000000046095c	mov	x0, x19
0000000000460960	ldp	x29, x30, [sp, #0x20]
0000000000460964	ldp	x20, x19, [sp, #0x10]
0000000000460968	ldp	x22, x21, [sp], #0x30
000000000046096c	ret
0000000000460970	mov	x21, x0
0000000000460974	b	0x46098c
0000000000460978	mov	x21, x0
000000000046097c	ldrsb	w8, [x19, #0x37]
0000000000460980	tbz	w8, #0x1f, 0x46098c
0000000000460984	ldr	x0, [x22]
0000000000460988	bl	0x889280 ; symbol stub for: __ZdlPv
000000000046098c	ldrsb	w8, [x19, #0x1f]
0000000000460990	tbz	w8, #0x1f, 0x46099c
0000000000460994	ldr	x0, [x20]
0000000000460998	bl	0x889280 ; symbol stub for: __ZdlPv
000000000046099c	mov	x0, x21
00000000004609a0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccOutput_state::~ccOutput_state()`

- **符号原名**：`__ZN14ccOutput_stateD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000045d820	stp	x20, x19, [sp, #-0x20]!
000000000045d824	stp	x29, x30, [sp, #0x10]
000000000045d828	add	x29, sp, #0x10
000000000045d82c	mov	x19, x0
000000000045d830	ldr	x0, [x0, #0x40]
000000000045d834	cbz	x0, 0x45d840
000000000045d838	str	x0, [x19, #0x48]
000000000045d83c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045d840	ldrsb	w8, [x19, #0x37]
000000000045d844	tbz	w8, #0x1f, 0x45d850
000000000045d848	ldr	x0, [x19, #0x20]
000000000045d84c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045d850	ldrsb	w8, [x19, #0x1f]
000000000045d854	tbz	w8, #0x1f, 0x45d860
000000000045d858	ldr	x0, [x19, #0x8]
000000000045d85c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045d860	mov	x0, x19
000000000045d864	ldp	x29, x30, [sp, #0x10]
000000000045d868	ldp	x20, x19, [sp], #0x20
000000000045d86c	ret
```

### `ccOutput_state::~ccOutput_state()`

- **符号原名**：`__ZN14ccOutput_stateD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000045f404	stp	x20, x19, [sp, #-0x20]!
000000000045f408	stp	x29, x30, [sp, #0x10]
000000000045f40c	add	x29, sp, #0x10
000000000045f410	mov	x19, x0
000000000045f414	ldr	x0, [x0, #0x40]
000000000045f418	cbz	x0, 0x45f424
000000000045f41c	str	x0, [x19, #0x48]
000000000045f420	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045f424	ldrsb	w8, [x19, #0x37]
000000000045f428	tbz	w8, #0x1f, 0x45f434
000000000045f42c	ldr	x0, [x19, #0x20]
000000000045f430	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045f434	ldrsb	w8, [x19, #0x1f]
000000000045f438	tbz	w8, #0x1f, 0x45f444
000000000045f43c	ldr	x0, [x19, #0x8]
000000000045f440	bl	0x889280 ; symbol stub for: __ZdlPv
000000000045f444	mov	x0, x19
000000000045f448	ldp	x29, x30, [sp, #0x10]
000000000045f44c	ldp	x20, x19, [sp], #0x20
000000000045f450	ret
```

