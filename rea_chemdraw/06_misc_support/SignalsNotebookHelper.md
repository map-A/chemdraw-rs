# 类反汇编规范：`SignalsNotebookHelper`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SignalsNotebookHelper::OpenWebDAVDocumentAtURL(URL const&) const` | 77 | Complex |
| `SignalsNotebookHelper::FindOpenWebDAVDocumentByURL(URL const&) const` | 83 | Complex |
| `SignalsNotebookHelper::SaveDocumentToWebDAVURL(DocumentMac&, URL const&)` | 71 | Complex |
| `SignalsNotebookHelper::WebDAVURLsPointToTheSameDocument(URL const&, URL const&) const` | 71 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SignalsNotebookHelper::FindOpenWebDAVDocumentByURL(URL const&) const`

- **符号原名**：`__ZNK21SignalsNotebookHelper27FindOpenWebDAVDocumentByURLERK3URL`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：83 行

```asm
00000000004d0a60	sub	sp, sp, #0x80
00000000004d0a64	stp	x24, x23, [sp, #0x40]
00000000004d0a68	stp	x22, x21, [sp, #0x50]
00000000004d0a6c	stp	x20, x19, [sp, #0x60]
00000000004d0a70	stp	x29, x30, [sp, #0x70]
00000000004d0a74	add	x29, sp, #0x70
00000000004d0a78	mov	x19, x1
00000000004d0a7c	bl	__ZN18DocumentController19GetSharedControllerEv
00000000004d0a80	add	x20, sp, #0x28
00000000004d0a84	add	x8, sp, #0x28
00000000004d0a88	bl	__ZNK18DocumentController12GetDocumentsEv
00000000004d0a8c	ldr	x24, [sp, #0x28]
00000000004d0a90	add	x23, x20, #0x8
00000000004d0a94	cmp	x24, x23
00000000004d0a98	b.eq	0x4d0b44
00000000004d0a9c	add	x8, sp, #0x8
00000000004d0aa0	add	x20, x8, #0x8
00000000004d0aa4	ldr	x21, [x24, #0x20]
00000000004d0aa8	mov	x0, x21
00000000004d0aac	bl	__ZNK12DocumentBase7GetFileEv
00000000004d0ab0	cbz	x0, 0x4d0b0c
00000000004d0ab4	mov	x0, x21
00000000004d0ab8	bl	__ZNK12DocumentBase7GetFileEv
00000000004d0abc	bl	__ZNK13FileInterface16IsWebDAVLocationEv
00000000004d0ac0	tbz	w0, #0x0, 0x4d0b0c
00000000004d0ac4	mov	x0, x21
00000000004d0ac8	bl	__ZNK12DocumentBase7GetFileEv
00000000004d0acc	add	x8, sp, #0x8
00000000004d0ad0	bl	__ZNK13FileInterface15GetWebDAVClientEv
00000000004d0ad4	ldr	x0, [sp, #0x8]
00000000004d0ad8	ldr	x8, [x0]
00000000004d0adc	ldr	x9, [x8, #0x10]
00000000004d0ae0	add	x8, sp, #0x18
00000000004d0ae4	blr	x9
00000000004d0ae8	mov	x0, x20
00000000004d0aec	bl	__ZN5boost6detail12shared_countD2Ev
00000000004d0af0	add	x1, sp, #0x18
00000000004d0af4	mov	x2, x19
00000000004d0af8	bl	__ZNK21SignalsNotebookHelper32WebDAVURLsPointToTheSameDocumentERK3URLS2_
00000000004d0afc	mov	x22, x0
00000000004d0b00	add	x0, sp, #0x18
00000000004d0b04	bl	0x57481c ; symbol stub for: __ZN7URLBaseD2Ev
00000000004d0b08	tbnz	w22, #0x0, 0x4d0b48
00000000004d0b0c	ldr	x9, [x24, #0x8]
00000000004d0b10	cbz	x9, 0x4d0b24
00000000004d0b14	mov	x8, x9
00000000004d0b18	ldr	x9, [x9]
00000000004d0b1c	cbnz	x9, 0x4d0b14
00000000004d0b20	b	0x4d0b38
00000000004d0b24	ldr	x8, [x24, #0x10]
00000000004d0b28	ldr	x9, [x8]
00000000004d0b2c	cmp	x9, x24
00000000004d0b30	mov	x24, x8
00000000004d0b34	b.ne	0x4d0b24
00000000004d0b38	mov	x24, x8
00000000004d0b3c	cmp	x8, x23
00000000004d0b40	b.ne	0x4d0aa4
00000000004d0b44	mov	x21, #0x0
00000000004d0b48	ldr	x1, [sp, #0x30]
00000000004d0b4c	add	x0, sp, #0x28
00000000004d0b50	bl	__ZNSt3__16__treeIP11DocumentMacNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d0b54	mov	x0, x21
00000000004d0b58	ldp	x29, x30, [sp, #0x70]
00000000004d0b5c	ldp	x20, x19, [sp, #0x60]
00000000004d0b60	ldp	x22, x21, [sp, #0x50]
00000000004d0b64	ldp	x24, x23, [sp, #0x40]
00000000004d0b68	add	sp, sp, #0x80
00000000004d0b6c	ret
00000000004d0b70	mov	x19, x0
00000000004d0b74	add	x0, sp, #0x18
00000000004d0b78	bl	0x57481c ; symbol stub for: __ZN7URLBaseD2Ev
00000000004d0b7c	b	0x4d0b98
00000000004d0b80	mov	x19, x0
00000000004d0b84	mov	x0, x20
00000000004d0b88	bl	__ZN5boost6detail12shared_countD2Ev
00000000004d0b8c	b	0x4d0b98
00000000004d0b90	b	0x4d0b94
00000000004d0b94	mov	x19, x0
00000000004d0b98	ldr	x1, [sp, #0x30]
00000000004d0b9c	add	x0, sp, #0x28
00000000004d0ba0	bl	__ZNSt3__16__treeIP11DocumentMacNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d0ba4	mov	x0, x19
00000000004d0ba8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SignalsNotebookHelper::OpenWebDAVDocumentAtURL(URL const&) const`

- **符号原名**：`__ZNK21SignalsNotebookHelper23OpenWebDAVDocumentAtURLERK3URL`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：77 行

```asm
00000000004d092c	sub	sp, sp, #0x110
00000000004d0930	stp	x28, x27, [sp, #0xe0]
00000000004d0934	stp	x20, x19, [sp, #0xf0]
00000000004d0938	stp	x29, x30, [sp, #0x100]
00000000004d093c	add	x29, sp, #0x100
00000000004d0940	mov	x20, x1
00000000004d0944	bl	__ZNK21SignalsNotebookHelper27FindOpenWebDAVDocumentByURLERK3URL
00000000004d0948	stur	x0, [x29, #-0x28]
00000000004d094c	cbz	x0, 0x4d0964
00000000004d0950	mov	x19, x0
00000000004d0954	ldr	x8, [x0]
00000000004d0958	ldr	x8, [x8, #0x30]
00000000004d095c	blr	x8
00000000004d0960	b	0x4d0a00
00000000004d0964	mov	x19, sp
00000000004d0968	mov	x8, sp
00000000004d096c	mov	x0, x20
00000000004d0970	bl	__ZN5boost11make_sharedI12WebDAVClientJRK3URLEEENS_6detail15sp_if_not_arrayIT_E4typeEDpOT0_
00000000004d0974	add	x8, sp, #0x10
00000000004d0978	add	x20, x8, #0x8
00000000004d097c	add	x19, x19, #0x8
00000000004d0980	ldp	x8, x9, [sp]
00000000004d0984	stp	x8, x9, [sp, #0x10]
00000000004d0988	stp	xzr, xzr, [sp]
00000000004d098c	add	x0, sp, #0x20
00000000004d0990	add	x1, sp, #0x10
00000000004d0994	bl	__ZN6CwFileC1ERKN5boost10shared_ptrI20WebDAVClientProtocolEE
00000000004d0998	mov	x0, x20
00000000004d099c	bl	__ZN5boost6detail12shared_countD2Ev
00000000004d09a0	mov	x0, x19
00000000004d09a4	bl	__ZN5boost6detail12shared_countD2Ev
00000000004d09a8	add	x19, sp, #0x20
00000000004d09ac	add	x0, sp, #0x20
00000000004d09b0	mov	w1, #0x784d
00000000004d09b4	movk	w1, #0x4364, lsl #16
00000000004d09b8	bl	__ZN13FileInterface11SetFileTypeE14FinderFileType
00000000004d09bc	sub	x0, x29, #0x28
00000000004d09c0	add	x1, sp, #0x20
00000000004d09c4	mov	w2, #0x0
00000000004d09c8	mov	w3, #0x784d
00000000004d09cc	movk	w3, #0x4364, lsl #16
00000000004d09d0	bl	__Z16App_OpenDocumentPP11DocumentMacP6CwFile11DocViewType14FinderFileType
00000000004d09d4	bl	__ZN14OSErrException10ThrowIfErrEs
00000000004d09d8	adrp	x8, 451 ; 0x693000
00000000004d09dc	add	x8, x8, #0x88
00000000004d09e0	add	x8, x8, #0x10
00000000004d09e4	str	x8, [sp, #0x20]
00000000004d09e8	add	x8, sp, #0x20
00000000004d09ec	add	x0, x8, #0x48
00000000004d09f0	bl	__ZN16MacFileReferenceD1Ev
00000000004d09f4	add	x0, sp, #0x20
00000000004d09f8	bl	__ZN13FileInterfaceD2Ev
00000000004d09fc	ldur	x19, [x29, #-0x28]
00000000004d0a00	mov	x0, x19
00000000004d0a04	ldp	x29, x30, [sp, #0x100]
00000000004d0a08	ldp	x20, x19, [sp, #0xf0]
00000000004d0a0c	ldp	x28, x27, [sp, #0xe0]
00000000004d0a10	add	sp, sp, #0x110
00000000004d0a14	ret
00000000004d0a18	mov	x8, x20
00000000004d0a1c	mov	x20, x0
00000000004d0a20	mov	x0, x8
00000000004d0a24	bl	__ZN5boost6detail12shared_countD2Ev
00000000004d0a28	mov	x0, x19
00000000004d0a2c	bl	__ZN5boost6detail12shared_countD2Ev
00000000004d0a30	b	0x4d0a58
00000000004d0a34	mov	x20, x0
00000000004d0a38	adrp	x8, 451 ; 0x693000
00000000004d0a3c	add	x8, x8, #0x88
00000000004d0a40	add	x8, x8, #0x10
00000000004d0a44	str	x8, [sp, #0x20]
00000000004d0a48	add	x0, x19, #0x48
00000000004d0a4c	bl	__ZN16MacFileReferenceD1Ev
00000000004d0a50	add	x0, sp, #0x20
00000000004d0a54	bl	__ZN13FileInterfaceD2Ev
00000000004d0a58	mov	x0, x20
00000000004d0a5c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SignalsNotebookHelper::SaveDocumentToWebDAVURL(DocumentMac&, URL const&)`

- **符号原名**：`__ZN21SignalsNotebookHelper23SaveDocumentToWebDAVURLER11DocumentMacRK3URL`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：71 行

```asm
00000000004d0c5c	sub	sp, sp, #0x110
00000000004d0c60	stp	x22, x21, [sp, #0xe0]
00000000004d0c64	stp	x20, x19, [sp, #0xf0]
00000000004d0c68	stp	x29, x30, [sp, #0x100]
00000000004d0c6c	add	x29, sp, #0x100
00000000004d0c70	mov	x0, x2
00000000004d0c74	mov	x19, x1
00000000004d0c78	add	x20, sp, #0x8
00000000004d0c7c	add	x8, sp, #0x8
00000000004d0c80	bl	__ZN5boost11make_sharedI12WebDAVClientJRK3URLEEENS_6detail15sp_if_not_arrayIT_E4typeEDpOT0_
00000000004d0c84	add	x8, sp, #0x18
00000000004d0c88	add	x21, x8, #0x8
00000000004d0c8c	add	x20, x20, #0x8
00000000004d0c90	ldp	x8, x9, [sp, #0x8]
00000000004d0c94	stp	x8, x9, [sp, #0x18]
00000000004d0c98	stp	xzr, xzr, [sp, #0x8]
00000000004d0c9c	add	x0, sp, #0x28
00000000004d0ca0	add	x1, sp, #0x18
00000000004d0ca4	bl	__ZN6CwFileC1ERKN5boost10shared_ptrI20WebDAVClientProtocolEE
00000000004d0ca8	mov	x0, x21
00000000004d0cac	bl	__ZN5boost6detail12shared_countD2Ev
00000000004d0cb0	mov	x0, x20
00000000004d0cb4	bl	__ZN5boost6detail12shared_countD2Ev
00000000004d0cb8	add	x20, sp, #0x28
00000000004d0cbc	add	x0, sp, #0x28
00000000004d0cc0	mov	w1, #0x784d
00000000004d0cc4	movk	w1, #0x4364, lsl #16
00000000004d0cc8	bl	__ZN13FileInterface11SetFileTypeE14FinderFileType
00000000004d0ccc	ldr	x8, [x19]
00000000004d0cd0	ldr	x8, [x8, #0x20]
00000000004d0cd4	add	x1, sp, #0x28
00000000004d0cd8	mov	x0, x19
00000000004d0cdc	blr	x8
00000000004d0ce0	mov	w8, #0x784d
00000000004d0ce4	movk	w8, #0x4364, lsl #16
00000000004d0ce8	str	w8, [x19, #0x48]
00000000004d0cec	ldr	x8, [x19]
00000000004d0cf0	ldr	x8, [x8, #0x28]
00000000004d0cf4	mov	x0, x19
00000000004d0cf8	blr	x8
00000000004d0cfc	adrp	x8, 451 ; 0x693000
00000000004d0d00	add	x8, x8, #0x88
00000000004d0d04	add	x8, x8, #0x10
00000000004d0d08	str	x8, [sp, #0x28]
00000000004d0d0c	add	x8, sp, #0x28
00000000004d0d10	add	x0, x8, #0x48
00000000004d0d14	bl	__ZN16MacFileReferenceD1Ev
00000000004d0d18	add	x0, sp, #0x28
00000000004d0d1c	bl	__ZN13FileInterfaceD2Ev
00000000004d0d20	ldp	x29, x30, [sp, #0x100]
00000000004d0d24	ldp	x20, x19, [sp, #0xf0]
00000000004d0d28	ldp	x22, x21, [sp, #0xe0]
00000000004d0d2c	add	sp, sp, #0x110
00000000004d0d30	ret
00000000004d0d34	mov	x19, x0
00000000004d0d38	mov	x0, x21
00000000004d0d3c	bl	__ZN5boost6detail12shared_countD2Ev
00000000004d0d40	mov	x0, x20
00000000004d0d44	bl	__ZN5boost6detail12shared_countD2Ev
00000000004d0d48	b	0x4d0d70
00000000004d0d4c	mov	x19, x0
00000000004d0d50	adrp	x8, 451 ; 0x693000
00000000004d0d54	add	x8, x8, #0x88
00000000004d0d58	add	x8, x8, #0x10
00000000004d0d5c	str	x8, [sp, #0x28]
00000000004d0d60	add	x0, x20, #0x48
00000000004d0d64	bl	__ZN16MacFileReferenceD1Ev
00000000004d0d68	add	x0, sp, #0x28
00000000004d0d6c	bl	__ZN13FileInterfaceD2Ev
00000000004d0d70	mov	x0, x19
00000000004d0d74	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SignalsNotebookHelper::WebDAVURLsPointToTheSameDocument(URL const&, URL const&) const`

- **符号原名**：`__ZNK21SignalsNotebookHelper32WebDAVURLsPointToTheSameDocumentERK3URLS2_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：71 行

```asm
00000000004d0d78	sub	sp, sp, #0x60
00000000004d0d7c	stp	x22, x21, [sp, #0x30]
00000000004d0d80	stp	x20, x19, [sp, #0x40]
00000000004d0d84	stp	x29, x30, [sp, #0x50]
00000000004d0d88	add	x29, sp, #0x50
00000000004d0d8c	mov	x19, x2
00000000004d0d90	mov	x0, x1
00000000004d0d94	add	x8, sp, #0x18
00000000004d0d98	bl	__ZN12_GLOBAL__N_124GetDAVURLStringToCompareERK3URL
00000000004d0d9c	mov	x8, sp
00000000004d0da0	mov	x0, x19
00000000004d0da4	bl	__ZN12_GLOBAL__N_124GetDAVURLStringToCompareERK3URL
00000000004d0da8	ldrb	w8, [sp, #0x2f]
00000000004d0dac	sxtb	w20, w8
00000000004d0db0	ldr	x9, [sp, #0x20]
00000000004d0db4	cmp	w20, #0x0
00000000004d0db8	csel	x2, x9, x8, lt
00000000004d0dbc	ldrb	w9, [sp, #0x17]
00000000004d0dc0	sxtb	w21, w9
00000000004d0dc4	ldr	x10, [sp, #0x8]
00000000004d0dc8	cmp	w21, #0x0
00000000004d0dcc	csel	x9, x10, x9, lt
00000000004d0dd0	cmp	x2, x9
00000000004d0dd4	b.ne	0x4d0e18
00000000004d0dd8	ldr	x9, [sp]
00000000004d0ddc	cmp	w21, #0x0
00000000004d0de0	mov	x10, sp
00000000004d0de4	csel	x1, x9, x10, lt
00000000004d0de8	tbnz	w20, #0x1f, 0x4d0e24
00000000004d0dec	cbz	x2, 0x4d0e54
00000000004d0df0	sub	x8, x8, #0x1
00000000004d0df4	add	x9, sp, #0x18
00000000004d0df8	ldrb	w10, [x9], #0x1
00000000004d0dfc	ldrb	w11, [x1], #0x1
00000000004d0e00	cmp	w10, w11
00000000004d0e04	cset	w19, eq
00000000004d0e08	ccmp	x8, #0x0, #0x4, eq
00000000004d0e0c	sub	x8, x8, #0x1
00000000004d0e10	b.ne	0x4d0df8
00000000004d0e14	b	0x4d0e34
00000000004d0e18	mov	w19, #0x0
00000000004d0e1c	tbz	w21, #0x1f, 0x4d0e38
00000000004d0e20	b	0x4d0e5c
00000000004d0e24	ldr	x0, [sp, #0x18]
00000000004d0e28	bl	0x575e84 ; symbol stub for: _memcmp
00000000004d0e2c	cmp	w0, #0x0
00000000004d0e30	cset	w19, eq
00000000004d0e34	tbnz	w21, #0x1f, 0x4d0e5c
00000000004d0e38	tbnz	w20, #0x7, 0x4d0e6c
00000000004d0e3c	mov	x0, x19
00000000004d0e40	ldp	x29, x30, [sp, #0x50]
00000000004d0e44	ldp	x20, x19, [sp, #0x40]
00000000004d0e48	ldp	x22, x21, [sp, #0x30]
00000000004d0e4c	add	sp, sp, #0x60
00000000004d0e50	ret
00000000004d0e54	mov	w19, #0x1
00000000004d0e58	tbz	w21, #0x1f, 0x4d0e38
00000000004d0e5c	ldr	x0, [sp]
00000000004d0e60	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d0e64	ldrb	w20, [sp, #0x2f]
00000000004d0e68	tbz	w20, #0x7, 0x4d0e3c
00000000004d0e6c	ldr	x0, [sp, #0x18]
00000000004d0e70	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d0e74	b	0x4d0e3c
00000000004d0e78	mov	x19, x0
00000000004d0e7c	ldrsb	w8, [sp, #0x2f]
00000000004d0e80	tbz	w8, #0x1f, 0x4d0e8c
00000000004d0e84	ldr	x0, [sp, #0x18]
00000000004d0e88	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d0e8c	mov	x0, x19
00000000004d0e90	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

