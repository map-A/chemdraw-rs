# 类反汇编规范：`csMonoThreadRunner`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：18

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csMonoThreadRunner::start()` | 24 | Medium |
| `csMonoThreadRunner::SMulticastSimpleMessage(long)` | 90 | Complex |
| `csMonoThreadRunner::SQuitAllRunners()` | 137 | Complex |
| `csMonoThreadRunner::AddSimpleMessage(long)` | 108 | Complex |
| `csMonoThreadRunner::AddTransaction(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, boost::any, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, boost::any>>>&, bool)` | 138 | Complex |
| `csMonoThreadRunner::run()` | 169 | Complex |
| `csMonoThreadRunner::WaitForQuit()` | 46 | Complex |
| `csMonoThreadRunner::TimerTick()` | 132 | Complex |
| `csMonoThreadRunner::csMonoThreadRunner()` | 49 | Complex |
| `csMonoThreadRunner::AddToRunnerList()` | 94 | Complex |
| `csMonoThreadRunner::RemoveFromRunnerList()` | 89 | Complex |
| `csMonoThreadRunner::~csMonoThreadRunner()` | 31 | Medium |
| `csMonoThreadRunner::~csMonoThreadRunner()` | 1 | Trivial/Inline |
| `csMonoThreadRunner::~csMonoThreadRunner()` | 1 | Trivial/Inline |
| `csMonoThreadRunner::GetThreadName() const` | 4 | Trivial/Inline |
| `csMonoThreadRunner::GetVariation() const` | 2 | Trivial/Inline |
| `csMonoThreadRunner::HandleOutgoingTransaction(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, boost::any, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, boost::any>>>&)` | 2 | Trivial/Inline |
| `csMonoThreadRunner::HandleQuitting()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csMonoThreadRunner::run()`

- **符号原名**：`__ZN18csMonoThreadRunner3runEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：169 行

```asm
000000000010c71c	sub	sp, sp, #0xb0
000000000010c720	stp	x28, x27, [sp, #0x50]
000000000010c724	stp	x26, x25, [sp, #0x60]
000000000010c728	stp	x24, x23, [sp, #0x70]
000000000010c72c	stp	x22, x21, [sp, #0x80]
000000000010c730	stp	x20, x19, [sp, #0x90]
000000000010c734	stp	x29, x30, [sp, #0xa0]
000000000010c738	add	x29, sp, #0xa0
000000000010c73c	mov	x19, x0
000000000010c740	ldr	x8, [x0]
000000000010c744	ldr	x8, [x8, #0x50]
000000000010c748	blr	x8
000000000010c74c	ldrb	w8, [x19, #0x188]
000000000010c750	cbz	w8, 0x10c794
000000000010c754	ldr	x8, [x19]
000000000010c758	ldr	x8, [x8, #0x40]
000000000010c75c	mov	x0, x19
000000000010c760	blr	x8
000000000010c764	ldr	x8, [x19]
000000000010c768	ldr	x8, [x8, #0x48]
000000000010c76c	mov	x0, x19
000000000010c770	blr	x8
000000000010c774	ldp	x29, x30, [sp, #0xa0]
000000000010c778	ldp	x20, x19, [sp, #0x90]
000000000010c77c	ldp	x22, x21, [sp, #0x80]
000000000010c780	ldp	x24, x23, [sp, #0x70]
000000000010c784	ldp	x26, x25, [sp, #0x60]
000000000010c788	ldp	x28, x27, [sp, #0x50]
000000000010c78c	add	sp, sp, #0xb0
000000000010c790	ret
000000000010c794	add	x8, sp, #0x38
000000000010c798	add	x28, x8, #0x8
000000000010c79c	add	x27, x19, #0x98
000000000010c7a0	add	x20, x19, #0x68
000000000010c7a4	add	x21, x19, #0x118
000000000010c7a8	add	x8, sp, #0x10
000000000010c7ac	add	x22, x8, #0x8
000000000010c7b0	add	x24, x19, #0xd8
000000000010c7b4	add	x23, x19, #0x80
000000000010c7b8	adrp	x25, 1292 ; 0x618000
000000000010c7bc	add	x25, x25, #0xbc0 ; literal pool for: "run(): MonoThread ignored exception: "
000000000010c7c0	stp	xzr, xzr, [x28]
000000000010c7c4	str	x28, [sp, #0x38]
000000000010c7c8	str	x27, [sp, #0x28]
000000000010c7cc	strb	wzr, [sp, #0x30]
000000000010c7d0	add	x0, sp, #0x28
000000000010c7d4	bl	__ZN5boost11unique_lockINS_5mutexEE4lockEv
000000000010c7d8	ldr	x8, [x19, #0x78]
000000000010c7dc	cbnz	x8, 0x10c7ec
000000000010c7e0	add	x1, sp, #0x28
000000000010c7e4	mov	x0, x21
000000000010c7e8	bl	__ZN5boost22condition_variable_any4waitINS_11unique_lockINS_5mutexEEEEEvRT_
000000000010c7ec	ldrb	w8, [x19, #0x188]
000000000010c7f0	cbz	w8, 0x10c814
000000000010c7f4	add	x0, sp, #0x28
000000000010c7f8	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010c7fc	ldr	x1, [sp, #0x40]
000000000010c800	add	x0, sp, #0x38
000000000010c804	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
000000000010c808	ldrb	w8, [x19, #0x188]
000000000010c80c	cbz	w8, 0x10c7c0
000000000010c810	b	0x10c754
000000000010c814	ldr	x8, [x19, #0x78]
000000000010c818	cbz	x8, 0x10c7f4
000000000010c81c	ldr	x26, [x19, #0x70]
000000000010c820	add	x1, x26, #0x10
000000000010c824	add	x0, sp, #0x10
000000000010c828	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyENS_4lessIS6_EENS4_INS_4pairIKS6_S8_EEEEEC2B8ue170006ERKSF_
000000000010c82c	mov	x0, x20
000000000010c830	mov	x1, x26
000000000010c834	bl	__ZNSt3__14listINS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyENS_4lessIS7_EENS5_INS_4pairIKS7_S9_EEEEEENS5_ISG_EEE5eraseENS_21__list_const_iteratorISG_PvEE
000000000010c838	ldr	x1, [sp, #0x10]
000000000010c83c	add	x0, sp, #0x38
000000000010c840	mov	x2, x22
000000000010c844	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE14__assign_multiINS_21__tree_const_iteratorISA_PNS_11__tree_nodeISA_PvEElEEEEvT_SO_
000000000010c848	ldr	x1, [sp, #0x18]
000000000010c84c	add	x0, sp, #0x10
000000000010c850	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
000000000010c854	add	x0, sp, #0x28
000000000010c858	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010c85c	ldrb	w8, [x19, #0x188]
000000000010c860	cbnz	w8, 0x10c7fc
000000000010c864	ldr	x8, [x19]
000000000010c868	ldr	x8, [x8, #0x30]
000000000010c86c	add	x1, sp, #0x38
000000000010c870	mov	x0, x19
000000000010c874	blr	x8
000000000010c878	cbz	w0, 0x10c7fc
000000000010c87c	str	x24, [sp, #0x10]
000000000010c880	strb	wzr, [sp, #0x18]
000000000010c884	add	x0, sp, #0x10
000000000010c888	bl	__ZN5boost11unique_lockINS_5mutexEE4lockEv
000000000010c88c	add	x1, sp, #0x38
000000000010c890	mov	x0, x23
000000000010c894	bl	__ZNSt3__14listINS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyENS_4lessIS7_EENS5_INS_4pairIKS7_S9_EEEEEENS5_ISG_EEE9push_backERKSG_
000000000010c898	add	x0, sp, #0x10
000000000010c89c	b	0x10c7f8
000000000010c8a0	str	x1, [sp, #0x8]
000000000010c8a4	mov	x26, x0
000000000010c8a8	add	x0, sp, #0x10
000000000010c8ac	b	0x10c8e0
000000000010c8b0	b	0x10c8e8
000000000010c8b4	b	0x10c8e8
000000000010c8b8	str	x1, [sp, #0x8]
000000000010c8bc	mov	x26, x0
000000000010c8c0	ldr	x1, [sp, #0x18]
000000000010c8c4	add	x0, sp, #0x10
000000000010c8c8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
000000000010c8cc	b	0x10c8dc
000000000010c8d0	b	0x10c8d4
000000000010c8d4	str	x1, [sp, #0x8]
000000000010c8d8	mov	x26, x0
000000000010c8dc	add	x0, sp, #0x28
000000000010c8e0	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010c8e4	b	0x10c8f0
000000000010c8e8	str	x1, [sp, #0x8]
000000000010c8ec	mov	x26, x0
000000000010c8f0	ldr	x1, [sp, #0x40]
000000000010c8f4	add	x0, sp, #0x38
000000000010c8f8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
000000000010c8fc	mov	x0, x26
000000000010c900	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000010c904	ldr	x8, [sp, #0x8]
000000000010c908	cmp	w8, #0x2
000000000010c90c	b.eq	0x10c930
000000000010c910	adrp	x0, 1390 ; 0x67a000
000000000010c914	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000010c918	mov	x1, x25
000000000010c91c	mov	w2, #0x25
000000000010c920	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000010c924	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
000000000010c928	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010c92c	b	0x10c808
000000000010c930	mov	x26, x0
000000000010c934	adrp	x0, 1390 ; 0x67a000
000000000010c938	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000010c93c	adrp	x1, 1292 ; 0x618000
000000000010c940	add	x1, x1, #0xbe6 ; literal pool for: "run(): MonoThread dying: "
000000000010c944	mov	w2, #0x19
000000000010c948	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000010c94c	ldr	w1, [x26, #0x10]
000000000010c950	ldr	x8, [x26, #0x20]
000000000010c954	cmp	x8, #0x1
000000000010c958	b.ne	0x10c990
000000000010c95c	ldr	x8, [x26, #0x18]
000000000010c960	mov	x9, #0x5b3
000000000010c964	movk	x9, #0x1440, lsl #16
000000000010c968	movk	x9, #0x4800, lsl #32
000000000010c96c	umulh	x9, x8, x9
000000000010c970	sub	x10, x8, x9
000000000010c974	add	x9, x9, x10, lsr #1
000000000010c978	lsr	x9, x9, #20
000000000010c97c	mov	w10, #0xfff7
000000000010c980	movk	w10, #0x1f, lsl #16
000000000010c984	msub	w8, w9, w10, w8
000000000010c988	mov	w9, #0x3e8
000000000010c98c	madd	w1, w8, w9, w1
000000000010c990	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000010c994	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
000000000010c998	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010c99c	b	0x10c774
000000000010c9a0	mov	x19, x0
000000000010c9a4	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010c9a8	b	0x10c9b4
000000000010c9ac	mov	x19, x0
000000000010c9b0	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010c9b4	mov	x0, x19
000000000010c9b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
000000000010c9bc	bl	___clang_call_terminate
```

### `csMonoThreadRunner::AddTransaction(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, boost::any, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, boost::any>>>&, bool)`

- **符号原名**：`__ZN18csMonoThreadRunner14AddTransactionERNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEN5boost3anyENS0_4lessIS7_EENS5_INS0_4pairIKS7_S9_EEEEEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：138 行

```asm
000000000010c49c	sub	sp, sp, #0x70
000000000010c4a0	stp	x24, x23, [sp, #0x30]
000000000010c4a4	stp	x22, x21, [sp, #0x40]
000000000010c4a8	stp	x20, x19, [sp, #0x50]
000000000010c4ac	stp	x29, x30, [sp, #0x60]
000000000010c4b0	add	x29, sp, #0x60
000000000010c4b4	mov	x21, x2
000000000010c4b8	mov	x20, x1
000000000010c4bc	mov	x19, x0
000000000010c4c0	ldr	x8, [x0, #0x60]
000000000010c4c4	cbnz	x8, 0x10c4d0
000000000010c4c8	mov	x0, x19
000000000010c4cc	bl	__ZN18csMonoThreadRunner5startEv
000000000010c4d0	add	x8, x19, #0x98
000000000010c4d4	str	x8, [sp, #0x20]
000000000010c4d8	strb	wzr, [sp, #0x28]
000000000010c4dc	add	x0, sp, #0x20
000000000010c4e0	bl	__ZN5boost11unique_lockINS_5mutexEE4lockEv
000000000010c4e4	cbz	w21, 0x10c588
000000000010c4e8	adrp	x1, 1292 ; 0x618000
000000000010c4ec	add	x1, x1, #0xb92 ; literal pool for: "kUniqueTransactionIDKey"
000000000010c4f0	add	x0, sp, #0x8
000000000010c4f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000010c4f8	add	x1, sp, #0x8
000000000010c4fc	mov	x0, x20
000000000010c500	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE4findIS7_EENS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEERKT_
000000000010c504	add	x8, x20, #0x8
000000000010c508	cmp	x8, x0
000000000010c50c	b.eq	0x10c578
000000000010c510	add	x0, x0, #0x38
000000000010c514	bl	__ZN5boost8any_castIRKxEET_RNS_3anyE
000000000010c518	add	x21, x19, #0x68
000000000010c51c	ldr	x22, [x19, #0x70]
000000000010c520	cmp	x22, x21
000000000010c524	b.eq	0x10c578
000000000010c528	ldr	x23, [x0]
000000000010c52c	add	x0, x22, #0x10
000000000010c530	add	x1, sp, #0x8
000000000010c534	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE4findIS7_EENS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEERKT_
000000000010c538	add	x8, x22, #0x18
000000000010c53c	cmp	x8, x0
000000000010c540	b.eq	0x10c56c
000000000010c544	add	x0, x0, #0x38
000000000010c548	bl	__ZN5boost8any_castIRKxEET_RNS_3anyE
000000000010c54c	ldr	x8, [x0]
000000000010c550	cmp	x8, x23
000000000010c554	b.ne	0x10c56c
000000000010c558	mov	x0, x21
000000000010c55c	mov	x1, x22
000000000010c560	bl	__ZNSt3__14listINS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyENS_4lessIS7_EENS5_INS_4pairIKS7_S9_EEEEEENS5_ISG_EEE5eraseENS_21__list_const_iteratorISG_PvEE
000000000010c564	mov	x22, x0
000000000010c568	b	0x10c570
000000000010c56c	ldr	x22, [x22, #0x8]
000000000010c570	cmp	x22, x21
000000000010c574	b.ne	0x10c52c
000000000010c578	ldrsb	w8, [sp, #0x1f]
000000000010c57c	tbz	w8, #0x1f, 0x10c588
000000000010c580	ldr	x0, [sp, #0x8]
000000000010c584	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000010c588	add	x0, x19, #0x68
000000000010c58c	mov	x1, x20
000000000010c590	bl	__ZNSt3__14listINS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyENS_4lessIS7_EENS5_INS_4pairIKS7_S9_EEEEEENS5_ISG_EEE9push_backERKSG_
000000000010c594	add	x0, x19, #0x118
000000000010c598	bl	__ZN5boost22condition_variable_any10notify_oneEv
000000000010c59c	add	x0, sp, #0x20
000000000010c5a0	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010c5a4	ldp	x29, x30, [sp, #0x60]
000000000010c5a8	ldp	x20, x19, [sp, #0x50]
000000000010c5ac	ldp	x22, x21, [sp, #0x40]
000000000010c5b0	ldp	x24, x23, [sp, #0x30]
000000000010c5b4	add	sp, sp, #0x70
000000000010c5b8	ret
000000000010c5bc	b	0x10c5e4
000000000010c5c0	b	0x10c5e4
000000000010c5c4	b	0x10c5c8
000000000010c5c8	mov	x19, x1
000000000010c5cc	mov	x20, x0
000000000010c5d0	b	0x10c5fc
000000000010c5d4	mov	x19, x1
000000000010c5d8	mov	x20, x0
000000000010c5dc	b	0x10c604
000000000010c5e0	b	0x10c5e4
000000000010c5e4	mov	x19, x1
000000000010c5e8	mov	x20, x0
000000000010c5ec	ldrsb	w8, [sp, #0x1f]
000000000010c5f0	tbz	w8, #0x1f, 0x10c5fc
000000000010c5f4	ldr	x0, [sp, #0x8]
000000000010c5f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000010c5fc	add	x0, sp, #0x20
000000000010c600	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010c604	mov	x0, x20
000000000010c608	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000010c60c	cmp	w19, #0x2
000000000010c610	b.ne	0x10c680
000000000010c614	mov	x20, x0
000000000010c618	adrp	x0, 1390 ; 0x67a000
000000000010c61c	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000010c620	adrp	x1, 1292 ; 0x618000
000000000010c624	add	x1, x1, #0xc00 ; literal pool for: "AddTransaction(): MonoThread ignored exception: "
000000000010c628	mov	w2, #0x30
000000000010c62c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000010c630	ldr	w1, [x20, #0x10]
000000000010c634	ldr	x8, [x20, #0x20]
000000000010c638	cmp	x8, #0x1
000000000010c63c	b.ne	0x10c674
000000000010c640	ldr	x8, [x20, #0x18]
000000000010c644	mov	x9, #0x5b3
000000000010c648	movk	x9, #0x1440, lsl #16
000000000010c64c	movk	x9, #0x4800, lsl #32
000000000010c650	umulh	x9, x8, x9
000000000010c654	sub	x10, x8, x9
000000000010c658	add	x9, x9, x10, lsr #1
000000000010c65c	lsr	x9, x9, #20
000000000010c660	mov	w10, #0xfff7
000000000010c664	movk	w10, #0x1f, lsl #16
000000000010c668	msub	w8, w9, w10, w8
000000000010c66c	mov	w9, #0x3e8
000000000010c670	madd	w1, w8, w9, w1
000000000010c674	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000010c678	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
000000000010c67c	b	0x10c69c
000000000010c680	adrp	x0, 1390 ; 0x67a000
000000000010c684	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000010c688	adrp	x1, 1292 ; 0x618000
000000000010c68c	add	x1, x1, #0xc00 ; literal pool for: "AddTransaction(): MonoThread ignored exception: "
000000000010c690	mov	w2, #0x30
000000000010c694	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000010c698	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
000000000010c69c	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010c6a0	b	0x10c5a4
000000000010c6a4	mov	x19, x0
000000000010c6a8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010c6ac	b	0x10c6b8
000000000010c6b0	mov	x19, x0
000000000010c6b4	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010c6b8	mov	x0, x19
000000000010c6bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
000000000010c6c0	bl	___clang_call_terminate
```

### `csMonoThreadRunner::SQuitAllRunners()`

- **符号原名**：`__ZN18csMonoThreadRunner15SQuitAllRunnersEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：137 行

```asm
000000000010c078	sub	sp, sp, #0xd0
000000000010c07c	stp	x28, x27, [sp, #0x70]
000000000010c080	stp	x26, x25, [sp, #0x80]
000000000010c084	stp	x24, x23, [sp, #0x90]
000000000010c088	stp	x22, x21, [sp, #0xa0]
000000000010c08c	stp	x20, x19, [sp, #0xb0]
000000000010c090	stp	x29, x30, [sp, #0xc0]
000000000010c094	add	x29, sp, #0xc0
000000000010c098	mov	w25, #0x3e8
000000000010c09c	mov	w0, #0x3e8
000000000010c0a0	bl	__ZN18csMonoThreadRunner23SMulticastSimpleMessageEl
000000000010c0a4	cbz	w0, 0x10c25c
000000000010c0a8	mov	w26, #0x4240
000000000010c0ac	movk	w26, #0xf, lsl #16
000000000010c0b0	adrp	x27, 1536 ; 0x70c000
000000000010c0b4	add	x27, x27, #0x8f8
000000000010c0b8	adrp	x19, 1389 ; 0x679000
000000000010c0bc	ldr	x19, [x19, #0x8e0] ; literal pool symbol address: __ZN5boost9date_time6c_time6gmtimeEPKlP2tm
000000000010c0c0	adrp	x28, 1536 ; 0x70c000
000000000010c0c4	mov	w23, #0x3d8c
000000000010c0c8	movk	w23, #0x25, lsl #16
000000000010c0cc	mov	x24, #0x2
000000000010c0d0	movk	x24, #0x8000, lsl #48
000000000010c0d4	mov	w21, #0xca00
000000000010c0d8	movk	w21, #0x3b9a, lsl #16
000000000010c0dc	adrp	x20, 1536 ; 0x70c000
000000000010c0e0	add	x20, x20, #0x938
000000000010c0e4	adrp	x22, 1292 ; 0x618000
000000000010c0e8	add	x22, x22, #0xb60 ; literal pool for: "SQuitAllRunners(): MonoThread ignored exception: "
000000000010c0ec	str	x27, [sp, #0x28]
000000000010c0f0	strb	wzr, [sp, #0x30]
000000000010c0f4	add	x0, sp, #0x28
000000000010c0f8	bl	__ZN5boost11unique_lockINS_5mutexEE4lockEv
000000000010c0fc	ldr	x8, [x28, #0x8f0]
000000000010c100	cbz	x8, 0x10c254
000000000010c104	mov	x0, x19
000000000010c108	bl	__ZN5boost9date_time14microsec_clockINS_10posix_time5ptimeEE11create_timeEPFP2tmPKlS6_E
000000000010c10c	str	x0, [sp, #0x38]
000000000010c110	str	w23, [sp, #0x58]
000000000010c114	str	xzr, [sp, #0x50]
000000000010c118	add	x0, sp, #0x48
000000000010c11c	add	x1, sp, #0x58
000000000010c120	add	x2, sp, #0x50
000000000010c124	bl	__ZN5boost9date_time16counted_time_repINS_10posix_time33millisec_posix_time_system_configEEC2ERKNS_9gregorian4dateERKNS2_13time_durationE
000000000010c128	ldr	x0, [sp, #0x48]
000000000010c12c	add	x8, x0, x24
000000000010c130	cmp	x8, #0x2
000000000010c134	b.hi	0x10c14c
000000000010c138	stur	x0, [x29, #-0x58]
000000000010c13c	str	xzr, [sp, #0x60]
000000000010c140	sub	x0, x29, #0x58
000000000010c144	add	x1, sp, #0x60
000000000010c148	bl	__ZNK5boost9date_time11int_adapterIxEplIxEES2_RKNS1_IT_EE
000000000010c14c	str	x0, [sp, #0x40]
000000000010c150	add	x0, sp, #0x38
000000000010c154	add	x1, sp, #0x40
000000000010c158	bl	__ZN5boost9date_time19counted_time_systemINS0_16counted_time_repINS_10posix_time33millisec_posix_time_system_configEEEE14subtract_timesERKS5_S8_
000000000010c15c	sdiv	x8, x0, x26
000000000010c160	msub	x9, x8, x26, x0
000000000010c164	mul	x9, x9, x25
000000000010c168	and	x10, x9, #0xfffffff8
000000000010c16c	stp	x8, x10, [sp, #0x18]
000000000010c170	add	w8, w9, w21
000000000010c174	str	w8, [sp, #0x20]
000000000010c178	add	x1, sp, #0x28
000000000010c17c	add	x2, sp, #0x18
000000000010c180	mov	x0, x20
000000000010c184	bl	__ZN5boost22condition_variable_any10timed_waitINS_11unique_lockINS_5mutexEEEEEbRT_RKNS_5xtimeE
000000000010c188	ldr	x8, [x28, #0x8f0]
000000000010c18c	cbz	x8, 0x10c250
000000000010c190	add	x0, sp, #0x28
000000000010c194	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010c198	b	0x10c0ec
000000000010c19c	stp	x0, x1, [sp, #0x8]
000000000010c1a0	b	0x10c1b0
000000000010c1a4	stp	x0, x1, [sp, #0x8]
000000000010c1a8	add	x0, sp, #0x28
000000000010c1ac	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010c1b0	ldr	x0, [sp, #0x8]
000000000010c1b4	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000010c1b8	str	x0, [sp, #0x8]
000000000010c1bc	ldr	x8, [sp, #0x10]
000000000010c1c0	cmp	w8, #0x2
000000000010c1c4	b.ne	0x10c230
000000000010c1c8	adrp	x0, 1390 ; 0x67a000
000000000010c1cc	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000010c1d0	mov	x1, x22
000000000010c1d4	mov	w2, #0x31
000000000010c1d8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000010c1dc	ldr	x8, [sp, #0x8]
000000000010c1e0	ldr	w1, [x8, #0x10]
000000000010c1e4	ldr	x8, [x8, #0x20]
000000000010c1e8	cmp	x8, #0x1
000000000010c1ec	b.ne	0x10c224
000000000010c1f0	ldr	x8, [sp, #0x8]
000000000010c1f4	ldr	x8, [x8, #0x18]
000000000010c1f8	mov	x9, #0x5b3
000000000010c1fc	movk	x9, #0x1440, lsl #16
000000000010c200	movk	x9, #0x4800, lsl #32
000000000010c204	umulh	x9, x8, x9
000000000010c208	sub	x10, x8, x9
000000000010c20c	add	x9, x9, x10, lsr #1
000000000010c210	lsr	x9, x9, #20
000000000010c214	mov	w10, #0xfff7
000000000010c218	movk	w10, #0x1f, lsl #16
000000000010c21c	msub	w8, w9, w10, w8
000000000010c220	madd	w1, w8, w25, w1
000000000010c224	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000010c228	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
000000000010c22c	b	0x10c248
000000000010c230	adrp	x0, 1390 ; 0x67a000
000000000010c234	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000010c238	mov	x1, x22
000000000010c23c	mov	w2, #0x31
000000000010c240	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000010c244	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
000000000010c248	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010c24c	b	0x10c0ec
000000000010c250	bl	0x574600 ; symbol stub for: __ZN5boost11this_thread5yieldEv
000000000010c254	add	x0, sp, #0x28
000000000010c258	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010c25c	ldp	x29, x30, [sp, #0xc0]
000000000010c260	ldp	x20, x19, [sp, #0xb0]
000000000010c264	ldp	x22, x21, [sp, #0xa0]
000000000010c268	ldp	x24, x23, [sp, #0x90]
000000000010c26c	ldp	x26, x25, [sp, #0x80]
000000000010c270	ldp	x28, x27, [sp, #0x70]
000000000010c274	add	sp, sp, #0xd0
000000000010c278	ret
000000000010c27c	mov	x19, x0
000000000010c280	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010c284	b	0x10c290
000000000010c288	mov	x19, x0
000000000010c28c	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010c290	mov	x0, x19
000000000010c294	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
000000000010c298	bl	___clang_call_terminate
```

### `csMonoThreadRunner::TimerTick()`

- **符号原名**：`__ZN18csMonoThreadRunner9TimerTickEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：132 行

```asm
000000000010cc30	sub	sp, sp, #0x70
000000000010cc34	stp	x22, x21, [sp, #0x40]
000000000010cc38	stp	x20, x19, [sp, #0x50]
000000000010cc3c	stp	x29, x30, [sp, #0x60]
000000000010cc40	add	x29, sp, #0x60
000000000010cc44	mov	x19, x0
000000000010cc48	stp	xzr, xzr, [sp, #0x30]
000000000010cc4c	add	x8, sp, #0x28
000000000010cc50	add	x8, x8, #0x8
000000000010cc54	str	x8, [sp, #0x28]
000000000010cc58	add	x8, x0, #0xd8
000000000010cc5c	str	x8, [sp, #0x18]
000000000010cc60	strb	wzr, [sp, #0x20]
000000000010cc64	add	x0, sp, #0x18
000000000010cc68	bl	__ZN5boost11unique_lockINS_5mutexEE4lockEv
000000000010cc6c	ldr	x8, [x19, #0x90]
000000000010cc70	cbz	x8, 0x10cd04
000000000010cc74	ldr	x20, [x19, #0x88]
000000000010cc78	add	x1, x20, #0x10
000000000010cc7c	mov	x21, sp
000000000010cc80	mov	x0, sp
000000000010cc84	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyENS_4lessIS6_EENS4_INS_4pairIKS6_S8_EEEEEC2B8ue170006ERKSF_
000000000010cc88	add	x0, x19, #0x80
000000000010cc8c	mov	x1, x20
000000000010cc90	bl	__ZNSt3__14listINS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyENS_4lessIS7_EENS5_INS_4pairIKS7_S9_EEEEEENS5_ISG_EEE5eraseENS_21__list_const_iteratorISG_PvEE
000000000010cc94	ldr	x1, [sp]
000000000010cc98	add	x2, x21, #0x8
000000000010cc9c	add	x0, sp, #0x28
000000000010cca0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE14__assign_multiINS_21__tree_const_iteratorISA_PNS_11__tree_nodeISA_PvEElEEEEvT_SO_
000000000010cca4	ldr	x1, [sp, #0x8]
000000000010cca8	mov	x0, sp
000000000010ccac	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
000000000010ccb0	add	x0, sp, #0x18
000000000010ccb4	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010ccb8	ldr	x8, [x19]
000000000010ccbc	ldr	x8, [x8, #0x38]
000000000010ccc0	add	x1, sp, #0x28
000000000010ccc4	mov	x0, x19
000000000010ccc8	blr	x8
000000000010cccc	cbz	w0, 0x10cd0c
000000000010ccd0	add	x20, x19, #0x8
000000000010ccd4	ldr	x8, [x19, #0x10]
000000000010ccd8	cmp	x8, x20
000000000010ccdc	b.eq	0x10cd0c
000000000010cce0	ldp	x19, x0, [x8, #0x8]
000000000010cce4	ldr	x8, [x0]
000000000010cce8	ldr	x8, [x8, #0x10]
000000000010ccec	add	x1, sp, #0x28
000000000010ccf0	blr	x8
000000000010ccf4	mov	x8, x19
000000000010ccf8	cmp	x19, x20
000000000010ccfc	b.ne	0x10cce0
000000000010cd00	b	0x10cd0c
000000000010cd04	add	x0, sp, #0x18
000000000010cd08	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010cd0c	ldr	x1, [sp, #0x30]
000000000010cd10	add	x0, sp, #0x28
000000000010cd14	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
000000000010cd18	ldp	x29, x30, [sp, #0x60]
000000000010cd1c	ldp	x20, x19, [sp, #0x50]
000000000010cd20	ldp	x22, x21, [sp, #0x40]
000000000010cd24	add	sp, sp, #0x70
000000000010cd28	ret
000000000010cd2c	mov	x19, x1
000000000010cd30	mov	x20, x0
000000000010cd34	ldr	x1, [sp, #0x8]
000000000010cd38	mov	x0, sp
000000000010cd3c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
000000000010cd40	b	0x10cd4c
000000000010cd44	mov	x19, x1
000000000010cd48	mov	x20, x0
000000000010cd4c	add	x0, sp, #0x18
000000000010cd50	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010cd54	b	0x10cd60
000000000010cd58	mov	x19, x1
000000000010cd5c	mov	x20, x0
000000000010cd60	mov	x0, x20
000000000010cd64	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000010cd68	cmp	w19, #0x2
000000000010cd6c	b.ne	0x10cde0
000000000010cd70	mov	x20, x0
000000000010cd74	adrp	x0, 1390 ; 0x67a000
000000000010cd78	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000010cd7c	adrp	x1, 1292 ; 0x618000
000000000010cd80	add	x1, x1, #0xc31 ; literal pool for: "TimerTick(): MonoThread ignored exception: "
000000000010cd84	mov	w2, #0x2b
000000000010cd88	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000010cd8c	ldr	w1, [x20, #0x10]
000000000010cd90	ldr	x8, [x20, #0x20]
000000000010cd94	cmp	x8, #0x1
000000000010cd98	b.ne	0x10cdd0
000000000010cd9c	ldr	x8, [x20, #0x18]
000000000010cda0	mov	x9, #0x5b3
000000000010cda4	movk	x9, #0x1440, lsl #16
000000000010cda8	movk	x9, #0x4800, lsl #32
000000000010cdac	umulh	x9, x8, x9
000000000010cdb0	sub	x10, x8, x9
000000000010cdb4	add	x9, x9, x10, lsr #1
000000000010cdb8	lsr	x9, x9, #20
000000000010cdbc	mov	w10, #0xfff7
000000000010cdc0	movk	w10, #0x1f, lsl #16
000000000010cdc4	msub	w8, w9, w10, w8
000000000010cdc8	mov	w9, #0x3e8
000000000010cdcc	madd	w1, w8, w9, w1
000000000010cdd0	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000010cdd4	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
000000000010cdd8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010cddc	b	0x10cd0c
000000000010cde0	adrp	x0, 1390 ; 0x67a000
000000000010cde4	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000010cde8	adrp	x1, 1292 ; 0x618000
000000000010cdec	add	x1, x1, #0xc31 ; literal pool for: "TimerTick(): MonoThread ignored exception: "
000000000010cdf0	mov	w2, #0x2b
000000000010cdf4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000010cdf8	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
000000000010cdfc	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010ce00	b	0x10cd0c
000000000010ce04	b	0x10ce28
000000000010ce08	mov	x19, x0
000000000010ce0c	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010ce10	b	0x10ce2c
000000000010ce14	mov	x19, x0
000000000010ce18	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010ce1c	b	0x10ce2c
000000000010ce20	bl	___clang_call_terminate
000000000010ce24	b	0x10ce28
000000000010ce28	mov	x19, x0
000000000010ce2c	ldr	x1, [sp, #0x30]
000000000010ce30	add	x0, sp, #0x28
000000000010ce34	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
000000000010ce38	mov	x0, x19
000000000010ce3c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `csMonoThreadRunner::AddSimpleMessage(long)`

- **符号原名**：`__ZN18csMonoThreadRunner16AddSimpleMessageEl`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
000000000010c2ec	sub	sp, sp, #0x70
000000000010c2f0	stp	x22, x21, [sp, #0x40]
000000000010c2f4	stp	x20, x19, [sp, #0x50]
000000000010c2f8	stp	x29, x30, [sp, #0x60]
000000000010c2fc	add	x29, sp, #0x60
000000000010c300	mov	x19, x0
000000000010c304	cmp	x1, #0x3e8
000000000010c308	b.ne	0x10c318
000000000010c30c	mov	w8, #0x1
000000000010c310	strb	w8, [x19, #0x188]
000000000010c314	b	0x10c444
000000000010c318	mov	x20, x1
000000000010c31c	add	x8, sp, #0x18
000000000010c320	stp	xzr, xzr, [sp, #0x20]
000000000010c324	add	x8, x8, #0x8
000000000010c328	str	x8, [sp, #0x18]
000000000010c32c	adrp	x1, 1292 ; 0x618000
000000000010c330	add	x1, x1, #0xb92 ; literal pool for: "kUniqueTransactionIDKey"
000000000010c334	mov	x21, sp
000000000010c338	mov	x0, sp
000000000010c33c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000010c340	stur	x21, [x29, #-0x28]
000000000010c344	adrp	x2, 1390 ; 0x67a000
000000000010c348	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000010c34c	add	x0, sp, #0x18
000000000010c350	mov	x1, sp
000000000010c354	sub	x3, x29, #0x28
000000000010c358	add	x4, sp, #0x30
000000000010c35c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
000000000010c360	mov	x21, x0
000000000010c364	mov	w0, #0x10
000000000010c368	bl	0x5759bc ; symbol stub for: __Znwm
000000000010c36c	adrp	x8, 1400 ; 0x684000
000000000010c370	add	x8, x8, #0x960
000000000010c374	add	x8, x8, #0x10
000000000010c378	stp	x8, x20, [x0]
000000000010c37c	ldr	x8, [x21, #0x38]
000000000010c380	str	x0, [x21, #0x38]
000000000010c384	cbz	x8, 0x10c398
000000000010c388	ldr	x9, [x8]
000000000010c38c	ldr	x9, [x9, #0x8]
000000000010c390	mov	x0, x8
000000000010c394	blr	x9
000000000010c398	ldrsb	w8, [sp, #0x17]
000000000010c39c	tbz	w8, #0x1f, 0x10c3a8
000000000010c3a0	ldr	x0, [sp]
000000000010c3a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000010c3a8	adrp	x1, 1292 ; 0x618000
000000000010c3ac	add	x1, x1, #0xbaa ; literal pool for: "kEnumeratedCommandKey"
000000000010c3b0	mov	x21, sp
000000000010c3b4	mov	x0, sp
000000000010c3b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000010c3bc	stur	x21, [x29, #-0x28]
000000000010c3c0	adrp	x2, 1390 ; 0x67a000
000000000010c3c4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000010c3c8	add	x0, sp, #0x18
000000000010c3cc	mov	x1, sp
000000000010c3d0	sub	x3, x29, #0x28
000000000010c3d4	add	x4, sp, #0x30
000000000010c3d8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
000000000010c3dc	mov	x21, x0
000000000010c3e0	mov	w0, #0x10
000000000010c3e4	bl	0x5759bc ; symbol stub for: __Znwm
000000000010c3e8	adrp	x8, 1400 ; 0x684000
000000000010c3ec	add	x8, x8, #0x9a8
000000000010c3f0	add	x8, x8, #0x10
000000000010c3f4	str	x8, [x0]
000000000010c3f8	str	w20, [x0, #0x8]
000000000010c3fc	ldr	x8, [x21, #0x38]
000000000010c400	str	x0, [x21, #0x38]
000000000010c404	cbz	x8, 0x10c418
000000000010c408	ldr	x9, [x8]
000000000010c40c	ldr	x9, [x9, #0x8]
000000000010c410	mov	x0, x8
000000000010c414	blr	x9
000000000010c418	ldrsb	w8, [sp, #0x17]
000000000010c41c	tbz	w8, #0x1f, 0x10c428
000000000010c420	ldr	x0, [sp]
000000000010c424	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000010c428	add	x1, sp, #0x18
000000000010c42c	mov	x0, x19
000000000010c430	mov	w2, #0x1
000000000010c434	bl	__ZN18csMonoThreadRunner14AddTransactionERNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEN5boost3anyENS0_4lessIS7_EENS5_INS0_4pairIKS7_S9_EEEEEEb
000000000010c438	ldr	x1, [sp, #0x20]
000000000010c43c	add	x0, sp, #0x18
000000000010c440	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
000000000010c444	add	x0, x19, #0x118
000000000010c448	bl	__ZN5boost22condition_variable_any10notify_oneEv
000000000010c44c	ldp	x29, x30, [sp, #0x60]
000000000010c450	ldp	x20, x19, [sp, #0x50]
000000000010c454	ldp	x22, x21, [sp, #0x40]
000000000010c458	add	sp, sp, #0x70
000000000010c45c	ret
000000000010c460	b	0x10c468
000000000010c464	b	0x10c468
000000000010c468	mov	x19, x0
000000000010c46c	b	0x10c488
000000000010c470	b	0x10c474
000000000010c474	mov	x19, x0
000000000010c478	ldrsb	w8, [sp, #0x17]
000000000010c47c	tbz	w8, #0x1f, 0x10c488
000000000010c480	ldr	x0, [sp]
000000000010c484	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000010c488	ldr	x1, [sp, #0x20]
000000000010c48c	add	x0, sp, #0x18
000000000010c490	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
000000000010c494	mov	x0, x19
000000000010c498	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `csMonoThreadRunner::AddToRunnerList()`

- **符号原名**：`__ZN18csMonoThreadRunner15AddToRunnerListEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
000000000010d124	sub	sp, sp, #0x30
000000000010d128	stp	x20, x19, [sp, #0x10]
000000000010d12c	stp	x29, x30, [sp, #0x20]
000000000010d130	add	x29, sp, #0x20
000000000010d134	mov	x19, x0
000000000010d138	adrp	x8, 1535 ; 0x70c000
000000000010d13c	add	x8, x8, #0x8f8
000000000010d140	str	x8, [sp]
000000000010d144	strb	wzr, [sp, #0x8]
000000000010d148	mov	x0, sp
000000000010d14c	bl	__ZN5boost11unique_lockINS_5mutexEE4lockEv
000000000010d150	adrp	x20, 1535 ; 0x70c000
000000000010d154	add	x20, x20, #0x8e0
000000000010d158	ldr	x8, [x20, #0x8]
000000000010d15c	cmp	x8, x20
000000000010d160	b.eq	0x10d178
000000000010d164	ldr	x9, [x8, #0x10]
000000000010d168	cmp	x9, x19
000000000010d16c	b.eq	0x10d1a8
000000000010d170	ldr	x8, [x8, #0x8]
000000000010d174	b	0x10d15c
000000000010d178	ldrb	w8, [x19, #0x188]
000000000010d17c	cbnz	w8, 0x10d1a8
000000000010d180	mov	w0, #0x18
000000000010d184	bl	0x5759bc ; symbol stub for: __Znwm
000000000010d188	stp	x20, x19, [x0, #0x8]
000000000010d18c	ldr	x8, [x20]
000000000010d190	str	x8, [x0]
000000000010d194	str	x0, [x8, #0x8]
000000000010d198	str	x0, [x20]
000000000010d19c	ldr	x8, [x20, #0x10]
000000000010d1a0	add	x8, x8, #0x1
000000000010d1a4	str	x8, [x20, #0x10]
000000000010d1a8	mov	x0, sp
000000000010d1ac	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010d1b0	ldp	x29, x30, [sp, #0x20]
000000000010d1b4	ldp	x20, x19, [sp, #0x10]
000000000010d1b8	add	sp, sp, #0x30
000000000010d1bc	ret
000000000010d1c0	mov	x20, x1
000000000010d1c4	mov	x19, x0
000000000010d1c8	mov	x0, sp
000000000010d1cc	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010d1d0	b	0x10d1dc
000000000010d1d4	mov	x20, x1
000000000010d1d8	mov	x19, x0
000000000010d1dc	mov	x0, x19
000000000010d1e0	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000010d1e4	cmp	w20, #0x2
000000000010d1e8	b.ne	0x10d258
000000000010d1ec	mov	x19, x0
000000000010d1f0	adrp	x0, 1389 ; 0x67a000
000000000010d1f4	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000010d1f8	adrp	x1, 1291 ; 0x618000
000000000010d1fc	add	x1, x1, #0xc5d ; literal pool for: "AddToRunnerList(): MonoThread ignored exception: "
000000000010d200	mov	w2, #0x31
000000000010d204	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000010d208	ldr	w1, [x19, #0x10]
000000000010d20c	ldr	x8, [x19, #0x20]
000000000010d210	cmp	x8, #0x1
000000000010d214	b.ne	0x10d24c
000000000010d218	ldr	x8, [x19, #0x18]
000000000010d21c	mov	x9, #0x5b3
000000000010d220	movk	x9, #0x1440, lsl #16
000000000010d224	movk	x9, #0x4800, lsl #32
000000000010d228	umulh	x9, x8, x9
000000000010d22c	sub	x10, x8, x9
000000000010d230	add	x9, x9, x10, lsr #1
000000000010d234	lsr	x9, x9, #20
000000000010d238	mov	w10, #0xfff7
000000000010d23c	movk	w10, #0x1f, lsl #16
000000000010d240	msub	w8, w9, w10, w8
000000000010d244	mov	w9, #0x3e8
000000000010d248	madd	w1, w8, w9, w1
000000000010d24c	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000010d250	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
000000000010d254	b	0x10d274
000000000010d258	adrp	x0, 1389 ; 0x67a000
000000000010d25c	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000010d260	adrp	x1, 1291 ; 0x618000
000000000010d264	add	x1, x1, #0xc5d ; literal pool for: "AddToRunnerList(): MonoThread ignored exception: "
000000000010d268	mov	w2, #0x31
000000000010d26c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000010d270	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
000000000010d274	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010d278	b	0x10d1b0
000000000010d27c	mov	x19, x0
000000000010d280	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010d284	b	0x10d290
000000000010d288	mov	x19, x0
000000000010d28c	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010d290	mov	x0, x19
000000000010d294	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
000000000010d298	bl	___clang_call_terminate
```

### `csMonoThreadRunner::SMulticastSimpleMessage(long)`

- **符号原名**：`__ZN18csMonoThreadRunner23SMulticastSimpleMessageEl`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
000000000010be80	sub	sp, sp, #0x40
000000000010be84	stp	x22, x21, [sp, #0x10]
000000000010be88	stp	x20, x19, [sp, #0x20]
000000000010be8c	stp	x29, x30, [sp, #0x30]
000000000010be90	add	x29, sp, #0x30
000000000010be94	mov	x20, x0
000000000010be98	adrp	x8, 1537 ; 0x70c000
000000000010be9c	add	x8, x8, #0x8f8
000000000010bea0	str	x8, [sp]
000000000010bea4	strb	wzr, [sp, #0x8]
000000000010bea8	mov	x0, sp
000000000010beac	bl	__ZN5boost11unique_lockINS_5mutexEE4lockEv
000000000010beb0	adrp	x21, 1537 ; 0x70c000
000000000010beb4	add	x21, x21, #0x8e0
000000000010beb8	ldp	x22, x8, [x21, #0x8]
000000000010bebc	cmp	x8, #0x0
000000000010bec0	cset	w19, ne
000000000010bec4	cmp	x22, x21
000000000010bec8	b.eq	0x10bee8
000000000010becc	ldr	x0, [x22, #0x10]
000000000010bed0	ldr	x8, [x0]
000000000010bed4	ldr	x8, [x8, #0x18]
000000000010bed8	mov	x1, x20
000000000010bedc	blr	x8
000000000010bee0	ldr	x22, [x22, #0x8]
000000000010bee4	b	0x10bec4
000000000010bee8	mov	x0, sp
000000000010beec	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010bef0	mov	x0, x19
000000000010bef4	ldp	x29, x30, [sp, #0x30]
000000000010bef8	ldp	x20, x19, [sp, #0x20]
000000000010befc	ldp	x22, x21, [sp, #0x10]
000000000010bf00	add	sp, sp, #0x40
000000000010bf04	ret
000000000010bf08	mov	x20, x1
000000000010bf0c	mov	x21, x0
000000000010bf10	mov	w19, #0x0
000000000010bf14	b	0x10bf28
000000000010bf18	mov	x20, x1
000000000010bf1c	mov	x21, x0
000000000010bf20	mov	x0, sp
000000000010bf24	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010bf28	mov	x0, x21
000000000010bf2c	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000010bf30	cmp	w20, #0x2
000000000010bf34	b.ne	0x10bfa4
000000000010bf38	mov	x21, x0
000000000010bf3c	adrp	x0, 1391 ; 0x67a000
000000000010bf40	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000010bf44	adrp	x1, 1293 ; 0x618000
000000000010bf48	add	x1, x1, #0xb26 ; literal pool for: "SMulticastSimpleMessage(): MonoThread ignored exception: "
000000000010bf4c	mov	w2, #0x39
000000000010bf50	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000010bf54	ldr	w1, [x21, #0x10]
000000000010bf58	ldr	x8, [x21, #0x20]
000000000010bf5c	cmp	x8, #0x1
000000000010bf60	b.ne	0x10bf98
000000000010bf64	ldr	x8, [x21, #0x18]
000000000010bf68	mov	x9, #0x5b3
000000000010bf6c	movk	x9, #0x1440, lsl #16
000000000010bf70	movk	x9, #0x4800, lsl #32
000000000010bf74	umulh	x9, x8, x9
000000000010bf78	sub	x10, x8, x9
000000000010bf7c	add	x9, x9, x10, lsr #1
000000000010bf80	lsr	x9, x9, #20
000000000010bf84	mov	w10, #0xfff7
000000000010bf88	movk	w10, #0x1f, lsl #16
000000000010bf8c	msub	w8, w9, w10, w8
000000000010bf90	mov	w9, #0x3e8
000000000010bf94	madd	w1, w8, w9, w1
000000000010bf98	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000010bf9c	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
000000000010bfa0	b	0x10bfc0
000000000010bfa4	adrp	x0, 1391 ; 0x67a000
000000000010bfa8	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000010bfac	adrp	x1, 1293 ; 0x618000
000000000010bfb0	add	x1, x1, #0xb26 ; literal pool for: "SMulticastSimpleMessage(): MonoThread ignored exception: "
000000000010bfb4	mov	w2, #0x39
000000000010bfb8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000010bfbc	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
000000000010bfc0	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010bfc4	b	0x10bef0
000000000010bfc8	mov	x19, x0
000000000010bfcc	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010bfd0	b	0x10bfdc
000000000010bfd4	mov	x19, x0
000000000010bfd8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010bfdc	mov	x0, x19
000000000010bfe0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
000000000010bfe4	bl	___clang_call_terminate
```

### `csMonoThreadRunner::RemoveFromRunnerList()`

- **符号原名**：`__ZN18csMonoThreadRunner20RemoveFromRunnerListEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：89 行

```asm
000000000010d29c	sub	sp, sp, #0x30
000000000010d2a0	stp	x20, x19, [sp, #0x10]
000000000010d2a4	stp	x29, x30, [sp, #0x20]
000000000010d2a8	add	x29, sp, #0x20
000000000010d2ac	mov	x19, x0
000000000010d2b0	adrp	x8, 1535 ; 0x70c000
000000000010d2b4	add	x8, x8, #0x8f8
000000000010d2b8	str	x8, [sp]
000000000010d2bc	strb	wzr, [sp, #0x8]
000000000010d2c0	mov	x0, sp
000000000010d2c4	bl	__ZN5boost11unique_lockINS_5mutexEE4lockEv
000000000010d2c8	adrp	x8, 1535 ; 0x70c000
000000000010d2cc	add	x8, x8, #0x8e0
000000000010d2d0	ldr	x0, [x8, #0x8]
000000000010d2d4	cmp	x0, x8
000000000010d2d8	b.eq	0x10d31c
000000000010d2dc	ldp	x9, x10, [x0, #0x8]
000000000010d2e0	cmp	x10, x19
000000000010d2e4	b.eq	0x10d2f8
000000000010d2e8	mov	x0, x9
000000000010d2ec	cmp	x9, x8
000000000010d2f0	b.ne	0x10d2dc
000000000010d2f4	b	0x10d31c
000000000010d2f8	ldr	x8, [x0]
000000000010d2fc	str	x9, [x8, #0x8]
000000000010d300	ldr	x9, [x0, #0x8]
000000000010d304	str	x8, [x9]
000000000010d308	adrp	x8, 1535 ; 0x70c000
000000000010d30c	ldr	x9, [x8, #0x8f0]
000000000010d310	sub	x9, x9, #0x1
000000000010d314	str	x9, [x8, #0x8f0]
000000000010d318	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000010d31c	mov	x0, sp
000000000010d320	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010d324	adrp	x0, 1535 ; 0x70c000
000000000010d328	add	x0, x0, #0x938
000000000010d32c	bl	__ZN5boost22condition_variable_any10notify_allEv
000000000010d330	ldp	x29, x30, [sp, #0x20]
000000000010d334	ldp	x20, x19, [sp, #0x10]
000000000010d338	add	sp, sp, #0x30
000000000010d33c	ret
000000000010d340	mov	x20, x1
000000000010d344	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000010d348	cmp	w20, #0x2
000000000010d34c	b.ne	0x10d3bc
000000000010d350	mov	x19, x0
000000000010d354	adrp	x0, 1389 ; 0x67a000
000000000010d358	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000010d35c	adrp	x1, 1291 ; 0x618000
000000000010d360	add	x1, x1, #0xc8f ; literal pool for: "RemoveFromRunnerList(): MonoThread ignored exception: "
000000000010d364	mov	w2, #0x36
000000000010d368	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000010d36c	ldr	w1, [x19, #0x10]
000000000010d370	ldr	x8, [x19, #0x20]
000000000010d374	cmp	x8, #0x1
000000000010d378	b.ne	0x10d3b0
000000000010d37c	ldr	x8, [x19, #0x18]
000000000010d380	mov	x9, #0x5b3
000000000010d384	movk	x9, #0x1440, lsl #16
000000000010d388	movk	x9, #0x4800, lsl #32
000000000010d38c	umulh	x9, x8, x9
000000000010d390	sub	x10, x8, x9
000000000010d394	add	x9, x9, x10, lsr #1
000000000010d398	lsr	x9, x9, #20
000000000010d39c	mov	w10, #0xfff7
000000000010d3a0	movk	w10, #0x1f, lsl #16
000000000010d3a4	msub	w8, w9, w10, w8
000000000010d3a8	mov	w9, #0x3e8
000000000010d3ac	madd	w1, w8, w9, w1
000000000010d3b0	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000010d3b4	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
000000000010d3b8	b	0x10d3d8
000000000010d3bc	adrp	x0, 1389 ; 0x67a000
000000000010d3c0	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000010d3c4	adrp	x1, 1291 ; 0x618000
000000000010d3c8	add	x1, x1, #0xc8f ; literal pool for: "RemoveFromRunnerList(): MonoThread ignored exception: "
000000000010d3cc	mov	w2, #0x36
000000000010d3d0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000010d3d4	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
000000000010d3d8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010d3dc	b	0x10d324
000000000010d3e0	mov	x19, x0
000000000010d3e4	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010d3e8	b	0x10d3f4
000000000010d3ec	mov	x19, x0
000000000010d3f0	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010d3f4	mov	x0, x19
000000000010d3f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
000000000010d3fc	bl	___clang_call_terminate
```

### `csMonoThreadRunner::csMonoThreadRunner()`

- **符号原名**：`__ZN18csMonoThreadRunnerC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
000000000010ce94	stp	x24, x23, [sp, #-0x40]!
000000000010ce98	stp	x22, x21, [sp, #0x10]
000000000010ce9c	stp	x20, x19, [sp, #0x20]
000000000010cea0	stp	x29, x30, [sp, #0x30]
000000000010cea4	add	x29, sp, #0x30
000000000010cea8	mov	x19, x0
000000000010ceac	bl	__ZN24csTransactionBroadcasterC2Ev
000000000010ceb0	adrp	x8, 1399 ; 0x683000
000000000010ceb4	add	x8, x8, #0xff0
000000000010ceb8	str	x8, [x0]
000000000010cebc	add	x20, x0, #0x68
000000000010cec0	stp	xzr, x20, [x0, #0x60]
000000000010cec4	stp	x20, xzr, [x0, #0x70]
000000000010cec8	add	x21, x0, #0x80
000000000010cecc	stp	x21, x21, [x0, #0x80]
000000000010ced0	add	x22, x0, #0x98
000000000010ced4	str	xzr, [x0, #0x90]
000000000010ced8	mov	x0, x22
000000000010cedc	bl	__ZN5boost5mutexC2Ev
000000000010cee0	add	x23, x19, #0xd8
000000000010cee4	mov	x0, x23
000000000010cee8	bl	__ZN5boost5mutexC2Ev
000000000010ceec	add	x0, x19, #0x118
000000000010cef0	bl	__ZN5boost22condition_variable_anyC2Ev
000000000010cef4	strb	wzr, [x19, #0x188]
000000000010cef8	mov	x0, x19
000000000010cefc	ldp	x29, x30, [sp, #0x30]
000000000010cf00	ldp	x20, x19, [sp, #0x20]
000000000010cf04	ldp	x22, x21, [sp, #0x10]
000000000010cf08	ldp	x24, x23, [sp], #0x40
000000000010cf0c	ret
000000000010cf10	mov	x8, x23
000000000010cf14	mov	x23, x0
000000000010cf18	mov	x0, x8
000000000010cf1c	bl	__ZN5boost5mutexD2Ev
000000000010cf20	b	0x10cf28
000000000010cf24	mov	x23, x0
000000000010cf28	mov	x0, x22
000000000010cf2c	bl	__ZN5boost5mutexD2Ev
000000000010cf30	b	0x10cf38
000000000010cf34	mov	x23, x0
000000000010cf38	mov	x0, x21
000000000010cf3c	bl	__ZNSt3__110__list_impINS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyENS_4lessIS7_EENS5_INS_4pairIKS7_S9_EEEEEENS5_ISG_EEE5clearEv
000000000010cf40	mov	x0, x20
000000000010cf44	bl	__ZNSt3__110__list_impINS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyENS_4lessIS7_EENS5_INS_4pairIKS7_S9_EEEEEENS5_ISG_EEE5clearEv
000000000010cf48	mov	x0, x19
000000000010cf4c	bl	__ZN24csTransactionBroadcasterD2Ev
000000000010cf50	mov	x0, x23
000000000010cf54	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `csMonoThreadRunner::WaitForQuit()`

- **符号原名**：`__ZN18csMonoThreadRunner11WaitForQuitEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
000000000010cb78	sub	sp, sp, #0x50
000000000010cb7c	stp	x20, x19, [sp, #0x30]
000000000010cb80	stp	x29, x30, [sp, #0x40]
000000000010cb84	add	x29, sp, #0x40
000000000010cb88	ldr	x8, [x0, #0x60]
000000000010cb8c	cbz	x8, 0x10cbd4
000000000010cb90	mov	x19, x0
000000000010cb94	ldr	x8, [x0]
000000000010cb98	ldr	x8, [x8, #0x18]
000000000010cb9c	mov	w1, #0x3e8
000000000010cba0	blr	x8
000000000010cba4	ldr	x19, [x19, #0x60]
000000000010cba8	bl	0x576178 ; symbol stub for: _pthread_self
000000000010cbac	mov	x20, x0
000000000010cbb0	mov	x0, x19
000000000010cbb4	bl	0x574678 ; symbol stub for: __ZN5boost6thread13native_handleEv
000000000010cbb8	cmp	x20, x0
000000000010cbbc	b.eq	0x10cbe4
000000000010cbc0	mov	x0, x19
000000000010cbc4	ldp	x29, x30, [sp, #0x40]
000000000010cbc8	ldp	x20, x19, [sp, #0x30]
000000000010cbcc	add	sp, sp, #0x50
000000000010cbd0	b	0x57466c ; symbol stub for: __ZN5boost6thread13join_noexceptEv
000000000010cbd4	ldp	x29, x30, [sp, #0x40]
000000000010cbd8	ldp	x20, x19, [sp, #0x30]
000000000010cbdc	add	sp, sp, #0x50
000000000010cbe0	ret
000000000010cbe4	adrp	x2, 1292 ; 0x618000
000000000010cbe8	add	x2, x2, #0xf5f ; literal pool for: "boost thread: trying joining itself"
000000000010cbec	add	x0, sp, #0x8
000000000010cbf0	mov	w1, #0xb
000000000010cbf4	bl	__ZN5boost16thread_exceptionC2EiPKc
000000000010cbf8	adrp	x8, 1400 ; 0x684000
000000000010cbfc	add	x8, x8, #0x1b8
000000000010cc00	add	x8, x8, #0x10
000000000010cc04	str	x8, [sp, #0x8]
000000000010cc08	add	x0, sp, #0x8
000000000010cc0c	bl	__ZN5boost15throw_exceptionINS_21thread_resource_errorEEEvRKT_
000000000010cc10	brk	#0x1
000000000010cc14	mov	x19, x0
000000000010cc18	add	x0, sp, #0x8
000000000010cc1c	bl	0x575434 ; symbol stub for: __ZNSt13runtime_errorD2Ev
000000000010cc20	mov	x0, x19
000000000010cc24	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
000000000010cc28	bl	___clang_call_terminate
000000000010cc2c	bl	___clang_call_terminate
```

### `csMonoThreadRunner::~csMonoThreadRunner()`

- **符号原名**：`__ZN18csMonoThreadRunnerD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
000000000010d458	stp	x20, x19, [sp, #-0x20]!
000000000010d45c	stp	x29, x30, [sp, #0x10]
000000000010d460	add	x29, sp, #0x10
000000000010d464	mov	x19, x0
000000000010d468	adrp	x8, 1398 ; 0x683000
000000000010d46c	add	x8, x8, #0xff0
000000000010d470	str	x8, [x0]
000000000010d474	ldrb	w8, [x0, #0x188]
000000000010d478	cbnz	w8, 0x10d484
000000000010d47c	mov	x0, x19
000000000010d480	bl	__ZN18csMonoThreadRunner11WaitForQuitEv
000000000010d484	ldr	x0, [x19, #0x60]
000000000010d488	cbz	x0, 0x10d494
000000000010d48c	bl	__ZN5boost6threadD2Ev
000000000010d490	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000010d494	str	xzr, [x19, #0x60]
000000000010d498	add	x0, x19, #0x118
000000000010d49c	bl	__ZN5boost22condition_variable_anyD2Ev
000000000010d4a0	add	x0, x19, #0xd8
000000000010d4a4	bl	__ZN5boost5mutexD2Ev
000000000010d4a8	add	x0, x19, #0x98
000000000010d4ac	bl	__ZN5boost5mutexD2Ev
000000000010d4b0	add	x0, x19, #0x80
000000000010d4b4	bl	__ZNSt3__110__list_impINS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyENS_4lessIS7_EENS5_INS_4pairIKS7_S9_EEEEEENS5_ISG_EEE5clearEv
000000000010d4b8	add	x0, x19, #0x68
000000000010d4bc	bl	__ZNSt3__110__list_impINS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost3anyENS_4lessIS7_EENS5_INS_4pairIKS7_S9_EEEEEENS5_ISG_EEE5clearEv
000000000010d4c0	mov	x0, x19
000000000010d4c4	ldp	x29, x30, [sp, #0x10]
000000000010d4c8	ldp	x20, x19, [sp], #0x20
000000000010d4cc	b	__ZN24csTransactionBroadcasterD2Ev
000000000010d4d0	bl	___clang_call_terminate
```

### `csMonoThreadRunner::start()`

- **符号原名**：`__ZN18csMonoThreadRunner5startEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000010be1c	sub	sp, sp, #0x30
000000000010be20	stp	x20, x19, [sp, #0x10]
000000000010be24	stp	x29, x30, [sp, #0x20]
000000000010be28	add	x29, sp, #0x20
000000000010be2c	mov	x19, x0
000000000010be30	adrp	x8, 1401 ; 0x684000
000000000010be34	add	x8, x8, #0x2b8
000000000010be38	add	x8, x8, #0x10
000000000010be3c	stp	x8, x0, [sp]
000000000010be40	mov	w0, #0x10
000000000010be44	bl	0x5759bc ; symbol stub for: __Znwm
000000000010be48	mov	x20, x0
000000000010be4c	mov	x1, sp
000000000010be50	bl	__ZN5boost6threadC2IR15csThreadStarterEEOT_
000000000010be54	str	x20, [x19, #0x60]
000000000010be58	ldp	x29, x30, [sp, #0x20]
000000000010be5c	ldp	x20, x19, [sp, #0x10]
000000000010be60	add	sp, sp, #0x30
000000000010be64	ret
000000000010be68	mov	x19, x0
000000000010be6c	mov	x0, x20
000000000010be70	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000010be74	mov	x0, x19
000000000010be78	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

