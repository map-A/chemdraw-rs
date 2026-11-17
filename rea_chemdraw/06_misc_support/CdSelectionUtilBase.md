# 类反汇编规范：`CdSelectionUtilBase`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdSelectionUtilBase::SCreate(CdSelection*)` | 16 | Medium |
| `CdSelectionUtilBase::~CdSelectionUtilBase()` | 1 | Trivial/Inline |
| `CdSelectionUtilBase::~CdSelectionUtilBase()` | 1 | Trivial/Inline |
| `CdSelectionUtilBase::Clear(Page*) const` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdSelectionUtilBase::SCreate(CdSelection*)`

- **符号原名**：`__ZN19CdSelectionUtilBase7SCreateEP11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000061fbc	stp	x20, x19, [sp, #-0x20]!
0000000000061fc0	stp	x29, x30, [sp, #0x10]
0000000000061fc4	add	x29, sp, #0x10
0000000000061fc8	mov	x19, x0
0000000000061fcc	mov	x20, x8
0000000000061fd0	mov	w0, #0x10
0000000000061fd4	bl	0x5759bc ; symbol stub for: __Znwm
0000000000061fd8	mov	x1, x0
0000000000061fdc	adrp	x8, 1565 ; 0x67e000
0000000000061fe0	add	x8, x8, #0xb48
0000000000061fe4	add	x8, x8, #0x10
0000000000061fe8	stp	x8, x19, [x0]
0000000000061fec	mov	x0, x20
0000000000061ff0	ldp	x29, x30, [sp, #0x10]
0000000000061ff4	ldp	x20, x19, [sp], #0x20
0000000000061ff8	b	__ZN5boost10shared_ptrI19CdSelectionUtilBaseEC2IS1_EEPT_
```

