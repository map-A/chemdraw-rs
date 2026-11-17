# 类反汇编规范：`AttachmentDialogPresenter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AttachmentDialogPresenter::Reset()` | 5 | Medium |
| `AttachmentDialogPresenter::GetDialogClassName() const` | 4 | Trivial/Inline |
| `AttachmentDialogPresenter::GetNumConnections() const` | 61 | Complex |
| `AttachmentDialogPresenter::GetNumberOfAttachmentPoints(CDAtom const&)` | 30 | Medium |
| `AttachmentDialogPresenter::GetDialogMessage() const` | 161 | Complex |
| `AttachmentDialogPresenter::UpdateTempDocumentOnClose(DocumentMac&)` | 76 | Complex |
| `AttachmentDialogPresenter::GetAttachmentAtomAtPoint(DocumentMac const&, cs::PointTemplate3D<double> const&)` | 27 | Medium |
| `AttachmentDialogPresenter::~AttachmentDialogPresenter()` | 1 | Trivial/Inline |
| `AttachmentDialogPresenter::~AttachmentDialogPresenter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AttachmentDialogPresenter::GetDialogMessage() const`

- **符号原名**：`__ZNK25AttachmentDialogPresenter16GetDialogMessageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：161 行

```asm
0000000000272b44	sub	sp, sp, #0x90
0000000000272b48	stp	x22, x21, [sp, #0x60]
0000000000272b4c	stp	x20, x19, [sp, #0x70]
0000000000272b50	stp	x29, x30, [sp, #0x80]
0000000000272b54	add	x29, sp, #0x80
0000000000272b58	mov	x19, x8
0000000000272b5c	ldr	x8, [x0, #0x20]
0000000000272b60	cbz	x8, 0x272c4c
0000000000272b64	ldr	x20, [x8, #0xf8]
0000000000272b68	cbz	x20, 0x272cb0
0000000000272b6c	ldr	x8, [x0]
0000000000272b70	ldr	x9, [x8, #0x38]
0000000000272b74	add	x8, sp, #0x8
0000000000272b78	blr	x9
0000000000272b7c	adrp	x1, 931 ; 0x615000
0000000000272b80	add	x1, x1, #0x8ff ; literal pool for: "["
0000000000272b84	add	x0, sp, #0x8
0000000000272b88	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000272b8c	ldr	q0, [x0]
0000000000272b90	ldr	x8, [x0, #0x10]
0000000000272b94	str	x8, [sp, #0x30]
0000000000272b98	str	q0, [sp, #0x20]
0000000000272b9c	stp	xzr, xzr, [x0, #0x8]
0000000000272ba0	str	xzr, [x0]
0000000000272ba4	ldr	x8, [x20, #0xf0]!
0000000000272ba8	ldrb	w9, [x20, #0x17]
0000000000272bac	sxtb	w10, w9
0000000000272bb0	ldr	x11, [x20, #0x8]
0000000000272bb4	cmp	w10, #0x0
0000000000272bb8	csel	x1, x8, x20, lt
0000000000272bbc	csel	x2, x11, x9, lt
0000000000272bc0	add	x0, sp, #0x20
0000000000272bc4	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000272bc8	ldr	q0, [x0]
0000000000272bcc	ldr	x8, [x0, #0x10]
0000000000272bd0	str	x8, [sp, #0x50]
0000000000272bd4	str	q0, [sp, #0x40]
0000000000272bd8	stp	xzr, xzr, [x0, #0x8]
0000000000272bdc	str	xzr, [x0]
0000000000272be0	adrp	x1, 931 ; 0x615000
0000000000272be4	add	x1, x1, #0x901 ; literal pool for: "]"
0000000000272be8	add	x0, sp, #0x40
0000000000272bec	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000272bf0	ldr	q0, [x0]
0000000000272bf4	str	q0, [x19]
0000000000272bf8	ldr	x8, [x0, #0x10]
0000000000272bfc	str	x8, [x19, #0x10]
0000000000272c00	stp	xzr, xzr, [x0, #0x8]
0000000000272c04	str	xzr, [x0]
0000000000272c08	ldrsb	w8, [sp, #0x57]
0000000000272c0c	tbz	w8, #0x1f, 0x272c18
0000000000272c10	ldr	x0, [sp, #0x40]
0000000000272c14	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000272c18	ldrsb	w8, [sp, #0x37]
0000000000272c1c	tbz	w8, #0x1f, 0x272c28
0000000000272c20	ldr	x0, [sp, #0x20]
0000000000272c24	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000272c28	ldrsb	w8, [sp, #0x1f]
0000000000272c2c	tbz	w8, #0x1f, 0x272c38
0000000000272c30	ldr	x0, [sp, #0x8]
0000000000272c34	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000272c38	ldp	x29, x30, [sp, #0x80]
0000000000272c3c	ldp	x20, x19, [sp, #0x70]
0000000000272c40	ldp	x22, x21, [sp, #0x60]
0000000000272c44	add	sp, sp, #0x90
0000000000272c48	ret
0000000000272c4c	mov	w0, #0x20
0000000000272c50	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000272c54	mov	x20, x0
0000000000272c58	adrp	x1, 938 ; 0x61c000
0000000000272c5c	add	x1, x1, #0xf9 ; literal pool for: "rootAtom"
0000000000272c60	add	x0, sp, #0x40
0000000000272c64	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000272c68	adrp	x1, 950 ; 0x628000
0000000000272c6c	add	x1, x1, #0x69 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/AttachmentDialogPresenter.cpp"
0000000000272c70	add	x0, sp, #0x20
0000000000272c74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000272c78	mov	w21, #0x1
0000000000272c7c	add	x1, sp, #0x40
0000000000272c80	add	x2, sp, #0x20
0000000000272c84	mov	x0, x20
0000000000272c88	mov	w3, #0x36
0000000000272c8c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000272c90	mov	w21, #0x0
0000000000272c94	adrp	x1, 1032 ; 0x67a000
0000000000272c98	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000272c9c	adrp	x2, 1031 ; 0x679000
0000000000272ca0	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000272ca4	mov	x0, x20
0000000000272ca8	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000272cac	b	0x272d10
0000000000272cb0	mov	w0, #0x20
0000000000272cb4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000272cb8	mov	x20, x0
0000000000272cbc	adrp	x1, 950 ; 0x628000
0000000000272cc0	add	x1, x1, #0xe5 ; literal pool for: "targetLabel"
0000000000272cc4	add	x0, sp, #0x40
0000000000272cc8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000272ccc	adrp	x1, 950 ; 0x628000
0000000000272cd0	add	x1, x1, #0x69 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/AttachmentDialogPresenter.cpp"
0000000000272cd4	add	x0, sp, #0x20
0000000000272cd8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000272cdc	mov	w21, #0x1
0000000000272ce0	add	x1, sp, #0x40
0000000000272ce4	add	x2, sp, #0x20
0000000000272ce8	mov	x0, x20
0000000000272cec	mov	w3, #0x3a
0000000000272cf0	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000272cf4	mov	w21, #0x0
0000000000272cf8	adrp	x1, 1032 ; 0x67a000
0000000000272cfc	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000272d00	adrp	x2, 1031 ; 0x679000
0000000000272d04	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000272d08	mov	x0, x20
0000000000272d0c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000272d10	brk	#0x1
0000000000272d14	b	0x272d1c
0000000000272d18	b	0x272d50
0000000000272d1c	mov	x19, x0
0000000000272d20	ldrsb	w8, [sp, #0x37]
0000000000272d24	tbz	w8, #0x1f, 0x272d30
0000000000272d28	ldr	x0, [sp, #0x20]
0000000000272d2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000272d30	ldrsb	w8, [sp, #0x57]
0000000000272d34	tbz	w8, #0x1f, 0x272d48
0000000000272d38	ldr	x0, [sp, #0x40]
0000000000272d3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000272d40	tbnz	w21, #0x0, 0x272d70
0000000000272d44	b	0x272dc0
0000000000272d48	cbnz	w21, 0x272d70
0000000000272d4c	b	0x272dc0
0000000000272d50	mov	x19, x0
0000000000272d54	ldrsb	w8, [sp, #0x57]
0000000000272d58	tbz	w8, #0x1f, 0x272d70
0000000000272d5c	ldr	x0, [sp, #0x40]
0000000000272d60	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000272d64	b	0x272d70
0000000000272d68	b	0x272d6c
0000000000272d6c	mov	x19, x0
0000000000272d70	mov	x0, x20
0000000000272d74	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000272d78	b	0x272dc0
0000000000272d7c	mov	x19, x0
0000000000272d80	ldrsb	w8, [sp, #0x57]
0000000000272d84	tbz	w8, #0x1f, 0x272d98
0000000000272d88	ldr	x0, [sp, #0x40]
0000000000272d8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000272d90	b	0x272d98
0000000000272d94	mov	x19, x0
0000000000272d98	ldrsb	w8, [sp, #0x37]
0000000000272d9c	tbz	w8, #0x1f, 0x272db0
0000000000272da0	ldr	x0, [sp, #0x20]
0000000000272da4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000272da8	b	0x272db0
0000000000272dac	mov	x19, x0
0000000000272db0	ldrsb	w8, [sp, #0x1f]
0000000000272db4	tbz	w8, #0x1f, 0x272dc0
0000000000272db8	ldr	x0, [sp, #0x8]
0000000000272dbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000272dc0	mov	x0, x19
0000000000272dc4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AttachmentDialogPresenter::UpdateTempDocumentOnClose(DocumentMac&)`

- **符号原名**：`__ZN25AttachmentDialogPresenter25UpdateTempDocumentOnCloseER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
0000000000272dc8	sub	sp, sp, #0x60
0000000000272dcc	stp	x22, x21, [sp, #0x30]
0000000000272dd0	stp	x20, x19, [sp, #0x40]
0000000000272dd4	stp	x29, x30, [sp, #0x50]
0000000000272dd8	add	x29, sp, #0x50
0000000000272ddc	ldr	x8, [x0, #0x20]
0000000000272de0	cbz	x8, 0x272e34
0000000000272de4	mov	x20, x0
0000000000272de8	ldrb	w8, [x0, #0x48]
0000000000272dec	cbz	w8, 0x272e20
0000000000272df0	mov	x19, x1
0000000000272df4	mov	x0, x1
0000000000272df8	bl	__ZN12DocumentBase11GetMainPageEv
0000000000272dfc	ldr	x1, [x20, #0x20]
0000000000272e00	bl	__ZN4Page17UpdateLabelParserER6CDAtom
0000000000272e04	mov	x0, x19
0000000000272e08	bl	__ZN12DocumentBase11GetMainPageEv
0000000000272e0c	ldp	x29, x30, [sp, #0x50]
0000000000272e10	ldp	x20, x19, [sp, #0x40]
0000000000272e14	ldp	x22, x21, [sp, #0x30]
0000000000272e18	add	sp, sp, #0x60
0000000000272e1c	b	__ZN4Page14KillAllObjectsEv
0000000000272e20	ldp	x29, x30, [sp, #0x50]
0000000000272e24	ldp	x20, x19, [sp, #0x40]
0000000000272e28	ldp	x22, x21, [sp, #0x30]
0000000000272e2c	add	sp, sp, #0x60
0000000000272e30	ret
0000000000272e34	mov	w0, #0x20
0000000000272e38	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000272e3c	mov	x19, x0
0000000000272e40	adrp	x1, 938 ; 0x61c000
0000000000272e44	add	x1, x1, #0xf9 ; literal pool for: "rootAtom"
0000000000272e48	add	x0, sp, #0x18
0000000000272e4c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000272e50	adrp	x1, 950 ; 0x628000
0000000000272e54	add	x1, x1, #0x69 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/AttachmentDialogPresenter.cpp"
0000000000272e58	mov	x0, sp
0000000000272e5c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000272e60	mov	w21, #0x1
0000000000272e64	add	x1, sp, #0x18
0000000000272e68	mov	x2, sp
0000000000272e6c	mov	x0, x19
0000000000272e70	mov	w3, #0x46
0000000000272e74	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000272e78	mov	w21, #0x0
0000000000272e7c	adrp	x1, 1032 ; 0x67a000
0000000000272e80	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000272e84	adrp	x2, 1031 ; 0x679000
0000000000272e88	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000272e8c	mov	x0, x19
0000000000272e90	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000272e94	brk	#0x1
0000000000272e98	mov	x20, x0
0000000000272e9c	ldrsb	w8, [sp, #0x17]
0000000000272ea0	tbz	w8, #0x1f, 0x272eac
0000000000272ea4	ldr	x0, [sp]
0000000000272ea8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000272eac	ldrsb	w8, [sp, #0x2f]
0000000000272eb0	tbz	w8, #0x1f, 0x272ec4
0000000000272eb4	ldr	x0, [sp, #0x18]
0000000000272eb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000272ebc	tbnz	w21, #0x0, 0x272ee8
0000000000272ec0	b	0x272ef0
0000000000272ec4	cbnz	w21, 0x272ee8
0000000000272ec8	b	0x272ef0
0000000000272ecc	mov	x20, x0
0000000000272ed0	ldrsb	w8, [sp, #0x2f]
0000000000272ed4	tbz	w8, #0x1f, 0x272ee8
0000000000272ed8	ldr	x0, [sp, #0x18]
0000000000272edc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000272ee0	b	0x272ee8
0000000000272ee4	mov	x20, x0
0000000000272ee8	mov	x0, x19
0000000000272eec	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000272ef0	mov	x0, x20
0000000000272ef4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AttachmentDialogPresenter::GetNumConnections() const`

- **符号原名**：`__ZNK25AttachmentDialogPresenter17GetNumConnectionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
00000000002729d8	sub	sp, sp, #0x60
00000000002729dc	stp	x22, x21, [sp, #0x30]
00000000002729e0	stp	x20, x19, [sp, #0x40]
00000000002729e4	stp	x29, x30, [sp, #0x50]
00000000002729e8	add	x29, sp, #0x50
00000000002729ec	ldr	x0, [x0, #0x20]
00000000002729f0	cbz	x0, 0x272a08
00000000002729f4	ldp	x29, x30, [sp, #0x50]
00000000002729f8	ldp	x20, x19, [sp, #0x40]
00000000002729fc	ldp	x22, x21, [sp, #0x30]
0000000000272a00	add	sp, sp, #0x60
0000000000272a04	b	__ZN25AttachmentDialogPresenter27GetNumberOfAttachmentPointsERK6CDAtom
0000000000272a08	mov	w0, #0x20
0000000000272a0c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000272a10	mov	x19, x0
0000000000272a14	adrp	x1, 938 ; 0x61c000
0000000000272a18	add	x1, x1, #0xf9 ; literal pool for: "rootAtom"
0000000000272a1c	add	x0, sp, #0x18
0000000000272a20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000272a24	adrp	x1, 950 ; 0x628000
0000000000272a28	add	x1, x1, #0x69 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/AttachmentDialogPresenter.cpp"
0000000000272a2c	mov	x0, sp
0000000000272a30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000272a34	mov	w21, #0x1
0000000000272a38	add	x1, sp, #0x18
0000000000272a3c	mov	x2, sp
0000000000272a40	mov	x0, x19
0000000000272a44	mov	w3, #0x2a
0000000000272a48	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000272a4c	mov	w21, #0x0
0000000000272a50	adrp	x1, 1032 ; 0x67a000
0000000000272a54	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000272a58	adrp	x2, 1031 ; 0x679000
0000000000272a5c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000272a60	mov	x0, x19
0000000000272a64	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000272a68	brk	#0x1
0000000000272a6c	mov	x20, x0
0000000000272a70	ldrsb	w8, [sp, #0x17]
0000000000272a74	tbz	w8, #0x1f, 0x272a80
0000000000272a78	ldr	x0, [sp]
0000000000272a7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000272a80	ldrsb	w8, [sp, #0x2f]
0000000000272a84	tbz	w8, #0x1f, 0x272a98
0000000000272a88	ldr	x0, [sp, #0x18]
0000000000272a8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000272a90	tbnz	w21, #0x0, 0x272abc
0000000000272a94	b	0x272ac4
0000000000272a98	cbnz	w21, 0x272abc
0000000000272a9c	b	0x272ac4
0000000000272aa0	mov	x20, x0
0000000000272aa4	ldrsb	w8, [sp, #0x2f]
0000000000272aa8	tbz	w8, #0x1f, 0x272abc
0000000000272aac	ldr	x0, [sp, #0x18]
0000000000272ab0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000272ab4	b	0x272abc
0000000000272ab8	mov	x20, x0
0000000000272abc	mov	x0, x19
0000000000272ac0	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000272ac4	mov	x0, x20
0000000000272ac8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AttachmentDialogPresenter::GetNumberOfAttachmentPoints(CDAtom const&)`

- **符号原名**：`__ZN25AttachmentDialogPresenter27GetNumberOfAttachmentPointsERK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
0000000000272acc	stp	x20, x19, [sp, #-0x20]!
0000000000272ad0	stp	x29, x30, [sp, #0x10]
0000000000272ad4	add	x29, sp, #0x10
0000000000272ad8	ldrb	w8, [x0, #0x38]
0000000000272adc	cbnz	w8, 0x272b34
0000000000272ae0	mov	x19, x0
0000000000272ae4	bl	__ZNK6CDAtom9IsLabeledEv
0000000000272ae8	cbz	w0, 0x272b34
0000000000272aec	ldr	x8, [x19, #0xf8]
0000000000272af0	ldr	x19, [x8, #0x1b0]
0000000000272af4	cbz	x19, 0x272b34
0000000000272af8	ldrb	w8, [x19, #0x38]
0000000000272afc	cbnz	w8, 0x272b10
0000000000272b00	ldr	x8, [x19]
0000000000272b04	ldr	x8, [x8, #0x10]
0000000000272b08	mov	x0, x19
0000000000272b0c	blr	x8
0000000000272b10	ldp	x8, x9, [x19, #0x8]
0000000000272b14	cmp	x8, x9
0000000000272b18	b.eq	0x272b34
0000000000272b1c	ldr	x8, [x19]
0000000000272b20	ldr	x1, [x8, #0x80]
0000000000272b24	mov	x0, x19
0000000000272b28	ldp	x29, x30, [sp, #0x10]
0000000000272b2c	ldp	x20, x19, [sp], #0x20
0000000000272b30	br	x1
0000000000272b34	mov	w0, #0x0
0000000000272b38	ldp	x29, x30, [sp, #0x10]
0000000000272b3c	ldp	x20, x19, [sp], #0x20
0000000000272b40	ret
```

### `AttachmentDialogPresenter::GetAttachmentAtomAtPoint(DocumentMac const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN25AttachmentDialogPresenter24GetAttachmentAtomAtPointERK11DocumentMacRKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
0000000000272ef8	stp	x20, x19, [sp, #-0x20]!
0000000000272efc	stp	x29, x30, [sp, #0x10]
0000000000272f00	add	x29, sp, #0x10
0000000000272f04	mov	x19, x1
0000000000272f08	bl	__ZNK12DocumentBase11GetMainPageEv
0000000000272f0c	mov	x1, x19
0000000000272f10	mov	x2, #0x0
0000000000272f14	bl	__ZNK4Page10FindObjectERKN2cs15PointTemplate3DIdEEPK8CDObject
0000000000272f18	cbz	x0, 0x272f58
0000000000272f1c	adrp	x1, 1057 ; 0x693000
0000000000272f20	add	x1, x1, #0x818
0000000000272f24	adrp	x2, 1059 ; 0x695000
0000000000272f28	add	x2, x2, #0xa68
0000000000272f2c	mov	x3, #0x0
0000000000272f30	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000272f34	cbz	x0, 0x272f58
0000000000272f38	ldr	w8, [x0, #0xf0]
0000000000272f3c	cmp	w8, #0x10
0000000000272f40	b.ne	0x272f54
0000000000272f44	ldr	w8, [x0, #0x138]
0000000000272f48	cmp	w8, #0x4
0000000000272f4c	ccmp	w8, #0x3, #0x4, ls
0000000000272f50	b.ne	0x272f58
0000000000272f54	mov	x0, #0x0
0000000000272f58	ldp	x29, x30, [sp, #0x10]
0000000000272f5c	ldp	x20, x19, [sp], #0x20
0000000000272f60	ret
```

### `AttachmentDialogPresenter::Reset()`

- **符号原名**：`__ZN25AttachmentDialogPresenter5ResetEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002729b4	strb	wzr, [x0, #0x48]
00000000002729b8	movi.2d	v0, #0000000000000000
00000000002729bc	stur	q0, [x0, #0x68]
00000000002729c0	stur	q0, [x0, #0x78]
00000000002729c4	ret
```

