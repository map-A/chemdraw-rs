# 类反汇编规范：`CDPropertyCLogP`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDPropertyCLogP::CDPropertyCLogP()` | 40 | Complex |
| `CDPropertyCLogP::CDPropertyCLogP()` | 1 | Trivial/Inline |
| `CDPropertyCLogP::GetPropertyType() const` | 2 | Trivial/Inline |
| `CDPropertyCLogP::UpdateSelf()` | 46 | Complex |
| `CDPropertyCLogP::~CDPropertyCLogP()` | 1 | Trivial/Inline |
| `CDPropertyCLogP::~CDPropertyCLogP()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDPropertyCLogP::UpdateSelf()`

- **符号原名**：`__ZN15CDPropertyCLogP10UpdateSelfEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
00000000002cb040	sub	sp, sp, #0x90
00000000002cb044	stp	x20, x19, [sp, #0x70]
00000000002cb048	stp	x29, x30, [sp, #0x80]
00000000002cb04c	add	x29, sp, #0x80
00000000002cb050	mov	x19, x0
00000000002cb054	bl	__ZN17LocatableServiceTI18PhysicalPropertiesE10GetServiceEv
00000000002cb058	ldr	x1, [x19, #0x60]
00000000002cb05c	sub	x8, x29, #0x28
00000000002cb060	bl	__ZNK18PhysicalProperties22CalculateCLogPAsStringERK11CdSelection
00000000002cb064	mov	x8, sp
00000000002cb068	mov	x0, x19
00000000002cb06c	bl	__ZNK21ChemicalPropertyValue22GetDefaultCaptionStyleEv
00000000002cb070	add	x0, sp, #0x28
00000000002cb074	sub	x1, x29, #0x28
00000000002cb078	mov	x2, sp
00000000002cb07c	bl	__ZN17StyledCaptionTextC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement
00000000002cb080	add	x1, sp, #0x28
00000000002cb084	mov	x0, x19
00000000002cb088	bl	__ZN21ChemicalPropertyValue16SetPropertyValueERK17StyledCaptionText
00000000002cb08c	ldr	x0, [sp, #0x40]
00000000002cb090	cbz	x0, 0x2cb09c
00000000002cb094	str	x0, [sp, #0x48]
00000000002cb098	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cb09c	ldrsb	w8, [sp, #0x3f]
00000000002cb0a0	tbz	w8, #0x1f, 0x2cb0ac
00000000002cb0a4	ldr	x0, [sp, #0x28]
00000000002cb0a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cb0ac	ldursb	w8, [x29, #-0x11]
00000000002cb0b0	tbz	w8, #0x1f, 0x2cb0bc
00000000002cb0b4	ldur	x0, [x29, #-0x28]
00000000002cb0b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cb0bc	ldp	x29, x30, [sp, #0x80]
00000000002cb0c0	ldp	x20, x19, [sp, #0x70]
00000000002cb0c4	add	sp, sp, #0x90
00000000002cb0c8	ret
00000000002cb0cc	mov	x19, x0
00000000002cb0d0	add	x0, sp, #0x28
00000000002cb0d4	bl	__ZN17StyledCaptionTextD1Ev
00000000002cb0d8	b	0x2cb0e0
00000000002cb0dc	mov	x19, x0
00000000002cb0e0	ldursb	w8, [x29, #-0x11]
00000000002cb0e4	tbz	w8, #0x1f, 0x2cb0f0
00000000002cb0e8	ldur	x0, [x29, #-0x28]
00000000002cb0ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cb0f0	mov	x0, x19
00000000002cb0f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPropertyCLogP::CDPropertyCLogP()`

- **符号原名**：`__ZN15CDPropertyCLogPC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000002caf94	sub	sp, sp, #0x40
00000000002caf98	stp	x20, x19, [sp, #0x20]
00000000002caf9c	stp	x29, x30, [sp, #0x30]
00000000002cafa0	add	x29, sp, #0x30
00000000002cafa4	mov	x19, x0
00000000002cafa8	bl	__ZN21ChemicalPropertyValueC2Ev
00000000002cafac	adrp	x8, 977 ; 0x69b000
00000000002cafb0	add	x8, x8, #0x8d8
00000000002cafb4	str	x8, [x0]
00000000002cafb8	adrp	x1, 863 ; 0x629000
00000000002cafbc	add	x1, x1, #0xdd7 ; literal pool for: "CLogP: "
00000000002cafc0	add	x0, sp, #0x8
00000000002cafc4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002cafc8	add	x1, sp, #0x8
00000000002cafcc	mov	x0, x19
00000000002cafd0	bl	__ZN21ChemicalPropertyValue15SetPropertyNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002cafd4	ldrsb	w8, [sp, #0x1f]
00000000002cafd8	tbz	w8, #0x1f, 0x2cafe4
00000000002cafdc	ldr	x0, [sp, #0x8]
00000000002cafe0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cafe4	mov	x0, x19
00000000002cafe8	mov	w1, #0xbc5
00000000002cafec	bl	__ZN21ChemicalPropertyValue13SetPropertyIDE10CDXDatumID
00000000002caff0	mov	x0, x19
00000000002caff4	ldp	x29, x30, [sp, #0x30]
00000000002caff8	ldp	x20, x19, [sp, #0x20]
00000000002caffc	add	sp, sp, #0x40
00000000002cb000	ret
00000000002cb004	b	0x2cb020
00000000002cb008	mov	x20, x0
00000000002cb00c	ldrsb	w8, [sp, #0x1f]
00000000002cb010	tbz	w8, #0x1f, 0x2cb024
00000000002cb014	ldr	x0, [sp, #0x8]
00000000002cb018	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cb01c	b	0x2cb024
00000000002cb020	mov	x20, x0
00000000002cb024	mov	x0, x19
00000000002cb028	bl	__ZN21ChemicalPropertyValueD2Ev
00000000002cb02c	mov	x0, x20
00000000002cb030	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPropertyCLogP::~CDPropertyCLogP()`

- **符号原名**：`__ZN15CDPropertyCLogPD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002cb0fc	stp	x29, x30, [sp, #-0x10]!
00000000002cb100	mov	x29, sp
00000000002cb104	bl	__ZN21ChemicalPropertyValueD2Ev
00000000002cb108	ldp	x29, x30, [sp], #0x10
00000000002cb10c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

