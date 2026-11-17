# 类反汇编规范：`MDLSketchObjObj`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchObjObj::MDLSketchObjObj(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, MDLSketchFormat)` | 146 | Complex |
| `MDLSketchObjObj::MDLSketchObjObj(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, MDLSketchFormat)` | 1 | Trivial/Inline |
| `MDLSketchObjObj::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 72 | Complex |
| `MDLSketchObjObj::~MDLSketchObjObj()` | 1 | Trivial/Inline |
| `MDLSketchObjObj::~MDLSketchObjObj()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchObjObj::MDLSketchObjObj(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, MDLSketchFormat)`

- **符号原名**：`__ZN15MDLSketchObjObjC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE15MDLSketchFormat`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：146 行

```asm
00000000000a076c	sub	sp, sp, #0x160
00000000000a0770	stp	x22, x21, [sp, #0x130]
00000000000a0774	stp	x20, x19, [sp, #0x140]
00000000000a0778	stp	x29, x30, [sp, #0x150]
00000000000a077c	add	x29, sp, #0x150
00000000000a0780	mov	x20, x2
00000000000a0784	mov	x19, x0
00000000000a0788	str	w1, [x0, #0x8]
00000000000a078c	stp	xzr, xzr, [x0, #0x18]
00000000000a0790	str	xzr, [x0, #0x10]
00000000000a0794	str	wzr, [x0, #0x28]
00000000000a0798	adrp	x8, 2359 ; 0x9d7000
00000000000a079c	add	x8, x8, #0x5b8
00000000000a07a0	add	x8, x8, #0x10
00000000000a07a4	str	x8, [x0]
00000000000a07a8	cmp	w3, #0x2
00000000000a07ac	b.ne	0xa07cc
00000000000a07b0	ldrsb	w8, [x20, #0x17]
00000000000a07b4	tbnz	w8, #0x1f, 0xa0854
00000000000a07b8	ldr	q0, [x20]
00000000000a07bc	str	q0, [sp]
00000000000a07c0	ldr	x8, [x20, #0x10]
00000000000a07c4	str	x8, [sp, #0x10]
00000000000a07c8	b	0xa0860
00000000000a07cc	mov	x0, sp
00000000000a07d0	mov	x1, x20
00000000000a07d4	mov	w2, #0x8
00000000000a07d8	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a07dc	mov	x20, sp
00000000000a07e0	mov	x1, sp
00000000000a07e4	mov	x0, x19
00000000000a07e8	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a07ec	str	w0, [x19, #0x2c]
00000000000a07f0	adrp	x21, 2308 ; 0x9a4000
00000000000a07f4	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a07f8	ldr	x8, [x21]
00000000000a07fc	str	x8, [sp]
00000000000a0800	ldr	x9, [x21, #0x18]
00000000000a0804	ldur	x8, [x8, #-0x18]
00000000000a0808	str	x9, [x20, x8]
00000000000a080c	add	x20, x20, #0x10
00000000000a0810	adrp	x8, 2360 ; 0x9d8000
00000000000a0814	add	x8, x8, #0x750
00000000000a0818	add	x8, x8, #0x10
00000000000a081c	str	x8, [sp, #0x10]
00000000000a0820	ldrsb	w8, [sp, #0x67]
00000000000a0824	tbz	w8, #0x1f, 0xa0830
00000000000a0828	ldr	x0, [sp, #0x50]
00000000000a082c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a0830	mov	x0, x20
00000000000a0834	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a0838	add	x1, x21, #0x8
00000000000a083c	mov	x20, sp
00000000000a0840	mov	x0, sp
00000000000a0844	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a0848	add	x0, x20, #0x78
00000000000a084c	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a0850	b	0xa0954
00000000000a0854	ldp	x1, x2, [x20]
00000000000a0858	mov	x0, sp
00000000000a085c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000a0860	ldrsb	w9, [sp, #0x17]
00000000000a0864	and	w8, w9, #0xff
00000000000a0868	tbnz	w9, #0x1f, 0xa0878
00000000000a086c	cbz	w8, 0xa0904
00000000000a0870	mov	x9, sp
00000000000a0874	b	0xa0884
00000000000a0878	ldr	x9, [sp, #0x8]
00000000000a087c	cbz	x9, 0xa0904
00000000000a0880	ldr	x9, [sp]
00000000000a0884	ldrb	w9, [x9]
00000000000a0888	cmp	w9, #0x20
00000000000a088c	b.ne	0xa0904
00000000000a0890	sub	x0, x29, #0x40
00000000000a0894	mov	x1, sp
00000000000a0898	sub	x4, x29, #0x28
00000000000a089c	mov	w2, #0x1
00000000000a08a0	mov	x3, #-0x1
00000000000a08a4	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000000a08a8	ldrsb	w8, [sp, #0x17]
00000000000a08ac	tbz	w8, #0x1f, 0xa08b8
00000000000a08b0	ldr	x0, [sp]
00000000000a08b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a08b8	ldur	q0, [x29, #-0x40]
00000000000a08bc	str	q0, [sp]
00000000000a08c0	ldur	x8, [x29, #-0x30]
00000000000a08c4	str	x8, [sp, #0x10]
00000000000a08c8	b	0xa0860
00000000000a08cc	sub	x0, x29, #0x40
00000000000a08d0	sub	x4, x29, #0x28
00000000000a08d4	mov	x1, x20
00000000000a08d8	mov	x2, #0x0
00000000000a08dc	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000000a08e0	ldrsb	w8, [sp, #0x17]
00000000000a08e4	tbz	w8, #0x1f, 0xa08f0
00000000000a08e8	ldr	x0, [sp]
00000000000a08ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a08f0	ldur	x8, [x29, #-0x30]
00000000000a08f4	str	x8, [sp, #0x10]
00000000000a08f8	ldur	q0, [x29, #-0x40]
00000000000a08fc	str	q0, [sp]
00000000000a0900	lsr	x8, x8, #56
00000000000a0904	tbnz	w8, #0x7, 0xa091c
00000000000a0908	cbz	w8, 0xa0938
00000000000a090c	mov	w8, w8
00000000000a0910	sub	x3, x8, #0x1
00000000000a0914	mov	x8, sp
00000000000a0918	b	0xa092c
00000000000a091c	ldr	x8, [sp, #0x8]
00000000000a0920	cbz	x8, 0xa0938
00000000000a0924	sub	x3, x8, #0x1
00000000000a0928	ldr	x8, [sp]
00000000000a092c	ldrb	w8, [x8, x3]
00000000000a0930	cmp	w8, #0x20
00000000000a0934	b.eq	0xa08cc
00000000000a0938	mov	x0, sp
00000000000a093c	bl	__ZN29MDLSketchObjectTypeTranslator13SketchObjTypeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000a0940	str	w0, [x19, #0x2c]
00000000000a0944	ldrsb	w8, [sp, #0x17]
00000000000a0948	tbz	w8, #0x1f, 0xa0954
00000000000a094c	ldr	x0, [sp]
00000000000a0950	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a0954	mov	x0, x19
00000000000a0958	ldp	x29, x30, [sp, #0x150]
00000000000a095c	ldp	x20, x19, [sp, #0x140]
00000000000a0960	ldp	x22, x21, [sp, #0x130]
00000000000a0964	add	sp, sp, #0x160
00000000000a0968	ret
00000000000a096c	b	0xa0984
00000000000a0970	b	0xa0990
00000000000a0974	mov	x20, x0
00000000000a0978	mov	x0, sp
00000000000a097c	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a0980	b	0xa09a4
00000000000a0984	mov	x20, x0
00000000000a0988	b	0xa09a4
00000000000a098c	b	0xa0990
00000000000a0990	mov	x20, x0
00000000000a0994	ldrsb	w8, [sp, #0x17]
00000000000a0998	tbz	w8, #0x1f, 0xa09a4
00000000000a099c	ldr	x0, [sp]
00000000000a09a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a09a4	mov	x0, x19
00000000000a09a8	bl	__ZN12MDLSketchObjD2Ev
00000000000a09ac	mov	x0, x20
00000000000a09b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchObjObj::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK15MDLSketchObjObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
0000000000752b10	sub	sp, sp, #0x60
0000000000752b14	stp	x22, x21, [sp, #0x30]
0000000000752b18	stp	x20, x19, [sp, #0x40]
0000000000752b1c	stp	x29, x30, [sp, #0x50]
0000000000752b20	add	x29, sp, #0x50
0000000000752b24	mov	x19, x1
0000000000752b28	mov	x20, x0
0000000000752b2c	mov	x21, x8
0000000000752b30	stp	xzr, xzr, [sp, #0x18]
0000000000752b34	str	xzr, [sp, #0x28]
0000000000752b38	add	x0, x0, #0x2c
0000000000752b3c	cmp	w1, #0x2
0000000000752b40	b.ne	0x752b74
0000000000752b44	mov	x22, sp
0000000000752b48	mov	x8, sp
0000000000752b4c	bl	__ZN29MDLSketchObjectTypeTranslator13SketchObjNameERK16MDLSketchObjType
0000000000752b50	ldrb	w8, [sp, #0x17]
0000000000752b54	sxtb	w9, w8
0000000000752b58	ldp	x10, x11, [sp]
0000000000752b5c	cmp	w9, #0x0
0000000000752b60	csel	x1, x10, x22, lt
0000000000752b64	csel	x2, x11, x8, lt
0000000000752b68	add	x0, sp, #0x18
0000000000752b6c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000752b70	b	0x752ba8
0000000000752b74	ldr	w2, [x0]
0000000000752b78	mov	x22, sp
0000000000752b7c	mov	x8, sp
0000000000752b80	mov	x1, x19
0000000000752b84	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
0000000000752b88	ldrb	w8, [sp, #0x17]
0000000000752b8c	sxtb	w9, w8
0000000000752b90	ldp	x10, x11, [sp]
0000000000752b94	cmp	w9, #0x0
0000000000752b98	csel	x1, x10, x22, lt
0000000000752b9c	csel	x2, x11, x8, lt
0000000000752ba0	add	x0, sp, #0x18
0000000000752ba4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000752ba8	ldrsb	w8, [sp, #0x17]
0000000000752bac	tbz	w8, #0x1f, 0x752bb8
0000000000752bb0	ldr	x0, [sp]
0000000000752bb4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000752bb8	add	x2, sp, #0x18
0000000000752bbc	mov	x8, x21
0000000000752bc0	mov	x0, x20
0000000000752bc4	mov	x1, x19
0000000000752bc8	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000752bcc	ldrsb	w8, [sp, #0x2f]
0000000000752bd0	tbz	w8, #0x1f, 0x752bdc
0000000000752bd4	ldr	x0, [sp, #0x18]
0000000000752bd8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000752bdc	ldp	x29, x30, [sp, #0x50]
0000000000752be0	ldp	x20, x19, [sp, #0x40]
0000000000752be4	ldp	x22, x21, [sp, #0x30]
0000000000752be8	add	sp, sp, #0x60
0000000000752bec	ret
0000000000752bf0	b	0x752bf8
0000000000752bf4	b	0x752c14
0000000000752bf8	mov	x19, x0
0000000000752bfc	ldrsb	w8, [sp, #0x17]
0000000000752c00	tbz	w8, #0x1f, 0x752c18
0000000000752c04	ldr	x0, [sp]
0000000000752c08	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000752c0c	b	0x752c18
0000000000752c10	b	0x752c14
0000000000752c14	mov	x19, x0
0000000000752c18	ldrsb	w8, [sp, #0x2f]
0000000000752c1c	tbz	w8, #0x1f, 0x752c28
0000000000752c20	ldr	x0, [sp, #0x18]
0000000000752c24	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000752c28	mov	x0, x19
0000000000752c2c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchObjObj::~MDLSketchObjObj()`

- **符号原名**：`__ZN15MDLSketchObjObjD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000758ee4	stp	x29, x30, [sp, #-0x10]!
0000000000758ee8	mov	x29, sp
0000000000758eec	bl	__ZN12MDLSketchObjD2Ev
0000000000758ef0	ldp	x29, x30, [sp], #0x10
0000000000758ef4	b	0x889280 ; symbol stub for: __ZdlPv
```

