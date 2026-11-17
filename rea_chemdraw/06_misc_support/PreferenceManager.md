# 类反汇编规范：`PreferenceManager`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：57

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PreferenceManager::EntryDefinition::~EntryDefinition()` | 14 | Medium |
| `PreferenceManager::PreferenceManager()` | 7 | Medium |
| `PreferenceManager::Initialize()` | 108 | Complex |
| `PreferenceManager::WriteBoolean(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 28 | Medium |
| `PreferenceManager::WriteVariant(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDVariant const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 32 | Medium |
| `PreferenceManager::WriteInteger(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 28 | Medium |
| `PreferenceManager::WriteDouble(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 27 | Medium |
| `PreferenceManager::WriteString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 28 | Medium |
| `PreferenceManager::FindOrCreateEntry(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 220 | Complex |
| `PreferenceManager::Entry::GetValue() const` | 1 | Trivial/Inline |
| `PreferenceManager::Entry::SetValue(CDVariant const&)` | 5 | Medium |
| `PreferenceManager::Entry::GetKey() const` | 2 | Trivial/Inline |
| `PreferenceManager::Entry::GetSection() const` | 2 | Trivial/Inline |
| `PreferenceManager::WriteVariantList(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<CDVariant, std::__1::allocator<CDVariant>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 6 | Medium |
| `PreferenceManager::WriteFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CwFile const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 6 | Medium |
| `PreferenceManager::WriteFileList(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<CwFile, std::__1::allocator<CwFile>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 6 | Medium |
| `PreferenceManager::ReadBoolean(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 26 | Medium |
| `PreferenceManager::ReadVariant(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 13 | Medium |
| `PreferenceManager::ReadInteger(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 26 | Medium |
| `PreferenceManager::ReadDouble(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 28 | Medium |
| `PreferenceManager::ReadString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 26 | Medium |
| `PreferenceManager::Entry::GetDefaultValue() const` | 2 | Trivial/Inline |
| `PreferenceManager::ReadVariantList(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 3 | Trivial/Inline |
| `PreferenceManager::ReadFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 3 | Trivial/Inline |
| `PreferenceManager::ReadFileList(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 3 | Trivial/Inline |
| `PreferenceManager::ReadBooleanDefaulted(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 42 | Complex |
| `PreferenceManager::ReadVariantDefaulted(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDVariant const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 14 | Medium |
| `PreferenceManager::ReadIntegerDefaulted(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 42 | Complex |
| `PreferenceManager::ReadDoubleDefaulted(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 43 | Complex |
| `PreferenceManager::ReadStringDefaulted(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 44 | Complex |
| `PreferenceManager::DeleteValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 36 | Complex |
| `PreferenceManager::EntryKeyFromKeyAndSection(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 85 | Complex |
| `PreferenceManager::HasValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 42 | Complex |
| `PreferenceManager::GetDefaultValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 28 | Medium |
| `PreferenceManager::GetMinValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 28 | Medium |
| `PreferenceManager::Entry::GetMinValue() const` | 2 | Trivial/Inline |
| `PreferenceManager::GetMaxValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 28 | Medium |
| `PreferenceManager::Entry::GetMaxValue() const` | 2 | Trivial/Inline |
| `PreferenceManager::Reload()` | 12 | Medium |
| `PreferenceManager::Entry::Entry(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `PreferenceManager::Entry::Entry(PreferenceManager::EntryDefinition const&)` | 1 | Trivial/Inline |
| `PreferenceManager::Entry::~Entry()` | 22 | Medium |
| `PreferenceManager::WriteVariantListSelf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<CDVariant, std::__1::allocator<CDVariant>> const&)` | 36 | Complex |
| `PreferenceManager::WriteVariantListWithSeparator(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<CDVariant, std::__1::allocator<CDVariant>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 71 | Complex |
| `PreferenceManager::ReadVariantListSelf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 36 | Complex |
| `PreferenceManager::ReadVariantListWithSeparator(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 73 | Complex |
| `PreferenceManager::WriteFileSelf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CwFile const&)` | 43 | Complex |
| `PreferenceManager::WriteFileListSelf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<CwFile, std::__1::allocator<CwFile>> const&)` | 106 | Complex |
| `PreferenceManager::ReadFileSelf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 39 | Complex |
| `PreferenceManager::ReadFileListSelf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 109 | Complex |
| `PreferenceManager::Entry::Entry(PreferenceManager::EntryDefinition const&)` | 58 | Complex |
| `PreferenceManager::Entry::Entry(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 71 | Complex |
| `PreferenceManager::Entry::Entry(PreferenceManager::Entry const&)` | 74 | Complex |
| `PreferenceManager::EntryDefinition* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<PreferenceManager::EntryDefinition>, PreferenceManager::EntryDefinition const*, PreferenceManager::EntryDefinition const*, PreferenceManager::EntryDefinition*>(std::__1::allocator<PreferenceManager::EntryDefinition>&, PreferenceManager::EntryDefinition const*, PreferenceManager::EntryDefinition const*, PreferenceManager::EntryDefinition*)` | 42 | Complex |
| `PreferenceManager::Entry::Entry(PreferenceManager::Entry&&)` | 58 | Complex |
| `PreferenceManager::~PreferenceManager()` | 1 | Trivial/Inline |
| `PreferenceManager::~PreferenceManager()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PreferenceManager::FindOrCreateEntry(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager17FindOrCreateEntryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：220 行

```asm
000000000034d19c	stp	x28, x27, [sp, #-0x50]!
000000000034d1a0	stp	x24, x23, [sp, #0x10]
000000000034d1a4	stp	x22, x21, [sp, #0x20]
000000000034d1a8	stp	x20, x19, [sp, #0x30]
000000000034d1ac	stp	x29, x30, [sp, #0x40]
000000000034d1b0	add	x29, sp, #0x40
000000000034d1b4	sub	sp, sp, #0x2d0
000000000034d1b8	mov	x23, x2
000000000034d1bc	mov	x22, x1
000000000034d1c0	mov	x20, x0
000000000034d1c4	sub	x8, x29, #0x58
000000000034d1c8	bl	__ZNK17PreferenceManager25EntryKeyFromKeyAndSectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034d1cc	add	x19, x20, #0x8
000000000034d1d0	sub	x1, x29, #0x58
000000000034d1d4	mov	x0, x19
000000000034d1d8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17PreferenceManager5EntryEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE4findIS7_EENS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEERKT_
000000000034d1dc	mov	x21, x0
000000000034d1e0	add	x8, x20, #0x10
000000000034d1e4	cmp	x8, x0
000000000034d1e8	b.ne	0x34d318
000000000034d1ec	add	x0, sp, #0x168
000000000034d1f0	mov	x1, x22
000000000034d1f4	mov	x2, x23
000000000034d1f8	bl	__ZN17PreferenceManager5EntryC2ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_
000000000034d1fc	ldrb	w8, [x23, #0x17]
000000000034d200	sxtb	w9, w8
000000000034d204	ldr	x10, [x23, #0x8]
000000000034d208	cmp	w9, #0x0
000000000034d20c	csel	x8, x10, x8, lt
000000000034d210	cbz	x8, 0x34d348
000000000034d214	add	x21, sp, #0x168
000000000034d218	add	x1, x21, #0x48
000000000034d21c	add	x2, x21, #0x60
000000000034d220	ldr	x8, [x20]
000000000034d224	ldr	x9, [x8, #0x28]
000000000034d228	mov	x22, sp
000000000034d22c	mov	x8, sp
000000000034d230	mov	x0, x20
000000000034d234	blr	x9
000000000034d238	ldr	w8, [sp, #0x44]
000000000034d23c	add	x20, x21, #0x78
000000000034d240	cmp	w8, #0x0
000000000034d244	csel	x1, x20, x22, eq
000000000034d248	add	x0, sp, #0x168
000000000034d24c	bl	__ZN9CDVariantaSERKS_
000000000034d250	mov	x0, sp
000000000034d254	bl	__ZN9CDVariantD1Ev
000000000034d258	mov	x0, sp
000000000034d25c	sub	x1, x29, #0x58
000000000034d260	add	x2, sp, #0x168
000000000034d264	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17PreferenceManager5EntryEEC2B8ue170006IRS6_RS8_LPv0EEEOT_OT0_
000000000034d268	mov	x22, sp
000000000034d26c	mov	x1, sp
000000000034d270	mov	x2, sp
000000000034d274	mov	x0, x19
000000000034d278	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17PreferenceManager5EntryEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS7_S9_EEEEENSI_INS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
000000000034d27c	mov	x21, x0
000000000034d280	add	x19, x22, #0x18
000000000034d284	add	x0, x22, #0x120
000000000034d288	bl	__ZN9CDVariantD1Ev
000000000034d28c	add	x0, x22, #0xd8
000000000034d290	bl	__ZN9CDVariantD1Ev
000000000034d294	add	x0, x22, #0x90
000000000034d298	bl	__ZN9CDVariantD1Ev
000000000034d29c	ldrsb	w8, [sp, #0x8f]
000000000034d2a0	tbz	w8, #0x1f, 0x34d2ac
000000000034d2a4	ldr	x0, [sp, #0x78]
000000000034d2a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034d2ac	ldrsb	w8, [sp, #0x77]
000000000034d2b0	tbz	w8, #0x1f, 0x34d2bc
000000000034d2b4	ldr	x0, [sp, #0x60]
000000000034d2b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034d2bc	mov	x0, x19
000000000034d2c0	bl	__ZN9CDVariantD1Ev
000000000034d2c4	ldrsb	w8, [sp, #0x17]
000000000034d2c8	tbz	w8, #0x1f, 0x34d2d4
000000000034d2cc	ldr	x0, [sp]
000000000034d2d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034d2d4	add	x19, sp, #0x168
000000000034d2d8	add	x0, x19, #0x108
000000000034d2dc	bl	__ZN9CDVariantD1Ev
000000000034d2e0	add	x0, x19, #0xc0
000000000034d2e4	bl	__ZN9CDVariantD1Ev
000000000034d2e8	mov	x0, x20
000000000034d2ec	bl	__ZN9CDVariantD1Ev
000000000034d2f0	ldrsb	w8, [sp, #0x1df]
000000000034d2f4	tbz	w8, #0x1f, 0x34d300
000000000034d2f8	ldr	x0, [sp, #0x1c8]
000000000034d2fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034d300	ldrsb	w8, [sp, #0x1c7]
000000000034d304	tbz	w8, #0x1f, 0x34d310
000000000034d308	ldr	x0, [sp, #0x1b0]
000000000034d30c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034d310	add	x0, sp, #0x168
000000000034d314	bl	__ZN9CDVariantD1Ev
000000000034d318	ldursb	w8, [x29, #-0x41]
000000000034d31c	tbz	w8, #0x1f, 0x34d328
000000000034d320	ldur	x0, [x29, #-0x58]
000000000034d324	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034d328	add	x0, x21, #0x38
000000000034d32c	add	sp, sp, #0x2d0
000000000034d330	ldp	x29, x30, [sp, #0x40]
000000000034d334	ldp	x20, x19, [sp, #0x30]
000000000034d338	ldp	x22, x21, [sp, #0x20]
000000000034d33c	ldp	x24, x23, [sp, #0x10]
000000000034d340	ldp	x28, x27, [sp], #0x50
000000000034d344	ret
000000000034d348	adrp	x8, 899 ; 0x6d0000
000000000034d34c	add	x8, x8, #0xf70
000000000034d350	ldp	x21, x24, [x8]
000000000034d354	cmp	x21, x24
000000000034d358	b.eq	0x34d214
000000000034d35c	ldrb	w8, [x22, #0x17]
000000000034d360	sxtb	w9, w8
000000000034d364	cmp	w9, #0x0
000000000034d368	ldp	x10, x9, [x22]
000000000034d36c	csel	x23, x9, x8, lt
000000000034d370	csel	x22, x10, x22, lt
000000000034d374	ldr	x8, [x21, #0x8]
000000000034d378	cmp	x8, x23
000000000034d37c	b.ne	0x34d394
000000000034d380	ldr	x0, [x21]
000000000034d384	mov	x1, x22
000000000034d388	mov	x2, x23
000000000034d38c	bl	0x575e84 ; symbol stub for: _memcmp
000000000034d390	cbz	w0, 0x34d3a4
000000000034d394	add	x21, x21, #0xf8
000000000034d398	cmp	x21, x24
000000000034d39c	b.ne	0x34d374
000000000034d3a0	b	0x34d214
000000000034d3a4	mov	x0, sp
000000000034d3a8	mov	x1, x21
000000000034d3ac	bl	__ZN17PreferenceManager5EntryC2ERKNS_15EntryDefinitionE
000000000034d3b0	add	x21, sp, #0x168
000000000034d3b4	mov	x22, sp
000000000034d3b8	add	x0, sp, #0x168
000000000034d3bc	mov	x1, sp
000000000034d3c0	bl	__ZN9CDVariantaSERKS_
000000000034d3c4	add	x21, x21, #0x48
000000000034d3c8	add	x22, x22, #0x48
000000000034d3cc	ldrsb	w8, [sp, #0x1c7]
000000000034d3d0	tbz	w8, #0x1f, 0x34d3dc
000000000034d3d4	ldr	x0, [sp, #0x1b0]
000000000034d3d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034d3dc	ldr	q0, [x22]
000000000034d3e0	str	q0, [x21]
000000000034d3e4	ldr	x8, [x22, #0x10]
000000000034d3e8	str	x8, [x21, #0x10]
000000000034d3ec	strb	wzr, [sp, #0x5f]
000000000034d3f0	strb	wzr, [sp, #0x48]
000000000034d3f4	add	x21, sp, #0x168
000000000034d3f8	add	x22, x21, #0x60
000000000034d3fc	ldrsb	w8, [sp, #0x1df]
000000000034d400	tbz	w8, #0x1f, 0x34d40c
000000000034d404	ldr	x0, [sp, #0x1c8]
000000000034d408	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034d40c	ldr	q0, [sp, #0x60]
000000000034d410	str	q0, [x22]
000000000034d414	ldr	x8, [sp, #0x70]
000000000034d418	str	x8, [x22, #0x10]
000000000034d41c	strb	wzr, [sp, #0x77]
000000000034d420	strb	wzr, [sp, #0x60]
000000000034d424	add	x0, x21, #0x78
000000000034d428	mov	x22, sp
000000000034d42c	add	x21, x22, #0x78
000000000034d430	mov	x1, x21
000000000034d434	bl	__ZN9CDVariantaSERKS_
000000000034d438	add	x23, sp, #0x168
000000000034d43c	add	x0, x23, #0xc0
000000000034d440	add	x22, x22, #0xc0
000000000034d444	mov	x1, x22
000000000034d448	bl	__ZN9CDVariantaSERKS_
000000000034d44c	add	x0, x23, #0x108
000000000034d450	mov	x8, sp
000000000034d454	add	x23, x8, #0x108
000000000034d458	mov	x1, x23
000000000034d45c	bl	__ZN9CDVariantaSERKS_
000000000034d460	mov	x0, x23
000000000034d464	bl	__ZN9CDVariantD1Ev
000000000034d468	mov	x0, x22
000000000034d46c	bl	__ZN9CDVariantD1Ev
000000000034d470	mov	x0, x21
000000000034d474	bl	__ZN9CDVariantD1Ev
000000000034d478	ldrsb	w8, [sp, #0x77]
000000000034d47c	tbz	w8, #0x1f, 0x34d488
000000000034d480	ldr	x0, [sp, #0x60]
000000000034d484	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034d488	ldrsb	w8, [sp, #0x5f]
000000000034d48c	tbz	w8, #0x1f, 0x34d498
000000000034d490	ldr	x0, [sp, #0x48]
000000000034d494	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034d498	mov	x0, sp
000000000034d49c	bl	__ZN9CDVariantD1Ev
000000000034d4a0	b	0x34d214
000000000034d4a4	b	0x34d4dc
000000000034d4a8	mov	x19, x0
000000000034d4ac	mov	x0, sp
000000000034d4b0	bl	__ZN17PreferenceManager5EntryD1Ev
000000000034d4b4	b	0x34d4e0
000000000034d4b8	mov	x19, x0
000000000034d4bc	mov	x0, sp
000000000034d4c0	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17PreferenceManager5EntryEED1Ev
000000000034d4c4	b	0x34d4e0
000000000034d4c8	b	0x34d4dc
000000000034d4cc	mov	x19, x0
000000000034d4d0	mov	x0, sp
000000000034d4d4	bl	__ZN9CDVariantD1Ev
000000000034d4d8	b	0x34d4e0
000000000034d4dc	mov	x19, x0
000000000034d4e0	add	x0, sp, #0x168
000000000034d4e4	bl	__ZN17PreferenceManager5EntryD1Ev
000000000034d4e8	b	0x34d4f4
000000000034d4ec	b	0x34d4f0
000000000034d4f0	mov	x19, x0
000000000034d4f4	ldursb	w8, [x29, #-0x41]
000000000034d4f8	tbz	w8, #0x1f, 0x34d504
000000000034d4fc	ldur	x0, [x29, #-0x58]
000000000034d500	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034d504	mov	x0, x19
000000000034d508	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::ReadFileListSelf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager16ReadFileListSelfERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：109 行

```asm
000000000034e5a8	sub	sp, sp, #0x140
000000000034e5ac	stp	x26, x25, [sp, #0xf0]
000000000034e5b0	stp	x24, x23, [sp, #0x100]
000000000034e5b4	stp	x22, x21, [sp, #0x110]
000000000034e5b8	stp	x20, x19, [sp, #0x120]
000000000034e5bc	stp	x29, x30, [sp, #0x130]
000000000034e5c0	add	x29, sp, #0x130
000000000034e5c4	mov	x20, x2
000000000034e5c8	mov	x21, x1
000000000034e5cc	mov	x22, x0
000000000034e5d0	mov	x19, x8
000000000034e5d4	adrp	x1, 710 ; 0x614000
000000000034e5d8	add	x1, x1, #0xcff ; literal pool for: ""
000000000034e5dc	add	x0, sp, #0x20
000000000034e5e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000034e5e4	sub	x8, x29, #0x58
000000000034e5e8	add	x3, sp, #0x20
000000000034e5ec	mov	x0, x22
000000000034e5f0	mov	x1, x21
000000000034e5f4	mov	x2, x20
000000000034e5f8	mov	w4, #0x1
000000000034e5fc	bl	__ZN17PreferenceManager28ReadVariantListWithSeparatorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_i
000000000034e600	ldrsb	w8, [sp, #0x37]
000000000034e604	tbz	w8, #0x1f, 0x34e610
000000000034e608	ldr	x0, [sp, #0x20]
000000000034e60c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e610	stp	xzr, xzr, [x19]
000000000034e614	str	xzr, [x19, #0x10]
000000000034e618	ldp	x20, x22, [x29, #-0x58]
000000000034e61c	cmp	x20, x22
000000000034e620	b.eq	0x34e6b4
000000000034e624	add	x8, sp, #0x20
000000000034e628	add	x21, x8, #0x48
000000000034e62c	adrp	x23, 837 ; 0x693000
000000000034e630	add	x23, x23, #0x88
000000000034e634	add	x24, x23, #0x10
000000000034e638	add	x8, sp, #0x20
000000000034e63c	mov	x0, x20
000000000034e640	bl	__ZNK9CDVariant8AsStringEv
000000000034e644	ldrsb	w8, [sp, #0x37]
000000000034e648	tbnz	w8, #0x1f, 0x34e654
000000000034e64c	cbnz	w8, 0x34e660
000000000034e650	b	0x34e6a8
000000000034e654	ldp	x0, x25, [sp, #0x20]
000000000034e658	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e65c	cbz	x25, 0x34e6a8
000000000034e660	add	x8, sp, #0x8
000000000034e664	mov	x0, x20
000000000034e668	bl	__ZNK9CDVariant8AsStringEv
000000000034e66c	add	x0, sp, #0x20
000000000034e670	add	x1, sp, #0x8
000000000034e674	bl	__ZN6CwFileC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000034e678	add	x1, sp, #0x20
000000000034e67c	mov	x0, x19
000000000034e680	bl	__ZNSt3__16vectorI6CwFileNS_9allocatorIS1_EEE9push_backB8ue170006EOS1_
000000000034e684	str	x24, [sp, #0x20]
000000000034e688	mov	x0, x21
000000000034e68c	bl	__ZN16MacFileReferenceD1Ev
000000000034e690	add	x0, sp, #0x20
000000000034e694	bl	__ZN13FileInterfaceD2Ev
000000000034e698	ldrsb	w8, [sp, #0x1f]
000000000034e69c	tbz	w8, #0x1f, 0x34e6a8
000000000034e6a0	ldr	x0, [sp, #0x8]
000000000034e6a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e6a8	add	x20, x20, #0x48
000000000034e6ac	cmp	x20, x22
000000000034e6b0	b.ne	0x34e638
000000000034e6b4	sub	x8, x29, #0x58
000000000034e6b8	str	x8, [sp, #0x20]
000000000034e6bc	add	x0, sp, #0x20
000000000034e6c0	bl	__ZNSt3__16vectorI9CDVariantNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000034e6c4	ldp	x29, x30, [sp, #0x130]
000000000034e6c8	ldp	x20, x19, [sp, #0x120]
000000000034e6cc	ldp	x22, x21, [sp, #0x110]
000000000034e6d0	ldp	x24, x23, [sp, #0x100]
000000000034e6d4	ldp	x26, x25, [sp, #0xf0]
000000000034e6d8	add	sp, sp, #0x140
000000000034e6dc	ret
000000000034e6e0	mov	x20, x0
000000000034e6e4	ldrsb	w8, [sp, #0x37]
000000000034e6e8	tbz	w8, #0x1f, 0x34e754
000000000034e6ec	ldr	x0, [sp, #0x20]
000000000034e6f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e6f4	b	0x34e754
000000000034e6f8	mov	x20, x0
000000000034e6fc	add	x8, x23, #0x10
000000000034e700	str	x8, [sp, #0x20]
000000000034e704	mov	x0, x21
000000000034e708	bl	__ZN16MacFileReferenceD1Ev
000000000034e70c	add	x0, sp, #0x20
000000000034e710	bl	__ZN13FileInterfaceD2Ev
000000000034e714	b	0x34e71c
000000000034e718	mov	x20, x0
000000000034e71c	ldrsb	w8, [sp, #0x1f]
000000000034e720	tbz	w8, #0x1f, 0x34e738
000000000034e724	ldr	x0, [sp, #0x8]
000000000034e728	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e72c	b	0x34e738
000000000034e730	b	0x34e734
000000000034e734	mov	x20, x0
000000000034e738	str	x19, [sp, #0x20]
000000000034e73c	add	x0, sp, #0x20
000000000034e740	bl	__ZNSt3__16vectorI6CwFileNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000034e744	sub	x8, x29, #0x58
000000000034e748	str	x8, [sp, #0x20]
000000000034e74c	add	x0, sp, #0x20
000000000034e750	bl	__ZNSt3__16vectorI9CDVariantNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000034e754	mov	x0, x20
000000000034e758	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::Initialize()`

- **符号原名**：`__ZN17PreferenceManager10InitializeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
000000000034cdb0	sub	sp, sp, #0x190
000000000034cdb4	stp	x28, x27, [sp, #0x150]
000000000034cdb8	stp	x22, x21, [sp, #0x160]
000000000034cdbc	stp	x20, x19, [sp, #0x170]
000000000034cdc0	stp	x29, x30, [sp, #0x180]
000000000034cdc4	add	x29, sp, #0x180
000000000034cdc8	add	x21, sp, #0x50
000000000034cdcc	add	x19, x21, #0x20
000000000034cdd0	movi.2d	v0, #0000000000000000
000000000034cdd4	stp	q0, q0, [sp, #0x50]
000000000034cdd8	mov	x0, x19
000000000034cddc	bl	__ZN9CDVariantC1Ev
000000000034cde0	add	x20, x21, #0x68
000000000034cde4	mov	x0, x20
000000000034cde8	bl	__ZN9CDVariantC1Ev
000000000034cdec	add	x21, x21, #0xb0
000000000034cdf0	mov	x0, x21
000000000034cdf4	bl	__ZN9CDVariantC1Ev
000000000034cdf8	adrp	x8, 714 ; 0x616000
000000000034cdfc	add	x8, x8, #0xccf ; literal pool for: "textFileEOL"
000000000034ce00	mov	w9, #0xb
000000000034ce04	stp	x8, x9, [sp, #0x50]
000000000034ce08	adrp	x8, 738 ; 0x62e000
000000000034ce0c	add	x8, x8, #0x4da ; literal pool for: "Text File EOL"
000000000034ce10	mov	w9, #0xd
000000000034ce14	stp	x8, x9, [sp, #0x60]
000000000034ce18	bl	__ZN17LocatableServiceTI18EnvironmentServiceE10GetServiceEv
000000000034ce1c	bl	__ZNK18EnvironmentService11GetEOLIndexEv
000000000034ce20	mov	x1, x0
000000000034ce24	add	x0, sp, #0x8
000000000034ce28	bl	__ZN9CDVariantC1Ei
000000000034ce2c	add	x1, sp, #0x8
000000000034ce30	mov	x0, x19
000000000034ce34	bl	__ZN9CDVariantaSERKS_
000000000034ce38	add	x0, sp, #0x8
000000000034ce3c	bl	__ZN9CDVariantD1Ev
000000000034ce40	add	x0, sp, #0x8
000000000034ce44	mov	w1, #0x0
000000000034ce48	bl	__ZN9CDVariantC1Ei
000000000034ce4c	add	x1, sp, #0x8
000000000034ce50	mov	x0, x20
000000000034ce54	bl	__ZN9CDVariantaSERKS_
000000000034ce58	add	x0, sp, #0x8
000000000034ce5c	bl	__ZN9CDVariantD1Ev
000000000034ce60	add	x0, sp, #0x8
000000000034ce64	mov	w1, #0x2
000000000034ce68	bl	__ZN9CDVariantC1Ei
000000000034ce6c	add	x1, sp, #0x8
000000000034ce70	mov	x0, x21
000000000034ce74	bl	__ZN9CDVariantaSERKS_
000000000034ce78	add	x0, sp, #0x8
000000000034ce7c	bl	__ZN9CDVariantD1Ev
000000000034ce80	adrp	x8, 900 ; 0x6d0000
000000000034ce84	add	x8, x8, #0xf78
000000000034ce88	ldp	x22, x8, [x8]
000000000034ce8c	cmp	x22, x8
000000000034ce90	b.eq	0x34ceb8
000000000034ce94	adrp	x0, 900 ; 0x6d0000
000000000034ce98	add	x0, x0, #0xf80
000000000034ce9c	add	x2, sp, #0x50
000000000034cea0	mov	x1, x22
000000000034cea4	bl	__ZNSt3__19allocatorIN17PreferenceManager15EntryDefinitionEE9constructB8ue170006IS2_JRKS2_EEEvPT_DpOT0_
000000000034cea8	add	x8, x22, #0xf8
000000000034ceac	adrp	x9, 900 ; 0x6d0000
000000000034ceb0	str	x8, [x9, #0xf78]
000000000034ceb4	b	0x34cec8
000000000034ceb8	adrp	x0, 900 ; 0x6d0000
000000000034cebc	add	x0, x0, #0xf70
000000000034cec0	add	x1, sp, #0x50
000000000034cec4	bl	__ZNSt3__16vectorIN17PreferenceManager15EntryDefinitionENS_9allocatorIS2_EEE21__push_back_slow_pathIRKS2_EEvOT_
000000000034cec8	mov	x0, x21
000000000034cecc	bl	__ZN9CDVariantD1Ev
000000000034ced0	mov	x0, x20
000000000034ced4	bl	__ZN9CDVariantD1Ev
000000000034ced8	mov	x0, x19
000000000034cedc	bl	__ZN9CDVariantD1Ev
000000000034cee0	ldp	x29, x30, [sp, #0x180]
000000000034cee4	ldp	x20, x19, [sp, #0x170]
000000000034cee8	ldp	x22, x21, [sp, #0x160]
000000000034ceec	ldp	x28, x27, [sp, #0x150]
000000000034cef0	add	sp, sp, #0x190
000000000034cef4	ret
000000000034cef8	b	0x34cf4c
000000000034cefc	mov	x21, x0
000000000034cf00	adrp	x8, 900 ; 0x6d0000
000000000034cf04	str	x22, [x8, #0xf78]
000000000034cf08	b	0x34cf50
000000000034cf0c	b	0x34cf1c
000000000034cf10	b	0x34cf4c
000000000034cf14	b	0x34cf1c
000000000034cf18	b	0x34cf4c
000000000034cf1c	mov	x21, x0
000000000034cf20	add	x0, sp, #0x8
000000000034cf24	bl	__ZN9CDVariantD1Ev
000000000034cf28	b	0x34cf50
000000000034cf2c	mov	x21, x0
000000000034cf30	mov	x0, x20
000000000034cf34	bl	__ZN9CDVariantD1Ev
000000000034cf38	b	0x34cf40
000000000034cf3c	mov	x21, x0
000000000034cf40	mov	x0, x19
000000000034cf44	bl	__ZN9CDVariantD1Ev
000000000034cf48	b	0x34cf58
000000000034cf4c	mov	x21, x0
000000000034cf50	add	x0, sp, #0x50
000000000034cf54	bl	__ZN17PreferenceManager15EntryDefinitionD1Ev
000000000034cf58	mov	x0, x21
000000000034cf5c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::WriteFileListSelf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<CwFile, std::__1::allocator<CwFile>> const&)`

- **符号原名**：`__ZN17PreferenceManager17WriteFileListSelfERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_RKNS0_6vectorI6CwFileNS4_ISA_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：106 行

```asm
000000000034e364	sub	sp, sp, #0x190
000000000034e368	stp	x28, x27, [sp, #0x130]
000000000034e36c	stp	x26, x25, [sp, #0x140]
000000000034e370	stp	x24, x23, [sp, #0x150]
000000000034e374	stp	x22, x21, [sp, #0x160]
000000000034e378	stp	x20, x19, [sp, #0x170]
000000000034e37c	stp	x29, x30, [sp, #0x180]
000000000034e380	add	x29, sp, #0x180
000000000034e384	mov	x20, x2
000000000034e388	mov	x21, x1
000000000034e38c	mov	x22, x0
000000000034e390	stp	xzr, xzr, [x29, #-0x68]
000000000034e394	stur	xzr, [x29, #-0x58]
000000000034e398	ldp	x23, x25, [x3]
000000000034e39c	cmp	x23, x25
000000000034e3a0	b.eq	0x34e420
000000000034e3a4	add	x8, sp, #0x60
000000000034e3a8	add	x19, x8, #0x48
000000000034e3ac	adrp	x24, 837 ; 0x693000
000000000034e3b0	add	x24, x24, #0x88
000000000034e3b4	add	x26, x24, #0x10
000000000034e3b8	add	x0, sp, #0x60
000000000034e3bc	mov	x1, x23
000000000034e3c0	bl	__ZN6CwFileC1ERKS_
000000000034e3c4	mov	x8, sp
000000000034e3c8	add	x0, sp, #0x60
000000000034e3cc	bl	__ZNK13FileInterface15GetFullPathNameEv
000000000034e3d0	add	x0, sp, #0x18
000000000034e3d4	mov	x1, sp
000000000034e3d8	bl	__ZN9CDVariantC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000034e3dc	sub	x0, x29, #0x68
000000000034e3e0	add	x1, sp, #0x18
000000000034e3e4	bl	__ZNSt3__16vectorI9CDVariantNS_9allocatorIS1_EEE9push_backB8ue170006EOS1_
000000000034e3e8	add	x0, sp, #0x18
000000000034e3ec	bl	__ZN9CDVariantD1Ev
000000000034e3f0	ldrsb	w8, [sp, #0x17]
000000000034e3f4	tbz	w8, #0x1f, 0x34e400
000000000034e3f8	ldr	x0, [sp]
000000000034e3fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e400	str	x26, [sp, #0x60]
000000000034e404	mov	x0, x19
000000000034e408	bl	__ZN16MacFileReferenceD1Ev
000000000034e40c	add	x0, sp, #0x60
000000000034e410	bl	__ZN13FileInterfaceD2Ev
000000000034e414	add	x23, x23, #0xb8
000000000034e418	cmp	x23, x25
000000000034e41c	b.ne	0x34e3b8
000000000034e420	adrp	x1, 710 ; 0x614000
000000000034e424	add	x1, x1, #0xcff ; literal pool for: ""
000000000034e428	add	x0, sp, #0x60
000000000034e42c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000034e430	sub	x3, x29, #0x68
000000000034e434	add	x4, sp, #0x60
000000000034e438	mov	x0, x22
000000000034e43c	mov	x1, x21
000000000034e440	mov	x2, x20
000000000034e444	mov	w5, #0x1
000000000034e448	bl	__ZN17PreferenceManager29WriteVariantListWithSeparatorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_RKNS0_6vectorI9CDVariantNS4_ISA_EEEES8_i
000000000034e44c	ldrsb	w8, [sp, #0x77]
000000000034e450	tbz	w8, #0x1f, 0x34e45c
000000000034e454	ldr	x0, [sp, #0x60]
000000000034e458	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e45c	sub	x8, x29, #0x68
000000000034e460	str	x8, [sp, #0x60]
000000000034e464	add	x0, sp, #0x60
000000000034e468	bl	__ZNSt3__16vectorI9CDVariantNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000034e46c	ldp	x29, x30, [sp, #0x180]
000000000034e470	ldp	x20, x19, [sp, #0x170]
000000000034e474	ldp	x22, x21, [sp, #0x160]
000000000034e478	ldp	x24, x23, [sp, #0x150]
000000000034e47c	ldp	x26, x25, [sp, #0x140]
000000000034e480	ldp	x28, x27, [sp, #0x130]
000000000034e484	add	sp, sp, #0x190
000000000034e488	ret
000000000034e48c	mov	x20, x0
000000000034e490	ldrsb	w8, [sp, #0x77]
000000000034e494	tbz	w8, #0x1f, 0x34e4f4
000000000034e498	ldr	x0, [sp, #0x60]
000000000034e49c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e4a0	b	0x34e4f4
000000000034e4a4	b	0x34e4f0
000000000034e4a8	mov	x20, x0
000000000034e4ac	add	x0, sp, #0x18
000000000034e4b0	bl	__ZN9CDVariantD1Ev
000000000034e4b4	b	0x34e4bc
000000000034e4b8	mov	x20, x0
000000000034e4bc	ldrsb	w8, [sp, #0x17]
000000000034e4c0	tbz	w8, #0x1f, 0x34e4d4
000000000034e4c4	ldr	x0, [sp]
000000000034e4c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e4cc	b	0x34e4d4
000000000034e4d0	mov	x20, x0
000000000034e4d4	add	x8, x24, #0x10
000000000034e4d8	str	x8, [sp, #0x60]
000000000034e4dc	mov	x0, x19
000000000034e4e0	bl	__ZN16MacFileReferenceD1Ev
000000000034e4e4	add	x0, sp, #0x60
000000000034e4e8	bl	__ZN13FileInterfaceD2Ev
000000000034e4ec	b	0x34e4f4
000000000034e4f0	mov	x20, x0
000000000034e4f4	sub	x8, x29, #0x68
000000000034e4f8	str	x8, [sp, #0x60]
000000000034e4fc	add	x0, sp, #0x60
000000000034e500	bl	__ZNSt3__16vectorI9CDVariantNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000034e504	mov	x0, x20
000000000034e508	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::EntryKeyFromKeyAndSection(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK17PreferenceManager25EntryKeyFromKeyAndSectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：85 行

```asm
000000000034daf8	sub	sp, sp, #0x60
000000000034dafc	stp	x24, x23, [sp, #0x20]
000000000034db00	stp	x22, x21, [sp, #0x30]
000000000034db04	stp	x20, x19, [sp, #0x40]
000000000034db08	stp	x29, x30, [sp, #0x50]
000000000034db0c	add	x29, sp, #0x50
000000000034db10	mov	x21, x1
000000000034db14	mov	x19, x8
000000000034db18	ldrb	w8, [x2, #0x17]
000000000034db1c	sxtb	w9, w8
000000000034db20	ldr	x10, [x2, #0x8]
000000000034db24	cmp	w9, #0x0
000000000034db28	csel	x8, x10, x8, lt
000000000034db2c	cbz	x8, 0x34dbe0
000000000034db30	mov	x20, x2
000000000034db34	ldrb	w8, [x21, #0x17]
000000000034db38	sxtb	w9, w8
000000000034db3c	ldr	x10, [x21, #0x8]
000000000034db40	cmp	w9, #0x0
000000000034db44	csel	x22, x10, x8, lt
000000000034db48	add	x1, x22, #0x1
000000000034db4c	mov	x23, sp
000000000034db50	mov	x0, sp
000000000034db54	add	x2, sp, #0x18
000000000034db58	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
000000000034db5c	ldrsb	w8, [sp, #0x17]
000000000034db60	ldr	x9, [sp]
000000000034db64	cmp	w8, #0x0
000000000034db68	csel	x23, x9, x23, lt
000000000034db6c	cbz	x22, 0x34db8c
000000000034db70	ldrsb	w8, [x21, #0x17]
000000000034db74	ldr	x9, [x21]
000000000034db78	cmp	w8, #0x0
000000000034db7c	csel	x1, x9, x21, lt
000000000034db80	mov	x0, x23
000000000034db84	mov	x2, x22
000000000034db88	bl	0x575e9c ; symbol stub for: _memmove
000000000034db8c	mov	w8, #0x2f
000000000034db90	strh	w8, [x23, x22]
000000000034db94	ldrb	w8, [x20, #0x17]
000000000034db98	sxtb	w9, w8
000000000034db9c	ldp	x10, x11, [x20]
000000000034dba0	cmp	w9, #0x0
000000000034dba4	csel	x1, x10, x20, lt
000000000034dba8	csel	x2, x11, x8, lt
000000000034dbac	mov	x0, sp
000000000034dbb0	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000034dbb4	ldr	q0, [x0]
000000000034dbb8	ldr	x8, [x0, #0x10]
000000000034dbbc	str	x8, [x19, #0x10]
000000000034dbc0	str	q0, [x19]
000000000034dbc4	stp	xzr, xzr, [x0, #0x8]
000000000034dbc8	str	xzr, [x0]
000000000034dbcc	ldrsb	w8, [sp, #0x17]
000000000034dbd0	tbz	w8, #0x1f, 0x34dbf8
000000000034dbd4	ldr	x0, [sp]
000000000034dbd8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034dbdc	b	0x34dbf8
000000000034dbe0	ldrsb	w8, [x21, #0x17]
000000000034dbe4	tbnz	w8, #0x1f, 0x34dc10
000000000034dbe8	ldr	q0, [x21]
000000000034dbec	str	q0, [x19]
000000000034dbf0	ldr	x8, [x21, #0x10]
000000000034dbf4	str	x8, [x19, #0x10]
000000000034dbf8	ldp	x29, x30, [sp, #0x50]
000000000034dbfc	ldp	x20, x19, [sp, #0x40]
000000000034dc00	ldp	x22, x21, [sp, #0x30]
000000000034dc04	ldp	x24, x23, [sp, #0x20]
000000000034dc08	add	sp, sp, #0x60
000000000034dc0c	ret
000000000034dc10	ldp	x1, x2, [x21]
000000000034dc14	mov	x0, x19
000000000034dc18	ldp	x29, x30, [sp, #0x50]
000000000034dc1c	ldp	x20, x19, [sp, #0x40]
000000000034dc20	ldp	x22, x21, [sp, #0x30]
000000000034dc24	ldp	x24, x23, [sp, #0x20]
000000000034dc28	add	sp, sp, #0x60
000000000034dc2c	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000034dc30	mov	x19, x0
000000000034dc34	ldrsb	w8, [sp, #0x17]
000000000034dc38	tbz	w8, #0x1f, 0x34dc44
000000000034dc3c	ldr	x0, [sp]
000000000034dc40	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034dc44	mov	x0, x19
000000000034dc48	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::Entry::Entry(PreferenceManager::Entry const&)`

- **符号原名**：`__ZN17PreferenceManager5EntryC2ERKS0_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
000000000034eab4	stp	x24, x23, [sp, #-0x40]!
000000000034eab8	stp	x22, x21, [sp, #0x10]
000000000034eabc	stp	x20, x19, [sp, #0x20]
000000000034eac0	stp	x29, x30, [sp, #0x30]
000000000034eac4	add	x29, sp, #0x30
000000000034eac8	mov	x22, x1
000000000034eacc	mov	x19, x0
000000000034ead0	bl	__ZN9CDVariantC1ERKS_
000000000034ead4	add	x20, x0, #0x48
000000000034ead8	ldrsb	w8, [x22, #0x5f]
000000000034eadc	tbnz	w8, #0x1f, 0x34eaf8
000000000034eae0	add	x8, x22, #0x48
000000000034eae4	ldr	q0, [x8]
000000000034eae8	ldr	x8, [x8, #0x10]
000000000034eaec	str	x8, [x20, #0x10]
000000000034eaf0	str	q0, [x20]
000000000034eaf4	b	0x34eb04
000000000034eaf8	ldp	x1, x2, [x22, #0x48]
000000000034eafc	mov	x0, x20
000000000034eb00	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000034eb04	add	x21, x19, #0x60
000000000034eb08	ldrsb	w8, [x22, #0x77]
000000000034eb0c	tbnz	w8, #0x1f, 0x34eb28
000000000034eb10	add	x8, x22, #0x60
000000000034eb14	ldr	q0, [x8]
000000000034eb18	ldr	x8, [x8, #0x10]
000000000034eb1c	str	x8, [x21, #0x10]
000000000034eb20	str	q0, [x21]
000000000034eb24	b	0x34eb34
000000000034eb28	ldp	x1, x2, [x22, #0x60]
000000000034eb2c	mov	x0, x21
000000000034eb30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000034eb34	add	x23, x19, #0x78
000000000034eb38	add	x1, x22, #0x78
000000000034eb3c	mov	x0, x23
000000000034eb40	bl	__ZN9CDVariantC1ERKS_
000000000034eb44	add	x24, x19, #0xc0
000000000034eb48	add	x1, x22, #0xc0
000000000034eb4c	mov	x0, x24
000000000034eb50	bl	__ZN9CDVariantC1ERKS_
000000000034eb54	add	x0, x19, #0x108
000000000034eb58	add	x1, x22, #0x108
000000000034eb5c	bl	__ZN9CDVariantC1ERKS_
000000000034eb60	mov	x0, x19
000000000034eb64	ldp	x29, x30, [sp, #0x30]
000000000034eb68	ldp	x20, x19, [sp, #0x20]
000000000034eb6c	ldp	x22, x21, [sp, #0x10]
000000000034eb70	ldp	x24, x23, [sp], #0x40
000000000034eb74	ret
000000000034eb78	mov	x22, x0
000000000034eb7c	b	0x34ebbc
000000000034eb80	mov	x22, x0
000000000034eb84	b	0x34ebcc
000000000034eb88	mov	x22, x0
000000000034eb8c	mov	x0, x24
000000000034eb90	bl	__ZN9CDVariantD1Ev
000000000034eb94	b	0x34eb9c
000000000034eb98	mov	x22, x0
000000000034eb9c	mov	x0, x23
000000000034eba0	bl	__ZN9CDVariantD1Ev
000000000034eba4	b	0x34ebac
000000000034eba8	mov	x22, x0
000000000034ebac	ldrsb	w8, [x19, #0x77]
000000000034ebb0	tbz	w8, #0x1f, 0x34ebbc
000000000034ebb4	ldr	x0, [x21]
000000000034ebb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034ebbc	ldrsb	w8, [x19, #0x5f]
000000000034ebc0	tbz	w8, #0x1f, 0x34ebcc
000000000034ebc4	ldr	x0, [x20]
000000000034ebc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034ebcc	mov	x0, x19
000000000034ebd0	bl	__ZN9CDVariantD1Ev
000000000034ebd4	mov	x0, x22
000000000034ebd8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::ReadVariantListWithSeparator(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)`

- **符号原名**：`__ZN17PreferenceManager28ReadVariantListWithSeparatorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_i`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
000000000034e194	sub	sp, sp, #0xb0
000000000034e198	stp	x26, x25, [sp, #0x60]
000000000034e19c	stp	x24, x23, [sp, #0x70]
000000000034e1a0	stp	x22, x21, [sp, #0x80]
000000000034e1a4	stp	x20, x19, [sp, #0x90]
000000000034e1a8	stp	x29, x30, [sp, #0xa0]
000000000034e1ac	add	x29, sp, #0xa0
000000000034e1b0	mov	x20, x4
000000000034e1b4	mov	x21, x3
000000000034e1b8	mov	x22, x2
000000000034e1bc	mov	x23, x1
000000000034e1c0	mov	x24, x0
000000000034e1c4	mov	x19, x8
000000000034e1c8	stp	xzr, xzr, [x8]
000000000034e1cc	str	xzr, [x8, #0x10]
000000000034e1d0	add	x8, sp, #0x48
000000000034e1d4	mov	x0, x23
000000000034e1d8	mov	x1, x20
000000000034e1dc	mov	x2, x21
000000000034e1e0	bl	__ZN12_GLOBAL__N_114VariantListKeyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
000000000034e1e4	add	x1, sp, #0x48
000000000034e1e8	mov	x0, x24
000000000034e1ec	mov	x2, x22
000000000034e1f0	bl	__ZNK17PreferenceManager8HasValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034e1f4	mov	x25, x0
000000000034e1f8	tbz	w0, #0x0, 0x34e23c
000000000034e1fc	add	x1, sp, #0x48
000000000034e200	mov	x0, x24
000000000034e204	mov	x2, x22
000000000034e208	bl	__ZN17PreferenceManager17FindOrCreateEntryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034e20c	ldr	w8, [x0, #0x44]
000000000034e210	add	x9, x0, #0x78
000000000034e214	cmp	w8, #0x0
000000000034e218	csel	x1, x9, x0, eq
000000000034e21c	mov	x0, sp
000000000034e220	bl	__ZN9CDVariantC1ERKS_
000000000034e224	mov	x1, sp
000000000034e228	mov	x0, x19
000000000034e22c	bl	__ZNSt3__16vectorI9CDVariantNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000034e230	add	w20, w20, #0x1
000000000034e234	mov	x0, sp
000000000034e238	bl	__ZN9CDVariantD1Ev
000000000034e23c	ldrsb	w8, [sp, #0x5f]
000000000034e240	tbnz	w8, #0x1f, 0x34e24c
000000000034e244	tbnz	w25, #0x0, 0x34e1d0
000000000034e248	b	0x34e258
000000000034e24c	ldr	x0, [sp, #0x48]
000000000034e250	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e254	tbnz	w25, #0x0, 0x34e1d0
000000000034e258	ldp	x29, x30, [sp, #0xa0]
000000000034e25c	ldp	x20, x19, [sp, #0x90]
000000000034e260	ldp	x22, x21, [sp, #0x80]
000000000034e264	ldp	x24, x23, [sp, #0x70]
000000000034e268	ldp	x26, x25, [sp, #0x60]
000000000034e26c	add	sp, sp, #0xb0
000000000034e270	ret
000000000034e274	mov	x20, x0
000000000034e278	mov	x0, sp
000000000034e27c	bl	__ZN9CDVariantD1Ev
000000000034e280	b	0x34e28c
000000000034e284	b	0x34e288
000000000034e288	mov	x20, x0
000000000034e28c	ldrsb	w8, [sp, #0x5f]
000000000034e290	tbz	w8, #0x1f, 0x34e2a4
000000000034e294	ldr	x0, [sp, #0x48]
000000000034e298	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e29c	b	0x34e2a4
000000000034e2a0	mov	x20, x0
000000000034e2a4	str	x19, [sp]
000000000034e2a8	mov	x0, sp
000000000034e2ac	bl	__ZNSt3__16vectorI9CDVariantNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000034e2b0	mov	x0, x20
000000000034e2b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::WriteVariantListWithSeparator(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<CDVariant, std::__1::allocator<CDVariant>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)`

- **符号原名**：`__ZN17PreferenceManager29WriteVariantListWithSeparatorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_RKNS0_6vectorI9CDVariantNS4_ISA_EEEES8_i`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：71 行

```asm
000000000034dfe8	sub	sp, sp, #0x70
000000000034dfec	stp	x26, x25, [sp, #0x20]
000000000034dff0	stp	x24, x23, [sp, #0x30]
000000000034dff4	stp	x22, x21, [sp, #0x40]
000000000034dff8	stp	x20, x19, [sp, #0x50]
000000000034dffc	stp	x29, x30, [sp, #0x60]
000000000034e000	add	x29, sp, #0x60
000000000034e004	mov	x19, x5
000000000034e008	mov	x20, x4
000000000034e00c	mov	x25, x3
000000000034e010	mov	x21, x2
000000000034e014	mov	x22, x1
000000000034e018	mov	x23, x0
000000000034e01c	bl	__ZN17PreferenceManager11DeleteValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034e020	ldp	x24, x25, [x25]
000000000034e024	cmp	x24, x25
000000000034e028	b.eq	0x34e07c
000000000034e02c	add	x8, sp, #0x8
000000000034e030	mov	x0, x22
000000000034e034	mov	x1, x19
000000000034e038	mov	x2, x20
000000000034e03c	bl	__ZN12_GLOBAL__N_114VariantListKeyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
000000000034e040	add	x1, sp, #0x8
000000000034e044	mov	x0, x23
000000000034e048	mov	x2, x24
000000000034e04c	mov	x3, x21
000000000034e050	bl	__ZN17PreferenceManager12WriteVariantERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK9CDVariantS8_
000000000034e054	ldrsb	w8, [sp, #0x1f]
000000000034e058	tbz	w8, #0x1f, 0x34e064
000000000034e05c	ldr	x0, [sp, #0x8]
000000000034e060	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e064	add	w19, w19, #0x1
000000000034e068	add	x24, x24, #0x48
000000000034e06c	b	0x34e024
000000000034e070	ldr	x0, [sp, #0x8]
000000000034e074	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e078	tbz	w24, #0x0, 0x34e0c8
000000000034e07c	add	x8, sp, #0x8
000000000034e080	mov	x0, x22
000000000034e084	mov	x1, x19
000000000034e088	mov	x2, x20
000000000034e08c	bl	__ZN12_GLOBAL__N_114VariantListKeyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
000000000034e090	add	x1, sp, #0x8
000000000034e094	mov	x0, x23
000000000034e098	mov	x2, x21
000000000034e09c	bl	__ZNK17PreferenceManager8HasValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034e0a0	mov	x24, x0
000000000034e0a4	tbz	w0, #0x0, 0x34e0bc
000000000034e0a8	add	x1, sp, #0x8
000000000034e0ac	mov	x0, x23
000000000034e0b0	mov	x2, x21
000000000034e0b4	bl	__ZN17PreferenceManager11DeleteValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034e0b8	add	w19, w19, #0x1
000000000034e0bc	ldrsb	w8, [sp, #0x1f]
000000000034e0c0	tbnz	w8, #0x1f, 0x34e070
000000000034e0c4	tbnz	w24, #0x0, 0x34e07c
000000000034e0c8	ldp	x29, x30, [sp, #0x60]
000000000034e0cc	ldp	x20, x19, [sp, #0x50]
000000000034e0d0	ldp	x22, x21, [sp, #0x40]
000000000034e0d4	ldp	x24, x23, [sp, #0x30]
000000000034e0d8	ldp	x26, x25, [sp, #0x20]
000000000034e0dc	add	sp, sp, #0x70
000000000034e0e0	ret
000000000034e0e4	b	0x34e0e8
000000000034e0e8	mov	x19, x0
000000000034e0ec	ldrsb	w8, [sp, #0x1f]
000000000034e0f0	tbz	w8, #0x1f, 0x34e0fc
000000000034e0f4	ldr	x0, [sp, #0x8]
000000000034e0f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e0fc	mov	x0, x19
000000000034e100	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::Entry::Entry(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager5EntryC2ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：71 行

```asm
000000000034e920	stp	x24, x23, [sp, #-0x40]!
000000000034e924	stp	x22, x21, [sp, #0x10]
000000000034e928	stp	x20, x19, [sp, #0x20]
000000000034e92c	stp	x29, x30, [sp, #0x30]
000000000034e930	add	x29, sp, #0x30
000000000034e934	mov	x22, x2
000000000034e938	mov	x21, x1
000000000034e93c	mov	x19, x0
000000000034e940	bl	__ZN9CDVariantC1Ev
000000000034e944	add	x20, x0, #0x48
000000000034e948	ldrsb	w8, [x21, #0x17]
000000000034e94c	tbnz	w8, #0x1f, 0x34e964
000000000034e950	ldr	q0, [x21]
000000000034e954	ldr	x8, [x21, #0x10]
000000000034e958	str	x8, [x20, #0x10]
000000000034e95c	str	q0, [x20]
000000000034e960	b	0x34e970
000000000034e964	ldp	x1, x2, [x21]
000000000034e968	mov	x0, x20
000000000034e96c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000034e970	add	x21, x19, #0x60
000000000034e974	ldrsb	w8, [x22, #0x17]
000000000034e978	tbnz	w8, #0x1f, 0x34e990
000000000034e97c	ldr	q0, [x22]
000000000034e980	ldr	x8, [x22, #0x10]
000000000034e984	str	x8, [x21, #0x10]
000000000034e988	str	q0, [x21]
000000000034e98c	b	0x34e99c
000000000034e990	ldp	x1, x2, [x22]
000000000034e994	mov	x0, x21
000000000034e998	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000034e99c	add	x23, x19, #0x78
000000000034e9a0	mov	x0, x23
000000000034e9a4	bl	__ZN9CDVariantC1Ev
000000000034e9a8	add	x22, x19, #0xc0
000000000034e9ac	mov	x0, x22
000000000034e9b0	bl	__ZN9CDVariantC1Ev
000000000034e9b4	add	x0, x19, #0x108
000000000034e9b8	bl	__ZN9CDVariantC1Ev
000000000034e9bc	mov	x0, x19
000000000034e9c0	ldp	x29, x30, [sp, #0x30]
000000000034e9c4	ldp	x20, x19, [sp, #0x20]
000000000034e9c8	ldp	x22, x21, [sp, #0x10]
000000000034e9cc	ldp	x24, x23, [sp], #0x40
000000000034e9d0	ret
000000000034e9d4	mov	x22, x0
000000000034e9d8	b	0x34ea1c
000000000034e9dc	mov	x22, x0
000000000034e9e0	b	0x34ea2c
000000000034e9e4	mov	x8, x22
000000000034e9e8	mov	x22, x0
000000000034e9ec	mov	x0, x8
000000000034e9f0	bl	__ZN9CDVariantD1Ev
000000000034e9f4	b	0x34e9fc
000000000034e9f8	mov	x22, x0
000000000034e9fc	mov	x0, x23
000000000034ea00	bl	__ZN9CDVariantD1Ev
000000000034ea04	b	0x34ea0c
000000000034ea08	mov	x22, x0
000000000034ea0c	ldrsb	w8, [x19, #0x77]
000000000034ea10	tbz	w8, #0x1f, 0x34ea1c
000000000034ea14	ldr	x0, [x21]
000000000034ea18	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034ea1c	ldrsb	w8, [x19, #0x5f]
000000000034ea20	tbz	w8, #0x1f, 0x34ea2c
000000000034ea24	ldr	x0, [x20]
000000000034ea28	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034ea2c	mov	x0, x19
000000000034ea30	bl	__ZN9CDVariantD1Ev
000000000034ea34	mov	x0, x22
000000000034ea38	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::Entry::Entry(PreferenceManager::EntryDefinition const&)`

- **符号原名**：`__ZN17PreferenceManager5EntryC2ERKNS_15EntryDefinitionE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
000000000034e838	stp	x24, x23, [sp, #-0x40]!
000000000034e83c	stp	x22, x21, [sp, #0x10]
000000000034e840	stp	x20, x19, [sp, #0x20]
000000000034e844	stp	x29, x30, [sp, #0x30]
000000000034e848	add	x29, sp, #0x30
000000000034e84c	mov	x21, x1
000000000034e850	mov	x19, x0
000000000034e854	add	x23, x1, #0x20
000000000034e858	mov	x1, x23
000000000034e85c	bl	__ZN9CDVariantC1ERKS_
000000000034e860	add	x20, x0, #0x48
000000000034e864	ldp	x1, x3, [x21, #0x10]
000000000034e868	add	x2, x1, x3
000000000034e86c	mov	x0, x20
000000000034e870	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE16__init_with_sizeB8ue170006IPKcS8_EEvT_T0_m
000000000034e874	mov	x24, x19
000000000034e878	stp	xzr, xzr, [x24, #0x60]!
000000000034e87c	str	xzr, [x24, #0x10]
000000000034e880	add	x22, x24, #0x18
000000000034e884	mov	x0, x22
000000000034e888	mov	x1, x23
000000000034e88c	bl	__ZN9CDVariantC1ERKS_
000000000034e890	add	x23, x19, #0xc0
000000000034e894	add	x1, x21, #0x68
000000000034e898	mov	x0, x23
000000000034e89c	bl	__ZN9CDVariantC1ERKS_
000000000034e8a0	add	x0, x19, #0x108
000000000034e8a4	add	x1, x21, #0xb0
000000000034e8a8	bl	__ZN9CDVariantC1ERKS_
000000000034e8ac	mov	x0, x19
000000000034e8b0	ldp	x29, x30, [sp, #0x30]
000000000034e8b4	ldp	x20, x19, [sp, #0x20]
000000000034e8b8	ldp	x22, x21, [sp, #0x10]
000000000034e8bc	ldp	x24, x23, [sp], #0x40
000000000034e8c0	ret
000000000034e8c4	mov	x21, x0
000000000034e8c8	mov	x0, x23
000000000034e8cc	bl	__ZN9CDVariantD1Ev
000000000034e8d0	b	0x34e8d8
000000000034e8d4	mov	x21, x0
000000000034e8d8	mov	x0, x22
000000000034e8dc	bl	__ZN9CDVariantD1Ev
000000000034e8e0	b	0x34e8e8
000000000034e8e4	mov	x21, x0
000000000034e8e8	ldrsb	w8, [x19, #0x77]
000000000034e8ec	tbz	w8, #0x1f, 0x34e8f8
000000000034e8f0	ldr	x0, [x24]
000000000034e8f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e8f8	ldrsb	w8, [x19, #0x5f]
000000000034e8fc	tbz	w8, #0x1f, 0x34e910
000000000034e900	ldr	x0, [x20]
000000000034e904	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e908	b	0x34e910
000000000034e90c	mov	x21, x0
000000000034e910	mov	x0, x19
000000000034e914	bl	__ZN9CDVariantD1Ev
000000000034e918	mov	x0, x21
000000000034e91c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::Entry::Entry(PreferenceManager::Entry&&)`

- **符号原名**：`__ZN17PreferenceManager5EntryC2EOS0_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
000000000034f7b4	stp	x22, x21, [sp, #-0x30]!
000000000034f7b8	stp	x20, x19, [sp, #0x10]
000000000034f7bc	stp	x29, x30, [sp, #0x20]
000000000034f7c0	add	x29, sp, #0x20
000000000034f7c4	mov	x21, x1
000000000034f7c8	mov	x19, x0
000000000034f7cc	bl	__ZN9CDVariantC1ERKS_
000000000034f7d0	ldur	q0, [x21, #0x48]
000000000034f7d4	ldr	x8, [x21, #0x58]
000000000034f7d8	str	x8, [x0, #0x58]
000000000034f7dc	stur	q0, [x0, #0x48]
000000000034f7e0	stp	xzr, xzr, [x21, #0x48]
000000000034f7e4	str	xzr, [x21, #0x58]
000000000034f7e8	ldr	x8, [x21, #0x70]
000000000034f7ec	ldr	q0, [x21, #0x60]
000000000034f7f0	str	q0, [x0, #0x60]
000000000034f7f4	str	x8, [x0, #0x70]
000000000034f7f8	stp	xzr, xzr, [x21, #0x68]
000000000034f7fc	str	xzr, [x21, #0x60]
000000000034f800	add	x20, x0, #0x78
000000000034f804	add	x1, x21, #0x78
000000000034f808	mov	x0, x20
000000000034f80c	bl	__ZN9CDVariantC1ERKS_
000000000034f810	add	x22, x19, #0xc0
000000000034f814	add	x1, x21, #0xc0
000000000034f818	mov	x0, x22
000000000034f81c	bl	__ZN9CDVariantC1ERKS_
000000000034f820	add	x0, x19, #0x108
000000000034f824	add	x1, x21, #0x108
000000000034f828	bl	__ZN9CDVariantC1ERKS_
000000000034f82c	mov	x0, x19
000000000034f830	ldp	x29, x30, [sp, #0x20]
000000000034f834	ldp	x20, x19, [sp, #0x10]
000000000034f838	ldp	x22, x21, [sp], #0x30
000000000034f83c	ret
000000000034f840	mov	x21, x0
000000000034f844	mov	x0, x22
000000000034f848	bl	__ZN9CDVariantD1Ev
000000000034f84c	b	0x34f854
000000000034f850	mov	x21, x0
000000000034f854	mov	x0, x20
000000000034f858	bl	__ZN9CDVariantD1Ev
000000000034f85c	b	0x34f864
000000000034f860	mov	x21, x0
000000000034f864	ldrsb	w8, [x19, #0x77]
000000000034f868	tbz	w8, #0x1f, 0x34f878
000000000034f86c	add	x8, x19, #0x60
000000000034f870	ldr	x0, [x8]
000000000034f874	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034f878	ldrsb	w8, [x19, #0x5f]
000000000034f87c	tbz	w8, #0x1f, 0x34f88c
000000000034f880	add	x8, x19, #0x48
000000000034f884	ldr	x0, [x8]
000000000034f888	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034f88c	mov	x0, x19
000000000034f890	bl	__ZN9CDVariantD1Ev
000000000034f894	mov	x0, x21
000000000034f898	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::ReadStringDefaulted(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager19ReadStringDefaultedERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
000000000034d9b8	sub	sp, sp, #0xd0
000000000034d9bc	stp	x24, x23, [sp, #0x90]
000000000034d9c0	stp	x22, x21, [sp, #0xa0]
000000000034d9c4	stp	x20, x19, [sp, #0xb0]
000000000034d9c8	stp	x29, x30, [sp, #0xc0]
000000000034d9cc	add	x29, sp, #0xc0
000000000034d9d0	mov	x20, x3
000000000034d9d4	mov	x21, x1
000000000034d9d8	mov	x22, x0
000000000034d9dc	mov	x19, x8
000000000034d9e0	mov	x23, sp
000000000034d9e4	mov	x0, sp
000000000034d9e8	mov	x1, x2
000000000034d9ec	bl	__ZN9CDVariantC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000034d9f0	mov	x0, x22
000000000034d9f4	mov	x1, x21
000000000034d9f8	mov	x2, x20
000000000034d9fc	bl	__ZN17PreferenceManager17FindOrCreateEntryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034da00	ldr	w8, [x0, #0x44]
000000000034da04	cmp	w8, #0x0
000000000034da08	csel	x1, x23, x0, eq
000000000034da0c	add	x0, sp, #0x48
000000000034da10	bl	__ZN9CDVariantC1ERKS_
000000000034da14	mov	x0, sp
000000000034da18	bl	__ZN9CDVariantD1Ev
000000000034da1c	add	x0, sp, #0x48
000000000034da20	mov	x8, x19
000000000034da24	bl	__ZNK9CDVariant8AsStringEv
000000000034da28	add	x0, sp, #0x48
000000000034da2c	bl	__ZN9CDVariantD1Ev
000000000034da30	ldp	x29, x30, [sp, #0xc0]
000000000034da34	ldp	x20, x19, [sp, #0xb0]
000000000034da38	ldp	x22, x21, [sp, #0xa0]
000000000034da3c	ldp	x24, x23, [sp, #0x90]
000000000034da40	add	sp, sp, #0xd0
000000000034da44	ret
000000000034da48	mov	x19, x0
000000000034da4c	add	x0, sp, #0x48
000000000034da50	b	0x34da5c
000000000034da54	mov	x19, x0
000000000034da58	mov	x0, sp
000000000034da5c	bl	__ZN9CDVariantD1Ev
000000000034da60	mov	x0, x19
000000000034da64	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::ReadDoubleDefaulted(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager19ReadDoubleDefaultedERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEdS8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
000000000034d90c	sub	sp, sp, #0xd0
000000000034d910	stp	d9, d8, [sp, #0x90]
000000000034d914	stp	x22, x21, [sp, #0xa0]
000000000034d918	stp	x20, x19, [sp, #0xb0]
000000000034d91c	stp	x29, x30, [sp, #0xc0]
000000000034d920	add	x29, sp, #0xc0
000000000034d924	mov	x19, x2
000000000034d928	mov	x20, x1
000000000034d92c	mov	x21, x0
000000000034d930	mov	x22, sp
000000000034d934	mov	x0, sp
000000000034d938	bl	__ZN9CDVariantC1Ed
000000000034d93c	mov	x0, x21
000000000034d940	mov	x1, x20
000000000034d944	mov	x2, x19
000000000034d948	bl	__ZN17PreferenceManager17FindOrCreateEntryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034d94c	ldr	w8, [x0, #0x44]
000000000034d950	cmp	w8, #0x0
000000000034d954	csel	x1, x22, x0, eq
000000000034d958	add	x0, sp, #0x48
000000000034d95c	bl	__ZN9CDVariantC1ERKS_
000000000034d960	mov	x0, sp
000000000034d964	bl	__ZN9CDVariantD1Ev
000000000034d968	add	x0, sp, #0x48
000000000034d96c	bl	__ZNK9CDVariant8AsDoubleEv
000000000034d970	fmov	d8, d0
000000000034d974	add	x0, sp, #0x48
000000000034d978	bl	__ZN9CDVariantD1Ev
000000000034d97c	fmov	d0, d8
000000000034d980	ldp	x29, x30, [sp, #0xc0]
000000000034d984	ldp	x20, x19, [sp, #0xb0]
000000000034d988	ldp	x22, x21, [sp, #0xa0]
000000000034d98c	ldp	d9, d8, [sp, #0x90]
000000000034d990	add	sp, sp, #0xd0
000000000034d994	ret
000000000034d998	mov	x19, x0
000000000034d99c	add	x0, sp, #0x48
000000000034d9a0	b	0x34d9ac
000000000034d9a4	mov	x19, x0
000000000034d9a8	mov	x0, sp
000000000034d9ac	bl	__ZN9CDVariantD1Ev
000000000034d9b0	mov	x0, x19
000000000034d9b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::WriteFileSelf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CwFile const&)`

- **符号原名**：`__ZN17PreferenceManager13WriteFileSelfERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_RK6CwFile`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
000000000034e2b8	sub	sp, sp, #0x90
000000000034e2bc	stp	x22, x21, [sp, #0x60]
000000000034e2c0	stp	x20, x19, [sp, #0x70]
000000000034e2c4	stp	x29, x30, [sp, #0x80]
000000000034e2c8	add	x29, sp, #0x80
000000000034e2cc	mov	x19, x2
000000000034e2d0	mov	x20, x1
000000000034e2d4	mov	x21, x0
000000000034e2d8	ldr	x8, [x3]
000000000034e2dc	ldr	x9, [x8, #0x30]
000000000034e2e0	mov	x8, sp
000000000034e2e4	mov	x0, x3
000000000034e2e8	blr	x9
000000000034e2ec	add	x0, sp, #0x18
000000000034e2f0	mov	x1, sp
000000000034e2f4	bl	__ZN9CDVariantC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000034e2f8	ldrsb	w8, [sp, #0x17]
000000000034e2fc	tbz	w8, #0x1f, 0x34e308
000000000034e300	ldr	x0, [sp]
000000000034e304	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e308	add	x2, sp, #0x18
000000000034e30c	mov	x0, x21
000000000034e310	mov	x1, x20
000000000034e314	mov	x3, x19
000000000034e318	bl	__ZN17PreferenceManager12WriteVariantERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK9CDVariantS8_
000000000034e31c	add	x0, sp, #0x18
000000000034e320	bl	__ZN9CDVariantD1Ev
000000000034e324	ldp	x29, x30, [sp, #0x80]
000000000034e328	ldp	x20, x19, [sp, #0x70]
000000000034e32c	ldp	x22, x21, [sp, #0x60]
000000000034e330	add	sp, sp, #0x90
000000000034e334	ret
000000000034e338	mov	x19, x0
000000000034e33c	add	x0, sp, #0x18
000000000034e340	bl	__ZN9CDVariantD1Ev
000000000034e344	b	0x34e35c
000000000034e348	mov	x19, x0
000000000034e34c	ldrsb	w8, [sp, #0x17]
000000000034e350	tbz	w8, #0x1f, 0x34e35c
000000000034e354	ldr	x0, [sp]
000000000034e358	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e35c	mov	x0, x19
000000000034e360	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::ReadBooleanDefaulted(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager20ReadBooleanDefaultedERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbS8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
000000000034d784	sub	sp, sp, #0xc0
000000000034d788	stp	x22, x21, [sp, #0x90]
000000000034d78c	stp	x20, x19, [sp, #0xa0]
000000000034d790	stp	x29, x30, [sp, #0xb0]
000000000034d794	add	x29, sp, #0xb0
000000000034d798	mov	x19, x3
000000000034d79c	mov	x20, x1
000000000034d7a0	mov	x21, x0
000000000034d7a4	mov	x22, sp
000000000034d7a8	mov	x0, sp
000000000034d7ac	mov	x1, x2
000000000034d7b0	bl	__ZN9CDVariantC1Eb
000000000034d7b4	mov	x0, x21
000000000034d7b8	mov	x1, x20
000000000034d7bc	mov	x2, x19
000000000034d7c0	bl	__ZN17PreferenceManager17FindOrCreateEntryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034d7c4	ldr	w8, [x0, #0x44]
000000000034d7c8	cmp	w8, #0x0
000000000034d7cc	csel	x1, x22, x0, eq
000000000034d7d0	add	x0, sp, #0x48
000000000034d7d4	bl	__ZN9CDVariantC1ERKS_
000000000034d7d8	mov	x0, sp
000000000034d7dc	bl	__ZN9CDVariantD1Ev
000000000034d7e0	add	x0, sp, #0x48
000000000034d7e4	bl	__ZNK9CDVariant6AsBoolEv
000000000034d7e8	mov	x19, x0
000000000034d7ec	add	x0, sp, #0x48
000000000034d7f0	bl	__ZN9CDVariantD1Ev
000000000034d7f4	mov	x0, x19
000000000034d7f8	ldp	x29, x30, [sp, #0xb0]
000000000034d7fc	ldp	x20, x19, [sp, #0xa0]
000000000034d800	ldp	x22, x21, [sp, #0x90]
000000000034d804	add	sp, sp, #0xc0
000000000034d808	ret
000000000034d80c	mov	x19, x0
000000000034d810	add	x0, sp, #0x48
000000000034d814	b	0x34d820
000000000034d818	mov	x19, x0
000000000034d81c	mov	x0, sp
000000000034d820	bl	__ZN9CDVariantD1Ev
000000000034d824	mov	x0, x19
000000000034d828	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::ReadIntegerDefaulted(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager20ReadIntegerDefaultedERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
000000000034d864	sub	sp, sp, #0xc0
000000000034d868	stp	x22, x21, [sp, #0x90]
000000000034d86c	stp	x20, x19, [sp, #0xa0]
000000000034d870	stp	x29, x30, [sp, #0xb0]
000000000034d874	add	x29, sp, #0xb0
000000000034d878	mov	x19, x3
000000000034d87c	mov	x20, x1
000000000034d880	mov	x21, x0
000000000034d884	mov	x22, sp
000000000034d888	mov	x0, sp
000000000034d88c	mov	x1, x2
000000000034d890	bl	__ZN9CDVariantC1Ei
000000000034d894	mov	x0, x21
000000000034d898	mov	x1, x20
000000000034d89c	mov	x2, x19
000000000034d8a0	bl	__ZN17PreferenceManager17FindOrCreateEntryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034d8a4	ldr	w8, [x0, #0x44]
000000000034d8a8	cmp	w8, #0x0
000000000034d8ac	csel	x1, x22, x0, eq
000000000034d8b0	add	x0, sp, #0x48
000000000034d8b4	bl	__ZN9CDVariantC1ERKS_
000000000034d8b8	mov	x0, sp
000000000034d8bc	bl	__ZN9CDVariantD1Ev
000000000034d8c0	add	x0, sp, #0x48
000000000034d8c4	bl	__ZNK9CDVariant5AsIntEv
000000000034d8c8	mov	x19, x0
000000000034d8cc	add	x0, sp, #0x48
000000000034d8d0	bl	__ZN9CDVariantD1Ev
000000000034d8d4	mov	x0, x19
000000000034d8d8	ldp	x29, x30, [sp, #0xb0]
000000000034d8dc	ldp	x20, x19, [sp, #0xa0]
000000000034d8e0	ldp	x22, x21, [sp, #0x90]
000000000034d8e4	add	sp, sp, #0xc0
000000000034d8e8	ret
000000000034d8ec	mov	x19, x0
000000000034d8f0	add	x0, sp, #0x48
000000000034d8f4	b	0x34d900
000000000034d8f8	mov	x19, x0
000000000034d8fc	mov	x0, sp
000000000034d900	bl	__ZN9CDVariantD1Ev
000000000034d904	mov	x0, x19
000000000034d908	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::HasValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK17PreferenceManager8HasValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
000000000034dc4c	sub	sp, sp, #0x50
000000000034dc50	stp	x22, x21, [sp, #0x20]
000000000034dc54	stp	x20, x19, [sp, #0x30]
000000000034dc58	stp	x29, x30, [sp, #0x40]
000000000034dc5c	add	x29, sp, #0x40
000000000034dc60	mov	x19, x2
000000000034dc64	mov	x20, x1
000000000034dc68	mov	x21, x0
000000000034dc6c	add	x8, sp, #0x8
000000000034dc70	bl	__ZNK17PreferenceManager25EntryKeyFromKeyAndSectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034dc74	add	x0, x21, #0x8
000000000034dc78	add	x1, sp, #0x8
000000000034dc7c	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17PreferenceManager5EntryEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE4findIS7_EENS_21__tree_const_iteratorISA_PNS_11__tree_nodeISA_PvEElEERKT_
000000000034dc80	add	x8, x21, #0x10
000000000034dc84	cmp	x8, x0
000000000034dc88	b.eq	0x34dc94
000000000034dc8c	mov	w19, #0x1
000000000034dc90	b	0x34dcb0
000000000034dc94	ldr	x8, [x21]
000000000034dc98	ldr	x8, [x8, #0x38]
000000000034dc9c	mov	x0, x21
000000000034dca0	mov	x1, x20
000000000034dca4	mov	x2, x19
000000000034dca8	blr	x8
000000000034dcac	mov	x19, x0
000000000034dcb0	ldrsb	w8, [sp, #0x1f]
000000000034dcb4	tbz	w8, #0x1f, 0x34dcc0
000000000034dcb8	ldr	x0, [sp, #0x8]
000000000034dcbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034dcc0	mov	x0, x19
000000000034dcc4	ldp	x29, x30, [sp, #0x40]
000000000034dcc8	ldp	x20, x19, [sp, #0x30]
000000000034dccc	ldp	x22, x21, [sp, #0x20]
000000000034dcd0	add	sp, sp, #0x50
000000000034dcd4	ret
000000000034dcd8	mov	x19, x0
000000000034dcdc	ldrsb	w8, [sp, #0x1f]
000000000034dce0	tbz	w8, #0x1f, 0x34dcec
000000000034dce4	ldr	x0, [sp, #0x8]
000000000034dce8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034dcec	mov	x0, x19
000000000034dcf0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::EntryDefinition* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<PreferenceManager::EntryDefinition>, PreferenceManager::EntryDefinition const*, PreferenceManager::EntryDefinition const*, PreferenceManager::EntryDefinition*>(std::__1::allocator<PreferenceManager::EntryDefinition>&, PreferenceManager::EntryDefinition const*, PreferenceManager::EntryDefinition const*, PreferenceManager::EntryDefinition*)`

- **符号原名**：`__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorIN17PreferenceManager15EntryDefinitionEEEPKS3_S6_PS3_EET2_RT_T0_T1_S8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
000000000034ec38	sub	sp, sp, #0x60
000000000034ec3c	stp	x22, x21, [sp, #0x30]
000000000034ec40	stp	x20, x19, [sp, #0x40]
000000000034ec44	stp	x29, x30, [sp, #0x50]
000000000034ec48	add	x29, sp, #0x50
000000000034ec4c	mov	x19, x3
000000000034ec50	stp	x3, x3, [sp, #0x20]
000000000034ec54	add	x8, sp, #0x20
000000000034ec58	stp	x0, x8, [sp]
000000000034ec5c	add	x8, sp, #0x28
000000000034ec60	str	x8, [sp, #0x10]
000000000034ec64	strb	wzr, [sp, #0x18]
000000000034ec68	cmp	x1, x2
000000000034ec6c	b.eq	0x34eca4
000000000034ec70	mov	x20, x2
000000000034ec74	mov	x21, x1
000000000034ec78	mov	x22, x0
000000000034ec7c	mov	x0, x22
000000000034ec80	mov	x1, x19
000000000034ec84	mov	x2, x21
000000000034ec88	bl	__ZNSt3__19allocatorIN17PreferenceManager15EntryDefinitionEE9constructB8ue170006IS2_JRKS2_EEEvPT_DpOT0_
000000000034ec8c	add	x21, x21, #0xf8
000000000034ec90	ldr	x8, [sp, #0x28]
000000000034ec94	add	x19, x8, #0xf8
000000000034ec98	str	x19, [sp, #0x28]
000000000034ec9c	cmp	x21, x20
000000000034eca0	b.ne	0x34ec7c
000000000034eca4	mov	w8, #0x1
000000000034eca8	strb	w8, [sp, #0x18]
000000000034ecac	mov	x0, sp
000000000034ecb0	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN17PreferenceManager15EntryDefinitionEEEPS4_EEED2B8ue170006Ev
000000000034ecb4	mov	x0, x19
000000000034ecb8	ldp	x29, x30, [sp, #0x50]
000000000034ecbc	ldp	x20, x19, [sp, #0x40]
000000000034ecc0	ldp	x22, x21, [sp, #0x30]
000000000034ecc4	add	sp, sp, #0x60
000000000034ecc8	ret
000000000034eccc	mov	x19, x0
000000000034ecd0	mov	x0, sp
000000000034ecd4	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN17PreferenceManager15EntryDefinitionEEEPS4_EEED2B8ue170006Ev
000000000034ecd8	mov	x0, x19
000000000034ecdc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::ReadFileSelf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager12ReadFileSelfERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
000000000034e50c	sub	sp, sp, #0x80
000000000034e510	stp	x20, x19, [sp, #0x60]
000000000034e514	stp	x29, x30, [sp, #0x70]
000000000034e518	add	x29, sp, #0x70
000000000034e51c	mov	x19, x8
000000000034e520	bl	__ZN17PreferenceManager17FindOrCreateEntryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034e524	ldr	w8, [x0, #0x44]
000000000034e528	add	x9, x0, #0x78
000000000034e52c	cmp	w8, #0x0
000000000034e530	csel	x1, x9, x0, eq
000000000034e534	add	x0, sp, #0x18
000000000034e538	bl	__ZN9CDVariantC1ERKS_
000000000034e53c	mov	x8, sp
000000000034e540	add	x0, sp, #0x18
000000000034e544	bl	__ZNK9CDVariant8AsStringEv
000000000034e548	mov	x1, sp
000000000034e54c	mov	x0, x19
000000000034e550	bl	__ZN6CwFileC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000034e554	ldrsb	w8, [sp, #0x17]
000000000034e558	tbz	w8, #0x1f, 0x34e564
000000000034e55c	ldr	x0, [sp]
000000000034e560	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e564	add	x0, sp, #0x18
000000000034e568	bl	__ZN9CDVariantD1Ev
000000000034e56c	ldp	x29, x30, [sp, #0x70]
000000000034e570	ldp	x20, x19, [sp, #0x60]
000000000034e574	add	sp, sp, #0x80
000000000034e578	ret
000000000034e57c	mov	x19, x0
000000000034e580	ldrsb	w8, [sp, #0x17]
000000000034e584	tbz	w8, #0x1f, 0x34e598
000000000034e588	ldr	x0, [sp]
000000000034e58c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e590	b	0x34e598
000000000034e594	mov	x19, x0
000000000034e598	add	x0, sp, #0x18
000000000034e59c	bl	__ZN9CDVariantD1Ev
000000000034e5a0	mov	x0, x19
000000000034e5a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::DeleteValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager11DeleteValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
000000000034da68	sub	sp, sp, #0x50
000000000034da6c	stp	x22, x21, [sp, #0x20]
000000000034da70	stp	x20, x19, [sp, #0x30]
000000000034da74	stp	x29, x30, [sp, #0x40]
000000000034da78	add	x29, sp, #0x40
000000000034da7c	mov	x19, x2
000000000034da80	mov	x20, x1
000000000034da84	mov	x21, x0
000000000034da88	add	x22, x0, #0x8
000000000034da8c	add	x8, sp, #0x8
000000000034da90	bl	__ZNK17PreferenceManager25EntryKeyFromKeyAndSectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034da94	add	x1, sp, #0x8
000000000034da98	mov	x0, x22
000000000034da9c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17PreferenceManager5EntryEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE14__erase_uniqueIS7_EEmRKT_
000000000034daa0	ldrsb	w8, [sp, #0x1f]
000000000034daa4	tbz	w8, #0x1f, 0x34dab0
000000000034daa8	ldr	x0, [sp, #0x8]
000000000034daac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034dab0	ldr	x8, [x21]
000000000034dab4	ldr	x8, [x8, #0x30]
000000000034dab8	mov	x0, x21
000000000034dabc	mov	x1, x20
000000000034dac0	mov	x2, x19
000000000034dac4	blr	x8
000000000034dac8	ldp	x29, x30, [sp, #0x40]
000000000034dacc	ldp	x20, x19, [sp, #0x30]
000000000034dad0	ldp	x22, x21, [sp, #0x20]
000000000034dad4	add	sp, sp, #0x50
000000000034dad8	ret
000000000034dadc	mov	x19, x0
000000000034dae0	ldrsb	w8, [sp, #0x1f]
000000000034dae4	tbz	w8, #0x1f, 0x34daf0
000000000034dae8	ldr	x0, [sp, #0x8]
000000000034daec	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034daf0	mov	x0, x19
000000000034daf4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::WriteVariantListSelf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<CDVariant, std::__1::allocator<CDVariant>> const&)`

- **符号原名**：`__ZN17PreferenceManager20WriteVariantListSelfERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_RKNS0_6vectorI9CDVariantNS4_ISA_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
000000000034df58	sub	sp, sp, #0x50
000000000034df5c	stp	x22, x21, [sp, #0x20]
000000000034df60	stp	x20, x19, [sp, #0x30]
000000000034df64	stp	x29, x30, [sp, #0x40]
000000000034df68	add	x29, sp, #0x40
000000000034df6c	mov	x19, x3
000000000034df70	mov	x20, x2
000000000034df74	mov	x21, x1
000000000034df78	mov	x22, x0
000000000034df7c	adrp	x1, 717 ; 0x61a000
000000000034df80	add	x1, x1, #0xdd9 ; literal pool for: "_"
000000000034df84	add	x0, sp, #0x8
000000000034df88	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000034df8c	add	x4, sp, #0x8
000000000034df90	mov	x0, x22
000000000034df94	mov	x1, x21
000000000034df98	mov	x2, x20
000000000034df9c	mov	x3, x19
000000000034dfa0	mov	w5, #0x0
000000000034dfa4	bl	__ZN17PreferenceManager29WriteVariantListWithSeparatorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_RKNS0_6vectorI9CDVariantNS4_ISA_EEEES8_i
000000000034dfa8	ldrsb	w8, [sp, #0x1f]
000000000034dfac	tbz	w8, #0x1f, 0x34dfb8
000000000034dfb0	ldr	x0, [sp, #0x8]
000000000034dfb4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034dfb8	ldp	x29, x30, [sp, #0x40]
000000000034dfbc	ldp	x20, x19, [sp, #0x30]
000000000034dfc0	ldp	x22, x21, [sp, #0x20]
000000000034dfc4	add	sp, sp, #0x50
000000000034dfc8	ret
000000000034dfcc	mov	x19, x0
000000000034dfd0	ldrsb	w8, [sp, #0x1f]
000000000034dfd4	tbz	w8, #0x1f, 0x34dfe0
000000000034dfd8	ldr	x0, [sp, #0x8]
000000000034dfdc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034dfe0	mov	x0, x19
000000000034dfe4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::ReadVariantListSelf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager19ReadVariantListSelfERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
000000000034e104	sub	sp, sp, #0x50
000000000034e108	stp	x22, x21, [sp, #0x20]
000000000034e10c	stp	x20, x19, [sp, #0x30]
000000000034e110	stp	x29, x30, [sp, #0x40]
000000000034e114	add	x29, sp, #0x40
000000000034e118	mov	x19, x2
000000000034e11c	mov	x20, x1
000000000034e120	mov	x21, x0
000000000034e124	mov	x22, x8
000000000034e128	adrp	x1, 716 ; 0x61a000
000000000034e12c	add	x1, x1, #0xdd9 ; literal pool for: "_"
000000000034e130	add	x0, sp, #0x8
000000000034e134	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000034e138	add	x3, sp, #0x8
000000000034e13c	mov	x8, x22
000000000034e140	mov	x0, x21
000000000034e144	mov	x1, x20
000000000034e148	mov	x2, x19
000000000034e14c	mov	w4, #0x0
000000000034e150	bl	__ZN17PreferenceManager28ReadVariantListWithSeparatorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_i
000000000034e154	ldrsb	w8, [sp, #0x1f]
000000000034e158	tbz	w8, #0x1f, 0x34e164
000000000034e15c	ldr	x0, [sp, #0x8]
000000000034e160	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e164	ldp	x29, x30, [sp, #0x40]
000000000034e168	ldp	x20, x19, [sp, #0x30]
000000000034e16c	ldp	x22, x21, [sp, #0x20]
000000000034e170	add	sp, sp, #0x50
000000000034e174	ret
000000000034e178	mov	x19, x0
000000000034e17c	ldrsb	w8, [sp, #0x1f]
000000000034e180	tbz	w8, #0x1f, 0x34e18c
000000000034e184	ldr	x0, [sp, #0x8]
000000000034e188	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034e18c	mov	x0, x19
000000000034e190	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::WriteVariant(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDVariant const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager12WriteVariantERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK9CDVariantS8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
000000000034cfd0	stp	x22, x21, [sp, #-0x30]!
000000000034cfd4	stp	x20, x19, [sp, #0x10]
000000000034cfd8	stp	x29, x30, [sp, #0x20]
000000000034cfdc	add	x29, sp, #0x20
000000000034cfe0	mov	x21, x2
000000000034cfe4	mov	x19, x0
000000000034cfe8	mov	x2, x3
000000000034cfec	bl	__ZN17PreferenceManager17FindOrCreateEntryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034cff0	mov	x20, x0
000000000034cff4	mov	x1, x21
000000000034cff8	bl	__ZNK9CDVarianteqERKS_
000000000034cffc	tbz	w0, #0x0, 0x34d010
000000000034d000	ldp	x29, x30, [sp, #0x20]
000000000034d004	ldp	x20, x19, [sp, #0x10]
000000000034d008	ldp	x22, x21, [sp], #0x30
000000000034d00c	ret
000000000034d010	ldr	w8, [x21, #0x44]
000000000034d014	add	x9, x20, #0x78
000000000034d018	cmp	w8, #0x0
000000000034d01c	csel	x1, x9, x21, eq
000000000034d020	mov	x0, x20
000000000034d024	bl	__ZN9CDVariantaSERKS_
000000000034d028	add	x1, x20, #0x48
000000000034d02c	add	x2, x20, #0x60
000000000034d030	ldr	x8, [x19]
000000000034d034	ldr	x4, [x8, #0x20]
000000000034d038	mov	x0, x19
000000000034d03c	mov	x3, x20
000000000034d040	ldp	x29, x30, [sp, #0x20]
000000000034d044	ldp	x20, x19, [sp, #0x10]
000000000034d048	ldp	x22, x21, [sp], #0x30
000000000034d04c	br	x4
```

### `PreferenceManager::WriteBoolean(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager12WriteBooleanERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbS8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000034cf60	sub	sp, sp, #0x80
000000000034cf64	stp	x22, x21, [sp, #0x50]
000000000034cf68	stp	x20, x19, [sp, #0x60]
000000000034cf6c	stp	x29, x30, [sp, #0x70]
000000000034cf70	add	x29, sp, #0x70
000000000034cf74	mov	x19, x3
000000000034cf78	mov	x20, x1
000000000034cf7c	mov	x21, x0
000000000034cf80	add	x0, sp, #0x8
000000000034cf84	mov	x1, x2
000000000034cf88	bl	__ZN9CDVariantC1Eb
000000000034cf8c	add	x2, sp, #0x8
000000000034cf90	mov	x0, x21
000000000034cf94	mov	x1, x20
000000000034cf98	mov	x3, x19
000000000034cf9c	bl	__ZN17PreferenceManager12WriteVariantERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK9CDVariantS8_
000000000034cfa0	add	x0, sp, #0x8
000000000034cfa4	bl	__ZN9CDVariantD1Ev
000000000034cfa8	ldp	x29, x30, [sp, #0x70]
000000000034cfac	ldp	x20, x19, [sp, #0x60]
000000000034cfb0	ldp	x22, x21, [sp, #0x50]
000000000034cfb4	add	sp, sp, #0x80
000000000034cfb8	ret
000000000034cfbc	mov	x19, x0
000000000034cfc0	add	x0, sp, #0x8
000000000034cfc4	bl	__ZN9CDVariantD1Ev
000000000034cfc8	mov	x0, x19
000000000034cfcc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::WriteInteger(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager12WriteIntegerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000034d050	sub	sp, sp, #0x80
000000000034d054	stp	x22, x21, [sp, #0x50]
000000000034d058	stp	x20, x19, [sp, #0x60]
000000000034d05c	stp	x29, x30, [sp, #0x70]
000000000034d060	add	x29, sp, #0x70
000000000034d064	mov	x19, x3
000000000034d068	mov	x20, x1
000000000034d06c	mov	x21, x0
000000000034d070	add	x0, sp, #0x8
000000000034d074	mov	x1, x2
000000000034d078	bl	__ZN9CDVariantC1Ei
000000000034d07c	add	x2, sp, #0x8
000000000034d080	mov	x0, x21
000000000034d084	mov	x1, x20
000000000034d088	mov	x3, x19
000000000034d08c	bl	__ZN17PreferenceManager12WriteVariantERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK9CDVariantS8_
000000000034d090	add	x0, sp, #0x8
000000000034d094	bl	__ZN9CDVariantD1Ev
000000000034d098	ldp	x29, x30, [sp, #0x70]
000000000034d09c	ldp	x20, x19, [sp, #0x60]
000000000034d0a0	ldp	x22, x21, [sp, #0x50]
000000000034d0a4	add	sp, sp, #0x80
000000000034d0a8	ret
000000000034d0ac	mov	x19, x0
000000000034d0b0	add	x0, sp, #0x8
000000000034d0b4	bl	__ZN9CDVariantD1Ev
000000000034d0b8	mov	x0, x19
000000000034d0bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::WriteString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager11WriteStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000034d12c	sub	sp, sp, #0x80
000000000034d130	stp	x22, x21, [sp, #0x50]
000000000034d134	stp	x20, x19, [sp, #0x60]
000000000034d138	stp	x29, x30, [sp, #0x70]
000000000034d13c	add	x29, sp, #0x70
000000000034d140	mov	x19, x3
000000000034d144	mov	x20, x1
000000000034d148	mov	x21, x0
000000000034d14c	add	x0, sp, #0x8
000000000034d150	mov	x1, x2
000000000034d154	bl	__ZN9CDVariantC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000034d158	add	x2, sp, #0x8
000000000034d15c	mov	x0, x21
000000000034d160	mov	x1, x20
000000000034d164	mov	x3, x19
000000000034d168	bl	__ZN17PreferenceManager12WriteVariantERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK9CDVariantS8_
000000000034d16c	add	x0, sp, #0x8
000000000034d170	bl	__ZN9CDVariantD1Ev
000000000034d174	ldp	x29, x30, [sp, #0x70]
000000000034d178	ldp	x20, x19, [sp, #0x60]
000000000034d17c	ldp	x22, x21, [sp, #0x50]
000000000034d180	add	sp, sp, #0x80
000000000034d184	ret
000000000034d188	mov	x19, x0
000000000034d18c	add	x0, sp, #0x8
000000000034d190	bl	__ZN9CDVariantD1Ev
000000000034d194	mov	x0, x19
000000000034d198	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::ReadDouble(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager10ReadDoubleERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000034d680	sub	sp, sp, #0x80
000000000034d684	stp	d9, d8, [sp, #0x50]
000000000034d688	stp	x20, x19, [sp, #0x60]
000000000034d68c	stp	x29, x30, [sp, #0x70]
000000000034d690	add	x29, sp, #0x70
000000000034d694	bl	__ZN17PreferenceManager17FindOrCreateEntryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034d698	ldr	w8, [x0, #0x44]
000000000034d69c	add	x9, x0, #0x78
000000000034d6a0	cmp	w8, #0x0
000000000034d6a4	csel	x1, x9, x0, eq
000000000034d6a8	add	x0, sp, #0x8
000000000034d6ac	bl	__ZN9CDVariantC1ERKS_
000000000034d6b0	add	x0, sp, #0x8
000000000034d6b4	bl	__ZNK9CDVariant8AsDoubleEv
000000000034d6b8	fmov	d8, d0
000000000034d6bc	add	x0, sp, #0x8
000000000034d6c0	bl	__ZN9CDVariantD1Ev
000000000034d6c4	fmov	d0, d8
000000000034d6c8	ldp	x29, x30, [sp, #0x70]
000000000034d6cc	ldp	x20, x19, [sp, #0x60]
000000000034d6d0	ldp	d9, d8, [sp, #0x50]
000000000034d6d4	add	sp, sp, #0x80
000000000034d6d8	ret
000000000034d6dc	mov	x19, x0
000000000034d6e0	add	x0, sp, #0x8
000000000034d6e4	bl	__ZN9CDVariantD1Ev
000000000034d6e8	mov	x0, x19
000000000034d6ec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::GetDefaultValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager15GetDefaultValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000034dcf4	sub	sp, sp, #0x40
000000000034dcf8	stp	x20, x19, [sp, #0x20]
000000000034dcfc	stp	x29, x30, [sp, #0x30]
000000000034dd00	add	x29, sp, #0x30
000000000034dd04	mov	x19, x8
000000000034dd08	stp	xzr, xzr, [sp, #0x8]
000000000034dd0c	str	xzr, [sp, #0x18]
000000000034dd10	add	x2, sp, #0x8
000000000034dd14	bl	__ZN17PreferenceManager17FindOrCreateEntryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034dd18	mov	x20, x0
000000000034dd1c	ldrsb	w8, [sp, #0x1f]
000000000034dd20	tbz	w8, #0x1f, 0x34dd2c
000000000034dd24	ldr	x0, [sp, #0x8]
000000000034dd28	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034dd2c	add	x1, x20, #0x78
000000000034dd30	mov	x0, x19
000000000034dd34	bl	__ZN9CDVariantC1ERKS_
000000000034dd38	ldp	x29, x30, [sp, #0x30]
000000000034dd3c	ldp	x20, x19, [sp, #0x20]
000000000034dd40	add	sp, sp, #0x40
000000000034dd44	ret
000000000034dd48	mov	x19, x0
000000000034dd4c	ldrsb	w8, [sp, #0x1f]
000000000034dd50	tbz	w8, #0x1f, 0x34dd5c
000000000034dd54	ldr	x0, [sp, #0x8]
000000000034dd58	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034dd5c	mov	x0, x19
000000000034dd60	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::GetMinValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager11GetMinValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000034dd64	sub	sp, sp, #0x40
000000000034dd68	stp	x20, x19, [sp, #0x20]
000000000034dd6c	stp	x29, x30, [sp, #0x30]
000000000034dd70	add	x29, sp, #0x30
000000000034dd74	mov	x19, x8
000000000034dd78	stp	xzr, xzr, [sp, #0x8]
000000000034dd7c	str	xzr, [sp, #0x18]
000000000034dd80	add	x2, sp, #0x8
000000000034dd84	bl	__ZN17PreferenceManager17FindOrCreateEntryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034dd88	mov	x20, x0
000000000034dd8c	ldrsb	w8, [sp, #0x1f]
000000000034dd90	tbz	w8, #0x1f, 0x34dd9c
000000000034dd94	ldr	x0, [sp, #0x8]
000000000034dd98	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034dd9c	add	x1, x20, #0xc0
000000000034dda0	mov	x0, x19
000000000034dda4	bl	__ZN9CDVariantC1ERKS_
000000000034dda8	ldp	x29, x30, [sp, #0x30]
000000000034ddac	ldp	x20, x19, [sp, #0x20]
000000000034ddb0	add	sp, sp, #0x40
000000000034ddb4	ret
000000000034ddb8	mov	x19, x0
000000000034ddbc	ldrsb	w8, [sp, #0x1f]
000000000034ddc0	tbz	w8, #0x1f, 0x34ddcc
000000000034ddc4	ldr	x0, [sp, #0x8]
000000000034ddc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034ddcc	mov	x0, x19
000000000034ddd0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::GetMaxValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager11GetMaxValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000034dddc	sub	sp, sp, #0x40
000000000034dde0	stp	x20, x19, [sp, #0x20]
000000000034dde4	stp	x29, x30, [sp, #0x30]
000000000034dde8	add	x29, sp, #0x30
000000000034ddec	mov	x19, x8
000000000034ddf0	stp	xzr, xzr, [sp, #0x8]
000000000034ddf4	str	xzr, [sp, #0x18]
000000000034ddf8	add	x2, sp, #0x8
000000000034ddfc	bl	__ZN17PreferenceManager17FindOrCreateEntryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034de00	mov	x20, x0
000000000034de04	ldrsb	w8, [sp, #0x1f]
000000000034de08	tbz	w8, #0x1f, 0x34de14
000000000034de0c	ldr	x0, [sp, #0x8]
000000000034de10	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034de14	add	x1, x20, #0x108
000000000034de18	mov	x0, x19
000000000034de1c	bl	__ZN9CDVariantC1ERKS_
000000000034de20	ldp	x29, x30, [sp, #0x30]
000000000034de24	ldp	x20, x19, [sp, #0x20]
000000000034de28	add	sp, sp, #0x40
000000000034de2c	ret
000000000034de30	mov	x19, x0
000000000034de34	ldrsb	w8, [sp, #0x1f]
000000000034de38	tbz	w8, #0x1f, 0x34de44
000000000034de3c	ldr	x0, [sp, #0x8]
000000000034de40	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034de44	mov	x0, x19
000000000034de48	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::WriteDouble(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager11WriteDoubleERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEdS8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
000000000034d0c0	sub	sp, sp, #0x80
000000000034d0c4	stp	x22, x21, [sp, #0x50]
000000000034d0c8	stp	x20, x19, [sp, #0x60]
000000000034d0cc	stp	x29, x30, [sp, #0x70]
000000000034d0d0	add	x29, sp, #0x70
000000000034d0d4	mov	x19, x2
000000000034d0d8	mov	x20, x1
000000000034d0dc	mov	x21, x0
000000000034d0e0	add	x0, sp, #0x8
000000000034d0e4	bl	__ZN9CDVariantC1Ed
000000000034d0e8	add	x2, sp, #0x8
000000000034d0ec	mov	x0, x21
000000000034d0f0	mov	x1, x20
000000000034d0f4	mov	x3, x19
000000000034d0f8	bl	__ZN17PreferenceManager12WriteVariantERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK9CDVariantS8_
000000000034d0fc	add	x0, sp, #0x8
000000000034d100	bl	__ZN9CDVariantD1Ev
000000000034d104	ldp	x29, x30, [sp, #0x70]
000000000034d108	ldp	x20, x19, [sp, #0x60]
000000000034d10c	ldp	x22, x21, [sp, #0x50]
000000000034d110	add	sp, sp, #0x80
000000000034d114	ret
000000000034d118	mov	x19, x0
000000000034d11c	add	x0, sp, #0x8
000000000034d120	bl	__ZN9CDVariantD1Ev
000000000034d124	mov	x0, x19
000000000034d128	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::ReadBoolean(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager11ReadBooleanERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
000000000034d57c	sub	sp, sp, #0x70
000000000034d580	stp	x20, x19, [sp, #0x50]
000000000034d584	stp	x29, x30, [sp, #0x60]
000000000034d588	add	x29, sp, #0x60
000000000034d58c	bl	__ZN17PreferenceManager17FindOrCreateEntryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034d590	ldr	w8, [x0, #0x44]
000000000034d594	add	x9, x0, #0x78
000000000034d598	cmp	w8, #0x0
000000000034d59c	csel	x1, x9, x0, eq
000000000034d5a0	add	x0, sp, #0x8
000000000034d5a4	bl	__ZN9CDVariantC1ERKS_
000000000034d5a8	add	x0, sp, #0x8
000000000034d5ac	bl	__ZNK9CDVariant6AsBoolEv
000000000034d5b0	mov	x19, x0
000000000034d5b4	add	x0, sp, #0x8
000000000034d5b8	bl	__ZN9CDVariantD1Ev
000000000034d5bc	mov	x0, x19
000000000034d5c0	ldp	x29, x30, [sp, #0x60]
000000000034d5c4	ldp	x20, x19, [sp, #0x50]
000000000034d5c8	add	sp, sp, #0x70
000000000034d5cc	ret
000000000034d5d0	mov	x19, x0
000000000034d5d4	add	x0, sp, #0x8
000000000034d5d8	bl	__ZN9CDVariantD1Ev
000000000034d5dc	mov	x0, x19
000000000034d5e0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::ReadInteger(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager11ReadIntegerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
000000000034d618	sub	sp, sp, #0x70
000000000034d61c	stp	x20, x19, [sp, #0x50]
000000000034d620	stp	x29, x30, [sp, #0x60]
000000000034d624	add	x29, sp, #0x60
000000000034d628	bl	__ZN17PreferenceManager17FindOrCreateEntryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034d62c	ldr	w8, [x0, #0x44]
000000000034d630	add	x9, x0, #0x78
000000000034d634	cmp	w8, #0x0
000000000034d638	csel	x1, x9, x0, eq
000000000034d63c	add	x0, sp, #0x8
000000000034d640	bl	__ZN9CDVariantC1ERKS_
000000000034d644	add	x0, sp, #0x8
000000000034d648	bl	__ZNK9CDVariant5AsIntEv
000000000034d64c	mov	x19, x0
000000000034d650	add	x0, sp, #0x8
000000000034d654	bl	__ZN9CDVariantD1Ev
000000000034d658	mov	x0, x19
000000000034d65c	ldp	x29, x30, [sp, #0x60]
000000000034d660	ldp	x20, x19, [sp, #0x50]
000000000034d664	add	sp, sp, #0x70
000000000034d668	ret
000000000034d66c	mov	x19, x0
000000000034d670	add	x0, sp, #0x8
000000000034d674	bl	__ZN9CDVariantD1Ev
000000000034d678	mov	x0, x19
000000000034d67c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::ReadString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager10ReadStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
000000000034d6f0	sub	sp, sp, #0x70
000000000034d6f4	stp	x20, x19, [sp, #0x50]
000000000034d6f8	stp	x29, x30, [sp, #0x60]
000000000034d6fc	add	x29, sp, #0x60
000000000034d700	mov	x19, x8
000000000034d704	bl	__ZN17PreferenceManager17FindOrCreateEntryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034d708	ldr	w8, [x0, #0x44]
000000000034d70c	add	x9, x0, #0x78
000000000034d710	cmp	w8, #0x0
000000000034d714	csel	x1, x9, x0, eq
000000000034d718	add	x0, sp, #0x8
000000000034d71c	bl	__ZN9CDVariantC1ERKS_
000000000034d720	add	x0, sp, #0x8
000000000034d724	mov	x8, x19
000000000034d728	bl	__ZNK9CDVariant8AsStringEv
000000000034d72c	add	x0, sp, #0x8
000000000034d730	bl	__ZN9CDVariantD1Ev
000000000034d734	ldp	x29, x30, [sp, #0x60]
000000000034d738	ldp	x20, x19, [sp, #0x50]
000000000034d73c	add	sp, sp, #0x70
000000000034d740	ret
000000000034d744	mov	x19, x0
000000000034d748	add	x0, sp, #0x8
000000000034d74c	bl	__ZN9CDVariantD1Ev
000000000034d750	mov	x0, x19
000000000034d754	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PreferenceManager::Entry::~Entry()`

- **符号原名**：`__ZN17PreferenceManager5EntryD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000034de8c	stp	x20, x19, [sp, #-0x20]!
000000000034de90	stp	x29, x30, [sp, #0x10]
000000000034de94	add	x29, sp, #0x10
000000000034de98	mov	x19, x0
000000000034de9c	add	x0, x0, #0x108
000000000034dea0	bl	__ZN9CDVariantD1Ev
000000000034dea4	add	x0, x19, #0xc0
000000000034dea8	bl	__ZN9CDVariantD1Ev
000000000034deac	add	x0, x19, #0x78
000000000034deb0	bl	__ZN9CDVariantD1Ev
000000000034deb4	ldrsb	w8, [x19, #0x77]
000000000034deb8	tbz	w8, #0x1f, 0x34dec4
000000000034debc	ldr	x0, [x19, #0x60]
000000000034dec0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034dec4	ldrsb	w8, [x19, #0x5f]
000000000034dec8	tbz	w8, #0x1f, 0x34ded4
000000000034decc	ldr	x0, [x19, #0x48]
000000000034ded0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034ded4	mov	x0, x19
000000000034ded8	ldp	x29, x30, [sp, #0x10]
000000000034dedc	ldp	x20, x19, [sp], #0x20
000000000034dee0	b	__ZN9CDVariantD1Ev
```

### `PreferenceManager::EntryDefinition::~EntryDefinition()`

- **符号原名**：`__ZN17PreferenceManager15EntryDefinitionD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000034cd28	stp	x20, x19, [sp, #-0x20]!
000000000034cd2c	stp	x29, x30, [sp, #0x10]
000000000034cd30	add	x29, sp, #0x10
000000000034cd34	mov	x19, x0
000000000034cd38	add	x0, x0, #0xb0
000000000034cd3c	bl	__ZN9CDVariantD1Ev
000000000034cd40	add	x0, x19, #0x68
000000000034cd44	bl	__ZN9CDVariantD1Ev
000000000034cd48	add	x0, x19, #0x20
000000000034cd4c	bl	__ZN9CDVariantD1Ev
000000000034cd50	mov	x0, x19
000000000034cd54	ldp	x29, x30, [sp, #0x10]
000000000034cd58	ldp	x20, x19, [sp], #0x20
000000000034cd5c	ret
```

### `PreferenceManager::ReadVariantDefaulted(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDVariant const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager20ReadVariantDefaultedERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK9CDVariantS8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000034d82c	stp	x20, x19, [sp, #-0x20]!
000000000034d830	stp	x29, x30, [sp, #0x10]
000000000034d834	add	x29, sp, #0x10
000000000034d838	mov	x19, x2
000000000034d83c	mov	x20, x8
000000000034d840	mov	x2, x3
000000000034d844	bl	__ZN17PreferenceManager17FindOrCreateEntryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034d848	ldr	w8, [x0, #0x44]
000000000034d84c	cmp	w8, #0x0
000000000034d850	csel	x1, x19, x0, eq
000000000034d854	mov	x0, x20
000000000034d858	ldp	x29, x30, [sp, #0x10]
000000000034d85c	ldp	x20, x19, [sp], #0x20
000000000034d860	b	__ZN9CDVariantC1ERKS_
```

### `PreferenceManager::ReadVariant(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17PreferenceManager11ReadVariantERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000034d5e4	stp	x20, x19, [sp, #-0x20]!
000000000034d5e8	stp	x29, x30, [sp, #0x10]
000000000034d5ec	add	x29, sp, #0x10
000000000034d5f0	mov	x19, x8
000000000034d5f4	bl	__ZN17PreferenceManager17FindOrCreateEntryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000034d5f8	ldr	w8, [x0, #0x44]
000000000034d5fc	add	x9, x0, #0x78
000000000034d600	cmp	w8, #0x0
000000000034d604	csel	x1, x9, x0, eq
000000000034d608	mov	x0, x19
000000000034d60c	ldp	x29, x30, [sp, #0x10]
000000000034d610	ldp	x20, x19, [sp], #0x20
000000000034d614	b	__ZN9CDVariantC1ERKS_
```

### `PreferenceManager::Reload()`

- **符号原名**：`__ZN17PreferenceManager6ReloadEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
000000000034de54	stp	x20, x19, [sp, #-0x20]!
000000000034de58	stp	x29, x30, [sp, #0x10]
000000000034de5c	add	x29, sp, #0x10
000000000034de60	mov	x19, x0
000000000034de64	ldr	x1, [x19, #0x10]!
000000000034de68	sub	x0, x19, #0x8
000000000034de6c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17PreferenceManager5EntryEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
000000000034de70	stp	x19, xzr, [x19, #-0x8]
000000000034de74	str	xzr, [x19, #0x8]
000000000034de78	ldp	x29, x30, [sp, #0x10]
000000000034de7c	ldp	x20, x19, [sp], #0x20
000000000034de80	ret
```

### `PreferenceManager::PreferenceManager()`

- **符号原名**：`__ZN17PreferenceManagerC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
000000000034cd94	mov	x8, x0
000000000034cd98	str	xzr, [x8, #0x10]!
000000000034cd9c	str	xzr, [x0, #0x18]
000000000034cda0	adrp	x9, 851 ; 0x69f000
000000000034cda4	add	x9, x9, #0x5f8
000000000034cda8	stp	x9, x8, [x0]
000000000034cdac	ret
```

