# 类反汇编规范：`ENCLOSING_MARK`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ENCLOSING_MARK::GetType(char)` | 20 | Medium |
| `ENCLOSING_MARK::GetNextType(int)` | 19 | Medium |
| `ENCLOSING_MARK::GetOpen(int)` | 10 | Medium |
| `ENCLOSING_MARK::GetClose(int)` | 10 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ENCLOSING_MARK::GetType(char)`

- **符号原名**：`__ZN14ENCLOSING_MARK7GetTypeEc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000002908c8	mov	x8, #0x0
00000000002908cc	and	w9, w0, #0xff
00000000002908d0	adrp	x10, 1843 ; 0x9c3000
00000000002908d4	add	x10, x10, #0x340
00000000002908d8	ldur	x11, [x10, #-0x8]
00000000002908dc	ldrb	w11, [x11]
00000000002908e0	cmp	w11, w9
00000000002908e4	b.eq	0x290908
00000000002908e8	ldr	x11, [x10]
00000000002908ec	ldrb	w11, [x11]
00000000002908f0	cmp	w11, w9
00000000002908f4	b.eq	0x290908
00000000002908f8	add	x8, x8, #0x1
00000000002908fc	add	x10, x10, #0x18
0000000000290900	cmp	x8, #0x3
0000000000290904	b.ne	0x2908d8
0000000000290908	mov	w9, #0x3
000000000029090c	cmp	w8, #0x3
0000000000290910	csel	w0, w8, w9, lo
0000000000290914	ret
```

### `ENCLOSING_MARK::GetNextType(int)`

- **符号原名**：`__ZN14ENCLOSING_MARK11GetNextTypeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
0000000000290918	stp	x20, x19, [sp, #-0x20]!
000000000029091c	stp	x29, x30, [sp, #0x10]
0000000000290920	add	x29, sp, #0x10
0000000000290924	mov	x19, x0
0000000000290928	bl	__ZN10StructName8InstanceEv
000000000029092c	mov	x8, x0
0000000000290930	mov	w0, #0x0
0000000000290934	cmp	w19, #0x2
0000000000290938	b.hi	0x290958
000000000029093c	ldrb	w8, [x8, #0x338]
0000000000290940	cbz	w8, 0x290958
0000000000290944	adrp	x8, 1843 ; 0x9c3000
0000000000290948	add	x8, x8, #0x338
000000000029094c	mov	w9, #0x18
0000000000290950	umaddl	x8, w19, w9, x8
0000000000290954	ldr	w0, [x8, #0x10]
0000000000290958	ldp	x29, x30, [sp, #0x10]
000000000029095c	ldp	x20, x19, [sp], #0x20
0000000000290960	ret
```

### `ENCLOSING_MARK::GetOpen(int)`

- **符号原名**：`__ZN14ENCLOSING_MARK7GetOpenEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000290964	cmp	w0, #0x2
0000000000290968	b.ls	0x290974
000000000029096c	mov	x0, #0x0
0000000000290970	ret
0000000000290974	mov	w8, #0x18
0000000000290978	umull	x8, w0, w8
000000000029097c	adrp	x9, 1843 ; 0x9c3000
0000000000290980	add	x9, x9, #0x338
0000000000290984	ldr	x0, [x9, x8]
0000000000290988	ret
```

### `ENCLOSING_MARK::GetClose(int)`

- **符号原名**：`__ZN14ENCLOSING_MARK8GetCloseEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
000000000029098c	cmp	w0, #0x2
0000000000290990	b.ls	0x29099c
0000000000290994	mov	x0, #0x0
0000000000290998	ret
000000000029099c	adrp	x8, 1843 ; 0x9c3000
00000000002909a0	add	x8, x8, #0x338
00000000002909a4	mov	w9, #0x18
00000000002909a8	umaddl	x8, w0, w9, x8
00000000002909ac	ldr	x0, [x8, #0x8]
00000000002909b0	ret
```

