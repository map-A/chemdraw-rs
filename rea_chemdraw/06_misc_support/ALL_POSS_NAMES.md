# 类反汇编规范：`ALL_POSS_NAMES`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ALL_POSS_NAMES::~ALL_POSS_NAMES()` | 15 | Medium |
| `ALL_POSS_NAMES::ALL_POSS_NAMES(std::__1::pair<std::__1::list<FUSIONLOCANTS, std::__1::allocator<FUSIONLOCANTS>>, std::__1::map<COMPONENT_CANDIDATE*, std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>, std::__1::less<COMPONENT_CANDIDATE*>, std::__1::allocator<std::__1::pair<COMPONENT_CANDIDATE* const, std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>>>>>, std::__1::list<FUSIONLOCANTS, std::__1::allocator<FUSIONLOCANTS>> const&)` | 30 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ALL_POSS_NAMES::ALL_POSS_NAMES(std::__1::pair<std::__1::list<FUSIONLOCANTS, std::__1::allocator<FUSIONLOCANTS>>, std::__1::map<COMPONENT_CANDIDATE*, std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>, std::__1::less<COMPONENT_CANDIDATE*>, std::__1::allocator<std::__1::pair<COMPONENT_CANDIDATE* const, std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>>>>>, std::__1::list<FUSIONLOCANTS, std::__1::allocator<FUSIONLOCANTS>> const&)`

- **符号原名**：`__ZN14ALL_POSS_NAMESC2ENSt3__14pairINS0_4listI13FUSIONLOCANTSNS0_9allocatorIS3_EEEENS0_3mapIP19COMPONENT_CANDIDATENS0_6vectorIS9_NS4_IS9_EEEENS0_4lessIS9_EENS4_INS1_IKS9_SC_EEEEEEEERKS6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000058298c	stp	x22, x21, [sp, #-0x30]!
0000000000582990	stp	x20, x19, [sp, #0x10]
0000000000582994	stp	x29, x30, [sp, #0x20]
0000000000582998	add	x29, sp, #0x20
000000000058299c	mov	x20, x2
00000000005829a0	mov	x19, x0
00000000005829a4	stp	x0, x0, [x0]
00000000005829a8	mov	x8, x0
00000000005829ac	str	xzr, [x8, #0x20]!
00000000005829b0	stp	xzr, x8, [x0, #0x10]
00000000005829b4	add	x21, x0, #0x30
00000000005829b8	stp	xzr, x21, [x0, #0x28]
00000000005829bc	stp	x21, xzr, [x0, #0x38]
00000000005829c0	bl	__ZNSt3__14pairINS_4listI13FUSIONLOCANTSNS_9allocatorIS2_EEEENS_3mapIP19COMPONENT_CANDIDATENS_6vectorIS8_NS3_IS8_EEEENS_4lessIS8_EENS3_INS0_IKS8_SB_EEEEEEEaSB8ue170006ERKSI_
00000000005829c4	ldr	x1, [x20, #0x8]
00000000005829c8	mov	x0, x21
00000000005829cc	mov	x2, x20
00000000005829d0	bl	__ZNSt3__14listI13FUSIONLOCANTSNS_9allocatorIS1_EEE22__assign_with_sentinelB8ue170006INS_21__list_const_iteratorIS1_PvEES8_EEvT_T0_
00000000005829d4	mov	x0, x19
00000000005829d8	ldp	x29, x30, [sp, #0x20]
00000000005829dc	ldp	x20, x19, [sp, #0x10]
00000000005829e0	ldp	x22, x21, [sp], #0x30
00000000005829e4	ret
00000000005829e8	mov	x20, x0
00000000005829ec	mov	x0, x21
00000000005829f0	bl	__ZNSt3__110__list_impI13FUSIONLOCANTSNS_9allocatorIS1_EEE5clearEv
00000000005829f4	mov	x0, x19
00000000005829f8	bl	__ZNSt3__14pairINS_4listI13FUSIONLOCANTSNS_9allocatorIS2_EEEENS_3mapIP19COMPONENT_CANDIDATENS_6vectorIS8_NS3_IS8_EEEENS_4lessIS8_EENS3_INS0_IKS8_SB_EEEEEEED1Ev
00000000005829fc	mov	x0, x20
0000000000582a00	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ALL_POSS_NAMES::~ALL_POSS_NAMES()`

- **符号原名**：`__ZN14ALL_POSS_NAMESD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000057f2a4	stp	x20, x19, [sp, #-0x20]!
000000000057f2a8	stp	x29, x30, [sp, #0x10]
000000000057f2ac	add	x29, sp, #0x10
000000000057f2b0	mov	x19, x0
000000000057f2b4	add	x0, x0, #0x30
000000000057f2b8	bl	__ZNSt3__110__list_impI13FUSIONLOCANTSNS_9allocatorIS1_EEE5clearEv
000000000057f2bc	add	x0, x19, #0x18
000000000057f2c0	ldr	x1, [x19, #0x20]
000000000057f2c4	bl	__ZNSt3__16__treeINS_12__value_typeIP19COMPONENT_CANDIDATENS_6vectorIS3_NS_9allocatorIS3_EEEEEENS_19__map_value_compareIS3_S8_NS_4lessIS3_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000057f2c8	mov	x0, x19
000000000057f2cc	bl	__ZNSt3__110__list_impI13FUSIONLOCANTSNS_9allocatorIS1_EEE5clearEv
000000000057f2d0	mov	x0, x19
000000000057f2d4	ldp	x29, x30, [sp, #0x10]
000000000057f2d8	ldp	x20, x19, [sp], #0x20
000000000057f2dc	ret
```

