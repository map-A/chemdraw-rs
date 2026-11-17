# 类反汇编规范：`Presenter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Presenter::Presenter()` | 5 | Medium |
| `Presenter::Presenter()` | 5 | Medium |
| `Presenter::~Presenter()` | 1 | Trivial/Inline |
| `Presenter::~Presenter()` | 1 | Trivial/Inline |
| `Presenter::~Presenter()` | 1 | Trivial/Inline |
| `Presenter::SetDocument(DocumentMac*)` | 18 | Medium |
| `Presenter::SetPage(Page*)` | 7 | Medium |
| `Presenter::SetObjects(CdSelection const&)` | 6 | Medium |
| `Presenter::GetObjects() const` | 41 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Presenter::GetObjects() const`

- **符号原名**：`__ZNK9Presenter10GetObjectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
0000000000467f14	stp	x20, x19, [sp, #-0x20]!
0000000000467f18	stp	x29, x30, [sp, #0x10]
0000000000467f1c	add	x29, sp, #0x10
0000000000467f20	ldr	x0, [x0, #0x18]
0000000000467f24	cbnz	x0, 0x467f40
0000000000467f28	adrp	x8, 619 ; 0x6d2000
0000000000467f2c	add	x8, x8, #0x830
0000000000467f30	ldaprb	w8, [x8]
0000000000467f34	tbz	w8, #0x0, 0x467f4c
0000000000467f38	adrp	x0, 619 ; 0x6d2000
0000000000467f3c	add	x0, x0, #0x5f8
0000000000467f40	ldp	x29, x30, [sp, #0x10]
0000000000467f44	ldp	x20, x19, [sp], #0x20
0000000000467f48	ret
0000000000467f4c	adrp	x0, 619 ; 0x6d2000
0000000000467f50	add	x0, x0, #0x830
0000000000467f54	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
0000000000467f58	cbz	w0, 0x467f38
0000000000467f5c	adrp	x0, 619 ; 0x6d2000
0000000000467f60	add	x0, x0, #0x5f8
0000000000467f64	mov	x1, #0x0
0000000000467f68	bl	__ZN16CdEmptySelectionC1EP4Page
0000000000467f6c	adrp	x0, -272 ; 0x357000
0000000000467f70	add	x0, x0, #0x620
0000000000467f74	adrp	x19, 619 ; 0x6d2000
0000000000467f78	add	x19, x19, #0x5f8
0000000000467f7c	adrp	x2, -1127 ; 0x0
0000000000467f80	add	x2, x2, #0x0
0000000000467f84	mov	x1, x19
0000000000467f88	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
0000000000467f8c	adrp	x0, 619 ; 0x6d2000
0000000000467f90	add	x0, x0, #0x830
0000000000467f94	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
0000000000467f98	mov	x0, x19
0000000000467f9c	b	0x467f40
0000000000467fa0	mov	x19, x0
0000000000467fa4	adrp	x0, 619 ; 0x6d2000
0000000000467fa8	add	x0, x0, #0x830
0000000000467fac	bl	0x575a28 ; symbol stub for: ___cxa_guard_abort
0000000000467fb0	mov	x0, x19
0000000000467fb4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Presenter::SetDocument(DocumentMac*)`

- **符号原名**：`__ZN9Presenter11SetDocumentEP11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
0000000000467e98	stp	x20, x19, [sp, #-0x20]!
0000000000467e9c	stp	x29, x30, [sp, #0x10]
0000000000467ea0	add	x29, sp, #0x10
0000000000467ea4	mov	x19, x0
0000000000467ea8	str	x1, [x0, #0x8]
0000000000467eac	cbz	x1, 0x467ed4
0000000000467eb0	mov	x0, x1
0000000000467eb4	bl	__ZN12DocumentBase11GetMainPageEv
0000000000467eb8	str	x0, [x19, #0x10]
0000000000467ebc	cbz	x0, 0x467ec8
0000000000467ec0	add	x8, x0, #0x2b8
0000000000467ec4	str	x8, [x19, #0x18]
0000000000467ec8	ldp	x29, x30, [sp, #0x10]
0000000000467ecc	ldp	x20, x19, [sp], #0x20
0000000000467ed0	ret
0000000000467ed4	ldr	x0, [x19, #0x10]
0000000000467ed8	cbnz	x0, 0x467ec0
0000000000467edc	b	0x467ec8
```

### `Presenter::SetPage(Page*)`

- **符号原名**：`__ZN9Presenter7SetPageEP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
0000000000467ee0	str	x1, [x0, #0x10]
0000000000467ee4	cbz	x1, 0x467ef8
0000000000467ee8	ldr	x8, [x1, #0x8]
0000000000467eec	str	x8, [x0, #0x8]
0000000000467ef0	add	x8, x1, #0x2b8
0000000000467ef4	str	x8, [x0, #0x18]
0000000000467ef8	ret
```

### `Presenter::SetObjects(CdSelection const&)`

- **符号原名**：`__ZN9Presenter10SetObjectsERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
0000000000467efc	ldr	x8, [x1, #0x10]
0000000000467f00	stp	x8, x1, [x0, #0x10]
0000000000467f04	cbz	x8, 0x467f10
0000000000467f08	ldr	x8, [x8, #0x8]
0000000000467f0c	str	x8, [x0, #0x8]
0000000000467f10	ret
```

### `Presenter::Presenter()`

- **符号原名**：`__ZN9PresenterC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000467e64	adrp	x8, 577 ; 0x6a8000
0000000000467e68	add	x8, x8, #0x820
0000000000467e6c	stp	x8, xzr, [x0]
0000000000467e70	stp	xzr, xzr, [x0, #0x10]
0000000000467e74	ret
```

### `Presenter::Presenter()`

- **符号原名**：`__ZN9PresenterC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000467e78	adrp	x8, 577 ; 0x6a8000
0000000000467e7c	add	x8, x8, #0x820
0000000000467e80	stp	x8, xzr, [x0]
0000000000467e84	stp	xzr, xzr, [x0, #0x10]
0000000000467e88	ret
```

