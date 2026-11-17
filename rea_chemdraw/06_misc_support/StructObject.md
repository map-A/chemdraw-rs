# 类反汇编规范：`StructObject`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `StructObject::Clone() const` | 21 | Medium |
| `StructObject::XMLObjectName() const` | 4 | Trivial/Inline |
| `StructObject::~StructObject()` | 1 | Trivial/Inline |
| `StructObject::~StructObject()` | 5 | Medium |
| `StructObject::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `StructObject::Clone() const`

- **符号原名**：`__ZNK12StructObject5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000002b8dd4	stp	x20, x19, [sp, #-0x20]!
00000000002b8dd8	stp	x29, x30, [sp, #0x10]
00000000002b8ddc	add	x29, sp, #0x10
00000000002b8de0	mov	x20, x0
00000000002b8de4	mov	w0, #0x30
00000000002b8de8	bl	0x5759bc ; symbol stub for: __Znwm
00000000002b8dec	mov	x19, x0
00000000002b8df0	mov	x1, x20
00000000002b8df4	bl	0x5748f4 ; symbol stub for: __ZN9CDXObjectC2ERKS_
00000000002b8df8	adrp	x8, 994 ; 0x69a000
00000000002b8dfc	add	x8, x8, #0xde8
00000000002b8e00	str	x8, [x19]
00000000002b8e04	mov	x0, x19
00000000002b8e08	ldp	x29, x30, [sp, #0x10]
00000000002b8e0c	ldp	x20, x19, [sp], #0x20
00000000002b8e10	ret
00000000002b8e14	mov	x20, x0
00000000002b8e18	mov	x0, x19
00000000002b8e1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b8e20	mov	x0, x20
00000000002b8e24	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StructObject::~StructObject()`

- **符号原名**：`__ZN12StructObjectD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002b944c	stp	x29, x30, [sp, #-0x10]!
00000000002b9450	mov	x29, sp
00000000002b9454	bl	0x57490c ; symbol stub for: __ZN9CDXObjectD2Ev
00000000002b9458	ldp	x29, x30, [sp], #0x10
00000000002b945c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

