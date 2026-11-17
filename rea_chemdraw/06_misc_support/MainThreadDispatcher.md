# 类反汇编规范：`MainThreadDispatcher`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MainThreadDispatcher::Dispatch(std::__1::function<void ()> const&)` | 32 | Medium |
| `MainThreadDispatcher::Pump()` | 52 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MainThreadDispatcher::Pump()`

- **符号原名**：`__ZN20MainThreadDispatcher4PumpEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
0000000000490b7c	sub	sp, sp, #0x80
0000000000490b80	stp	x20, x19, [sp, #0x60]
0000000000490b84	stp	x29, x30, [sp, #0x70]
0000000000490b88	add	x29, sp, #0x70
0000000000490b8c	adrp	x19, 578 ; 0x6d2000
0000000000490b90	ldr	x20, [x19, #0x9b8]
0000000000490b94	add	x8, x20, #0x30
0000000000490b98	str	x8, [sp, #0x38]
0000000000490b9c	ldrb	w8, [x20, #0x78]
0000000000490ba0	cbz	w8, 0x490bb0
0000000000490ba4	add	x0, x20, #0x38
0000000000490ba8	bl	0x576130 ; symbol stub for: _pthread_mutex_lock
0000000000490bac	mov	w8, #0x1
0000000000490bb0	strb	w8, [sp, #0x40]
0000000000490bb4	strb	wzr, [x20, #0x108]
0000000000490bb8	add	x0, sp, #0x38
0000000000490bbc	bl	__ZN5boost4asio6detail27conditionally_enabled_mutex11scoped_lockD2Ev
0000000000490bc0	stp	xzr, xzr, [sp, #0x20]
0000000000490bc4	str	xzr, [sp, #0x30]
0000000000490bc8	ldr	x0, [x19, #0x9b8]
0000000000490bcc	add	x1, sp, #0x20
0000000000490bd0	bl	__ZN5boost4asio6detail9scheduler4pollERNS_6system10error_codeE
0000000000490bd4	adrp	x8, 421 ; 0x635000
0000000000490bd8	add	x8, x8, #0x343 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/CommonThirdParty/boost/v1_85_0/boost/asio/impl/io_context.ipp"
0000000000490bdc	adrp	x9, 421 ; 0x635000
0000000000490be0	add	x9, x9, #0x3b9 ; literal pool for: "poll"
0000000000490be4	stp	x8, x9, [sp, #0x8]
0000000000490be8	adrp	x8, 268 ; 0x59c000
0000000000490bec	ldr	d0, [x8, #0x178]
0000000000490bf0	str	d0, [sp, #0x18]
0000000000490bf4	ldr	x8, [sp, #0x30]
0000000000490bf8	tbz	w8, #0x0, 0x490c0c
0000000000490bfc	cmp	x8, #0x1
0000000000490c00	b.ne	0x490c1c
0000000000490c04	ldr	w8, [sp, #0x20]
0000000000490c08	cbnz	w8, 0x490c1c
0000000000490c0c	ldp	x29, x30, [sp, #0x70]
0000000000490c10	ldp	x20, x19, [sp, #0x60]
0000000000490c14	add	sp, sp, #0x80
0000000000490c18	ret
0000000000490c1c	add	x0, sp, #0x38
0000000000490c20	add	x1, sp, #0x20
0000000000490c24	bl	__ZN5boost6system12system_errorC2ERKNS0_10error_codeE
0000000000490c28	add	x0, sp, #0x38
0000000000490c2c	add	x1, sp, #0x8
0000000000490c30	bl	__ZN5boost15throw_exceptionINS_6system12system_errorEEEvRKT_RKNS_15source_locationE
0000000000490c34	brk	#0x1
0000000000490c38	mov	x19, x0
0000000000490c3c	add	x0, sp, #0x38
0000000000490c40	bl	0x575434 ; symbol stub for: __ZNSt13runtime_errorD2Ev
0000000000490c44	mov	x0, x19
0000000000490c48	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MainThreadDispatcher::Dispatch(std::__1::function<void ()> const&)`

- **符号原名**：`__ZN20MainThreadDispatcher8DispatchERKNSt3__18functionIFvvEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
0000000000490afc	sub	sp, sp, #0x30
0000000000490b00	stp	x20, x19, [sp, #0x10]
0000000000490b04	stp	x29, x30, [sp, #0x20]
0000000000490b08	add	x29, sp, #0x20
0000000000490b0c	mov	x19, x0
0000000000490b10	bl	0x576178 ; symbol stub for: _pthread_self
0000000000490b14	adrp	x8, 578 ; 0x6d2000
0000000000490b18	ldr	x8, [x8, #0x9a8]
0000000000490b1c	cbz	x0, 0x490b4c
0000000000490b20	cmp	x8, #0x0
0000000000490b24	ccmp	x0, x8, #0x0, ne
0000000000490b28	b.ne	0x490b50
0000000000490b2c	ldr	x0, [x19, #0x18]
0000000000490b30	cbz	x0, 0x490b74
0000000000490b34	ldr	x8, [x0]
0000000000490b38	ldr	x1, [x8, #0x30]
0000000000490b3c	ldp	x29, x30, [sp, #0x20]
0000000000490b40	ldp	x20, x19, [sp, #0x10]
0000000000490b44	add	sp, sp, #0x30
0000000000490b48	br	x1
0000000000490b4c	cbz	x8, 0x490b2c
0000000000490b50	adrp	x2, 578 ; 0x6d2000
0000000000490b54	add	x2, x2, #0x9b0
0000000000490b58	add	x0, sp, #0x8
0000000000490b5c	mov	x1, x19
0000000000490b60	bl	__ZNK5boost4asio10io_context13initiate_postclIRKNSt3__18functionIFvvEEEEEvOT_PS1_
0000000000490b64	ldp	x29, x30, [sp, #0x20]
0000000000490b68	ldp	x20, x19, [sp, #0x10]
0000000000490b6c	add	sp, sp, #0x30
0000000000490b70	ret
0000000000490b74	bl	__ZNSt3__125__throw_bad_function_callB8ue170006Ev
0000000000490b78	bl	___clang_call_terminate
```

