# 类反汇编规范：`csThrottledFeature`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csThrottledFeature::FeatureName() const` | 11 | Medium |
| `csThrottledFeature::VersionNumber() const` | 2 | Trivial/Inline |
| `csThrottledFeature::~csThrottledFeature()` | 16 | Medium |
| `csThrottledFeature::~csThrottledFeature()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csThrottledFeature::~csThrottledFeature()`

- **符号原名**：`__ZN18csThrottledFeatureD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000002bb090	stp	x20, x19, [sp, #-0x20]!
00000000002bb094	stp	x29, x30, [sp, #0x10]
00000000002bb098	add	x29, sp, #0x10
00000000002bb09c	mov	x19, x0
00000000002bb0a0	adrp	x8, 1800 ; 0x9c3000
00000000002bb0a4	add	x8, x8, #0xbc0
00000000002bb0a8	add	x8, x8, #0x10
00000000002bb0ac	str	x8, [x0]
00000000002bb0b0	ldrsb	w8, [x0, #0x1f]
00000000002bb0b4	tbz	w8, #0x1f, 0x2bb0c0
00000000002bb0b8	ldr	x0, [x19, #0x8]
00000000002bb0bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb0c0	mov	x0, x19
00000000002bb0c4	ldp	x29, x30, [sp, #0x10]
00000000002bb0c8	ldp	x20, x19, [sp], #0x20
00000000002bb0cc	ret
```

### `csThrottledFeature::~csThrottledFeature()`

- **符号原名**：`__ZN18csThrottledFeatureD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000002bb0d0	stp	x20, x19, [sp, #-0x20]!
00000000002bb0d4	stp	x29, x30, [sp, #0x10]
00000000002bb0d8	add	x29, sp, #0x10
00000000002bb0dc	mov	x19, x0
00000000002bb0e0	adrp	x8, 1800 ; 0x9c3000
00000000002bb0e4	add	x8, x8, #0xbc0
00000000002bb0e8	add	x8, x8, #0x10
00000000002bb0ec	str	x8, [x0]
00000000002bb0f0	ldrsb	w8, [x0, #0x1f]
00000000002bb0f4	tbz	w8, #0x1f, 0x2bb100
00000000002bb0f8	ldr	x0, [x19, #0x8]
00000000002bb0fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb100	mov	x0, x19
00000000002bb104	ldp	x29, x30, [sp, #0x10]
00000000002bb108	ldp	x20, x19, [sp], #0x20
00000000002bb10c	b	0x889280 ; symbol stub for: __ZdlPv
```

### `csThrottledFeature::FeatureName() const`

- **符号原名**：`__ZNK18csThrottledFeature11FeatureNameEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000002bb05c	ldrsb	w9, [x0, #0x1f]
00000000002bb060	tbnz	w9, #0x1f, 0x2bb07c
00000000002bb064	add	x9, x0, #0x8
00000000002bb068	ldr	q0, [x9]
00000000002bb06c	str	q0, [x8]
00000000002bb070	ldr	x9, [x9, #0x10]
00000000002bb074	str	x9, [x8, #0x10]
00000000002bb078	ret
00000000002bb07c	ldp	x1, x2, [x0, #0x8]
00000000002bb080	mov	x0, x8
00000000002bb084	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

