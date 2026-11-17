# 类反汇编规范：`UndoChangeDrawSettings`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoChangeDrawSettings::Perform()` | 29 | Medium |
| `UndoChangeDrawSettings::~UndoChangeDrawSettings()` | 13 | Medium |
| `UndoChangeDrawSettings::~UndoChangeDrawSettings()` | 14 | Medium |
| `UndoChangeDrawSettings::UndoChangeDrawSettings(CDObject*, std::__1::map<CDXDatumID, CDVariant, std::__1::less<CDXDatumID>, std::__1::allocator<std::__1::pair<CDXDatumID const, CDVariant>>> const&)` | 28 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoChangeDrawSettings::Perform()`

- **符号原名**：`__ZN22UndoChangeDrawSettings7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000002038d4	stp	x22, x21, [sp, #-0x30]!
00000000002038d8	stp	x20, x19, [sp, #0x10]
00000000002038dc	stp	x29, x30, [sp, #0x20]
00000000002038e0	add	x29, sp, #0x20
00000000002038e4	mov	x19, x0
00000000002038e8	ldr	x20, [x0, #0x18]
00000000002038ec	mov	w0, #0x38
00000000002038f0	bl	0x5759bc ; symbol stub for: __Znwm
00000000002038f4	mov	x21, x0
00000000002038f8	add	x2, x20, #0x98
00000000002038fc	mov	x1, x20
0000000000203900	bl	__ZN22UndoChangeDrawSettingsC2EP8CDObjectRKNSt3__13mapI10CDXDatumID9CDVariantNS2_4lessIS4_EENS2_9allocatorINS2_4pairIKS4_S5_EEEEEE
0000000000203904	ldr	x8, [x20]
0000000000203908	ldr	x8, [x8, #0x1c8]
000000000020390c	mov	x0, x20
0000000000203910	mov	x1, x21
0000000000203914	mov	w2, #0x1
0000000000203918	blr	x8
000000000020391c	ldr	x0, [x19, #0x18]
0000000000203920	add	x1, x19, #0x20
0000000000203924	ldp	x29, x30, [sp, #0x20]
0000000000203928	ldp	x20, x19, [sp, #0x10]
000000000020392c	ldp	x22, x21, [sp], #0x30
0000000000203930	b	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
0000000000203934	mov	x19, x0
0000000000203938	mov	x0, x21
000000000020393c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000203940	mov	x0, x19
0000000000203944	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoChangeDrawSettings::UndoChangeDrawSettings(CDObject*, std::__1::map<CDXDatumID, CDVariant, std::__1::less<CDXDatumID>, std::__1::allocator<std::__1::pair<CDXDatumID const, CDVariant>>> const&)`

- **符号原名**：`__ZN22UndoChangeDrawSettingsC2EP8CDObjectRKNSt3__13mapI10CDXDatumID9CDVariantNS2_4lessIS4_EENS2_9allocatorINS2_4pairIKS4_S5_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
0000000000205864	stp	x22, x21, [sp, #-0x30]!
0000000000205868	stp	x20, x19, [sp, #0x10]
000000000020586c	stp	x29, x30, [sp, #0x20]
0000000000205870	add	x29, sp, #0x20
0000000000205874	mov	x20, x2
0000000000205878	mov	x21, x1
000000000020587c	mov	x19, x0
0000000000205880	ldr	x8, [x1, #0x70]
0000000000205884	ldr	x1, [x8, #0x8]
0000000000205888	mov	w2, #0xd3
000000000020588c	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000205890	adrp	x8, 1166 ; 0x693000
0000000000205894	add	x8, x8, #0xa48
0000000000205898	str	x8, [x0]
000000000020589c	str	x21, [x0, #0x18]
00000000002058a0	add	x0, x0, #0x20
00000000002058a4	mov	x1, x20
00000000002058a8	bl	__ZNSt3__13mapI10CDXDatumID9CDVariantNS_4lessIS1_EENS_9allocatorINS_4pairIKS1_S2_EEEEEC2B8ue170006ERKSA_
00000000002058ac	mov	x0, x19
00000000002058b0	ldp	x29, x30, [sp, #0x20]
00000000002058b4	ldp	x20, x19, [sp, #0x10]
00000000002058b8	ldp	x22, x21, [sp], #0x30
00000000002058bc	ret
00000000002058c0	mov	x20, x0
00000000002058c4	mov	x0, x19
00000000002058c8	bl	__ZN11UndoCommandD2Ev
00000000002058cc	mov	x0, x20
00000000002058d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoChangeDrawSettings::~UndoChangeDrawSettings()`

- **符号原名**：`__ZN22UndoChangeDrawSettingsD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000020572c	stp	x20, x19, [sp, #-0x20]!
0000000000205730	stp	x29, x30, [sp, #0x10]
0000000000205734	add	x29, sp, #0x10
0000000000205738	mov	x19, x0
000000000020573c	adrp	x8, 1166 ; 0x693000
0000000000205740	add	x8, x8, #0xa48
0000000000205744	str	x8, [x0], #0x20
0000000000205748	ldr	x1, [x19, #0x28]
000000000020574c	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000205750	mov	x0, x19
0000000000205754	bl	__ZN11UndoCommandD2Ev
0000000000205758	ldp	x29, x30, [sp, #0x10]
000000000020575c	ldp	x20, x19, [sp], #0x20
0000000000205760	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoChangeDrawSettings::~UndoChangeDrawSettings()`

- **符号原名**：`__ZN22UndoChangeDrawSettingsD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000002056f8	stp	x20, x19, [sp, #-0x20]!
00000000002056fc	stp	x29, x30, [sp, #0x10]
0000000000205700	add	x29, sp, #0x10
0000000000205704	mov	x19, x0
0000000000205708	adrp	x8, 1166 ; 0x693000
000000000020570c	add	x8, x8, #0xa48
0000000000205710	str	x8, [x0], #0x20
0000000000205714	ldr	x1, [x19, #0x28]
0000000000205718	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000020571c	mov	x0, x19
0000000000205720	ldp	x29, x30, [sp, #0x10]
0000000000205724	ldp	x20, x19, [sp], #0x20
0000000000205728	b	__ZN11UndoCommandD2Ev
```

