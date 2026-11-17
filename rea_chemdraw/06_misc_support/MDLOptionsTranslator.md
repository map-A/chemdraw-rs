# 类反汇编规范：`MDLOptionsTranslator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLOptionsTranslator::TranslateWriteStereoMode() const` | 8 | Medium |
| `MDLOptionsTranslator::TranslateReadStereoMode() const` | 8 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLOptionsTranslator::TranslateWriteStereoMode() const`

- **符号原名**：`__ZNK20MDLOptionsTranslator24TranslateWriteStereoModeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000002a1df8	stp	x29, x30, [sp, #-0x10]!
00000000002a1dfc	mov	x29, sp
00000000002a1e00	bl	__ZNK10MDLOptions19GetIgnoreChiralFlagEv
00000000002a1e04	cmp	w0, #0x0
00000000002a1e08	mov	w8, #0x3
00000000002a1e0c	csinc	w0, w8, wzr, ne
00000000002a1e10	ldp	x29, x30, [sp], #0x10
00000000002a1e14	ret
```

### `MDLOptionsTranslator::TranslateReadStereoMode() const`

- **符号原名**：`__ZNK20MDLOptionsTranslator23TranslateReadStereoModeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000002a1e18	stp	x29, x30, [sp, #-0x10]!
00000000002a1e1c	mov	x29, sp
00000000002a1e20	bl	__ZNK10MDLOptions19GetIgnoreChiralFlagEv
00000000002a1e24	cmp	w0, #0x0
00000000002a1e28	mov	w8, #0x4
00000000002a1e2c	csinc	w0, w8, wzr, ne
00000000002a1e30	ldp	x29, x30, [sp], #0x10
00000000002a1e34	ret
```

