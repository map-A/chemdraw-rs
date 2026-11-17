# 类反汇编规范：`CDGeometryPointFromPointPointPercentage`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGeometryPointFromPointPointPercentage::Validate() const` | 60 | Complex |
| `CDGeometryPointFromPointPointPercentage::~CDGeometryPointFromPointPointPercentage()` | 1 | Trivial/Inline |
| `CDGeometryPointFromPointPointPercentage::~CDGeometryPointFromPointPointPercentage()` | 5 | Medium |
| `CDGeometryPointFromPointPointPercentage::GetFeatureType() const` | 2 | Trivial/Inline |
| `CDGeometryPointFromPointPointPercentage::GetRelationValue() const` | 2 | Trivial/Inline |
| `CDGeometryPointFromPointPointPercentage::SetRelationValue(double)` | 2 | Trivial/Inline |
| `CDGeometryPointFromPointPointPercentage::MinBasisObjects() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGeometryPointFromPointPointPercentage::Validate() const`

- **符号原名**：`__ZNK39CDGeometryPointFromPointPointPercentage8ValidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000001dae14	sub	sp, sp, #0x80
00000000001dae18	stp	x20, x19, [sp, #0x60]
00000000001dae1c	stp	x29, x30, [sp, #0x70]
00000000001dae20	add	x29, sp, #0x70
00000000001dae24	ldrb	w8, [x0, #0x39]
00000000001dae28	cbnz	w8, 0x1daef4
00000000001dae2c	mov	x19, x0
00000000001dae30	ldp	x8, x9, [x0, #0x100]
00000000001dae34	sub	x9, x9, x8
00000000001dae38	cmp	x9, #0x9
00000000001dae3c	b.lo	0x1daeec
00000000001dae40	ldr	x0, [x8]
00000000001dae44	ldr	x8, [x0]
00000000001dae48	ldr	x8, [x8, #0xb8]
00000000001dae4c	blr	x8
00000000001dae50	ldr	x8, [x19, #0x100]
00000000001dae54	ldr	x0, [x8, #0x8]
00000000001dae58	ldr	x8, [x0]
00000000001dae5c	ldr	x8, [x8, #0xb8]
00000000001dae60	blr	x8
00000000001dae64	ldr	x8, [x19, #0x100]
00000000001dae68	ldr	x0, [x8]
00000000001dae6c	ldr	x8, [x0]
00000000001dae70	ldr	x9, [x8, #0x1f8]
00000000001dae74	sub	x8, x29, #0x30
00000000001dae78	blr	x9
00000000001dae7c	ldr	x8, [x19, #0x100]
00000000001dae80	ldr	x0, [x8, #0x8]
00000000001dae84	ldr	x8, [x0]
00000000001dae88	ldr	x9, [x8, #0x1f8]
00000000001dae8c	add	x8, sp, #0x20
00000000001dae90	blr	x9
00000000001dae94	ldr	x8, [x19, #0x100]
00000000001dae98	ldr	x0, [x8]
00000000001dae9c	ldr	x8, [x0]
00000000001daea0	ldr	x9, [x8, #0x1f8]
00000000001daea4	mov	x8, sp
00000000001daea8	blr	x9
00000000001daeac	ldr	d0, [sp, #0x30]
00000000001daeb0	ldr	d1, [sp, #0x10]
00000000001daeb4	fsub	d0, d0, d1
00000000001daeb8	ldr	d1, [x19, #0x130]
00000000001daebc	fmul	d0, d0, d1
00000000001daec0	ldur	d2, [x29, #-0x20]
00000000001daec4	fadd	d0, d0, d2
00000000001daec8	add	x8, x19, #0x118
00000000001daecc	ldr	q2, [sp, #0x20]
00000000001daed0	ldr	q3, [sp]
00000000001daed4	fsub.2d	v2, v2, v3
00000000001daed8	fmul.2d	v1, v2, v1[0]
00000000001daedc	ldur	q2, [x29, #-0x30]
00000000001daee0	fadd.2d	v1, v2, v1
00000000001daee4	str	q1, [x8]
00000000001daee8	str	d0, [x19, #0x128]
00000000001daeec	mov	x0, x19
00000000001daef0	bl	__ZNK8CDObject8ValidateEv
00000000001daef4	ldp	x29, x30, [sp, #0x70]
00000000001daef8	ldp	x20, x19, [sp, #0x60]
00000000001daefc	add	sp, sp, #0x80
00000000001daf00	ret
```

### `CDGeometryPointFromPointPointPercentage::~CDGeometryPointFromPointPointPercentage()`

- **符号原名**：`__ZN39CDGeometryPointFromPointPointPercentageD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001dc2b0	stp	x29, x30, [sp, #-0x10]!
00000000001dc2b4	mov	x29, sp
00000000001dc2b8	bl	__ZN10CDGeometryD2Ev
00000000001dc2bc	ldp	x29, x30, [sp], #0x10
00000000001dc2c0	b	0x5759a4 ; symbol stub for: __ZdlPv
```

