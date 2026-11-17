# 类反汇编规范：`VersionInfoMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `VersionInfoMac::VersionInfoMac()` | 1 | Trivial/Inline |
| `VersionInfoMac::VersionInfoMac()` | 32 | Medium |
| `VersionInfoMac::GetPreferenceSectionName() const` | 41 | Complex |
| `VersionInfoMac::GetActivateString() const` | 4 | Trivial/Inline |
| `VersionInfoMac::~VersionInfoMac()` | 1 | Trivial/Inline |
| `VersionInfoMac::~VersionInfoMac()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `VersionInfoMac::GetPreferenceSectionName() const`

- **符号原名**：`__ZNK14VersionInfoMac24GetPreferenceSectionNameEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
000000000009a354	sub	sp, sp, #0x40
000000000009a358	stp	x20, x19, [sp, #0x20]
000000000009a35c	stp	x29, x30, [sp, #0x30]
000000000009a360	add	x29, sp, #0x30
000000000009a364	mov	x20, x0
000000000009a368	mov	x19, x8
000000000009a36c	add	x1, x0, #0x50
000000000009a370	adrp	x0, 1404 ; 0x616000
000000000009a374	add	x0, x0, #0xf9f ; literal pool for: "ChemDraw"
000000000009a378	add	x8, sp, #0x8
000000000009a37c	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000009a380	ldr	x8, [x20, #0x20]!
000000000009a384	ldrb	w9, [x20, #0x17]
000000000009a388	sxtb	w10, w9
000000000009a38c	ldr	x11, [x20, #0x8]
000000000009a390	cmp	w10, #0x0
000000000009a394	csel	x1, x8, x20, lt
000000000009a398	csel	x2, x11, x9, lt
000000000009a39c	add	x0, sp, #0x8
000000000009a3a0	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000009a3a4	ldr	q0, [x0]
000000000009a3a8	str	q0, [x19]
000000000009a3ac	ldr	x8, [x0, #0x10]
000000000009a3b0	str	x8, [x19, #0x10]
000000000009a3b4	stp	xzr, xzr, [x0, #0x8]
000000000009a3b8	str	xzr, [x0]
000000000009a3bc	ldrsb	w8, [sp, #0x1f]
000000000009a3c0	tbz	w8, #0x1f, 0x9a3cc
000000000009a3c4	ldr	x0, [sp, #0x8]
000000000009a3c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009a3cc	ldp	x29, x30, [sp, #0x30]
000000000009a3d0	ldp	x20, x19, [sp, #0x20]
000000000009a3d4	add	sp, sp, #0x40
000000000009a3d8	ret
000000000009a3dc	mov	x19, x0
000000000009a3e0	ldrsb	w8, [sp, #0x1f]
000000000009a3e4	tbz	w8, #0x1f, 0x9a3f0
000000000009a3e8	ldr	x0, [sp, #0x8]
000000000009a3ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009a3f0	mov	x0, x19
000000000009a3f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `VersionInfoMac::VersionInfoMac()`

- **符号原名**：`__ZN14VersionInfoMacC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
000000000009a254	sub	sp, sp, #0x40
000000000009a258	stp	x20, x19, [sp, #0x20]
000000000009a25c	stp	x29, x30, [sp, #0x30]
000000000009a260	add	x29, sp, #0x30
000000000009a264	mov	x19, x0
000000000009a268	bl	__ZN11VersionInfoC2Ev
000000000009a26c	adrp	x8, 1510 ; 0x680000
000000000009a270	add	x8, x8, #0x250
000000000009a274	str	x8, [x0]
000000000009a278	adrp	x1, 1404 ; 0x616000
000000000009a27c	add	x1, x1, #0xf9f ; literal pool for: "ChemDraw"
000000000009a280	add	x0, sp, #0x8
000000000009a284	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009a288	add	x20, x19, #0x8
000000000009a28c	ldrsb	w8, [x19, #0x1f]
000000000009a290	tbz	w8, #0x1f, 0x9a29c
000000000009a294	ldr	x0, [x20]
000000000009a298	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009a29c	ldur	q0, [sp, #0x8]
000000000009a2a0	str	q0, [x20]
000000000009a2a4	ldr	x8, [sp, #0x18]
000000000009a2a8	str	x8, [x20, #0x10]
000000000009a2ac	mov	x0, x19
000000000009a2b0	ldp	x29, x30, [sp, #0x30]
000000000009a2b4	ldp	x20, x19, [sp, #0x20]
000000000009a2b8	add	sp, sp, #0x40
000000000009a2bc	ret
000000000009a2c0	mov	x20, x0
000000000009a2c4	mov	x0, x19
000000000009a2c8	bl	__ZN11VersionInfoD2Ev
000000000009a2cc	mov	x0, x20
000000000009a2d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `VersionInfoMac::~VersionInfoMac()`

- **符号原名**：`__ZN14VersionInfoMacD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000009a40c	stp	x29, x30, [sp, #-0x10]!
000000000009a410	mov	x29, sp
000000000009a414	bl	__ZN11VersionInfoD2Ev
000000000009a418	ldp	x29, x30, [sp], #0x10
000000000009a41c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

