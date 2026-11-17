# 类反汇编规范：`CDGroup`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGroup::CDGroup(Page*)` | 9 | Medium |
| `CDGroup::CDGroup(Page*)` | 9 | Medium |
| `CDGroup::~CDGroup()` | 1 | Trivial/Inline |
| `CDGroup::~CDGroup()` | 5 | Medium |
| `CDGroup::IsFragment() const` | 2 | Trivial/Inline |
| `CDGroup::IsGroup() const` | 2 | Trivial/Inline |
| `CDGroup::CanUngroup() const` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGroup::CDGroup(Page*)`

- **符号原名**：`__ZN7CDGroupC2EP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
0000000000059ac4	stp	x29, x30, [sp, #-0x10]!
0000000000059ac8	mov	x29, sp
0000000000059acc	bl	__ZN16CDGroupLikeThingC2EP4Page
0000000000059ad0	adrp	x8, 1573 ; 0x67e000
0000000000059ad4	add	x8, x8, #0x3f0
0000000000059ad8	add	x8, x8, #0x10
0000000000059adc	str	x8, [x0]
0000000000059ae0	ldp	x29, x30, [sp], #0x10
0000000000059ae4	ret
```

### `CDGroup::CDGroup(Page*)`

- **符号原名**：`__ZN7CDGroupC1EP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
0000000000059ae8	stp	x29, x30, [sp, #-0x10]!
0000000000059aec	mov	x29, sp
0000000000059af0	bl	__ZN16CDGroupLikeThingC2EP4Page
0000000000059af4	adrp	x8, 1573 ; 0x67e000
0000000000059af8	add	x8, x8, #0x3f0
0000000000059afc	add	x8, x8, #0x10
0000000000059b00	str	x8, [x0]
0000000000059b04	ldp	x29, x30, [sp], #0x10
0000000000059b08	ret
```

### `CDGroup::~CDGroup()`

- **符号原名**：`__ZN7CDGroupD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000059b10	stp	x29, x30, [sp, #-0x10]!
0000000000059b14	mov	x29, sp
0000000000059b18	bl	__ZN16CDGroupLikeThingD2Ev
0000000000059b1c	ldp	x29, x30, [sp], #0x10
0000000000059b20	b	0x5759a4 ; symbol stub for: __ZdlPv
```

