# 类反汇编规范：`UndoAddRemovePlasmidMarker`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoAddRemovePlasmidMarker::UndoAddRemovePlasmidMarker(CDPlasmidMap*, CDPlasmidRegion*, bool)` | 60 | Complex |
| `UndoAddRemovePlasmidMarker::~UndoAddRemovePlasmidMarker()` | 20 | Medium |
| `UndoAddRemovePlasmidMarker::~UndoAddRemovePlasmidMarker()` | 21 | Medium |
| `UndoAddRemovePlasmidMarker::Perform()` | 58 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoAddRemovePlasmidMarker::UndoAddRemovePlasmidMarker(CDPlasmidMap*, CDPlasmidRegion*, bool)`

- **符号原名**：`__ZN26UndoAddRemovePlasmidMarkerC2EP12CDPlasmidMapP15CDPlasmidRegionb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000003ebfbc	stp	x24, x23, [sp, #-0x40]!
00000000003ebfc0	stp	x22, x21, [sp, #0x10]
00000000003ebfc4	stp	x20, x19, [sp, #0x20]
00000000003ebfc8	stp	x29, x30, [sp, #0x30]
00000000003ebfcc	add	x29, sp, #0x30
00000000003ebfd0	mov	x20, x3
00000000003ebfd4	mov	x21, x2
00000000003ebfd8	mov	x23, x1
00000000003ebfdc	mov	x19, x0
00000000003ebfe0	ldr	x8, [x1, #0x70]
00000000003ebfe4	ldr	x1, [x8, #0x8]
00000000003ebfe8	mov	w8, #0xcf
00000000003ebfec	mov	w9, #0xca
00000000003ebff0	cmp	w3, #0x0
00000000003ebff4	csel	w2, w9, w8, ne
00000000003ebff8	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003ebffc	adrp	x8, 699 ; 0x6a6000
00000000003ec000	add	x8, x8, #0x508
00000000003ec004	add	x8, x8, #0x10
00000000003ec008	str	x8, [x0]
00000000003ec00c	str	x23, [x0, #0x18]
00000000003ec010	mov	x22, x0
00000000003ec014	str	xzr, [x22, #0x20]!
00000000003ec018	stp	xzr, xzr, [x0, #0x28]
00000000003ec01c	ldp	x1, x2, [x23, #0x108]
00000000003ec020	sub	x8, x2, x1
00000000003ec024	asr	x3, x8, #3
00000000003ec028	mov	x0, x22
00000000003ec02c	bl	__ZNSt3__16vectorIP15CDPlasmidMarkerNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000003ec030	str	x21, [x19, #0x38]
00000000003ec034	add	x0, x19, #0x40
00000000003ec038	cbz	x21, 0x3ec05c
00000000003ec03c	stp	xzr, xzr, [x0, #0x8]
00000000003ec040	str	xzr, [x0]
00000000003ec044	ldr	x1, [x21, #0x260]
00000000003ec048	ldr	x2, [x21, #0x268]
00000000003ec04c	sub	x8, x2, x1
00000000003ec050	asr	x3, x8, #3
00000000003ec054	bl	__ZNSt3__16vectorIP15CDPlasmidMarkerNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000003ec058	b	0x3ec064
00000000003ec05c	stp	xzr, xzr, [x0]
00000000003ec060	str	xzr, [x0, #0x10]
00000000003ec064	strb	w20, [x19, #0x58]
00000000003ec068	mov	x0, x19
00000000003ec06c	ldp	x29, x30, [sp, #0x30]
00000000003ec070	ldp	x20, x19, [sp, #0x20]
00000000003ec074	ldp	x22, x21, [sp, #0x10]
00000000003ec078	ldp	x24, x23, [sp], #0x40
00000000003ec07c	ret
00000000003ec080	mov	x20, x0
00000000003ec084	ldr	x0, [x22]
00000000003ec088	cbz	x0, 0x3ec09c
00000000003ec08c	str	x0, [x19, #0x28]
00000000003ec090	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ec094	b	0x3ec09c
00000000003ec098	mov	x20, x0
00000000003ec09c	mov	x0, x19
00000000003ec0a0	bl	__ZN11UndoCommandD2Ev
00000000003ec0a4	mov	x0, x20
00000000003ec0a8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoAddRemovePlasmidMarker::Perform()`

- **符号原名**：`__ZN26UndoAddRemovePlasmidMarker7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
00000000003ec150	stp	x22, x21, [sp, #-0x30]!
00000000003ec154	stp	x20, x19, [sp, #0x10]
00000000003ec158	stp	x29, x30, [sp, #0x20]
00000000003ec15c	add	x29, sp, #0x20
00000000003ec160	mov	x19, x0
00000000003ec164	ldr	x20, [x0, #0x18]
00000000003ec168	mov	w0, #0x60
00000000003ec16c	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ec170	mov	x21, x0
00000000003ec174	ldr	x2, [x19, #0x38]
00000000003ec178	ldrb	w8, [x19, #0x58]
00000000003ec17c	cmp	w8, #0x0
00000000003ec180	cset	w3, eq
00000000003ec184	mov	x1, x20
00000000003ec188	bl	__ZN26UndoAddRemovePlasmidMarkerC2EP12CDPlasmidMapP15CDPlasmidRegionb
00000000003ec18c	ldr	x8, [x20]
00000000003ec190	ldr	x8, [x8, #0x1c8]
00000000003ec194	mov	x0, x20
00000000003ec198	mov	x1, x21
00000000003ec19c	mov	w2, #0x1
00000000003ec1a0	blr	x8
00000000003ec1a4	ldr	x0, [x19, #0x18]
00000000003ec1a8	add	x1, x19, #0x20
00000000003ec1ac	bl	__ZN12CDPlasmidMap10SetMarkersERKNSt3__16vectorIP15CDPlasmidMarkerNS0_9allocatorIS3_EEEE
00000000003ec1b0	ldp	x20, x21, [x19, #0x20]
00000000003ec1b4	cmp	x20, x21
00000000003ec1b8	b.eq	0x3ec1cc
00000000003ec1bc	ldr	x0, [x20], #0x8
00000000003ec1c0	mov	w1, #0x0
00000000003ec1c4	bl	__ZN8CDObject10SetDeletedEb
00000000003ec1c8	b	0x3ec1b4
00000000003ec1cc	ldr	x0, [x19, #0x38]
00000000003ec1d0	cbz	x0, 0x3ec1f8
00000000003ec1d4	add	x1, x19, #0x40
00000000003ec1d8	bl	__ZN15CDPlasmidRegion10SetMarkersERKNSt3__16vectorIP15CDPlasmidMarkerNS0_9allocatorIS3_EEEE
00000000003ec1dc	ldp	x20, x21, [x19, #0x40]
00000000003ec1e0	cmp	x20, x21
00000000003ec1e4	b.eq	0x3ec1f8
00000000003ec1e8	ldr	x0, [x20], #0x8
00000000003ec1ec	mov	w1, #0x0
00000000003ec1f0	bl	__ZN8CDObject10SetDeletedEb
00000000003ec1f4	b	0x3ec1e0
00000000003ec1f8	ldr	x0, [x19, #0x18]
00000000003ec1fc	ldr	x8, [x0]
00000000003ec200	ldr	x8, [x8, #0xb0]
00000000003ec204	blr	x8
00000000003ec208	ldr	x0, [x19, #0x18]
00000000003ec20c	ldr	x8, [x0]
00000000003ec210	ldr	x1, [x8, #0x1c0]
00000000003ec214	ldp	x29, x30, [sp, #0x20]
00000000003ec218	ldp	x20, x19, [sp, #0x10]
00000000003ec21c	ldp	x22, x21, [sp], #0x30
00000000003ec220	br	x1
00000000003ec224	mov	x19, x0
00000000003ec228	mov	x0, x21
00000000003ec22c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ec230	mov	x0, x19
00000000003ec234	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoAddRemovePlasmidMarker::~UndoAddRemovePlasmidMarker()`

- **符号原名**：`__ZN26UndoAddRemovePlasmidMarkerD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000003ec0fc	stp	x20, x19, [sp, #-0x20]!
00000000003ec100	stp	x29, x30, [sp, #0x10]
00000000003ec104	add	x29, sp, #0x10
00000000003ec108	mov	x19, x0
00000000003ec10c	adrp	x8, 698 ; 0x6a6000
00000000003ec110	add	x8, x8, #0x508
00000000003ec114	add	x8, x8, #0x10
00000000003ec118	str	x8, [x0]
00000000003ec11c	ldr	x0, [x0, #0x40]
00000000003ec120	cbz	x0, 0x3ec12c
00000000003ec124	str	x0, [x19, #0x48]
00000000003ec128	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ec12c	ldr	x0, [x19, #0x20]
00000000003ec130	cbz	x0, 0x3ec13c
00000000003ec134	str	x0, [x19, #0x28]
00000000003ec138	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ec13c	mov	x0, x19
00000000003ec140	bl	__ZN11UndoCommandD2Ev
00000000003ec144	ldp	x29, x30, [sp, #0x10]
00000000003ec148	ldp	x20, x19, [sp], #0x20
00000000003ec14c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoAddRemovePlasmidMarker::~UndoAddRemovePlasmidMarker()`

- **符号原名**：`__ZN26UndoAddRemovePlasmidMarkerD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000003ec0ac	stp	x20, x19, [sp, #-0x20]!
00000000003ec0b0	stp	x29, x30, [sp, #0x10]
00000000003ec0b4	add	x29, sp, #0x10
00000000003ec0b8	mov	x19, x0
00000000003ec0bc	adrp	x8, 698 ; 0x6a6000
00000000003ec0c0	add	x8, x8, #0x508
00000000003ec0c4	add	x8, x8, #0x10
00000000003ec0c8	str	x8, [x0]
00000000003ec0cc	ldr	x0, [x0, #0x40]
00000000003ec0d0	cbz	x0, 0x3ec0dc
00000000003ec0d4	str	x0, [x19, #0x48]
00000000003ec0d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ec0dc	ldr	x0, [x19, #0x20]
00000000003ec0e0	cbz	x0, 0x3ec0ec
00000000003ec0e4	str	x0, [x19, #0x28]
00000000003ec0e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ec0ec	mov	x0, x19
00000000003ec0f0	ldp	x29, x30, [sp, #0x10]
00000000003ec0f4	ldp	x20, x19, [sp], #0x20
00000000003ec0f8	b	__ZN11UndoCommandD2Ev
```

