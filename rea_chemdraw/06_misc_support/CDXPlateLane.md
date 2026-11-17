# 类反汇编规范：`CDXPlateLane`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXPlateLane::CDXPlateLane(unsigned short, int)` | 9 | Medium |
| `CDXPlateLane::CDXPlateLane(CDXPlateLane const&)` | 9 | Medium |
| `CDXPlateLane::~CDXPlateLane()` | 1 | Trivial/Inline |
| `CDXPlateLane::~CDXPlateLane()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXPlateLane::CDXPlateLane(unsigned short, int)`

- **符号原名**：`__ZN12CDXPlateLaneC2Eti`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000004cd458	stp	x29, x30, [sp, #-0x10]!
00000000004cd45c	mov	x29, sp
00000000004cd460	bl	__ZN16CDXGraphicObjectC2Eti
00000000004cd464	adrp	x8, 1277 ; 0x9ca000
00000000004cd468	add	x8, x8, #0x580
00000000004cd46c	add	x8, x8, #0x10
00000000004cd470	str	x8, [x0]
00000000004cd474	ldp	x29, x30, [sp], #0x10
00000000004cd478	ret
```

### `CDXPlateLane::CDXPlateLane(CDXPlateLane const&)`

- **符号原名**：`__ZN12CDXPlateLaneC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000004cd47c	stp	x29, x30, [sp, #-0x10]!
00000000004cd480	mov	x29, sp
00000000004cd484	bl	__ZN16CDXGraphicObjectC2ERKS_
00000000004cd488	adrp	x8, 1277 ; 0x9ca000
00000000004cd48c	add	x8, x8, #0x580
00000000004cd490	add	x8, x8, #0x10
00000000004cd494	str	x8, [x0]
00000000004cd498	ldp	x29, x30, [sp], #0x10
00000000004cd49c	ret
```

