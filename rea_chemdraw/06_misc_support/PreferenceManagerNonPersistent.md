# 类反汇编规范：`PreferenceManagerNonPersistent`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PreferenceManagerNonPersistent::PreferenceManagerNonPersistent()` | 8 | Medium |
| `PreferenceManagerNonPersistent::PreferenceManagerNonPersistent()` | 8 | Medium |
| `PreferenceManagerNonPersistent::WriteVariantSelf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDVariant const&)` | 1 | Trivial/Inline |
| `PreferenceManagerNonPersistent::ReadVariantSelf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `PreferenceManagerNonPersistent::DeleteValueSelf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `PreferenceManagerNonPersistent::HasValueSelf(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 2 | Trivial/Inline |
| `PreferenceManagerNonPersistent::~PreferenceManagerNonPersistent()` | 14 | Medium |
| `PreferenceManagerNonPersistent::~PreferenceManagerNonPersistent()` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PreferenceManagerNonPersistent::~PreferenceManagerNonPersistent()`

- **符号原名**：`__ZN30PreferenceManagerNonPersistentD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000004d0ff4	stp	x20, x19, [sp, #-0x20]!
00000000004d0ff8	stp	x29, x30, [sp, #0x10]
00000000004d0ffc	add	x29, sp, #0x10
00000000004d1000	mov	x19, x0
00000000004d1004	adrp	x8, 462 ; 0x69f000
00000000004d1008	add	x8, x8, #0x5e8
00000000004d100c	add	x8, x8, #0x10
00000000004d1010	str	x8, [x0], #0x8
00000000004d1014	ldr	x1, [x19, #0x10]
00000000004d1018	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17PreferenceManager5EntryEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000004d101c	mov	x0, x19
00000000004d1020	ldp	x29, x30, [sp, #0x10]
00000000004d1024	ldp	x20, x19, [sp], #0x20
00000000004d1028	ret
```

### `PreferenceManagerNonPersistent::~PreferenceManagerNonPersistent()`

- **符号原名**：`__ZN30PreferenceManagerNonPersistentD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000004d102c	stp	x20, x19, [sp, #-0x20]!
00000000004d1030	stp	x29, x30, [sp, #0x10]
00000000004d1034	add	x29, sp, #0x10
00000000004d1038	mov	x19, x0
00000000004d103c	adrp	x8, 462 ; 0x69f000
00000000004d1040	add	x8, x8, #0x5e8
00000000004d1044	add	x8, x8, #0x10
00000000004d1048	str	x8, [x0], #0x8
00000000004d104c	ldr	x1, [x19, #0x10]
00000000004d1050	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17PreferenceManager5EntryEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000004d1054	mov	x0, x19
00000000004d1058	ldp	x29, x30, [sp, #0x10]
00000000004d105c	ldp	x20, x19, [sp], #0x20
00000000004d1060	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `PreferenceManagerNonPersistent::PreferenceManagerNonPersistent()`

- **符号原名**：`__ZN30PreferenceManagerNonPersistentC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000004d0f9c	stp	x29, x30, [sp, #-0x10]!
00000000004d0fa0	mov	x29, sp
00000000004d0fa4	bl	__ZN17PreferenceManagerC2Ev
00000000004d0fa8	adrp	x8, 477 ; 0x6ad000
00000000004d0fac	add	x8, x8, #0xcf8
00000000004d0fb0	str	x8, [x0]
00000000004d0fb4	ldp	x29, x30, [sp], #0x10
00000000004d0fb8	ret
```

### `PreferenceManagerNonPersistent::PreferenceManagerNonPersistent()`

- **符号原名**：`__ZN30PreferenceManagerNonPersistentC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000004d0fbc	stp	x29, x30, [sp, #-0x10]!
00000000004d0fc0	mov	x29, sp
00000000004d0fc4	bl	__ZN17PreferenceManagerC2Ev
00000000004d0fc8	adrp	x8, 477 ; 0x6ad000
00000000004d0fcc	add	x8, x8, #0xcf8
00000000004d0fd0	str	x8, [x0]
00000000004d0fd4	ldp	x29, x30, [sp], #0x10
00000000004d0fd8	ret
```

