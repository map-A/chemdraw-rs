# 类反汇编规范：`CDPropertyCMR`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDPropertyCMR::CDPropertyCMR()` | 40 | Complex |
| `CDPropertyCMR::CDPropertyCMR()` | 1 | Trivial/Inline |
| `CDPropertyCMR::GetPropertyType() const` | 2 | Trivial/Inline |
| `CDPropertyCMR::UpdateSelf()` | 46 | Complex |
| `CDPropertyCMR::~CDPropertyCMR()` | 1 | Trivial/Inline |
| `CDPropertyCMR::~CDPropertyCMR()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDPropertyCMR::UpdateSelf()`

- **符号原名**：`__ZN13CDPropertyCMR10UpdateSelfEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
00000000003ac7c8	sub	sp, sp, #0x90
00000000003ac7cc	stp	x20, x19, [sp, #0x70]
00000000003ac7d0	stp	x29, x30, [sp, #0x80]
00000000003ac7d4	add	x29, sp, #0x80
00000000003ac7d8	mov	x19, x0
00000000003ac7dc	bl	__ZN17LocatableServiceTI18PhysicalPropertiesE10GetServiceEv
00000000003ac7e0	ldr	x1, [x19, #0x60]
00000000003ac7e4	sub	x8, x29, #0x28
00000000003ac7e8	bl	__ZNK18PhysicalProperties20CalculateCMRAsStringERK11CdSelection
00000000003ac7ec	mov	x8, sp
00000000003ac7f0	mov	x0, x19
00000000003ac7f4	bl	__ZNK21ChemicalPropertyValue22GetDefaultCaptionStyleEv
00000000003ac7f8	add	x0, sp, #0x28
00000000003ac7fc	sub	x1, x29, #0x28
00000000003ac800	mov	x2, sp
00000000003ac804	bl	__ZN17StyledCaptionTextC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement
00000000003ac808	add	x1, sp, #0x28
00000000003ac80c	mov	x0, x19
00000000003ac810	bl	__ZN21ChemicalPropertyValue16SetPropertyValueERK17StyledCaptionText
00000000003ac814	ldr	x0, [sp, #0x40]
00000000003ac818	cbz	x0, 0x3ac824
00000000003ac81c	str	x0, [sp, #0x48]
00000000003ac820	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ac824	ldrsb	w8, [sp, #0x3f]
00000000003ac828	tbz	w8, #0x1f, 0x3ac834
00000000003ac82c	ldr	x0, [sp, #0x28]
00000000003ac830	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ac834	ldursb	w8, [x29, #-0x11]
00000000003ac838	tbz	w8, #0x1f, 0x3ac844
00000000003ac83c	ldur	x0, [x29, #-0x28]
00000000003ac840	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ac844	ldp	x29, x30, [sp, #0x80]
00000000003ac848	ldp	x20, x19, [sp, #0x70]
00000000003ac84c	add	sp, sp, #0x90
00000000003ac850	ret
00000000003ac854	mov	x19, x0
00000000003ac858	add	x0, sp, #0x28
00000000003ac85c	bl	__ZN17StyledCaptionTextD1Ev
00000000003ac860	b	0x3ac868
00000000003ac864	mov	x19, x0
00000000003ac868	ldursb	w8, [x29, #-0x11]
00000000003ac86c	tbz	w8, #0x1f, 0x3ac878
00000000003ac870	ldur	x0, [x29, #-0x28]
00000000003ac874	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ac878	mov	x0, x19
00000000003ac87c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPropertyCMR::CDPropertyCMR()`

- **符号原名**：`__ZN13CDPropertyCMRC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000003ac71c	sub	sp, sp, #0x40
00000000003ac720	stp	x20, x19, [sp, #0x20]
00000000003ac724	stp	x29, x30, [sp, #0x30]
00000000003ac728	add	x29, sp, #0x30
00000000003ac72c	mov	x19, x0
00000000003ac730	bl	__ZN21ChemicalPropertyValueC2Ev
00000000003ac734	adrp	x8, 757 ; 0x6a1000
00000000003ac738	add	x8, x8, #0x6f8
00000000003ac73c	str	x8, [x0]
00000000003ac740	adrp	x1, 643 ; 0x62f000
00000000003ac744	add	x1, x1, #0xb92 ; literal pool for: "CMR: "
00000000003ac748	add	x0, sp, #0x8
00000000003ac74c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003ac750	add	x1, sp, #0x8
00000000003ac754	mov	x0, x19
00000000003ac758	bl	__ZN21ChemicalPropertyValue15SetPropertyNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003ac75c	ldrsb	w8, [sp, #0x1f]
00000000003ac760	tbz	w8, #0x1f, 0x3ac76c
00000000003ac764	ldr	x0, [sp, #0x8]
00000000003ac768	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ac76c	mov	x0, x19
00000000003ac770	mov	w1, #0xbc6
00000000003ac774	bl	__ZN21ChemicalPropertyValue13SetPropertyIDE10CDXDatumID
00000000003ac778	mov	x0, x19
00000000003ac77c	ldp	x29, x30, [sp, #0x30]
00000000003ac780	ldp	x20, x19, [sp, #0x20]
00000000003ac784	add	sp, sp, #0x40
00000000003ac788	ret
00000000003ac78c	b	0x3ac7a8
00000000003ac790	mov	x20, x0
00000000003ac794	ldrsb	w8, [sp, #0x1f]
00000000003ac798	tbz	w8, #0x1f, 0x3ac7ac
00000000003ac79c	ldr	x0, [sp, #0x8]
00000000003ac7a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ac7a4	b	0x3ac7ac
00000000003ac7a8	mov	x20, x0
00000000003ac7ac	mov	x0, x19
00000000003ac7b0	bl	__ZN21ChemicalPropertyValueD2Ev
00000000003ac7b4	mov	x0, x20
00000000003ac7b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPropertyCMR::~CDPropertyCMR()`

- **符号原名**：`__ZN13CDPropertyCMRD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003ac884	stp	x29, x30, [sp, #-0x10]!
00000000003ac888	mov	x29, sp
00000000003ac88c	bl	__ZN21ChemicalPropertyValueD2Ev
00000000003ac890	ldp	x29, x30, [sp], #0x10
00000000003ac894	b	0x5759a4 ; symbol stub for: __ZdlPv
```

