# 类反汇编规范：`invalid_cdx_error`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `invalid_cdx_error::~invalid_cdx_error()` | 1 | Trivial/Inline |
| `invalid_cdx_error::~invalid_cdx_error()` | 16 | Medium |
| `invalid_cdx_error::~invalid_cdx_error()` | 5 | Medium |
| `invalid_cdx_error::what() const` | 7 | Medium |
| `invalid_cdx_error::invalid_cdx_error(int, unsigned short, unsigned short)` | 98 | Complex |
| `invalid_cdx_error::invalid_cdx_error(int, unsigned short, unsigned short)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `invalid_cdx_error::invalid_cdx_error(int, unsigned short, unsigned short)`

- **符号原名**：`__ZN17invalid_cdx_errorC2Eitt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：98 行

```asm
0000000000693608	sub	sp, sp, #0x160
000000000069360c	stp	x28, x27, [sp, #0x120]
0000000000693610	stp	x22, x21, [sp, #0x130]
0000000000693614	stp	x20, x19, [sp, #0x140]
0000000000693618	stp	x29, x30, [sp, #0x150]
000000000069361c	add	x29, sp, #0x150
0000000000693620	mov	x19, x0
0000000000693624	adrp	x8, 787 ; 0x9a6000
0000000000693628	add	x8, x8, #0x340
000000000069362c	add	x8, x8, #0x10
0000000000693630	str	x8, [x0]
0000000000693634	str	w1, [x0, #0x8]
0000000000693638	strh	w2, [x0, #0xc]
000000000069363c	strh	w3, [x0, #0xe]
0000000000693640	mov	x21, x0
0000000000693644	str	xzr, [x21, #0x10]!
0000000000693648	stp	xzr, xzr, [x0, #0x18]
000000000069364c	add	x0, sp, #0x18
0000000000693650	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000693654	adrp	x1, 679 ; 0x93a000
0000000000693658	add	x1, x1, #0x7f1 ; literal pool for: "Invalid CDX format in object ID "
000000000069365c	add	x0, sp, #0x18
0000000000693660	mov	w2, #0x20
0000000000693664	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000693668	ldr	w1, [x19, #0x8]
000000000069366c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000693670	adrp	x1, 679 ; 0x93a000
0000000000693674	add	x1, x1, #0x812 ; literal pool for: " type "
0000000000693678	mov	w2, #0x6
000000000069367c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000693680	ldrh	w1, [x19, #0xc]
0000000000693684	bl	0x888fbc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEt
0000000000693688	ldrh	w8, [x19, #0xe]
000000000069368c	cbz	w8, 0x6936ac
0000000000693690	adrp	x1, 679 ; 0x93a000
0000000000693694	add	x1, x1, #0x819 ; literal pool for: " attribute "
0000000000693698	add	x0, sp, #0x18
000000000069369c	mov	w2, #0xb
00000000006936a0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006936a4	ldrh	w1, [x19, #0xe]
00000000006936a8	bl	0x888fbc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEt
00000000006936ac	add	x8, sp, #0x18
00000000006936b0	add	x20, x8, #0x8
00000000006936b4	mov	x8, sp
00000000006936b8	mov	x0, x20
00000000006936bc	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000006936c0	ldrsb	w8, [x19, #0x27]
00000000006936c4	tbz	w8, #0x1f, 0x6936d0
00000000006936c8	ldr	x0, [x21]
00000000006936cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006936d0	ldr	q0, [sp]
00000000006936d4	str	q0, [x21]
00000000006936d8	ldr	x8, [sp, #0x10]
00000000006936dc	str	x8, [x21, #0x10]
00000000006936e0	adrp	x21, 837 ; 0x9d8000
00000000006936e4	add	x21, x21, #0x6c8
00000000006936e8	ldr	x8, [x21]
00000000006936ec	str	x8, [sp, #0x18]
00000000006936f0	ldr	x9, [x21, #0x18]
00000000006936f4	ldur	x8, [x8, #-0x18]
00000000006936f8	add	x22, sp, #0x18
00000000006936fc	str	x9, [x22, x8]
0000000000693700	adrp	x8, 837 ; 0x9d8000
0000000000693704	add	x8, x8, #0x750
0000000000693708	add	x8, x8, #0x10
000000000069370c	str	x8, [sp, #0x20]
0000000000693710	ldrsb	w8, [sp, #0x77]
0000000000693714	tbz	w8, #0x1f, 0x693720
0000000000693718	ldr	x0, [sp, #0x60]
000000000069371c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000693720	mov	x0, x20
0000000000693724	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000693728	add	x1, x21, #0x8
000000000069372c	add	x0, sp, #0x18
0000000000693730	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000693734	add	x0, x22, #0x70
0000000000693738	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000069373c	mov	x0, x19
0000000000693740	ldp	x29, x30, [sp, #0x150]
0000000000693744	ldp	x20, x19, [sp, #0x140]
0000000000693748	ldp	x22, x21, [sp, #0x130]
000000000069374c	ldp	x28, x27, [sp, #0x120]
0000000000693750	add	sp, sp, #0x160
0000000000693754	ret
0000000000693758	b	0x693764
000000000069375c	mov	x20, x0
0000000000693760	b	0x693770
0000000000693764	mov	x20, x0
0000000000693768	add	x0, sp, #0x18
000000000069376c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000693770	ldrsb	w8, [x19, #0x27]
0000000000693774	tbz	w8, #0x1f, 0x693780
0000000000693778	ldr	x0, [x21]
000000000069377c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000693780	mov	x0, x19
0000000000693784	bl	0x889244 ; symbol stub for: __ZNSt9exceptionD2Ev
0000000000693788	mov	x0, x20
000000000069378c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `invalid_cdx_error::~invalid_cdx_error()`

- **符号原名**：`__ZN17invalid_cdx_errorD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000000508e0	stp	x20, x19, [sp, #-0x20]!
00000000000508e4	stp	x29, x30, [sp, #0x10]
00000000000508e8	add	x29, sp, #0x10
00000000000508ec	mov	x19, x0
00000000000508f0	adrp	x8, 2390 ; 0x9a6000
00000000000508f4	add	x8, x8, #0x340
00000000000508f8	add	x8, x8, #0x10
00000000000508fc	str	x8, [x0]
0000000000050900	ldrsb	w8, [x0, #0x27]
0000000000050904	tbz	w8, #0x1f, 0x50910
0000000000050908	ldr	x0, [x19, #0x10]
000000000005090c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000050910	mov	x0, x19
0000000000050914	ldp	x29, x30, [sp, #0x10]
0000000000050918	ldp	x20, x19, [sp], #0x20
000000000005091c	b	0x889244 ; symbol stub for: __ZNSt9exceptionD2Ev
```

### `invalid_cdx_error::what() const`

- **符号原名**：`__ZNK17invalid_cdx_error4whatEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000050934	mov	x8, x0
0000000000050938	add	x0, x0, #0x10
000000000005093c	ldrsb	w8, [x8, #0x27]
0000000000050940	tbnz	w8, #0x1f, 0x50948
0000000000050944	ret
0000000000050948	ldr	x0, [x0]
000000000005094c	ret
```

### `invalid_cdx_error::~invalid_cdx_error()`

- **符号原名**：`__ZN17invalid_cdx_errorD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000050920	stp	x29, x30, [sp, #-0x10]!
0000000000050924	mov	x29, sp
0000000000050928	bl	__ZN17invalid_cdx_errorD2Ev
000000000005092c	ldp	x29, x30, [sp], #0x10
0000000000050930	b	0x889280 ; symbol stub for: __ZdlPv
```

