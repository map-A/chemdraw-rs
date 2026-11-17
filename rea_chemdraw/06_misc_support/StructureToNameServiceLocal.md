# 类反汇编规范：`StructureToNameServiceLocal`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `StructureToNameServiceLocal::StructureToNameServiceLocal()` | 5 | Medium |
| `StructureToNameServiceLocal::StructureToNameServiceLocal()` | 5 | Medium |
| `StructureToNameServiceLocal::~StructureToNameServiceLocal()` | 21 | Medium |
| `StructureToNameServiceLocal::~StructureToNameServiceLocal()` | 1 | Trivial/Inline |
| `StructureToNameServiceLocal::~StructureToNameServiceLocal()` | 5 | Medium |
| `StructureToNameServiceLocal::Initialize()` | 37 | Complex |
| `StructureToNameServiceLocal::GetThrottle()` | 112 | Complex |
| `StructureToNameServiceLocal::IsAvailable() const` | 12 | Medium |
| `StructureToNameServiceLocal::GetNameAsHTMLFromStructure(CdSelection const&)` | 202 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `StructureToNameServiceLocal::GetNameAsHTMLFromStructure(CdSelection const&)`

- **符号原名**：`__ZN27StructureToNameServiceLocal26GetNameAsHTMLFromStructureERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：202 行

```asm
000000000013939c	sub	sp, sp, #0x130
00000000001393a0	stp	x28, x27, [sp, #0xf0]
00000000001393a4	stp	x22, x21, [sp, #0x100]
00000000001393a8	stp	x20, x19, [sp, #0x110]
00000000001393ac	stp	x29, x30, [sp, #0x120]
00000000001393b0	add	x29, sp, #0x120
00000000001393b4	mov	x20, x1
00000000001393b8	mov	x21, x0
00000000001393bc	mov	x19, x8
00000000001393c0	ldr	x8, [x0]
00000000001393c4	ldr	x8, [x8, #0x10]
00000000001393c8	blr	x8
00000000001393cc	tbz	w0, #0x0, 0x139464
00000000001393d0	sub	x0, x29, #0x48
00000000001393d4	mov	w1, #0x1
00000000001393d8	bl	__ZN16WatchCursorTimerC1El
00000000001393dc	sub	x0, x29, #0x48
00000000001393e0	bl	__ZN16WatchCursorTimer15ShowWatchCursorEv
00000000001393e4	ldr	x8, [x20]
00000000001393e8	ldr	x8, [x8, #0xe8]
00000000001393ec	mov	x0, x20
00000000001393f0	blr	x8
00000000001393f4	ldr	x8, [x20, #0x20]
00000000001393f8	ldr	x22, [x8]
00000000001393fc	ldr	x8, [x20]
0000000000139400	ldr	x8, [x8, #0xe8]
0000000000139404	mov	x0, x20
0000000000139408	blr	x8
000000000013940c	ldr	x8, [x20, #0x20]
0000000000139410	add	x8, x8, #0x8
0000000000139414	cmp	x22, x8
0000000000139418	b.eq	0x139488
000000000013941c	ldr	x8, [x22, #0x20]
0000000000139420	ldr	w8, [x8, #0xf0]
0000000000139424	cmp	w8, #0x11
0000000000139428	b.eq	0x139570
000000000013942c	ldr	x8, [x22, #0x8]
0000000000139430	mov	x9, x22
0000000000139434	cbz	x8, 0x13944c
0000000000139438	ldr	x9, [x8]
000000000013943c	mov	x22, x8
0000000000139440	mov	x8, x9
0000000000139444	cbnz	x9, 0x139438
0000000000139448	b	0x1393fc
000000000013944c	ldr	x22, [x9, #0x10]
0000000000139450	ldr	x8, [x22]
0000000000139454	cmp	x8, x9
0000000000139458	mov	x9, x22
000000000013945c	b.ne	0x13944c
0000000000139460	b	0x1393fc
0000000000139464	adrp	x1, 1243 ; 0x614000
0000000000139468	add	x1, x1, #0xcff ; literal pool for: ""
000000000013946c	mov	x0, x19
0000000000139470	ldp	x29, x30, [sp, #0x120]
0000000000139474	ldp	x20, x19, [sp, #0x110]
0000000000139478	ldp	x22, x21, [sp, #0x100]
000000000013947c	ldp	x28, x27, [sp, #0xf0]
0000000000139480	add	sp, sp, #0x130
0000000000139484	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000139488	adrp	x0, 1245 ; 0x616000
000000000013948c	add	x0, x0, #0x87 ; literal pool for: "retainIUPACAtomNumber"
0000000000139490	bl	__Z11GetPrefBoolPKc
0000000000139494	cbz	w0, 0x1394b0
0000000000139498	mov	x0, x20
000000000013949c	bl	__ZN12_GLOBAL__N_118IsSequenceFragmentERK11CdSelection
00000000001394a0	tbnz	w0, #0x0, 0x1394b0
00000000001394a4	mov	x0, x20
00000000001394a8	mov	w1, #0x0
00000000001394ac	bl	__ZN12_GLOBAL__N_122UpdateAtomNumberLabelsERK11CdSelectionb
00000000001394b0	mov	x0, x20
00000000001394b4	mov	x1, #0x0
00000000001394b8	bl	__ZNK11CdSelection13GetCcMoleculeEP20DerivedAtomBondTable
00000000001394bc	cbz	x0, 0x139584
00000000001394c0	mov	x0, x20
00000000001394c4	mov	x1, #0x0
00000000001394c8	bl	__ZNK11CdSelection13GetCcMoleculeEP20DerivedAtomBondTable
00000000001394cc	mov	x22, x0
00000000001394d0	ldr	x8, [x0]
00000000001394d4	ldr	x8, [x8, #0x130]
00000000001394d8	blr	x8
00000000001394dc	cbz	w0, 0x139598
00000000001394e0	sub	x0, x29, #0x58
00000000001394e4	bl	__ZN12_GLOBAL__N_133PeriodicTableWithQueryAtomsSetterC1Ev
00000000001394e8	add	x8, sp, #0x18
00000000001394ec	mov	x0, x21
00000000001394f0	bl	__ZN27StructureToNameServiceLocal11GetThrottleEv
00000000001394f4	adrp	x1, 1243 ; 0x614000
00000000001394f8	add	x1, x1, #0xcff ; literal pool for: ""
00000000001394fc	mov	x0, x19
0000000000139500	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000139504	adrp	x0, 1245 ; 0x616000
0000000000139508	add	x0, x0, #0x87 ; literal pool for: "retainIUPACAtomNumber"
000000000013950c	bl	__Z11GetPrefBoolPKc
0000000000139510	cbz	w0, 0x139520
0000000000139514	mov	x0, x20
0000000000139518	bl	__ZN12_GLOBAL__N_118IsSequenceFragmentERK11CdSelection
000000000013951c	tbz	w0, #0x0, 0x1395c8
0000000000139520	mov	x8, sp
0000000000139524	add	x1, sp, #0x18
0000000000139528	mov	x0, x22
000000000013952c	bl	0x573358 ; symbol stub for: __Z23StructureToName_GetNameRK10ccMoleculeR17csFeatureThrottle
0000000000139530	ldrsb	w8, [x19, #0x17]
0000000000139534	tbz	w8, #0x1f, 0x139540
0000000000139538	ldr	x0, [x19]
000000000013953c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000139540	ldr	q0, [sp]
0000000000139544	str	q0, [x19]
0000000000139548	ldr	x8, [sp, #0x10]
000000000013954c	str	x8, [x19, #0x10]
0000000000139550	add	x0, sp, #0x18
0000000000139554	bl	__ZN17csFeatureThrottleD2Ev
0000000000139558	adrp	x8, 1356 ; 0x685000
000000000013955c	add	x8, x8, #0xf8
0000000000139560	stur	x8, [x29, #-0x58]
0000000000139564	ldur	x0, [x29, #-0x50]
0000000000139568	bl	0x573220 ; symbol stub for: __Z11csSetPTableRN2cs15csPeriodicTableE
000000000013956c	b	0x1395a8
0000000000139570	adrp	x1, 1243 ; 0x614000
0000000000139574	add	x1, x1, #0xcff ; literal pool for: ""
0000000000139578	mov	x0, x19
000000000013957c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000139580	b	0x1395a8
0000000000139584	adrp	x1, 1243 ; 0x614000
0000000000139588	add	x1, x1, #0xcff ; literal pool for: ""
000000000013958c	mov	x0, x19
0000000000139590	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000139594	b	0x1395a8
0000000000139598	adrp	x1, 1243 ; 0x614000
000000000013959c	add	x1, x1, #0xcff ; literal pool for: ""
00000000001395a0	mov	x0, x19
00000000001395a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001395a8	sub	x0, x29, #0x48
00000000001395ac	bl	__ZN16WatchCursorTimerD1Ev
00000000001395b0	ldp	x29, x30, [sp, #0x120]
00000000001395b4	ldp	x20, x19, [sp, #0x110]
00000000001395b8	ldp	x22, x21, [sp, #0x100]
00000000001395bc	ldp	x28, x27, [sp, #0xf0]
00000000001395c0	add	sp, sp, #0x130
00000000001395c4	ret
00000000001395c8	mov	x8, sp
00000000001395cc	add	x1, sp, #0x18
00000000001395d0	mov	x0, x22
00000000001395d4	bl	0x5733dc ; symbol stub for: __Z35StructureToName_GetNameAndNumberingR10ccMoleculeR17csFeatureThrottle
00000000001395d8	ldrsb	w8, [x19, #0x17]
00000000001395dc	tbz	w8, #0x1f, 0x1395e8
00000000001395e0	ldr	x0, [x19]
00000000001395e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001395e8	ldr	q0, [sp]
00000000001395ec	str	q0, [x19]
00000000001395f0	ldr	x8, [sp, #0x10]
00000000001395f4	str	x8, [x19, #0x10]
00000000001395f8	lsr	x8, x8, #56
00000000001395fc	sxtb	w9, w8
0000000000139600	ldr	x10, [x19, #0x8]
0000000000139604	cmp	w9, #0x0
0000000000139608	csel	x8, x10, x8, lt
000000000013960c	cbz	x8, 0x13961c
0000000000139610	mov	x0, x19
0000000000139614	bl	0x573388 ; symbol stub for: __Z24IsStructureToNameFailureRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000139618	tbz	w0, #0x0, 0x13962c
000000000013961c	mov	x0, x20
0000000000139620	mov	w1, #0x1
0000000000139624	bl	__ZN12_GLOBAL__N_122UpdateAtomNumberLabelsERK11CdSelectionb
0000000000139628	b	0x139550
000000000013962c	add	x2, sp, #0x18
0000000000139630	mov	x0, x20
0000000000139634	mov	x1, x22
0000000000139638	bl	__ZN12_GLOBAL__N_129TransmitAtomNumbersByFragmentERK11CdSelectionRK10ccMoleculeR17csFeatureThrottle
000000000013963c	b	0x139550
0000000000139640	b	0x139668
0000000000139644	b	0x139668
0000000000139648	b	0x1396b0
000000000013964c	b	0x139668
0000000000139650	bl	___clang_call_terminate
0000000000139654	mov	x20, x0
0000000000139658	b	0x13967c
000000000013965c	mov	x20, x0
0000000000139660	b	0x139684
0000000000139664	b	0x1396b0
0000000000139668	mov	x20, x0
000000000013966c	ldrsb	w8, [x19, #0x17]
0000000000139670	tbz	w8, #0x1f, 0x13967c
0000000000139674	ldr	x0, [x19]
0000000000139678	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013967c	add	x0, sp, #0x18
0000000000139680	bl	__ZN17csFeatureThrottleD2Ev
0000000000139684	adrp	x8, 1356 ; 0x685000
0000000000139688	add	x8, x8, #0xf8
000000000013968c	stur	x8, [x29, #-0x58]
0000000000139690	ldur	x0, [x29, #-0x50]
0000000000139694	bl	0x573220 ; symbol stub for: __Z11csSetPTableRN2cs15csPeriodicTableE
0000000000139698	b	0x1396b4
000000000013969c	bl	___clang_call_terminate
00000000001396a0	b	0x1396b0
00000000001396a4	b	0x1396b0
00000000001396a8	b	0x1396b0
00000000001396ac	b	0x1396b0
00000000001396b0	mov	x20, x0
00000000001396b4	sub	x0, x29, #0x48
00000000001396b8	bl	__ZN16WatchCursorTimerD1Ev
00000000001396bc	mov	x0, x20
00000000001396c0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StructureToNameServiceLocal::GetThrottle()`

- **符号原名**：`__ZN27StructureToNameServiceLocal11GetThrottleEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：112 行

```asm
00000000001391ac	sub	sp, sp, #0x60
00000000001391b0	stp	x22, x21, [sp, #0x30]
00000000001391b4	stp	x20, x19, [sp, #0x40]
00000000001391b8	stp	x29, x30, [sp, #0x50]
00000000001391bc	add	x29, sp, #0x50
00000000001391c0	mov	x19, x8
00000000001391c4	adrp	x8, 1491 ; 0x70c000
00000000001391c8	add	x8, x8, #0x824
00000000001391cc	ldr	w8, [x8]
00000000001391d0	cbz	w8, 0x13924c
00000000001391d4	mov	x20, x0
00000000001391d8	ldr	x8, [x0, #0x8]
00000000001391dc	cbnz	x8, 0x1392f0
00000000001391e0	ldr	x8, [x20]
00000000001391e4	ldr	x8, [x8, #0x10]
00000000001391e8	mov	x0, x20
00000000001391ec	blr	x8
00000000001391f0	mov	x22, x0
00000000001391f4	mov	w0, #0xb0
00000000001391f8	bl	0x5759bc ; symbol stub for: __Znwm
00000000001391fc	mov	x21, x0
0000000000139200	cbz	w22, 0x139288
0000000000139204	adrp	x1, 1248 ; 0x619000
0000000000139208	add	x1, x1, #0x44c ; literal pool for: "RevvitySignalsSoftware"
000000000013920c	add	x0, sp, #0x18
0000000000139210	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000139214	bl	0x573394 ; symbol stub for: __Z25StructureToName_GetConfigv
0000000000139218	mov	x3, x0
000000000013921c	add	x1, sp, #0x18
0000000000139220	mov	x0, x21
0000000000139224	mov	x2, #0x0
0000000000139228	mov	w4, #-0x1
000000000013922c	bl	0x573d90 ; symbol stub for: __ZN17csFeatureThrottleC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEmPK18csThrottledFeaturei
0000000000139230	ldr	x0, [x20, #0x8]
0000000000139234	str	x21, [x20, #0x8]
0000000000139238	cbz	x0, 0x1392e0
000000000013923c	ldr	x8, [x0]
0000000000139240	ldr	x8, [x8, #0x8]
0000000000139244	blr	x8
0000000000139248	b	0x1392e0
000000000013924c	adrp	x1, 1248 ; 0x619000
0000000000139250	add	x1, x1, #0x44c ; literal pool for: "RevvitySignalsSoftware"
0000000000139254	add	x0, sp, #0x18
0000000000139258	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000013925c	add	x1, sp, #0x18
0000000000139260	mov	x0, x19
0000000000139264	mov	x2, #0x0
0000000000139268	mov	x3, #0x0
000000000013926c	mov	w4, #-0x1
0000000000139270	bl	0x573d90 ; symbol stub for: __ZN17csFeatureThrottleC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEmPK18csThrottledFeaturei
0000000000139274	ldrsb	w8, [sp, #0x2f]
0000000000139278	tbz	w8, #0x1f, 0x1392fc
000000000013927c	ldr	x0, [sp, #0x18]
0000000000139280	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000139284	b	0x1392fc
0000000000139288	adrp	x1, 1248 ; 0x619000
000000000013928c	add	x1, x1, #0x44c ; literal pool for: "RevvitySignalsSoftware"
0000000000139290	add	x0, sp, #0x18
0000000000139294	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000139298	stp	xzr, xzr, [sp]
000000000013929c	str	xzr, [sp, #0x10]
00000000001392a0	add	x1, sp, #0x18
00000000001392a4	mov	x2, sp
00000000001392a8	mov	x0, x21
00000000001392ac	mov	x3, #0x0
00000000001392b0	mov	w4, #-0x1
00000000001392b4	bl	0x573d84 ; symbol stub for: __ZN17csFeatureThrottleC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_PK18csThrottledFeaturei
00000000001392b8	ldr	x0, [x20, #0x8]
00000000001392bc	str	x21, [x20, #0x8]
00000000001392c0	cbz	x0, 0x1392d0
00000000001392c4	ldr	x8, [x0]
00000000001392c8	ldr	x8, [x8, #0x8]
00000000001392cc	blr	x8
00000000001392d0	ldrsb	w8, [sp, #0x17]
00000000001392d4	tbz	w8, #0x1f, 0x1392e0
00000000001392d8	ldr	x0, [sp]
00000000001392dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001392e0	ldrsb	w8, [sp, #0x2f]
00000000001392e4	tbz	w8, #0x1f, 0x1392f0
00000000001392e8	ldr	x0, [sp, #0x18]
00000000001392ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001392f0	ldr	x1, [x20, #0x8]
00000000001392f4	mov	x0, x19
00000000001392f8	bl	__ZN17csFeatureThrottleC2ERKS_
00000000001392fc	ldp	x29, x30, [sp, #0x50]
0000000000139300	ldp	x20, x19, [sp, #0x40]
0000000000139304	ldp	x22, x21, [sp, #0x30]
0000000000139308	add	sp, sp, #0x60
000000000013930c	ret
0000000000139310	mov	x19, x0
0000000000139314	ldrsb	w8, [sp, #0x17]
0000000000139318	tbz	w8, #0x1f, 0x139338
000000000013931c	ldr	x0, [sp]
0000000000139320	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000139324	b	0x139338
0000000000139328	b	0x13932c
000000000013932c	mov	x19, x0
0000000000139330	b	0x139348
0000000000139334	mov	x19, x0
0000000000139338	ldrsb	w8, [sp, #0x2f]
000000000013933c	tbz	w8, #0x1f, 0x139348
0000000000139340	ldr	x0, [sp, #0x18]
0000000000139344	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000139348	mov	x0, x21
000000000013934c	b	0x139360
0000000000139350	mov	x19, x0
0000000000139354	ldrsb	w8, [sp, #0x2f]
0000000000139358	tbz	w8, #0x1f, 0x139364
000000000013935c	ldr	x0, [sp, #0x18]
0000000000139360	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000139364	mov	x0, x19
0000000000139368	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StructureToNameServiceLocal::Initialize()`

- **符号原名**：`__ZN27StructureToNameServiceLocal10InitializeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
0000000000138f38	sub	sp, sp, #0x30
0000000000138f3c	stp	x20, x19, [sp, #0x10]
0000000000138f40	stp	x29, x30, [sp, #0x20]
0000000000138f44	add	x29, sp, #0x20
0000000000138f48	mov	x19, x0
0000000000138f4c	mov	w0, #0xe
0000000000138f50	bl	__Z18IsFeatureAvailable7Feature
0000000000138f54	cbz	w0, 0x138f8c
0000000000138f58	mov	x0, sp
0000000000138f5c	bl	__ZN12_GLOBAL__N_133PeriodicTableWithQueryAtomsSetterC1Ev
0000000000138f60	adrp	x0, 1107 ; 0x58b000
0000000000138f64	add	x0, x0, #0xe28
0000000000138f68	adrp	x1, 1107 ; 0x58b000
0000000000138f6c	add	x1, x1, #0xe30
0000000000138f70	bl	0x5733a0 ; symbol stub for: __Z26StructureToName_InitializeRKmS0_
0000000000138f74	strb	w0, [x19, #0x10]
0000000000138f78	adrp	x8, 1357 ; 0x685000
0000000000138f7c	add	x8, x8, #0xf8
0000000000138f80	str	x8, [sp]
0000000000138f84	ldr	x0, [sp, #0x8]
0000000000138f88	bl	0x573220 ; symbol stub for: __Z11csSetPTableRN2cs15csPeriodicTableE
0000000000138f8c	mov	w8, #0x1
0000000000138f90	strb	w8, [x19, #0x11]
0000000000138f94	ldp	x29, x30, [sp, #0x20]
0000000000138f98	ldp	x20, x19, [sp, #0x10]
0000000000138f9c	add	sp, sp, #0x30
0000000000138fa0	ret
0000000000138fa4	bl	___clang_call_terminate
0000000000138fa8	mov	x19, x0
0000000000138fac	adrp	x8, 1357 ; 0x685000
0000000000138fb0	add	x8, x8, #0xf8
0000000000138fb4	str	x8, [sp]
0000000000138fb8	ldr	x0, [sp, #0x8]
0000000000138fbc	bl	0x573220 ; symbol stub for: __Z11csSetPTableRN2cs15csPeriodicTableE
0000000000138fc0	mov	x0, x19
0000000000138fc4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
0000000000138fc8	bl	___clang_call_terminate
```

### `StructureToNameServiceLocal::~StructureToNameServiceLocal()`

- **符号原名**：`__ZN27StructureToNameServiceLocalD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
0000000000138ecc	stp	x20, x19, [sp, #-0x20]!
0000000000138ed0	stp	x29, x30, [sp, #0x10]
0000000000138ed4	add	x29, sp, #0x10
0000000000138ed8	mov	x19, x0
0000000000138edc	adrp	x8, 1357 ; 0x685000
0000000000138ee0	add	x8, x8, #0xa8
0000000000138ee4	str	x8, [x0]
0000000000138ee8	ldrb	w8, [x0, #0x10]
0000000000138eec	cbz	w8, 0x138ef4
0000000000138ef0	bl	0x57334c ; symbol stub for: __Z23StructureToName_Disposev
0000000000138ef4	ldr	x0, [x19, #0x8]
0000000000138ef8	str	xzr, [x19, #0x8]
0000000000138efc	cbz	x0, 0x138f0c
0000000000138f00	ldr	x8, [x0]
0000000000138f04	ldr	x8, [x8, #0x8]
0000000000138f08	blr	x8
0000000000138f0c	mov	x0, x19
0000000000138f10	ldp	x29, x30, [sp, #0x10]
0000000000138f14	ldp	x20, x19, [sp], #0x20
0000000000138f18	b	__ZN22StructureToNameServiceD2Ev
0000000000138f1c	bl	___clang_call_terminate
```

### `StructureToNameServiceLocal::IsAvailable() const`

- **符号原名**：`__ZNK27StructureToNameServiceLocal11IsAvailableEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
000000000013936c	stp	x20, x19, [sp, #-0x20]!
0000000000139370	stp	x29, x30, [sp, #0x10]
0000000000139374	add	x29, sp, #0x10
0000000000139378	mov	x19, x0
000000000013937c	ldrb	w8, [x0, #0x11]
0000000000139380	cbnz	w8, 0x13938c
0000000000139384	mov	x0, x19
0000000000139388	bl	__ZN27StructureToNameServiceLocal10InitializeEv
000000000013938c	ldrb	w0, [x19, #0x10]
0000000000139390	ldp	x29, x30, [sp, #0x10]
0000000000139394	ldp	x20, x19, [sp], #0x20
0000000000139398	ret
```

### `StructureToNameServiceLocal::StructureToNameServiceLocal()`

- **符号原名**：`__ZN27StructureToNameServiceLocalC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000138ea4	adrp	x8, 1357 ; 0x685000
0000000000138ea8	add	x8, x8, #0xa8
0000000000138eac	stp	x8, xzr, [x0]
0000000000138eb0	strh	wzr, [x0, #0x10]
0000000000138eb4	ret
```

### `StructureToNameServiceLocal::StructureToNameServiceLocal()`

- **符号原名**：`__ZN27StructureToNameServiceLocalC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000138eb8	adrp	x8, 1357 ; 0x685000
0000000000138ebc	add	x8, x8, #0xa8
0000000000138ec0	stp	x8, xzr, [x0]
0000000000138ec4	strh	wzr, [x0, #0x10]
0000000000138ec8	ret
```

### `StructureToNameServiceLocal::~StructureToNameServiceLocal()`

- **符号原名**：`__ZN27StructureToNameServiceLocalD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000138f24	stp	x29, x30, [sp, #-0x10]!
0000000000138f28	mov	x29, sp
0000000000138f2c	bl	__ZN27StructureToNameServiceLocalD2Ev
0000000000138f30	ldp	x29, x30, [sp], #0x10
0000000000138f34	b	0x5759a4 ; symbol stub for: __ZdlPv
```

