# 类反汇编规范：`CdSLNScrapData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdSLNScrapData::IsPresentIn(CwPasteContext*) const` | 14 | Medium |
| `CdSLNScrapData::CopyFromDocument(CdSelection const&)` | 67 | Complex |
| `CdSLNScrapData::PutOnClipboard(bool) const` | 41 | Complex |
| `CdSLNScrapData::CopyDirectTo(std::__1::basic_ostream<char, std::__1::char_traits<char>>*, CdSelection const&) const` | 93 | Complex |
| `CdSLNScrapData::~CdSLNScrapData()` | 1 | Trivial/Inline |
| `CdSLNScrapData::~CdSLNScrapData()` | 5 | Medium |
| `CdSLNScrapData::HasData() const` | 8 | Medium |
| `CdSLNScrapData::GetClipboardDataType() const` | 3 | Trivial/Inline |
| `CdSLNScrapData::~CdSLNScrapData()` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdSLNScrapData::CopyDirectTo(std::__1::basic_ostream<char, std::__1::char_traits<char>>*, CdSelection const&) const`

- **符号原名**：`__ZNK14CdSLNScrapData12CopyDirectToEPNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：93 行

```asm
000000000001d3a0	sub	sp, sp, #0x190
000000000001d3a4	stp	x28, x27, [sp, #0x140]
000000000001d3a8	stp	x24, x23, [sp, #0x150]
000000000001d3ac	stp	x22, x21, [sp, #0x160]
000000000001d3b0	stp	x20, x19, [sp, #0x170]
000000000001d3b4	stp	x29, x30, [sp, #0x180]
000000000001d3b8	add	x29, sp, #0x180
000000000001d3bc	mov	x21, x2
000000000001d3c0	mov	x19, x1
000000000001d3c4	mov	x20, x0
000000000001d3c8	add	x0, sp, #0x38
000000000001d3cc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000001d3d0	mov	x0, sp
000000000001d3d4	bl	__ZN12FileExporter13ExportOptionsC1Ev
000000000001d3d8	add	x2, sp, #0x38
000000000001d3dc	mov	x4, sp
000000000001d3e0	mov	w0, #0x4e7e
000000000001d3e4	movk	w0, #0x534c, lsl #16
000000000001d3e8	mov	x1, x21
000000000001d3ec	mov	w3, #0x0
000000000001d3f0	bl	__Z9ConvertTo14FinderFileTypeRK11CdSelectionPNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEEiRKN12FileExporter13ExportOptionsE
000000000001d3f4	ldrsb	w8, [sp, #0x17]
000000000001d3f8	tbz	w8, #0x1f, 0x1d404
000000000001d3fc	ldr	x0, [sp]
000000000001d400	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001d404	add	x8, sp, #0x38
000000000001d408	add	x22, x8, #0x8
000000000001d40c	mov	x8, sp
000000000001d410	mov	x0, x22
000000000001d414	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000001d418	add	x21, x20, #0x28
000000000001d41c	ldrsb	w8, [x20, #0x3f]
000000000001d420	tbz	w8, #0x1f, 0x1d42c
000000000001d424	ldr	x0, [x21]
000000000001d428	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001d42c	ldr	q0, [sp]
000000000001d430	str	q0, [x21]
000000000001d434	ldr	x8, [sp, #0x10]
000000000001d438	str	x8, [x21, #0x10]
000000000001d43c	adrp	x23, 1629 ; 0x67a000
000000000001d440	ldr	x23, [x23, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000001d444	ldr	x8, [x23]
000000000001d448	str	x8, [sp, #0x38]
000000000001d44c	ldr	x9, [x23, #0x18]
000000000001d450	ldur	x8, [x8, #-0x18]
000000000001d454	add	x24, sp, #0x38
000000000001d458	str	x9, [x24, x8]
000000000001d45c	adrp	x8, 1629 ; 0x67a000
000000000001d460	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000001d464	add	x8, x8, #0x10
000000000001d468	str	x8, [sp, #0x40]
000000000001d46c	ldrsb	w8, [sp, #0x97]
000000000001d470	tbz	w8, #0x1f, 0x1d47c
000000000001d474	ldr	x0, [sp, #0x80]
000000000001d478	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001d47c	mov	x0, x22
000000000001d480	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000001d484	add	x1, x23, #0x8
000000000001d488	add	x0, sp, #0x38
000000000001d48c	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000001d490	add	x0, x24, #0x70
000000000001d494	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000001d498	ldrsb	w8, [x20, #0x3f]
000000000001d49c	tbnz	w8, #0x1f, 0x1d4a8
000000000001d4a0	and	x2, x8, #0xff
000000000001d4a4	b	0x1d4ac
000000000001d4a8	ldp	x21, x2, [x20, #0x28]
000000000001d4ac	mov	x0, x19
000000000001d4b0	mov	x1, x21
000000000001d4b4	bl	0x57565c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
000000000001d4b8	mov	x0, x19
000000000001d4bc	mov	w1, #0x0
000000000001d4c0	bl	0x575644 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000001d4c4	mov	w0, #0x0
000000000001d4c8	ldp	x29, x30, [sp, #0x180]
000000000001d4cc	ldp	x20, x19, [sp, #0x170]
000000000001d4d0	ldp	x22, x21, [sp, #0x160]
000000000001d4d4	ldp	x24, x23, [sp, #0x150]
000000000001d4d8	ldp	x28, x27, [sp, #0x140]
000000000001d4dc	add	sp, sp, #0x190
000000000001d4e0	ret
000000000001d4e4	b	0x1d500
000000000001d4e8	mov	x19, x0
000000000001d4ec	ldrsb	w8, [sp, #0x17]
000000000001d4f0	tbz	w8, #0x1f, 0x1d504
000000000001d4f4	ldr	x0, [sp]
000000000001d4f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001d4fc	b	0x1d504
000000000001d500	mov	x19, x0
000000000001d504	add	x0, sp, #0x38
000000000001d508	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000001d50c	mov	x0, x19
000000000001d510	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSLNScrapData::CopyFromDocument(CdSelection const&)`

- **符号原名**：`__ZN14CdSLNScrapData16CopyFromDocumentERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
000000000001d1f0	sub	sp, sp, #0x160
000000000001d1f4	stp	x28, x27, [sp, #0x120]
000000000001d1f8	stp	x22, x21, [sp, #0x130]
000000000001d1fc	stp	x20, x19, [sp, #0x140]
000000000001d200	stp	x29, x30, [sp, #0x150]
000000000001d204	add	x29, sp, #0x150
000000000001d208	mov	x19, x1
000000000001d20c	mov	x21, x0
000000000001d210	add	x20, sp, #0x18
000000000001d214	add	x0, sp, #0x18
000000000001d218	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000001d21c	ldr	x8, [x21]
000000000001d220	ldr	x8, [x8, #0x58]
000000000001d224	add	x1, sp, #0x18
000000000001d228	mov	x0, x21
000000000001d22c	mov	x2, x19
000000000001d230	blr	x8
000000000001d234	mov	x19, x0
000000000001d238	add	x20, x20, #0x8
000000000001d23c	mov	x8, sp
000000000001d240	mov	x0, x20
000000000001d244	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000001d248	add	x22, x21, #0x10
000000000001d24c	ldrsb	w8, [x21, #0x27]
000000000001d250	tbz	w8, #0x1f, 0x1d25c
000000000001d254	ldr	x0, [x22]
000000000001d258	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001d25c	ldr	q0, [sp]
000000000001d260	str	q0, [x22]
000000000001d264	ldr	x8, [sp, #0x10]
000000000001d268	str	x8, [x22, #0x10]
000000000001d26c	adrp	x21, 1629 ; 0x67a000
000000000001d270	ldr	x21, [x21, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000001d274	ldr	x8, [x21]
000000000001d278	str	x8, [sp, #0x18]
000000000001d27c	ldr	x9, [x21, #0x18]
000000000001d280	ldur	x8, [x8, #-0x18]
000000000001d284	add	x22, sp, #0x18
000000000001d288	str	x9, [x22, x8]
000000000001d28c	adrp	x8, 1629 ; 0x67a000
000000000001d290	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000001d294	add	x8, x8, #0x10
000000000001d298	str	x8, [sp, #0x20]
000000000001d29c	ldrsb	w8, [sp, #0x77]
000000000001d2a0	tbz	w8, #0x1f, 0x1d2ac
000000000001d2a4	ldr	x0, [sp, #0x60]
000000000001d2a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001d2ac	mov	x0, x20
000000000001d2b0	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000001d2b4	add	x1, x21, #0x8
000000000001d2b8	add	x0, sp, #0x18
000000000001d2bc	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000001d2c0	add	x0, x22, #0x70
000000000001d2c4	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000001d2c8	mov	x0, x19
000000000001d2cc	ldp	x29, x30, [sp, #0x150]
000000000001d2d0	ldp	x20, x19, [sp, #0x140]
000000000001d2d4	ldp	x22, x21, [sp, #0x130]
000000000001d2d8	ldp	x28, x27, [sp, #0x120]
000000000001d2dc	add	sp, sp, #0x160
000000000001d2e0	ret
000000000001d2e4	b	0x1d2e8
000000000001d2e8	mov	x19, x0
000000000001d2ec	add	x0, sp, #0x18
000000000001d2f0	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000001d2f4	mov	x0, x19
000000000001d2f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSLNScrapData::PutOnClipboard(bool) const`

- **符号原名**：`__ZNK14CdSLNScrapData14PutOnClipboardEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
000000000001d2fc	stp	x22, x21, [sp, #-0x30]!
000000000001d300	stp	x20, x19, [sp, #0x10]
000000000001d304	stp	x29, x30, [sp, #0x20]
000000000001d308	add	x29, sp, #0x20
000000000001d30c	mov	x20, x1
000000000001d310	mov	x19, x0
000000000001d314	ldr	x8, [x0]
000000000001d318	ldr	x8, [x8, #0x78]
000000000001d31c	blr	x8
000000000001d320	cbz	w0, 0x1d34c
000000000001d324	tbnz	w20, #0x0, 0x1d33c
000000000001d328	ldr	x8, [x19]
000000000001d32c	ldr	x8, [x8, #0x18]
000000000001d330	mov	x0, x19
000000000001d334	blr	x8
000000000001d338	cbz	w0, 0x1d34c
000000000001d33c	ldrsb	w8, [x19, #0x27]
000000000001d340	tbnz	w8, #0x1f, 0x1d360
000000000001d344	and	x20, x8, #0xff
000000000001d348	b	0x1d364
000000000001d34c	mov	w0, #0x0
000000000001d350	ldp	x29, x30, [sp, #0x20]
000000000001d354	ldp	x20, x19, [sp, #0x10]
000000000001d358	ldp	x22, x21, [sp], #0x30
000000000001d35c	ret
000000000001d360	ldr	x20, [x19, #0x18]
000000000001d364	add	x21, x19, #0x10
000000000001d368	ldr	x8, [x19]
000000000001d36c	ldr	x8, [x8, #0x60]
000000000001d370	mov	x0, x19
000000000001d374	blr	x8
000000000001d378	mov	x1, x0
000000000001d37c	ldrsb	w8, [x19, #0x27]
000000000001d380	tbz	w8, #0x1f, 0x1d388
000000000001d384	ldr	x21, [x21]
000000000001d388	mov	x0, x20
000000000001d38c	mov	x2, x21
000000000001d390	ldp	x29, x30, [sp, #0x20]
000000000001d394	ldp	x20, x19, [sp, #0x10]
000000000001d398	ldp	x22, x21, [sp], #0x30
000000000001d39c	b	__Z9ClpBd_Puti17ClipboardDataTypePKv
```

### `CdSLNScrapData::~CdSLNScrapData()`

- **符号原名**：`__ZN14CdSLNScrapDataD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
000000000001e4a8	stp	x20, x19, [sp, #-0x20]!
000000000001e4ac	stp	x29, x30, [sp, #0x10]
000000000001e4b0	add	x29, sp, #0x10
000000000001e4b4	mov	x19, x0
000000000001e4b8	adrp	x8, 1630 ; 0x67c000
000000000001e4bc	add	x8, x8, #0x488
000000000001e4c0	str	x8, [x0]
000000000001e4c4	ldrsb	w8, [x0, #0x3f]
000000000001e4c8	tbz	w8, #0x1f, 0x1e4d4
000000000001e4cc	ldr	x0, [x19, #0x28]
000000000001e4d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001e4d4	mov	x0, x19
000000000001e4d8	ldp	x29, x30, [sp, #0x10]
000000000001e4dc	ldp	x20, x19, [sp], #0x20
000000000001e4e0	b	__ZN17CdStringScrapDataD2Ev
```

### `CdSLNScrapData::IsPresentIn(CwPasteContext*) const`

- **符号原名**：`__ZNK14CdSLNScrapData11IsPresentInEP14CwPasteContext`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000001d1b8	stp	x20, x19, [sp, #-0x20]!
000000000001d1bc	stp	x29, x30, [sp, #0x10]
000000000001d1c0	add	x29, sp, #0x10
000000000001d1c4	mov	x19, x1
000000000001d1c8	ldr	x8, [x0]
000000000001d1cc	ldr	x8, [x8, #0x60]
000000000001d1d0	blr	x8
000000000001d1d4	mov	x1, x0
000000000001d1d8	ldr	x8, [x19]
000000000001d1dc	ldr	x2, [x8, #0x18]
000000000001d1e0	mov	x0, x19
000000000001d1e4	ldp	x29, x30, [sp, #0x10]
000000000001d1e8	ldp	x20, x19, [sp], #0x20
000000000001d1ec	br	x2
```

### `CdSLNScrapData::HasData() const`

- **符号原名**：`__ZNK14CdSLNScrapData7HasDataEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
000000000001e404	ldrsb	w8, [x0, #0x3f]
000000000001e408	tbnz	w8, #0x1f, 0x1e414
000000000001e40c	and	x8, x8, #0xff
000000000001e410	b	0x1e418
000000000001e414	ldr	x8, [x0, #0x30]
000000000001e418	cmp	x8, #0x0
000000000001e41c	cset	w0, ne
000000000001e420	ret
```

### `CdSLNScrapData::~CdSLNScrapData()`

- **符号原名**：`__ZN14CdSLNScrapDataD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000001e3f0	stp	x29, x30, [sp, #-0x10]!
000000000001e3f4	mov	x29, sp
000000000001e3f8	bl	__ZN14CdSLNScrapDataD2Ev
000000000001e3fc	ldp	x29, x30, [sp], #0x10
000000000001e400	b	0x5759a4 ; symbol stub for: __ZdlPv
```

