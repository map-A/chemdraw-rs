# 类反汇编规范：`BioShape1SubstrateEnzymeParamProvider`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BioShape1SubstrateEnzymeParamProvider::~BioShape1SubstrateEnzymeParamProvider()` | 1 | Trivial/Inline |
| `BioShape1SubstrateEnzymeParamProvider::~BioShape1SubstrateEnzymeParamProvider()` | 1 | Trivial/Inline |
| `BioShape1SubstrateEnzymeParamProvider::GetValue(std::__1::vector<CDPParam, std::__1::allocator<CDPParam>> const&, int)` | 10 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BioShape1SubstrateEnzymeParamProvider::GetValue(std::__1::vector<CDPParam, std::__1::allocator<CDPParam>> const&, int)`

- **符号原名**：`__ZN37BioShape1SubstrateEnzymeParamProvider8GetValueERKNSt3__16vectorI8CDPParamNS0_9allocatorIS2_EEEEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000001d677c	ldr	x8, [x1]
00000000001d6780	ldr	d0, [x8, #0x8]
00000000001d6784	ldr	d1, [x8, #0x28]
00000000001d6788	fcmp	d0, d1
00000000001d678c	fcsel	d2, d1, d0, mi
00000000001d6790	fcmp	d1, d0
00000000001d6794	fcsel	d0, d1, d0, mi
00000000001d6798	cmp	w2, #0x1
00000000001d679c	fcsel	d0, d2, d0, eq
00000000001d67a0	ret
```

