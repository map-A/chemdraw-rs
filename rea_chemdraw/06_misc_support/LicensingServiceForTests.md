# 类反汇编规范：`LicensingServiceForTests`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LicensingServiceForTests::LicensingServiceForTests()` | 117 | Complex |
| `LicensingServiceForTests::LicensingServiceForTests()` | 1 | Trivial/Inline |
| `LicensingServiceForTests::IsLicensed() const` | 2 | Trivial/Inline |
| `LicensingServiceForTests::CheckLicense()` | 2 | Trivial/Inline |
| `LicensingServiceForTests::ShowLicensingOptions()` | 2 | Trivial/Inline |
| `LicensingServiceForTests::ShowLicensingDialog()` | 1 | Trivial/Inline |
| `LicensingServiceForTests::Relaunch()` | 1 | Trivial/Inline |
| `LicensingServiceForTests::QuitApplication()` | 1 | Trivial/Inline |
| `LicensingServiceForTests::~LicensingServiceForTests()` | 1 | Trivial/Inline |
| `LicensingServiceForTests::~LicensingServiceForTests()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LicensingServiceForTests::LicensingServiceForTests()`

- **符号原名**：`__ZN24LicensingServiceForTestsC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：117 行

```asm
00000000001b3730	sub	sp, sp, #0x60
00000000001b3734	stp	x22, x21, [sp, #0x30]
00000000001b3738	stp	x20, x19, [sp, #0x40]
00000000001b373c	stp	x29, x30, [sp, #0x50]
00000000001b3740	add	x29, sp, #0x50
00000000001b3744	mov	x19, x0
00000000001b3748	adrp	x8, 1223 ; 0x67a000
00000000001b374c	ldr	x8, [x8, #0xa38] ; literal pool symbol address: __ZTV16LicensingService
00000000001b3750	add	x8, x8, #0x10
00000000001b3754	str	x8, [x0]
00000000001b3758	movi.2d	v0, #0000000000000000
00000000001b375c	mov	x21, x0
00000000001b3760	str	q0, [x21, #0x8]!
00000000001b3764	add	x0, x0, #0x30
00000000001b3768	stur	q0, [x19, #0x18]
00000000001b376c	str	xzr, [x19, #0x28]
00000000001b3770	mov	x1, sp
00000000001b3774	add	x2, sp, #0x28
00000000001b3778	bl	__ZN5boost8signals26signalIFvvENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS2_EENS8_IFvRKNS0_10connectionEEEENS0_5mutexEEC2ERKS4_RKS7_
00000000001b377c	add	x0, x19, #0x48
00000000001b3780	mov	x1, sp
00000000001b3784	add	x2, sp, #0x28
00000000001b3788	bl	__ZN5boost8signals26signalIFvvENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS2_EENS8_IFvRKNS0_10connectionEEEENS0_5mutexEEC2ERKS4_RKS7_
00000000001b378c	adrp	x8, 1240 ; 0x68b000
00000000001b3790	add	x8, x8, #0x308
00000000001b3794	str	x8, [x19]
00000000001b3798	mov	w0, #0x20
00000000001b379c	bl	0x5759bc ; symbol stub for: __Znwm
00000000001b37a0	str	xzr, [x0, #0x10]
00000000001b37a4	adrp	x8, 1240 ; 0x68b000
00000000001b37a8	add	x8, x8, #0x4c0
00000000001b37ac	add	x8, x8, #0x10
00000000001b37b0	stp	x8, xzr, [x0]
00000000001b37b4	adrp	x8, 1261 ; 0x6a0000
00000000001b37b8	add	x8, x8, #0xe68
00000000001b37bc	add	x8, x8, #0x10
00000000001b37c0	mov	x9, x0
00000000001b37c4	str	x8, [x9, #0x18]!
00000000001b37c8	stp	x9, x0, [sp, #0x18]
00000000001b37cc	stp	xzr, xzr, [sp]
00000000001b37d0	add	x1, sp, #0x18
00000000001b37d4	mov	x0, x19
00000000001b37d8	bl	0x573b5c ; symbol stub for: __ZN16LicensingService21RegisterLicenseSystemENSt3__110shared_ptrI13LicenseSystemEE
00000000001b37dc	ldr	x20, [sp, #0x20]
00000000001b37e0	cbz	x20, 0x1b380c
00000000001b37e4	add	x8, x20, #0x8
00000000001b37e8	mov	x9, #-0x1
00000000001b37ec	ldaddal	x9, x8, [x8]
00000000001b37f0	cbnz	x8, 0x1b380c
00000000001b37f4	ldr	x8, [x20]
00000000001b37f8	ldr	x8, [x8, #0x10]
00000000001b37fc	mov	x0, x20
00000000001b3800	blr	x8
00000000001b3804	mov	x0, x20
00000000001b3808	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000001b380c	ldr	x20, [sp, #0x8]
00000000001b3810	cbz	x20, 0x1b383c
00000000001b3814	add	x8, x20, #0x8
00000000001b3818	mov	x9, #-0x1
00000000001b381c	ldaddal	x9, x8, [x8]
00000000001b3820	cbnz	x8, 0x1b383c
00000000001b3824	ldr	x8, [x20]
00000000001b3828	ldr	x8, [x8, #0x10]
00000000001b382c	mov	x0, x20
00000000001b3830	blr	x8
00000000001b3834	mov	x0, x20
00000000001b3838	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000001b383c	adrp	x1, 1130 ; 0x61d000
00000000001b3840	add	x1, x1, #0x44b ; literal pool for: "test"
00000000001b3844	mov	x0, sp
00000000001b3848	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001b384c	mov	x1, sp
00000000001b3850	mov	x0, x19
00000000001b3854	bl	0x573b68 ; symbol stub for: __ZN16LicensingService27SetCurrentLicenseSystemByIDERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001b3858	ldrsb	w8, [sp, #0x17]
00000000001b385c	tbz	w8, #0x1f, 0x1b3868
00000000001b3860	ldr	x0, [sp]
00000000001b3864	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b3868	mov	x0, x19
00000000001b386c	ldp	x29, x30, [sp, #0x50]
00000000001b3870	ldp	x20, x19, [sp, #0x40]
00000000001b3874	ldp	x22, x21, [sp, #0x30]
00000000001b3878	add	sp, sp, #0x60
00000000001b387c	ret
00000000001b3880	mov	x20, x0
00000000001b3884	ldrsb	w8, [sp, #0x17]
00000000001b3888	tbz	w8, #0x1f, 0x1b38b8
00000000001b388c	ldr	x0, [sp]
00000000001b3890	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b3894	b	0x1b38b8
00000000001b3898	b	0x1b38b4
00000000001b389c	mov	x20, x0
00000000001b38a0	add	x0, sp, #0x18
00000000001b38a4	bl	__ZNSt3__110shared_ptrI13LicenseSystemED2B8ue170006Ev
00000000001b38a8	mov	x0, sp
00000000001b38ac	bl	__ZNSt3__110shared_ptrI21LicenseSystemForTestsED2B8ue170006Ev
00000000001b38b0	b	0x1b38b8
00000000001b38b4	mov	x20, x0
00000000001b38b8	mov	x0, x19
00000000001b38bc	bl	__ZN16LicensingServiceD2Ev
00000000001b38c0	b	0x1b38fc
00000000001b38c4	mov	x20, x0
00000000001b38c8	adrp	x8, 1235 ; 0x686000
00000000001b38cc	add	x8, x8, #0x8c8
00000000001b38d0	add	x8, x8, #0x10
00000000001b38d4	str	x8, [x19, #0x30]
00000000001b38d8	add	x0, x19, #0x40
00000000001b38dc	bl	__ZN5boost6detail12shared_countD2Ev
00000000001b38e0	b	0x1b38e8
00000000001b38e4	mov	x20, x0
00000000001b38e8	add	x0, x19, #0x20
00000000001b38ec	bl	__ZNSt3__110shared_ptrI13LicenseSystemED2B8ue170006Ev
00000000001b38f0	str	x21, [sp]
00000000001b38f4	mov	x0, sp
00000000001b38f8	bl	__ZNSt3__16vectorINS_10shared_ptrI13LicenseSystemEENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
00000000001b38fc	mov	x0, x20
00000000001b3900	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LicensingServiceForTests::~LicensingServiceForTests()`

- **符号原名**：`__ZN24LicensingServiceForTestsD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001b39a4	stp	x29, x30, [sp, #-0x10]!
00000000001b39a8	mov	x29, sp
00000000001b39ac	bl	__ZN16LicensingServiceD2Ev
00000000001b39b0	ldp	x29, x30, [sp], #0x10
00000000001b39b4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

