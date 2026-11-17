# 类反汇编规范：`CdAllObjectsUtilBase`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdAllObjectsUtilBase::SCreate(CdAllObjects*)` | 16 | Medium |
| `CdAllObjectsUtilBase::~CdAllObjectsUtilBase()` | 1 | Trivial/Inline |
| `CdAllObjectsUtilBase::~CdAllObjectsUtilBase()` | 1 | Trivial/Inline |
| `CdAllObjectsUtilBase::ObjectsRectForGraphicsOutputCalc(cs::RectTemplate<double>&) const` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdAllObjectsUtilBase::SCreate(CdAllObjects*)`

- **符号原名**：`__ZN20CdAllObjectsUtilBase7SCreateEP12CdAllObjects`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000026a40c	stp	x20, x19, [sp, #-0x20]!
000000000026a410	stp	x29, x30, [sp, #0x10]
000000000026a414	add	x29, sp, #0x10
000000000026a418	mov	x19, x0
000000000026a41c	mov	x20, x8
000000000026a420	mov	w0, #0x10
000000000026a424	bl	0x5759bc ; symbol stub for: __Znwm
000000000026a428	mov	x1, x0
000000000026a42c	adrp	x8, 1068 ; 0x696000
000000000026a430	add	x8, x8, #0xaa8
000000000026a434	add	x8, x8, #0x10
000000000026a438	stp	x8, x19, [x0]
000000000026a43c	mov	x0, x20
000000000026a440	ldp	x29, x30, [sp, #0x10]
000000000026a444	ldp	x20, x19, [sp], #0x20
000000000026a448	b	__ZN5boost10shared_ptrI20CdAllObjectsUtilBaseEC2IS1_EEPT_
```

