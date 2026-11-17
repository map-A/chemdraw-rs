# 类反汇编规范：`SNNamedObjectBridge`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNNamedObjectBridge::SNNamedObjectBridge(ccMolecule const*, SNNamedObject const*, ccSet const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, int, SNParentHydride const*)` | 18 | Medium |
| `SNNamedObjectBridge::SNNamedObjectBridge(ccMolecule const*, SNNamedObject const*, ccSet const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, int, SNParentHydride const*)` | 18 | Medium |
| `SNNamedObjectBridge::GetBridgeProperties() const` | 2 | Trivial/Inline |
| `SNNamedObjectBridge::~SNNamedObjectBridge()` | 1 | Trivial/Inline |
| `SNNamedObjectBridge::~SNNamedObjectBridge()` | 5 | Medium |
| `SNNamedObjectBridge::GetParentBaseChain() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNNamedObjectBridge::SNNamedObjectBridge(ccMolecule const*, SNNamedObject const*, ccSet const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, int, SNParentHydride const*)`

- **符号原名**：`__ZN19SNNamedObjectBridgeC2EPK10ccMoleculePK13SNNamedObjectRK5ccSetS8_RKNSt3__16vectorIiNS9_9allocatorIiEEEESF_SF_SF_iPK15SNParentHydride`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000008468c	sub	sp, sp, #0x30
0000000000084690	stp	x20, x19, [sp, #0x10]
0000000000084694	stp	x29, x30, [sp, #0x20]
0000000000084698	add	x29, sp, #0x20
000000000008469c	ldr	x19, [x29, #0x20]
00000000000846a0	ldr	w20, [x29, #0x18]
00000000000846a4	ldr	x8, [x29, #0x10]
00000000000846a8	str	x8, [sp]
00000000000846ac	bl	__ZN24SNNamedObjectSubstituentC2EPK10ccMoleculePK13SNNamedObjectRK5ccSetS8_RKNSt3__16vectorIiNS9_9allocatorIiEEEESF_SF_SF_
00000000000846b0	adrp	x8, 2362 ; 0x9be000
00000000000846b4	add	x8, x8, #0x98
00000000000846b8	str	x8, [x0]
00000000000846bc	str	w20, [x0, #0xea0]
00000000000846c0	str	x19, [x0, #0xea8]
00000000000846c4	ldp	x29, x30, [sp, #0x20]
00000000000846c8	ldp	x20, x19, [sp, #0x10]
00000000000846cc	add	sp, sp, #0x30
00000000000846d0	ret
```

### `SNNamedObjectBridge::SNNamedObjectBridge(ccMolecule const*, SNNamedObject const*, ccSet const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, int, SNParentHydride const*)`

- **符号原名**：`__ZN19SNNamedObjectBridgeC1EPK10ccMoleculePK13SNNamedObjectRK5ccSetS8_RKNSt3__16vectorIiNS9_9allocatorIiEEEESF_SF_SF_iPK15SNParentHydride`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000084888	sub	sp, sp, #0x30
000000000008488c	stp	x20, x19, [sp, #0x10]
0000000000084890	stp	x29, x30, [sp, #0x20]
0000000000084894	add	x29, sp, #0x20
0000000000084898	ldr	x19, [x29, #0x20]
000000000008489c	ldr	w20, [x29, #0x18]
00000000000848a0	ldr	x8, [x29, #0x10]
00000000000848a4	str	x8, [sp]
00000000000848a8	bl	__ZN24SNNamedObjectSubstituentC2EPK10ccMoleculePK13SNNamedObjectRK5ccSetS8_RKNSt3__16vectorIiNS9_9allocatorIiEEEESF_SF_SF_
00000000000848ac	adrp	x8, 2362 ; 0x9be000
00000000000848b0	add	x8, x8, #0x98
00000000000848b4	str	x8, [x0]
00000000000848b8	str	w20, [x0, #0xea0]
00000000000848bc	str	x19, [x0, #0xea8]
00000000000848c0	ldp	x29, x30, [sp, #0x20]
00000000000848c4	ldp	x20, x19, [sp, #0x10]
00000000000848c8	add	sp, sp, #0x30
00000000000848cc	ret
```

### `SNNamedObjectBridge::~SNNamedObjectBridge()`

- **符号原名**：`__ZN19SNNamedObjectBridgeD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000000861f8	stp	x29, x30, [sp, #-0x10]!
00000000000861fc	mov	x29, sp
0000000000086200	bl	__ZN19SNNamedObjectSubsetD2Ev
0000000000086204	ldp	x29, x30, [sp], #0x10
0000000000086208	b	0x889280 ; symbol stub for: __ZdlPv
```

