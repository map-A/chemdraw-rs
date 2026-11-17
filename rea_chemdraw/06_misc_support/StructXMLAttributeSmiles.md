# 类反汇编规范：`StructXMLAttributeSmiles`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `StructXMLAttributeSmiles::Clone() const` | 21 | Medium |
| `StructXMLAttributeSmiles::XMLObjectName() const` | 4 | Trivial/Inline |
| `StructXMLAttributeSmiles::~StructXMLAttributeSmiles()` | 1 | Trivial/Inline |
| `StructXMLAttributeSmiles::~StructXMLAttributeSmiles()` | 5 | Medium |
| `StructXMLAttributeSmiles::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `StructXMLAttributeSmiles::Clone() const`

- **符号原名**：`__ZNK24StructXMLAttributeSmiles5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000002b8e28	stp	x20, x19, [sp, #-0x20]!
00000000002b8e2c	stp	x29, x30, [sp, #0x10]
00000000002b8e30	add	x29, sp, #0x10
00000000002b8e34	mov	x20, x0
00000000002b8e38	mov	w0, #0x30
00000000002b8e3c	bl	0x5759bc ; symbol stub for: __Znwm
00000000002b8e40	mov	x19, x0
00000000002b8e44	mov	x1, x20
00000000002b8e48	bl	0x5748f4 ; symbol stub for: __ZN9CDXObjectC2ERKS_
00000000002b8e4c	adrp	x8, 994 ; 0x69a000
00000000002b8e50	add	x8, x8, #0xea8
00000000002b8e54	str	x8, [x19]
00000000002b8e58	mov	x0, x19
00000000002b8e5c	ldp	x29, x30, [sp, #0x10]
00000000002b8e60	ldp	x20, x19, [sp], #0x20
00000000002b8e64	ret
00000000002b8e68	mov	x20, x0
00000000002b8e6c	mov	x0, x19
00000000002b8e70	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b8e74	mov	x0, x20
00000000002b8e78	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StructXMLAttributeSmiles::~StructXMLAttributeSmiles()`

- **符号原名**：`__ZN24StructXMLAttributeSmilesD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002b947c	stp	x29, x30, [sp, #-0x10]!
00000000002b9480	mov	x29, sp
00000000002b9484	bl	0x57490c ; symbol stub for: __ZN9CDXObjectD2Ev
00000000002b9488	ldp	x29, x30, [sp], #0x10
00000000002b948c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

