# 类反汇编规范：`LinearScale`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LinearScale::LinearScale()` | 31 | Medium |
| `LinearScale::LinearScale()` | 1 | Trivial/Inline |
| `LinearScale::GetTextAtPosition(double) const` | 63 | Complex |
| `LinearScale::GetUnit() const` | 4 | Trivial/Inline |
| `LinearScale::~LinearScale()` | 16 | Medium |
| `LinearScale::~LinearScale()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LinearScale::GetTextAtPosition(double) const`

- **符号原名**：`__ZNK11LinearScale17GetTextAtPositionEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：63 行

```asm
00000000002522ac	sub	sp, sp, #0x80
00000000002522b0	stp	d9, d8, [sp, #0x40]
00000000002522b4	stp	x22, x21, [sp, #0x50]
00000000002522b8	stp	x20, x19, [sp, #0x60]
00000000002522bc	stp	x29, x30, [sp, #0x70]
00000000002522c0	add	x29, sp, #0x70
00000000002522c4	fmov	d8, d0
00000000002522c8	mov	x20, x0
00000000002522cc	mov	x19, x8
00000000002522d0	adrp	x1, 962 ; 0x614000
00000000002522d4	add	x1, x1, #0xcff ; literal pool for: ""
00000000002522d8	mov	x0, x8
00000000002522dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002522e0	fcmp	d8, #0.0
00000000002522e4	b.le	0x25235c
00000000002522e8	fmov	d0, d8
00000000002522ec	bl	0x575e48 ; symbol stub for: _log10
00000000002522f0	str	d0, [sp, #0x20]
00000000002522f4	add	x21, sp, #0x8
00000000002522f8	add	x8, sp, #0x8
00000000002522fc	mov	x0, x20
0000000000252300	mov	w1, #0x2
0000000000252304	bl	__ZNK12NumericScale15GetFormatStringEi
0000000000252308	ldrsb	w8, [sp, #0x1f]
000000000025230c	ldr	x9, [sp, #0x8]
0000000000252310	cmp	w8, #0x0
0000000000252314	csel	x1, x9, x21, lt
0000000000252318	add	x8, sp, #0x28
000000000025231c	add	x0, sp, #0x20
0000000000252320	bl	0x5743cc ; symbol stub for: __ZN2cs8NumToStrERKdPKc
0000000000252324	ldrsb	w8, [x19, #0x17]
0000000000252328	tbz	w8, #0x1f, 0x252334
000000000025232c	ldr	x0, [x19]
0000000000252330	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000252334	ldur	q0, [sp, #0x28]
0000000000252338	str	q0, [x19]
000000000025233c	ldr	x8, [sp, #0x38]
0000000000252340	str	x8, [x19, #0x10]
0000000000252344	strb	wzr, [sp, #0x3f]
0000000000252348	strb	wzr, [sp, #0x28]
000000000025234c	ldrsb	w8, [sp, #0x1f]
0000000000252350	tbz	w8, #0x1f, 0x25235c
0000000000252354	ldr	x0, [sp, #0x8]
0000000000252358	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025235c	ldp	x29, x30, [sp, #0x70]
0000000000252360	ldp	x20, x19, [sp, #0x60]
0000000000252364	ldp	x22, x21, [sp, #0x50]
0000000000252368	ldp	d9, d8, [sp, #0x40]
000000000025236c	add	sp, sp, #0x80
0000000000252370	ret
0000000000252374	mov	x20, x0
0000000000252378	ldrsb	w8, [sp, #0x1f]
000000000025237c	tbz	w8, #0x1f, 0x252390
0000000000252380	ldr	x0, [sp, #0x8]
0000000000252384	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000252388	b	0x252390
000000000025238c	mov	x20, x0
0000000000252390	ldrsb	w8, [x19, #0x17]
0000000000252394	tbz	w8, #0x1f, 0x2523a0
0000000000252398	ldr	x0, [x19]
000000000025239c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002523a0	mov	x0, x20
00000000002523a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LinearScale::LinearScale()`

- **符号原名**：`__ZN11LinearScaleC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
000000000025222c	sub	sp, sp, #0x40
0000000000252230	stp	x20, x19, [sp, #0x20]
0000000000252234	stp	x29, x30, [sp, #0x30]
0000000000252238	add	x29, sp, #0x30
000000000025223c	mov	x19, x0
0000000000252240	adrp	x1, 980 ; 0x626000
0000000000252244	add	x1, x1, #0x40e ; literal pool for: "log(Mass/kDa)"
0000000000252248	add	x0, sp, #0x8
000000000025224c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000252250	add	x1, sp, #0x8
0000000000252254	mov	x0, x19
0000000000252258	bl	__ZN12NumericScaleC2ENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000025225c	ldrsb	w8, [sp, #0x1f]
0000000000252260	tbz	w8, #0x1f, 0x25226c
0000000000252264	ldr	x0, [sp, #0x8]
0000000000252268	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025226c	adrp	x8, 1092 ; 0x696000
0000000000252270	add	x8, x8, #0x478
0000000000252274	str	x8, [x19]
0000000000252278	mov	x0, x19
000000000025227c	ldp	x29, x30, [sp, #0x30]
0000000000252280	ldp	x20, x19, [sp, #0x20]
0000000000252284	add	sp, sp, #0x40
0000000000252288	ret
000000000025228c	mov	x19, x0
0000000000252290	ldrsb	w8, [sp, #0x1f]
0000000000252294	tbz	w8, #0x1f, 0x2522a0
0000000000252298	ldr	x0, [sp, #0x8]
000000000025229c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002522a0	mov	x0, x19
00000000002522a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LinearScale::~LinearScale()`

- **符号原名**：`__ZN11LinearScaleD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000002523b8	stp	x20, x19, [sp, #-0x20]!
00000000002523bc	stp	x29, x30, [sp, #0x10]
00000000002523c0	add	x29, sp, #0x10
00000000002523c4	mov	x19, x0
00000000002523c8	adrp	x8, 1105 ; 0x6a3000
00000000002523cc	add	x8, x8, #0xe08
00000000002523d0	add	x8, x8, #0x10
00000000002523d4	str	x8, [x0]
00000000002523d8	ldrsb	w8, [x0, #0x1f]
00000000002523dc	tbz	w8, #0x1f, 0x2523e8
00000000002523e0	ldr	x0, [x19, #0x8]
00000000002523e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002523e8	mov	x0, x19
00000000002523ec	ldp	x29, x30, [sp, #0x10]
00000000002523f0	ldp	x20, x19, [sp], #0x20
00000000002523f4	ret
```

### `LinearScale::~LinearScale()`

- **符号原名**：`__ZN11LinearScaleD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000002523f8	stp	x20, x19, [sp, #-0x20]!
00000000002523fc	stp	x29, x30, [sp, #0x10]
0000000000252400	add	x29, sp, #0x10
0000000000252404	mov	x19, x0
0000000000252408	adrp	x8, 1105 ; 0x6a3000
000000000025240c	add	x8, x8, #0xe08
0000000000252410	add	x8, x8, #0x10
0000000000252414	str	x8, [x0]
0000000000252418	ldrsb	w8, [x0, #0x1f]
000000000025241c	tbz	w8, #0x1f, 0x252428
0000000000252420	ldr	x0, [x19, #0x8]
0000000000252424	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000252428	mov	x0, x19
000000000025242c	ldp	x29, x30, [sp, #0x10]
0000000000252430	ldp	x20, x19, [sp], #0x20
0000000000252434	b	0x5759a4 ; symbol stub for: __ZdlPv
```

