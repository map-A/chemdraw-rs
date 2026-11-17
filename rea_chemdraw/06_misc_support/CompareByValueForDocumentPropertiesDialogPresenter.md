# 类反汇编规范：`CompareByValueForDocumentPropertiesDialogPresenter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CompareByValueForDocumentPropertiesDialogPresenter::~CompareByValueForDocumentPropertiesDialogPresenter()` | 1 | Trivial/Inline |
| `CompareByValueForDocumentPropertiesDialogPresenter::~CompareByValueForDocumentPropertiesDialogPresenter()` | 1 | Trivial/Inline |
| `CompareByValueForDocumentPropertiesDialogPresenter::operator()(DocumentProperty const&, DocumentProperty const&) const` | 100 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CompareByValueForDocumentPropertiesDialogPresenter::operator()(DocumentProperty const&, DocumentProperty const&) const`

- **符号原名**：`__ZNK50CompareByValueForDocumentPropertiesDialogPresenterclERK16DocumentPropertyS2_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：100 行

```asm
000000000018d744	sub	sp, sp, #0xa0
000000000018d748	stp	x20, x19, [sp, #0x80]
000000000018d74c	stp	x29, x30, [sp, #0x90]
000000000018d750	add	x29, sp, #0x90
000000000018d754	mov	x20, x2
000000000018d758	mov	x19, x0
000000000018d75c	ldrsb	w8, [x1, #0x2f]
000000000018d760	tbnz	w8, #0x1f, 0x18d77c
000000000018d764	add	x8, x1, #0x18
000000000018d768	ldr	q0, [x8]
000000000018d76c	stur	q0, [x29, #-0x30]
000000000018d770	ldr	x8, [x8, #0x10]
000000000018d774	stur	x8, [x29, #-0x20]
000000000018d778	b	0x18d78c
000000000018d77c	ldp	x8, x2, [x1, #0x18]
000000000018d780	sub	x0, x29, #0x30
000000000018d784	mov	x1, x8
000000000018d788	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018d78c	ldrsb	w8, [x20, #0x2f]
000000000018d790	tbnz	w8, #0x1f, 0x18d7ac
000000000018d794	add	x8, x20, #0x18
000000000018d798	ldr	q0, [x8]
000000000018d79c	str	q0, [sp, #0x40]
000000000018d7a0	ldr	x8, [x8, #0x10]
000000000018d7a4	str	x8, [sp, #0x50]
000000000018d7a8	b	0x18d7b8
000000000018d7ac	ldp	x1, x2, [x20, #0x18]
000000000018d7b0	add	x0, sp, #0x40
000000000018d7b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018d7b8	ldursb	w8, [x29, #-0x19]
000000000018d7bc	tbnz	w8, #0x1f, 0x18d7d4
000000000018d7c0	ldur	q0, [x29, #-0x30]
000000000018d7c4	str	q0, [sp, #0x20]
000000000018d7c8	ldur	x8, [x29, #-0x20]
000000000018d7cc	str	x8, [sp, #0x30]
000000000018d7d0	b	0x18d7e0
000000000018d7d4	ldp	x1, x2, [x29, #-0x30]
000000000018d7d8	add	x0, sp, #0x20
000000000018d7dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018d7e0	ldrsb	w8, [sp, #0x57]
000000000018d7e4	tbnz	w8, #0x1f, 0x18d7fc
000000000018d7e8	ldr	q0, [sp, #0x40]
000000000018d7ec	str	q0, [sp]
000000000018d7f0	ldr	x8, [sp, #0x50]
000000000018d7f4	str	x8, [sp, #0x10]
000000000018d7f8	b	0x18d808
000000000018d7fc	ldp	x1, x2, [sp, #0x40]
000000000018d800	mov	x0, sp
000000000018d804	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018d808	add	x1, sp, #0x20
000000000018d80c	mov	x2, sp
000000000018d810	mov	x0, x19
000000000018d814	bl	__ZNK43CompareForDocumentPropertiesDialogPresenter14CompareStringsENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_
000000000018d818	mov	x19, x0
000000000018d81c	ldrsb	w8, [sp, #0x17]
000000000018d820	tbz	w8, #0x1f, 0x18d82c
000000000018d824	ldr	x0, [sp]
000000000018d828	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018d82c	ldrsb	w8, [sp, #0x37]
000000000018d830	tbz	w8, #0x1f, 0x18d83c
000000000018d834	ldr	x0, [sp, #0x20]
000000000018d838	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018d83c	ldrsb	w8, [sp, #0x57]
000000000018d840	tbz	w8, #0x1f, 0x18d84c
000000000018d844	ldr	x0, [sp, #0x40]
000000000018d848	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018d84c	ldursb	w8, [x29, #-0x19]
000000000018d850	tbz	w8, #0x1f, 0x18d85c
000000000018d854	ldur	x0, [x29, #-0x30]
000000000018d858	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018d85c	mov	x0, x19
000000000018d860	ldp	x29, x30, [sp, #0x90]
000000000018d864	ldp	x20, x19, [sp, #0x80]
000000000018d868	add	sp, sp, #0xa0
000000000018d86c	ret
000000000018d870	mov	x19, x0
000000000018d874	b	0x18d89c
000000000018d878	mov	x19, x0
000000000018d87c	b	0x18d8ac
000000000018d880	mov	x19, x0
000000000018d884	b	0x18d8bc
000000000018d888	mov	x19, x0
000000000018d88c	ldrsb	w8, [sp, #0x17]
000000000018d890	tbz	w8, #0x1f, 0x18d89c
000000000018d894	ldr	x0, [sp]
000000000018d898	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018d89c	ldrsb	w8, [sp, #0x37]
000000000018d8a0	tbz	w8, #0x1f, 0x18d8ac
000000000018d8a4	ldr	x0, [sp, #0x20]
000000000018d8a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018d8ac	ldrsb	w8, [sp, #0x57]
000000000018d8b0	tbz	w8, #0x1f, 0x18d8bc
000000000018d8b4	ldr	x0, [sp, #0x40]
000000000018d8b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018d8bc	ldursb	w8, [x29, #-0x19]
000000000018d8c0	tbz	w8, #0x1f, 0x18d8cc
000000000018d8c4	ldur	x0, [x29, #-0x30]
000000000018d8c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018d8cc	mov	x0, x19
000000000018d8d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

