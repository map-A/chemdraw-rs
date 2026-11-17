# 类反汇编规范：`Target_DB`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Target_DB::UseMst_Target(ccAbasTargetInfo const&, ccSearchOptions const&, bool, bool, bool)` | 55 | Complex |
| `Target_DB::~Target_DB()` | 1 | Trivial/Inline |
| `Target_DB::~Target_DB()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Target_DB::UseMst_Target(ccAbasTargetInfo const&, ccSearchOptions const&, bool, bool, bool)`

- **符号原名**：`__ZN9Target_DB13UseMst_TargetERK16ccAbasTargetInfoRK15ccSearchOptionsbbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：55 行

```asm
00000000005f2860	stp	x26, x25, [sp, #-0x50]!
00000000005f2864	stp	x24, x23, [sp, #0x10]
00000000005f2868	stp	x22, x21, [sp, #0x20]
00000000005f286c	stp	x20, x19, [sp, #0x30]
00000000005f2870	stp	x29, x30, [sp, #0x40]
00000000005f2874	add	x29, sp, #0x40
00000000005f2878	mov	x19, x5
00000000005f287c	mov	x20, x4
00000000005f2880	mov	x21, x3
00000000005f2884	mov	x22, x2
00000000005f2888	mov	x24, x1
00000000005f288c	mov	x23, x0
00000000005f2890	ldr	x25, [x0, #0x118]
00000000005f2894	cbz	x25, 0x5f28c8
00000000005f2898	adrp	x1, 987 ; 0x9cd000
00000000005f289c	add	x1, x1, #0x848
00000000005f28a0	adrp	x2, 987 ; 0x9cd000
00000000005f28a4	add	x2, x2, #0x858
00000000005f28a8	mov	x0, x25
00000000005f28ac	mov	x3, #0x0
00000000005f28b0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000005f28b4	cbnz	x0, 0x5f28e0
00000000005f28b8	ldr	x8, [x25]
00000000005f28bc	ldr	x8, [x8, #0x220]
00000000005f28c0	mov	x0, x25
00000000005f28c4	blr	x8
00000000005f28c8	str	xzr, [x23, #0x118]
00000000005f28cc	mov	w0, #0x4b0
00000000005f28d0	bl	0x889298 ; symbol stub for: __Znwm
00000000005f28d4	mov	x25, x0
00000000005f28d8	bl	__ZN9MstSourceC2Ev
00000000005f28dc	str	x25, [x23, #0x118]
00000000005f28e0	mov	x0, x25
00000000005f28e4	mov	x1, x24
00000000005f28e8	mov	x2, x22
00000000005f28ec	mov	x3, x21
00000000005f28f0	bl	__ZN9MstSource7UseMStgERK16ccAbasTargetInfoRK15ccSearchOptionsb
00000000005f28f4	mov	x0, x23
00000000005f28f8	mov	x1, x22
00000000005f28fc	mov	x2, x21
00000000005f2900	mov	x3, x20
00000000005f2904	mov	x4, x19
00000000005f2908	bl	__ZN13Target_Common25InitializeAfterGainTargetERK15ccSearchOptionsbbb
00000000005f290c	mov	w0, #0x1
00000000005f2910	ldp	x29, x30, [sp, #0x40]
00000000005f2914	ldp	x20, x19, [sp, #0x30]
00000000005f2918	ldp	x22, x21, [sp, #0x20]
00000000005f291c	ldp	x24, x23, [sp, #0x10]
00000000005f2920	ldp	x26, x25, [sp], #0x50
00000000005f2924	ret
00000000005f2928	mov	x19, x0
00000000005f292c	mov	x0, x25
00000000005f2930	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005f2934	mov	x0, x19
00000000005f2938	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Target_DB::~Target_DB()`

- **符号原名**：`__ZN9Target_DBD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000608be8	stp	x29, x30, [sp, #-0x10]!
0000000000608bec	mov	x29, sp
0000000000608bf0	bl	__ZN13Target_CommonD2Ev
0000000000608bf4	ldp	x29, x30, [sp], #0x10
0000000000608bf8	b	0x889280 ; symbol stub for: __ZdlPv
```

