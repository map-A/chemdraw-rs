# 类反汇编规范：`cceObject`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceObject::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const` | 86 | Complex |
| `cceObject::~cceObject()` | 15 | Medium |
| `cceObject::~cceObject()` | 15 | Medium |
| `cceObject::GetType() const` | 2 | Trivial/Inline |
| `cceObject::GetTypePlusBases() const` | 2 | Trivial/Inline |
| `cceObject::GenerateHELMString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceObject::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const`

- **符号原名**：`__ZNK9cceObject4DumpEmRNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：86 行

```asm
00000000000844a8	sub	sp, sp, #0x50
00000000000844ac	stp	x22, x21, [sp, #0x20]
00000000000844b0	stp	x20, x19, [sp, #0x30]
00000000000844b4	stp	x29, x30, [sp, #0x40]
00000000000844b8	add	x29, sp, #0x40
00000000000844bc	mov	x21, x3
00000000000844c0	mov	x19, x2
00000000000844c4	mov	x20, x0
00000000000844c8	add	x22, sp, #0x8
00000000000844cc	add	x0, sp, #0x8
00000000000844d0	mov	w2, #0x20
00000000000844d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
00000000000844d8	ldrb	w8, [sp, #0x1f]
00000000000844dc	sxtb	w9, w8
00000000000844e0	ldp	x10, x11, [sp, #0x8]
00000000000844e4	cmp	w9, #0x0
00000000000844e8	csel	x1, x10, x22, lt
00000000000844ec	csel	x2, x11, x8, lt
00000000000844f0	mov	x0, x19
00000000000844f4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000844f8	adrp	x1, 2195 ; 0x917000
00000000000844fc	add	x1, x1, #0x55c ; literal pool for: "Object: "
0000000000084500	mov	w2, #0x8
0000000000084504	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000084508	mov	x22, x20
000000000008450c	ldr	x8, [x22, #0x8]!
0000000000084510	ldrb	w9, [x22, #0x17]
0000000000084514	sxtb	w10, w9
0000000000084518	ldr	x11, [x22, #0x8]
000000000008451c	cmp	w10, #0x0
0000000000084520	csel	x1, x8, x22, lt
0000000000084524	csel	x2, x11, x9, lt
0000000000084528	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000008452c	tbnz	w21, #0x0, 0x845c0
0000000000084530	adrp	x1, 2195 ; 0x917000
0000000000084534	add	x1, x1, #0x565 ; literal pool for: " Name: "
0000000000084538	mov	x0, x19
000000000008453c	mov	w2, #0x7
0000000000084540	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000084544	ldrb	w8, [x20, #0x1f]
0000000000084548	sxtb	w9, w8
000000000008454c	ldp	x10, x11, [x20, #0x8]
0000000000084550	cmp	w9, #0x0
0000000000084554	csel	x1, x10, x22, lt
0000000000084558	csel	x2, x11, x8, lt
000000000008455c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000084560	ldr	x8, [x20, #0x20]
0000000000084564	cbz	x8, 0x8459c
0000000000084568	adrp	x1, 2195 ; 0x917000
000000000008456c	add	x1, x1, #0x56d ; literal pool for: " Parent: "
0000000000084570	mov	x0, x19
0000000000084574	mov	w2, #0x9
0000000000084578	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000008457c	ldr	x0, [x20, #0x20]
0000000000084580	ldr	x8, [x0]
0000000000084584	ldr	x8, [x8, #0x20]
0000000000084588	mov	x1, #0x0
000000000008458c	mov	x2, x19
0000000000084590	mov	w3, #0x1
0000000000084594	blr	x8
0000000000084598	b	0x845c0
000000000008459c	adrp	x1, 2195 ; 0x917000
00000000000845a0	add	x1, x1, #0x56d ; literal pool for: " Parent: "
00000000000845a4	mov	x0, x19
00000000000845a8	mov	w2, #0x9
00000000000845ac	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000845b0	adrp	x1, 2195 ; 0x917000
00000000000845b4	add	x1, x1, #0x577 ; literal pool for: "none"
00000000000845b8	mov	w2, #0x4
00000000000845bc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000845c0	ldrsb	w8, [sp, #0x1f]
00000000000845c4	tbz	w8, #0x1f, 0x845d0
00000000000845c8	ldr	x0, [sp, #0x8]
00000000000845cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000845d0	ldp	x29, x30, [sp, #0x40]
00000000000845d4	ldp	x20, x19, [sp, #0x30]
00000000000845d8	ldp	x22, x21, [sp, #0x20]
00000000000845dc	add	sp, sp, #0x50
00000000000845e0	ret
00000000000845e4	mov	x19, x0
00000000000845e8	ldrsb	w8, [sp, #0x1f]
00000000000845ec	tbz	w8, #0x1f, 0x845f8
00000000000845f0	ldr	x0, [sp, #0x8]
00000000000845f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000845f8	mov	x0, x19
00000000000845fc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceObject::~cceObject()`

- **符号原名**：`__ZN9cceObjectD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000084600	stp	x20, x19, [sp, #-0x20]!
0000000000084604	stp	x29, x30, [sp, #0x10]
0000000000084608	add	x29, sp, #0x10
000000000008460c	mov	x19, x0
0000000000084610	adrp	x8, 2362 ; 0x9be000
0000000000084614	add	x8, x8, #0x48
0000000000084618	str	x8, [x0]
000000000008461c	ldrsb	w8, [x0, #0x1f]
0000000000084620	tbz	w8, #0x1f, 0x8462c
0000000000084624	ldr	x0, [x19, #0x8]
0000000000084628	bl	0x889280 ; symbol stub for: __ZdlPv
000000000008462c	mov	x0, x19
0000000000084630	ldp	x29, x30, [sp, #0x10]
0000000000084634	ldp	x20, x19, [sp], #0x20
0000000000084638	ret
```

### `cceObject::~cceObject()`

- **符号原名**：`__ZN9cceObjectD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000008463c	stp	x20, x19, [sp, #-0x20]!
0000000000084640	stp	x29, x30, [sp, #0x10]
0000000000084644	add	x29, sp, #0x10
0000000000084648	mov	x19, x0
000000000008464c	adrp	x8, 2362 ; 0x9be000
0000000000084650	add	x8, x8, #0x48
0000000000084654	str	x8, [x0]
0000000000084658	ldrsb	w8, [x0, #0x1f]
000000000008465c	tbz	w8, #0x1f, 0x84668
0000000000084660	ldr	x0, [x19, #0x8]
0000000000084664	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000084668	mov	x0, x19
000000000008466c	ldp	x29, x30, [sp, #0x10]
0000000000084670	ldp	x20, x19, [sp], #0x20
0000000000084674	b	0x889280 ; symbol stub for: __ZdlPv
```

