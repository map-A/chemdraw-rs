# 类反汇编规范：`ChemStructsObject`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ChemStructsObject::Clone() const` | 21 | Medium |
| `ChemStructsObject::XMLObjectName() const` | 4 | Trivial/Inline |
| `ChemStructsObject::~ChemStructsObject()` | 1 | Trivial/Inline |
| `ChemStructsObject::~ChemStructsObject()` | 5 | Medium |
| `ChemStructsObject::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ChemStructsObject::Clone() const`

- **符号原名**：`__ZNK17ChemStructsObject5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000002b8d80	stp	x20, x19, [sp, #-0x20]!
00000000002b8d84	stp	x29, x30, [sp, #0x10]
00000000002b8d88	add	x29, sp, #0x10
00000000002b8d8c	mov	x20, x0
00000000002b8d90	mov	w0, #0x30
00000000002b8d94	bl	0x5759bc ; symbol stub for: __Znwm
00000000002b8d98	mov	x19, x0
00000000002b8d9c	mov	x1, x20
00000000002b8da0	bl	0x5748f4 ; symbol stub for: __ZN9CDXObjectC2ERKS_
00000000002b8da4	adrp	x8, 994 ; 0x69a000
00000000002b8da8	add	x8, x8, #0xd28
00000000002b8dac	str	x8, [x19]
00000000002b8db0	mov	x0, x19
00000000002b8db4	ldp	x29, x30, [sp, #0x10]
00000000002b8db8	ldp	x20, x19, [sp], #0x20
00000000002b8dbc	ret
00000000002b8dc0	mov	x20, x0
00000000002b8dc4	mov	x0, x19
00000000002b8dc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b8dcc	mov	x0, x20
00000000002b8dd0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemStructsObject::~ChemStructsObject()`

- **符号原名**：`__ZN17ChemStructsObjectD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002b9408	stp	x29, x30, [sp, #-0x10]!
00000000002b940c	mov	x29, sp
00000000002b9410	bl	0x57490c ; symbol stub for: __ZN9CDXObjectD2Ev
00000000002b9414	ldp	x29, x30, [sp], #0x10
00000000002b9418	b	0x5759a4 ; symbol stub for: __ZdlPv
```

