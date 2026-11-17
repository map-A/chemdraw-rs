# 类反汇编规范：`CDPropertyUnspecified`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDPropertyUnspecified::CDPropertyUnspecified()` | 40 | Complex |
| `CDPropertyUnspecified::~CDPropertyUnspecified()` | 1 | Trivial/Inline |
| `CDPropertyUnspecified::~CDPropertyUnspecified()` | 5 | Medium |
| `CDPropertyUnspecified::GetPropertyType() const` | 2 | Trivial/Inline |
| `CDPropertyUnspecified::IsAvailable() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDPropertyUnspecified::CDPropertyUnspecified()`

- **符号原名**：`__ZN21CDPropertyUnspecifiedC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000003ad278	sub	sp, sp, #0x40
00000000003ad27c	stp	x20, x19, [sp, #0x20]
00000000003ad280	stp	x29, x30, [sp, #0x30]
00000000003ad284	add	x29, sp, #0x30
00000000003ad288	mov	x19, x0
00000000003ad28c	bl	__ZN21ChemicalPropertyValueC2Ev
00000000003ad290	adrp	x8, 756 ; 0x6a1000
00000000003ad294	add	x8, x8, #0x828
00000000003ad298	add	x8, x8, #0x10
00000000003ad29c	str	x8, [x0]
00000000003ad2a0	mov	w1, #0xbb3
00000000003ad2a4	bl	__ZN21ChemicalPropertyValue13SetPropertyIDE10CDXDatumID
00000000003ad2a8	adrp	x1, 642 ; 0x62f000
00000000003ad2ac	add	x1, x1, #0xc35 ; literal pool for: "Unspecified Property: "
00000000003ad2b0	add	x0, sp, #0x8
00000000003ad2b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003ad2b8	add	x1, sp, #0x8
00000000003ad2bc	mov	x0, x19
00000000003ad2c0	bl	__ZN21ChemicalPropertyValue15SetPropertyNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003ad2c4	ldrsb	w8, [sp, #0x1f]
00000000003ad2c8	tbz	w8, #0x1f, 0x3ad2d4
00000000003ad2cc	ldr	x0, [sp, #0x8]
00000000003ad2d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ad2d4	mov	x0, x19
00000000003ad2d8	ldp	x29, x30, [sp, #0x30]
00000000003ad2dc	ldp	x20, x19, [sp, #0x20]
00000000003ad2e0	add	sp, sp, #0x40
00000000003ad2e4	ret
00000000003ad2e8	mov	x20, x0
00000000003ad2ec	ldrsb	w8, [sp, #0x1f]
00000000003ad2f0	tbz	w8, #0x1f, 0x3ad308
00000000003ad2f4	ldr	x0, [sp, #0x8]
00000000003ad2f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ad2fc	b	0x3ad308
00000000003ad300	b	0x3ad304
00000000003ad304	mov	x20, x0
00000000003ad308	mov	x0, x19
00000000003ad30c	bl	__ZN21ChemicalPropertyValueD2Ev
00000000003ad310	mov	x0, x20
00000000003ad314	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPropertyUnspecified::~CDPropertyUnspecified()`

- **符号原名**：`__ZN21CDPropertyUnspecifiedD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003ad31c	stp	x29, x30, [sp, #-0x10]!
00000000003ad320	mov	x29, sp
00000000003ad324	bl	__ZN21ChemicalPropertyValueD2Ev
00000000003ad328	ldp	x29, x30, [sp], #0x10
00000000003ad32c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

