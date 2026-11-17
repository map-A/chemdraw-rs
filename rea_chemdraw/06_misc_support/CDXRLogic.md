# 类反汇编规范：`CDXRLogic`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXRLogic::CDXRLogic(int)` | 33 | Complex |
| `CDXRLogic::CDXRLogic(int)` | 1 | Trivial/Inline |
| `CDXRLogic::CDXRLogic(CDXRLogic const&)` | 8 | Medium |
| `CDXRLogic::CDXRLogic(CDXRLogic const&)` | 8 | Medium |
| `CDXRLogic::Clone() const` | 21 | Medium |
| `CDXRLogic::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXRLogic::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 1 | Trivial/Inline |
| `CDXRLogic::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `CDXRLogic::WriteAttributesTo(CDXDataSink&) const` | 1 | Trivial/Inline |
| `CDXRLogic::XMLWriteAttributes(XMLDataSink&) const` | 1 | Trivial/Inline |
| `CDXRLogic::~CDXRLogic()` | 1 | Trivial/Inline |
| `CDXRLogic::~CDXRLogic()` | 5 | Medium |
| `CDXRLogic::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXRLogic::CDXRLogic(int)`

- **符号原名**：`__ZN9CDXRLogicC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
000000000075b88c	sub	sp, sp, #0x40
000000000075b890	stp	x20, x19, [sp, #0x20]
000000000075b894	stp	x29, x30, [sp, #0x30]
000000000075b898	add	x29, sp, #0x30
000000000075b89c	mov	x20, x1
000000000075b8a0	mov	x19, x0
000000000075b8a4	adrp	x1, 442 ; 0x915000
000000000075b8a8	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000075b8ac	add	x0, sp, #0x8
000000000075b8b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000075b8b4	add	x2, sp, #0x8
000000000075b8b8	mov	x0, x19
000000000075b8bc	mov	x1, x20
000000000075b8c0	bl	__ZN7CDXTextC2EiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000075b8c4	ldrsb	w8, [sp, #0x1f]
000000000075b8c8	tbz	w8, #0x1f, 0x75b8d4
000000000075b8cc	ldr	x0, [sp, #0x8]
000000000075b8d0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075b8d4	adrp	x8, 636 ; 0x9d7000
000000000075b8d8	add	x8, x8, #0xe20
000000000075b8dc	str	x8, [x19]
000000000075b8e0	mov	x0, x19
000000000075b8e4	ldp	x29, x30, [sp, #0x30]
000000000075b8e8	ldp	x20, x19, [sp, #0x20]
000000000075b8ec	add	sp, sp, #0x40
000000000075b8f0	ret
000000000075b8f4	mov	x19, x0
000000000075b8f8	ldrsb	w8, [sp, #0x1f]
000000000075b8fc	tbz	w8, #0x1f, 0x75b908
000000000075b900	ldr	x0, [sp, #0x8]
000000000075b904	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075b908	mov	x0, x19
000000000075b90c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXRLogic::Clone() const`

- **符号原名**：`__ZNK9CDXRLogic5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000075b954	stp	x20, x19, [sp, #-0x20]!
000000000075b958	stp	x29, x30, [sp, #0x10]
000000000075b95c	add	x29, sp, #0x10
000000000075b960	mov	x20, x0
000000000075b964	mov	w0, #0x1b8
000000000075b968	bl	0x889298 ; symbol stub for: __Znwm
000000000075b96c	mov	x19, x0
000000000075b970	mov	x1, x20
000000000075b974	bl	__ZN7CDXTextC2ERKS_
000000000075b978	adrp	x8, 636 ; 0x9d7000
000000000075b97c	add	x8, x8, #0xe20
000000000075b980	str	x8, [x19]
000000000075b984	mov	x0, x19
000000000075b988	ldp	x29, x30, [sp, #0x10]
000000000075b98c	ldp	x20, x19, [sp], #0x20
000000000075b990	ret
000000000075b994	mov	x20, x0
000000000075b998	mov	x0, x19
000000000075b99c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075b9a0	mov	x0, x20
000000000075b9a4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXRLogic::CDXRLogic(CDXRLogic const&)`

- **符号原名**：`__ZN9CDXRLogicC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
000000000075b914	stp	x29, x30, [sp, #-0x10]!
000000000075b918	mov	x29, sp
000000000075b91c	bl	__ZN7CDXTextC2ERKS_
000000000075b920	adrp	x8, 636 ; 0x9d7000
000000000075b924	add	x8, x8, #0xe20
000000000075b928	str	x8, [x0]
000000000075b92c	ldp	x29, x30, [sp], #0x10
000000000075b930	ret
```

### `CDXRLogic::CDXRLogic(CDXRLogic const&)`

- **符号原名**：`__ZN9CDXRLogicC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
000000000075b934	stp	x29, x30, [sp, #-0x10]!
000000000075b938	mov	x29, sp
000000000075b93c	bl	__ZN7CDXTextC2ERKS_
000000000075b940	adrp	x8, 636 ; 0x9d7000
000000000075b944	add	x8, x8, #0xe20
000000000075b948	str	x8, [x0]
000000000075b94c	ldp	x29, x30, [sp], #0x10
000000000075b950	ret
```

### `CDXRLogic::~CDXRLogic()`

- **符号原名**：`__ZN9CDXRLogicD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000075be1c	stp	x29, x30, [sp, #-0x10]!
000000000075be20	mov	x29, sp
000000000075be24	bl	__ZN7CDXTextD2Ev
000000000075be28	ldp	x29, x30, [sp], #0x10
000000000075be2c	b	0x889280 ; symbol stub for: __ZdlPv
```

