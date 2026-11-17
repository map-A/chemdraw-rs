# 类反汇编规范：`LicensingService`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：19

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LicensingService::~LicensingService()` | 29 | Medium |
| `LicensingService::IsLicensed() const` | 20 | Medium |
| `LicensingService::GetCurrentLicenseSystem() const` | 61 | Complex |
| `LicensingService::HasCurrentLicenseSystem() const` | 4 | Trivial/Inline |
| `LicensingService::IsLicenseSystemRegistered(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 69 | Complex |
| `LicensingService::RegisterLicenseSystem(std::__1::shared_ptr<LicenseSystem>)` | 134 | Complex |
| `LicensingService::SetCurrentLicenseSystemByID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 145 | Complex |
| `LicensingService::GetLicenseSystemsCount() const` | 4 | Trivial/Inline |
| `LicensingService::GetLicenseSystemByID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 119 | Complex |
| `LicensingService::CheckLicense()` | 35 | Complex |
| `LicensingService::ClearPreferences()` | 45 | Complex |
| `LicensingService::CheckLicenseAsync()` | 37 | Complex |
| `LicensingService::ChooseLicenseSystem()` | 33 | Complex |
| `LicensingService::ConnectLicensingChangedSignal(boost::signals2::slot<void (), boost::function<void ()>> const&)` | 3 | Trivial/Inline |
| `LicensingService::DispatchLicensingChangedSignal() const` | 2 | Trivial/Inline |
| `LicensingService::ConnectLicenseSystemChangedSignal(boost::signals2::slot<void (), boost::function<void ()>> const&)` | 3 | Trivial/Inline |
| `LicensingService::ShowLicensingDialog()` | 67 | Complex |
| `LicensingService::~LicensingService()` | 1 | Trivial/Inline |
| `LicensingService::~LicensingService()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LicensingService::SetCurrentLicenseSystemByID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN16LicensingService27SetCurrentLicenseSystemByIDERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：145 行

```asm
000000000016f99c	sub	sp, sp, #0x80
000000000016f9a0	stp	x26, x25, [sp, #0x30]
000000000016f9a4	stp	x24, x23, [sp, #0x40]
000000000016f9a8	stp	x22, x21, [sp, #0x50]
000000000016f9ac	stp	x20, x19, [sp, #0x60]
000000000016f9b0	stp	x29, x30, [sp, #0x70]
000000000016f9b4	add	x29, sp, #0x70
000000000016f9b8	mov	x20, x1
000000000016f9bc	mov	x19, x0
000000000016f9c0	ldp	x21, x24, [x0, #0x8]
000000000016f9c4	cmp	x21, x24
000000000016f9c8	b.eq	0x16fa88
000000000016f9cc	add	x25, sp, #0x18
000000000016f9d0	ldr	x0, [x21]
000000000016f9d4	ldr	x8, [x0]
000000000016f9d8	ldr	x9, [x8, #0x48]
000000000016f9dc	add	x8, sp, #0x18
000000000016f9e0	blr	x9
000000000016f9e4	ldrb	w8, [sp, #0x2f]
000000000016f9e8	sxtb	w9, w8
000000000016f9ec	ldr	x10, [sp, #0x20]
000000000016f9f0	cmp	w9, #0x0
000000000016f9f4	csel	x2, x10, x8, lt
000000000016f9f8	ldrb	w10, [x20, #0x17]
000000000016f9fc	sxtb	w9, w10
000000000016fa00	ldr	x11, [x20, #0x8]
000000000016fa04	cmp	w9, #0x0
000000000016fa08	csel	x10, x11, x10, lt
000000000016fa0c	cmp	x2, x10
000000000016fa10	b.ne	0x16fa4c
000000000016fa14	ldr	x10, [x20]
000000000016fa18	cmp	w9, #0x0
000000000016fa1c	csel	x1, x10, x20, lt
000000000016fa20	tbnz	w8, #0x7, 0x16fa5c
000000000016fa24	cbz	x2, 0x16fa88
000000000016fa28	mov	x9, #0x0
000000000016fa2c	ldrb	w10, [x25, x9]
000000000016fa30	ldrb	w11, [x1, x9]
000000000016fa34	cmp	w10, w11
000000000016fa38	b.ne	0x16fa4c
000000000016fa3c	add	x9, x9, #0x1
000000000016fa40	cmp	x8, x9
000000000016fa44	b.ne	0x16fa2c
000000000016fa48	b	0x16fa88
000000000016fa4c	tbz	w8, #0x7, 0x16fa78
000000000016fa50	ldr	x0, [sp, #0x18]
000000000016fa54	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016fa58	b	0x16fa78
000000000016fa5c	ldr	x22, [sp, #0x18]
000000000016fa60	mov	x0, x22
000000000016fa64	bl	0x88967c ; symbol stub for: _memcmp
000000000016fa68	mov	x23, x0
000000000016fa6c	mov	x0, x22
000000000016fa70	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016fa74	cbz	w23, 0x16fa88
000000000016fa78	add	x21, x21, #0x10
000000000016fa7c	cmp	x21, x24
000000000016fa80	b.ne	0x16f9d0
000000000016fa84	mov	x21, x24
000000000016fa88	ldr	x8, [x19, #0x10]
000000000016fa8c	cmp	x21, x8
000000000016fa90	b.eq	0x16fb04
000000000016fa94	add	x0, x19, #0x20
000000000016fa98	mov	x1, x21
000000000016fa9c	bl	__ZNSt3__110shared_ptrI13LicenseSystemEaSB8ue170006ERKS2_
000000000016faa0	bl	__ZN17LocatableServiceTI31CoreChemistryPreferencesServiceE10GetServiceEv
000000000016faa4	mov	x21, x0
000000000016faa8	adrp	x1, 1964 ; 0x91b000
000000000016faac	add	x1, x1, #0x751 ; literal pool for: "LicensingService.LicenseSystem"
000000000016fab0	add	x0, sp, #0x18
000000000016fab4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016fab8	ldr	x8, [x21]
000000000016fabc	ldr	x8, [x8, #0x18]
000000000016fac0	add	x1, sp, #0x18
000000000016fac4	mov	x0, x21
000000000016fac8	mov	x2, x20
000000000016facc	blr	x8
000000000016fad0	ldrsb	w8, [sp, #0x2f]
000000000016fad4	tbz	w8, #0x1f, 0x16fae0
000000000016fad8	ldr	x0, [sp, #0x18]
000000000016fadc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016fae0	ldr	x0, [x19, #0x50]
000000000016fae4	bl	__ZN5boost8signals26detail11signal_implIFvvENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS3_EENS9_IFvRKNS0_10connectionEEEENS0_5mutexEEclEv
000000000016fae8	ldp	x29, x30, [sp, #0x70]
000000000016faec	ldp	x20, x19, [sp, #0x60]
000000000016faf0	ldp	x22, x21, [sp, #0x50]
000000000016faf4	ldp	x24, x23, [sp, #0x40]
000000000016faf8	ldp	x26, x25, [sp, #0x30]
000000000016fafc	add	sp, sp, #0x80
000000000016fb00	ret
000000000016fb04	mov	w0, #0x20
000000000016fb08	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000016fb0c	mov	x19, x0
000000000016fb10	adrp	x1, 1964 ; 0x91b000
000000000016fb14	add	x1, x1, #0x770 ; literal pool for: "licenseSystemIterator != licenseSystems.end()"
000000000016fb18	add	x0, sp, #0x18
000000000016fb1c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016fb20	adrp	x1, 1964 ; 0x91b000
000000000016fb24	add	x1, x1, #0x6ed ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/CommonCS/LibCommon/Src/LicensingService.cpp"
000000000016fb28	mov	x0, sp
000000000016fb2c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016fb30	mov	w21, #0x1
000000000016fb34	add	x1, sp, #0x18
000000000016fb38	mov	x2, sp
000000000016fb3c	mov	x0, x19
000000000016fb40	mov	w3, #0x7b
000000000016fb44	bl	__ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000016fb48	mov	w21, #0x0
000000000016fb4c	adrp	x1, 2130 ; 0x9c1000
000000000016fb50	add	x1, x1, #0x48
000000000016fb54	adrp	x2, -58 ; 0x135000
000000000016fb58	add	x2, x2, #0x1c0
000000000016fb5c	mov	x0, x19
000000000016fb60	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000016fb64	brk	#0x1
000000000016fb68	mov	x20, x0
000000000016fb6c	ldrsb	w8, [sp, #0x17]
000000000016fb70	tbz	w8, #0x1f, 0x16fb7c
000000000016fb74	ldr	x0, [sp]
000000000016fb78	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016fb7c	ldrsb	w8, [sp, #0x2f]
000000000016fb80	tbz	w8, #0x1f, 0x16fb94
000000000016fb84	ldr	x0, [sp, #0x18]
000000000016fb88	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016fb8c	tbnz	w21, #0x0, 0x16fbb8
000000000016fb90	b	0x16fbd8
000000000016fb94	cbnz	w21, 0x16fbb8
000000000016fb98	b	0x16fbd8
000000000016fb9c	mov	x20, x0
000000000016fba0	ldrsb	w8, [sp, #0x2f]
000000000016fba4	tbz	w8, #0x1f, 0x16fbb8
000000000016fba8	ldr	x0, [sp, #0x18]
000000000016fbac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016fbb0	b	0x16fbb8
000000000016fbb4	mov	x20, x0
000000000016fbb8	mov	x0, x19
000000000016fbbc	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000016fbc0	b	0x16fbd8
000000000016fbc4	mov	x20, x0
000000000016fbc8	ldrsb	w8, [sp, #0x2f]
000000000016fbcc	tbz	w8, #0x1f, 0x16fbd8
000000000016fbd0	ldr	x0, [sp, #0x18]
000000000016fbd4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016fbd8	mov	x0, x20
000000000016fbdc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LicensingService::RegisterLicenseSystem(std::__1::shared_ptr<LicenseSystem>)`

- **符号原名**：`__ZN16LicensingService21RegisterLicenseSystemENSt3__110shared_ptrI13LicenseSystemEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：134 行

```asm
000000000016f784	sub	sp, sp, #0x80
000000000016f788	stp	x22, x21, [sp, #0x50]
000000000016f78c	stp	x20, x19, [sp, #0x60]
000000000016f790	stp	x29, x30, [sp, #0x70]
000000000016f794	add	x29, sp, #0x70
000000000016f798	mov	x20, x1
000000000016f79c	mov	x19, x0
000000000016f7a0	ldp	x8, x9, [x0, #0x10]
000000000016f7a4	cmp	x8, x9
000000000016f7a8	b.eq	0x16f7d8
000000000016f7ac	ldr	x9, [x20]
000000000016f7b0	str	x9, [x8]
000000000016f7b4	ldr	x9, [x20, #0x8]
000000000016f7b8	str	x9, [x8, #0x8]
000000000016f7bc	cbz	x9, 0x16f7cc
000000000016f7c0	add	x9, x9, #0x8
000000000016f7c4	mov	w10, #0x1
000000000016f7c8	ldadd	x10, x9, [x9]
000000000016f7cc	add	x8, x8, #0x10
000000000016f7d0	str	x8, [x19, #0x10]
000000000016f7d4	b	0x16f7e4
000000000016f7d8	add	x0, x19, #0x8
000000000016f7dc	mov	x1, x20
000000000016f7e0	bl	__ZNSt3__16vectorINS_10shared_ptrI13LicenseSystemEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
000000000016f7e4	bl	__ZN17LocatableServiceTI31CoreChemistryPreferencesServiceE10GetServiceEv
000000000016f7e8	mov	x21, x0
000000000016f7ec	adrp	x1, 1964 ; 0x91b000
000000000016f7f0	add	x1, x1, #0x751 ; literal pool for: "LicensingService.LicenseSystem"
000000000016f7f4	add	x0, sp, #0x20
000000000016f7f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016f7fc	adrp	x1, 1958 ; 0x915000
000000000016f800	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000016f804	add	x0, sp, #0x8
000000000016f808	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016f80c	ldr	x8, [x21]
000000000016f810	ldr	x9, [x8, #0x20]
000000000016f814	add	x8, sp, #0x38
000000000016f818	add	x1, sp, #0x20
000000000016f81c	add	x2, sp, #0x8
000000000016f820	mov	x0, x21
000000000016f824	blr	x9
000000000016f828	ldrsb	w8, [sp, #0x1f]
000000000016f82c	tbz	w8, #0x1f, 0x16f838
000000000016f830	ldr	x0, [sp, #0x8]
000000000016f834	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016f838	ldrsb	w8, [sp, #0x37]
000000000016f83c	tbz	w8, #0x1f, 0x16f848
000000000016f840	ldr	x0, [sp, #0x20]
000000000016f844	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016f848	ldrb	w8, [sp, #0x4f]
000000000016f84c	sxtb	w9, w8
000000000016f850	ldr	x10, [sp, #0x40]
000000000016f854	cmp	w9, #0x0
000000000016f858	csel	x8, x10, x8, lt
000000000016f85c	cbz	x8, 0x16f92c
000000000016f860	ldr	x0, [x20]
000000000016f864	ldr	x8, [x0]
000000000016f868	ldr	x9, [x8, #0x48]
000000000016f86c	add	x8, sp, #0x20
000000000016f870	blr	x9
000000000016f874	ldrb	w8, [sp, #0x37]
000000000016f878	sxtb	w9, w8
000000000016f87c	ldr	x10, [sp, #0x28]
000000000016f880	cmp	w9, #0x0
000000000016f884	csel	x2, x10, x8, lt
000000000016f888	ldrb	w10, [sp, #0x4f]
000000000016f88c	sxtb	w9, w10
000000000016f890	ldr	x11, [sp, #0x40]
000000000016f894	cmp	w9, #0x0
000000000016f898	csel	x10, x11, x10, lt
000000000016f89c	cmp	x2, x10
000000000016f8a0	b.ne	0x16f8ec
000000000016f8a4	ldr	x10, [sp, #0x38]
000000000016f8a8	cmp	w9, #0x0
000000000016f8ac	add	x9, sp, #0x38
000000000016f8b0	csel	x1, x10, x9, lt
000000000016f8b4	tbnz	w8, #0x7, 0x16f904
000000000016f8b8	cbz	x2, 0x16f920
000000000016f8bc	sub	x9, x8, #0x1
000000000016f8c0	add	x10, sp, #0x20
000000000016f8c4	ldrb	w11, [x10], #0x1
000000000016f8c8	ldrb	w12, [x1], #0x1
000000000016f8cc	cmp	w11, w12
000000000016f8d0	cset	w20, eq
000000000016f8d4	ccmp	x9, #0x0, #0x4, eq
000000000016f8d8	sub	x9, x9, #0x1
000000000016f8dc	b.ne	0x16f8c4
000000000016f8e0	tbnz	w8, #0x7, 0x16f8f4
000000000016f8e4	cbnz	w20, 0x16f920
000000000016f8e8	b	0x16f92c
000000000016f8ec	mov	w20, #0x0
000000000016f8f0	tbz	w8, #0x7, 0x16f8e4
000000000016f8f4	ldr	x0, [sp, #0x20]
000000000016f8f8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016f8fc	tbnz	w20, #0x0, 0x16f920
000000000016f900	b	0x16f92c
000000000016f904	ldr	x20, [sp, #0x20]
000000000016f908	mov	x0, x20
000000000016f90c	bl	0x88967c ; symbol stub for: _memcmp
000000000016f910	mov	x21, x0
000000000016f914	mov	x0, x20
000000000016f918	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016f91c	cbnz	w21, 0x16f92c
000000000016f920	add	x1, sp, #0x38
000000000016f924	mov	x0, x19
000000000016f928	bl	__ZN16LicensingService27SetCurrentLicenseSystemByIDERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000016f92c	ldrsb	w8, [sp, #0x4f]
000000000016f930	tbz	w8, #0x1f, 0x16f93c
000000000016f934	ldr	x0, [sp, #0x38]
000000000016f938	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016f93c	ldp	x29, x30, [sp, #0x70]
000000000016f940	ldp	x20, x19, [sp, #0x60]
000000000016f944	ldp	x22, x21, [sp, #0x50]
000000000016f948	add	sp, sp, #0x80
000000000016f94c	ret
000000000016f950	b	0x16f954
000000000016f954	mov	x19, x0
000000000016f958	ldrsb	w8, [sp, #0x4f]
000000000016f95c	tbz	w8, #0x1f, 0x16f994
000000000016f960	ldr	x0, [sp, #0x38]
000000000016f964	b	0x16f990
000000000016f968	mov	x19, x0
000000000016f96c	ldrsb	w8, [sp, #0x1f]
000000000016f970	tbz	w8, #0x1f, 0x16f984
000000000016f974	ldr	x0, [sp, #0x8]
000000000016f978	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016f97c	b	0x16f984
000000000016f980	mov	x19, x0
000000000016f984	ldrsb	w8, [sp, #0x37]
000000000016f988	tbz	w8, #0x1f, 0x16f994
000000000016f98c	ldr	x0, [sp, #0x20]
000000000016f990	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016f994	mov	x0, x19
000000000016f998	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LicensingService::GetLicenseSystemByID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK16LicensingService20GetLicenseSystemByIDERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：119 行

```asm
000000000016fbf0	sub	sp, sp, #0x80
000000000016fbf4	stp	x26, x25, [sp, #0x30]
000000000016fbf8	stp	x24, x23, [sp, #0x40]
000000000016fbfc	stp	x22, x21, [sp, #0x50]
000000000016fc00	stp	x20, x19, [sp, #0x60]
000000000016fc04	stp	x29, x30, [sp, #0x70]
000000000016fc08	add	x29, sp, #0x70
000000000016fc0c	mov	x19, x0
000000000016fc10	ldp	x23, x24, [x0, #0x8]
000000000016fc14	cmp	x23, x24
000000000016fc18	b.eq	0x16fcdc
000000000016fc1c	mov	x20, x1
000000000016fc20	add	x25, sp, #0x18
000000000016fc24	ldr	x0, [x23]
000000000016fc28	ldr	x8, [x0]
000000000016fc2c	ldr	x9, [x8, #0x48]
000000000016fc30	add	x8, sp, #0x18
000000000016fc34	blr	x9
000000000016fc38	ldrb	w8, [sp, #0x2f]
000000000016fc3c	sxtb	w9, w8
000000000016fc40	ldr	x10, [sp, #0x20]
000000000016fc44	cmp	w9, #0x0
000000000016fc48	csel	x2, x10, x8, lt
000000000016fc4c	ldrb	w10, [x20, #0x17]
000000000016fc50	sxtb	w9, w10
000000000016fc54	ldr	x11, [x20, #0x8]
000000000016fc58	cmp	w9, #0x0
000000000016fc5c	csel	x10, x11, x10, lt
000000000016fc60	cmp	x2, x10
000000000016fc64	b.ne	0x16fca0
000000000016fc68	ldr	x10, [x20]
000000000016fc6c	cmp	w9, #0x0
000000000016fc70	csel	x1, x10, x20, lt
000000000016fc74	tbnz	w8, #0x7, 0x16fcb0
000000000016fc78	cbz	x2, 0x16fcdc
000000000016fc7c	mov	x9, #0x0
000000000016fc80	ldrb	w10, [x25, x9]
000000000016fc84	ldrb	w11, [x1, x9]
000000000016fc88	cmp	w10, w11
000000000016fc8c	b.ne	0x16fca0
000000000016fc90	add	x9, x9, #0x1
000000000016fc94	cmp	x8, x9
000000000016fc98	b.ne	0x16fc80
000000000016fc9c	b	0x16fcdc
000000000016fca0	tbz	w8, #0x7, 0x16fccc
000000000016fca4	ldr	x0, [sp, #0x18]
000000000016fca8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016fcac	b	0x16fccc
000000000016fcb0	ldr	x21, [sp, #0x18]
000000000016fcb4	mov	x0, x21
000000000016fcb8	bl	0x88967c ; symbol stub for: _memcmp
000000000016fcbc	mov	x22, x0
000000000016fcc0	mov	x0, x21
000000000016fcc4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016fcc8	cbz	w22, 0x16fcdc
000000000016fccc	add	x23, x23, #0x10
000000000016fcd0	cmp	x23, x24
000000000016fcd4	b.ne	0x16fc24
000000000016fcd8	mov	x23, x24
000000000016fcdc	ldr	x8, [x19, #0x10]
000000000016fce0	cmp	x23, x8
000000000016fce4	b.eq	0x16fd08
000000000016fce8	ldr	x0, [x23]
000000000016fcec	ldp	x29, x30, [sp, #0x70]
000000000016fcf0	ldp	x20, x19, [sp, #0x60]
000000000016fcf4	ldp	x22, x21, [sp, #0x50]
000000000016fcf8	ldp	x24, x23, [sp, #0x40]
000000000016fcfc	ldp	x26, x25, [sp, #0x30]
000000000016fd00	add	sp, sp, #0x80
000000000016fd04	ret
000000000016fd08	mov	w0, #0x20
000000000016fd0c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000016fd10	mov	x19, x0
000000000016fd14	adrp	x1, 1964 ; 0x91b000
000000000016fd18	add	x1, x1, #0x770 ; literal pool for: "licenseSystemIterator != licenseSystems.end()"
000000000016fd1c	add	x0, sp, #0x18
000000000016fd20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016fd24	adrp	x1, 1964 ; 0x91b000
000000000016fd28	add	x1, x1, #0x6ed ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/CommonCS/LibCommon/Src/LicensingService.cpp"
000000000016fd2c	mov	x0, sp
000000000016fd30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016fd34	mov	w21, #0x1
000000000016fd38	add	x1, sp, #0x18
000000000016fd3c	mov	x2, sp
000000000016fd40	mov	x0, x19
000000000016fd44	mov	w3, #0x6b
000000000016fd48	bl	__ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000016fd4c	mov	w21, #0x0
000000000016fd50	adrp	x1, 2130 ; 0x9c1000
000000000016fd54	add	x1, x1, #0x48
000000000016fd58	adrp	x2, -58 ; 0x135000
000000000016fd5c	add	x2, x2, #0x1c0
000000000016fd60	mov	x0, x19
000000000016fd64	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000016fd68	brk	#0x1
000000000016fd6c	mov	x20, x0
000000000016fd70	ldrsb	w8, [sp, #0x17]
000000000016fd74	tbz	w8, #0x1f, 0x16fd80
000000000016fd78	ldr	x0, [sp]
000000000016fd7c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016fd80	ldrsb	w8, [sp, #0x2f]
000000000016fd84	tbz	w8, #0x1f, 0x16fd98
000000000016fd88	ldr	x0, [sp, #0x18]
000000000016fd8c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016fd90	tbnz	w21, #0x0, 0x16fdbc
000000000016fd94	b	0x16fdc4
000000000016fd98	cbnz	w21, 0x16fdbc
000000000016fd9c	b	0x16fdc4
000000000016fda0	mov	x20, x0
000000000016fda4	ldrsb	w8, [sp, #0x2f]
000000000016fda8	tbz	w8, #0x1f, 0x16fdbc
000000000016fdac	ldr	x0, [sp, #0x18]
000000000016fdb0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016fdb4	b	0x16fdbc
000000000016fdb8	mov	x20, x0
000000000016fdbc	mov	x0, x19
000000000016fdc0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000016fdc4	mov	x0, x20
000000000016fdc8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LicensingService::IsLicenseSystemRegistered(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK16LicensingService25IsLicenseSystemRegisteredERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：69 行

```asm
000000000016f670	sub	sp, sp, #0x70
000000000016f674	stp	x26, x25, [sp, #0x20]
000000000016f678	stp	x24, x23, [sp, #0x30]
000000000016f67c	stp	x22, x21, [sp, #0x40]
000000000016f680	stp	x20, x19, [sp, #0x50]
000000000016f684	stp	x29, x30, [sp, #0x60]
000000000016f688	add	x29, sp, #0x60
000000000016f68c	mov	x19, x0
000000000016f690	ldp	x23, x24, [x0, #0x8]
000000000016f694	cmp	x23, x24
000000000016f698	b.eq	0x16f75c
000000000016f69c	mov	x20, x1
000000000016f6a0	add	x25, sp, #0x8
000000000016f6a4	ldr	x0, [x23]
000000000016f6a8	ldr	x8, [x0]
000000000016f6ac	ldr	x9, [x8, #0x48]
000000000016f6b0	add	x8, sp, #0x8
000000000016f6b4	blr	x9
000000000016f6b8	ldrb	w8, [sp, #0x1f]
000000000016f6bc	sxtb	w9, w8
000000000016f6c0	ldr	x10, [sp, #0x10]
000000000016f6c4	cmp	w9, #0x0
000000000016f6c8	csel	x2, x10, x8, lt
000000000016f6cc	ldrb	w10, [x20, #0x17]
000000000016f6d0	sxtb	w9, w10
000000000016f6d4	ldr	x11, [x20, #0x8]
000000000016f6d8	cmp	w9, #0x0
000000000016f6dc	csel	x10, x11, x10, lt
000000000016f6e0	cmp	x2, x10
000000000016f6e4	b.ne	0x16f720
000000000016f6e8	ldr	x10, [x20]
000000000016f6ec	cmp	w9, #0x0
000000000016f6f0	csel	x1, x10, x20, lt
000000000016f6f4	tbnz	w8, #0x7, 0x16f730
000000000016f6f8	cbz	x2, 0x16f75c
000000000016f6fc	mov	x9, #0x0
000000000016f700	ldrb	w10, [x25, x9]
000000000016f704	ldrb	w11, [x1, x9]
000000000016f708	cmp	w10, w11
000000000016f70c	b.ne	0x16f720
000000000016f710	add	x9, x9, #0x1
000000000016f714	cmp	x8, x9
000000000016f718	b.ne	0x16f700
000000000016f71c	b	0x16f75c
000000000016f720	tbz	w8, #0x7, 0x16f74c
000000000016f724	ldr	x0, [sp, #0x8]
000000000016f728	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016f72c	b	0x16f74c
000000000016f730	ldr	x21, [sp, #0x8]
000000000016f734	mov	x0, x21
000000000016f738	bl	0x88967c ; symbol stub for: _memcmp
000000000016f73c	mov	x22, x0
000000000016f740	mov	x0, x21
000000000016f744	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016f748	cbz	w22, 0x16f75c
000000000016f74c	add	x23, x23, #0x10
000000000016f750	cmp	x23, x24
000000000016f754	b.ne	0x16f6a4
000000000016f758	mov	x23, x24
000000000016f75c	ldr	x8, [x19, #0x10]
000000000016f760	cmp	x23, x8
000000000016f764	cset	w0, ne
000000000016f768	ldp	x29, x30, [sp, #0x60]
000000000016f76c	ldp	x20, x19, [sp, #0x50]
000000000016f770	ldp	x22, x21, [sp, #0x40]
000000000016f774	ldp	x24, x23, [sp, #0x30]
000000000016f778	ldp	x26, x25, [sp, #0x20]
000000000016f77c	add	sp, sp, #0x70
000000000016f780	ret
```

### `LicensingService::ShowLicensingDialog()`

- **符号原名**：`__ZN16LicensingService19ShowLicensingDialogEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
00000000001700ac	stp	x20, x19, [sp, #-0x20]!
00000000001700b0	stp	x29, x30, [sp, #0x10]
00000000001700b4	add	x29, sp, #0x10
00000000001700b8	mov	x19, x0
00000000001700bc	ldr	x8, [x0]
00000000001700c0	ldr	x8, [x8, #0x18]
00000000001700c4	blr	x8
00000000001700c8	cbz	w0, 0x170194
00000000001700cc	ldr	x8, [x19]
00000000001700d0	ldr	x8, [x8, #0x38]
00000000001700d4	mov	x0, x19
00000000001700d8	blr	x8
00000000001700dc	ldr	x8, [x0]
00000000001700e0	ldr	x8, [x8, #0x40]
00000000001700e4	blr	x8
00000000001700e8	mov	x20, x0
00000000001700ec	ldr	x8, [x19]
00000000001700f0	ldr	x8, [x8, #0x38]
00000000001700f4	mov	x0, x19
00000000001700f8	blr	x8
00000000001700fc	ldr	x8, [x0]
0000000000170100	ldr	x8, [x8, #0x20]
0000000000170104	blr	x8
0000000000170108	ldr	x8, [x19]
000000000017010c	ldr	x8, [x8, #0x38]
0000000000170110	mov	x0, x19
0000000000170114	blr	x8
0000000000170118	ldr	x8, [x0]
000000000017011c	ldr	x8, [x8, #0x28]
0000000000170120	blr	x8
0000000000170124	tbnz	w0, #0x0, 0x170150
0000000000170128	bl	__ZN16LicensingService16ClearPreferencesEv
000000000017012c	ldr	x8, [x19]
0000000000170130	ldr	x8, [x8, #0x60]
0000000000170134	mov	x0, x19
0000000000170138	blr	x8
000000000017013c	tbnz	w0, #0x0, 0x170150
0000000000170140	ldr	x8, [x19]
0000000000170144	ldr	x8, [x8, #0x68]
0000000000170148	mov	x0, x19
000000000017014c	blr	x8
0000000000170150	ldr	x8, [x19]
0000000000170154	ldr	x8, [x8, #0x38]
0000000000170158	mov	x0, x19
000000000017015c	blr	x8
0000000000170160	ldr	x8, [x0]
0000000000170164	ldr	x8, [x8, #0x28]
0000000000170168	blr	x8
000000000017016c	cbz	w0, 0x170194
0000000000170170	ldr	x8, [x19]
0000000000170174	ldr	x8, [x8, #0x38]
0000000000170178	mov	x0, x19
000000000017017c	blr	x8
0000000000170180	ldr	x8, [x0]
0000000000170184	ldr	x8, [x8, #0x40]
0000000000170188	blr	x8
000000000017018c	cmp	w0, w20
0000000000170190	b.ne	0x1701a0
0000000000170194	ldp	x29, x30, [sp, #0x10]
0000000000170198	ldp	x20, x19, [sp], #0x20
000000000017019c	ret
00000000001701a0	ldr	x8, [x19]
00000000001701a4	ldr	x1, [x8, #0x58]
00000000001701a8	mov	x0, x19
00000000001701ac	ldp	x29, x30, [sp, #0x10]
00000000001701b0	ldp	x20, x19, [sp], #0x20
00000000001701b4	br	x1
```

### `LicensingService::GetCurrentLicenseSystem() const`

- **符号原名**：`__ZNK16LicensingService23GetCurrentLicenseSystemEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
000000000016f56c	sub	sp, sp, #0x60
000000000016f570	stp	x22, x21, [sp, #0x30]
000000000016f574	stp	x20, x19, [sp, #0x40]
000000000016f578	stp	x29, x30, [sp, #0x50]
000000000016f57c	add	x29, sp, #0x50
000000000016f580	ldr	x0, [x0, #0x20]
000000000016f584	cbz	x0, 0x16f59c
000000000016f588	ldp	x29, x30, [sp, #0x50]
000000000016f58c	ldp	x20, x19, [sp, #0x40]
000000000016f590	ldp	x22, x21, [sp, #0x30]
000000000016f594	add	sp, sp, #0x60
000000000016f598	ret
000000000016f59c	mov	w0, #0x20
000000000016f5a0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000016f5a4	mov	x19, x0
000000000016f5a8	adrp	x1, 1964 ; 0x91b000
000000000016f5ac	add	x1, x1, #0x6cd ; literal pool for: "currentLicenseSystem != nullptr"
000000000016f5b0	add	x0, sp, #0x18
000000000016f5b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016f5b8	adrp	x1, 1964 ; 0x91b000
000000000016f5bc	add	x1, x1, #0x6ed ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/CommonCS/LibCommon/Src/LicensingService.cpp"
000000000016f5c0	mov	x0, sp
000000000016f5c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016f5c8	mov	w21, #0x1
000000000016f5cc	add	x1, sp, #0x18
000000000016f5d0	mov	x2, sp
000000000016f5d4	mov	x0, x19
000000000016f5d8	mov	w3, #0x2a
000000000016f5dc	bl	__ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000016f5e0	mov	w21, #0x0
000000000016f5e4	adrp	x1, 2130 ; 0x9c1000
000000000016f5e8	add	x1, x1, #0x48
000000000016f5ec	adrp	x2, -58 ; 0x135000
000000000016f5f0	add	x2, x2, #0x1c0
000000000016f5f4	mov	x0, x19
000000000016f5f8	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000016f5fc	brk	#0x1
000000000016f600	mov	x20, x0
000000000016f604	ldrsb	w8, [sp, #0x17]
000000000016f608	tbz	w8, #0x1f, 0x16f614
000000000016f60c	ldr	x0, [sp]
000000000016f610	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016f614	ldrsb	w8, [sp, #0x2f]
000000000016f618	tbz	w8, #0x1f, 0x16f62c
000000000016f61c	ldr	x0, [sp, #0x18]
000000000016f620	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016f624	tbnz	w21, #0x0, 0x16f650
000000000016f628	b	0x16f658
000000000016f62c	cbnz	w21, 0x16f650
000000000016f630	b	0x16f658
000000000016f634	mov	x20, x0
000000000016f638	ldrsb	w8, [sp, #0x2f]
000000000016f63c	tbz	w8, #0x1f, 0x16f650
000000000016f640	ldr	x0, [sp, #0x18]
000000000016f644	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016f648	b	0x16f650
000000000016f64c	mov	x20, x0
000000000016f650	mov	x0, x19
000000000016f654	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000016f658	mov	x0, x20
000000000016f65c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LicensingService::ClearPreferences()`

- **符号原名**：`__ZN16LicensingService16ClearPreferencesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
000000000016fec0	sub	sp, sp, #0x50
000000000016fec4	stp	x20, x19, [sp, #0x30]
000000000016fec8	stp	x29, x30, [sp, #0x40]
000000000016fecc	add	x29, sp, #0x40
000000000016fed0	bl	__ZN17LocatableServiceTI31CoreChemistryPreferencesServiceE10GetServiceEv
000000000016fed4	mov	x19, x0
000000000016fed8	adrp	x1, 1964 ; 0x91b000
000000000016fedc	add	x1, x1, #0x751 ; literal pool for: "LicensingService.LicenseSystem"
000000000016fee0	add	x0, sp, #0x18
000000000016fee4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016fee8	adrp	x1, 1958 ; 0x915000
000000000016feec	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000016fef0	mov	x0, sp
000000000016fef4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016fef8	ldr	x8, [x19]
000000000016fefc	ldr	x8, [x8, #0x18]
000000000016ff00	add	x1, sp, #0x18
000000000016ff04	mov	x2, sp
000000000016ff08	mov	x0, x19
000000000016ff0c	blr	x8
000000000016ff10	ldrsb	w8, [sp, #0x17]
000000000016ff14	tbz	w8, #0x1f, 0x16ff20
000000000016ff18	ldr	x0, [sp]
000000000016ff1c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016ff20	ldrsb	w8, [sp, #0x2f]
000000000016ff24	tbz	w8, #0x1f, 0x16ff30
000000000016ff28	ldr	x0, [sp, #0x18]
000000000016ff2c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016ff30	ldp	x29, x30, [sp, #0x40]
000000000016ff34	ldp	x20, x19, [sp, #0x30]
000000000016ff38	add	sp, sp, #0x50
000000000016ff3c	ret
000000000016ff40	mov	x19, x0
000000000016ff44	ldrsb	w8, [sp, #0x17]
000000000016ff48	tbz	w8, #0x1f, 0x16ff5c
000000000016ff4c	ldr	x0, [sp]
000000000016ff50	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016ff54	b	0x16ff5c
000000000016ff58	mov	x19, x0
000000000016ff5c	ldrsb	w8, [sp, #0x2f]
000000000016ff60	tbz	w8, #0x1f, 0x16ff6c
000000000016ff64	ldr	x0, [sp, #0x18]
000000000016ff68	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016ff6c	mov	x0, x19
000000000016ff70	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LicensingService::CheckLicenseAsync()`

- **符号原名**：`__ZN16LicensingService17CheckLicenseAsyncEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
000000000016ff74	sub	sp, sp, #0x30
000000000016ff78	stp	x20, x19, [sp, #0x10]
000000000016ff7c	stp	x29, x30, [sp, #0x20]
000000000016ff80	add	x29, sp, #0x20
000000000016ff84	mov	x20, x0
000000000016ff88	mov	x19, x8
000000000016ff8c	ldr	x8, [x0]
000000000016ff90	ldr	x8, [x8, #0x40]
000000000016ff94	blr	x8
000000000016ff98	cbz	w0, 0x16ffc8
000000000016ff9c	ldr	x8, [x20]
000000000016ffa0	ldr	x8, [x8, #0x38]
000000000016ffa4	mov	x0, x20
000000000016ffa8	blr	x8
000000000016ffac	ldr	x8, [x0]
000000000016ffb0	ldr	x1, [x8, #0x18]
000000000016ffb4	mov	x8, x19
000000000016ffb8	ldp	x29, x30, [sp, #0x20]
000000000016ffbc	ldp	x20, x19, [sp, #0x10]
000000000016ffc0	add	sp, sp, #0x30
000000000016ffc4	br	x1
000000000016ffc8	add	x0, sp, #0x8
000000000016ffcc	bl	0x88916c ; symbol stub for: __ZNSt3__17promiseIvEC1Ev
000000000016ffd0	add	x0, sp, #0x8
000000000016ffd4	mov	x8, x19
000000000016ffd8	bl	0x889160 ; symbol stub for: __ZNSt3__17promiseIvE10get_futureEv
000000000016ffdc	add	x0, sp, #0x8
000000000016ffe0	bl	0x889178 ; symbol stub for: __ZNSt3__17promiseIvED1Ev
000000000016ffe4	ldp	x29, x30, [sp, #0x20]
000000000016ffe8	ldp	x20, x19, [sp, #0x10]
000000000016ffec	add	sp, sp, #0x30
000000000016fff0	ret
000000000016fff4	mov	x19, x0
000000000016fff8	add	x0, sp, #0x8
000000000016fffc	bl	0x889178 ; symbol stub for: __ZNSt3__17promiseIvED1Ev
0000000000170000	mov	x0, x19
0000000000170004	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LicensingService::CheckLicense()`

- **符号原名**：`__ZN16LicensingService12CheckLicenseEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
000000000016fe34	stp	x20, x19, [sp, #-0x20]!
000000000016fe38	stp	x29, x30, [sp, #0x10]
000000000016fe3c	add	x29, sp, #0x10
000000000016fe40	mov	x19, x0
000000000016fe44	ldr	x8, [x0]
000000000016fe48	ldr	x8, [x8, #0x40]
000000000016fe4c	blr	x8
000000000016fe50	cbz	w0, 0x16fea8
000000000016fe54	ldr	x8, [x19]
000000000016fe58	ldr	x8, [x8, #0x38]
000000000016fe5c	mov	x0, x19
000000000016fe60	blr	x8
000000000016fe64	ldr	x8, [x0]
000000000016fe68	ldr	x8, [x8, #0x30]
000000000016fe6c	blr	x8
000000000016fe70	tbnz	w0, #0x0, 0x16fea8
000000000016fe74	ldr	x8, [x19]
000000000016fe78	ldr	x8, [x8, #0x38]
000000000016fe7c	mov	x0, x19
000000000016fe80	blr	x8
000000000016fe84	ldr	x8, [x0]
000000000016fe88	ldr	x8, [x8, #0x10]
000000000016fe8c	blr	x8
000000000016fe90	tbz	w0, #0x0, 0x16fea4
000000000016fe94	mov	w0, #0x1
000000000016fe98	ldp	x29, x30, [sp, #0x10]
000000000016fe9c	ldp	x20, x19, [sp], #0x20
000000000016fea0	ret
000000000016fea4	bl	__ZN16LicensingService16ClearPreferencesEv
000000000016fea8	ldr	x8, [x19]
000000000016feac	ldr	x1, [x8, #0x60]
000000000016feb0	mov	x0, x19
000000000016feb4	ldp	x29, x30, [sp, #0x10]
000000000016feb8	ldp	x20, x19, [sp], #0x20
000000000016febc	br	x1
```

### `LicensingService::ChooseLicenseSystem()`

- **符号原名**：`__ZN16LicensingService19ChooseLicenseSystemEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
0000000000170008	stp	x20, x19, [sp, #-0x20]!
000000000017000c	stp	x29, x30, [sp, #0x10]
0000000000170010	add	x29, sp, #0x10
0000000000170014	mov	x19, x0
0000000000170018	ldr	x8, [x0]
000000000017001c	ldr	x8, [x8, #0x18]
0000000000170020	blr	x8
0000000000170024	tbnz	w0, #0x0, 0x170074
0000000000170028	ldr	x8, [x19]
000000000017002c	ldr	x8, [x8, #0x50]
0000000000170030	mov	x0, x19
0000000000170034	blr	x8
0000000000170038	cbz	w0, 0x170074
000000000017003c	ldr	x8, [x19]
0000000000170040	ldr	x8, [x8, #0x38]
0000000000170044	mov	x0, x19
0000000000170048	blr	x8
000000000017004c	ldr	x8, [x0]
0000000000170050	ldr	x8, [x8, #0x10]
0000000000170054	blr	x8
0000000000170058	tbnz	w0, #0x0, 0x170074
000000000017005c	bl	__ZN16LicensingService16ClearPreferencesEv
0000000000170060	ldr	x8, [x19]
0000000000170064	ldr	x8, [x8, #0x18]
0000000000170068	mov	x0, x19
000000000017006c	blr	x8
0000000000170070	cbz	w0, 0x170028
0000000000170074	ldr	x8, [x19]
0000000000170078	ldr	x1, [x8, #0x18]
000000000017007c	mov	x0, x19
0000000000170080	ldp	x29, x30, [sp, #0x10]
0000000000170084	ldp	x20, x19, [sp], #0x20
0000000000170088	br	x1
```

### `LicensingService::~LicensingService()`

- **符号原名**：`__ZN16LicensingServiceD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000001b3904	sub	sp, sp, #0x30
00000000001b3908	stp	x20, x19, [sp, #0x10]
00000000001b390c	stp	x29, x30, [sp, #0x20]
00000000001b3910	add	x29, sp, #0x20
00000000001b3914	mov	x19, x0
00000000001b3918	adrp	x8, 1223 ; 0x67a000
00000000001b391c	ldr	x8, [x8, #0xa38] ; literal pool symbol address: __ZTV16LicensingService
00000000001b3920	add	x8, x8, #0x10
00000000001b3924	str	x8, [x0]
00000000001b3928	adrp	x8, 1235 ; 0x686000
00000000001b392c	add	x8, x8, #0x8c8
00000000001b3930	add	x20, x8, #0x10
00000000001b3934	str	x20, [x0, #0x48]
00000000001b3938	add	x0, x0, #0x58
00000000001b393c	bl	__ZN5boost6detail12shared_countD2Ev
00000000001b3940	str	x20, [x19, #0x30]
00000000001b3944	add	x0, x19, #0x40
00000000001b3948	bl	__ZN5boost6detail12shared_countD2Ev
00000000001b394c	add	x0, x19, #0x20
00000000001b3950	bl	__ZNSt3__110shared_ptrI13LicenseSystemED2B8ue170006Ev
00000000001b3954	add	x8, x19, #0x8
00000000001b3958	str	x8, [sp, #0x8]
00000000001b395c	add	x0, sp, #0x8
00000000001b3960	bl	__ZNSt3__16vectorINS_10shared_ptrI13LicenseSystemEENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
00000000001b3964	mov	x0, x19
00000000001b3968	ldp	x29, x30, [sp, #0x20]
00000000001b396c	ldp	x20, x19, [sp, #0x10]
00000000001b3970	add	sp, sp, #0x30
00000000001b3974	ret
```

### `LicensingService::IsLicensed() const`

- **符号原名**：`__ZNK16LicensingService10IsLicensedEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000016f51c	stp	x20, x19, [sp, #-0x20]!
000000000016f520	stp	x29, x30, [sp, #0x10]
000000000016f524	add	x29, sp, #0x10
000000000016f528	mov	x19, x0
000000000016f52c	ldr	x8, [x0]
000000000016f530	ldr	x8, [x8, #0x40]
000000000016f534	blr	x8
000000000016f538	cbz	w0, 0x16f560
000000000016f53c	ldr	x8, [x19]
000000000016f540	ldr	x8, [x8, #0x38]
000000000016f544	mov	x0, x19
000000000016f548	blr	x8
000000000016f54c	ldr	x8, [x0]
000000000016f550	ldr	x1, [x8, #0x28]
000000000016f554	ldp	x29, x30, [sp, #0x10]
000000000016f558	ldp	x20, x19, [sp], #0x20
000000000016f55c	br	x1
000000000016f560	ldp	x29, x30, [sp, #0x10]
000000000016f564	ldp	x20, x19, [sp], #0x20
000000000016f568	ret
```

