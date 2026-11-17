# 类反汇编规范：`FlexeraLicenseSystem`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FlexeraLicenseSystem::SetProduct(LicenseSystem::Product)` | 11 | Medium |
| `FlexeraLicenseSystem::GetProduct() const` | 2 | Trivial/Inline |
| `FlexeraLicenseSystem::GetID() const` | 4 | Trivial/Inline |
| `FlexeraLicenseSystem::GetProductNameFromActivation() const` | 13 | Medium |
| `FlexeraLicenseSystem::SKUtoProduct(SKUActivated)` | 4 | Trivial/Inline |
| `FlexeraLicenseSystem::~FlexeraLicenseSystem()` | 1 | Trivial/Inline |
| `FlexeraLicenseSystem::~FlexeraLicenseSystem()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FlexeraLicenseSystem::GetProductNameFromActivation() const`

- **符号原名**：`__ZNK20FlexeraLicenseSystem28GetProductNameFromActivationEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000003ac8dc	mov	x9, x0
00000000003ac8e0	mov	x0, x8
00000000003ac8e4	ldr	w8, [x9, #0x8]
00000000003ac8e8	sub	w8, w8, #0x1
00000000003ac8ec	cmp	w8, #0x2
00000000003ac8f0	b.hi	0x3ac904
00000000003ac8f4	adrp	x9, 757 ; 0x6a1000
00000000003ac8f8	add	x9, x9, #0x7d8
00000000003ac8fc	ldr	x1, [x9, w8, sxtw #3]
00000000003ac900	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003ac904	adrp	x1, 643 ; 0x62f000
00000000003ac908	add	x1, x1, #0xba0 ; literal pool for: "Not Licensed"
00000000003ac90c	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `FlexeraLicenseSystem::SetProduct(LicenseSystem::Product)`

- **符号原名**：`__ZN20FlexeraLicenseSystem10SetProductEN13LicenseSystem7ProductE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000003ac898	stp	x29, x30, [sp, #-0x10]!
00000000003ac89c	mov	x29, sp
00000000003ac8a0	ldr	w8, [x0, #0x8]
00000000003ac8a4	cmp	w8, w1
00000000003ac8a8	b.ne	0x3ac8b4
00000000003ac8ac	ldp	x29, x30, [sp], #0x10
00000000003ac8b0	ret
00000000003ac8b4	str	w1, [x0, #0x8]
00000000003ac8b8	bl	__ZN17LocatableServiceTI16LicensingServiceE10GetServiceEv
00000000003ac8bc	ldp	x29, x30, [sp], #0x10
00000000003ac8c0	b	0x574ca8 ; symbol stub for: __ZNK16LicensingService30DispatchLicensingChangedSignalEv
```

