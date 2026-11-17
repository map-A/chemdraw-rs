# 类反汇编规范：`ReactionAPI`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ReactionAPI::AddReactant(DocumentMac&, CDXDocument const&) const` | 11 | Medium |
| `ReactionAPI::AddProduct(DocumentMac&, CDXDocument const&) const` | 11 | Medium |
| `ReactionAPI::AddReagent(DocumentMac&, CDXDocument const&) const` | 11 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ReactionAPI::AddReactant(DocumentMac&, CDXDocument const&) const`

- **符号原名**：`__ZNK11ReactionAPI11AddReactantER11DocumentMacRK11CDXDocument`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000000027bc	sub	sp, sp, #0x20
00000000000027c0	stp	x29, x30, [sp, #0x10]
00000000000027c4	add	x29, sp, #0x10
00000000000027c8	adrp	x8, 1657 ; 0x67b000
00000000000027cc	add	x8, x8, #0x420
00000000000027d0	str	x8, [sp, #0x8]
00000000000027d4	add	x0, sp, #0x8
00000000000027d8	bl	__ZNK12_GLOBAL__N_126AddReactionComponentHelper3AddER11DocumentMacRK11CDXDocument
00000000000027dc	ldp	x29, x30, [sp, #0x10]
00000000000027e0	add	sp, sp, #0x20
00000000000027e4	ret
```

### `ReactionAPI::AddProduct(DocumentMac&, CDXDocument const&) const`

- **符号原名**：`__ZNK11ReactionAPI10AddProductER11DocumentMacRK11CDXDocument`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
0000000000002fd8	sub	sp, sp, #0x20
0000000000002fdc	stp	x29, x30, [sp, #0x10]
0000000000002fe0	add	x29, sp, #0x10
0000000000002fe4	adrp	x8, 1657 ; 0x67b000
0000000000002fe8	add	x8, x8, #0x4d0
0000000000002fec	str	x8, [sp, #0x8]
0000000000002ff0	add	x0, sp, #0x8
0000000000002ff4	bl	__ZNK12_GLOBAL__N_126AddReactionComponentHelper3AddER11DocumentMacRK11CDXDocument
0000000000002ff8	ldp	x29, x30, [sp, #0x10]
0000000000002ffc	add	sp, sp, #0x20
0000000000003000	ret
```

### `ReactionAPI::AddReagent(DocumentMac&, CDXDocument const&) const`

- **符号原名**：`__ZNK11ReactionAPI10AddReagentER11DocumentMacRK11CDXDocument`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
0000000000003008	sub	sp, sp, #0x20
000000000000300c	stp	x29, x30, [sp, #0x10]
0000000000003010	add	x29, sp, #0x10
0000000000003014	adrp	x8, 1656 ; 0x67b000
0000000000003018	add	x8, x8, #0x530
000000000000301c	str	x8, [sp, #0x8]
0000000000003020	add	x0, sp, #0x8
0000000000003024	bl	__ZNK12_GLOBAL__N_126AddReactionComponentHelper3AddER11DocumentMacRK11CDXDocument
0000000000003028	ldp	x29, x30, [sp, #0x10]
000000000000302c	add	sp, sp, #0x20
0000000000003030	ret
```

