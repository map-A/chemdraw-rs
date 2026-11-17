# 类反汇编规范：`ccSaltSplitter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccSaltSplitter::ccSaltSplitter(ccIdentifyIncidentalFragments const*)` | 25 | Medium |
| `ccSaltSplitter::ccSaltSplitter(ccIdentifyIncidentalFragments const*)` | 1 | Trivial/Inline |
| `ccSaltSplitter::~ccSaltSplitter()` | 23 | Medium |
| `ccSaltSplitter::~ccSaltSplitter()` | 1 | Trivial/Inline |
| `ccSaltSplitter::~ccSaltSplitter()` | 5 | Medium |
| `ccSaltSplitter::SplitSalt(ccMolecule const&, ccMolecule&, ccMolecule&, unsigned int, ccIdentifyIncidentalFragments::FragmentClassification*)` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccSaltSplitter::ccSaltSplitter(ccIdentifyIncidentalFragments const*)`

- **符号原名**：`__ZN14ccSaltSplitterC2EPK29ccIdentifyIncidentalFragments`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000004d98f8	stp	x22, x21, [sp, #-0x30]!
00000000004d98fc	stp	x20, x19, [sp, #0x10]
00000000004d9900	stp	x29, x30, [sp, #0x20]
00000000004d9904	add	x29, sp, #0x20
00000000004d9908	mov	x21, x1
00000000004d990c	mov	x19, x0
00000000004d9910	adrp	x8, 1265 ; 0x9ca000
00000000004d9914	add	x8, x8, #0xc10
00000000004d9918	str	x8, [x0]
00000000004d991c	mov	w0, #0x30
00000000004d9920	bl	0x889298 ; symbol stub for: __Znwm
00000000004d9924	mov	x20, x0
00000000004d9928	mov	x1, x21
00000000004d992c	bl	__ZN19ccSaltSplitter_ImplC2EPK29ccIdentifyIncidentalFragments
00000000004d9930	str	x20, [x19, #0x8]
00000000004d9934	mov	x0, x19
00000000004d9938	ldp	x29, x30, [sp, #0x20]
00000000004d993c	ldp	x20, x19, [sp, #0x10]
00000000004d9940	ldp	x22, x21, [sp], #0x30
00000000004d9944	ret
00000000004d9948	mov	x19, x0
00000000004d994c	mov	x0, x20
00000000004d9950	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004d9954	mov	x0, x19
00000000004d9958	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSaltSplitter::~ccSaltSplitter()`

- **符号原名**：`__ZN14ccSaltSplitterD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000004d9960	stp	x20, x19, [sp, #-0x20]!
00000000004d9964	stp	x29, x30, [sp, #0x10]
00000000004d9968	add	x29, sp, #0x10
00000000004d996c	mov	x19, x0
00000000004d9970	adrp	x8, 1265 ; 0x9ca000
00000000004d9974	add	x8, x8, #0xc10
00000000004d9978	str	x8, [x0]
00000000004d997c	ldr	x20, [x0, #0x8]
00000000004d9980	cbz	x20, 0x4d99a8
00000000004d9984	ldrb	w8, [x20, #0x28]
00000000004d9988	cbz	w8, 0x4d99a0
00000000004d998c	ldr	x0, [x20, #0x20]
00000000004d9990	cbz	x0, 0x4d99a0
00000000004d9994	ldr	x8, [x0]
00000000004d9998	ldr	x8, [x8, #0x8]
00000000004d999c	blr	x8
00000000004d99a0	mov	x0, x20
00000000004d99a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004d99a8	str	xzr, [x19, #0x8]
00000000004d99ac	mov	x0, x19
00000000004d99b0	ldp	x29, x30, [sp, #0x10]
00000000004d99b4	ldp	x20, x19, [sp], #0x20
00000000004d99b8	ret
```

### `ccSaltSplitter::~ccSaltSplitter()`

- **符号原名**：`__ZN14ccSaltSplitterD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000004d99c0	stp	x29, x30, [sp, #-0x10]!
00000000004d99c4	mov	x29, sp
00000000004d99c8	bl	__ZN14ccSaltSplitterD2Ev
00000000004d99cc	ldp	x29, x30, [sp], #0x10
00000000004d99d0	b	0x889280 ; symbol stub for: __ZdlPv
```

