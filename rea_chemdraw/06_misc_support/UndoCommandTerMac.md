# 类反汇编规范：`UndoCommandTerMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoCommandTerMac::UndoCommandTerMac(CDText&, int)` | 14 | Medium |
| `UndoCommandTerMac::Perform()` | 69 | Complex |
| `UndoCommandTerMac::~UndoCommandTerMac()` | 1 | Trivial/Inline |
| `UndoCommandTerMac::~UndoCommandTerMac()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoCommandTerMac::Perform()`

- **符号原名**：`__ZN17UndoCommandTerMac7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：69 行

```asm
0000000000349d28	stp	x22, x21, [sp, #-0x30]!
0000000000349d2c	stp	x20, x19, [sp, #0x10]
0000000000349d30	stp	x29, x30, [sp, #0x20]
0000000000349d34	add	x29, sp, #0x20
0000000000349d38	mov	x19, x0
0000000000349d3c	ldr	x8, [x0, #0x18]
0000000000349d40	ldr	x0, [x8, #0x70]
0000000000349d44	bl	__ZNK4Page19GetActiveTextEditorEv
0000000000349d48	cbz	x0, 0x349d68
0000000000349d4c	mov	x20, x0
0000000000349d50	bl	__ZNK3Ter9GetCDTextEv
0000000000349d54	mov	x8, x0
0000000000349d58	ldr	x0, [x19, #0x18]
0000000000349d5c	cmp	x8, x0
0000000000349d60	b.ne	0x349d6c
0000000000349d64	b	0x349d8c
0000000000349d68	ldr	x0, [x19, #0x18]
0000000000349d6c	ldr	x8, [x0]
0000000000349d70	ldr	x8, [x8, #0x320]
0000000000349d74	blr	x8
0000000000349d78	ldr	x8, [x19, #0x18]
0000000000349d7c	ldr	x0, [x8, #0x70]
0000000000349d80	bl	__ZNK4Page19GetActiveTextEditorEv
0000000000349d84	mov	x20, x0
0000000000349d88	cbz	x0, 0x349dac
0000000000349d8c	ldr	x8, [x19]
0000000000349d90	ldr	x2, [x8, #0x20]
0000000000349d94	mov	x0, x19
0000000000349d98	mov	x1, x20
0000000000349d9c	ldp	x29, x30, [sp, #0x20]
0000000000349da0	ldp	x20, x19, [sp, #0x10]
0000000000349da4	ldp	x22, x21, [sp], #0x30
0000000000349da8	br	x2
0000000000349dac	adrp	x8, 895 ; 0x6c8000
0000000000349db0	ldr	x0, [x8, #0x860] ; Objc class ref: bad class ref
0000000000349db4	bl	_objc_msgSend$currentHandler
0000000000349db8	mov	x29, x29
0000000000349dbc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000349dc0	mov	x19, x0
0000000000349dc4	adrp	x8, 895 ; 0x6c8000
0000000000349dc8	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
0000000000349dcc	adrp	x2, 740 ; 0x62d000
0000000000349dd0	add	x2, x2, #0x1ad ; literal pool for: "virtual void UndoCommandTerMac::Perform()"
0000000000349dd4	bl	"_objc_msgSend$stringWithUTF8String:"
0000000000349dd8	mov	x29, x29
0000000000349ddc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000349de0	mov	x20, x0
0000000000349de4	adrp	x3, 874 ; 0x6b3000
0000000000349de8	add	x3, x3, #0xe78 ; Objc cfstring ref: @"bad cfstring ref"
0000000000349dec	adrp	x5, 874 ; 0x6b3000
0000000000349df0	add	x5, x5, #0xe98 ; Objc cfstring ref: @"bad cfstring ref"
0000000000349df4	mov	x0, x19
0000000000349df8	mov	x2, x20
0000000000349dfc	mov	w4, #0x3d
0000000000349e00	bl	"_objc_msgSend$handleFailureInFunction:file:lineNumber:description:"
0000000000349e04	mov	x0, x20
0000000000349e08	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000349e0c	mov	x0, x19
0000000000349e10	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000349e14	brk	#0x1
0000000000349e18	mov	x21, x0
0000000000349e1c	mov	x0, x20
0000000000349e20	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000349e24	b	0x349e2c
0000000000349e28	mov	x21, x0
0000000000349e2c	mov	x0, x19
0000000000349e30	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000349e34	mov	x0, x21
0000000000349e38	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoCommandTerMac::UndoCommandTerMac(CDText&, int)`

- **符号原名**：`__ZN17UndoCommandTerMacC2ER6CDTexti`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
0000000000349cf0	stp	x20, x19, [sp, #-0x20]!
0000000000349cf4	stp	x29, x30, [sp, #0x10]
0000000000349cf8	add	x29, sp, #0x10
0000000000349cfc	mov	x19, x1
0000000000349d00	ldr	x8, [x1, #0x70]
0000000000349d04	ldr	x1, [x8, #0x8]
0000000000349d08	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000349d0c	adrp	x8, 854 ; 0x69f000
0000000000349d10	add	x8, x8, #0x398
0000000000349d14	str	x8, [x0]
0000000000349d18	str	x19, [x0, #0x18]
0000000000349d1c	ldp	x29, x30, [sp, #0x10]
0000000000349d20	ldp	x20, x19, [sp], #0x20
0000000000349d24	ret
```

