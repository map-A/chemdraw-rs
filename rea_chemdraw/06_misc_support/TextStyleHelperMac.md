# 类反汇编规范：`TextStyleHelperMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `TextStyleHelperMac::AppendSpecificStyleName(unsigned char, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, unsigned char) const` | 21 | Medium |
| `TextStyleHelperMac::GetSpecificStyleName(unsigned int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 52 | Complex |
| `TextStyleHelperMac::~TextStyleHelperMac()` | 1 | Trivial/Inline |
| `TextStyleHelperMac::~TextStyleHelperMac()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `TextStyleHelperMac::GetSpecificStyleName(unsigned int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK18TextStyleHelperMac20GetSpecificStyleNameEjRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
00000000002cdfe0	sub	sp, sp, #0x40
00000000002cdfe4	stp	x20, x19, [sp, #0x20]
00000000002cdfe8	stp	x29, x30, [sp, #0x30]
00000000002cdfec	add	x29, sp, #0x30
00000000002cdff0	mov	x19, x2
00000000002cdff4	cmp	w1, #0x85
00000000002cdff8	b.eq	0x2ce03c
00000000002cdffc	cmp	w1, #0x84
00000000002ce000	b.ne	0x2ce080
00000000002ce004	adrp	x1, 859 ; 0x629000
00000000002ce008	add	x1, x1, #0xe54 ; literal pool for: "Outline"
00000000002ce00c	add	x20, sp, #0x8
00000000002ce010	add	x0, sp, #0x8
00000000002ce014	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ce018	ldrb	w8, [sp, #0x1f]
00000000002ce01c	sxtb	w9, w8
00000000002ce020	ldp	x10, x11, [sp, #0x8]
00000000002ce024	cmp	w9, #0x0
00000000002ce028	csel	x1, x10, x20, lt
00000000002ce02c	csel	x2, x11, x8, lt
00000000002ce030	mov	x0, x19
00000000002ce034	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002ce038	b	0x2ce070
00000000002ce03c	adrp	x1, 859 ; 0x629000
00000000002ce040	add	x1, x1, #0xe5c ; literal pool for: "Shadow"
00000000002ce044	add	x20, sp, #0x8
00000000002ce048	add	x0, sp, #0x8
00000000002ce04c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ce050	ldrb	w8, [sp, #0x1f]
00000000002ce054	sxtb	w9, w8
00000000002ce058	ldp	x10, x11, [sp, #0x8]
00000000002ce05c	cmp	w9, #0x0
00000000002ce060	csel	x1, x10, x20, lt
00000000002ce064	csel	x2, x11, x8, lt
00000000002ce068	mov	x0, x19
00000000002ce06c	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002ce070	ldrsb	w8, [sp, #0x1f]
00000000002ce074	tbz	w8, #0x1f, 0x2ce080
00000000002ce078	ldr	x0, [sp, #0x8]
00000000002ce07c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce080	ldp	x29, x30, [sp, #0x30]
00000000002ce084	ldp	x20, x19, [sp, #0x20]
00000000002ce088	add	sp, sp, #0x40
00000000002ce08c	ret
00000000002ce090	b	0x2ce094
00000000002ce094	mov	x19, x0
00000000002ce098	ldrsb	w8, [sp, #0x1f]
00000000002ce09c	tbz	w8, #0x1f, 0x2ce0a8
00000000002ce0a0	ldr	x0, [sp, #0x8]
00000000002ce0a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce0a8	mov	x0, x19
00000000002ce0ac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TextStyleHelperMac::AppendSpecificStyleName(unsigned char, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, unsigned char) const`

- **符号原名**：`__ZNK18TextStyleHelperMac23AppendSpecificStyleNameEhRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEh`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000002cdf8c	stp	x22, x21, [sp, #-0x30]!
00000000002cdf90	stp	x20, x19, [sp, #0x10]
00000000002cdf94	stp	x29, x30, [sp, #0x20]
00000000002cdf98	add	x29, sp, #0x20
00000000002cdf9c	mov	x19, x3
00000000002cdfa0	mov	x20, x2
00000000002cdfa4	mov	x21, x1
00000000002cdfa8	mov	x22, x0
00000000002cdfac	mov	w4, #0x8
00000000002cdfb0	mov	w5, #0x84
00000000002cdfb4	bl	__ZNK19TextStyleHelperBase15AppendStyleNameEhRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEhhj
00000000002cdfb8	mov	x0, x22
00000000002cdfbc	mov	x1, x21
00000000002cdfc0	mov	x2, x20
00000000002cdfc4	mov	x3, x19
00000000002cdfc8	mov	w4, #0x10
00000000002cdfcc	mov	w5, #0x85
00000000002cdfd0	ldp	x29, x30, [sp, #0x20]
00000000002cdfd4	ldp	x20, x19, [sp, #0x10]
00000000002cdfd8	ldp	x22, x21, [sp], #0x30
00000000002cdfdc	b	__ZNK19TextStyleHelperBase15AppendStyleNameEhRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEhhj
```

### `TextStyleHelperMac::~TextStyleHelperMac()`

- **符号原名**：`__ZN18TextStyleHelperMacD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002ce0b4	stp	x29, x30, [sp, #-0x10]!
00000000002ce0b8	mov	x29, sp
00000000002ce0bc	bl	__ZN19TextStyleHelperBaseD2Ev
00000000002ce0c0	ldp	x29, x30, [sp], #0x10
00000000002ce0c4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

