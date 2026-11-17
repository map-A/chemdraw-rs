# 类反汇编规范：`ccTransformWithTemplate`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：17

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccTransformWithTemplate::ccTransformWithTemplate(ccReaction const&, unsigned int)` | 27 | Medium |
| `ccTransformWithTemplate::ccTransformWithTemplate(ccReaction const&, unsigned int)` | 1 | Trivial/Inline |
| `ccTransformWithTemplate::~ccTransformWithTemplate()` | 12 | Medium |
| `ccTransformWithTemplate::~ccTransformWithTemplate()` | 12 | Medium |
| `ccTransformWithTemplate::~ccTransformWithTemplate()` | 12 | Medium |
| `ccTransformWithTemplate::Transform(ccMoleculeOrReaction&, int, bool)` | 2 | Trivial/Inline |
| `ccTransformWithTemplate::Transform(CdxMol&, int, bool)` | 2 | Trivial/Inline |
| `ccTransformWithTemplate::GetOldToNewMap_Atoms() const` | 3 | Trivial/Inline |
| `ccTransformWithTemplate::GetOldToNewMap_Bonds() const` | 3 | Trivial/Inline |
| `ccTransformWithTemplate::AtomsGained() const` | 3 | Trivial/Inline |
| `ccTransformWithTemplate::BondsGained() const` | 3 | Trivial/Inline |
| `ccTransformWithTemplate::AtomsLost() const` | 3 | Trivial/Inline |
| `ccTransformWithTemplate::BondsLost() const` | 3 | Trivial/Inline |
| `ccTransformWithTemplate::AtomsModified_Before() const` | 5 | Medium |
| `ccTransformWithTemplate::BondsModified_Before() const` | 5 | Medium |
| `ccTransformWithTemplate::AtomsModified_After() const` | 2 | Trivial/Inline |
| `ccTransformWithTemplate::BondsModified_After() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccTransformWithTemplate::ccTransformWithTemplate(ccReaction const&, unsigned int)`

- **符号原名**：`__ZN23ccTransformWithTemplateC2ERK10ccReactionj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000004d3228	stp	x22, x21, [sp, #-0x30]!
00000000004d322c	stp	x20, x19, [sp, #0x10]
00000000004d3230	stp	x29, x30, [sp, #0x20]
00000000004d3234	add	x29, sp, #0x20
00000000004d3238	mov	x21, x2
00000000004d323c	mov	x22, x1
00000000004d3240	mov	x19, x0
00000000004d3244	adrp	x8, 1271 ; 0x9ca000
00000000004d3248	add	x8, x8, #0x890
00000000004d324c	str	x8, [x0]
00000000004d3250	mov	w0, #0x9f8
00000000004d3254	bl	0x889298 ; symbol stub for: __Znwm
00000000004d3258	mov	x20, x0
00000000004d325c	mov	x1, x22
00000000004d3260	mov	x2, x21
00000000004d3264	bl	__ZN16ccTransform_ImplC2ERK10ccReactionj
00000000004d3268	str	x20, [x19, #0x8]
00000000004d326c	mov	x0, x19
00000000004d3270	ldp	x29, x30, [sp, #0x20]
00000000004d3274	ldp	x20, x19, [sp, #0x10]
00000000004d3278	ldp	x22, x21, [sp], #0x30
00000000004d327c	ret
00000000004d3280	mov	x19, x0
00000000004d3284	mov	x0, x20
00000000004d3288	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004d328c	mov	x0, x19
00000000004d3290	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccTransformWithTemplate::~ccTransformWithTemplate()`

- **符号原名**：`__ZN23ccTransformWithTemplateD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000004d3298	stp	x20, x19, [sp, #-0x20]!
00000000004d329c	stp	x29, x30, [sp, #0x10]
00000000004d32a0	add	x29, sp, #0x10
00000000004d32a4	mov	x19, x0
00000000004d32a8	adrp	x8, 1271 ; 0x9ca000
00000000004d32ac	add	x8, x8, #0x890
00000000004d32b0	str	x8, [x0], #0x8
00000000004d32b4	bl	__Z13DeleteAndNullI16ccTransform_ImplEvRPT_
00000000004d32b8	mov	x0, x19
00000000004d32bc	ldp	x29, x30, [sp, #0x10]
00000000004d32c0	ldp	x20, x19, [sp], #0x20
00000000004d32c4	ret
```

### `ccTransformWithTemplate::~ccTransformWithTemplate()`

- **符号原名**：`__ZN23ccTransformWithTemplateD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000004d32f8	stp	x20, x19, [sp, #-0x20]!
00000000004d32fc	stp	x29, x30, [sp, #0x10]
00000000004d3300	add	x29, sp, #0x10
00000000004d3304	mov	x19, x0
00000000004d3308	adrp	x8, 1271 ; 0x9ca000
00000000004d330c	add	x8, x8, #0x890
00000000004d3310	str	x8, [x0], #0x8
00000000004d3314	bl	__Z13DeleteAndNullI16ccTransform_ImplEvRPT_
00000000004d3318	mov	x0, x19
00000000004d331c	ldp	x29, x30, [sp, #0x10]
00000000004d3320	ldp	x20, x19, [sp], #0x20
00000000004d3324	ret
```

### `ccTransformWithTemplate::~ccTransformWithTemplate()`

- **符号原名**：`__ZN23ccTransformWithTemplateD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000004d3328	stp	x20, x19, [sp, #-0x20]!
00000000004d332c	stp	x29, x30, [sp, #0x10]
00000000004d3330	add	x29, sp, #0x10
00000000004d3334	mov	x19, x0
00000000004d3338	adrp	x8, 1271 ; 0x9ca000
00000000004d333c	add	x8, x8, #0x890
00000000004d3340	str	x8, [x0], #0x8
00000000004d3344	bl	__Z13DeleteAndNullI16ccTransform_ImplEvRPT_
00000000004d3348	mov	x0, x19
00000000004d334c	ldp	x29, x30, [sp, #0x10]
00000000004d3350	ldp	x20, x19, [sp], #0x20
00000000004d3354	b	0x889280 ; symbol stub for: __ZdlPv
```

### `ccTransformWithTemplate::AtomsModified_Before() const`

- **符号原名**：`__ZNK23ccTransformWithTemplate20AtomsModified_BeforeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000004d33b0	ldr	x9, [x0, #0x8]
00000000004d33b4	add	x0, x9, #0x3c0
00000000004d33b8	add	x1, x9, #0x770
00000000004d33bc	mov	w2, #-0x1
00000000004d33c0	b	__Z15ccApplyMapToSetIiE5ccSetRKS0_RKNSt3__16vectorIT_NS3_9allocatorIS5_EEEEi
```

### `ccTransformWithTemplate::BondsModified_Before() const`

- **符号原名**：`__ZNK23ccTransformWithTemplate20BondsModified_BeforeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000004d33c4	ldr	x9, [x0, #0x8]
00000000004d33c8	add	x0, x9, #0x418
00000000004d33cc	add	x1, x9, #0x770
00000000004d33d0	mov	w2, #-0x1
00000000004d33d4	b	__Z15ccApplyMapToSetIiE5ccSetRKS0_RKNSt3__16vectorIT_NS3_9allocatorIS5_EEEEi
```

