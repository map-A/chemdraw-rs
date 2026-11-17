# 类反汇编规范：`PreferenceModel`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PreferenceModel::SCreate()` | 25 | Medium |
| `PreferenceModel::PreferenceModel()` | 15 | Medium |
| `PreferenceModel::PreferenceModel()` | 15 | Medium |
| `PreferenceModel::CanPathBeHandled(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 17 | Medium |
| `PreferenceModel::GetMinimumValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 49 | Complex |
| `PreferenceModel::GetMaximumValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 49 | Complex |
| `PreferenceModel::GetDefaultValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 50 | Complex |
| `PreferenceModel::CommitAValue(CDVariant const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 53 | Complex |
| `PreferenceModel::GetDisplayUnit() const` | 57 | Complex |
| `PreferenceModel::ExtractValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 70 | Complex |
| `PreferenceModel::~PreferenceModel()` | 1 | Trivial/Inline |
| `PreferenceModel::~PreferenceModel()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PreferenceModel::ExtractValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK15PreferenceModel19ExtractValueForPathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
00000000002ec1e0	sub	sp, sp, #0x90
00000000002ec1e4	stp	x22, x21, [sp, #0x60]
00000000002ec1e8	stp	x20, x19, [sp, #0x70]
00000000002ec1ec	stp	x29, x30, [sp, #0x80]
00000000002ec1f0	add	x29, sp, #0x80
00000000002ec1f4	mov	x20, x1
00000000002ec1f8	mov	x21, x0
00000000002ec1fc	mov	x19, x8
00000000002ec200	sub	x8, x29, #0x38
00000000002ec204	mov	x0, x1
00000000002ec208	bl	__ZN15DialogModelBase16SGetPathTerminusERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002ec20c	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
00000000002ec210	stp	xzr, xzr, [sp]
00000000002ec214	str	xzr, [sp, #0x10]
00000000002ec218	sub	x1, x29, #0x38
00000000002ec21c	mov	x2, sp
00000000002ec220	mov	x8, x19
00000000002ec224	bl	__ZN17PreferenceManager11ReadVariantERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000002ec228	ldrsb	w8, [sp, #0x17]
00000000002ec22c	tbz	w8, #0x1f, 0x2ec238
00000000002ec230	ldr	x0, [sp]
00000000002ec234	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ec238	ldr	w8, [x19, #0x44]
00000000002ec23c	cbz	w8, 0x2ec258
00000000002ec240	ldr	x8, [x21]
00000000002ec244	ldr	x8, [x8, #0xa8]
00000000002ec248	mov	x0, x21
00000000002ec24c	mov	x1, x20
00000000002ec250	blr	x8
00000000002ec254	b	0x2ec27c
00000000002ec258	mov	x8, sp
00000000002ec25c	mov	x0, x21
00000000002ec260	mov	x1, x20
00000000002ec264	bl	__ZNK15DialogModelBase19ExtractValueForPathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002ec268	mov	x1, sp
00000000002ec26c	mov	x0, x19
00000000002ec270	bl	__ZN9CDVariantaSERKS_
00000000002ec274	mov	x0, sp
00000000002ec278	bl	__ZN9CDVariantD1Ev
00000000002ec27c	ldursb	w8, [x29, #-0x21]
00000000002ec280	tbz	w8, #0x1f, 0x2ec28c
00000000002ec284	ldur	x0, [x29, #-0x38]
00000000002ec288	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ec28c	ldp	x29, x30, [sp, #0x80]
00000000002ec290	ldp	x20, x19, [sp, #0x70]
00000000002ec294	ldp	x22, x21, [sp, #0x60]
00000000002ec298	add	sp, sp, #0x90
00000000002ec29c	ret
00000000002ec2a0	mov	x20, x0
00000000002ec2a4	mov	x0, sp
00000000002ec2a8	bl	__ZN9CDVariantD1Ev
00000000002ec2ac	b	0x2ec2b8
00000000002ec2b0	b	0x2ec2b4
00000000002ec2b4	mov	x20, x0
00000000002ec2b8	mov	x0, x19
00000000002ec2bc	bl	__ZN9CDVariantD1Ev
00000000002ec2c0	b	0x2ec2e0
00000000002ec2c4	mov	x20, x0
00000000002ec2c8	ldrsb	w8, [sp, #0x17]
00000000002ec2cc	tbz	w8, #0x1f, 0x2ec2e0
00000000002ec2d0	ldr	x0, [sp]
00000000002ec2d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ec2d8	b	0x2ec2e0
00000000002ec2dc	mov	x20, x0
00000000002ec2e0	ldursb	w8, [x29, #-0x21]
00000000002ec2e4	tbz	w8, #0x1f, 0x2ec2f0
00000000002ec2e8	ldur	x0, [x29, #-0x38]
00000000002ec2ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ec2f0	mov	x0, x20
00000000002ec2f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceModel::GetDisplayUnit() const`

- **符号原名**：`__ZNK15PreferenceModel14GetDisplayUnitEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
00000000002ec0fc	sub	sp, sp, #0xb0
00000000002ec100	stp	x20, x19, [sp, #0x90]
00000000002ec104	stp	x29, x30, [sp, #0xa0]
00000000002ec108	add	x29, sp, #0xa0
00000000002ec10c	mov	x19, x0
00000000002ec110	adrp	x1, 828 ; 0x628000
00000000002ec114	add	x1, x1, #0x476 ; literal pool for: "prefs.prefUnit"
00000000002ec118	mov	x0, sp
00000000002ec11c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ec120	ldr	x8, [x19]
00000000002ec124	ldr	x9, [x8, #0x10]
00000000002ec128	add	x8, sp, #0x48
00000000002ec12c	mov	x1, sp
00000000002ec130	mov	x0, x19
00000000002ec134	blr	x9
00000000002ec138	ldrsb	w8, [sp, #0x17]
00000000002ec13c	tbz	w8, #0x1f, 0x2ec148
00000000002ec140	ldr	x0, [sp]
00000000002ec144	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ec148	mov	x0, sp
00000000002ec14c	mov	w1, #0x0
00000000002ec150	bl	__ZN9CDVariantC1Ei
00000000002ec154	add	x0, sp, #0x48
00000000002ec158	mov	x1, sp
00000000002ec15c	bl	__ZNK9CDVarianteqERKS_
00000000002ec160	mov	x19, x0
00000000002ec164	mov	x0, sp
00000000002ec168	bl	__ZN9CDVariantD1Ev
00000000002ec16c	tbz	w19, #0x0, 0x2ec178
00000000002ec170	mov	w19, #0x1
00000000002ec174	b	0x2ec184
00000000002ec178	add	x0, sp, #0x48
00000000002ec17c	bl	__ZNK9CDVariant5AsIntEv
00000000002ec180	mov	x19, x0
00000000002ec184	add	x0, sp, #0x48
00000000002ec188	bl	__ZN9CDVariantD1Ev
00000000002ec18c	sxtb	w0, w19
00000000002ec190	ldp	x29, x30, [sp, #0xa0]
00000000002ec194	ldp	x20, x19, [sp, #0x90]
00000000002ec198	add	sp, sp, #0xb0
00000000002ec19c	ret
00000000002ec1a0	b	0x2ec1b4
00000000002ec1a4	mov	x19, x0
00000000002ec1a8	mov	x0, sp
00000000002ec1ac	bl	__ZN9CDVariantD1Ev
00000000002ec1b0	b	0x2ec1b8
00000000002ec1b4	mov	x19, x0
00000000002ec1b8	add	x0, sp, #0x48
00000000002ec1bc	bl	__ZN9CDVariantD1Ev
00000000002ec1c0	mov	x0, x19
00000000002ec1c4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000002ec1c8	mov	x19, x0
00000000002ec1cc	ldrsb	w8, [sp, #0x17]
00000000002ec1d0	tbz	w8, #0x1f, 0x2ec1c0
00000000002ec1d4	ldr	x0, [sp]
00000000002ec1d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ec1dc	b	0x2ec1c0
```

### `PreferenceModel::CommitAValue(CDVariant const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN15PreferenceModel12CommitAValueERK9CDVariantRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
00000000002ec028	sub	sp, sp, #0xa0
00000000002ec02c	stp	x20, x19, [sp, #0x80]
00000000002ec030	stp	x29, x30, [sp, #0x90]
00000000002ec034	add	x29, sp, #0x90
00000000002ec038	mov	x19, x2
00000000002ec03c	add	x0, sp, #0x38
00000000002ec040	bl	__ZN9CDVariantC1ERKS_
00000000002ec044	add	x8, sp, #0x20
00000000002ec048	mov	x0, x19
00000000002ec04c	bl	__ZN15DialogModelBase16SGetPathTerminusERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002ec050	mov	x0, x19
00000000002ec054	bl	__ZL17SIsPreferencePathRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002ec058	mov	x19, x0
00000000002ec05c	cbz	w0, 0x2ec08c
00000000002ec060	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
00000000002ec064	stp	xzr, xzr, [sp, #0x8]
00000000002ec068	str	xzr, [sp, #0x18]
00000000002ec06c	add	x1, sp, #0x20
00000000002ec070	add	x2, sp, #0x38
00000000002ec074	add	x3, sp, #0x8
00000000002ec078	bl	__ZN17PreferenceManager12WriteVariantERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK9CDVariantS8_
00000000002ec07c	ldrsb	w8, [sp, #0x1f]
00000000002ec080	tbz	w8, #0x1f, 0x2ec08c
00000000002ec084	ldr	x0, [sp, #0x8]
00000000002ec088	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ec08c	ldrsb	w8, [sp, #0x37]
00000000002ec090	tbz	w8, #0x1f, 0x2ec09c
00000000002ec094	ldr	x0, [sp, #0x20]
00000000002ec098	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ec09c	add	x0, sp, #0x38
00000000002ec0a0	bl	__ZN9CDVariantD1Ev
00000000002ec0a4	mov	x0, x19
00000000002ec0a8	ldp	x29, x30, [sp, #0x90]
00000000002ec0ac	ldp	x20, x19, [sp, #0x80]
00000000002ec0b0	add	sp, sp, #0xa0
00000000002ec0b4	ret
00000000002ec0b8	mov	x19, x0
00000000002ec0bc	ldrsb	w8, [sp, #0x1f]
00000000002ec0c0	tbz	w8, #0x1f, 0x2ec0dc
00000000002ec0c4	ldr	x0, [sp, #0x8]
00000000002ec0c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ec0cc	b	0x2ec0dc
00000000002ec0d0	mov	x19, x0
00000000002ec0d4	b	0x2ec0ec
00000000002ec0d8	mov	x19, x0
00000000002ec0dc	ldrsb	w8, [sp, #0x37]
00000000002ec0e0	tbz	w8, #0x1f, 0x2ec0ec
00000000002ec0e4	ldr	x0, [sp, #0x20]
00000000002ec0e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ec0ec	add	x0, sp, #0x38
00000000002ec0f0	bl	__ZN9CDVariantD1Ev
00000000002ec0f4	mov	x0, x19
00000000002ec0f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceModel::GetDefaultValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK15PreferenceModel22GetDefaultValueForPathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
00000000002ebf60	sub	sp, sp, #0x90
00000000002ebf64	stp	x22, x21, [sp, #0x60]
00000000002ebf68	stp	x20, x19, [sp, #0x70]
00000000002ebf6c	stp	x29, x30, [sp, #0x80]
00000000002ebf70	add	x29, sp, #0x80
00000000002ebf74	mov	x20, x1
00000000002ebf78	mov	x21, x0
00000000002ebf7c	mov	x19, x8
00000000002ebf80	sub	x8, x29, #0x38
00000000002ebf84	mov	x0, x1
00000000002ebf88	bl	__ZN15DialogModelBase16SGetPathTerminusERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002ebf8c	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
00000000002ebf90	sub	x1, x29, #0x38
00000000002ebf94	mov	x8, x19
00000000002ebf98	bl	__ZN17PreferenceManager15GetDefaultValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002ebf9c	ldr	w8, [x19, #0x44]
00000000002ebfa0	cbnz	w8, 0x2ebfc8
00000000002ebfa4	mov	x8, sp
00000000002ebfa8	mov	x0, x21
00000000002ebfac	mov	x1, x20
00000000002ebfb0	bl	__ZNK15DialogModelBase22GetDefaultValueForPathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002ebfb4	mov	x1, sp
00000000002ebfb8	mov	x0, x19
00000000002ebfbc	bl	__ZN9CDVariantaSERKS_
00000000002ebfc0	mov	x0, sp
00000000002ebfc4	bl	__ZN9CDVariantD1Ev
00000000002ebfc8	ldursb	w8, [x29, #-0x21]
00000000002ebfcc	tbz	w8, #0x1f, 0x2ebfd8
00000000002ebfd0	ldur	x0, [x29, #-0x38]
00000000002ebfd4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ebfd8	ldp	x29, x30, [sp, #0x80]
00000000002ebfdc	ldp	x20, x19, [sp, #0x70]
00000000002ebfe0	ldp	x22, x21, [sp, #0x60]
00000000002ebfe4	add	sp, sp, #0x90
00000000002ebfe8	ret
00000000002ebfec	mov	x20, x0
00000000002ebff0	mov	x0, sp
00000000002ebff4	bl	__ZN9CDVariantD1Ev
00000000002ebff8	b	0x2ec000
00000000002ebffc	mov	x20, x0
00000000002ec000	mov	x0, x19
00000000002ec004	bl	__ZN9CDVariantD1Ev
00000000002ec008	b	0x2ec010
00000000002ec00c	mov	x20, x0
00000000002ec010	ldursb	w8, [x29, #-0x21]
00000000002ec014	tbz	w8, #0x1f, 0x2ec020
00000000002ec018	ldur	x0, [x29, #-0x38]
00000000002ec01c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ec020	mov	x0, x20
00000000002ec024	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceModel::GetMinimumValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK15PreferenceModel22GetMinimumValueForPathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
00000000002ebdd8	sub	sp, sp, #0x80
00000000002ebddc	stp	x20, x19, [sp, #0x60]
00000000002ebde0	stp	x29, x30, [sp, #0x70]
00000000002ebde4	add	x29, sp, #0x70
00000000002ebde8	mov	x20, x1
00000000002ebdec	mov	x19, x8
00000000002ebdf0	mov	x0, x8
00000000002ebdf4	bl	__ZN9CDVariantC1Ev
00000000002ebdf8	sub	x8, x29, #0x28
00000000002ebdfc	mov	x0, x20
00000000002ebe00	bl	__ZN15DialogModelBase16SGetPathTerminusERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002ebe04	ldurb	w9, [x29, #-0x11]
00000000002ebe08	sxtb	w8, w9
00000000002ebe0c	ldur	x10, [x29, #-0x20]
00000000002ebe10	cmp	w8, #0x0
00000000002ebe14	csel	x9, x10, x9, lt
00000000002ebe18	cbz	x9, 0x2ebe44
00000000002ebe1c	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
00000000002ebe20	mov	x8, sp
00000000002ebe24	sub	x1, x29, #0x28
00000000002ebe28	bl	__ZN17PreferenceManager11GetMinValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002ebe2c	mov	x1, sp
00000000002ebe30	mov	x0, x19
00000000002ebe34	bl	__ZN9CDVariantaSERKS_
00000000002ebe38	mov	x0, sp
00000000002ebe3c	bl	__ZN9CDVariantD1Ev
00000000002ebe40	ldurb	w8, [x29, #-0x11]
00000000002ebe44	tbz	w8, #0x7, 0x2ebe50
00000000002ebe48	ldur	x0, [x29, #-0x28]
00000000002ebe4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ebe50	ldp	x29, x30, [sp, #0x70]
00000000002ebe54	ldp	x20, x19, [sp, #0x60]
00000000002ebe58	add	sp, sp, #0x80
00000000002ebe5c	ret
00000000002ebe60	mov	x20, x0
00000000002ebe64	mov	x0, sp
00000000002ebe68	bl	__ZN9CDVariantD1Ev
00000000002ebe6c	b	0x2ebe7c
00000000002ebe70	mov	x20, x0
00000000002ebe74	b	0x2ebe8c
00000000002ebe78	mov	x20, x0
00000000002ebe7c	ldursb	w8, [x29, #-0x11]
00000000002ebe80	tbz	w8, #0x1f, 0x2ebe8c
00000000002ebe84	ldur	x0, [x29, #-0x28]
00000000002ebe88	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ebe8c	mov	x0, x19
00000000002ebe90	bl	__ZN9CDVariantD1Ev
00000000002ebe94	mov	x0, x20
00000000002ebe98	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceModel::GetMaximumValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK15PreferenceModel22GetMaximumValueForPathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
00000000002ebe9c	sub	sp, sp, #0x80
00000000002ebea0	stp	x20, x19, [sp, #0x60]
00000000002ebea4	stp	x29, x30, [sp, #0x70]
00000000002ebea8	add	x29, sp, #0x70
00000000002ebeac	mov	x20, x1
00000000002ebeb0	mov	x19, x8
00000000002ebeb4	mov	x0, x8
00000000002ebeb8	bl	__ZN9CDVariantC1Ev
00000000002ebebc	sub	x8, x29, #0x28
00000000002ebec0	mov	x0, x20
00000000002ebec4	bl	__ZN15DialogModelBase16SGetPathTerminusERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002ebec8	ldurb	w9, [x29, #-0x11]
00000000002ebecc	sxtb	w8, w9
00000000002ebed0	ldur	x10, [x29, #-0x20]
00000000002ebed4	cmp	w8, #0x0
00000000002ebed8	csel	x9, x10, x9, lt
00000000002ebedc	cbz	x9, 0x2ebf08
00000000002ebee0	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
00000000002ebee4	mov	x8, sp
00000000002ebee8	sub	x1, x29, #0x28
00000000002ebeec	bl	__ZN17PreferenceManager11GetMaxValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002ebef0	mov	x1, sp
00000000002ebef4	mov	x0, x19
00000000002ebef8	bl	__ZN9CDVariantaSERKS_
00000000002ebefc	mov	x0, sp
00000000002ebf00	bl	__ZN9CDVariantD1Ev
00000000002ebf04	ldurb	w8, [x29, #-0x11]
00000000002ebf08	tbz	w8, #0x7, 0x2ebf14
00000000002ebf0c	ldur	x0, [x29, #-0x28]
00000000002ebf10	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ebf14	ldp	x29, x30, [sp, #0x70]
00000000002ebf18	ldp	x20, x19, [sp, #0x60]
00000000002ebf1c	add	sp, sp, #0x80
00000000002ebf20	ret
00000000002ebf24	mov	x20, x0
00000000002ebf28	mov	x0, sp
00000000002ebf2c	bl	__ZN9CDVariantD1Ev
00000000002ebf30	b	0x2ebf40
00000000002ebf34	mov	x20, x0
00000000002ebf38	b	0x2ebf50
00000000002ebf3c	mov	x20, x0
00000000002ebf40	ldursb	w8, [x29, #-0x11]
00000000002ebf44	tbz	w8, #0x1f, 0x2ebf50
00000000002ebf48	ldur	x0, [x29, #-0x28]
00000000002ebf4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ebf50	mov	x0, x19
00000000002ebf54	bl	__ZN9CDVariantD1Ev
00000000002ebf58	mov	x0, x20
00000000002ebf5c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceModel::SCreate()`

- **符号原名**：`__ZN15PreferenceModel7SCreateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
00000000002ebc08	stp	x20, x19, [sp, #-0x20]!
00000000002ebc0c	stp	x29, x30, [sp, #0x10]
00000000002ebc10	add	x29, sp, #0x10
00000000002ebc14	mov	x19, x8
00000000002ebc18	mov	w0, #0x58
00000000002ebc1c	bl	0x5759bc ; symbol stub for: __Znwm
00000000002ebc20	mov	x1, x0
00000000002ebc24	mov	x8, x0
00000000002ebc28	str	xzr, [x8, #0x18]!
00000000002ebc2c	strb	wzr, [x0, #0x8]
00000000002ebc30	str	x8, [x0, #0x10]
00000000002ebc34	mov	x8, x0
00000000002ebc38	str	xzr, [x8, #0x30]!
00000000002ebc3c	stp	xzr, x8, [x0, #0x20]
00000000002ebc40	mov	x8, x0
00000000002ebc44	str	xzr, [x8, #0x48]!
00000000002ebc48	stp	xzr, x8, [x0, #0x38]
00000000002ebc4c	adrp	x8, 944 ; 0x69b000
00000000002ebc50	add	x8, x8, #0xfa0
00000000002ebc54	str	xzr, [x0, #0x50]
00000000002ebc58	str	x8, [x0]
00000000002ebc5c	mov	x0, x19
00000000002ebc60	ldp	x29, x30, [sp, #0x10]
00000000002ebc64	ldp	x20, x19, [sp], #0x20
00000000002ebc68	b	__ZN5boost10shared_ptrI16IDialogModelBaseEC2I15PreferenceModelEEPT_
```

### `PreferenceModel::CanPathBeHandled(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK15PreferenceModel16CanPathBeHandledERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000002ebce4	stp	x20, x19, [sp, #-0x20]!
00000000002ebce8	stp	x29, x30, [sp, #0x10]
00000000002ebcec	add	x29, sp, #0x10
00000000002ebcf0	mov	x19, x1
00000000002ebcf4	mov	x20, x0
00000000002ebcf8	mov	x0, x1
00000000002ebcfc	bl	__ZL17SIsPreferencePathRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002ebd00	tbz	w0, #0x0, 0x2ebd14
00000000002ebd04	mov	w0, #0x1
00000000002ebd08	ldp	x29, x30, [sp, #0x10]
00000000002ebd0c	ldp	x20, x19, [sp], #0x20
00000000002ebd10	ret
00000000002ebd14	mov	x0, x20
00000000002ebd18	mov	x1, x19
00000000002ebd1c	ldp	x29, x30, [sp, #0x10]
00000000002ebd20	ldp	x20, x19, [sp], #0x20
00000000002ebd24	b	__ZNK15DialogModelBase16CanPathBeHandledERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
```

### `PreferenceModel::PreferenceModel()`

- **符号原名**：`__ZN15PreferenceModelC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000002ebc6c	strb	wzr, [x0, #0x8]
00000000002ebc70	mov	x8, x0
00000000002ebc74	str	xzr, [x8, #0x18]!
00000000002ebc78	str	x8, [x0, #0x10]
00000000002ebc7c	mov	x8, x0
00000000002ebc80	str	xzr, [x8, #0x30]!
00000000002ebc84	stp	xzr, x8, [x0, #0x20]
00000000002ebc88	str	xzr, [x0, #0x50]
00000000002ebc8c	mov	x8, x0
00000000002ebc90	str	xzr, [x8, #0x48]!
00000000002ebc94	stp	xzr, x8, [x0, #0x38]
00000000002ebc98	adrp	x8, 944 ; 0x69b000
00000000002ebc9c	add	x8, x8, #0xfa0
00000000002ebca0	str	x8, [x0]
00000000002ebca4	ret
```

### `PreferenceModel::PreferenceModel()`

- **符号原名**：`__ZN15PreferenceModelC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000002ebca8	strb	wzr, [x0, #0x8]
00000000002ebcac	mov	x8, x0
00000000002ebcb0	str	xzr, [x8, #0x18]!
00000000002ebcb4	str	x8, [x0, #0x10]
00000000002ebcb8	mov	x8, x0
00000000002ebcbc	str	xzr, [x8, #0x30]!
00000000002ebcc0	stp	xzr, x8, [x0, #0x20]
00000000002ebcc4	str	xzr, [x0, #0x50]
00000000002ebcc8	mov	x8, x0
00000000002ebccc	str	xzr, [x8, #0x48]!
00000000002ebcd0	stp	xzr, x8, [x0, #0x38]
00000000002ebcd4	adrp	x8, 944 ; 0x69b000
00000000002ebcd8	add	x8, x8, #0xfa0
00000000002ebcdc	str	x8, [x0]
00000000002ebce0	ret
```

### `PreferenceModel::~PreferenceModel()`

- **符号原名**：`__ZN15PreferenceModelD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002ec774	stp	x29, x30, [sp, #-0x10]!
00000000002ec778	mov	x29, sp
00000000002ec77c	bl	__ZN15DialogModelBaseD2Ev
00000000002ec780	ldp	x29, x30, [sp], #0x10
00000000002ec784	b	0x5759a4 ; symbol stub for: __ZdlPv
```

