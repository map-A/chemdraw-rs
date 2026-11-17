# 类反汇编规范：`cceEdge`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceEdge::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const` | 71 | Complex |
| `cceEdge::~cceEdge()` | 16 | Medium |
| `cceEdge::~cceEdge()` | 16 | Medium |
| `cceEdge::GetType() const` | 2 | Trivial/Inline |
| `cceEdge::GetTypePlusBases() const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceEdge::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const`

- **符号原名**：`__ZNK7cceEdge4DumpEmRNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
00000000000c5210	sub	sp, sp, #0x50
00000000000c5214	stp	x22, x21, [sp, #0x20]
00000000000c5218	stp	x20, x19, [sp, #0x30]
00000000000c521c	stp	x29, x30, [sp, #0x40]
00000000000c5220	add	x29, sp, #0x40
00000000000c5224	mov	x21, x3
00000000000c5228	mov	x19, x2
00000000000c522c	mov	x20, x0
00000000000c5230	add	x22, sp, #0x8
00000000000c5234	add	x0, sp, #0x8
00000000000c5238	mov	w2, #0x20
00000000000c523c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
00000000000c5240	ldrb	w8, [sp, #0x1f]
00000000000c5244	sxtb	w9, w8
00000000000c5248	ldp	x10, x11, [sp, #0x8]
00000000000c524c	cmp	w9, #0x0
00000000000c5250	csel	x1, x10, x22, lt
00000000000c5254	csel	x2, x11, x8, lt
00000000000c5258	mov	x0, x19
00000000000c525c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c5260	adrp	x1, 2131 ; 0x918000
00000000000c5264	add	x1, x1, #0xfe4 ; literal pool for: "Edge: "
00000000000c5268	mov	w2, #0x6
00000000000c526c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c5270	mov	x8, x20
00000000000c5274	ldr	x9, [x8, #0x8]!
00000000000c5278	ldrb	w10, [x8, #0x17]
00000000000c527c	sxtb	w11, w10
00000000000c5280	ldr	x12, [x8, #0x8]
00000000000c5284	cmp	w11, #0x0
00000000000c5288	csel	x1, x9, x8, lt
00000000000c528c	csel	x2, x12, x10, lt
00000000000c5290	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c5294	tbnz	w21, #0x0, 0xc52ec
00000000000c5298	ldr	x0, [x20, #0x28]
00000000000c529c	cbz	x0, 0xc52b8
00000000000c52a0	ldr	x8, [x0]
00000000000c52a4	ldr	x8, [x8, #0x20]
00000000000c52a8	mov	x1, #0x0
00000000000c52ac	mov	x2, x19
00000000000c52b0	mov	w3, #0x1
00000000000c52b4	blr	x8
00000000000c52b8	adrp	x1, 2131 ; 0x918000
00000000000c52bc	add	x1, x1, #0xfeb ; literal pool for: " --- "
00000000000c52c0	mov	x0, x19
00000000000c52c4	mov	w2, #0x5
00000000000c52c8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c52cc	ldr	x0, [x20, #0x30]
00000000000c52d0	cbz	x0, 0xc52ec
00000000000c52d4	ldr	x8, [x0]
00000000000c52d8	ldr	x8, [x8, #0x20]
00000000000c52dc	mov	x1, #0x0
00000000000c52e0	mov	x2, x19
00000000000c52e4	mov	w3, #0x1
00000000000c52e8	blr	x8
00000000000c52ec	ldrsb	w8, [sp, #0x1f]
00000000000c52f0	tbz	w8, #0x1f, 0xc52fc
00000000000c52f4	ldr	x0, [sp, #0x8]
00000000000c52f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c52fc	ldp	x29, x30, [sp, #0x40]
00000000000c5300	ldp	x20, x19, [sp, #0x30]
00000000000c5304	ldp	x22, x21, [sp, #0x20]
00000000000c5308	add	sp, sp, #0x50
00000000000c530c	ret
00000000000c5310	mov	x19, x0
00000000000c5314	ldrsb	w8, [sp, #0x1f]
00000000000c5318	tbz	w8, #0x1f, 0xc5324
00000000000c531c	ldr	x0, [sp, #0x8]
00000000000c5320	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c5324	mov	x0, x19
00000000000c5328	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceEdge::~cceEdge()`

- **符号原名**：`__ZN7cceEdgeD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000000c532c	stp	x20, x19, [sp, #-0x20]!
00000000000c5330	stp	x29, x30, [sp, #0x10]
00000000000c5334	add	x29, sp, #0x10
00000000000c5338	mov	x19, x0
00000000000c533c	adrp	x8, 2297 ; 0x9be000
00000000000c5340	add	x8, x8, #0x38
00000000000c5344	add	x8, x8, #0x10
00000000000c5348	str	x8, [x0]
00000000000c534c	ldrsb	w8, [x0, #0x1f]
00000000000c5350	tbz	w8, #0x1f, 0xc535c
00000000000c5354	ldr	x0, [x19, #0x8]
00000000000c5358	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c535c	mov	x0, x19
00000000000c5360	ldp	x29, x30, [sp, #0x10]
00000000000c5364	ldp	x20, x19, [sp], #0x20
00000000000c5368	ret
```

### `cceEdge::~cceEdge()`

- **符号原名**：`__ZN7cceEdgeD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000000c536c	stp	x20, x19, [sp, #-0x20]!
00000000000c5370	stp	x29, x30, [sp, #0x10]
00000000000c5374	add	x29, sp, #0x10
00000000000c5378	mov	x19, x0
00000000000c537c	adrp	x8, 2297 ; 0x9be000
00000000000c5380	add	x8, x8, #0x38
00000000000c5384	add	x8, x8, #0x10
00000000000c5388	str	x8, [x0]
00000000000c538c	ldrsb	w8, [x0, #0x1f]
00000000000c5390	tbz	w8, #0x1f, 0xc539c
00000000000c5394	ldr	x0, [x19, #0x8]
00000000000c5398	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c539c	mov	x0, x19
00000000000c53a0	ldp	x29, x30, [sp, #0x10]
00000000000c53a4	ldp	x20, x19, [sp], #0x20
00000000000c53a8	b	0x889280 ; symbol stub for: __ZdlPv
```

