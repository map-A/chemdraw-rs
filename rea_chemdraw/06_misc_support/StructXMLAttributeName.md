# 类反汇编规范：`StructXMLAttributeName`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `StructXMLAttributeName::Clone() const` | 21 | Medium |
| `StructXMLAttributeName::XMLObjectName() const` | 4 | Trivial/Inline |
| `StructXMLAttributeName::~StructXMLAttributeName()` | 1 | Trivial/Inline |
| `StructXMLAttributeName::~StructXMLAttributeName()` | 5 | Medium |
| `StructXMLAttributeName::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `StructXMLAttributeName::Clone() const`

- **符号原名**：`__ZNK22StructXMLAttributeName5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000002b8e7c	stp	x20, x19, [sp, #-0x20]!
00000000002b8e80	stp	x29, x30, [sp, #0x10]
00000000002b8e84	add	x29, sp, #0x10
00000000002b8e88	mov	x20, x0
00000000002b8e8c	mov	w0, #0x30
00000000002b8e90	bl	0x5759bc ; symbol stub for: __Znwm
00000000002b8e94	mov	x19, x0
00000000002b8e98	mov	x1, x20
00000000002b8e9c	bl	0x5748f4 ; symbol stub for: __ZN9CDXObjectC2ERKS_
00000000002b8ea0	adrp	x8, 994 ; 0x69a000
00000000002b8ea4	add	x8, x8, #0xf68
00000000002b8ea8	str	x8, [x19]
00000000002b8eac	mov	x0, x19
00000000002b8eb0	ldp	x29, x30, [sp, #0x10]
00000000002b8eb4	ldp	x20, x19, [sp], #0x20
00000000002b8eb8	ret
00000000002b8ebc	mov	x20, x0
00000000002b8ec0	mov	x0, x19
00000000002b8ec4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b8ec8	mov	x0, x20
00000000002b8ecc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StructXMLAttributeName::~StructXMLAttributeName()`

- **符号原名**：`__ZN22StructXMLAttributeNameD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002b94ac	stp	x29, x30, [sp, #-0x10]!
00000000002b94b0	mov	x29, sp
00000000002b94b4	bl	0x57490c ; symbol stub for: __ZN9CDXObjectD2Ev
00000000002b94b8	ldp	x29, x30, [sp], #0x10
00000000002b94bc	b	0x5759a4 ; symbol stub for: __ZdlPv
```

