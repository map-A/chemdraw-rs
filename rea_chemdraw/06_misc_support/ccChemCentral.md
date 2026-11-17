# 类反汇编规范：`ccChemCentral`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccChemCentral::IsDll()` | 3 | Trivial/Inline |
| `ccChemCentral::GetPSdg()` | 3 | Trivial/Inline |
| `ccChemCentral::SetPSdg(ccMolecule* (*)(ccMolecule const*, unsigned int, ccSet const*, ccSet const*, double const&, csTimeout_Base*))` | 3 | Trivial/Inline |
| `ccChemCentral::ccChemCentral(bool)` | 33 | Complex |
| `ccChemCentral::IsInitialized()` | 17 | Medium |
| `ccChemCentral::ccChemCentral(bool)` | 1 | Trivial/Inline |
| `ccChemCentral::~ccChemCentral()` | 20 | Medium |
| `ccChemCentral::~ccChemCentral()` | 1 | Trivial/Inline |
| `ccChemCentral::Initialize(bool)` | 40 | Complex |
| `ccChemCentral::Finalize()` | 20 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccChemCentral::Initialize(bool)`

- **符号原名**：`__ZN13ccChemCentral10InitializeEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
0000000000483910	sub	sp, sp, #0x40
0000000000483914	stp	x22, x21, [sp, #0x10]
0000000000483918	stp	x20, x19, [sp, #0x20]
000000000048391c	stp	x29, x30, [sp, #0x30]
0000000000483920	add	x29, sp, #0x30
0000000000483924	mov	x19, x0
0000000000483928	adrp	x0, 1389 ; 0x9f0000
000000000048392c	add	x0, x0, #0x198
0000000000483930	str	x0, [sp, #0x8]
0000000000483934	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
0000000000483938	adrp	x21, 1394 ; 0x9f5000
000000000048393c	ldr	x8, [x21, #0xbd8]
0000000000483940	cbnz	x8, 0x483968
0000000000483944	mov	w0, #0x8
0000000000483948	bl	0x889298 ; symbol stub for: __Znwm
000000000048394c	mov	x20, x0
0000000000483950	mov	x1, x19
0000000000483954	bl	__ZN13ccChemCentralC2Eb
0000000000483958	str	x20, [x21, #0xbd8]
000000000048395c	mov	w8, #0x1
0000000000483960	adrp	x9, 1394 ; 0x9f5000
0000000000483964	strb	w8, [x9, #0xbe0]
0000000000483968	adrp	x0, 1389 ; 0x9f0000
000000000048396c	add	x0, x0, #0x198
0000000000483970	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
0000000000483974	ldp	x29, x30, [sp, #0x30]
0000000000483978	ldp	x20, x19, [sp, #0x20]
000000000048397c	ldp	x22, x21, [sp, #0x10]
0000000000483980	add	sp, sp, #0x40
0000000000483984	ret
0000000000483988	mov	x19, x0
000000000048398c	mov	x0, x20
0000000000483990	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000483994	b	0x48399c
0000000000483998	mov	x19, x0
000000000048399c	add	x0, sp, #0x8
00000000004839a0	bl	__ZN2cs21CriticalSectionLockerD1Ev
00000000004839a4	mov	x0, x19
00000000004839a8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000004839ac	bl	___clang_call_terminate
```

### `ccChemCentral::ccChemCentral(bool)`

- **符号原名**：`__ZN13ccChemCentralC2Eb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000004837f0	sub	sp, sp, #0x30
00000000004837f4	stp	x20, x19, [sp, #0x10]
00000000004837f8	stp	x29, x30, [sp, #0x20]
00000000004837fc	add	x29, sp, #0x20
0000000000483800	mov	x20, x1
0000000000483804	mov	x19, x0
0000000000483808	str	xzr, [x0]
000000000048380c	adrp	x0, 1389 ; 0x9f0000
0000000000483810	add	x0, x0, #0x198
0000000000483814	str	x0, [sp, #0x8]
0000000000483818	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
000000000048381c	bl	__ZN13ccChemCentral13IsInitializedEv
0000000000483820	tbnz	w0, #0x0, 0x48383c
0000000000483824	adrp	x8, 1394 ; 0x9f5000
0000000000483828	strb	w20, [x8, #0xbe1]
000000000048382c	adrp	x8, 1394 ; 0x9f5000
0000000000483830	str	x19, [x8, #0xbd8]
0000000000483834	adrp	x8, 1394 ; 0x9f5000
0000000000483838	strb	wzr, [x8, #0xbe0]
000000000048383c	adrp	x0, 1389 ; 0x9f0000
0000000000483840	add	x0, x0, #0x198
0000000000483844	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
0000000000483848	mov	x0, x19
000000000048384c	ldp	x29, x30, [sp, #0x20]
0000000000483850	ldp	x20, x19, [sp, #0x10]
0000000000483854	add	sp, sp, #0x30
0000000000483858	ret
000000000048385c	bl	___clang_call_terminate
0000000000483860	mov	x19, x0
0000000000483864	add	x0, sp, #0x8
0000000000483868	bl	__ZN2cs21CriticalSectionLockerD1Ev
000000000048386c	mov	x0, x19
0000000000483870	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccChemCentral::~ccChemCentral()`

- **符号原名**：`__ZN13ccChemCentralD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000004838bc	stp	x20, x19, [sp, #-0x20]!
00000000004838c0	stp	x29, x30, [sp, #0x10]
00000000004838c4	add	x29, sp, #0x10
00000000004838c8	mov	x19, x0
00000000004838cc	adrp	x0, 1389 ; 0x9f0000
00000000004838d0	add	x0, x0, #0x198
00000000004838d4	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
00000000004838d8	adrp	x8, 1394 ; 0x9f5000
00000000004838dc	str	xzr, [x8, #0xbd8]
00000000004838e0	adrp	x8, 1394 ; 0x9f5000
00000000004838e4	strb	wzr, [x8, #0xbe0]
00000000004838e8	adrp	x0, 1389 ; 0x9f0000
00000000004838ec	add	x0, x0, #0x198
00000000004838f0	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
00000000004838f4	mov	x0, x19
00000000004838f8	ldp	x29, x30, [sp, #0x10]
00000000004838fc	ldp	x20, x19, [sp], #0x20
0000000000483900	ret
0000000000483904	bl	___clang_call_terminate
0000000000483908	bl	___clang_call_terminate
```

### `ccChemCentral::Finalize()`

- **符号原名**：`__ZN13ccChemCentral8FinalizeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000004839b0	stp	x20, x19, [sp, #-0x20]!
00000000004839b4	stp	x29, x30, [sp, #0x10]
00000000004839b8	add	x29, sp, #0x10
00000000004839bc	adrp	x0, 1389 ; 0x9f0000
00000000004839c0	add	x0, x0, #0x198
00000000004839c4	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
00000000004839c8	adrp	x19, 1394 ; 0x9f5000
00000000004839cc	ldrb	w8, [x19, #0xbe0]
00000000004839d0	cbz	w8, 0x4839e4
00000000004839d4	adrp	x0, 1394 ; 0x9f5000
00000000004839d8	add	x0, x0, #0xbd8
00000000004839dc	bl	__Z13DeleteAndNullI13ccChemCentralEvRPT_
00000000004839e0	strb	wzr, [x19, #0xbe0]
00000000004839e4	adrp	x0, 1389 ; 0x9f0000
00000000004839e8	add	x0, x0, #0x198
00000000004839ec	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
00000000004839f0	ldp	x29, x30, [sp, #0x10]
00000000004839f4	ldp	x20, x19, [sp], #0x20
00000000004839f8	ret
00000000004839fc	bl	___clang_call_terminate
```

### `ccChemCentral::IsInitialized()`

- **符号原名**：`__ZN13ccChemCentral13IsInitializedEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
0000000000483874	stp	x20, x19, [sp, #-0x20]!
0000000000483878	stp	x29, x30, [sp, #0x10]
000000000048387c	add	x29, sp, #0x10
0000000000483880	adrp	x19, 1389 ; 0x9f0000
0000000000483884	add	x19, x19, #0x198
0000000000483888	mov	x0, x19
000000000048388c	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
0000000000483890	adrp	x8, 1394 ; 0x9f5000
0000000000483894	ldr	x20, [x8, #0xbd8]
0000000000483898	mov	x0, x19
000000000048389c	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
00000000004838a0	cmp	x20, #0x0
00000000004838a4	cset	w0, ne
00000000004838a8	ldp	x29, x30, [sp, #0x10]
00000000004838ac	ldp	x20, x19, [sp], #0x20
00000000004838b0	ret
00000000004838b4	bl	___clang_call_terminate
```

