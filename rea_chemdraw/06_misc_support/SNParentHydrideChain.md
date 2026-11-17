# 类反汇编规范：`SNParentHydrideChain`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNParentHydrideChain::SNParentHydrideChain(SNNamedObject const*, ccSet const&, molecularBaseType)` | 9 | Medium |
| `SNParentHydrideChain::SNParentHydrideChain(SNNamedObject const*, ccSet const&, molecularBaseType)` | 9 | Medium |
| `SNParentHydrideChain::SNParentHydrideChain(SNNamedObject const*, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, molecularBaseType)` | 9 | Medium |
| `SNParentHydrideChain::SNParentHydrideChain(SNNamedObject const*, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, molecularBaseType)` | 9 | Medium |
| `SNParentHydrideChain::~SNParentHydrideChain()` | 1 | Trivial/Inline |
| `SNParentHydrideChain::~SNParentHydrideChain()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNParentHydrideChain::SNParentHydrideChain(SNNamedObject const*, ccSet const&, molecularBaseType)`

- **符号原名**：`__ZN20SNParentHydrideChainC2EPK13SNNamedObjectRK5ccSet17molecularBaseType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
0000000000387188	stp	x29, x30, [sp, #-0x10]!
000000000038718c	mov	x29, sp
0000000000387190	bl	__ZN15SNParentHydrideC2EPK13SNNamedObjectRK5ccSet17molecularBaseType
0000000000387194	adrp	x8, 1600 ; 0x9c7000
0000000000387198	add	x8, x8, #0x500
000000000038719c	add	x8, x8, #0x10
00000000003871a0	str	x8, [x0]
00000000003871a4	ldp	x29, x30, [sp], #0x10
00000000003871a8	ret
```

### `SNParentHydrideChain::SNParentHydrideChain(SNNamedObject const*, ccSet const&, molecularBaseType)`

- **符号原名**：`__ZN20SNParentHydrideChainC1EPK13SNNamedObjectRK5ccSet17molecularBaseType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000003871ac	stp	x29, x30, [sp, #-0x10]!
00000000003871b0	mov	x29, sp
00000000003871b4	bl	__ZN15SNParentHydrideC2EPK13SNNamedObjectRK5ccSet17molecularBaseType
00000000003871b8	adrp	x8, 1600 ; 0x9c7000
00000000003871bc	add	x8, x8, #0x500
00000000003871c0	add	x8, x8, #0x10
00000000003871c4	str	x8, [x0]
00000000003871c8	ldp	x29, x30, [sp], #0x10
00000000003871cc	ret
```

### `SNParentHydrideChain::SNParentHydrideChain(SNNamedObject const*, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, molecularBaseType)`

- **符号原名**：`__ZN20SNParentHydrideChainC2EPK13SNNamedObjectRKNSt3__16vectorINS4_IiNS3_9allocatorIiEEEENS5_IS7_EEEE17molecularBaseType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000003871d0	stp	x29, x30, [sp, #-0x10]!
00000000003871d4	mov	x29, sp
00000000003871d8	bl	__ZN15SNParentHydrideC2EPK13SNNamedObjectRKNSt3__16vectorINS4_IiNS3_9allocatorIiEEEENS5_IS7_EEEE17molecularBaseType
00000000003871dc	adrp	x8, 1600 ; 0x9c7000
00000000003871e0	add	x8, x8, #0x500
00000000003871e4	add	x8, x8, #0x10
00000000003871e8	str	x8, [x0]
00000000003871ec	ldp	x29, x30, [sp], #0x10
00000000003871f0	ret
```

### `SNParentHydrideChain::SNParentHydrideChain(SNNamedObject const*, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, molecularBaseType)`

- **符号原名**：`__ZN20SNParentHydrideChainC1EPK13SNNamedObjectRKNSt3__16vectorINS4_IiNS3_9allocatorIiEEEENS5_IS7_EEEE17molecularBaseType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000003871f4	stp	x29, x30, [sp, #-0x10]!
00000000003871f8	mov	x29, sp
00000000003871fc	bl	__ZN15SNParentHydrideC2EPK13SNNamedObjectRKNSt3__16vectorINS4_IiNS3_9allocatorIiEEEENS5_IS7_EEEE17molecularBaseType
0000000000387200	adrp	x8, 1600 ; 0x9c7000
0000000000387204	add	x8, x8, #0x500
0000000000387208	add	x8, x8, #0x10
000000000038720c	str	x8, [x0]
0000000000387210	ldp	x29, x30, [sp], #0x10
0000000000387214	ret
```

### `SNParentHydrideChain::~SNParentHydrideChain()`

- **符号原名**：`__ZN20SNParentHydrideChainD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000038721c	stp	x29, x30, [sp, #-0x10]!
0000000000387220	mov	x29, sp
0000000000387224	bl	__ZN15SNParentHydrideD2Ev
0000000000387228	ldp	x29, x30, [sp], #0x10
000000000038722c	b	0x889280 ; symbol stub for: __ZdlPv
```

