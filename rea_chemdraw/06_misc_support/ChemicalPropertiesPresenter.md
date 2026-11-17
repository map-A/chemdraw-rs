# 类反汇编规范：`ChemicalPropertiesPresenter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ChemicalPropertiesPresenter::CalculateProperties()` | 328 | Complex |
| `ChemicalPropertiesPresenter::IsSelectionValid() const` | 55 | Complex |
| `ChemicalPropertiesPresenter::Properties::~Properties()` | 273 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ChemicalPropertiesPresenter::CalculateProperties()`

- **符号原名**：`__ZN27ChemicalPropertiesPresenter19CalculatePropertiesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：328 行

```asm
00000000003b91e4	sub	sp, sp, #0x50
00000000003b91e8	stp	x22, x21, [sp, #0x20]
00000000003b91ec	stp	x20, x19, [sp, #0x30]
00000000003b91f0	stp	x29, x30, [sp, #0x40]
00000000003b91f4	add	x29, sp, #0x40
00000000003b91f8	mov	x20, x0
00000000003b91fc	mov	x19, x8
00000000003b9200	bl	__ZNK27ChemicalPropertiesPresenter16IsSelectionValidEv
00000000003b9204	tbz	w0, #0x0, 0x3b9664
00000000003b9208	bl	__ZN17LocatableServiceTI18PhysicalPropertiesE10GetServiceEv
00000000003b920c	mov	x21, x0
00000000003b9210	movi.2d	v0, #0000000000000000
00000000003b9214	stp	q0, q0, [x19]
00000000003b9218	stp	q0, q0, [x19, #0x20]
00000000003b921c	stp	q0, q0, [x19, #0x40]
00000000003b9220	stp	q0, q0, [x19, #0x60]
00000000003b9224	stp	q0, q0, [x19, #0x80]
00000000003b9228	stp	q0, q0, [x19, #0xa0]
00000000003b922c	stp	q0, q0, [x19, #0xc0]
00000000003b9230	stp	q0, q0, [x19, #0xe0]
00000000003b9234	stp	q0, q0, [x19, #0x100]
00000000003b9238	stp	q0, q0, [x19, #0x120]
00000000003b923c	stp	q0, q0, [x19, #0x140]
00000000003b9240	str	xzr, [x19, #0x160]
00000000003b9244	mov	x0, x20
00000000003b9248	bl	__ZNK9Presenter10GetObjectsEv
00000000003b924c	mov	x1, x0
00000000003b9250	ldr	x8, [x21]
00000000003b9254	ldr	x9, [x8, #0x50]
00000000003b9258	add	x8, sp, #0x8
00000000003b925c	mov	x0, x21
00000000003b9260	mov	w2, #0xd
00000000003b9264	blr	x9
00000000003b9268	add	x22, x19, #0x90
00000000003b926c	ldrsb	w8, [x19, #0xa7]
00000000003b9270	tbz	w8, #0x1f, 0x3b927c
00000000003b9274	ldr	x0, [x22]
00000000003b9278	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b927c	ldur	q0, [sp, #0x8]
00000000003b9280	str	q0, [x22]
00000000003b9284	ldr	x8, [sp, #0x18]
00000000003b9288	str	x8, [x22, #0x10]
00000000003b928c	mov	x0, x20
00000000003b9290	bl	__ZNK9Presenter10GetObjectsEv
00000000003b9294	mov	x1, x0
00000000003b9298	ldr	x8, [x21]
00000000003b929c	ldr	x9, [x8, #0x50]
00000000003b92a0	add	x8, sp, #0x8
00000000003b92a4	mov	x0, x21
00000000003b92a8	mov	w2, #0x7
00000000003b92ac	blr	x9
00000000003b92b0	ldrsb	w8, [x19, #0x17]
00000000003b92b4	tbz	w8, #0x1f, 0x3b92c0
00000000003b92b8	ldr	x0, [x19]
00000000003b92bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b92c0	ldur	q0, [sp, #0x8]
00000000003b92c4	str	q0, [x19]
00000000003b92c8	ldr	x8, [sp, #0x18]
00000000003b92cc	str	x8, [x19, #0x10]
00000000003b92d0	mov	x0, x20
00000000003b92d4	bl	__ZNK9Presenter10GetObjectsEv
00000000003b92d8	mov	x1, x0
00000000003b92dc	ldr	x8, [x21]
00000000003b92e0	ldr	x9, [x8, #0x50]
00000000003b92e4	add	x8, sp, #0x8
00000000003b92e8	mov	x0, x21
00000000003b92ec	mov	w2, #0x8
00000000003b92f0	blr	x9
00000000003b92f4	add	x22, x19, #0x18
00000000003b92f8	ldrsb	w8, [x19, #0x2f]
00000000003b92fc	tbz	w8, #0x1f, 0x3b9308
00000000003b9300	ldr	x0, [x22]
00000000003b9304	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9308	ldur	q0, [sp, #0x8]
00000000003b930c	str	q0, [x22]
00000000003b9310	ldr	x8, [sp, #0x18]
00000000003b9314	str	x8, [x22, #0x10]
00000000003b9318	mov	x0, x20
00000000003b931c	bl	__ZNK9Presenter10GetObjectsEv
00000000003b9320	mov	x1, x0
00000000003b9324	ldr	x8, [x21]
00000000003b9328	ldr	x9, [x8, #0x50]
00000000003b932c	add	x8, sp, #0x8
00000000003b9330	mov	x0, x21
00000000003b9334	mov	w2, #0xe
00000000003b9338	blr	x9
00000000003b933c	add	x22, x19, #0xa8
00000000003b9340	ldrsb	w8, [x19, #0xbf]
00000000003b9344	tbz	w8, #0x1f, 0x3b9350
00000000003b9348	ldr	x0, [x22]
00000000003b934c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9350	ldur	q0, [sp, #0x8]
00000000003b9354	str	q0, [x22]
00000000003b9358	ldr	x8, [sp, #0x18]
00000000003b935c	str	x8, [x22, #0x10]
00000000003b9360	mov	x0, x20
00000000003b9364	bl	__ZNK9Presenter10GetObjectsEv
00000000003b9368	mov	x1, x0
00000000003b936c	ldr	x8, [x21]
00000000003b9370	ldr	x9, [x8, #0x50]
00000000003b9374	add	x8, sp, #0x8
00000000003b9378	mov	x0, x21
00000000003b937c	mov	w2, #0xf
00000000003b9380	blr	x9
00000000003b9384	add	x22, x19, #0xc0
00000000003b9388	ldrsb	w8, [x19, #0xd7]
00000000003b938c	tbz	w8, #0x1f, 0x3b9398
00000000003b9390	ldr	x0, [x22]
00000000003b9394	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9398	ldur	q0, [sp, #0x8]
00000000003b939c	str	q0, [x22]
00000000003b93a0	ldr	x8, [sp, #0x18]
00000000003b93a4	str	x8, [x22, #0x10]
00000000003b93a8	mov	x0, x20
00000000003b93ac	bl	__ZNK9Presenter10GetObjectsEv
00000000003b93b0	mov	x1, x0
00000000003b93b4	ldr	x8, [x21]
00000000003b93b8	ldr	x9, [x8, #0x50]
00000000003b93bc	add	x8, sp, #0x8
00000000003b93c0	mov	x0, x21
00000000003b93c4	mov	w2, #0x9
00000000003b93c8	blr	x9
00000000003b93cc	add	x22, x19, #0x30
00000000003b93d0	ldrsb	w8, [x19, #0x47]
00000000003b93d4	tbz	w8, #0x1f, 0x3b93e0
00000000003b93d8	ldr	x0, [x22]
00000000003b93dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b93e0	ldur	q0, [sp, #0x8]
00000000003b93e4	str	q0, [x22]
00000000003b93e8	ldr	x8, [sp, #0x18]
00000000003b93ec	str	x8, [x22, #0x10]
00000000003b93f0	mov	x0, x20
00000000003b93f4	bl	__ZNK9Presenter10GetObjectsEv
00000000003b93f8	mov	x1, x0
00000000003b93fc	ldr	x8, [x21]
00000000003b9400	ldr	x9, [x8, #0x50]
00000000003b9404	add	x8, sp, #0x8
00000000003b9408	mov	x0, x21
00000000003b940c	mov	w2, #0xa
00000000003b9410	blr	x9
00000000003b9414	add	x22, x19, #0x48
00000000003b9418	ldrsb	w8, [x19, #0x5f]
00000000003b941c	tbz	w8, #0x1f, 0x3b9428
00000000003b9420	ldr	x0, [x22]
00000000003b9424	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9428	ldur	q0, [sp, #0x8]
00000000003b942c	str	q0, [x22]
00000000003b9430	ldr	x8, [sp, #0x18]
00000000003b9434	str	x8, [x22, #0x10]
00000000003b9438	mov	x0, x20
00000000003b943c	bl	__ZNK9Presenter10GetObjectsEv
00000000003b9440	mov	x1, x0
00000000003b9444	ldr	x8, [x21]
00000000003b9448	ldr	x9, [x8, #0x50]
00000000003b944c	add	x8, sp, #0x8
00000000003b9450	mov	x0, x21
00000000003b9454	mov	w2, #0xb
00000000003b9458	blr	x9
00000000003b945c	add	x22, x19, #0x60
00000000003b9460	ldrsb	w8, [x19, #0x77]
00000000003b9464	tbz	w8, #0x1f, 0x3b9470
00000000003b9468	ldr	x0, [x22]
00000000003b946c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9470	ldur	q0, [sp, #0x8]
00000000003b9474	str	q0, [x22]
00000000003b9478	ldr	x8, [sp, #0x18]
00000000003b947c	str	x8, [x22, #0x10]
00000000003b9480	mov	x0, x20
00000000003b9484	bl	__ZNK9Presenter10GetObjectsEv
00000000003b9488	mov	x1, x0
00000000003b948c	ldr	x8, [x21]
00000000003b9490	ldr	x9, [x8, #0x50]
00000000003b9494	add	x8, sp, #0x8
00000000003b9498	mov	x0, x21
00000000003b949c	mov	w2, #0x10
00000000003b94a0	blr	x9
00000000003b94a4	add	x22, x19, #0xd8
00000000003b94a8	ldrsb	w8, [x19, #0xef]
00000000003b94ac	tbz	w8, #0x1f, 0x3b94b8
00000000003b94b0	ldr	x0, [x22]
00000000003b94b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b94b8	ldur	q0, [sp, #0x8]
00000000003b94bc	str	q0, [x22]
00000000003b94c0	ldr	x8, [sp, #0x18]
00000000003b94c4	str	x8, [x22, #0x10]
00000000003b94c8	mov	x0, x20
00000000003b94cc	bl	__ZNK9Presenter10GetObjectsEv
00000000003b94d0	mov	x1, x0
00000000003b94d4	ldr	x8, [x21]
00000000003b94d8	ldr	x9, [x8, #0x50]
00000000003b94dc	add	x8, sp, #0x8
00000000003b94e0	mov	x0, x21
00000000003b94e4	mov	w2, #0xc
00000000003b94e8	blr	x9
00000000003b94ec	add	x22, x19, #0x78
00000000003b94f0	ldrsb	w8, [x19, #0x8f]
00000000003b94f4	tbz	w8, #0x1f, 0x3b9500
00000000003b94f8	ldr	x0, [x22]
00000000003b94fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9500	ldur	q0, [sp, #0x8]
00000000003b9504	str	q0, [x22]
00000000003b9508	ldr	x8, [sp, #0x18]
00000000003b950c	str	x8, [x22, #0x10]
00000000003b9510	mov	x0, x20
00000000003b9514	bl	__ZNK9Presenter10GetObjectsEv
00000000003b9518	mov	x1, x0
00000000003b951c	add	x8, sp, #0x8
00000000003b9520	mov	x0, x21
00000000003b9524	bl	__ZNK18PhysicalProperties22CalculateCLogPAsStringERK11CdSelection
00000000003b9528	add	x22, x19, #0x108
00000000003b952c	ldrsb	w8, [x19, #0x11f]
00000000003b9530	tbz	w8, #0x1f, 0x3b953c
00000000003b9534	ldr	x0, [x22]
00000000003b9538	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b953c	ldur	q0, [sp, #0x8]
00000000003b9540	str	q0, [x22]
00000000003b9544	ldr	x8, [sp, #0x18]
00000000003b9548	str	x8, [x22, #0x10]
00000000003b954c	mov	x0, x20
00000000003b9550	bl	__ZNK9Presenter10GetObjectsEv
00000000003b9554	mov	x1, x0
00000000003b9558	add	x8, sp, #0x8
00000000003b955c	mov	x0, x21
00000000003b9560	bl	__ZNK18PhysicalProperties20CalculateCMRAsStringERK11CdSelection
00000000003b9564	add	x22, x19, #0x120
00000000003b9568	ldrsb	w8, [x19, #0x137]
00000000003b956c	tbz	w8, #0x1f, 0x3b9578
00000000003b9570	ldr	x0, [x22]
00000000003b9574	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9578	ldur	q0, [sp, #0x8]
00000000003b957c	str	q0, [x22]
00000000003b9580	ldr	x8, [sp, #0x18]
00000000003b9584	str	x8, [x22, #0x10]
00000000003b9588	mov	x0, x20
00000000003b958c	bl	__ZNK9Presenter10GetObjectsEv
00000000003b9590	mov	x1, x0
00000000003b9594	ldr	x8, [x21]
00000000003b9598	ldr	x9, [x8, #0x40]
00000000003b959c	add	x8, sp, #0x8
00000000003b95a0	mov	x0, x21
00000000003b95a4	blr	x9
00000000003b95a8	add	x22, x19, #0x138
00000000003b95ac	ldrsb	w8, [x19, #0x14f]
00000000003b95b0	tbz	w8, #0x1f, 0x3b95bc
00000000003b95b4	ldr	x0, [x22]
00000000003b95b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b95bc	ldur	q0, [sp, #0x8]
00000000003b95c0	str	q0, [x22]
00000000003b95c4	ldr	x8, [sp, #0x18]
00000000003b95c8	str	x8, [x22, #0x10]
; ... (truncated 78 instructions)
```

### `ChemicalPropertiesPresenter::Properties::~Properties()`

- **符号原名**：`__ZN27ChemicalPropertiesPresenter10PropertiesD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：273 行

```asm
00000000003b99e0	stp	x20, x19, [sp, #-0x20]!
00000000003b99e4	stp	x29, x30, [sp, #0x10]
00000000003b99e8	add	x29, sp, #0x10
00000000003b99ec	mov	x19, x0
00000000003b99f0	ldrsb	w8, [x0, #0x167]
00000000003b99f4	tbz	w8, #0x1f, 0x3b9a00
00000000003b99f8	ldr	x0, [x19, #0x150]
00000000003b99fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9a00	ldrsb	w8, [x19, #0x14f]
00000000003b9a04	tbz	w8, #0x1f, 0x3b9a10
00000000003b9a08	ldr	x0, [x19, #0x138]
00000000003b9a0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9a10	ldrsb	w8, [x19, #0x137]
00000000003b9a14	tbz	w8, #0x1f, 0x3b9a20
00000000003b9a18	ldr	x0, [x19, #0x120]
00000000003b9a1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9a20	ldrsb	w8, [x19, #0x11f]
00000000003b9a24	tbz	w8, #0x1f, 0x3b9a30
00000000003b9a28	ldr	x0, [x19, #0x108]
00000000003b9a2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9a30	ldrsb	w8, [x19, #0x107]
00000000003b9a34	tbz	w8, #0x1f, 0x3b9a40
00000000003b9a38	ldr	x0, [x19, #0xf0]
00000000003b9a3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9a40	ldrsb	w8, [x19, #0xef]
00000000003b9a44	tbz	w8, #0x1f, 0x3b9a50
00000000003b9a48	ldr	x0, [x19, #0xd8]
00000000003b9a4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9a50	ldrsb	w8, [x19, #0xd7]
00000000003b9a54	tbz	w8, #0x1f, 0x3b9a60
00000000003b9a58	ldr	x0, [x19, #0xc0]
00000000003b9a5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9a60	ldrsb	w8, [x19, #0xbf]
00000000003b9a64	tbz	w8, #0x1f, 0x3b9a70
00000000003b9a68	ldr	x0, [x19, #0xa8]
00000000003b9a6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9a70	ldrsb	w8, [x19, #0xa7]
00000000003b9a74	tbz	w8, #0x1f, 0x3b9a80
00000000003b9a78	ldr	x0, [x19, #0x90]
00000000003b9a7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9a80	ldrsb	w8, [x19, #0x8f]
00000000003b9a84	tbz	w8, #0x1f, 0x3b9a90
00000000003b9a88	ldr	x0, [x19, #0x78]
00000000003b9a8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9a90	ldrsb	w8, [x19, #0x77]
00000000003b9a94	tbz	w8, #0x1f, 0x3b9aa0
00000000003b9a98	ldr	x0, [x19, #0x60]
00000000003b9a9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9aa0	ldrsb	w8, [x19, #0x5f]
00000000003b9aa4	tbz	w8, #0x1f, 0x3b9ab0
00000000003b9aa8	ldr	x0, [x19, #0x48]
00000000003b9aac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9ab0	ldrsb	w8, [x19, #0x47]
00000000003b9ab4	tbz	w8, #0x1f, 0x3b9ac0
00000000003b9ab8	ldr	x0, [x19, #0x30]
00000000003b9abc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9ac0	ldrsb	w8, [x19, #0x2f]
00000000003b9ac4	tbz	w8, #0x1f, 0x3b9ad0
00000000003b9ac8	ldr	x0, [x19, #0x18]
00000000003b9acc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9ad0	ldrsb	w8, [x19, #0x17]
00000000003b9ad4	tbz	w8, #0x1f, 0x3b9ae0
00000000003b9ad8	ldr	x0, [x19]
00000000003b9adc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b9ae0	mov	x0, x19
00000000003b9ae4	ldp	x29, x30, [sp, #0x10]
00000000003b9ae8	ldp	x20, x19, [sp], #0x20
00000000003b9aec	ret
-[ChangeSettingsDialogController init]:
00000000003b9af0	sub	sp, sp, #0x20
00000000003b9af4	stp	x29, x30, [sp, #0x10]
00000000003b9af8	add	x29, sp, #0x10
00000000003b9afc	adrp	x8, 783 ; 0x6c8000
00000000003b9b00	ldr	x8, [x8, #0xda0] ; Objc class ref: bad class ref
00000000003b9b04	stp	x0, x8, [sp]
00000000003b9b08	adrp	x8, 781 ; 0x6c6000
00000000003b9b0c	ldr	x1, [x8, #0x1f8]
00000000003b9b10	adrp	x2, 763 ; 0x6b4000
00000000003b9b14	add	x2, x2, #0x38 ; Objc cfstring ref: @"bad cfstring ref"
00000000003b9b18	mov	x0, sp
00000000003b9b1c	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
00000000003b9b20	ldp	x29, x30, [sp, #0x10]
00000000003b9b24	add	sp, sp, #0x20
00000000003b9b28	ret
-[ChangeSettingsDialogController dismissDialog:]:
00000000003b9b2c	stp	x22, x21, [sp, #-0x30]!
00000000003b9b30	stp	x20, x19, [sp, #0x10]
00000000003b9b34	stp	x29, x30, [sp, #0x20]
00000000003b9b38	add	x29, sp, #0x20
00000000003b9b3c	mov	x20, x0
00000000003b9b40	mov	x0, x2
00000000003b9b44	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000003b9b48	mov	x19, x0
00000000003b9b4c	adrp	x8, 703 ; 0x678000
00000000003b9b50	ldr	x8, [x8, #0x5b8] ; literal pool symbol address: _NSApp
00000000003b9b54	ldr	x21, [x8]
00000000003b9b58	bl	_objc_msgSend$tag
00000000003b9b5c	mov	x2, x0
00000000003b9b60	mov	x0, x21
00000000003b9b64	bl	"_objc_msgSend$stopModalWithCode:"
00000000003b9b68	mov	x0, x20
00000000003b9b6c	bl	_objc_msgSend$window
00000000003b9b70	mov	x29, x29
00000000003b9b74	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003b9b78	mov	x20, x0
00000000003b9b7c	bl	_objc_msgSend$close
00000000003b9b80	mov	x0, x20
00000000003b9b84	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003b9b88	mov	x0, x19
00000000003b9b8c	ldp	x29, x30, [sp, #0x20]
00000000003b9b90	ldp	x20, x19, [sp, #0x10]
00000000003b9b94	ldp	x22, x21, [sp], #0x30
00000000003b9b98	b	0x575fd4 ; symbol stub for: _objc_release
00000000003b9b9c	mov	x21, x0
00000000003b9ba0	mov	x0, x20
00000000003b9ba4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003b9ba8	b	0x3b9bb0
00000000003b9bac	mov	x21, x0
00000000003b9bb0	mov	x0, x19
00000000003b9bb4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003b9bb8	mov	x0, x21
00000000003b9bbc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
+[ChangeSettingsDialogController runModalWithDestination:source:appName:]:
00000000003b9bc0	sub	sp, sp, #0x80
00000000003b9bc4	stp	x26, x25, [sp, #0x30]
00000000003b9bc8	stp	x24, x23, [sp, #0x40]
00000000003b9bcc	stp	x22, x21, [sp, #0x50]
00000000003b9bd0	stp	x20, x19, [sp, #0x60]
00000000003b9bd4	stp	x29, x30, [sp, #0x70]
00000000003b9bd8	add	x29, sp, #0x70
00000000003b9bdc	mov	x20, x4
00000000003b9be0	mov	x24, x3
00000000003b9be4	mov	x25, x2
00000000003b9be8	adrp	x8, 783 ; 0x6c8000
00000000003b9bec	ldr	x0, [x8, #0xbb8] ; Objc class ref: bad class ref
00000000003b9bf0	bl	0x575ee4 ; symbol stub for: _objc_alloc_init
00000000003b9bf4	mov	x19, x0
00000000003b9bf8	adrp	x26, 783 ; 0x6c8000
00000000003b9bfc	ldr	x23, [x26, #0x778] ; Objc class ref: bad class ref
00000000003b9c00	mov	x0, x23
00000000003b9c04	mov	x2, x20
00000000003b9c08	bl	"_objc_msgSend$stringWithStdUTF8String:"
00000000003b9c0c	mov	x29, x29
00000000003b9c10	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003b9c14	mov	x20, x0
00000000003b9c18	ldr	x0, [x26, #0x778]
00000000003b9c1c	mov	x2, x24
00000000003b9c20	bl	"_objc_msgSend$stringWithStdUTF8String:"
00000000003b9c24	mov	x29, x29
00000000003b9c28	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003b9c2c	mov	x21, x0
00000000003b9c30	ldr	x0, [x26, #0x778]
00000000003b9c34	mov	x2, x25
00000000003b9c38	bl	"_objc_msgSend$stringWithStdUTF8String:"
00000000003b9c3c	mov	x29, x29
00000000003b9c40	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003b9c44	mov	x22, x0
00000000003b9c48	ldr	x0, [x26, #0x778]
00000000003b9c4c	mov	x2, x24
00000000003b9c50	bl	"_objc_msgSend$stringWithStdUTF8String:"
00000000003b9c54	mov	x29, x29
00000000003b9c58	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003b9c5c	mov	x24, x0
00000000003b9c60	ldr	x0, [x26, #0x778]
00000000003b9c64	mov	x2, x25
00000000003b9c68	bl	"_objc_msgSend$stringWithStdUTF8String:"
00000000003b9c6c	mov	x29, x29
00000000003b9c70	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003b9c74	mov	x25, x0
00000000003b9c78	stp	x24, x0, [sp, #0x18]
00000000003b9c7c	stp	x21, x22, [sp, #0x8]
00000000003b9c80	str	x20, [sp]
00000000003b9c84	adrp	x2, 763 ; 0x6b4000
00000000003b9c88	add	x2, x2, #0x58 ; Objc cfstring ref: @"bad cfstring ref"
00000000003b9c8c	mov	x0, x23
00000000003b9c90	bl	"_objc_msgSend$stringWithFormat:"
00000000003b9c94	mov	x29, x29
00000000003b9c98	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003b9c9c	mov	x23, x0
00000000003b9ca0	mov	x0, x19
00000000003b9ca4	mov	x2, x23
00000000003b9ca8	bl	"_objc_msgSend$setInfo:"
00000000003b9cac	mov	x0, x23
00000000003b9cb0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003b9cb4	mov	x0, x25
00000000003b9cb8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003b9cbc	mov	x0, x24
00000000003b9cc0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003b9cc4	mov	x0, x22
00000000003b9cc8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003b9ccc	mov	x0, x21
00000000003b9cd0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003b9cd4	mov	x0, x20
00000000003b9cd8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003b9cdc	adrp	x8, 783 ; 0x6c8000
00000000003b9ce0	ldr	x0, [x8, #0xab0] ; Objc class ref: bad class ref
00000000003b9ce4	bl	_objc_msgSend$sharedApplication
00000000003b9ce8	mov	x29, x29
00000000003b9cec	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003b9cf0	mov	x20, x0
00000000003b9cf4	mov	x0, x19
00000000003b9cf8	bl	_objc_msgSend$window
00000000003b9cfc	mov	x29, x29
00000000003b9d00	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003b9d04	mov	x21, x0
00000000003b9d08	mov	x0, x20
00000000003b9d0c	mov	x2, x21
00000000003b9d10	bl	"_objc_msgSend$runModalForWindow:"
00000000003b9d14	mov	x22, x0
00000000003b9d18	mov	x0, x21
00000000003b9d1c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003b9d20	mov	x0, x20
00000000003b9d24	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003b9d28	cmp	x22, #0x0
00000000003b9d2c	cset	w20, ne
00000000003b9d30	mov	x0, x19
00000000003b9d34	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003b9d38	mov	x0, x20
00000000003b9d3c	ldp	x29, x30, [sp, #0x70]
00000000003b9d40	ldp	x20, x19, [sp, #0x60]
00000000003b9d44	ldp	x22, x21, [sp, #0x50]
00000000003b9d48	ldp	x24, x23, [sp, #0x40]
00000000003b9d4c	ldp	x26, x25, [sp, #0x30]
00000000003b9d50	add	sp, sp, #0x80
00000000003b9d54	ret
00000000003b9d58	b	0x3b9da8
00000000003b9d5c	b	0x3b9db8
00000000003b9d60	b	0x3b9dc8
00000000003b9d64	mov	x1, x23
00000000003b9d68	mov	x23, x0
00000000003b9d6c	mov	x0, x1
00000000003b9d70	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003b9d74	b	0x3b9d7c
00000000003b9d78	mov	x23, x0
00000000003b9d7c	mov	x0, x25
00000000003b9d80	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003b9d84	b	0x3b9d8c
00000000003b9d88	mov	x23, x0
00000000003b9d8c	mov	x0, x24
00000000003b9d90	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003b9d94	b	0x3b9d9c
00000000003b9d98	mov	x23, x0
00000000003b9d9c	mov	x0, x22
00000000003b9da0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003b9da4	b	0x3b9dac
00000000003b9da8	mov	x23, x0
00000000003b9dac	mov	x0, x21
00000000003b9db0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003b9db4	b	0x3b9dbc
00000000003b9db8	mov	x23, x0
; ... (truncated 23 instructions)
```

### `ChemicalPropertiesPresenter::IsSelectionValid() const`

- **符号原名**：`__ZNK27ChemicalPropertiesPresenter16IsSelectionValidEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
00000000003b9704	stp	x20, x19, [sp, #-0x20]!
00000000003b9708	stp	x29, x30, [sp, #0x10]
00000000003b970c	add	x29, sp, #0x10
00000000003b9710	mov	x19, x0
00000000003b9714	adrp	x8, 792 ; 0x6d1000
00000000003b9718	add	x8, x8, #0xa88
00000000003b971c	ldaprb	w8, [x8]
00000000003b9720	tbz	w8, #0x0, 0x3b9798
00000000003b9724	mov	x0, x19
00000000003b9728	bl	__ZNK9Presenter10GetObjectsEv
00000000003b972c	mov	x19, x0
00000000003b9730	bl	__ZNK11CdSelection15GetNumFragmentsEv
00000000003b9734	cmp	w0, #0x1
00000000003b9738	b.ne	0x3b976c
00000000003b973c	mov	x0, x19
00000000003b9740	bl	__ZNK11CdSelection16HasQuadrupleBondEv
00000000003b9744	cmp	w0, #0x0
00000000003b9748	b.gt	0x3b976c
00000000003b974c	mov	x0, x19
00000000003b9750	bl	__ZNK11CdSelection11GetAnalyzerEv
00000000003b9754	bl	0x575050 ; symbol stub for: __ZNK2cs19csFormulaProperties11GetNumAtomsEv
00000000003b9758	adrp	x8, 792 ; 0x6d1000
00000000003b975c	ldr	w8, [x8, #0xa80]
00000000003b9760	scvtf	d1, w8
00000000003b9764	fcmp	d0, d1
00000000003b9768	b.ls	0x3b977c
00000000003b976c	mov	w0, #0x0
00000000003b9770	ldp	x29, x30, [sp, #0x10]
00000000003b9774	ldp	x20, x19, [sp], #0x20
00000000003b9778	ret
00000000003b977c	mov	x0, x19
00000000003b9780	bl	__ZNK11CdSelection11GetAnalyzerEv
00000000003b9784	bl	0x57505c ; symbol stub for: __ZNK2cs19csFormulaProperties12GetExactMassEv
00000000003b9788	ldr	d0, [x0]
00000000003b978c	fcmp	d0, #0.0
00000000003b9790	cset	w0, gt
00000000003b9794	b	0x3b9770
00000000003b9798	adrp	x0, 792 ; 0x6d1000
00000000003b979c	add	x0, x0, #0xa88
00000000003b97a0	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
00000000003b97a4	cbz	w0, 0x3b9724
00000000003b97a8	bl	__ZN17LocatableServiceTI18PhysicalPropertiesE10GetServiceEv
00000000003b97ac	mov	w8, #0x3e8
00000000003b97b0	adrp	x9, 792 ; 0x6d1000
00000000003b97b4	str	w8, [x9, #0xa80]
00000000003b97b8	adrp	x0, 792 ; 0x6d1000
00000000003b97bc	add	x0, x0, #0xa88
00000000003b97c0	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
00000000003b97c4	b	0x3b9724
00000000003b97c8	mov	x19, x0
00000000003b97cc	adrp	x0, 792 ; 0x6d1000
00000000003b97d0	add	x0, x0, #0xa88
00000000003b97d4	bl	0x575a28 ; symbol stub for: ___cxa_guard_abort
00000000003b97d8	mov	x0, x19
00000000003b97dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

