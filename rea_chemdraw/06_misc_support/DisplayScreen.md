# 类反汇编规范：`DisplayScreen`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DisplayScreen::GetLogicalToPhysicalScalingFactor() const` | 24 | Medium |
| `DisplayScreen::LogicalToPhysicalPixels(double) const` | 1 | Trivial/Inline |
| `DisplayScreen::~DisplayScreen()` | 1 | Trivial/Inline |
| `DisplayScreen::~DisplayScreen()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DisplayScreen::GetLogicalToPhysicalScalingFactor() const`

- **符号原名**：`__ZNK13DisplayScreen33GetLogicalToPhysicalScalingFactorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000048a1d8	stp	d9, d8, [sp, #-0x30]!
000000000048a1dc	stp	x20, x19, [sp, #0x10]
000000000048a1e0	stp	x29, x30, [sp, #0x20]
000000000048a1e4	add	x29, sp, #0x20
000000000048a1e8	adrp	x8, 574 ; 0x6c8000
000000000048a1ec	ldr	x0, [x8, #0x750] ; Objc class ref: bad class ref
000000000048a1f0	bl	_objc_msgSend$mainScreen
000000000048a1f4	mov	x29, x29
000000000048a1f8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000048a1fc	mov	x19, x0
000000000048a200	bl	_objc_msgSend$backingScaleFactor
000000000048a204	fmov	d8, d0
000000000048a208	mov	x0, x19
000000000048a20c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000048a210	fmov	d0, d8
000000000048a214	ldp	x29, x30, [sp, #0x20]
000000000048a218	ldp	x20, x19, [sp, #0x10]
000000000048a21c	ldp	d9, d8, [sp], #0x30
000000000048a220	ret
000000000048a224	mov	x20, x0
000000000048a228	mov	x0, x19
000000000048a22c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000048a230	mov	x0, x20
000000000048a234	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DisplayScreen::~DisplayScreen()`

- **符号原名**：`__ZN13DisplayScreenD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000048a240	stp	x29, x30, [sp, #-0x10]!
000000000048a244	mov	x29, sp
000000000048a248	bl	__ZN17DisplayScreenBaseD2Ev
000000000048a24c	ldp	x29, x30, [sp], #0x10
000000000048a250	b	0x5759a4 ; symbol stub for: __ZdlPv
```

