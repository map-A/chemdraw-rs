# 类反汇编规范：`SettingItemRecord`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SettingItemRecord::SettingItemRecord(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDVariant const&, CDVariant const&)` | 41 | Complex |
| `SettingItemRecord::SettingItemRecord(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDVariant const&, CDVariant const&)` | 1 | Trivial/Inline |
| `SettingItemRecord::~SettingItemRecord()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SettingItemRecord::SettingItemRecord(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDVariant const&, CDVariant const&)`

- **符号原名**：`__ZN17SettingItemRecordC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK9CDVariantSB_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
00000000002ec2f8	stp	x22, x21, [sp, #-0x30]!
00000000002ec2fc	stp	x20, x19, [sp, #0x10]
00000000002ec300	stp	x29, x30, [sp, #0x20]
00000000002ec304	add	x29, sp, #0x20
00000000002ec308	mov	x20, x3
00000000002ec30c	mov	x21, x2
00000000002ec310	mov	x19, x0
00000000002ec314	ldrsb	w8, [x1, #0x17]
00000000002ec318	tbnz	w8, #0x1f, 0x2ec330
00000000002ec31c	ldr	q0, [x1]
00000000002ec320	ldr	x8, [x1, #0x10]
00000000002ec324	str	x8, [x19, #0x10]
00000000002ec328	str	q0, [x19]
00000000002ec32c	b	0x2ec340
00000000002ec330	ldp	x8, x2, [x1]
00000000002ec334	mov	x0, x19
00000000002ec338	mov	x1, x8
00000000002ec33c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002ec340	add	x22, x19, #0x18
00000000002ec344	mov	x0, x22
00000000002ec348	mov	x1, x21
00000000002ec34c	bl	__ZN9CDVariantC1ERKS_
00000000002ec350	add	x0, x19, #0x60
00000000002ec354	mov	x1, x20
00000000002ec358	bl	__ZN9CDVariantC1ERKS_
00000000002ec35c	mov	x0, x19
00000000002ec360	ldp	x29, x30, [sp, #0x20]
00000000002ec364	ldp	x20, x19, [sp, #0x10]
00000000002ec368	ldp	x22, x21, [sp], #0x30
00000000002ec36c	ret
00000000002ec370	mov	x20, x0
00000000002ec374	mov	x0, x22
00000000002ec378	bl	__ZN9CDVariantD1Ev
00000000002ec37c	b	0x2ec384
00000000002ec380	mov	x20, x0
00000000002ec384	ldrsb	w8, [x19, #0x17]
00000000002ec388	tbz	w8, #0x1f, 0x2ec394
00000000002ec38c	ldr	x0, [x19]
00000000002ec390	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ec394	mov	x0, x20
00000000002ec398	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SettingItemRecord::~SettingItemRecord()`

- **符号原名**：`__ZN17SettingItemRecordD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000002ec544	stp	x20, x19, [sp, #-0x20]!
00000000002ec548	stp	x29, x30, [sp, #0x10]
00000000002ec54c	add	x29, sp, #0x10
00000000002ec550	mov	x19, x0
00000000002ec554	add	x0, x0, #0x60
00000000002ec558	bl	__ZN9CDVariantD1Ev
00000000002ec55c	add	x0, x19, #0x18
00000000002ec560	bl	__ZN9CDVariantD1Ev
00000000002ec564	ldrsb	w8, [x19, #0x17]
00000000002ec568	tbz	w8, #0x1f, 0x2ec574
00000000002ec56c	ldr	x0, [x19]
00000000002ec570	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ec574	mov	x0, x19
00000000002ec578	ldp	x29, x30, [sp, #0x10]
00000000002ec57c	ldp	x20, x19, [sp], #0x20
00000000002ec580	ret
```

