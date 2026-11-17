# 类反汇编规范：`ccAtomPaths`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccAtomPaths::operator=(ccAtomPaths const&)` | 17 | Medium |
| `ccAtomPaths::~ccAtomPaths()` | 1 | Trivial/Inline |
| `ccAtomPaths::~ccAtomPaths()` | 5 | Medium |
| `ccAtomPaths::~ccAtomPaths()` | 34 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccAtomPaths::~ccAtomPaths()`

- **符号原名**：`__ZN11ccAtomPathsD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
000000000010d5b4	stp	x22, x21, [sp, #-0x30]!
000000000010d5b8	stp	x20, x19, [sp, #0x10]
000000000010d5bc	stp	x29, x30, [sp, #0x20]
000000000010d5c0	add	x29, sp, #0x20
000000000010d5c4	mov	x19, x0
000000000010d5c8	adrp	x8, 2227 ; 0x9c0000
000000000010d5cc	add	x8, x8, #0x1c0
000000000010d5d0	add	x8, x8, #0x10
000000000010d5d4	str	x8, [x0]
000000000010d5d8	ldp	x20, x8, [x0, #0x8]
000000000010d5dc	cmp	x20, x8
000000000010d5e0	b.eq	0x10d618
000000000010d5e4	ldr	x21, [x20]
000000000010d5e8	cbz	x21, 0x10d608
000000000010d5ec	add	x0, x21, #0x68
000000000010d5f0	bl	__ZN5ccSetD1Ev
000000000010d5f4	add	x0, x21, #0x10
000000000010d5f8	bl	__ZN5ccSetD1Ev
000000000010d5fc	mov	x0, x21
000000000010d600	bl	0x889280 ; symbol stub for: __ZdlPv
000000000010d604	ldr	x8, [x19, #0x10]
000000000010d608	add	x20, x20, #0x8
000000000010d60c	cmp	x20, x8
000000000010d610	b.ne	0x10d5e4
000000000010d614	ldr	x20, [x19, #0x8]
000000000010d618	cbz	x20, 0x10d628
000000000010d61c	str	x20, [x19, #0x10]
000000000010d620	mov	x0, x20
000000000010d624	bl	0x889280 ; symbol stub for: __ZdlPv
000000000010d628	mov	x0, x19
000000000010d62c	ldp	x29, x30, [sp, #0x20]
000000000010d630	ldp	x20, x19, [sp, #0x10]
000000000010d634	ldp	x22, x21, [sp], #0x30
000000000010d638	ret
```

### `ccAtomPaths::operator=(ccAtomPaths const&)`

- **符号原名**：`__ZN11ccAtomPathsaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000010c73c	stp	x20, x19, [sp, #-0x20]!
000000000010c740	stp	x29, x30, [sp, #0x10]
000000000010c744	add	x29, sp, #0x10
000000000010c748	mov	x20, x1
000000000010c74c	mov	x19, x0
000000000010c750	bl	__Z26csEraseContainerOfPointersI11ccAtomPathsEvRT_
000000000010c754	cmp	x19, x20
000000000010c758	b.eq	0x10c770
000000000010c75c	add	x0, x19, #0x8
000000000010c760	ldp	x1, x2, [x20, #0x8]
000000000010c764	sub	x8, x2, x1
000000000010c768	asr	x3, x8, #3
000000000010c76c	bl	__ZNSt3__16vectorIP10ccAtomPathNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
000000000010c770	mov	x0, x19
000000000010c774	ldp	x29, x30, [sp, #0x10]
000000000010c778	ldp	x20, x19, [sp], #0x20
000000000010c77c	ret
```

### `ccAtomPaths::~ccAtomPaths()`

- **符号原名**：`__ZN11ccAtomPathsD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000010d3a8	stp	x29, x30, [sp, #-0x10]!
000000000010d3ac	mov	x29, sp
000000000010d3b0	bl	__ZN11ccAtomPathsD2Ev
000000000010d3b4	ldp	x29, x30, [sp], #0x10
000000000010d3b8	b	0x889280 ; symbol stub for: __ZdlPv
```

