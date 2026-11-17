# 类反汇编规范：`CDXMLGenerator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXMLGenerator::CDXMLGenerator()` | 1 | Trivial/Inline |
| `CDXMLGenerator::CDXMLGenerator()` | 1 | Trivial/Inline |
| `CDXMLGenerator::GetCDXMLForSelection(CdSelection const&) const` | 111 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXMLGenerator::GetCDXMLForSelection(CdSelection const&) const`

- **符号原名**：`__ZNK14CDXMLGenerator20GetCDXMLForSelectionERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：111 行

```asm
00000000004d7288	sub	sp, sp, #0x180
00000000004d728c	stp	x28, x27, [sp, #0x140]
00000000004d7290	stp	x22, x21, [sp, #0x150]
00000000004d7294	stp	x20, x19, [sp, #0x160]
00000000004d7298	stp	x29, x30, [sp, #0x170]
00000000004d729c	add	x29, sp, #0x170
00000000004d72a0	mov	x0, x1
00000000004d72a4	mov	x19, x8
00000000004d72a8	bl	__ZNK11CdSelection20GetCDXDocumentObjectEv
00000000004d72ac	mov	x20, x0
00000000004d72b0	add	x0, sp, #0x38
00000000004d72b4	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000004d72b8	adrp	x1, 318 ; 0x615000
00000000004d72bc	add	x1, x1, #0x99a ; literal pool for: "<?xml version=\"1.0\" encoding=\"UTF-8\" ?>"
00000000004d72c0	add	x0, sp, #0x38
00000000004d72c4	mov	w2, #0x27
00000000004d72c8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004d72cc	mov	x21, x0
00000000004d72d0	add	x22, sp, #0x20
00000000004d72d4	add	x8, sp, #0x20
00000000004d72d8	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000004d72dc	ldrb	w8, [sp, #0x37]
00000000004d72e0	sxtb	w9, w8
00000000004d72e4	ldp	x10, x11, [sp, #0x20]
00000000004d72e8	cmp	w9, #0x0
00000000004d72ec	csel	x1, x10, x22, lt
00000000004d72f0	csel	x2, x11, x8, lt
00000000004d72f4	mov	x0, x21
00000000004d72f8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004d72fc	adrp	x1, 318 ; 0x615000
00000000004d7300	add	x1, x1, #0x9c2 ; literal pool for: "<!DOCTYPE CDXML SYSTEM \"https://static.chemistry.revvitycloud.com/cdxml/CDXML.dtd\" >"
00000000004d7304	mov	w2, #0x54
00000000004d7308	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004d730c	mov	x21, x0
00000000004d7310	add	x22, sp, #0x8
00000000004d7314	add	x8, sp, #0x8
00000000004d7318	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000004d731c	ldrb	w8, [sp, #0x1f]
00000000004d7320	sxtb	w9, w8
00000000004d7324	ldp	x10, x11, [sp, #0x8]
00000000004d7328	cmp	w9, #0x0
00000000004d732c	csel	x1, x10, x22, lt
00000000004d7330	csel	x2, x11, x8, lt
00000000004d7334	mov	x0, x21
00000000004d7338	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004d733c	ldrsb	w8, [sp, #0x1f]
00000000004d7340	tbz	w8, #0x1f, 0x4d734c
00000000004d7344	ldr	x0, [sp, #0x8]
00000000004d7348	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d734c	ldrsb	w8, [sp, #0x37]
00000000004d7350	tbz	w8, #0x1f, 0x4d735c
00000000004d7354	ldr	x0, [sp, #0x20]
00000000004d7358	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d735c	add	x21, sp, #0x38
00000000004d7360	str	x21, [sp, #0x20]
00000000004d7364	add	x1, sp, #0x20
00000000004d7368	mov	x0, x20
00000000004d736c	bl	0x57529c ; symbol stub for: __ZNK9CDXObject8XMLWriteER11XMLDataSink
00000000004d7370	add	x20, x21, #0x8
00000000004d7374	mov	x8, x19
00000000004d7378	mov	x0, x20
00000000004d737c	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000004d7380	adrp	x19, 419 ; 0x67a000
00000000004d7384	ldr	x19, [x19, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004d7388	ldr	x8, [x19]
00000000004d738c	str	x8, [sp, #0x38]
00000000004d7390	ldr	x9, [x19, #0x18]
00000000004d7394	ldur	x8, [x8, #-0x18]
00000000004d7398	add	x21, sp, #0x38
00000000004d739c	str	x9, [x21, x8]
00000000004d73a0	adrp	x8, 419 ; 0x67a000
00000000004d73a4	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004d73a8	add	x8, x8, #0x10
00000000004d73ac	str	x8, [sp, #0x40]
00000000004d73b0	ldrsb	w8, [sp, #0x97]
00000000004d73b4	tbz	w8, #0x1f, 0x4d73c0
00000000004d73b8	ldr	x0, [sp, #0x80]
00000000004d73bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d73c0	mov	x0, x20
00000000004d73c4	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000004d73c8	add	x1, x19, #0x8
00000000004d73cc	add	x0, sp, #0x38
00000000004d73d0	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000004d73d4	add	x0, x21, #0x70
00000000004d73d8	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000004d73dc	ldp	x29, x30, [sp, #0x170]
00000000004d73e0	ldp	x20, x19, [sp, #0x160]
00000000004d73e4	ldp	x22, x21, [sp, #0x150]
00000000004d73e8	ldp	x28, x27, [sp, #0x140]
00000000004d73ec	add	sp, sp, #0x180
00000000004d73f0	ret
00000000004d73f4	mov	x19, x0
00000000004d73f8	ldrsb	w8, [sp, #0x1f]
00000000004d73fc	tbz	w8, #0x1f, 0x4d7424
00000000004d7400	ldr	x0, [sp, #0x8]
00000000004d7404	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d7408	b	0x4d7424
00000000004d740c	b	0x4d7420
00000000004d7410	b	0x4d7418
00000000004d7414	b	0x4d7418
00000000004d7418	mov	x19, x0
00000000004d741c	b	0x4d7434
00000000004d7420	mov	x19, x0
00000000004d7424	ldrsb	w8, [sp, #0x37]
00000000004d7428	tbz	w8, #0x1f, 0x4d7434
00000000004d742c	ldr	x0, [sp, #0x20]
00000000004d7430	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d7434	add	x0, sp, #0x38
00000000004d7438	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000004d743c	mov	x0, x19
00000000004d7440	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

