# 类反汇编规范：`GUIPreloadRunner`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `GUIPreloadRunner::SStartGUIPreload()` | 9 | Medium |
| `GUIPreloadRunner::HandleTransaction(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, boost::any, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, boost::any>>>&)` | 42 | Complex |
| `GUIPreloadRunner::~GUIPreloadRunner()` | 1 | Trivial/Inline |
| `GUIPreloadRunner::~GUIPreloadRunner()` | 5 | Medium |
| `GUIPreloadRunner::GetThreadName() const` | 4 | Trivial/Inline |
| `GUIPreloadRunner::GetVariation() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `GUIPreloadRunner::HandleTransaction(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, boost::any, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, boost::any>>>&)`

- **符号原名**：`__ZN16GUIPreloadRunner17HandleTransactionERNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEN5boost3anyENS0_4lessIS7_EENS5_INS0_4pairIKS7_S9_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
00000000004bef88	sub	sp, sp, #0x50
00000000004bef8c	stp	x20, x19, [sp, #0x30]
00000000004bef90	stp	x29, x30, [sp, #0x40]
00000000004bef94	add	x29, sp, #0x40
00000000004bef98	mov	x19, x1
00000000004bef9c	adrp	x1, 346 ; 0x618000
00000000004befa0	add	x1, x1, #0xbaa ; literal pool for: "kEnumeratedCommandKey"
00000000004befa4	add	x20, sp, #0x8
00000000004befa8	add	x0, sp, #0x8
00000000004befac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004befb0	stur	x20, [x29, #-0x18]
00000000004befb4	adrp	x2, 444 ; 0x67a000
00000000004befb8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004befbc	add	x1, sp, #0x8
00000000004befc0	sub	x3, x29, #0x18
00000000004befc4	add	x4, sp, #0x20
00000000004befc8	mov	x0, x19
00000000004befcc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000004befd0	add	x0, x0, #0x38
00000000004befd4	bl	__ZN5boost8any_castIiEET_RNS_3anyE
00000000004befd8	mov	x19, x0
00000000004befdc	ldrsb	w8, [sp, #0x1f]
00000000004befe0	tbz	w8, #0x1f, 0x4befec
00000000004befe4	ldr	x0, [sp, #0x8]
00000000004befe8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004befec	mov	w8, #0x86a0
00000000004beff0	movk	w8, #0x1, lsl #16
00000000004beff4	cmp	w19, w8
00000000004beff8	b.ne	0x4bf000
00000000004beffc	bl	__ZN14ToolbarContext7Context16SPreloadGraphicsEv
00000000004bf000	mov	w0, #0x0
00000000004bf004	ldp	x29, x30, [sp, #0x40]
00000000004bf008	ldp	x20, x19, [sp, #0x30]
00000000004bf00c	add	sp, sp, #0x50
00000000004bf010	ret
00000000004bf014	mov	x19, x0
00000000004bf018	ldrsb	w8, [sp, #0x1f]
00000000004bf01c	tbz	w8, #0x1f, 0x4bf028
00000000004bf020	ldr	x0, [sp, #0x8]
00000000004bf024	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bf028	mov	x0, x19
00000000004bf02c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `GUIPreloadRunner::SStartGUIPreload()`

- **符号原名**：`__ZN16GUIPreloadRunner16SStartGUIPreloadEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000004beec4	stp	x29, x30, [sp, #-0x10]!
00000000004beec8	mov	x29, sp
00000000004beecc	bl	__ZN5boost6detail6thread9singletonI16GUIPreloadRunnerE8instanceEv
00000000004beed0	ldr	x8, [x0]
00000000004beed4	ldr	x2, [x8, #0x18]
00000000004beed8	mov	w1, #0x86a0
00000000004beedc	movk	w1, #0x1, lsl #16
00000000004beee0	ldp	x29, x30, [sp], #0x10
00000000004beee4	br	x2
```

### `GUIPreloadRunner::~GUIPreloadRunner()`

- **符号原名**：`__ZN16GUIPreloadRunnerD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004c7a28	stp	x29, x30, [sp, #-0x10]!
00000000004c7a2c	mov	x29, sp
00000000004c7a30	bl	__ZN18csMonoThreadRunnerD2Ev
00000000004c7a34	ldp	x29, x30, [sp], #0x10
00000000004c7a38	b	0x5759a4 ; symbol stub for: __ZdlPv
```

