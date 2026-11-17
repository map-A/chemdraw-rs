# 类反汇编规范：`MonomerLibraryDesktop`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：29

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MonomerLibraryDesktop::MonomerLibraryDesktop()` | 43 | Complex |
| `MonomerLibraryDesktop::MonomerLibraryDesktop()` | 1 | Trivial/Inline |
| `MonomerLibraryDesktop::MonomerLibraryDesktop(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 33 | Complex |
| `MonomerLibraryDesktop::InitializeFromSource()` | 346 | Complex |
| `MonomerLibraryDesktop::MonomerLibraryDesktop(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MonomerLibraryDesktop::WillRemoveFromLibraryCollection()` | 9 | Medium |
| `MonomerLibraryDesktop::DeleteCache()` | 51 | Complex |
| `MonomerLibraryDesktop::IsWebLocation() const` | 5 | Medium |
| `MonomerLibraryDesktop::GetLocationType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 5 | Medium |
| `MonomerLibraryDesktop::ValidateSourceLocation() const` | 357 | Complex |
| `MonomerLibraryDesktop::Load()` | 20 | Medium |
| `MonomerLibraryDesktop::LoadFromSource()` | 25 | Medium |
| `MonomerLibraryDesktop::LoadFromCache()` | 92 | Complex |
| `MonomerLibraryDesktop::Synchronize()` | 190 | Complex |
| `MonomerLibraryDesktop::SetSourceLocation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 173 | Complex |
| `MonomerLibraryDesktop::SetNamespace(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 205 | Complex |
| `MonomerLibraryDesktop::Save()` | 229 | Complex |
| `MonomerLibraryDesktop::SaveToStream(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool)` | 18 | Medium |
| `MonomerLibraryDesktop::UpdateCache() const` | 104 | Complex |
| `MonomerLibraryDesktop::LoadFromStream(std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 74 | Complex |
| `MonomerLibraryDesktop::InitializeDiskFileReference()` | 44 | Complex |
| `MonomerLibraryDesktop::GenerateCacheFileNameIfMissing()` | 61 | Complex |
| `MonomerLibraryDesktop::ReadSourceData() const` | 432 | Complex |
| `MonomerLibraryDesktop::ReadCacheData() const` | 50 | Complex |
| `MonomerLibraryDesktop::GetAccessMode() const` | 51 | Complex |
| `MonomerLibraryDesktop::GetSyncStatus() const` | 2 | Trivial/Inline |
| `MonomerLibraryDesktop::SetSyncStatus(MonomerLibraryDesktop::SyncStatus)` | 19 | Medium |
| `MonomerLibraryDesktop::~MonomerLibraryDesktop()` | 18 | Medium |
| `MonomerLibraryDesktop::~MonomerLibraryDesktop()` | 19 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MonomerLibraryDesktop::ReadSourceData() const`

- **符号原名**：`__ZNK21MonomerLibraryDesktop14ReadSourceDataEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：432 行

```asm
0000000000160020	stp	x28, x27, [sp, #-0x50]!
0000000000160024	stp	x24, x23, [sp, #0x10]
0000000000160028	stp	x22, x21, [sp, #0x20]
000000000016002c	stp	x20, x19, [sp, #0x30]
0000000000160030	stp	x29, x30, [sp, #0x40]
0000000000160034	add	x29, sp, #0x40
0000000000160038	sub	sp, sp, #0x1c0
000000000016003c	mov	x20, x0
0000000000160040	mov	x19, x8
0000000000160044	stp	xzr, xzr, [x8]
0000000000160048	str	xzr, [x8, #0x10]
000000000016004c	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
0000000000160050	bl	__ZN12_GLOBAL__N_18IsWebURLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000160054	tbz	w0, #0x0, 0x1601b8
0000000000160058	mov	x0, x20
000000000016005c	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
0000000000160060	mov	x1, x0
0000000000160064	add	x0, sp, #0x20
0000000000160068	bl	0x57445c ; symbol stub for: __ZN3URLC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000016006c	adrp	x1, 1210 ; 0x61a000
0000000000160070	add	x1, x1, #0x6d8 ; literal pool for: "The monomer library could not be loaded\n\n"
0000000000160074	sub	x0, x29, #0xb0
0000000000160078	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016007c	adrp	x1, 1210 ; 0x61a000
0000000000160080	add	x1, x1, #0x903 ; literal pool for: "Unable to read the monomer library from "
0000000000160084	sub	x0, x29, #0xb0
0000000000160088	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000016008c	ldr	q0, [x0]
0000000000160090	ldr	x8, [x0, #0x10]
0000000000160094	str	x8, [sp, #0x40]
0000000000160098	str	q0, [sp, #0x30]
000000000016009c	stp	xzr, xzr, [x0, #0x8]
00000000001600a0	str	xzr, [x0]
00000000001600a4	add	x20, sp, #0x100
00000000001600a8	add	x8, sp, #0x100
00000000001600ac	add	x0, sp, #0x20
00000000001600b0	bl	0x57514c ; symbol stub for: __ZNK3URL9GetStringEv
00000000001600b4	ldrb	w8, [sp, #0x117]
00000000001600b8	sxtb	w9, w8
00000000001600bc	ldp	x10, x11, [sp, #0x100]
00000000001600c0	cmp	w9, #0x0
00000000001600c4	csel	x1, x10, x20, lt
00000000001600c8	csel	x2, x11, x8, lt
00000000001600cc	add	x0, sp, #0x30
00000000001600d0	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001600d4	ldr	q0, [x0]
00000000001600d8	ldr	x8, [x0, #0x10]
00000000001600dc	stur	x8, [x29, #-0x50]
00000000001600e0	stur	q0, [x29, #-0x60]
00000000001600e4	stp	xzr, xzr, [x0, #0x8]
00000000001600e8	str	xzr, [x0]
00000000001600ec	ldrsb	w8, [sp, #0x117]
00000000001600f0	tbz	w8, #0x1f, 0x1600fc
00000000001600f4	ldr	x0, [sp, #0x100]
00000000001600f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001600fc	ldrsb	w8, [sp, #0x47]
0000000000160100	tbz	w8, #0x1f, 0x16010c
0000000000160104	ldr	x0, [sp, #0x30]
0000000000160108	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016010c	ldursb	w8, [x29, #-0x99]
0000000000160110	tbz	w8, #0x1f, 0x16011c
0000000000160114	ldur	x0, [x29, #-0xb0]
0000000000160118	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016011c	stur	wzr, [x29, #-0xb0]
0000000000160120	sub	x22, x29, #0xb0
0000000000160124	add	x21, x22, #0x10
0000000000160128	stp	xzr, xzr, [x29, #-0xa0]
000000000016012c	stur	x21, [x29, #-0xa8]
0000000000160130	movi.2d	v0, #0000000000000000
0000000000160134	stp	q0, q0, [x29, #-0x90]
0000000000160138	stur	q0, [x29, #-0x70]
000000000016013c	bl	__ZN17LocatableServiceTI11HTTPServiceE10GetServiceEv
0000000000160140	mov	x20, x0
0000000000160144	add	x8, sp, #0xe8
0000000000160148	add	x0, sp, #0x20
000000000016014c	bl	0x57514c ; symbol stub for: __ZNK3URL9GetStringEv
0000000000160150	add	x0, sp, #0x30
0000000000160154	add	x1, sp, #0xe8
0000000000160158	bl	0x57373c ; symbol stub for: __ZN11HTTPService7RequestC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000016015c	ldr	x8, [x20]
0000000000160160	ldr	x9, [x8, #0x18]
0000000000160164	add	x23, sp, #0x100
0000000000160168	add	x8, sp, #0x100
000000000016016c	add	x1, sp, #0x30
0000000000160170	mov	x0, x20
0000000000160174	blr	x9
0000000000160178	add	x20, x22, #0x8
000000000016017c	ldr	w8, [sp, #0x100]
0000000000160180	stur	w8, [x29, #-0xb0]
0000000000160184	ldur	x1, [x29, #-0xa0]
0000000000160188	mov	x0, x20
000000000016018c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000160190	ldp	x9, x8, [sp, #0x108]
0000000000160194	stp	x9, x8, [x29, #-0xa8]
0000000000160198	ldr	x9, [sp, #0x118]
000000000016019c	stur	x9, [x29, #-0x98]
00000000001601a0	cbz	x9, 0x1602a0
00000000001601a4	add	x9, x23, #0x10
00000000001601a8	str	x21, [x8, #0x10]
00000000001601ac	str	x9, [sp, #0x108]
00000000001601b0	stp	xzr, xzr, [x9]
00000000001601b4	b	0x1602a4
00000000001601b8	ldr	x0, [x20, #0xa8]
00000000001601bc	mov	w1, #0x0
00000000001601c0	bl	__ZN13FileReference41SetMountServerVolumeWhenResolvingBookmarkEb
00000000001601c4	ldr	x0, [x20, #0xa8]
00000000001601c8	ldr	x8, [x0]
00000000001601cc	ldr	x8, [x8, #0x70]
00000000001601d0	blr	x8
00000000001601d4	tbz	w0, #0x0, 0x16044c
00000000001601d8	ldr	x0, [x20, #0xa8]
00000000001601dc	ldr	x8, [x0]
00000000001601e0	ldr	x9, [x8, #0x18]
00000000001601e4	add	x20, sp, #0x100
00000000001601e8	add	x8, sp, #0x100
00000000001601ec	blr	x9
00000000001601f0	ldrsb	w8, [sp, #0x117]
00000000001601f4	ldr	x9, [sp, #0x100]
00000000001601f8	cmp	w8, #0x0
00000000001601fc	csel	x1, x9, x20, lt
0000000000160200	sub	x0, x29, #0xb0
0000000000160204	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000160208	add	x0, sp, #0x30
000000000016020c	sub	x1, x29, #0xb0
0000000000160210	bl	__ZN6CwFileC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000160214	ldursb	w8, [x29, #-0x99]
0000000000160218	tbz	w8, #0x1f, 0x160224
000000000016021c	ldur	x0, [x29, #-0xb0]
0000000000160220	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000160224	ldrsb	w8, [sp, #0x117]
0000000000160228	tbz	w8, #0x1f, 0x160234
000000000016022c	ldr	x0, [sp, #0x100]
0000000000160230	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000160234	add	x0, sp, #0x30
0000000000160238	mov	w1, #0x4d44
000000000016023c	movk	w1, #0x4348, lsl #16
0000000000160240	bl	__ZN13FileInterface4OpenEj
0000000000160244	stur	xzr, [x29, #-0xb0]
0000000000160248	add	x0, sp, #0x30
000000000016024c	sub	x1, x29, #0xb0
0000000000160250	bl	__ZNK13FileInterface6GetEOFEPl
0000000000160254	ldur	x1, [x29, #-0xb0]
0000000000160258	mov	x0, x19
000000000016025c	mov	w2, #0x0
0000000000160260	bl	0x575500 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6resizeEmc
0000000000160264	add	x0, sp, #0x30
0000000000160268	mov	x1, x19
000000000016026c	bl	__ZN13FileInterface4ReadERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000160270	add	x20, sp, #0x30
0000000000160274	add	x0, sp, #0x30
0000000000160278	bl	__ZN13FileInterface5CloseEv
000000000016027c	adrp	x8, 1331 ; 0x693000
0000000000160280	add	x8, x8, #0x88
0000000000160284	add	x8, x8, #0x10
0000000000160288	str	x8, [sp, #0x30]
000000000016028c	add	x0, x20, #0x48
0000000000160290	bl	__ZN16MacFileReferenceD1Ev
0000000000160294	add	x0, sp, #0x30
0000000000160298	bl	__ZN13FileInterfaceD2Ev
000000000016029c	b	0x160430
00000000001602a0	stur	x21, [x29, #-0xa8]
00000000001602a4	add	x21, x23, #0x8
00000000001602a8	add	x22, x22, #0x20
00000000001602ac	add	x8, sp, #0x100
00000000001602b0	add	x24, x8, #0x20
00000000001602b4	ldursb	w8, [x29, #-0x79]
00000000001602b8	tbz	w8, #0x1f, 0x1602c4
00000000001602bc	ldur	x0, [x29, #-0x90]
00000000001602c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001602c4	add	x23, sp, #0x100
00000000001602c8	ldr	q0, [x24]
00000000001602cc	str	q0, [x22]
00000000001602d0	ldr	x8, [x24, #0x10]
00000000001602d4	str	x8, [x22, #0x10]
00000000001602d8	strb	wzr, [sp, #0x137]
00000000001602dc	strb	wzr, [sp, #0x120]
00000000001602e0	sub	x8, x29, #0xb0
00000000001602e4	add	x22, x8, #0x38
00000000001602e8	ldursb	w8, [x29, #-0x61]
00000000001602ec	tbnz	w8, #0x1f, 0x16030c
00000000001602f0	ldur	q0, [x23, #0x38]
00000000001602f4	str	q0, [x22]
00000000001602f8	ldr	x8, [sp, #0x148]
00000000001602fc	str	x8, [x22, #0x10]
0000000000160300	strb	wzr, [sp, #0x14f]
0000000000160304	strb	wzr, [sp, #0x138]
0000000000160308	b	0x16033c
000000000016030c	ldur	x0, [x29, #-0x78]
0000000000160310	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000160314	ldrsb	w8, [sp, #0x137]
0000000000160318	ldur	q0, [x23, #0x38]
000000000016031c	str	q0, [x22]
0000000000160320	ldr	x9, [sp, #0x148]
0000000000160324	str	x9, [x22, #0x10]
0000000000160328	strb	wzr, [sp, #0x14f]
000000000016032c	strb	wzr, [sp, #0x138]
0000000000160330	tbz	w8, #0x1f, 0x16033c
0000000000160334	ldr	x0, [sp, #0x120]
0000000000160338	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016033c	ldr	x1, [sp, #0x110]
0000000000160340	mov	x0, x21
0000000000160344	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000160348	add	x8, sp, #0x30
000000000016034c	add	x0, x8, #0x48
0000000000160350	ldr	x1, [sp, #0x80]
0000000000160354	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000160358	ldrsb	w8, [sp, #0x77]
000000000016035c	tbz	w8, #0x1f, 0x160368
0000000000160360	ldr	x0, [sp, #0x60]
0000000000160364	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000160368	ldrsb	w8, [sp, #0x5f]
000000000016036c	tbz	w8, #0x1f, 0x160378
0000000000160370	ldr	x0, [sp, #0x48]
0000000000160374	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000160378	ldrsb	w8, [sp, #0x47]
000000000016037c	tbz	w8, #0x1f, 0x160388
0000000000160380	ldr	x0, [sp, #0x30]
0000000000160384	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000160388	ldrsb	w8, [sp, #0xff]
000000000016038c	tbz	w8, #0x1f, 0x160398
0000000000160390	ldr	x0, [sp, #0xe8]
0000000000160394	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000160398	ldur	w8, [x29, #-0xb0]
000000000016039c	cmp	w8, #0xc8
00000000001603a0	b.ne	0x1604c0
00000000001603a4	ldursb	w8, [x29, #-0x61]
00000000001603a8	tbnz	w8, #0x1f, 0x1603c0
00000000001603ac	ldr	q0, [x22]
00000000001603b0	str	q0, [sp]
00000000001603b4	ldr	x8, [x22, #0x10]
00000000001603b8	str	x8, [sp, #0x10]
00000000001603bc	b	0x1603dc
00000000001603c0	ldp	x1, x2, [x29, #-0x78]
00000000001603c4	mov	x0, sp
00000000001603c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001603cc	ldursb	w8, [x29, #-0x61]
00000000001603d0	tbz	w8, #0x1f, 0x1603dc
00000000001603d4	ldur	x0, [x29, #-0x78]
00000000001603d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001603dc	ldursb	w8, [x29, #-0x79]
00000000001603e0	tbz	w8, #0x1f, 0x1603ec
00000000001603e4	ldur	x0, [x29, #-0x90]
00000000001603e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001603ec	ldur	x1, [x29, #-0xa0]
00000000001603f0	mov	x0, x20
00000000001603f4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000001603f8	ldursb	w8, [x29, #-0x49]
00000000001603fc	tbz	w8, #0x1f, 0x160408
0000000000160400	ldur	x0, [x29, #-0x60]
0000000000160404	bl	0x5759a4 ; symbol stub for: __ZdlPv
; ... (truncated 182 instructions)
```

### `MonomerLibraryDesktop::ValidateSourceLocation() const`

- **符号原名**：`__ZNK21MonomerLibraryDesktop22ValidateSourceLocationEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：357 行

```asm
000000000015e66c	sub	sp, sp, #0x100
000000000015e670	stp	x22, x21, [sp, #0xd0]
000000000015e674	stp	x20, x19, [sp, #0xe0]
000000000015e678	stp	x29, x30, [sp, #0xf0]
000000000015e67c	add	x29, sp, #0xf0
000000000015e680	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
000000000015e684	ldrsb	w8, [x0, #0x17]
000000000015e688	tbnz	w8, #0x1f, 0x15e6a0
000000000015e68c	ldr	q0, [x0]
000000000015e690	ldr	x8, [x0, #0x10]
000000000015e694	str	x8, [sp, #0x80]
000000000015e698	str	q0, [sp, #0x70]
000000000015e69c	b	0x15e6ac
000000000015e6a0	ldp	x1, x2, [x0]
000000000015e6a4	add	x0, sp, #0x70
000000000015e6a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000015e6ac	ldrb	w8, [sp, #0x87]
000000000015e6b0	sxtb	w9, w8
000000000015e6b4	ldr	x10, [sp, #0x78]
000000000015e6b8	cmp	w9, #0x0
000000000015e6bc	csel	x8, x10, x8, lt
000000000015e6c0	cbz	x8, 0x15e890
000000000015e6c4	add	x0, sp, #0x70
000000000015e6c8	bl	__ZN12_GLOBAL__N_18IsWebURLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015e6cc	tbnz	w0, #0x0, 0x15e7ac
000000000015e6d0	add	x8, sp, #0x48
000000000015e6d4	add	x0, sp, #0x70
000000000015e6d8	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015e6dc	add	x8, sp, #0x60
000000000015e6e0	add	x0, sp, #0x48
000000000015e6e4	bl	__ZN13FileReference7SCreateENSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE
000000000015e6e8	ldrsb	w8, [sp, #0x5f]
000000000015e6ec	tbz	w8, #0x1f, 0x15e6f8
000000000015e6f0	ldr	x0, [sp, #0x48]
000000000015e6f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015e6f8	ldr	x0, [sp, #0x60]
000000000015e6fc	ldr	x8, [x0]
000000000015e700	ldr	x8, [x8, #0x68]
000000000015e704	blr	x8
000000000015e708	tbnz	w0, #0x0, 0x15e8c4
000000000015e70c	ldr	x0, [sp, #0x60]
000000000015e710	ldr	x8, [x0]
000000000015e714	ldr	x8, [x8, #0x70]
000000000015e718	blr	x8
000000000015e71c	tbz	w0, #0x0, 0x15e8c4
000000000015e720	ldr	x0, [sp, #0x60]
000000000015e724	ldr	x8, [x0]
000000000015e728	ldr	x9, [x8, #0x48]
000000000015e72c	add	x8, sp, #0x30
000000000015e730	blr	x9
000000000015e734	sub	x0, x29, #0x40
000000000015e738	add	x1, sp, #0x30
000000000015e73c	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015e740	adrp	x1, 1212 ; 0x61a000
000000000015e744	add	x1, x1, #0x72f ; literal pool for: "json"
000000000015e748	add	x0, sp, #0x18
000000000015e74c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000015e750	sub	x0, x29, #0x60
000000000015e754	add	x1, sp, #0x18
000000000015e758	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015e75c	sub	x0, x29, #0x40
000000000015e760	sub	x1, x29, #0x60
000000000015e764	bl	0x5749f0 ; symbol stub for: __ZNK10UTF8String16EqualsIgnoreCaseERK14UTF8StringBase
000000000015e768	mov	x19, x0
000000000015e76c	sub	x0, x29, #0x60
000000000015e770	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
000000000015e774	ldrsb	w8, [sp, #0x2f]
000000000015e778	tbz	w8, #0x1f, 0x15e784
000000000015e77c	ldr	x0, [sp, #0x18]
000000000015e780	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015e784	sub	x0, x29, #0x40
000000000015e788	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
000000000015e78c	ldrsb	w8, [sp, #0x47]
000000000015e790	tbz	w8, #0x1f, 0x15e79c
000000000015e794	ldr	x0, [sp, #0x30]
000000000015e798	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015e79c	tbz	w19, #0x0, 0x15e9ac
000000000015e7a0	add	x8, sp, #0x60
000000000015e7a4	add	x0, x8, #0x8
000000000015e7a8	bl	__ZN5boost6detail12shared_countD2Ev
000000000015e7ac	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
000000000015e7b0	add	x8, sp, #0x30
000000000015e7b4	bl	0x574dbc ; symbol stub for: __ZNK17cceMonomerManager25GetSharedMonomerLibrariesEv
000000000015e7b8	ldp	x20, x21, [sp, #0x30]
000000000015e7bc	ldrsb	w8, [sp, #0x87]
000000000015e7c0	tbnz	w8, #0x1f, 0x15e7d8
000000000015e7c4	ldr	q0, [sp, #0x70]
000000000015e7c8	str	q0, [sp]
000000000015e7cc	ldr	x8, [sp, #0x80]
000000000015e7d0	str	x8, [sp, #0x10]
000000000015e7d4	b	0x15e7e4
000000000015e7d8	ldp	x1, x2, [sp, #0x70]
000000000015e7dc	mov	x0, sp
000000000015e7e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000015e7e4	cmp	x20, x21
000000000015e7e8	b.eq	0x15e840
000000000015e7ec	sub	x0, x29, #0x40
000000000015e7f0	mov	x1, sp
000000000015e7f4	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015e7f8	ldr	x0, [x20]
000000000015e7fc	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
000000000015e800	mov	x1, x0
000000000015e804	sub	x0, x29, #0x60
000000000015e808	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015e80c	sub	x0, x29, #0x40
000000000015e810	sub	x1, x29, #0x60
000000000015e814	bl	0x5749f0 ; symbol stub for: __ZNK10UTF8String16EqualsIgnoreCaseERK14UTF8StringBase
000000000015e818	mov	x19, x0
000000000015e81c	sub	x0, x29, #0x60
000000000015e820	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
000000000015e824	sub	x0, x29, #0x40
000000000015e828	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
000000000015e82c	tbnz	w19, #0x0, 0x15e840
000000000015e830	add	x20, x20, #0x10
000000000015e834	cmp	x20, x21
000000000015e838	b.ne	0x15e7ec
000000000015e83c	mov	x20, x21
000000000015e840	ldrsb	w8, [sp, #0x17]
000000000015e844	tbz	w8, #0x1f, 0x15e850
000000000015e848	ldr	x0, [sp]
000000000015e84c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015e850	ldr	x8, [sp, #0x38]
000000000015e854	cmp	x20, x8
000000000015e858	b.ne	0x15e938
000000000015e85c	add	x8, sp, #0x30
000000000015e860	stur	x8, [x29, #-0x40]
000000000015e864	sub	x0, x29, #0x40
000000000015e868	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000015e86c	ldrsb	w8, [sp, #0x87]
000000000015e870	tbz	w8, #0x1f, 0x15e87c
000000000015e874	ldr	x0, [sp, #0x70]
000000000015e878	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015e87c	ldp	x29, x30, [sp, #0xf0]
000000000015e880	ldp	x20, x19, [sp, #0xe0]
000000000015e884	ldp	x22, x21, [sp, #0xd0]
000000000015e888	add	sp, sp, #0x100
000000000015e88c	ret
000000000015e890	mov	w0, #0x10
000000000015e894	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000015e898	mov	x20, x0
000000000015e89c	adrp	x1, 1212 ; 0x61a000
000000000015e8a0	add	x1, x1, #0x6a8 ; literal pool for: "Empty locations for libraries are not permitted"
000000000015e8a4	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000015e8a8	adrp	x1, 1308 ; 0x67a000
000000000015e8ac	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000015e8b0	adrp	x2, 1308 ; 0x67a000
000000000015e8b4	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000015e8b8	mov	x0, x20
000000000015e8bc	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000015e8c0	b	0x15ea30
000000000015e8c4	mov	w0, #0x10
000000000015e8c8	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000015e8cc	mov	x20, x0
000000000015e8d0	adrp	x1, 1212 ; 0x61a000
000000000015e8d4	add	x1, x1, #0x6d8 ; literal pool for: "The monomer library could not be loaded\n\n"
000000000015e8d8	sub	x0, x29, #0x60
000000000015e8dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000015e8e0	adrp	x1, 1212 ; 0x61a000
000000000015e8e4	add	x1, x1, #0x702 ; literal pool for: "The specified monomer library does not exist"
000000000015e8e8	sub	x0, x29, #0x60
000000000015e8ec	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000015e8f0	ldr	q0, [x0]
000000000015e8f4	ldr	x8, [x0, #0x10]
000000000015e8f8	stur	x8, [x29, #-0x30]
000000000015e8fc	stur	q0, [x29, #-0x40]
000000000015e900	stp	xzr, xzr, [x0, #0x8]
000000000015e904	str	xzr, [x0]
000000000015e908	mov	w21, #0x1
000000000015e90c	sub	x1, x29, #0x40
000000000015e910	mov	x0, x20
000000000015e914	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015e918	mov	w21, #0x0
000000000015e91c	adrp	x1, 1308 ; 0x67a000
000000000015e920	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000015e924	adrp	x2, 1308 ; 0x67a000
000000000015e928	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000015e92c	mov	x0, x20
000000000015e930	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000015e934	b	0x15ea30
000000000015e938	mov	w0, #0x10
000000000015e93c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000015e940	mov	x20, x0
000000000015e944	adrp	x1, 1212 ; 0x61a000
000000000015e948	add	x1, x1, #0x6d8 ; literal pool for: "The monomer library could not be loaded\n\n"
000000000015e94c	sub	x0, x29, #0x60
000000000015e950	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000015e954	adrp	x1, 1212 ; 0x61a000
000000000015e958	add	x1, x1, #0x792 ; literal pool for: "The specified monomer library is already loaded"
000000000015e95c	sub	x0, x29, #0x60
000000000015e960	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000015e964	ldr	q0, [x0]
000000000015e968	ldr	x8, [x0, #0x10]
000000000015e96c	stur	x8, [x29, #-0x30]
000000000015e970	stur	q0, [x29, #-0x40]
000000000015e974	stp	xzr, xzr, [x0, #0x8]
000000000015e978	str	xzr, [x0]
000000000015e97c	mov	w21, #0x1
000000000015e980	sub	x1, x29, #0x40
000000000015e984	mov	x0, x20
000000000015e988	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015e98c	mov	w21, #0x0
000000000015e990	adrp	x1, 1308 ; 0x67a000
000000000015e994	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000015e998	adrp	x2, 1308 ; 0x67a000
000000000015e99c	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000015e9a0	mov	x0, x20
000000000015e9a4	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000015e9a8	b	0x15ea30
000000000015e9ac	mov	w0, #0x10
000000000015e9b0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000015e9b4	mov	x20, x0
000000000015e9b8	adrp	x1, 1212 ; 0x61a000
000000000015e9bc	add	x1, x1, #0x734 ; literal pool for: "The monomer library could not be loaded\n\nThere was an error reading the monomer library from "
000000000015e9c0	sub	x0, x29, #0x60
000000000015e9c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000015e9c8	ldrb	w8, [sp, #0x87]
000000000015e9cc	sxtb	w9, w8
000000000015e9d0	ldp	x10, x11, [sp, #0x70]
000000000015e9d4	cmp	w9, #0x0
000000000015e9d8	add	x9, sp, #0x70
000000000015e9dc	csel	x1, x10, x9, lt
000000000015e9e0	csel	x2, x11, x8, lt
000000000015e9e4	sub	x0, x29, #0x60
000000000015e9e8	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000015e9ec	ldr	q0, [x0]
000000000015e9f0	ldr	x8, [x0, #0x10]
000000000015e9f4	stur	x8, [x29, #-0x30]
000000000015e9f8	stur	q0, [x29, #-0x40]
000000000015e9fc	stp	xzr, xzr, [x0, #0x8]
000000000015ea00	str	xzr, [x0]
000000000015ea04	mov	w21, #0x1
000000000015ea08	sub	x1, x29, #0x40
000000000015ea0c	mov	x0, x20
000000000015ea10	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015ea14	mov	w21, #0x0
000000000015ea18	adrp	x1, 1308 ; 0x67a000
000000000015ea1c	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000015ea20	adrp	x2, 1308 ; 0x67a000
000000000015ea24	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000015ea28	mov	x0, x20
000000000015ea2c	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000015ea30	brk	#0x1
000000000015ea34	b	0x15ea8c
000000000015ea38	b	0x15eac0
000000000015ea3c	mov	x19, x0
000000000015ea40	ldursb	w8, [x29, #-0x29]
000000000015ea44	tbz	w8, #0x1f, 0x15ea50
000000000015ea48	ldur	x0, [x29, #-0x40]
000000000015ea4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015ea50	ldursb	w8, [x29, #-0x49]
; ... (truncated 107 instructions)
```

### `MonomerLibraryDesktop::InitializeFromSource()`

- **符号原名**：`__ZN21MonomerLibraryDesktop20InitializeFromSourceEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：346 行

```asm
000000000015deb4	sub	sp, sp, #0x150
000000000015deb8	stp	x28, x27, [sp, #0xf0]
000000000015debc	stp	x26, x25, [sp, #0x100]
000000000015dec0	stp	x24, x23, [sp, #0x110]
000000000015dec4	stp	x22, x21, [sp, #0x120]
000000000015dec8	stp	x20, x19, [sp, #0x130]
000000000015decc	stp	x29, x30, [sp, #0x140]
000000000015ded0	add	x29, sp, #0x140
000000000015ded4	mov	x19, x0
000000000015ded8	adrp	x8, 1309 ; 0x67a000
000000000015dedc	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000015dee0	ldr	x8, [x8]
000000000015dee4	stur	x8, [x29, #-0x68]
000000000015dee8	bl	0x574d20 ; symbol stub for: __ZNK17cceMonomerLibrary12GetNamespaceEv
000000000015deec	ldrb	w8, [x0, #0x17]
000000000015def0	sxtb	w9, w8
000000000015def4	ldr	x10, [x0, #0x8]
000000000015def8	cmp	w9, #0x0
000000000015defc	csel	x8, x10, x8, lt
000000000015df00	cbz	x8, 0x15df4c
000000000015df04	ldr	x8, [x19]
000000000015df08	ldr	x8, [x8, #0x28]
000000000015df0c	mov	x0, x19
000000000015df10	blr	x8
000000000015df14	ldur	x8, [x29, #-0x68]
000000000015df18	adrp	x9, 1309 ; 0x67a000
000000000015df1c	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000015df20	ldr	x9, [x9]
000000000015df24	cmp	x9, x8
000000000015df28	b.ne	0x15e334
000000000015df2c	ldp	x29, x30, [sp, #0x140]
000000000015df30	ldp	x20, x19, [sp, #0x130]
000000000015df34	ldp	x22, x21, [sp, #0x120]
000000000015df38	ldp	x24, x23, [sp, #0x110]
000000000015df3c	ldp	x26, x25, [sp, #0x100]
000000000015df40	ldp	x28, x27, [sp, #0xf0]
000000000015df44	add	sp, sp, #0x150
000000000015df48	ret
000000000015df4c	mov	x0, x19
000000000015df50	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
000000000015df54	ldrb	w8, [x0, #0x17]
000000000015df58	sxtb	w9, w8
000000000015df5c	ldr	x10, [x0, #0x8]
000000000015df60	cmp	w9, #0x0
000000000015df64	csel	x8, x10, x8, lt
000000000015df68	cbz	x8, 0x15df04
000000000015df6c	mov	x0, x19
000000000015df70	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
000000000015df74	mov	x20, x0
000000000015df78	stp	xzr, xzr, [sp, #0x38]
000000000015df7c	str	xzr, [sp, #0x30]
000000000015df80	bl	__ZN12_GLOBAL__N_18IsWebURLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015df84	cbz	w0, 0x15e040
000000000015df88	add	x0, sp, #0x50
000000000015df8c	mov	x1, x20
000000000015df90	bl	0x57445c ; symbol stub for: __ZN3URLC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015df94	add	x8, sp, #0xa0
000000000015df98	add	x0, sp, #0x50
000000000015df9c	bl	0x575134 ; symbol stub for: __ZNK3URL7GetNameEv
000000000015dfa0	ldr	q0, [sp, #0xa0]
000000000015dfa4	str	q0, [sp, #0x30]
000000000015dfa8	ldr	x8, [sp, #0xb0]
000000000015dfac	str	x8, [sp, #0x40]
000000000015dfb0	add	x8, sp, #0xa0
000000000015dfb4	add	x0, sp, #0x50
000000000015dfb8	bl	0x575128 ; symbol stub for: __ZNK3URL16GetPathExtensionEv
000000000015dfbc	ldrb	w9, [sp, #0xb7]
000000000015dfc0	sxtb	w8, w9
000000000015dfc4	ldr	x10, [sp, #0xa8]
000000000015dfc8	cmp	w8, #0x0
000000000015dfcc	csel	x9, x10, x9, lt
000000000015dfd0	cbz	x9, 0x15e028
000000000015dfd4	ldrb	w8, [sp, #0x47]
000000000015dfd8	sxtb	w10, w8
000000000015dfdc	ldr	x11, [sp, #0x38]
000000000015dfe0	cmp	w10, #0x0
000000000015dfe4	csel	x8, x11, x8, lt
000000000015dfe8	mvn	x9, x9
000000000015dfec	add	x3, x8, x9
000000000015dff0	add	x0, sp, #0x78
000000000015dff4	add	x1, sp, #0x30
000000000015dff8	add	x4, sp, #0x10
000000000015dffc	mov	x2, #0x0
000000000015e000	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000015e004	ldrsb	w8, [sp, #0x47]
000000000015e008	tbz	w8, #0x1f, 0x15e014
000000000015e00c	ldr	x0, [sp, #0x30]
000000000015e010	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015e014	ldur	q0, [sp, #0x78]
000000000015e018	str	q0, [sp, #0x30]
000000000015e01c	ldr	x8, [sp, #0x88]
000000000015e020	str	x8, [sp, #0x40]
000000000015e024	ldrb	w8, [sp, #0xb7]
000000000015e028	tbz	w8, #0x7, 0x15e034
000000000015e02c	ldr	x0, [sp, #0xa0]
000000000015e030	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015e034	add	x0, sp, #0x50
000000000015e038	bl	0x57481c ; symbol stub for: __ZN7URLBaseD2Ev
000000000015e03c	b	0x15e098
000000000015e040	add	x8, sp, #0xa0
000000000015e044	mov	x0, x20
000000000015e048	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015e04c	add	x8, sp, #0x50
000000000015e050	add	x0, sp, #0xa0
000000000015e054	bl	__ZN13FileReference7SCreateENSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE
000000000015e058	ldrsb	w8, [sp, #0xb7]
000000000015e05c	tbz	w8, #0x1f, 0x15e068
000000000015e060	ldr	x0, [sp, #0xa0]
000000000015e064	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015e068	ldr	x0, [sp, #0x50]
000000000015e06c	ldr	x8, [x0]
000000000015e070	ldr	x9, [x8, #0x38]
000000000015e074	add	x8, sp, #0x78
000000000015e078	blr	x9
000000000015e07c	ldur	q0, [sp, #0x78]
000000000015e080	str	q0, [sp, #0x30]
000000000015e084	ldr	x8, [sp, #0x88]
000000000015e088	str	x8, [sp, #0x40]
000000000015e08c	add	x8, sp, #0x50
000000000015e090	add	x0, x8, #0x8
000000000015e094	bl	__ZN5boost6detail12shared_countD2Ev
000000000015e098	add	x0, sp, #0x50
000000000015e09c	bl	0x575878 ; symbol stub for: __ZNSt3__16localeC1Ev
000000000015e0a0	mov	w8, #0x4000
000000000015e0a4	str	w8, [sp, #0x78]
000000000015e0a8	add	x8, sp, #0x78
000000000015e0ac	add	x20, x8, #0x8
000000000015e0b0	add	x1, sp, #0x50
000000000015e0b4	mov	x0, x20
000000000015e0b8	bl	0x57586c ; symbol stub for: __ZNSt3__16localeC1ERKS0_
000000000015e0bc	add	x0, sp, #0x30
000000000015e0c0	add	x1, sp, #0x78
000000000015e0c4	bl	__ZN5boost9algorithm7trim_ifINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS0_6detail14is_classifiedFEEEvRT_T0_
000000000015e0c8	mov	x0, x20
000000000015e0cc	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000015e0d0	add	x0, sp, #0x50
000000000015e0d4	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000015e0d8	ldrsb	w8, [sp, #0x47]
000000000015e0dc	tbnz	w8, #0x1f, 0x15e0f4
000000000015e0e0	ldr	q0, [sp, #0x30]
000000000015e0e4	str	q0, [sp, #0x10]
000000000015e0e8	ldr	x8, [sp, #0x40]
000000000015e0ec	str	x8, [sp, #0x20]
000000000015e0f0	b	0x15e100
000000000015e0f4	ldp	x1, x2, [sp, #0x30]
000000000015e0f8	add	x0, sp, #0x10
000000000015e0fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000015e100	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
000000000015e104	ldr	x8, [x0]
000000000015e108	ldr	x8, [x8, #0x30]
000000000015e10c	add	x1, sp, #0x10
000000000015e110	blr	x8
000000000015e114	str	x19, [sp, #0x8]
000000000015e118	cbz	w0, 0x15e1a0
000000000015e11c	ldrb	w8, [sp, #0x47]
000000000015e120	sxtb	w9, w8
000000000015e124	ldr	x10, [sp, #0x38]
000000000015e128	cmp	w9, #0x0
000000000015e12c	csel	x20, x10, x8, lt
000000000015e130	add	x1, x20, #0x1
000000000015e134	add	x19, sp, #0xa0
000000000015e138	add	x0, sp, #0xa0
000000000015e13c	add	x2, sp, #0x78
000000000015e140	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
000000000015e144	ldrsb	w8, [sp, #0xb7]
000000000015e148	ldr	x9, [sp, #0xa0]
000000000015e14c	cmp	w8, #0x0
000000000015e150	csel	x21, x9, x19, lt
000000000015e154	cbz	x20, 0x15e178
000000000015e158	ldrsb	w8, [sp, #0x47]
000000000015e15c	ldr	x9, [sp, #0x30]
000000000015e160	cmp	w8, #0x0
000000000015e164	add	x8, sp, #0x30
000000000015e168	csel	x1, x9, x8, lt
000000000015e16c	mov	x0, x21
000000000015e170	mov	x2, x20
000000000015e174	bl	0x575e9c ; symbol stub for: _memmove
000000000015e178	mov	w8, #0x31
000000000015e17c	strh	w8, [x21, x20]
000000000015e180	ldrsb	w8, [sp, #0x27]
000000000015e184	tbz	w8, #0x1f, 0x15e190
000000000015e188	ldr	x0, [sp, #0x10]
000000000015e18c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015e190	ldr	q0, [sp, #0xa0]
000000000015e194	str	q0, [sp, #0x10]
000000000015e198	ldr	x8, [sp, #0xb0]
000000000015e19c	str	x8, [sp, #0x20]
000000000015e1a0	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
000000000015e1a4	add	x8, sp, #0x68
000000000015e1a8	add	x1, sp, #0x10
000000000015e1ac	bl	0x574d5c ; symbol stub for: __ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015e1b0	ldr	x8, [sp, #0x68]
000000000015e1b4	cbz	x8, 0x15e2e4
000000000015e1b8	add	x24, sp, #0x90
000000000015e1bc	add	x9, sp, #0xa0
000000000015e1c0	add	x21, x9, #0x28
000000000015e1c4	add	x8, sp, #0x10
000000000015e1c8	orr	x26, x8, #0x8
000000000015e1cc	add	x22, x9, #0x8
000000000015e1d0	add	x8, sp, #0x78
000000000015e1d4	add	x23, x8, #0x8
000000000015e1d8	add	x8, sp, #0x68
000000000015e1dc	add	x8, x8, #0x8
000000000015e1e0	str	x8, [sp]
000000000015e1e4	mov	w27, #0x1
000000000015e1e8	mov	w28, #0x30
000000000015e1ec	add	x20, sp, #0x30
000000000015e1f0	stp	xzr, xzr, [sp, #0x50]
000000000015e1f4	str	xzr, [sp, #0x60]
000000000015e1f8	add	x8, sp, #0xa0
000000000015e1fc	stp	x8, x21, [sp, #0xc8]
000000000015e200	stp	x27, x21, [sp, #0x78]
000000000015e204	strb	w28, [sp, #0x88]
000000000015e208	str	w28, [sp, #0x8c]
000000000015e20c	add	x0, sp, #0x78
000000000015e210	bl	__ZN5boost6detail18lcast_put_unsignedINSt3__111char_traitsIcEEmcE7convertEv
000000000015e214	mov	x1, x0
000000000015e218	stp	x1, x21, [sp, #0xc8]
000000000015e21c	sub	x3, x21, x1
000000000015e220	add	x0, sp, #0x50
000000000015e224	mov	x2, x21
000000000015e228	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE16__assign_trivialB8ue170006IPKcS8_EEvT_T0_m
000000000015e22c	ldrb	w8, [sp, #0x47]
000000000015e230	sxtb	w9, w8
000000000015e234	ldp	x10, x11, [sp, #0x30]
000000000015e238	cmp	w9, #0x0
000000000015e23c	csel	x2, x10, x20, lt
000000000015e240	csel	x3, x11, x8, lt
000000000015e244	add	x0, sp, #0x50
000000000015e248	mov	x1, #0x0
000000000015e24c	bl	0x5754e8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKcm
000000000015e250	ldp	x19, x8, [x0]
000000000015e254	str	x8, [sp, #0x90]
000000000015e258	ldur	x8, [x0, #0xf]
000000000015e25c	stur	x8, [x24, #0x7]
000000000015e260	ldrb	w25, [x0, #0x17]
000000000015e264	stp	xzr, xzr, [x0, #0x8]
000000000015e268	str	xzr, [x0]
000000000015e26c	ldrsb	w8, [sp, #0x27]
000000000015e270	tbz	w8, #0x1f, 0x15e27c
000000000015e274	ldr	x0, [sp, #0x10]
000000000015e278	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015e27c	str	x19, [sp, #0x10]
000000000015e280	ldr	x8, [sp, #0x90]
000000000015e284	str	x8, [x26]
000000000015e288	ldur	x8, [x24, #0x7]
000000000015e28c	stur	x8, [x26, #0x7]
000000000015e290	strb	w25, [sp, #0x27]
000000000015e294	ldrsb	w8, [sp, #0x67]
000000000015e298	tbz	w8, #0x1f, 0x15e2a4
; ... (truncated 96 instructions)
```

### `MonomerLibraryDesktop::Save()`

- **符号原名**：`__ZN21MonomerLibraryDesktop4SaveEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：229 行

```asm
000000000015f7d8	stp	x28, x27, [sp, #-0x40]!
000000000015f7dc	stp	x22, x21, [sp, #0x10]
000000000015f7e0	stp	x20, x19, [sp, #0x20]
000000000015f7e4	stp	x29, x30, [sp, #0x30]
000000000015f7e8	add	x29, sp, #0x30
000000000015f7ec	sub	sp, sp, #0x3c0
000000000015f7f0	mov	x19, x0
000000000015f7f4	adrp	x8, 1307 ; 0x67a000
000000000015f7f8	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000015f7fc	ldr	x8, [x8]
000000000015f800	stur	x8, [x29, #-0x38]
000000000015f804	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
000000000015f808	ldrb	w8, [x0, #0x17]
000000000015f80c	sxtb	w9, w8
000000000015f810	ldr	x10, [x0, #0x8]
000000000015f814	cmp	w9, #0x0
000000000015f818	csel	x8, x10, x8, lt
000000000015f81c	cbz	x8, 0x15fa88
000000000015f820	mov	x0, x19
000000000015f824	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
000000000015f828	bl	__ZN12_GLOBAL__N_18IsWebURLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015f82c	tbnz	w0, #0x0, 0x15fa88
000000000015f830	ldr	x8, [x19]
000000000015f834	ldr	x8, [x8, #0x20]
000000000015f838	mov	x0, x19
000000000015f83c	blr	x8
000000000015f840	cbnz	w0, 0x15fa88
000000000015f844	mov	x0, x19
000000000015f848	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
000000000015f84c	mov	x1, x0
000000000015f850	add	x0, sp, #0xc0
000000000015f854	bl	__ZN6CwFileC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015f858	add	x0, sp, #0xc0
000000000015f85c	bl	__ZNK13FileInterface9TestExistEv
000000000015f860	cbz	w0, 0x15f8cc
000000000015f864	add	x8, sp, #0x180
000000000015f868	add	x0, sp, #0xc0
000000000015f86c	mov	w1, #0x10
000000000015f870	bl	__ZNK13FileInterface18CreateOutputStreamEj
000000000015f874	ldr	x8, [x19]
000000000015f878	ldr	x8, [x8, #0x30]
000000000015f87c	add	x20, sp, #0x180
000000000015f880	add	x1, sp, #0x180
000000000015f884	mov	x0, x19
000000000015f888	mov	w2, #0x0
000000000015f88c	blr	x8
000000000015f890	adrp	x19, 1307 ; 0x67a000
000000000015f894	ldr	x19, [x19, #0x9d8] ; literal pool symbol address: __ZTTNSt3__114basic_ofstreamIcNS_11char_traitsIcEEEE
000000000015f898	ldr	x8, [x19]
000000000015f89c	str	x8, [sp, #0x180]
000000000015f8a0	ldr	x9, [x19, #0x18]
000000000015f8a4	ldur	x8, [x8, #-0x18]
000000000015f8a8	str	x9, [x20, x8]
000000000015f8ac	add	x0, x20, #0x8
000000000015f8b0	bl	0x57559c ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEED1Ev
000000000015f8b4	add	x1, x19, #0x8
000000000015f8b8	add	x0, sp, #0x180
000000000015f8bc	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000015f8c0	add	x0, x20, #0x1a0
000000000015f8c4	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000015f8c8	b	0x15fa34
000000000015f8cc	mov	x0, x19
000000000015f8d0	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
000000000015f8d4	mov	x20, x0
000000000015f8d8	ldrb	w8, [x0, #0x17]
000000000015f8dc	sxtb	w9, w8
000000000015f8e0	ldr	x10, [x0, #0x8]
000000000015f8e4	cmp	w9, #0x0
000000000015f8e8	csel	x21, x10, x8, lt
000000000015f8ec	add	x1, x21, #0x4
000000000015f8f0	add	x22, sp, #0x180
000000000015f8f4	add	x0, sp, #0x180
000000000015f8f8	add	x2, sp, #0x178
000000000015f8fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
000000000015f900	ldrsb	w8, [sp, #0x197]
000000000015f904	ldr	x9, [sp, #0x180]
000000000015f908	cmp	w8, #0x0
000000000015f90c	csel	x22, x9, x22, lt
000000000015f910	cbz	x21, 0x15f930
000000000015f914	ldrsb	w8, [x20, #0x17]
000000000015f918	ldr	x9, [x20]
000000000015f91c	cmp	w8, #0x0
000000000015f920	csel	x1, x9, x20, lt
000000000015f924	mov	x0, x22
000000000015f928	mov	x2, x21
000000000015f92c	bl	0x575e9c ; symbol stub for: _memmove
000000000015f930	add	x8, x22, x21
000000000015f934	mov	w9, #0x742e
000000000015f938	movk	w9, #0x706d, lsl #16
000000000015f93c	str	w9, [x8]
000000000015f940	strb	wzr, [x8, #0x4]
000000000015f944	add	x0, sp, #0x8
000000000015f948	add	x1, sp, #0x180
000000000015f94c	bl	__ZN6CwFileC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015f950	ldrsb	w8, [sp, #0x197]
000000000015f954	tbz	w8, #0x1f, 0x15f960
000000000015f958	ldr	x0, [sp, #0x180]
000000000015f95c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015f960	add	x0, sp, #0x8
000000000015f964	bl	__ZN6CwFile10DeleteFileEv
000000000015f968	add	x8, sp, #0x180
000000000015f96c	add	x0, sp, #0x8
000000000015f970	mov	w1, #0x10
000000000015f974	bl	__ZNK13FileInterface18CreateOutputStreamEj
000000000015f978	ldr	x8, [x19]
000000000015f97c	ldr	x8, [x8, #0x30]
000000000015f980	add	x20, sp, #0x180
000000000015f984	add	x1, sp, #0x180
000000000015f988	mov	x0, x19
000000000015f98c	mov	w2, #0x0
000000000015f990	blr	x8
000000000015f994	add	x20, x20, #0x8
000000000015f998	mov	x0, x20
000000000015f99c	bl	0x575584 ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEE5closeEv
000000000015f9a0	cbnz	x0, 0x15f9c0
000000000015f9a4	ldr	x8, [sp, #0x180]
000000000015f9a8	ldur	x8, [x8, #-0x18]
000000000015f9ac	add	x9, sp, #0x180
000000000015f9b0	add	x0, x9, x8
000000000015f9b4	ldr	w8, [x0, #0x20]
000000000015f9b8	orr	w1, w8, #0x4
000000000015f9bc	bl	0x5758cc ; symbol stub for: __ZNSt3__18ios_base5clearEj
000000000015f9c0	mov	x0, x19
000000000015f9c4	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
000000000015f9c8	mov	x1, x0
000000000015f9cc	add	x19, sp, #0x8
000000000015f9d0	add	x0, sp, #0x8
000000000015f9d4	bl	__ZN6CwFile8MoveFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015f9d8	adrp	x21, 1307 ; 0x67a000
000000000015f9dc	ldr	x21, [x21, #0x9d8] ; literal pool symbol address: __ZTTNSt3__114basic_ofstreamIcNS_11char_traitsIcEEEE
000000000015f9e0	ldr	x8, [x21]
000000000015f9e4	str	x8, [sp, #0x180]
000000000015f9e8	ldr	x9, [x21, #0x18]
000000000015f9ec	ldur	x8, [x8, #-0x18]
000000000015f9f0	add	x22, sp, #0x180
000000000015f9f4	str	x9, [x22, x8]
000000000015f9f8	mov	x0, x20
000000000015f9fc	bl	0x57559c ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEED1Ev
000000000015fa00	add	x1, x21, #0x8
000000000015fa04	add	x0, sp, #0x180
000000000015fa08	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000015fa0c	add	x0, x22, #0x1a0
000000000015fa10	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000015fa14	adrp	x8, 1332 ; 0x693000
000000000015fa18	add	x8, x8, #0x88
000000000015fa1c	add	x8, x8, #0x10
000000000015fa20	str	x8, [sp, #0x8]
000000000015fa24	add	x0, x19, #0x48
000000000015fa28	bl	__ZN16MacFileReferenceD1Ev
000000000015fa2c	add	x0, sp, #0x8
000000000015fa30	bl	__ZN13FileInterfaceD2Ev
000000000015fa34	adrp	x8, 1332 ; 0x693000
000000000015fa38	add	x8, x8, #0x88
000000000015fa3c	add	x8, x8, #0x10
000000000015fa40	str	x8, [sp, #0xc0]
000000000015fa44	add	x8, sp, #0xc0
000000000015fa48	add	x0, x8, #0x48
000000000015fa4c	bl	__ZN16MacFileReferenceD1Ev
000000000015fa50	add	x0, sp, #0xc0
000000000015fa54	bl	__ZN13FileInterfaceD2Ev
000000000015fa58	ldur	x8, [x29, #-0x38]
000000000015fa5c	adrp	x9, 1307 ; 0x67a000
000000000015fa60	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000015fa64	ldr	x9, [x9]
000000000015fa68	cmp	x9, x8
000000000015fa6c	b.ne	0x15fab8
000000000015fa70	add	sp, sp, #0x3c0
000000000015fa74	ldp	x29, x30, [sp, #0x30]
000000000015fa78	ldp	x20, x19, [sp, #0x20]
000000000015fa7c	ldp	x22, x21, [sp, #0x10]
000000000015fa80	ldp	x28, x27, [sp], #0x40
000000000015fa84	ret
000000000015fa88	mov	w0, #0x10
000000000015fa8c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000015fa90	mov	x20, x0
000000000015fa94	adrp	x1, 1211 ; 0x61a000
000000000015fa98	add	x1, x1, #0x8c3 ; literal pool for: "Saving to a read-only library is not supported"
000000000015fa9c	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000015faa0	adrp	x1, 1307 ; 0x67a000
000000000015faa4	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000015faa8	adrp	x2, 1307 ; 0x67a000
000000000015faac	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000015fab0	mov	x0, x20
000000000015fab4	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000015fab8	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000015fabc	b	0x15fac0
000000000015fac0	mov	x19, x0
000000000015fac4	b	0x15fb1c
000000000015fac8	mov	x19, x0
000000000015facc	ldrsb	w8, [sp, #0x197]
000000000015fad0	tbz	w8, #0x1f, 0x15fb40
000000000015fad4	ldr	x0, [sp, #0x180]
000000000015fad8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015fadc	b	0x15fb40
000000000015fae0	mov	x19, x0
000000000015fae4	add	x0, sp, #0x180
000000000015fae8	bl	__ZNSt3__114basic_ofstreamIcNS_11char_traitsIcEEED1Ev
000000000015faec	b	0x15fb40
000000000015faf0	b	0x15faf8
000000000015faf4	b	0x15faf8
000000000015faf8	mov	x19, x0
000000000015fafc	b	0x15fb40
000000000015fb00	mov	x19, x0
000000000015fb04	mov	x0, x20
000000000015fb08	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000015fb0c	b	0x15fb64
000000000015fb10	mov	x19, x0
000000000015fb14	add	x0, sp, #0x180
000000000015fb18	bl	__ZNSt3__114basic_ofstreamIcNS_11char_traitsIcEEED1Ev
000000000015fb1c	adrp	x8, 1332 ; 0x693000
000000000015fb20	add	x8, x8, #0x88
000000000015fb24	add	x8, x8, #0x10
000000000015fb28	str	x8, [sp, #0x8]
000000000015fb2c	add	x8, sp, #0x8
000000000015fb30	add	x0, x8, #0x48
000000000015fb34	bl	__ZN16MacFileReferenceD1Ev
000000000015fb38	add	x0, sp, #0x8
000000000015fb3c	bl	__ZN13FileInterfaceD2Ev
000000000015fb40	adrp	x8, 1332 ; 0x693000
000000000015fb44	add	x8, x8, #0x88
000000000015fb48	add	x8, x8, #0x10
000000000015fb4c	str	x8, [sp, #0xc0]
000000000015fb50	add	x8, sp, #0xc0
000000000015fb54	add	x0, x8, #0x48
000000000015fb58	bl	__ZN16MacFileReferenceD1Ev
000000000015fb5c	add	x0, sp, #0xc0
000000000015fb60	bl	__ZN13FileInterfaceD2Ev
000000000015fb64	mov	x0, x19
000000000015fb68	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryDesktop::SetNamespace(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN21MonomerLibraryDesktop12SetNamespaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：205 行

```asm
000000000015f4a4	sub	sp, sp, #0xa0
000000000015f4a8	stp	x22, x21, [sp, #0x70]
000000000015f4ac	stp	x20, x19, [sp, #0x80]
000000000015f4b0	stp	x29, x30, [sp, #0x90]
000000000015f4b4	add	x29, sp, #0x90
000000000015f4b8	mov	x21, x1
000000000015f4bc	mov	x19, x0
000000000015f4c0	mov	x0, sp
000000000015f4c4	bl	0x575878 ; symbol stub for: __ZNSt3__16localeC1Ev
000000000015f4c8	mov	w8, #0x4000
000000000015f4cc	str	w8, [sp, #0x20]
000000000015f4d0	add	x8, sp, #0x20
000000000015f4d4	add	x20, x8, #0x8
000000000015f4d8	mov	x1, sp
000000000015f4dc	mov	x0, x20
000000000015f4e0	bl	0x57586c ; symbol stub for: __ZNSt3__16localeC1ERKS0_
000000000015f4e4	sub	x8, x29, #0x38
000000000015f4e8	add	x1, sp, #0x20
000000000015f4ec	mov	x0, x21
000000000015f4f0	bl	__ZN5boost9algorithm12trim_copy_ifINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS0_6detail14is_classifiedFEEET_RKSB_T0_
000000000015f4f4	mov	x0, x20
000000000015f4f8	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000015f4fc	mov	x0, sp
000000000015f500	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000015f504	ldurb	w8, [x29, #-0x21]
000000000015f508	sxtb	w9, w8
000000000015f50c	ldur	x10, [x29, #-0x30]
000000000015f510	cmp	w9, #0x0
000000000015f514	csel	x8, x10, x8, lt
000000000015f518	cbz	x8, 0x15f680
000000000015f51c	mov	x0, x19
000000000015f520	bl	0x574d20 ; symbol stub for: __ZNK17cceMonomerLibrary12GetNamespaceEv
000000000015f524	ldrsb	w8, [x0, #0x17]
000000000015f528	tbnz	w8, #0x1f, 0x15f540
000000000015f52c	ldr	q0, [x0]
000000000015f530	ldr	x8, [x0, #0x10]
000000000015f534	str	x8, [sp, #0x50]
000000000015f538	str	q0, [sp, #0x40]
000000000015f53c	b	0x15f54c
000000000015f540	ldp	x1, x2, [x0]
000000000015f544	add	x0, sp, #0x40
000000000015f548	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000015f54c	ldurb	w8, [x29, #-0x21]
000000000015f550	sxtb	w9, w8
000000000015f554	ldur	x10, [x29, #-0x30]
000000000015f558	cmp	w9, #0x0
000000000015f55c	csel	x2, x10, x8, lt
000000000015f560	ldrb	w9, [sp, #0x57]
000000000015f564	sxtb	w20, w9
000000000015f568	ldr	x10, [sp, #0x48]
000000000015f56c	cmp	w20, #0x0
000000000015f570	csel	x9, x10, x9, lt
000000000015f574	cmp	x2, x9
000000000015f578	b.ne	0x15f5c8
000000000015f57c	ldr	x9, [sp, #0x40]
000000000015f580	cmp	w20, #0x0
000000000015f584	add	x10, sp, #0x40
000000000015f588	csel	x1, x9, x10, lt
000000000015f58c	tbnz	w8, #0x7, 0x15f5bc
000000000015f590	cbz	x2, 0x15f650
000000000015f594	sub	x9, x29, #0x38
000000000015f598	ldrb	w10, [x9]
000000000015f59c	ldrb	w11, [x1]
000000000015f5a0	cmp	w10, w11
000000000015f5a4	b.ne	0x15f5c8
000000000015f5a8	add	x9, x9, #0x1
000000000015f5ac	add	x1, x1, #0x1
000000000015f5b0	subs	x8, x8, #0x1
000000000015f5b4	b.ne	0x15f598
000000000015f5b8	b	0x15f650
000000000015f5bc	ldur	x0, [x29, #-0x38]
000000000015f5c0	bl	0x575e84 ; symbol stub for: _memcmp
000000000015f5c4	cbz	w0, 0x15f650
000000000015f5c8	add	x0, sp, #0x20
000000000015f5cc	sub	x1, x29, #0x38
000000000015f5d0	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015f5d4	mov	x0, sp
000000000015f5d8	add	x1, sp, #0x40
000000000015f5dc	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015f5e0	add	x0, sp, #0x20
000000000015f5e4	mov	x1, sp
000000000015f5e8	bl	0x5749f0 ; symbol stub for: __ZNK10UTF8String16EqualsIgnoreCaseERK14UTF8StringBase
000000000015f5ec	mov	x20, x0
000000000015f5f0	mov	x0, sp
000000000015f5f4	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
000000000015f5f8	add	x0, sp, #0x20
000000000015f5fc	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
000000000015f600	tbnz	w20, #0x0, 0x15f640
000000000015f604	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
000000000015f608	ldr	x8, [x0]
000000000015f60c	ldr	x8, [x8, #0x30]
000000000015f610	sub	x1, x29, #0x38
000000000015f614	blr	x8
000000000015f618	cbnz	w0, 0x15f6b4
000000000015f61c	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
000000000015f620	add	x8, sp, #0x20
000000000015f624	sub	x1, x29, #0x38
000000000015f628	bl	0x574d5c ; symbol stub for: __ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015f62c	ldr	x8, [sp, #0x20]
000000000015f630	cbnz	x8, 0x15f6e8
000000000015f634	add	x8, sp, #0x20
000000000015f638	add	x0, x8, #0x8
000000000015f63c	bl	__ZN5boost6detail12shared_countD2Ev
000000000015f640	sub	x1, x29, #0x38
000000000015f644	mov	x0, x19
000000000015f648	bl	0x573c7c ; symbol stub for: __ZN17cceMonomerLibrary12SetNamespaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015f64c	ldrb	w20, [sp, #0x57]
000000000015f650	tbz	w20, #0x7, 0x15f65c
000000000015f654	ldr	x0, [sp, #0x40]
000000000015f658	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015f65c	ldursb	w8, [x29, #-0x21]
000000000015f660	tbz	w8, #0x1f, 0x15f66c
000000000015f664	ldur	x0, [x29, #-0x38]
000000000015f668	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015f66c	ldp	x29, x30, [sp, #0x90]
000000000015f670	ldp	x20, x19, [sp, #0x80]
000000000015f674	ldp	x22, x21, [sp, #0x70]
000000000015f678	add	sp, sp, #0xa0
000000000015f67c	ret
000000000015f680	mov	w0, #0x10
000000000015f684	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000015f688	mov	x20, x0
000000000015f68c	adrp	x1, 1211 ; 0x61a000
000000000015f690	add	x1, x1, #0x7c2 ; literal pool for: "Empty names for libraries are not permitted"
000000000015f694	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000015f698	adrp	x1, 1307 ; 0x67a000
000000000015f69c	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000015f6a0	adrp	x2, 1307 ; 0x67a000
000000000015f6a4	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000015f6a8	mov	x0, x20
000000000015f6ac	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000015f6b0	b	0x15f718
000000000015f6b4	mov	w0, #0x10
000000000015f6b8	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000015f6bc	mov	x20, x0
000000000015f6c0	adrp	x1, 1211 ; 0x61a000
000000000015f6c4	add	x1, x1, #0x7ee ; literal pool for: "The names \"Document\", \"Natural Monomers\", \"Signals Monomers\", and \"Pistoia Alliance Monomers\" are reserved"
000000000015f6c8	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000015f6cc	adrp	x1, 1307 ; 0x67a000
000000000015f6d0	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000015f6d4	adrp	x2, 1307 ; 0x67a000
000000000015f6d8	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000015f6dc	mov	x0, x20
000000000015f6e0	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000015f6e4	b	0x15f718
000000000015f6e8	mov	w0, #0x10
000000000015f6ec	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000015f6f0	mov	x20, x0
000000000015f6f4	adrp	x1, 1211 ; 0x61a000
000000000015f6f8	add	x1, x1, #0x859 ; literal pool for: "A monomer library with the same name already exists\n\nEnter a name that is not used by any monomer library"
000000000015f6fc	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000015f700	adrp	x1, 1307 ; 0x67a000
000000000015f704	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000015f708	adrp	x2, 1307 ; 0x67a000
000000000015f70c	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000015f710	mov	x0, x20
000000000015f714	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000015f718	brk	#0x1
000000000015f71c	mov	x19, x0
000000000015f720	b	0x15f730
000000000015f724	mov	x19, x0
000000000015f728	mov	x0, x20
000000000015f72c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000015f730	add	x8, sp, #0x20
000000000015f734	add	x0, x8, #0x8
000000000015f738	bl	__ZN5boost6detail12shared_countD2Ev
000000000015f73c	b	0x15f7b0
000000000015f740	mov	x19, x0
000000000015f744	mov	x0, x20
000000000015f748	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000015f74c	b	0x15f7b0
000000000015f750	b	0x15f7a4
000000000015f754	mov	x19, x0
000000000015f758	mov	x0, x20
000000000015f75c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000015f760	b	0x15f7c0
000000000015f764	b	0x15f7ac
000000000015f768	mov	x19, x0
000000000015f76c	mov	x0, sp
000000000015f770	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
000000000015f774	b	0x15f77c
000000000015f778	mov	x19, x0
000000000015f77c	add	x0, sp, #0x20
000000000015f780	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
000000000015f784	b	0x15f7b0
000000000015f788	b	0x15f7ac
000000000015f78c	mov	x19, x0
000000000015f790	mov	x0, x20
000000000015f794	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000015f798	mov	x0, sp
000000000015f79c	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000015f7a0	b	0x15f7d0
000000000015f7a4	mov	x19, x0
000000000015f7a8	b	0x15f7c0
000000000015f7ac	mov	x19, x0
000000000015f7b0	ldrsb	w8, [sp, #0x57]
000000000015f7b4	tbz	w8, #0x1f, 0x15f7c0
000000000015f7b8	ldr	x0, [sp, #0x40]
000000000015f7bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015f7c0	ldursb	w8, [x29, #-0x21]
000000000015f7c4	tbz	w8, #0x1f, 0x15f7d0
000000000015f7c8	ldur	x0, [x29, #-0x38]
000000000015f7cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015f7d0	mov	x0, x19
000000000015f7d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryDesktop::Synchronize()`

- **符号原名**：`__ZN21MonomerLibraryDesktop11SynchronizeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：190 行

```asm
000000000015ee24	sub	sp, sp, #0xc0
000000000015ee28	stp	x24, x23, [sp, #0x80]
000000000015ee2c	stp	x22, x21, [sp, #0x90]
000000000015ee30	stp	x20, x19, [sp, #0xa0]
000000000015ee34	stp	x29, x30, [sp, #0xb0]
000000000015ee38	add	x29, sp, #0xb0
000000000015ee3c	mov	x19, x0
000000000015ee40	adrp	x8, 1308 ; 0x67a000
000000000015ee44	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000015ee48	ldr	x8, [x8]
000000000015ee4c	stur	x8, [x29, #-0x38]
000000000015ee50	mov	w1, #0x1
000000000015ee54	bl	__ZN21MonomerLibraryDesktop13SetSyncStatusENS_10SyncStatusE
000000000015ee58	add	x8, sp, #0x30
000000000015ee5c	mov	x0, x19
000000000015ee60	bl	__ZNK21MonomerLibraryDesktop13ReadCacheDataEv
000000000015ee64	str	x19, [sp, #0x8]
000000000015ee68	add	x8, sp, #0x8
000000000015ee6c	add	x20, x8, #0x8
000000000015ee70	ldrsb	w8, [sp, #0x47]
000000000015ee74	tbnz	w8, #0x1f, 0x15ee90
000000000015ee78	ldr	q0, [sp, #0x30]
000000000015ee7c	str	q0, [x20]
000000000015ee80	ldr	x8, [sp, #0x40]
000000000015ee84	str	x8, [x20, #0x10]
000000000015ee88	mov	x23, x19
000000000015ee8c	b	0x15eea0
000000000015ee90	ldp	x1, x2, [sp, #0x30]
000000000015ee94	mov	x0, x20
000000000015ee98	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000015ee9c	ldr	x23, [sp, #0x8]
000000000015eea0	ldp	x21, x8, [sp, #0x10]
000000000015eea4	str	x8, [sp, #0x58]
000000000015eea8	ldur	x8, [sp, #0x1f]
000000000015eeac	stur	x8, [sp, #0x5f]
000000000015eeb0	ldrsb	w24, [sp, #0x27]
000000000015eeb4	stp	xzr, xzr, [x20, #0x8]
000000000015eeb8	str	xzr, [x20]
000000000015eebc	ldr	x8, [sp, #0x58]
000000000015eec0	stur	x8, [x29, #-0x48]
000000000015eec4	ldur	x8, [sp, #0x5f]
000000000015eec8	stur	x8, [x29, #-0x41]
000000000015eecc	str	xzr, [sp, #0x58]
000000000015eed0	stur	xzr, [sp, #0x5f]
000000000015eed4	mov	w0, #0xb0
000000000015eed8	bl	0x5759bc ; symbol stub for: __Znwm
000000000015eedc	mov	x20, x0
000000000015eee0	mov	x22, x0
000000000015eee4	str	xzr, [x22, #0x8]!
000000000015eee8	mov	w8, #0xaba7
000000000015eeec	movk	w8, #0x32aa, lsl #16
000000000015eef0	stp	xzr, x8, [x0, #0x10]
000000000015eef4	movi.2d	v0, #0000000000000000
000000000015eef8	stp	q0, q0, [x0, #0x20]
000000000015eefc	str	q0, [x0, #0x40]
000000000015ef00	mov	w8, #0xb1bb
000000000015ef04	movk	w8, #0x3cb0, lsl #16
000000000015ef08	stp	xzr, x8, [x0, #0x50]
000000000015ef0c	stp	q0, q0, [x0, #0x60]
000000000015ef10	stur	q0, [x0, #0x7c]
000000000015ef14	adrp	x8, 1320 ; 0x686000
000000000015ef18	add	x8, x8, #0xcb0
000000000015ef1c	str	x8, [x0]
000000000015ef20	stp	x23, x21, [x0, #0x90]
000000000015ef24	ldur	x8, [x29, #-0x41]
000000000015ef28	stur	x8, [x0, #0xa7]
000000000015ef2c	ldur	x8, [x29, #-0x48]
000000000015ef30	str	x8, [x0, #0xa0]
000000000015ef34	strb	w24, [x0, #0xaf]
000000000015ef38	stur	xzr, [x29, #-0x41]
000000000015ef3c	stur	xzr, [x29, #-0x48]
000000000015ef40	mov	w0, #0x8
000000000015ef44	bl	0x5759bc ; symbol stub for: __Znwm
000000000015ef48	mov	x21, x0
000000000015ef4c	bl	0x575728 ; symbol stub for: __ZNSt3__115__thread_structC1Ev
000000000015ef50	mov	w0, #0x20
000000000015ef54	bl	0x5759bc ; symbol stub for: __Znwm
000000000015ef58	mov	x3, x0
000000000015ef5c	str	x21, [x0]
000000000015ef60	adrp	x8, 1070 ; 0x58c000
000000000015ef64	ldr	q0, [x8, #0x9b0]
000000000015ef68	stur	q0, [x0, #0x8]
000000000015ef6c	str	x20, [x0, #0x18]
000000000015ef70	str	x0, [sp, #0x50]
000000000015ef74	adrp	x2, 4 ; 0x162000
000000000015ef78	add	x2, x2, #0x428
000000000015ef7c	add	x0, sp, #0x48
000000000015ef80	mov	x1, #0x0
000000000015ef84	bl	0x5760e8 ; symbol stub for: _pthread_create
000000000015ef88	cbnz	w0, 0x15f044
000000000015ef8c	str	xzr, [sp, #0x50]
000000000015ef90	add	x0, sp, #0x50
000000000015ef94	bl	__ZNSt3__110unique_ptrINS_5tupleIJNS0_INS_15__thread_structENS_14default_deleteIS2_EEEEMNS_19__async_assoc_stateIvNS_12__async_funcIZN21MonomerLibraryDesktop11SynchronizeEvE3$_1JEEEEEFvvEPSB_EEENS3_ISF_EEED1B8ue170006Ev
000000000015ef98	add	x0, sp, #0x48
000000000015ef9c	bl	0x57589c ; symbol stub for: __ZNSt3__16thread6detachEv
000000000015efa0	add	x0, sp, #0x48
000000000015efa4	bl	0x5758a8 ; symbol stub for: __ZNSt3__16threadD1Ev
000000000015efa8	add	x0, sp, #0x28
000000000015efac	mov	x1, x20
000000000015efb0	bl	0x575848 ; symbol stub for: __ZNSt3__16futureIvEC1EPNS_17__assoc_sub_stateE
000000000015efb4	mov	x8, #-0x1
000000000015efb8	ldaddal	x8, x8, [x22]
000000000015efbc	cbnz	x8, 0x15efd0
000000000015efc0	ldr	x8, [x20]
000000000015efc4	ldr	x8, [x8, #0x10]
000000000015efc8	mov	x0, x20
000000000015efcc	blr	x8
000000000015efd0	ldr	x8, [sp, #0x28]
000000000015efd4	str	xzr, [sp, #0x28]
000000000015efd8	ldr	x9, [x19, #0xc0]
000000000015efdc	stur	x9, [x29, #-0x48]
000000000015efe0	str	x8, [x19, #0xc0]
000000000015efe4	sub	x0, x29, #0x48
000000000015efe8	bl	0x575854 ; symbol stub for: __ZNSt3__16futureIvED1Ev
000000000015efec	add	x0, sp, #0x28
000000000015eff0	bl	0x575854 ; symbol stub for: __ZNSt3__16futureIvED1Ev
000000000015eff4	ldrsb	w8, [sp, #0x27]
000000000015eff8	tbz	w8, #0x1f, 0x15f004
000000000015effc	ldr	x0, [sp, #0x10]
000000000015f000	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015f004	ldrsb	w8, [sp, #0x47]
000000000015f008	tbz	w8, #0x1f, 0x15f014
000000000015f00c	ldr	x0, [sp, #0x30]
000000000015f010	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015f014	ldur	x8, [x29, #-0x38]
000000000015f018	adrp	x9, 1307 ; 0x67a000
000000000015f01c	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000015f020	ldr	x9, [x9]
000000000015f024	cmp	x9, x8
000000000015f028	b.ne	0x15f054
000000000015f02c	ldp	x29, x30, [sp, #0xb0]
000000000015f030	ldp	x20, x19, [sp, #0xa0]
000000000015f034	ldp	x22, x21, [sp, #0x90]
000000000015f038	ldp	x24, x23, [sp, #0x80]
000000000015f03c	add	sp, sp, #0xc0
000000000015f040	ret
000000000015f044	adrp	x1, 1211 ; 0x61a000
000000000015f048	add	x1, x1, #0x9f9 ; literal pool for: "thread constructor failed"
000000000015f04c	bl	0x5757c4 ; symbol stub for: __ZNSt3__120__throw_system_errorEiPKc
000000000015f050	b	0x15f0e4
000000000015f054	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000015f058	mov	x19, x0
000000000015f05c	b	0x15f100
000000000015f060	b	0x15f094
000000000015f064	mov	x19, x0
000000000015f068	add	x0, sp, #0x48
000000000015f06c	bl	0x5758a8 ; symbol stub for: __ZNSt3__16threadD1Ev
000000000015f070	b	0x15f0bc
000000000015f074	mov	x19, x0
000000000015f078	mov	x0, x21
000000000015f07c	bl	0x575734 ; symbol stub for: __ZNSt3__115__thread_structD1Ev
000000000015f080	b	0x15f08c
000000000015f084	mov	x19, x0
000000000015f088	mov	x0, x21
000000000015f08c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015f090	b	0x15f0bc
000000000015f094	mov	x19, x0
000000000015f098	b	0x15f0bc
000000000015f09c	mov	x19, x0
000000000015f0a0	tbz	w24, #0x1f, 0x15f0d8
000000000015f0a4	mov	x0, x21
000000000015f0a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015f0ac	b	0x15f0d8
000000000015f0b0	mov	x19, x0
000000000015f0b4	add	x0, sp, #0x50
000000000015f0b8	bl	__ZNSt3__110unique_ptrINS_5tupleIJNS0_INS_15__thread_structENS_14default_deleteIS2_EEEEMNS_19__async_assoc_stateIvNS_12__async_funcIZN21MonomerLibraryDesktop11SynchronizeEvE3$_1JEEEEEFvvEPSB_EEENS3_ISF_EEED1B8ue170006Ev
000000000015f0bc	mov	x8, #-0x1
000000000015f0c0	ldaddal	x8, x8, [x22]
000000000015f0c4	cbnz	x8, 0x15f0d8
000000000015f0c8	ldr	x8, [x20]
000000000015f0cc	ldr	x8, [x8, #0x10]
000000000015f0d0	mov	x0, x20
000000000015f0d4	blr	x8
000000000015f0d8	mov	x0, x19
000000000015f0dc	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000015f0e0	bl	0x575a4c ; symbol stub for: ___cxa_rethrow
000000000015f0e4	brk	#0x1
000000000015f0e8	mov	x19, x0
000000000015f0ec	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000015f0f0	ldrsb	w8, [sp, #0x27]
000000000015f0f4	tbz	w8, #0x1f, 0x15f100
000000000015f0f8	ldr	x0, [sp, #0x10]
000000000015f0fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015f100	ldrsb	w8, [sp, #0x47]
000000000015f104	tbz	w8, #0x1f, 0x15f110
000000000015f108	ldr	x0, [sp, #0x30]
000000000015f10c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015f110	mov	x0, x19
000000000015f114	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
000000000015f118	bl	___clang_call_terminate
```

### `MonomerLibraryDesktop::SetSourceLocation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN21MonomerLibraryDesktop17SetSourceLocationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：173 行

```asm
000000000015f11c	sub	sp, sp, #0xa0
000000000015f120	stp	x24, x23, [sp, #0x60]
000000000015f124	stp	x22, x21, [sp, #0x70]
000000000015f128	stp	x20, x19, [sp, #0x80]
000000000015f12c	stp	x29, x30, [sp, #0x90]
000000000015f130	add	x29, sp, #0x90
000000000015f134	mov	x20, x1
000000000015f138	mov	x19, x0
000000000015f13c	add	x0, sp, #0x30
000000000015f140	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015f144	mov	x0, x19
000000000015f148	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
000000000015f14c	mov	x1, x0
000000000015f150	add	x0, sp, #0x10
000000000015f154	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015f158	add	x0, sp, #0x30
000000000015f15c	add	x1, sp, #0x10
000000000015f160	bl	0x5749f0 ; symbol stub for: __ZNK10UTF8String16EqualsIgnoreCaseERK14UTF8StringBase
000000000015f164	tbz	w0, #0x0, 0x15f17c
000000000015f168	add	x0, sp, #0x10
000000000015f16c	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
000000000015f170	add	x0, sp, #0x30
000000000015f174	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
000000000015f178	b	0x15f228
000000000015f17c	mov	x0, x19
000000000015f180	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
000000000015f184	ldrb	w8, [x0, #0x17]
000000000015f188	sxtb	w9, w8
000000000015f18c	ldr	x10, [x0, #0x8]
000000000015f190	cmp	w9, #0x0
000000000015f194	csel	x21, x10, x8, lt
000000000015f198	add	x0, sp, #0x10
000000000015f19c	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
000000000015f1a0	add	x0, sp, #0x30
000000000015f1a4	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
000000000015f1a8	cbz	x21, 0x15f228
000000000015f1ac	mov	x0, x19
000000000015f1b0	bl	0x574d20 ; symbol stub for: __ZNK17cceMonomerLibrary12GetNamespaceEv
000000000015f1b4	mov	x8, sp
000000000015f1b8	mov	x1, x20
000000000015f1bc	bl	__ZN5boost11make_sharedI21MonomerLibraryDesktopJRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEESA_EEENS_6detail15sp_if_not_arrayIT_E4typeEDpOT0_
000000000015f1c0	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
000000000015f1c4	add	x8, sp, #0x10
000000000015f1c8	bl	0x574dbc ; symbol stub for: __ZNK17cceMonomerManager25GetSharedMonomerLibrariesEv
000000000015f1cc	mov	x0, x19
000000000015f1d0	bl	0x574d20 ; symbol stub for: __ZNK17cceMonomerLibrary12GetNamespaceEv
000000000015f1d4	mov	x20, x0
000000000015f1d8	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
000000000015f1dc	add	x8, sp, #0x30
000000000015f1e0	bl	0x574dbc ; symbol stub for: __ZNK17cceMonomerManager25GetSharedMonomerLibrariesEv
000000000015f1e4	ldp	x21, x23, [sp, #0x30]
000000000015f1e8	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
000000000015f1ec	sub	x8, x29, #0x40
000000000015f1f0	mov	x1, x20
000000000015f1f4	bl	0x574d5c ; symbol stub for: __ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015f1f8	cmp	x21, x23
000000000015f1fc	b.eq	0x15f238
000000000015f200	ldur	x8, [x29, #-0x40]
000000000015f204	mov	x22, x21
000000000015f208	ldr	x9, [x22]
000000000015f20c	cmp	x9, x8
000000000015f210	b.eq	0x15f23c
000000000015f214	add	x22, x22, #0x10
000000000015f218	cmp	x22, x23
000000000015f21c	b.ne	0x15f208
000000000015f220	mov	x22, x23
000000000015f224	b	0x15f23c
000000000015f228	mov	x0, x19
000000000015f22c	mov	x1, x20
000000000015f230	bl	0x573c94 ; symbol stub for: __ZN17cceMonomerLibrary17SetSourceLocationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015f234	b	0x15f314
000000000015f238	mov	x22, x21
000000000015f23c	sub	x8, x29, #0x40
000000000015f240	add	x0, x8, #0x8
000000000015f244	bl	__ZN5boost6detail12shared_countD2Ev
000000000015f248	add	x8, sp, #0x30
000000000015f24c	stur	x8, [x29, #-0x40]
000000000015f250	sub	x0, x29, #0x40
000000000015f254	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000015f258	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
000000000015f25c	mov	x20, x0
000000000015f260	mov	x0, x19
000000000015f264	bl	0x574d20 ; symbol stub for: __ZNK17cceMonomerLibrary12GetNamespaceEv
000000000015f268	mov	x1, x0
000000000015f26c	ldr	x8, [x20]
000000000015f270	ldr	x8, [x8, #0x28]
000000000015f274	mov	x0, x20
000000000015f278	blr	x8
000000000015f27c	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
000000000015f280	add	x8, sp, #0x30
000000000015f284	add	x20, x8, #0x8
000000000015f288	ldp	x9, x8, [sp]
000000000015f28c	stp	x9, x8, [sp, #0x30]
000000000015f290	cbz	x8, 0x15f2a0
000000000015f294	add	x8, x8, #0x8
000000000015f298	mov	w9, #0x1
000000000015f29c	ldadd	w9, w8, [x8]
000000000015f2a0	ldr	x8, [x0]
000000000015f2a4	ldr	x8, [x8, #0x18]
000000000015f2a8	add	x1, sp, #0x30
000000000015f2ac	blr	x8
000000000015f2b0	mov	x0, x20
000000000015f2b4	bl	__ZN5boost6detail12shared_countD2Ev
000000000015f2b8	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
000000000015f2bc	add	x23, sp, #0x30
000000000015f2c0	add	x8, sp, #0x30
000000000015f2c4	bl	0x574dbc ; symbol stub for: __ZNK17cceMonomerManager25GetSharedMonomerLibrariesEv
000000000015f2c8	ldp	x20, x19, [sp, #0x30]
000000000015f2cc	stur	x23, [x29, #-0x40]
000000000015f2d0	sub	x0, x29, #0x40
000000000015f2d4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000015f2d8	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
000000000015f2dc	sub	x8, x22, x21
000000000015f2e0	asr	x2, x8, #4
000000000015f2e4	sub	x8, x19, x20
000000000015f2e8	asr	x8, x8, #4
000000000015f2ec	sub	x1, x8, #0x1
000000000015f2f0	bl	0x573d6c ; symbol stub for: __ZN17cceMonomerManager31ChangeSharedLibraryOrderByIndexEmm
000000000015f2f4	mov	x8, sp
000000000015f2f8	add	x19, x8, #0x8
000000000015f2fc	add	x8, sp, #0x10
000000000015f300	str	x8, [sp, #0x30]
000000000015f304	add	x0, sp, #0x30
000000000015f308	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000015f30c	mov	x0, x19
000000000015f310	bl	__ZN5boost6detail12shared_countD2Ev
000000000015f314	ldp	x29, x30, [sp, #0x90]
000000000015f318	ldp	x20, x19, [sp, #0x80]
000000000015f31c	ldp	x22, x21, [sp, #0x70]
000000000015f320	ldp	x24, x23, [sp, #0x60]
000000000015f324	add	sp, sp, #0xa0
000000000015f328	ret
000000000015f32c	mov	x19, x0
000000000015f330	mov	x0, x20
000000000015f334	bl	__ZN5boost6detail12shared_countD2Ev
000000000015f338	b	0x15f38c
000000000015f33c	b	0x15f388
000000000015f340	b	0x15f388
000000000015f344	mov	x19, x0
000000000015f348	add	x8, sp, #0x30
000000000015f34c	stur	x8, [x29, #-0x40]
000000000015f350	sub	x0, x29, #0x40
000000000015f354	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000015f358	b	0x15f38c
000000000015f35c	mov	x19, x0
000000000015f360	b	0x15f39c
000000000015f364	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000015f368	ldr	x0, [sp]
000000000015f36c	bl	__ZN21MonomerLibraryDesktop11DeleteCacheEv
000000000015f370	bl	0x575a4c ; symbol stub for: ___cxa_rethrow
000000000015f374	brk	#0x1
000000000015f378	mov	x19, x0
000000000015f37c	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000015f380	b	0x15f38c
000000000015f384	bl	___clang_call_terminate
000000000015f388	mov	x19, x0
000000000015f38c	add	x8, sp, #0x10
000000000015f390	stur	x8, [x29, #-0x40]
000000000015f394	sub	x0, x29, #0x40
000000000015f398	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000015f39c	mov	x8, sp
000000000015f3a0	add	x0, x8, #0x8
000000000015f3a4	bl	__ZN5boost6detail12shared_countD2Ev
000000000015f3a8	b	0x15f3c8
000000000015f3ac	mov	x19, x0
000000000015f3b0	add	x0, sp, #0x10
000000000015f3b4	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
000000000015f3b8	b	0x15f3c0
000000000015f3bc	mov	x19, x0
000000000015f3c0	add	x0, sp, #0x30
000000000015f3c4	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
000000000015f3c8	mov	x0, x19
000000000015f3cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryDesktop::UpdateCache() const`

- **符号原名**：`__ZNK21MonomerLibraryDesktop11UpdateCacheEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：104 行

```asm
000000000015fbb4	sub	sp, sp, #0xa0
000000000015fbb8	stp	x22, x21, [sp, #0x70]
000000000015fbbc	stp	x20, x19, [sp, #0x80]
000000000015fbc0	stp	x29, x30, [sp, #0x90]
000000000015fbc4	add	x29, sp, #0x90
000000000015fbc8	mov	x19, x0
000000000015fbcc	sub	x8, x29, #0x38
000000000015fbd0	bl	__ZNK21MonomerLibraryDesktop14ReadSourceDataEv
000000000015fbd4	add	x8, sp, #0x40
000000000015fbd8	mov	x0, x19
000000000015fbdc	bl	__ZNK21MonomerLibraryDesktop13ReadCacheDataEv
000000000015fbe0	ldrb	w21, [sp, #0x57]
000000000015fbe4	sxtb	w8, w21
000000000015fbe8	ldr	x9, [sp, #0x48]
000000000015fbec	cmp	w8, #0x0
000000000015fbf0	csel	x2, x9, x21, lt
000000000015fbf4	ldurb	w9, [x29, #-0x21]
000000000015fbf8	sxtb	w8, w9
000000000015fbfc	ldur	x10, [x29, #-0x30]
000000000015fc00	cmp	w8, #0x0
000000000015fc04	csel	x9, x10, x9, lt
000000000015fc08	cmp	x2, x9
000000000015fc0c	b.ne	0x15fc6c
000000000015fc10	ldur	x9, [x29, #-0x38]
000000000015fc14	cmp	w8, #0x0
000000000015fc18	sub	x8, x29, #0x38
000000000015fc1c	csel	x1, x9, x8, lt
000000000015fc20	tbnz	w21, #0x7, 0x15fc5c
000000000015fc24	cbz	x2, 0x15fcc8
000000000015fc28	sub	x8, x21, #0x1
000000000015fc2c	add	x9, sp, #0x40
000000000015fc30	ldrb	w10, [x9], #0x1
000000000015fc34	ldrb	w11, [x1], #0x1
000000000015fc38	cmp	w10, w11
000000000015fc3c	ccmp	x8, #0x0, #0x4, eq
000000000015fc40	sub	x8, x8, #0x1
000000000015fc44	b.ne	0x15fc30
000000000015fc48	cmp	w10, w11
000000000015fc4c	b.ne	0x15fc6c
000000000015fc50	mov	w19, #0x1
000000000015fc54	tbz	w21, #0x7, 0x15fccc
000000000015fc58	b	0x15fcb8
000000000015fc5c	ldr	x20, [sp, #0x40]
000000000015fc60	mov	x0, x20
000000000015fc64	bl	0x575e84 ; symbol stub for: _memcmp
000000000015fc68	cbz	w0, 0x15fcf4
000000000015fc6c	adrp	x1, 1211 ; 0x61a000
000000000015fc70	add	x1, x1, #0x8f2 ; literal pool for: "Monomers"
000000000015fc74	add	x0, sp, #0x8
000000000015fc78	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000015fc7c	add	x0, sp, #0x20
000000000015fc80	add	x1, sp, #0x8
000000000015fc84	bl	__ZN12UserCacheMacC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015fc88	add	x1, x19, #0x90
000000000015fc8c	add	x0, sp, #0x20
000000000015fc90	sub	x2, x29, #0x38
000000000015fc94	bl	__ZN13UserCacheBase5WriteERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000015fc98	add	x0, sp, #0x20
000000000015fc9c	bl	__ZN13UserCacheBaseD2Ev
000000000015fca0	ldrsb	w8, [sp, #0x1f]
000000000015fca4	tbz	w8, #0x1f, 0x15fcb0
000000000015fca8	ldr	x0, [sp, #0x8]
000000000015fcac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015fcb0	mov	w19, #0x0
000000000015fcb4	tbz	w21, #0x7, 0x15fccc
000000000015fcb8	ldr	x20, [sp, #0x40]
000000000015fcbc	mov	x0, x20
000000000015fcc0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015fcc4	b	0x15fccc
000000000015fcc8	mov	w19, #0x1
000000000015fccc	ldursb	w8, [x29, #-0x21]
000000000015fcd0	tbz	w8, #0x1f, 0x15fcdc
000000000015fcd4	ldur	x0, [x29, #-0x38]
000000000015fcd8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015fcdc	mov	x0, x19
000000000015fce0	ldp	x29, x30, [sp, #0x90]
000000000015fce4	ldp	x20, x19, [sp, #0x80]
000000000015fce8	ldp	x22, x21, [sp, #0x70]
000000000015fcec	add	sp, sp, #0xa0
000000000015fcf0	ret
000000000015fcf4	mov	w19, #0x1
000000000015fcf8	b	0x15fcbc
000000000015fcfc	mov	x19, x0
000000000015fd00	add	x0, sp, #0x20
000000000015fd04	bl	__ZN13UserCacheBaseD2Ev
000000000015fd08	b	0x15fd10
000000000015fd0c	mov	x19, x0
000000000015fd10	ldrsb	w8, [sp, #0x1f]
000000000015fd14	tbz	w8, #0x1f, 0x15fd28
000000000015fd18	ldr	x0, [sp, #0x8]
000000000015fd1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015fd20	b	0x15fd28
000000000015fd24	mov	x19, x0
000000000015fd28	tbz	w21, #0x7, 0x15fd3c
000000000015fd2c	ldr	x0, [sp, #0x40]
000000000015fd30	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015fd34	b	0x15fd3c
000000000015fd38	mov	x19, x0
000000000015fd3c	ldursb	w8, [x29, #-0x21]
000000000015fd40	tbz	w8, #0x1f, 0x15fd4c
000000000015fd44	ldur	x0, [x29, #-0x38]
000000000015fd48	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015fd4c	mov	x0, x19
000000000015fd50	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryDesktop::LoadFromCache()`

- **符号原名**：`__ZN21MonomerLibraryDesktop13LoadFromCacheEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：92 行

```asm
000000000015ecb4	sub	sp, sp, #0x170
000000000015ecb8	stp	x22, x21, [sp, #0x140]
000000000015ecbc	stp	x20, x19, [sp, #0x150]
000000000015ecc0	stp	x29, x30, [sp, #0x160]
000000000015ecc4	add	x29, sp, #0x160
000000000015ecc8	mov	x19, x0
000000000015eccc	bl	__ZN21MonomerLibraryDesktop27InitializeDiskFileReferenceEv
000000000015ecd0	adrp	x1, 1212 ; 0x61a000
000000000015ecd4	add	x1, x1, #0x8f2 ; literal pool for: "Monomers"
000000000015ecd8	sub	x0, x29, #0x50
000000000015ecdc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000015ece0	mov	x0, sp
000000000015ece4	sub	x1, x29, #0x50
000000000015ece8	bl	__ZN12UserCacheMacC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015ecec	add	x1, x19, #0x90
000000000015ecf0	sub	x8, x29, #0x38
000000000015ecf4	mov	x0, sp
000000000015ecf8	bl	__ZNK13UserCacheBase4ReadERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015ecfc	mov	x0, sp
000000000015ed00	bl	__ZN13UserCacheBaseD2Ev
000000000015ed04	ldursb	w8, [x29, #-0x39]
000000000015ed08	tbz	w8, #0x1f, 0x15ed14
000000000015ed0c	ldur	x0, [x29, #-0x50]
000000000015ed10	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015ed14	mov	x0, sp
000000000015ed18	sub	x1, x29, #0x38
000000000015ed1c	mov	w2, #0x8
000000000015ed20	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
000000000015ed24	mov	x21, sp
000000000015ed28	mov	x1, sp
000000000015ed2c	mov	x0, x19
000000000015ed30	bl	__ZN21MonomerLibraryDesktop14LoadFromStreamERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000015ed34	adrp	x20, 1308 ; 0x67a000
000000000015ed38	ldr	x20, [x20, #0x9e8] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000015ed3c	ldr	x8, [x20]
000000000015ed40	str	x8, [sp]
000000000015ed44	ldr	x9, [x20, #0x18]
000000000015ed48	ldur	x8, [x8, #-0x18]
000000000015ed4c	str	x9, [x21, x8]
000000000015ed50	add	x19, x21, #0x10
000000000015ed54	adrp	x8, 1308 ; 0x67a000
000000000015ed58	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000015ed5c	add	x8, x8, #0x10
000000000015ed60	str	x8, [sp, #0x10]
000000000015ed64	ldrsb	w8, [sp, #0x67]
000000000015ed68	tbz	w8, #0x1f, 0x15ed74
000000000015ed6c	ldr	x0, [sp, #0x50]
000000000015ed70	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015ed74	mov	x0, x19
000000000015ed78	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000015ed7c	add	x1, x20, #0x8
000000000015ed80	mov	x19, sp
000000000015ed84	mov	x0, sp
000000000015ed88	bl	0x575608 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
000000000015ed8c	add	x0, x19, #0x78
000000000015ed90	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000015ed94	ldursb	w8, [x29, #-0x21]
000000000015ed98	tbz	w8, #0x1f, 0x15eda4
000000000015ed9c	ldur	x0, [x29, #-0x38]
000000000015eda0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015eda4	ldp	x29, x30, [sp, #0x160]
000000000015eda8	ldp	x20, x19, [sp, #0x150]
000000000015edac	ldp	x22, x21, [sp, #0x140]
000000000015edb0	add	sp, sp, #0x170
000000000015edb4	ret
000000000015edb8	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000015edbc	mov	x0, x19
000000000015edc0	bl	__ZN21MonomerLibraryDesktop11DeleteCacheEv
000000000015edc4	bl	0x575a4c ; symbol stub for: ___cxa_rethrow
000000000015edc8	brk	#0x1
000000000015edcc	mov	x19, x0
000000000015edd0	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000015edd4	mov	x0, sp
000000000015edd8	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000015eddc	b	0x15ede8
000000000015ede0	bl	___clang_call_terminate
000000000015ede4	mov	x19, x0
000000000015ede8	ldursb	w8, [x29, #-0x21]
000000000015edec	tbz	w8, #0x1f, 0x15ee1c
000000000015edf0	ldur	x0, [x29, #-0x38]
000000000015edf4	b	0x15ee18
000000000015edf8	mov	x19, x0
000000000015edfc	mov	x0, sp
000000000015ee00	bl	__ZN13UserCacheBaseD2Ev
000000000015ee04	b	0x15ee0c
000000000015ee08	mov	x19, x0
000000000015ee0c	ldursb	w8, [x29, #-0x39]
000000000015ee10	tbz	w8, #0x1f, 0x15ee1c
000000000015ee14	ldur	x0, [x29, #-0x50]
000000000015ee18	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015ee1c	mov	x0, x19
000000000015ee20	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryDesktop::LoadFromStream(std::__1::basic_istream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN21MonomerLibraryDesktop14LoadFromStreamERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
000000000015fd54	sub	sp, sp, #0x70
000000000015fd58	stp	x22, x21, [sp, #0x40]
000000000015fd5c	stp	x20, x19, [sp, #0x50]
000000000015fd60	stp	x29, x30, [sp, #0x60]
000000000015fd64	add	x29, sp, #0x60
000000000015fd68	mov	x20, x0
000000000015fd6c	bl	0x573c88 ; symbol stub for: __ZN17cceMonomerLibrary14LoadFromStreamERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000015fd70	ldp	x29, x30, [sp, #0x60]
000000000015fd74	ldp	x20, x19, [sp, #0x50]
000000000015fd78	ldp	x22, x21, [sp, #0x40]
000000000015fd7c	add	sp, sp, #0x70
000000000015fd80	ret
000000000015fd84	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000015fd88	mov	w0, #0x10
000000000015fd8c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000015fd90	mov	x19, x0
000000000015fd94	adrp	x1, 1211 ; 0x61a000
000000000015fd98	add	x1, x1, #0x734 ; literal pool for: "The monomer library could not be loaded\n\nThere was an error reading the monomer library from "
000000000015fd9c	add	x0, sp, #0x8
000000000015fda0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000015fda4	mov	x0, x20
000000000015fda8	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
000000000015fdac	ldrb	w8, [x0, #0x17]
000000000015fdb0	sxtb	w9, w8
000000000015fdb4	ldp	x10, x11, [x0]
000000000015fdb8	cmp	w9, #0x0
000000000015fdbc	csel	x1, x10, x0, lt
000000000015fdc0	csel	x2, x11, x8, lt
000000000015fdc4	add	x0, sp, #0x8
000000000015fdc8	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000015fdcc	ldr	q0, [x0]
000000000015fdd0	ldr	x8, [x0, #0x10]
000000000015fdd4	str	x8, [sp, #0x30]
000000000015fdd8	str	q0, [sp, #0x20]
000000000015fddc	stp	xzr, xzr, [x0, #0x8]
000000000015fde0	str	xzr, [x0]
000000000015fde4	mov	w21, #0x1
000000000015fde8	add	x1, sp, #0x20
000000000015fdec	mov	x0, x19
000000000015fdf0	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015fdf4	mov	w21, #0x0
000000000015fdf8	adrp	x1, 1307 ; 0x67a000
000000000015fdfc	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000015fe00	adrp	x2, 1307 ; 0x67a000
000000000015fe04	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000015fe08	mov	x0, x19
000000000015fe0c	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000015fe10	brk	#0x1
000000000015fe14	mov	x20, x0
000000000015fe18	ldrsb	w8, [sp, #0x37]
000000000015fe1c	tbz	w8, #0x1f, 0x15fe28
000000000015fe20	ldr	x0, [sp, #0x20]
000000000015fe24	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015fe28	ldrsb	w8, [sp, #0x1f]
000000000015fe2c	tbz	w8, #0x1f, 0x15fe40
000000000015fe30	ldr	x0, [sp, #0x8]
000000000015fe34	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015fe38	tbnz	w21, #0x0, 0x15fe64
000000000015fe3c	b	0x15fe6c
000000000015fe40	cbnz	w21, 0x15fe64
000000000015fe44	b	0x15fe6c
000000000015fe48	mov	x20, x0
000000000015fe4c	ldrsb	w8, [sp, #0x1f]
000000000015fe50	tbz	w8, #0x1f, 0x15fe64
000000000015fe54	ldr	x0, [sp, #0x8]
000000000015fe58	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015fe5c	b	0x15fe64
000000000015fe60	mov	x20, x0
000000000015fe64	mov	x0, x19
000000000015fe68	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000015fe6c	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000015fe70	mov	x0, x20
000000000015fe74	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
000000000015fe78	bl	___clang_call_terminate
```

### `MonomerLibraryDesktop::GenerateCacheFileNameIfMissing()`

- **符号原名**：`__ZN21MonomerLibraryDesktop30GenerateCacheFileNameIfMissingEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
000000000015ff2c	sub	sp, sp, #0x40
000000000015ff30	stp	x20, x19, [sp, #0x20]
000000000015ff34	stp	x29, x30, [sp, #0x30]
000000000015ff38	add	x29, sp, #0x30
000000000015ff3c	mov	x19, x0
000000000015ff40	adrp	x8, 1307 ; 0x67a000
000000000015ff44	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000015ff48	ldr	x8, [x8]
000000000015ff4c	str	x8, [sp, #0x18]
000000000015ff50	ldrsb	w8, [x0, #0xa7]
000000000015ff54	tbnz	w8, #0x1f, 0x15ff64
000000000015ff58	and	x8, x8, #0xff
000000000015ff5c	cbnz	x8, 0x15ffd0
000000000015ff60	b	0x15ff6c
000000000015ff64	ldr	x8, [x19, #0x98]
000000000015ff68	cbnz	x8, 0x15ffd0
000000000015ff6c	str	wzr, [sp]
000000000015ff70	mov	x0, sp
000000000015ff74	bl	__ZN5boost5uuids6detail20random_provider_baseC2Ev
000000000015ff78	mov	x0, sp
000000000015ff7c	bl	__ZN5boost5uuids21random_generator_pureclEv
000000000015ff80	stp	x0, x1, [sp, #0x8]
000000000015ff84	mov	w0, #0x30
000000000015ff88	bl	0x5759bc ; symbol stub for: __Znwm
000000000015ff8c	mov	x20, x0
000000000015ff90	stur	xzr, [x0, #0x1d]
000000000015ff94	movi.2d	v0, #0000000000000000
000000000015ff98	stp	q0, q0, [x0]
000000000015ff9c	add	x0, sp, #0x8
000000000015ffa0	mov	x1, x20
000000000015ffa4	bl	__ZN5boost5uuids8to_charsIPcEET_RKNS0_4uuidES3_
000000000015ffa8	ldrsb	w8, [x19, #0xa7]
000000000015ffac	tbz	w8, #0x1f, 0x15ffb8
000000000015ffb0	ldr	x0, [x19, #0x90]
000000000015ffb4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015ffb8	str	x20, [x19, #0x90]
000000000015ffbc	adrp	x8, 1069 ; 0x58c000
000000000015ffc0	ldr	q0, [x8, #0x9c0]
000000000015ffc4	stur	q0, [x19, #0x98]
000000000015ffc8	mov	x0, sp
000000000015ffcc	bl	__ZN5boost5uuids6detail20random_provider_base7destroyEv
000000000015ffd0	ldr	x8, [sp, #0x18]
000000000015ffd4	adrp	x9, 1307 ; 0x67a000
000000000015ffd8	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000015ffdc	ldr	x9, [x9]
000000000015ffe0	cmp	x9, x8
000000000015ffe4	b.ne	0x15fff8
000000000015ffe8	ldp	x29, x30, [sp, #0x30]
000000000015ffec	ldp	x20, x19, [sp, #0x20]
000000000015fff0	add	sp, sp, #0x40
000000000015fff4	ret
000000000015fff8	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000015fffc	mov	x19, x0
0000000000160000	mov	x0, x20
0000000000160004	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000160008	b	0x160010
000000000016000c	mov	x19, x0
0000000000160010	mov	x0, sp
0000000000160014	bl	__ZN5boost5uuids6detail20random_provider_base7destroyEv
0000000000160018	mov	x0, x19
000000000016001c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryDesktop::DeleteCache()`

- **符号原名**：`__ZN21MonomerLibraryDesktop11DeleteCacheEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
000000000015e444	sub	sp, sp, #0x60
000000000015e448	stp	x20, x19, [sp, #0x40]
000000000015e44c	stp	x29, x30, [sp, #0x50]
000000000015e450	add	x29, sp, #0x50
000000000015e454	mov	x19, x0
000000000015e458	ldrsb	w8, [x0, #0xa7]
000000000015e45c	tbnz	w8, #0x1f, 0x15e46c
000000000015e460	and	x8, x8, #0xff
000000000015e464	cbnz	x8, 0x15e474
000000000015e468	b	0x15e4d4
000000000015e46c	ldr	x8, [x19, #0x98]
000000000015e470	cbz	x8, 0x15e4d4
000000000015e474	adrp	x1, 1212 ; 0x61a000
000000000015e478	add	x1, x1, #0x8f2 ; literal pool for: "Monomers"
000000000015e47c	add	x0, sp, #0x8
000000000015e480	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000015e484	add	x0, sp, #0x20
000000000015e488	add	x1, sp, #0x8
000000000015e48c	bl	__ZN12UserCacheMacC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015e490	add	x1, x19, #0x90
000000000015e494	add	x0, sp, #0x20
000000000015e498	bl	__ZNK13UserCacheBase6DeleteERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015e49c	add	x0, sp, #0x20
000000000015e4a0	bl	__ZN13UserCacheBaseD2Ev
000000000015e4a4	ldrsb	w8, [sp, #0x1f]
000000000015e4a8	tbz	w8, #0x1f, 0x15e4b4
000000000015e4ac	ldr	x0, [sp, #0x8]
000000000015e4b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015e4b4	ldrsb	w8, [x19, #0xa7]
000000000015e4b8	tbnz	w8, #0x1f, 0x15e4c8
000000000015e4bc	strb	wzr, [x19, #0x90]
000000000015e4c0	strb	wzr, [x19, #0xa7]
000000000015e4c4	b	0x15e4d4
000000000015e4c8	ldr	x8, [x19, #0x90]
000000000015e4cc	strb	wzr, [x8]
000000000015e4d0	str	xzr, [x19, #0x98]
000000000015e4d4	ldp	x29, x30, [sp, #0x50]
000000000015e4d8	ldp	x20, x19, [sp, #0x40]
000000000015e4dc	add	sp, sp, #0x60
000000000015e4e0	ret
000000000015e4e4	mov	x19, x0
000000000015e4e8	add	x0, sp, #0x20
000000000015e4ec	bl	__ZN13UserCacheBaseD2Ev
000000000015e4f0	b	0x15e4f8
000000000015e4f4	mov	x19, x0
000000000015e4f8	ldrsb	w8, [sp, #0x1f]
000000000015e4fc	tbz	w8, #0x1f, 0x15e508
000000000015e500	ldr	x0, [sp, #0x8]
000000000015e504	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015e508	mov	x0, x19
000000000015e50c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryDesktop::GetAccessMode() const`

- **符号原名**：`__ZNK21MonomerLibraryDesktop13GetAccessModeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
00000000001607a8	sub	sp, sp, #0xe0
00000000001607ac	stp	x20, x19, [sp, #0xc0]
00000000001607b0	stp	x29, x30, [sp, #0xd0]
00000000001607b4	add	x29, sp, #0xd0
00000000001607b8	ldrb	w8, [x0, #0x60]
00000000001607bc	cbnz	w8, 0x1607d0
00000000001607c0	mov	x19, x0
00000000001607c4	ldr	w8, [x0, #0xbc]
00000000001607c8	cmp	w8, #0x1
00000000001607cc	b.ne	0x1607e8
00000000001607d0	mov	w19, #0x2
00000000001607d4	mov	x0, x19
00000000001607d8	ldp	x29, x30, [sp, #0xd0]
00000000001607dc	ldp	x20, x19, [sp, #0xc0]
00000000001607e0	add	sp, sp, #0xe0
00000000001607e4	ret
00000000001607e8	mov	x0, x19
00000000001607ec	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
00000000001607f0	bl	__ZN12_GLOBAL__N_18IsWebURLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001607f4	tbz	w0, #0x0, 0x160800
00000000001607f8	mov	w19, #0x1
00000000001607fc	b	0x1607d4
0000000000160800	mov	x0, x19
0000000000160804	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
0000000000160808	mov	x1, x0
000000000016080c	add	x20, sp, #0x8
0000000000160810	add	x0, sp, #0x8
0000000000160814	bl	__ZN6CwFileC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000160818	add	x0, sp, #0x8
000000000016081c	bl	__ZNK13FileInterface14IsWritableFileEv
0000000000160820	eor	w19, w0, #0x1
0000000000160824	adrp	x8, 1331 ; 0x693000
0000000000160828	add	x8, x8, #0x88
000000000016082c	add	x8, x8, #0x10
0000000000160830	str	x8, [sp, #0x8]
0000000000160834	add	x0, x20, #0x48
0000000000160838	bl	__ZN16MacFileReferenceD1Ev
000000000016083c	add	x0, sp, #0x8
0000000000160840	bl	__ZN13FileInterfaceD2Ev
0000000000160844	b	0x1607d4
0000000000160848	mov	x19, x0
000000000016084c	adrp	x8, 1331 ; 0x693000
0000000000160850	add	x8, x8, #0x88
0000000000160854	add	x8, x8, #0x10
0000000000160858	str	x8, [sp, #0x8]
000000000016085c	add	x0, x20, #0x48
0000000000160860	bl	__ZN16MacFileReferenceD1Ev
0000000000160864	add	x0, sp, #0x8
0000000000160868	bl	__ZN13FileInterfaceD2Ev
000000000016086c	mov	x0, x19
0000000000160870	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryDesktop::ReadCacheData() const`

- **符号原名**：`__ZNK21MonomerLibraryDesktop13ReadCacheDataEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
00000000001606e0	sub	sp, sp, #0x70
00000000001606e4	stp	x20, x19, [sp, #0x50]
00000000001606e8	stp	x29, x30, [sp, #0x60]
00000000001606ec	add	x29, sp, #0x60
00000000001606f0	mov	x20, x0
00000000001606f4	mov	x19, x8
00000000001606f8	stp	xzr, xzr, [x8]
00000000001606fc	str	xzr, [x8, #0x10]
0000000000160700	adrp	x1, 1210 ; 0x61a000
0000000000160704	add	x1, x1, #0x8f2 ; literal pool for: "Monomers"
0000000000160708	mov	x0, sp
000000000016070c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000160710	add	x0, sp, #0x18
0000000000160714	mov	x1, sp
0000000000160718	bl	__ZN12UserCacheMacC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000016071c	add	x1, x20, #0x90
0000000000160720	sub	x8, x29, #0x28
0000000000160724	add	x0, sp, #0x18
0000000000160728	bl	__ZNK13UserCacheBase4ReadERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000016072c	ldur	q0, [x29, #-0x28]
0000000000160730	str	q0, [x19]
0000000000160734	ldur	x8, [x29, #-0x18]
0000000000160738	str	x8, [x19, #0x10]
000000000016073c	sturb	wzr, [x29, #-0x11]
0000000000160740	sturb	wzr, [x29, #-0x28]
0000000000160744	add	x0, sp, #0x18
0000000000160748	bl	__ZN13UserCacheBaseD2Ev
000000000016074c	ldrsb	w8, [sp, #0x17]
0000000000160750	tbz	w8, #0x1f, 0x16075c
0000000000160754	ldr	x0, [sp]
0000000000160758	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000016075c	ldp	x29, x30, [sp, #0x60]
0000000000160760	ldp	x20, x19, [sp, #0x50]
0000000000160764	add	sp, sp, #0x70
0000000000160768	ret
000000000016076c	mov	x19, x0
0000000000160770	add	x0, sp, #0x18
0000000000160774	bl	__ZN13UserCacheBaseD2Ev
0000000000160778	b	0x160780
000000000016077c	mov	x19, x0
0000000000160780	ldrsb	w8, [sp, #0x17]
0000000000160784	tbz	w8, #0x1f, 0x160798
0000000000160788	ldr	x0, [sp]
000000000016078c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000160790	b	0x160798
0000000000160794	mov	x19, x0
0000000000160798	mov	x0, x19
000000000016079c	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000001607a0	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000001607a4	b	0x16075c
```

### `MonomerLibraryDesktop::InitializeDiskFileReference()`

- **符号原名**：`__ZN21MonomerLibraryDesktop27InitializeDiskFileReferenceEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
000000000015fe7c	sub	sp, sp, #0x60
000000000015fe80	stp	x20, x19, [sp, #0x40]
000000000015fe84	stp	x29, x30, [sp, #0x50]
000000000015fe88	add	x29, sp, #0x50
000000000015fe8c	mov	x19, x0
000000000015fe90	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
000000000015fe94	bl	__ZN12_GLOBAL__N_18IsWebURLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015fe98	tbnz	w0, #0x0, 0x15ff00
000000000015fe9c	ldr	x8, [x19, #0xa8]
000000000015fea0	cbnz	x8, 0x15ff00
000000000015fea4	mov	x0, x19
000000000015fea8	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
000000000015feac	add	x8, sp, #0x8
000000000015feb0	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015feb4	add	x20, sp, #0x20
000000000015feb8	add	x8, sp, #0x20
000000000015febc	add	x0, sp, #0x8
000000000015fec0	bl	__ZN13FileReference7SCreateENSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE
000000000015fec4	sub	x8, x29, #0x20
000000000015fec8	add	x0, x8, #0x8
000000000015fecc	add	x20, x20, #0x8
000000000015fed0	ldp	x8, x9, [sp, #0x20]
000000000015fed4	stp	xzr, xzr, [sp, #0x20]
000000000015fed8	ldp	x10, x11, [x19, #0xa8]
000000000015fedc	stp	x8, x9, [x19, #0xa8]
000000000015fee0	stp	x10, x11, [x29, #-0x20]
000000000015fee4	bl	__ZN5boost6detail12shared_countD2Ev
000000000015fee8	mov	x0, x20
000000000015feec	bl	__ZN5boost6detail12shared_countD2Ev
000000000015fef0	ldrsb	w8, [sp, #0x1f]
000000000015fef4	tbz	w8, #0x1f, 0x15ff00
000000000015fef8	ldr	x0, [sp, #0x8]
000000000015fefc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015ff00	ldp	x29, x30, [sp, #0x50]
000000000015ff04	ldp	x20, x19, [sp, #0x40]
000000000015ff08	add	sp, sp, #0x60
000000000015ff0c	ret
000000000015ff10	mov	x19, x0
000000000015ff14	ldrsb	w8, [sp, #0x1f]
000000000015ff18	tbz	w8, #0x1f, 0x15ff24
000000000015ff1c	ldr	x0, [sp, #0x8]
000000000015ff20	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015ff24	mov	x0, x19
000000000015ff28	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryDesktop::MonomerLibraryDesktop()`

- **符号原名**：`__ZN21MonomerLibraryDesktopC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
000000000015dd80	sub	sp, sp, #0x50
000000000015dd84	stp	x20, x19, [sp, #0x30]
000000000015dd88	stp	x29, x30, [sp, #0x40]
000000000015dd8c	add	x29, sp, #0x40
000000000015dd90	mov	x19, x0
000000000015dd94	stp	xzr, xzr, [sp, #0x18]
000000000015dd98	str	xzr, [sp, #0x28]
000000000015dd9c	stp	xzr, xzr, [sp]
000000000015dda0	str	xzr, [sp, #0x10]
000000000015dda4	add	x1, sp, #0x18
000000000015dda8	mov	x2, sp
000000000015ddac	bl	0x573cdc ; symbol stub for: __ZN17cceMonomerLibraryC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000015ddb0	ldrsb	w8, [sp, #0x17]
000000000015ddb4	tbz	w8, #0x1f, 0x15ddc0
000000000015ddb8	ldr	x0, [sp]
000000000015ddbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015ddc0	ldrsb	w8, [sp, #0x2f]
000000000015ddc4	tbz	w8, #0x1f, 0x15ddd0
000000000015ddc8	ldr	x0, [sp, #0x18]
000000000015ddcc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015ddd0	adrp	x8, 1321 ; 0x686000
000000000015ddd4	add	x8, x8, #0xab8
000000000015ddd8	str	x8, [x19]
000000000015dddc	movi.2d	v0, #0000000000000000
000000000015dde0	stp	q0, q0, [x19, #0x90]
000000000015dde4	str	q0, [x19, #0xb0]
000000000015dde8	str	xzr, [x19, #0xc0]
000000000015ddec	mov	x0, x19
000000000015ddf0	ldp	x29, x30, [sp, #0x40]
000000000015ddf4	ldp	x20, x19, [sp, #0x30]
000000000015ddf8	add	sp, sp, #0x50
000000000015ddfc	ret
000000000015de00	mov	x19, x0
000000000015de04	ldrsb	w8, [sp, #0x17]
000000000015de08	tbz	w8, #0x1f, 0x15de14
000000000015de0c	ldr	x0, [sp]
000000000015de10	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015de14	ldrsb	w8, [sp, #0x2f]
000000000015de18	tbz	w8, #0x1f, 0x15de24
000000000015de1c	ldr	x0, [sp, #0x18]
000000000015de20	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015de24	mov	x0, x19
000000000015de28	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryDesktop::MonomerLibraryDesktop(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN21MonomerLibraryDesktopC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
000000000015de30	stp	x22, x21, [sp, #-0x30]!
000000000015de34	stp	x20, x19, [sp, #0x10]
000000000015de38	stp	x29, x30, [sp, #0x20]
000000000015de3c	add	x29, sp, #0x20
000000000015de40	mov	x19, x0
000000000015de44	bl	0x573cdc ; symbol stub for: __ZN17cceMonomerLibraryC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000015de48	adrp	x8, 1321 ; 0x686000
000000000015de4c	add	x8, x8, #0xab8
000000000015de50	str	x8, [x0]
000000000015de54	movi.2d	v0, #0000000000000000
000000000015de58	mov	x21, x0
000000000015de5c	str	q0, [x21, #0x90]!
000000000015de60	stp	q0, q0, [x0, #0xa0]
000000000015de64	str	xzr, [x0, #0xc0]
000000000015de68	bl	__ZN21MonomerLibraryDesktop20InitializeFromSourceEv
000000000015de6c	mov	x0, x19
000000000015de70	ldp	x29, x30, [sp, #0x20]
000000000015de74	ldp	x20, x19, [sp, #0x10]
000000000015de78	ldp	x22, x21, [sp], #0x30
000000000015de7c	ret
000000000015de80	mov	x20, x0
000000000015de84	add	x0, x19, #0xc0
000000000015de88	bl	0x575854 ; symbol stub for: __ZNSt3__16futureIvED1Ev
000000000015de8c	add	x0, x19, #0xb0
000000000015de90	bl	__ZN5boost6detail12shared_countD2Ev
000000000015de94	ldrsb	w8, [x19, #0xa7]
000000000015de98	tbz	w8, #0x1f, 0x15dea4
000000000015de9c	ldr	x0, [x21]
000000000015dea0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015dea4	mov	x0, x19
000000000015dea8	bl	0x573ce8 ; symbol stub for: __ZN17cceMonomerLibraryD2Ev
000000000015deac	mov	x0, x20
000000000015deb0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryDesktop::LoadFromSource()`

- **符号原名**：`__ZN21MonomerLibraryDesktop14LoadFromSourceEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
000000000015ec50	stp	x20, x19, [sp, #-0x20]!
000000000015ec54	stp	x29, x30, [sp, #0x10]
000000000015ec58	add	x29, sp, #0x10
000000000015ec5c	mov	x19, x0
000000000015ec60	bl	__ZNK21MonomerLibraryDesktop22ValidateSourceLocationEv
000000000015ec64	ldrb	w8, [x19, #0x60]
000000000015ec68	cbz	w8, 0x15ec7c
000000000015ec6c	mov	x0, x19
000000000015ec70	ldp	x29, x30, [sp, #0x10]
000000000015ec74	ldp	x20, x19, [sp], #0x20
000000000015ec78	b	0x573cd0 ; symbol stub for: __ZN17cceMonomerLibrary4LoadEv
000000000015ec7c	mov	x0, x19
000000000015ec80	bl	__ZN21MonomerLibraryDesktop30GenerateCacheFileNameIfMissingEv
000000000015ec84	mov	x0, x19
000000000015ec88	bl	__ZN21MonomerLibraryDesktop27InitializeDiskFileReferenceEv
000000000015ec8c	mov	x0, x19
000000000015ec90	bl	__ZNK21MonomerLibraryDesktop11UpdateCacheEv
000000000015ec94	cbz	w0, 0x15eca4
000000000015ec98	ldp	x29, x30, [sp, #0x10]
000000000015ec9c	ldp	x20, x19, [sp], #0x20
000000000015eca0	ret
000000000015eca4	mov	x0, x19
000000000015eca8	ldp	x29, x30, [sp, #0x10]
000000000015ecac	ldp	x20, x19, [sp], #0x20
000000000015ecb0	b	__ZN21MonomerLibraryDesktop13LoadFromCacheEv
```

### `MonomerLibraryDesktop::Load()`

- **符号原名**：`__ZN21MonomerLibraryDesktop4LoadEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
000000000015ec00	stp	x20, x19, [sp, #-0x20]!
000000000015ec04	stp	x29, x30, [sp, #0x10]
000000000015ec08	add	x29, sp, #0x10
000000000015ec0c	mov	x19, x0
000000000015ec10	ldr	w8, [x0, #0xb8]
000000000015ec14	cbz	w8, 0x15ec2c
000000000015ec18	mov	x0, x19
000000000015ec1c	bl	__ZN21MonomerLibraryDesktop13LoadFromCacheEv
000000000015ec20	mov	x0, x19
000000000015ec24	bl	__ZN21MonomerLibraryDesktop11SynchronizeEv
000000000015ec28	b	0x15ec34
000000000015ec2c	mov	x0, x19
000000000015ec30	bl	__ZN21MonomerLibraryDesktop14LoadFromSourceEv
000000000015ec34	str	wzr, [x19, #0xb8]
000000000015ec38	ldp	x29, x30, [sp, #0x10]
000000000015ec3c	ldp	x20, x19, [sp], #0x20
000000000015ec40	ret
000000000015ec44	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000015ec48	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000015ec4c	b	0x15ec20
```

### `MonomerLibraryDesktop::SetSyncStatus(MonomerLibraryDesktop::SyncStatus)`

- **符号原名**：`__ZN21MonomerLibraryDesktop13SetSyncStatusENS_10SyncStatusE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000001608f0	sub	sp, sp, #0x30
00000000001608f4	stp	x20, x19, [sp, #0x10]
00000000001608f8	stp	x29, x30, [sp, #0x20]
00000000001608fc	add	x29, sp, #0x20
0000000000160900	mov	x19, x0
0000000000160904	str	w1, [x0, #0xbc]
0000000000160908	mov	w1, #0x5
000000000016090c	bl	0x573c64 ; symbol stub for: __ZN17cceMonomerLibrary12NotifyChangeENS_10ChangeTypeE
0000000000160910	ldr	x8, [x19, #0xc0]
0000000000160914	stp	xzr, x8, [sp]
0000000000160918	str	xzr, [x19, #0xc0]
000000000016091c	add	x0, sp, #0x8
0000000000160920	bl	0x575854 ; symbol stub for: __ZNSt3__16futureIvED1Ev
0000000000160924	mov	x0, sp
0000000000160928	bl	0x575854 ; symbol stub for: __ZNSt3__16futureIvED1Ev
000000000016092c	ldp	x29, x30, [sp, #0x20]
0000000000160930	ldp	x20, x19, [sp, #0x10]
0000000000160934	add	sp, sp, #0x30
0000000000160938	ret
```

### `MonomerLibraryDesktop::~MonomerLibraryDesktop()`

- **符号原名**：`__ZN21MonomerLibraryDesktopD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
0000000000160984	stp	x20, x19, [sp, #-0x20]!
0000000000160988	stp	x29, x30, [sp, #0x10]
000000000016098c	add	x29, sp, #0x10
0000000000160990	mov	x19, x0
0000000000160994	adrp	x8, 1318 ; 0x686000
0000000000160998	add	x8, x8, #0xab8
000000000016099c	str	x8, [x0], #0xc0
00000000001609a0	bl	0x575854 ; symbol stub for: __ZNSt3__16futureIvED1Ev
00000000001609a4	add	x0, x19, #0xb0
00000000001609a8	bl	__ZN5boost6detail12shared_countD2Ev
00000000001609ac	ldrsb	w8, [x19, #0xa7]
00000000001609b0	tbz	w8, #0x1f, 0x1609bc
00000000001609b4	ldr	x0, [x19, #0x90]
00000000001609b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001609bc	mov	x0, x19
00000000001609c0	bl	0x573ce8 ; symbol stub for: __ZN17cceMonomerLibraryD2Ev
00000000001609c4	ldp	x29, x30, [sp, #0x10]
00000000001609c8	ldp	x20, x19, [sp], #0x20
00000000001609cc	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `MonomerLibraryDesktop::SaveToStream(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool)`

- **符号原名**：`__ZN21MonomerLibraryDesktop12SaveToStreamERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000015fb6c	stp	x20, x19, [sp, #-0x20]!
000000000015fb70	stp	x29, x30, [sp, #0x10]
000000000015fb74	add	x29, sp, #0x10
000000000015fb78	mov	x19, x0
000000000015fb7c	bl	0x573c70 ; symbol stub for: __ZN17cceMonomerLibrary12SaveToStreamERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb
000000000015fb80	ldrsb	w8, [x19, #0xa7]
000000000015fb84	tbnz	w8, #0x1f, 0x15fba0
000000000015fb88	and	x8, x8, #0xff
000000000015fb8c	cbz	x8, 0x15fba8
000000000015fb90	mov	x0, x19
000000000015fb94	ldp	x29, x30, [sp, #0x10]
000000000015fb98	ldp	x20, x19, [sp], #0x20
000000000015fb9c	b	__ZNK21MonomerLibraryDesktop11UpdateCacheEv
000000000015fba0	ldr	x8, [x19, #0x98]
000000000015fba4	cbnz	x8, 0x15fb90
000000000015fba8	ldp	x29, x30, [sp, #0x10]
000000000015fbac	ldp	x20, x19, [sp], #0x20
000000000015fbb0	ret
```

### `MonomerLibraryDesktop::~MonomerLibraryDesktop()`

- **符号原名**：`__ZN21MonomerLibraryDesktopD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000016093c	stp	x20, x19, [sp, #-0x20]!
0000000000160940	stp	x29, x30, [sp, #0x10]
0000000000160944	add	x29, sp, #0x10
0000000000160948	mov	x19, x0
000000000016094c	adrp	x8, 1318 ; 0x686000
0000000000160950	add	x8, x8, #0xab8
0000000000160954	str	x8, [x0], #0xc0
0000000000160958	bl	0x575854 ; symbol stub for: __ZNSt3__16futureIvED1Ev
000000000016095c	add	x0, x19, #0xb0
0000000000160960	bl	__ZN5boost6detail12shared_countD2Ev
0000000000160964	ldrsb	w8, [x19, #0xa7]
0000000000160968	tbz	w8, #0x1f, 0x160974
000000000016096c	ldr	x0, [x19, #0x90]
0000000000160970	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000160974	mov	x0, x19
0000000000160978	ldp	x29, x30, [sp, #0x10]
000000000016097c	ldp	x20, x19, [sp], #0x20
0000000000160980	b	0x573ce8 ; symbol stub for: __ZN17cceMonomerLibraryD2Ev
```

### `MonomerLibraryDesktop::WillRemoveFromLibraryCollection()`

- **符号原名**：`__ZN21MonomerLibraryDesktop31WillRemoveFromLibraryCollectionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
000000000015e420	stp	x20, x19, [sp, #-0x20]!
000000000015e424	stp	x29, x30, [sp, #0x10]
000000000015e428	add	x29, sp, #0x10
000000000015e42c	mov	x19, x0
000000000015e430	bl	0x573cc4 ; symbol stub for: __ZN17cceMonomerLibrary31WillRemoveFromLibraryCollectionEv
000000000015e434	mov	x0, x19
000000000015e438	ldp	x29, x30, [sp, #0x10]
000000000015e43c	ldp	x20, x19, [sp], #0x20
000000000015e440	b	__ZN21MonomerLibraryDesktop11DeleteCacheEv
```

### `MonomerLibraryDesktop::IsWebLocation() const`

- **符号原名**：`__ZNK21MonomerLibraryDesktop13IsWebLocationEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000015e510	stp	x29, x30, [sp, #-0x10]!
000000000015e514	mov	x29, sp
000000000015e518	bl	0x574d44 ; symbol stub for: __ZNK17cceMonomerLibrary17GetSourceLocationEv
000000000015e51c	ldp	x29, x30, [sp], #0x10
000000000015e520	b	__ZN12_GLOBAL__N_18IsWebURLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
```

### `MonomerLibraryDesktop::GetLocationType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN21MonomerLibraryDesktop15GetLocationTypeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000015e524	stp	x29, x30, [sp, #-0x10]!
000000000015e528	mov	x29, sp
000000000015e52c	bl	__ZN12_GLOBAL__N_18IsWebURLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015e530	ldp	x29, x30, [sp], #0x10
000000000015e534	ret
```

