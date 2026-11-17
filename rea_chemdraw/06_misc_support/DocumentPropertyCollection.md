# 类反汇编规范：`DocumentPropertyCollection`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DocumentPropertyCollection::DocumentPropertyCollection()` | 3 | Trivial/Inline |
| `DocumentPropertyCollection::DocumentPropertyCollection()` | 3 | Trivial/Inline |
| `DocumentPropertyCollection::AddProperty(DocumentProperty const&)` | 91 | Complex |
| `DocumentPropertyCollection::DeletePropertyAtIndex(unsigned long)` | 29 | Medium |
| `DocumentPropertyCollection::GetProperties() const` | 12 | Medium |
| `DocumentPropertyCollection::SetProperties(std::__1::vector<DocumentProperty, std::__1::allocator<DocumentProperty>>)` | 51 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DocumentPropertyCollection::AddProperty(DocumentProperty const&)`

- **符号原名**：`__ZN26DocumentPropertyCollection11AddPropertyERK16DocumentProperty`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：91 行

```asm
0000000000302d80	sub	sp, sp, #0x160
0000000000302d84	stp	x22, x21, [sp, #0x130]
0000000000302d88	stp	x20, x19, [sp, #0x140]
0000000000302d8c	stp	x29, x30, [sp, #0x150]
0000000000302d90	add	x29, sp, #0x150
0000000000302d94	ldp	x8, x20, [x0]
0000000000302d98	sub	x8, x20, x8
0000000000302d9c	asr	x8, x8, #3
0000000000302da0	mov	x9, #0x6db7
0000000000302da4	movk	x9, #0xb6db, lsl #16
0000000000302da8	movk	x9, #0xdb6d, lsl #32
0000000000302dac	movk	x9, #0x6db6, lsl #48
0000000000302db0	mul	x8, x8, x9
0000000000302db4	cmp	x8, #0x64
0000000000302db8	b.hs	0x302e10
0000000000302dbc	mov	x2, x1
0000000000302dc0	mov	x19, x0
0000000000302dc4	ldr	x8, [x0, #0x10]!
0000000000302dc8	cmp	x20, x8
0000000000302dcc	b.eq	0x302df4
0000000000302dd0	mov	x1, x20
0000000000302dd4	bl	__ZNSt3__19allocatorI16DocumentPropertyE9constructB8ue170006IS1_JRKS1_EEEvPT_DpOT0_
0000000000302dd8	add	x8, x20, #0x38
0000000000302ddc	str	x8, [x19, #0x8]
0000000000302de0	ldp	x29, x30, [sp, #0x150]
0000000000302de4	ldp	x20, x19, [sp, #0x140]
0000000000302de8	ldp	x22, x21, [sp, #0x130]
0000000000302dec	add	sp, sp, #0x160
0000000000302df0	ret
0000000000302df4	mov	x0, x19
0000000000302df8	mov	x1, x2
0000000000302dfc	ldp	x29, x30, [sp, #0x150]
0000000000302e00	ldp	x20, x19, [sp, #0x140]
0000000000302e04	ldp	x22, x21, [sp, #0x130]
0000000000302e08	add	sp, sp, #0x160
0000000000302e0c	b	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
0000000000302e10	add	x19, sp, #0x18
0000000000302e14	add	x0, sp, #0x18
0000000000302e18	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000302e1c	add	x0, x19, #0x10
0000000000302e20	adrp	x1, 793 ; 0x61b000
0000000000302e24	add	x1, x1, #0xfd6 ; literal pool for: "A maximum of "
0000000000302e28	mov	w2, #0xd
0000000000302e2c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000302e30	mov	w1, #0x64
0000000000302e34	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000302e38	adrp	x1, 793 ; 0x61b000
0000000000302e3c	add	x1, x1, #0xfe4 ; literal pool for: " properties are supported in a document."
0000000000302e40	mov	w2, #0x28
0000000000302e44	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000302e48	mov	w0, #0x10
0000000000302e4c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000302e50	mov	x19, x0
0000000000302e54	add	x8, sp, #0x18
0000000000302e58	add	x0, x8, #0x18
0000000000302e5c	mov	x8, sp
0000000000302e60	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000302e64	mov	w21, #0x1
0000000000302e68	mov	x1, sp
0000000000302e6c	mov	x0, x19
0000000000302e70	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000302e74	mov	w21, #0x0
0000000000302e78	adrp	x1, 888 ; 0x67a000
0000000000302e7c	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000302e80	adrp	x2, 888 ; 0x67a000
0000000000302e84	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000302e88	mov	x0, x19
0000000000302e8c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000302e90	brk	#0x1
0000000000302e94	mov	x20, x0
0000000000302e98	ldrsb	w8, [sp, #0x17]
0000000000302e9c	tbz	w8, #0x1f, 0x302eb0
0000000000302ea0	ldr	x0, [sp]
0000000000302ea4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000302ea8	tbnz	w21, #0x0, 0x302ebc
0000000000302eac	b	0x302edc
0000000000302eb0	cbnz	w21, 0x302ebc
0000000000302eb4	b	0x302edc
0000000000302eb8	mov	x20, x0
0000000000302ebc	mov	x0, x19
0000000000302ec0	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000302ec4	b	0x302edc
0000000000302ec8	mov	x8, x20
0000000000302ecc	mov	x20, x0
0000000000302ed0	str	x8, [x19, #0x8]
0000000000302ed4	b	0x302ee4
0000000000302ed8	mov	x20, x0
0000000000302edc	add	x0, sp, #0x18
0000000000302ee0	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000302ee4	mov	x0, x20
0000000000302ee8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentPropertyCollection::SetProperties(std::__1::vector<DocumentProperty, std::__1::allocator<DocumentProperty>>)`

- **符号原名**：`__ZN26DocumentPropertyCollection13SetPropertiesENSt3__16vectorI16DocumentPropertyNS0_9allocatorIS2_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
0000000000302f90	sub	sp, sp, #0x50
0000000000302f94	stp	x22, x21, [sp, #0x20]
0000000000302f98	stp	x20, x19, [sp, #0x30]
0000000000302f9c	stp	x29, x30, [sp, #0x40]
0000000000302fa0	add	x29, sp, #0x40
0000000000302fa4	ldp	x20, x21, [x0]
0000000000302fa8	stp	x20, x21, [sp]
0000000000302fac	ldr	x22, [x0, #0x10]
0000000000302fb0	stp	xzr, xzr, [x0, #0x8]
0000000000302fb4	str	xzr, [x0]
0000000000302fb8	str	x22, [sp, #0x10]
0000000000302fbc	cmp	x0, x1
0000000000302fc0	b.eq	0x302ff0
0000000000302fc4	mov	x19, x0
0000000000302fc8	ldp	x8, x2, [x1]
0000000000302fcc	sub	x9, x2, x8
0000000000302fd0	asr	x9, x9, #3
0000000000302fd4	mov	x10, #0x6db7
0000000000302fd8	movk	x10, #0xb6db, lsl #16
0000000000302fdc	movk	x10, #0xdb6d, lsl #32
0000000000302fe0	movk	x10, #0x6db6, lsl #48
0000000000302fe4	mul	x3, x9, x10
0000000000302fe8	mov	x1, x8
0000000000302fec	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000302ff0	mov	x8, sp
0000000000302ff4	str	x8, [sp, #0x18]
0000000000302ff8	add	x0, sp, #0x18
0000000000302ffc	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000303000	ldp	x29, x30, [sp, #0x40]
0000000000303004	ldp	x20, x19, [sp, #0x30]
0000000000303008	ldp	x22, x21, [sp, #0x20]
000000000030300c	add	sp, sp, #0x50
0000000000303010	ret
0000000000303014	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000303018	ldr	q0, [x19]
000000000030301c	str	q0, [sp]
0000000000303020	stp	x20, x21, [x19]
0000000000303024	ldr	x8, [x19, #0x10]
0000000000303028	str	x22, [x19, #0x10]
000000000030302c	str	x8, [sp, #0x10]
0000000000303030	bl	0x575a4c ; symbol stub for: ___cxa_rethrow
0000000000303034	brk	#0x1
0000000000303038	mov	x19, x0
000000000030303c	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000303040	mov	x8, sp
0000000000303044	str	x8, [sp, #0x18]
0000000000303048	add	x0, sp, #0x18
000000000030304c	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000303050	mov	x0, x19
0000000000303054	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
0000000000303058	bl	___clang_call_terminate
```

### `DocumentPropertyCollection::DeletePropertyAtIndex(unsigned long)`

- **符号原名**：`__ZN26DocumentPropertyCollection21DeletePropertyAtIndexEm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
0000000000302eec	sub	sp, sp, #0x40
0000000000302ef0	stp	x22, x21, [sp, #0x10]
0000000000302ef4	stp	x20, x19, [sp, #0x20]
0000000000302ef8	stp	x29, x30, [sp, #0x30]
0000000000302efc	add	x29, sp, #0x30
0000000000302f00	mov	x19, x0
0000000000302f04	mov	w8, #0x38
0000000000302f08	ldp	x9, x2, [x0]
0000000000302f0c	madd	x3, x1, x8, x9
0000000000302f10	add	x1, x3, #0x38
0000000000302f14	add	x0, sp, #0x8
0000000000302f18	bl	__ZNKSt3__111__move_loopINS_17_ClassicAlgPolicyEEclB8ue170006IP16DocumentPropertyS5_S5_EENS_4pairIT_T1_EES7_T0_S8_
0000000000302f1c	mov	x20, x1
0000000000302f20	ldr	x21, [x19, #0x8]
0000000000302f24	cmp	x21, x1
0000000000302f28	b.eq	0x302f48
0000000000302f2c	add	x22, x19, #0x10
0000000000302f30	sub	x21, x21, #0x38
0000000000302f34	mov	x0, x22
0000000000302f38	mov	x1, x21
0000000000302f3c	bl	__ZNSt3__19allocatorI16DocumentPropertyE7destroyB8ue170006EPS1_
0000000000302f40	cmp	x21, x20
0000000000302f44	b.ne	0x302f30
0000000000302f48	str	x20, [x19, #0x8]
0000000000302f4c	ldp	x29, x30, [sp, #0x30]
0000000000302f50	ldp	x20, x19, [sp, #0x20]
0000000000302f54	ldp	x22, x21, [sp, #0x10]
0000000000302f58	add	sp, sp, #0x40
0000000000302f5c	ret
```

### `DocumentPropertyCollection::GetProperties() const`

- **符号原名**：`__ZNK26DocumentPropertyCollection13GetPropertiesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
0000000000302f60	stp	xzr, xzr, [x8]
0000000000302f64	str	xzr, [x8, #0x10]
0000000000302f68	ldp	x1, x2, [x0]
0000000000302f6c	sub	x9, x2, x1
0000000000302f70	asr	x9, x9, #3
0000000000302f74	mov	x10, #0x6db7
0000000000302f78	movk	x10, #0xb6db, lsl #16
0000000000302f7c	movk	x10, #0xdb6d, lsl #32
0000000000302f80	movk	x10, #0x6db6, lsl #48
0000000000302f84	mul	x3, x9, x10
0000000000302f88	mov	x0, x8
0000000000302f8c	b	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
```

