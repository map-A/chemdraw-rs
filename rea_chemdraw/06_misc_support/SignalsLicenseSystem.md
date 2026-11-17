# 类反汇编规范：`SignalsLicenseSystem`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：15

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SignalsLicenseSystem::CheckLicense()` | 76 | Complex |
| `SignalsLicenseSystem::PerformLicenseCheck()` | 287 | Complex |
| `SignalsLicenseSystem::CheckLicenseAsync()` | 280 | Complex |
| `SignalsLicenseSystem::CheckLicenseAsync()::$_0::~$_0()` | 23 | Medium |
| `SignalsLicenseSystem::GetUserDescription() const` | 11 | Medium |
| `SignalsLicenseSystem::GetProductDescription() const` | 4 | Trivial/Inline |
| `SignalsLicenseSystem::GetProductExpiry() const` | 77 | Complex |
| `SignalsLicenseSystem::IsLicensed() const` | 2 | Trivial/Inline |
| `SignalsLicenseSystem::GetID() const` | 4 | Trivial/Inline |
| `SignalsLicenseSystem::GetProduct() const` | 10 | Medium |
| `SignalsLicenseSystem::FetchLicenseDescription()` | 727 | Complex |
| `SignalsLicenseSystem::ApplyOfflineLicenseChange()` | 490 | Complex |
| `SignalsLicenseSystem::Unlicense()` | 2 | Trivial/Inline |
| `SignalsLicenseSystem::~SignalsLicenseSystem()` | 1 | Trivial/Inline |
| `SignalsLicenseSystem::~SignalsLicenseSystem()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SignalsLicenseSystem::FetchLicenseDescription()`

- **符号原名**：`__ZN20SignalsLicenseSystem23FetchLicenseDescriptionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：727 行

```asm
00000000002e2d70	stp	x28, x27, [sp, #-0x60]!
00000000002e2d74	stp	x26, x25, [sp, #0x10]
00000000002e2d78	stp	x24, x23, [sp, #0x20]
00000000002e2d7c	stp	x22, x21, [sp, #0x30]
00000000002e2d80	stp	x20, x19, [sp, #0x40]
00000000002e2d84	stp	x29, x30, [sp, #0x50]
00000000002e2d88	add	x29, sp, #0x50
00000000002e2d8c	sub	sp, sp, #0x400
00000000002e2d90	mov	x19, x0
00000000002e2d94	adrp	x8, 920 ; 0x67a000
00000000002e2d98	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002e2d9c	ldr	x8, [x8]
00000000002e2da0	stur	x8, [x29, #-0x68]
00000000002e2da4	bl	__ZN17LocatableServiceTI14SignalsServiceE10GetServiceEv
00000000002e2da8	mov	x20, x0
00000000002e2dac	adrp	x1, 841 ; 0x62b000
00000000002e2db0	add	x1, x1, #0xd69 ; literal pool for: "api/v1.0/profiles/me"
00000000002e2db4	add	x0, sp, #0x1d0
00000000002e2db8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e2dbc	add	x8, sp, #0x338
00000000002e2dc0	add	x1, sp, #0x1d0
00000000002e2dc4	mov	x0, x20
00000000002e2dc8	bl	0x574be8 ; symbol stub for: __ZNK14SignalsService13CreateRequestERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002e2dcc	ldrsb	w8, [sp, #0x1e7]
00000000002e2dd0	tbz	w8, #0x1f, 0x2e2ddc
00000000002e2dd4	ldr	x0, [sp, #0x1d0]
00000000002e2dd8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2ddc	bl	__ZN17LocatableServiceTI11HTTPServiceE10GetServiceEv
00000000002e2de0	ldr	x8, [x0]
00000000002e2de4	ldr	x9, [x8, #0x18]
00000000002e2de8	add	x8, sp, #0x2e8
00000000002e2dec	add	x1, sp, #0x338
00000000002e2df0	blr	x9
00000000002e2df4	ldr	w8, [sp, #0x2e8]
00000000002e2df8	cmp	w8, #0xc8
00000000002e2dfc	b.ne	0x2e35b4
00000000002e2e00	add	x8, sp, #0x2e8
00000000002e2e04	add	x1, x8, #0x38
00000000002e2e08	add	x0, sp, #0x1d0
00000000002e2e0c	mov	w2, #0x18
00000000002e2e10	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000002e2e14	stp	xzr, xzr, [sp, #0x1b0]
00000000002e2e18	str	xzr, [sp, #0x1c0]
00000000002e2e1c	mov	w0, #0x28
00000000002e2e20	bl	0x5759bc ; symbol stub for: __Znwm
00000000002e2e24	mov	x20, x0
00000000002e2e28	bl	__ZN5boost11multi_index21multi_index_containerINSt3__14pairIKNS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS_13property_tree11basic_ptreeIS9_S9_NSB_6detail11less_nocaseIS9_EEEEEENS0_10indexed_byINS0_9sequencedINS0_3tagIN4mpl_2naESM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_EEEENS0_18ordered_non_uniqueINSK_INSG_4subs7by_nameESM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_EENS0_6memberISH_SA_XadL_ZNSH_5firstEEEEESF_EESM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_SM_EENS7_ISH_EEEC2Ev
00000000002e2e2c	str	x20, [sp, #0x1c8]
00000000002e2e30	add	x0, sp, #0x1d0
00000000002e2e34	add	x1, sp, #0x1b0
00000000002e2e38	bl	__ZN5boost13property_tree11json_parser9read_jsonINS0_11basic_ptreeINSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEESA_NS0_6detail11less_nocaseISA_EEEEEEvRNS4_13basic_istreamINT_8key_type10value_typeENS6_ISH_EEEERSG_
00000000002e2e3c	adrp	x1, 841 ; 0x62b000
00000000002e2e40	add	x1, x1, #0xd7e ; literal pool for: "firstName"
00000000002e2e44	mov	x20, sp
00000000002e2e48	mov	x0, sp
00000000002e2e4c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e2e50	mov	w8, #0x2e
00000000002e2e54	strb	w8, [sp, #0x18]
00000000002e2e58	ldrsb	w8, [sp, #0x17]
00000000002e2e5c	ldr	x9, [sp]
00000000002e2e60	cmp	w8, #0x0
00000000002e2e64	csel	x8, x9, x20, lt
00000000002e2e68	str	x8, [sp, #0x20]
00000000002e2e6c	adrp	x1, 818 ; 0x614000
00000000002e2e70	add	x1, x1, #0xcff ; literal pool for: ""
00000000002e2e74	add	x0, sp, #0x120
00000000002e2e78	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e2e7c	sub	x20, x29, #0xa0
00000000002e2e80	sub	x8, x29, #0xa0
00000000002e2e84	add	x0, sp, #0x1b0
00000000002e2e88	mov	x1, sp
00000000002e2e8c	bl	__ZNK5boost13property_tree11basic_ptreeINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES8_NS0_6detail11less_nocaseIS8_EEE12get_optionalIS8_EENS_8optionalIT_EERKNS0_11string_pathIS8_NS0_13id_translatorIS8_EEEE
00000000002e2e90	ldurb	w8, [x29, #-0xa0]
00000000002e2e94	add	x11, x20, #0x8
00000000002e2e98	add	x10, sp, #0x120
00000000002e2e9c	ldrb	w12, [sp, #0x137]
00000000002e2ea0	ldurb	w9, [x29, #-0x81]
00000000002e2ea4	cmp	w8, #0x0
00000000002e2ea8	csel	w12, w12, w9, eq
00000000002e2eac	csel	x11, x10, x11, eq
00000000002e2eb0	tbnz	w12, #0x7, 0x2e2ecc
00000000002e2eb4	ldr	q0, [x11]
00000000002e2eb8	str	q0, [sp, #0x190]
00000000002e2ebc	ldr	x10, [x11, #0x10]
00000000002e2ec0	str	x10, [sp, #0x1a0]
00000000002e2ec4	cbnz	w8, 0x2e2efc
00000000002e2ec8	b	0x2e2f08
00000000002e2ecc	ldr	x1, [x11]
00000000002e2ed0	add	x9, x10, #0x8
00000000002e2ed4	sub	x10, x29, #0xa0
00000000002e2ed8	add	x10, x10, #0x10
00000000002e2edc	cmp	w8, #0x0
00000000002e2ee0	csel	x8, x9, x10, eq
00000000002e2ee4	ldr	x2, [x8]
00000000002e2ee8	add	x0, sp, #0x190
00000000002e2eec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002e2ef0	ldurb	w8, [x29, #-0xa0]
00000000002e2ef4	ldurb	w9, [x29, #-0x81]
00000000002e2ef8	cbz	w8, 0x2e2f08
00000000002e2efc	tbz	w9, #0x7, 0x2e2f08
00000000002e2f00	ldur	x0, [x29, #-0x98]
00000000002e2f04	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2f08	ldrsb	w8, [sp, #0x137]
00000000002e2f0c	tbz	w8, #0x1f, 0x2e2f18
00000000002e2f10	ldr	x0, [sp, #0x120]
00000000002e2f14	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2f18	ldrsb	w8, [sp, #0x17]
00000000002e2f1c	tbz	w8, #0x1f, 0x2e2f28
00000000002e2f20	ldr	x0, [sp]
00000000002e2f24	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2f28	adrp	x1, 841 ; 0x62b000
00000000002e2f2c	add	x1, x1, #0xd88 ; literal pool for: "lastName"
00000000002e2f30	mov	x20, sp
00000000002e2f34	mov	x0, sp
00000000002e2f38	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e2f3c	mov	w8, #0x2e
00000000002e2f40	strb	w8, [sp, #0x18]
00000000002e2f44	ldrsb	w8, [sp, #0x17]
00000000002e2f48	ldr	x9, [sp]
00000000002e2f4c	cmp	w8, #0x0
00000000002e2f50	csel	x8, x9, x20, lt
00000000002e2f54	str	x8, [sp, #0x20]
00000000002e2f58	adrp	x1, 818 ; 0x614000
00000000002e2f5c	add	x1, x1, #0xcff ; literal pool for: ""
00000000002e2f60	add	x0, sp, #0x120
00000000002e2f64	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e2f68	sub	x20, x29, #0xa0
00000000002e2f6c	sub	x8, x29, #0xa0
00000000002e2f70	add	x0, sp, #0x1b0
00000000002e2f74	mov	x1, sp
00000000002e2f78	bl	__ZNK5boost13property_tree11basic_ptreeINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES8_NS0_6detail11less_nocaseIS8_EEE12get_optionalIS8_EENS_8optionalIT_EERKNS0_11string_pathIS8_NS0_13id_translatorIS8_EEEE
00000000002e2f7c	ldurb	w8, [x29, #-0xa0]
00000000002e2f80	add	x11, x20, #0x8
00000000002e2f84	add	x10, sp, #0x120
00000000002e2f88	ldrb	w12, [sp, #0x137]
00000000002e2f8c	ldurb	w9, [x29, #-0x81]
00000000002e2f90	cmp	w8, #0x0
00000000002e2f94	csel	w12, w12, w9, eq
00000000002e2f98	csel	x11, x10, x11, eq
00000000002e2f9c	tbnz	w12, #0x7, 0x2e2fb8
00000000002e2fa0	ldr	q0, [x11]
00000000002e2fa4	str	q0, [sp, #0x170]
00000000002e2fa8	ldr	x10, [x11, #0x10]
00000000002e2fac	str	x10, [sp, #0x180]
00000000002e2fb0	cbnz	w8, 0x2e2fe8
00000000002e2fb4	b	0x2e2ff4
00000000002e2fb8	ldr	x1, [x11]
00000000002e2fbc	add	x9, x10, #0x8
00000000002e2fc0	sub	x10, x29, #0xa0
00000000002e2fc4	add	x10, x10, #0x10
00000000002e2fc8	cmp	w8, #0x0
00000000002e2fcc	csel	x8, x9, x10, eq
00000000002e2fd0	ldr	x2, [x8]
00000000002e2fd4	add	x0, sp, #0x170
00000000002e2fd8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002e2fdc	ldurb	w8, [x29, #-0xa0]
00000000002e2fe0	ldurb	w9, [x29, #-0x81]
00000000002e2fe4	cbz	w8, 0x2e2ff4
00000000002e2fe8	tbz	w9, #0x7, 0x2e2ff4
00000000002e2fec	ldur	x0, [x29, #-0x98]
00000000002e2ff0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2ff4	ldrsb	w8, [sp, #0x137]
00000000002e2ff8	tbz	w8, #0x1f, 0x2e3004
00000000002e2ffc	ldr	x0, [sp, #0x120]
00000000002e3000	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e3004	ldrsb	w8, [sp, #0x17]
00000000002e3008	tbz	w8, #0x1f, 0x2e3014
00000000002e300c	ldr	x0, [sp]
00000000002e3010	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e3014	adrp	x1, 840 ; 0x62b000
00000000002e3018	add	x1, x1, #0xd91 ; literal pool for: "email"
00000000002e301c	mov	x20, sp
00000000002e3020	mov	x0, sp
00000000002e3024	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e3028	mov	w8, #0x2e
00000000002e302c	strb	w8, [sp, #0x18]
00000000002e3030	ldrsb	w8, [sp, #0x17]
00000000002e3034	ldr	x9, [sp]
00000000002e3038	cmp	w8, #0x0
00000000002e303c	csel	x8, x9, x20, lt
00000000002e3040	str	x8, [sp, #0x20]
00000000002e3044	add	x0, sp, #0x1b0
00000000002e3048	mov	x1, sp
00000000002e304c	bl	__ZN5boost13property_tree11basic_ptreeINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES8_NS0_6detail11less_nocaseIS8_EEE9get_childERKNS0_11string_pathIS8_NS0_13id_translatorIS8_EEEE
00000000002e3050	add	x8, sp, #0x158
00000000002e3054	bl	__ZNK5boost13property_tree11basic_ptreeINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES8_NS0_6detail11less_nocaseIS8_EEE9get_valueIS8_NS0_13id_translatorIS8_EEEENS_9enable_ifINS9_13is_translatorIT0_EET_E4typeESI_
00000000002e3058	ldrsb	w8, [sp, #0x17]
00000000002e305c	tbz	w8, #0x1f, 0x2e3068
00000000002e3060	ldr	x0, [sp]
00000000002e3064	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e3068	ldrb	w8, [sp, #0x1a7]
00000000002e306c	sxtb	w9, w8
00000000002e3070	ldr	x10, [sp, #0x198]
00000000002e3074	cmp	w9, #0x0
00000000002e3078	csel	x20, x10, x8, lt
00000000002e307c	add	x1, x20, #0x1
00000000002e3080	add	x21, sp, #0x140
00000000002e3084	add	x0, sp, #0x140
00000000002e3088	sub	x2, x29, #0xb8
00000000002e308c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000002e3090	ldrsb	w8, [sp, #0x157]
00000000002e3094	ldr	x9, [sp, #0x140]
00000000002e3098	cmp	w8, #0x0
00000000002e309c	csel	x21, x9, x21, lt
00000000002e30a0	cbz	x20, 0x2e30c4
00000000002e30a4	ldrsb	w8, [sp, #0x1a7]
00000000002e30a8	ldr	x9, [sp, #0x190]
00000000002e30ac	cmp	w8, #0x0
00000000002e30b0	add	x8, sp, #0x190
00000000002e30b4	csel	x1, x9, x8, lt
00000000002e30b8	mov	x0, x21
00000000002e30bc	mov	x2, x20
00000000002e30c0	bl	0x575e9c ; symbol stub for: _memmove
00000000002e30c4	mov	w8, #0x20
00000000002e30c8	strh	w8, [x21, x20]
00000000002e30cc	ldrb	w8, [sp, #0x187]
00000000002e30d0	sxtb	w9, w8
00000000002e30d4	ldp	x10, x11, [sp, #0x170]
00000000002e30d8	cmp	w9, #0x0
00000000002e30dc	add	x9, sp, #0x170
00000000002e30e0	csel	x1, x10, x9, lt
00000000002e30e4	csel	x2, x11, x8, lt
00000000002e30e8	add	x0, sp, #0x140
00000000002e30ec	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002e30f0	ldr	q0, [x0]
00000000002e30f4	ldr	x8, [x0, #0x10]
00000000002e30f8	str	x8, [sp, #0x130]
00000000002e30fc	str	q0, [sp, #0x120]
00000000002e3100	stp	xzr, xzr, [x0, #0x8]
00000000002e3104	str	xzr, [x0]
00000000002e3108	adrp	x1, 835 ; 0x626000
00000000002e310c	add	x1, x1, #0x348 ; literal pool for: " ("
00000000002e3110	add	x0, sp, #0x120
00000000002e3114	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002e3118	ldr	q0, [x0]
00000000002e311c	ldr	x8, [x0, #0x10]
00000000002e3120	stur	x8, [x29, #-0x90]
00000000002e3124	stur	q0, [x29, #-0xa0]
00000000002e3128	stp	xzr, xzr, [x0, #0x8]
00000000002e312c	str	xzr, [x0]
00000000002e3130	ldrb	w8, [sp, #0x16f]
00000000002e3134	sxtb	w9, w8
00000000002e3138	ldp	x10, x11, [sp, #0x158]
00000000002e313c	cmp	w9, #0x0
00000000002e3140	add	x9, sp, #0x158
00000000002e3144	csel	x1, x10, x9, lt
00000000002e3148	csel	x2, x11, x8, lt
00000000002e314c	sub	x0, x29, #0xa0
00000000002e3150	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002e3154	ldr	q0, [x0]
; ... (truncated 477 instructions)
```

### `SignalsLicenseSystem::ApplyOfflineLicenseChange()`

- **符号原名**：`__ZN20SignalsLicenseSystem25ApplyOfflineLicenseChangeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：490 行

```asm
00000000002e4054	stp	x28, x27, [sp, #-0x60]!
00000000002e4058	stp	x26, x25, [sp, #0x10]
00000000002e405c	stp	x24, x23, [sp, #0x20]
00000000002e4060	stp	x22, x21, [sp, #0x30]
00000000002e4064	stp	x20, x19, [sp, #0x40]
00000000002e4068	stp	x29, x30, [sp, #0x50]
00000000002e406c	add	x29, sp, #0x50
00000000002e4070	sub	sp, sp, #0x280
00000000002e4074	ldrb	w8, [x0, #0x8]
00000000002e4078	cbz	w8, 0x2e4414
00000000002e407c	mov	x19, x0
00000000002e4080	ldrb	w8, [x0, #0x9]
00000000002e4084	cbz	w8, 0x2e441c
00000000002e4088	bl	__ZN17LocatableServiceTI31CoreChemistryPreferencesServiceE10GetServiceEv
00000000002e408c	mov	x20, x0
00000000002e4090	adrp	x1, 839 ; 0x62b000
00000000002e4094	add	x1, x1, #0xd5a ; literal pool for: "SignalsLicense"
00000000002e4098	add	x0, sp, #0x150
00000000002e409c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e40a0	adrp	x1, 816 ; 0x614000
00000000002e40a4	add	x1, x1, #0xcff ; literal pool for: ""
00000000002e40a8	add	x0, sp, #0x38
00000000002e40ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e40b0	ldr	x8, [x20]
00000000002e40b4	ldr	x9, [x8, #0x40]
00000000002e40b8	sub	x8, x29, #0x68
00000000002e40bc	add	x1, sp, #0x150
00000000002e40c0	add	x2, sp, #0x38
00000000002e40c4	mov	x0, x20
00000000002e40c8	blr	x9
00000000002e40cc	ldrsb	w8, [sp, #0x4f]
00000000002e40d0	tbz	w8, #0x1f, 0x2e40dc
00000000002e40d4	ldr	x0, [sp, #0x38]
00000000002e40d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e40dc	ldrsb	w8, [sp, #0x167]
00000000002e40e0	tbz	w8, #0x1f, 0x2e40ec
00000000002e40e4	ldr	x0, [sp, #0x150]
00000000002e40e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e40ec	add	x0, sp, #0x150
00000000002e40f0	sub	x1, x29, #0x68
00000000002e40f4	mov	w2, #0x18
00000000002e40f8	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000002e40fc	add	x0, sp, #0x150
00000000002e4100	bl	__ZN12_GLOBAL__N_123ReadTimePointFromStreamERNSt3__118basic_stringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002e4104	mov	x22, x0
00000000002e4108	add	x0, sp, #0x150
00000000002e410c	bl	__ZN12_GLOBAL__N_123ReadTimePointFromStreamERNSt3__118basic_stringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002e4110	mov	x21, x0
00000000002e4114	bl	0x575830 ; symbol stub for: __ZNSt3__16chrono12system_clock3nowEv
00000000002e4118	mov	x20, x0
00000000002e411c	add	x0, sp, #0x38
00000000002e4120	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000002e4124	add	x23, sp, #0x38
00000000002e4128	add	x1, sp, #0x38
00000000002e412c	mov	x0, x22
00000000002e4130	bl	__ZN12_GLOBAL__N_122WriteTimePointToStreamENSt3__16chrono10time_pointINS1_12system_clockENS1_8durationIxNS0_5ratioILl1ELl1000000EEEEEEERNS0_18basic_stringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002e4134	add	x22, x23, #0x10
00000000002e4138	adrp	x1, 817 ; 0x615000
00000000002e413c	add	x1, x1, #0x774 ; literal pool for: " "
00000000002e4140	mov	x0, x22
00000000002e4144	mov	w2, #0x1
00000000002e4148	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002e414c	add	x1, sp, #0x38
00000000002e4150	mov	x0, x21
00000000002e4154	bl	__ZN12_GLOBAL__N_122WriteTimePointToStreamENSt3__16chrono10time_pointINS1_12system_clockENS1_8durationIxNS0_5ratioILl1ELl1000000EEEEEEERNS0_18basic_stringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002e4158	adrp	x1, 817 ; 0x615000
00000000002e415c	add	x1, x1, #0x774 ; literal pool for: " "
00000000002e4160	mov	x0, x22
00000000002e4164	mov	w2, #0x1
00000000002e4168	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002e416c	add	x21, sp, #0x38
00000000002e4170	add	x1, sp, #0x38
00000000002e4174	mov	x0, x20
00000000002e4178	bl	__ZN12_GLOBAL__N_122WriteTimePointToStreamENSt3__16chrono10time_pointINS1_12system_clockENS1_8durationIxNS0_5ratioILl1ELl1000000EEEEEEERNS0_18basic_stringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002e417c	add	x20, x21, #0x18
00000000002e4180	add	x8, sp, #0x20
00000000002e4184	mov	x0, x20
00000000002e4188	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000002e418c	bl	__ZN17LocatableServiceTI31CoreChemistryPreferencesServiceE10GetServiceEv
00000000002e4190	mov	x21, x0
00000000002e4194	adrp	x1, 839 ; 0x62b000
00000000002e4198	add	x1, x1, #0xd5a ; literal pool for: "SignalsLicense"
00000000002e419c	add	x0, sp, #0x8
00000000002e41a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e41a4	ldr	x8, [x21]
00000000002e41a8	ldr	x8, [x8, #0x38]
00000000002e41ac	add	x1, sp, #0x8
00000000002e41b0	add	x2, sp, #0x20
00000000002e41b4	mov	x0, x21
00000000002e41b8	blr	x8
00000000002e41bc	ldrsb	w8, [sp, #0x1f]
00000000002e41c0	tbz	w8, #0x1f, 0x2e41cc
00000000002e41c4	ldr	x0, [sp, #0x8]
00000000002e41c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e41cc	ldrsb	w8, [sp, #0x37]
00000000002e41d0	tbz	w8, #0x1f, 0x2e41dc
00000000002e41d4	ldr	x0, [sp, #0x20]
00000000002e41d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e41dc	adrp	x25, 918 ; 0x67a000
00000000002e41e0	ldr	x25, [x25, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002e41e4	ldr	x21, [x25]
00000000002e41e8	str	x21, [sp, #0x38]
00000000002e41ec	ldur	x8, [x21, #-0x18]
00000000002e41f0	add	x26, sp, #0x38
00000000002e41f4	ldp	x23, x22, [x25, #0x40]
00000000002e41f8	str	x23, [x26, x8]
00000000002e41fc	adrp	x8, 918 ; 0x67a000
00000000002e4200	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002e4204	add	x24, x8, #0x10
00000000002e4208	stp	x22, x24, [sp, #0x48]
00000000002e420c	ldrsb	w8, [sp, #0xa7]
00000000002e4210	tbz	w8, #0x1f, 0x2e421c
00000000002e4214	ldr	x0, [sp, #0x90]
00000000002e4218	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e421c	mov	x0, x20
00000000002e4220	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000002e4224	add	x20, x25, #0x8
00000000002e4228	add	x0, sp, #0x38
00000000002e422c	mov	x1, x20
00000000002e4230	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
00000000002e4234	add	x0, x26, #0x80
00000000002e4238	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000002e423c	str	x21, [sp, #0x150]
00000000002e4240	ldur	x8, [x21, #-0x18]
00000000002e4244	add	x25, sp, #0x150
00000000002e4248	str	x23, [x25, x8]
00000000002e424c	add	x21, x25, #0x18
00000000002e4250	stp	x22, x24, [sp, #0x160]
00000000002e4254	ldrsb	w8, [sp, #0x1bf]
00000000002e4258	tbz	w8, #0x1f, 0x2e4264
00000000002e425c	ldr	x0, [sp, #0x1a8]
00000000002e4260	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e4264	mov	x0, x21
00000000002e4268	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000002e426c	add	x0, sp, #0x150
00000000002e4270	mov	x1, x20
00000000002e4274	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
00000000002e4278	add	x0, x25, #0x80
00000000002e427c	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000002e4280	ldursb	w8, [x29, #-0x51]
00000000002e4284	tbz	w8, #0x1f, 0x2e4290
00000000002e4288	ldur	x0, [x29, #-0x68]
00000000002e428c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e4290	bl	__ZN17LocatableServiceTI31CoreChemistryPreferencesServiceE10GetServiceEv
00000000002e4294	mov	x20, x0
00000000002e4298	adrp	x1, 839 ; 0x62b000
00000000002e429c	add	x1, x1, #0xd4e ; literal pool for: "SignalsUser"
00000000002e42a0	add	x0, sp, #0x38
00000000002e42a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e42a8	adrp	x1, 816 ; 0x614000
00000000002e42ac	add	x1, x1, #0xcff ; literal pool for: ""
00000000002e42b0	sub	x0, x29, #0x68
00000000002e42b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e42b8	ldr	x8, [x20]
00000000002e42bc	ldr	x9, [x8, #0x20]
00000000002e42c0	add	x8, sp, #0x150
00000000002e42c4	add	x1, sp, #0x38
00000000002e42c8	sub	x2, x29, #0x68
00000000002e42cc	mov	x0, x20
00000000002e42d0	blr	x9
00000000002e42d4	add	x20, x19, #0x10
00000000002e42d8	ldrsb	w8, [x19, #0x27]
00000000002e42dc	tbz	w8, #0x1f, 0x2e42e8
00000000002e42e0	ldr	x0, [x20]
00000000002e42e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e42e8	ldr	q0, [sp, #0x150]
00000000002e42ec	str	q0, [x20]
00000000002e42f0	ldr	x8, [sp, #0x160]
00000000002e42f4	str	x8, [x20, #0x10]
00000000002e42f8	strb	wzr, [sp, #0x167]
00000000002e42fc	strb	wzr, [sp, #0x150]
00000000002e4300	ldursb	w8, [x29, #-0x51]
00000000002e4304	tbz	w8, #0x1f, 0x2e4310
00000000002e4308	ldur	x0, [x29, #-0x68]
00000000002e430c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e4310	ldrsb	w8, [sp, #0x4f]
00000000002e4314	tbz	w8, #0x1f, 0x2e4320
00000000002e4318	ldr	x0, [sp, #0x38]
00000000002e431c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e4320	bl	__ZN17LocatableServiceTI31CoreChemistryPreferencesServiceE10GetServiceEv
00000000002e4324	mov	x20, x0
00000000002e4328	adrp	x1, 839 ; 0x62b000
00000000002e432c	add	x1, x1, #0xd5a ; literal pool for: "SignalsLicense"
00000000002e4330	add	x0, sp, #0x150
00000000002e4334	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e4338	adrp	x1, 816 ; 0x614000
00000000002e433c	add	x1, x1, #0xcff ; literal pool for: ""
00000000002e4340	sub	x0, x29, #0x68
00000000002e4344	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e4348	ldr	x8, [x20]
00000000002e434c	ldr	x9, [x8, #0x40]
00000000002e4350	add	x8, sp, #0x38
00000000002e4354	add	x1, sp, #0x150
00000000002e4358	sub	x2, x29, #0x68
00000000002e435c	mov	x0, x20
00000000002e4360	blr	x9
00000000002e4364	ldursb	w8, [x29, #-0x51]
00000000002e4368	tbz	w8, #0x1f, 0x2e4374
00000000002e436c	ldur	x0, [x29, #-0x68]
00000000002e4370	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e4374	ldrsb	w8, [sp, #0x167]
00000000002e4378	tbz	w8, #0x1f, 0x2e4384
00000000002e437c	ldr	x0, [sp, #0x150]
00000000002e4380	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e4384	add	x0, sp, #0x150
00000000002e4388	add	x1, sp, #0x38
00000000002e438c	mov	w2, #0x18
00000000002e4390	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000002e4394	add	x21, sp, #0x150
00000000002e4398	add	x0, sp, #0x150
00000000002e439c	bl	__ZN12_GLOBAL__N_123ReadTimePointFromStreamERNSt3__118basic_stringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002e43a0	str	x0, [x19, #0x28]
00000000002e43a4	adrp	x20, 918 ; 0x67a000
00000000002e43a8	ldr	x20, [x20, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002e43ac	ldr	x8, [x20]
00000000002e43b0	str	x8, [sp, #0x150]
00000000002e43b4	ldur	x8, [x8, #-0x18]
00000000002e43b8	ldp	x9, x10, [x20, #0x40]
00000000002e43bc	str	x9, [x21, x8]
00000000002e43c0	add	x19, x21, #0x18
00000000002e43c4	adrp	x8, 918 ; 0x67a000
00000000002e43c8	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002e43cc	add	x8, x8, #0x10
00000000002e43d0	stp	x10, x8, [sp, #0x160]
00000000002e43d4	ldrsb	w8, [sp, #0x1bf]
00000000002e43d8	tbz	w8, #0x1f, 0x2e43e4
00000000002e43dc	ldr	x0, [sp, #0x1a8]
00000000002e43e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e43e4	mov	x0, x19
00000000002e43e8	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000002e43ec	add	x1, x20, #0x8
00000000002e43f0	add	x19, sp, #0x150
00000000002e43f4	add	x0, sp, #0x150
00000000002e43f8	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
00000000002e43fc	add	x0, x19, #0x80
00000000002e4400	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000002e4404	ldrsb	w8, [sp, #0x4f]
00000000002e4408	tbz	w8, #0x1f, 0x2e4620
00000000002e440c	ldr	x0, [sp, #0x38]
00000000002e4410	b	0x2e461c
00000000002e4414	bl	__ZN12_GLOBAL__N_124DeactivateOfflineLicenseEv
00000000002e4418	b	0x2e4620
00000000002e441c	ldr	x20, [x19, #0x28]
00000000002e4420	bl	0x575830 ; symbol stub for: __ZNSt3__16chrono12system_clock3nowEv
00000000002e4424	mov	x21, x0
00000000002e4428	add	x0, sp, #0x150
00000000002e442c	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000002e4430	add	x22, sp, #0x150
00000000002e4434	add	x1, sp, #0x150
00000000002e4438	mov	x0, x21
; ... (truncated 240 instructions)
```

### `SignalsLicenseSystem::PerformLicenseCheck()`

- **符号原名**：`__ZN20SignalsLicenseSystem19PerformLicenseCheckEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：287 行

```asm
00000000002e2120	sub	sp, sp, #0x110
00000000002e2124	stp	x22, x21, [sp, #0xe0]
00000000002e2128	stp	x20, x19, [sp, #0xf0]
00000000002e212c	stp	x29, x30, [sp, #0x100]
00000000002e2130	add	x29, sp, #0x100
00000000002e2134	mov	x19, x0
00000000002e2138	strh	wzr, [x0, #0x8]
00000000002e213c	str	xzr, [x0, #0x28]
00000000002e2140	add	x0, x0, #0x10
00000000002e2144	adrp	x1, 818 ; 0x614000
00000000002e2148	add	x1, x1, #0xcff ; literal pool for: ""
00000000002e214c	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002e2150	add	x8, sp, #0x80
00000000002e2154	bl	__ZN12_GLOBAL__N_118MakeLicenseRequestEv
00000000002e2158	bl	__ZN17LocatableServiceTI11HTTPServiceE10GetServiceEv
00000000002e215c	ldr	x8, [x0]
00000000002e2160	ldr	x9, [x8, #0x18]
00000000002e2164	add	x8, sp, #0x30
00000000002e2168	add	x1, sp, #0x80
00000000002e216c	blr	x9
00000000002e2170	ldr	w8, [sp, #0x30]
00000000002e2174	sub	w9, w8, #0x191
00000000002e2178	cmp	w9, #0x10
00000000002e217c	mov	w10, #0x1
00000000002e2180	lsl	w9, w10, w9
00000000002e2184	mov	w10, #0xd
00000000002e2188	movk	w10, #0x1, lsl #16
00000000002e218c	and	w9, w9, w10
00000000002e2190	ccmp	w9, #0x0, #0x4, ls
00000000002e2194	b.eq	0x2e2200
00000000002e2198	bl	__ZN17LocatableServiceTI14SignalsServiceE10GetServiceEv
00000000002e219c	ldr	x8, [x0]
00000000002e21a0	ldr	x8, [x8, #0x48]
00000000002e21a4	blr	x8
00000000002e21a8	adrp	x1, 841 ; 0x62b000
00000000002e21ac	add	x1, x1, #0xcc4 ; literal pool for: "You do not have a license for the application"
00000000002e21b0	add	x0, sp, #0x18
00000000002e21b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e21b8	mov	x8, sp
00000000002e21bc	add	x0, sp, #0x30
00000000002e21c0	bl	__ZN12_GLOBAL__N_123GetResponseErrorMessageERKN11HTTPService8ResponseE
00000000002e21c4	ldr	x8, [x19]
00000000002e21c8	ldr	x8, [x8, #0x78]
00000000002e21cc	add	x1, sp, #0x18
00000000002e21d0	mov	x2, sp
00000000002e21d4	mov	x0, x19
00000000002e21d8	blr	x8
00000000002e21dc	ldrsb	w8, [sp, #0x17]
00000000002e21e0	tbz	w8, #0x1f, 0x2e21ec
00000000002e21e4	ldr	x0, [sp]
00000000002e21e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e21ec	ldrsb	w8, [sp, #0x2f]
00000000002e21f0	tbz	w8, #0x1f, 0x2e2278
00000000002e21f4	ldr	x0, [sp, #0x18]
00000000002e21f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e21fc	b	0x2e2278
00000000002e2200	cmp	w8, #0xc8
00000000002e2204	b.ne	0x2e221c
00000000002e2208	mov	w8, #0x1
00000000002e220c	strb	w8, [x19, #0x8]
00000000002e2210	mov	x0, x19
00000000002e2214	bl	__ZN20SignalsLicenseSystem23FetchLicenseDescriptionEv
00000000002e2218	b	0x2e2278
00000000002e221c	mov	w8, #0x1
00000000002e2220	strb	w8, [x19, #0x9]
00000000002e2224	bl	__ZN12_GLOBAL__N_119CheckOfflineLicenseEv
00000000002e2228	strb	w0, [x19, #0x8]
00000000002e222c	cbz	w0, 0x2e2268
00000000002e2230	adrp	x1, 841 ; 0x62b000
00000000002e2234	add	x1, x1, #0xc8a ; literal pool for: "License could not be verified, continuing in offline mode"
00000000002e2238	add	x0, sp, #0x18
00000000002e223c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e2240	mov	x8, sp
00000000002e2244	add	x0, sp, #0x30
00000000002e2248	bl	__ZN12_GLOBAL__N_123GetResponseErrorMessageERKN11HTTPService8ResponseE
00000000002e224c	ldr	x8, [x19]
00000000002e2250	ldr	x8, [x8, #0x78]
00000000002e2254	add	x1, sp, #0x18
00000000002e2258	mov	x2, sp
00000000002e225c	mov	x0, x19
00000000002e2260	blr	x8
00000000002e2264	b	0x2e21dc
00000000002e2268	bl	__ZN17LocatableServiceTI14SignalsServiceE10GetServiceEv
00000000002e226c	ldr	x8, [x0]
00000000002e2270	ldr	x8, [x8, #0x48]
00000000002e2274	blr	x8
00000000002e2278	ldrsb	w8, [sp, #0x7f]
00000000002e227c	tbz	w8, #0x1f, 0x2e2288
00000000002e2280	ldr	x0, [sp, #0x68]
00000000002e2284	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2288	ldrsb	w8, [sp, #0x67]
00000000002e228c	tbz	w8, #0x1f, 0x2e2298
00000000002e2290	ldr	x0, [sp, #0x50]
00000000002e2294	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2298	add	x8, sp, #0x30
00000000002e229c	add	x0, x8, #0x8
00000000002e22a0	ldr	x1, [sp, #0x40]
00000000002e22a4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002e22a8	add	x8, sp, #0x80
00000000002e22ac	add	x0, x8, #0x48
00000000002e22b0	ldr	x1, [sp, #0xd0]
00000000002e22b4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002e22b8	ldrsb	w8, [sp, #0xc7]
00000000002e22bc	tbz	w8, #0x1f, 0x2e22c8
00000000002e22c0	ldr	x0, [sp, #0xb0]
00000000002e22c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e22c8	ldrsb	w8, [sp, #0xaf]
00000000002e22cc	tbz	w8, #0x1f, 0x2e22d8
00000000002e22d0	ldr	x0, [sp, #0x98]
00000000002e22d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e22d8	ldrsb	w8, [sp, #0x97]
00000000002e22dc	tbz	w8, #0x1f, 0x2e22e8
00000000002e22e0	ldr	x0, [sp, #0x80]
00000000002e22e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e22e8	mov	x0, x19
00000000002e22ec	bl	__ZN20SignalsLicenseSystem25ApplyOfflineLicenseChangeEv
00000000002e22f0	ldp	x29, x30, [sp, #0x100]
00000000002e22f4	ldp	x20, x19, [sp, #0xf0]
00000000002e22f8	ldp	x22, x21, [sp, #0xe0]
00000000002e22fc	add	sp, sp, #0x110
00000000002e2300	ret
00000000002e2304	b	0x2e2310
00000000002e2308	b	0x2e232c
00000000002e230c	b	0x2e2358
00000000002e2310	mov	x20, x1
00000000002e2314	mov	x21, x0
00000000002e2318	ldrsb	w8, [sp, #0x17]
00000000002e231c	tbz	w8, #0x1f, 0x2e2334
00000000002e2320	ldr	x0, [sp]
00000000002e2324	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2328	b	0x2e2334
00000000002e232c	mov	x20, x1
00000000002e2330	mov	x21, x0
00000000002e2334	ldrsb	w8, [sp, #0x2f]
00000000002e2338	tbz	w8, #0x1f, 0x2e2360
00000000002e233c	ldr	x0, [sp, #0x18]
00000000002e2340	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2344	b	0x2e2360
00000000002e2348	b	0x2e2358
00000000002e234c	mov	x20, x1
00000000002e2350	mov	x21, x0
00000000002e2354	b	0x2e237c
00000000002e2358	mov	x20, x1
00000000002e235c	mov	x21, x0
00000000002e2360	add	x0, sp, #0x30
00000000002e2364	bl	__ZN11HTTPService8ResponseD1Ev
00000000002e2368	b	0x2e2374
00000000002e236c	mov	x20, x1
00000000002e2370	mov	x21, x0
00000000002e2374	add	x0, sp, #0x80
00000000002e2378	bl	__ZN11HTTPService7RequestD1Ev
00000000002e237c	mov	x0, x21
00000000002e2380	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000002e2384	mov	w8, #0x1
00000000002e2388	strb	w8, [x19, #0x9]
00000000002e238c	cmp	w20, #0x2
00000000002e2390	b.ne	0x2e23ec
00000000002e2394	mov	x21, x0
00000000002e2398	bl	__ZN12_GLOBAL__N_119CheckOfflineLicenseEv
00000000002e239c	strb	w0, [x19, #0x8]
00000000002e23a0	cbz	w0, 0x2e2434
00000000002e23a4	adrp	x1, 841 ; 0x62b000
00000000002e23a8	add	x1, x1, #0xcf2 ; literal pool for: "Could not connect to the server, continuing in offline mode"
00000000002e23ac	add	x0, sp, #0x80
00000000002e23b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e23b4	ldr	x8, [x21]
00000000002e23b8	ldr	x8, [x8, #0x10]
00000000002e23bc	mov	x0, x21
00000000002e23c0	blr	x8
00000000002e23c4	mov	x1, x0
00000000002e23c8	add	x0, sp, #0x30
00000000002e23cc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e23d0	ldr	x8, [x19]
00000000002e23d4	ldr	x8, [x8, #0x78]
00000000002e23d8	add	x1, sp, #0x80
00000000002e23dc	add	x2, sp, #0x30
00000000002e23e0	mov	x0, x19
00000000002e23e4	blr	x8
00000000002e23e8	b	0x2e24d4
00000000002e23ec	bl	__ZN12_GLOBAL__N_119CheckOfflineLicenseEv
00000000002e23f0	strb	w0, [x19, #0x8]
00000000002e23f4	cbz	w0, 0x2e248c
00000000002e23f8	adrp	x1, 841 ; 0x62b000
00000000002e23fc	add	x1, x1, #0xcf2 ; literal pool for: "Could not connect to the server, continuing in offline mode"
00000000002e2400	add	x0, sp, #0x80
00000000002e2404	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e2408	adrp	x1, 818 ; 0x614000
00000000002e240c	add	x1, x1, #0xcff ; literal pool for: ""
00000000002e2410	add	x0, sp, #0x30
00000000002e2414	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e2418	ldr	x8, [x19]
00000000002e241c	ldr	x8, [x8, #0x78]
00000000002e2420	add	x1, sp, #0x80
00000000002e2424	add	x2, sp, #0x30
00000000002e2428	mov	x0, x19
00000000002e242c	blr	x8
00000000002e2430	b	0x2e24d4
00000000002e2434	bl	__ZN17LocatableServiceTI14SignalsServiceE10GetServiceEv
00000000002e2438	ldr	x8, [x0]
00000000002e243c	ldr	x8, [x8, #0x48]
00000000002e2440	blr	x8
00000000002e2444	adrp	x1, 841 ; 0x62b000
00000000002e2448	add	x1, x1, #0xd2e ; literal pool for: "Could not connect to the server"
00000000002e244c	add	x0, sp, #0x80
00000000002e2450	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e2454	ldr	x8, [x21]
00000000002e2458	ldr	x8, [x8, #0x10]
00000000002e245c	mov	x0, x21
00000000002e2460	blr	x8
00000000002e2464	mov	x1, x0
00000000002e2468	add	x0, sp, #0x30
00000000002e246c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e2470	ldr	x8, [x19]
00000000002e2474	ldr	x8, [x8, #0x78]
00000000002e2478	add	x1, sp, #0x80
00000000002e247c	add	x2, sp, #0x30
00000000002e2480	mov	x0, x19
00000000002e2484	blr	x8
00000000002e2488	b	0x2e24d4
00000000002e248c	bl	__ZN17LocatableServiceTI14SignalsServiceE10GetServiceEv
00000000002e2490	ldr	x8, [x0]
00000000002e2494	ldr	x8, [x8, #0x48]
00000000002e2498	blr	x8
00000000002e249c	adrp	x1, 841 ; 0x62b000
00000000002e24a0	add	x1, x1, #0xd2e ; literal pool for: "Could not connect to the server"
00000000002e24a4	add	x0, sp, #0x80
00000000002e24a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e24ac	adrp	x1, 818 ; 0x614000
00000000002e24b0	add	x1, x1, #0xcff ; literal pool for: ""
00000000002e24b4	add	x0, sp, #0x30
00000000002e24b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e24bc	ldr	x8, [x19]
00000000002e24c0	ldr	x8, [x8, #0x78]
00000000002e24c4	add	x1, sp, #0x80
00000000002e24c8	add	x2, sp, #0x30
00000000002e24cc	mov	x0, x19
00000000002e24d0	blr	x8
00000000002e24d4	ldrsb	w8, [sp, #0x47]
00000000002e24d8	tbz	w8, #0x1f, 0x2e24e4
00000000002e24dc	ldr	x0, [sp, #0x30]
00000000002e24e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e24e4	ldrsb	w8, [sp, #0x97]
00000000002e24e8	tbz	w8, #0x1f, 0x2e24f4
00000000002e24ec	ldr	x0, [sp, #0x80]
00000000002e24f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e24f4	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000002e24f8	b	0x2e22e8
00000000002e24fc	b	0x2e2514
00000000002e2500	b	0x2e252c
00000000002e2504	b	0x2e257c
; ... (truncated 37 instructions)
```

### `SignalsLicenseSystem::CheckLicenseAsync()`

- **符号原名**：`__ZN20SignalsLicenseSystem17CheckLicenseAsyncEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：280 行

```asm
00000000002e261c	sub	sp, sp, #0x1e0
00000000002e2620	stp	x26, x25, [sp, #0x190]
00000000002e2624	stp	x24, x23, [sp, #0x1a0]
00000000002e2628	stp	x22, x21, [sp, #0x1b0]
00000000002e262c	stp	x20, x19, [sp, #0x1c0]
00000000002e2630	stp	x29, x30, [sp, #0x1d0]
00000000002e2634	add	x29, sp, #0x1d0
00000000002e2638	mov	x19, x8
00000000002e263c	add	x8, sp, #0x60
00000000002e2640	bl	__ZN12_GLOBAL__N_118MakeLicenseRequestEv
00000000002e2644	mov	x22, sp
00000000002e2648	mov	x0, sp
00000000002e264c	add	x1, sp, #0x60
00000000002e2650	bl	__ZN11HTTPService7RequestC2ERKS0_
00000000002e2654	add	x23, sp, #0xc0
00000000002e2658	ldr	q0, [sp]
00000000002e265c	str	q0, [sp, #0xc0]
00000000002e2660	ldr	x8, [sp, #0x10]
00000000002e2664	stp	xzr, xzr, [sp]
00000000002e2668	add	x9, x23, #0x18
00000000002e266c	ldur	q0, [sp, #0x18]
00000000002e2670	stur	q0, [x23, #0x18]
00000000002e2674	ldr	x10, [sp, #0x28]
00000000002e2678	str	x8, [sp, #0xd0]
00000000002e267c	str	x10, [sp, #0xe8]
00000000002e2680	stp	xzr, xzr, [sp, #0x10]
00000000002e2684	stp	xzr, xzr, [sp, #0x20]
00000000002e2688	add	x10, x23, #0x30
00000000002e268c	ldr	q0, [sp, #0x30]
00000000002e2690	str	q0, [sp, #0xf0]
00000000002e2694	stp	xzr, xzr, [sp, #0x30]
00000000002e2698	ldp	x8, x11, [sp, #0x40]
00000000002e269c	str	xzr, [sp, #0x40]
00000000002e26a0	stp	x8, x11, [sp, #0x100]
00000000002e26a4	add	x8, x23, #0x50
00000000002e26a8	ldp	x11, x12, [sp, #0x50]
00000000002e26ac	stp	x11, x12, [sp, #0x110]
00000000002e26b0	cbz	x12, 0x2e26d0
00000000002e26b4	add	x12, x22, #0x50
00000000002e26b8	str	x8, [x11, #0x10]
00000000002e26bc	str	x12, [sp, #0x48]
00000000002e26c0	stp	xzr, xzr, [x12]
00000000002e26c4	ldp	x13, x11, [sp, #0x108]
00000000002e26c8	ldr	x12, [sp, #0x118]
00000000002e26cc	b	0x2e26d8
00000000002e26d0	str	x8, [sp, #0x108]
00000000002e26d4	mov	x13, x8
00000000002e26d8	ldr	q0, [sp, #0xc0]
00000000002e26dc	stur	q0, [x29, #-0xb0]
00000000002e26e0	ldr	x14, [sp, #0xd0]
00000000002e26e4	stp	xzr, xzr, [sp, #0xc8]
00000000002e26e8	str	xzr, [sp, #0xc0]
00000000002e26ec	sub	x24, x29, #0xb0
00000000002e26f0	ldr	q0, [x9]
00000000002e26f4	stur	q0, [x23, #0x78]
00000000002e26f8	ldr	x15, [x9, #0x10]
00000000002e26fc	stur	x14, [x29, #-0xa0]
00000000002e2700	stur	x15, [x29, #-0x88]
00000000002e2704	stp	xzr, xzr, [x9]
00000000002e2708	str	xzr, [x9, #0x10]
00000000002e270c	ldr	x9, [x10, #0x10]
00000000002e2710	ldr	q0, [x10]
00000000002e2714	stur	q0, [x29, #-0x80]
00000000002e2718	stp	xzr, xzr, [x10, #0x8]
00000000002e271c	str	xzr, [x10]
00000000002e2720	stp	x9, x13, [x29, #-0x70]
00000000002e2724	add	x21, x24, #0x50
00000000002e2728	stp	x11, x12, [x29, #-0x60]
00000000002e272c	cbz	x12, 0x2e2740
00000000002e2730	str	x21, [x11, #0x10]
00000000002e2734	str	x8, [sp, #0x108]
00000000002e2738	stp	xzr, xzr, [x8]
00000000002e273c	b	0x2e2744
00000000002e2740	stur	x21, [x29, #-0x68]
00000000002e2744	mov	w0, #0xf0
00000000002e2748	bl	0x5759bc ; symbol stub for: __Znwm
00000000002e274c	mov	x20, x0
00000000002e2750	add	x8, x24, #0x18
00000000002e2754	add	x9, x24, #0x30
00000000002e2758	mov	w10, #0xaba7
00000000002e275c	movk	w10, #0x32aa, lsl #16
00000000002e2760	stp	xzr, x10, [x0, #0x10]
00000000002e2764	mov	w10, #0xb1bb
00000000002e2768	movk	w10, #0x3cb0, lsl #16
00000000002e276c	stp	xzr, x10, [x0, #0x50]
00000000002e2770	adrp	x10, 953 ; 0x69b000
00000000002e2774	add	x10, x10, #0xe48
00000000002e2778	str	x10, [x0]
00000000002e277c	ldur	x10, [x29, #-0xa0]
00000000002e2780	ldur	x11, [x29, #-0x68]
00000000002e2784	str	x10, [x0, #0xa0]
00000000002e2788	ldr	x10, [x8, #0x10]
00000000002e278c	str	x10, [x0, #0xb8]
00000000002e2790	mov	x25, x0
00000000002e2794	str	xzr, [x25, #0x8]!
00000000002e2798	movi.2d	v0, #0000000000000000
00000000002e279c	stp	q0, q0, [x0, #0x20]
00000000002e27a0	str	q0, [x0, #0x40]
00000000002e27a4	stp	q0, q0, [x0, #0x60]
00000000002e27a8	stur	q0, [x0, #0x7c]
00000000002e27ac	ldur	q0, [x29, #-0xb0]
00000000002e27b0	str	q0, [x0, #0x90]
00000000002e27b4	stp	xzr, xzr, [x29, #-0xa8]
00000000002e27b8	stur	xzr, [x29, #-0xb0]
00000000002e27bc	ldr	q0, [x8]
00000000002e27c0	stur	q0, [x0, #0xa8]
00000000002e27c4	stp	xzr, xzr, [x8, #0x8]
00000000002e27c8	str	xzr, [x8]
00000000002e27cc	ldr	x8, [x9, #0x10]
00000000002e27d0	ldr	q0, [x9]
00000000002e27d4	str	q0, [x0, #0xc0]
00000000002e27d8	stp	xzr, xzr, [x9, #0x8]
00000000002e27dc	str	xzr, [x9]
00000000002e27e0	stp	x8, x11, [x0, #0xd0]
00000000002e27e4	mov	x8, x0
00000000002e27e8	ldp	x9, x10, [x29, #-0x60]
00000000002e27ec	stp	x9, x10, [x8, #0xe0]!
00000000002e27f0	cbz	x10, 0x2e2804
00000000002e27f4	str	x8, [x9, #0x10]
00000000002e27f8	stur	x21, [x29, #-0x68]
00000000002e27fc	stp	xzr, xzr, [x21]
00000000002e2800	b	0x2e2808
00000000002e2804	str	x8, [x20, #0xd8]
00000000002e2808	mov	w0, #0x8
00000000002e280c	bl	0x5759bc ; symbol stub for: __Znwm
00000000002e2810	mov	x21, x0
00000000002e2814	bl	0x575728 ; symbol stub for: __ZNSt3__115__thread_structC1Ev
00000000002e2818	mov	w0, #0x20
00000000002e281c	bl	0x5759bc ; symbol stub for: __Znwm
00000000002e2820	mov	x3, x0
00000000002e2824	str	x21, [x0]
00000000002e2828	adrp	x8, 682 ; 0x58c000
00000000002e282c	ldr	q0, [x8, #0x9b0]
00000000002e2830	stur	q0, [x0, #0x8]
00000000002e2834	str	x20, [x0, #0x18]
00000000002e2838	stur	x0, [x29, #-0x48]
00000000002e283c	adrp	x2, 6 ; 0x2e8000
00000000002e2840	add	x2, x2, #0xc14
00000000002e2844	sub	x0, x29, #0x50
00000000002e2848	mov	x1, #0x0
00000000002e284c	bl	0x5760e8 ; symbol stub for: _pthread_create
00000000002e2850	cbnz	w0, 0x2e29b4
00000000002e2854	stur	xzr, [x29, #-0x48]
00000000002e2858	sub	x0, x29, #0x48
00000000002e285c	bl	__ZNSt3__110unique_ptrINS_5tupleIJNS0_INS_15__thread_structENS_14default_deleteIS2_EEEEMNS_19__async_assoc_stateIvNS_12__async_funcIZN20SignalsLicenseSystem17CheckLicenseAsyncEvE3$_0JEEEEEFvvEPSB_EEENS3_ISF_EEED1B8ue170006Ev
00000000002e2860	sub	x0, x29, #0x50
00000000002e2864	bl	0x57589c ; symbol stub for: __ZNSt3__16thread6detachEv
00000000002e2868	sub	x0, x29, #0x50
00000000002e286c	bl	0x5758a8 ; symbol stub for: __ZNSt3__16threadD1Ev
00000000002e2870	mov	x0, x19
00000000002e2874	mov	x1, x20
00000000002e2878	bl	0x575848 ; symbol stub for: __ZNSt3__16futureIvEC1EPNS_17__assoc_sub_stateE
00000000002e287c	add	x19, x24, #0x48
00000000002e2880	mov	x8, #-0x1
00000000002e2884	ldaddal	x8, x8, [x25]
00000000002e2888	cbnz	x8, 0x2e289c
00000000002e288c	ldr	x8, [x20]
00000000002e2890	ldr	x8, [x8, #0x10]
00000000002e2894	mov	x0, x20
00000000002e2898	blr	x8
00000000002e289c	ldur	x1, [x29, #-0x60]
00000000002e28a0	mov	x0, x19
00000000002e28a4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002e28a8	ldursb	w8, [x29, #-0x69]
00000000002e28ac	tbz	w8, #0x1f, 0x2e28b8
00000000002e28b0	ldur	x0, [x29, #-0x80]
00000000002e28b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e28b8	add	x19, x23, #0x48
00000000002e28bc	ldursb	w8, [x29, #-0x81]
00000000002e28c0	tbz	w8, #0x1f, 0x2e28cc
00000000002e28c4	ldur	x0, [x29, #-0x98]
00000000002e28c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e28cc	ldursb	w8, [x29, #-0x99]
00000000002e28d0	tbz	w8, #0x1f, 0x2e28dc
00000000002e28d4	ldur	x0, [x29, #-0xb0]
00000000002e28d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e28dc	ldr	x1, [sp, #0x110]
00000000002e28e0	mov	x0, x19
00000000002e28e4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002e28e8	ldrsb	w8, [sp, #0x107]
00000000002e28ec	tbz	w8, #0x1f, 0x2e28f8
00000000002e28f0	ldr	x0, [sp, #0xf0]
00000000002e28f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e28f8	add	x19, x22, #0x48
00000000002e28fc	ldrsb	w8, [sp, #0xef]
00000000002e2900	tbz	w8, #0x1f, 0x2e290c
00000000002e2904	ldr	x0, [sp, #0xd8]
00000000002e2908	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e290c	ldrsb	w8, [sp, #0xd7]
00000000002e2910	tbz	w8, #0x1f, 0x2e291c
00000000002e2914	ldr	x0, [sp, #0xc0]
00000000002e2918	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e291c	ldr	x1, [sp, #0x50]
00000000002e2920	mov	x0, x19
00000000002e2924	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002e2928	ldrsb	w8, [sp, #0x47]
00000000002e292c	tbz	w8, #0x1f, 0x2e2938
00000000002e2930	ldr	x0, [sp, #0x30]
00000000002e2934	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2938	ldrsb	w8, [sp, #0x2f]
00000000002e293c	tbz	w8, #0x1f, 0x2e2948
00000000002e2940	ldr	x0, [sp, #0x18]
00000000002e2944	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2948	ldrsb	w8, [sp, #0x17]
00000000002e294c	tbz	w8, #0x1f, 0x2e2958
00000000002e2950	ldr	x0, [sp]
00000000002e2954	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2958	add	x8, sp, #0x60
00000000002e295c	add	x0, x8, #0x48
00000000002e2960	ldr	x1, [sp, #0xb0]
00000000002e2964	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002e2968	ldrsb	w8, [sp, #0xa7]
00000000002e296c	tbz	w8, #0x1f, 0x2e2978
00000000002e2970	ldr	x0, [sp, #0x90]
00000000002e2974	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2978	ldrsb	w8, [sp, #0x8f]
00000000002e297c	tbz	w8, #0x1f, 0x2e2988
00000000002e2980	ldr	x0, [sp, #0x78]
00000000002e2984	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2988	ldrsb	w8, [sp, #0x77]
00000000002e298c	tbz	w8, #0x1f, 0x2e2998
00000000002e2990	ldr	x0, [sp, #0x60]
00000000002e2994	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2998	ldp	x29, x30, [sp, #0x1d0]
00000000002e299c	ldp	x20, x19, [sp, #0x1c0]
00000000002e29a0	ldp	x22, x21, [sp, #0x1b0]
00000000002e29a4	ldp	x24, x23, [sp, #0x1a0]
00000000002e29a8	ldp	x26, x25, [sp, #0x190]
00000000002e29ac	add	sp, sp, #0x1e0
00000000002e29b0	ret
00000000002e29b4	adrp	x1, 824 ; 0x61a000
00000000002e29b8	add	x1, x1, #0x9f9 ; literal pool for: "thread constructor failed"
00000000002e29bc	bl	0x5757c4 ; symbol stub for: __ZNSt3__120__throw_system_errorEiPKc
00000000002e29c0	b	0x2e2a54
00000000002e29c4	b	0x2e29f8
00000000002e29c8	mov	x19, x0
00000000002e29cc	sub	x0, x29, #0x50
00000000002e29d0	bl	0x5758a8 ; symbol stub for: __ZNSt3__16threadD1Ev
00000000002e29d4	b	0x2e2a1c
00000000002e29d8	mov	x19, x0
00000000002e29dc	mov	x0, x21
00000000002e29e0	bl	0x575734 ; symbol stub for: __ZNSt3__115__thread_structD1Ev
00000000002e29e4	b	0x2e29f0
00000000002e29e8	mov	x19, x0
00000000002e29ec	mov	x0, x21
00000000002e29f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e29f4	b	0x2e2a1c
00000000002e29f8	mov	x19, x0
00000000002e29fc	b	0x2e2a1c
00000000002e2a00	mov	x19, x0
; ... (truncated 30 instructions)
```

### `SignalsLicenseSystem::GetProductExpiry() const`

- **符号原名**：`__ZNK20SignalsLicenseSystem16GetProductExpiryEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：77 行

```asm
00000000002e2b8c	sub	sp, sp, #0x160
00000000002e2b90	stp	x22, x21, [sp, #0x130]
00000000002e2b94	stp	x20, x19, [sp, #0x140]
00000000002e2b98	stp	x29, x30, [sp, #0x150]
00000000002e2b9c	add	x29, sp, #0x150
00000000002e2ba0	mov	x20, x8
00000000002e2ba4	ldr	x8, [x0, #0x28]
00000000002e2ba8	cbz	x8, 0x2e2c70
00000000002e2bac	mov	x21, x0
00000000002e2bb0	add	x19, sp, #0x18
00000000002e2bb4	add	x0, sp, #0x18
00000000002e2bb8	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000002e2bbc	ldr	x0, [x21, #0x28]
00000000002e2bc0	add	x1, sp, #0x18
00000000002e2bc4	bl	__ZN12_GLOBAL__N_122WriteTimePointToStreamENSt3__16chrono10time_pointINS1_12system_clockENS1_8durationIxNS0_5ratioILl1ELl1000000EEEEEEERNS0_18basic_stringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002e2bc8	add	x19, x19, #0x18
00000000002e2bcc	mov	x8, sp
00000000002e2bd0	mov	x0, x19
00000000002e2bd4	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000002e2bd8	ldr	x8, [x21]
00000000002e2bdc	ldr	x9, [x8, #0x80]
00000000002e2be0	mov	x1, sp
00000000002e2be4	mov	x8, x20
00000000002e2be8	mov	x0, x21
00000000002e2bec	blr	x9
00000000002e2bf0	ldrsb	w8, [sp, #0x17]
00000000002e2bf4	tbz	w8, #0x1f, 0x2e2c00
00000000002e2bf8	ldr	x0, [sp]
00000000002e2bfc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2c00	adrp	x20, 920 ; 0x67a000
00000000002e2c04	ldr	x20, [x20, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002e2c08	ldr	x8, [x20]
00000000002e2c0c	str	x8, [sp, #0x18]
00000000002e2c10	ldur	x8, [x8, #-0x18]
00000000002e2c14	add	x21, sp, #0x18
00000000002e2c18	ldp	x9, x10, [x20, #0x40]
00000000002e2c1c	str	x9, [x21, x8]
00000000002e2c20	adrp	x8, 920 ; 0x67a000
00000000002e2c24	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002e2c28	add	x8, x8, #0x10
00000000002e2c2c	stp	x10, x8, [sp, #0x28]
00000000002e2c30	ldrsb	w8, [sp, #0x87]
00000000002e2c34	tbz	w8, #0x1f, 0x2e2c40
00000000002e2c38	ldr	x0, [sp, #0x70]
00000000002e2c3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2c40	mov	x0, x19
00000000002e2c44	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000002e2c48	add	x1, x20, #0x8
00000000002e2c4c	add	x0, sp, #0x18
00000000002e2c50	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
00000000002e2c54	add	x0, x21, #0x80
00000000002e2c58	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000002e2c5c	ldp	x29, x30, [sp, #0x150]
00000000002e2c60	ldp	x20, x19, [sp, #0x140]
00000000002e2c64	ldp	x22, x21, [sp, #0x130]
00000000002e2c68	add	sp, sp, #0x160
00000000002e2c6c	ret
00000000002e2c70	adrp	x1, 818 ; 0x614000
00000000002e2c74	add	x1, x1, #0xcff ; literal pool for: ""
00000000002e2c78	mov	x0, x20
00000000002e2c7c	ldp	x29, x30, [sp, #0x150]
00000000002e2c80	ldp	x20, x19, [sp, #0x140]
00000000002e2c84	ldp	x22, x21, [sp, #0x130]
00000000002e2c88	add	sp, sp, #0x160
00000000002e2c8c	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e2c90	mov	x19, x0
00000000002e2c94	ldrsb	w8, [sp, #0x17]
00000000002e2c98	tbz	w8, #0x1f, 0x2e2cb0
00000000002e2c9c	ldr	x0, [sp]
00000000002e2ca0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2ca4	b	0x2e2cb0
00000000002e2ca8	b	0x2e2cac
00000000002e2cac	mov	x19, x0
00000000002e2cb0	add	x0, sp, #0x18
00000000002e2cb4	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000002e2cb8	mov	x0, x19
00000000002e2cbc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SignalsLicenseSystem::CheckLicense()`

- **符号原名**：`__ZN20SignalsLicenseSystem12CheckLicenseEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
00000000002e1f70	sub	sp, sp, #0x50
00000000002e1f74	stp	x22, x21, [sp, #0x20]
00000000002e1f78	stp	x20, x19, [sp, #0x30]
00000000002e1f7c	stp	x29, x30, [sp, #0x40]
00000000002e1f80	add	x29, sp, #0x40
00000000002e1f84	mov	x19, x0
00000000002e1f88	ldr	x8, [x0]
00000000002e1f8c	ldr	x8, [x8, #0x28]
00000000002e1f90	blr	x8
00000000002e1f94	mov	x20, x0
00000000002e1f98	bl	__ZN17LocatableServiceTI14SignalsServiceE10GetServiceEv
00000000002e1f9c	ldr	x8, [x0]
00000000002e1fa0	ldr	x9, [x8, #0x38]
00000000002e1fa4	add	x8, sp, #0x8
00000000002e1fa8	blr	x9
00000000002e1fac	ldrsb	w8, [sp, #0x1f]
00000000002e1fb0	tbnz	w8, #0x1f, 0x2e1fbc
00000000002e1fb4	cbnz	w8, 0x2e1fc4
00000000002e1fb8	b	0x2e2000
00000000002e1fbc	ldr	x8, [sp, #0x10]
00000000002e1fc0	cbz	x8, 0x2e1ff8
00000000002e1fc4	bl	__ZN17LocatableServiceTI14SignalsServiceE10GetServiceEv
00000000002e1fc8	ldr	x8, [x0]
00000000002e1fcc	ldr	x8, [x8, #0x18]
00000000002e1fd0	blr	x8
00000000002e1fd4	mov	x21, x0
00000000002e1fd8	ldrsb	w8, [sp, #0x1f]
00000000002e1fdc	tbnz	w8, #0x1f, 0x2e1fe8
00000000002e1fe0	tbz	w21, #0x0, 0x2e2000
00000000002e1fe4	b	0x2e2024
00000000002e1fe8	ldr	x0, [sp, #0x8]
00000000002e1fec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e1ff0	tbz	w21, #0x0, 0x2e2000
00000000002e1ff4	b	0x2e2024
00000000002e1ff8	ldr	x0, [sp, #0x8]
00000000002e1ffc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2000	ldr	x8, [x19]
00000000002e2004	ldr	x8, [x8, #0x70]
00000000002e2008	mov	x0, x19
00000000002e200c	blr	x8
00000000002e2010	bl	__ZN17LocatableServiceTI14SignalsServiceE10GetServiceEv
00000000002e2014	ldr	x8, [x0]
00000000002e2018	ldr	x8, [x8, #0x18]
00000000002e201c	blr	x8
00000000002e2020	tbz	w0, #0x0, 0x2e2040
00000000002e2024	mov	x0, x19
00000000002e2028	bl	__ZN20SignalsLicenseSystem19PerformLicenseCheckEv
00000000002e202c	ldr	x8, [x19]
00000000002e2030	ldr	x8, [x8, #0x28]
00000000002e2034	mov	x0, x19
00000000002e2038	blr	x8
00000000002e203c	cbz	w0, 0x2e1f98
00000000002e2040	ldr	x8, [x19]
00000000002e2044	ldr	x8, [x8, #0x28]
00000000002e2048	mov	x0, x19
00000000002e204c	blr	x8
00000000002e2050	cmp	w20, w0
00000000002e2054	b.eq	0x2e2060
00000000002e2058	bl	__ZN17LocatableServiceTI16LicensingServiceE10GetServiceEv
00000000002e205c	bl	0x574ca8 ; symbol stub for: __ZNK16LicensingService30DispatchLicensingChangedSignalEv
00000000002e2060	ldr	x8, [x19]
00000000002e2064	ldr	x8, [x8, #0x28]
00000000002e2068	mov	x0, x19
00000000002e206c	blr	x8
00000000002e2070	ldp	x29, x30, [sp, #0x40]
00000000002e2074	ldp	x20, x19, [sp, #0x30]
00000000002e2078	ldp	x22, x21, [sp, #0x20]
00000000002e207c	add	sp, sp, #0x50
00000000002e2080	ret
00000000002e2084	mov	x19, x0
00000000002e2088	ldrsb	w8, [sp, #0x1f]
00000000002e208c	tbz	w8, #0x1f, 0x2e2098
00000000002e2090	ldr	x0, [sp, #0x8]
00000000002e2094	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2098	mov	x0, x19
00000000002e209c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SignalsLicenseSystem::CheckLicenseAsync()::$_0::~$_0()`

- **符号原名**：`__ZZN20SignalsLicenseSystem17CheckLicenseAsyncEvEN3$_0D1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000002e2af4	stp	x20, x19, [sp, #-0x20]!
00000000002e2af8	stp	x29, x30, [sp, #0x10]
00000000002e2afc	add	x29, sp, #0x10
00000000002e2b00	mov	x19, x0
00000000002e2b04	add	x0, x0, #0x48
00000000002e2b08	ldr	x1, [x19, #0x50]
00000000002e2b0c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002e2b10	ldrsb	w8, [x19, #0x47]
00000000002e2b14	tbz	w8, #0x1f, 0x2e2b20
00000000002e2b18	ldr	x0, [x19, #0x30]
00000000002e2b1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2b20	ldrsb	w8, [x19, #0x2f]
00000000002e2b24	tbz	w8, #0x1f, 0x2e2b30
00000000002e2b28	ldr	x0, [x19, #0x18]
00000000002e2b2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2b30	ldrsb	w8, [x19, #0x17]
00000000002e2b34	tbz	w8, #0x1f, 0x2e2b40
00000000002e2b38	ldr	x0, [x19]
00000000002e2b3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e2b40	mov	x0, x19
00000000002e2b44	ldp	x29, x30, [sp, #0x10]
00000000002e2b48	ldp	x20, x19, [sp], #0x20
00000000002e2b4c	ret
```

### `SignalsLicenseSystem::GetUserDescription() const`

- **符号原名**：`__ZNK20SignalsLicenseSystem18GetUserDescriptionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000002e2b50	ldrsb	w9, [x0, #0x27]
00000000002e2b54	tbnz	w9, #0x1f, 0x2e2b70
00000000002e2b58	add	x9, x0, #0x10
00000000002e2b5c	ldr	q0, [x9]
00000000002e2b60	str	q0, [x8]
00000000002e2b64	ldr	x9, [x9, #0x10]
00000000002e2b68	str	x9, [x8, #0x10]
00000000002e2b6c	ret
00000000002e2b70	ldp	x1, x2, [x0, #0x10]
00000000002e2b74	mov	x0, x8
00000000002e2b78	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `SignalsLicenseSystem::GetProduct() const`

- **符号原名**：`__ZNK20SignalsLicenseSystem10GetProductEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000002e2d48	stp	x29, x30, [sp, #-0x10]!
00000000002e2d4c	mov	x29, sp
00000000002e2d50	ldr	x8, [x0]
00000000002e2d54	ldr	x8, [x8, #0x28]
00000000002e2d58	blr	x8
00000000002e2d5c	mov	w8, #0x4
00000000002e2d60	cmp	w0, #0x0
00000000002e2d64	csel	w0, w8, wzr, ne
00000000002e2d68	ldp	x29, x30, [sp], #0x10
00000000002e2d6c	ret
```

