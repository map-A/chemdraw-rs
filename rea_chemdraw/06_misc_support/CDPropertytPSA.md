# 类反汇编规范：`CDPropertytPSA`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDPropertytPSA::CDPropertytPSA()` | 40 | Complex |
| `CDPropertytPSA::CDPropertytPSA()` | 1 | Trivial/Inline |
| `CDPropertytPSA::GetPropertyType() const` | 2 | Trivial/Inline |
| `CDPropertytPSA::UpdateSelf()` | 46 | Complex |
| `CDPropertytPSA::~CDPropertytPSA()` | 1 | Trivial/Inline |
| `CDPropertytPSA::~CDPropertytPSA()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDPropertytPSA::UpdateSelf()`

- **符号原名**：`__ZN14CDPropertytPSA10UpdateSelfEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
0000000000483504	sub	sp, sp, #0x90
0000000000483508	stp	x20, x19, [sp, #0x70]
000000000048350c	stp	x29, x30, [sp, #0x80]
0000000000483510	add	x29, sp, #0x80
0000000000483514	mov	x19, x0
0000000000483518	bl	__ZN17LocatableServiceTI18PhysicalPropertiesE10GetServiceEv
000000000048351c	ldr	x1, [x19, #0x60]
0000000000483520	sub	x8, x29, #0x28
0000000000483524	bl	__ZNK18PhysicalProperties21CalculateTPSAAsStringERK11CdSelection
0000000000483528	mov	x8, sp
000000000048352c	mov	x0, x19
0000000000483530	bl	__ZNK21ChemicalPropertyValue22GetDefaultCaptionStyleEv
0000000000483534	add	x0, sp, #0x28
0000000000483538	sub	x1, x29, #0x28
000000000048353c	mov	x2, sp
0000000000483540	bl	__ZN17StyledCaptionTextC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement
0000000000483544	add	x1, sp, #0x28
0000000000483548	mov	x0, x19
000000000048354c	bl	__ZN21ChemicalPropertyValue16SetPropertyValueERK17StyledCaptionText
0000000000483550	ldr	x0, [sp, #0x40]
0000000000483554	cbz	x0, 0x483560
0000000000483558	str	x0, [sp, #0x48]
000000000048355c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000483560	ldrsb	w8, [sp, #0x3f]
0000000000483564	tbz	w8, #0x1f, 0x483570
0000000000483568	ldr	x0, [sp, #0x28]
000000000048356c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000483570	ldursb	w8, [x29, #-0x11]
0000000000483574	tbz	w8, #0x1f, 0x483580
0000000000483578	ldur	x0, [x29, #-0x28]
000000000048357c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000483580	ldp	x29, x30, [sp, #0x80]
0000000000483584	ldp	x20, x19, [sp, #0x70]
0000000000483588	add	sp, sp, #0x90
000000000048358c	ret
0000000000483590	mov	x19, x0
0000000000483594	add	x0, sp, #0x28
0000000000483598	bl	__ZN17StyledCaptionTextD1Ev
000000000048359c	b	0x4835a4
00000000004835a0	mov	x19, x0
00000000004835a4	ldursb	w8, [x29, #-0x11]
00000000004835a8	tbz	w8, #0x1f, 0x4835b4
00000000004835ac	ldur	x0, [x29, #-0x28]
00000000004835b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004835b4	mov	x0, x19
00000000004835b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPropertytPSA::CDPropertytPSA()`

- **符号原名**：`__ZN14CDPropertytPSAC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
0000000000483458	sub	sp, sp, #0x40
000000000048345c	stp	x20, x19, [sp, #0x20]
0000000000483460	stp	x29, x30, [sp, #0x30]
0000000000483464	add	x29, sp, #0x30
0000000000483468	mov	x19, x0
000000000048346c	bl	__ZN21ChemicalPropertyValueC2Ev
0000000000483470	adrp	x8, 550 ; 0x6a9000
0000000000483474	add	x8, x8, #0x588
0000000000483478	str	x8, [x0]
000000000048347c	adrp	x1, 432 ; 0x633000
0000000000483480	add	x1, x1, #0xac8 ; literal pool for: "tPSA: "
0000000000483484	add	x0, sp, #0x8
0000000000483488	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000048348c	add	x1, sp, #0x8
0000000000483490	mov	x0, x19
0000000000483494	bl	__ZN21ChemicalPropertyValue15SetPropertyNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000483498	ldrsb	w8, [sp, #0x1f]
000000000048349c	tbz	w8, #0x1f, 0x4834a8
00000000004834a0	ldr	x0, [sp, #0x8]
00000000004834a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004834a8	mov	x0, x19
00000000004834ac	mov	w1, #0xbc4
00000000004834b0	bl	__ZN21ChemicalPropertyValue13SetPropertyIDE10CDXDatumID
00000000004834b4	mov	x0, x19
00000000004834b8	ldp	x29, x30, [sp, #0x30]
00000000004834bc	ldp	x20, x19, [sp, #0x20]
00000000004834c0	add	sp, sp, #0x40
00000000004834c4	ret
00000000004834c8	b	0x4834e4
00000000004834cc	mov	x20, x0
00000000004834d0	ldrsb	w8, [sp, #0x1f]
00000000004834d4	tbz	w8, #0x1f, 0x4834e8
00000000004834d8	ldr	x0, [sp, #0x8]
00000000004834dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004834e0	b	0x4834e8
00000000004834e4	mov	x20, x0
00000000004834e8	mov	x0, x19
00000000004834ec	bl	__ZN21ChemicalPropertyValueD2Ev
00000000004834f0	mov	x0, x20
00000000004834f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPropertytPSA::~CDPropertytPSA()`

- **符号原名**：`__ZN14CDPropertytPSAD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004835c0	stp	x29, x30, [sp, #-0x10]!
00000000004835c4	mov	x29, sp
00000000004835c8	bl	__ZN21ChemicalPropertyValueD2Ev
00000000004835cc	ldp	x29, x30, [sp], #0x10
00000000004835d0	b	0x5759a4 ; symbol stub for: __ZdlPv
```

