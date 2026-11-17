# 类反汇编规范：`ccPushNonInteractive`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccPushNonInteractive::ccPushNonInteractive()` | 15 | Medium |
| `ccPushNonInteractive::ccPushNonInteractive()` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccPushNonInteractive::ccPushNonInteractive()`

- **符号原名**：`__ZN20ccPushNonInteractiveC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000003ee114	stp	x20, x19, [sp, #-0x20]!
00000000003ee118	stp	x29, x30, [sp, #0x10]
00000000003ee11c	add	x29, sp, #0x10
00000000003ee120	mov	x19, x0
00000000003ee124	bl	0x574078 ; symbol stub for: __ZN22ccSaveInteractiveStateC2Ev
00000000003ee128	bl	0x57406c ; symbol stub for: __ZN22ccSaveInteractiveState16GoNonInteractiveEv
00000000003ee12c	mov	x0, x19
00000000003ee130	ldp	x29, x30, [sp, #0x10]
00000000003ee134	ldp	x20, x19, [sp], #0x20
00000000003ee138	ret
00000000003ee13c	mov	x20, x0
00000000003ee140	mov	x0, x19
00000000003ee144	bl	0x574084 ; symbol stub for: __ZN22ccSaveInteractiveStateD2Ev
00000000003ee148	mov	x0, x20
00000000003ee14c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ccPushNonInteractive::ccPushNonInteractive()`

- **符号原名**：`__ZN20ccPushNonInteractiveC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000055c1b0	stp	x20, x19, [sp, #-0x20]!
000000000055c1b4	stp	x29, x30, [sp, #0x10]
000000000055c1b8	add	x29, sp, #0x10
000000000055c1bc	mov	x19, x0
000000000055c1c0	bl	__ZN22ccSaveInteractiveStateC2Ev
000000000055c1c4	bl	__ZN22ccSaveInteractiveState16GoNonInteractiveEv
000000000055c1c8	mov	x0, x19
000000000055c1cc	ldp	x29, x30, [sp, #0x10]
000000000055c1d0	ldp	x20, x19, [sp], #0x20
000000000055c1d4	ret
000000000055c1d8	mov	x20, x0
000000000055c1dc	mov	x0, x19
000000000055c1e0	bl	__ZN22ccSaveInteractiveStateD2Ev
000000000055c1e4	mov	x0, x20
000000000055c1e8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

