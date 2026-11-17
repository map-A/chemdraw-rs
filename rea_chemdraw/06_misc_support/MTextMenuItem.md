# 类反汇编规范：`MTextMenuItem`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MTextMenuItem::MTextMenuItem()` | 32 | Medium |
| `MTextMenuItem::~MTextMenuItem()` | 10 | Medium |
| `MTextMenuItem::~MTextMenuItem()` | 11 | Medium |
| `MTextMenuItem::HandleDataSourceChange(unsigned int, ToolbarContext::DataSourceType)` | 40 | Complex |
| `MTextMenuItem::MTextMenuItem(__CFString const* const&, unsigned int)` | 32 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MTextMenuItem::HandleDataSourceChange(unsigned int, ToolbarContext::DataSourceType)`

- **符号原名**：`__ZN13MTextMenuItem22HandleDataSourceChangeEjN14ToolbarContext14DataSourceTypeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
0000000000184488	stp	x24, x23, [sp, #-0x40]!
000000000018448c	stp	x22, x21, [sp, #0x10]
0000000000184490	stp	x20, x19, [sp, #0x20]
0000000000184494	stp	x29, x30, [sp, #0x30]
0000000000184498	add	x29, sp, #0x30
000000000018449c	mov	x21, x2
00000000001844a0	mov	x22, x1
00000000001844a4	mov	x20, x0
00000000001844a8	adrp	x8, 1348 ; 0x6c8000
00000000001844ac	ldr	x0, [x8, #0x938] ; Objc class ref: bad class ref
00000000001844b0	bl	_objc_msgSend$sharedInstance
00000000001844b4	mov	x29, x29
00000000001844b8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001844bc	mov	x19, x0
00000000001844c0	ldr	x0, [x20, #0x170]
00000000001844c4	bl	_objc_msgSend$copy
00000000001844c8	mov	x23, x0
00000000001844cc	mov	x0, x19
00000000001844d0	mov	x2, x22
00000000001844d4	mov	x3, x21
00000000001844d8	mov	x4, x23
00000000001844dc	mov	x5, x20
00000000001844e0	bl	"_objc_msgSend$dataSourceChanged:type:menuItems:model:"
00000000001844e4	mov	x0, x23
00000000001844e8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001844ec	mov	x0, x19
00000000001844f0	ldp	x29, x30, [sp, #0x30]
00000000001844f4	ldp	x20, x19, [sp, #0x20]
00000000001844f8	ldp	x22, x21, [sp, #0x10]
00000000001844fc	ldp	x24, x23, [sp], #0x40
0000000000184500	b	0x575fd4 ; symbol stub for: _objc_release
0000000000184504	mov	x20, x0
0000000000184508	mov	x0, x23
000000000018450c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000184510	b	0x184518
0000000000184514	mov	x20, x0
0000000000184518	mov	x0, x19
000000000018451c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000184520	mov	x0, x20
0000000000184524	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MTextMenuItem::MTextMenuItem()`

- **符号原名**：`__ZN13MTextMenuItemC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
0000000000184308	stp	x20, x19, [sp, #-0x20]!
000000000018430c	stp	x29, x30, [sp, #0x10]
0000000000184310	add	x29, sp, #0x10
0000000000184314	mov	x19, x0
0000000000184318	bl	__ZN14ToolbarContext12TextMenuItemC2Ev
000000000018431c	adrp	x8, 1284 ; 0x688000
0000000000184320	add	x8, x8, #0xed0
0000000000184324	add	x9, x8, #0x10
0000000000184328	str	x9, [x0]
000000000018432c	add	x8, x8, #0x90
0000000000184330	str	x8, [x0, #0x38]
0000000000184334	str	xzr, [x0, #0x170]
0000000000184338	adrp	x8, 1348 ; 0x6c8000
000000000018433c	ldr	x0, [x8, #0xa18] ; Objc class ref: bad class ref
0000000000184340	bl	_objc_msgSend$weakObjectsHashTable
0000000000184344	mov	x29, x29
0000000000184348	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000018434c	ldr	x8, [x19, #0x170]
0000000000184350	str	x0, [x19, #0x170]
0000000000184354	mov	x0, x8
0000000000184358	bl	0x575fd4 ; symbol stub for: _objc_release
000000000018435c	mov	x0, x19
0000000000184360	ldp	x29, x30, [sp, #0x10]
0000000000184364	ldp	x20, x19, [sp], #0x20
0000000000184368	ret
000000000018436c	mov	x20, x0
0000000000184370	ldr	x0, [x19, #0x170]
0000000000184374	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000184378	mov	x0, x19
000000000018437c	bl	__ZN14ToolbarContext12TextMenuItemD2Ev
0000000000184380	mov	x0, x20
0000000000184384	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MTextMenuItem::MTextMenuItem(__CFString const* const&, unsigned int)`

- **符号原名**：`__ZN13MTextMenuItemC2ERKPK10__CFStringj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
0000000000184584	stp	x20, x19, [sp, #-0x20]!
0000000000184588	stp	x29, x30, [sp, #0x10]
000000000018458c	add	x29, sp, #0x10
0000000000184590	mov	x19, x0
0000000000184594	bl	__ZN14ToolbarContext12TextMenuItemC2ERKPK10__CFStringj
0000000000184598	adrp	x8, 1284 ; 0x688000
000000000018459c	add	x8, x8, #0xed0
00000000001845a0	add	x9, x8, #0x10
00000000001845a4	str	x9, [x0]
00000000001845a8	add	x8, x8, #0x90
00000000001845ac	str	x8, [x0, #0x38]
00000000001845b0	str	xzr, [x0, #0x170]
00000000001845b4	adrp	x8, 1348 ; 0x6c8000
00000000001845b8	ldr	x0, [x8, #0xa18] ; Objc class ref: bad class ref
00000000001845bc	bl	_objc_msgSend$weakObjectsHashTable
00000000001845c0	mov	x29, x29
00000000001845c4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001845c8	ldr	x8, [x19, #0x170]
00000000001845cc	str	x0, [x19, #0x170]
00000000001845d0	mov	x0, x8
00000000001845d4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001845d8	mov	x0, x19
00000000001845dc	ldp	x29, x30, [sp, #0x10]
00000000001845e0	ldp	x20, x19, [sp], #0x20
00000000001845e4	ret
00000000001845e8	mov	x20, x0
00000000001845ec	ldr	x0, [x19, #0x170]
00000000001845f0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001845f4	mov	x0, x19
00000000001845f8	bl	__ZN14ToolbarContext12TextMenuItemD2Ev
00000000001845fc	mov	x0, x20
0000000000184600	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MTextMenuItem::~MTextMenuItem()`

- **符号原名**：`__ZN13MTextMenuItemD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
000000000018445c	stp	x20, x19, [sp, #-0x20]!
0000000000184460	stp	x29, x30, [sp, #0x10]
0000000000184464	add	x29, sp, #0x10
0000000000184468	mov	x19, x0
000000000018446c	ldr	x0, [x0, #0x170]
0000000000184470	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000184474	mov	x0, x19
0000000000184478	bl	__ZN14ToolbarContext12TextMenuItemD2Ev
000000000018447c	ldp	x29, x30, [sp, #0x10]
0000000000184480	ldp	x20, x19, [sp], #0x20
0000000000184484	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `MTextMenuItem::~MTextMenuItem()`

- **符号原名**：`__ZN13MTextMenuItemD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
0000000000184434	stp	x20, x19, [sp, #-0x20]!
0000000000184438	stp	x29, x30, [sp, #0x10]
000000000018443c	add	x29, sp, #0x10
0000000000184440	mov	x19, x0
0000000000184444	ldr	x0, [x0, #0x170]
0000000000184448	bl	0x575fd4 ; symbol stub for: _objc_release
000000000018444c	mov	x0, x19
0000000000184450	ldp	x29, x30, [sp, #0x10]
0000000000184454	ldp	x20, x19, [sp], #0x20
0000000000184458	b	__ZN14ToolbarContext12TextMenuItemD2Ev
```

