# 类反汇编规范：`UndoChangeSpline`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoChangeSpline::UndoChangeSpline(CDSpline*)` | 31 | Medium |
| `UndoChangeSpline::UndoChangeSpline(CDSpline*)` | 1 | Trivial/Inline |
| `UndoChangeSpline::Perform()` | 32 | Medium |
| `UndoChangeSpline::~UndoChangeSpline()` | 1 | Trivial/Inline |
| `UndoChangeSpline::~UndoChangeSpline()` | 5 | Medium |
| `UndoChangeSpline::~UndoChangeSpline()` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoChangeSpline::Perform()`

- **符号原名**：`__ZN16UndoChangeSpline7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
000000000009a99c	stp	x22, x21, [sp, #-0x30]!
000000000009a9a0	stp	x20, x19, [sp, #0x10]
000000000009a9a4	stp	x29, x30, [sp, #0x20]
000000000009a9a8	add	x29, sp, #0x20
000000000009a9ac	mov	x19, x0
000000000009a9b0	ldr	x20, [x0, #0x18]
000000000009a9b4	mov	w0, #0x38
000000000009a9b8	bl	0x5759bc ; symbol stub for: __Znwm
000000000009a9bc	mov	x21, x0
000000000009a9c0	mov	x1, x20
000000000009a9c4	bl	__ZN16UndoChangeSplineC2EP8CDSpline
000000000009a9c8	ldr	x8, [x20]
000000000009a9cc	ldr	x8, [x8, #0x1c8]
000000000009a9d0	mov	x0, x20
000000000009a9d4	mov	x1, x21
000000000009a9d8	mov	w2, #0x1
000000000009a9dc	blr	x8
000000000009a9e0	ldr	x0, [x19, #0x18]
000000000009a9e4	add	x1, x19, #0x20
000000000009a9e8	bl	__ZN8CDSpline9SetPointsERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE
000000000009a9ec	ldr	x0, [x19, #0x18]
000000000009a9f0	ldr	x8, [x0]
000000000009a9f4	ldr	x1, [x8, #0xb0]
000000000009a9f8	ldp	x29, x30, [sp, #0x20]
000000000009a9fc	ldp	x20, x19, [sp, #0x10]
000000000009aa00	ldp	x22, x21, [sp], #0x30
000000000009aa04	br	x1
000000000009aa08	mov	x19, x0
000000000009aa0c	mov	x0, x21
000000000009aa10	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009aa14	mov	x0, x19
000000000009aa18	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoChangeSpline::UndoChangeSpline(CDSpline*)`

- **符号原名**：`__ZN16UndoChangeSplineC2EP8CDSpline`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
000000000009a91c	stp	x20, x19, [sp, #-0x20]!
000000000009a920	stp	x29, x30, [sp, #0x10]
000000000009a924	add	x29, sp, #0x10
000000000009a928	mov	x20, x1
000000000009a92c	mov	x19, x0
000000000009a930	ldr	x8, [x1, #0x70]
000000000009a934	ldr	x1, [x8, #0x8]
000000000009a938	mov	w2, #0xd9
000000000009a93c	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000009a940	adrp	x8, 1510 ; 0x680000
000000000009a944	add	x8, x8, #0x338
000000000009a948	str	x8, [x0]
000000000009a94c	str	x20, [x0, #0x18]
000000000009a950	stp	xzr, xzr, [x0, #0x28]
000000000009a954	str	xzr, [x0, #0x20]!
000000000009a958	ldp	x1, x2, [x20, #0x148]
000000000009a95c	sub	x8, x2, x1
000000000009a960	asr	x8, x8, #3
000000000009a964	mov	x9, #-0x5555555555555556
000000000009a968	movk	x9, #0xaaab
000000000009a96c	mul	x3, x8, x9
000000000009a970	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
000000000009a974	mov	x0, x19
000000000009a978	ldp	x29, x30, [sp, #0x10]
000000000009a97c	ldp	x20, x19, [sp], #0x20
000000000009a980	ret
000000000009a984	mov	x20, x0
000000000009a988	mov	x0, x19
000000000009a98c	bl	__ZN11UndoCommandD2Ev
000000000009a990	mov	x0, x20
000000000009a994	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoChangeSpline::~UndoChangeSpline()`

- **符号原名**：`__ZN16UndoChangeSplineD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
000000000009b358	stp	x20, x19, [sp, #-0x20]!
000000000009b35c	stp	x29, x30, [sp, #0x10]
000000000009b360	add	x29, sp, #0x10
000000000009b364	mov	x19, x0
000000000009b368	adrp	x8, 1509 ; 0x680000
000000000009b36c	add	x8, x8, #0x338
000000000009b370	str	x8, [x0]
000000000009b374	ldr	x0, [x0, #0x20]
000000000009b378	cbz	x0, 0x9b384
000000000009b37c	str	x0, [x19, #0x28]
000000000009b380	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009b384	mov	x0, x19
000000000009b388	ldp	x29, x30, [sp, #0x10]
000000000009b38c	ldp	x20, x19, [sp], #0x20
000000000009b390	b	__ZN11UndoCommandD2Ev
```

### `UndoChangeSpline::~UndoChangeSpline()`

- **符号原名**：`__ZN16UndoChangeSplineD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000009b138	stp	x29, x30, [sp, #-0x10]!
000000000009b13c	mov	x29, sp
000000000009b140	bl	__ZN16UndoChangeSplineD2Ev
000000000009b144	ldp	x29, x30, [sp], #0x10
000000000009b148	b	0x5759a4 ; symbol stub for: __ZdlPv
```

