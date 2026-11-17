# 类反汇编规范：`ChemDrawItemsFolder`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ChemDrawItemsFolder::ChemDrawItemsFolder(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&)` | 21 | Medium |
| `ChemDrawItemsFolder::ChemDrawItemsFolder(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&)` | 21 | Medium |
| `ChemDrawItemsFolder::~ChemDrawItemsFolder()` | 15 | Medium |
| `ChemDrawItemsFolder::~ChemDrawItemsFolder()` | 15 | Medium |
| `ChemDrawItemsFolder::~ChemDrawItemsFolder()` | 15 | Medium |
| `ChemDrawItemsFolder::GetFile(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>>)` | 99 | Complex |
| `ChemDrawItemsFolder::GetSubfolders()` | 90 | Complex |
| `ChemDrawItemsFolder::GetPossibleLocations()` | 75 | Complex |
| `ChemDrawItemsFolder::CreateSubfolder()` | 35 | Complex |
| `ChemDrawItemsFolder::CreateSubfolderInCDItems()` | 100 | Complex |
| `ChemDrawItemsFolder::CreateSubfolderInUserDocuments()` | 119 | Complex |
| `ChemDrawItemsFolder::GetSubfolderInUserDocuments()` | 44 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ChemDrawItemsFolder::CreateSubfolderInUserDocuments()`

- **符号原名**：`__ZN19ChemDrawItemsFolder30CreateSubfolderInUserDocumentsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：119 行

```asm
00000000001771d8	sub	sp, sp, #0x120
00000000001771dc	stp	x22, x21, [sp, #0xf0]
00000000001771e0	stp	x20, x19, [sp, #0x100]
00000000001771e4	stp	x29, x30, [sp, #0x110]
00000000001771e8	add	x29, sp, #0x110
00000000001771ec	mov	x20, x0
00000000001771f0	mov	x19, x8
00000000001771f4	stp	xzr, xzr, [x8]
00000000001771f8	sub	x8, x29, #0x40
00000000001771fc	bl	__ZN19ChemDrawItemsFolder27GetSubfolderInUserDocumentsEv
0000000000177200	ldur	x0, [x29, #-0x40]
0000000000177204	ldr	x8, [x0]
0000000000177208	ldr	x8, [x8, #0x70]
000000000017720c	blr	x8
0000000000177210	cbz	w0, 0x177238
0000000000177214	ldur	x0, [x29, #-0x40]
0000000000177218	ldr	x8, [x0]
000000000017721c	ldr	x8, [x8, #0x68]
0000000000177220	blr	x8
0000000000177224	cbz	w0, 0x177238
0000000000177228	sub	x1, x29, #0x40
000000000017722c	mov	x0, x19
0000000000177230	bl	__ZN5boost10shared_ptrI16MacFileReferenceEaSERKS2_
0000000000177234	b	0x177314
0000000000177238	ldur	x0, [x29, #-0x40]
000000000017723c	ldr	x8, [x0]
0000000000177240	ldr	x9, [x8, #0x90]
0000000000177244	sub	x8, x29, #0x30
0000000000177248	blr	x9
000000000017724c	sub	x21, x29, #0x30
0000000000177250	add	x0, sp, #0x18
0000000000177254	sub	x1, x29, #0x30
0000000000177258	bl	__ZN6CwFileC1ERKN5boost10shared_ptrI16MacFileReferenceEE
000000000017725c	add	x0, x21, #0x8
0000000000177260	bl	__ZN5boost6detail12shared_countD2Ev
0000000000177264	ldur	x0, [x29, #-0x40]
0000000000177268	ldr	x8, [x0]
000000000017726c	ldr	x9, [x8, #0x90]
0000000000177270	sub	x8, x29, #0x30
0000000000177274	blr	x9
0000000000177278	ldur	x0, [x29, #-0x30]
000000000017727c	ldr	x8, [x0]
0000000000177280	ldr	x8, [x8, #0x70]
0000000000177284	blr	x8
0000000000177288	cbz	w0, 0x1772e4
000000000017728c	add	x0, sp, #0x18
0000000000177290	bl	__ZNK13FileInterface19IsWritableDirectoryEv
0000000000177294	mov	x21, x0
0000000000177298	sub	x8, x29, #0x30
000000000017729c	add	x0, x8, #0x8
00000000001772a0	bl	__ZN5boost6detail12shared_countD2Ev
00000000001772a4	cbz	w21, 0x1772f0
00000000001772a8	add	x1, x20, #0x8
00000000001772ac	add	x20, sp, #0x8
00000000001772b0	add	x8, sp, #0x8
00000000001772b4	add	x0, sp, #0x18
00000000001772b8	bl	__ZNK6CwFile18CreateSubdirectoryERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE
00000000001772bc	sub	x8, x29, #0x30
00000000001772c0	add	x0, x8, #0x8
00000000001772c4	add	x20, x20, #0x8
00000000001772c8	ldp	x8, x9, [sp, #0x8]
00000000001772cc	stp	xzr, xzr, [sp, #0x8]
00000000001772d0	stp	xzr, xzr, [x29, #-0x30]
00000000001772d4	stp	x8, x9, [x19]
00000000001772d8	bl	__ZN5boost6detail12shared_countD2Ev
00000000001772dc	mov	x0, x20
00000000001772e0	b	0x1772ec
00000000001772e4	sub	x8, x29, #0x30
00000000001772e8	add	x0, x8, #0x8
00000000001772ec	bl	__ZN5boost6detail12shared_countD2Ev
00000000001772f0	adrp	x8, 1308 ; 0x693000
00000000001772f4	add	x8, x8, #0x88
00000000001772f8	add	x8, x8, #0x10
00000000001772fc	str	x8, [sp, #0x18]
0000000000177300	add	x8, sp, #0x18
0000000000177304	add	x0, x8, #0x48
0000000000177308	bl	__ZN16MacFileReferenceD1Ev
000000000017730c	add	x0, sp, #0x18
0000000000177310	bl	__ZN13FileInterfaceD2Ev
0000000000177314	sub	x8, x29, #0x40
0000000000177318	add	x0, x8, #0x8
000000000017731c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000177320	ldp	x29, x30, [sp, #0x110]
0000000000177324	ldp	x20, x19, [sp, #0x100]
0000000000177328	ldp	x22, x21, [sp, #0xf0]
000000000017732c	add	sp, sp, #0x120
0000000000177330	ret
0000000000177334	b	0x177338
0000000000177338	mov	x20, x0
000000000017733c	b	0x17736c
0000000000177340	mov	x20, x0
0000000000177344	add	x0, x21, #0x8
0000000000177348	bl	__ZN5boost6detail12shared_countD2Ev
000000000017734c	b	0x177398
0000000000177350	b	0x177394
0000000000177354	mov	x20, x0
0000000000177358	b	0x1773a4
000000000017735c	mov	x20, x0
0000000000177360	sub	x8, x29, #0x30
0000000000177364	add	x0, x8, #0x8
0000000000177368	bl	__ZN5boost6detail12shared_countD2Ev
000000000017736c	adrp	x8, 1308 ; 0x693000
0000000000177370	add	x8, x8, #0x88
0000000000177374	add	x8, x8, #0x10
0000000000177378	str	x8, [sp, #0x18]
000000000017737c	add	x8, sp, #0x18
0000000000177380	add	x0, x8, #0x48
0000000000177384	bl	__ZN16MacFileReferenceD1Ev
0000000000177388	add	x0, sp, #0x18
000000000017738c	bl	__ZN13FileInterfaceD2Ev
0000000000177390	b	0x177398
0000000000177394	mov	x20, x0
0000000000177398	sub	x8, x29, #0x40
000000000017739c	add	x0, x8, #0x8
00000000001773a0	bl	__ZN5boost6detail12shared_countD2Ev
00000000001773a4	add	x0, x19, #0x8
00000000001773a8	bl	__ZN5boost6detail12shared_countD2Ev
00000000001773ac	mov	x0, x20
00000000001773b0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemDrawItemsFolder::CreateSubfolderInCDItems()`

- **符号原名**：`__ZN19ChemDrawItemsFolder24CreateSubfolderInCDItemsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：100 行

```asm
0000000000177048	sub	sp, sp, #0x80
000000000017704c	stp	x24, x23, [sp, #0x40]
0000000000177050	stp	x22, x21, [sp, #0x50]
0000000000177054	stp	x20, x19, [sp, #0x60]
0000000000177058	stp	x29, x30, [sp, #0x70]
000000000017705c	add	x29, sp, #0x70
0000000000177060	mov	x22, x0
0000000000177064	mov	x19, x8
0000000000177068	stp	xzr, xzr, [x8]
000000000017706c	bl	__Z20GetCDItemsSearchPathv
0000000000177070	ldp	x21, x23, [x0]
0000000000177074	cmp	x21, x23
0000000000177078	b.eq	0x17717c
000000000017707c	add	x8, sp, #0x20
0000000000177080	add	x20, x8, #0x8
0000000000177084	ldr	x8, [x21]
0000000000177088	ldr	x9, [x8, #0x10]
000000000017708c	add	x8, sp, #0x20
0000000000177090	mov	x0, x21
0000000000177094	blr	x9
0000000000177098	ldr	x0, [sp, #0x20]
000000000017709c	ldr	x8, [x0]
00000000001770a0	ldr	x8, [x8, #0x70]
00000000001770a4	blr	x8
00000000001770a8	cbnz	w0, 0x1770c4
00000000001770ac	mov	x0, x20
00000000001770b0	bl	__ZN5boost6detail12shared_countD2Ev
00000000001770b4	add	x21, x21, #0xb8
00000000001770b8	cmp	x21, x23
00000000001770bc	b.ne	0x177084
00000000001770c0	b	0x17717c
00000000001770c4	ldr	x0, [sp, #0x20]
00000000001770c8	add	x22, x22, #0x8
00000000001770cc	ldr	x8, [x0]
00000000001770d0	ldr	x9, [x8, #0x88]
00000000001770d4	add	x8, sp, #0x10
00000000001770d8	mov	x1, x22
00000000001770dc	blr	x9
00000000001770e0	ldr	x0, [sp, #0x10]
00000000001770e4	ldr	x8, [x0]
00000000001770e8	ldr	x8, [x8, #0x70]
00000000001770ec	blr	x8
00000000001770f0	cbz	w0, 0x177118
00000000001770f4	ldr	x0, [sp, #0x10]
00000000001770f8	ldr	x8, [x0]
00000000001770fc	ldr	x8, [x8, #0x68]
0000000000177100	blr	x8
0000000000177104	cbz	w0, 0x177118
0000000000177108	add	x1, sp, #0x10
000000000017710c	mov	x0, x19
0000000000177110	bl	__ZN5boost10shared_ptrI16MacFileReferenceEaSERKS2_
0000000000177114	b	0x177168
0000000000177118	mov	x0, x21
000000000017711c	bl	__ZNK13FileInterface19IsWritableDirectoryEv
0000000000177120	cbz	w0, 0x177168
0000000000177124	ldr	x8, [x21]
0000000000177128	ldr	x9, [x8, #0x68]
000000000017712c	mov	x23, sp
0000000000177130	mov	x8, sp
0000000000177134	mov	x0, x21
0000000000177138	mov	x1, x22
000000000017713c	blr	x9
0000000000177140	add	x8, sp, #0x30
0000000000177144	add	x0, x8, #0x8
0000000000177148	add	x21, x23, #0x8
000000000017714c	ldp	x8, x9, [sp]
0000000000177150	stp	xzr, xzr, [sp]
0000000000177154	stp	xzr, xzr, [sp, #0x30]
0000000000177158	stp	x8, x9, [x19]
000000000017715c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000177160	mov	x0, x21
0000000000177164	bl	__ZN5boost6detail12shared_countD2Ev
0000000000177168	add	x8, sp, #0x10
000000000017716c	add	x0, x8, #0x8
0000000000177170	bl	__ZN5boost6detail12shared_countD2Ev
0000000000177174	mov	x0, x20
0000000000177178	bl	__ZN5boost6detail12shared_countD2Ev
000000000017717c	ldp	x29, x30, [sp, #0x70]
0000000000177180	ldp	x20, x19, [sp, #0x60]
0000000000177184	ldp	x22, x21, [sp, #0x50]
0000000000177188	ldp	x24, x23, [sp, #0x40]
000000000017718c	add	sp, sp, #0x80
0000000000177190	ret
0000000000177194	b	0x17719c
0000000000177198	b	0x1771b4
000000000017719c	mov	x21, x0
00000000001771a0	add	x8, sp, #0x10
00000000001771a4	add	x0, x8, #0x8
00000000001771a8	bl	__ZN5boost6detail12shared_countD2Ev
00000000001771ac	b	0x1771b8
00000000001771b0	b	0x1771c4
00000000001771b4	mov	x21, x0
00000000001771b8	mov	x0, x20
00000000001771bc	bl	__ZN5boost6detail12shared_countD2Ev
00000000001771c0	b	0x1771c8
00000000001771c4	mov	x21, x0
00000000001771c8	add	x0, x19, #0x8
00000000001771cc	bl	__ZN5boost6detail12shared_countD2Ev
00000000001771d0	mov	x0, x21
00000000001771d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemDrawItemsFolder::GetFile(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>>)`

- **符号原名**：`__ZN19ChemDrawItemsFolder7GetFileENSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：99 行

```asm
0000000000176b9c	sub	sp, sp, #0x90
0000000000176ba0	stp	x26, x25, [sp, #0x40]
0000000000176ba4	stp	x24, x23, [sp, #0x50]
0000000000176ba8	stp	x22, x21, [sp, #0x60]
0000000000176bac	stp	x20, x19, [sp, #0x70]
0000000000176bb0	stp	x29, x30, [sp, #0x80]
0000000000176bb4	add	x29, sp, #0x80
0000000000176bb8	mov	x21, x1
0000000000176bbc	mov	x20, x0
0000000000176bc0	mov	x19, x8
0000000000176bc4	stp	xzr, xzr, [x8]
0000000000176bc8	ldr	x8, [x0]
0000000000176bcc	ldr	x9, [x8, #0x10]
0000000000176bd0	add	x8, sp, #0x28
0000000000176bd4	blr	x9
0000000000176bd8	ldp	x24, x25, [sp, #0x28]
0000000000176bdc	cmp	x24, x25
0000000000176be0	b.eq	0x176c88
0000000000176be4	add	x23, x20, #0x8
0000000000176be8	add	x8, sp, #0x8
0000000000176bec	add	x22, x8, #0x8
0000000000176bf0	add	x8, sp, #0x18
0000000000176bf4	add	x20, x8, #0x8
0000000000176bf8	ldr	x0, [x24]
0000000000176bfc	ldr	x8, [x0]
0000000000176c00	ldr	x8, [x8, #0x70]
0000000000176c04	blr	x8
0000000000176c08	cbz	w0, 0x176c7c
0000000000176c0c	ldr	x0, [x24]
0000000000176c10	ldr	x8, [x0]
0000000000176c14	ldr	x9, [x8, #0x88]
0000000000176c18	add	x8, sp, #0x18
0000000000176c1c	mov	x1, x23
0000000000176c20	blr	x9
0000000000176c24	ldr	x0, [sp, #0x18]
0000000000176c28	cbz	x0, 0x176c74
0000000000176c2c	ldr	x8, [x0]
0000000000176c30	ldr	x8, [x8, #0x70]
0000000000176c34	blr	x8
0000000000176c38	cbz	w0, 0x176c74
0000000000176c3c	ldr	x0, [sp, #0x18]
0000000000176c40	ldr	x8, [x0]
0000000000176c44	ldr	x9, [x8, #0x88]
0000000000176c48	add	x8, sp, #0x8
0000000000176c4c	mov	x1, x21
0000000000176c50	blr	x9
0000000000176c54	ldr	x0, [sp, #0x8]
0000000000176c58	cbz	x0, 0x176c6c
0000000000176c5c	ldr	x8, [x0]
0000000000176c60	ldr	x8, [x8, #0x70]
0000000000176c64	blr	x8
0000000000176c68	tbnz	w0, #0x0, 0x176cb4
0000000000176c6c	mov	x0, x22
0000000000176c70	bl	__ZN5boost6detail12shared_countD2Ev
0000000000176c74	mov	x0, x20
0000000000176c78	bl	__ZN5boost6detail12shared_countD2Ev
0000000000176c7c	add	x24, x24, #0x10
0000000000176c80	cmp	x24, x25
0000000000176c84	b.ne	0x176bf8
0000000000176c88	add	x8, sp, #0x28
0000000000176c8c	str	x8, [sp, #0x18]
0000000000176c90	add	x0, sp, #0x18
0000000000176c94	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000176c98	ldp	x29, x30, [sp, #0x80]
0000000000176c9c	ldp	x20, x19, [sp, #0x70]
0000000000176ca0	ldp	x22, x21, [sp, #0x60]
0000000000176ca4	ldp	x24, x23, [sp, #0x50]
0000000000176ca8	ldp	x26, x25, [sp, #0x40]
0000000000176cac	add	sp, sp, #0x90
0000000000176cb0	ret
0000000000176cb4	add	x1, sp, #0x8
0000000000176cb8	mov	x0, x19
0000000000176cbc	bl	__ZN5boost10shared_ptrI16MacFileReferenceEaSERKS2_
0000000000176cc0	mov	x0, x22
0000000000176cc4	bl	__ZN5boost6detail12shared_countD2Ev
0000000000176cc8	mov	x0, x20
0000000000176ccc	bl	__ZN5boost6detail12shared_countD2Ev
0000000000176cd0	b	0x176c88
0000000000176cd4	mov	x21, x0
0000000000176cd8	b	0x176d18
0000000000176cdc	mov	x21, x0
0000000000176ce0	mov	x0, x22
0000000000176ce4	bl	__ZN5boost6detail12shared_countD2Ev
0000000000176ce8	b	0x176cf4
0000000000176cec	b	0x176cf0
0000000000176cf0	mov	x21, x0
0000000000176cf4	mov	x0, x20
0000000000176cf8	bl	__ZN5boost6detail12shared_countD2Ev
0000000000176cfc	b	0x176d08
0000000000176d00	b	0x176d04
0000000000176d04	mov	x21, x0
0000000000176d08	add	x8, sp, #0x28
0000000000176d0c	str	x8, [sp, #0x18]
0000000000176d10	add	x0, sp, #0x18
0000000000176d14	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000176d18	add	x0, x19, #0x8
0000000000176d1c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000176d20	mov	x0, x21
0000000000176d24	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemDrawItemsFolder::GetSubfolders()`

- **符号原名**：`__ZN19ChemDrawItemsFolder13GetSubfoldersEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
0000000000176d28	sub	sp, sp, #0x80
0000000000176d2c	stp	x26, x25, [sp, #0x30]
0000000000176d30	stp	x24, x23, [sp, #0x40]
0000000000176d34	stp	x22, x21, [sp, #0x50]
0000000000176d38	stp	x20, x19, [sp, #0x60]
0000000000176d3c	stp	x29, x30, [sp, #0x70]
0000000000176d40	add	x29, sp, #0x70
0000000000176d44	mov	x20, x0
0000000000176d48	mov	x19, x8
0000000000176d4c	ldr	x8, [x0]
0000000000176d50	ldr	x9, [x8, #0x10]
0000000000176d54	add	x22, sp, #0x18
0000000000176d58	add	x8, sp, #0x18
0000000000176d5c	blr	x9
0000000000176d60	stp	xzr, xzr, [x19]
0000000000176d64	str	xzr, [x19, #0x10]
0000000000176d68	ldp	x23, x24, [sp, #0x18]
0000000000176d6c	cmp	x23, x24
0000000000176d70	b.eq	0x176e2c
0000000000176d74	add	x21, x20, #0x8
0000000000176d78	add	x8, sp, #0x8
0000000000176d7c	add	x20, x8, #0x8
0000000000176d80	mov	w25, #0x1
0000000000176d84	ldr	x0, [x23]
0000000000176d88	ldr	x8, [x0]
0000000000176d8c	ldr	x8, [x8, #0x70]
0000000000176d90	blr	x8
0000000000176d94	cbz	w0, 0x176e20
0000000000176d98	ldr	x0, [x23]
0000000000176d9c	ldr	x8, [x0]
0000000000176da0	ldr	x9, [x8, #0x88]
0000000000176da4	add	x8, sp, #0x8
0000000000176da8	mov	x1, x21
0000000000176dac	blr	x9
0000000000176db0	ldr	x0, [sp, #0x8]
0000000000176db4	ldr	x8, [x0]
0000000000176db8	ldr	x8, [x8, #0x70]
0000000000176dbc	blr	x8
0000000000176dc0	cbz	w0, 0x176e18
0000000000176dc4	ldr	x0, [sp, #0x8]
0000000000176dc8	ldr	x8, [x0]
0000000000176dcc	ldr	x8, [x8, #0x68]
0000000000176dd0	blr	x8
0000000000176dd4	cbz	w0, 0x176e18
0000000000176dd8	ldp	x8, x9, [x19, #0x8]
0000000000176ddc	cmp	x8, x9
0000000000176de0	b.eq	0x176e0c
0000000000176de4	ldr	x9, [sp, #0x8]
0000000000176de8	str	x9, [x8]
0000000000176dec	ldr	x9, [sp, #0x10]
0000000000176df0	str	x9, [x8, #0x8]
0000000000176df4	cbz	x9, 0x176e00
0000000000176df8	add	x9, x9, #0x8
0000000000176dfc	ldadd	w25, w9, [x9]
0000000000176e00	add	x8, x8, #0x10
0000000000176e04	str	x8, [x19, #0x8]
0000000000176e08	b	0x176e18
0000000000176e0c	add	x1, sp, #0x8
0000000000176e10	mov	x0, x19
0000000000176e14	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
0000000000176e18	mov	x0, x20
0000000000176e1c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000176e20	add	x23, x23, #0x10
0000000000176e24	cmp	x23, x24
0000000000176e28	b.ne	0x176d84
0000000000176e2c	str	x22, [sp, #0x8]
0000000000176e30	add	x0, sp, #0x8
0000000000176e34	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000176e38	ldp	x29, x30, [sp, #0x70]
0000000000176e3c	ldp	x20, x19, [sp, #0x60]
0000000000176e40	ldp	x22, x21, [sp, #0x50]
0000000000176e44	ldp	x24, x23, [sp, #0x40]
0000000000176e48	ldp	x26, x25, [sp, #0x30]
0000000000176e4c	add	sp, sp, #0x80
0000000000176e50	ret
0000000000176e54	b	0x176e68
0000000000176e58	mov	x21, x0
0000000000176e5c	mov	x0, x20
0000000000176e60	bl	__ZN5boost6detail12shared_countD2Ev
0000000000176e64	b	0x176e6c
0000000000176e68	mov	x21, x0
0000000000176e6c	str	x19, [sp, #0x8]
0000000000176e70	add	x0, sp, #0x8
0000000000176e74	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000176e78	add	x8, sp, #0x18
0000000000176e7c	str	x8, [sp, #0x8]
0000000000176e80	add	x0, sp, #0x8
0000000000176e84	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000176e88	mov	x0, x21
0000000000176e8c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemDrawItemsFolder::GetPossibleLocations()`

- **符号原名**：`__ZN19ChemDrawItemsFolder20GetPossibleLocationsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：75 行

```asm
0000000000176e90	sub	sp, sp, #0x60
0000000000176e94	stp	x24, x23, [sp, #0x20]
0000000000176e98	stp	x22, x21, [sp, #0x30]
0000000000176e9c	stp	x20, x19, [sp, #0x40]
0000000000176ea0	stp	x29, x30, [sp, #0x50]
0000000000176ea4	add	x29, sp, #0x50
0000000000176ea8	mov	x19, x8
0000000000176eac	stp	xzr, xzr, [x8]
0000000000176eb0	str	xzr, [x8, #0x10]
0000000000176eb4	add	x8, sp, #0x10
0000000000176eb8	bl	__Z26GetSpecialPurposeDirectoryv
0000000000176ebc	ldr	x8, [sp, #0x10]
0000000000176ec0	cbz	x8, 0x176ed0
0000000000176ec4	add	x1, sp, #0x10
0000000000176ec8	mov	x0, x19
0000000000176ecc	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
0000000000176ed0	bl	__Z20GetCDItemsSearchPathv
0000000000176ed4	ldp	x20, x22, [x0]
0000000000176ed8	cmp	x20, x22
0000000000176edc	b.eq	0x176f54
0000000000176ee0	mov	x8, sp
0000000000176ee4	add	x21, x8, #0x8
0000000000176ee8	mov	w23, #0x1
0000000000176eec	ldr	x8, [x20]
0000000000176ef0	ldr	x9, [x8, #0x10]
0000000000176ef4	mov	x8, sp
0000000000176ef8	mov	x0, x20
0000000000176efc	blr	x9
0000000000176f00	ldp	x8, x9, [x19, #0x8]
0000000000176f04	cmp	x8, x9
0000000000176f08	b.eq	0x176f34
0000000000176f0c	ldr	x9, [sp]
0000000000176f10	str	x9, [x8]
0000000000176f14	ldr	x9, [sp, #0x8]
0000000000176f18	str	x9, [x8, #0x8]
0000000000176f1c	cbz	x9, 0x176f28
0000000000176f20	add	x9, x9, #0x8
0000000000176f24	ldadd	w23, w9, [x9]
0000000000176f28	add	x8, x8, #0x10
0000000000176f2c	str	x8, [x19, #0x8]
0000000000176f30	b	0x176f40
0000000000176f34	mov	x1, sp
0000000000176f38	mov	x0, x19
0000000000176f3c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
0000000000176f40	mov	x0, x21
0000000000176f44	bl	__ZN5boost6detail12shared_countD2Ev
0000000000176f48	add	x20, x20, #0xb8
0000000000176f4c	cmp	x20, x22
0000000000176f50	b.ne	0x176eec
0000000000176f54	add	x8, sp, #0x10
0000000000176f58	add	x0, x8, #0x8
0000000000176f5c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000176f60	ldp	x29, x30, [sp, #0x50]
0000000000176f64	ldp	x20, x19, [sp, #0x40]
0000000000176f68	ldp	x22, x21, [sp, #0x30]
0000000000176f6c	ldp	x24, x23, [sp, #0x20]
0000000000176f70	add	sp, sp, #0x60
0000000000176f74	ret
0000000000176f78	b	0x176f98
0000000000176f7c	b	0x176f98
0000000000176f80	mov	x20, x0
0000000000176f84	b	0x176fa8
0000000000176f88	mov	x20, x0
0000000000176f8c	mov	x0, x21
0000000000176f90	bl	__ZN5boost6detail12shared_countD2Ev
0000000000176f94	b	0x176f9c
0000000000176f98	mov	x20, x0
0000000000176f9c	add	x8, sp, #0x10
0000000000176fa0	add	x0, x8, #0x8
0000000000176fa4	bl	__ZN5boost6detail12shared_countD2Ev
0000000000176fa8	str	x19, [sp, #0x10]
0000000000176fac	add	x0, sp, #0x10
0000000000176fb0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000176fb4	mov	x0, x20
0000000000176fb8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemDrawItemsFolder::GetSubfolderInUserDocuments()`

- **符号原名**：`__ZN19ChemDrawItemsFolder27GetSubfolderInUserDocumentsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000001773b4	sub	sp, sp, #0x50
00000000001773b8	stp	x20, x19, [sp, #0x30]
00000000001773bc	stp	x29, x30, [sp, #0x40]
00000000001773c0	add	x29, sp, #0x40
00000000001773c4	mov	x20, x0
00000000001773c8	mov	x19, x8
00000000001773cc	stp	xzr, xzr, [x8]
00000000001773d0	add	x8, sp, #0x10
00000000001773d4	bl	__Z29GetUserChemDrawItemsDirectoryv
00000000001773d8	ldr	x0, [sp, #0x10]
00000000001773dc	cbz	x0, 0x177420
00000000001773e0	add	x1, x20, #0x8
00000000001773e4	ldr	x8, [x0]
00000000001773e8	ldr	x9, [x8, #0x88]
00000000001773ec	mov	x20, sp
00000000001773f0	mov	x8, sp
00000000001773f4	blr	x9
00000000001773f8	add	x8, sp, #0x20
00000000001773fc	add	x0, x8, #0x8
0000000000177400	add	x20, x20, #0x8
0000000000177404	ldp	x8, x9, [sp]
0000000000177408	stp	xzr, xzr, [sp]
000000000017740c	stp	xzr, xzr, [sp, #0x20]
0000000000177410	stp	x8, x9, [x19]
0000000000177414	bl	__ZN5boost6detail12shared_countD2Ev
0000000000177418	mov	x0, x20
000000000017741c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000177420	add	x8, sp, #0x10
0000000000177424	add	x0, x8, #0x8
0000000000177428	bl	__ZN5boost6detail12shared_countD2Ev
000000000017742c	ldp	x29, x30, [sp, #0x40]
0000000000177430	ldp	x20, x19, [sp, #0x30]
0000000000177434	add	sp, sp, #0x50
0000000000177438	ret
000000000017743c	mov	x20, x0
0000000000177440	add	x8, sp, #0x10
0000000000177444	add	x0, x8, #0x8
0000000000177448	bl	__ZN5boost6detail12shared_countD2Ev
000000000017744c	b	0x177454
0000000000177450	mov	x20, x0
0000000000177454	add	x0, x19, #0x8
0000000000177458	bl	__ZN5boost6detail12shared_countD2Ev
000000000017745c	mov	x0, x20
0000000000177460	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemDrawItemsFolder::CreateSubfolder()`

- **符号原名**：`__ZN19ChemDrawItemsFolder15CreateSubfolderEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
0000000000176fbc	sub	sp, sp, #0x50
0000000000176fc0	stp	x22, x21, [sp, #0x20]
0000000000176fc4	stp	x20, x19, [sp, #0x30]
0000000000176fc8	stp	x29, x30, [sp, #0x40]
0000000000176fcc	add	x29, sp, #0x40
0000000000176fd0	mov	x20, x0
0000000000176fd4	mov	x19, x8
0000000000176fd8	bl	__ZN19ChemDrawItemsFolder24CreateSubfolderInCDItemsEv
0000000000176fdc	ldr	x8, [x19]
0000000000176fe0	cbnz	x8, 0x177020
0000000000176fe4	mov	x21, sp
0000000000176fe8	mov	x8, sp
0000000000176fec	mov	x0, x20
0000000000176ff0	bl	__ZN19ChemDrawItemsFolder30CreateSubfolderInUserDocumentsEv
0000000000176ff4	add	x8, sp, #0x10
0000000000176ff8	add	x0, x8, #0x8
0000000000176ffc	add	x20, x21, #0x8
0000000000177000	ldp	x8, x9, [sp]
0000000000177004	stp	xzr, xzr, [sp]
0000000000177008	ldp	x10, x11, [x19]
000000000017700c	stp	x8, x9, [x19]
0000000000177010	stp	x10, x11, [sp, #0x10]
0000000000177014	bl	__ZN5boost6detail12shared_countD2Ev
0000000000177018	mov	x0, x20
000000000017701c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000177020	ldp	x29, x30, [sp, #0x40]
0000000000177024	ldp	x20, x19, [sp, #0x30]
0000000000177028	ldp	x22, x21, [sp, #0x20]
000000000017702c	add	sp, sp, #0x50
0000000000177030	ret
0000000000177034	mov	x20, x0
0000000000177038	add	x0, x19, #0x8
000000000017703c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000177040	mov	x0, x20
0000000000177044	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemDrawItemsFolder::ChemDrawItemsFolder(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&)`

- **符号原名**：`__ZN19ChemDrawItemsFolderC2ERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
0000000000176a40	stp	x20, x19, [sp, #-0x20]!
0000000000176a44	stp	x29, x30, [sp, #0x10]
0000000000176a48	add	x29, sp, #0x10
0000000000176a4c	mov	x19, x0
0000000000176a50	adrp	x8, 1297 ; 0x687000
0000000000176a54	add	x8, x8, #0x248
0000000000176a58	str	x8, [x0], #0x8
0000000000176a5c	ldrsb	w8, [x1, #0x17]
0000000000176a60	tbnz	w8, #0x1f, 0x176a78
0000000000176a64	ldr	q0, [x1]
0000000000176a68	ldr	x8, [x1, #0x10]
0000000000176a6c	str	x8, [x0, #0x10]
0000000000176a70	str	q0, [x0]
0000000000176a74	b	0x176a84
0000000000176a78	ldp	x8, x2, [x1]
0000000000176a7c	mov	x1, x8
0000000000176a80	bl	__ZNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEE25__init_copy_ctor_externalEPKDsm
0000000000176a84	mov	x0, x19
0000000000176a88	ldp	x29, x30, [sp, #0x10]
0000000000176a8c	ldp	x20, x19, [sp], #0x20
0000000000176a90	ret
```

### `ChemDrawItemsFolder::ChemDrawItemsFolder(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&)`

- **符号原名**：`__ZN19ChemDrawItemsFolderC1ERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
0000000000176a94	stp	x20, x19, [sp, #-0x20]!
0000000000176a98	stp	x29, x30, [sp, #0x10]
0000000000176a9c	add	x29, sp, #0x10
0000000000176aa0	mov	x19, x0
0000000000176aa4	adrp	x8, 1297 ; 0x687000
0000000000176aa8	add	x8, x8, #0x248
0000000000176aac	str	x8, [x0], #0x8
0000000000176ab0	ldrsb	w8, [x1, #0x17]
0000000000176ab4	tbnz	w8, #0x1f, 0x176acc
0000000000176ab8	ldr	q0, [x1]
0000000000176abc	ldr	x8, [x1, #0x10]
0000000000176ac0	str	x8, [x0, #0x10]
0000000000176ac4	str	q0, [x0]
0000000000176ac8	b	0x176ad8
0000000000176acc	ldp	x8, x2, [x1]
0000000000176ad0	mov	x1, x8
0000000000176ad4	bl	__ZNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEE25__init_copy_ctor_externalEPKDsm
0000000000176ad8	mov	x0, x19
0000000000176adc	ldp	x29, x30, [sp, #0x10]
0000000000176ae0	ldp	x20, x19, [sp], #0x20
0000000000176ae4	ret
```

### `ChemDrawItemsFolder::~ChemDrawItemsFolder()`

- **符号原名**：`__ZN19ChemDrawItemsFolderD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
0000000000176ae8	stp	x20, x19, [sp, #-0x20]!
0000000000176aec	stp	x29, x30, [sp, #0x10]
0000000000176af0	add	x29, sp, #0x10
0000000000176af4	mov	x19, x0
0000000000176af8	adrp	x8, 1297 ; 0x687000
0000000000176afc	add	x8, x8, #0x248
0000000000176b00	str	x8, [x0]
0000000000176b04	ldrsb	w8, [x0, #0x1f]
0000000000176b08	tbz	w8, #0x1f, 0x176b14
0000000000176b0c	ldr	x0, [x19, #0x8]
0000000000176b10	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000176b14	mov	x0, x19
0000000000176b18	ldp	x29, x30, [sp, #0x10]
0000000000176b1c	ldp	x20, x19, [sp], #0x20
0000000000176b20	ret
```

### `ChemDrawItemsFolder::~ChemDrawItemsFolder()`

- **符号原名**：`__ZN19ChemDrawItemsFolderD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
0000000000176b24	stp	x20, x19, [sp, #-0x20]!
0000000000176b28	stp	x29, x30, [sp, #0x10]
0000000000176b2c	add	x29, sp, #0x10
0000000000176b30	mov	x19, x0
0000000000176b34	adrp	x8, 1297 ; 0x687000
0000000000176b38	add	x8, x8, #0x248
0000000000176b3c	str	x8, [x0]
0000000000176b40	ldrsb	w8, [x0, #0x1f]
0000000000176b44	tbz	w8, #0x1f, 0x176b50
0000000000176b48	ldr	x0, [x19, #0x8]
0000000000176b4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000176b50	mov	x0, x19
0000000000176b54	ldp	x29, x30, [sp, #0x10]
0000000000176b58	ldp	x20, x19, [sp], #0x20
0000000000176b5c	ret
```

### `ChemDrawItemsFolder::~ChemDrawItemsFolder()`

- **符号原名**：`__ZN19ChemDrawItemsFolderD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
0000000000176b60	stp	x20, x19, [sp, #-0x20]!
0000000000176b64	stp	x29, x30, [sp, #0x10]
0000000000176b68	add	x29, sp, #0x10
0000000000176b6c	mov	x19, x0
0000000000176b70	adrp	x8, 1297 ; 0x687000
0000000000176b74	add	x8, x8, #0x248
0000000000176b78	str	x8, [x0]
0000000000176b7c	ldrsb	w8, [x0, #0x1f]
0000000000176b80	tbz	w8, #0x1f, 0x176b8c
0000000000176b84	ldr	x0, [x19, #0x8]
0000000000176b88	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000176b8c	mov	x0, x19
0000000000176b90	ldp	x29, x30, [sp, #0x10]
0000000000176b94	ldp	x20, x19, [sp], #0x20
0000000000176b98	b	0x5759a4 ; symbol stub for: __ZdlPv
```

