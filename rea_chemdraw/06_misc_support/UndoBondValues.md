# 类反汇编规范：`UndoBondValues`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoBondValues::UndoBondValues(int, CDBond*)` | 57 | Complex |
| `UndoBondValues::UndoBondValues(int, CDBond*)` | 1 | Trivial/Inline |
| `UndoBondValues::Perform()` | 57 | Complex |
| `UndoBondValues::~UndoBondValues()` | 1 | Trivial/Inline |
| `UndoBondValues::~UndoBondValues()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoBondValues::UndoBondValues(int, CDBond*)`

- **符号原名**：`__ZN14UndoBondValuesC2EiP6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
00000000000186f8	sub	sp, sp, #0x40
00000000000186fc	stp	x22, x21, [sp, #0x10]
0000000000018700	stp	x20, x19, [sp, #0x20]
0000000000018704	stp	x29, x30, [sp, #0x30]
0000000000018708	add	x29, sp, #0x30
000000000001870c	mov	x20, x2
0000000000018710	mov	x2, x1
0000000000018714	mov	x19, x0
0000000000018718	ldr	x8, [x20, #0x70]
000000000001871c	ldr	x1, [x8, #0x8]
0000000000018720	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000018724	adrp	x8, 1636 ; 0x67c000
0000000000018728	add	x8, x8, #0x108
000000000001872c	mov	x21, x0
0000000000018730	str	x8, [x21], #0x28
0000000000018734	mov	x0, x21
0000000000018738	bl	__ZN7CDColorC1Ev
000000000001873c	ldr	x8, [x20, #0x70]
0000000000018740	stp	x20, x8, [x19, #0x18]
0000000000018744	ldr	x8, [x20]
0000000000018748	ldr	x9, [x8, #0x308]
000000000001874c	mov	x8, sp
0000000000018750	mov	x0, x20
0000000000018754	blr	x9
0000000000018758	ldr	q0, [sp]
000000000001875c	str	q0, [x21]
0000000000018760	ldrb	w8, [x20, #0x108]
0000000000018764	strb	w8, [x19, #0x38]
0000000000018768	ldr	w8, [x20, #0x10c]
000000000001876c	str	w8, [x19, #0x3c]
0000000000018770	ldr	x8, [x20, #0xf0]
0000000000018774	str	x8, [x19, #0x40]
0000000000018778	ldr	x8, [x20, #0xf8]
000000000001877c	str	x8, [x19, #0x48]
0000000000018780	ldr	d0, [x20, #0x100]
0000000000018784	str	d0, [x19, #0x50]
0000000000018788	ldr	w8, [x20, #0x120]
000000000001878c	str	w8, [x19, #0x58]
0000000000018790	mov	x0, x20
0000000000018794	bl	__ZNK6CDBond15GetConnectivityEv
0000000000018798	str	w0, [x19, #0x64]
000000000001879c	ldrb	w8, [x20, #0x128]
00000000000187a0	strb	w8, [x19, #0x68]
00000000000187a4	ldr	d0, [x20, #0x110]
00000000000187a8	stur	d0, [x19, #0x5c]
00000000000187ac	mov	x0, x19
00000000000187b0	ldp	x29, x30, [sp, #0x30]
00000000000187b4	ldp	x20, x19, [sp, #0x20]
00000000000187b8	ldp	x22, x21, [sp, #0x10]
00000000000187bc	add	sp, sp, #0x40
00000000000187c0	ret
00000000000187c4	b	0x187c8
00000000000187c8	mov	x20, x0
00000000000187cc	mov	x0, x19
00000000000187d0	bl	__ZN11UndoCommandD2Ev
00000000000187d4	mov	x0, x20
00000000000187d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoBondValues::Perform()`

- **符号原名**：`__ZN14UndoBondValues7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
00000000000187e0	stp	x20, x19, [sp, #-0x20]!
00000000000187e4	stp	x29, x30, [sp, #0x10]
00000000000187e8	add	x29, sp, #0x10
00000000000187ec	mov	x19, x0
00000000000187f0	ldr	x0, [x0, #0x18]
00000000000187f4	ldr	w1, [x19, #0x3c]
00000000000187f8	bl	__ZN6CDBond12SetBondOrderEj
00000000000187fc	ldr	x0, [x19, #0x18]
0000000000018800	ldrsb	w1, [x19, #0x38]
0000000000018804	bl	__ZN6CDBond11SetBondTypeEa
0000000000018808	ldr	x0, [x19, #0x18]
000000000001880c	ldr	x1, [x0, #0xf0]
0000000000018810	ldr	x2, [x19, #0x40]
0000000000018814	cmp	x1, x2
0000000000018818	b.eq	0x18828
000000000001881c	mov	x3, #0x0
0000000000018820	bl	__ZN6CDBond18TransferConnectionEP6CDAtomS1_PS_
0000000000018824	ldr	x0, [x19, #0x18]
0000000000018828	ldr	x1, [x0, #0xf8]
000000000001882c	ldr	x2, [x19, #0x48]
0000000000018830	cmp	x1, x2
0000000000018834	b.eq	0x18844
0000000000018838	mov	x3, #0x0
000000000001883c	bl	__ZN6CDBond18TransferConnectionEP6CDAtomS1_PS_
0000000000018840	ldr	x0, [x19, #0x18]
0000000000018844	ldr	d0, [x19, #0x50]
0000000000018848	str	d0, [x0, #0x100]
000000000001884c	ldr	w1, [x19, #0x58]
0000000000018850	bl	__ZN6CDBond12SetCIPStereoE11CIPBondType
0000000000018854	ldr	x0, [x19, #0x18]
0000000000018858	ldr	w1, [x19, #0x64]
000000000001885c	bl	__ZN6CDBond15SetConnectivityE15CDXConnectivity
0000000000018860	ldr	x0, [x19, #0x18]
0000000000018864	ldrb	w1, [x19, #0x68]
0000000000018868	bl	__ZN6CDBond11SetIsRoutedEb
000000000001886c	ldr	x8, [x19, #0x18]
0000000000018870	ldur	d0, [x19, #0x5c]
0000000000018874	str	d0, [x8, #0x110]
0000000000018878	ldr	x0, [x8, #0xf0]
000000000001887c	ldr	x8, [x0]
0000000000018880	ldr	x8, [x8, #0xb0]
0000000000018884	blr	x8
0000000000018888	ldr	x8, [x19, #0x18]
000000000001888c	ldr	x0, [x8, #0xf8]
0000000000018890	ldr	x8, [x0]
0000000000018894	ldr	x8, [x8, #0xb0]
0000000000018898	blr	x8
000000000001889c	ldr	x0, [x19, #0x18]
00000000000188a0	ldr	x8, [x0]
00000000000188a4	ldr	x8, [x8, #0x348]
00000000000188a8	blr	x8
00000000000188ac	ldr	x0, [x19, #0x18]
00000000000188b0	ldr	x8, [x0]
00000000000188b4	ldr	x1, [x8, #0xb0]
00000000000188b8	ldp	x29, x30, [sp, #0x10]
00000000000188bc	ldp	x20, x19, [sp], #0x20
00000000000188c0	br	x1
```

### `UndoBondValues::~UndoBondValues()`

- **符号原名**：`__ZN14UndoBondValuesD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000190cc	stp	x29, x30, [sp, #-0x10]!
00000000000190d0	mov	x29, sp
00000000000190d4	bl	__ZN11UndoCommandD2Ev
00000000000190d8	ldp	x29, x30, [sp], #0x10
00000000000190dc	b	0x5759a4 ; symbol stub for: __ZdlPv
```

