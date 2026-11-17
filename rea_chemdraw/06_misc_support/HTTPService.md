# 类反汇编规范：`HTTPService`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HTTPService::Response::~Response()` | 19 | Medium |
| `HTTPService::Request::~Request()` | 23 | Medium |
| `HTTPService::Request::Request(HTTPService::Request const&)` | 67 | Complex |
| `HTTPService::Request::Request()` | 26 | Medium |
| `HTTPService::Request::Request()` | 1 | Trivial/Inline |
| `HTTPService::Request::Request(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 35 | Complex |
| `HTTPService::Request::Request(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `HTTPService::Is2xxStatusCode(int)` | 4 | Trivial/Inline |
| `HTTPService::Is3xxStatusCode(int)` | 4 | Trivial/Inline |
| `HTTPService::Is4xxStatusCode(int)` | 4 | Trivial/Inline |
| `HTTPService::Request::~Request()` | 23 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HTTPService::Request::Request(HTTPService::Request const&)`

- **符号原名**：`__ZN11HTTPService7RequestC2ERKS0_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
00000000002e4cbc	stp	x22, x21, [sp, #-0x30]!
00000000002e4cc0	stp	x20, x19, [sp, #0x10]
00000000002e4cc4	stp	x29, x30, [sp, #0x20]
00000000002e4cc8	add	x29, sp, #0x20
00000000002e4ccc	mov	x21, x1
00000000002e4cd0	mov	x19, x0
00000000002e4cd4	ldrsb	w8, [x1, #0x17]
00000000002e4cd8	tbnz	w8, #0x1f, 0x2e4cf0
00000000002e4cdc	ldr	q0, [x21]
00000000002e4ce0	ldr	x8, [x21, #0x10]
00000000002e4ce4	str	x8, [x19, #0x10]
00000000002e4ce8	str	q0, [x19]
00000000002e4cec	b	0x2e4cfc
00000000002e4cf0	ldp	x1, x2, [x21]
00000000002e4cf4	mov	x0, x19
00000000002e4cf8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002e4cfc	add	x20, x19, #0x18
00000000002e4d00	ldrsb	w8, [x21, #0x2f]
00000000002e4d04	tbnz	w8, #0x1f, 0x2e4d20
00000000002e4d08	add	x8, x21, #0x18
00000000002e4d0c	ldr	q0, [x8]
00000000002e4d10	ldr	x8, [x8, #0x10]
00000000002e4d14	str	x8, [x20, #0x10]
00000000002e4d18	str	q0, [x20]
00000000002e4d1c	b	0x2e4d2c
00000000002e4d20	ldp	x1, x2, [x21, #0x18]
00000000002e4d24	mov	x0, x20
00000000002e4d28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002e4d2c	add	x22, x19, #0x30
00000000002e4d30	ldrsb	w8, [x21, #0x47]
00000000002e4d34	tbnz	w8, #0x1f, 0x2e4d50
00000000002e4d38	add	x8, x21, #0x30
00000000002e4d3c	ldr	q0, [x8]
00000000002e4d40	ldr	x8, [x8, #0x10]
00000000002e4d44	str	x8, [x22, #0x10]
00000000002e4d48	str	q0, [x22]
00000000002e4d4c	b	0x2e4d5c
00000000002e4d50	ldp	x1, x2, [x21, #0x30]
00000000002e4d54	mov	x0, x22
00000000002e4d58	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002e4d5c	add	x0, x19, #0x48
00000000002e4d60	add	x1, x21, #0x48
00000000002e4d64	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_25CaseInsensitiveComparatorNS4_INS_4pairIKS6_S6_EEEEEC2B8ue170006ERKSC_
00000000002e4d68	mov	x0, x19
00000000002e4d6c	ldp	x29, x30, [sp, #0x20]
00000000002e4d70	ldp	x20, x19, [sp, #0x10]
00000000002e4d74	ldp	x22, x21, [sp], #0x30
00000000002e4d78	ret
00000000002e4d7c	mov	x21, x0
00000000002e4d80	b	0x2e4da0
00000000002e4d84	mov	x21, x0
00000000002e4d88	b	0x2e4db0
00000000002e4d8c	mov	x21, x0
00000000002e4d90	ldrsb	w8, [x19, #0x47]
00000000002e4d94	tbz	w8, #0x1f, 0x2e4da0
00000000002e4d98	ldr	x0, [x22]
00000000002e4d9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e4da0	ldrsb	w8, [x19, #0x2f]
00000000002e4da4	tbz	w8, #0x1f, 0x2e4db0
00000000002e4da8	ldr	x0, [x20]
00000000002e4dac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e4db0	ldrsb	w8, [x19, #0x17]
00000000002e4db4	tbz	w8, #0x1f, 0x2e4dc0
00000000002e4db8	ldr	x0, [x19]
00000000002e4dbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002e4dc0	mov	x0, x21
00000000002e4dc4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HTTPService::Request::Request(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11HTTPService7RequestC2ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
0000000000051f04	stp	x20, x19, [sp, #-0x20]!
0000000000051f08	stp	x29, x30, [sp, #0x10]
0000000000051f0c	add	x29, sp, #0x10
0000000000051f10	mov	x19, x0
0000000000051f14	ldrsb	w8, [x1, #0x17]
0000000000051f18	tbnz	w8, #0x1f, 0x51f30
0000000000051f1c	ldr	q0, [x1]
0000000000051f20	ldr	x8, [x1, #0x10]
0000000000051f24	str	x8, [x19, #0x10]
0000000000051f28	str	q0, [x19]
0000000000051f2c	b	0x51f40
0000000000051f30	ldp	x8, x2, [x1]
0000000000051f34	mov	x0, x19
0000000000051f38	mov	x1, x8
0000000000051f3c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000051f40	add	x0, x19, #0x18
0000000000051f44	adrp	x1, 2245 ; 0x916000
0000000000051f48	add	x1, x1, #0x251 ; literal pool for: "GET"
0000000000051f4c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000051f50	stp	xzr, xzr, [x19, #0x30]
0000000000051f54	str	xzr, [x19, #0x58]
0000000000051f58	mov	x8, x19
0000000000051f5c	str	xzr, [x8, #0x50]!
0000000000051f60	stp	xzr, x8, [x19, #0x40]
0000000000051f64	mov	x0, x19
0000000000051f68	ldp	x29, x30, [sp, #0x10]
0000000000051f6c	ldp	x20, x19, [sp], #0x20
0000000000051f70	ret
0000000000051f74	mov	x20, x0
0000000000051f78	ldrsb	w8, [x19, #0x17]
0000000000051f7c	tbz	w8, #0x1f, 0x51f88
0000000000051f80	ldr	x0, [x19]
0000000000051f84	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000051f88	mov	x0, x20
0000000000051f8c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `HTTPService::Request::Request()`

- **符号原名**：`__ZN11HTTPService7RequestC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
0000000000051e98	stp	x20, x19, [sp, #-0x20]!
0000000000051e9c	stp	x29, x30, [sp, #0x10]
0000000000051ea0	add	x29, sp, #0x10
0000000000051ea4	mov	x19, x0
0000000000051ea8	stp	xzr, xzr, [x0]
0000000000051eac	str	xzr, [x0, #0x10]
0000000000051eb0	add	x0, x0, #0x18
0000000000051eb4	adrp	x1, 2245 ; 0x916000
0000000000051eb8	add	x1, x1, #0x251 ; literal pool for: "GET"
0000000000051ebc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000051ec0	stp	xzr, xzr, [x19, #0x30]
0000000000051ec4	str	xzr, [x19, #0x58]
0000000000051ec8	mov	x8, x19
0000000000051ecc	str	xzr, [x8, #0x50]!
0000000000051ed0	stp	xzr, x8, [x19, #0x40]
0000000000051ed4	mov	x0, x19
0000000000051ed8	ldp	x29, x30, [sp, #0x10]
0000000000051edc	ldp	x20, x19, [sp], #0x20
0000000000051ee0	ret
0000000000051ee4	mov	x20, x0
0000000000051ee8	ldrsb	w8, [x19, #0x17]
0000000000051eec	tbz	w8, #0x1f, 0x51ef8
0000000000051ef0	ldr	x0, [x19]
0000000000051ef4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000051ef8	mov	x0, x20
0000000000051efc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `HTTPService::Request::~Request()`

- **符号原名**：`__ZN11HTTPService7RequestD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
0000000000009e38	stp	x20, x19, [sp, #-0x20]!
0000000000009e3c	stp	x29, x30, [sp, #0x10]
0000000000009e40	add	x29, sp, #0x10
0000000000009e44	mov	x19, x0
0000000000009e48	add	x0, x0, #0x48
0000000000009e4c	ldr	x1, [x19, #0x50]
0000000000009e50	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000009e54	ldrsb	w8, [x19, #0x47]
0000000000009e58	tbz	w8, #0x1f, 0x9e64
0000000000009e5c	ldr	x0, [x19, #0x30]
0000000000009e60	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009e64	ldrsb	w8, [x19, #0x2f]
0000000000009e68	tbz	w8, #0x1f, 0x9e74
0000000000009e6c	ldr	x0, [x19, #0x18]
0000000000009e70	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009e74	ldrsb	w8, [x19, #0x17]
0000000000009e78	tbz	w8, #0x1f, 0x9e84
0000000000009e7c	ldr	x0, [x19]
0000000000009e80	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009e84	mov	x0, x19
0000000000009e88	ldp	x29, x30, [sp, #0x10]
0000000000009e8c	ldp	x20, x19, [sp], #0x20
0000000000009e90	ret
```

### `HTTPService::Request::~Request()`

- **符号原名**：`__ZN11HTTPService7RequestD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
0000000000080340	stp	x20, x19, [sp, #-0x20]!
0000000000080344	stp	x29, x30, [sp, #0x10]
0000000000080348	add	x29, sp, #0x10
000000000008034c	mov	x19, x0
0000000000080350	add	x0, x0, #0x48
0000000000080354	ldr	x1, [x19, #0x50]
0000000000080358	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000008035c	ldrsb	w8, [x19, #0x47]
0000000000080360	tbz	w8, #0x1f, 0x8036c
0000000000080364	ldr	x0, [x19, #0x30]
0000000000080368	bl	0x889280 ; symbol stub for: __ZdlPv
000000000008036c	ldrsb	w8, [x19, #0x2f]
0000000000080370	tbz	w8, #0x1f, 0x8037c
0000000000080374	ldr	x0, [x19, #0x18]
0000000000080378	bl	0x889280 ; symbol stub for: __ZdlPv
000000000008037c	ldrsb	w8, [x19, #0x17]
0000000000080380	tbz	w8, #0x1f, 0x8038c
0000000000080384	ldr	x0, [x19]
0000000000080388	bl	0x889280 ; symbol stub for: __ZdlPv
000000000008038c	mov	x0, x19
0000000000080390	ldp	x29, x30, [sp, #0x10]
0000000000080394	ldp	x20, x19, [sp], #0x20
0000000000080398	ret
```

### `HTTPService::Response::~Response()`

- **符号原名**：`__ZN11HTTPService8ResponseD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
0000000000009dec	stp	x20, x19, [sp, #-0x20]!
0000000000009df0	stp	x29, x30, [sp, #0x10]
0000000000009df4	add	x29, sp, #0x10
0000000000009df8	mov	x19, x0
0000000000009dfc	ldrsb	w8, [x0, #0x4f]
0000000000009e00	tbz	w8, #0x1f, 0x9e0c
0000000000009e04	ldr	x0, [x19, #0x38]
0000000000009e08	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009e0c	ldrsb	w8, [x19, #0x37]
0000000000009e10	tbz	w8, #0x1f, 0x9e1c
0000000000009e14	ldr	x0, [x19, #0x20]
0000000000009e18	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000009e1c	add	x0, x19, #0x8
0000000000009e20	ldr	x1, [x19, #0x10]
0000000000009e24	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000009e28	mov	x0, x19
0000000000009e2c	ldp	x29, x30, [sp, #0x10]
0000000000009e30	ldp	x20, x19, [sp], #0x20
0000000000009e34	ret
```

