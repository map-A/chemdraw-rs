# 类反汇编规范：`AlertDisplayService`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AlertDisplayService::DisplayNotification(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, AlertDisplayService::NotificationType)` | 45 | Complex |
| `AlertDisplayService::DisplayErrorNotification(std::exception const&)` | 33 | Complex |
| `AlertDisplayService::TryCatchAlert(std::__1::function<void ()> const&)` | 82 | Complex |
| `AlertDisplayService::~AlertDisplayService()` | 1 | Trivial/Inline |
| `AlertDisplayService::~AlertDisplayService()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AlertDisplayService::TryCatchAlert(std::__1::function<void ()> const&)`

- **符号原名**：`__ZN19AlertDisplayService13TryCatchAlertERKNSt3__18functionIFvvEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：82 行

```asm
00000000002658c8	sub	sp, sp, #0x40
00000000002658cc	stp	x20, x19, [sp, #0x20]
00000000002658d0	stp	x29, x30, [sp, #0x30]
00000000002658d4	add	x29, sp, #0x30
00000000002658d8	ldr	x0, [x0, #0x18]
00000000002658dc	cbz	x0, 0x2658fc
00000000002658e0	ldr	x8, [x0]
00000000002658e4	ldr	x8, [x8, #0x30]
00000000002658e8	blr	x8
00000000002658ec	ldp	x29, x30, [sp, #0x30]
00000000002658f0	ldp	x20, x19, [sp, #0x20]
00000000002658f4	add	sp, sp, #0x40
00000000002658f8	ret
00000000002658fc	bl	__ZNSt3__125__throw_bad_function_callB8ue170006Ev
0000000000265900	brk	#0x1
0000000000265904	mov	x20, x1
0000000000265908	cmp	w20, #0x4
000000000026590c	b.ne	0x265924
0000000000265910	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000265914	ldp	x29, x30, [sp, #0x30]
0000000000265918	ldp	x20, x19, [sp, #0x20]
000000000026591c	add	sp, sp, #0x40
0000000000265920	b	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000265924	cmp	w20, #0x3
0000000000265928	b.ne	0x265958
000000000026592c	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000265930	ldrsh	w8, [x0, #0x20]
0000000000265934	cmn	w8, #0x80
0000000000265938	b.eq	0x265914
000000000026593c	mov	x19, x0
0000000000265940	bl	__ZN17LocatableServiceTI19AlertDisplayServiceE10GetServiceEv
0000000000265944	ldr	x8, [x0]
0000000000265948	ldr	x8, [x8, #0x28]
000000000026594c	mov	x1, x19
0000000000265950	blr	x8
0000000000265954	b	0x265914
0000000000265958	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000026595c	cmp	w20, #0x2
0000000000265960	b.ne	0x265980
0000000000265964	mov	x19, x0
0000000000265968	bl	__ZN17LocatableServiceTI19AlertDisplayServiceE10GetServiceEv
000000000026596c	ldr	x8, [x0]
0000000000265970	ldr	x8, [x8, #0x28]
0000000000265974	mov	x1, x19
0000000000265978	blr	x8
000000000026597c	b	0x265914
0000000000265980	bl	__ZN17LocatableServiceTI19AlertDisplayServiceE10GetServiceEv
0000000000265984	mov	x19, x0
0000000000265988	adrp	x1, 962 ; 0x627000
000000000026598c	add	x1, x1, #0xf9 ; literal pool for: "An unknown error occurred"
0000000000265990	add	x0, sp, #0x8
0000000000265994	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000265998	ldr	x8, [x19]
000000000026599c	ldr	x8, [x8, #0x20]
00000000002659a0	add	x1, sp, #0x8
00000000002659a4	mov	x0, x19
00000000002659a8	mov	w2, #0x2
00000000002659ac	blr	x8
00000000002659b0	ldrsb	w8, [sp, #0x1f]
00000000002659b4	tbz	w8, #0x1f, 0x2659c0
00000000002659b8	ldr	x0, [sp, #0x8]
00000000002659bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002659c0	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000002659c4	b	0x2658ec
00000000002659c8	mov	x19, x0
00000000002659cc	ldrsb	w8, [sp, #0x1f]
00000000002659d0	tbz	w8, #0x1f, 0x2659e8
00000000002659d4	ldr	x0, [sp, #0x8]
00000000002659d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002659dc	b	0x2659e8
00000000002659e0	b	0x2659e4
00000000002659e4	mov	x19, x0
00000000002659e8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000002659ec	b	0x265a04
00000000002659f0	mov	x19, x0
00000000002659f4	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000002659f8	b	0x265a04
00000000002659fc	mov	x19, x0
0000000000265a00	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000265a04	mov	x0, x19
0000000000265a08	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
0000000000265a0c	bl	___clang_call_terminate
```

### `AlertDisplayService::DisplayNotification(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, AlertDisplayService::NotificationType)`

- **符号原名**：`__ZN19AlertDisplayService19DisplayNotificationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS_16NotificationTypeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：45 行

```asm
0000000000265790	sub	sp, sp, #0xa0
0000000000265794	stp	x20, x19, [sp, #0x80]
0000000000265798	stp	x29, x30, [sp, #0x90]
000000000026579c	add	x29, sp, #0x90
00000000002657a0	mov	x20, x1
00000000002657a4	mov	x19, x0
00000000002657a8	add	x0, sp, #0x20
00000000002657ac	bl	__ZN14AlertPresenterC1Ev
00000000002657b0	add	x0, sp, #0x20
00000000002657b4	mov	x1, x20
00000000002657b8	bl	__ZN14AlertPresenter10SetMessageERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002657bc	adrp	x1, 950 ; 0x61b000
00000000002657c0	add	x1, x1, #0xcd9 ; literal pool for: "Close"
00000000002657c4	add	x0, sp, #0x8
00000000002657c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002657cc	add	x0, sp, #0x20
00000000002657d0	add	x1, sp, #0x8
00000000002657d4	bl	__ZN14AlertPresenter9AddButtonERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002657d8	ldrsb	w8, [sp, #0x1f]
00000000002657dc	tbz	w8, #0x1f, 0x2657e8
00000000002657e0	ldr	x0, [sp, #0x8]
00000000002657e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002657e8	ldr	x8, [x19]
00000000002657ec	ldr	x8, [x8, #0x18]
00000000002657f0	add	x1, sp, #0x20
00000000002657f4	mov	x0, x19
00000000002657f8	blr	x8
00000000002657fc	add	x0, sp, #0x20
0000000000265800	bl	__ZN14AlertPresenterD1Ev
0000000000265804	ldp	x29, x30, [sp, #0x90]
0000000000265808	ldp	x20, x19, [sp, #0x80]
000000000026580c	add	sp, sp, #0xa0
0000000000265810	ret
0000000000265814	mov	x19, x0
0000000000265818	ldrsb	w8, [sp, #0x1f]
000000000026581c	tbz	w8, #0x1f, 0x265834
0000000000265820	ldr	x0, [sp, #0x8]
0000000000265824	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000265828	b	0x265834
000000000026582c	b	0x265830
0000000000265830	mov	x19, x0
0000000000265834	add	x0, sp, #0x20
0000000000265838	bl	__ZN14AlertPresenterD1Ev
000000000026583c	mov	x0, x19
0000000000265840	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AlertDisplayService::DisplayErrorNotification(std::exception const&)`

- **符号原名**：`__ZN19AlertDisplayService24DisplayErrorNotificationERKSt9exception`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
0000000000265844	sub	sp, sp, #0x40
0000000000265848	stp	x20, x19, [sp, #0x20]
000000000026584c	stp	x29, x30, [sp, #0x30]
0000000000265850	add	x29, sp, #0x30
0000000000265854	mov	x19, x0
0000000000265858	ldr	x8, [x1]
000000000026585c	ldr	x8, [x8, #0x10]
0000000000265860	mov	x0, x1
0000000000265864	blr	x8
0000000000265868	mov	x1, x0
000000000026586c	add	x0, sp, #0x8
0000000000265870	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000265874	ldr	x8, [x19]
0000000000265878	ldr	x8, [x8, #0x20]
000000000026587c	add	x1, sp, #0x8
0000000000265880	mov	x0, x19
0000000000265884	mov	w2, #0x2
0000000000265888	blr	x8
000000000026588c	ldrsb	w8, [sp, #0x1f]
0000000000265890	tbz	w8, #0x1f, 0x26589c
0000000000265894	ldr	x0, [sp, #0x8]
0000000000265898	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026589c	ldp	x29, x30, [sp, #0x30]
00000000002658a0	ldp	x20, x19, [sp, #0x20]
00000000002658a4	add	sp, sp, #0x40
00000000002658a8	ret
00000000002658ac	mov	x19, x0
00000000002658b0	ldrsb	w8, [sp, #0x1f]
00000000002658b4	tbz	w8, #0x1f, 0x2658c0
00000000002658b8	ldr	x0, [sp, #0x8]
00000000002658bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002658c0	mov	x0, x19
00000000002658c4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

