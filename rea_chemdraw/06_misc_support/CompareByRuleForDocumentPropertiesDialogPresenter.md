# 类反汇编规范：`CompareByRuleForDocumentPropertiesDialogPresenter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CompareByRuleForDocumentPropertiesDialogPresenter::~CompareByRuleForDocumentPropertiesDialogPresenter()` | 1 | Trivial/Inline |
| `CompareByRuleForDocumentPropertiesDialogPresenter::~CompareByRuleForDocumentPropertiesDialogPresenter()` | 1 | Trivial/Inline |
| `CompareByRuleForDocumentPropertiesDialogPresenter::operator()(DocumentProperty const&, DocumentProperty const&) const` | 43 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CompareByRuleForDocumentPropertiesDialogPresenter::operator()(DocumentProperty const&, DocumentProperty const&) const`

- **符号原名**：`__ZNK49CompareByRuleForDocumentPropertiesDialogPresenterclERK16DocumentPropertyS2_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
0000000000190c20	sub	sp, sp, #0x50
0000000000190c24	stp	x20, x19, [sp, #0x30]
0000000000190c28	stp	x29, x30, [sp, #0x40]
0000000000190c2c	add	x29, sp, #0x40
0000000000190c30	mov	x19, x0
0000000000190c34	ldr	w0, [x1, #0x34]
0000000000190c38	ldr	w20, [x2, #0x34]
0000000000190c3c	add	x8, sp, #0x18
0000000000190c40	bl	__ZN16DocumentProperty20PropertyRuleToStringENS_20DocumentPropertyRuleE
0000000000190c44	mov	x8, sp
0000000000190c48	mov	x0, x20
0000000000190c4c	bl	__ZN16DocumentProperty20PropertyRuleToStringENS_20DocumentPropertyRuleE
0000000000190c50	add	x1, sp, #0x18
0000000000190c54	mov	x2, sp
0000000000190c58	mov	x0, x19
0000000000190c5c	bl	__ZNK43CompareForDocumentPropertiesDialogPresenter14CompareStringsENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_
0000000000190c60	mov	x19, x0
0000000000190c64	ldrsb	w8, [sp, #0x17]
0000000000190c68	tbz	w8, #0x1f, 0x190c74
0000000000190c6c	ldr	x0, [sp]
0000000000190c70	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000190c74	ldrsb	w8, [sp, #0x2f]
0000000000190c78	tbz	w8, #0x1f, 0x190c84
0000000000190c7c	ldr	x0, [sp, #0x18]
0000000000190c80	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000190c84	mov	x0, x19
0000000000190c88	ldp	x29, x30, [sp, #0x40]
0000000000190c8c	ldp	x20, x19, [sp, #0x30]
0000000000190c90	add	sp, sp, #0x50
0000000000190c94	ret
0000000000190c98	mov	x19, x0
0000000000190c9c	ldrsb	w8, [sp, #0x17]
0000000000190ca0	tbz	w8, #0x1f, 0x190cb4
0000000000190ca4	ldr	x0, [sp]
0000000000190ca8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000190cac	b	0x190cb4
0000000000190cb0	mov	x19, x0
0000000000190cb4	ldrsb	w8, [sp, #0x2f]
0000000000190cb8	tbz	w8, #0x1f, 0x190cc4
0000000000190cbc	ldr	x0, [sp, #0x18]
0000000000190cc0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000190cc4	mov	x0, x19
0000000000190cc8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

