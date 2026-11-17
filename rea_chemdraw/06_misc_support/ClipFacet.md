# 类反汇编规范：`ClipFacet`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ClipFacet::~ClipFacet()` | 14 | Medium |
| `ClipFacet::ClipFacet()` | 27 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ClipFacet::ClipFacet()`

- **符号原名**：`__ZN9ClipFacetC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
0000000000550fcc	stp	x22, x21, [sp, #-0x30]!
0000000000550fd0	stp	x20, x19, [sp, #0x10]
0000000000550fd4	stp	x29, x30, [sp, #0x20]
0000000000550fd8	add	x29, sp, #0x20
0000000000550fdc	mov	x19, x0
0000000000550fe0	mov	x21, x0
0000000000550fe4	str	xzr, [x21, #0x18]!
0000000000550fe8	mov	x8, #-0x1
0000000000550fec	stp	x8, x8, [x0]
0000000000550ff0	str	w8, [x0, #0x10]
0000000000550ff4	stp	xzr, xzr, [x0, #0x20]
0000000000550ff8	add	x0, x0, #0x40
0000000000550ffc	stp	x8, x8, [x19, #0x30]
0000000000551000	mov	w1, #-0x1
0000000000551004	bl	__ZN5ccSetC1Ei
0000000000551008	mov	x0, x19
000000000055100c	ldp	x29, x30, [sp, #0x20]
0000000000551010	ldp	x20, x19, [sp, #0x10]
0000000000551014	ldp	x22, x21, [sp], #0x30
0000000000551018	ret
000000000055101c	mov	x20, x0
0000000000551020	ldrsb	w8, [x19, #0x2f]
0000000000551024	tbz	w8, #0x1f, 0x551030
0000000000551028	ldr	x0, [x21]
000000000055102c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000551030	mov	x0, x20
0000000000551034	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ClipFacet::~ClipFacet()`

- **符号原名**：`__ZN9ClipFacetD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000054e564	stp	x20, x19, [sp, #-0x20]!
000000000054e568	stp	x29, x30, [sp, #0x10]
000000000054e56c	add	x29, sp, #0x10
000000000054e570	mov	x19, x0
000000000054e574	add	x0, x0, #0x40
000000000054e578	bl	__ZN5ccSetD1Ev
000000000054e57c	ldrsb	w8, [x19, #0x2f]
000000000054e580	tbz	w8, #0x1f, 0x54e58c
000000000054e584	ldr	x0, [x19, #0x18]
000000000054e588	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054e58c	mov	x0, x19
000000000054e590	ldp	x29, x30, [sp, #0x10]
000000000054e594	ldp	x20, x19, [sp], #0x20
000000000054e598	ret
```

