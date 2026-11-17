# 类反汇编规范：`CompareByTypeForDocumentPropertiesDialogPresenter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CompareByTypeForDocumentPropertiesDialogPresenter::~CompareByTypeForDocumentPropertiesDialogPresenter()` | 1 | Trivial/Inline |
| `CompareByTypeForDocumentPropertiesDialogPresenter::~CompareByTypeForDocumentPropertiesDialogPresenter()` | 1 | Trivial/Inline |
| `CompareByTypeForDocumentPropertiesDialogPresenter::operator()(DocumentProperty const&, DocumentProperty const&) const` | 43 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CompareByTypeForDocumentPropertiesDialogPresenter::operator()(DocumentProperty const&, DocumentProperty const&) const`

- **符号原名**：`__ZNK49CompareByTypeForDocumentPropertiesDialogPresenterclERK16DocumentPropertyS2_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
000000000018f224	sub	sp, sp, #0x50
000000000018f228	stp	x20, x19, [sp, #0x30]
000000000018f22c	stp	x29, x30, [sp, #0x40]
000000000018f230	add	x29, sp, #0x40
000000000018f234	mov	x19, x0
000000000018f238	ldr	w0, [x1, #0x30]
000000000018f23c	ldr	w20, [x2, #0x30]
000000000018f240	add	x8, sp, #0x18
000000000018f244	bl	__ZN16DocumentProperty20PropertyTypeToStringENS_20DocumentPropertyTypeE
000000000018f248	mov	x8, sp
000000000018f24c	mov	x0, x20
000000000018f250	bl	__ZN16DocumentProperty20PropertyTypeToStringENS_20DocumentPropertyTypeE
000000000018f254	add	x1, sp, #0x18
000000000018f258	mov	x2, sp
000000000018f25c	mov	x0, x19
000000000018f260	bl	__ZNK43CompareForDocumentPropertiesDialogPresenter14CompareStringsENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_
000000000018f264	mov	x19, x0
000000000018f268	ldrsb	w8, [sp, #0x17]
000000000018f26c	tbz	w8, #0x1f, 0x18f278
000000000018f270	ldr	x0, [sp]
000000000018f274	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018f278	ldrsb	w8, [sp, #0x2f]
000000000018f27c	tbz	w8, #0x1f, 0x18f288
000000000018f280	ldr	x0, [sp, #0x18]
000000000018f284	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018f288	mov	x0, x19
000000000018f28c	ldp	x29, x30, [sp, #0x40]
000000000018f290	ldp	x20, x19, [sp, #0x30]
000000000018f294	add	sp, sp, #0x50
000000000018f298	ret
000000000018f29c	mov	x19, x0
000000000018f2a0	ldrsb	w8, [sp, #0x17]
000000000018f2a4	tbz	w8, #0x1f, 0x18f2b8
000000000018f2a8	ldr	x0, [sp]
000000000018f2ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018f2b0	b	0x18f2b8
000000000018f2b4	mov	x19, x0
000000000018f2b8	ldrsb	w8, [sp, #0x2f]
000000000018f2bc	tbz	w8, #0x1f, 0x18f2c8
000000000018f2c0	ldr	x0, [sp, #0x18]
000000000018f2c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018f2c8	mov	x0, x19
000000000018f2cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

