# 类反汇编规范：`CdSMILESScrapData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdSMILESScrapData::IsPresentIn(CwPasteContext*) const` | 14 | Medium |
| `CdSMILESScrapData::CopyFromDocument(CdSelection const&)` | 67 | Complex |
| `CdSMILESScrapData::PutOnClipboard(bool) const` | 41 | Complex |
| `CdSMILESScrapData::CopyDirectTo(std::__1::basic_ostream<char, std::__1::char_traits<char>>*, CdSelection const&) const` | 93 | Complex |
| `CdSMILESScrapData::PasteInDocument(Page*, PastePreference) const` | 26 | Medium |
| `CdSMILESScrapData::~CdSMILESScrapData()` | 1 | Trivial/Inline |
| `CdSMILESScrapData::~CdSMILESScrapData()` | 5 | Medium |
| `CdSMILESScrapData::GetClipboardDataType() const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdSMILESScrapData::CopyDirectTo(std::__1::basic_ostream<char, std::__1::char_traits<char>>*, CdSelection const&) const`

- **符号原名**：`__ZNK17CdSMILESScrapData12CopyDirectToEPNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：93 行

```asm
000000000001cfdc	sub	sp, sp, #0x190
000000000001cfe0	stp	x28, x27, [sp, #0x140]
000000000001cfe4	stp	x24, x23, [sp, #0x150]
000000000001cfe8	stp	x22, x21, [sp, #0x160]
000000000001cfec	stp	x20, x19, [sp, #0x170]
000000000001cff0	stp	x29, x30, [sp, #0x180]
000000000001cff4	add	x29, sp, #0x180
000000000001cff8	mov	x21, x2
000000000001cffc	mov	x19, x1
000000000001d000	mov	x20, x0
000000000001d004	add	x0, sp, #0x38
000000000001d008	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000001d00c	mov	x0, sp
000000000001d010	bl	__ZN12FileExporter13ExportOptionsC1Ev
000000000001d014	add	x2, sp, #0x38
000000000001d018	mov	x4, sp
000000000001d01c	mov	w0, #0x497e
000000000001d020	movk	w0, #0x534d, lsl #16
000000000001d024	mov	x1, x21
000000000001d028	mov	w3, #0x0
000000000001d02c	bl	__Z9ConvertTo14FinderFileTypeRK11CdSelectionPNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEEiRKN12FileExporter13ExportOptionsE
000000000001d030	ldrsb	w8, [sp, #0x17]
000000000001d034	tbz	w8, #0x1f, 0x1d040
000000000001d038	ldr	x0, [sp]
000000000001d03c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001d040	add	x8, sp, #0x38
000000000001d044	add	x22, x8, #0x8
000000000001d048	mov	x8, sp
000000000001d04c	mov	x0, x22
000000000001d050	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000001d054	add	x21, x20, #0x10
000000000001d058	ldrsb	w8, [x20, #0x27]
000000000001d05c	tbz	w8, #0x1f, 0x1d068
000000000001d060	ldr	x0, [x21]
000000000001d064	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001d068	ldr	q0, [sp]
000000000001d06c	str	q0, [x21]
000000000001d070	ldr	x8, [sp, #0x10]
000000000001d074	str	x8, [x21, #0x10]
000000000001d078	adrp	x23, 1629 ; 0x67a000
000000000001d07c	ldr	x23, [x23, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000001d080	ldr	x8, [x23]
000000000001d084	str	x8, [sp, #0x38]
000000000001d088	ldr	x9, [x23, #0x18]
000000000001d08c	ldur	x8, [x8, #-0x18]
000000000001d090	add	x24, sp, #0x38
000000000001d094	str	x9, [x24, x8]
000000000001d098	adrp	x8, 1629 ; 0x67a000
000000000001d09c	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000001d0a0	add	x8, x8, #0x10
000000000001d0a4	str	x8, [sp, #0x40]
000000000001d0a8	ldrsb	w8, [sp, #0x97]
000000000001d0ac	tbz	w8, #0x1f, 0x1d0b8
000000000001d0b0	ldr	x0, [sp, #0x80]
000000000001d0b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001d0b8	mov	x0, x22
000000000001d0bc	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000001d0c0	add	x1, x23, #0x8
000000000001d0c4	add	x0, sp, #0x38
000000000001d0c8	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000001d0cc	add	x0, x24, #0x70
000000000001d0d0	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000001d0d4	ldrsb	w8, [x20, #0x27]
000000000001d0d8	tbnz	w8, #0x1f, 0x1d0e4
000000000001d0dc	and	x2, x8, #0xff
000000000001d0e0	b	0x1d0e8
000000000001d0e4	ldp	x21, x2, [x20, #0x10]
000000000001d0e8	mov	x0, x19
000000000001d0ec	mov	x1, x21
000000000001d0f0	bl	0x57565c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
000000000001d0f4	mov	x0, x19
000000000001d0f8	mov	w1, #0x0
000000000001d0fc	bl	0x575644 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000001d100	mov	w0, #0x0
000000000001d104	ldp	x29, x30, [sp, #0x180]
000000000001d108	ldp	x20, x19, [sp, #0x170]
000000000001d10c	ldp	x22, x21, [sp, #0x160]
000000000001d110	ldp	x24, x23, [sp, #0x150]
000000000001d114	ldp	x28, x27, [sp, #0x140]
000000000001d118	add	sp, sp, #0x190
000000000001d11c	ret
000000000001d120	b	0x1d13c
000000000001d124	mov	x19, x0
000000000001d128	ldrsb	w8, [sp, #0x17]
000000000001d12c	tbz	w8, #0x1f, 0x1d140
000000000001d130	ldr	x0, [sp]
000000000001d134	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001d138	b	0x1d140
000000000001d13c	mov	x19, x0
000000000001d140	add	x0, sp, #0x38
000000000001d144	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000001d148	mov	x0, x19
000000000001d14c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSMILESScrapData::CopyFromDocument(CdSelection const&)`

- **符号原名**：`__ZN17CdSMILESScrapData16CopyFromDocumentERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
000000000001ce2c	sub	sp, sp, #0x160
000000000001ce30	stp	x28, x27, [sp, #0x120]
000000000001ce34	stp	x22, x21, [sp, #0x130]
000000000001ce38	stp	x20, x19, [sp, #0x140]
000000000001ce3c	stp	x29, x30, [sp, #0x150]
000000000001ce40	add	x29, sp, #0x150
000000000001ce44	mov	x19, x1
000000000001ce48	mov	x21, x0
000000000001ce4c	add	x20, sp, #0x18
000000000001ce50	add	x0, sp, #0x18
000000000001ce54	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000001ce58	ldr	x8, [x21]
000000000001ce5c	ldr	x8, [x8, #0x58]
000000000001ce60	add	x1, sp, #0x18
000000000001ce64	mov	x0, x21
000000000001ce68	mov	x2, x19
000000000001ce6c	blr	x8
000000000001ce70	mov	x19, x0
000000000001ce74	add	x20, x20, #0x8
000000000001ce78	mov	x8, sp
000000000001ce7c	mov	x0, x20
000000000001ce80	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000001ce84	add	x22, x21, #0x10
000000000001ce88	ldrsb	w8, [x21, #0x27]
000000000001ce8c	tbz	w8, #0x1f, 0x1ce98
000000000001ce90	ldr	x0, [x22]
000000000001ce94	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001ce98	ldr	q0, [sp]
000000000001ce9c	str	q0, [x22]
000000000001cea0	ldr	x8, [sp, #0x10]
000000000001cea4	str	x8, [x22, #0x10]
000000000001cea8	adrp	x21, 1630 ; 0x67a000
000000000001ceac	ldr	x21, [x21, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000001ceb0	ldr	x8, [x21]
000000000001ceb4	str	x8, [sp, #0x18]
000000000001ceb8	ldr	x9, [x21, #0x18]
000000000001cebc	ldur	x8, [x8, #-0x18]
000000000001cec0	add	x22, sp, #0x18
000000000001cec4	str	x9, [x22, x8]
000000000001cec8	adrp	x8, 1630 ; 0x67a000
000000000001cecc	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000001ced0	add	x8, x8, #0x10
000000000001ced4	str	x8, [sp, #0x20]
000000000001ced8	ldrsb	w8, [sp, #0x77]
000000000001cedc	tbz	w8, #0x1f, 0x1cee8
000000000001cee0	ldr	x0, [sp, #0x60]
000000000001cee4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001cee8	mov	x0, x20
000000000001ceec	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000001cef0	add	x1, x21, #0x8
000000000001cef4	add	x0, sp, #0x18
000000000001cef8	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000001cefc	add	x0, x22, #0x70
000000000001cf00	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000001cf04	mov	x0, x19
000000000001cf08	ldp	x29, x30, [sp, #0x150]
000000000001cf0c	ldp	x20, x19, [sp, #0x140]
000000000001cf10	ldp	x22, x21, [sp, #0x130]
000000000001cf14	ldp	x28, x27, [sp, #0x120]
000000000001cf18	add	sp, sp, #0x160
000000000001cf1c	ret
000000000001cf20	b	0x1cf24
000000000001cf24	mov	x19, x0
000000000001cf28	add	x0, sp, #0x18
000000000001cf2c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000001cf30	mov	x0, x19
000000000001cf34	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSMILESScrapData::PutOnClipboard(bool) const`

- **符号原名**：`__ZNK17CdSMILESScrapData14PutOnClipboardEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
000000000001cf38	stp	x22, x21, [sp, #-0x30]!
000000000001cf3c	stp	x20, x19, [sp, #0x10]
000000000001cf40	stp	x29, x30, [sp, #0x20]
000000000001cf44	add	x29, sp, #0x20
000000000001cf48	mov	x20, x1
000000000001cf4c	mov	x19, x0
000000000001cf50	ldr	x8, [x0]
000000000001cf54	ldr	x8, [x8, #0x78]
000000000001cf58	blr	x8
000000000001cf5c	cbz	w0, 0x1cf88
000000000001cf60	tbnz	w20, #0x0, 0x1cf78
000000000001cf64	ldr	x8, [x19]
000000000001cf68	ldr	x8, [x8, #0x18]
000000000001cf6c	mov	x0, x19
000000000001cf70	blr	x8
000000000001cf74	cbz	w0, 0x1cf88
000000000001cf78	ldrsb	w8, [x19, #0x27]
000000000001cf7c	tbnz	w8, #0x1f, 0x1cf9c
000000000001cf80	and	x20, x8, #0xff
000000000001cf84	b	0x1cfa0
000000000001cf88	mov	w0, #0x0
000000000001cf8c	ldp	x29, x30, [sp, #0x20]
000000000001cf90	ldp	x20, x19, [sp, #0x10]
000000000001cf94	ldp	x22, x21, [sp], #0x30
000000000001cf98	ret
000000000001cf9c	ldr	x20, [x19, #0x18]
000000000001cfa0	add	x21, x19, #0x10
000000000001cfa4	ldr	x8, [x19]
000000000001cfa8	ldr	x8, [x8, #0x60]
000000000001cfac	mov	x0, x19
000000000001cfb0	blr	x8
000000000001cfb4	mov	x1, x0
000000000001cfb8	ldrsb	w8, [x19, #0x27]
000000000001cfbc	tbz	w8, #0x1f, 0x1cfc4
000000000001cfc0	ldr	x21, [x21]
000000000001cfc4	mov	x0, x20
000000000001cfc8	mov	x2, x21
000000000001cfcc	ldp	x29, x30, [sp, #0x20]
000000000001cfd0	ldp	x20, x19, [sp, #0x10]
000000000001cfd4	ldp	x22, x21, [sp], #0x30
000000000001cfd8	b	__Z9ClpBd_Puti17ClipboardDataTypePKv
```

### `CdSMILESScrapData::PasteInDocument(Page*, PastePreference) const`

- **符号原名**：`__ZNK17CdSMILESScrapData15PasteInDocumentEP4Page15PastePreference`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
000000000001d150	stp	x20, x19, [sp, #-0x20]!
000000000001d154	stp	x29, x30, [sp, #0x10]
000000000001d158	add	x29, sp, #0x10
000000000001d15c	mov	x19, x1
000000000001d160	mov	x20, x0
000000000001d164	ldr	x8, [x0]
000000000001d168	ldr	x8, [x8, #0x18]
000000000001d16c	blr	x8
000000000001d170	cbz	w0, 0x1d1ac
000000000001d174	mov	w0, #0x26
000000000001d178	bl	__Z18IsFeatureAvailable7Feature
000000000001d17c	cbz	w0, 0x1d1ac
000000000001d180	add	x1, x20, #0x10
000000000001d184	mov	x0, x19
000000000001d188	mov	w2, #0x497e
000000000001d18c	movk	w2, #0x534d, lsl #16
000000000001d190	mov	w3, #0x1
000000000001d194	mov	w4, #0x0
000000000001d198	mov	x5, #0x0
000000000001d19c	mov	w6, #0x1
000000000001d1a0	bl	__Z9PasteFromP4PageRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE14FinderFileTypeb15PastePreferencePSA_b
000000000001d1a4	cmp	w0, #0x0
000000000001d1a8	cset	w0, ne
000000000001d1ac	ldp	x29, x30, [sp, #0x10]
000000000001d1b0	ldp	x20, x19, [sp], #0x20
000000000001d1b4	ret
```

### `CdSMILESScrapData::IsPresentIn(CwPasteContext*) const`

- **符号原名**：`__ZNK17CdSMILESScrapData11IsPresentInEP14CwPasteContext`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000001cdf4	stp	x20, x19, [sp, #-0x20]!
000000000001cdf8	stp	x29, x30, [sp, #0x10]
000000000001cdfc	add	x29, sp, #0x10
000000000001ce00	mov	x19, x1
000000000001ce04	ldr	x8, [x0]
000000000001ce08	ldr	x8, [x8, #0x60]
000000000001ce0c	blr	x8
000000000001ce10	mov	x1, x0
000000000001ce14	ldr	x8, [x19]
000000000001ce18	ldr	x2, [x8, #0x18]
000000000001ce1c	mov	x0, x19
000000000001ce20	ldp	x29, x30, [sp, #0x10]
000000000001ce24	ldp	x20, x19, [sp], #0x20
000000000001ce28	br	x2
```

### `CdSMILESScrapData::~CdSMILESScrapData()`

- **符号原名**：`__ZN17CdSMILESScrapDataD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000001e360	stp	x29, x30, [sp, #-0x10]!
000000000001e364	mov	x29, sp
000000000001e368	bl	__ZN17CdStringScrapDataD2Ev
000000000001e36c	ldp	x29, x30, [sp], #0x10
000000000001e370	b	0x5759a4 ; symbol stub for: __ZdlPv
```

