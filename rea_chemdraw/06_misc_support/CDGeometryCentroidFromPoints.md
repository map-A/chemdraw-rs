# 类反汇编规范：`CDGeometryCentroidFromPoints`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGeometryCentroidFromPoints::Validate() const` | 58 | Complex |
| `CDGeometryCentroidFromPoints::~CDGeometryCentroidFromPoints()` | 1 | Trivial/Inline |
| `CDGeometryCentroidFromPoints::~CDGeometryCentroidFromPoints()` | 5 | Medium |
| `CDGeometryCentroidFromPoints::GetFeatureType() const` | 2 | Trivial/Inline |
| `CDGeometryCentroidFromPoints::MinBasisObjects() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGeometryCentroidFromPoints::Validate() const`

- **符号原名**：`__ZNK28CDGeometryCentroidFromPoints8ValidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
00000000001db0dc	sub	sp, sp, #0x60
00000000001db0e0	stp	d11, d10, [sp, #0x20]
00000000001db0e4	stp	d9, d8, [sp, #0x30]
00000000001db0e8	stp	x20, x19, [sp, #0x40]
00000000001db0ec	stp	x29, x30, [sp, #0x50]
00000000001db0f0	add	x29, sp, #0x50
00000000001db0f4	ldrb	w8, [x0, #0x39]
00000000001db0f8	cbnz	w8, 0x1db1ac
00000000001db0fc	mov	x19, x0
00000000001db100	ldp	x20, x8, [x0, #0x100]
00000000001db104	cmp	x20, x8
00000000001db108	b.eq	0x1db190
00000000001db10c	ldr	x0, [x20]
00000000001db110	ldr	x8, [x0]
00000000001db114	ldr	x8, [x8, #0xb8]
00000000001db118	blr	x8
00000000001db11c	ldr	x0, [x20], #0x8
00000000001db120	ldr	x8, [x0]
00000000001db124	ldr	x9, [x8, #0x1f8]
00000000001db128	add	x8, sp, #0x8
00000000001db12c	blr	x9
00000000001db130	ldp	d10, d8, [sp, #0x8]
00000000001db134	ldr	d9, [sp, #0x18]
00000000001db138	ldr	x8, [x19, #0x108]
00000000001db13c	cmp	x20, x8
00000000001db140	b.eq	0x1db170
00000000001db144	ldr	x0, [x20], #0x8
00000000001db148	ldr	x8, [x0]
00000000001db14c	ldr	x9, [x8, #0x1f8]
00000000001db150	add	x8, sp, #0x8
00000000001db154	blr	x9
00000000001db158	ldp	d0, d1, [sp, #0x8]
00000000001db15c	fadd	d10, d10, d0
00000000001db160	fadd	d8, d8, d1
00000000001db164	ldr	d0, [sp, #0x18]
00000000001db168	fadd	d9, d9, d0
00000000001db16c	b	0x1db138
00000000001db170	ldr	x8, [x19, #0x100]
00000000001db174	sub	x8, x20, x8
00000000001db178	asr	x8, x8, #3
00000000001db17c	ucvtf	d1, x8
00000000001db180	fdiv	d2, d10, d1
00000000001db184	fdiv	d0, d8, d1
00000000001db188	fdiv	d1, d9, d1
00000000001db18c	b	0x1db19c
00000000001db190	movi	d0, #0000000000000000
00000000001db194	movi	d1, #0000000000000000
00000000001db198	movi	d2, #0000000000000000
00000000001db19c	stp	d2, d0, [x19, #0x118]
00000000001db1a0	str	d1, [x19, #0x128]
00000000001db1a4	mov	x0, x19
00000000001db1a8	bl	__ZNK8CDObject8ValidateEv
00000000001db1ac	ldp	x29, x30, [sp, #0x50]
00000000001db1b0	ldp	x20, x19, [sp, #0x40]
00000000001db1b4	ldp	d9, d8, [sp, #0x30]
00000000001db1b8	ldp	d11, d10, [sp, #0x20]
00000000001db1bc	add	sp, sp, #0x60
00000000001db1c0	ret
```

### `CDGeometryCentroidFromPoints::~CDGeometryCentroidFromPoints()`

- **符号原名**：`__ZN28CDGeometryCentroidFromPointsD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001dc370	stp	x29, x30, [sp, #-0x10]!
00000000001dc374	mov	x29, sp
00000000001dc378	bl	__ZN10CDGeometryD2Ev
00000000001dc37c	ldp	x29, x30, [sp], #0x10
00000000001dc380	b	0x5759a4 ; symbol stub for: __ZdlPv
```

