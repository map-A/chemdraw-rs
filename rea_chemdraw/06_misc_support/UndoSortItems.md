# 类反汇编规范：`UndoSortItems`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoSortItems::UndoSortItems(PlateLane*)` | 30 | Medium |
| `UndoSortItems::~UndoSortItems()` | 1 | Trivial/Inline |
| `UndoSortItems::~UndoSortItems()` | 5 | Medium |
| `UndoSortItems::Perform()` | 39 | Complex |
| `UndoSortItems::~UndoSortItems()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoSortItems::Perform()`

- **符号原名**：`__ZN13UndoSortItems7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
0000000000168020	stp	x22, x21, [sp, #-0x30]!
0000000000168024	stp	x20, x19, [sp, #0x10]
0000000000168028	stp	x29, x30, [sp, #0x20]
000000000016802c	add	x29, sp, #0x20
0000000000168030	mov	x19, x0
0000000000168034	ldr	x22, [x0, #0x18]
0000000000168038	ldr	x20, [x22, #0x30]
000000000016803c	mov	w0, #0x38
0000000000168040	bl	0x5759bc ; symbol stub for: __Znwm
0000000000168044	mov	x21, x0
0000000000168048	mov	x1, x22
000000000016804c	bl	__ZN13UndoSortItemsC2EP9PlateLane
0000000000168050	ldr	x8, [x20]
0000000000168054	ldr	x8, [x8, #0x1c8]
0000000000168058	mov	x0, x20
000000000016805c	mov	x1, x21
0000000000168060	mov	w2, #0x1
0000000000168064	blr	x8
0000000000168068	ldr	x8, [x19, #0x18]
000000000016806c	add	x9, x19, #0x20
0000000000168070	add	x0, x8, #0x10
0000000000168074	cmp	x0, x9
0000000000168078	b.eq	0x168098
000000000016807c	ldp	x1, x2, [x19, #0x20]
0000000000168080	sub	x8, x2, x1
0000000000168084	asr	x3, x8, #3
0000000000168088	ldp	x29, x30, [sp, #0x20]
000000000016808c	ldp	x20, x19, [sp, #0x10]
0000000000168090	ldp	x22, x21, [sp], #0x30
0000000000168094	b	__ZNSt3__16vectorIP13PlateItemBaseNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
0000000000168098	ldp	x29, x30, [sp, #0x20]
000000000016809c	ldp	x20, x19, [sp, #0x10]
00000000001680a0	ldp	x22, x21, [sp], #0x30
00000000001680a4	ret
00000000001680a8	mov	x19, x0
00000000001680ac	mov	x0, x21
00000000001680b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001680b4	mov	x0, x19
00000000001680b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoSortItems::UndoSortItems(PlateLane*)`

- **符号原名**：`__ZN13UndoSortItemsC2EP9PlateLane`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
0000000000167f90	stp	x20, x19, [sp, #-0x20]!
0000000000167f94	stp	x29, x30, [sp, #0x10]
0000000000167f98	add	x29, sp, #0x10
0000000000167f9c	mov	x20, x1
0000000000167fa0	mov	x19, x0
0000000000167fa4	ldr	x8, [x1, #0x30]
0000000000167fa8	ldr	x8, [x8, #0x70]
0000000000167fac	ldr	x1, [x8, #0x8]
0000000000167fb0	mov	w2, #0xcb
0000000000167fb4	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000167fb8	adrp	x8, 1311 ; 0x686000
0000000000167fbc	add	x8, x8, #0xfe0
0000000000167fc0	add	x8, x8, #0x10
0000000000167fc4	str	x8, [x0]
0000000000167fc8	str	x20, [x0, #0x18]
0000000000167fcc	stp	xzr, xzr, [x0, #0x28]
0000000000167fd0	str	xzr, [x0, #0x20]!
0000000000167fd4	ldp	x1, x2, [x20, #0x10]
0000000000167fd8	sub	x8, x2, x1
0000000000167fdc	asr	x3, x8, #3
0000000000167fe0	bl	__ZNSt3__16vectorIP13PlateItemBaseNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000167fe4	mov	x0, x19
0000000000167fe8	ldp	x29, x30, [sp, #0x10]
0000000000167fec	ldp	x20, x19, [sp], #0x20
0000000000167ff0	ret
0000000000167ff4	mov	x20, x0
0000000000167ff8	mov	x0, x19
0000000000167ffc	bl	__ZN11UndoCommandD2Ev
0000000000168000	mov	x0, x20
0000000000168004	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoSortItems::~UndoSortItems()`

- **符号原名**：`__ZN13UndoSortItemsD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000001680bc	stp	x20, x19, [sp, #-0x20]!
00000000001680c0	stp	x29, x30, [sp, #0x10]
00000000001680c4	add	x29, sp, #0x10
00000000001680c8	mov	x19, x0
00000000001680cc	adrp	x8, 1310 ; 0x686000
00000000001680d0	add	x8, x8, #0xfe0
00000000001680d4	add	x8, x8, #0x10
00000000001680d8	str	x8, [x0]
00000000001680dc	ldr	x0, [x0, #0x20]
00000000001680e0	cbz	x0, 0x1680ec
00000000001680e4	str	x0, [x19, #0x28]
00000000001680e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001680ec	mov	x0, x19
00000000001680f0	ldp	x29, x30, [sp, #0x10]
00000000001680f4	ldp	x20, x19, [sp], #0x20
00000000001680f8	b	__ZN11UndoCommandD2Ev
```

### `UndoSortItems::~UndoSortItems()`

- **符号原名**：`__ZN13UndoSortItemsD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000016800c	stp	x29, x30, [sp, #-0x10]!
0000000000168010	mov	x29, sp
0000000000168014	bl	__ZN13UndoSortItemsD2Ev
0000000000168018	ldp	x29, x30, [sp], #0x10
000000000016801c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

