# 类反汇编规范：`FNEActivationHelperBase`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：37

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FNEActivationHelperBase::FNEActivationHelperBase()` | 64 | Complex |
| `FNEActivationHelperBase::~FNEActivationHelperBase()` | 29 | Medium |
| `FNEActivationHelperBase::~FNEActivationHelperBase()` | 1 | Trivial/Inline |
| `FNEActivationHelperBase::~FNEActivationHelperBase()` | 1 | Trivial/Inline |
| `FNEActivationHelperBase::ActivateOnline(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, UserInfo const&, ProgInfo&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int&, int&)` | 176 | Complex |
| `FNEActivationHelperBase::StoreCurrentActivatedFeatures()` | 32 | Medium |
| `FNEActivationHelperBase::ValidateRecentActivation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, UserInfo const&, ProgInfo&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, FNEActivationHelperBase::ActivationResultDisplay) const` | 510 | Complex |
| `FNEActivationHelperBase::NumToStr(int)` | 29 | Medium |
| `FNEActivationHelperBase::DeactivateOnline(UserInfo const&, ProgInfo const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, int&, int&)` | 350 | Complex |
| `FNEActivationHelperBase::DetectDeactivatedFeatures(UserInfo const&, ProgInfo const&, FNEActivationHelperBase::ActivationResultDisplay) const` | 225 | Complex |
| `FNEActivationHelperBase::ActivateWithFileUpload(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 34 | Complex |
| `FNEActivationHelperBase::GenerateCapabilityRequestFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 122 | Complex |
| `FNEActivationHelperBase::DeactivateWithFileUpload(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 34 | Complex |
| `FNEActivationHelperBase::UpdateLicenseFromServer(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, UserInfo const&, ProgInfo&)` | 105 | Complex |
| `FNEActivationHelperBase::FNEFeatureToBitMaskProductAndLevel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ProdCode&, LevCode&)` | 131 | Complex |
| `FNEActivationHelperBase::IsPreviouslyAvailableFeature(FNELicense const&) const` | 23 | Medium |
| `FNEActivationHelperBase::FNEFeatureToSKUName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 143 | Complex |
| `FNEActivationHelperBase::IsCurrentlyActivatedFeatureName(std::__1::vector<FNELicense, std::__1::allocator<FNELicense>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 3 | Trivial/Inline |
| `FNEActivationHelperBase::FetchLicenseDetails() const` | 55 | Complex |
| `FNEActivationHelperBase::ProcessResponseFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, UserInfo const&, ProgInfo&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, int&, int&)` | 349 | Complex |
| `FNEActivationHelperBase::LoadLicenseFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, UserInfo const&, ProgInfo&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int&, int&)` | 148 | Complex |
| `FNEActivationHelperBase::GetCurrentLicense() const` | 9 | Medium |
| `FNEActivationHelperBase::GetCurrentActivationCode() const` | 21 | Medium |
| `FNEActivationHelperBase::GetCurrentFeatureName() const` | 21 | Medium |
| `FNEActivationHelperBase::GetCurrentTimebomb() const` | 17 | Medium |
| `FNEActivationHelperBase::GetNumberOfFeatures() const` | 14 | Medium |
| `FNEActivationHelperBase::GetNumberOfLicenses() const` | 14 | Medium |
| `FNEActivationHelperBase::IsAvailableFeature(std::__1::vector<FNELicense, std::__1::allocator<FNELicense>> const&, FNELicense const&)` | 23 | Medium |
| `FNEActivationHelperBase::IsAvailableFeatureName(std::__1::vector<FNELicense, std::__1::allocator<FNELicense>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 46 | Complex |
| `FNEActivationHelperBase::FNEActivationCodeToBitMaskProductAndLevel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ProdCode&, LevCode&)` | 160 | Complex |
| `FNEActivationHelperBase::BitMaskToFNEFeature(int)` | 21 | Medium |
| `FNEActivationHelperBase::CheckConnectivityForURL(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 1 | Trivial/Inline |
| `FNEActivationHelperBase::ShowSpecificErrorMessageFromLog() const` | 277 | Complex |
| `FNEActivationHelperBase::CreateModifiedActivationHTMLPage(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 131 | Complex |
| `FNEActivationHelperBase::ShowFNEActivationHelp() const` | 50 | Complex |
| `FNEActivationHelperBase::GetFNOLoginURL() const` | 63 | Complex |
| `FNEActivationHelperBase::WriteHelpFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 121 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FNEActivationHelperBase::ValidateRecentActivation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, UserInfo const&, ProgInfo&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, FNEActivationHelperBase::ActivationResultDisplay) const`

- **符号原名**：`__ZNK23FNEActivationHelperBase24ValidateRecentActivationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK8UserInfoR8ProgInfoS8_NS_23ActivationResultDisplayE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：510 行

```asm
00000000002c2a00	sub	sp, sp, #0x170
00000000002c2a04	stp	x28, x27, [sp, #0x110]
00000000002c2a08	stp	x26, x25, [sp, #0x120]
00000000002c2a0c	stp	x24, x23, [sp, #0x130]
00000000002c2a10	stp	x22, x21, [sp, #0x140]
00000000002c2a14	stp	x20, x19, [sp, #0x150]
00000000002c2a18	stp	x29, x30, [sp, #0x160]
00000000002c2a1c	add	x29, sp, #0x160
00000000002c2a20	mov	x23, x5
00000000002c2a24	mov	x22, x4
00000000002c2a28	str	x3, [sp]
00000000002c2a2c	mov	x24, x2
00000000002c2a30	mov	x21, x1
00000000002c2a34	mov	x20, x0
00000000002c2a38	mov	x25, x8
00000000002c2a3c	stp	xzr, xzr, [x29, #-0x70]
00000000002c2a40	stur	xzr, [x29, #-0x60]
00000000002c2a44	mov	w9, #0x5b
00000000002c2a48	mov	w8, #0x7
00000000002c2a4c	stp	w8, w9, [x29, #-0x78]
00000000002c2a50	stp	xzr, xzr, [x29, #-0x90]
00000000002c2a54	stur	xzr, [x29, #-0x80]
00000000002c2a58	sub	x8, x29, #0xa8
00000000002c2a5c	sub	x1, x29, #0x90
00000000002c2a60	mov	w0, #0x1
00000000002c2a64	mov	x2, #0x0
00000000002c2a68	mov	w3, #0x0
00000000002c2a6c	bl	__ZN13FNEActivation30GetActivatedLicensesOrFeaturesEbPNSt3__16vectorI10FNELicenseNS0_9allocatorIS2_EEEEPKcb
00000000002c2a70	ldp	x26, x8, [x29, #-0x90]
00000000002c2a74	cmp	x26, x8
00000000002c2a78	b.eq	0x2c2b0c
00000000002c2a7c	adrp	x27, 871 ; 0x629000
00000000002c2a80	add	x27, x27, #0x8f ; literal pool for: "Unrecognized feature: "
00000000002c2a84	sub	x1, x29, #0x74
00000000002c2a88	sub	x2, x29, #0x78
00000000002c2a8c	mov	x0, x26
00000000002c2a90	bl	__ZN23FNEActivationHelperBase34FNEFeatureToBitMaskProductAndLevelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER8ProdCodeR7LevCode
00000000002c2a94	cmp	w0, #0x1
00000000002c2a98	b.lt	0x2c2ac4
00000000002c2a9c	ldr	x19, [x20, #0x10]
00000000002c2aa0	ldr	x8, [x20, #0x18]
00000000002c2aa4	cmp	x19, x8
00000000002c2aa8	b.eq	0x2c2b50
00000000002c2aac	mov	x0, x19
00000000002c2ab0	mov	x1, x26
00000000002c2ab4	bl	__ZNK10FNELicenseeqERKS_
00000000002c2ab8	tbnz	w0, #0x0, 0x2c2afc
00000000002c2abc	add	x19, x19, #0x70
00000000002c2ac0	b	0x2c2aa0
00000000002c2ac4	cbz	w23, 0x2c2afc
00000000002c2ac8	add	x8, sp, #0xa0
00000000002c2acc	mov	x0, x27
00000000002c2ad0	mov	x1, x26
00000000002c2ad4	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000002c2ad8	ldr	x8, [x20]
00000000002c2adc	ldr	x8, [x8, #0x18]
00000000002c2ae0	add	x1, sp, #0xa0
00000000002c2ae4	mov	x0, x20
00000000002c2ae8	blr	x8
00000000002c2aec	ldrsb	w8, [sp, #0xb7]
00000000002c2af0	tbz	w8, #0x1f, 0x2c2afc
00000000002c2af4	ldr	x0, [sp, #0xa0]
00000000002c2af8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c2afc	add	x26, x26, #0x70
00000000002c2b00	ldur	x8, [x29, #-0x88]
00000000002c2b04	cmp	x26, x8
00000000002c2b08	b.ne	0x2c2a84
00000000002c2b0c	cmp	w23, #0x3
00000000002c2b10	b.ne	0x2c2c70
00000000002c2b14	ldr	x8, [x20]
00000000002c2b18	ldr	x8, [x8, #0x28]
00000000002c2b1c	mov	x0, x20
00000000002c2b20	blr	x8
00000000002c2b24	tbnz	w0, #0x0, 0x2c2c70
00000000002c2b28	adrp	x1, 871 ; 0x629000
00000000002c2b2c	add	x1, x1, #0xa6 ; literal pool for: "Activation succeeded but no new license was obtained.\nIf this is an activation code for an already activated license then this is expected behavior."
00000000002c2b30	add	x0, sp, #0xa0
00000000002c2b34	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c2b38	ldr	x8, [x20]
00000000002c2b3c	ldr	x8, [x8, #0x18]
00000000002c2b40	add	x1, sp, #0xa0
00000000002c2b44	mov	x0, x20
00000000002c2b48	blr	x8
00000000002c2b4c	b	0x2c2c60
00000000002c2b50	sub	x0, x29, #0x70
00000000002c2b54	mov	x1, x26
00000000002c2b58	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002c2b5c	ldp	w28, w27, [x29, #-0x78]
00000000002c2b60	ldr	x0, [sp]
00000000002c2b64	mov	x1, x27
00000000002c2b68	mov	x2, x28
00000000002c2b6c	bl	__Z13IsValidatedByR8ProgInfo8ProdCode7LevCode
00000000002c2b70	tbz	w0, #0x0, 0x2c2b8c
00000000002c2b74	ldrb	w8, [x26, #0x31]
00000000002c2b78	cbz	w8, 0x2c2c84
00000000002c2b7c	add	x0, x26, #0x38
00000000002c2b80	bl	__Z32FNEGetTimebombFromExpirationDateRK2tm
00000000002c2b84	mov	x19, x0
00000000002c2b88	b	0x2c2c88
00000000002c2b8c	cbz	w23, 0x2c2c70
00000000002c2b90	adrp	x1, 871 ; 0x629000
00000000002c2b94	add	x1, x1, #0x13b ; literal pool for: "While you entered a valid activation code, it is not valid for "
00000000002c2b98	add	x0, sp, #0xa0
00000000002c2b9c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c2ba0	ldrb	w8, [x21, #0x17]
00000000002c2ba4	sxtb	w9, w8
00000000002c2ba8	ldr	x10, [x21, #0x8]
00000000002c2bac	cmp	w9, #0x0
00000000002c2bb0	csel	x19, x10, x8, lt
00000000002c2bb4	add	x1, x19, #0x1
00000000002c2bb8	add	x22, sp, #0x80
00000000002c2bbc	add	x0, sp, #0x80
00000000002c2bc0	add	x2, sp, #0x60
00000000002c2bc4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000002c2bc8	ldrsb	w8, [sp, #0x97]
00000000002c2bcc	ldr	x9, [sp, #0x80]
00000000002c2bd0	cmp	w8, #0x0
00000000002c2bd4	csel	x22, x9, x22, lt
00000000002c2bd8	cbz	x19, 0x2c2bf8
00000000002c2bdc	ldrsb	w8, [x21, #0x17]
00000000002c2be0	ldr	x9, [x21]
00000000002c2be4	cmp	w8, #0x0
00000000002c2be8	csel	x1, x9, x21, lt
00000000002c2bec	mov	x0, x22
00000000002c2bf0	mov	x2, x19
00000000002c2bf4	bl	0x575e9c ; symbol stub for: _memmove
00000000002c2bf8	mov	w8, #0x2e
00000000002c2bfc	strh	w8, [x22, x19]
00000000002c2c00	ldrb	w8, [sp, #0x97]
00000000002c2c04	sxtb	w9, w8
00000000002c2c08	ldp	x10, x11, [sp, #0x80]
00000000002c2c0c	cmp	w9, #0x0
00000000002c2c10	add	x9, sp, #0x80
00000000002c2c14	csel	x1, x10, x9, lt
00000000002c2c18	csel	x2, x11, x8, lt
00000000002c2c1c	add	x0, sp, #0xa0
00000000002c2c20	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002c2c24	ldrsb	w8, [sp, #0x97]
00000000002c2c28	tbz	w8, #0x1f, 0x2c2c34
00000000002c2c2c	ldr	x0, [sp, #0x80]
00000000002c2c30	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c2c34	adrp	x1, 871 ; 0x629000
00000000002c2c38	add	x1, x1, #0x17b ; literal pool for: "  You will need to activate again using a suitable activation code."
00000000002c2c3c	add	x0, sp, #0xa0
00000000002c2c40	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002c2c44	ldr	x8, [x20]
00000000002c2c48	ldr	x8, [x8, #0x10]
00000000002c2c4c	add	x1, sp, #0xa0
00000000002c2c50	mov	x0, x20
00000000002c2c54	mov	w2, #0x1
00000000002c2c58	mov	w3, #0x1
00000000002c2c5c	blr	x8
00000000002c2c60	ldrsb	w8, [sp, #0xb7]
00000000002c2c64	tbz	w8, #0x1f, 0x2c2c70
00000000002c2c68	ldr	x0, [sp, #0xa0]
00000000002c2c6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c2c70	adrp	x1, 850 ; 0x614000
00000000002c2c74	add	x1, x1, #0xcff ; literal pool for: ""
00000000002c2c78	mov	x0, x25
00000000002c2c7c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c2c80	b	0x2c3040
00000000002c2c84	mov	x19, #0x0
00000000002c2c88	ldrsb	w8, [x26, #0x2f]
00000000002c2c8c	tbnz	w8, #0x1f, 0x2c2cac
00000000002c2c90	and	x8, x8, #0xff
00000000002c2c94	cbz	x8, 0x2c2cb4
00000000002c2c98	adrp	x1, 850 ; 0x614000
00000000002c2c9c	add	x1, x1, #0xcff ; literal pool for: ""
00000000002c2ca0	add	x0, sp, #0xa0
00000000002c2ca4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c2ca8	b	0x2c2cdc
00000000002c2cac	ldr	x8, [x26, #0x20]
00000000002c2cb0	cbnz	x8, 0x2c2c98
00000000002c2cb4	ldrsb	w8, [x22, #0x17]
00000000002c2cb8	tbnz	w8, #0x1f, 0x2c2cd0
00000000002c2cbc	ldr	q0, [x22]
00000000002c2cc0	str	q0, [sp, #0xa0]
00000000002c2cc4	ldr	x8, [x22, #0x10]
00000000002c2cc8	str	x8, [sp, #0xb0]
00000000002c2ccc	b	0x2c2cdc
00000000002c2cd0	ldp	x1, x2, [x22]
00000000002c2cd4	add	x0, sp, #0xa0
00000000002c2cd8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002c2cdc	add	x3, sp, #0xa0
00000000002c2ce0	mov	w0, #0x0
00000000002c2ce4	mov	x1, x27
00000000002c2ce8	mov	x2, x28
00000000002c2cec	mov	x4, x24
00000000002c2cf0	mov	x5, x19
00000000002c2cf4	bl	__Z16SaveSecurityKeysb8ProdCode7LevCodeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERK8UserInfox
00000000002c2cf8	ldrsb	w8, [sp, #0xb7]
00000000002c2cfc	tbz	w8, #0x1f, 0x2c2d08
00000000002c2d00	ldr	x0, [sp, #0xa0]
00000000002c2d04	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c2d08	sub	x1, x29, #0xa8
00000000002c2d0c	mov	x0, x24
00000000002c2d10	bl	__Z17SaveCachedLicensePK8UserInfoPNSt3__16vectorI10FNELicenseNS2_9allocatorIS4_EEEE
00000000002c2d14	tst	w23, #0xfffffffd
00000000002c2d18	b.eq	0x2c3028
00000000002c2d1c	add	x8, sp, #0xa0
00000000002c2d20	sub	x0, x29, #0x70
00000000002c2d24	bl	__ZN23FNEActivationHelperBase19FNEFeatureToSKUNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002c2d28	ldrb	w8, [sp, #0xb7]
00000000002c2d2c	sxtb	w9, w8
00000000002c2d30	ldr	x10, [sp, #0xa8]
00000000002c2d34	cmp	w9, #0x0
00000000002c2d38	csel	x2, x10, x8, lt
00000000002c2d3c	ldrb	w10, [x21, #0x17]
00000000002c2d40	sxtb	w9, w10
00000000002c2d44	ldr	x11, [x21, #0x8]
00000000002c2d48	cmp	w9, #0x0
00000000002c2d4c	csel	x10, x11, x10, lt
00000000002c2d50	cmp	x2, x10
00000000002c2d54	b.ne	0x2c2da0
00000000002c2d58	ldr	x10, [x21]
00000000002c2d5c	cmp	w9, #0x0
00000000002c2d60	csel	x1, x10, x21, lt
00000000002c2d64	tbnz	w8, #0x7, 0x2c2d94
00000000002c2d68	cbz	x2, 0x2c2fa0
00000000002c2d6c	add	x9, sp, #0xa0
00000000002c2d70	ldrb	w10, [x9]
00000000002c2d74	ldrb	w11, [x1]
00000000002c2d78	cmp	w10, w11
00000000002c2d7c	b.ne	0x2c2da0
00000000002c2d80	add	x9, x9, #0x1
00000000002c2d84	add	x1, x1, #0x1
00000000002c2d88	subs	x8, x8, #0x1
00000000002c2d8c	b.ne	0x2c2d70
00000000002c2d90	b	0x2c2fa0
00000000002c2d94	ldr	x0, [sp, #0xa0]
00000000002c2d98	bl	0x575e84 ; symbol stub for: _memcmp
00000000002c2d9c	cbz	w0, 0x2c2fa0
00000000002c2da0	adrp	x8, 965 ; 0x687000
00000000002c2da4	add	x8, x8, #0x270
00000000002c2da8	ldr	x23, [x8]
00000000002c2dac	mov	x0, x23
00000000002c2db0	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c2db4	mov	x24, x0
00000000002c2db8	ldursb	w8, [x29, #-0x59]
00000000002c2dbc	and	x19, x8, #0xff
00000000002c2dc0	tbnz	w8, #0x1f, 0x2c2ddc
00000000002c2dc4	cmp	x24, x19
00000000002c2dc8	b.ne	0x2c2e04
00000000002c2dcc	cmn	x24, #0x1
00000000002c2dd0	b.eq	0x2c3090
00000000002c2dd4	sub	x0, x29, #0x70
00000000002c2dd8	b	0x2c2df4
00000000002c2ddc	ldur	x8, [x29, #-0x68]
00000000002c2de0	cmp	x24, x8
00000000002c2de4	b.ne	0x2c2e04
; ... (truncated 260 instructions)
```

### `FNEActivationHelperBase::DeactivateOnline(UserInfo const&, ProgInfo const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, int&, int&)`

- **符号原名**：`__ZN23FNEActivationHelperBase16DeactivateOnlineERK8UserInfoRK8ProgInfoRKNSt3__112basic_stringIcNS6_11char_traitsIcEENS6_9allocatorIcEEEERSC_RiSG_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：350 行

```asm
00000000002c326c	sub	sp, sp, #0x140
00000000002c3270	stp	x28, x27, [sp, #0xe0]
00000000002c3274	stp	x26, x25, [sp, #0xf0]
00000000002c3278	stp	x24, x23, [sp, #0x100]
00000000002c327c	stp	x22, x21, [sp, #0x110]
00000000002c3280	stp	x20, x19, [sp, #0x120]
00000000002c3284	stp	x29, x30, [sp, #0x130]
00000000002c3288	add	x29, sp, #0x130
00000000002c328c	mov	x23, x6
00000000002c3290	mov	x24, x5
00000000002c3294	mov	x21, x4
00000000002c3298	mov	x25, x3
00000000002c329c	mov	x22, x1
00000000002c32a0	mov	x20, x0
00000000002c32a4	mov	x19, x8
00000000002c32a8	adrp	x8, 951 ; 0x67a000
00000000002c32ac	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002c32b0	ldr	x8, [x8]
00000000002c32b4	stur	x8, [x29, #-0x58]
00000000002c32b8	adrp	x26, 849 ; 0x614000
00000000002c32bc	add	x26, x26, #0xcff ; literal pool for: ""
00000000002c32c0	mov	x0, x19
00000000002c32c4	mov	x1, x26
00000000002c32c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c32cc	mov	x0, x21
00000000002c32d0	mov	x1, x26
00000000002c32d4	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002c32d8	add	x26, sp, #0x98
00000000002c32dc	stp	xzr, xzr, [sp, #0x68]
00000000002c32e0	str	xzr, [sp, #0x78]
00000000002c32e4	str	xzr, [sp, #0x60]
00000000002c32e8	mov	x0, x20
00000000002c32ec	bl	__ZN23FNEActivationHelperBase29StoreCurrentActivatedFeaturesEv
00000000002c32f0	add	x27, sp, #0x98
00000000002c32f4	add	x8, sp, #0x98
00000000002c32f8	add	x0, sp, #0x60
00000000002c32fc	add	x5, sp, #0x64
00000000002c3300	mov	x2, x25
00000000002c3304	mov	w3, #0x0
00000000002c3308	mov	w1, #0x1
00000000002c330c	mov	x4, #0x0
00000000002c3310	bl	__ZN13FNEActivation17PerformActivationERibRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEiPKcPi
00000000002c3314	add	x0, sp, #0x68
00000000002c3318	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE13__vdeallocateEv
00000000002c331c	ldr	q0, [x26]
00000000002c3320	stur	q0, [sp, #0x68]
00000000002c3324	ldr	x8, [sp, #0xa8]
00000000002c3328	str	x8, [sp, #0x78]
00000000002c332c	stp	xzr, xzr, [sp, #0x98]
00000000002c3330	str	xzr, [sp, #0xa8]
00000000002c3334	str	x27, [sp, #0x48]
00000000002c3338	add	x0, sp, #0x48
00000000002c333c	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c3340	ldr	w8, [sp, #0x60]
00000000002c3344	cmp	w8, #0x0
00000000002c3348	csel	w9, w8, wzr, gt
00000000002c334c	str	w9, [x24]
00000000002c3350	ldr	w9, [sp, #0x64]
00000000002c3354	str	w9, [x23]
00000000002c3358	tbnz	w8, #0x1f, 0x2c33a4
00000000002c335c	ldr	w8, [x20, #0x8]
00000000002c3360	cmp	w8, #0x3
00000000002c3364	csinc	w3, w8, wzr, ne
00000000002c3368	mov	x0, x20
00000000002c336c	mov	x1, x22
00000000002c3370	bl	__ZNK23FNEActivationHelperBase25DetectDeactivatedFeaturesERK8UserInfoRK8ProgInfoNS_23ActivationResultDisplayE
00000000002c3374	mov	x22, x0
00000000002c3378	ldr	w8, [sp, #0x60]
00000000002c337c	cmp	w8, #0x1
00000000002c3380	b.lt	0x2c33a8
00000000002c3384	ldr	x8, [sp, #0x68]
00000000002c3388	add	x1, x8, #0x18
00000000002c338c	mov	x0, x19
00000000002c3390	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002c3394	ldr	x1, [sp, #0x68]
00000000002c3398	mov	x0, x21
00000000002c339c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002c33a0	b	0x2c33a8
00000000002c33a4	mov	w22, #0x0
00000000002c33a8	strb	wzr, [x20, #0xb0]
00000000002c33ac	ldr	w8, [x20, #0x8]
00000000002c33b0	cbz	w8, 0x2c36c8
00000000002c33b4	stp	xzr, xzr, [sp, #0x48]
00000000002c33b8	str	xzr, [sp, #0x58]
00000000002c33bc	stp	xzr, xzr, [sp, #0x30]
00000000002c33c0	str	xzr, [sp, #0x40]
00000000002c33c4	ldr	w9, [sp, #0x60]
00000000002c33c8	cmp	w9, #0x1
00000000002c33cc	b.lt	0x2c3450
00000000002c33d0	cbz	w22, 0x2c3480
00000000002c33d4	str	x9, [sp]
00000000002c33d8	adrp	x2, 858 ; 0x61d000
00000000002c33dc	add	x2, x2, #0x84f ; literal pool for: "%d"
00000000002c33e0	add	x0, sp, #0x98
00000000002c33e4	mov	w1, #0x40
00000000002c33e8	bl	0x576244 ; symbol stub for: _snprintf
00000000002c33ec	add	x0, sp, #0x10
00000000002c33f0	add	x1, sp, #0x98
00000000002c33f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c33f8	adrp	x2, 869 ; 0x628000
00000000002c33fc	add	x2, x2, #0xe96 ; literal pool for: "Deactivation succeeded. Activated licenses remaining: "
00000000002c3400	add	x0, sp, #0x10
00000000002c3404	mov	x1, #0x0
00000000002c3408	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000002c340c	ldp	x21, x8, [x0]
00000000002c3410	str	x8, [sp, #0x80]
00000000002c3414	ldur	x8, [x0, #0xf]
00000000002c3418	stur	x8, [sp, #0x87]
00000000002c341c	ldrb	w22, [x0, #0x17]
00000000002c3420	stp	xzr, xzr, [x0, #0x8]
00000000002c3424	str	xzr, [x0]
00000000002c3428	ldrsb	w8, [sp, #0x5f]
00000000002c342c	tbz	w8, #0x1f, 0x2c3438
00000000002c3430	ldr	x0, [sp, #0x48]
00000000002c3434	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c3438	ldr	x8, [sp, #0x80]
00000000002c343c	stp	x21, x8, [sp, #0x48]
00000000002c3440	ldur	x8, [sp, #0x87]
00000000002c3444	stur	x8, [sp, #0x57]
00000000002c3448	strb	w22, [sp, #0x5f]
00000000002c344c	b	0x2c34f8
00000000002c3450	cbnz	w9, 0x2c3558
00000000002c3454	cmp	w22, #0x0
00000000002c3458	add	x8, sp, #0x30
00000000002c345c	add	x9, sp, #0x48
00000000002c3460	csel	x0, x9, x8, ne
00000000002c3464	adrp	x8, 869 ; 0x628000
00000000002c3468	add	x8, x8, #0xf2f ; literal pool for: "However there are NO activated licenses remaining."
00000000002c346c	adrp	x9, 869 ; 0x628000
00000000002c3470	add	x9, x9, #0xeec ; literal pool for: "Deactivation succeeded. There are NO activated licenses remaining."
00000000002c3474	csel	x1, x9, x8, ne
00000000002c3478	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002c347c	b	0x2c3508
00000000002c3480	str	x9, [sp]
00000000002c3484	adrp	x2, 858 ; 0x61d000
00000000002c3488	add	x2, x2, #0x84f ; literal pool for: "%d"
00000000002c348c	add	x0, sp, #0x98
00000000002c3490	mov	w1, #0x40
00000000002c3494	bl	0x576244 ; symbol stub for: _snprintf
00000000002c3498	add	x0, sp, #0x10
00000000002c349c	add	x1, sp, #0x98
00000000002c34a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c34a4	adrp	x2, 869 ; 0x628000
00000000002c34a8	add	x2, x2, #0xecd ; literal pool for: "Activated licenses remaining: "
00000000002c34ac	add	x0, sp, #0x10
00000000002c34b0	mov	x1, #0x0
00000000002c34b4	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000002c34b8	ldp	x21, x8, [x0]
00000000002c34bc	str	x8, [sp, #0x80]
00000000002c34c0	ldur	x8, [x0, #0xf]
00000000002c34c4	stur	x8, [sp, #0x87]
00000000002c34c8	ldrb	w22, [x0, #0x17]
00000000002c34cc	stp	xzr, xzr, [x0, #0x8]
00000000002c34d0	str	xzr, [x0]
00000000002c34d4	ldrsb	w8, [sp, #0x47]
00000000002c34d8	tbz	w8, #0x1f, 0x2c34e4
00000000002c34dc	ldr	x0, [sp, #0x30]
00000000002c34e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c34e4	ldr	x8, [sp, #0x80]
00000000002c34e8	stp	x21, x8, [sp, #0x30]
00000000002c34ec	ldur	x8, [sp, #0x87]
00000000002c34f0	stur	x8, [sp, #0x3f]
00000000002c34f4	strb	w22, [sp, #0x47]
00000000002c34f8	ldrsb	w8, [sp, #0x27]
00000000002c34fc	tbz	w8, #0x1f, 0x2c3508
00000000002c3500	ldr	x0, [sp, #0x10]
00000000002c3504	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c3508	ldr	w8, [sp, #0x60]
00000000002c350c	tbnz	w8, #0x1f, 0x2c3554
00000000002c3510	ldrb	w8, [sp, #0x5f]
00000000002c3514	sxtb	w9, w8
00000000002c3518	ldr	x10, [sp, #0x50]
00000000002c351c	cmp	w9, #0x0
00000000002c3520	csel	x8, x10, x8, lt
00000000002c3524	cbz	x8, 0x2c3600
00000000002c3528	ldr	w8, [x20, #0x8]
00000000002c352c	cmp	w8, #0x2
00000000002c3530	b.eq	0x2c36a8
00000000002c3534	ldr	x8, [x20]
00000000002c3538	ldr	x8, [x8, #0x10]
00000000002c353c	add	x1, sp, #0x48
00000000002c3540	mov	x0, x20
00000000002c3544	mov	w2, #0x1
00000000002c3548	mov	w3, #0x1
00000000002c354c	blr	x8
00000000002c3550	b	0x2c36a8
00000000002c3554	ldr	w8, [x20, #0x8]
00000000002c3558	cmp	w8, #0x1
00000000002c355c	b.eq	0x2c36a8
00000000002c3560	ldr	x8, [x20]
00000000002c3564	ldr	x8, [x8, #0x28]
00000000002c3568	mov	x0, x20
00000000002c356c	blr	x8
00000000002c3570	tbnz	w0, #0x0, 0x2c36a8
00000000002c3574	ldr	w8, [sp, #0x60]
00000000002c3578	str	x8, [sp]
00000000002c357c	adrp	x2, 858 ; 0x61d000
00000000002c3580	add	x2, x2, #0x84f ; literal pool for: "%d"
00000000002c3584	add	x0, sp, #0x98
00000000002c3588	mov	w1, #0x40
00000000002c358c	bl	0x576244 ; symbol stub for: _snprintf
00000000002c3590	add	x0, sp, #0x80
00000000002c3594	add	x1, sp, #0x98
00000000002c3598	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c359c	adrp	x2, 870 ; 0x629000
00000000002c35a0	add	x2, x2, #0x62 ; literal pool for: "Deactivation failed with error code: "
00000000002c35a4	add	x0, sp, #0x80
00000000002c35a8	mov	x1, #0x0
00000000002c35ac	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000002c35b0	ldr	q0, [x0]
00000000002c35b4	ldr	x8, [x0, #0x10]
00000000002c35b8	str	x8, [sp, #0x20]
00000000002c35bc	str	q0, [sp, #0x10]
00000000002c35c0	stp	xzr, xzr, [x0, #0x8]
00000000002c35c4	str	xzr, [x0]
00000000002c35c8	ldr	x8, [x20]
00000000002c35cc	ldr	x8, [x8, #0x18]
00000000002c35d0	add	x1, sp, #0x10
00000000002c35d4	mov	x0, x20
00000000002c35d8	blr	x8
00000000002c35dc	ldrsb	w8, [sp, #0x27]
00000000002c35e0	tbz	w8, #0x1f, 0x2c35ec
00000000002c35e4	ldr	x0, [sp, #0x10]
00000000002c35e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c35ec	ldrsb	w8, [sp, #0x97]
00000000002c35f0	tbz	w8, #0x1f, 0x2c36a8
00000000002c35f4	ldr	x0, [sp, #0x80]
00000000002c35f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c35fc	b	0x2c36a8
00000000002c3600	ldrb	w8, [sp, #0x47]
00000000002c3604	sxtb	w9, w8
00000000002c3608	ldr	x10, [sp, #0x38]
00000000002c360c	cmp	w9, #0x0
00000000002c3610	csel	x8, x10, x8, lt
00000000002c3614	cbz	x8, 0x2c36a8
00000000002c3618	adrp	x0, 869 ; 0x628000
00000000002c361c	add	x0, x0, #0xf62 ; literal pool for: "Deactivation could not be confirmed. "
00000000002c3620	add	x8, sp, #0x98
00000000002c3624	add	x1, sp, #0x30
00000000002c3628	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000002c362c	ldrsb	w8, [sp, #0x47]
00000000002c3630	tbz	w8, #0x1f, 0x2c363c
00000000002c3634	ldr	x0, [sp, #0x30]
00000000002c3638	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c363c	ldr	q0, [x26]
00000000002c3640	str	q0, [sp, #0x30]
00000000002c3644	ldr	x8, [sp, #0xa8]
00000000002c3648	str	x8, [sp, #0x40]
00000000002c364c	ldr	w8, [x20, #0x8]
00000000002c3650	cmp	w8, #0x3
; ... (truncated 100 instructions)
```

### `FNEActivationHelperBase::ProcessResponseFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, UserInfo const&, ProgInfo&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, int&, int&)`

- **符号原名**：`__ZN23FNEActivationHelperBase19ProcessResponseFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_RK8UserInfoR8ProgInfoS8_RS6_RiSF_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：349 行

```asm
00000000002c4590	sub	sp, sp, #0x150
00000000002c4594	stp	x28, x27, [sp, #0xf0]
00000000002c4598	stp	x26, x25, [sp, #0x100]
00000000002c459c	stp	x24, x23, [sp, #0x110]
00000000002c45a0	stp	x22, x21, [sp, #0x120]
00000000002c45a4	stp	x20, x19, [sp, #0x130]
00000000002c45a8	stp	x29, x30, [sp, #0x140]
00000000002c45ac	add	x29, sp, #0x140
00000000002c45b0	mov	x25, x7
00000000002c45b4	mov	x21, x6
00000000002c45b8	mov	x26, x5
00000000002c45bc	mov	x23, x4
00000000002c45c0	mov	x22, x3
00000000002c45c4	mov	x24, x2
00000000002c45c8	mov	x20, x1
00000000002c45cc	mov	x19, x0
00000000002c45d0	adrp	x8, 950 ; 0x67a000
00000000002c45d4	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002c45d8	ldr	x8, [x8]
00000000002c45dc	stur	x8, [x29, #-0x58]
00000000002c45e0	adrp	x1, 848 ; 0x614000
00000000002c45e4	add	x1, x1, #0xcff ; literal pool for: ""
00000000002c45e8	mov	x0, x6
00000000002c45ec	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002c45f0	stp	xzr, xzr, [sp, #0x88]
00000000002c45f4	str	xzr, [sp, #0x98]
00000000002c45f8	str	xzr, [sp, #0x80]
00000000002c45fc	mov	x0, x19
00000000002c4600	bl	__ZN23FNEActivationHelperBase29StoreCurrentActivatedFeaturesEv
00000000002c4604	adrp	x1, 848 ; 0x614000
00000000002c4608	add	x1, x1, #0xcff ; literal pool for: ""
00000000002c460c	add	x0, sp, #0x60
00000000002c4610	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c4614	ldrsb	w8, [x26, #0x17]
00000000002c4618	ldr	x9, [x26]
00000000002c461c	cmp	w8, #0x0
00000000002c4620	csel	x4, x9, x26, lt
00000000002c4624	add	x26, sp, #0xa0
00000000002c4628	add	x8, sp, #0xa0
00000000002c462c	add	x0, sp, #0x80
00000000002c4630	add	x2, sp, #0x60
00000000002c4634	add	x5, sp, #0x84
00000000002c4638	mov	w1, #0x0
00000000002c463c	mov	w3, #0x1
00000000002c4640	bl	__ZN13FNEActivation17PerformActivationERibRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEiPKcPi
00000000002c4644	add	x0, sp, #0x88
00000000002c4648	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE13__vdeallocateEv
00000000002c464c	ldr	q0, [sp, #0xa0]
00000000002c4650	stur	q0, [sp, #0x88]
00000000002c4654	ldr	x8, [sp, #0xb0]
00000000002c4658	stp	x8, xzr, [sp, #0x98]
00000000002c465c	stp	xzr, xzr, [sp, #0xa8]
00000000002c4660	str	x26, [sp, #0x40]
00000000002c4664	add	x0, sp, #0x40
00000000002c4668	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c466c	ldrsb	w8, [sp, #0x77]
00000000002c4670	tbz	w8, #0x1f, 0x2c467c
00000000002c4674	ldr	x0, [sp, #0x60]
00000000002c4678	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c467c	ldr	x9, [x29, #0x10]
00000000002c4680	ldr	w8, [sp, #0x80]
00000000002c4684	cmp	w8, #0x0
00000000002c4688	csel	w10, w8, wzr, gt
00000000002c468c	str	w10, [x25]
00000000002c4690	ldr	w10, [sp, #0x84]
00000000002c4694	str	w10, [x9]
00000000002c4698	cmp	w8, #0x1
00000000002c469c	b.lt	0x2c4728
00000000002c46a0	adrp	x1, 848 ; 0x614000
00000000002c46a4	add	x1, x1, #0xcff ; literal pool for: ""
00000000002c46a8	add	x0, sp, #0x60
00000000002c46ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c46b0	add	x8, sp, #0xa0
00000000002c46b4	add	x4, sp, #0x60
00000000002c46b8	mov	x0, x19
00000000002c46bc	mov	x1, x24
00000000002c46c0	mov	x2, x22
00000000002c46c4	mov	x3, x23
00000000002c46c8	mov	w5, #0x1
00000000002c46cc	bl	__ZNK23FNEActivationHelperBase24ValidateRecentActivationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK8UserInfoR8ProgInfoS8_NS_23ActivationResultDisplayE
00000000002c46d0	ldrsb	w8, [sp, #0x77]
00000000002c46d4	tbz	w8, #0x1f, 0x2c46e0
00000000002c46d8	ldr	x0, [sp, #0x60]
00000000002c46dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c46e0	ldrsb	w8, [sp, #0xb7]
00000000002c46e4	tbnz	w8, #0x1f, 0x2c46f0
00000000002c46e8	cbnz	w8, 0x2c46f8
00000000002c46ec	b	0x2c4724
00000000002c46f0	ldr	x8, [sp, #0xa8]
00000000002c46f4	cbz	x8, 0x2c471c
00000000002c46f8	add	x1, sp, #0xa0
00000000002c46fc	mov	x0, x21
00000000002c4700	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002c4704	ldrsb	w8, [sp, #0xb7]
00000000002c4708	tbz	w8, #0x1f, 0x2c4714
00000000002c470c	ldr	x0, [sp, #0xa0]
00000000002c4710	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c4714	mov	w19, #0x1
00000000002c4718	b	0x2c4994
00000000002c471c	ldr	x0, [sp, #0xa0]
00000000002c4720	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c4724	ldr	w8, [sp, #0x80]
00000000002c4728	tbnz	w8, #0x1f, 0x2c477c
00000000002c472c	mov	x0, x19
00000000002c4730	mov	x1, x22
00000000002c4734	mov	w3, #0x0
00000000002c4738	bl	__ZNK23FNEActivationHelperBase25DetectDeactivatedFeaturesERK8UserInfoRK8ProgInfoNS_23ActivationResultDisplayE
00000000002c473c	cbz	w0, 0x2c4870
00000000002c4740	ldr	w8, [sp, #0x80]
00000000002c4744	cmp	w8, #0x1
00000000002c4748	b.lt	0x2c48c4
00000000002c474c	ldr	x0, [sp, #0x88]
00000000002c4750	add	x8, sp, #0xa0
00000000002c4754	bl	__ZN23FNEActivationHelperBase19FNEFeatureToSKUNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002c4758	ldrsb	w8, [x21, #0x17]
00000000002c475c	tbz	w8, #0x1f, 0x2c4768
00000000002c4760	ldr	x0, [x21]
00000000002c4764	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c4768	ldr	q0, [sp, #0xa0]
00000000002c476c	str	q0, [x21]
00000000002c4770	ldr	x8, [sp, #0xb0]
00000000002c4774	str	x8, [x21, #0x10]
00000000002c4778	b	0x2c4918
00000000002c477c	adrp	x0, 850 ; 0x616000
00000000002c4780	add	x0, x0, #0x3e0 ; literal pool for: "'"
00000000002c4784	add	x8, sp, #0x28
00000000002c4788	mov	x1, x20
00000000002c478c	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000002c4790	adrp	x1, 869 ; 0x629000
00000000002c4794	add	x1, x1, #0x2dd ; literal pool for: "' failed with error code: "
00000000002c4798	add	x0, sp, #0x28
00000000002c479c	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002c47a0	ldr	q0, [x0]
00000000002c47a4	ldr	x8, [x0, #0x10]
00000000002c47a8	str	x8, [sp, #0x50]
00000000002c47ac	str	q0, [sp, #0x40]
00000000002c47b0	stp	xzr, xzr, [x0, #0x8]
00000000002c47b4	str	xzr, [x0]
00000000002c47b8	ldr	w8, [sp, #0x80]
00000000002c47bc	str	x8, [sp]
00000000002c47c0	adrp	x2, 857 ; 0x61d000
00000000002c47c4	add	x2, x2, #0x84f ; literal pool for: "%d"
00000000002c47c8	add	x0, sp, #0xa0
00000000002c47cc	mov	w1, #0x40
00000000002c47d0	bl	0x576244 ; symbol stub for: _snprintf
00000000002c47d4	add	x20, sp, #0x10
00000000002c47d8	add	x0, sp, #0x10
00000000002c47dc	add	x1, sp, #0xa0
00000000002c47e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c47e4	ldrb	w8, [sp, #0x27]
00000000002c47e8	sxtb	w9, w8
00000000002c47ec	ldp	x10, x11, [sp, #0x10]
00000000002c47f0	cmp	w9, #0x0
00000000002c47f4	csel	x1, x10, x20, lt
00000000002c47f8	csel	x2, x11, x8, lt
00000000002c47fc	add	x0, sp, #0x40
00000000002c4800	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002c4804	ldr	q0, [x0]
00000000002c4808	ldr	x8, [x0, #0x10]
00000000002c480c	str	x8, [sp, #0x70]
00000000002c4810	str	q0, [sp, #0x60]
00000000002c4814	stp	xzr, xzr, [x0, #0x8]
00000000002c4818	str	xzr, [x0]
00000000002c481c	ldr	x8, [x19]
00000000002c4820	ldr	x8, [x8, #0x18]
00000000002c4824	add	x1, sp, #0x60
00000000002c4828	mov	x0, x19
00000000002c482c	blr	x8
00000000002c4830	ldrsb	w8, [sp, #0x77]
00000000002c4834	tbz	w8, #0x1f, 0x2c4840
00000000002c4838	ldr	x0, [sp, #0x60]
00000000002c483c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c4840	ldrsb	w8, [sp, #0x27]
00000000002c4844	tbz	w8, #0x1f, 0x2c4850
00000000002c4848	ldr	x0, [sp, #0x10]
00000000002c484c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c4850	ldrsb	w8, [sp, #0x57]
00000000002c4854	tbz	w8, #0x1f, 0x2c4860
00000000002c4858	ldr	x0, [sp, #0x40]
00000000002c485c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c4860	ldrsb	w8, [sp, #0x3f]
00000000002c4864	tbz	w8, #0x1f, 0x2c4990
00000000002c4868	ldr	x0, [sp, #0x28]
00000000002c486c	b	0x2c498c
00000000002c4870	adrp	x0, 850 ; 0x616000
00000000002c4874	add	x0, x0, #0x3e0 ; literal pool for: "'"
00000000002c4878	add	x8, sp, #0x60
00000000002c487c	mov	x1, x20
00000000002c4880	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000002c4884	adrp	x1, 869 ; 0x629000
00000000002c4888	add	x1, x1, #0x2a3 ; literal pool for: "' succeeded. No activation or deactivation were detected."
00000000002c488c	add	x0, sp, #0x60
00000000002c4890	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002c4894	ldr	q0, [x0]
00000000002c4898	ldr	x8, [x0, #0x10]
00000000002c489c	str	x8, [sp, #0xb0]
00000000002c48a0	str	q0, [sp, #0xa0]
00000000002c48a4	stp	xzr, xzr, [x0, #0x8]
00000000002c48a8	str	xzr, [x0]
00000000002c48ac	ldr	x8, [x19]
00000000002c48b0	ldr	x8, [x8, #0x18]
00000000002c48b4	add	x1, sp, #0xa0
00000000002c48b8	mov	x0, x19
00000000002c48bc	blr	x8
00000000002c48c0	b	0x2c4970
00000000002c48c4	adrp	x1, 848 ; 0x614000
00000000002c48c8	add	x1, x1, #0xcff ; literal pool for: ""
00000000002c48cc	add	x0, sp, #0x60
00000000002c48d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c48d4	add	x8, sp, #0xa0
00000000002c48d8	add	x0, sp, #0x60
00000000002c48dc	bl	__ZN23FNEActivationHelperBase19FNEFeatureToSKUNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002c48e0	ldrsb	w8, [x21, #0x17]
00000000002c48e4	tbz	w8, #0x1f, 0x2c48f0
00000000002c48e8	ldr	x0, [x21]
00000000002c48ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c48f0	ldr	q0, [sp, #0xa0]
00000000002c48f4	str	q0, [x21]
00000000002c48f8	ldr	x8, [sp, #0xb0]
00000000002c48fc	str	x8, [x21, #0x10]
00000000002c4900	strb	wzr, [sp, #0xb7]
00000000002c4904	strb	wzr, [sp, #0xa0]
00000000002c4908	ldrsb	w8, [sp, #0x77]
00000000002c490c	tbz	w8, #0x1f, 0x2c4918
00000000002c4910	ldr	x0, [sp, #0x60]
00000000002c4914	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c4918	adrp	x0, 850 ; 0x616000
00000000002c491c	add	x0, x0, #0x3e0 ; literal pool for: "'"
00000000002c4920	add	x8, sp, #0x60
00000000002c4924	mov	x1, x20
00000000002c4928	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000002c492c	adrp	x1, 869 ; 0x629000
00000000002c4930	add	x1, x1, #0x279 ; literal pool for: "' succeeded. A deactivation was detected."
00000000002c4934	add	x0, sp, #0x60
00000000002c4938	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002c493c	ldr	q0, [x0]
00000000002c4940	ldr	x8, [x0, #0x10]
00000000002c4944	str	x8, [sp, #0xb0]
00000000002c4948	str	q0, [sp, #0xa0]
00000000002c494c	stp	xzr, xzr, [x0, #0x8]
00000000002c4950	str	xzr, [x0]
00000000002c4954	ldr	x8, [x19]
00000000002c4958	ldr	x8, [x8, #0x10]
00000000002c495c	add	x1, sp, #0xa0
00000000002c4960	mov	x0, x19
00000000002c4964	mov	w2, #0x1
00000000002c4968	mov	w3, #0x1
00000000002c496c	blr	x8
00000000002c4970	ldrsb	w8, [sp, #0xb7]
00000000002c4974	tbz	w8, #0x1f, 0x2c4980
; ... (truncated 99 instructions)
```

### `FNEActivationHelperBase::ShowSpecificErrorMessageFromLog() const`

- **符号原名**：`__ZNK23FNEActivationHelperBase31ShowSpecificErrorMessageFromLogEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：277 行

```asm
00000000002c5400	sub	sp, sp, #0x80
00000000002c5404	stp	x26, x25, [sp, #0x30]
00000000002c5408	stp	x24, x23, [sp, #0x40]
00000000002c540c	stp	x22, x21, [sp, #0x50]
00000000002c5410	stp	x20, x19, [sp, #0x60]
00000000002c5414	stp	x29, x30, [sp, #0x70]
00000000002c5418	add	x29, sp, #0x70
00000000002c541c	mov	x19, x0
00000000002c5420	add	x20, sp, #0x18
00000000002c5424	add	x8, sp, #0x18
00000000002c5428	mov	w0, #-0x1
00000000002c542c	mov	w1, #0x0
00000000002c5430	bl	__Z16FNEGetMessageLogib
00000000002c5434	ldrb	w8, [sp, #0x2f]
00000000002c5438	sxtb	w9, w8
00000000002c543c	cmp	w9, #0x0
00000000002c5440	ldp	x10, x9, [sp, #0x18]
00000000002c5444	csel	x24, x9, x8, lt
00000000002c5448	csel	x22, x10, x20, lt
00000000002c544c	cmp	x24, #0x10
00000000002c5450	b.lt	0x2c56dc
00000000002c5454	add	x23, x22, x24
00000000002c5458	mov	x20, #0x6146
00000000002c545c	movk	x20, #0x6c69, lsl #16
00000000002c5460	movk	x20, #0x6465, lsl #32
00000000002c5464	movk	x20, #0x6620, lsl #48
00000000002c5468	mov	x21, #0x6c69
00000000002c546c	movk	x21, #0x2065, lsl #16
00000000002c5470	movk	x21, #0x706f, lsl #32
00000000002c5474	movk	x21, #0x6e65, lsl #48
00000000002c5478	mov	x8, x24
00000000002c547c	mov	x0, x22
00000000002c5480	sub	x2, x8, #0xf
00000000002c5484	mov	w1, #0x46
00000000002c5488	bl	0x575e78 ; symbol stub for: _memchr
00000000002c548c	cbz	x0, 0x2c54f4
00000000002c5490	ldp	x8, x9, [x0]
00000000002c5494	eor	x8, x8, x20
00000000002c5498	eor	x9, x9, x21
00000000002c549c	orr	x8, x8, x9
00000000002c54a0	cbz	x8, 0x2c54b8
00000000002c54a4	add	x0, x0, #0x1
00000000002c54a8	sub	x8, x23, x0
00000000002c54ac	cmp	x8, #0x10
00000000002c54b0	b.ge	0x2c5480
00000000002c54b4	b	0x2c54f4
00000000002c54b8	cmp	x0, x23
00000000002c54bc	b.eq	0x2c54f4
00000000002c54c0	sub	x8, x0, x22
00000000002c54c4	cmn	x8, #0x1
00000000002c54c8	b.eq	0x2c54f4
00000000002c54cc	adrp	x1, 868 ; 0x629000
00000000002c54d0	add	x1, x1, #0x38a ; literal pool for: "Activation failed because the license store is missing or read-only."
00000000002c54d4	mov	x0, sp
00000000002c54d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c54dc	ldr	x8, [x19]
00000000002c54e0	ldr	x8, [x8, #0x18]
00000000002c54e4	mov	x1, sp
00000000002c54e8	mov	x0, x19
00000000002c54ec	blr	x8
00000000002c54f0	b	0x2c57a4
00000000002c54f4	cmp	x24, #0x43
00000000002c54f8	b.lt	0x2c5580
00000000002c54fc	adrp	x20, 868 ; 0x629000
00000000002c5500	add	x20, x20, #0x3cf ; literal pool for: "Peer certificate cannot be authenticated with given CA certificates"
00000000002c5504	mov	x8, x24
00000000002c5508	mov	x0, x22
00000000002c550c	sub	x2, x8, #0x42
00000000002c5510	mov	w1, #0x50
00000000002c5514	bl	0x575e78 ; symbol stub for: _memchr
00000000002c5518	cbz	x0, 0x2c5580
00000000002c551c	mov	x21, x0
00000000002c5520	mov	x1, x20
00000000002c5524	mov	w2, #0x43
00000000002c5528	bl	0x575e84 ; symbol stub for: _memcmp
00000000002c552c	cbz	w0, 0x2c5544
00000000002c5530	add	x0, x21, #0x1
00000000002c5534	sub	x8, x23, x0
00000000002c5538	cmp	x8, #0x43
00000000002c553c	b.ge	0x2c550c
00000000002c5540	b	0x2c5580
00000000002c5544	cmp	x21, x23
00000000002c5548	b.eq	0x2c5580
00000000002c554c	sub	x8, x21, x22
00000000002c5550	cmn	x8, #0x1
00000000002c5554	b.eq	0x2c5580
00000000002c5558	adrp	x1, 868 ; 0x629000
00000000002c555c	add	x1, x1, #0x413 ; literal pool for: "Activation failed because a secure connection to the activation server could not be made."
00000000002c5560	mov	x0, sp
00000000002c5564	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c5568	ldr	x8, [x19]
00000000002c556c	ldr	x8, [x8, #0x18]
00000000002c5570	mov	x1, sp
00000000002c5574	mov	x0, x19
00000000002c5578	blr	x8
00000000002c557c	b	0x2c57a4
00000000002c5580	cmp	x24, #0x1c
00000000002c5584	b.lt	0x2c56dc
00000000002c5588	mov	x20, #0x6547
00000000002c558c	movk	x20, #0x656e, lsl #16
00000000002c5590	movk	x20, #0x6972, lsl #32
00000000002c5594	movk	x20, #0x2063, lsl #48
00000000002c5598	mov	x21, #0x6f63
00000000002c559c	movk	x21, #0x6d6d, lsl #16
00000000002c55a0	movk	x21, #0x6e75, lsl #32
00000000002c55a4	movk	x21, #0x6369, lsl #48
00000000002c55a8	mov	x25, #0x7461
00000000002c55ac	movk	x25, #0x6f69, lsl #16
00000000002c55b0	movk	x25, #0x736e, lsl #32
00000000002c55b4	movk	x25, #0x6520, lsl #48
00000000002c55b8	mov	w26, #0x7272
00000000002c55bc	movk	w26, #0x726f, lsl #16
00000000002c55c0	mov	x8, x24
00000000002c55c4	mov	x0, x22
00000000002c55c8	sub	x2, x8, #0x1b
00000000002c55cc	mov	w1, #0x47
00000000002c55d0	bl	0x575e78 ; symbol stub for: _memchr
00000000002c55d4	cbz	x0, 0x2c5654
00000000002c55d8	ldp	x8, x9, [x0]
00000000002c55dc	eor	x8, x8, x20
00000000002c55e0	eor	x9, x9, x21
00000000002c55e4	ldr	x10, [x0, #0x10]
00000000002c55e8	eor	x10, x10, x25
00000000002c55ec	ldr	w11, [x0, #0x18]
00000000002c55f0	eor	x11, x11, x26
00000000002c55f4	orr	x8, x8, x9
00000000002c55f8	orr	x9, x10, x11
00000000002c55fc	orr	x8, x8, x9
00000000002c5600	cbz	x8, 0x2c5618
00000000002c5604	add	x0, x0, #0x1
00000000002c5608	sub	x8, x23, x0
00000000002c560c	cmp	x8, #0x1c
00000000002c5610	b.ge	0x2c55c8
00000000002c5614	b	0x2c5654
00000000002c5618	cmp	x0, x23
00000000002c561c	b.eq	0x2c5654
00000000002c5620	sub	x8, x0, x22
00000000002c5624	cmn	x8, #0x1
00000000002c5628	b.eq	0x2c5654
00000000002c562c	adrp	x1, 868 ; 0x629000
00000000002c5630	add	x1, x1, #0x48a ; literal pool for: "Please check your internet connectivity."
00000000002c5634	mov	x0, sp
00000000002c5638	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c563c	ldr	x8, [x19]
00000000002c5640	ldr	x8, [x8, #0x18]
00000000002c5644	mov	x1, sp
00000000002c5648	mov	x0, x19
00000000002c564c	blr	x8
00000000002c5650	b	0x2c57a4
00000000002c5654	cmp	x24, #0x30
00000000002c5658	b.lt	0x2c56dc
00000000002c565c	adrp	x20, 868 ; 0x629000
00000000002c5660	add	x20, x20, #0x4b3 ; literal pool for: "The allowed time to process response has expired"
00000000002c5664	mov	x0, x22
00000000002c5668	sub	x2, x24, #0x2f
00000000002c566c	mov	w1, #0x54
00000000002c5670	bl	0x575e78 ; symbol stub for: _memchr
00000000002c5674	cbz	x0, 0x2c56dc
00000000002c5678	mov	x21, x0
00000000002c567c	mov	x1, x20
00000000002c5680	mov	w2, #0x30
00000000002c5684	bl	0x575e84 ; symbol stub for: _memcmp
00000000002c5688	cbz	w0, 0x2c56a0
00000000002c568c	add	x0, x21, #0x1
00000000002c5690	sub	x24, x23, x0
00000000002c5694	cmp	x24, #0x30
00000000002c5698	b.ge	0x2c5668
00000000002c569c	b	0x2c56dc
00000000002c56a0	cmp	x21, x23
00000000002c56a4	b.eq	0x2c56dc
00000000002c56a8	sub	x8, x21, x22
00000000002c56ac	cmn	x8, #0x1
00000000002c56b0	b.eq	0x2c56dc
00000000002c56b4	adrp	x1, 868 ; 0x629000
00000000002c56b8	add	x1, x1, #0x4e4 ; literal pool for: "Activation failed. This may be due to an incorrect system date/time setting - if this is wrong please correct it and try again.\nOtherwise please try 'Deactivate' (dismiss the 'Deactivation could not be confirmed' message) followed by 'Activate'."
00000000002c56bc	mov	x0, sp
00000000002c56c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c56c4	ldr	x8, [x19]
00000000002c56c8	ldr	x8, [x8, #0x18]
00000000002c56cc	mov	x1, sp
00000000002c56d0	mov	x0, x19
00000000002c56d4	blr	x8
00000000002c56d8	b	0x2c57a4
00000000002c56dc	adrp	x1, 868 ; 0x629000
00000000002c56e0	add	x1, x1, #0x5da ; literal pool for: "Specified activation ID is invalid"
00000000002c56e4	add	x0, sp, #0x18
00000000002c56e8	mov	x2, #0x0
00000000002c56ec	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findB8ue170006EPKcm
00000000002c56f0	cmn	x0, #0x1
00000000002c56f4	b.eq	0x2c5720
00000000002c56f8	adrp	x1, 868 ; 0x629000
00000000002c56fc	add	x1, x1, #0x5fd ; literal pool for: "The activation code you entered is invalid.  Please check for entry errors or contact Support."
00000000002c5700	mov	x0, sp
00000000002c5704	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c5708	ldr	x8, [x19]
00000000002c570c	ldr	x8, [x8, #0x18]
00000000002c5710	mov	x1, sp
00000000002c5714	mov	x0, x19
00000000002c5718	blr	x8
00000000002c571c	b	0x2c57a4
00000000002c5720	adrp	x1, 868 ; 0x629000
00000000002c5724	add	x1, x1, #0x65c ; literal pool for: "Activation ID copies exceeds available copies"
00000000002c5728	add	x0, sp, #0x18
00000000002c572c	mov	x2, #0x0
00000000002c5730	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findB8ue170006EPKcm
00000000002c5734	cmn	x0, #0x1
00000000002c5738	b.eq	0x2c5764
00000000002c573c	adrp	x1, 868 ; 0x629000
00000000002c5740	add	x1, x1, #0x68a ; literal pool for: "The number of activations has reached the limit.  Please contact us: https://www.revvity.com/contact-us/"
00000000002c5744	mov	x0, sp
00000000002c5748	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c574c	ldr	x8, [x19]
00000000002c5750	ldr	x8, [x8, #0x18]
00000000002c5754	mov	x1, sp
00000000002c5758	mov	x0, x19
00000000002c575c	blr	x8
00000000002c5760	b	0x2c57a4
00000000002c5764	adrp	x1, 868 ; 0x629000
00000000002c5768	add	x1, x1, #0x6f3 ; literal pool for: "Unexpected exception while generating response"
00000000002c576c	add	x0, sp, #0x18
00000000002c5770	mov	x2, #0x0
00000000002c5774	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findB8ue170006EPKcm
00000000002c5778	cmn	x0, #0x1
00000000002c577c	b.eq	0x2c57e8
00000000002c5780	adrp	x1, 868 ; 0x629000
00000000002c5784	add	x1, x1, #0x722 ; literal pool for: "The operation appears to have failed due to a problem with the activation server.  Please try again later."
00000000002c5788	mov	x0, sp
00000000002c578c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c5790	ldr	x8, [x19]
00000000002c5794	ldr	x8, [x8, #0x18]
00000000002c5798	mov	x1, sp
00000000002c579c	mov	x0, x19
00000000002c57a0	blr	x8
00000000002c57a4	ldrsb	w8, [sp, #0x17]
00000000002c57a8	tbz	w8, #0x1f, 0x2c57b4
00000000002c57ac	ldr	x0, [sp]
00000000002c57b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c57b4	mov	w19, #0x1
00000000002c57b8	ldrsb	w8, [sp, #0x2f]
00000000002c57bc	tbz	w8, #0x1f, 0x2c57c8
00000000002c57c0	ldr	x0, [sp, #0x18]
00000000002c57c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c57c8	mov	x0, x19
00000000002c57cc	ldp	x29, x30, [sp, #0x70]
00000000002c57d0	ldp	x20, x19, [sp, #0x60]
00000000002c57d4	ldp	x22, x21, [sp, #0x50]
00000000002c57d8	ldp	x24, x23, [sp, #0x40]
00000000002c57dc	ldp	x26, x25, [sp, #0x30]
00000000002c57e0	add	sp, sp, #0x80
00000000002c57e4	ret
; ... (truncated 27 instructions)
```

### `FNEActivationHelperBase::DetectDeactivatedFeatures(UserInfo const&, ProgInfo const&, FNEActivationHelperBase::ActivationResultDisplay) const`

- **符号原名**：`__ZNK23FNEActivationHelperBase25DetectDeactivatedFeaturesERK8UserInfoRK8ProgInfoNS_23ActivationResultDisplayE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：225 行

```asm
00000000002c37e4	sub	sp, sp, #0xc0
00000000002c37e8	stp	x26, x25, [sp, #0x70]
00000000002c37ec	stp	x24, x23, [sp, #0x80]
00000000002c37f0	stp	x22, x21, [sp, #0x90]
00000000002c37f4	stp	x20, x19, [sp, #0xa0]
00000000002c37f8	stp	x29, x30, [sp, #0xb0]
00000000002c37fc	add	x29, sp, #0xb0
00000000002c3800	mov	x21, x3
00000000002c3804	mov	x19, x1
00000000002c3808	mov	x20, x0
00000000002c380c	stp	xzr, xzr, [sp, #0x50]
00000000002c3810	str	xzr, [sp, #0x60]
00000000002c3814	ldp	x1, x2, [x0, #0x10]
00000000002c3818	sub	x8, x2, x1
00000000002c381c	asr	x8, x8, #4
00000000002c3820	mov	x9, #0x6db7
00000000002c3824	movk	x9, #0xb6db, lsl #16
00000000002c3828	movk	x9, #0xdb6d, lsl #32
00000000002c382c	movk	x9, #0x6db6, lsl #48
00000000002c3830	mul	x3, x8, x9
00000000002c3834	add	x0, sp, #0x50
00000000002c3838	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000002c383c	mov	w9, #0x5b
00000000002c3840	mov	w8, #0x7
00000000002c3844	stp	w8, w9, [sp, #0x48]
00000000002c3848	stp	xzr, xzr, [sp, #0x30]
00000000002c384c	str	xzr, [sp, #0x40]
00000000002c3850	add	x8, sp, #0x18
00000000002c3854	add	x1, sp, #0x30
00000000002c3858	mov	w0, #0x1
00000000002c385c	mov	x2, #0x0
00000000002c3860	mov	w3, #0x0
00000000002c3864	bl	__ZN13FNEActivation30GetActivatedLicensesOrFeaturesEbPNSt3__16vectorI10FNELicenseNS0_9allocatorIS2_EEEEPKcb
00000000002c3868	ldp	x22, x8, [sp, #0x30]
00000000002c386c	cmp	x22, x8
00000000002c3870	b.eq	0x2c3960
00000000002c3874	add	x8, sp, #0x50
00000000002c3878	add	x23, x8, #0x10
00000000002c387c	adrp	x24, 870 ; 0x629000
00000000002c3880	add	x24, x24, #0x8f ; literal pool for: "Unrecognized feature: "
00000000002c3884	add	x1, sp, #0x4c
00000000002c3888	add	x2, sp, #0x48
00000000002c388c	mov	x0, x22
00000000002c3890	bl	__ZN23FNEActivationHelperBase34FNEFeatureToBitMaskProductAndLevelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER8ProdCodeR7LevCode
00000000002c3894	cmp	w0, #0x1
00000000002c3898	b.lt	0x2c38d4
00000000002c389c	ldp	x25, x8, [sp, #0x50]
00000000002c38a0	cmp	x25, x8
00000000002c38a4	b.eq	0x2c3950
00000000002c38a8	neg	x26, x25
00000000002c38ac	mov	x0, x25
00000000002c38b0	mov	x1, x22
00000000002c38b4	bl	__ZNK10FNELicenseeqERKS_
00000000002c38b8	cbnz	w0, 0x2c3910
00000000002c38bc	add	x25, x25, #0x70
00000000002c38c0	ldr	x8, [sp, #0x58]
00000000002c38c4	sub	x26, x26, #0x70
00000000002c38c8	cmp	x25, x8
00000000002c38cc	b.ne	0x2c38ac
00000000002c38d0	b	0x2c3950
00000000002c38d4	cbz	w21, 0x2c3950
00000000002c38d8	mov	x8, sp
00000000002c38dc	mov	x0, x24
00000000002c38e0	mov	x1, x22
00000000002c38e4	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000002c38e8	ldr	x8, [x20]
00000000002c38ec	ldr	x8, [x8, #0x18]
00000000002c38f0	mov	x1, sp
00000000002c38f4	mov	x0, x20
00000000002c38f8	blr	x8
00000000002c38fc	ldrsb	w8, [sp, #0x17]
00000000002c3900	tbz	w8, #0x1f, 0x2c3950
00000000002c3904	ldr	x0, [sp]
00000000002c3908	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c390c	b	0x2c3950
00000000002c3910	ldp	x8, x2, [sp, #0x50]
00000000002c3914	add	x9, x8, x26
00000000002c3918	sub	x3, x8, x9
00000000002c391c	add	x1, x3, #0x70
00000000002c3920	sub	x0, x29, #0x48
00000000002c3924	bl	__ZNKSt3__111__move_loopINS_17_ClassicAlgPolicyEEclB8ue170006IP10FNELicenseS5_S5_EENS_4pairIT_T1_EES7_T0_S8_
00000000002c3928	mov	x25, x1
00000000002c392c	ldr	x26, [sp, #0x58]
00000000002c3930	cmp	x26, x25
00000000002c3934	b.eq	0x2c394c
00000000002c3938	sub	x26, x26, #0x70
00000000002c393c	mov	x0, x23
00000000002c3940	mov	x1, x26
00000000002c3944	bl	__ZNSt3__19allocatorI10FNELicenseE7destroyB8ue170006EPS1_
00000000002c3948	b	0x2c3930
00000000002c394c	str	x25, [sp, #0x58]
00000000002c3950	add	x22, x22, #0x70
00000000002c3954	ldr	x8, [sp, #0x38]
00000000002c3958	cmp	x22, x8
00000000002c395c	b.ne	0x2c3884
00000000002c3960	ldp	x22, x8, [sp, #0x50]
00000000002c3964	sub	x8, x8, x22
00000000002c3968	asr	x8, x8, #4
00000000002c396c	mov	x9, #0x6db7
00000000002c3970	movk	x9, #0xb6db, lsl #16
00000000002c3974	movk	x9, #0xdb6d, lsl #32
00000000002c3978	movk	x9, #0x6db6, lsl #48
00000000002c397c	mul	x8, x8, x9
00000000002c3980	cmp	x8, #0x1
00000000002c3984	b.eq	0x2c39f8
00000000002c3988	cbnz	x8, 0x2c39bc
00000000002c398c	cmp	w21, #0x3
00000000002c3990	b.ne	0x2c3a90
00000000002c3994	adrp	x1, 870 ; 0x629000
00000000002c3998	add	x1, x1, #0x1f6 ; literal pool for: "Deactivated feature could not be determined."
00000000002c399c	mov	x0, sp
00000000002c39a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c39a4	ldr	x8, [x20]
00000000002c39a8	ldr	x8, [x8, #0x18]
00000000002c39ac	mov	x1, sp
00000000002c39b0	mov	x0, x20
00000000002c39b4	blr	x8
00000000002c39b8	b	0x2c3a64
00000000002c39bc	cbz	w21, 0x2c3a78
00000000002c39c0	adrp	x1, 870 ; 0x629000
00000000002c39c4	add	x1, x1, #0x223 ; literal pool for: "It appears that 2 or more features were deactivated."
00000000002c39c8	mov	x0, sp
00000000002c39cc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c39d0	ldr	x8, [x20]
00000000002c39d4	ldr	x8, [x8, #0x18]
00000000002c39d8	mov	x1, sp
00000000002c39dc	mov	x0, x20
00000000002c39e0	blr	x8
00000000002c39e4	ldrsb	w8, [sp, #0x17]
00000000002c39e8	tbz	w8, #0x1f, 0x2c39f4
00000000002c39ec	ldr	x0, [sp]
00000000002c39f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c39f4	ldr	x22, [sp, #0x50]
00000000002c39f8	add	x1, sp, #0x4c
00000000002c39fc	add	x2, sp, #0x48
00000000002c3a00	mov	x0, x22
00000000002c3a04	bl	__ZN23FNEActivationHelperBase34FNEFeatureToBitMaskProductAndLevelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER8ProdCodeR7LevCode
00000000002c3a08	cmp	w0, #0x0
00000000002c3a0c	b.le	0x2c3a38
00000000002c3a10	add	x0, sp, #0x18
00000000002c3a14	mov	x1, x22
00000000002c3a18	bl	__ZN23FNEActivationHelperBase22IsAvailableFeatureNameERKNSt3__16vectorI10FNELicenseNS0_9allocatorIS2_EEEERKNS0_12basic_stringIcNS0_11char_traitsIcEENS3_IcEEEE
00000000002c3a1c	tbnz	w0, #0x0, 0x2c3a28
00000000002c3a20	ldp	w1, w0, [sp, #0x48]
00000000002c3a24	bl	__Z17DeleteSecurityKey8ProdCode7LevCode
00000000002c3a28	add	x1, sp, #0x18
00000000002c3a2c	mov	x0, x19
00000000002c3a30	bl	__Z17SaveCachedLicensePK8UserInfoPNSt3__16vectorI10FNELicenseNS2_9allocatorIS4_EEEE
00000000002c3a34	b	0x2c3a90
00000000002c3a38	cbz	w21, 0x2c3a90
00000000002c3a3c	adrp	x0, 870 ; 0x629000
00000000002c3a40	add	x0, x0, #0x258 ; literal pool for: "Unrecognized remaining feature: "
00000000002c3a44	mov	x8, sp
00000000002c3a48	mov	x1, x22
00000000002c3a4c	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000002c3a50	ldr	x8, [x20]
00000000002c3a54	ldr	x8, [x8, #0x18]
00000000002c3a58	mov	x1, sp
00000000002c3a5c	mov	x0, x20
00000000002c3a60	blr	x8
00000000002c3a64	ldrsb	w8, [sp, #0x17]
00000000002c3a68	tbz	w8, #0x1f, 0x2c3a90
00000000002c3a6c	ldr	x0, [sp]
00000000002c3a70	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c3a74	b	0x2c3a90
00000000002c3a78	add	x1, sp, #0x4c
00000000002c3a7c	add	x2, sp, #0x48
00000000002c3a80	mov	x0, x22
00000000002c3a84	bl	__ZN23FNEActivationHelperBase34FNEFeatureToBitMaskProductAndLevelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER8ProdCodeR7LevCode
00000000002c3a88	cmp	w0, #0x1
00000000002c3a8c	b.ge	0x2c3a10
00000000002c3a90	ldp	x8, x9, [sp, #0x50]
00000000002c3a94	cmp	x8, x9
00000000002c3a98	cset	w19, ne
00000000002c3a9c	add	x8, sp, #0x18
00000000002c3aa0	str	x8, [sp]
00000000002c3aa4	mov	x0, sp
00000000002c3aa8	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c3aac	add	x8, sp, #0x30
00000000002c3ab0	str	x8, [sp, #0x18]
00000000002c3ab4	add	x0, sp, #0x18
00000000002c3ab8	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c3abc	add	x8, sp, #0x50
00000000002c3ac0	str	x8, [sp, #0x30]
00000000002c3ac4	add	x0, sp, #0x30
00000000002c3ac8	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c3acc	mov	x0, x19
00000000002c3ad0	ldp	x29, x30, [sp, #0xb0]
00000000002c3ad4	ldp	x20, x19, [sp, #0xa0]
00000000002c3ad8	ldp	x22, x21, [sp, #0x90]
00000000002c3adc	ldp	x24, x23, [sp, #0x80]
00000000002c3ae0	ldp	x26, x25, [sp, #0x70]
00000000002c3ae4	add	sp, sp, #0xc0
00000000002c3ae8	ret
00000000002c3aec	b	0x2c3b14
00000000002c3af0	b	0x2c3b2c
00000000002c3af4	b	0x2c3b14
00000000002c3af8	b	0x2c3b2c
00000000002c3afc	b	0x2c3b14
00000000002c3b00	b	0x2c3b2c
00000000002c3b04	b	0x2c3b2c
00000000002c3b08	mov	x19, x0
00000000002c3b0c	b	0x2c3b40
00000000002c3b10	b	0x2c3b2c
00000000002c3b14	mov	x19, x0
00000000002c3b18	ldrsb	w8, [sp, #0x17]
00000000002c3b1c	tbz	w8, #0x1f, 0x2c3b30
00000000002c3b20	ldr	x0, [sp]
00000000002c3b24	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c3b28	b	0x2c3b30
00000000002c3b2c	mov	x19, x0
00000000002c3b30	add	x8, sp, #0x18
00000000002c3b34	str	x8, [sp]
00000000002c3b38	mov	x0, sp
00000000002c3b3c	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c3b40	add	x8, sp, #0x30
00000000002c3b44	str	x8, [sp, #0x18]
00000000002c3b48	add	x0, sp, #0x18
00000000002c3b4c	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c3b50	add	x8, sp, #0x50
00000000002c3b54	str	x8, [sp, #0x30]
00000000002c3b58	add	x0, sp, #0x30
00000000002c3b5c	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c3b60	mov	x0, x19
00000000002c3b64	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperBase::ActivateOnline(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, UserInfo const&, ProgInfo&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int&, int&)`

- **符号原名**：`__ZN23FNEActivationHelperBase14ActivateOnlineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK8UserInfoR8ProgInfoS8_RiSE_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：176 行

```asm
00000000002c26c0	sub	sp, sp, #0x100
00000000002c26c4	stp	x28, x27, [sp, #0xa0]
00000000002c26c8	stp	x26, x25, [sp, #0xb0]
00000000002c26cc	stp	x24, x23, [sp, #0xc0]
00000000002c26d0	stp	x22, x21, [sp, #0xd0]
00000000002c26d4	stp	x20, x19, [sp, #0xe0]
00000000002c26d8	stp	x29, x30, [sp, #0xf0]
00000000002c26dc	add	x29, sp, #0xf0
00000000002c26e0	mov	x25, x6
00000000002c26e4	mov	x26, x5
00000000002c26e8	mov	x21, x4
00000000002c26ec	mov	x22, x3
00000000002c26f0	mov	x23, x2
00000000002c26f4	mov	x24, x1
00000000002c26f8	mov	x20, x0
00000000002c26fc	mov	x19, x8
00000000002c2700	adrp	x8, 952 ; 0x67a000
00000000002c2704	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002c2708	ldr	x8, [x8]
00000000002c270c	stur	x8, [x29, #-0x58]
00000000002c2710	stp	xzr, xzr, [sp, #0x40]
00000000002c2714	str	xzr, [sp, #0x50]
00000000002c2718	str	xzr, [sp, #0x38]
00000000002c271c	bl	__ZN23FNEActivationHelperBase29StoreCurrentActivatedFeaturesEv
00000000002c2720	add	x27, sp, #0x58
00000000002c2724	add	x8, sp, #0x58
00000000002c2728	add	x0, sp, #0x38
00000000002c272c	add	x5, sp, #0x3c
00000000002c2730	mov	w1, #0x1
00000000002c2734	mov	x2, x21
00000000002c2738	mov	x4, #0x0
00000000002c273c	mov	w3, #0x1
00000000002c2740	bl	__ZN13FNEActivation17PerformActivationERibRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEiPKcPi
00000000002c2744	add	x0, sp, #0x40
00000000002c2748	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE13__vdeallocateEv
00000000002c274c	ldur	q0, [sp, #0x58]
00000000002c2750	str	q0, [sp, #0x40]
00000000002c2754	ldr	x8, [sp, #0x68]
00000000002c2758	stp	x8, xzr, [sp, #0x50]
00000000002c275c	stp	xzr, xzr, [sp, #0x60]
00000000002c2760	str	x27, [sp, #0x20]
00000000002c2764	add	x0, sp, #0x20
00000000002c2768	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c276c	ldr	w8, [sp, #0x38]
00000000002c2770	cmp	w8, #0x0
00000000002c2774	csel	w9, w8, wzr, gt
00000000002c2778	str	w9, [x26]
00000000002c277c	ldr	w9, [sp, #0x3c]
00000000002c2780	str	w9, [x25]
00000000002c2784	strb	wzr, [x20, #0xb0]
00000000002c2788	cmp	w8, #0x1
00000000002c278c	b.lt	0x2c27c0
00000000002c2790	mov	x8, x19
00000000002c2794	mov	x0, x20
00000000002c2798	mov	x1, x24
00000000002c279c	mov	x2, x23
00000000002c27a0	mov	x3, x22
00000000002c27a4	mov	x4, x21
00000000002c27a8	mov	w5, #0x3
00000000002c27ac	bl	__ZNK23FNEActivationHelperBase24ValidateRecentActivationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK8UserInfoR8ProgInfoS8_NS_23ActivationResultDisplayE
00000000002c27b0	ldrsb	w8, [x19, #0x17]
00000000002c27b4	tbnz	w8, #0x1f, 0x2c2860
00000000002c27b8	cbnz	w8, 0x2c28b4
00000000002c27bc	b	0x2c28a4
00000000002c27c0	ldr	x8, [x20]
00000000002c27c4	ldr	x8, [x8, #0x28]
00000000002c27c8	mov	x0, x20
00000000002c27cc	blr	x8
00000000002c27d0	tbnz	w0, #0x0, 0x2c28a4
00000000002c27d4	ldr	w8, [sp, #0x38]
00000000002c27d8	cbz	w8, 0x2c2870
00000000002c27dc	str	x8, [sp]
00000000002c27e0	adrp	x2, 859 ; 0x61d000
00000000002c27e4	add	x2, x2, #0x84f ; literal pool for: "%d"
00000000002c27e8	add	x0, sp, #0x58
00000000002c27ec	mov	w1, #0x40
00000000002c27f0	bl	0x576244 ; symbol stub for: _snprintf
00000000002c27f4	add	x0, sp, #0x8
00000000002c27f8	add	x1, sp, #0x58
00000000002c27fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c2800	adrp	x2, 870 ; 0x628000
00000000002c2804	add	x2, x2, #0xe72 ; literal pool for: "Activation failed with error code: "
00000000002c2808	add	x0, sp, #0x8
00000000002c280c	mov	x1, #0x0
00000000002c2810	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000002c2814	ldr	q0, [x0]
00000000002c2818	ldr	x8, [x0, #0x10]
00000000002c281c	str	x8, [sp, #0x30]
00000000002c2820	str	q0, [sp, #0x20]
00000000002c2824	stp	xzr, xzr, [x0, #0x8]
00000000002c2828	str	xzr, [x0]
00000000002c282c	ldr	x8, [x20]
00000000002c2830	ldr	x8, [x8, #0x18]
00000000002c2834	add	x1, sp, #0x20
00000000002c2838	mov	x0, x20
00000000002c283c	blr	x8
00000000002c2840	ldrsb	w8, [sp, #0x37]
00000000002c2844	tbz	w8, #0x1f, 0x2c2850
00000000002c2848	ldr	x0, [sp, #0x20]
00000000002c284c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c2850	ldrsb	w8, [sp, #0x1f]
00000000002c2854	tbz	w8, #0x1f, 0x2c28a4
00000000002c2858	ldr	x0, [sp, #0x8]
00000000002c285c	b	0x2c28a0
00000000002c2860	ldr	x8, [x19, #0x8]
00000000002c2864	cbnz	x8, 0x2c28b4
00000000002c2868	ldr	x0, [x19]
00000000002c286c	b	0x2c28a0
00000000002c2870	adrp	x1, 870 ; 0x628000
00000000002c2874	add	x1, x1, #0xe37 ; literal pool for: "Activation succeeded but no activated licenses were found."
00000000002c2878	add	x0, sp, #0x58
00000000002c287c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c2880	ldr	x8, [x20]
00000000002c2884	ldr	x8, [x8, #0x18]
00000000002c2888	add	x1, sp, #0x58
00000000002c288c	mov	x0, x20
00000000002c2890	blr	x8
00000000002c2894	ldrsb	w8, [sp, #0x6f]
00000000002c2898	tbz	w8, #0x1f, 0x2c28a4
00000000002c289c	ldr	x0, [sp, #0x58]
00000000002c28a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c28a4	adrp	x1, 850 ; 0x614000
00000000002c28a8	add	x1, x1, #0xcff ; literal pool for: ""
00000000002c28ac	mov	x0, x19
00000000002c28b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c28b4	add	x8, sp, #0x40
00000000002c28b8	str	x8, [sp, #0x58]
00000000002c28bc	add	x0, sp, #0x58
00000000002c28c0	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c28c4	ldur	x8, [x29, #-0x58]
00000000002c28c8	adrp	x9, 952 ; 0x67a000
00000000002c28cc	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002c28d0	ldr	x9, [x9]
00000000002c28d4	cmp	x9, x8
00000000002c28d8	b.ne	0x2c28fc
00000000002c28dc	ldp	x29, x30, [sp, #0xf0]
00000000002c28e0	ldp	x20, x19, [sp, #0xe0]
00000000002c28e4	ldp	x22, x21, [sp, #0xd0]
00000000002c28e8	ldp	x24, x23, [sp, #0xc0]
00000000002c28ec	ldp	x26, x25, [sp, #0xb0]
00000000002c28f0	ldp	x28, x27, [sp, #0xa0]
00000000002c28f4	add	sp, sp, #0x100
00000000002c28f8	ret
00000000002c28fc	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000002c2900	mov	x19, x0
00000000002c2904	ldrsb	w8, [sp, #0x6f]
00000000002c2908	tbz	w8, #0x1f, 0x2c2968
00000000002c290c	ldr	x0, [sp, #0x58]
00000000002c2910	b	0x2c2940
00000000002c2914	b	0x2c2964
00000000002c2918	mov	x19, x0
00000000002c291c	ldrsb	w8, [sp, #0x37]
00000000002c2920	tbz	w8, #0x1f, 0x2c2934
00000000002c2924	ldr	x0, [sp, #0x20]
00000000002c2928	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c292c	b	0x2c2934
00000000002c2930	mov	x19, x0
00000000002c2934	ldrsb	w8, [sp, #0x1f]
00000000002c2938	tbz	w8, #0x1f, 0x2c2968
00000000002c293c	ldr	x0, [sp, #0x8]
00000000002c2940	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c2944	b	0x2c2968
00000000002c2948	b	0x2c2964
00000000002c294c	b	0x2c2950
00000000002c2950	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000002c2954	mov	w8, #-0x1
00000000002c2958	str	w8, [sp, #0x38]
00000000002c295c	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000002c2960	b	0x2c276c
00000000002c2964	mov	x19, x0
00000000002c2968	add	x8, sp, #0x40
00000000002c296c	str	x8, [sp, #0x20]
00000000002c2970	add	x0, sp, #0x20
00000000002c2974	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c2978	mov	x0, x19
00000000002c297c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperBase::FNEActivationCodeToBitMaskProductAndLevel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ProdCode&, LevCode&)`

- **符号原名**：`__ZN23FNEActivationHelperBase41FNEActivationCodeToBitMaskProductAndLevelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER8ProdCodeR7LevCode`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：160 行

```asm
00000000002c4fe8	sub	sp, sp, #0x70
00000000002c4fec	stp	x24, x23, [sp, #0x30]
00000000002c4ff0	stp	x22, x21, [sp, #0x40]
00000000002c4ff4	stp	x20, x19, [sp, #0x50]
00000000002c4ff8	stp	x29, x30, [sp, #0x60]
00000000002c4ffc	add	x29, sp, #0x60
00000000002c5000	mov	x19, x2
00000000002c5004	mov	x20, x1
00000000002c5008	stp	xzr, xzr, [sp, #0x18]
00000000002c500c	str	xzr, [sp, #0x28]
00000000002c5010	stp	xzr, xzr, [sp]
00000000002c5014	str	xzr, [sp, #0x10]
00000000002c5018	add	x1, sp, #0x18
00000000002c501c	mov	x2, sp
00000000002c5020	bl	__ZN10FNELicense19SplitFeatureDetailsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERS6_S9_
00000000002c5024	adrp	x8, 962 ; 0x687000
00000000002c5028	add	x8, x8, #0x270
00000000002c502c	ldr	x23, [x8]
00000000002c5030	mov	x0, x23
00000000002c5034	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c5038	mov	x2, x0
00000000002c503c	ldrsb	w24, [sp, #0x2f]
00000000002c5040	and	x21, x24, #0xff
00000000002c5044	tbnz	w24, #0x1f, 0x2c5060
00000000002c5048	cmp	x2, x21
00000000002c504c	b.ne	0x2c50a4
00000000002c5050	cmn	x2, #0x1
00000000002c5054	b.eq	0x2c520c
00000000002c5058	add	x0, sp, #0x18
00000000002c505c	b	0x2c5078
00000000002c5060	ldr	x22, [sp, #0x20]
00000000002c5064	cmp	x2, x22
00000000002c5068	b.ne	0x2c50e4
00000000002c506c	cmn	x2, #0x1
00000000002c5070	b.eq	0x2c520c
00000000002c5074	ldr	x0, [sp, #0x18]
00000000002c5078	mov	x1, x23
00000000002c507c	bl	0x575e84 ; symbol stub for: _memcmp
00000000002c5080	cbz	w0, 0x2c5144
00000000002c5084	adrp	x8, 962 ; 0x687000
00000000002c5088	add	x8, x8, #0x278
00000000002c508c	ldr	x23, [x8]
00000000002c5090	mov	x0, x23
00000000002c5094	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c5098	tbz	w24, #0x1f, 0x2c50b8
00000000002c509c	ldr	x22, [sp, #0x20]
00000000002c50a0	b	0x2c50f8
00000000002c50a4	adrp	x8, 962 ; 0x687000
00000000002c50a8	add	x8, x8, #0x278
00000000002c50ac	ldr	x23, [x8]
00000000002c50b0	mov	x0, x23
00000000002c50b4	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c50b8	cmp	x0, x21
00000000002c50bc	b.ne	0x2c50cc
00000000002c50c0	add	x0, sp, #0x18
00000000002c50c4	mov	x22, x21
00000000002c50c8	b	0x2c510c
00000000002c50cc	adrp	x8, 962 ; 0x687000
00000000002c50d0	add	x8, x8, #0x280
00000000002c50d4	ldr	x23, [x8]
00000000002c50d8	mov	x0, x23
00000000002c50dc	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c50e0	b	0x2c5134
00000000002c50e4	adrp	x8, 962 ; 0x687000
00000000002c50e8	add	x8, x8, #0x278
00000000002c50ec	ldr	x23, [x8]
00000000002c50f0	mov	x0, x23
00000000002c50f4	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c50f8	cmp	x0, x22
00000000002c50fc	b.ne	0x2c5154
00000000002c5100	cmn	x22, #0x1
00000000002c5104	b.eq	0x2c5218
00000000002c5108	ldr	x0, [sp, #0x18]
00000000002c510c	mov	x1, x23
00000000002c5110	mov	x2, x22
00000000002c5114	bl	0x575e84 ; symbol stub for: _memcmp
00000000002c5118	cbz	w0, 0x2c516c
00000000002c511c	adrp	x8, 962 ; 0x687000
00000000002c5120	add	x8, x8, #0x280
00000000002c5124	ldr	x23, [x8]
00000000002c5128	mov	x0, x23
00000000002c512c	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c5130	tbnz	w24, #0x1f, 0x2c517c
00000000002c5134	cmp	x0, x21
00000000002c5138	b.ne	0x2c51c4
00000000002c513c	add	x0, sp, #0x18
00000000002c5140	b	0x2c5198
00000000002c5144	mov	w8, #0x1
00000000002c5148	mov	w21, #0x1f
00000000002c514c	mov	w9, #0x1
00000000002c5150	b	0x2c51b4
00000000002c5154	adrp	x8, 962 ; 0x687000
00000000002c5158	add	x8, x8, #0x280
00000000002c515c	ldr	x23, [x8]
00000000002c5160	mov	x0, x23
00000000002c5164	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c5168	b	0x2c5180
00000000002c516c	mov	w9, #0x2
00000000002c5170	mov	w8, #0x1
00000000002c5174	mov	w21, #0x1e
00000000002c5178	b	0x2c51b4
00000000002c517c	ldr	x22, [sp, #0x20]
00000000002c5180	cmp	x0, x22
00000000002c5184	b.ne	0x2c51c4
00000000002c5188	cmn	x22, #0x1
00000000002c518c	b.eq	0x2c5224
00000000002c5190	ldr	x0, [sp, #0x18]
00000000002c5194	mov	x21, x22
00000000002c5198	mov	x1, x23
00000000002c519c	mov	x2, x21
00000000002c51a0	bl	0x575e84 ; symbol stub for: _memcmp
00000000002c51a4	mov	w21, #0x0
00000000002c51a8	cbnz	w0, 0x2c51c8
00000000002c51ac	mov	w9, #0x4
00000000002c51b0	mov	w8, #0x2
00000000002c51b4	str	w21, [x20]
00000000002c51b8	str	w8, [x19]
00000000002c51bc	mov	x21, x9
00000000002c51c0	b	0x2c51c8
00000000002c51c4	mov	w21, #0x0
00000000002c51c8	ldrsb	w8, [sp, #0x17]
00000000002c51cc	tbnz	w8, #0x1f, 0x2c51f0
00000000002c51d0	tbnz	w24, #0x7, 0x2c5200
00000000002c51d4	mov	x0, x21
00000000002c51d8	ldp	x29, x30, [sp, #0x60]
00000000002c51dc	ldp	x20, x19, [sp, #0x50]
00000000002c51e0	ldp	x22, x21, [sp, #0x40]
00000000002c51e4	ldp	x24, x23, [sp, #0x30]
00000000002c51e8	add	sp, sp, #0x70
00000000002c51ec	ret
00000000002c51f0	ldr	x0, [sp]
00000000002c51f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c51f8	ldrb	w24, [sp, #0x2f]
00000000002c51fc	tbz	w24, #0x7, 0x2c51d4
00000000002c5200	ldr	x0, [sp, #0x18]
00000000002c5204	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c5208	b	0x2c51d4
00000000002c520c	add	x0, sp, #0x18
00000000002c5210	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE20__throw_out_of_rangeB8ue170006Ev
00000000002c5214	b	0x2c522c
00000000002c5218	add	x0, sp, #0x18
00000000002c521c	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE20__throw_out_of_rangeB8ue170006Ev
00000000002c5220	b	0x2c522c
00000000002c5224	add	x0, sp, #0x18
00000000002c5228	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE20__throw_out_of_rangeB8ue170006Ev
00000000002c522c	brk	#0x1
00000000002c5230	bl	___clang_call_terminate
00000000002c5234	bl	___clang_call_terminate
00000000002c5238	bl	___clang_call_terminate
00000000002c523c	mov	x19, x0
00000000002c5240	ldrsb	w8, [sp, #0x17]
00000000002c5244	tbz	w8, #0x1f, 0x2c5250
00000000002c5248	ldr	x0, [sp]
00000000002c524c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c5250	ldrsb	w8, [sp, #0x2f]
00000000002c5254	tbz	w8, #0x1f, 0x2c5260
00000000002c5258	ldr	x0, [sp, #0x18]
00000000002c525c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c5260	mov	x0, x19
00000000002c5264	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperBase::LoadLicenseFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, UserInfo const&, ProgInfo&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int&, int&)`

- **符号原名**：`__ZN23FNEActivationHelperBase15LoadLicenseFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_RK8UserInfoR8ProgInfoS8_RiSE_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：148 行

```asm
00000000002c4b04	sub	sp, sp, #0xd0
00000000002c4b08	stp	x28, x27, [sp, #0x70]
00000000002c4b0c	stp	x26, x25, [sp, #0x80]
00000000002c4b10	stp	x24, x23, [sp, #0x90]
00000000002c4b14	stp	x22, x21, [sp, #0xa0]
00000000002c4b18	stp	x20, x19, [sp, #0xb0]
00000000002c4b1c	stp	x29, x30, [sp, #0xc0]
00000000002c4b20	add	x29, sp, #0xc0
00000000002c4b24	mov	x26, x7
00000000002c4b28	mov	x25, x6
00000000002c4b2c	mov	x27, x5
00000000002c4b30	mov	x22, x4
00000000002c4b34	mov	x23, x3
00000000002c4b38	mov	x24, x2
00000000002c4b3c	mov	x21, x1
00000000002c4b40	mov	x20, x0
00000000002c4b44	mov	x19, x8
00000000002c4b48	bl	__ZN23FNEActivationHelperBase29StoreCurrentActivatedFeaturesEv
00000000002c4b4c	stp	xzr, xzr, [sp, #0x58]
00000000002c4b50	str	xzr, [sp, #0x68]
00000000002c4b54	ldrsb	w8, [x27, #0x17]
00000000002c4b58	ldr	x9, [x27]
00000000002c4b5c	cmp	w8, #0x0
00000000002c4b60	csel	x2, x9, x27, lt
00000000002c4b64	add	x8, sp, #0x40
00000000002c4b68	add	x1, sp, #0x58
00000000002c4b6c	mov	w0, #0x1
00000000002c4b70	mov	w3, #0x0
00000000002c4b74	bl	__ZN13FNEActivation30GetActivatedLicensesOrFeaturesEbPNSt3__16vectorI10FNELicenseNS0_9allocatorIS2_EEEEPKcb
00000000002c4b78	ldp	x9, x8, [sp, #0x40]
00000000002c4b7c	sub	x8, x8, x9
00000000002c4b80	lsr	x8, x8, #4
00000000002c4b84	mov	w9, #0x6db7
00000000002c4b88	movk	w9, #0xb6db, lsl #16
00000000002c4b8c	mul	w8, w8, w9
00000000002c4b90	str	w8, [x25]
00000000002c4b94	ldp	x10, x8, [sp, #0x58]
00000000002c4b98	sub	x8, x8, x10
00000000002c4b9c	lsr	x8, x8, #4
00000000002c4ba0	mul	w8, w8, w9
00000000002c4ba4	str	w8, [x26]
00000000002c4ba8	ldr	w8, [x25]
00000000002c4bac	cmp	w8, #0x1
00000000002c4bb0	b.lt	0x2c4c14
00000000002c4bb4	adrp	x1, 848 ; 0x614000
00000000002c4bb8	add	x1, x1, #0xcff ; literal pool for: ""
00000000002c4bbc	add	x0, sp, #0x20
00000000002c4bc0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c4bc4	add	x4, sp, #0x20
00000000002c4bc8	mov	x8, x19
00000000002c4bcc	mov	x0, x20
00000000002c4bd0	mov	x1, x24
00000000002c4bd4	mov	x2, x23
00000000002c4bd8	mov	x3, x22
00000000002c4bdc	mov	w5, #0x3
00000000002c4be0	bl	__ZNK23FNEActivationHelperBase24ValidateRecentActivationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK8UserInfoR8ProgInfoS8_NS_23ActivationResultDisplayE
00000000002c4be4	ldrsb	w8, [sp, #0x37]
00000000002c4be8	tbz	w8, #0x1f, 0x2c4bf4
00000000002c4bec	ldr	x0, [sp, #0x20]
00000000002c4bf0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c4bf4	ldrsb	w8, [x19, #0x17]
00000000002c4bf8	tbnz	w8, #0x1f, 0x2c4c04
00000000002c4bfc	cbnz	w8, 0x2c4c94
00000000002c4c00	b	0x2c4c14
00000000002c4c04	ldr	x8, [x19, #0x8]
00000000002c4c08	cbnz	x8, 0x2c4c94
00000000002c4c0c	ldr	x0, [x19]
00000000002c4c10	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c4c14	adrp	x0, 850 ; 0x616000
00000000002c4c18	add	x0, x0, #0x3e0 ; literal pool for: "'"
00000000002c4c1c	add	x8, sp, #0x8
00000000002c4c20	mov	x1, x21
00000000002c4c24	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000002c4c28	adrp	x1, 869 ; 0x629000
00000000002c4c2c	add	x1, x1, #0x2f8 ; literal pool for: "' succeeded but NO activated licenses were found."
00000000002c4c30	add	x0, sp, #0x8
00000000002c4c34	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002c4c38	ldr	q0, [x0]
00000000002c4c3c	ldr	x8, [x0, #0x10]
00000000002c4c40	str	x8, [sp, #0x30]
00000000002c4c44	str	q0, [sp, #0x20]
00000000002c4c48	stp	xzr, xzr, [x0, #0x8]
00000000002c4c4c	str	xzr, [x0]
00000000002c4c50	ldr	x8, [x20]
00000000002c4c54	ldr	x8, [x8, #0x18]
00000000002c4c58	add	x1, sp, #0x20
00000000002c4c5c	mov	x0, x20
00000000002c4c60	blr	x8
00000000002c4c64	ldrsb	w8, [sp, #0x37]
00000000002c4c68	tbz	w8, #0x1f, 0x2c4c74
00000000002c4c6c	ldr	x0, [sp, #0x20]
00000000002c4c70	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c4c74	ldrsb	w8, [sp, #0x1f]
00000000002c4c78	tbz	w8, #0x1f, 0x2c4c84
00000000002c4c7c	ldr	x0, [sp, #0x8]
00000000002c4c80	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c4c84	adrp	x1, 848 ; 0x614000
00000000002c4c88	add	x1, x1, #0xcff ; literal pool for: ""
00000000002c4c8c	mov	x0, x19
00000000002c4c90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c4c94	add	x8, sp, #0x40
00000000002c4c98	str	x8, [sp, #0x20]
00000000002c4c9c	add	x0, sp, #0x20
00000000002c4ca0	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c4ca4	add	x8, sp, #0x58
00000000002c4ca8	str	x8, [sp, #0x40]
00000000002c4cac	add	x0, sp, #0x40
00000000002c4cb0	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c4cb4	ldp	x29, x30, [sp, #0xc0]
00000000002c4cb8	ldp	x20, x19, [sp, #0xb0]
00000000002c4cbc	ldp	x22, x21, [sp, #0xa0]
00000000002c4cc0	ldp	x24, x23, [sp, #0x90]
00000000002c4cc4	ldp	x26, x25, [sp, #0x80]
00000000002c4cc8	ldp	x28, x27, [sp, #0x70]
00000000002c4ccc	add	sp, sp, #0xd0
00000000002c4cd0	ret
00000000002c4cd4	b	0x2c4d20
00000000002c4cd8	mov	x19, x0
00000000002c4cdc	ldrsb	w8, [sp, #0x37]
00000000002c4ce0	tbz	w8, #0x1f, 0x2c4cf4
00000000002c4ce4	ldr	x0, [sp, #0x20]
00000000002c4ce8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c4cec	b	0x2c4cf4
00000000002c4cf0	mov	x19, x0
00000000002c4cf4	ldrsb	w8, [sp, #0x1f]
00000000002c4cf8	tbz	w8, #0x1f, 0x2c4d24
00000000002c4cfc	ldr	x0, [sp, #0x8]
00000000002c4d00	b	0x2c4d18
00000000002c4d04	b	0x2c4d20
00000000002c4d08	mov	x19, x0
00000000002c4d0c	ldrsb	w8, [sp, #0x37]
00000000002c4d10	tbz	w8, #0x1f, 0x2c4d24
00000000002c4d14	ldr	x0, [sp, #0x20]
00000000002c4d18	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c4d1c	b	0x2c4d24
00000000002c4d20	mov	x19, x0
00000000002c4d24	add	x8, sp, #0x40
00000000002c4d28	str	x8, [sp, #0x20]
00000000002c4d2c	add	x0, sp, #0x20
00000000002c4d30	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c4d34	b	0x2c4d3c
00000000002c4d38	mov	x19, x0
00000000002c4d3c	add	x8, sp, #0x58
00000000002c4d40	str	x8, [sp, #0x40]
00000000002c4d44	add	x0, sp, #0x40
00000000002c4d48	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c4d4c	mov	x0, x19
00000000002c4d50	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperBase::FNEFeatureToSKUName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN23FNEActivationHelperBase19FNEFeatureToSKUNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：143 行

```asm
00000000002c426c	stp	x24, x23, [sp, #-0x40]!
00000000002c4270	stp	x22, x21, [sp, #0x10]
00000000002c4274	stp	x20, x19, [sp, #0x20]
00000000002c4278	stp	x29, x30, [sp, #0x30]
00000000002c427c	add	x29, sp, #0x30
00000000002c4280	mov	x19, x0
00000000002c4284	mov	x20, x8
00000000002c4288	ldrsb	w8, [x0, #0x17]
00000000002c428c	and	x21, x8, #0xff
00000000002c4290	tbnz	w8, #0x1f, 0x2c42c8
00000000002c4294	cbz	w21, 0x2c4328
00000000002c4298	adrp	x8, 963 ; 0x687000
00000000002c429c	add	x8, x8, #0x270
00000000002c42a0	ldr	x23, [x8]
00000000002c42a4	mov	x0, x23
00000000002c42a8	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c42ac	cmp	x0, x21
00000000002c42b0	b.ne	0x2c4334
00000000002c42b4	mov	x22, x0
00000000002c42b8	cmn	x0, #0x1
00000000002c42bc	b.eq	0x2c4478
00000000002c42c0	mov	x0, x19
00000000002c42c4	b	0x2c42f8
00000000002c42c8	ldr	x22, [x19, #0x8]
00000000002c42cc	cbz	x22, 0x2c4328
00000000002c42d0	adrp	x8, 963 ; 0x687000
00000000002c42d4	add	x8, x8, #0x270
00000000002c42d8	ldr	x23, [x8]
00000000002c42dc	mov	x0, x23
00000000002c42e0	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c42e4	cmp	x0, x22
00000000002c42e8	b.ne	0x2c4370
00000000002c42ec	cmn	x22, #0x1
00000000002c42f0	b.eq	0x2c4478
00000000002c42f4	ldr	x0, [x19]
00000000002c42f8	mov	x1, x23
00000000002c42fc	mov	x2, x22
00000000002c4300	bl	0x575e84 ; symbol stub for: _memcmp
00000000002c4304	cbz	w0, 0x2c43d4
00000000002c4308	adrp	x8, 963 ; 0x687000
00000000002c430c	add	x8, x8, #0x278
00000000002c4310	ldr	x23, [x8]
00000000002c4314	mov	x0, x23
00000000002c4318	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c431c	tbz	w21, #0x7, 0x2c4348
00000000002c4320	ldr	x22, [x19, #0x8]
00000000002c4324	b	0x2c4384
00000000002c4328	adrp	x1, 848 ; 0x614000
00000000002c432c	add	x1, x1, #0xcff ; literal pool for: ""
00000000002c4330	b	0x2c4460
00000000002c4334	adrp	x8, 963 ; 0x687000
00000000002c4338	add	x8, x8, #0x278
00000000002c433c	ldr	x23, [x8]
00000000002c4340	mov	x0, x23
00000000002c4344	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c4348	mov	x22, x21
00000000002c434c	mov	x8, x19
00000000002c4350	cmp	x0, x21
00000000002c4354	b.eq	0x2c4398
00000000002c4358	adrp	x8, 963 ; 0x687000
00000000002c435c	add	x8, x8, #0x280
00000000002c4360	ldr	x23, [x8]
00000000002c4364	mov	x0, x23
00000000002c4368	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c436c	b	0x2c43c4
00000000002c4370	adrp	x8, 963 ; 0x687000
00000000002c4374	add	x8, x8, #0x278
00000000002c4378	ldr	x23, [x8]
00000000002c437c	mov	x0, x23
00000000002c4380	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c4384	cmp	x0, x22
00000000002c4388	b.ne	0x2c43e0
00000000002c438c	cmn	x22, #0x1
00000000002c4390	b.eq	0x2c4484
00000000002c4394	ldr	x8, [x19]
00000000002c4398	mov	x0, x8
00000000002c439c	mov	x1, x23
00000000002c43a0	mov	x2, x22
00000000002c43a4	bl	0x575e84 ; symbol stub for: _memcmp
00000000002c43a8	cbz	w0, 0x2c43f8
00000000002c43ac	adrp	x8, 963 ; 0x687000
00000000002c43b0	add	x8, x8, #0x280
00000000002c43b4	ldr	x23, [x8]
00000000002c43b8	mov	x0, x23
00000000002c43bc	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c43c0	tbnz	w21, #0x7, 0x2c4404
00000000002c43c4	mov	x8, x19
00000000002c43c8	cmp	x0, x21
00000000002c43cc	b.eq	0x2c4420
00000000002c43d0	b	0x2c4434
00000000002c43d4	adrp	x1, 869 ; 0x629000
00000000002c43d8	add	x1, x1, #0x32a ; literal pool for: "ChemOffice Professional"
00000000002c43dc	b	0x2c4460
00000000002c43e0	adrp	x8, 963 ; 0x687000
00000000002c43e4	add	x8, x8, #0x280
00000000002c43e8	ldr	x23, [x8]
00000000002c43ec	mov	x0, x23
00000000002c43f0	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c43f4	b	0x2c4408
00000000002c43f8	adrp	x1, 869 ; 0x629000
00000000002c43fc	add	x1, x1, #0x342 ; literal pool for: "ChemDraw Professional"
00000000002c4400	b	0x2c4460
00000000002c4404	ldr	x22, [x19, #0x8]
00000000002c4408	cmp	x0, x22
00000000002c440c	b.ne	0x2c4434
00000000002c4410	cmn	x22, #0x1
00000000002c4414	b.eq	0x2c4490
00000000002c4418	ldr	x8, [x19]
00000000002c441c	mov	x21, x22
00000000002c4420	mov	x0, x8
00000000002c4424	mov	x1, x23
00000000002c4428	mov	x2, x21
00000000002c442c	bl	0x575e84 ; symbol stub for: _memcmp
00000000002c4430	cbz	w0, 0x2c4458
00000000002c4434	adrp	x0, 869 ; 0x629000
00000000002c4438	add	x0, x0, #0x367 ; literal pool for: "Unknown feature: "
00000000002c443c	mov	x8, x20
00000000002c4440	mov	x1, x19
00000000002c4444	ldp	x29, x30, [sp, #0x30]
00000000002c4448	ldp	x20, x19, [sp, #0x20]
00000000002c444c	ldp	x22, x21, [sp, #0x10]
00000000002c4450	ldp	x24, x23, [sp], #0x40
00000000002c4454	b	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000002c4458	adrp	x1, 869 ; 0x629000
00000000002c445c	add	x1, x1, #0x358 ; literal pool for: "ChemDraw Prime"
00000000002c4460	mov	x0, x20
00000000002c4464	ldp	x29, x30, [sp, #0x30]
00000000002c4468	ldp	x20, x19, [sp, #0x20]
00000000002c446c	ldp	x22, x21, [sp, #0x10]
00000000002c4470	ldp	x24, x23, [sp], #0x40
00000000002c4474	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c4478	mov	x0, x19
00000000002c447c	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE20__throw_out_of_rangeB8ue170006Ev
00000000002c4480	b	0x2c4498
00000000002c4484	mov	x0, x19
00000000002c4488	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE20__throw_out_of_rangeB8ue170006Ev
00000000002c448c	b	0x2c4498
00000000002c4490	mov	x0, x19
00000000002c4494	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE20__throw_out_of_rangeB8ue170006Ev
00000000002c4498	brk	#0x1
00000000002c449c	bl	___clang_call_terminate
00000000002c44a0	bl	___clang_call_terminate
00000000002c44a4	bl	___clang_call_terminate
```

### `FNEActivationHelperBase::FNEFeatureToBitMaskProductAndLevel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ProdCode&, LevCode&)`

- **符号原名**：`__ZN23FNEActivationHelperBase34FNEFeatureToBitMaskProductAndLevelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER8ProdCodeR7LevCode`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：131 行

```asm
00000000002c4004	stp	x24, x23, [sp, #-0x40]!
00000000002c4008	stp	x22, x21, [sp, #0x10]
00000000002c400c	stp	x20, x19, [sp, #0x20]
00000000002c4010	stp	x29, x30, [sp, #0x30]
00000000002c4014	add	x29, sp, #0x30
00000000002c4018	mov	x19, x2
00000000002c401c	mov	x20, x1
00000000002c4020	mov	x21, x0
00000000002c4024	adrp	x8, 963 ; 0x687000
00000000002c4028	add	x8, x8, #0x270
00000000002c402c	ldr	x24, [x8]
00000000002c4030	mov	x0, x24
00000000002c4034	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c4038	mov	x2, x0
00000000002c403c	ldrsb	w8, [x21, #0x17]
00000000002c4040	and	x22, x8, #0xff
00000000002c4044	tbnz	w8, #0x1f, 0x2c4060
00000000002c4048	cmp	x2, x22
00000000002c404c	b.ne	0x2c40a4
00000000002c4050	mov	x0, x21
00000000002c4054	cmn	x2, #0x1
00000000002c4058	b.ne	0x2c4078
00000000002c405c	b	0x2c41e0
00000000002c4060	ldr	x23, [x21, #0x8]
00000000002c4064	cmp	x2, x23
00000000002c4068	b.ne	0x2c40e0
00000000002c406c	cmn	x2, #0x1
00000000002c4070	b.eq	0x2c41e0
00000000002c4074	ldr	x0, [x21]
00000000002c4078	mov	x1, x24
00000000002c407c	bl	0x575e84 ; symbol stub for: _memcmp
00000000002c4080	cbz	w0, 0x2c4140
00000000002c4084	adrp	x8, 963 ; 0x687000
00000000002c4088	add	x8, x8, #0x278
00000000002c408c	ldr	x24, [x8]
00000000002c4090	mov	x0, x24
00000000002c4094	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c4098	tbz	w22, #0x7, 0x2c40b8
00000000002c409c	ldr	x23, [x21, #0x8]
00000000002c40a0	b	0x2c40f4
00000000002c40a4	adrp	x8, 963 ; 0x687000
00000000002c40a8	add	x8, x8, #0x278
00000000002c40ac	ldr	x24, [x8]
00000000002c40b0	mov	x0, x24
00000000002c40b4	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c40b8	mov	x23, x22
00000000002c40bc	mov	x8, x21
00000000002c40c0	cmp	x0, x22
00000000002c40c4	b.eq	0x2c4108
00000000002c40c8	adrp	x8, 963 ; 0x687000
00000000002c40cc	add	x8, x8, #0x280
00000000002c40d0	ldr	x24, [x8]
00000000002c40d4	mov	x0, x24
00000000002c40d8	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c40dc	b	0x2c4134
00000000002c40e0	adrp	x8, 963 ; 0x687000
00000000002c40e4	add	x8, x8, #0x278
00000000002c40e8	ldr	x24, [x8]
00000000002c40ec	mov	x0, x24
00000000002c40f0	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c40f4	cmp	x0, x23
00000000002c40f8	b.ne	0x2c4150
00000000002c40fc	cmn	x23, #0x1
00000000002c4100	b.eq	0x2c41ec
00000000002c4104	ldr	x8, [x21]
00000000002c4108	mov	x0, x8
00000000002c410c	mov	x1, x24
00000000002c4110	mov	x2, x23
00000000002c4114	bl	0x575e84 ; symbol stub for: _memcmp
00000000002c4118	cbz	w0, 0x2c4168
00000000002c411c	adrp	x8, 963 ; 0x687000
00000000002c4120	add	x8, x8, #0x280
00000000002c4124	ldr	x24, [x8]
00000000002c4128	mov	x0, x24
00000000002c412c	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c4130	tbnz	w22, #0x7, 0x2c4178
00000000002c4134	cmp	x0, x22
00000000002c4138	b.eq	0x2c4194
00000000002c413c	b	0x2c41c8
00000000002c4140	mov	w8, #0x1
00000000002c4144	mov	w0, #0x1f
00000000002c4148	mov	w9, #0x1
00000000002c414c	b	0x2c41b8
00000000002c4150	adrp	x8, 963 ; 0x687000
00000000002c4154	add	x8, x8, #0x280
00000000002c4158	ldr	x24, [x8]
00000000002c415c	mov	x0, x24
00000000002c4160	bl	0x5762c8 ; symbol stub for: _strlen
00000000002c4164	b	0x2c417c
00000000002c4168	mov	w9, #0x2
00000000002c416c	mov	w8, #0x1
00000000002c4170	mov	w0, #0x1e
00000000002c4174	b	0x2c41b8
00000000002c4178	ldr	x23, [x21, #0x8]
00000000002c417c	cmp	x0, x23
00000000002c4180	b.ne	0x2c41c8
00000000002c4184	cmn	x23, #0x1
00000000002c4188	b.eq	0x2c41f8
00000000002c418c	ldr	x21, [x21]
00000000002c4190	mov	x22, x23
00000000002c4194	mov	x0, x21
00000000002c4198	mov	x1, x24
00000000002c419c	mov	x2, x22
00000000002c41a0	bl	0x575e84 ; symbol stub for: _memcmp
00000000002c41a4	mov	x8, x0
00000000002c41a8	mov	w0, #0x0
00000000002c41ac	cbnz	w8, 0x2c41cc
00000000002c41b0	mov	w9, #0x4
00000000002c41b4	mov	w8, #0x2
00000000002c41b8	str	w0, [x20]
00000000002c41bc	str	w8, [x19]
00000000002c41c0	mov	x0, x9
00000000002c41c4	b	0x2c41cc
00000000002c41c8	mov	w0, #0x0
00000000002c41cc	ldp	x29, x30, [sp, #0x30]
00000000002c41d0	ldp	x20, x19, [sp, #0x20]
00000000002c41d4	ldp	x22, x21, [sp, #0x10]
00000000002c41d8	ldp	x24, x23, [sp], #0x40
00000000002c41dc	ret
00000000002c41e0	mov	x0, x21
00000000002c41e4	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE20__throw_out_of_rangeB8ue170006Ev
00000000002c41e8	b	0x2c4200
00000000002c41ec	mov	x0, x21
00000000002c41f0	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE20__throw_out_of_rangeB8ue170006Ev
00000000002c41f4	b	0x2c4200
00000000002c41f8	mov	x0, x21
00000000002c41fc	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE20__throw_out_of_rangeB8ue170006Ev
00000000002c4200	brk	#0x1
00000000002c4204	bl	___clang_call_terminate
00000000002c4208	bl	___clang_call_terminate
00000000002c420c	bl	___clang_call_terminate
```

### `FNEActivationHelperBase::CreateModifiedActivationHTMLPage(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK23FNEActivationHelperBase32CreateModifiedActivationHTMLPageERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：131 行

```asm
00000000002c5854	sub	sp, sp, #0xa0
00000000002c5858	stp	x22, x21, [sp, #0x70]
00000000002c585c	stp	x20, x19, [sp, #0x80]
00000000002c5860	stp	x29, x30, [sp, #0x90]
00000000002c5864	add	x29, sp, #0x90
00000000002c5868	mov	x21, x2
00000000002c586c	mov	x20, x0
00000000002c5870	mov	x19, x8
00000000002c5874	ldr	x8, [x0]
00000000002c5878	ldr	x9, [x8, #0x30]
00000000002c587c	sub	x8, x29, #0x38
00000000002c5880	blr	x9
00000000002c5884	ldurb	w8, [x29, #-0x21]
00000000002c5888	sxtb	w9, w8
00000000002c588c	ldur	x10, [x29, #-0x30]
00000000002c5890	cmp	w9, #0x0
00000000002c5894	csel	x8, x10, x8, lt
00000000002c5898	cbz	x8, 0x2c5920
00000000002c589c	add	x8, sp, #0x40
00000000002c58a0	sub	x0, x29, #0x38
00000000002c58a4	bl	__ZN2cs14csFileAsStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002c58a8	ldrb	w8, [sp, #0x57]
00000000002c58ac	sxtb	w9, w8
00000000002c58b0	ldr	x10, [sp, #0x48]
00000000002c58b4	cmp	w9, #0x0
00000000002c58b8	csel	x8, x10, x8, lt
00000000002c58bc	cbz	x8, 0x2c5934
00000000002c58c0	adrp	x1, 868 ; 0x629000
00000000002c58c4	add	x1, x1, #0x7e9 ; literal pool for: "@@fnetsfolder"
00000000002c58c8	add	x0, sp, #0x20
00000000002c58cc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c58d0	adrp	x5, 853 ; 0x61a000
00000000002c58d4	add	x5, x5, #0xdd9 ; literal pool for: "_"
00000000002c58d8	add	x0, sp, #0x40
00000000002c58dc	add	x1, sp, #0x20
00000000002c58e0	mov	x2, x21
00000000002c58e4	mov	w3, #0x1
00000000002c58e8	mov	w4, #0x0
00000000002c58ec	mov	w6, #-0x1
00000000002c58f0	bl	0x574300 ; symbol stub for: __ZN2cs17str_replaceStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKS6_S9_NS_11csMatchCaseENS_15csWholeWordOnlyEPKci
00000000002c58f4	ldrsb	w8, [sp, #0x37]
00000000002c58f8	tbz	w8, #0x1f, 0x2c5904
00000000002c58fc	ldr	x0, [sp, #0x20]
00000000002c5900	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c5904	ldr	x8, [x20]
00000000002c5908	ldr	x9, [x8, #0x38]
00000000002c590c	add	x1, sp, #0x40
00000000002c5910	mov	x8, x19
00000000002c5914	mov	x0, x20
00000000002c5918	blr	x9
00000000002c591c	b	0x2c59bc
00000000002c5920	adrp	x1, 847 ; 0x614000
00000000002c5924	add	x1, x1, #0xcff ; literal pool for: ""
00000000002c5928	mov	x0, x19
00000000002c592c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c5930	b	0x2c59cc
00000000002c5934	adrp	x0, 868 ; 0x629000
00000000002c5938	add	x0, x0, #0x7c5 ; literal pool for: "Can't find activation help file at "
00000000002c593c	add	x8, sp, #0x8
00000000002c5940	sub	x1, x29, #0x38
00000000002c5944	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000002c5948	adrp	x1, 849 ; 0x616000
00000000002c594c	add	x1, x1, #0x9d1 ; literal pool for: "."
00000000002c5950	add	x0, sp, #0x8
00000000002c5954	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002c5958	ldr	q0, [x0]
00000000002c595c	ldr	x8, [x0, #0x10]
00000000002c5960	str	x8, [sp, #0x30]
00000000002c5964	str	q0, [sp, #0x20]
00000000002c5968	stp	xzr, xzr, [x0, #0x8]
00000000002c596c	str	xzr, [x0]
00000000002c5970	ldrsb	w8, [sp, #0x1f]
00000000002c5974	tbz	w8, #0x1f, 0x2c5980
00000000002c5978	ldr	x0, [sp, #0x8]
00000000002c597c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c5980	ldr	x8, [x20]
00000000002c5984	ldr	x8, [x8, #0x10]
00000000002c5988	add	x1, sp, #0x20
00000000002c598c	mov	x0, x20
00000000002c5990	mov	w2, #0x1
00000000002c5994	mov	w3, #0x1
00000000002c5998	blr	x8
00000000002c599c	adrp	x1, 847 ; 0x614000
00000000002c59a0	add	x1, x1, #0xcff ; literal pool for: ""
00000000002c59a4	mov	x0, x19
00000000002c59a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c59ac	ldrsb	w8, [sp, #0x37]
00000000002c59b0	tbz	w8, #0x1f, 0x2c59bc
00000000002c59b4	ldr	x0, [sp, #0x20]
00000000002c59b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c59bc	ldrsb	w8, [sp, #0x57]
00000000002c59c0	tbz	w8, #0x1f, 0x2c59cc
00000000002c59c4	ldr	x0, [sp, #0x40]
00000000002c59c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c59cc	ldursb	w8, [x29, #-0x21]
00000000002c59d0	tbz	w8, #0x1f, 0x2c59dc
00000000002c59d4	ldur	x0, [x29, #-0x38]
00000000002c59d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c59dc	ldp	x29, x30, [sp, #0x90]
00000000002c59e0	ldp	x20, x19, [sp, #0x80]
00000000002c59e4	ldp	x22, x21, [sp, #0x70]
00000000002c59e8	add	sp, sp, #0xa0
00000000002c59ec	ret
00000000002c59f0	mov	x19, x0
00000000002c59f4	ldrsb	w8, [sp, #0x1f]
00000000002c59f8	tbz	w8, #0x1f, 0x2c5a30
00000000002c59fc	ldr	x0, [sp, #0x8]
00000000002c5a00	b	0x2c5a2c
00000000002c5a04	b	0x2c5a14
00000000002c5a08	b	0x2c5a44
00000000002c5a0c	b	0x2c5a14
00000000002c5a10	b	0x2c5a1c
00000000002c5a14	mov	x19, x0
00000000002c5a18	b	0x2c5a30
00000000002c5a1c	mov	x19, x0
00000000002c5a20	ldrsb	w8, [sp, #0x37]
00000000002c5a24	tbz	w8, #0x1f, 0x2c5a30
00000000002c5a28	ldr	x0, [sp, #0x20]
00000000002c5a2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c5a30	ldrsb	w8, [sp, #0x57]
00000000002c5a34	tbz	w8, #0x1f, 0x2c5a48
00000000002c5a38	ldr	x0, [sp, #0x40]
00000000002c5a3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c5a40	b	0x2c5a48
00000000002c5a44	mov	x19, x0
00000000002c5a48	ldursb	w8, [x29, #-0x21]
00000000002c5a4c	tbz	w8, #0x1f, 0x2c5a58
00000000002c5a50	ldur	x0, [x29, #-0x38]
00000000002c5a54	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c5a58	mov	x0, x19
00000000002c5a5c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperBase::GenerateCapabilityRequestFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK23FNEActivationHelperBase29GenerateCapabilityRequestFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_bS8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：122 行

```asm
00000000002c3bf0	sub	sp, sp, #0xa0
00000000002c3bf4	stp	x24, x23, [sp, #0x60]
00000000002c3bf8	stp	x22, x21, [sp, #0x70]
00000000002c3bfc	stp	x20, x19, [sp, #0x80]
00000000002c3c00	stp	x29, x30, [sp, #0x90]
00000000002c3c04	add	x29, sp, #0x90
00000000002c3c08	mov	x19, x4
00000000002c3c0c	mov	x22, x3
00000000002c3c10	mov	x23, x2
00000000002c3c14	mov	x21, x1
00000000002c3c18	mov	x20, x0
00000000002c3c1c	ldrsb	w8, [x4, #0x17]
00000000002c3c20	ldr	x9, [x4]
00000000002c3c24	cmp	w8, #0x0
00000000002c3c28	csel	x0, x9, x4, lt
00000000002c3c2c	mov	w1, #0x0
00000000002c3c30	bl	0x575b0c ; symbol stub for: _access
00000000002c3c34	cbnz	w0, 0x2c3c4c
00000000002c3c38	ldrsb	w8, [x19, #0x17]
00000000002c3c3c	ldr	x9, [x19]
00000000002c3c40	cmp	w8, #0x0
00000000002c3c44	csel	x0, x9, x19, lt
00000000002c3c48	bl	0x576358 ; symbol stub for: _unlink
00000000002c3c4c	stp	xzr, xzr, [sp, #0x48]
00000000002c3c50	str	xzr, [sp, #0x58]
00000000002c3c54	str	wzr, [sp, #0x44]
00000000002c3c58	ldrsb	w8, [x19, #0x17]
00000000002c3c5c	ldr	x9, [x19]
00000000002c3c60	cmp	w8, #0x0
00000000002c3c64	csel	x4, x9, x19, lt
00000000002c3c68	add	x24, sp, #0x20
00000000002c3c6c	add	x8, sp, #0x20
00000000002c3c70	add	x0, sp, #0x44
00000000002c3c74	mov	w1, #0x1
00000000002c3c78	mov	x2, x23
00000000002c3c7c	mov	x3, x22
00000000002c3c80	mov	x5, #0x0
00000000002c3c84	bl	__ZN13FNEActivation17PerformActivationERibRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEiPKcPi
00000000002c3c88	add	x0, sp, #0x48
00000000002c3c8c	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE13__vdeallocateEv
00000000002c3c90	ldr	q0, [sp, #0x20]
00000000002c3c94	stur	q0, [sp, #0x48]
00000000002c3c98	ldr	x8, [sp, #0x30]
00000000002c3c9c	str	x8, [sp, #0x58]
00000000002c3ca0	stp	xzr, xzr, [sp, #0x20]
00000000002c3ca4	str	xzr, [sp, #0x30]
00000000002c3ca8	str	x24, [sp, #0x8]
00000000002c3cac	add	x0, sp, #0x8
00000000002c3cb0	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c3cb4	ldrsb	w8, [x19, #0x17]
00000000002c3cb8	ldr	x9, [x19]
00000000002c3cbc	cmp	w8, #0x0
00000000002c3cc0	csel	x0, x9, x19, lt
00000000002c3cc4	mov	w1, #0x0
00000000002c3cc8	bl	0x575b0c ; symbol stub for: _access
00000000002c3ccc	cmp	w0, #0x0
00000000002c3cd0	cset	w19, eq
00000000002c3cd4	add	x8, sp, #0x48
00000000002c3cd8	str	x8, [sp, #0x20]
00000000002c3cdc	add	x0, sp, #0x20
00000000002c3ce0	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c3ce4	mov	x0, x19
00000000002c3ce8	ldp	x29, x30, [sp, #0x90]
00000000002c3cec	ldp	x20, x19, [sp, #0x80]
00000000002c3cf0	ldp	x22, x21, [sp, #0x70]
00000000002c3cf4	ldp	x24, x23, [sp, #0x60]
00000000002c3cf8	add	sp, sp, #0xa0
00000000002c3cfc	ret
00000000002c3d00	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000002c3d04	adrp	x0, 851 ; 0x616000
00000000002c3d08	add	x0, x0, #0x3e0 ; literal pool for: "'"
00000000002c3d0c	add	x8, sp, #0x8
00000000002c3d10	mov	x1, x21
00000000002c3d14	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000002c3d18	adrp	x1, 870 ; 0x629000
00000000002c3d1c	add	x1, x1, #0x78d ; literal pool for: "' failed with an unknown error.\nPlease try again later."
00000000002c3d20	add	x0, sp, #0x8
00000000002c3d24	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002c3d28	ldr	q0, [x0]
00000000002c3d2c	ldr	x8, [x0, #0x10]
00000000002c3d30	str	x8, [sp, #0x30]
00000000002c3d34	str	q0, [sp, #0x20]
00000000002c3d38	stp	xzr, xzr, [x0, #0x8]
00000000002c3d3c	str	xzr, [x0]
00000000002c3d40	ldr	x8, [x20]
00000000002c3d44	ldr	x8, [x8, #0x18]
00000000002c3d48	add	x1, sp, #0x20
00000000002c3d4c	mov	x0, x20
00000000002c3d50	blr	x8
00000000002c3d54	ldrsb	w8, [sp, #0x37]
00000000002c3d58	tbz	w8, #0x1f, 0x2c3d64
00000000002c3d5c	ldr	x0, [sp, #0x20]
00000000002c3d60	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c3d64	ldrsb	w8, [sp, #0x1f]
00000000002c3d68	tbz	w8, #0x1f, 0x2c3d74
00000000002c3d6c	ldr	x0, [sp, #0x8]
00000000002c3d70	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c3d74	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000002c3d78	b	0x2c3cb4
00000000002c3d7c	mov	x19, x0
00000000002c3d80	b	0x2c3dbc
00000000002c3d84	mov	x19, x0
00000000002c3d88	ldrsb	w8, [sp, #0x37]
00000000002c3d8c	tbz	w8, #0x1f, 0x2c3da0
00000000002c3d90	ldr	x0, [sp, #0x20]
00000000002c3d94	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c3d98	b	0x2c3da0
00000000002c3d9c	mov	x19, x0
00000000002c3da0	ldrsb	w8, [sp, #0x1f]
00000000002c3da4	tbz	w8, #0x1f, 0x2c3db8
00000000002c3da8	ldr	x0, [sp, #0x8]
00000000002c3dac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c3db0	b	0x2c3db8
00000000002c3db4	mov	x19, x0
00000000002c3db8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000002c3dbc	add	x8, sp, #0x48
00000000002c3dc0	str	x8, [sp, #0x20]
00000000002c3dc4	add	x0, sp, #0x20
00000000002c3dc8	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c3dcc	mov	x0, x19
00000000002c3dd0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000002c3dd4	bl	___clang_call_terminate
```

### `FNEActivationHelperBase::WriteHelpFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK23FNEActivationHelperBase13WriteHelpFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：121 行

```asm
00000000002c5da4	stp	x22, x21, [sp, #-0x30]!
00000000002c5da8	stp	x20, x19, [sp, #0x10]
00000000002c5dac	stp	x29, x30, [sp, #0x20]
00000000002c5db0	add	x29, sp, #0x20
00000000002c5db4	sub	sp, sp, #0x260
00000000002c5db8	mov	x20, x1
00000000002c5dbc	mov	x19, x8
00000000002c5dc0	adrp	x8, 949 ; 0x67a000
00000000002c5dc4	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002c5dc8	ldr	x8, [x8]
00000000002c5dcc	stur	x8, [x29, #-0x28]
00000000002c5dd0	adrp	x0, 868 ; 0x629000
00000000002c5dd4	add	x0, x0, #0x89c ; literal pool for: ".html"
00000000002c5dd8	adrp	x1, 868 ; 0x629000
00000000002c5ddc	add	x1, x1, #0x8a2 ; literal pool for: "CS$"
00000000002c5de0	mov	x8, sp
00000000002c5de4	mov	x2, #0x0
00000000002c5de8	bl	0x5732d4 ; symbol stub for: __Z18CreateTempFilenamePKcS0_S0_
00000000002c5dec	ldrsb	w8, [sp, #0x17]
00000000002c5df0	tbnz	w8, #0x1f, 0x2c5e00
00000000002c5df4	cbz	w8, 0x2c5ef8
00000000002c5df8	mov	x1, sp
00000000002c5dfc	b	0x2c5e0c
00000000002c5e00	ldr	x8, [sp, #0x8]
00000000002c5e04	cbz	x8, 0x2c5ef8
00000000002c5e08	ldr	x1, [sp]
00000000002c5e0c	add	x0, sp, #0x20
00000000002c5e10	mov	w2, #0x10
00000000002c5e14	bl	__ZNSt3__114basic_ofstreamIcNS_11char_traitsIcEEEC1EPKcj
00000000002c5e18	ldr	x8, [sp, #0xa0]
00000000002c5e1c	cbz	x8, 0x2c5ea0
00000000002c5e20	ldrb	w8, [x20, #0x17]
00000000002c5e24	sxtb	w9, w8
00000000002c5e28	ldp	x10, x11, [x20]
00000000002c5e2c	cmp	w9, #0x0
00000000002c5e30	csel	x1, x10, x20, lt
00000000002c5e34	csel	x2, x11, x8, lt
00000000002c5e38	add	x0, sp, #0x20
00000000002c5e3c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002c5e40	mov	x20, x0
00000000002c5e44	ldr	x8, [x0]
00000000002c5e48	ldur	x8, [x8, #-0x18]
00000000002c5e4c	add	x0, x0, x8
00000000002c5e50	add	x8, sp, #0x18
00000000002c5e54	bl	0x575350 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000002c5e58	adrp	x1, 949 ; 0x67a000
00000000002c5e5c	ldr	x1, [x1, #0x588] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000002c5e60	add	x0, sp, #0x18
00000000002c5e64	bl	0x575338 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000002c5e68	ldr	x8, [x0]
00000000002c5e6c	ldr	x8, [x8, #0x38]
00000000002c5e70	mov	w1, #0xa
00000000002c5e74	blr	x8
00000000002c5e78	mov	x21, x0
00000000002c5e7c	add	x0, sp, #0x18
00000000002c5e80	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002c5e84	mov	x0, x20
00000000002c5e88	mov	x1, x21
00000000002c5e8c	bl	0x575644 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000002c5e90	mov	x0, x20
00000000002c5e94	bl	0x575650 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000002c5e98	add	x0, sp, #0x20
00000000002c5e9c	bl	0x575650 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000002c5ea0	ldr	q0, [sp]
00000000002c5ea4	str	q0, [x19]
00000000002c5ea8	ldr	x8, [sp, #0x10]
00000000002c5eac	str	x8, [x19, #0x10]
00000000002c5eb0	stp	xzr, xzr, [sp, #0x8]
00000000002c5eb4	str	xzr, [sp]
00000000002c5eb8	adrp	x19, 949 ; 0x67a000
00000000002c5ebc	ldr	x19, [x19, #0x9d8] ; literal pool symbol address: __ZTTNSt3__114basic_ofstreamIcNS_11char_traitsIcEEEE
00000000002c5ec0	ldr	x8, [x19]
00000000002c5ec4	str	x8, [sp, #0x20]
00000000002c5ec8	ldr	x9, [x19, #0x18]
00000000002c5ecc	ldur	x8, [x8, #-0x18]
00000000002c5ed0	add	x20, sp, #0x20
00000000002c5ed4	str	x9, [x20, x8]
00000000002c5ed8	add	x0, x20, #0x8
00000000002c5edc	bl	0x57559c ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEED1Ev
00000000002c5ee0	add	x1, x19, #0x8
00000000002c5ee4	add	x0, sp, #0x20
00000000002c5ee8	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000002c5eec	add	x0, x20, #0x1a0
00000000002c5ef0	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000002c5ef4	b	0x2c5f08
00000000002c5ef8	adrp	x1, 847 ; 0x614000
00000000002c5efc	add	x1, x1, #0xcff ; literal pool for: ""
00000000002c5f00	mov	x0, x19
00000000002c5f04	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c5f08	ldrsb	w8, [sp, #0x17]
00000000002c5f0c	tbz	w8, #0x1f, 0x2c5f18
00000000002c5f10	ldr	x0, [sp]
00000000002c5f14	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c5f18	ldur	x8, [x29, #-0x28]
00000000002c5f1c	adrp	x9, 949 ; 0x67a000
00000000002c5f20	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002c5f24	ldr	x9, [x9]
00000000002c5f28	cmp	x9, x8
00000000002c5f2c	b.ne	0x2c5f44
00000000002c5f30	add	sp, sp, #0x260
00000000002c5f34	ldp	x29, x30, [sp, #0x20]
00000000002c5f38	ldp	x20, x19, [sp, #0x10]
00000000002c5f3c	ldp	x22, x21, [sp], #0x30
00000000002c5f40	ret
00000000002c5f44	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000002c5f48	b	0x2c5f4c
00000000002c5f4c	mov	x19, x0
00000000002c5f50	b	0x2c5f70
00000000002c5f54	mov	x19, x0
00000000002c5f58	add	x0, sp, #0x18
00000000002c5f5c	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002c5f60	b	0x2c5f68
00000000002c5f64	mov	x19, x0
00000000002c5f68	add	x0, sp, #0x20
00000000002c5f6c	bl	__ZNSt3__114basic_ofstreamIcNS_11char_traitsIcEEED1Ev
00000000002c5f70	ldrsb	w8, [sp, #0x17]
00000000002c5f74	tbz	w8, #0x1f, 0x2c5f80
00000000002c5f78	ldr	x0, [sp]
00000000002c5f7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c5f80	mov	x0, x19
00000000002c5f84	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperBase::UpdateLicenseFromServer(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, UserInfo const&, ProgInfo&)`

- **符号原名**：`__ZN23FNEActivationHelperBase23UpdateLicenseFromServerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK8UserInfoR8ProgInfo`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：105 行

```asm
00000000002c3e60	sub	sp, sp, #0xb0
00000000002c3e64	stp	x24, x23, [sp, #0x70]
00000000002c3e68	stp	x22, x21, [sp, #0x80]
00000000002c3e6c	stp	x20, x19, [sp, #0x90]
00000000002c3e70	stp	x29, x30, [sp, #0xa0]
00000000002c3e74	add	x29, sp, #0xa0
00000000002c3e78	mov	x19, x3
00000000002c3e7c	mov	x20, x2
00000000002c3e80	mov	x21, x1
00000000002c3e84	mov	x22, x0
00000000002c3e88	stp	xzr, xzr, [sp, #0x50]
00000000002c3e8c	str	xzr, [sp, #0x60]
00000000002c3e90	str	wzr, [sp, #0x4c]
00000000002c3e94	bl	__ZN23FNEActivationHelperBase29StoreCurrentActivatedFeaturesEv
00000000002c3e98	adrp	x1, 849 ; 0x614000
00000000002c3e9c	add	x1, x1, #0xcff ; literal pool for: ""
00000000002c3ea0	add	x0, sp, #0x18
00000000002c3ea4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c3ea8	add	x23, sp, #0x30
00000000002c3eac	add	x8, sp, #0x30
00000000002c3eb0	add	x0, sp, #0x4c
00000000002c3eb4	add	x2, sp, #0x18
00000000002c3eb8	mov	w3, #0x0
00000000002c3ebc	mov	x4, #0x0
00000000002c3ec0	mov	w1, #0x1
00000000002c3ec4	mov	x5, #0x0
00000000002c3ec8	bl	__ZN13FNEActivation17PerformActivationERibRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEiPKcPi
00000000002c3ecc	add	x0, sp, #0x50
00000000002c3ed0	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE13__vdeallocateEv
00000000002c3ed4	ldr	q0, [sp, #0x30]
00000000002c3ed8	str	q0, [sp, #0x50]
00000000002c3edc	ldr	x8, [sp, #0x40]
00000000002c3ee0	str	x8, [sp, #0x60]
00000000002c3ee4	stp	xzr, xzr, [sp, #0x30]
00000000002c3ee8	str	xzr, [sp, #0x40]
00000000002c3eec	stur	x23, [x29, #-0x38]
00000000002c3ef0	sub	x0, x29, #0x38
00000000002c3ef4	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c3ef8	ldrsb	w8, [sp, #0x2f]
00000000002c3efc	tbz	w8, #0x1f, 0x2c3f08
00000000002c3f00	ldr	x0, [sp, #0x18]
00000000002c3f04	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c3f08	ldr	w23, [sp, #0x4c]
00000000002c3f0c	cmp	w23, #0x1
00000000002c3f10	b.lt	0x2c3f68
00000000002c3f14	adrp	x1, 849 ; 0x614000
00000000002c3f18	add	x1, x1, #0xcff ; literal pool for: ""
00000000002c3f1c	add	x0, sp, #0x30
00000000002c3f20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c3f24	mov	x8, sp
00000000002c3f28	add	x4, sp, #0x30
00000000002c3f2c	mov	x0, x22
00000000002c3f30	mov	x1, x21
00000000002c3f34	mov	x2, x20
00000000002c3f38	mov	x3, x19
00000000002c3f3c	mov	w5, #0x0
00000000002c3f40	bl	__ZNK23FNEActivationHelperBase24ValidateRecentActivationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK8UserInfoR8ProgInfoS8_NS_23ActivationResultDisplayE
00000000002c3f44	ldrsb	w8, [sp, #0x17]
00000000002c3f48	tbz	w8, #0x1f, 0x2c3f54
00000000002c3f4c	ldr	x0, [sp]
00000000002c3f50	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c3f54	ldrsb	w8, [sp, #0x47]
00000000002c3f58	tbz	w8, #0x1f, 0x2c3f64
00000000002c3f5c	ldr	x0, [sp, #0x30]
00000000002c3f60	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c3f64	ldr	w23, [sp, #0x4c]
00000000002c3f68	add	x8, sp, #0x50
00000000002c3f6c	str	x8, [sp, #0x30]
00000000002c3f70	add	x0, sp, #0x30
00000000002c3f74	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c3f78	mov	x0, x23
00000000002c3f7c	ldp	x29, x30, [sp, #0xa0]
00000000002c3f80	ldp	x20, x19, [sp, #0x90]
00000000002c3f84	ldp	x22, x21, [sp, #0x80]
00000000002c3f88	ldp	x24, x23, [sp, #0x70]
00000000002c3f8c	add	sp, sp, #0xb0
00000000002c3f90	ret
00000000002c3f94	mov	x19, x0
00000000002c3f98	ldrsb	w8, [sp, #0x47]
00000000002c3f9c	tbz	w8, #0x1f, 0x2c3fb0
00000000002c3fa0	ldr	x0, [sp, #0x30]
00000000002c3fa4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c3fa8	b	0x2c3fb0
00000000002c3fac	mov	x19, x0
00000000002c3fb0	add	x8, sp, #0x50
00000000002c3fb4	str	x8, [sp, #0x30]
00000000002c3fb8	add	x0, sp, #0x30
00000000002c3fbc	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c3fc0	mov	x0, x19
00000000002c3fc4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000002c3fc8	mov	x23, x0
00000000002c3fcc	ldrsb	w8, [sp, #0x2f]
00000000002c3fd0	tbz	w8, #0x1f, 0x2c3fe8
00000000002c3fd4	ldr	x0, [sp, #0x18]
00000000002c3fd8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c3fdc	b	0x2c3fe8
00000000002c3fe0	b	0x2c3fe4
00000000002c3fe4	mov	x23, x0
00000000002c3fe8	mov	x0, x23
00000000002c3fec	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000002c3ff0	mov	w8, #-0x1
00000000002c3ff4	str	w8, [sp, #0x4c]
00000000002c3ff8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000002c3ffc	b	0x2c3f08
00000000002c4000	b	0x2c3fac
```

### `FNEActivationHelperBase::FNEActivationHelperBase()`

- **符号原名**：`__ZN23FNEActivationHelperBaseC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
00000000002c2544	sub	sp, sp, #0x60
00000000002c2548	stp	x22, x21, [sp, #0x30]
00000000002c254c	stp	x20, x19, [sp, #0x40]
00000000002c2550	stp	x29, x30, [sp, #0x50]
00000000002c2554	add	x29, sp, #0x50
00000000002c2558	mov	x19, x0
00000000002c255c	adrp	x8, 985 ; 0x69b000
00000000002c2560	add	x8, x8, #0x730
00000000002c2564	str	x8, [x0]
00000000002c2568	movi.2d	v0, #0000000000000000
00000000002c256c	mov	x21, x0
00000000002c2570	str	q0, [x21, #0x10]!
00000000002c2574	stp	q0, q0, [x0, #0x20]
00000000002c2578	adrp	x1, 850 ; 0x614000
00000000002c257c	add	x1, x1, #0xcff ; literal pool for: ""
00000000002c2580	add	x0, sp, #0x18
00000000002c2584	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c2588	adrp	x1, 850 ; 0x614000
00000000002c258c	add	x1, x1, #0xcff ; literal pool for: ""
00000000002c2590	mov	x0, sp
00000000002c2594	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c2598	add	x0, x19, #0x40
00000000002c259c	add	x1, sp, #0x18
00000000002c25a0	mov	x2, sp
00000000002c25a4	bl	__ZN10FNELicenseC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000002c25a8	ldrsb	w8, [sp, #0x17]
00000000002c25ac	tbz	w8, #0x1f, 0x2c25b8
00000000002c25b0	ldr	x0, [sp]
00000000002c25b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c25b8	ldrsb	w8, [sp, #0x2f]
00000000002c25bc	tbz	w8, #0x1f, 0x2c25c8
00000000002c25c0	ldr	x0, [sp, #0x18]
00000000002c25c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c25c8	strb	wzr, [x19, #0xb0]
00000000002c25cc	mov	w8, #0x3
00000000002c25d0	str	w8, [x19, #0x8]
00000000002c25d4	mov	x0, x19
00000000002c25d8	ldp	x29, x30, [sp, #0x50]
00000000002c25dc	ldp	x20, x19, [sp, #0x40]
00000000002c25e0	ldp	x22, x21, [sp, #0x30]
00000000002c25e4	add	sp, sp, #0x60
00000000002c25e8	ret
00000000002c25ec	mov	x20, x0
00000000002c25f0	ldrsb	w8, [sp, #0x17]
00000000002c25f4	tbz	w8, #0x1f, 0x2c2608
00000000002c25f8	ldr	x0, [sp]
00000000002c25fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c2600	b	0x2c2608
00000000002c2604	mov	x20, x0
00000000002c2608	ldrsb	w8, [sp, #0x2f]
00000000002c260c	tbz	w8, #0x1f, 0x2c2620
00000000002c2610	ldr	x0, [sp, #0x18]
00000000002c2614	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c2618	b	0x2c2620
00000000002c261c	mov	x20, x0
00000000002c2620	add	x8, x19, #0x28
00000000002c2624	str	x8, [sp, #0x18]
00000000002c2628	add	x0, sp, #0x18
00000000002c262c	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c2630	str	x21, [sp, #0x18]
00000000002c2634	add	x0, sp, #0x18
00000000002c2638	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c263c	mov	x0, x20
00000000002c2640	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperBase::GetFNOLoginURL() const`

- **符号原名**：`__ZNK23FNEActivationHelperBase14GetFNOLoginURLEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：63 行

```asm
00000000002c5ca8	stp	x24, x23, [sp, #-0x40]!
00000000002c5cac	stp	x22, x21, [sp, #0x10]
00000000002c5cb0	stp	x20, x19, [sp, #0x20]
00000000002c5cb4	stp	x29, x30, [sp, #0x30]
00000000002c5cb8	add	x29, sp, #0x30
00000000002c5cbc	mov	x19, x8
00000000002c5cc0	stp	xzr, xzr, [x8]
00000000002c5cc4	str	xzr, [x8, #0x10]
00000000002c5cc8	adrp	x9, 1095 ; 0x70c000
00000000002c5ccc	add	x9, x9, #0x9d8
00000000002c5cd0	ldrb	w8, [x9, #0x17]
00000000002c5cd4	sxtb	w10, w8
00000000002c5cd8	cmp	w10, #0x0
00000000002c5cdc	ldp	x11, x10, [x9]
00000000002c5ce0	csel	x8, x10, x8, lt
00000000002c5ce4	csel	x21, x11, x9, lt
00000000002c5ce8	cmp	x8, #0x3
00000000002c5cec	b.ge	0x2c5cfc
00000000002c5cf0	adrp	x20, 868 ; 0x629000
00000000002c5cf4	add	x20, x20, #0x859 ; literal pool for: "https://flex1637.flexnetoperations.com/flexnet/operations/logon.do"
00000000002c5cf8	b	0x2c5d68
00000000002c5cfc	add	x22, x21, x8
00000000002c5d00	mov	w23, #0x6175
00000000002c5d04	mov	w24, #0x74
00000000002c5d08	mov	x0, x21
00000000002c5d0c	adrp	x20, 868 ; 0x629000
00000000002c5d10	add	x20, x20, #0x859 ; literal pool for: "https://flex1637.flexnetoperations.com/flexnet/operations/logon.do"
00000000002c5d14	sub	x2, x8, #0x2
00000000002c5d18	mov	w1, #0x75
00000000002c5d1c	bl	0x575e78 ; symbol stub for: _memchr
00000000002c5d20	cbz	x0, 0x2c5d68
00000000002c5d24	ldrh	w8, [x0]
00000000002c5d28	eor	w8, w8, w23
00000000002c5d2c	ldrb	w9, [x0, #0x2]
00000000002c5d30	eor	w9, w9, w24
00000000002c5d34	orr	w8, w8, w9
00000000002c5d38	cbz	w8, 0x2c5d50
00000000002c5d3c	add	x0, x0, #0x1
00000000002c5d40	sub	x8, x22, x0
00000000002c5d44	cmp	x8, #0x3
00000000002c5d48	b.ge	0x2c5d14
00000000002c5d4c	b	0x2c5d68
00000000002c5d50	sub	x8, x0, x21
00000000002c5d54	cmn	x8, #0x1
00000000002c5d58	ccmp	x0, x22, #0x4, ne
00000000002c5d5c	adrp	x8, 868 ; 0x629000
00000000002c5d60	add	x8, x8, #0x812 ; literal pool for: "https://flex1637-uat.flexnetoperations.com/flexnet/operations/logon.do"
00000000002c5d64	csel	x20, x20, x8, eq
00000000002c5d68	mov	x0, x19
00000000002c5d6c	mov	x1, x20
00000000002c5d70	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002c5d74	ldp	x29, x30, [sp, #0x30]
00000000002c5d78	ldp	x20, x19, [sp, #0x20]
00000000002c5d7c	ldp	x22, x21, [sp, #0x10]
00000000002c5d80	ldp	x24, x23, [sp], #0x40
00000000002c5d84	ret
00000000002c5d88	mov	x20, x0
00000000002c5d8c	ldrsb	w8, [x19, #0x17]
00000000002c5d90	tbz	w8, #0x1f, 0x2c5d9c
00000000002c5d94	ldr	x0, [x19]
00000000002c5d98	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c5d9c	mov	x0, x20
00000000002c5da0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperBase::FetchLicenseDetails() const`

- **符号原名**：`__ZNK23FNEActivationHelperBase19FetchLicenseDetailsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
00000000002c44b4	sub	sp, sp, #0x50
00000000002c44b8	stp	x22, x21, [sp, #0x20]
00000000002c44bc	stp	x20, x19, [sp, #0x30]
00000000002c44c0	stp	x29, x30, [sp, #0x40]
00000000002c44c4	add	x29, sp, #0x40
00000000002c44c8	ldrb	w8, [x0, #0xb0]
00000000002c44cc	cbnz	w8, 0x2c457c
00000000002c44d0	mov	x19, x0
00000000002c44d4	add	x1, x0, #0x10
00000000002c44d8	mov	x20, sp
00000000002c44dc	mov	w21, #0x1
00000000002c44e0	mov	x8, sp
00000000002c44e4	mov	w0, #0x1
00000000002c44e8	mov	x2, #0x0
00000000002c44ec	mov	w3, #0x0
00000000002c44f0	bl	__ZN13FNEActivation30GetActivatedLicensesOrFeaturesEbPNSt3__16vectorI10FNELicenseNS0_9allocatorIS2_EEEEPKcb
00000000002c44f4	add	x0, x19, #0x28
00000000002c44f8	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE13__vdeallocateEv
00000000002c44fc	ldr	q0, [sp]
00000000002c4500	stur	q0, [x19, #0x28]
00000000002c4504	ldr	x8, [sp, #0x10]
00000000002c4508	str	x8, [x19, #0x38]
00000000002c450c	stp	xzr, xzr, [sp]
00000000002c4510	stp	xzr, x20, [sp, #0x10]
00000000002c4514	add	x0, sp, #0x18
00000000002c4518	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c451c	ldp	x9, x8, [x19, #0x28]
00000000002c4520	cmp	x9, x8
00000000002c4524	b.eq	0x2c4578
00000000002c4528	add	x20, x9, #0x18
00000000002c452c	ldrb	w9, [x20, #0x18]
00000000002c4530	cbz	w9, 0x2c4548
00000000002c4534	add	x9, x20, #0x58
00000000002c4538	add	x20, x20, #0x70
00000000002c453c	cmp	x9, x8
00000000002c4540	b.ne	0x2c452c
00000000002c4544	b	0x2c4578
00000000002c4548	add	x0, x19, #0x40
00000000002c454c	sub	x1, x20, #0x18
00000000002c4550	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002c4554	add	x0, x19, #0x58
00000000002c4558	mov	x1, x20
00000000002c455c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002c4560	ldur	q0, [x20, #0x28]
00000000002c4564	ldur	q1, [x20, #0x38]
00000000002c4568	ldur	q2, [x20, #0x48]
00000000002c456c	ldur	q3, [x20, #0x18]
00000000002c4570	stp	q1, q2, [x19, #0x90]
00000000002c4574	stp	q3, q0, [x19, #0x70]
00000000002c4578	strb	w21, [x19, #0xb0]
00000000002c457c	ldp	x29, x30, [sp, #0x40]
00000000002c4580	ldp	x20, x19, [sp, #0x30]
00000000002c4584	ldp	x22, x21, [sp, #0x20]
00000000002c4588	add	sp, sp, #0x50
00000000002c458c	ret
```

### `FNEActivationHelperBase::ShowFNEActivationHelp() const`

- **符号原名**：`__ZNK23FNEActivationHelperBase21ShowFNEActivationHelpEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
00000000002c5be0	sub	sp, sp, #0x50
00000000002c5be4	stp	x20, x19, [sp, #0x30]
00000000002c5be8	stp	x29, x30, [sp, #0x40]
00000000002c5bec	add	x29, sp, #0x40
00000000002c5bf0	mov	x19, x0
00000000002c5bf4	adrp	x1, 868 ; 0x629000
00000000002c5bf8	add	x1, x1, #0x7f7 ; literal pool for: "FNEactivationhelp.html"
00000000002c5bfc	mov	x0, sp
00000000002c5c00	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c5c04	adrp	x2, 1095 ; 0x70c000
00000000002c5c08	add	x2, x2, #0xa10
00000000002c5c0c	add	x8, sp, #0x18
00000000002c5c10	mov	x1, sp
00000000002c5c14	mov	x0, x19
00000000002c5c18	bl	__ZNK23FNEActivationHelperBase32CreateModifiedActivationHTMLPageERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000002c5c1c	ldrsb	w8, [sp, #0x17]
00000000002c5c20	tbz	w8, #0x1f, 0x2c5c2c
00000000002c5c24	ldr	x0, [sp]
00000000002c5c28	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c5c2c	ldrb	w9, [sp, #0x2f]
00000000002c5c30	sxtb	w8, w9
00000000002c5c34	ldr	x10, [sp, #0x20]
00000000002c5c38	cmp	w8, #0x0
00000000002c5c3c	csel	x9, x10, x9, lt
00000000002c5c40	cbz	x9, 0x2c5c5c
00000000002c5c44	ldr	x8, [x19]
00000000002c5c48	ldr	x8, [x8, #0x40]
00000000002c5c4c	add	x1, sp, #0x18
00000000002c5c50	mov	x0, x19
00000000002c5c54	blr	x8
00000000002c5c58	ldrb	w8, [sp, #0x2f]
00000000002c5c5c	tbz	w8, #0x7, 0x2c5c68
00000000002c5c60	ldr	x0, [sp, #0x18]
00000000002c5c64	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c5c68	ldp	x29, x30, [sp, #0x40]
00000000002c5c6c	ldp	x20, x19, [sp, #0x30]
00000000002c5c70	add	sp, sp, #0x50
00000000002c5c74	ret
00000000002c5c78	mov	x19, x0
00000000002c5c7c	ldrsb	w8, [sp, #0x2f]
00000000002c5c80	tbz	w8, #0x1f, 0x2c5ca0
00000000002c5c84	ldr	x0, [sp, #0x18]
00000000002c5c88	b	0x2c5c9c
00000000002c5c8c	mov	x19, x0
00000000002c5c90	ldrsb	w8, [sp, #0x17]
00000000002c5c94	tbz	w8, #0x1f, 0x2c5ca0
00000000002c5c98	ldr	x0, [sp]
00000000002c5c9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c5ca0	mov	x0, x19
00000000002c5ca4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperBase::IsAvailableFeatureName(std::__1::vector<FNELicense, std::__1::allocator<FNELicense>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN23FNEActivationHelperBase22IsAvailableFeatureNameERKNSt3__16vectorI10FNELicenseNS0_9allocatorIS2_EEEERKNS0_12basic_stringIcNS0_11char_traitsIcEENS3_IcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
00000000002c4f30	stp	x22, x21, [sp, #-0x30]!
00000000002c4f34	stp	x20, x19, [sp, #0x10]
00000000002c4f38	stp	x29, x30, [sp, #0x20]
00000000002c4f3c	add	x29, sp, #0x20
00000000002c4f40	ldp	x21, x22, [x0]
00000000002c4f44	cmp	x21, x22
00000000002c4f48	b.eq	0x2c4fcc
00000000002c4f4c	ldrb	w8, [x1, #0x17]
00000000002c4f50	sxtb	w9, w8
00000000002c4f54	cmp	w9, #0x0
00000000002c4f58	ldp	x10, x9, [x1]
00000000002c4f5c	csel	x19, x9, x8, lt
00000000002c4f60	csel	x20, x10, x1, lt
00000000002c4f64	ldrb	w8, [x21, #0x17]
00000000002c4f68	sxtb	w9, w8
00000000002c4f6c	ldr	x10, [x21, #0x8]
00000000002c4f70	cmp	w9, #0x0
00000000002c4f74	csel	x9, x10, x8, lt
00000000002c4f78	cmp	x9, x19
00000000002c4f7c	b.ne	0x2c4fc0
00000000002c4f80	tbnz	w8, #0x7, 0x2c4fac
00000000002c4f84	cbz	x19, 0x2c4fd4
00000000002c4f88	mov	x9, #0x0
00000000002c4f8c	ldrb	w10, [x21, x9]
00000000002c4f90	ldrb	w11, [x20, x9]
00000000002c4f94	cmp	w10, w11
00000000002c4f98	b.ne	0x2c4fc0
00000000002c4f9c	add	x9, x9, #0x1
00000000002c4fa0	cmp	x8, x9
00000000002c4fa4	b.ne	0x2c4f8c
00000000002c4fa8	b	0x2c4fd4
00000000002c4fac	ldr	x0, [x21]
00000000002c4fb0	mov	x1, x20
00000000002c4fb4	mov	x2, x19
00000000002c4fb8	bl	0x575e84 ; symbol stub for: _memcmp
00000000002c4fbc	cbz	w0, 0x2c4fd4
00000000002c4fc0	add	x21, x21, #0x70
00000000002c4fc4	cmp	x21, x22
00000000002c4fc8	b.ne	0x2c4f64
00000000002c4fcc	mov	w0, #0x0
00000000002c4fd0	b	0x2c4fd8
00000000002c4fd4	mov	w0, #0x1
00000000002c4fd8	ldp	x29, x30, [sp, #0x20]
00000000002c4fdc	ldp	x20, x19, [sp, #0x10]
00000000002c4fe0	ldp	x22, x21, [sp], #0x30
00000000002c4fe4	ret
```

### `FNEActivationHelperBase::ActivateWithFileUpload(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK23FNEActivationHelperBase22ActivateWithFileUploadERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
00000000002c3b68	sub	sp, sp, #0x50
00000000002c3b6c	stp	x22, x21, [sp, #0x20]
00000000002c3b70	stp	x20, x19, [sp, #0x30]
00000000002c3b74	stp	x29, x30, [sp, #0x40]
00000000002c3b78	add	x29, sp, #0x40
00000000002c3b7c	mov	x19, x2
00000000002c3b80	mov	x20, x1
00000000002c3b84	mov	x21, x0
00000000002c3b88	adrp	x1, 870 ; 0x629000
00000000002c3b8c	add	x1, x1, #0x88 ; literal pool for: "Upload"
00000000002c3b90	add	x0, sp, #0x8
00000000002c3b94	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c3b98	add	x1, sp, #0x8
00000000002c3b9c	mov	x0, x21
00000000002c3ba0	mov	x2, x20
00000000002c3ba4	mov	w3, #0x1
00000000002c3ba8	mov	x4, x19
00000000002c3bac	bl	__ZNK23FNEActivationHelperBase29GenerateCapabilityRequestFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_bS8_
00000000002c3bb0	ldrsb	w8, [sp, #0x1f]
00000000002c3bb4	tbz	w8, #0x1f, 0x2c3bc0
00000000002c3bb8	ldr	x0, [sp, #0x8]
00000000002c3bbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c3bc0	ldp	x29, x30, [sp, #0x40]
00000000002c3bc4	ldp	x20, x19, [sp, #0x30]
00000000002c3bc8	ldp	x22, x21, [sp, #0x20]
00000000002c3bcc	add	sp, sp, #0x50
00000000002c3bd0	ret
00000000002c3bd4	mov	x19, x0
00000000002c3bd8	ldrsb	w8, [sp, #0x1f]
00000000002c3bdc	tbz	w8, #0x1f, 0x2c3be8
00000000002c3be0	ldr	x0, [sp, #0x8]
00000000002c3be4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c3be8	mov	x0, x19
00000000002c3bec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperBase::DeactivateWithFileUpload(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK23FNEActivationHelperBase24DeactivateWithFileUploadERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
00000000002c3dd8	sub	sp, sp, #0x50
00000000002c3ddc	stp	x22, x21, [sp, #0x20]
00000000002c3de0	stp	x20, x19, [sp, #0x30]
00000000002c3de4	stp	x29, x30, [sp, #0x40]
00000000002c3de8	add	x29, sp, #0x40
00000000002c3dec	mov	x19, x2
00000000002c3df0	mov	x20, x1
00000000002c3df4	mov	x21, x0
00000000002c3df8	adrp	x1, 870 ; 0x629000
00000000002c3dfc	add	x1, x1, #0x88 ; literal pool for: "Upload"
00000000002c3e00	add	x0, sp, #0x8
00000000002c3e04	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c3e08	add	x1, sp, #0x8
00000000002c3e0c	mov	x0, x21
00000000002c3e10	mov	x2, x20
00000000002c3e14	mov	w3, #0x0
00000000002c3e18	mov	x4, x19
00000000002c3e1c	bl	__ZNK23FNEActivationHelperBase29GenerateCapabilityRequestFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_bS8_
00000000002c3e20	ldrsb	w8, [sp, #0x1f]
00000000002c3e24	tbz	w8, #0x1f, 0x2c3e30
00000000002c3e28	ldr	x0, [sp, #0x8]
00000000002c3e2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c3e30	ldp	x29, x30, [sp, #0x40]
00000000002c3e34	ldp	x20, x19, [sp, #0x30]
00000000002c3e38	ldp	x22, x21, [sp, #0x20]
00000000002c3e3c	add	sp, sp, #0x50
00000000002c3e40	ret
00000000002c3e44	mov	x19, x0
00000000002c3e48	ldrsb	w8, [sp, #0x1f]
00000000002c3e4c	tbz	w8, #0x1f, 0x2c3e58
00000000002c3e50	ldr	x0, [sp, #0x8]
00000000002c3e54	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c3e58	mov	x0, x19
00000000002c3e5c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivationHelperBase::StoreCurrentActivatedFeatures()`

- **符号原名**：`__ZN23FNEActivationHelperBase29StoreCurrentActivatedFeaturesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
00000000002c2980	sub	sp, sp, #0x40
00000000002c2984	stp	x20, x19, [sp, #0x20]
00000000002c2988	stp	x29, x30, [sp, #0x30]
00000000002c298c	add	x29, sp, #0x30
00000000002c2990	mov	x19, x0
00000000002c2994	mov	x20, sp
00000000002c2998	mov	x8, sp
00000000002c299c	mov	w0, #0x0
00000000002c29a0	mov	x1, #0x0
00000000002c29a4	mov	x2, #0x0
00000000002c29a8	mov	w3, #0x0
00000000002c29ac	bl	__ZN13FNEActivation30GetActivatedLicensesOrFeaturesEbPNSt3__16vectorI10FNELicenseNS0_9allocatorIS2_EEEEPKcb
00000000002c29b0	add	x0, x19, #0x10
00000000002c29b4	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE13__vdeallocateEv
00000000002c29b8	ldr	q0, [sp]
00000000002c29bc	str	q0, [x19, #0x10]
00000000002c29c0	ldr	x8, [sp, #0x10]
00000000002c29c4	str	x8, [x19, #0x20]
00000000002c29c8	stp	xzr, xzr, [sp]
00000000002c29cc	stp	xzr, x20, [sp, #0x10]
00000000002c29d0	add	x0, sp, #0x18
00000000002c29d4	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c29d8	ldp	x9, x8, [x19, #0x10]
00000000002c29dc	sub	x8, x8, x9
00000000002c29e0	lsr	x8, x8, #4
00000000002c29e4	mov	w9, #0x6db7
00000000002c29e8	movk	w9, #0xb6db, lsl #16
00000000002c29ec	mul	w0, w8, w9
00000000002c29f0	ldp	x29, x30, [sp, #0x30]
00000000002c29f4	ldp	x20, x19, [sp, #0x20]
00000000002c29f8	add	sp, sp, #0x40
00000000002c29fc	ret
```

### `FNEActivationHelperBase::~FNEActivationHelperBase()`

- **符号原名**：`__ZN23FNEActivationHelperBaseD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000002c2644	sub	sp, sp, #0x30
00000000002c2648	stp	x20, x19, [sp, #0x10]
00000000002c264c	stp	x29, x30, [sp, #0x20]
00000000002c2650	add	x29, sp, #0x20
00000000002c2654	mov	x19, x0
00000000002c2658	adrp	x8, 985 ; 0x69b000
00000000002c265c	add	x8, x8, #0x730
00000000002c2660	str	x8, [x0]
00000000002c2664	ldrsb	w8, [x0, #0x6f]
00000000002c2668	tbz	w8, #0x1f, 0x2c2674
00000000002c266c	ldr	x0, [x19, #0x58]
00000000002c2670	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c2674	ldrsb	w8, [x19, #0x57]
00000000002c2678	tbz	w8, #0x1f, 0x2c2684
00000000002c267c	ldr	x0, [x19, #0x40]
00000000002c2680	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002c2684	add	x8, x19, #0x28
00000000002c2688	str	x8, [sp, #0x8]
00000000002c268c	add	x0, sp, #0x8
00000000002c2690	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c2694	add	x8, x19, #0x10
00000000002c2698	str	x8, [sp, #0x8]
00000000002c269c	add	x0, sp, #0x8
00000000002c26a0	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002c26a4	mov	x0, x19
00000000002c26a8	ldp	x29, x30, [sp, #0x20]
00000000002c26ac	ldp	x20, x19, [sp, #0x10]
00000000002c26b0	add	sp, sp, #0x30
00000000002c26b4	ret
```

### `FNEActivationHelperBase::NumToStr(int)`

- **符号原名**：`__ZN23FNEActivationHelperBase8NumToStrEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000002c31f8	sub	sp, sp, #0x70
00000000002c31fc	stp	x20, x19, [sp, #0x50]
00000000002c3200	stp	x29, x30, [sp, #0x60]
00000000002c3204	add	x29, sp, #0x60
00000000002c3208	mov	x19, x8
00000000002c320c	adrp	x8, 951 ; 0x67a000
00000000002c3210	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002c3214	ldr	x8, [x8]
00000000002c3218	stur	x8, [x29, #-0x18]
00000000002c321c	str	x0, [sp]
00000000002c3220	adrp	x2, 858 ; 0x61d000
00000000002c3224	add	x2, x2, #0x84f ; literal pool for: "%d"
00000000002c3228	add	x0, sp, #0x8
00000000002c322c	mov	w1, #0x40
00000000002c3230	bl	0x576244 ; symbol stub for: _snprintf
00000000002c3234	add	x1, sp, #0x8
00000000002c3238	mov	x0, x19
00000000002c323c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c3240	ldur	x8, [x29, #-0x18]
00000000002c3244	adrp	x9, 951 ; 0x67a000
00000000002c3248	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002c324c	ldr	x9, [x9]
00000000002c3250	cmp	x9, x8
00000000002c3254	b.ne	0x2c3268
00000000002c3258	ldp	x29, x30, [sp, #0x60]
00000000002c325c	ldp	x20, x19, [sp, #0x50]
00000000002c3260	add	sp, sp, #0x70
00000000002c3264	ret
00000000002c3268	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
```

### `FNEActivationHelperBase::IsPreviouslyAvailableFeature(FNELicense const&) const`

- **符号原名**：`__ZNK23FNEActivationHelperBase28IsPreviouslyAvailableFeatureERK10FNELicense`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000002c4210	stp	x22, x21, [sp, #-0x30]!
00000000002c4214	stp	x20, x19, [sp, #0x10]
00000000002c4218	stp	x29, x30, [sp, #0x20]
00000000002c421c	add	x29, sp, #0x20
00000000002c4220	ldp	x21, x8, [x0, #0x10]
00000000002c4224	cmp	x21, x8
00000000002c4228	b.eq	0x2c4258
00000000002c422c	mov	x19, x1
00000000002c4230	mov	x20, x0
00000000002c4234	mov	x0, x21
00000000002c4238	mov	x1, x19
00000000002c423c	bl	__ZNK10FNELicenseeqERKS_
00000000002c4240	cbnz	w0, 0x2c425c
00000000002c4244	add	x21, x21, #0x70
00000000002c4248	ldr	x8, [x20, #0x18]
00000000002c424c	cmp	x21, x8
00000000002c4250	b.ne	0x2c4234
00000000002c4254	b	0x2c425c
00000000002c4258	mov	w0, #0x0
00000000002c425c	ldp	x29, x30, [sp, #0x20]
00000000002c4260	ldp	x20, x19, [sp, #0x10]
00000000002c4264	ldp	x22, x21, [sp], #0x30
00000000002c4268	ret
```

### `FNEActivationHelperBase::IsAvailableFeature(std::__1::vector<FNELicense, std::__1::allocator<FNELicense>> const&, FNELicense const&)`

- **符号原名**：`__ZN23FNEActivationHelperBase18IsAvailableFeatureERKNSt3__16vectorI10FNELicenseNS0_9allocatorIS2_EEEERKS2_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000002c4ed4	stp	x22, x21, [sp, #-0x30]!
00000000002c4ed8	stp	x20, x19, [sp, #0x10]
00000000002c4edc	stp	x29, x30, [sp, #0x20]
00000000002c4ee0	add	x29, sp, #0x20
00000000002c4ee4	ldp	x21, x8, [x0]
00000000002c4ee8	cmp	x21, x8
00000000002c4eec	b.eq	0x2c4f1c
00000000002c4ef0	mov	x19, x1
00000000002c4ef4	mov	x20, x0
00000000002c4ef8	mov	x0, x21
00000000002c4efc	mov	x1, x19
00000000002c4f00	bl	__ZNK10FNELicenseeqERKS_
00000000002c4f04	tbnz	w0, #0x0, 0x2c4f20
00000000002c4f08	add	x21, x21, #0x70
00000000002c4f0c	ldr	x8, [x20, #0x8]
00000000002c4f10	cmp	x21, x8
00000000002c4f14	b.ne	0x2c4ef8
00000000002c4f18	b	0x2c4f20
00000000002c4f1c	mov	w0, #0x0
00000000002c4f20	ldp	x29, x30, [sp, #0x20]
00000000002c4f24	ldp	x20, x19, [sp, #0x10]
00000000002c4f28	ldp	x22, x21, [sp], #0x30
00000000002c4f2c	ret
```

### `FNEActivationHelperBase::GetCurrentActivationCode() const`

- **符号原名**：`__ZNK23FNEActivationHelperBase24GetCurrentActivationCodeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000002c4d78	stp	x20, x19, [sp, #-0x20]!
00000000002c4d7c	stp	x29, x30, [sp, #0x10]
00000000002c4d80	add	x29, sp, #0x10
00000000002c4d84	mov	x20, x0
00000000002c4d88	mov	x19, x8
00000000002c4d8c	bl	__ZNK23FNEActivationHelperBase19FetchLicenseDetailsEv
00000000002c4d90	ldrsb	w8, [x20, #0x6f]
00000000002c4d94	tbnz	w8, #0x1f, 0x2c4db8
00000000002c4d98	add	x8, x20, #0x58
00000000002c4d9c	ldr	q0, [x8]
00000000002c4da0	str	q0, [x19]
00000000002c4da4	ldr	x8, [x8, #0x10]
00000000002c4da8	str	x8, [x19, #0x10]
00000000002c4dac	ldp	x29, x30, [sp, #0x10]
00000000002c4db0	ldp	x20, x19, [sp], #0x20
00000000002c4db4	ret
00000000002c4db8	ldp	x1, x2, [x20, #0x58]
00000000002c4dbc	mov	x0, x19
00000000002c4dc0	ldp	x29, x30, [sp, #0x10]
00000000002c4dc4	ldp	x20, x19, [sp], #0x20
00000000002c4dc8	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `FNEActivationHelperBase::GetCurrentFeatureName() const`

- **符号原名**：`__ZNK23FNEActivationHelperBase21GetCurrentFeatureNameEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000002c4dcc	stp	x20, x19, [sp, #-0x20]!
00000000002c4dd0	stp	x29, x30, [sp, #0x10]
00000000002c4dd4	add	x29, sp, #0x10
00000000002c4dd8	mov	x20, x0
00000000002c4ddc	mov	x19, x8
00000000002c4de0	bl	__ZNK23FNEActivationHelperBase19FetchLicenseDetailsEv
00000000002c4de4	ldrsb	w8, [x20, #0x57]
00000000002c4de8	tbnz	w8, #0x1f, 0x2c4e0c
00000000002c4dec	add	x8, x20, #0x40
00000000002c4df0	ldr	q0, [x8]
00000000002c4df4	str	q0, [x19]
00000000002c4df8	ldr	x8, [x8, #0x10]
00000000002c4dfc	str	x8, [x19, #0x10]
00000000002c4e00	ldp	x29, x30, [sp, #0x10]
00000000002c4e04	ldp	x20, x19, [sp], #0x20
00000000002c4e08	ret
00000000002c4e0c	ldp	x1, x2, [x20, #0x40]
00000000002c4e10	mov	x0, x19
00000000002c4e14	ldp	x29, x30, [sp, #0x10]
00000000002c4e18	ldp	x20, x19, [sp], #0x20
00000000002c4e1c	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `FNEActivationHelperBase::BitMaskToFNEFeature(int)`

- **符号原名**：`__ZN23FNEActivationHelperBase19BitMaskToFNEFeatureEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000002c53a8	mov	x9, x0
00000000002c53ac	mov	x0, x8
00000000002c53b0	cmp	w9, #0x4
00000000002c53b4	b.eq	0x2c53d4
00000000002c53b8	cmp	w9, #0x2
00000000002c53bc	b.eq	0x2c53e0
00000000002c53c0	cmp	w9, #0x1
00000000002c53c4	b.ne	0x2c53f0
00000000002c53c8	adrp	x8, 962 ; 0x687000
00000000002c53cc	add	x8, x8, #0x270
00000000002c53d0	b	0x2c53e8
00000000002c53d4	adrp	x8, 962 ; 0x687000
00000000002c53d8	add	x8, x8, #0x280
00000000002c53dc	b	0x2c53e8
00000000002c53e0	adrp	x8, 962 ; 0x687000
00000000002c53e4	add	x8, x8, #0x278
00000000002c53e8	ldr	x1, [x8]
00000000002c53ec	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002c53f0	adrp	x1, 847 ; 0x614000
00000000002c53f4	add	x1, x1, #0xcff ; literal pool for: ""
00000000002c53f8	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `FNEActivationHelperBase::GetCurrentTimebomb() const`

- **符号原名**：`__ZNK23FNEActivationHelperBase18GetCurrentTimebombEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000002c4e20	stp	x20, x19, [sp, #-0x20]!
00000000002c4e24	stp	x29, x30, [sp, #0x10]
00000000002c4e28	add	x29, sp, #0x10
00000000002c4e2c	mov	x19, x0
00000000002c4e30	bl	__ZNK23FNEActivationHelperBase19FetchLicenseDetailsEv
00000000002c4e34	ldrb	w8, [x19, #0x71]
00000000002c4e38	cbz	w8, 0x2c4e54
00000000002c4e3c	mov	x0, x19
00000000002c4e40	bl	__ZNK23FNEActivationHelperBase19FetchLicenseDetailsEv
00000000002c4e44	add	x0, x19, #0x78
00000000002c4e48	ldp	x29, x30, [sp, #0x10]
00000000002c4e4c	ldp	x20, x19, [sp], #0x20
00000000002c4e50	b	__Z32FNEGetTimebombFromExpirationDateRK2tm
00000000002c4e54	mov	x0, #0x0
00000000002c4e58	ldp	x29, x30, [sp, #0x10]
00000000002c4e5c	ldp	x20, x19, [sp], #0x20
00000000002c4e60	ret
```

### `FNEActivationHelperBase::GetNumberOfFeatures() const`

- **符号原名**：`__ZNK23FNEActivationHelperBase19GetNumberOfFeaturesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000002c4e64	stp	x20, x19, [sp, #-0x20]!
00000000002c4e68	stp	x29, x30, [sp, #0x10]
00000000002c4e6c	add	x29, sp, #0x10
00000000002c4e70	mov	x19, x0
00000000002c4e74	bl	__ZNK23FNEActivationHelperBase19FetchLicenseDetailsEv
00000000002c4e78	ldp	x9, x8, [x19, #0x10]
00000000002c4e7c	sub	x8, x8, x9
00000000002c4e80	lsr	x8, x8, #4
00000000002c4e84	mov	w9, #0x6db7
00000000002c4e88	movk	w9, #0xb6db, lsl #16
00000000002c4e8c	mul	w0, w8, w9
00000000002c4e90	ldp	x29, x30, [sp, #0x10]
00000000002c4e94	ldp	x20, x19, [sp], #0x20
00000000002c4e98	ret
```

### `FNEActivationHelperBase::GetNumberOfLicenses() const`

- **符号原名**：`__ZNK23FNEActivationHelperBase19GetNumberOfLicensesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000002c4e9c	stp	x20, x19, [sp, #-0x20]!
00000000002c4ea0	stp	x29, x30, [sp, #0x10]
00000000002c4ea4	add	x29, sp, #0x10
00000000002c4ea8	mov	x19, x0
00000000002c4eac	bl	__ZNK23FNEActivationHelperBase19FetchLicenseDetailsEv
00000000002c4eb0	ldp	x9, x8, [x19, #0x28]
00000000002c4eb4	sub	x8, x8, x9
00000000002c4eb8	lsr	x8, x8, #4
00000000002c4ebc	mov	w9, #0x6db7
00000000002c4ec0	movk	w9, #0xb6db, lsl #16
00000000002c4ec4	mul	w0, w8, w9
00000000002c4ec8	ldp	x29, x30, [sp, #0x10]
00000000002c4ecc	ldp	x20, x19, [sp], #0x20
00000000002c4ed0	ret
```

### `FNEActivationHelperBase::GetCurrentLicense() const`

- **符号原名**：`__ZNK23FNEActivationHelperBase17GetCurrentLicenseEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000002c4d54	stp	x20, x19, [sp, #-0x20]!
00000000002c4d58	stp	x29, x30, [sp, #0x10]
00000000002c4d5c	add	x29, sp, #0x10
00000000002c4d60	mov	x19, x0
00000000002c4d64	bl	__ZNK23FNEActivationHelperBase19FetchLicenseDetailsEv
00000000002c4d68	add	x0, x19, #0x40
00000000002c4d6c	ldp	x29, x30, [sp, #0x10]
00000000002c4d70	ldp	x20, x19, [sp], #0x20
00000000002c4d74	ret
```

