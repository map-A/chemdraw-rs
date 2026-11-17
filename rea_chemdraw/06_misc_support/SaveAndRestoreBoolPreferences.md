# 类反汇编规范：`SaveAndRestoreBoolPreferences`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SaveAndRestoreBoolPreferences::AddTrackedPreference(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)` | 57 | Complex |
| `SaveAndRestoreBoolPreferences::~SaveAndRestoreBoolPreferences()` | 28 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SaveAndRestoreBoolPreferences::AddTrackedPreference(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)`

- **符号原名**：`__ZN29SaveAndRestoreBoolPreferences20AddTrackedPreferenceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
00000000004398bc	sub	sp, sp, #0x50
00000000004398c0	stp	x22, x21, [sp, #0x20]
00000000004398c4	stp	x20, x19, [sp, #0x30]
00000000004398c8	stp	x29, x30, [sp, #0x40]
00000000004398cc	add	x29, sp, #0x40
00000000004398d0	mov	x19, x2
00000000004398d4	mov	x20, x1
00000000004398d8	mov	x21, x0
00000000004398dc	ldrsb	w8, [x1, #0x17]
00000000004398e0	ldr	x9, [x1]
00000000004398e4	cmp	w8, #0x0
00000000004398e8	csel	x0, x9, x1, lt
00000000004398ec	bl	__Z11GetPrefBoolPKc
00000000004398f0	mov	x22, x0
00000000004398f4	ldrsb	w8, [x20, #0x17]
00000000004398f8	tbnz	w8, #0x1f, 0x439910
00000000004398fc	ldr	q0, [x20]
0000000000439900	str	q0, [sp]
0000000000439904	ldr	x8, [x20, #0x10]
0000000000439908	str	x8, [sp, #0x10]
000000000043990c	b	0x43991c
0000000000439910	ldp	x1, x2, [x20]
0000000000439914	mov	x0, sp
0000000000439918	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000043991c	strb	w22, [sp, #0x18]
0000000000439920	ldp	x8, x9, [x21, #0x8]
0000000000439924	cmp	x8, x9
0000000000439928	b.eq	0x43993c
000000000043992c	mov	x1, sp
0000000000439930	mov	x0, x21
0000000000439934	bl	__ZNSt3__16vectorINS_4pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEbEENS5_IS8_EEE22__construct_one_at_endB8ue170006IJRKS8_EEEvDpOT_
0000000000439938	b	0x439948
000000000043993c	mov	x1, sp
0000000000439940	mov	x0, x21
0000000000439944	bl	__ZNSt3__16vectorINS_4pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEbEENS5_IS8_EEE21__push_back_slow_pathIRKS8_EEvOT_
0000000000439948	ldrsb	w8, [x20, #0x17]
000000000043994c	ldr	x9, [x20]
0000000000439950	cmp	w8, #0x0
0000000000439954	csel	x0, x9, x20, lt
0000000000439958	mov	x1, x19
000000000043995c	bl	__Z11SetPrefBoolPKcb
0000000000439960	ldrsb	w8, [sp, #0x17]
0000000000439964	tbz	w8, #0x1f, 0x439970
0000000000439968	ldr	x0, [sp]
000000000043996c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000439970	ldp	x29, x30, [sp, #0x40]
0000000000439974	ldp	x20, x19, [sp, #0x30]
0000000000439978	ldp	x22, x21, [sp, #0x20]
000000000043997c	add	sp, sp, #0x50
0000000000439980	ret
0000000000439984	mov	x19, x0
0000000000439988	ldrsb	w8, [sp, #0x17]
000000000043998c	tbz	w8, #0x1f, 0x439998
0000000000439990	ldr	x0, [sp]
0000000000439994	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000439998	mov	x0, x19
000000000043999c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SaveAndRestoreBoolPreferences::~SaveAndRestoreBoolPreferences()`

- **符号原名**：`__ZN29SaveAndRestoreBoolPreferencesD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
00000000004399a0	sub	sp, sp, #0x30
00000000004399a4	stp	x20, x19, [sp, #0x10]
00000000004399a8	stp	x29, x30, [sp, #0x20]
00000000004399ac	add	x29, sp, #0x20
00000000004399b0	mov	x19, x0
00000000004399b4	ldr	x8, [x0, #0x8]
00000000004399b8	sub	x20, x8, #0x20
00000000004399bc	add	x8, x20, #0x20
00000000004399c0	ldr	x9, [x19]
00000000004399c4	cmp	x8, x9
00000000004399c8	b.eq	0x4399ec
00000000004399cc	ldursb	w8, [x8, #-0x9]
00000000004399d0	mov	x0, x20
00000000004399d4	tbz	w8, #0x1f, 0x4399dc
00000000004399d8	ldr	x0, [x20]
00000000004399dc	ldrb	w1, [x20, #0x18]
00000000004399e0	sub	x20, x20, #0x20
00000000004399e4	bl	__Z11SetPrefBoolPKcb
00000000004399e8	b	0x4399bc
00000000004399ec	str	x19, [sp, #0x8]
00000000004399f0	add	x0, sp, #0x8
00000000004399f4	bl	__ZNSt3__16vectorINS_4pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEbEENS5_IS8_EEE16__destroy_vectorclB8ue170006Ev
00000000004399f8	mov	x0, x19
00000000004399fc	ldp	x29, x30, [sp, #0x20]
0000000000439a00	ldp	x20, x19, [sp, #0x10]
0000000000439a04	add	sp, sp, #0x30
0000000000439a08	ret
0000000000439a0c	bl	___clang_call_terminate
```

