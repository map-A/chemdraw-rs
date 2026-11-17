# 类反汇编规范：`CwPopupTip`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CwPopupTip::SCreate(CwPortBase&, cs::RectTemplate<int> const&, CDObjectDescription const&, CwPopupTip*&)` | 29 | Medium |
| `CwPopupTip::~CwPopupTip()` | 16 | Medium |
| `CwPopupTip::~CwPopupTip()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CwPopupTip::SCreate(CwPortBase&, cs::RectTemplate<int> const&, CDObjectDescription const&, CwPopupTip*&)`

- **符号原名**：`__ZN10CwPopupTip7SCreateER10CwPortBaseRKN2cs12RectTemplateIiEERK19CDObjectDescriptionRPS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000000324e8	stp	x22, x21, [sp, #-0x30]!
00000000000324ec	stp	x20, x19, [sp, #0x10]
00000000000324f0	stp	x29, x30, [sp, #0x20]
00000000000324f4	add	x29, sp, #0x20
00000000000324f8	mov	x21, x3
00000000000324fc	mov	x19, x2
0000000000032500	mov	x20, x0
0000000000032504	ldr	x0, [x3]
0000000000032508	cbz	x0, 0x32518
000000000003250c	ldr	x8, [x0]
0000000000032510	ldr	x8, [x8, #0x8]
0000000000032514	blr	x8
0000000000032518	str	xzr, [x21]
000000000003251c	mov	w0, #0x28
0000000000032520	bl	0x5759bc ; symbol stub for: __Znwm
0000000000032524	mov	x21, x0
0000000000032528	mov	x1, x20
000000000003252c	mov	x3, x19
0000000000032530	bl	__ZN13CwPopupTipMacC2ER10CwPortBaseRKN2cs12RectTemplateIiEERK19CDObjectDescription
0000000000032534	mov	x0, x21
0000000000032538	ldp	x29, x30, [sp, #0x20]
000000000003253c	ldp	x20, x19, [sp, #0x10]
0000000000032540	ldp	x22, x21, [sp], #0x30
0000000000032544	ret
0000000000032548	mov	x19, x0
000000000003254c	mov	x0, x21
0000000000032550	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000032554	mov	x0, x19
0000000000032558	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwPopupTip::~CwPopupTip()`

- **符号原名**：`__ZN10CwPopupTipD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000032844	stp	x20, x19, [sp, #-0x20]!
0000000000032848	stp	x29, x30, [sp, #0x10]
000000000003284c	add	x29, sp, #0x10
0000000000032850	mov	x19, x0
0000000000032854	adrp	x8, 1610 ; 0x67c000
0000000000032858	add	x8, x8, #0x7a0
000000000003285c	add	x8, x8, #0x10
0000000000032860	str	x8, [x0]
0000000000032864	ldrsb	w8, [x0, #0x1f]
0000000000032868	tbz	w8, #0x1f, 0x32874
000000000003286c	ldr	x0, [x19, #0x8]
0000000000032870	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000032874	mov	x0, x19
0000000000032878	ldp	x29, x30, [sp, #0x10]
000000000003287c	ldp	x20, x19, [sp], #0x20
0000000000032880	ret
```

### `CwPopupTip::~CwPopupTip()`

- **符号原名**：`__ZN10CwPopupTipD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000032884	stp	x20, x19, [sp, #-0x20]!
0000000000032888	stp	x29, x30, [sp, #0x10]
000000000003288c	add	x29, sp, #0x10
0000000000032890	mov	x19, x0
0000000000032894	adrp	x8, 1610 ; 0x67c000
0000000000032898	add	x8, x8, #0x7a0
000000000003289c	add	x8, x8, #0x10
00000000000328a0	str	x8, [x0]
00000000000328a4	ldrsb	w8, [x0, #0x1f]
00000000000328a8	tbz	w8, #0x1f, 0x328b4
00000000000328ac	ldr	x0, [x19, #0x8]
00000000000328b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000328b4	mov	x0, x19
00000000000328b8	ldp	x29, x30, [sp, #0x10]
00000000000328bc	ldp	x20, x19, [sp], #0x20
00000000000328c0	b	0x5759a4 ; symbol stub for: __ZdlPv
```

