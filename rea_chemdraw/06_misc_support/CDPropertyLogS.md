# 类反汇编规范：`CDPropertyLogS`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDPropertyLogS::CDPropertyLogS()` | 40 | Complex |
| `CDPropertyLogS::CDPropertyLogS()` | 1 | Trivial/Inline |
| `CDPropertyLogS::GetPropertyType() const` | 2 | Trivial/Inline |
| `CDPropertyLogS::UpdateSelf()` | 48 | Complex |
| `CDPropertyLogS::~CDPropertyLogS()` | 1 | Trivial/Inline |
| `CDPropertyLogS::~CDPropertyLogS()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDPropertyLogS::UpdateSelf()`

- **符号原名**：`__ZN14CDPropertyLogS10UpdateSelfEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
00000000004bbb38	sub	sp, sp, #0x90
00000000004bbb3c	stp	x20, x19, [sp, #0x70]
00000000004bbb40	stp	x29, x30, [sp, #0x80]
00000000004bbb44	add	x29, sp, #0x80
00000000004bbb48	mov	x19, x0
00000000004bbb4c	bl	__ZN17LocatableServiceTI18PhysicalPropertiesE10GetServiceEv
00000000004bbb50	ldr	x1, [x19, #0x60]
00000000004bbb54	ldr	x8, [x0]
00000000004bbb58	ldr	x9, [x8, #0x40]
00000000004bbb5c	sub	x8, x29, #0x28
00000000004bbb60	blr	x9
00000000004bbb64	mov	x8, sp
00000000004bbb68	mov	x0, x19
00000000004bbb6c	bl	__ZNK21ChemicalPropertyValue22GetDefaultCaptionStyleEv
00000000004bbb70	add	x0, sp, #0x28
00000000004bbb74	sub	x1, x29, #0x28
00000000004bbb78	mov	x2, sp
00000000004bbb7c	bl	__ZN17StyledCaptionTextC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement
00000000004bbb80	add	x1, sp, #0x28
00000000004bbb84	mov	x0, x19
00000000004bbb88	bl	__ZN21ChemicalPropertyValue16SetPropertyValueERK17StyledCaptionText
00000000004bbb8c	ldr	x0, [sp, #0x40]
00000000004bbb90	cbz	x0, 0x4bbb9c
00000000004bbb94	str	x0, [sp, #0x48]
00000000004bbb98	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bbb9c	ldrsb	w8, [sp, #0x3f]
00000000004bbba0	tbz	w8, #0x1f, 0x4bbbac
00000000004bbba4	ldr	x0, [sp, #0x28]
00000000004bbba8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bbbac	ldursb	w8, [x29, #-0x11]
00000000004bbbb0	tbz	w8, #0x1f, 0x4bbbbc
00000000004bbbb4	ldur	x0, [x29, #-0x28]
00000000004bbbb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bbbbc	ldp	x29, x30, [sp, #0x80]
00000000004bbbc0	ldp	x20, x19, [sp, #0x70]
00000000004bbbc4	add	sp, sp, #0x90
00000000004bbbc8	ret
00000000004bbbcc	mov	x19, x0
00000000004bbbd0	add	x0, sp, #0x28
00000000004bbbd4	bl	__ZN17StyledCaptionTextD1Ev
00000000004bbbd8	b	0x4bbbe0
00000000004bbbdc	mov	x19, x0
00000000004bbbe0	ldursb	w8, [x29, #-0x11]
00000000004bbbe4	tbz	w8, #0x1f, 0x4bbbf0
00000000004bbbe8	ldur	x0, [x29, #-0x28]
00000000004bbbec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bbbf0	mov	x0, x19
00000000004bbbf4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPropertyLogS::CDPropertyLogS()`

- **符号原名**：`__ZN14CDPropertyLogSC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000004bba8c	sub	sp, sp, #0x40
00000000004bba90	stp	x20, x19, [sp, #0x20]
00000000004bba94	stp	x29, x30, [sp, #0x30]
00000000004bba98	add	x29, sp, #0x30
00000000004bba9c	mov	x19, x0
00000000004bbaa0	bl	__ZN21ChemicalPropertyValueC2Ev
00000000004bbaa4	adrp	x8, 498 ; 0x6ad000
00000000004bbaa8	add	x8, x8, #0xb0
00000000004bbaac	str	x8, [x0]
00000000004bbab0	adrp	x1, 376 ; 0x633000
00000000004bbab4	add	x1, x1, #0xacf ; literal pool for: "LogS: "
00000000004bbab8	add	x0, sp, #0x8
00000000004bbabc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004bbac0	add	x1, sp, #0x8
00000000004bbac4	mov	x0, x19
00000000004bbac8	bl	__ZN21ChemicalPropertyValue15SetPropertyNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004bbacc	ldrsb	w8, [sp, #0x1f]
00000000004bbad0	tbz	w8, #0x1f, 0x4bbadc
00000000004bbad4	ldr	x0, [sp, #0x8]
00000000004bbad8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bbadc	mov	x0, x19
00000000004bbae0	mov	w1, #0xbc7
00000000004bbae4	bl	__ZN21ChemicalPropertyValue13SetPropertyIDE10CDXDatumID
00000000004bbae8	mov	x0, x19
00000000004bbaec	ldp	x29, x30, [sp, #0x30]
00000000004bbaf0	ldp	x20, x19, [sp, #0x20]
00000000004bbaf4	add	sp, sp, #0x40
00000000004bbaf8	ret
00000000004bbafc	b	0x4bbb18
00000000004bbb00	mov	x20, x0
00000000004bbb04	ldrsb	w8, [sp, #0x1f]
00000000004bbb08	tbz	w8, #0x1f, 0x4bbb1c
00000000004bbb0c	ldr	x0, [sp, #0x8]
00000000004bbb10	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bbb14	b	0x4bbb1c
00000000004bbb18	mov	x20, x0
00000000004bbb1c	mov	x0, x19
00000000004bbb20	bl	__ZN21ChemicalPropertyValueD2Ev
00000000004bbb24	mov	x0, x20
00000000004bbb28	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPropertyLogS::~CDPropertyLogS()`

- **符号原名**：`__ZN14CDPropertyLogSD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004bbbfc	stp	x29, x30, [sp, #-0x10]!
00000000004bbc00	mov	x29, sp
00000000004bbc04	bl	__ZN21ChemicalPropertyValueD2Ev
00000000004bbc08	ldp	x29, x30, [sp], #0x10
00000000004bbc0c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

