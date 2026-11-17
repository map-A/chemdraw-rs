# 类反汇编规范：`FragmentEnvironmentScreenGenerator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FragmentEnvironmentScreenGenerator::FragmentEnvironmentScreenGenerator(ccMolecule const&, int, ccEffectiveBondType::Theme, std::__1::vector<unsigned int, std::__1::allocator<unsigned int>>*, void (*)(void const*, FragmentEnvironmentScreenGenerator::OneFeCodePacket const&), void const*, unsigned int, unsigned int, unsigned short, std::__1::vector<ccBondCode, std::__1::allocator<ccBondCode>> const*, int)` | 48 | Complex |
| `FragmentEnvironmentScreenGenerator::FragmentEnvironmentScreenGenerator(ccMolecule const&, int, ccEffectiveBondType::Theme, std::__1::vector<unsigned int, std::__1::allocator<unsigned int>>*, void (*)(void const*, FragmentEnvironmentScreenGenerator::OneFeCodePacket const&), void const*, unsigned int, unsigned int, unsigned short, std::__1::vector<ccBondCode, std::__1::allocator<ccBondCode>> const*, int)` | 9 | Medium |
| `FragmentEnvironmentScreenGenerator::~FragmentEnvironmentScreenGenerator()` | 12 | Medium |
| `FragmentEnvironmentScreenGenerator::~FragmentEnvironmentScreenGenerator()` | 1 | Trivial/Inline |
| `FragmentEnvironmentScreenGenerator::SetMaxFragmentSize(int)` | 3 | Trivial/Inline |
| `FragmentEnvironmentScreenGenerator::GetMaxFragmentSize() const` | 3 | Trivial/Inline |
| `FragmentEnvironmentScreenGenerator::Make_FE_Screen()` | 2 | Trivial/Inline |
| `FragmentEnvironmentScreenGenerator::Describe_FE(FragmentEnvironmentScreenGenerator::OneFeCodePacket const&) const` | 2 | Trivial/Inline |
| `FragmentEnvironmentScreenGenerator::SimplifyFeString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)` | 2 | Trivial/Inline |
| `FragmentEnvironmentScreenGenerator::GetOddAromaticAnalysis(ccSet&, ccSet&) const` | 14 | Medium |
| `FragmentEnvironmentScreenGenerator::TimedOut() const` | 3 | Trivial/Inline |
| `FragmentEnvironmentScreenGenerator::OneFeCodePacket::~OneFeCodePacket()` | 14 | Medium |
| `FragmentEnvironmentScreenGenerator::OneFeCodePacket::OneFeCodePacket()` | 34 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FragmentEnvironmentScreenGenerator::FragmentEnvironmentScreenGenerator(ccMolecule const&, int, ccEffectiveBondType::Theme, std::__1::vector<unsigned int, std::__1::allocator<unsigned int>>*, void (*)(void const*, FragmentEnvironmentScreenGenerator::OneFeCodePacket const&), void const*, unsigned int, unsigned int, unsigned short, std::__1::vector<ccBondCode, std::__1::allocator<ccBondCode>> const*, int)`

- **符号原名**：`__ZN34FragmentEnvironmentScreenGeneratorC2ERK10ccMoleculeiN19ccEffectiveBondType5ThemeEPNSt3__16vectorIjNS5_9allocatorIjEEEEPFvPKvRKNS_15OneFeCodePacketEESC_jjtPKNS6_I10ccBondCodeNS7_ISI_EEEEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
000000000039db34	sub	sp, sp, #0xa0
000000000039db38	stp	x28, x27, [sp, #0x40]
000000000039db3c	stp	x26, x25, [sp, #0x50]
000000000039db40	stp	x24, x23, [sp, #0x60]
000000000039db44	stp	x22, x21, [sp, #0x70]
000000000039db48	stp	x20, x19, [sp, #0x80]
000000000039db4c	stp	x29, x30, [sp, #0x90]
000000000039db50	add	x29, sp, #0x90
000000000039db54	mov	x21, x7
000000000039db58	stp	x5, x6, [sp, #0x30]
000000000039db5c	str	x4, [sp, #0x28]
000000000039db60	mov	x25, x3
000000000039db64	mov	x26, x2
000000000039db68	mov	x27, x1
000000000039db6c	mov	x19, x0
000000000039db70	ldr	w28, [x29, #0x10]
000000000039db74	ldrh	w22, [x29, #0x14]
000000000039db78	ldr	x23, [x29, #0x18]
000000000039db7c	ldr	w24, [x29, #0x20]
000000000039db80	mov	w0, #0x5e8
000000000039db84	bl	0x889298 ; symbol stub for: __Znwm
000000000039db88	mov	x20, x0
000000000039db8c	str	w24, [sp, #0x18]
000000000039db90	str	x23, [sp, #0x10]
000000000039db94	strh	w22, [sp, #0x8]
000000000039db98	stp	w21, w28, [sp]
000000000039db9c	mov	x1, x19
000000000039dba0	mov	x2, x27
000000000039dba4	mov	x3, x26
000000000039dba8	mov	x4, x25
000000000039dbac	ldp	x5, x6, [sp, #0x28]
000000000039dbb0	ldr	x7, [sp, #0x38]
000000000039dbb4	bl	__ZN5FesgiC2EP34FragmentEnvironmentScreenGeneratorRK10ccMoleculeiN19ccEffectiveBondType5ThemeEPNSt3__16vectorIjNS7_9allocatorIjEEEEPFvPKvRKNS0_15OneFeCodePacketEESE_jjtPKNS8_I10ccBondCodeNS9_ISK_EEEEi
000000000039dbb8	str	x20, [x19]
000000000039dbbc	mov	x0, x19
000000000039dbc0	ldp	x29, x30, [sp, #0x90]
000000000039dbc4	ldp	x20, x19, [sp, #0x80]
000000000039dbc8	ldp	x22, x21, [sp, #0x70]
000000000039dbcc	ldp	x24, x23, [sp, #0x60]
000000000039dbd0	ldp	x26, x25, [sp, #0x50]
000000000039dbd4	ldp	x28, x27, [sp, #0x40]
000000000039dbd8	add	sp, sp, #0xa0
000000000039dbdc	ret
000000000039dbe0	mov	x19, x0
000000000039dbe4	mov	x0, x20
000000000039dbe8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000039dbec	mov	x0, x19
000000000039dbf0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `FragmentEnvironmentScreenGenerator::OneFeCodePacket::OneFeCodePacket()`

- **符号原名**：`__ZN34FragmentEnvironmentScreenGenerator15OneFeCodePacketC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000003a0a94	stp	x22, x21, [sp, #-0x30]!
00000000003a0a98	stp	x20, x19, [sp, #0x10]
00000000003a0a9c	stp	x29, x30, [sp, #0x20]
00000000003a0aa0	add	x29, sp, #0x20
00000000003a0aa4	mov	x20, x0
00000000003a0aa8	str	wzr, [x0, #0x14]
00000000003a0aac	strh	wzr, [x0, #0x18]
00000000003a0ab0	add	x19, x0, #0x20
00000000003a0ab4	stp	xzr, xzr, [x0]
00000000003a0ab8	strb	wzr, [x0, #0x10]
00000000003a0abc	mov	x0, x19
00000000003a0ac0	mov	w1, #-0x1
00000000003a0ac4	bl	__ZN5ccSetC1Ei
00000000003a0ac8	add	x21, x20, #0x78
00000000003a0acc	mov	x0, x21
00000000003a0ad0	mov	w1, #-0x1
00000000003a0ad4	bl	__ZN5ccSetC1Ei
00000000003a0ad8	add	x0, x20, #0xd0
00000000003a0adc	mov	w1, #-0x1
00000000003a0ae0	bl	__ZN5ccSetC1Ei
00000000003a0ae4	mov	x0, x20
00000000003a0ae8	ldp	x29, x30, [sp, #0x20]
00000000003a0aec	ldp	x20, x19, [sp, #0x10]
00000000003a0af0	ldp	x22, x21, [sp], #0x30
00000000003a0af4	ret
00000000003a0af8	mov	x20, x0
00000000003a0afc	mov	x0, x21
00000000003a0b00	bl	__ZN5ccSetD1Ev
00000000003a0b04	b	0x3a0b0c
00000000003a0b08	mov	x20, x0
00000000003a0b0c	mov	x0, x19
00000000003a0b10	bl	__ZN5ccSetD1Ev
00000000003a0b14	mov	x0, x20
00000000003a0b18	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `FragmentEnvironmentScreenGenerator::GetOddAromaticAnalysis(ccSet&, ccSet&) const`

- **符号原名**：`__ZNK34FragmentEnvironmentScreenGenerator22GetOddAromaticAnalysisER5ccSetS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000039e36c	stp	x20, x19, [sp, #-0x20]!
000000000039e370	stp	x29, x30, [sp, #0x10]
000000000039e374	add	x29, sp, #0x10
000000000039e378	mov	x19, x2
000000000039e37c	mov	x8, x1
000000000039e380	ldr	x20, [x0]
000000000039e384	add	x1, x20, #0x68
000000000039e388	mov	x0, x8
000000000039e38c	bl	__ZN5ccSetaSERKS_
000000000039e390	add	x1, x20, #0xc0
000000000039e394	mov	x0, x19
000000000039e398	ldp	x29, x30, [sp, #0x10]
000000000039e39c	ldp	x20, x19, [sp], #0x20
000000000039e3a0	b	__ZN5ccSetaSERKS_
```

### `FragmentEnvironmentScreenGenerator::OneFeCodePacket::~OneFeCodePacket()`

- **符号原名**：`__ZN34FragmentEnvironmentScreenGenerator15OneFeCodePacketD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000039f278	stp	x20, x19, [sp, #-0x20]!
000000000039f27c	stp	x29, x30, [sp, #0x10]
000000000039f280	add	x29, sp, #0x10
000000000039f284	mov	x19, x0
000000000039f288	add	x0, x0, #0xd0
000000000039f28c	bl	__ZN5ccSetD1Ev
000000000039f290	add	x0, x19, #0x78
000000000039f294	bl	__ZN5ccSetD1Ev
000000000039f298	add	x0, x19, #0x20
000000000039f29c	bl	__ZN5ccSetD1Ev
000000000039f2a0	mov	x0, x19
000000000039f2a4	ldp	x29, x30, [sp, #0x10]
000000000039f2a8	ldp	x20, x19, [sp], #0x20
000000000039f2ac	ret
```

### `FragmentEnvironmentScreenGenerator::~FragmentEnvironmentScreenGenerator()`

- **符号原名**：`__ZN34FragmentEnvironmentScreenGeneratorD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000039dc3c	stp	x20, x19, [sp, #-0x20]!
000000000039dc40	stp	x29, x30, [sp, #0x10]
000000000039dc44	add	x29, sp, #0x10
000000000039dc48	mov	x19, x0
000000000039dc4c	ldr	x0, [x0]
000000000039dc50	cbz	x0, 0x39dc5c
000000000039dc54	bl	__ZN5FesgiD2Ev
000000000039dc58	bl	0x889280 ; symbol stub for: __ZdlPv
000000000039dc5c	mov	x0, x19
000000000039dc60	ldp	x29, x30, [sp, #0x10]
000000000039dc64	ldp	x20, x19, [sp], #0x20
000000000039dc68	ret
```

### `FragmentEnvironmentScreenGenerator::FragmentEnvironmentScreenGenerator(ccMolecule const&, int, ccEffectiveBondType::Theme, std::__1::vector<unsigned int, std::__1::allocator<unsigned int>>*, void (*)(void const*, FragmentEnvironmentScreenGenerator::OneFeCodePacket const&), void const*, unsigned int, unsigned int, unsigned short, std::__1::vector<ccBondCode, std::__1::allocator<ccBondCode>> const*, int)`

- **符号原名**：`__ZN34FragmentEnvironmentScreenGeneratorC1ERK10ccMoleculeiN19ccEffectiveBondType5ThemeEPNSt3__16vectorIjNS5_9allocatorIjEEEEPFvPKvRKNS_15OneFeCodePacketEESC_jjtPKNS6_I10ccBondCodeNS7_ISI_EEEEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
000000000039dc18	ldr	w8, [sp]
000000000039dc1c	ldr	w9, [sp, #0x10]
000000000039dc20	ldr	x10, [sp, #0x8]
000000000039dc24	ldrh	w11, [sp, #0x4]
000000000039dc28	strh	w11, [sp, #0x4]
000000000039dc2c	str	x10, [sp, #0x8]
000000000039dc30	str	w9, [sp, #0x10]
000000000039dc34	str	w8, [sp]
000000000039dc38	b	__ZN34FragmentEnvironmentScreenGeneratorC2ERK10ccMoleculeiN19ccEffectiveBondType5ThemeEPNSt3__16vectorIjNS5_9allocatorIjEEEEPFvPKvRKNS_15OneFeCodePacketEESC_jjtPKNS6_I10ccBondCodeNS7_ISI_EEEEi
```

