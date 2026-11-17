# 类反汇编规范：`CDXStyle`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXStyle::CDXStyle(CDXDataSource&)` | 16 | Medium |
| `CDXStyle::CDXStyle(CDXDataSource&)` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXStyle::CDXStyle(CDXDataSource&)`

- **符号原名**：`__ZN8CDXStyleC2ER13CDXDataSource`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000006405f0	stp	x20, x19, [sp, #-0x20]!
00000000006405f4	stp	x29, x30, [sp, #0x10]
00000000006405f8	add	x29, sp, #0x10
00000000006405fc	mov	x19, x0
0000000000640600	movi	d0, #0x000000ffff0000
0000000000640604	str	d0, [x0]
0000000000640608	mov	w8, #-0xfffd
000000000064060c	str	w8, [x0, #0x8]
0000000000640610	strb	wzr, [x0, #0xc]
0000000000640614	mov	x0, x1
0000000000640618	mov	x1, x19
000000000064061c	bl	__ZrsR13CDXDataSourceR8CDXStyle
0000000000640620	mov	x0, x19
0000000000640624	ldp	x29, x30, [sp, #0x10]
0000000000640628	ldp	x20, x19, [sp], #0x20
000000000064062c	ret
```

### `CDXStyle::CDXStyle(CDXDataSource&)`

- **符号原名**：`__ZN8CDXStyleC1ER13CDXDataSource`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000640630	stp	x20, x19, [sp, #-0x20]!
0000000000640634	stp	x29, x30, [sp, #0x10]
0000000000640638	add	x29, sp, #0x10
000000000064063c	mov	x19, x0
0000000000640640	movi	d0, #0x000000ffff0000
0000000000640644	str	d0, [x0]
0000000000640648	mov	w8, #-0xfffd
000000000064064c	str	w8, [x0, #0x8]
0000000000640650	strb	wzr, [x0, #0xc]
0000000000640654	mov	x0, x1
0000000000640658	mov	x1, x19
000000000064065c	bl	__ZrsR13CDXDataSourceR8CDXStyle
0000000000640660	mov	x0, x19
0000000000640664	ldp	x29, x30, [sp, #0x10]
0000000000640668	ldp	x20, x19, [sp], #0x20
000000000064066c	ret
```

