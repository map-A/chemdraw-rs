# 类反汇编规范：`SignalsService`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：18

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SignalsService::Initialize()` | 86 | Complex |
| `SignalsService::HasToken() const` | 22 | Medium |
| `SignalsService::GetToken() const` | 11 | Medium |
| `SignalsService::SetToken(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 67 | Complex |
| `SignalsService::GetAuthorizationHeader() const` | 35 | Complex |
| `SignalsService::SetTenantURL(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 76 | Complex |
| `SignalsService::GetTenantURL() const` | 11 | Medium |
| `SignalsService::GetClientID() const` | 4 | Trivial/Inline |
| `SignalsService::GetRedirectURL() const` | 4 | Trivial/Inline |
| `SignalsService::StartSignIn()` | 207 | Complex |
| `SignalsService::SignOut()` | 29 | Medium |
| `SignalsService::DispatchSignedInSignal() const` | 2 | Trivial/Inline |
| `SignalsService::ConnectSignInSignal(boost::signals2::slot<void (), boost::function<void ()>> const&)` | 3 | Trivial/Inline |
| `SignalsService::ConnectSignOutSignal(boost::signals2::slot<void (), boost::function<void ()>> const&)` | 3 | Trivial/Inline |
| `SignalsService::ConnectTenantURLChangedSignal(boost::signals2::slot<void (), boost::function<void ()>> const&)` | 3 | Trivial/Inline |
| `SignalsService::CreateRequest(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 116 | Complex |
| `SignalsService::~SignalsService()` | 31 | Medium |
| `SignalsService::~SignalsService()` | 31 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SignalsService::StartSignIn()`

- **符号原名**：`__ZN14SignalsService11StartSignInEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：207 行

```asm
000000000007fd10	sub	sp, sp, #0x70
000000000007fd14	stp	x20, x19, [sp, #0x50]
000000000007fd18	stp	x29, x30, [sp, #0x60]
000000000007fd1c	add	x29, sp, #0x60
000000000007fd20	mov	x19, x0
000000000007fd24	ldr	x8, [x0]
000000000007fd28	ldr	x9, [x8, #0x38]
000000000007fd2c	add	x8, sp, #0x28
000000000007fd30	blr	x9
000000000007fd34	sub	x0, x29, #0x20
000000000007fd38	add	x1, sp, #0x28
000000000007fd3c	bl	__ZN3URLC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000007fd40	ldrsb	w8, [sp, #0x3f]
000000000007fd44	tbz	w8, #0x1f, 0x7fd50
000000000007fd48	ldr	x0, [sp, #0x28]
000000000007fd4c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007fd50	adrp	x1, 2200 ; 0x917000
000000000007fd54	add	x1, x1, #0x4d9 ; literal pool for: "auth/oauth/authorize"
000000000007fd58	add	x0, sp, #0x28
000000000007fd5c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000007fd60	mov	x8, sp
000000000007fd64	sub	x0, x29, #0x20
000000000007fd68	add	x1, sp, #0x28
000000000007fd6c	bl	__ZNK3URL19URLWithRelativePathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000007fd70	sub	x0, x29, #0x20
000000000007fd74	mov	x1, sp
000000000007fd78	bl	__ZN3URLaSERKS_
000000000007fd7c	mov	x0, sp
000000000007fd80	bl	__ZN7URLBaseD2Ev
000000000007fd84	ldrsb	w8, [sp, #0x3f]
000000000007fd88	tbz	w8, #0x1f, 0x7fd94
000000000007fd8c	ldr	x0, [sp, #0x28]
000000000007fd90	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007fd94	adrp	x1, 2200 ; 0x917000
000000000007fd98	add	x1, x1, #0x4ee ; literal pool for: "client_id"
000000000007fd9c	add	x0, sp, #0x28
000000000007fda0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000007fda4	ldr	x8, [x19]
000000000007fda8	ldr	x9, [x8, #0x50]
000000000007fdac	mov	x8, sp
000000000007fdb0	mov	x0, x19
000000000007fdb4	blr	x9
000000000007fdb8	add	x8, sp, #0x18
000000000007fdbc	sub	x0, x29, #0x20
000000000007fdc0	add	x1, sp, #0x28
000000000007fdc4	mov	x2, sp
000000000007fdc8	bl	__ZNK3URL12URLWithQueryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000007fdcc	sub	x0, x29, #0x20
000000000007fdd0	add	x1, sp, #0x18
000000000007fdd4	bl	__ZN3URLaSERKS_
000000000007fdd8	add	x0, sp, #0x18
000000000007fddc	bl	__ZN7URLBaseD2Ev
000000000007fde0	ldrsb	w8, [sp, #0x17]
000000000007fde4	tbz	w8, #0x1f, 0x7fdf0
000000000007fde8	ldr	x0, [sp]
000000000007fdec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007fdf0	ldrsb	w8, [sp, #0x3f]
000000000007fdf4	tbz	w8, #0x1f, 0x7fe00
000000000007fdf8	ldr	x0, [sp, #0x28]
000000000007fdfc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007fe00	adrp	x1, 2200 ; 0x917000
000000000007fe04	add	x1, x1, #0x4f8 ; literal pool for: "response_type"
000000000007fe08	add	x0, sp, #0x28
000000000007fe0c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000007fe10	adrp	x1, 2200 ; 0x917000
000000000007fe14	add	x1, x1, #0x506 ; literal pool for: "token"
000000000007fe18	mov	x0, sp
000000000007fe1c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000007fe20	add	x8, sp, #0x18
000000000007fe24	sub	x0, x29, #0x20
000000000007fe28	add	x1, sp, #0x28
000000000007fe2c	mov	x2, sp
000000000007fe30	bl	__ZNK3URL12URLWithQueryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000007fe34	sub	x0, x29, #0x20
000000000007fe38	add	x1, sp, #0x18
000000000007fe3c	bl	__ZN3URLaSERKS_
000000000007fe40	add	x0, sp, #0x18
000000000007fe44	bl	__ZN7URLBaseD2Ev
000000000007fe48	ldrsb	w8, [sp, #0x17]
000000000007fe4c	tbz	w8, #0x1f, 0x7fe58
000000000007fe50	ldr	x0, [sp]
000000000007fe54	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007fe58	ldrsb	w8, [sp, #0x3f]
000000000007fe5c	tbz	w8, #0x1f, 0x7fe68
000000000007fe60	ldr	x0, [sp, #0x28]
000000000007fe64	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007fe68	adrp	x1, 2200 ; 0x917000
000000000007fe6c	add	x1, x1, #0x50c ; literal pool for: "scope"
000000000007fe70	add	x0, sp, #0x28
000000000007fe74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000007fe78	adrp	x1, 2200 ; 0x917000
000000000007fe7c	add	x1, x1, #0x512 ; literal pool for: "signals-notebook"
000000000007fe80	mov	x0, sp
000000000007fe84	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000007fe88	add	x8, sp, #0x18
000000000007fe8c	sub	x0, x29, #0x20
000000000007fe90	add	x1, sp, #0x28
000000000007fe94	mov	x2, sp
000000000007fe98	bl	__ZNK3URL12URLWithQueryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000007fe9c	sub	x0, x29, #0x20
000000000007fea0	add	x1, sp, #0x18
000000000007fea4	bl	__ZN3URLaSERKS_
000000000007fea8	add	x0, sp, #0x18
000000000007feac	bl	__ZN7URLBaseD2Ev
000000000007feb0	ldrsb	w8, [sp, #0x17]
000000000007feb4	tbz	w8, #0x1f, 0x7fec0
000000000007feb8	ldr	x0, [sp]
000000000007febc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007fec0	ldrsb	w8, [sp, #0x3f]
000000000007fec4	tbz	w8, #0x1f, 0x7fed0
000000000007fec8	ldr	x0, [sp, #0x28]
000000000007fecc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007fed0	adrp	x1, 2200 ; 0x917000
000000000007fed4	add	x1, x1, #0x523 ; literal pool for: "redirect_uri"
000000000007fed8	add	x0, sp, #0x28
000000000007fedc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000007fee0	ldr	x8, [x19]
000000000007fee4	ldr	x9, [x8, #0x58]
000000000007fee8	mov	x8, sp
000000000007feec	mov	x0, x19
000000000007fef0	blr	x9
000000000007fef4	add	x8, sp, #0x18
000000000007fef8	sub	x0, x29, #0x20
000000000007fefc	add	x1, sp, #0x28
000000000007ff00	mov	x2, sp
000000000007ff04	bl	__ZNK3URL12URLWithQueryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000007ff08	sub	x0, x29, #0x20
000000000007ff0c	add	x1, sp, #0x18
000000000007ff10	bl	__ZN3URLaSERKS_
000000000007ff14	add	x0, sp, #0x18
000000000007ff18	bl	__ZN7URLBaseD2Ev
000000000007ff1c	ldrsb	w8, [sp, #0x17]
000000000007ff20	tbz	w8, #0x1f, 0x7ff2c
000000000007ff24	ldr	x0, [sp]
000000000007ff28	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007ff2c	ldrsb	w8, [sp, #0x3f]
000000000007ff30	tbz	w8, #0x1f, 0x7ff3c
000000000007ff34	ldr	x0, [sp, #0x28]
000000000007ff38	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007ff3c	bl	__ZN17LocatableServiceTI16WorkspaceServiceE10GetServiceEv
000000000007ff40	mov	x19, x0
000000000007ff44	add	x8, sp, #0x28
000000000007ff48	sub	x0, x29, #0x20
000000000007ff4c	bl	__ZNK3URL9GetStringEv
000000000007ff50	ldr	x8, [x19]
000000000007ff54	ldr	x8, [x8, #0x18]
000000000007ff58	add	x1, sp, #0x28
000000000007ff5c	mov	x0, x19
000000000007ff60	blr	x8
000000000007ff64	ldrsb	w8, [sp, #0x3f]
000000000007ff68	tbz	w8, #0x1f, 0x7ff74
000000000007ff6c	ldr	x0, [sp, #0x28]
000000000007ff70	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007ff74	sub	x0, x29, #0x20
000000000007ff78	bl	__ZN7URLBaseD2Ev
000000000007ff7c	ldp	x29, x30, [sp, #0x60]
000000000007ff80	ldp	x20, x19, [sp, #0x50]
000000000007ff84	add	sp, sp, #0x70
000000000007ff88	ret
000000000007ff8c	b	0x80008
000000000007ff90	b	0x80020
000000000007ff94	b	0x80020
000000000007ff98	b	0x7ffc8
000000000007ff9c	b	0x7ffd8
000000000007ffa0	b	0x80008
000000000007ffa4	b	0x80020
000000000007ffa8	b	0x7ffc8
000000000007ffac	b	0x7ffd8
000000000007ffb0	b	0x80008
000000000007ffb4	b	0x80020
000000000007ffb8	b	0x7ffc8
000000000007ffbc	b	0x7ffd8
000000000007ffc0	b	0x80008
000000000007ffc4	b	0x80020
000000000007ffc8	mov	x19, x0
000000000007ffcc	add	x0, sp, #0x18
000000000007ffd0	bl	__ZN7URLBaseD2Ev
000000000007ffd4	b	0x7ffdc
000000000007ffd8	mov	x19, x0
000000000007ffdc	ldrsb	w8, [sp, #0x17]
000000000007ffe0	tbz	w8, #0x1f, 0x8000c
000000000007ffe4	ldr	x0, [sp]
000000000007ffe8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007ffec	b	0x8000c
000000000007fff0	b	0x80008
000000000007fff4	b	0x80020
000000000007fff8	mov	x19, x0
000000000007fffc	mov	x0, sp
0000000000080000	bl	__ZN7URLBaseD2Ev
0000000000080004	b	0x8000c
0000000000080008	mov	x19, x0
000000000008000c	ldrsb	w8, [sp, #0x3f]
0000000000080010	tbz	w8, #0x1f, 0x80024
0000000000080014	ldr	x0, [sp, #0x28]
0000000000080018	bl	0x889280 ; symbol stub for: __ZdlPv
000000000008001c	b	0x80024
0000000000080020	mov	x19, x0
0000000000080024	sub	x0, x29, #0x20
0000000000080028	bl	__ZN7URLBaseD2Ev
000000000008002c	mov	x0, x19
0000000000080030	bl	0x888b00 ; symbol stub for: __Unwind_Resume
0000000000080034	mov	x19, x0
0000000000080038	ldrsb	w8, [sp, #0x3f]
000000000008003c	tbz	w8, #0x1f, 0x8002c
0000000000080040	ldr	x0, [sp, #0x28]
0000000000080044	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000080048	b	0x8002c
```

### `SignalsService::CreateRequest(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK14SignalsService13CreateRequestERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：116 行

```asm
0000000000080170	sub	sp, sp, #0x80
0000000000080174	stp	x22, x21, [sp, #0x50]
0000000000080178	stp	x20, x19, [sp, #0x60]
000000000008017c	stp	x29, x30, [sp, #0x70]
0000000000080180	add	x29, sp, #0x70
0000000000080184	mov	x21, x1
0000000000080188	mov	x20, x0
000000000008018c	mov	x19, x8
0000000000080190	mov	x0, x8
0000000000080194	bl	__ZN11HTTPService7RequestC1Ev
0000000000080198	ldr	x8, [x20]
000000000008019c	ldr	x9, [x8, #0x38]
00000000000801a0	mov	x8, sp
00000000000801a4	mov	x0, x20
00000000000801a8	blr	x9
00000000000801ac	add	x0, sp, #0x18
00000000000801b0	mov	x1, sp
00000000000801b4	bl	__ZN3URLC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000801b8	add	x8, sp, #0x28
00000000000801bc	add	x0, sp, #0x18
00000000000801c0	mov	x1, x21
00000000000801c4	bl	__ZNK3URL19URLWithRelativePathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000801c8	add	x8, sp, #0x38
00000000000801cc	add	x0, sp, #0x28
00000000000801d0	bl	__ZNK3URL9GetStringEv
00000000000801d4	ldrsb	w8, [x19, #0x17]
00000000000801d8	tbz	w8, #0x1f, 0x801e4
00000000000801dc	ldr	x0, [x19]
00000000000801e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000801e4	ldur	q0, [sp, #0x38]
00000000000801e8	str	q0, [x19]
00000000000801ec	ldr	x8, [sp, #0x48]
00000000000801f0	str	x8, [x19, #0x10]
00000000000801f4	strb	wzr, [sp, #0x4f]
00000000000801f8	strb	wzr, [sp, #0x38]
00000000000801fc	add	x0, sp, #0x28
0000000000080200	bl	__ZN7URLBaseD2Ev
0000000000080204	add	x0, sp, #0x18
0000000000080208	bl	__ZN7URLBaseD2Ev
000000000008020c	ldrsb	w8, [sp, #0x17]
0000000000080210	tbz	w8, #0x1f, 0x8021c
0000000000080214	ldr	x0, [sp]
0000000000080218	bl	0x889280 ; symbol stub for: __ZdlPv
000000000008021c	ldr	x8, [x20]
0000000000080220	ldr	x9, [x8, #0x28]
0000000000080224	add	x8, sp, #0x38
0000000000080228	mov	x0, x20
000000000008022c	blr	x9
0000000000080230	adrp	x1, 2199 ; 0x917000
0000000000080234	add	x1, x1, #0x530 ; literal pool for: "Authorization"
0000000000080238	mov	x20, sp
000000000008023c	mov	x0, sp
0000000000080240	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000080244	add	x0, x19, #0x48
0000000000080248	str	x20, [sp, #0x28]
000000000008024c	adrp	x2, 2340 ; 0x9a4000
0000000000080250	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000080254	mov	x1, sp
0000000000080258	add	x3, sp, #0x28
000000000008025c	add	x4, sp, #0x18
0000000000080260	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000080264	add	x19, x0, #0x38
0000000000080268	ldrsb	w8, [x0, #0x4f]
000000000008026c	tbz	w8, #0x1f, 0x80278
0000000000080270	ldr	x0, [x19]
0000000000080274	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000080278	ldur	q0, [sp, #0x38]
000000000008027c	str	q0, [x19]
0000000000080280	ldr	x8, [sp, #0x48]
0000000000080284	str	x8, [x19, #0x10]
0000000000080288	strb	wzr, [sp, #0x4f]
000000000008028c	strb	wzr, [sp, #0x38]
0000000000080290	ldrsb	w8, [sp, #0x17]
0000000000080294	tbz	w8, #0x1f, 0x802b0
0000000000080298	ldr	x0, [sp]
000000000008029c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000802a0	ldrsb	w8, [sp, #0x4f]
00000000000802a4	tbz	w8, #0x1f, 0x802b0
00000000000802a8	ldr	x0, [sp, #0x38]
00000000000802ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000802b0	ldp	x29, x30, [sp, #0x70]
00000000000802b4	ldp	x20, x19, [sp, #0x60]
00000000000802b8	ldp	x22, x21, [sp, #0x50]
00000000000802bc	add	sp, sp, #0x80
00000000000802c0	ret
00000000000802c4	mov	x20, x0
00000000000802c8	ldrsb	w8, [sp, #0x17]
00000000000802cc	tbz	w8, #0x1f, 0x802e0
00000000000802d0	ldr	x0, [sp]
00000000000802d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000802d8	b	0x802e0
00000000000802dc	mov	x20, x0
00000000000802e0	ldrsb	w8, [sp, #0x4f]
00000000000802e4	tbz	w8, #0x1f, 0x80330
00000000000802e8	ldr	x0, [sp, #0x38]
00000000000802ec	b	0x80324
00000000000802f0	b	0x8032c
00000000000802f4	mov	x20, x0
00000000000802f8	add	x0, sp, #0x28
00000000000802fc	bl	__ZN7URLBaseD2Ev
0000000000080300	b	0x80308
0000000000080304	mov	x20, x0
0000000000080308	add	x0, sp, #0x18
000000000008030c	bl	__ZN7URLBaseD2Ev
0000000000080310	b	0x80318
0000000000080314	mov	x20, x0
0000000000080318	ldrsb	w8, [sp, #0x17]
000000000008031c	tbz	w8, #0x1f, 0x80330
0000000000080320	ldr	x0, [sp]
0000000000080324	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000080328	b	0x80330
000000000008032c	mov	x20, x0
0000000000080330	mov	x0, x19
0000000000080334	bl	__ZN11HTTPService7RequestD1Ev
0000000000080338	mov	x0, x20
000000000008033c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SignalsService::Initialize()`

- **符号原名**：`__ZN14SignalsService10InitializeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：86 行

```asm
000000000007f79c	sub	sp, sp, #0x70
000000000007f7a0	stp	x20, x19, [sp, #0x50]
000000000007f7a4	stp	x29, x30, [sp, #0x60]
000000000007f7a8	add	x29, sp, #0x60
000000000007f7ac	mov	x19, x0
000000000007f7b0	bl	__ZN17LocatableServiceTI31CoreChemistryPreferencesServiceE10GetServiceEv
000000000007f7b4	mov	x20, x0
000000000007f7b8	adrp	x1, 2200 ; 0x917000
000000000007f7bc	add	x1, x1, #0x45d ; literal pool for: "SignalsService.TenantURL"
000000000007f7c0	add	x0, sp, #0x20
000000000007f7c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000007f7c8	adrp	x1, 2198 ; 0x915000
000000000007f7cc	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000007f7d0	add	x0, sp, #0x8
000000000007f7d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000007f7d8	ldr	x8, [x20]
000000000007f7dc	ldr	x9, [x8, #0x20]
000000000007f7e0	sub	x8, x29, #0x28
000000000007f7e4	add	x1, sp, #0x20
000000000007f7e8	add	x2, sp, #0x8
000000000007f7ec	mov	x0, x20
000000000007f7f0	blr	x9
000000000007f7f4	add	x20, x19, #0x50
000000000007f7f8	ldrsb	w8, [x19, #0x67]
000000000007f7fc	tbz	w8, #0x1f, 0x7f808
000000000007f800	ldr	x0, [x20]
000000000007f804	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007f808	ldur	q0, [x29, #-0x28]
000000000007f80c	str	q0, [x20]
000000000007f810	ldur	x8, [x29, #-0x18]
000000000007f814	str	x8, [x20, #0x10]
000000000007f818	sturb	wzr, [x29, #-0x11]
000000000007f81c	sturb	wzr, [x29, #-0x28]
000000000007f820	ldrsb	w8, [sp, #0x1f]
000000000007f824	tbz	w8, #0x1f, 0x7f830
000000000007f828	ldr	x0, [sp, #0x8]
000000000007f82c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007f830	ldrsb	w8, [sp, #0x37]
000000000007f834	tbz	w8, #0x1f, 0x7f840
000000000007f838	ldr	x0, [sp, #0x20]
000000000007f83c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007f840	bl	__ZN17LocatableServiceTI31CoreChemistryPreferencesServiceE10GetServiceEv
000000000007f844	mov	x20, x0
000000000007f848	adrp	x1, 2200 ; 0x917000
000000000007f84c	add	x1, x1, #0x476 ; literal pool for: "com.revvity.chemdraw.signals-token"
000000000007f850	add	x0, sp, #0x20
000000000007f854	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000007f858	ldr	x8, [x20]
000000000007f85c	ldr	x9, [x8, #0x58]
000000000007f860	sub	x8, x29, #0x28
000000000007f864	add	x1, sp, #0x20
000000000007f868	mov	x0, x20
000000000007f86c	blr	x9
000000000007f870	add	x20, x19, #0x8
000000000007f874	ldrsb	w8, [x19, #0x1f]
000000000007f878	tbz	w8, #0x1f, 0x7f884
000000000007f87c	ldr	x0, [x20]
000000000007f880	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007f884	ldur	q0, [x29, #-0x28]
000000000007f888	str	q0, [x20]
000000000007f88c	ldur	x8, [x29, #-0x18]
000000000007f890	str	x8, [x20, #0x10]
000000000007f894	sturb	wzr, [x29, #-0x11]
000000000007f898	sturb	wzr, [x29, #-0x28]
000000000007f89c	ldrsb	w8, [sp, #0x37]
000000000007f8a0	tbz	w8, #0x1f, 0x7f8ac
000000000007f8a4	ldr	x0, [sp, #0x20]
000000000007f8a8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007f8ac	ldp	x29, x30, [sp, #0x60]
000000000007f8b0	ldp	x20, x19, [sp, #0x50]
000000000007f8b4	add	sp, sp, #0x70
000000000007f8b8	ret
000000000007f8bc	b	0x7f8d8
000000000007f8c0	mov	x19, x0
000000000007f8c4	ldrsb	w8, [sp, #0x1f]
000000000007f8c8	tbz	w8, #0x1f, 0x7f8dc
000000000007f8cc	ldr	x0, [sp, #0x8]
000000000007f8d0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007f8d4	b	0x7f8dc
000000000007f8d8	mov	x19, x0
000000000007f8dc	ldrsb	w8, [sp, #0x37]
000000000007f8e0	tbz	w8, #0x1f, 0x7f8ec
000000000007f8e4	ldr	x0, [sp, #0x20]
000000000007f8e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007f8ec	mov	x0, x19
000000000007f8f0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SignalsService::SetTenantURL(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14SignalsService12SetTenantURLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
000000000007fb94	sub	sp, sp, #0x50
000000000007fb98	stp	x22, x21, [sp, #0x20]
000000000007fb9c	stp	x20, x19, [sp, #0x30]
000000000007fba0	stp	x29, x30, [sp, #0x40]
000000000007fba4	add	x29, sp, #0x40
000000000007fba8	mov	x21, x1
000000000007fbac	mov	x19, x0
000000000007fbb0	add	x20, x0, #0x50
000000000007fbb4	ldrb	w8, [x0, #0x67]
000000000007fbb8	sxtb	w9, w8
000000000007fbbc	ldr	x10, [x0, #0x58]
000000000007fbc0	cmp	w9, #0x0
000000000007fbc4	csel	x2, x10, x8, lt
000000000007fbc8	ldrb	w10, [x1, #0x17]
000000000007fbcc	sxtb	w9, w10
000000000007fbd0	ldr	x11, [x1, #0x8]
000000000007fbd4	cmp	w9, #0x0
000000000007fbd8	csel	x10, x11, x10, lt
000000000007fbdc	cmp	x2, x10
000000000007fbe0	b.ne	0x7fc30
000000000007fbe4	ldr	x10, [x21]
000000000007fbe8	cmp	w9, #0x0
000000000007fbec	csel	x1, x10, x21, lt
000000000007fbf0	tbnz	w8, #0x7, 0x7fc24
000000000007fbf4	cbz	x2, 0x7fc94
000000000007fbf8	sub	x8, x8, #0x1
000000000007fbfc	mov	x9, x20
000000000007fc00	ldrb	w10, [x9], #0x1
000000000007fc04	ldrb	w11, [x1], #0x1
000000000007fc08	cmp	w10, w11
000000000007fc0c	ccmp	x8, #0x0, #0x4, eq
000000000007fc10	sub	x8, x8, #0x1
000000000007fc14	b.ne	0x7fc00
000000000007fc18	cmp	w10, w11
000000000007fc1c	b.ne	0x7fc30
000000000007fc20	b	0x7fc94
000000000007fc24	ldr	x0, [x20]
000000000007fc28	bl	0x88967c ; symbol stub for: _memcmp
000000000007fc2c	cbz	w0, 0x7fc94
000000000007fc30	ldr	x8, [x19]
000000000007fc34	ldr	x8, [x8, #0x48]
000000000007fc38	mov	x0, x19
000000000007fc3c	blr	x8
000000000007fc40	mov	x0, x20
000000000007fc44	mov	x1, x21
000000000007fc48	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000007fc4c	bl	__ZN17LocatableServiceTI31CoreChemistryPreferencesServiceE10GetServiceEv
000000000007fc50	mov	x21, x0
000000000007fc54	adrp	x1, 2200 ; 0x917000
000000000007fc58	add	x1, x1, #0x45d ; literal pool for: "SignalsService.TenantURL"
000000000007fc5c	add	x0, sp, #0x8
000000000007fc60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000007fc64	ldr	x8, [x21]
000000000007fc68	ldr	x8, [x8, #0x18]
000000000007fc6c	add	x1, sp, #0x8
000000000007fc70	mov	x0, x21
000000000007fc74	mov	x2, x20
000000000007fc78	blr	x8
000000000007fc7c	ldrsb	w8, [sp, #0x1f]
000000000007fc80	tbz	w8, #0x1f, 0x7fc8c
000000000007fc84	ldr	x0, [sp, #0x8]
000000000007fc88	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007fc8c	ldr	x0, [x19, #0x70]
000000000007fc90	bl	__ZN5boost8signals26detail11signal_implIFvvENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS3_EENS9_IFvRKNS0_10connectionEEEENS0_5mutexEEclEv
000000000007fc94	ldp	x29, x30, [sp, #0x40]
000000000007fc98	ldp	x20, x19, [sp, #0x30]
000000000007fc9c	ldp	x22, x21, [sp, #0x20]
000000000007fca0	add	sp, sp, #0x50
000000000007fca4	ret
000000000007fca8	mov	x19, x0
000000000007fcac	ldrsb	w8, [sp, #0x1f]
000000000007fcb0	tbz	w8, #0x1f, 0x7fcbc
000000000007fcb4	ldr	x0, [sp, #0x8]
000000000007fcb8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007fcbc	mov	x0, x19
000000000007fcc0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SignalsService::SetToken(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14SignalsService8SetTokenERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
000000000007f9fc	sub	sp, sp, #0x40
000000000007fa00	stp	x20, x19, [sp, #0x20]
000000000007fa04	stp	x29, x30, [sp, #0x30]
000000000007fa08	add	x29, sp, #0x30
000000000007fa0c	mov	x19, x1
000000000007fa10	add	x20, x0, #0x8
000000000007fa14	ldrb	w8, [x0, #0x1f]
000000000007fa18	sxtb	w9, w8
000000000007fa1c	ldr	x10, [x0, #0x10]
000000000007fa20	cmp	w9, #0x0
000000000007fa24	csel	x2, x10, x8, lt
000000000007fa28	ldrb	w10, [x1, #0x17]
000000000007fa2c	sxtb	w9, w10
000000000007fa30	ldr	x11, [x1, #0x8]
000000000007fa34	cmp	w9, #0x0
000000000007fa38	csel	x10, x11, x10, lt
000000000007fa3c	cmp	x2, x10
000000000007fa40	b.ne	0x7fa90
000000000007fa44	ldr	x10, [x19]
000000000007fa48	cmp	w9, #0x0
000000000007fa4c	csel	x1, x10, x19, lt
000000000007fa50	tbnz	w8, #0x7, 0x7fa84
000000000007fa54	cbz	x2, 0x7fadc
000000000007fa58	sub	x8, x8, #0x1
000000000007fa5c	mov	x9, x20
000000000007fa60	ldrb	w10, [x9], #0x1
000000000007fa64	ldrb	w11, [x1], #0x1
000000000007fa68	cmp	w10, w11
000000000007fa6c	ccmp	x8, #0x0, #0x4, eq
000000000007fa70	sub	x8, x8, #0x1
000000000007fa74	b.ne	0x7fa60
000000000007fa78	cmp	w10, w11
000000000007fa7c	b.ne	0x7fa90
000000000007fa80	b	0x7fadc
000000000007fa84	ldr	x0, [x20]
000000000007fa88	bl	0x88967c ; symbol stub for: _memcmp
000000000007fa8c	cbz	w0, 0x7fadc
000000000007fa90	mov	x0, x20
000000000007fa94	mov	x1, x19
000000000007fa98	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000007fa9c	bl	__ZN17LocatableServiceTI31CoreChemistryPreferencesServiceE10GetServiceEv
000000000007faa0	mov	x20, x0
000000000007faa4	adrp	x1, 2200 ; 0x917000
000000000007faa8	add	x1, x1, #0x476 ; literal pool for: "com.revvity.chemdraw.signals-token"
000000000007faac	add	x0, sp, #0x8
000000000007fab0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000007fab4	ldr	x8, [x20]
000000000007fab8	ldr	x8, [x8, #0x50]
000000000007fabc	add	x1, sp, #0x8
000000000007fac0	mov	x0, x20
000000000007fac4	mov	x2, x19
000000000007fac8	blr	x8
000000000007facc	ldrsb	w8, [sp, #0x1f]
000000000007fad0	tbz	w8, #0x1f, 0x7fadc
000000000007fad4	ldr	x0, [sp, #0x8]
000000000007fad8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007fadc	ldp	x29, x30, [sp, #0x30]
000000000007fae0	ldp	x20, x19, [sp, #0x20]
000000000007fae4	add	sp, sp, #0x40
000000000007fae8	ret
000000000007faec	mov	x19, x0
000000000007faf0	ldrsb	w8, [sp, #0x1f]
000000000007faf4	tbz	w8, #0x1f, 0x7fb00
000000000007faf8	ldr	x0, [sp, #0x8]
000000000007fafc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007fb00	mov	x0, x19
000000000007fb04	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SignalsService::GetAuthorizationHeader() const`

- **符号原名**：`__ZNK14SignalsService22GetAuthorizationHeaderEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
000000000007fb08	sub	sp, sp, #0x40
000000000007fb0c	stp	x20, x19, [sp, #0x20]
000000000007fb10	stp	x29, x30, [sp, #0x30]
000000000007fb14	add	x29, sp, #0x30
000000000007fb18	mov	x19, x8
000000000007fb1c	ldr	x8, [x0]
000000000007fb20	ldr	x9, [x8, #0x20]
000000000007fb24	add	x8, sp, #0x8
000000000007fb28	blr	x9
000000000007fb2c	adrp	x2, 2200 ; 0x917000
000000000007fb30	add	x2, x2, #0x499 ; literal pool for: "Bearer "
000000000007fb34	add	x0, sp, #0x8
000000000007fb38	mov	x1, #0x0
000000000007fb3c	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000007fb40	ldr	q0, [x0]
000000000007fb44	str	q0, [x19]
000000000007fb48	ldr	x8, [x0, #0x10]
000000000007fb4c	str	x8, [x19, #0x10]
000000000007fb50	stp	xzr, xzr, [x0, #0x8]
000000000007fb54	str	xzr, [x0]
000000000007fb58	ldrsb	w8, [sp, #0x1f]
000000000007fb5c	tbz	w8, #0x1f, 0x7fb68
000000000007fb60	ldr	x0, [sp, #0x8]
000000000007fb64	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007fb68	ldp	x29, x30, [sp, #0x30]
000000000007fb6c	ldp	x20, x19, [sp, #0x20]
000000000007fb70	add	sp, sp, #0x40
000000000007fb74	ret
000000000007fb78	mov	x19, x0
000000000007fb7c	ldrsb	w8, [sp, #0x1f]
000000000007fb80	tbz	w8, #0x1f, 0x7fb8c
000000000007fb84	ldr	x0, [sp, #0x8]
000000000007fb88	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007fb8c	mov	x0, x19
000000000007fb90	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SignalsService::~SignalsService()`

- **符号原名**：`__ZN14SignalsServiceD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
000000000008039c	stp	x20, x19, [sp, #-0x20]!
00000000000803a0	stp	x29, x30, [sp, #0x10]
00000000000803a4	add	x29, sp, #0x10
00000000000803a8	mov	x19, x0
00000000000803ac	adrp	x8, 2365 ; 0x9bd000
00000000000803b0	add	x8, x8, #0xab0
00000000000803b4	str	x8, [x0]
00000000000803b8	adrp	x8, 2365 ; 0x9bd000
00000000000803bc	add	x8, x8, #0xb68
00000000000803c0	add	x20, x8, #0x10
00000000000803c4	str	x20, [x0, #0x68]
00000000000803c8	add	x0, x0, #0x78
00000000000803cc	bl	__ZN5boost6detail12shared_countD2Ev
00000000000803d0	ldrsb	w8, [x19, #0x67]
00000000000803d4	tbz	w8, #0x1f, 0x803e0
00000000000803d8	ldr	x0, [x19, #0x50]
00000000000803dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000803e0	str	x20, [x19, #0x38]
00000000000803e4	add	x0, x19, #0x48
00000000000803e8	bl	__ZN5boost6detail12shared_countD2Ev
00000000000803ec	str	x20, [x19, #0x20]
00000000000803f0	add	x0, x19, #0x30
00000000000803f4	bl	__ZN5boost6detail12shared_countD2Ev
00000000000803f8	ldrsb	w8, [x19, #0x1f]
00000000000803fc	tbz	w8, #0x1f, 0x80408
0000000000080400	ldr	x0, [x19, #0x8]
0000000000080404	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000080408	mov	x0, x19
000000000008040c	ldp	x29, x30, [sp, #0x10]
0000000000080410	ldp	x20, x19, [sp], #0x20
0000000000080414	ret
```

### `SignalsService::~SignalsService()`

- **符号原名**：`__ZN14SignalsServiceD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
0000000000080418	stp	x20, x19, [sp, #-0x20]!
000000000008041c	stp	x29, x30, [sp, #0x10]
0000000000080420	add	x29, sp, #0x10
0000000000080424	mov	x19, x0
0000000000080428	adrp	x8, 2365 ; 0x9bd000
000000000008042c	add	x8, x8, #0xab0
0000000000080430	str	x8, [x0]
0000000000080434	adrp	x8, 2365 ; 0x9bd000
0000000000080438	add	x8, x8, #0xb68
000000000008043c	add	x20, x8, #0x10
0000000000080440	str	x20, [x0, #0x68]
0000000000080444	add	x0, x0, #0x78
0000000000080448	bl	__ZN5boost6detail12shared_countD2Ev
000000000008044c	ldrsb	w8, [x19, #0x67]
0000000000080450	tbz	w8, #0x1f, 0x8045c
0000000000080454	ldr	x0, [x19, #0x50]
0000000000080458	bl	0x889280 ; symbol stub for: __ZdlPv
000000000008045c	str	x20, [x19, #0x38]
0000000000080460	add	x0, x19, #0x48
0000000000080464	bl	__ZN5boost6detail12shared_countD2Ev
0000000000080468	str	x20, [x19, #0x20]
000000000008046c	add	x0, x19, #0x30
0000000000080470	bl	__ZN5boost6detail12shared_countD2Ev
0000000000080474	ldrsb	w8, [x19, #0x1f]
0000000000080478	tbz	w8, #0x1f, 0x80484
000000000008047c	ldr	x0, [x19, #0x8]
0000000000080480	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000080484	mov	x0, x19
0000000000080488	ldp	x29, x30, [sp, #0x10]
000000000008048c	ldp	x20, x19, [sp], #0x20
0000000000080490	b	0x889280 ; symbol stub for: __ZdlPv
```

### `SignalsService::SignOut()`

- **符号原名**：`__ZN14SignalsService7SignOutEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
00000000000800d0	sub	sp, sp, #0x40
00000000000800d4	stp	x20, x19, [sp, #0x20]
00000000000800d8	stp	x29, x30, [sp, #0x30]
00000000000800dc	add	x29, sp, #0x30
00000000000800e0	mov	x19, x0
00000000000800e4	adrp	x1, 2197 ; 0x915000
00000000000800e8	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000000800ec	add	x0, sp, #0x8
00000000000800f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000800f4	add	x1, sp, #0x8
00000000000800f8	mov	x0, x19
00000000000800fc	bl	__ZN14SignalsService8SetTokenERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000080100	ldrsb	w8, [sp, #0x1f]
0000000000080104	tbz	w8, #0x1f, 0x80110
0000000000080108	ldr	x0, [sp, #0x8]
000000000008010c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000080110	ldr	x0, [x19, #0x40]
0000000000080114	bl	__ZN5boost8signals26detail11signal_implIFvvENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS3_EENS9_IFvRKNS0_10connectionEEEENS0_5mutexEEclEv
0000000000080118	ldp	x29, x30, [sp, #0x30]
000000000008011c	ldp	x20, x19, [sp, #0x20]
0000000000080120	add	sp, sp, #0x40
0000000000080124	ret
0000000000080128	mov	x19, x0
000000000008012c	ldrsb	w8, [sp, #0x1f]
0000000000080130	tbz	w8, #0x1f, 0x8013c
0000000000080134	ldr	x0, [sp, #0x8]
0000000000080138	bl	0x889280 ; symbol stub for: __ZdlPv
000000000008013c	mov	x0, x19
0000000000080140	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SignalsService::HasToken() const`

- **符号原名**：`__ZNK14SignalsService8HasTokenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
000000000007f978	sub	sp, sp, #0x40
000000000007f97c	stp	x20, x19, [sp, #0x20]
000000000007f980	stp	x29, x30, [sp, #0x30]
000000000007f984	add	x29, sp, #0x30
000000000007f988	ldr	x8, [x0]
000000000007f98c	ldr	x9, [x8, #0x20]
000000000007f990	add	x8, sp, #0x8
000000000007f994	blr	x9
000000000007f998	ldrsb	w8, [sp, #0x1f]
000000000007f99c	tbnz	w8, #0x1f, 0x7f9ac
000000000007f9a0	cmp	w8, #0x0
000000000007f9a4	cset	w19, ne
000000000007f9a8	b	0x7f9bc
000000000007f9ac	ldp	x0, x8, [sp, #0x8]
000000000007f9b0	cmp	x8, #0x0
000000000007f9b4	cset	w19, ne
000000000007f9b8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007f9bc	mov	x0, x19
000000000007f9c0	ldp	x29, x30, [sp, #0x30]
000000000007f9c4	ldp	x20, x19, [sp, #0x20]
000000000007f9c8	add	sp, sp, #0x40
000000000007f9cc	ret
```

### `SignalsService::GetToken() const`

- **符号原名**：`__ZNK14SignalsService8GetTokenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
000000000007f9d0	ldrsb	w9, [x0, #0x1f]
000000000007f9d4	tbnz	w9, #0x1f, 0x7f9f0
000000000007f9d8	add	x9, x0, #0x8
000000000007f9dc	ldr	q0, [x9]
000000000007f9e0	str	q0, [x8]
000000000007f9e4	ldr	x9, [x9, #0x10]
000000000007f9e8	str	x9, [x8, #0x10]
000000000007f9ec	ret
000000000007f9f0	ldp	x1, x2, [x0, #0x8]
000000000007f9f4	mov	x0, x8
000000000007f9f8	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `SignalsService::GetTenantURL() const`

- **符号原名**：`__ZNK14SignalsService12GetTenantURLEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
000000000007fcc4	ldrsb	w9, [x0, #0x67]
000000000007fcc8	tbnz	w9, #0x1f, 0x7fce4
000000000007fccc	add	x9, x0, #0x50
000000000007fcd0	ldr	q0, [x9]
000000000007fcd4	str	q0, [x8]
000000000007fcd8	ldr	x9, [x9, #0x10]
000000000007fcdc	str	x9, [x8, #0x10]
000000000007fce0	ret
000000000007fce4	ldp	x1, x2, [x0, #0x50]
000000000007fce8	mov	x0, x8
000000000007fcec	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

