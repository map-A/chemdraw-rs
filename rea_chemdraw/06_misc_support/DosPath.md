# 类反汇编规范：`DosPath`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DosPath::DosPath(char const*, char const*, char const*, char const*)` | 19 | Medium |
| `DosPath::Split()` | 42 | Complex |
| `DosPath::DosPath(char const*, char const*, char const*, char const*)` | 19 | Medium |
| `DosPath::Path(char const*)` | 23 | Medium |
| `DosPath::Set(DosPath::Part, char const*)` | 54 | Complex |
| `DosPath::operator==(DosPath const&) const` | 86 | Complex |
| `DosPath::Dir(char const*)` | 62 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DosPath::operator==(DosPath const&) const`

- **符号原名**：`__ZNK7DosPatheqERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：86 行

```asm
000000000038efe0	sub	sp, sp, #0xa0
000000000038efe4	stp	x28, x27, [sp, #0x40]
000000000038efe8	stp	x26, x25, [sp, #0x50]
000000000038efec	stp	x24, x23, [sp, #0x60]
000000000038eff0	stp	x22, x21, [sp, #0x70]
000000000038eff4	stp	x20, x19, [sp, #0x80]
000000000038eff8	stp	x29, x30, [sp, #0x90]
000000000038effc	add	x29, sp, #0x90
000000000038f000	mov	w25, #0x0
000000000038f004	add	x8, x0, #0xc01
000000000038f008	str	x8, [sp, #0x8]
000000000038f00c	add	x24, x1, #0xc01
000000000038f010	add	x20, x0, #0x801
000000000038f014	add	x26, x1, #0x801
000000000038f018	add	x21, x0, #0x401
000000000038f01c	add	x27, x1, #0x401
000000000038f020	add	x22, x0, #0x1
000000000038f024	add	x28, x1, #0x1
000000000038f028	mov	w19, #0x1
000000000038f02c	add	x0, sp, #0x28
000000000038f030	cmp	w25, #0x3
000000000038f034	b.eq	0x38f058
000000000038f038	cmp	w25, #0x2
000000000038f03c	b.eq	0x38f068
000000000038f040	cmp	w25, #0x1
000000000038f044	b.ne	0x38f078
000000000038f048	mov	x1, x21
000000000038f04c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000038f050	mov	x1, x27
000000000038f054	b	0x38f084
000000000038f058	ldr	x1, [sp, #0x8]
000000000038f05c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000038f060	mov	x1, x24
000000000038f064	b	0x38f084
000000000038f068	mov	x1, x20
000000000038f06c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000038f070	mov	x1, x26
000000000038f074	b	0x38f084
000000000038f078	mov	x1, x22
000000000038f07c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000038f080	mov	x1, x28
000000000038f084	add	x0, sp, #0x10
000000000038f088	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000038f08c	add	x0, sp, #0x28
000000000038f090	add	x1, sp, #0x10
000000000038f094	mov	w2, #0x0
000000000038f098	bl	__ZN2cs9str_equalERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_NS_11csMatchCaseE
000000000038f09c	mov	x23, x0
000000000038f0a0	ldrsb	w8, [sp, #0x27]
000000000038f0a4	tbz	w8, #0x1f, 0x38f0b0
000000000038f0a8	ldr	x0, [sp, #0x10]
000000000038f0ac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038f0b0	ldrsb	w8, [sp, #0x3f]
000000000038f0b4	tbz	w8, #0x1f, 0x38f0c0
000000000038f0b8	ldr	x0, [sp, #0x28]
000000000038f0bc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038f0c0	tbz	w23, #0x0, 0x38f0dc
000000000038f0c4	cmp	w25, #0x3
000000000038f0c8	add	w8, w25, #0x1
000000000038f0cc	cset	w19, lo
000000000038f0d0	mov	x25, x8
000000000038f0d4	cmp	w8, #0x4
000000000038f0d8	b.ne	0x38f02c
000000000038f0dc	mov	w8, #0x1
000000000038f0e0	bic	w0, w8, w19
000000000038f0e4	ldp	x29, x30, [sp, #0x90]
000000000038f0e8	ldp	x20, x19, [sp, #0x80]
000000000038f0ec	ldp	x22, x21, [sp, #0x70]
000000000038f0f0	ldp	x24, x23, [sp, #0x60]
000000000038f0f4	ldp	x26, x25, [sp, #0x50]
000000000038f0f8	ldp	x28, x27, [sp, #0x40]
000000000038f0fc	add	sp, sp, #0xa0
000000000038f100	ret
000000000038f104	mov	x19, x0
000000000038f108	ldrsb	w8, [sp, #0x27]
000000000038f10c	tbz	w8, #0x1f, 0x38f120
000000000038f110	ldr	x0, [sp, #0x10]
000000000038f114	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038f118	b	0x38f120
000000000038f11c	mov	x19, x0
000000000038f120	ldrsb	w8, [sp, #0x3f]
000000000038f124	tbz	w8, #0x1f, 0x38f130
000000000038f128	ldr	x0, [sp, #0x28]
000000000038f12c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038f130	mov	x0, x19
000000000038f134	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `DosPath::Dir(char const*)`

- **符号原名**：`__ZN7DosPath3DirEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
00000000003911bc	sub	sp, sp, #0x50
00000000003911c0	stp	x22, x21, [sp, #0x20]
00000000003911c4	stp	x20, x19, [sp, #0x30]
00000000003911c8	stp	x29, x30, [sp, #0x40]
00000000003911cc	add	x29, sp, #0x40
00000000003911d0	mov	x20, x1
00000000003911d4	mov	x19, x0
00000000003911d8	mov	x0, x1
00000000003911dc	mov	w1, #0x3a
00000000003911e0	bl	0x889b50 ; symbol stub for: _strchr
00000000003911e4	cbz	x0, 0x3911f8
00000000003911e8	ldrb	w8, [x20]
00000000003911ec	strb	w8, [x19, #0x401]
00000000003911f0	strb	wzr, [x19, #0x402]
00000000003911f4	add	x20, x0, #0x1
00000000003911f8	mov	x0, x20
00000000003911fc	bl	0x889ba4 ; symbol stub for: _strlen
0000000000391200	cbz	x0, 0x39121c
0000000000391204	add	x8, x0, x20
0000000000391208	ldurb	w8, [x8, #-0x1]
000000000039120c	cmp	w8, #0x2f
0000000000391210	b.eq	0x39121c
0000000000391214	cmp	w8, #0x5c
0000000000391218	b.ne	0x39123c
000000000039121c	mov	x0, x19
0000000000391220	mov	w1, #0x2
0000000000391224	mov	x2, x20
0000000000391228	ldp	x29, x30, [sp, #0x40]
000000000039122c	ldp	x20, x19, [sp, #0x30]
0000000000391230	ldp	x22, x21, [sp, #0x20]
0000000000391234	add	sp, sp, #0x50
0000000000391238	b	__ZN7DosPath3SetENS_4PartEPKc
000000000039123c	add	x21, sp, #0x8
0000000000391240	add	x0, sp, #0x8
0000000000391244	mov	x1, x20
0000000000391248	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039124c	add	x0, sp, #0x8
0000000000391250	mov	w1, #0x5c
0000000000391254	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
0000000000391258	ldrsb	w8, [sp, #0x1f]
000000000039125c	ldr	x9, [sp, #0x8]
0000000000391260	cmp	w8, #0x0
0000000000391264	csel	x2, x9, x21, lt
0000000000391268	mov	x0, x19
000000000039126c	mov	w1, #0x2
0000000000391270	bl	__ZN7DosPath3SetENS_4PartEPKc
0000000000391274	ldrsb	w8, [sp, #0x1f]
0000000000391278	tbz	w8, #0x1f, 0x391284
000000000039127c	ldr	x0, [sp, #0x8]
0000000000391280	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000391284	ldp	x29, x30, [sp, #0x40]
0000000000391288	ldp	x20, x19, [sp, #0x30]
000000000039128c	ldp	x22, x21, [sp, #0x20]
0000000000391290	add	sp, sp, #0x50
0000000000391294	ret
0000000000391298	mov	x19, x0
000000000039129c	ldrsb	w8, [sp, #0x1f]
00000000003912a0	tbz	w8, #0x1f, 0x3912ac
00000000003912a4	ldr	x0, [sp, #0x8]
00000000003912a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003912ac	mov	x0, x19
00000000003912b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `DosPath::Set(DosPath::Part, char const*)`

- **符号原名**：`__ZN7DosPath3SetENS_4PartEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
000000000038ef08	stp	x22, x21, [sp, #-0x30]!
000000000038ef0c	stp	x20, x19, [sp, #0x10]
000000000038ef10	stp	x29, x30, [sp, #0x20]
000000000038ef14	add	x29, sp, #0x20
000000000038ef18	mov	x20, x2
000000000038ef1c	mov	x21, x1
000000000038ef20	mov	x19, x0
000000000038ef24	sub	w8, w1, #0x1
000000000038ef28	cmp	w8, #0x3
000000000038ef2c	b.hi	0x38ef50
000000000038ef30	adrp	x9, 1493 ; 0x963000
000000000038ef34	add	x9, x9, #0x8ba
000000000038ef38	adr	x10, #16
000000000038ef3c	ldrb	w11, [x9, x8]
000000000038ef40	add	x10, x10, x11, lsl #2
000000000038ef44	br	x10
000000000038ef48	add	x0, x19, #0x401
000000000038ef4c	b	0x38ef70
000000000038ef50	add	x0, x19, #0x1
000000000038ef54	b	0x38ef70
000000000038ef58	add	x0, x19, #0x801
000000000038ef5c	b	0x38ef70
000000000038ef60	add	x0, x19, #0xc01
000000000038ef64	b	0x38ef70
000000000038ef68	mov	w8, #0x1001
000000000038ef6c	add	x0, x19, x8
000000000038ef70	adrp	x8, 1415 ; 0x915000
000000000038ef74	add	x8, x8, #0x2f9 ; literal pool for: ""
000000000038ef78	cmp	x20, #0x0
000000000038ef7c	csel	x1, x20, x8, ne
000000000038ef80	mov	w2, #0x3ff
000000000038ef84	bl	0x889bc8 ; symbol stub for: _strncpy
000000000038ef88	strb	wzr, [x0, #0x3ff]
000000000038ef8c	cmp	w21, #0x2
000000000038ef90	b.ne	0x38efb4
000000000038ef94	cbz	x20, 0x38efb4
000000000038ef98	ldrb	w8, [x20]
000000000038ef9c	cmp	w8, #0x5c
000000000038efa0	b.ne	0x38efb4
000000000038efa4	ldrb	w8, [x20, #0x1]
000000000038efa8	cmp	w8, #0x5c
000000000038efac	b.ne	0x38efb4
000000000038efb0	strb	wzr, [x19, #0x401]
000000000038efb4	add	x0, x19, #0x1
000000000038efb8	add	x2, x19, #0x801
000000000038efbc	add	x3, x19, #0xc01
000000000038efc0	mov	w8, #0x1001
000000000038efc4	add	x4, x19, x8
000000000038efc8	bl	__Z9_makepathPcPKcS1_S1_S1_
000000000038efcc	mov	x0, x19
000000000038efd0	ldp	x29, x30, [sp, #0x20]
000000000038efd4	ldp	x20, x19, [sp, #0x10]
000000000038efd8	ldp	x22, x21, [sp], #0x30
000000000038efdc	b	__ZN7DosPath5SplitEv
```

### `DosPath::Split()`

- **符号原名**：`__ZN7DosPath5SplitEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
000000000038edb8	sub	sp, sp, #0x50
000000000038edbc	stp	x22, x21, [sp, #0x20]
000000000038edc0	stp	x20, x19, [sp, #0x30]
000000000038edc4	stp	x29, x30, [sp, #0x40]
000000000038edc8	add	x29, sp, #0x40
000000000038edcc	mov	x19, x0
000000000038edd0	ldrb	w8, [x0]
000000000038edd4	cbz	w8, 0x38ee14
000000000038edd8	add	x20, x19, #0x1
000000000038eddc	add	x21, sp, #0x8
000000000038ede0	add	x0, sp, #0x8
000000000038ede4	mov	x1, x20
000000000038ede8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000038edec	ldrsb	w8, [sp, #0x1f]
000000000038edf0	ldr	x9, [sp, #0x8]
000000000038edf4	cmp	w8, #0x0
000000000038edf8	csel	x0, x9, x21, lt
000000000038edfc	mov	x1, x20
000000000038ee00	bl	0x8898ec ; symbol stub for: _realpath$DARWIN_EXTSN
000000000038ee04	ldrsb	w8, [sp, #0x1f]
000000000038ee08	tbz	w8, #0x1f, 0x38ee14
000000000038ee0c	ldr	x0, [sp, #0x8]
000000000038ee10	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038ee14	add	x0, x19, #0x1
000000000038ee18	add	x1, x19, #0x401
000000000038ee1c	add	x2, x19, #0x801
000000000038ee20	add	x3, x19, #0xc01
000000000038ee24	mov	w8, #0x1001
000000000038ee28	add	x4, x19, x8
000000000038ee2c	bl	__Z10_splitpathPKcPcS1_S1_S1_
000000000038ee30	ldp	x29, x30, [sp, #0x40]
000000000038ee34	ldp	x20, x19, [sp, #0x30]
000000000038ee38	ldp	x22, x21, [sp, #0x20]
000000000038ee3c	add	sp, sp, #0x50
000000000038ee40	ret
000000000038ee44	mov	x19, x0
000000000038ee48	ldrsb	w8, [sp, #0x1f]
000000000038ee4c	tbz	w8, #0x1f, 0x38ee58
000000000038ee50	ldr	x0, [sp, #0x8]
000000000038ee54	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038ee58	mov	x0, x19
000000000038ee5c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `DosPath::Path(char const*)`

- **符号原名**：`__ZN7DosPath4PathEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000038eeac	stp	x20, x19, [sp, #-0x20]!
000000000038eeb0	stp	x29, x30, [sp, #0x10]
000000000038eeb4	add	x29, sp, #0x10
000000000038eeb8	mov	x19, x0
000000000038eebc	strb	wzr, [x0, #0x1]!
000000000038eec0	mov	w8, #0x1000
000000000038eec4	strb	wzr, [x0, x8]
000000000038eec8	strb	wzr, [x0, #0xc00]
000000000038eecc	strb	wzr, [x0, #0x800]
000000000038eed0	strb	wzr, [x0, #0x400]
000000000038eed4	cbz	x1, 0x38eefc
000000000038eed8	ldrb	w8, [x1]
000000000038eedc	cbz	w8, 0x38eefc
000000000038eee0	mov	w2, #0x3ff
000000000038eee4	bl	0x889bc8 ; symbol stub for: _strncpy
000000000038eee8	strb	wzr, [x19, #0x400]
000000000038eeec	mov	x0, x19
000000000038eef0	ldp	x29, x30, [sp, #0x10]
000000000038eef4	ldp	x20, x19, [sp], #0x20
000000000038eef8	b	__ZN7DosPath5SplitEv
000000000038eefc	ldp	x29, x30, [sp, #0x10]
000000000038ef00	ldp	x20, x19, [sp], #0x20
000000000038ef04	ret
```

### `DosPath::DosPath(char const*, char const*, char const*, char const*)`

- **符号原名**：`__ZN7DosPathC2EPKcS1_S1_S1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000038ed6c	stp	x20, x19, [sp, #-0x20]!
000000000038ed70	stp	x29, x30, [sp, #0x10]
000000000038ed74	add	x29, sp, #0x10
000000000038ed78	mov	x19, x0
000000000038ed7c	mov	w8, #0x1001
000000000038ed80	strb	wzr, [x0, x8]
000000000038ed84	strb	wzr, [x0, #0xc01]
000000000038ed88	strb	wzr, [x0, #0x801]
000000000038ed8c	strb	wzr, [x0, #0x401]
000000000038ed90	add	x0, x0, #0x1
000000000038ed94	mov	w8, #0x1
000000000038ed98	strh	w8, [x19]
000000000038ed9c	bl	__Z9_makepathPcPKcS1_S1_S1_
000000000038eda0	mov	x0, x19
000000000038eda4	bl	__ZN7DosPath5SplitEv
000000000038eda8	mov	x0, x19
000000000038edac	ldp	x29, x30, [sp, #0x10]
000000000038edb0	ldp	x20, x19, [sp], #0x20
000000000038edb4	ret
```

### `DosPath::DosPath(char const*, char const*, char const*, char const*)`

- **符号原名**：`__ZN7DosPathC1EPKcS1_S1_S1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000038ee60	stp	x20, x19, [sp, #-0x20]!
000000000038ee64	stp	x29, x30, [sp, #0x10]
000000000038ee68	add	x29, sp, #0x10
000000000038ee6c	mov	x19, x0
000000000038ee70	mov	w8, #0x1001
000000000038ee74	strb	wzr, [x0, x8]
000000000038ee78	strb	wzr, [x0, #0xc01]
000000000038ee7c	strb	wzr, [x0, #0x801]
000000000038ee80	strb	wzr, [x0, #0x401]
000000000038ee84	add	x0, x0, #0x1
000000000038ee88	mov	w8, #0x1
000000000038ee8c	strh	w8, [x19]
000000000038ee90	bl	__Z9_makepathPcPKcS1_S1_S1_
000000000038ee94	mov	x0, x19
000000000038ee98	bl	__ZN7DosPath5SplitEv
000000000038ee9c	mov	x0, x19
000000000038eea0	ldp	x29, x30, [sp, #0x10]
000000000038eea4	ldp	x20, x19, [sp], #0x20
000000000038eea8	ret
```

