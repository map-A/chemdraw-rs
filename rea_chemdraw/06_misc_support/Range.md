# 类反汇编规范：`Range`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Range::Intersection(Range const&) const` | 12 | Medium |
| `Range::ToString() const` | 65 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Range::ToString() const`

- **符号原名**：`__ZNK5Range8ToStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
00000000001d8b50	sub	sp, sp, #0x150
00000000001d8b54	stp	x22, x21, [sp, #0x120]
00000000001d8b58	stp	x20, x19, [sp, #0x130]
00000000001d8b5c	stp	x29, x30, [sp, #0x140]
00000000001d8b60	add	x29, sp, #0x140
00000000001d8b64	mov	x20, x0
00000000001d8b68	mov	x19, x8
00000000001d8b6c	add	x21, sp, #0x8
00000000001d8b70	add	x0, sp, #0x8
00000000001d8b74	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000001d8b78	add	x0, x21, #0x10
00000000001d8b7c	adrp	x1, 1085 ; 0x615000
00000000001d8b80	add	x1, x1, #0x8ff ; literal pool for: "["
00000000001d8b84	mov	w2, #0x1
00000000001d8b88	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001d8b8c	ldr	x1, [x20]
00000000001d8b90	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
00000000001d8b94	adrp	x1, 1087 ; 0x617000
00000000001d8b98	add	x1, x1, #0x930 ; literal pool for: ", "
00000000001d8b9c	mov	w2, #0x2
00000000001d8ba0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001d8ba4	ldr	x1, [x20, #0x8]
00000000001d8ba8	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
00000000001d8bac	adrp	x1, 1085 ; 0x615000
00000000001d8bb0	add	x1, x1, #0x901 ; literal pool for: "]"
00000000001d8bb4	mov	w2, #0x1
00000000001d8bb8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001d8bbc	add	x21, sp, #0x8
00000000001d8bc0	add	x20, x21, #0x18
00000000001d8bc4	mov	x8, x19
00000000001d8bc8	mov	x0, x20
00000000001d8bcc	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000001d8bd0	adrp	x19, 1186 ; 0x67a000
00000000001d8bd4	ldr	x19, [x19, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001d8bd8	ldr	x8, [x19]
00000000001d8bdc	str	x8, [sp, #0x8]
00000000001d8be0	ldur	x8, [x8, #-0x18]
00000000001d8be4	ldp	x9, x10, [x19, #0x40]
00000000001d8be8	str	x9, [x21, x8]
00000000001d8bec	adrp	x8, 1186 ; 0x67a000
00000000001d8bf0	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001d8bf4	add	x8, x8, #0x10
00000000001d8bf8	stp	x10, x8, [sp, #0x18]
00000000001d8bfc	ldrsb	w8, [sp, #0x77]
00000000001d8c00	tbz	w8, #0x1f, 0x1d8c0c
00000000001d8c04	ldr	x0, [sp, #0x60]
00000000001d8c08	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d8c0c	mov	x0, x20
00000000001d8c10	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000001d8c14	add	x1, x19, #0x8
00000000001d8c18	add	x19, sp, #0x8
00000000001d8c1c	add	x0, sp, #0x8
00000000001d8c20	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
00000000001d8c24	add	x0, x19, #0x80
00000000001d8c28	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000001d8c2c	ldp	x29, x30, [sp, #0x140]
00000000001d8c30	ldp	x20, x19, [sp, #0x130]
00000000001d8c34	ldp	x22, x21, [sp, #0x120]
00000000001d8c38	add	sp, sp, #0x150
00000000001d8c3c	ret
00000000001d8c40	mov	x19, x0
00000000001d8c44	add	x0, sp, #0x8
00000000001d8c48	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000001d8c4c	mov	x0, x19
00000000001d8c50	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Range::Intersection(Range const&) const`

- **符号原名**：`__ZNK5Range12IntersectionERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000001d8b20	ldp	x8, x9, [x0]
00000000001d8b24	ldp	x10, x11, [x1]
00000000001d8b28	cmp	x8, x10
00000000001d8b2c	csel	x12, x8, x10, hi
00000000001d8b30	add	x8, x9, x8
00000000001d8b34	add	x9, x11, x10
00000000001d8b38	cmp	x9, x8
00000000001d8b3c	csel	x8, x9, x8, lo
00000000001d8b40	subs	x8, x8, x12
00000000001d8b44	csinv	x0, x12, xzr, hs
00000000001d8b48	csel	x1, xzr, x8, lo
00000000001d8b4c	ret
```

