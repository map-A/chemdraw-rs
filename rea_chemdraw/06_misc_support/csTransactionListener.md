# 类反汇编规范：`csTransactionListener`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csTransactionListener::csTransactionListener(csTransactionListener const&)` | 31 | Medium |
| `csTransactionListener::~csTransactionListener()` | 33 | Complex |
| `csTransactionListener::~csTransactionListener()` | 1 | Trivial/Inline |
| `csTransactionListener::~csTransactionListener()` | 1 | Trivial/Inline |
| `csTransactionListener::AddBroadcaster(csTransactionBroadcaster*)` | 35 | Complex |
| `csTransactionListener::RemoveBroadcaster(csTransactionBroadcaster*, bool)` | 37 | Complex |
| `csTransactionListener::GetNextTransactionID()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csTransactionListener::RemoveBroadcaster(csTransactionBroadcaster*, bool)`

- **符号原名**：`__ZN21csTransactionListener17RemoveBroadcasterEP24csTransactionBroadcasterb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
000000000010d98c	stp	x22, x21, [sp, #-0x30]!
000000000010d990	stp	x20, x19, [sp, #0x10]
000000000010d994	stp	x29, x30, [sp, #0x20]
000000000010d998	add	x29, sp, #0x20
000000000010d99c	mov	x19, x0
000000000010d9a0	add	x8, x0, #0x8
000000000010d9a4	ldr	x0, [x0, #0x10]
000000000010d9a8	cmp	x0, x8
000000000010d9ac	b.eq	0x10da10
000000000010d9b0	mov	x21, x2
000000000010d9b4	mov	x20, x1
000000000010d9b8	ldp	x9, x10, [x0, #0x8]
000000000010d9bc	cmp	x10, x20
000000000010d9c0	b.eq	0x10d9d4
000000000010d9c4	mov	x0, x9
000000000010d9c8	cmp	x9, x8
000000000010d9cc	b.ne	0x10d9b8
000000000010d9d0	b	0x10da10
000000000010d9d4	ldr	x8, [x0]
000000000010d9d8	str	x9, [x8, #0x8]
000000000010d9dc	ldr	x9, [x0, #0x8]
000000000010d9e0	str	x8, [x9]
000000000010d9e4	ldr	x8, [x19, #0x18]
000000000010d9e8	sub	x8, x8, #0x1
000000000010d9ec	str	x8, [x19, #0x18]
000000000010d9f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000010d9f4	cbz	w21, 0x10da10
000000000010d9f8	mov	x0, x20
000000000010d9fc	mov	x1, x19
000000000010da00	ldp	x29, x30, [sp, #0x20]
000000000010da04	ldp	x20, x19, [sp, #0x10]
000000000010da08	ldp	x22, x21, [sp], #0x30
000000000010da0c	b	__ZN24csTransactionBroadcaster14RemoveListenerEP21csTransactionListener
000000000010da10	ldp	x29, x30, [sp, #0x20]
000000000010da14	ldp	x20, x19, [sp, #0x10]
000000000010da18	ldp	x22, x21, [sp], #0x30
000000000010da1c	ret
```

### `csTransactionListener::AddBroadcaster(csTransactionBroadcaster*)`

- **符号原名**：`__ZN21csTransactionListener14AddBroadcasterEP24csTransactionBroadcaster`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
000000000010d900	stp	x22, x21, [sp, #-0x30]!
000000000010d904	stp	x20, x19, [sp, #0x10]
000000000010d908	stp	x29, x30, [sp, #0x20]
000000000010d90c	add	x29, sp, #0x20
000000000010d910	mov	x20, x1
000000000010d914	mov	x19, x0
000000000010d918	add	x21, x0, #0x8
000000000010d91c	ldr	x8, [x0, #0x10]
000000000010d920	cmp	x8, x21
000000000010d924	b.eq	0x10d93c
000000000010d928	ldr	x9, [x8, #0x10]
000000000010d92c	cmp	x9, x20
000000000010d930	b.eq	0x10d97c
000000000010d934	ldr	x8, [x8, #0x8]
000000000010d938	b	0x10d920
000000000010d93c	mov	w0, #0x18
000000000010d940	bl	0x5759bc ; symbol stub for: __Znwm
000000000010d944	stp	x21, x20, [x0, #0x8]
000000000010d948	ldr	x8, [x19, #0x8]
000000000010d94c	str	x8, [x0]
000000000010d950	str	x0, [x8, #0x8]
000000000010d954	str	x0, [x19, #0x8]
000000000010d958	ldr	x8, [x19, #0x18]
000000000010d95c	add	x8, x8, #0x1
000000000010d960	str	x8, [x19, #0x18]
000000000010d964	mov	x0, x20
000000000010d968	mov	x1, x19
000000000010d96c	ldp	x29, x30, [sp, #0x20]
000000000010d970	ldp	x20, x19, [sp, #0x10]
000000000010d974	ldp	x22, x21, [sp], #0x30
000000000010d978	b	__ZN24csTransactionBroadcaster11AddListenerEP21csTransactionListener
000000000010d97c	ldp	x29, x30, [sp, #0x20]
000000000010d980	ldp	x20, x19, [sp, #0x10]
000000000010d984	ldp	x22, x21, [sp], #0x30
000000000010d988	ret
```

### `csTransactionListener::~csTransactionListener()`

- **符号原名**：`__ZN21csTransactionListenerD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
000000000010d874	stp	x22, x21, [sp, #-0x30]!
000000000010d878	stp	x20, x19, [sp, #0x10]
000000000010d87c	stp	x29, x30, [sp, #0x20]
000000000010d880	add	x29, sp, #0x20
000000000010d884	mov	x19, x0
000000000010d888	adrp	x8, 1399 ; 0x684000
000000000010d88c	add	x8, x8, #0x78
000000000010d890	mov	x20, x0
000000000010d894	str	x8, [x20], #0x8
000000000010d898	ldr	x0, [x19, #0x10]
000000000010d89c	cmp	x0, x20
000000000010d8a0	b.eq	0x10d8d8
000000000010d8a4	ldp	x8, x21, [x0, #0x8]
000000000010d8a8	ldr	x9, [x0]
000000000010d8ac	str	x8, [x9, #0x8]
000000000010d8b0	ldr	x8, [x0, #0x8]
000000000010d8b4	str	x9, [x8]
000000000010d8b8	ldr	x8, [x19, #0x18]
000000000010d8bc	sub	x8, x8, #0x1
000000000010d8c0	str	x8, [x19, #0x18]
000000000010d8c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000010d8c8	mov	x0, x21
000000000010d8cc	mov	x1, x19
000000000010d8d0	bl	__ZN24csTransactionBroadcaster14RemoveListenerEP21csTransactionListener
000000000010d8d4	b	0x10d898
000000000010d8d8	mov	x0, x20
000000000010d8dc	bl	__ZNSt3__110__list_impIP24csTransactionBroadcasterNS_9allocatorIS2_EEE5clearEv
000000000010d8e0	mov	x0, x19
000000000010d8e4	ldp	x29, x30, [sp, #0x20]
000000000010d8e8	ldp	x20, x19, [sp, #0x10]
000000000010d8ec	ldp	x22, x21, [sp], #0x30
000000000010d8f0	ret
000000000010d8f4	bl	___clang_call_terminate
```

### `csTransactionListener::csTransactionListener(csTransactionListener const&)`

- **符号原名**：`__ZN21csTransactionListenerC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
000000000010d7f8	stp	x22, x21, [sp, #-0x30]!
000000000010d7fc	stp	x20, x19, [sp, #0x10]
000000000010d800	stp	x29, x30, [sp, #0x20]
000000000010d804	add	x29, sp, #0x20
000000000010d808	mov	x20, x0
000000000010d80c	adrp	x8, 1399 ; 0x684000
000000000010d810	add	x8, x8, #0x78
000000000010d814	add	x19, x0, #0x8
000000000010d818	stp	x8, x19, [x0]
000000000010d81c	stp	x19, xzr, [x0, #0x10]
000000000010d820	add	x21, x1, #0x8
000000000010d824	ldr	x22, [x1, #0x10]
000000000010d828	cmp	x22, x21
000000000010d82c	b.eq	0x10d84c
000000000010d830	ldr	x1, [x22, #0x10]
000000000010d834	ldr	x8, [x20]
000000000010d838	ldr	x8, [x8, #0x18]
000000000010d83c	mov	x0, x20
000000000010d840	blr	x8
000000000010d844	ldr	x22, [x22, #0x8]
000000000010d848	b	0x10d828
000000000010d84c	mov	x0, x20
000000000010d850	ldp	x29, x30, [sp, #0x20]
000000000010d854	ldp	x20, x19, [sp, #0x10]
000000000010d858	ldp	x22, x21, [sp], #0x30
000000000010d85c	ret
000000000010d860	mov	x20, x0
000000000010d864	mov	x0, x19
000000000010d868	bl	__ZNSt3__110__list_impIP24csTransactionBroadcasterNS_9allocatorIS2_EEE5clearEv
000000000010d86c	mov	x0, x20
000000000010d870	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `csTransactionListener::GetNextTransactionID()`

- **符号原名**：`__ZN21csTransactionListener20GetNextTransactionIDEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000010da20	adrp	x8, 1469 ; 0x6ca000
000000000010da24	ldr	x0, [x8, #0xfd8]
000000000010da28	add	x9, x0, #0x1
000000000010da2c	str	x9, [x8, #0xfd8]
000000000010da30	ret
```

