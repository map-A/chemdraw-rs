# 类反汇编规范：`UndoAddRemoveLane`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoAddRemoveLane::UndoAddRemoveLane(CDPlateBase*, PlateLane*, bool)` | 38 | Complex |
| `UndoAddRemoveLane::~UndoAddRemoveLane()` | 1 | Trivial/Inline |
| `UndoAddRemoveLane::~UndoAddRemoveLane()` | 5 | Medium |
| `UndoAddRemoveLane::Perform()` | 36 | Complex |
| `UndoAddRemoveLane::~UndoAddRemoveLane()` | 23 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoAddRemoveLane::UndoAddRemoveLane(CDPlateBase*, PlateLane*, bool)`

- **符号原名**：`__ZN17UndoAddRemoveLaneC2EP11CDPlateBaseP9PlateLaneb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
000000000034083c	stp	x22, x21, [sp, #-0x30]!
0000000000340840	stp	x20, x19, [sp, #0x10]
0000000000340844	stp	x29, x30, [sp, #0x20]
0000000000340848	add	x29, sp, #0x20
000000000034084c	mov	x20, x3
0000000000340850	mov	x21, x2
0000000000340854	mov	x22, x1
0000000000340858	mov	x19, x0
000000000034085c	ldr	x8, [x1, #0x70]
0000000000340860	ldr	x1, [x8, #0x8]
0000000000340864	mov	w8, #0x103
0000000000340868	mov	w9, #0x105
000000000034086c	cmp	w3, #0x0
0000000000340870	csel	w2, w9, w8, ne
0000000000340874	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000340878	adrp	x8, 862 ; 0x69e000
000000000034087c	add	x8, x8, #0xe48
0000000000340880	add	x8, x8, #0x10
0000000000340884	str	x8, [x0]
0000000000340888	str	x22, [x0, #0x18]
000000000034088c	stp	xzr, xzr, [x0, #0x28]
0000000000340890	str	xzr, [x0, #0x20]!
0000000000340894	ldp	x1, x2, [x22, #0xf8]
0000000000340898	sub	x8, x2, x1
000000000034089c	asr	x3, x8, #3
00000000003408a0	bl	__ZNSt3__16vectorIP9PlateLaneNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000003408a4	str	x21, [x19, #0x38]
00000000003408a8	strb	w20, [x19, #0x40]
00000000003408ac	mov	x0, x19
00000000003408b0	ldp	x29, x30, [sp, #0x20]
00000000003408b4	ldp	x20, x19, [sp, #0x10]
00000000003408b8	ldp	x22, x21, [sp], #0x30
00000000003408bc	ret
00000000003408c0	mov	x20, x0
00000000003408c4	mov	x0, x19
00000000003408c8	bl	__ZN11UndoCommandD2Ev
00000000003408cc	mov	x0, x20
00000000003408d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoAddRemoveLane::Perform()`

- **符号原名**：`__ZN17UndoAddRemoveLane7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000003408ec	stp	x22, x21, [sp, #-0x30]!
00000000003408f0	stp	x20, x19, [sp, #0x10]
00000000003408f4	stp	x29, x30, [sp, #0x20]
00000000003408f8	add	x29, sp, #0x20
00000000003408fc	mov	x19, x0
0000000000340900	ldr	x20, [x0, #0x18]
0000000000340904	mov	w0, #0x48
0000000000340908	bl	0x5759bc ; symbol stub for: __Znwm
000000000034090c	mov	x21, x0
0000000000340910	ldr	x2, [x19, #0x38]
0000000000340914	ldrb	w8, [x19, #0x40]
0000000000340918	cmp	w8, #0x0
000000000034091c	cset	w3, eq
0000000000340920	mov	x1, x20
0000000000340924	bl	__ZN17UndoAddRemoveLaneC2EP11CDPlateBaseP9PlateLaneb
0000000000340928	ldr	x8, [x20]
000000000034092c	ldr	x8, [x8, #0x1c8]
0000000000340930	mov	x0, x20
0000000000340934	mov	x1, x21
0000000000340938	mov	w2, #0x1
000000000034093c	blr	x8
0000000000340940	ldr	x0, [x19, #0x18]
0000000000340944	add	x1, x19, #0x20
0000000000340948	ldr	x8, [x0]
000000000034094c	ldr	x8, [x8, #0x4d8]
0000000000340950	blr	x8
0000000000340954	str	xzr, [x19, #0x38]
0000000000340958	ldp	x29, x30, [sp, #0x20]
000000000034095c	ldp	x20, x19, [sp, #0x10]
0000000000340960	ldp	x22, x21, [sp], #0x30
0000000000340964	ret
0000000000340968	mov	x19, x0
000000000034096c	mov	x0, x21
0000000000340970	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000340974	mov	x0, x19
0000000000340978	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoAddRemoveLane::~UndoAddRemoveLane()`

- **符号原名**：`__ZN17UndoAddRemoveLaneD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
000000000034097c	stp	x20, x19, [sp, #-0x20]!
0000000000340980	stp	x29, x30, [sp, #0x10]
0000000000340984	add	x29, sp, #0x10
0000000000340988	mov	x19, x0
000000000034098c	adrp	x8, 862 ; 0x69e000
0000000000340990	add	x8, x8, #0xe48
0000000000340994	add	x8, x8, #0x10
0000000000340998	str	x8, [x0]
000000000034099c	ldrb	w8, [x0, #0x40]
00000000003409a0	cbnz	w8, 0x3409b8
00000000003409a4	ldr	x0, [x19, #0x38]
00000000003409a8	cbz	x0, 0x3409b8
00000000003409ac	ldr	x8, [x0]
00000000003409b0	ldr	x8, [x8, #0x8]
00000000003409b4	blr	x8
00000000003409b8	ldr	x0, [x19, #0x20]
00000000003409bc	cbz	x0, 0x3409c8
00000000003409c0	str	x0, [x19, #0x28]
00000000003409c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003409c8	mov	x0, x19
00000000003409cc	ldp	x29, x30, [sp, #0x10]
00000000003409d0	ldp	x20, x19, [sp], #0x20
00000000003409d4	b	__ZN11UndoCommandD2Ev
```

### `UndoAddRemoveLane::~UndoAddRemoveLane()`

- **符号原名**：`__ZN17UndoAddRemoveLaneD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003408d8	stp	x29, x30, [sp, #-0x10]!
00000000003408dc	mov	x29, sp
00000000003408e0	bl	__ZN17UndoAddRemoveLaneD2Ev
00000000003408e4	ldp	x29, x30, [sp], #0x10
00000000003408e8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

