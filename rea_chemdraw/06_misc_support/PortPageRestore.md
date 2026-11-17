# 类反汇编规范：`PortPageRestore`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PortPageRestore::~PortPageRestore()` | 1 | Trivial/Inline |
| `PortPageRestore::~PortPageRestore()` | 5 | Medium |
| `PortPageRestore::~PortPageRestore()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PortPageRestore::~PortPageRestore()`

- **符号原名**：`__ZN15PortPageRestoreD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000000207c0	stp	x20, x19, [sp, #-0x20]!
00000000000207c4	stp	x29, x30, [sp, #0x10]
00000000000207c8	add	x29, sp, #0x10
00000000000207cc	mov	x19, x0
00000000000207d0	adrp	x8, 1628 ; 0x67c000
00000000000207d4	add	x8, x8, #0x688
00000000000207d8	add	x8, x8, #0x10
00000000000207dc	str	x8, [x0]
00000000000207e0	ldr	x0, [x0, #0x8]
00000000000207e4	cbz	x0, 0x207f0
00000000000207e8	ldr	x1, [x19, #0x10]
00000000000207ec	bl	__ZN10CwPortBase7SetPageEPK4Page
00000000000207f0	mov	x0, x19
00000000000207f4	ldp	x29, x30, [sp, #0x10]
00000000000207f8	ldp	x20, x19, [sp], #0x20
00000000000207fc	ret
0000000000020800	bl	___clang_call_terminate
```

### `PortPageRestore::~PortPageRestore()`

- **符号原名**：`__ZN15PortPageRestoreD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000207ac	stp	x29, x30, [sp, #-0x10]!
00000000000207b0	mov	x29, sp
00000000000207b4	bl	__ZN15PortPageRestoreD2Ev
00000000000207b8	ldp	x29, x30, [sp], #0x10
00000000000207bc	b	0x5759a4 ; symbol stub for: __ZdlPv
```

