# 类反汇编规范：`CompareByNameForDocumentPropertiesDialogPresenter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CompareByNameForDocumentPropertiesDialogPresenter::~CompareByNameForDocumentPropertiesDialogPresenter()` | 1 | Trivial/Inline |
| `CompareByNameForDocumentPropertiesDialogPresenter::~CompareByNameForDocumentPropertiesDialogPresenter()` | 1 | Trivial/Inline |
| `CompareByNameForDocumentPropertiesDialogPresenter::operator()(DocumentProperty const&, DocumentProperty const&) const` | 98 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CompareByNameForDocumentPropertiesDialogPresenter::operator()(DocumentProperty const&, DocumentProperty const&) const`

- **符号原名**：`__ZNK49CompareByNameForDocumentPropertiesDialogPresenterclERK16DocumentPropertyS2_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：98 行

```asm
000000000018b89c	sub	sp, sp, #0xa0
000000000018b8a0	stp	x20, x19, [sp, #0x80]
000000000018b8a4	stp	x29, x30, [sp, #0x90]
000000000018b8a8	add	x29, sp, #0x90
000000000018b8ac	mov	x20, x2
000000000018b8b0	mov	x19, x0
000000000018b8b4	ldrsb	w8, [x1, #0x17]
000000000018b8b8	tbnz	w8, #0x1f, 0x18b8d0
000000000018b8bc	ldr	q0, [x1]
000000000018b8c0	stur	q0, [x29, #-0x30]
000000000018b8c4	ldr	x8, [x1, #0x10]
000000000018b8c8	stur	x8, [x29, #-0x20]
000000000018b8cc	b	0x18b8e0
000000000018b8d0	ldp	x8, x2, [x1]
000000000018b8d4	sub	x0, x29, #0x30
000000000018b8d8	mov	x1, x8
000000000018b8dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018b8e0	ldrsb	w8, [x20, #0x17]
000000000018b8e4	tbnz	w8, #0x1f, 0x18b8fc
000000000018b8e8	ldr	q0, [x20]
000000000018b8ec	str	q0, [sp, #0x40]
000000000018b8f0	ldr	x8, [x20, #0x10]
000000000018b8f4	str	x8, [sp, #0x50]
000000000018b8f8	b	0x18b908
000000000018b8fc	ldp	x1, x2, [x20]
000000000018b900	add	x0, sp, #0x40
000000000018b904	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018b908	ldursb	w8, [x29, #-0x19]
000000000018b90c	tbnz	w8, #0x1f, 0x18b924
000000000018b910	ldur	q0, [x29, #-0x30]
000000000018b914	str	q0, [sp, #0x20]
000000000018b918	ldur	x8, [x29, #-0x20]
000000000018b91c	str	x8, [sp, #0x30]
000000000018b920	b	0x18b930
000000000018b924	ldp	x1, x2, [x29, #-0x30]
000000000018b928	add	x0, sp, #0x20
000000000018b92c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018b930	ldrsb	w8, [sp, #0x57]
000000000018b934	tbnz	w8, #0x1f, 0x18b94c
000000000018b938	ldr	q0, [sp, #0x40]
000000000018b93c	str	q0, [sp]
000000000018b940	ldr	x8, [sp, #0x50]
000000000018b944	str	x8, [sp, #0x10]
000000000018b948	b	0x18b958
000000000018b94c	ldp	x1, x2, [sp, #0x40]
000000000018b950	mov	x0, sp
000000000018b954	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018b958	add	x1, sp, #0x20
000000000018b95c	mov	x2, sp
000000000018b960	mov	x0, x19
000000000018b964	bl	__ZNK43CompareForDocumentPropertiesDialogPresenter14CompareStringsENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_
000000000018b968	mov	x19, x0
000000000018b96c	ldrsb	w8, [sp, #0x17]
000000000018b970	tbz	w8, #0x1f, 0x18b97c
000000000018b974	ldr	x0, [sp]
000000000018b978	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018b97c	ldrsb	w8, [sp, #0x37]
000000000018b980	tbz	w8, #0x1f, 0x18b98c
000000000018b984	ldr	x0, [sp, #0x20]
000000000018b988	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018b98c	ldrsb	w8, [sp, #0x57]
000000000018b990	tbz	w8, #0x1f, 0x18b99c
000000000018b994	ldr	x0, [sp, #0x40]
000000000018b998	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018b99c	ldursb	w8, [x29, #-0x19]
000000000018b9a0	tbz	w8, #0x1f, 0x18b9ac
000000000018b9a4	ldur	x0, [x29, #-0x30]
000000000018b9a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018b9ac	mov	x0, x19
000000000018b9b0	ldp	x29, x30, [sp, #0x90]
000000000018b9b4	ldp	x20, x19, [sp, #0x80]
000000000018b9b8	add	sp, sp, #0xa0
000000000018b9bc	ret
000000000018b9c0	mov	x19, x0
000000000018b9c4	b	0x18b9ec
000000000018b9c8	mov	x19, x0
000000000018b9cc	b	0x18b9fc
000000000018b9d0	mov	x19, x0
000000000018b9d4	b	0x18ba0c
000000000018b9d8	mov	x19, x0
000000000018b9dc	ldrsb	w8, [sp, #0x17]
000000000018b9e0	tbz	w8, #0x1f, 0x18b9ec
000000000018b9e4	ldr	x0, [sp]
000000000018b9e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018b9ec	ldrsb	w8, [sp, #0x37]
000000000018b9f0	tbz	w8, #0x1f, 0x18b9fc
000000000018b9f4	ldr	x0, [sp, #0x20]
000000000018b9f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018b9fc	ldrsb	w8, [sp, #0x57]
000000000018ba00	tbz	w8, #0x1f, 0x18ba0c
000000000018ba04	ldr	x0, [sp, #0x40]
000000000018ba08	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018ba0c	ldursb	w8, [x29, #-0x19]
000000000018ba10	tbz	w8, #0x1f, 0x18ba1c
000000000018ba14	ldur	x0, [x29, #-0x30]
000000000018ba18	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018ba1c	mov	x0, x19
000000000018ba20	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

