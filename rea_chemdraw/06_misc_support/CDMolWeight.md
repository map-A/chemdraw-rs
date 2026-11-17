# 类反汇编规范：`CDMolWeight`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDMolWeight::CDMolWeight()` | 40 | Complex |
| `CDMolWeight::CDMolWeight()` | 1 | Trivial/Inline |
| `CDMolWeight::GetPropertyType() const` | 2 | Trivial/Inline |
| `CDMolWeight::UpdateSelf()` | 62 | Complex |
| `CDMolWeight::~CDMolWeight()` | 1 | Trivial/Inline |
| `CDMolWeight::~CDMolWeight()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDMolWeight::UpdateSelf()`

- **符号原名**：`__ZN11CDMolWeight10UpdateSelfEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
00000000002b191c	sub	sp, sp, #0xa0
00000000002b1920	stp	x20, x19, [sp, #0x80]
00000000002b1924	stp	x29, x30, [sp, #0x90]
00000000002b1928	add	x29, sp, #0x90
00000000002b192c	mov	x19, x0
00000000002b1930	stp	xzr, xzr, [x29, #-0x30]
00000000002b1934	stur	xzr, [x29, #-0x20]
00000000002b1938	ldr	x0, [x0, #0x70]
00000000002b193c	bl	__ZNK16MoleculeAnalyzer10FoundQueryEv
00000000002b1940	tbnz	w0, #0x0, 0x2b1980
00000000002b1944	adrp	x0, 887 ; 0x628000
00000000002b1948	add	x0, x0, #0xd44 ; literal pool for: "analyzeDecimals"
00000000002b194c	bl	__Z14GetPrefIntegerPKc
00000000002b1950	mov	x20, x0
00000000002b1954	ldr	x0, [x19, #0x70]
00000000002b1958	bl	0x575068 ; symbol stub for: __ZNK2cs19csFormulaProperties12GetMolWeightEv
00000000002b195c	ldr	d0, [x0]
00000000002b1960	sxtb	w0, w20
00000000002b1964	add	x8, sp, #0x30
00000000002b1968	mov	w1, #0x1
00000000002b196c	bl	__Z19FormatFloatingPointadb
00000000002b1970	ldr	q0, [sp, #0x30]
00000000002b1974	stur	q0, [x29, #-0x30]
00000000002b1978	ldr	x8, [sp, #0x40]
00000000002b197c	stur	x8, [x29, #-0x20]
00000000002b1980	add	x8, sp, #0x8
00000000002b1984	mov	x0, x19
00000000002b1988	bl	__ZNK21ChemicalPropertyValue22GetDefaultCaptionStyleEv
00000000002b198c	add	x0, sp, #0x30
00000000002b1990	sub	x1, x29, #0x30
00000000002b1994	add	x2, sp, #0x8
00000000002b1998	bl	__ZN17StyledCaptionTextC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement
00000000002b199c	add	x1, sp, #0x30
00000000002b19a0	mov	x0, x19
00000000002b19a4	bl	__ZN21ChemicalPropertyValue16SetPropertyValueERK17StyledCaptionText
00000000002b19a8	ldr	x0, [sp, #0x48]
00000000002b19ac	cbz	x0, 0x2b19b8
00000000002b19b0	str	x0, [sp, #0x50]
00000000002b19b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b19b8	ldrsb	w8, [sp, #0x47]
00000000002b19bc	tbz	w8, #0x1f, 0x2b19c8
00000000002b19c0	ldr	x0, [sp, #0x30]
00000000002b19c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b19c8	ldursb	w8, [x29, #-0x19]
00000000002b19cc	tbz	w8, #0x1f, 0x2b19d8
00000000002b19d0	ldur	x0, [x29, #-0x30]
00000000002b19d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b19d8	ldp	x29, x30, [sp, #0x90]
00000000002b19dc	ldp	x20, x19, [sp, #0x80]
00000000002b19e0	add	sp, sp, #0xa0
00000000002b19e4	ret
00000000002b19e8	mov	x19, x0
00000000002b19ec	add	x0, sp, #0x30
00000000002b19f0	bl	__ZN17StyledCaptionTextD1Ev
00000000002b19f4	b	0x2b19fc
00000000002b19f8	mov	x19, x0
00000000002b19fc	ldursb	w8, [x29, #-0x19]
00000000002b1a00	tbz	w8, #0x1f, 0x2b1a0c
00000000002b1a04	ldur	x0, [x29, #-0x30]
00000000002b1a08	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b1a0c	mov	x0, x19
00000000002b1a10	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDMolWeight::CDMolWeight()`

- **符号原名**：`__ZN11CDMolWeightC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000002b1870	sub	sp, sp, #0x40
00000000002b1874	stp	x20, x19, [sp, #0x20]
00000000002b1878	stp	x29, x30, [sp, #0x30]
00000000002b187c	add	x29, sp, #0x30
00000000002b1880	mov	x19, x0
00000000002b1884	bl	__ZN21ChemicalPropertyValueC2Ev
00000000002b1888	adrp	x8, 1000 ; 0x699000
00000000002b188c	add	x8, x8, #0x360
00000000002b1890	str	x8, [x0]
00000000002b1894	adrp	x1, 887 ; 0x628000
00000000002b1898	add	x1, x1, #0xd31 ; literal pool for: "Molecular weight: "
00000000002b189c	add	x0, sp, #0x8
00000000002b18a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002b18a4	add	x1, sp, #0x8
00000000002b18a8	mov	x0, x19
00000000002b18ac	bl	__ZN21ChemicalPropertyValue15SetPropertyNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002b18b0	ldrsb	w8, [sp, #0x1f]
00000000002b18b4	tbz	w8, #0x1f, 0x2b18c0
00000000002b18b8	ldr	x0, [sp, #0x8]
00000000002b18bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b18c0	mov	x0, x19
00000000002b18c4	mov	w1, #0xbb7
00000000002b18c8	bl	__ZN21ChemicalPropertyValue13SetPropertyIDE10CDXDatumID
00000000002b18cc	mov	x0, x19
00000000002b18d0	ldp	x29, x30, [sp, #0x30]
00000000002b18d4	ldp	x20, x19, [sp, #0x20]
00000000002b18d8	add	sp, sp, #0x40
00000000002b18dc	ret
00000000002b18e0	b	0x2b18fc
00000000002b18e4	mov	x20, x0
00000000002b18e8	ldrsb	w8, [sp, #0x1f]
00000000002b18ec	tbz	w8, #0x1f, 0x2b1900
00000000002b18f0	ldr	x0, [sp, #0x8]
00000000002b18f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b18f8	b	0x2b1900
00000000002b18fc	mov	x20, x0
00000000002b1900	mov	x0, x19
00000000002b1904	bl	__ZN21ChemicalPropertyValueD2Ev
00000000002b1908	mov	x0, x20
00000000002b190c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDMolWeight::~CDMolWeight()`

- **符号原名**：`__ZN11CDMolWeightD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002b1a18	stp	x29, x30, [sp, #-0x10]!
00000000002b1a1c	mov	x29, sp
00000000002b1a20	bl	__ZN21ChemicalPropertyValueD2Ev
00000000002b1a24	ldp	x29, x30, [sp], #0x10
00000000002b1a28	b	0x5759a4 ; symbol stub for: __ZdlPv
```

