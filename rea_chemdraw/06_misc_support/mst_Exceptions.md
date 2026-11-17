# 类反汇编规范：`mst_Exceptions`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `mst_Exceptions::ShowExMsg(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)` | 86 | Complex |
| `mst_Exceptions::HandleException(ccErr2&)` | 5 | Medium |
| `mst_Exceptions::HandleException(std::exception*)` | 33 | Complex |
| `mst_Exceptions::HandleException(std::exception&)` | 28 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `mst_Exceptions::ShowExMsg(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)`

- **符号原名**：`__ZN14mst_Exceptions9ShowExMsgERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：86 行

```asm
000000000063ed3c	sub	sp, sp, #0x60
000000000063ed40	stp	x20, x19, [sp, #0x40]
000000000063ed44	stp	x29, x30, [sp, #0x50]
000000000063ed48	add	x29, sp, #0x50
000000000063ed4c	mov	x20, x1
000000000063ed50	mov	x19, x0
000000000063ed54	adrp	x0, 951 ; 0x9f5000
000000000063ed58	add	x0, x0, #0x968
000000000063ed5c	bl	__ZN8ccOutput5ResetEv
000000000063ed60	cbz	w20, 0x63ed9c
000000000063ed64	bl	__Z6ccGlobv
000000000063ed68	bl	__ZNK9ccGlobals11InteractiveEv
000000000063ed6c	cbz	w0, 0x63ed9c
000000000063ed70	adrp	x1, 727 ; 0x915000
000000000063ed74	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000063ed78	add	x0, sp, #0x20
000000000063ed7c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000063ed80	add	x1, sp, #0x20
000000000063ed84	mov	x0, x19
000000000063ed88	bl	__ZN2cs12csMessageBoxERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000063ed8c	ldrsb	w8, [sp, #0x37]
000000000063ed90	tbz	w8, #0x1f, 0x63ee3c
000000000063ed94	ldr	x0, [sp, #0x20]
000000000063ed98	b	0x63ee38
000000000063ed9c	ldrsb	w8, [x19, #0x17]
000000000063eda0	tbnz	w8, #0x1f, 0x63edb8
000000000063eda4	ldr	q0, [x19]
000000000063eda8	str	q0, [sp]
000000000063edac	ldr	x8, [x19, #0x10]
000000000063edb0	str	x8, [sp, #0x10]
000000000063edb4	b	0x63edc4
000000000063edb8	ldp	x1, x2, [x19]
000000000063edbc	mov	x0, sp
000000000063edc0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000063edc4	adrp	x2, 763 ; 0x939000
000000000063edc8	add	x2, x2, #0x95b ; literal pool for: "CFW EXCEPTION: "
000000000063edcc	mov	x0, sp
000000000063edd0	mov	x1, #0x0
000000000063edd4	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000063edd8	ldr	q0, [x0]
000000000063eddc	ldr	x8, [x0, #0x10]
000000000063ede0	str	x8, [sp, #0x30]
000000000063ede4	str	q0, [sp, #0x20]
000000000063ede8	stp	xzr, xzr, [x0, #0x8]
000000000063edec	str	xzr, [x0]
000000000063edf0	adrp	x1, 729 ; 0x917000
000000000063edf4	add	x1, x1, #0x854 ; literal pool for: "\015\n"
000000000063edf8	add	x0, sp, #0x20
000000000063edfc	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000063ee00	mov	x8, x0
000000000063ee04	ldr	x0, [x0]
000000000063ee08	ldrsb	w9, [x8, #0x17]
000000000063ee0c	stp	xzr, xzr, [x8]
000000000063ee10	str	xzr, [x8, #0x10]
000000000063ee14	tbz	w9, #0x1f, 0x63ee1c
000000000063ee18	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063ee1c	ldrsb	w8, [sp, #0x37]
000000000063ee20	tbz	w8, #0x1f, 0x63ee2c
000000000063ee24	ldr	x0, [sp, #0x20]
000000000063ee28	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063ee2c	ldrsb	w8, [sp, #0x17]
000000000063ee30	tbz	w8, #0x1f, 0x63ee3c
000000000063ee34	ldr	x0, [sp]
000000000063ee38	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063ee3c	ldp	x29, x30, [sp, #0x50]
000000000063ee40	ldp	x20, x19, [sp, #0x40]
000000000063ee44	add	sp, sp, #0x60
000000000063ee48	ret
000000000063ee4c	mov	x19, x0
000000000063ee50	ldrsb	w8, [sp, #0x37]
000000000063ee54	tbz	w8, #0x1f, 0x63ee8c
000000000063ee58	ldr	x0, [sp, #0x20]
000000000063ee5c	b	0x63ee88
000000000063ee60	mov	x19, x0
000000000063ee64	ldrsb	w8, [sp, #0x37]
000000000063ee68	tbz	w8, #0x1f, 0x63ee7c
000000000063ee6c	ldr	x0, [sp, #0x20]
000000000063ee70	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063ee74	b	0x63ee7c
000000000063ee78	mov	x19, x0
000000000063ee7c	ldrsb	w8, [sp, #0x17]
000000000063ee80	tbz	w8, #0x1f, 0x63ee8c
000000000063ee84	ldr	x0, [sp]
000000000063ee88	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063ee8c	mov	x0, x19
000000000063ee90	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mst_Exceptions::HandleException(std::exception*)`

- **符号原名**：`__ZN14mst_Exceptions15HandleExceptionEPSt9exception`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
000000000063eea8	sub	sp, sp, #0x40
000000000063eeac	stp	x20, x19, [sp, #0x20]
000000000063eeb0	stp	x29, x30, [sp, #0x30]
000000000063eeb4	add	x29, sp, #0x30
000000000063eeb8	mov	x19, x0
000000000063eebc	ldr	x8, [x0]
000000000063eec0	ldr	x8, [x8, #0x10]
000000000063eec4	blr	x8
000000000063eec8	mov	x1, x0
000000000063eecc	add	x0, sp, #0x8
000000000063eed0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000063eed4	add	x0, sp, #0x8
000000000063eed8	mov	w1, #0x1
000000000063eedc	bl	__ZN14mst_Exceptions9ShowExMsgERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
000000000063eee0	ldrsb	w8, [sp, #0x1f]
000000000063eee4	tbz	w8, #0x1f, 0x63eef0
000000000063eee8	ldr	x0, [sp, #0x8]
000000000063eeec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063eef0	ldr	x8, [x19]
000000000063eef4	ldr	x8, [x8, #0x8]
000000000063eef8	mov	x0, x19
000000000063eefc	blr	x8
000000000063ef00	ldp	x29, x30, [sp, #0x30]
000000000063ef04	ldp	x20, x19, [sp, #0x20]
000000000063ef08	add	sp, sp, #0x40
000000000063ef0c	ret
000000000063ef10	mov	x19, x0
000000000063ef14	ldrsb	w8, [sp, #0x1f]
000000000063ef18	tbz	w8, #0x1f, 0x63ef24
000000000063ef1c	ldr	x0, [sp, #0x8]
000000000063ef20	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063ef24	mov	x0, x19
000000000063ef28	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mst_Exceptions::HandleException(std::exception&)`

- **符号原名**：`__ZN14mst_Exceptions15HandleExceptionERSt9exception`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
000000000063ef2c	sub	sp, sp, #0x40
000000000063ef30	stp	x20, x19, [sp, #0x20]
000000000063ef34	stp	x29, x30, [sp, #0x30]
000000000063ef38	add	x29, sp, #0x30
000000000063ef3c	ldr	x8, [x0]
000000000063ef40	ldr	x8, [x8, #0x10]
000000000063ef44	blr	x8
000000000063ef48	mov	x1, x0
000000000063ef4c	add	x0, sp, #0x8
000000000063ef50	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000063ef54	add	x0, sp, #0x8
000000000063ef58	mov	w1, #0x1
000000000063ef5c	bl	__ZN14mst_Exceptions9ShowExMsgERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
000000000063ef60	ldrsb	w8, [sp, #0x1f]
000000000063ef64	tbz	w8, #0x1f, 0x63ef70
000000000063ef68	ldr	x0, [sp, #0x8]
000000000063ef6c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063ef70	ldp	x29, x30, [sp, #0x30]
000000000063ef74	ldp	x20, x19, [sp, #0x20]
000000000063ef78	add	sp, sp, #0x40
000000000063ef7c	ret
000000000063ef80	mov	x19, x0
000000000063ef84	ldrsb	w8, [sp, #0x1f]
000000000063ef88	tbz	w8, #0x1f, 0x63ef94
000000000063ef8c	ldr	x0, [sp, #0x8]
000000000063ef90	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063ef94	mov	x0, x19
000000000063ef98	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mst_Exceptions::HandleException(ccErr2&)`

- **符号原名**：`__ZN14mst_Exceptions15HandleExceptionER6ccErr2`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000063ee94	ldr	x0, [x0, #0x10]
000000000063ee98	mov	w1, #0x10
000000000063ee9c	mov	w2, #0x0
000000000063eea0	mov	x3, #0x0
000000000063eea4	b	__ZN5ccErr5AlertEj10ccFlowTypePb
```

