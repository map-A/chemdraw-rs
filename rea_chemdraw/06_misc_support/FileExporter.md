# 类反汇编规范：`FileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FileExporter::ExportOptions::ExportOptions()` | 32 | Medium |
| `FileExporter::ExportOptions::ExportOptions()` | 1 | Trivial/Inline |
| `FileExporter::IsChiral(CdSelection const&)` | 19 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FileExporter::ExportOptions::ExportOptions()`

- **符号原名**：`__ZN12FileExporter13ExportOptionsC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
000000000043eb90	stp	x20, x19, [sp, #-0x20]!
000000000043eb94	stp	x29, x30, [sp, #0x10]
000000000043eb98	add	x29, sp, #0x10
000000000043eb9c	mov	x19, x0
000000000043eba0	movi.2d	v0, #0000000000000000
000000000043eba4	stur	q0, [x0, #0x1a]
000000000043eba8	stp	q0, q0, [x0]
000000000043ebac	stur	xzr, [x0, #0x2c]
000000000043ebb0	strb	wzr, [x0, #0x34]
000000000043ebb4	adrp	x0, 478 ; 0x61c000
000000000043ebb8	add	x0, x0, #0x1b5 ; literal pool for: "IgnoreMDLChiralFlag"
000000000043ebbc	bl	__Z11GetPrefBoolPKc
000000000043ebc0	tbz	w0, #0x0, 0x43ebcc
000000000043ebc4	mov	w8, #0x3
000000000043ebc8	b	0x43ebe0
000000000043ebcc	adrp	x0, 478 ; 0x61c000
000000000043ebd0	add	x0, x0, #0x1c9 ; literal pool for: "suppressSettingDefAbsESCForMDLFormatFiles"
000000000043ebd4	bl	__Z11GetPrefBoolPKc
000000000043ebd8	cbz	w0, 0x43ebe4
000000000043ebdc	mov	w8, #0x1
000000000043ebe0	str	w8, [x19, #0x30]
000000000043ebe4	mov	x0, x19
000000000043ebe8	ldp	x29, x30, [sp, #0x10]
000000000043ebec	ldp	x20, x19, [sp], #0x20
000000000043ebf0	ret
000000000043ebf4	mov	x20, x0
000000000043ebf8	ldrsb	w8, [x19, #0x17]
000000000043ebfc	tbz	w8, #0x1f, 0x43ec08
000000000043ec00	ldr	x0, [x19]
000000000043ec04	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043ec08	mov	x0, x20
000000000043ec0c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileExporter::IsChiral(CdSelection const&)`

- **符号原名**：`__ZN12FileExporter8IsChiralERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
000000000043ec14	stp	x20, x19, [sp, #-0x20]!
000000000043ec18	stp	x29, x30, [sp, #0x10]
000000000043ec1c	add	x29, sp, #0x10
000000000043ec20	mov	x19, x0
000000000043ec24	bl	__ZNK11CdSelection11GetAnalyzerEv
000000000043ec28	bl	0x575074 ; symbol stub for: __ZNK2cs19csFormulaProperties16GetNumHeavyAtomsEv
000000000043ec2c	adrp	x8, 343 ; 0x595000
000000000043ec30	ldr	d1, [x8, #0xf30]
000000000043ec34	fcmp	d0, d1
000000000043ec38	b.ls	0x43ec4c
000000000043ec3c	mov	w0, #0x0
000000000043ec40	ldp	x29, x30, [sp, #0x10]
000000000043ec44	ldp	x20, x19, [sp], #0x20
000000000043ec48	ret
000000000043ec4c	mov	x0, x19
000000000043ec50	bl	__ZNK11CdSelection20GetCDXDocumentObjectEv
000000000043ec54	ldp	x29, x30, [sp, #0x10]
000000000043ec58	ldp	x20, x19, [sp], #0x20
000000000043ec5c	b	0x574384 ; symbol stub for: __ZN2cs30AttemptToCheckIsChiralCompoundEPK11CDXDocument
```

