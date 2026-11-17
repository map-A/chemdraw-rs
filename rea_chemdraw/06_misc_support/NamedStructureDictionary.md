# 类反汇编规范：`NamedStructureDictionary`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `NamedStructureDictionary::GetStructureSmiles(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 24 | Medium |
| `NamedStructureDictionary::AddToDictionary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 28 | Medium |
| `NamedStructureDictionary::DeleteStructure(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `NamedStructureDictionary::WriteNamedStructDictionaryToFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 323 | Complex |
| `NamedStructureDictionary::IsStructNameExists(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 11 | Medium |
| `NamedStructureDictionary::~NamedStructureDictionary()` | 25 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `NamedStructureDictionary::WriteNamedStructDictionaryToFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN24NamedStructureDictionary32WriteNamedStructDictionaryToFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：323 行

```asm
000000000014ebfc	stp	x28, x27, [sp, #-0x60]!
000000000014ec00	stp	x26, x25, [sp, #0x10]
000000000014ec04	stp	x24, x23, [sp, #0x20]
000000000014ec08	stp	x22, x21, [sp, #0x30]
000000000014ec0c	stp	x20, x19, [sp, #0x40]
000000000014ec10	stp	x29, x30, [sp, #0x50]
000000000014ec14	add	x29, sp, #0x50
000000000014ec18	sub	sp, sp, #0x290
000000000014ec1c	mov	x19, x0
000000000014ec20	adrp	x8, 1324 ; 0x67a000
000000000014ec24	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000014ec28	ldr	x8, [x8]
000000000014ec2c	stur	x8, [x29, #-0x60]
000000000014ec30	ldrsb	w8, [x1, #0x17]
000000000014ec34	ldr	x9, [x1]
000000000014ec38	cmp	w8, #0x0
000000000014ec3c	csel	x1, x9, x1, lt
000000000014ec40	add	x0, sp, #0x48
000000000014ec44	mov	w2, #0x10
000000000014ec48	bl	__ZNSt3__114basic_ofstreamIcNS_11char_traitsIcEEEC1EPKcj
000000000014ec4c	adrp	x1, 1223 ; 0x615000
000000000014ec50	add	x1, x1, #0x99a ; literal pool for: "<?xml version=\"1.0\" encoding=\"UTF-8\" ?>"
000000000014ec54	add	x0, sp, #0x48
000000000014ec58	mov	w2, #0x27
000000000014ec5c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ec60	mov	x20, x0
000000000014ec64	add	x21, sp, #0x30
000000000014ec68	add	x8, sp, #0x30
000000000014ec6c	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
000000000014ec70	ldrb	w8, [sp, #0x47]
000000000014ec74	sxtb	w9, w8
000000000014ec78	ldp	x10, x11, [sp, #0x30]
000000000014ec7c	cmp	w9, #0x0
000000000014ec80	csel	x1, x10, x21, lt
000000000014ec84	csel	x2, x11, x8, lt
000000000014ec88	mov	x0, x20
000000000014ec8c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ec90	ldrsb	w8, [sp, #0x47]
000000000014ec94	tbz	w8, #0x1f, 0x14eca0
000000000014ec98	ldr	x0, [sp, #0x30]
000000000014ec9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014eca0	adrp	x1, 1227 ; 0x619000
000000000014eca4	add	x1, x1, #0xf58 ; literal pool for: "<"
000000000014eca8	add	x0, sp, #0x48
000000000014ecac	mov	w2, #0x1
000000000014ecb0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ecb4	adrp	x1, 1227 ; 0x619000
000000000014ecb8	add	x1, x1, #0xf5a ; literal pool for: "chemicalstructures"
000000000014ecbc	mov	w2, #0x12
000000000014ecc0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ecc4	adrp	x1, 1223 ; 0x615000
000000000014ecc8	add	x1, x1, #0x774 ; literal pool for: " "
000000000014eccc	mov	w2, #0x1
000000000014ecd0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ecd4	adrp	x1, 1227 ; 0x619000
000000000014ecd8	add	x1, x1, #0xf6d ; literal pool for: "version"
000000000014ecdc	mov	w2, #0x7
000000000014ece0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ece4	adrp	x1, 1227 ; 0x619000
000000000014ece8	add	x1, x1, #0xf75 ; literal pool for: "=\""
000000000014ecec	mov	w2, #0x2
000000000014ecf0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ecf4	adrp	x1, 1227 ; 0x619000
000000000014ecf8	add	x1, x1, #0xf78 ; literal pool for: "26.0.0.6599"
000000000014ecfc	mov	w2, #0xb
000000000014ed00	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ed04	adrp	x1, 1227 ; 0x619000
000000000014ed08	add	x1, x1, #0xf84 ; literal pool for: "\""
000000000014ed0c	mov	w2, #0x1
000000000014ed10	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ed14	adrp	x1, 1223 ; 0x615000
000000000014ed18	add	x1, x1, #0x774 ; literal pool for: " "
000000000014ed1c	mov	w2, #0x1
000000000014ed20	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ed24	adrp	x1, 1227 ; 0x619000
000000000014ed28	add	x1, x1, #0xf86 ; literal pool for: "description"
000000000014ed2c	mov	w2, #0xb
000000000014ed30	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ed34	adrp	x1, 1227 ; 0x619000
000000000014ed38	add	x1, x1, #0xf75 ; literal pool for: "=\""
000000000014ed3c	mov	w2, #0x2
000000000014ed40	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ed44	adrp	x1, 1227 ; 0x619000
000000000014ed48	add	x1, x1, #0xf92 ; literal pool for: "user based name_struct file"
000000000014ed4c	mov	w2, #0x1b
000000000014ed50	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ed54	adrp	x1, 1227 ; 0x619000
000000000014ed58	add	x1, x1, #0xf84 ; literal pool for: "\""
000000000014ed5c	mov	w2, #0x1
000000000014ed60	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ed64	adrp	x1, 1227 ; 0x619000
000000000014ed68	add	x1, x1, #0xfae ; literal pool for: ">"
000000000014ed6c	mov	w2, #0x1
000000000014ed70	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ed74	mov	x20, x0
000000000014ed78	add	x21, sp, #0x30
000000000014ed7c	add	x8, sp, #0x30
000000000014ed80	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
000000000014ed84	ldrb	w8, [sp, #0x47]
000000000014ed88	sxtb	w9, w8
000000000014ed8c	ldp	x10, x11, [sp, #0x30]
000000000014ed90	cmp	w9, #0x0
000000000014ed94	csel	x1, x10, x21, lt
000000000014ed98	csel	x2, x11, x8, lt
000000000014ed9c	mov	x0, x20
000000000014eda0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014eda4	ldrsb	w8, [sp, #0x47]
000000000014eda8	tbz	w8, #0x1f, 0x14edb4
000000000014edac	ldr	x0, [sp, #0x30]
000000000014edb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014edb4	ldr	x22, [x19], #0x8
000000000014edb8	cmp	x22, x19
000000000014edbc	b.eq	0x14efa0
000000000014edc0	adrp	x23, 1223 ; 0x615000
000000000014edc4	add	x23, x23, #0x774 ; literal pool for: " "
000000000014edc8	adrp	x25, 1227 ; 0x619000
000000000014edcc	add	x25, x25, #0xf75 ; literal pool for: "=\""
000000000014edd0	adrp	x26, 1227 ; 0x619000
000000000014edd4	add	x26, x26, #0xf84 ; literal pool for: "\""
000000000014edd8	adrp	x27, 1227 ; 0x619000
000000000014eddc	add	x27, x27, #0xfbc ; literal pool for: "smiles"
000000000014ede0	adrp	x28, 1227 ; 0x619000
000000000014ede4	add	x28, x28, #0xfc3 ; literal pool for: "/"
000000000014ede8	mov	x24, sp
000000000014edec	adrp	x20, 1227 ; 0x619000
000000000014edf0	add	x20, x20, #0xfae ; literal pool for: ">"
000000000014edf4	stp	xzr, xzr, [sp, #0x30]
000000000014edf8	str	xzr, [sp, #0x40]
000000000014edfc	stp	xzr, xzr, [sp, #0x18]
000000000014ee00	add	x1, x22, #0x20
000000000014ee04	str	xzr, [sp, #0x28]
000000000014ee08	add	x0, sp, #0x30
000000000014ee0c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000014ee10	add	x1, x22, #0x38
000000000014ee14	add	x0, sp, #0x18
000000000014ee18	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000014ee1c	add	x0, sp, #0x48
000000000014ee20	adrp	x1, 1223 ; 0x615000
000000000014ee24	add	x1, x1, #0xea0 ; literal pool for: "\t"
000000000014ee28	mov	w2, #0x1
000000000014ee2c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ee30	adrp	x1, 1227 ; 0x619000
000000000014ee34	add	x1, x1, #0xf58 ; literal pool for: "<"
000000000014ee38	mov	w2, #0x1
000000000014ee3c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ee40	adrp	x1, 1227 ; 0x619000
000000000014ee44	add	x1, x1, #0xfb0 ; literal pool for: "struct"
000000000014ee48	mov	w2, #0x6
000000000014ee4c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ee50	mov	x1, x23
000000000014ee54	mov	w2, #0x1
000000000014ee58	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ee5c	adrp	x1, 1227 ; 0x619000
000000000014ee60	add	x1, x1, #0xfb7 ; literal pool for: "name"
000000000014ee64	mov	w2, #0x4
000000000014ee68	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ee6c	mov	x1, x25
000000000014ee70	mov	w2, #0x2
000000000014ee74	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ee78	ldrb	w8, [sp, #0x47]
000000000014ee7c	sxtb	w9, w8
000000000014ee80	ldp	x10, x11, [sp, #0x30]
000000000014ee84	cmp	w9, #0x0
000000000014ee88	add	x9, sp, #0x30
000000000014ee8c	csel	x1, x10, x9, lt
000000000014ee90	csel	x2, x11, x8, lt
000000000014ee94	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ee98	mov	x1, x26
000000000014ee9c	mov	w2, #0x1
000000000014eea0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014eea4	mov	x1, x23
000000000014eea8	mov	w2, #0x1
000000000014eeac	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014eeb0	mov	x1, x27
000000000014eeb4	mov	w2, #0x6
000000000014eeb8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014eebc	mov	x1, x25
000000000014eec0	mov	w2, #0x2
000000000014eec4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014eec8	ldrb	w8, [sp, #0x2f]
000000000014eecc	sxtb	w9, w8
000000000014eed0	ldp	x10, x11, [sp, #0x18]
000000000014eed4	cmp	w9, #0x0
000000000014eed8	add	x9, sp, #0x18
000000000014eedc	csel	x1, x10, x9, lt
000000000014eee0	csel	x2, x11, x8, lt
000000000014eee4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014eee8	mov	x1, x26
000000000014eeec	mov	w2, #0x1
000000000014eef0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014eef4	mov	x1, x28
000000000014eef8	mov	w2, #0x1
000000000014eefc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ef00	mov	x1, x20
000000000014ef04	mov	w2, #0x1
000000000014ef08	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ef0c	mov	x21, x0
000000000014ef10	mov	x8, sp
000000000014ef14	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
000000000014ef18	ldrb	w8, [sp, #0x17]
000000000014ef1c	sxtb	w9, w8
000000000014ef20	ldp	x10, x11, [sp]
000000000014ef24	cmp	w9, #0x0
000000000014ef28	csel	x1, x10, x24, lt
000000000014ef2c	csel	x2, x11, x8, lt
000000000014ef30	mov	x0, x21
000000000014ef34	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014ef38	ldrsb	w8, [sp, #0x17]
000000000014ef3c	tbz	w8, #0x1f, 0x14ef48
000000000014ef40	ldr	x0, [sp]
000000000014ef44	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014ef48	ldrsb	w8, [sp, #0x2f]
000000000014ef4c	tbz	w8, #0x1f, 0x14ef58
000000000014ef50	ldr	x0, [sp, #0x18]
000000000014ef54	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014ef58	ldrsb	w8, [sp, #0x47]
000000000014ef5c	tbz	w8, #0x1f, 0x14ef68
000000000014ef60	ldr	x0, [sp, #0x30]
000000000014ef64	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014ef68	ldr	x9, [x22, #0x8]
000000000014ef6c	cbz	x9, 0x14ef80
000000000014ef70	mov	x8, x9
000000000014ef74	ldr	x9, [x9]
000000000014ef78	cbnz	x9, 0x14ef70
000000000014ef7c	b	0x14ef94
000000000014ef80	ldr	x8, [x22, #0x10]
000000000014ef84	ldr	x9, [x8]
000000000014ef88	cmp	x9, x22
000000000014ef8c	mov	x22, x8
000000000014ef90	b.ne	0x14ef80
000000000014ef94	mov	x22, x8
000000000014ef98	cmp	x8, x19
000000000014ef9c	b.ne	0x14edf4
000000000014efa0	adrp	x1, 1227 ; 0x619000
000000000014efa4	add	x1, x1, #0xfc5 ; literal pool for: "</"
000000000014efa8	add	x0, sp, #0x48
000000000014efac	mov	w2, #0x2
000000000014efb0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014efb4	adrp	x1, 1227 ; 0x619000
000000000014efb8	add	x1, x1, #0xf5a ; literal pool for: "chemicalstructures"
000000000014efbc	mov	w2, #0x12
000000000014efc0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014efc4	adrp	x1, 1227 ; 0x619000
000000000014efc8	add	x1, x1, #0xfae ; literal pool for: ">"
000000000014efcc	mov	w2, #0x1
000000000014efd0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000014efd4	mov	x19, x0
000000000014efd8	add	x20, sp, #0x30
000000000014efdc	add	x8, sp, #0x30
000000000014efe0	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
; ... (truncated 73 instructions)
```

### `NamedStructureDictionary::AddToDictionary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN24NamedStructureDictionary15AddToDictionaryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000014e228	sub	sp, sp, #0x50
000000000014e22c	stp	x20, x19, [sp, #0x30]
000000000014e230	stp	x29, x30, [sp, #0x40]
000000000014e234	add	x29, sp, #0x40
000000000014e238	mov	x19, x0
000000000014e23c	mov	x0, sp
000000000014e240	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_EC2B8ue170006ILb1ELPv0EEERKS6_SB_
000000000014e244	mov	x1, sp
000000000014e248	mov	x2, sp
000000000014e24c	mov	x0, x19
000000000014e250	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS7_S7_EEEEENSF_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000014e254	ldrsb	w8, [sp, #0x2f]
000000000014e258	tbz	w8, #0x1f, 0x14e264
000000000014e25c	ldr	x0, [sp, #0x18]
000000000014e260	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e264	ldrsb	w8, [sp, #0x17]
000000000014e268	tbz	w8, #0x1f, 0x14e274
000000000014e26c	ldr	x0, [sp]
000000000014e270	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e274	ldp	x29, x30, [sp, #0x40]
000000000014e278	ldp	x20, x19, [sp, #0x30]
000000000014e27c	add	sp, sp, #0x50
000000000014e280	ret
000000000014e284	mov	x19, x0
000000000014e288	mov	x0, sp
000000000014e28c	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_ED1Ev
000000000014e290	mov	x0, x19
000000000014e294	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NamedStructureDictionary::~NamedStructureDictionary()`

- **符号原名**：`__ZN24NamedStructureDictionaryD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
000000000014f2bc	stp	x20, x19, [sp, #-0x20]!
000000000014f2c0	stp	x29, x30, [sp, #0x10]
000000000014f2c4	add	x29, sp, #0x10
000000000014f2c8	mov	x19, x0
000000000014f2cc	mov	x20, x0
000000000014f2d0	ldr	x1, [x20, #0x8]!
000000000014f2d4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000014f2d8	str	x20, [x19]
000000000014f2dc	str	xzr, [x19, #0x10]
000000000014f2e0	str	xzr, [x20]
000000000014f2e4	ldrsb	w8, [x19, #0x47]
000000000014f2e8	tbz	w8, #0x1f, 0x14f2f4
000000000014f2ec	ldr	x0, [x19, #0x30]
000000000014f2f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014f2f4	ldrsb	w8, [x19, #0x2f]
000000000014f2f8	tbz	w8, #0x1f, 0x14f304
000000000014f2fc	ldr	x0, [x19, #0x18]
000000000014f300	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014f304	ldr	x1, [x19, #0x8]
000000000014f308	mov	x0, x19
000000000014f30c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000014f310	mov	x0, x19
000000000014f314	ldp	x29, x30, [sp, #0x10]
000000000014f318	ldp	x20, x19, [sp], #0x20
000000000014f31c	ret
```

### `NamedStructureDictionary::GetStructureSmiles(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN24NamedStructureDictionary18GetStructureSmilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000014e1c8	stp	x20, x19, [sp, #-0x20]!
000000000014e1cc	stp	x29, x30, [sp, #0x10]
000000000014e1d0	add	x29, sp, #0x10
000000000014e1d4	mov	x20, x0
000000000014e1d8	mov	x19, x8
000000000014e1dc	stp	xzr, xzr, [x8]
000000000014e1e0	str	xzr, [x8, #0x10]
000000000014e1e4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000014e1e8	add	x8, x20, #0x8
000000000014e1ec	cmp	x8, x0
000000000014e1f0	b.eq	0x14e200
000000000014e1f4	add	x1, x0, #0x38
000000000014e1f8	mov	x0, x19
000000000014e1fc	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000014e200	ldp	x29, x30, [sp, #0x10]
000000000014e204	ldp	x20, x19, [sp], #0x20
000000000014e208	ret
000000000014e20c	mov	x20, x0
000000000014e210	ldrsb	w8, [x19, #0x17]
000000000014e214	tbz	w8, #0x1f, 0x14e220
000000000014e218	ldr	x0, [x19]
000000000014e21c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000014e220	mov	x0, x20
000000000014e224	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NamedStructureDictionary::IsStructNameExists(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN24NamedStructureDictionary18IsStructNameExistsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
000000000014f290	stp	x20, x19, [sp, #-0x20]!
000000000014f294	stp	x29, x30, [sp, #0x10]
000000000014f298	add	x29, sp, #0x10
000000000014f29c	mov	x19, x0
000000000014f2a0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000014f2a4	add	x8, x19, #0x8
000000000014f2a8	cmp	x8, x0
000000000014f2ac	cset	w0, ne
000000000014f2b0	ldp	x29, x30, [sp, #0x10]
000000000014f2b4	ldp	x20, x19, [sp], #0x20
000000000014f2b8	ret
```

