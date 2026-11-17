# 类反汇编规范：`FR_SRTY_AND_LOCANT`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FR_SRTY_AND_LOCANT::operator<(FR_SRTY_AND_LOCANT const&) const` | 12 | Medium |
| `FR_SRTY_AND_LOCANT::FR_SRTY_AND_LOCANT(FR_SRTY_AND_LOCANT const&)` | 65 | Complex |
| `FR_SRTY_AND_LOCANT::FR_SRTY_AND_LOCANT(FR_SRTY_AND_LOCANT&&)` | 65 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FR_SRTY_AND_LOCANT::FR_SRTY_AND_LOCANT(FR_SRTY_AND_LOCANT const&)`

- **符号原名**：`__ZN18FR_SRTY_AND_LOCANTC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
0000000000591e8c	stp	x22, x21, [sp, #-0x30]!
0000000000591e90	stp	x20, x19, [sp, #0x10]
0000000000591e94	stp	x29, x30, [sp, #0x20]
0000000000591e98	add	x29, sp, #0x20
0000000000591e9c	mov	x21, x1
0000000000591ea0	mov	x19, x0
0000000000591ea4	ldr	w8, [x1]
0000000000591ea8	str	w8, [x0]
0000000000591eac	ldr	x8, [x1, #0x8]
0000000000591eb0	ldr	w9, [x1, #0x10]
0000000000591eb4	str	w9, [x0, #0x10]
0000000000591eb8	str	x8, [x0, #0x8]
0000000000591ebc	add	x20, x0, #0x18
0000000000591ec0	ldrsb	w8, [x1, #0x2f]
0000000000591ec4	tbnz	w8, #0x1f, 0x591ee0
0000000000591ec8	add	x8, x21, #0x18
0000000000591ecc	ldr	q0, [x8]
0000000000591ed0	ldr	x8, [x8, #0x10]
0000000000591ed4	str	x8, [x20, #0x10]
0000000000591ed8	str	q0, [x20]
0000000000591edc	b	0x591eec
0000000000591ee0	ldp	x1, x2, [x21, #0x18]
0000000000591ee4	mov	x0, x20
0000000000591ee8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000591eec	add	x22, x19, #0x30
0000000000591ef0	ldrsb	w8, [x21, #0x47]
0000000000591ef4	tbnz	w8, #0x1f, 0x591f10
0000000000591ef8	add	x8, x21, #0x30
0000000000591efc	ldr	q0, [x8]
0000000000591f00	ldr	x8, [x8, #0x10]
0000000000591f04	str	x8, [x22, #0x10]
0000000000591f08	str	q0, [x22]
0000000000591f0c	b	0x591f1c
0000000000591f10	ldp	x1, x2, [x21, #0x30]
0000000000591f14	mov	x0, x22
0000000000591f18	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000591f1c	add	x0, x19, #0x48
0000000000591f20	ldrsb	w8, [x21, #0x5f]
0000000000591f24	tbnz	w8, #0x1f, 0x591f40
0000000000591f28	add	x8, x21, #0x48
0000000000591f2c	ldr	q0, [x8]
0000000000591f30	ldr	x8, [x8, #0x10]
0000000000591f34	str	x8, [x0, #0x10]
0000000000591f38	str	q0, [x0]
0000000000591f3c	b	0x591f48
0000000000591f40	ldp	x1, x2, [x21, #0x48]
0000000000591f44	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000591f48	mov	x0, x19
0000000000591f4c	ldp	x29, x30, [sp, #0x20]
0000000000591f50	ldp	x20, x19, [sp, #0x10]
0000000000591f54	ldp	x22, x21, [sp], #0x30
0000000000591f58	ret
0000000000591f5c	mov	x21, x0
0000000000591f60	ldrsb	w8, [x19, #0x47]
0000000000591f64	tbz	w8, #0x1f, 0x591f78
0000000000591f68	ldr	x0, [x22]
0000000000591f6c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000591f70	b	0x591f78
0000000000591f74	mov	x21, x0
0000000000591f78	ldrsb	w8, [x19, #0x2f]
0000000000591f7c	tbz	w8, #0x1f, 0x591f88
0000000000591f80	ldr	x0, [x20]
0000000000591f84	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000591f88	mov	x0, x21
0000000000591f8c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `FR_SRTY_AND_LOCANT::FR_SRTY_AND_LOCANT(FR_SRTY_AND_LOCANT&&)`

- **符号原名**：`__ZN18FR_SRTY_AND_LOCANTC2EOS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
00000000005931b0	stp	x22, x21, [sp, #-0x30]!
00000000005931b4	stp	x20, x19, [sp, #0x10]
00000000005931b8	stp	x29, x30, [sp, #0x20]
00000000005931bc	add	x29, sp, #0x20
00000000005931c0	mov	x21, x1
00000000005931c4	mov	x19, x0
00000000005931c8	ldr	w8, [x1]
00000000005931cc	str	w8, [x0]
00000000005931d0	ldr	x8, [x1, #0x8]
00000000005931d4	ldr	w9, [x1, #0x10]
00000000005931d8	str	w9, [x0, #0x10]
00000000005931dc	str	x8, [x0, #0x8]
00000000005931e0	add	x20, x0, #0x18
00000000005931e4	ldrsb	w8, [x1, #0x2f]
00000000005931e8	tbnz	w8, #0x1f, 0x593204
00000000005931ec	add	x8, x21, #0x18
00000000005931f0	ldr	q0, [x8]
00000000005931f4	ldr	x8, [x8, #0x10]
00000000005931f8	str	x8, [x20, #0x10]
00000000005931fc	str	q0, [x20]
0000000000593200	b	0x593210
0000000000593204	ldp	x1, x2, [x21, #0x18]
0000000000593208	mov	x0, x20
000000000059320c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000593210	add	x22, x19, #0x30
0000000000593214	ldrsb	w8, [x21, #0x47]
0000000000593218	tbnz	w8, #0x1f, 0x593234
000000000059321c	add	x8, x21, #0x30
0000000000593220	ldr	q0, [x8]
0000000000593224	ldr	x8, [x8, #0x10]
0000000000593228	str	x8, [x22, #0x10]
000000000059322c	str	q0, [x22]
0000000000593230	b	0x593240
0000000000593234	ldp	x1, x2, [x21, #0x30]
0000000000593238	mov	x0, x22
000000000059323c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000593240	add	x0, x19, #0x48
0000000000593244	ldrsb	w8, [x21, #0x5f]
0000000000593248	tbnz	w8, #0x1f, 0x593264
000000000059324c	add	x8, x21, #0x48
0000000000593250	ldr	q0, [x8]
0000000000593254	ldr	x8, [x8, #0x10]
0000000000593258	str	x8, [x0, #0x10]
000000000059325c	str	q0, [x0]
0000000000593260	b	0x59326c
0000000000593264	ldp	x1, x2, [x21, #0x48]
0000000000593268	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000059326c	mov	x0, x19
0000000000593270	ldp	x29, x30, [sp, #0x20]
0000000000593274	ldp	x20, x19, [sp, #0x10]
0000000000593278	ldp	x22, x21, [sp], #0x30
000000000059327c	ret
0000000000593280	mov	x21, x0
0000000000593284	ldrsb	w8, [x19, #0x47]
0000000000593288	tbz	w8, #0x1f, 0x59329c
000000000059328c	ldr	x0, [x22]
0000000000593290	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000593294	b	0x59329c
0000000000593298	mov	x21, x0
000000000059329c	ldrsb	w8, [x19, #0x2f]
00000000005932a0	tbz	w8, #0x1f, 0x5932ac
00000000005932a4	ldr	x0, [x20]
00000000005932a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005932ac	mov	x0, x21
00000000005932b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `FR_SRTY_AND_LOCANT::operator<(FR_SRTY_AND_LOCANT const&) const`

- **符号原名**：`__ZNK18FR_SRTY_AND_LOCANTltERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000057bc48	ldr	w8, [x0]
000000000057bc4c	ldr	w9, [x1]
000000000057bc50	cmp	w8, w9
000000000057bc54	b.ge	0x57bc60
000000000057bc58	mov	w0, #0x1
000000000057bc5c	ret
000000000057bc60	b.le	0x57bc6c
000000000057bc64	mov	w0, #0x0
000000000057bc68	ret
000000000057bc6c	add	x0, x0, #0x8
000000000057bc70	add	x1, x1, #0x8
000000000057bc74	b	__ZNK8SNLocantltERKS_
```

