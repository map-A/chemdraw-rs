# 类反汇编规范：`ABASBase`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ABASBase::GetDriverVersion()` | 74 | Complex |
| `ABASBase::ABASBase(ccMoleculeOrReaction const&, bool, ccSearchOptions const&, Target_Common*, unsigned short, csTimeout_Base*, bool)` | 48 | Complex |
| `ABASBase::ssMatches(ccMoleculeOrReaction const&, bool (*)(AbasHitMapPerComponent const&, void*), void*, ccSet const*, ccSet const*, bool)` | 2 | Trivial/Inline |
| `ABASBase::ssMatches(ccAbasTargetInfo const&, bool (*)(AbasHitMapPerComponent const&, void*), void*, ccSet const*, ccSet const*, bool)` | 2 | Trivial/Inline |
| `ABASBase::ABASBase(ccMoleculeOrReaction const&, bool, ccSearchOptions const&, Target_Common*, unsigned short, csTimeout_Base*, bool)` | 1 | Trivial/Inline |
| `ABASBase::~ABASBase()` | 15 | Medium |
| `ABASBase::~ABASBase()` | 1 | Trivial/Inline |
| `ABASBase::~ABASBase()` | 5 | Medium |
| `ABASBase::GetHitMap() const` | 3 | Trivial/Inline |
| `ABASBase::ChangeDomainOfTarget(ccSet const&, ccSet const&)` | 17 | Medium |
| `ABASBase::GetDomainOfTarget(ccSet&, ccSet&) const` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ABASBase::GetDriverVersion()`

- **符号原名**：`__ZN8ABASBase16GetDriverVersionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
00000000005eeff0	sub	sp, sp, #0x70
00000000005eeff4	stp	x20, x19, [sp, #0x50]
00000000005eeff8	stp	x29, x30, [sp, #0x60]
00000000005eeffc	add	x29, sp, #0x60
00000000005ef000	mov	x19, x8
00000000005ef004	adrp	x8, 1016 ; 0x9e7000
00000000005ef008	add	x8, x8, #0xe86
00000000005ef00c	ldrh	w0, [x8]
00000000005ef010	add	x8, sp, #0x18
00000000005ef014	mov	x1, #0x0
00000000005ef018	bl	__ZN2cs8NumToStrEiPKc
00000000005ef01c	add	x0, sp, #0x18
00000000005ef020	mov	w1, #0x2f
00000000005ef024	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000005ef028	ldur	q0, [sp, #0x18]
00000000005ef02c	str	q0, [sp, #0x30]
00000000005ef030	ldr	x8, [sp, #0x28]
00000000005ef034	str	x8, [sp, #0x40]
00000000005ef038	stp	xzr, xzr, [sp, #0x20]
00000000005ef03c	str	xzr, [sp, #0x18]
00000000005ef040	adrp	x1, 837 ; 0x934000
00000000005ef044	add	x1, x1, #0x479 ; literal pool for: "08.10.22"
00000000005ef048	mov	x20, sp
00000000005ef04c	mov	x0, sp
00000000005ef050	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005ef054	ldrb	w8, [sp, #0x17]
00000000005ef058	sxtb	w9, w8
00000000005ef05c	ldp	x10, x11, [sp]
00000000005ef060	cmp	w9, #0x0
00000000005ef064	csel	x1, x10, x20, lt
00000000005ef068	csel	x2, x11, x8, lt
00000000005ef06c	add	x0, sp, #0x30
00000000005ef070	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000005ef074	ldr	q0, [x0]
00000000005ef078	str	q0, [x19]
00000000005ef07c	ldr	x8, [x0, #0x10]
00000000005ef080	str	x8, [x19, #0x10]
00000000005ef084	stp	xzr, xzr, [x0, #0x8]
00000000005ef088	str	xzr, [x0]
00000000005ef08c	ldrsb	w8, [sp, #0x17]
00000000005ef090	tbz	w8, #0x1f, 0x5ef09c
00000000005ef094	ldr	x0, [sp]
00000000005ef098	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ef09c	ldrsb	w8, [sp, #0x47]
00000000005ef0a0	tbz	w8, #0x1f, 0x5ef0ac
00000000005ef0a4	ldr	x0, [sp, #0x30]
00000000005ef0a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ef0ac	ldrsb	w8, [sp, #0x2f]
00000000005ef0b0	tbz	w8, #0x1f, 0x5ef0bc
00000000005ef0b4	ldr	x0, [sp, #0x18]
00000000005ef0b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ef0bc	ldp	x29, x30, [sp, #0x60]
00000000005ef0c0	ldp	x20, x19, [sp, #0x50]
00000000005ef0c4	add	sp, sp, #0x70
00000000005ef0c8	ret
00000000005ef0cc	mov	x19, x0
00000000005ef0d0	ldrsb	w8, [sp, #0x17]
00000000005ef0d4	tbz	w8, #0x1f, 0x5ef0e8
00000000005ef0d8	ldr	x0, [sp]
00000000005ef0dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ef0e0	b	0x5ef0e8
00000000005ef0e4	mov	x19, x0
00000000005ef0e8	ldrsb	w8, [sp, #0x47]
00000000005ef0ec	tbz	w8, #0x1f, 0x5ef100
00000000005ef0f0	ldr	x0, [sp, #0x30]
00000000005ef0f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ef0f8	b	0x5ef100
00000000005ef0fc	mov	x19, x0
00000000005ef100	ldrsb	w8, [sp, #0x2f]
00000000005ef104	tbz	w8, #0x1f, 0x5ef110
00000000005ef108	ldr	x0, [sp, #0x18]
00000000005ef10c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ef110	mov	x0, x19
00000000005ef114	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ABASBase::ABASBase(ccMoleculeOrReaction const&, bool, ccSearchOptions const&, Target_Common*, unsigned short, csTimeout_Base*, bool)`

- **符号原名**：`__ZN8ABASBaseC2ERK20ccMoleculeOrReactionbRK15ccSearchOptionsP13Target_CommontP14csTimeout_Baseb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
00000000005f2b48	stp	x28, x27, [sp, #-0x60]!
00000000005f2b4c	stp	x26, x25, [sp, #0x10]
00000000005f2b50	stp	x24, x23, [sp, #0x20]
00000000005f2b54	stp	x22, x21, [sp, #0x30]
00000000005f2b58	stp	x20, x19, [sp, #0x40]
00000000005f2b5c	stp	x29, x30, [sp, #0x50]
00000000005f2b60	add	x29, sp, #0x50
00000000005f2b64	mov	x20, x7
00000000005f2b68	mov	x21, x6
00000000005f2b6c	mov	x22, x5
00000000005f2b70	mov	x23, x4
00000000005f2b74	mov	x24, x3
00000000005f2b78	mov	x26, x2
00000000005f2b7c	mov	x27, x1
00000000005f2b80	mov	x19, x0
00000000005f2b84	bl	__ZN8ccObjectC2Ev
00000000005f2b88	adrp	x8, 987 ; 0x9cd000
00000000005f2b8c	add	x8, x8, #0xb38
00000000005f2b90	str	x8, [x0]
00000000005f2b94	mov	w0, #0x200
00000000005f2b98	bl	0x889298 ; symbol stub for: __Znwm
00000000005f2b9c	mov	x25, x0
00000000005f2ba0	mov	x1, x27
00000000005f2ba4	mov	x2, x26
00000000005f2ba8	mov	x3, x24
00000000005f2bac	mov	x4, x23
00000000005f2bb0	mov	x5, x22
00000000005f2bb4	mov	x6, x21
00000000005f2bb8	mov	x7, x20
00000000005f2bbc	bl	__ZN5ABASIC2ERK20ccMoleculeOrReactionbRK15ccSearchOptionsP13Target_CommontP14csTimeout_Baseb
00000000005f2bc0	str	x25, [x19, #0x18]
00000000005f2bc4	mov	x0, x19
00000000005f2bc8	ldp	x29, x30, [sp, #0x50]
00000000005f2bcc	ldp	x20, x19, [sp, #0x40]
00000000005f2bd0	ldp	x22, x21, [sp, #0x30]
00000000005f2bd4	ldp	x24, x23, [sp, #0x20]
00000000005f2bd8	ldp	x26, x25, [sp, #0x10]
00000000005f2bdc	ldp	x28, x27, [sp], #0x60
00000000005f2be0	ret
00000000005f2be4	mov	x20, x0
00000000005f2be8	mov	x0, x25
00000000005f2bec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005f2bf0	b	0x5f2bf8
00000000005f2bf4	mov	x20, x0
00000000005f2bf8	mov	x0, x19
00000000005f2bfc	bl	__ZN8ccObjectD2Ev
00000000005f2c00	mov	x0, x20
00000000005f2c04	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ABASBase::ChangeDomainOfTarget(ccSet const&, ccSet const&)`

- **符号原名**：`__ZN8ABASBase20ChangeDomainOfTargetERK5ccSetS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
0000000000607438	stp	x20, x19, [sp, #-0x20]!
000000000060743c	stp	x29, x30, [sp, #0x10]
0000000000607440	add	x29, sp, #0x10
0000000000607444	mov	x19, x2
0000000000607448	ldr	x20, [x0, #0x18]
000000000060744c	add	x0, x20, #0x90
0000000000607450	bl	__ZN5ccSetaSERKS_
0000000000607454	add	x0, x20, #0xe8
0000000000607458	mov	x1, x19
000000000060745c	bl	__ZN5ccSetaSERKS_
0000000000607460	mov	w8, #0x101
0000000000607464	strh	w8, [x20, #0x140]
0000000000607468	mov	w8, #0x1
000000000060746c	strb	w8, [x20, #0x1f1]
0000000000607470	ldp	x29, x30, [sp, #0x10]
0000000000607474	ldp	x20, x19, [sp], #0x20
0000000000607478	ret
```

### `ABASBase::~ABASBase()`

- **符号原名**：`__ZN8ABASBaseD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000006073d8	stp	x20, x19, [sp, #-0x20]!
00000000006073dc	stp	x29, x30, [sp, #0x10]
00000000006073e0	add	x29, sp, #0x10
00000000006073e4	mov	x19, x0
00000000006073e8	adrp	x8, 966 ; 0x9cd000
00000000006073ec	add	x8, x8, #0xb38
00000000006073f0	str	x8, [x0]
00000000006073f4	ldr	x0, [x0, #0x18]
00000000006073f8	cbz	x0, 0x607404
00000000006073fc	bl	__ZN5ABASID2Ev
0000000000607400	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000607404	mov	x0, x19
0000000000607408	ldp	x29, x30, [sp, #0x10]
000000000060740c	ldp	x20, x19, [sp], #0x20
0000000000607410	b	__ZN8ccObjectD2Ev
```

### `ABASBase::GetDomainOfTarget(ccSet&, ccSet&) const`

- **符号原名**：`__ZNK8ABASBase17GetDomainOfTargetER5ccSetS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000060747c	stp	x20, x19, [sp, #-0x20]!
0000000000607480	stp	x29, x30, [sp, #0x10]
0000000000607484	add	x29, sp, #0x10
0000000000607488	mov	x19, x2
000000000060748c	mov	x8, x1
0000000000607490	ldr	x20, [x0, #0x18]
0000000000607494	add	x1, x20, #0x90
0000000000607498	mov	x0, x8
000000000060749c	bl	__ZN5ccSetaSERKS_
00000000006074a0	add	x1, x20, #0xe8
00000000006074a4	mov	x0, x19
00000000006074a8	ldp	x29, x30, [sp, #0x10]
00000000006074ac	ldp	x20, x19, [sp], #0x20
00000000006074b0	b	__ZN5ccSetaSERKS_
```

### `ABASBase::~ABASBase()`

- **符号原名**：`__ZN8ABASBaseD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000607418	stp	x29, x30, [sp, #-0x10]!
000000000060741c	mov	x29, sp
0000000000607420	bl	__ZN8ABASBaseD2Ev
0000000000607424	ldp	x29, x30, [sp], #0x10
0000000000607428	b	0x889280 ; symbol stub for: __ZdlPv
```

