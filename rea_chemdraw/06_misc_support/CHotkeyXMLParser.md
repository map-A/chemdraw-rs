# 类反汇编规范：`CHotkeyXMLParser`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：29

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CHotkeyXMLParser::GetSharedParser()` | 152 | Complex |
| `CHotkeyXMLParser::CHotkeyXMLParser()` | 1 | Trivial/Inline |
| `CHotkeyXMLParser::CHotkeyXMLParser()` | 933 | Complex |
| `CHotkeyXMLParser::AddCommand(CHotkeyCommand*)` | 47 | Complex |
| `CHotkeyXMLParser::UpdateHotkeys()` | 296 | Complex |
| `CHotkeyXMLParser::LoadDefaultHotkeys()` | 5132 | Complex |
| `CHotkeyXMLParser::AddLegacyBiopolymerHotkeys()` | 2611 | Complex |
| `CHotkeyXMLParser::~CHotkeyXMLParser()` | 23 | Medium |
| `CHotkeyXMLParser::ClearHotkeys()` | 37 | Complex |
| `CHotkeyXMLParser::ClearCommands()` | 37 | Complex |
| `CHotkeyXMLParser::~CHotkeyXMLParser()` | 1 | Trivial/Inline |
| `CHotkeyXMLParser::~CHotkeyXMLParser()` | 5 | Medium |
| `CHotkeyXMLParser::GetCommand(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 130 | Complex |
| `CHotkeyXMLParser::AddHotkey(CHotkey*)` | 86 | Complex |
| `CHotkeyXMLParser::getAttributeID(char const*) const` | 19 | Medium |
| `CHotkeyXMLParser::GetAttributeValue(CDXObject*, int) const` | 23 | Medium |
| `CHotkeyXMLParser::GetHotkeysXMLFullPath()` | 55 | Complex |
| `CHotkeyXMLParser::GetHotkeysDTDFullPath()` | 55 | Complex |
| `CHotkeyXMLParser::GetHotkeys() const` | 88 | Complex |
| `CHotkeyXMLParser::GetHotkeys(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 127 | Complex |
| `CHotkeyXMLParser::FindHotkey(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 130 | Complex |
| `CHotkeyXMLParser::GetHotkey(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 174 | Complex |
| `CHotkeyXMLParser::IsHotkeyDefined(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 135 | Complex |
| `CHotkeyXMLParser::IsCommandDefined(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 135 | Complex |
| `CHotkeyXMLParser::RemoveHotkey(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 137 | Complex |
| `CHotkeyXMLParser::GetCommands(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 127 | Complex |
| `CHotkeyXMLParser::GetObjects() const` | 130 | Complex |
| `CHotkeyXMLParser::SaveHotkeysToXMLFile()` | 809 | Complex |
| `CHotkeyXMLParser::AddCommand(CHotkeyCommand*) (.cold.1)` | 8 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CHotkeyXMLParser::LoadDefaultHotkeys()`

- **符号原名**：`__ZN16CHotkeyXMLParser18LoadDefaultHotkeysEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5132 行

```asm
0000000000380f4c	sub	sp, sp, #0x80
0000000000380f50	stp	x22, x21, [sp, #0x50]
0000000000380f54	stp	x20, x19, [sp, #0x60]
0000000000380f58	stp	x29, x30, [sp, #0x70]
0000000000380f5c	add	x29, sp, #0x70
0000000000380f60	mov	x19, x0
0000000000380f64	bl	__ZN16CHotkeyXMLParser12ClearHotkeysEv
0000000000380f68	adrp	x1, 686 ; 0x62e000
0000000000380f6c	add	x1, x1, #0xbda ; literal pool for: "LABELTEXT"
0000000000380f70	add	x0, sp, #0x38
0000000000380f74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000380f78	adrp	x1, 686 ; 0x62e000
0000000000380f7c	add	x1, x1, #0xbe4 ; literal pool for: "Atom"
0000000000380f80	add	x0, sp, #0x20
0000000000380f84	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000380f88	add	x1, sp, #0x38
0000000000380f8c	add	x2, sp, #0x20
0000000000380f90	mov	x0, x19
0000000000380f94	bl	__ZNK16CHotkeyXMLParser10GetCommandERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000380f98	mov	x20, x0
0000000000380f9c	ldrsb	w8, [sp, #0x37]
0000000000380fa0	tbz	w8, #0x1f, 0x380fac
0000000000380fa4	ldr	x0, [sp, #0x20]
0000000000380fa8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000380fac	ldrsb	w8, [sp, #0x4f]
0000000000380fb0	tbnz	w8, #0x1f, 0x380fbc
0000000000380fb4	cbnz	x20, 0x381054
0000000000380fb8	b	0x380fc8
0000000000380fbc	ldr	x0, [sp, #0x38]
0000000000380fc0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000380fc4	cbnz	x20, 0x381054
0000000000380fc8	mov	w0, #0x48
0000000000380fcc	bl	0x5759bc ; symbol stub for: __Znwm
0000000000380fd0	mov	x20, x0
0000000000380fd4	adrp	x1, 686 ; 0x62e000
0000000000380fd8	add	x1, x1, #0xbda ; literal pool for: "LABELTEXT"
0000000000380fdc	add	x0, sp, #0x38
0000000000380fe0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000380fe4	adrp	x1, 686 ; 0x62e000
0000000000380fe8	add	x1, x1, #0xbe4 ; literal pool for: "Atom"
0000000000380fec	add	x0, sp, #0x20
0000000000380ff0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000380ff4	adrp	x1, 686 ; 0x62e000
0000000000380ff8	add	x1, x1, #0xec3 ; literal pool for: "Atom Labeling"
0000000000380ffc	add	x0, sp, #0x8
0000000000381000	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000381004	add	x1, sp, #0x38
0000000000381008	add	x2, sp, #0x20
000000000038100c	add	x3, sp, #0x8
0000000000381010	mov	x0, x20
0000000000381014	bl	__ZN14CHotkeyCommandC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_
0000000000381018	ldrsb	w8, [sp, #0x1f]
000000000038101c	tbz	w8, #0x1f, 0x381028
0000000000381020	ldr	x0, [sp, #0x8]
0000000000381024	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000381028	ldrsb	w8, [sp, #0x37]
000000000038102c	tbz	w8, #0x1f, 0x381038
0000000000381030	ldr	x0, [sp, #0x20]
0000000000381034	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000381038	ldrsb	w8, [sp, #0x4f]
000000000038103c	tbz	w8, #0x1f, 0x381048
0000000000381040	ldr	x0, [sp, #0x38]
0000000000381044	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000381048	mov	x0, x19
000000000038104c	mov	x1, x20
0000000000381050	bl	__ZN16CHotkeyXMLParser10AddCommandEP14CHotkeyCommand
0000000000381054	mov	w0, #0x50
0000000000381058	bl	0x5759bc ; symbol stub for: __Znwm
000000000038105c	mov	x21, x0
0000000000381060	adrp	x1, 661 ; 0x616000
0000000000381064	add	x1, x1, #0xd80 ; literal pool for: "A"
0000000000381068	add	x0, sp, #0x38
000000000038106c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000381070	adrp	x1, 678 ; 0x627000
0000000000381074	add	x1, x1, #0xdb4 ; literal pool for: "Ac"
0000000000381078	add	x0, sp, #0x20
000000000038107c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000381080	adrp	x1, 685 ; 0x62e000
0000000000381084	add	x1, x1, #0xec3 ; literal pool for: "Atom Labeling"
0000000000381088	add	x0, sp, #0x8
000000000038108c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000381090	mov	w22, #0x1
0000000000381094	add	x1, sp, #0x38
0000000000381098	add	x3, sp, #0x20
000000000038109c	add	x4, sp, #0x8
00000000003810a0	mov	x0, x21
00000000003810a4	mov	x2, x20
00000000003810a8	bl	__ZN7CHotkeyC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP14CHotkeyCommandS8_S8_
00000000003810ac	mov	w22, #0x0
00000000003810b0	mov	x0, x19
00000000003810b4	mov	x1, x21
00000000003810b8	bl	__ZN16CHotkeyXMLParser9AddHotkeyEP7CHotkey
00000000003810bc	ldrsb	w8, [sp, #0x1f]
00000000003810c0	tbz	w8, #0x1f, 0x3810cc
00000000003810c4	ldr	x0, [sp, #0x8]
00000000003810c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003810cc	ldrsb	w8, [sp, #0x37]
00000000003810d0	tbz	w8, #0x1f, 0x3810dc
00000000003810d4	ldr	x0, [sp, #0x20]
00000000003810d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003810dc	ldrsb	w8, [sp, #0x4f]
00000000003810e0	tbz	w8, #0x1f, 0x3810ec
00000000003810e4	ldr	x0, [sp, #0x38]
00000000003810e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003810ec	mov	w0, #0x50
00000000003810f0	bl	0x5759bc ; symbol stub for: __Znwm
00000000003810f4	mov	x21, x0
00000000003810f8	adrp	x1, 675 ; 0x624000
00000000003810fc	add	x1, x1, #0xf43 ; literal pool for: "b"
0000000000381100	add	x0, sp, #0x38
0000000000381104	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000381108	adrp	x1, 665 ; 0x61a000
000000000038110c	add	x1, x1, #0xebf ; literal pool for: "Br"
0000000000381110	add	x0, sp, #0x20
0000000000381114	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000381118	adrp	x1, 685 ; 0x62e000
000000000038111c	add	x1, x1, #0xec3 ; literal pool for: "Atom Labeling"
0000000000381120	add	x0, sp, #0x8
0000000000381124	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000381128	mov	w22, #0x1
000000000038112c	add	x1, sp, #0x38
0000000000381130	add	x3, sp, #0x20
0000000000381134	add	x4, sp, #0x8
0000000000381138	mov	x0, x21
000000000038113c	mov	x2, x20
0000000000381140	bl	__ZN7CHotkeyC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP14CHotkeyCommandS8_S8_
0000000000381144	mov	w22, #0x0
0000000000381148	mov	x0, x19
000000000038114c	mov	x1, x21
0000000000381150	bl	__ZN16CHotkeyXMLParser9AddHotkeyEP7CHotkey
0000000000381154	ldrsb	w8, [sp, #0x1f]
0000000000381158	tbz	w8, #0x1f, 0x381164
000000000038115c	ldr	x0, [sp, #0x8]
0000000000381160	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000381164	ldrsb	w8, [sp, #0x37]
0000000000381168	tbz	w8, #0x1f, 0x381174
000000000038116c	ldr	x0, [sp, #0x20]
0000000000381170	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000381174	ldrsb	w8, [sp, #0x4f]
0000000000381178	tbz	w8, #0x1f, 0x381184
000000000038117c	ldr	x0, [sp, #0x38]
0000000000381180	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000381184	mov	w0, #0x50
0000000000381188	bl	0x5759bc ; symbol stub for: __Znwm
000000000038118c	mov	x21, x0
0000000000381190	adrp	x1, 675 ; 0x624000
0000000000381194	add	x1, x1, #0xf45 ; literal pool for: "B"
0000000000381198	add	x0, sp, #0x38
000000000038119c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003811a0	adrp	x1, 675 ; 0x624000
00000000003811a4	add	x1, x1, #0xf45 ; literal pool for: "B"
00000000003811a8	add	x0, sp, #0x20
00000000003811ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003811b0	adrp	x1, 685 ; 0x62e000
00000000003811b4	add	x1, x1, #0xec3 ; literal pool for: "Atom Labeling"
00000000003811b8	add	x0, sp, #0x8
00000000003811bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003811c0	mov	w22, #0x1
00000000003811c4	add	x1, sp, #0x38
00000000003811c8	add	x3, sp, #0x20
00000000003811cc	add	x4, sp, #0x8
00000000003811d0	mov	x0, x21
00000000003811d4	mov	x2, x20
00000000003811d8	bl	__ZN7CHotkeyC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP14CHotkeyCommandS8_S8_
00000000003811dc	mov	w22, #0x0
00000000003811e0	mov	x0, x19
00000000003811e4	mov	x1, x21
00000000003811e8	bl	__ZN16CHotkeyXMLParser9AddHotkeyEP7CHotkey
00000000003811ec	ldrsb	w8, [sp, #0x1f]
00000000003811f0	tbz	w8, #0x1f, 0x3811fc
00000000003811f4	ldr	x0, [sp, #0x8]
00000000003811f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003811fc	ldrsb	w8, [sp, #0x37]
0000000000381200	tbz	w8, #0x1f, 0x38120c
0000000000381204	ldr	x0, [sp, #0x20]
0000000000381208	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038120c	ldrsb	w8, [sp, #0x4f]
0000000000381210	tbz	w8, #0x1f, 0x38121c
0000000000381214	ldr	x0, [sp, #0x38]
0000000000381218	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038121c	mov	w0, #0x50
0000000000381220	bl	0x5759bc ; symbol stub for: __Znwm
0000000000381224	mov	x21, x0
0000000000381228	adrp	x1, 668 ; 0x61d000
000000000038122c	add	x1, x1, #0xeb ; literal pool for: "c"
0000000000381230	add	x0, sp, #0x38
0000000000381234	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000381238	adrp	x1, 660 ; 0x615000
000000000038123c	add	x1, x1, #0x989 ; literal pool for: "C"
0000000000381240	add	x0, sp, #0x20
0000000000381244	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000381248	adrp	x1, 685 ; 0x62e000
000000000038124c	add	x1, x1, #0xec3 ; literal pool for: "Atom Labeling"
0000000000381250	add	x0, sp, #0x8
0000000000381254	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000381258	mov	w22, #0x1
000000000038125c	add	x1, sp, #0x38
0000000000381260	add	x3, sp, #0x20
0000000000381264	add	x4, sp, #0x8
0000000000381268	mov	x0, x21
000000000038126c	mov	x2, x20
0000000000381270	bl	__ZN7CHotkeyC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP14CHotkeyCommandS8_S8_
0000000000381274	mov	w22, #0x0
0000000000381278	mov	x0, x19
000000000038127c	mov	x1, x21
0000000000381280	bl	__ZN16CHotkeyXMLParser9AddHotkeyEP7CHotkey
0000000000381284	ldrsb	w8, [sp, #0x1f]
0000000000381288	tbz	w8, #0x1f, 0x381294
000000000038128c	ldr	x0, [sp, #0x8]
0000000000381290	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000381294	ldrsb	w8, [sp, #0x37]
0000000000381298	tbz	w8, #0x1f, 0x3812a4
000000000038129c	ldr	x0, [sp, #0x20]
00000000003812a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003812a4	ldrsb	w8, [sp, #0x4f]
00000000003812a8	tbz	w8, #0x1f, 0x3812b4
00000000003812ac	ldr	x0, [sp, #0x38]
00000000003812b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003812b4	mov	w0, #0x50
00000000003812b8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003812bc	mov	x21, x0
00000000003812c0	adrp	x1, 660 ; 0x615000
00000000003812c4	add	x1, x1, #0x989 ; literal pool for: "C"
00000000003812c8	add	x0, sp, #0x38
00000000003812cc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003812d0	adrp	x1, 665 ; 0x61a000
00000000003812d4	add	x1, x1, #0xebc ; literal pool for: "Cl"
00000000003812d8	add	x0, sp, #0x20
00000000003812dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003812e0	adrp	x1, 685 ; 0x62e000
00000000003812e4	add	x1, x1, #0xec3 ; literal pool for: "Atom Labeling"
00000000003812e8	add	x0, sp, #0x8
00000000003812ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003812f0	mov	w22, #0x1
00000000003812f4	add	x1, sp, #0x38
00000000003812f8	add	x3, sp, #0x20
00000000003812fc	add	x4, sp, #0x8
0000000000381300	mov	x0, x21
0000000000381304	mov	x2, x20
0000000000381308	bl	__ZN7CHotkeyC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP14CHotkeyCommandS8_S8_
000000000038130c	mov	w22, #0x0
0000000000381310	mov	x0, x19
0000000000381314	mov	x1, x21
0000000000381318	bl	__ZN16CHotkeyXMLParser9AddHotkeyEP7CHotkey
000000000038131c	ldrsb	w8, [sp, #0x1f]
0000000000381320	tbz	w8, #0x1f, 0x38132c
0000000000381324	ldr	x0, [sp, #0x8]
0000000000381328	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038132c	ldrsb	w8, [sp, #0x37]
0000000000381330	tbz	w8, #0x1f, 0x38133c
; ... (truncated 4882 instructions)
```

### `CHotkeyXMLParser::AddLegacyBiopolymerHotkeys()`

- **符号原名**：`__ZN16CHotkeyXMLParser26AddLegacyBiopolymerHotkeysEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：2611 行

```asm
0000000000385f7c	sub	sp, sp, #0x80
0000000000385f80	stp	x22, x21, [sp, #0x50]
0000000000385f84	stp	x20, x19, [sp, #0x60]
0000000000385f88	stp	x29, x30, [sp, #0x70]
0000000000385f8c	add	x29, sp, #0x70
0000000000385f90	mov	x19, x0
0000000000385f94	adrp	x20, 682 ; 0x62f000
0000000000385f98	add	x20, x20, #0x5d7 ; literal pool for: "AA1"
0000000000385f9c	add	x0, sp, #0x38
0000000000385fa0	mov	x1, x20
0000000000385fa4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000385fa8	add	x0, sp, #0x20
0000000000385fac	mov	x1, x20
0000000000385fb0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000385fb4	add	x1, sp, #0x38
0000000000385fb8	add	x2, sp, #0x20
0000000000385fbc	mov	x0, x19
0000000000385fc0	bl	__ZNK16CHotkeyXMLParser10GetCommandERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000385fc4	mov	x20, x0
0000000000385fc8	ldrsb	w8, [sp, #0x37]
0000000000385fcc	tbz	w8, #0x1f, 0x385fd8
0000000000385fd0	ldr	x0, [sp, #0x20]
0000000000385fd4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000385fd8	ldrsb	w8, [sp, #0x4f]
0000000000385fdc	tbnz	w8, #0x1f, 0x385fe8
0000000000385fe0	cbnz	x20, 0x386080
0000000000385fe4	b	0x385ff4
0000000000385fe8	ldr	x0, [sp, #0x38]
0000000000385fec	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000385ff0	cbnz	x20, 0x386080
0000000000385ff4	mov	w0, #0x48
0000000000385ff8	bl	0x5759bc ; symbol stub for: __Znwm
0000000000385ffc	mov	x20, x0
0000000000386000	adrp	x1, 681 ; 0x62f000
0000000000386004	add	x1, x1, #0x5d7 ; literal pool for: "AA1"
0000000000386008	add	x0, sp, #0x38
000000000038600c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000386010	adrp	x1, 681 ; 0x62f000
0000000000386014	add	x1, x1, #0x5d7 ; literal pool for: "AA1"
0000000000386018	add	x0, sp, #0x20
000000000038601c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000386020	adrp	x1, 681 ; 0x62f000
0000000000386024	add	x1, x1, #0x5db ; literal pool for: "Ala"
0000000000386028	add	x0, sp, #0x8
000000000038602c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000386030	add	x1, sp, #0x38
0000000000386034	add	x2, sp, #0x20
0000000000386038	add	x3, sp, #0x8
000000000038603c	mov	x0, x20
0000000000386040	bl	__ZN14CHotkeyCommandC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_
0000000000386044	ldrsb	w8, [sp, #0x1f]
0000000000386048	tbz	w8, #0x1f, 0x386054
000000000038604c	ldr	x0, [sp, #0x8]
0000000000386050	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000386054	ldrsb	w8, [sp, #0x37]
0000000000386058	tbz	w8, #0x1f, 0x386064
000000000038605c	ldr	x0, [sp, #0x20]
0000000000386060	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000386064	ldrsb	w8, [sp, #0x4f]
0000000000386068	tbz	w8, #0x1f, 0x386074
000000000038606c	ldr	x0, [sp, #0x38]
0000000000386070	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000386074	mov	x0, x19
0000000000386078	mov	x1, x20
000000000038607c	bl	__ZN16CHotkeyXMLParser10AddCommandEP14CHotkeyCommand
0000000000386080	mov	w0, #0x50
0000000000386084	bl	0x5759bc ; symbol stub for: __Znwm
0000000000386088	mov	x21, x0
000000000038608c	adrp	x1, 662 ; 0x61c000
0000000000386090	add	x1, x1, #0x597 ; literal pool for: "a"
0000000000386094	add	x0, sp, #0x38
0000000000386098	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000038609c	adrp	x1, 656 ; 0x616000
00000000003860a0	add	x1, x1, #0xd80 ; literal pool for: "A"
00000000003860a4	add	x0, sp, #0x20
00000000003860a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003860ac	adrp	x1, 681 ; 0x62f000
00000000003860b0	add	x1, x1, #0x5db ; literal pool for: "Ala"
00000000003860b4	add	x0, sp, #0x8
00000000003860b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003860bc	mov	w22, #0x1
00000000003860c0	add	x1, sp, #0x38
00000000003860c4	add	x3, sp, #0x20
00000000003860c8	add	x4, sp, #0x8
00000000003860cc	mov	x0, x21
00000000003860d0	mov	x2, x20
00000000003860d4	bl	__ZN7CHotkeyC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP14CHotkeyCommandS8_S8_
00000000003860d8	mov	w22, #0x0
00000000003860dc	mov	x0, x19
00000000003860e0	mov	x1, x21
00000000003860e4	bl	__ZN16CHotkeyXMLParser9AddHotkeyEP7CHotkey
00000000003860e8	ldrsb	w8, [sp, #0x1f]
00000000003860ec	tbz	w8, #0x1f, 0x3860f8
00000000003860f0	ldr	x0, [sp, #0x8]
00000000003860f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003860f8	ldrsb	w8, [sp, #0x37]
00000000003860fc	tbz	w8, #0x1f, 0x386108
0000000000386100	ldr	x0, [sp, #0x20]
0000000000386104	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000386108	ldrsb	w8, [sp, #0x4f]
000000000038610c	tbz	w8, #0x1f, 0x386118
0000000000386110	ldr	x0, [sp, #0x38]
0000000000386114	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000386118	mov	w0, #0x50
000000000038611c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000386120	mov	x21, x0
0000000000386124	adrp	x1, 659 ; 0x619000
0000000000386128	add	x1, x1, #0xf56 ; literal pool for: "r"
000000000038612c	add	x0, sp, #0x38
0000000000386130	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000386134	adrp	x1, 655 ; 0x615000
0000000000386138	add	x1, x1, #0xaac ; literal pool for: "R"
000000000038613c	add	x0, sp, #0x20
0000000000386140	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000386144	adrp	x1, 681 ; 0x62f000
0000000000386148	add	x1, x1, #0x5df ; literal pool for: "Arg"
000000000038614c	add	x0, sp, #0x8
0000000000386150	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000386154	mov	w22, #0x1
0000000000386158	add	x1, sp, #0x38
000000000038615c	add	x3, sp, #0x20
0000000000386160	add	x4, sp, #0x8
0000000000386164	mov	x0, x21
0000000000386168	mov	x2, x20
000000000038616c	bl	__ZN7CHotkeyC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP14CHotkeyCommandS8_S8_
0000000000386170	mov	w22, #0x0
0000000000386174	mov	x0, x19
0000000000386178	mov	x1, x21
000000000038617c	bl	__ZN16CHotkeyXMLParser9AddHotkeyEP7CHotkey
0000000000386180	ldrsb	w8, [sp, #0x1f]
0000000000386184	tbz	w8, #0x1f, 0x386190
0000000000386188	ldr	x0, [sp, #0x8]
000000000038618c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000386190	ldrsb	w8, [sp, #0x37]
0000000000386194	tbz	w8, #0x1f, 0x3861a0
0000000000386198	ldr	x0, [sp, #0x20]
000000000038619c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003861a0	ldrsb	w8, [sp, #0x4f]
00000000003861a4	tbz	w8, #0x1f, 0x3861b0
00000000003861a8	ldr	x0, [sp, #0x38]
00000000003861ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003861b0	mov	w0, #0x50
00000000003861b4	bl	0x5759bc ; symbol stub for: __Znwm
00000000003861b8	mov	x21, x0
00000000003861bc	adrp	x1, 663 ; 0x61d000
00000000003861c0	add	x1, x1, #0x2d4 ; literal pool for: "n"
00000000003861c4	add	x0, sp, #0x38
00000000003861c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003861cc	adrp	x1, 670 ; 0x624000
00000000003861d0	add	x1, x1, #0xf59 ; literal pool for: "N"
00000000003861d4	add	x0, sp, #0x20
00000000003861d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003861dc	adrp	x1, 681 ; 0x62f000
00000000003861e0	add	x1, x1, #0x5e3 ; literal pool for: "Asn"
00000000003861e4	add	x0, sp, #0x8
00000000003861e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003861ec	mov	w22, #0x1
00000000003861f0	add	x1, sp, #0x38
00000000003861f4	add	x3, sp, #0x20
00000000003861f8	add	x4, sp, #0x8
00000000003861fc	mov	x0, x21
0000000000386200	mov	x2, x20
0000000000386204	bl	__ZN7CHotkeyC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP14CHotkeyCommandS8_S8_
0000000000386208	mov	w22, #0x0
000000000038620c	mov	x0, x19
0000000000386210	mov	x1, x21
0000000000386214	bl	__ZN16CHotkeyXMLParser9AddHotkeyEP7CHotkey
0000000000386218	ldrsb	w8, [sp, #0x1f]
000000000038621c	tbz	w8, #0x1f, 0x386228
0000000000386220	ldr	x0, [sp, #0x8]
0000000000386224	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000386228	ldrsb	w8, [sp, #0x37]
000000000038622c	tbz	w8, #0x1f, 0x386238
0000000000386230	ldr	x0, [sp, #0x20]
0000000000386234	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000386238	ldrsb	w8, [sp, #0x4f]
000000000038623c	tbz	w8, #0x1f, 0x386248
0000000000386240	ldr	x0, [sp, #0x38]
0000000000386244	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000386248	mov	w0, #0x50
000000000038624c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000386250	mov	x21, x0
0000000000386254	adrp	x1, 662 ; 0x61c000
0000000000386258	add	x1, x1, #0x4d2 ; literal pool for: "d"
000000000038625c	add	x0, sp, #0x38
0000000000386260	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000386264	adrp	x1, 655 ; 0x615000
0000000000386268	add	x1, x1, #0x903 ; literal pool for: "D"
000000000038626c	add	x0, sp, #0x20
0000000000386270	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000386274	adrp	x1, 681 ; 0x62f000
0000000000386278	add	x1, x1, #0x5e7 ; literal pool for: "Asp"
000000000038627c	add	x0, sp, #0x8
0000000000386280	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000386284	mov	w22, #0x1
0000000000386288	add	x1, sp, #0x38
000000000038628c	add	x3, sp, #0x20
0000000000386290	add	x4, sp, #0x8
0000000000386294	mov	x0, x21
0000000000386298	mov	x2, x20
000000000038629c	bl	__ZN7CHotkeyC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP14CHotkeyCommandS8_S8_
00000000003862a0	mov	w22, #0x0
00000000003862a4	mov	x0, x19
00000000003862a8	mov	x1, x21
00000000003862ac	bl	__ZN16CHotkeyXMLParser9AddHotkeyEP7CHotkey
00000000003862b0	ldrsb	w8, [sp, #0x1f]
00000000003862b4	tbz	w8, #0x1f, 0x3862c0
00000000003862b8	ldr	x0, [sp, #0x8]
00000000003862bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003862c0	ldrsb	w8, [sp, #0x37]
00000000003862c4	tbz	w8, #0x1f, 0x3862d0
00000000003862c8	ldr	x0, [sp, #0x20]
00000000003862cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003862d0	ldrsb	w8, [sp, #0x4f]
00000000003862d4	tbz	w8, #0x1f, 0x3862e0
00000000003862d8	ldr	x0, [sp, #0x38]
00000000003862dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003862e0	mov	w0, #0x50
00000000003862e4	bl	0x5759bc ; symbol stub for: __Znwm
00000000003862e8	mov	x21, x0
00000000003862ec	adrp	x1, 670 ; 0x624000
00000000003862f0	add	x1, x1, #0xf43 ; literal pool for: "b"
00000000003862f4	add	x0, sp, #0x38
00000000003862f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003862fc	adrp	x1, 670 ; 0x624000
0000000000386300	add	x1, x1, #0xf45 ; literal pool for: "B"
0000000000386304	add	x0, sp, #0x20
0000000000386308	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000038630c	adrp	x1, 681 ; 0x62f000
0000000000386310	add	x1, x1, #0x5eb ; literal pool for: "Asx"
0000000000386314	add	x0, sp, #0x8
0000000000386318	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000038631c	mov	w22, #0x1
0000000000386320	add	x1, sp, #0x38
0000000000386324	add	x3, sp, #0x20
0000000000386328	add	x4, sp, #0x8
000000000038632c	mov	x0, x21
0000000000386330	mov	x2, x20
0000000000386334	bl	__ZN7CHotkeyC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP14CHotkeyCommandS8_S8_
0000000000386338	mov	w22, #0x0
000000000038633c	mov	x0, x19
0000000000386340	mov	x1, x21
0000000000386344	bl	__ZN16CHotkeyXMLParser9AddHotkeyEP7CHotkey
0000000000386348	ldrsb	w8, [sp, #0x1f]
000000000038634c	tbz	w8, #0x1f, 0x386358
0000000000386350	ldr	x0, [sp, #0x8]
0000000000386354	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000386358	ldrsb	w8, [sp, #0x37]
000000000038635c	tbz	w8, #0x1f, 0x386368
0000000000386360	ldr	x0, [sp, #0x20]
; ... (truncated 2361 instructions)
```

### `CHotkeyXMLParser::CHotkeyXMLParser()`

- **符号原名**：`__ZN16CHotkeyXMLParserC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：933 行

```asm
000000000037f86c	sub	sp, sp, #0xa0
000000000037f870	stp	x26, x25, [sp, #0x50]
000000000037f874	stp	x24, x23, [sp, #0x60]
000000000037f878	stp	x22, x21, [sp, #0x70]
000000000037f87c	stp	x20, x19, [sp, #0x80]
000000000037f880	stp	x29, x30, [sp, #0x90]
000000000037f884	add	x29, sp, #0x90
000000000037f888	mov	x19, x0
000000000037f88c	bl	__ZN26CHotkeyXMLParserTranslator13GetTranslatorEv
000000000037f890	adrp	x1, 850 ; 0x6d1000
000000000037f894	add	x1, x1, #0x110
000000000037f898	mov	x0, x19
000000000037f89c	bl	0x574948 ; symbol stub for: __ZN9XMLParserC2EP21XMLObjectIDTranslator
000000000037f8a0	adrp	x8, 801 ; 0x6a0000
000000000037f8a4	add	x8, x8, #0x2b8
000000000037f8a8	str	x8, [x19]
000000000037f8ac	mov	x8, x19
000000000037f8b0	str	xzr, [x8, #0xb0]!
000000000037f8b4	mov	x20, x19
000000000037f8b8	str	x8, [x20, #0xa8]!
000000000037f8bc	str	xzr, [x19, #0xb8]
000000000037f8c0	mov	x8, x19
000000000037f8c4	str	xzr, [x8, #0xc8]!
000000000037f8c8	mov	x21, x19
000000000037f8cc	str	x8, [x21, #0xc0]!
000000000037f8d0	mov	x8, x19
000000000037f8d4	str	xzr, [x8, #0xe0]!
000000000037f8d8	str	xzr, [x19, #0xd0]
000000000037f8dc	mov	x22, x19
000000000037f8e0	str	x8, [x22, #0xd8]!
000000000037f8e4	add	x23, x19, #0x18
000000000037f8e8	str	xzr, [x19, #0xe8]
000000000037f8ec	mov	x0, x23
000000000037f8f0	bl	0x573340 ; symbol stub for: __Z23CDXAddStandardFactoriesR16CDXObjectFactory
000000000037f8f4	adrp	x2, 1 ; 0x380000
000000000037f8f8	add	x2, x2, #0x790
000000000037f8fc	mov	x0, x23
000000000037f900	mov	w1, #0x3e8
000000000037f904	bl	0x573b20 ; symbol stub for: __ZN16CDXObjectFactory10AddFactoryEtPFP9CDXObjecttiE
000000000037f908	adrp	x2, 1 ; 0x380000
000000000037f90c	add	x2, x2, #0x790
000000000037f910	mov	x0, x23
000000000037f914	mov	w1, #0x3e9
000000000037f918	bl	0x573b20 ; symbol stub for: __ZN16CDXObjectFactory10AddFactoryEtPFP9CDXObjecttiE
000000000037f91c	adrp	x2, 1 ; 0x380000
000000000037f920	add	x2, x2, #0x790
000000000037f924	mov	x0, x23
000000000037f928	mov	w1, #0x3ea
000000000037f92c	bl	0x573b20 ; symbol stub for: __ZN16CDXObjectFactory10AddFactoryEtPFP9CDXObjecttiE
000000000037f930	adrp	x2, 1 ; 0x380000
000000000037f934	add	x2, x2, #0x790
000000000037f938	mov	x0, x23
000000000037f93c	mov	w1, #0x3eb
000000000037f940	bl	0x573b20 ; symbol stub for: __ZN16CDXObjectFactory10AddFactoryEtPFP9CDXObjecttiE
000000000037f944	adrp	x2, 1 ; 0x380000
000000000037f948	add	x2, x2, #0x790
000000000037f94c	mov	x0, x23
000000000037f950	mov	w1, #0x3ec
000000000037f954	bl	0x573b20 ; symbol stub for: __ZN16CDXObjectFactory10AddFactoryEtPFP9CDXObjecttiE
000000000037f958	adrp	x2, 1 ; 0x380000
000000000037f95c	add	x2, x2, #0x790
000000000037f960	mov	x0, x23
000000000037f964	mov	w1, #0x3ed
000000000037f968	bl	0x573b20 ; symbol stub for: __ZN16CDXObjectFactory10AddFactoryEtPFP9CDXObjecttiE
000000000037f96c	adrp	x2, 1 ; 0x380000
000000000037f970	add	x2, x2, #0x790
000000000037f974	mov	x0, x23
000000000037f978	mov	w1, #0x7d0
000000000037f97c	bl	0x573b20 ; symbol stub for: __ZN16CDXObjectFactory10AddFactoryEtPFP9CDXObjecttiE
000000000037f980	adrp	x2, 1 ; 0x380000
000000000037f984	add	x2, x2, #0x790
000000000037f988	mov	x0, x23
000000000037f98c	mov	w1, #0x7d1
000000000037f990	bl	0x573b20 ; symbol stub for: __ZN16CDXObjectFactory10AddFactoryEtPFP9CDXObjecttiE
000000000037f994	adrp	x2, 1 ; 0x380000
000000000037f998	add	x2, x2, #0x790
000000000037f99c	mov	x0, x23
000000000037f9a0	mov	w1, #0x7d2
000000000037f9a4	bl	0x573b20 ; symbol stub for: __ZN16CDXObjectFactory10AddFactoryEtPFP9CDXObjecttiE
000000000037f9a8	adrp	x2, 1 ; 0x380000
000000000037f9ac	add	x2, x2, #0x790
000000000037f9b0	mov	x0, x23
000000000037f9b4	mov	w1, #0x7d3
000000000037f9b8	bl	0x573b20 ; symbol stub for: __ZN16CDXObjectFactory10AddFactoryEtPFP9CDXObjecttiE
000000000037f9bc	adrp	x2, 1 ; 0x380000
000000000037f9c0	add	x2, x2, #0x790
000000000037f9c4	mov	x0, x23
000000000037f9c8	mov	w1, #0x7d4
000000000037f9cc	bl	0x573b20 ; symbol stub for: __ZN16CDXObjectFactory10AddFactoryEtPFP9CDXObjecttiE
000000000037f9d0	adrp	x2, 1 ; 0x380000
000000000037f9d4	add	x2, x2, #0x790
000000000037f9d8	mov	x0, x23
000000000037f9dc	mov	w1, #0x7d5
000000000037f9e0	bl	0x573b20 ; symbol stub for: __ZN16CDXObjectFactory10AddFactoryEtPFP9CDXObjecttiE
000000000037f9e4	adrp	x8, 669 ; 0x61c000
000000000037f9e8	add	x8, x8, #0x482 ; literal pool for: "id"
000000000037f9ec	str	x8, [sp, #0x20]
000000000037f9f0	add	x23, sp, #0x20
000000000037f9f4	str	x23, [sp, #0x38]
000000000037f9f8	adrp	x2, 763 ; 0x67a000
000000000037f9fc	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000037fa00	add	x1, sp, #0x20
000000000037fa04	add	x3, sp, #0x38
000000000037fa08	add	x4, sp, #0x8
000000000037fa0c	mov	x0, x20
000000000037fa10	bl	__ZNSt3__16__treeINS_12__value_typeIPKctEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000037fa14	mov	w8, #0x7d0
000000000037fa18	strh	w8, [x0, #0x28]
000000000037fa1c	adrp	x8, 687 ; 0x62e000
000000000037fa20	add	x8, x8, #0xbcf ; literal pool for: "type"
000000000037fa24	str	x8, [sp, #0x20]
000000000037fa28	str	x23, [sp, #0x38]
000000000037fa2c	adrp	x2, 763 ; 0x67a000
000000000037fa30	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000037fa34	add	x1, sp, #0x20
000000000037fa38	add	x3, sp, #0x38
000000000037fa3c	add	x4, sp, #0x8
000000000037fa40	mov	x0, x20
000000000037fa44	bl	__ZNSt3__16__treeINS_12__value_typeIPKctEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000037fa48	mov	w8, #0x7d1
000000000037fa4c	strh	w8, [x0, #0x28]
000000000037fa50	adrp	x8, 675 ; 0x622000
000000000037fa54	add	x8, x8, #0x776 ; literal pool for: "key"
000000000037fa58	str	x8, [sp, #0x20]
000000000037fa5c	add	x23, sp, #0x20
000000000037fa60	str	x23, [sp, #0x38]
000000000037fa64	adrp	x2, 763 ; 0x67a000
000000000037fa68	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000037fa6c	add	x1, sp, #0x20
000000000037fa70	add	x3, sp, #0x38
000000000037fa74	add	x4, sp, #0x8
000000000037fa78	mov	x0, x20
000000000037fa7c	bl	__ZNSt3__16__treeINS_12__value_typeIPKctEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000037fa80	mov	w8, #0x7d2
000000000037fa84	strh	w8, [x0, #0x28]
000000000037fa88	adrp	x8, 670 ; 0x61d000
000000000037fa8c	add	x8, x8, #0xa39 ; literal pool for: "command"
000000000037fa90	str	x8, [sp, #0x20]
000000000037fa94	str	x23, [sp, #0x38]
000000000037fa98	adrp	x2, 763 ; 0x67a000
000000000037fa9c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000037faa0	add	x1, sp, #0x20
000000000037faa4	add	x3, sp, #0x38
000000000037faa8	add	x4, sp, #0x8
000000000037faac	mov	x0, x20
000000000037fab0	bl	__ZNSt3__16__treeINS_12__value_typeIPKctEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000037fab4	mov	w8, #0x7d3
000000000037fab8	strh	w8, [x0, #0x28]
000000000037fabc	adrp	x8, 687 ; 0x62e000
000000000037fac0	add	x8, x8, #0xbd4 ; literal pool for: "value"
000000000037fac4	str	x8, [sp, #0x20]
000000000037fac8	add	x23, sp, #0x20
000000000037facc	str	x23, [sp, #0x38]
000000000037fad0	adrp	x2, 763 ; 0x67a000
000000000037fad4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000037fad8	add	x1, sp, #0x20
000000000037fadc	add	x3, sp, #0x38
000000000037fae0	add	x4, sp, #0x8
000000000037fae4	mov	x0, x20
000000000037fae8	bl	__ZNSt3__16__treeINS_12__value_typeIPKctEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000037faec	mov	w8, #0x7d4
000000000037faf0	strh	w8, [x0, #0x28]
000000000037faf4	adrp	x8, 666 ; 0x619000
000000000037faf8	add	x8, x8, #0xf86 ; literal pool for: "description"
000000000037fafc	str	x8, [sp, #0x20]
000000000037fb00	str	x23, [sp, #0x38]
000000000037fb04	adrp	x2, 763 ; 0x67a000
000000000037fb08	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000037fb0c	add	x1, sp, #0x20
000000000037fb10	add	x3, sp, #0x38
000000000037fb14	add	x4, sp, #0x8
000000000037fb18	mov	x0, x20
000000000037fb1c	bl	__ZNSt3__16__treeINS_12__value_typeIPKctEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000037fb20	mov	w8, #0x7d5
000000000037fb24	strh	w8, [x0, #0x28]
000000000037fb28	mov	w0, #0x48
000000000037fb2c	bl	0x5759bc ; symbol stub for: __Znwm
000000000037fb30	mov	x24, x0
000000000037fb34	adrp	x1, 687 ; 0x62e000
000000000037fb38	add	x1, x1, #0xbda ; literal pool for: "LABELTEXT"
000000000037fb3c	add	x0, sp, #0x38
000000000037fb40	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000037fb44	adrp	x1, 687 ; 0x62e000
000000000037fb48	add	x1, x1, #0xbe4 ; literal pool for: "Atom"
000000000037fb4c	add	x0, sp, #0x20
000000000037fb50	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000037fb54	adrp	x1, 687 ; 0x62e000
000000000037fb58	add	x1, x1, #0xbe9 ; literal pool for: "Sets the Label for the Atoms text"
000000000037fb5c	add	x0, sp, #0x8
000000000037fb60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000037fb64	mov	w25, #0x1
000000000037fb68	add	x1, sp, #0x38
000000000037fb6c	add	x2, sp, #0x20
000000000037fb70	add	x3, sp, #0x8
000000000037fb74	mov	x0, x24
000000000037fb78	bl	__ZN14CHotkeyCommandC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_
000000000037fb7c	mov	w25, #0x0
000000000037fb80	mov	x0, x19
000000000037fb84	mov	x1, x24
000000000037fb88	bl	__ZN16CHotkeyXMLParser10AddCommandEP14CHotkeyCommand
000000000037fb8c	ldrsb	w8, [sp, #0x1f]
000000000037fb90	tbz	w8, #0x1f, 0x37fb9c
000000000037fb94	ldr	x0, [sp, #0x8]
000000000037fb98	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037fb9c	ldrsb	w8, [sp, #0x37]
000000000037fba0	tbz	w8, #0x1f, 0x37fbac
000000000037fba4	ldr	x0, [sp, #0x20]
000000000037fba8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037fbac	ldrsb	w8, [sp, #0x4f]
000000000037fbb0	tbz	w8, #0x1f, 0x37fbbc
000000000037fbb4	ldr	x0, [sp, #0x38]
000000000037fbb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037fbbc	mov	w0, #0x48
000000000037fbc0	bl	0x5759bc ; symbol stub for: __Znwm
000000000037fbc4	mov	x24, x0
000000000037fbc8	adrp	x1, 687 ; 0x62e000
000000000037fbcc	add	x1, x1, #0xc0b ; literal pool for: "SPROUT"
000000000037fbd0	add	x0, sp, #0x38
000000000037fbd4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000037fbd8	adrp	x1, 687 ; 0x62e000
000000000037fbdc	add	x1, x1, #0xbe4 ; literal pool for: "Atom"
000000000037fbe0	add	x0, sp, #0x20
000000000037fbe4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000037fbe8	adrp	x1, 687 ; 0x62e000
000000000037fbec	add	x1, x1, #0xc12 ; literal pool for: "Addition of Bonds to an Atom"
000000000037fbf0	add	x0, sp, #0x8
000000000037fbf4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000037fbf8	mov	w25, #0x1
000000000037fbfc	add	x1, sp, #0x38
000000000037fc00	add	x2, sp, #0x20
000000000037fc04	add	x3, sp, #0x8
000000000037fc08	mov	x0, x24
000000000037fc0c	bl	__ZN14CHotkeyCommandC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_
000000000037fc10	mov	w25, #0x0
000000000037fc14	mov	x0, x19
000000000037fc18	mov	x1, x24
000000000037fc1c	bl	__ZN16CHotkeyXMLParser10AddCommandEP14CHotkeyCommand
000000000037fc20	ldrsb	w8, [sp, #0x1f]
000000000037fc24	tbz	w8, #0x1f, 0x37fc30
000000000037fc28	ldr	x0, [sp, #0x8]
000000000037fc2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037fc30	ldrsb	w8, [sp, #0x37]
000000000037fc34	tbz	w8, #0x1f, 0x37fc40
000000000037fc38	ldr	x0, [sp, #0x20]
000000000037fc3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037fc40	ldrsb	w8, [sp, #0x4f]
000000000037fc44	tbz	w8, #0x1f, 0x37fc50
000000000037fc48	ldr	x0, [sp, #0x38]
000000000037fc4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037fc50	mov	w0, #0x48
; ... (truncated 683 instructions)
```

### `CHotkeyXMLParser::SaveHotkeysToXMLFile()`

- **符号原名**：`__ZN16CHotkeyXMLParser20SaveHotkeysToXMLFileEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：809 行

```asm
000000000038a220	stp	x28, x27, [sp, #-0x60]!
000000000038a224	stp	x26, x25, [sp, #0x10]
000000000038a228	stp	x24, x23, [sp, #0x20]
000000000038a22c	stp	x22, x21, [sp, #0x30]
000000000038a230	stp	x20, x19, [sp, #0x40]
000000000038a234	stp	x29, x30, [sp, #0x50]
000000000038a238	add	x29, sp, #0x50
000000000038a23c	sub	sp, sp, #0x2d0
000000000038a240	str	x0, [sp, #0x8]
000000000038a244	adrp	x8, 752 ; 0x67a000
000000000038a248	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000038a24c	ldr	x8, [x8]
000000000038a250	stur	x8, [x29, #-0x60]
000000000038a254	add	x19, sp, #0x70
000000000038a258	add	x8, sp, #0x70
000000000038a25c	bl	__ZN16CHotkeyXMLParser21GetHotkeysXMLFullPathEv
000000000038a260	ldrsb	w8, [sp, #0x87]
000000000038a264	ldr	x9, [sp, #0x70]
000000000038a268	cmp	w8, #0x0
000000000038a26c	csel	x1, x9, x19, lt
000000000038a270	add	x0, sp, #0x88
000000000038a274	mov	w2, #0x10
000000000038a278	bl	__ZNSt3__114basic_ofstreamIcNS_11char_traitsIcEEEC1EPKcj
000000000038a27c	ldrsb	w8, [sp, #0x87]
000000000038a280	tbz	w8, #0x1f, 0x38a28c
000000000038a284	ldr	x0, [sp, #0x70]
000000000038a288	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038a28c	add	x8, sp, #0x88
000000000038a290	str	x8, [sp, #0x68]
000000000038a294	adrp	x1, 651 ; 0x615000
000000000038a298	add	x1, x1, #0x99a ; literal pool for: "<?xml version=\"1.0\" encoding=\"UTF-8\" ?>"
000000000038a29c	add	x0, sp, #0x88
000000000038a2a0	mov	w2, #0x27
000000000038a2a4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a2a8	mov	x19, x0
000000000038a2ac	add	x20, sp, #0x70
000000000038a2b0	add	x8, sp, #0x70
000000000038a2b4	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
000000000038a2b8	ldrb	w8, [sp, #0x87]
000000000038a2bc	sxtb	w9, w8
000000000038a2c0	ldp	x10, x11, [sp, #0x70]
000000000038a2c4	cmp	w9, #0x0
000000000038a2c8	csel	x1, x10, x20, lt
000000000038a2cc	csel	x2, x11, x8, lt
000000000038a2d0	mov	x0, x19
000000000038a2d4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a2d8	ldrsb	w8, [sp, #0x87]
000000000038a2dc	tbz	w8, #0x1f, 0x38a2e8
000000000038a2e0	ldr	x0, [sp, #0x70]
000000000038a2e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038a2e8	ldr	x0, [sp, #0x68]
000000000038a2ec	adrp	x1, 677 ; 0x62f000
000000000038a2f0	add	x1, x1, #0x77b ; literal pool for: "<!DOCTYPE Objects SYSTEM \""
000000000038a2f4	mov	w2, #0x1a
000000000038a2f8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a2fc	mov	x19, x0
000000000038a300	add	x20, sp, #0x70
000000000038a304	add	x8, sp, #0x70
000000000038a308	bl	__ZN16CHotkeyXMLParser21GetHotkeysDTDFullPathEv
000000000038a30c	ldrb	w8, [sp, #0x87]
000000000038a310	sxtb	w9, w8
000000000038a314	ldp	x10, x11, [sp, #0x70]
000000000038a318	cmp	w9, #0x0
000000000038a31c	csel	x1, x10, x20, lt
000000000038a320	csel	x2, x11, x8, lt
000000000038a324	mov	x0, x19
000000000038a328	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a32c	adrp	x1, 677 ; 0x62f000
000000000038a330	add	x1, x1, #0x796 ; literal pool for: "\">"
000000000038a334	mov	w2, #0x2
000000000038a338	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a33c	mov	x19, x0
000000000038a340	add	x20, sp, #0x50
000000000038a344	add	x8, sp, #0x50
000000000038a348	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
000000000038a34c	ldrb	w8, [sp, #0x67]
000000000038a350	sxtb	w9, w8
000000000038a354	ldp	x10, x11, [sp, #0x50]
000000000038a358	cmp	w9, #0x0
000000000038a35c	csel	x1, x10, x20, lt
000000000038a360	csel	x2, x11, x8, lt
000000000038a364	mov	x0, x19
000000000038a368	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a36c	ldrsb	w8, [sp, #0x67]
000000000038a370	tbz	w8, #0x1f, 0x38a37c
000000000038a374	ldr	x0, [sp, #0x50]
000000000038a378	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038a37c	ldrsb	w8, [sp, #0x87]
000000000038a380	tbz	w8, #0x1f, 0x38a38c
000000000038a384	ldr	x0, [sp, #0x70]
000000000038a388	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038a38c	ldr	x0, [sp, #0x68]
000000000038a390	adrp	x1, 655 ; 0x619000
000000000038a394	add	x1, x1, #0xf58 ; literal pool for: "<"
000000000038a398	mov	w2, #0x1
000000000038a39c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a3a0	adrp	x1, 677 ; 0x62f000
000000000038a3a4	add	x1, x1, #0x799 ; literal pool for: "Objects"
000000000038a3a8	mov	w2, #0x7
000000000038a3ac	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a3b0	adrp	x1, 655 ; 0x619000
000000000038a3b4	add	x1, x1, #0xfae ; literal pool for: ">"
000000000038a3b8	mov	w2, #0x1
000000000038a3bc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a3c0	mov	x19, x0
000000000038a3c4	add	x20, sp, #0x70
000000000038a3c8	add	x8, sp, #0x70
000000000038a3cc	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
000000000038a3d0	ldrb	w8, [sp, #0x87]
000000000038a3d4	sxtb	w9, w8
000000000038a3d8	ldp	x10, x11, [sp, #0x70]
000000000038a3dc	cmp	w9, #0x0
000000000038a3e0	csel	x1, x10, x20, lt
000000000038a3e4	csel	x2, x11, x8, lt
000000000038a3e8	mov	x0, x19
000000000038a3ec	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a3f0	ldrsb	w8, [sp, #0x87]
000000000038a3f4	tbz	w8, #0x1f, 0x38a400
000000000038a3f8	ldr	x0, [sp, #0x70]
000000000038a3fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038a400	add	x8, sp, #0x70
000000000038a404	ldr	x0, [sp, #0x8]
000000000038a408	bl	__ZNK16CHotkeyXMLParser10GetObjectsEv
000000000038a40c	ldp	x20, x8, [sp, #0x70]
000000000038a410	cmp	x20, x8
000000000038a414	b.eq	0x38ac14
000000000038a418	adrp	x27, 651 ; 0x615000
000000000038a41c	add	x27, x27, #0xea0 ; literal pool for: "\t"
000000000038a420	adrp	x22, 655 ; 0x619000
000000000038a424	add	x22, x22, #0xf58 ; literal pool for: "<"
000000000038a428	adrp	x24, 651 ; 0x615000
000000000038a42c	add	x24, x24, #0x774 ; literal pool for: " "
000000000038a430	adrp	x26, 655 ; 0x619000
000000000038a434	add	x26, x26, #0xf75 ; literal pool for: "=\""
000000000038a438	adrp	x25, 677 ; 0x62f000
000000000038a43c	add	x25, x25, #0x7b4 ; literal pool for: "\t\t\t"
000000000038a440	adrp	x19, 655 ; 0x619000
000000000038a444	add	x19, x19, #0xf84 ; literal pool for: "\""
000000000038a448	adrp	x23, 655 ; 0x619000
000000000038a44c	add	x23, x23, #0xf86 ; literal pool for: "description"
000000000038a450	adrp	x21, 658 ; 0x61c000
000000000038a454	add	x21, x21, #0x354 ; literal pool for: "/>"
000000000038a458	ldr	x0, [sp, #0x68]
000000000038a45c	mov	x1, x27
000000000038a460	mov	w2, #0x1
000000000038a464	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a468	mov	x1, x22
000000000038a46c	mov	w2, #0x1
000000000038a470	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a474	adrp	x1, 677 ; 0x62f000
000000000038a478	add	x1, x1, #0x7a1 ; literal pool for: "Object"
000000000038a47c	mov	w2, #0x6
000000000038a480	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a484	mov	x1, x24
000000000038a488	mov	w2, #0x1
000000000038a48c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a490	adrp	x1, 676 ; 0x62e000
000000000038a494	add	x1, x1, #0xbcf ; literal pool for: "type"
000000000038a498	mov	w2, #0x4
000000000038a49c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a4a0	mov	x1, x26
000000000038a4a4	mov	w2, #0x2
000000000038a4a8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a4ac	ldrb	w8, [x20, #0x17]
000000000038a4b0	sxtb	w9, w8
000000000038a4b4	ldp	x10, x11, [x20]
000000000038a4b8	cmp	w9, #0x0
000000000038a4bc	csel	x1, x10, x20, lt
000000000038a4c0	csel	x2, x11, x8, lt
000000000038a4c4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a4c8	adrp	x1, 677 ; 0x62f000
000000000038a4cc	add	x1, x1, #0x796 ; literal pool for: "\">"
000000000038a4d0	mov	w2, #0x2
000000000038a4d4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a4d8	mov	x28, x0
000000000038a4dc	add	x8, sp, #0x50
000000000038a4e0	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
000000000038a4e4	ldrb	w8, [sp, #0x67]
000000000038a4e8	sxtb	w9, w8
000000000038a4ec	ldp	x10, x11, [sp, #0x50]
000000000038a4f0	cmp	w9, #0x0
000000000038a4f4	add	x9, sp, #0x50
000000000038a4f8	csel	x1, x10, x9, lt
000000000038a4fc	csel	x2, x11, x8, lt
000000000038a500	mov	x0, x28
000000000038a504	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a508	ldrsb	w8, [sp, #0x67]
000000000038a50c	tbz	w8, #0x1f, 0x38a518
000000000038a510	ldr	x0, [sp, #0x50]
000000000038a514	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038a518	ldr	x0, [sp, #0x68]
000000000038a51c	adrp	x1, 677 ; 0x62f000
000000000038a520	add	x1, x1, #0x7a8 ; literal pool for: "\t\t"
000000000038a524	mov	w2, #0x2
000000000038a528	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a52c	mov	x1, x22
000000000038a530	mov	w2, #0x1
000000000038a534	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a538	adrp	x1, 677 ; 0x62f000
000000000038a53c	add	x1, x1, #0x7ab ; literal pool for: "Commands"
000000000038a540	mov	w2, #0x8
000000000038a544	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a548	adrp	x1, 655 ; 0x619000
000000000038a54c	add	x1, x1, #0xfae ; literal pool for: ">"
000000000038a550	mov	w2, #0x1
000000000038a554	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a558	mov	x28, x0
000000000038a55c	add	x8, sp, #0x50
000000000038a560	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
000000000038a564	ldrb	w8, [sp, #0x67]
000000000038a568	sxtb	w9, w8
000000000038a56c	ldp	x10, x11, [sp, #0x50]
000000000038a570	cmp	w9, #0x0
000000000038a574	add	x9, sp, #0x50
000000000038a578	csel	x1, x10, x9, lt
000000000038a57c	csel	x2, x11, x8, lt
000000000038a580	mov	x0, x28
000000000038a584	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a588	ldrsb	w8, [sp, #0x67]
000000000038a58c	tbz	w8, #0x1f, 0x38a598
000000000038a590	ldr	x0, [sp, #0x50]
000000000038a594	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038a598	add	x8, sp, #0x50
000000000038a59c	ldr	x0, [sp, #0x8]
000000000038a5a0	mov	x1, x20
000000000038a5a4	bl	__ZNK16CHotkeyXMLParser11GetCommandsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000038a5a8	ldr	x27, [sp, #0x50]
000000000038a5ac	ldr	x8, [sp, #0x58]
000000000038a5b0	cmp	x27, x8
000000000038a5b4	b.eq	0x38a734
000000000038a5b8	ldr	x0, [sp, #0x68]
000000000038a5bc	mov	x1, x25
000000000038a5c0	mov	w2, #0x3
000000000038a5c4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a5c8	mov	x1, x22
000000000038a5cc	mov	w2, #0x1
000000000038a5d0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a5d4	adrp	x1, 659 ; 0x61d000
000000000038a5d8	add	x1, x1, #0xa92 ; literal pool for: "Command"
000000000038a5dc	mov	w2, #0x7
000000000038a5e0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a5e4	mov	x1, x24
000000000038a5e8	mov	w2, #0x1
000000000038a5ec	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a5f0	adrp	x1, 658 ; 0x61c000
000000000038a5f4	add	x1, x1, #0x482 ; literal pool for: "id"
000000000038a5f8	mov	w2, #0x2
000000000038a5fc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000038a600	mov	x1, x26
000000000038a604	mov	w2, #0x2
; ... (truncated 559 instructions)
```

### `CHotkeyXMLParser::UpdateHotkeys()`

- **符号原名**：`__ZN16CHotkeyXMLParser13UpdateHotkeysEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：296 行

```asm
0000000000380aac	sub	sp, sp, #0x160
0000000000380ab0	stp	x28, x27, [sp, #0x100]
0000000000380ab4	stp	x26, x25, [sp, #0x110]
0000000000380ab8	stp	x24, x23, [sp, #0x120]
0000000000380abc	stp	x22, x21, [sp, #0x130]
0000000000380ac0	stp	x20, x19, [sp, #0x140]
0000000000380ac4	stp	x29, x30, [sp, #0x150]
0000000000380ac8	add	x29, sp, #0x150
0000000000380acc	mov	x19, x0
0000000000380ad0	stp	xzr, xzr, [x29, #-0x70]
0000000000380ad4	stur	xzr, [x29, #-0x60]
0000000000380ad8	stp	xzr, xzr, [x29, #-0x90]
0000000000380adc	stur	xzr, [x29, #-0x80]
0000000000380ae0	stp	xzr, xzr, [sp, #0xa0]
0000000000380ae4	str	xzr, [sp, #0xb0]
0000000000380ae8	stp	xzr, xzr, [sp, #0x80]
0000000000380aec	str	xzr, [sp, #0x90]
0000000000380af0	stp	xzr, xzr, [sp, #0x60]
0000000000380af4	str	xzr, [sp, #0x70]
0000000000380af8	add	x20, sp, #0x48
0000000000380afc	add	x8, sp, #0x48
0000000000380b00	bl	__ZN16CHotkeyXMLParser21GetHotkeysXMLFullPathEv
0000000000380b04	ldrsb	w8, [sp, #0x5f]
0000000000380b08	ldr	x9, [sp, #0x48]
0000000000380b0c	cmp	w8, #0x0
0000000000380b10	csel	x0, x9, x20, lt
0000000000380b14	adrp	x1, 665 ; 0x619000
0000000000380b18	add	x1, x1, #0xf56 ; literal pool for: "r"
0000000000380b1c	bl	0x575d10 ; symbol stub for: _fopen
0000000000380b20	mov	x20, x0
0000000000380b24	cbz	x0, 0x380e0c
0000000000380b28	ldr	x8, [x19]
0000000000380b2c	ldr	x8, [x8, #0xb0]
0000000000380b30	mov	x0, x19
0000000000380b34	mov	x1, x20
0000000000380b38	blr	x8
0000000000380b3c	mov	x0, x20
0000000000380b40	bl	0x575cbc ; symbol stub for: _fclose
0000000000380b44	ldr	x20, [x19, #0x70]
0000000000380b48	cbz	x20, 0x380e00
0000000000380b4c	mov	x0, x19
0000000000380b50	bl	__ZN16CHotkeyXMLParser12ClearHotkeysEv
0000000000380b54	mov	x0, x20
0000000000380b58	bl	0x575278 ; symbol stub for: __ZNK9CDXObject16ContainedObjectsEv
0000000000380b5c	stp	x0, x1, [sp, #0x38]
0000000000380b60	add	x0, sp, #0x38
0000000000380b64	bl	0x574c48 ; symbol stub for: __ZNK15CDXObjectsRange4sizeEv
0000000000380b68	cbz	w0, 0x380e00
0000000000380b6c	ldp	x24, x8, [sp, #0x38]
0000000000380b70	cmp	x24, x8
0000000000380b74	b.eq	0x380e00
0000000000380b78	ldr	x21, [x24, #0x28]
0000000000380b7c	cbz	x21, 0x380dc4
0000000000380b80	mov	x0, x21
0000000000380b84	bl	0x575278 ; symbol stub for: __ZNK9CDXObject16ContainedObjectsEv
0000000000380b88	stp	x0, x1, [sp, #0x28]
0000000000380b8c	add	x0, sp, #0x28
0000000000380b90	bl	0x574c48 ; symbol stub for: __ZNK15CDXObjectsRange4sizeEv
0000000000380b94	cbz	w0, 0x380dc4
0000000000380b98	ldp	x25, x8, [sp, #0x28]
0000000000380b9c	cmp	x25, x8
0000000000380ba0	b.eq	0x380dc4
0000000000380ba4	ldr	x22, [x25, #0x28]
0000000000380ba8	cbz	x22, 0x380d88
0000000000380bac	ldr	x8, [x22]
0000000000380bb0	ldr	x8, [x8, #0x60]
0000000000380bb4	mov	x0, x22
0000000000380bb8	blr	x8
0000000000380bbc	cmp	w0, #0x3ec
0000000000380bc0	b.ne	0x380d88
0000000000380bc4	mov	x0, x22
0000000000380bc8	bl	0x575278 ; symbol stub for: __ZNK9CDXObject16ContainedObjectsEv
0000000000380bcc	stp	x0, x1, [sp, #0x18]
0000000000380bd0	add	x0, sp, #0x18
0000000000380bd4	bl	0x574c48 ; symbol stub for: __ZNK15CDXObjectsRange4sizeEv
0000000000380bd8	cbz	w0, 0x380d88
0000000000380bdc	ldp	x26, x8, [sp, #0x18]
0000000000380be0	cmp	x26, x8
0000000000380be4	b.eq	0x380d88
0000000000380be8	ldr	x22, [x26, #0x28]
0000000000380bec	cbz	x22, 0x380d4c
0000000000380bf0	mov	x8, sp
0000000000380bf4	mov	x1, x22
0000000000380bf8	mov	w2, #0x7d2
0000000000380bfc	bl	__ZNK16CHotkeyXMLParser17GetAttributeValueEP9CDXObjecti
0000000000380c00	ldursb	w8, [x29, #-0x79]
0000000000380c04	tbz	w8, #0x1f, 0x380c10
0000000000380c08	ldur	x0, [x29, #-0x90]
0000000000380c0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000380c10	ldr	q0, [sp]
0000000000380c14	stur	q0, [x29, #-0x90]
0000000000380c18	ldr	x8, [sp, #0x10]
0000000000380c1c	stur	x8, [x29, #-0x80]
0000000000380c20	mov	x8, sp
0000000000380c24	mov	x1, x21
0000000000380c28	mov	w2, #0x7d1
0000000000380c2c	bl	__ZNK16CHotkeyXMLParser17GetAttributeValueEP9CDXObjecti
0000000000380c30	ldursb	w8, [x29, #-0x59]
0000000000380c34	tbz	w8, #0x1f, 0x380c40
0000000000380c38	ldur	x0, [x29, #-0x70]
0000000000380c3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000380c40	ldr	q0, [sp]
0000000000380c44	stur	q0, [x29, #-0x70]
0000000000380c48	ldr	x8, [sp, #0x10]
0000000000380c4c	stur	x8, [x29, #-0x60]
0000000000380c50	mov	x8, sp
0000000000380c54	mov	x1, x22
0000000000380c58	mov	w2, #0x7d3
0000000000380c5c	bl	__ZNK16CHotkeyXMLParser17GetAttributeValueEP9CDXObjecti
0000000000380c60	ldrsb	w8, [sp, #0xb7]
0000000000380c64	tbz	w8, #0x1f, 0x380c70
0000000000380c68	ldr	x0, [sp, #0xa0]
0000000000380c6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000380c70	ldr	q0, [sp]
0000000000380c74	str	q0, [sp, #0xa0]
0000000000380c78	ldr	x8, [sp, #0x10]
0000000000380c7c	str	x8, [sp, #0xb0]
0000000000380c80	mov	x8, sp
0000000000380c84	mov	x1, x22
0000000000380c88	mov	w2, #0x7d4
0000000000380c8c	bl	__ZNK16CHotkeyXMLParser17GetAttributeValueEP9CDXObjecti
0000000000380c90	ldrsb	w8, [sp, #0x97]
0000000000380c94	tbz	w8, #0x1f, 0x380ca0
0000000000380c98	ldr	x0, [sp, #0x80]
0000000000380c9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000380ca0	ldr	q0, [sp]
0000000000380ca4	str	q0, [sp, #0x80]
0000000000380ca8	ldr	x8, [sp, #0x10]
0000000000380cac	str	x8, [sp, #0x90]
0000000000380cb0	mov	x8, sp
0000000000380cb4	mov	x1, x22
0000000000380cb8	mov	w2, #0x7d5
0000000000380cbc	bl	__ZNK16CHotkeyXMLParser17GetAttributeValueEP9CDXObjecti
0000000000380cc0	ldrsb	w8, [sp, #0x77]
0000000000380cc4	tbz	w8, #0x1f, 0x380cd0
0000000000380cc8	ldr	x0, [sp, #0x60]
0000000000380ccc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000380cd0	ldr	q0, [sp]
0000000000380cd4	str	q0, [sp, #0x60]
0000000000380cd8	ldr	x8, [sp, #0x10]
0000000000380cdc	str	x8, [sp, #0x70]
0000000000380ce0	add	x1, sp, #0xa0
0000000000380ce4	sub	x2, x29, #0x70
0000000000380ce8	mov	x0, x19
0000000000380cec	bl	__ZNK16CHotkeyXMLParser10GetCommandERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000380cf0	mov	x22, x0
0000000000380cf4	cbnz	x0, 0x380d20
0000000000380cf8	mov	w0, #0x48
0000000000380cfc	bl	0x5759bc ; symbol stub for: __Znwm
0000000000380d00	mov	x22, x0
0000000000380d04	add	x1, sp, #0xa0
0000000000380d08	sub	x2, x29, #0x70
0000000000380d0c	add	x3, sp, #0x60
0000000000380d10	bl	__ZN14CHotkeyCommandC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_
0000000000380d14	mov	x0, x19
0000000000380d18	mov	x1, x22
0000000000380d1c	bl	__ZN16CHotkeyXMLParser10AddCommandEP14CHotkeyCommand
0000000000380d20	mov	w0, #0x50
0000000000380d24	bl	0x5759bc ; symbol stub for: __Znwm
0000000000380d28	mov	x23, x0
0000000000380d2c	sub	x1, x29, #0x90
0000000000380d30	add	x3, sp, #0x80
0000000000380d34	add	x4, sp, #0x60
0000000000380d38	mov	x2, x22
0000000000380d3c	bl	__ZN7CHotkeyC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP14CHotkeyCommandS8_S8_
0000000000380d40	mov	x0, x19
0000000000380d44	mov	x1, x23
0000000000380d48	bl	__ZN16CHotkeyXMLParser9AddHotkeyEP7CHotkey
0000000000380d4c	ldr	x9, [x26, #0x8]
0000000000380d50	cbz	x9, 0x380d64
0000000000380d54	mov	x8, x9
0000000000380d58	ldr	x9, [x9]
0000000000380d5c	cbnz	x9, 0x380d54
0000000000380d60	b	0x380d78
0000000000380d64	ldr	x8, [x26, #0x10]
0000000000380d68	ldr	x9, [x8]
0000000000380d6c	cmp	x9, x26
0000000000380d70	mov	x26, x8
0000000000380d74	b.ne	0x380d64
0000000000380d78	ldr	x9, [sp, #0x20]
0000000000380d7c	mov	x26, x8
0000000000380d80	cmp	x8, x9
0000000000380d84	b.ne	0x380be8
0000000000380d88	ldr	x9, [x25, #0x8]
0000000000380d8c	cbz	x9, 0x380da0
0000000000380d90	mov	x8, x9
0000000000380d94	ldr	x9, [x9]
0000000000380d98	cbnz	x9, 0x380d90
0000000000380d9c	b	0x380db4
0000000000380da0	ldr	x8, [x25, #0x10]
0000000000380da4	ldr	x9, [x8]
0000000000380da8	cmp	x9, x25
0000000000380dac	mov	x25, x8
0000000000380db0	b.ne	0x380da0
0000000000380db4	ldr	x9, [sp, #0x30]
0000000000380db8	mov	x25, x8
0000000000380dbc	cmp	x8, x9
0000000000380dc0	b.ne	0x380ba4
0000000000380dc4	ldr	x9, [x24, #0x8]
0000000000380dc8	cbz	x9, 0x380ddc
0000000000380dcc	mov	x8, x9
0000000000380dd0	ldr	x9, [x9]
0000000000380dd4	cbnz	x9, 0x380dcc
0000000000380dd8	b	0x380df0
0000000000380ddc	ldr	x8, [x24, #0x10]
0000000000380de0	ldr	x9, [x8]
0000000000380de4	cmp	x9, x24
0000000000380de8	mov	x24, x8
0000000000380dec	b.ne	0x380ddc
0000000000380df0	ldr	x9, [sp, #0x40]
0000000000380df4	mov	x24, x8
0000000000380df8	cmp	x8, x9
0000000000380dfc	b.ne	0x380b78
0000000000380e00	cmp	x20, #0x0
0000000000380e04	cset	w19, ne
0000000000380e08	b	0x380e10
0000000000380e0c	mov	w19, #0x0
0000000000380e10	ldrsb	w8, [sp, #0x5f]
0000000000380e14	tbz	w8, #0x1f, 0x380e20
0000000000380e18	ldr	x0, [sp, #0x48]
0000000000380e1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000380e20	ldrsb	w8, [sp, #0x77]
0000000000380e24	tbz	w8, #0x1f, 0x380e30
0000000000380e28	ldr	x0, [sp, #0x60]
0000000000380e2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000380e30	ldrsb	w8, [sp, #0x97]
0000000000380e34	tbz	w8, #0x1f, 0x380e40
0000000000380e38	ldr	x0, [sp, #0x80]
0000000000380e3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000380e40	ldrsb	w8, [sp, #0xb7]
0000000000380e44	tbz	w8, #0x1f, 0x380e50
0000000000380e48	ldr	x0, [sp, #0xa0]
0000000000380e4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000380e50	ldursb	w8, [x29, #-0x79]
0000000000380e54	tbz	w8, #0x1f, 0x380e60
0000000000380e58	ldur	x0, [x29, #-0x90]
0000000000380e5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000380e60	ldursb	w8, [x29, #-0x59]
0000000000380e64	tbz	w8, #0x1f, 0x380e70
0000000000380e68	ldur	x0, [x29, #-0x70]
0000000000380e6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000380e70	mov	x0, x19
0000000000380e74	ldp	x29, x30, [sp, #0x150]
0000000000380e78	ldp	x20, x19, [sp, #0x140]
0000000000380e7c	ldp	x22, x21, [sp, #0x130]
0000000000380e80	ldp	x24, x23, [sp, #0x120]
0000000000380e84	ldp	x26, x25, [sp, #0x110]
0000000000380e88	ldp	x28, x27, [sp, #0x100]
0000000000380e8c	add	sp, sp, #0x160
0000000000380e90	ret
; ... (truncated 46 instructions)
```

### `CHotkeyXMLParser::GetHotkey(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK16CHotkeyXMLParser9GetHotkeyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：174 行

```asm
0000000000389508	sub	sp, sp, #0x60
000000000038950c	stp	x24, x23, [sp, #0x20]
0000000000389510	stp	x22, x21, [sp, #0x30]
0000000000389514	stp	x20, x19, [sp, #0x40]
0000000000389518	stp	x29, x30, [sp, #0x50]
000000000038951c	add	x29, sp, #0x50
0000000000389520	mov	x19, x2
0000000000389524	mov	x21, x1
0000000000389528	mov	x20, x0
000000000038952c	bl	__ZNK16CHotkeyXMLParser10FindHotkeyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000389530	mov	x22, x0
0000000000389534	cbnz	x0, 0x389774
0000000000389538	ldrsb	w8, [x21, #0x17]
000000000038953c	tbnz	w8, #0x1f, 0x389554
0000000000389540	ldr	q0, [x21]
0000000000389544	str	q0, [sp]
0000000000389548	ldr	x8, [x21, #0x10]
000000000038954c	str	x8, [sp, #0x10]
0000000000389550	b	0x389560
0000000000389554	ldp	x1, x2, [x21]
0000000000389558	mov	x0, sp
000000000038955c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000389560	ldrb	w9, [sp, #0x17]
0000000000389564	sxtb	w8, w9
0000000000389568	ldp	x11, x10, [sp]
000000000038956c	add	x12, x11, x10
0000000000389570	mov	x13, sp
0000000000389574	add	x14, x13, x9
0000000000389578	cmp	w8, #0x0
000000000038957c	csel	x22, x12, x14, lt
0000000000389580	csel	x23, x11, x13, lt
0000000000389584	cmp	x23, x22
0000000000389588	b.eq	0x3895ac
000000000038958c	ldrsb	w0, [x23]
0000000000389590	bl	0x575af4 ; symbol stub for: ___toupper
0000000000389594	strb	w0, [x23], #0x1
0000000000389598	cmp	x23, x22
000000000038959c	b.ne	0x38958c
00000000003895a0	ldrb	w9, [sp, #0x17]
00000000003895a4	ldr	x10, [sp, #0x8]
00000000003895a8	mov	x8, x9
00000000003895ac	sxtb	w11, w8
00000000003895b0	cmp	w11, #0x0
00000000003895b4	csel	x2, x10, x9, lt
00000000003895b8	ldrb	w11, [x21, #0x17]
00000000003895bc	sxtb	w10, w11
00000000003895c0	ldr	x12, [x21, #0x8]
00000000003895c4	cmp	w10, #0x0
00000000003895c8	csel	x11, x12, x11, lt
00000000003895cc	cmp	x2, x11
00000000003895d0	b.ne	0x389628
00000000003895d4	ldr	x11, [x21]
00000000003895d8	cmp	w10, #0x0
00000000003895dc	csel	x1, x11, x21, lt
00000000003895e0	tbnz	w8, #0x7, 0x38961c
00000000003895e4	cbz	x2, 0x38965c
00000000003895e8	sub	x9, x9, #0x1
00000000003895ec	mov	x10, sp
00000000003895f0	ldrb	w11, [x10], #0x1
00000000003895f4	ldrb	w12, [x1], #0x1
00000000003895f8	cmp	w11, w12
00000000003895fc	ccmp	x9, #0x0, #0x4, eq
0000000000389600	sub	x9, x9, #0x1
0000000000389604	b.ne	0x3895f0
0000000000389608	cmp	w11, w12
000000000038960c	b.ne	0x389628
0000000000389610	mov	x22, #0x0
0000000000389614	tbz	w8, #0x7, 0x389644
0000000000389618	b	0x389650
000000000038961c	ldr	x0, [sp]
0000000000389620	bl	0x575e84 ; symbol stub for: _memcmp
0000000000389624	cbz	w0, 0x38964c
0000000000389628	mov	x1, sp
000000000038962c	mov	x0, x20
0000000000389630	mov	x2, x19
0000000000389634	bl	__ZNK16CHotkeyXMLParser10FindHotkeyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000389638	mov	x22, x0
000000000038963c	ldrb	w8, [sp, #0x17]
0000000000389640	tbnz	w8, #0x7, 0x389650
0000000000389644	cbnz	x22, 0x389774
0000000000389648	b	0x38965c
000000000038964c	mov	x22, #0x0
0000000000389650	ldr	x0, [sp]
0000000000389654	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000389658	cbnz	x22, 0x389774
000000000038965c	ldrsb	w8, [x21, #0x17]
0000000000389660	tbnz	w8, #0x1f, 0x389678
0000000000389664	ldr	q0, [x21]
0000000000389668	str	q0, [sp]
000000000038966c	ldr	x8, [x21, #0x10]
0000000000389670	str	x8, [sp, #0x10]
0000000000389674	b	0x389684
0000000000389678	ldp	x1, x2, [x21]
000000000038967c	mov	x0, sp
0000000000389680	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000389684	ldrb	w9, [sp, #0x17]
0000000000389688	sxtb	w8, w9
000000000038968c	ldp	x11, x10, [sp]
0000000000389690	add	x12, x11, x10
0000000000389694	mov	x13, sp
0000000000389698	add	x14, x13, x9
000000000038969c	cmp	w8, #0x0
00000000003896a0	csel	x22, x12, x14, lt
00000000003896a4	csel	x23, x11, x13, lt
00000000003896a8	cmp	x23, x22
00000000003896ac	b.eq	0x3896d0
00000000003896b0	ldrsb	w0, [x23]
00000000003896b4	bl	0x575ae8 ; symbol stub for: ___tolower
00000000003896b8	strb	w0, [x23], #0x1
00000000003896bc	cmp	x23, x22
00000000003896c0	b.ne	0x3896b0
00000000003896c4	ldrb	w9, [sp, #0x17]
00000000003896c8	ldr	x10, [sp, #0x8]
00000000003896cc	mov	x8, x9
00000000003896d0	sxtb	w11, w8
00000000003896d4	cmp	w11, #0x0
00000000003896d8	csel	x2, x10, x9, lt
00000000003896dc	ldrb	w11, [x21, #0x17]
00000000003896e0	sxtb	w10, w11
00000000003896e4	ldr	x12, [x21, #0x8]
00000000003896e8	cmp	w10, #0x0
00000000003896ec	csel	x11, x12, x11, lt
00000000003896f0	cmp	x2, x11
00000000003896f4	b.ne	0x389748
00000000003896f8	ldr	x11, [x21]
00000000003896fc	cmp	w10, #0x0
0000000000389700	csel	x1, x11, x21, lt
0000000000389704	tbnz	w8, #0x7, 0x38973c
0000000000389708	cbz	x2, 0x389770
000000000038970c	sub	x9, x9, #0x1
0000000000389710	mov	x10, sp
0000000000389714	ldrb	w11, [x10], #0x1
0000000000389718	ldrb	w12, [x1], #0x1
000000000038971c	cmp	w11, w12
0000000000389720	ccmp	x9, #0x0, #0x4, eq
0000000000389724	sub	x9, x9, #0x1
0000000000389728	b.ne	0x389714
000000000038972c	cmp	w11, w12
0000000000389730	b.ne	0x389748
0000000000389734	mov	x22, #0x0
0000000000389738	b	0x389760
000000000038973c	ldr	x0, [sp]
0000000000389740	bl	0x575e84 ; symbol stub for: _memcmp
0000000000389744	cbz	w0, 0x389790
0000000000389748	mov	x1, sp
000000000038974c	mov	x0, x20
0000000000389750	mov	x2, x19
0000000000389754	bl	__ZNK16CHotkeyXMLParser10FindHotkeyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000389758	mov	x22, x0
000000000038975c	ldrb	w8, [sp, #0x17]
0000000000389760	tbz	w8, #0x7, 0x389774
0000000000389764	ldr	x0, [sp]
0000000000389768	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038976c	b	0x389774
0000000000389770	mov	x22, #0x0
0000000000389774	mov	x0, x22
0000000000389778	ldp	x29, x30, [sp, #0x50]
000000000038977c	ldp	x20, x19, [sp, #0x40]
0000000000389780	ldp	x22, x21, [sp, #0x30]
0000000000389784	ldp	x24, x23, [sp, #0x20]
0000000000389788	add	sp, sp, #0x60
000000000038978c	ret
0000000000389790	mov	x22, #0x0
0000000000389794	b	0x389764
0000000000389798	b	0x3897a4
000000000038979c	b	0x3897a4
00000000003897a0	b	0x3897a4
00000000003897a4	mov	x19, x0
00000000003897a8	ldrsb	w8, [sp, #0x17]
00000000003897ac	tbz	w8, #0x1f, 0x3897b8
00000000003897b0	ldr	x0, [sp]
00000000003897b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003897b8	mov	x0, x19
00000000003897bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CHotkeyXMLParser::GetSharedParser()`

- **符号原名**：`__ZN16CHotkeyXMLParser15GetSharedParserEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：152 行

```asm
000000000037f5a8	sub	sp, sp, #0x130
000000000037f5ac	stp	d9, d8, [sp, #0xe0]
000000000037f5b0	stp	x28, x27, [sp, #0xf0]
000000000037f5b4	stp	x22, x21, [sp, #0x100]
000000000037f5b8	stp	x20, x19, [sp, #0x110]
000000000037f5bc	stp	x29, x30, [sp, #0x120]
000000000037f5c0	add	x29, sp, #0x120
000000000037f5c4	mov	x19, x8
000000000037f5c8	adrp	x8, 850 ; 0x6d1000
000000000037f5cc	add	x8, x8, #0xf0
000000000037f5d0	ldaprb	w8, [x8]
000000000037f5d4	tbz	w8, #0x0, 0x37f744
000000000037f5d8	adrp	x8, 850 ; 0x6d1000
000000000037f5dc	add	x8, x8, #0x108
000000000037f5e0	ldaprb	w8, [x8]
000000000037f5e4	tbz	w8, #0x0, 0x37f770
000000000037f5e8	mov	x8, #0x7ff8000000000000
000000000037f5ec	stur	x8, [x29, #-0x48]
000000000037f5f0	add	x0, sp, #0x20
000000000037f5f4	bl	__ZN6CwFileC1Ev
000000000037f5f8	adrp	x1, 688 ; 0x62f000
000000000037f5fc	add	x1, x1, #0x5bf ; literal pool for: "hotkeys.xml"
000000000037f600	add	x0, sp, #0x8
000000000037f604	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000037f608	add	x0, sp, #0x8
000000000037f60c	add	x1, sp, #0x20
000000000037f610	mov	w2, #0x0
000000000037f614	mov	w3, #0x0
000000000037f618	bl	__Z22InitChemDrawFolderFileRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP6CwFileb14FinderFileType
000000000037f61c	mov	x20, x0
000000000037f620	ldrsb	w8, [sp, #0x1f]
000000000037f624	tbnz	w8, #0x1f, 0x37f630
000000000037f628	cbnz	w20, 0x37f664
000000000037f62c	b	0x37f63c
000000000037f630	ldr	x0, [sp, #0x8]
000000000037f634	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037f638	cbnz	w20, 0x37f664
000000000037f63c	add	x0, sp, #0x20
000000000037f640	mov	w1, #0x4d44
000000000037f644	movk	w1, #0x4348, lsl #16
000000000037f648	bl	__ZN13FileInterface4OpenEj
000000000037f64c	cbnz	w0, 0x37f664
000000000037f650	add	x0, sp, #0x20
000000000037f654	sub	x1, x29, #0x48
000000000037f658	bl	__ZNK6CwFile10GetModTimeEP7TimeRec
000000000037f65c	add	x0, sp, #0x20
000000000037f660	bl	__ZN13FileInterface5CloseEv
000000000037f664	adrp	x8, 788 ; 0x693000
000000000037f668	add	x8, x8, #0x88
000000000037f66c	add	x8, x8, #0x10
000000000037f670	str	x8, [sp, #0x20]
000000000037f674	add	x8, sp, #0x20
000000000037f678	add	x0, x8, #0x48
000000000037f67c	bl	__ZN16MacFileReferenceD1Ev
000000000037f680	add	x0, sp, #0x20
000000000037f684	bl	__ZN13FileInterfaceD2Ev
000000000037f688	ldur	d8, [x29, #-0x48]
000000000037f68c	adrp	x21, 850 ; 0x6d1000
000000000037f690	ldr	x8, [x21, #0xf8]
000000000037f694	adrp	x22, 850 ; 0x6d1000
000000000037f698	cbz	x8, 0x37f6a8
000000000037f69c	ldr	d0, [x22, #0xe8]
000000000037f6a0	fcmp	d8, d0
000000000037f6a4	b.ls	0x37f70c
000000000037f6a8	mov	w0, #0xf0
000000000037f6ac	bl	0x5759bc ; symbol stub for: __Znwm
000000000037f6b0	mov	x20, x0
000000000037f6b4	bl	__ZN16CHotkeyXMLParserC2Ev
000000000037f6b8	add	x0, sp, #0x20
000000000037f6bc	mov	x1, x20
000000000037f6c0	bl	__ZNSt3__110shared_ptrIK16CHotkeyXMLParserEC2B8ue170006IS1_vEEPT_
000000000037f6c4	adrp	x0, 850 ; 0x6d1000
000000000037f6c8	add	x0, x0, #0xf8
000000000037f6cc	add	x1, sp, #0x20
000000000037f6d0	bl	__ZNSt3__110shared_ptrIK16CHotkeyXMLParserEaSB8ue170006EOS3_
000000000037f6d4	ldr	x20, [sp, #0x28]
000000000037f6d8	cbz	x20, 0x37f704
000000000037f6dc	add	x8, x20, #0x8
000000000037f6e0	mov	x9, #-0x1
000000000037f6e4	ldaddal	x9, x8, [x8]
000000000037f6e8	cbnz	x8, 0x37f704
000000000037f6ec	ldr	x8, [x20]
000000000037f6f0	ldr	x8, [x8, #0x10]
000000000037f6f4	mov	x0, x20
000000000037f6f8	blr	x8
000000000037f6fc	mov	x0, x20
000000000037f700	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000037f704	str	d8, [x22, #0xe8]
000000000037f708	ldr	x8, [x21, #0xf8]
000000000037f70c	adrp	x9, 850 ; 0x6d1000
000000000037f710	ldr	x9, [x9, #0x100]
000000000037f714	stp	x8, x9, [x19]
000000000037f718	cbz	x9, 0x37f728
000000000037f71c	add	x8, x9, #0x8
000000000037f720	mov	w9, #0x1
000000000037f724	ldadd	x9, x8, [x8]
000000000037f728	ldp	x29, x30, [sp, #0x120]
000000000037f72c	ldp	x20, x19, [sp, #0x110]
000000000037f730	ldp	x22, x21, [sp, #0x100]
000000000037f734	ldp	x28, x27, [sp, #0xf0]
000000000037f738	ldp	d9, d8, [sp, #0xe0]
000000000037f73c	add	sp, sp, #0x130
000000000037f740	ret
000000000037f744	adrp	x0, 850 ; 0x6d1000
000000000037f748	add	x0, x0, #0xf0
000000000037f74c	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
000000000037f750	cbz	w0, 0x37f5d8
000000000037f754	mov	x8, #0x7ff8000000000000
000000000037f758	adrp	x9, 850 ; 0x6d1000
000000000037f75c	str	x8, [x9, #0xe8]
000000000037f760	adrp	x0, 850 ; 0x6d1000
000000000037f764	add	x0, x0, #0xf0
000000000037f768	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
000000000037f76c	b	0x37f5d8
000000000037f770	adrp	x0, 850 ; 0x6d1000
000000000037f774	add	x0, x0, #0x108
000000000037f778	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
000000000037f77c	cbz	w0, 0x37f5e8
000000000037f780	adrp	x0, 0 ; 0x37f000
000000000037f784	add	x0, x0, #0x808
000000000037f788	adrp	x1, 850 ; 0x6d1000
000000000037f78c	add	x1, x1, #0xf8
000000000037f790	adrp	x2, -895 ; 0x0
000000000037f794	add	x2, x2, #0x0
000000000037f798	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
000000000037f79c	adrp	x0, 850 ; 0x6d1000
000000000037f7a0	add	x0, x0, #0x108
000000000037f7a4	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
000000000037f7a8	b	0x37f5e8
000000000037f7ac	mov	x19, x0
000000000037f7b0	mov	x0, x20
000000000037f7b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037f7b8	b	0x37f800
000000000037f7bc	b	0x37f7d8
000000000037f7c0	mov	x19, x0
000000000037f7c4	ldrsb	w8, [sp, #0x1f]
000000000037f7c8	tbz	w8, #0x1f, 0x37f7dc
000000000037f7cc	ldr	x0, [sp, #0x8]
000000000037f7d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037f7d4	b	0x37f7dc
000000000037f7d8	mov	x19, x0
000000000037f7dc	adrp	x8, 788 ; 0x693000
000000000037f7e0	add	x8, x8, #0x88
000000000037f7e4	add	x8, x8, #0x10
000000000037f7e8	str	x8, [sp, #0x20]
000000000037f7ec	add	x8, sp, #0x20
000000000037f7f0	add	x0, x8, #0x48
000000000037f7f4	bl	__ZN16MacFileReferenceD1Ev
000000000037f7f8	add	x0, sp, #0x20
000000000037f7fc	bl	__ZN13FileInterfaceD2Ev
000000000037f800	mov	x0, x19
000000000037f804	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CHotkeyXMLParser::RemoveHotkey(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN16CHotkeyXMLParser12RemoveHotkeyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：137 行

```asm
0000000000389bf8	sub	sp, sp, #0x80
0000000000389bfc	stp	x28, x27, [sp, #0x20]
0000000000389c00	stp	x26, x25, [sp, #0x30]
0000000000389c04	stp	x24, x23, [sp, #0x40]
0000000000389c08	stp	x22, x21, [sp, #0x50]
0000000000389c0c	stp	x20, x19, [sp, #0x60]
0000000000389c10	stp	x29, x30, [sp, #0x70]
0000000000389c14	add	x29, sp, #0x70
0000000000389c18	ldrb	w8, [x1, #0x17]
0000000000389c1c	sxtb	w9, w8
0000000000389c20	ldr	x10, [x1, #0x8]
0000000000389c24	cmp	w9, #0x0
0000000000389c28	csel	x8, x10, x8, lt
0000000000389c2c	cbz	x8, 0x389dfc
0000000000389c30	mov	x19, x2
0000000000389c34	ldrb	w8, [x2, #0x17]
0000000000389c38	sxtb	w9, w8
0000000000389c3c	ldr	x10, [x2, #0x8]
0000000000389c40	cmp	w9, #0x0
0000000000389c44	csel	x8, x10, x8, lt
0000000000389c48	cbz	x8, 0x389dfc
0000000000389c4c	mov	x20, x1
0000000000389c50	mov	x22, x0
0000000000389c54	mov	x26, x0
0000000000389c58	ldr	x25, [x26, #0xe0]!
0000000000389c5c	sub	x21, x26, #0x8
0000000000389c60	mov	x24, x26
0000000000389c64	cbz	x25, 0x389c98
0000000000389c68	add	x23, x22, #0xe8
0000000000389c6c	mov	x24, x26
0000000000389c70	add	x1, x25, #0x20
0000000000389c74	mov	x0, x23
0000000000389c78	mov	x2, x19
0000000000389c7c	bl	__ZNKSt3__14lessINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEclB8ue170006ERKS6_S9_
0000000000389c80	add	x8, x25, #0x8
0000000000389c84	cmp	w0, #0x0
0000000000389c88	csel	x8, x8, x25, ne
0000000000389c8c	csel	x24, x24, x25, ne
0000000000389c90	ldr	x25, [x8]
0000000000389c94	cbnz	x25, 0x389c70
0000000000389c98	add	x23, x22, #0xe8
0000000000389c9c	mov	x27, sp
0000000000389ca0	mov	x22, x24
0000000000389ca4	ldr	x25, [x26]
0000000000389ca8	mov	x24, x26
0000000000389cac	cbz	x25, 0x389cdc
0000000000389cb0	mov	x24, x26
0000000000389cb4	add	x2, x25, #0x20
0000000000389cb8	mov	x0, x23
0000000000389cbc	mov	x1, x19
0000000000389cc0	bl	__ZNKSt3__14lessINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEclB8ue170006ERKS6_S9_
0000000000389cc4	add	x8, x25, #0x8
0000000000389cc8	cmp	w0, #0x0
0000000000389ccc	csel	x8, x25, x8, ne
0000000000389cd0	csel	x24, x25, x24, ne
0000000000389cd4	ldr	x25, [x8]
0000000000389cd8	cbnz	x25, 0x389cb4
0000000000389cdc	cmp	x22, x24
0000000000389ce0	b.eq	0x389dfc
0000000000389ce4	ldr	x8, [x22, #0x38]
0000000000389ce8	ldrsb	w9, [x8, #0x17]
0000000000389cec	tbnz	w9, #0x1f, 0x389d04
0000000000389cf0	ldr	q0, [x8]
0000000000389cf4	ldr	x8, [x8, #0x10]
0000000000389cf8	str	x8, [sp, #0x10]
0000000000389cfc	str	q0, [sp]
0000000000389d00	b	0x389d10
0000000000389d04	ldp	x1, x2, [x8]
0000000000389d08	mov	x0, sp
0000000000389d0c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000389d10	ldrb	w8, [sp, #0x17]
0000000000389d14	sxtb	w9, w8
0000000000389d18	ldr	x10, [sp, #0x8]
0000000000389d1c	cmp	w9, #0x0
0000000000389d20	csel	x2, x10, x8, lt
0000000000389d24	ldrb	w10, [x20, #0x17]
0000000000389d28	sxtb	w9, w10
0000000000389d2c	ldr	x11, [x20, #0x8]
0000000000389d30	cmp	w9, #0x0
0000000000389d34	csel	x10, x11, x10, lt
0000000000389d38	cmp	x2, x10
0000000000389d3c	b.ne	0x389d80
0000000000389d40	ldr	x10, [x20]
0000000000389d44	cmp	w9, #0x0
0000000000389d48	csel	x1, x10, x20, lt
0000000000389d4c	tbnz	w8, #0x7, 0x389d90
0000000000389d50	cbz	x2, 0x389de0
0000000000389d54	mov	x9, #0x0
0000000000389d58	sub	x8, x8, #0x1
0000000000389d5c	ldrb	w10, [x27, x9]
0000000000389d60	ldrb	w11, [x1, x9]
0000000000389d64	cmp	w10, w11
0000000000389d68	ccmp	x8, x9, #0x4, eq
0000000000389d6c	add	x9, x9, #0x1
0000000000389d70	b.ne	0x389d5c
0000000000389d74	cmp	w10, w11
0000000000389d78	b.ne	0x389dac
0000000000389d7c	b	0x389de0
0000000000389d80	tbz	w8, #0x7, 0x389dac
0000000000389d84	ldr	x0, [sp]
0000000000389d88	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000389d8c	b	0x389dac
0000000000389d90	ldr	x24, [sp]
0000000000389d94	mov	x0, x24
0000000000389d98	bl	0x575e84 ; symbol stub for: _memcmp
0000000000389d9c	mov	x25, x0
0000000000389da0	mov	x0, x24
0000000000389da4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000389da8	cbz	w25, 0x389de0
0000000000389dac	ldr	x8, [x22, #0x8]
0000000000389db0	cbz	x8, 0x389dc8
0000000000389db4	ldr	x9, [x8]
0000000000389db8	mov	x24, x8
0000000000389dbc	mov	x8, x9
0000000000389dc0	cbnz	x9, 0x389db4
0000000000389dc4	b	0x389ca0
0000000000389dc8	ldr	x24, [x22, #0x10]
0000000000389dcc	ldr	x8, [x24]
0000000000389dd0	cmp	x8, x22
0000000000389dd4	mov	x22, x24
0000000000389dd8	b.ne	0x389dc8
0000000000389ddc	b	0x389ca0
0000000000389de0	ldr	x0, [x22, #0x38]
0000000000389de4	cbz	x0, 0x389df0
0000000000389de8	bl	__ZN7CHotkeyD2Ev
0000000000389dec	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000389df0	mov	x0, x21
0000000000389df4	mov	x1, x22
0000000000389df8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP7CHotkeyEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE5eraseENS_21__tree_const_iteratorISA_PNS_11__tree_nodeISA_PvEElEE
0000000000389dfc	ldp	x29, x30, [sp, #0x70]
0000000000389e00	ldp	x20, x19, [sp, #0x60]
0000000000389e04	ldp	x22, x21, [sp, #0x50]
0000000000389e08	ldp	x24, x23, [sp, #0x40]
0000000000389e0c	ldp	x26, x25, [sp, #0x30]
0000000000389e10	ldp	x28, x27, [sp, #0x20]
0000000000389e14	add	sp, sp, #0x80
0000000000389e18	ret
```

### `CHotkeyXMLParser::IsHotkeyDefined(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK16CHotkeyXMLParser15IsHotkeyDefinedERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：135 行

```asm
00000000003897c0	sub	sp, sp, #0x80
00000000003897c4	stp	x28, x27, [sp, #0x20]
00000000003897c8	stp	x26, x25, [sp, #0x30]
00000000003897cc	stp	x24, x23, [sp, #0x40]
00000000003897d0	stp	x22, x21, [sp, #0x50]
00000000003897d4	stp	x20, x19, [sp, #0x60]
00000000003897d8	stp	x29, x30, [sp, #0x70]
00000000003897dc	add	x29, sp, #0x70
00000000003897e0	ldrb	w8, [x1, #0x17]
00000000003897e4	sxtb	w9, w8
00000000003897e8	ldr	x10, [x1, #0x8]
00000000003897ec	cmp	w9, #0x0
00000000003897f0	csel	x8, x10, x8, lt
00000000003897f4	cbz	x8, 0x3899a4
00000000003897f8	mov	x19, x2
00000000003897fc	ldrb	w8, [x2, #0x17]
0000000000389800	sxtb	w9, w8
0000000000389804	ldr	x10, [x2, #0x8]
0000000000389808	cmp	w9, #0x0
000000000038980c	csel	x8, x10, x8, lt
0000000000389810	cbz	x8, 0x3899a4
0000000000389814	mov	x20, x1
0000000000389818	mov	x21, x0
000000000038981c	mov	x24, x0
0000000000389820	ldr	x25, [x24, #0xe0]!
0000000000389824	mov	x23, x24
0000000000389828	cbz	x25, 0x38985c
000000000038982c	add	x22, x21, #0xe8
0000000000389830	mov	x23, x24
0000000000389834	add	x1, x25, #0x20
0000000000389838	mov	x0, x22
000000000038983c	mov	x2, x19
0000000000389840	bl	__ZNKSt3__14lessINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEclB8ue170006ERKS6_S9_
0000000000389844	add	x8, x25, #0x8
0000000000389848	cmp	w0, #0x0
000000000038984c	csel	x8, x8, x25, ne
0000000000389850	csel	x23, x23, x25, ne
0000000000389854	ldr	x25, [x8]
0000000000389858	cbnz	x25, 0x389834
000000000038985c	add	x21, x21, #0xe8
0000000000389860	mov	x25, sp
0000000000389864	mov	x26, x23
0000000000389868	ldr	x22, [x24]
000000000038986c	mov	x27, x24
0000000000389870	cbz	x22, 0x3898a0
0000000000389874	mov	x27, x24
0000000000389878	add	x2, x22, #0x20
000000000038987c	mov	x0, x21
0000000000389880	mov	x1, x19
0000000000389884	bl	__ZNKSt3__14lessINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEclB8ue170006ERKS6_S9_
0000000000389888	add	x8, x22, #0x8
000000000038988c	cmp	w0, #0x0
0000000000389890	csel	x8, x22, x8, ne
0000000000389894	csel	x27, x22, x27, ne
0000000000389898	ldr	x22, [x8]
000000000038989c	cbnz	x22, 0x389878
00000000003898a0	cmp	x26, x27
00000000003898a4	b.eq	0x3899ac
00000000003898a8	ldr	x8, [x26, #0x38]
00000000003898ac	ldrsb	w9, [x8, #0x17]
00000000003898b0	tbnz	w9, #0x1f, 0x3898c8
00000000003898b4	ldr	q0, [x8]
00000000003898b8	ldr	x8, [x8, #0x10]
00000000003898bc	str	x8, [sp, #0x10]
00000000003898c0	str	q0, [sp]
00000000003898c4	b	0x3898d4
00000000003898c8	ldp	x1, x2, [x8]
00000000003898cc	mov	x0, sp
00000000003898d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003898d4	ldrb	w8, [sp, #0x17]
00000000003898d8	sxtb	w9, w8
00000000003898dc	ldr	x10, [sp, #0x8]
00000000003898e0	cmp	w9, #0x0
00000000003898e4	csel	x2, x10, x8, lt
00000000003898e8	ldrb	w10, [x20, #0x17]
00000000003898ec	sxtb	w9, w10
00000000003898f0	ldr	x11, [x20, #0x8]
00000000003898f4	cmp	w9, #0x0
00000000003898f8	csel	x10, x11, x10, lt
00000000003898fc	cmp	x2, x10
0000000000389900	b.ne	0x389944
0000000000389904	ldr	x10, [x20]
0000000000389908	cmp	w9, #0x0
000000000038990c	csel	x1, x10, x20, lt
0000000000389910	tbnz	w8, #0x7, 0x389954
0000000000389914	cbz	x2, 0x3899d4
0000000000389918	mov	x9, #0x0
000000000038991c	sub	x8, x8, #0x1
0000000000389920	ldrb	w10, [x25, x9]
0000000000389924	ldrb	w11, [x1, x9]
0000000000389928	cmp	w10, w11
000000000038992c	ccmp	x8, x9, #0x4, eq
0000000000389930	add	x9, x9, #0x1
0000000000389934	b.ne	0x389920
0000000000389938	cmp	w10, w11
000000000038993c	b.ne	0x389970
0000000000389940	b	0x3899ac
0000000000389944	tbz	w8, #0x7, 0x389970
0000000000389948	ldr	x0, [sp]
000000000038994c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000389950	b	0x389970
0000000000389954	ldr	x22, [sp]
0000000000389958	mov	x0, x22
000000000038995c	bl	0x575e84 ; symbol stub for: _memcmp
0000000000389960	mov	x23, x0
0000000000389964	mov	x0, x22
0000000000389968	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038996c	cbz	w23, 0x3899ac
0000000000389970	ldr	x8, [x26, #0x8]
0000000000389974	cbz	x8, 0x38998c
0000000000389978	ldr	x9, [x8]
000000000038997c	mov	x23, x8
0000000000389980	mov	x8, x9
0000000000389984	cbnz	x9, 0x389978
0000000000389988	b	0x389864
000000000038998c	ldr	x23, [x26, #0x10]
0000000000389990	ldr	x8, [x23]
0000000000389994	cmp	x8, x26
0000000000389998	mov	x26, x23
000000000038999c	b.ne	0x38998c
00000000003899a0	b	0x389864
00000000003899a4	mov	w0, #0x0
00000000003899a8	b	0x3899b4
00000000003899ac	cmp	x26, x27
00000000003899b0	cset	w0, ne
00000000003899b4	ldp	x29, x30, [sp, #0x70]
00000000003899b8	ldp	x20, x19, [sp, #0x60]
00000000003899bc	ldp	x22, x21, [sp, #0x50]
00000000003899c0	ldp	x24, x23, [sp, #0x40]
00000000003899c4	ldp	x26, x25, [sp, #0x30]
00000000003899c8	ldp	x28, x27, [sp, #0x20]
00000000003899cc	add	sp, sp, #0x80
00000000003899d0	ret
00000000003899d4	mov	w0, #0x1
00000000003899d8	b	0x3899b4
```

### `CHotkeyXMLParser::IsCommandDefined(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK16CHotkeyXMLParser16IsCommandDefinedERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：135 行

```asm
00000000003899dc	sub	sp, sp, #0x80
00000000003899e0	stp	x28, x27, [sp, #0x20]
00000000003899e4	stp	x26, x25, [sp, #0x30]
00000000003899e8	stp	x24, x23, [sp, #0x40]
00000000003899ec	stp	x22, x21, [sp, #0x50]
00000000003899f0	stp	x20, x19, [sp, #0x60]
00000000003899f4	stp	x29, x30, [sp, #0x70]
00000000003899f8	add	x29, sp, #0x70
00000000003899fc	ldrb	w8, [x1, #0x17]
0000000000389a00	sxtb	w9, w8
0000000000389a04	ldr	x10, [x1, #0x8]
0000000000389a08	cmp	w9, #0x0
0000000000389a0c	csel	x8, x10, x8, lt
0000000000389a10	cbz	x8, 0x389bc0
0000000000389a14	mov	x19, x2
0000000000389a18	ldrb	w8, [x2, #0x17]
0000000000389a1c	sxtb	w9, w8
0000000000389a20	ldr	x10, [x2, #0x8]
0000000000389a24	cmp	w9, #0x0
0000000000389a28	csel	x8, x10, x8, lt
0000000000389a2c	cbz	x8, 0x389bc0
0000000000389a30	mov	x20, x1
0000000000389a34	mov	x21, x0
0000000000389a38	mov	x24, x0
0000000000389a3c	ldr	x25, [x24, #0xc8]!
0000000000389a40	mov	x23, x24
0000000000389a44	cbz	x25, 0x389a78
0000000000389a48	add	x22, x21, #0xd0
0000000000389a4c	mov	x23, x24
0000000000389a50	add	x1, x25, #0x20
0000000000389a54	mov	x0, x22
0000000000389a58	mov	x2, x19
0000000000389a5c	bl	__ZNKSt3__14lessINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEclB8ue170006ERKS6_S9_
0000000000389a60	add	x8, x25, #0x8
0000000000389a64	cmp	w0, #0x0
0000000000389a68	csel	x8, x8, x25, ne
0000000000389a6c	csel	x23, x23, x25, ne
0000000000389a70	ldr	x25, [x8]
0000000000389a74	cbnz	x25, 0x389a50
0000000000389a78	add	x21, x21, #0xd0
0000000000389a7c	mov	x25, sp
0000000000389a80	mov	x26, x23
0000000000389a84	ldr	x22, [x24]
0000000000389a88	mov	x27, x24
0000000000389a8c	cbz	x22, 0x389abc
0000000000389a90	mov	x27, x24
0000000000389a94	add	x2, x22, #0x20
0000000000389a98	mov	x0, x21
0000000000389a9c	mov	x1, x19
0000000000389aa0	bl	__ZNKSt3__14lessINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEclB8ue170006ERKS6_S9_
0000000000389aa4	add	x8, x22, #0x8
0000000000389aa8	cmp	w0, #0x0
0000000000389aac	csel	x8, x22, x8, ne
0000000000389ab0	csel	x27, x22, x27, ne
0000000000389ab4	ldr	x22, [x8]
0000000000389ab8	cbnz	x22, 0x389a94
0000000000389abc	cmp	x26, x27
0000000000389ac0	b.eq	0x389bc8
0000000000389ac4	ldr	x8, [x26, #0x38]
0000000000389ac8	ldrsb	w9, [x8, #0x17]
0000000000389acc	tbnz	w9, #0x1f, 0x389ae4
0000000000389ad0	ldr	q0, [x8]
0000000000389ad4	ldr	x8, [x8, #0x10]
0000000000389ad8	str	x8, [sp, #0x10]
0000000000389adc	str	q0, [sp]
0000000000389ae0	b	0x389af0
0000000000389ae4	ldp	x1, x2, [x8]
0000000000389ae8	mov	x0, sp
0000000000389aec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000389af0	ldrb	w8, [sp, #0x17]
0000000000389af4	sxtb	w9, w8
0000000000389af8	ldr	x10, [sp, #0x8]
0000000000389afc	cmp	w9, #0x0
0000000000389b00	csel	x2, x10, x8, lt
0000000000389b04	ldrb	w10, [x20, #0x17]
0000000000389b08	sxtb	w9, w10
0000000000389b0c	ldr	x11, [x20, #0x8]
0000000000389b10	cmp	w9, #0x0
0000000000389b14	csel	x10, x11, x10, lt
0000000000389b18	cmp	x2, x10
0000000000389b1c	b.ne	0x389b60
0000000000389b20	ldr	x10, [x20]
0000000000389b24	cmp	w9, #0x0
0000000000389b28	csel	x1, x10, x20, lt
0000000000389b2c	tbnz	w8, #0x7, 0x389b70
0000000000389b30	cbz	x2, 0x389bf0
0000000000389b34	mov	x9, #0x0
0000000000389b38	sub	x8, x8, #0x1
0000000000389b3c	ldrb	w10, [x25, x9]
0000000000389b40	ldrb	w11, [x1, x9]
0000000000389b44	cmp	w10, w11
0000000000389b48	ccmp	x8, x9, #0x4, eq
0000000000389b4c	add	x9, x9, #0x1
0000000000389b50	b.ne	0x389b3c
0000000000389b54	cmp	w10, w11
0000000000389b58	b.ne	0x389b8c
0000000000389b5c	b	0x389bc8
0000000000389b60	tbz	w8, #0x7, 0x389b8c
0000000000389b64	ldr	x0, [sp]
0000000000389b68	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000389b6c	b	0x389b8c
0000000000389b70	ldr	x22, [sp]
0000000000389b74	mov	x0, x22
0000000000389b78	bl	0x575e84 ; symbol stub for: _memcmp
0000000000389b7c	mov	x23, x0
0000000000389b80	mov	x0, x22
0000000000389b84	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000389b88	cbz	w23, 0x389bc8
0000000000389b8c	ldr	x8, [x26, #0x8]
0000000000389b90	cbz	x8, 0x389ba8
0000000000389b94	ldr	x9, [x8]
0000000000389b98	mov	x23, x8
0000000000389b9c	mov	x8, x9
0000000000389ba0	cbnz	x9, 0x389b94
0000000000389ba4	b	0x389a80
0000000000389ba8	ldr	x23, [x26, #0x10]
0000000000389bac	ldr	x8, [x23]
0000000000389bb0	cmp	x8, x26
0000000000389bb4	mov	x26, x23
0000000000389bb8	b.ne	0x389ba8
0000000000389bbc	b	0x389a80
0000000000389bc0	mov	w0, #0x0
0000000000389bc4	b	0x389bd0
0000000000389bc8	cmp	x26, x27
0000000000389bcc	cset	w0, ne
0000000000389bd0	ldp	x29, x30, [sp, #0x70]
0000000000389bd4	ldp	x20, x19, [sp, #0x60]
0000000000389bd8	ldp	x22, x21, [sp, #0x50]
0000000000389bdc	ldp	x24, x23, [sp, #0x40]
0000000000389be0	ldp	x26, x25, [sp, #0x30]
0000000000389be4	ldp	x28, x27, [sp, #0x20]
0000000000389be8	add	sp, sp, #0x80
0000000000389bec	ret
0000000000389bf0	mov	w0, #0x1
0000000000389bf4	b	0x389bd0
```

### `CHotkeyXMLParser::GetCommand(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK16CHotkeyXMLParser10GetCommandERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：130 行

```asm
00000000003889e4	sub	sp, sp, #0x70
00000000003889e8	stp	x26, x25, [sp, #0x20]
00000000003889ec	stp	x24, x23, [sp, #0x30]
00000000003889f0	stp	x22, x21, [sp, #0x40]
00000000003889f4	stp	x20, x19, [sp, #0x50]
00000000003889f8	stp	x29, x30, [sp, #0x60]
00000000003889fc	add	x29, sp, #0x60
0000000000388a00	ldrb	w8, [x1, #0x17]
0000000000388a04	sxtb	w9, w8
0000000000388a08	ldr	x10, [x1, #0x8]
0000000000388a0c	cmp	w9, #0x0
0000000000388a10	csel	x8, x10, x8, lt
0000000000388a14	cbz	x8, 0x388bc4
0000000000388a18	mov	x19, x2
0000000000388a1c	ldrb	w8, [x2, #0x17]
0000000000388a20	sxtb	w9, w8
0000000000388a24	ldr	x10, [x2, #0x8]
0000000000388a28	cmp	w9, #0x0
0000000000388a2c	csel	x8, x10, x8, lt
0000000000388a30	cbz	x8, 0x388bc4
0000000000388a34	mov	x20, x1
0000000000388a38	mov	x21, x0
0000000000388a3c	mov	x24, x0
0000000000388a40	ldr	x25, [x24, #0xc8]!
0000000000388a44	mov	x23, x24
0000000000388a48	cbz	x25, 0x388a7c
0000000000388a4c	add	x22, x21, #0xd0
0000000000388a50	mov	x23, x24
0000000000388a54	add	x1, x25, #0x20
0000000000388a58	mov	x0, x22
0000000000388a5c	mov	x2, x19
0000000000388a60	bl	__ZNKSt3__14lessINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEclB8ue170006ERKS6_S9_
0000000000388a64	add	x8, x25, #0x8
0000000000388a68	cmp	w0, #0x0
0000000000388a6c	csel	x8, x8, x25, ne
0000000000388a70	csel	x23, x23, x25, ne
0000000000388a74	ldr	x25, [x8]
0000000000388a78	cbnz	x25, 0x388a54
0000000000388a7c	add	x21, x21, #0xd0
0000000000388a80	mov	x25, sp
0000000000388a84	mov	x26, x23
0000000000388a88	ldr	x23, [x24]
0000000000388a8c	mov	x22, x24
0000000000388a90	cbz	x23, 0x388ac0
0000000000388a94	mov	x22, x24
0000000000388a98	add	x2, x23, #0x20
0000000000388a9c	mov	x0, x21
0000000000388aa0	mov	x1, x19
0000000000388aa4	bl	__ZNKSt3__14lessINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEclB8ue170006ERKS6_S9_
0000000000388aa8	add	x8, x23, #0x8
0000000000388aac	cmp	w0, #0x0
0000000000388ab0	csel	x8, x23, x8, ne
0000000000388ab4	csel	x22, x23, x22, ne
0000000000388ab8	ldr	x23, [x8]
0000000000388abc	cbnz	x23, 0x388a98
0000000000388ac0	cmp	x26, x22
0000000000388ac4	b.eq	0x388bc4
0000000000388ac8	ldr	x8, [x26, #0x38]
0000000000388acc	ldrsb	w9, [x8, #0x17]
0000000000388ad0	tbnz	w9, #0x1f, 0x388ae8
0000000000388ad4	ldr	q0, [x8]
0000000000388ad8	ldr	x8, [x8, #0x10]
0000000000388adc	str	x8, [sp, #0x10]
0000000000388ae0	str	q0, [sp]
0000000000388ae4	b	0x388af4
0000000000388ae8	ldp	x1, x2, [x8]
0000000000388aec	mov	x0, sp
0000000000388af0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000388af4	ldrb	w8, [sp, #0x17]
0000000000388af8	sxtb	w9, w8
0000000000388afc	ldr	x10, [sp, #0x8]
0000000000388b00	cmp	w9, #0x0
0000000000388b04	csel	x2, x10, x8, lt
0000000000388b08	ldrb	w10, [x20, #0x17]
0000000000388b0c	sxtb	w9, w10
0000000000388b10	ldr	x11, [x20, #0x8]
0000000000388b14	cmp	w9, #0x0
0000000000388b18	csel	x10, x11, x10, lt
0000000000388b1c	cmp	x2, x10
0000000000388b20	b.ne	0x388b64
0000000000388b24	ldr	x10, [x20]
0000000000388b28	cmp	w9, #0x0
0000000000388b2c	csel	x1, x10, x20, lt
0000000000388b30	tbnz	w8, #0x7, 0x388b74
0000000000388b34	cbz	x2, 0x388be4
0000000000388b38	mov	x9, #0x0
0000000000388b3c	sub	x8, x8, #0x1
0000000000388b40	ldrb	w10, [x25, x9]
0000000000388b44	ldrb	w11, [x1, x9]
0000000000388b48	cmp	w10, w11
0000000000388b4c	ccmp	x8, x9, #0x4, eq
0000000000388b50	add	x9, x9, #0x1
0000000000388b54	b.ne	0x388b40
0000000000388b58	cmp	w10, w11
0000000000388b5c	b.ne	0x388b90
0000000000388b60	b	0x388be4
0000000000388b64	tbz	w8, #0x7, 0x388b90
0000000000388b68	ldr	x0, [sp]
0000000000388b6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000388b70	b	0x388b90
0000000000388b74	ldr	x22, [sp]
0000000000388b78	mov	x0, x22
0000000000388b7c	bl	0x575e84 ; symbol stub for: _memcmp
0000000000388b80	mov	x23, x0
0000000000388b84	mov	x0, x22
0000000000388b88	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000388b8c	cbz	w23, 0x388be4
0000000000388b90	ldr	x8, [x26, #0x8]
0000000000388b94	cbz	x8, 0x388bac
0000000000388b98	ldr	x9, [x8]
0000000000388b9c	mov	x23, x8
0000000000388ba0	mov	x8, x9
0000000000388ba4	cbnz	x9, 0x388b98
0000000000388ba8	b	0x388a84
0000000000388bac	ldr	x23, [x26, #0x10]
0000000000388bb0	ldr	x8, [x23]
0000000000388bb4	cmp	x8, x26
0000000000388bb8	mov	x26, x23
0000000000388bbc	b.ne	0x388bac
0000000000388bc0	b	0x388a84
0000000000388bc4	mov	x0, #0x0
0000000000388bc8	ldp	x29, x30, [sp, #0x60]
0000000000388bcc	ldp	x20, x19, [sp, #0x50]
0000000000388bd0	ldp	x22, x21, [sp, #0x40]
0000000000388bd4	ldp	x24, x23, [sp, #0x30]
0000000000388bd8	ldp	x26, x25, [sp, #0x20]
0000000000388bdc	add	sp, sp, #0x70
0000000000388be0	ret
0000000000388be4	ldr	x0, [x26, #0x38]
0000000000388be8	b	0x388bc8
```

### `CHotkeyXMLParser::FindHotkey(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK16CHotkeyXMLParser10FindHotkeyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：130 行

```asm
0000000000389300	sub	sp, sp, #0x70
0000000000389304	stp	x26, x25, [sp, #0x20]
0000000000389308	stp	x24, x23, [sp, #0x30]
000000000038930c	stp	x22, x21, [sp, #0x40]
0000000000389310	stp	x20, x19, [sp, #0x50]
0000000000389314	stp	x29, x30, [sp, #0x60]
0000000000389318	add	x29, sp, #0x60
000000000038931c	ldrb	w8, [x1, #0x17]
0000000000389320	sxtb	w9, w8
0000000000389324	ldr	x10, [x1, #0x8]
0000000000389328	cmp	w9, #0x0
000000000038932c	csel	x8, x10, x8, lt
0000000000389330	cbz	x8, 0x3894e0
0000000000389334	mov	x19, x2
0000000000389338	ldrb	w8, [x2, #0x17]
000000000038933c	sxtb	w9, w8
0000000000389340	ldr	x10, [x2, #0x8]
0000000000389344	cmp	w9, #0x0
0000000000389348	csel	x8, x10, x8, lt
000000000038934c	cbz	x8, 0x3894e0
0000000000389350	mov	x20, x1
0000000000389354	mov	x21, x0
0000000000389358	mov	x24, x0
000000000038935c	ldr	x25, [x24, #0xe0]!
0000000000389360	mov	x23, x24
0000000000389364	cbz	x25, 0x389398
0000000000389368	add	x22, x21, #0xe8
000000000038936c	mov	x23, x24
0000000000389370	add	x1, x25, #0x20
0000000000389374	mov	x0, x22
0000000000389378	mov	x2, x19
000000000038937c	bl	__ZNKSt3__14lessINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEclB8ue170006ERKS6_S9_
0000000000389380	add	x8, x25, #0x8
0000000000389384	cmp	w0, #0x0
0000000000389388	csel	x8, x8, x25, ne
000000000038938c	csel	x23, x23, x25, ne
0000000000389390	ldr	x25, [x8]
0000000000389394	cbnz	x25, 0x389370
0000000000389398	add	x21, x21, #0xe8
000000000038939c	mov	x25, sp
00000000003893a0	mov	x26, x23
00000000003893a4	ldr	x23, [x24]
00000000003893a8	mov	x22, x24
00000000003893ac	cbz	x23, 0x3893dc
00000000003893b0	mov	x22, x24
00000000003893b4	add	x2, x23, #0x20
00000000003893b8	mov	x0, x21
00000000003893bc	mov	x1, x19
00000000003893c0	bl	__ZNKSt3__14lessINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEclB8ue170006ERKS6_S9_
00000000003893c4	add	x8, x23, #0x8
00000000003893c8	cmp	w0, #0x0
00000000003893cc	csel	x8, x23, x8, ne
00000000003893d0	csel	x22, x23, x22, ne
00000000003893d4	ldr	x23, [x8]
00000000003893d8	cbnz	x23, 0x3893b4
00000000003893dc	cmp	x26, x22
00000000003893e0	b.eq	0x3894e0
00000000003893e4	ldr	x8, [x26, #0x38]
00000000003893e8	ldrsb	w9, [x8, #0x17]
00000000003893ec	tbnz	w9, #0x1f, 0x389404
00000000003893f0	ldr	q0, [x8]
00000000003893f4	ldr	x8, [x8, #0x10]
00000000003893f8	str	x8, [sp, #0x10]
00000000003893fc	str	q0, [sp]
0000000000389400	b	0x389410
0000000000389404	ldp	x1, x2, [x8]
0000000000389408	mov	x0, sp
000000000038940c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000389410	ldrb	w8, [sp, #0x17]
0000000000389414	sxtb	w9, w8
0000000000389418	ldr	x10, [sp, #0x8]
000000000038941c	cmp	w9, #0x0
0000000000389420	csel	x2, x10, x8, lt
0000000000389424	ldrb	w10, [x20, #0x17]
0000000000389428	sxtb	w9, w10
000000000038942c	ldr	x11, [x20, #0x8]
0000000000389430	cmp	w9, #0x0
0000000000389434	csel	x10, x11, x10, lt
0000000000389438	cmp	x2, x10
000000000038943c	b.ne	0x389480
0000000000389440	ldr	x10, [x20]
0000000000389444	cmp	w9, #0x0
0000000000389448	csel	x1, x10, x20, lt
000000000038944c	tbnz	w8, #0x7, 0x389490
0000000000389450	cbz	x2, 0x389500
0000000000389454	mov	x9, #0x0
0000000000389458	sub	x8, x8, #0x1
000000000038945c	ldrb	w10, [x25, x9]
0000000000389460	ldrb	w11, [x1, x9]
0000000000389464	cmp	w10, w11
0000000000389468	ccmp	x8, x9, #0x4, eq
000000000038946c	add	x9, x9, #0x1
0000000000389470	b.ne	0x38945c
0000000000389474	cmp	w10, w11
0000000000389478	b.ne	0x3894ac
000000000038947c	b	0x389500
0000000000389480	tbz	w8, #0x7, 0x3894ac
0000000000389484	ldr	x0, [sp]
0000000000389488	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038948c	b	0x3894ac
0000000000389490	ldr	x22, [sp]
0000000000389494	mov	x0, x22
0000000000389498	bl	0x575e84 ; symbol stub for: _memcmp
000000000038949c	mov	x23, x0
00000000003894a0	mov	x0, x22
00000000003894a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003894a8	cbz	w23, 0x389500
00000000003894ac	ldr	x8, [x26, #0x8]
00000000003894b0	cbz	x8, 0x3894c8
00000000003894b4	ldr	x9, [x8]
00000000003894b8	mov	x23, x8
00000000003894bc	mov	x8, x9
00000000003894c0	cbnz	x9, 0x3894b4
00000000003894c4	b	0x3893a0
00000000003894c8	ldr	x23, [x26, #0x10]
00000000003894cc	ldr	x8, [x23]
00000000003894d0	cmp	x8, x26
00000000003894d4	mov	x26, x23
00000000003894d8	b.ne	0x3894c8
00000000003894dc	b	0x3893a0
00000000003894e0	mov	x0, #0x0
00000000003894e4	ldp	x29, x30, [sp, #0x60]
00000000003894e8	ldp	x20, x19, [sp, #0x50]
00000000003894ec	ldp	x22, x21, [sp, #0x40]
00000000003894f0	ldp	x24, x23, [sp, #0x30]
00000000003894f4	ldp	x26, x25, [sp, #0x20]
00000000003894f8	add	sp, sp, #0x70
00000000003894fc	ret
0000000000389500	ldr	x0, [x26, #0x38]
0000000000389504	b	0x3894e4
```

### `CHotkeyXMLParser::GetObjects() const`

- **符号原名**：`__ZNK16CHotkeyXMLParser10GetObjectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：130 行

```asm
000000000038a018	sub	sp, sp, #0xa0
000000000038a01c	stp	x28, x27, [sp, #0x40]
000000000038a020	stp	x26, x25, [sp, #0x50]
000000000038a024	stp	x24, x23, [sp, #0x60]
000000000038a028	stp	x22, x21, [sp, #0x70]
000000000038a02c	stp	x20, x19, [sp, #0x80]
000000000038a030	stp	x29, x30, [sp, #0x90]
000000000038a034	add	x29, sp, #0x90
000000000038a038	stp	xzr, xzr, [x8]
000000000038a03c	str	xzr, [x8, #0x10]
000000000038a040	ldr	x24, [x0, #0xc0]
000000000038a044	add	x23, x0, #0xc8
000000000038a048	cmp	x24, x23
000000000038a04c	b.eq	0x38a1b0
000000000038a050	mov	x19, x8
000000000038a054	mov	x25, #-0x5555555555555556
000000000038a058	movk	x25, #0xaaa, lsl #48
000000000038a05c	add	x20, x8, #0x10
000000000038a060	add	x21, x0, #0xd0
000000000038a064	mov	x26, #-0x5555555555555556
000000000038a068	movk	x26, #0xaaab
000000000038a06c	mov	w28, #0x18
000000000038a070	ldr	x8, [x24, #0x38]
000000000038a074	ldrsb	w9, [x8, #0x2f]
000000000038a078	tbnz	w9, #0x1f, 0x38a090
000000000038a07c	ldr	q0, [x8, #0x18]!
000000000038a080	str	q0, [sp]
000000000038a084	ldr	x8, [x8, #0x10]
000000000038a088	str	x8, [sp, #0x10]
000000000038a08c	b	0x38a09c
000000000038a090	ldp	x1, x2, [x8, #0x18]
000000000038a094	mov	x0, sp
000000000038a098	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000038a09c	ldp	x9, x8, [x19, #0x8]
000000000038a0a0	cmp	x9, x8
000000000038a0a4	b.hs	0x38a0c4
000000000038a0a8	ldr	q0, [sp]
000000000038a0ac	ldr	x8, [sp, #0x10]
000000000038a0b0	str	x8, [x9, #0x10]
000000000038a0b4	str	q0, [x9]
000000000038a0b8	add	x8, x9, #0x18
000000000038a0bc	str	x8, [x19, #0x8]
000000000038a0c0	b	0x38a170
000000000038a0c4	ldr	x10, [x19]
000000000038a0c8	sub	x9, x9, x10
000000000038a0cc	asr	x9, x9, #3
000000000038a0d0	mul	x22, x9, x26
000000000038a0d4	add	x9, x22, #0x1
000000000038a0d8	cmp	x9, x25
000000000038a0dc	b.hi	0x38a1d0
000000000038a0e0	sub	x8, x8, x10
000000000038a0e4	asr	x8, x8, #3
000000000038a0e8	mul	x8, x8, x26
000000000038a0ec	lsl	x10, x8, #1
000000000038a0f0	cmp	x10, x9
000000000038a0f4	csel	x9, x10, x9, hi
000000000038a0f8	mov	x10, #0x5555555555555555
000000000038a0fc	movk	x10, #0x555, lsl #48
000000000038a100	cmp	x8, x10
000000000038a104	csel	x1, x9, x25, lo
000000000038a108	str	x20, [sp, #0x38]
000000000038a10c	cbz	x1, 0x38a11c
000000000038a110	mov	x0, x20
000000000038a114	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
000000000038a118	b	0x38a120
000000000038a11c	mov	x0, #0x0
000000000038a120	madd	x8, x22, x28, x0
000000000038a124	stp	x0, x8, [sp, #0x18]
000000000038a128	madd	x9, x1, x28, x0
000000000038a12c	str	x9, [sp, #0x30]
000000000038a130	ldr	q0, [sp]
000000000038a134	ldr	x9, [sp, #0x10]
000000000038a138	str	x9, [x8, #0x10]
000000000038a13c	str	q0, [x8], #0x18
000000000038a140	stp	xzr, xzr, [sp, #0x8]
000000000038a144	str	xzr, [sp]
000000000038a148	str	x8, [sp, #0x28]
000000000038a14c	add	x1, sp, #0x18
000000000038a150	mov	x0, x19
000000000038a154	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
000000000038a158	add	x0, sp, #0x18
000000000038a15c	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
000000000038a160	ldrsb	w8, [sp, #0x17]
000000000038a164	tbz	w8, #0x1f, 0x38a170
000000000038a168	ldr	x0, [sp]
000000000038a16c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038a170	ldr	x27, [x23]
000000000038a174	cbz	x27, 0x38a1b0
000000000038a178	add	x22, x24, #0x20
000000000038a17c	mov	x24, x23
000000000038a180	add	x2, x27, #0x20
000000000038a184	mov	x0, x21
000000000038a188	mov	x1, x22
000000000038a18c	bl	__ZNKSt3__14lessINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEclB8ue170006ERKS6_S9_
000000000038a190	add	x8, x27, #0x8
000000000038a194	cmp	w0, #0x0
000000000038a198	csel	x8, x27, x8, ne
000000000038a19c	csel	x24, x27, x24, ne
000000000038a1a0	ldr	x27, [x8]
000000000038a1a4	cbnz	x27, 0x38a180
000000000038a1a8	cmp	x24, x23
000000000038a1ac	b.ne	0x38a070
000000000038a1b0	ldp	x29, x30, [sp, #0x90]
000000000038a1b4	ldp	x20, x19, [sp, #0x80]
000000000038a1b8	ldp	x22, x21, [sp, #0x70]
000000000038a1bc	ldp	x24, x23, [sp, #0x60]
000000000038a1c0	ldp	x26, x25, [sp, #0x50]
000000000038a1c4	ldp	x28, x27, [sp, #0x40]
000000000038a1c8	add	sp, sp, #0xa0
000000000038a1cc	ret
000000000038a1d0	mov	x0, x19
000000000038a1d4	bl	__ZNKSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE20__throw_length_errorB8ue170006Ev
000000000038a1d8	brk	#0x1
000000000038a1dc	b	0x38a1e8
000000000038a1e0	mov	x20, x0
000000000038a1e4	b	0x38a20c
000000000038a1e8	mov	x20, x0
000000000038a1ec	b	0x38a1fc
000000000038a1f0	mov	x20, x0
000000000038a1f4	add	x0, sp, #0x18
000000000038a1f8	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
000000000038a1fc	ldrsb	w8, [sp, #0x17]
000000000038a200	tbz	w8, #0x1f, 0x38a20c
000000000038a204	ldr	x0, [sp]
000000000038a208	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038a20c	str	x19, [sp]
000000000038a210	mov	x0, sp
000000000038a214	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000038a218	mov	x0, x20
000000000038a21c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CHotkeyXMLParser::GetHotkeys(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK16CHotkeyXMLParser10GetHotkeysERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：127 行

```asm
0000000000389104	stp	x28, x27, [sp, #-0x60]!
0000000000389108	stp	x26, x25, [sp, #0x10]
000000000038910c	stp	x24, x23, [sp, #0x20]
0000000000389110	stp	x22, x21, [sp, #0x30]
0000000000389114	stp	x20, x19, [sp, #0x40]
0000000000389118	stp	x29, x30, [sp, #0x50]
000000000038911c	add	x29, sp, #0x50
0000000000389120	mov	x19, x8
0000000000389124	stp	xzr, xzr, [x8]
0000000000389128	str	xzr, [x8, #0x10]
000000000038912c	ldrb	w8, [x1, #0x17]
0000000000389130	sxtb	w9, w8
0000000000389134	ldr	x10, [x1, #0x8]
0000000000389138	cmp	w9, #0x0
000000000038913c	csel	x8, x10, x8, lt
0000000000389140	cbz	x8, 0x3892b8
0000000000389144	mov	x20, x1
0000000000389148	mov	x21, x0
000000000038914c	mov	x23, x0
0000000000389150	ldr	x25, [x23, #0xe0]!
0000000000389154	mov	x24, x23
0000000000389158	cbz	x25, 0x38918c
000000000038915c	add	x22, x21, #0xe8
0000000000389160	mov	x24, x23
0000000000389164	add	x1, x25, #0x20
0000000000389168	mov	x0, x22
000000000038916c	mov	x2, x20
0000000000389170	bl	__ZNKSt3__14lessINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEclB8ue170006ERKS6_S9_
0000000000389174	add	x8, x25, #0x8
0000000000389178	cmp	w0, #0x0
000000000038917c	csel	x8, x8, x25, ne
0000000000389180	csel	x24, x24, x25, ne
0000000000389184	ldr	x25, [x8]
0000000000389188	cbnz	x25, 0x389164
000000000038918c	add	x21, x21, #0xe8
0000000000389190	add	x22, x19, #0x10
0000000000389194	mov	x25, #0x7ffffffffffffff8
0000000000389198	mov	x26, #0x1fffffffffffffff
000000000038919c	ldr	x28, [x23]
00000000003891a0	mov	x27, x23
00000000003891a4	cbz	x28, 0x3891d4
00000000003891a8	mov	x27, x23
00000000003891ac	add	x2, x28, #0x20
00000000003891b0	mov	x0, x21
00000000003891b4	mov	x1, x20
00000000003891b8	bl	__ZNKSt3__14lessINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEclB8ue170006ERKS6_S9_
00000000003891bc	add	x8, x28, #0x8
00000000003891c0	cmp	w0, #0x0
00000000003891c4	csel	x8, x28, x8, ne
00000000003891c8	csel	x27, x28, x27, ne
00000000003891cc	ldr	x28, [x8]
00000000003891d0	cbnz	x28, 0x3891ac
00000000003891d4	cmp	x24, x27
00000000003891d8	b.eq	0x3892b8
00000000003891dc	ldp	x8, x9, [x19, #0x8]
00000000003891e0	cmp	x8, x9
00000000003891e4	b.eq	0x3891f8
00000000003891e8	ldr	x9, [x24, #0x38]
00000000003891ec	str	x9, [x8], #0x8
00000000003891f0	str	x8, [x19, #0x8]
00000000003891f4	b	0x389280
00000000003891f8	ldr	x9, [x19]
00000000003891fc	sub	x8, x8, x9
0000000000389200	asr	x27, x8, #3
0000000000389204	add	x9, x27, #0x1
0000000000389208	lsr	x10, x9, #61
000000000038920c	cbnz	x10, 0x3892d4
0000000000389210	asr	x10, x8, #2
0000000000389214	cmp	x10, x9
0000000000389218	csel	x9, x10, x9, hi
000000000038921c	cmp	x8, x25
0000000000389220	csel	x1, x9, x26, lo
0000000000389224	cbz	x1, 0x389234
0000000000389228	mov	x0, x22
000000000038922c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP7CHotkeyEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000389230	b	0x389238
0000000000389234	mov	x0, #0x0
0000000000389238	add	x9, x0, x27, lsl #3
000000000038923c	ldr	x8, [x24, #0x38]
0000000000389240	mov	x10, x9
0000000000389244	str	x8, [x10], #0x8
0000000000389248	ldp	x11, x8, [x19]
000000000038924c	cmp	x8, x11
0000000000389250	b.eq	0x389268
0000000000389254	ldr	x12, [x8, #-0x8]!
0000000000389258	str	x12, [x9, #-0x8]!
000000000038925c	cmp	x8, x11
0000000000389260	b.ne	0x389254
0000000000389264	ldr	x8, [x19]
0000000000389268	add	x11, x0, x1, lsl #3
000000000038926c	stp	x9, x10, [x19]
0000000000389270	str	x11, [x19, #0x10]
0000000000389274	cbz	x8, 0x389280
0000000000389278	mov	x0, x8
000000000038927c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000389280	ldr	x8, [x24, #0x8]
0000000000389284	mov	x9, x24
0000000000389288	cbz	x8, 0x3892a0
000000000038928c	ldr	x9, [x8]
0000000000389290	mov	x24, x8
0000000000389294	mov	x8, x9
0000000000389298	cbnz	x9, 0x38928c
000000000038929c	b	0x38919c
00000000003892a0	ldr	x24, [x9, #0x10]
00000000003892a4	ldr	x8, [x24]
00000000003892a8	cmp	x8, x9
00000000003892ac	mov	x9, x24
00000000003892b0	b.ne	0x3892a0
00000000003892b4	b	0x38919c
00000000003892b8	ldp	x29, x30, [sp, #0x50]
00000000003892bc	ldp	x20, x19, [sp, #0x40]
00000000003892c0	ldp	x22, x21, [sp, #0x30]
00000000003892c4	ldp	x24, x23, [sp, #0x20]
00000000003892c8	ldp	x26, x25, [sp, #0x10]
00000000003892cc	ldp	x28, x27, [sp], #0x60
00000000003892d0	ret
00000000003892d4	mov	x0, x19
00000000003892d8	bl	__ZNKSt3__16vectorIP7CHotkeyNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000003892dc	brk	#0x1
00000000003892e0	b	0x3892e4
00000000003892e4	mov	x20, x0
00000000003892e8	ldr	x0, [x19]
00000000003892ec	cbz	x0, 0x3892f8
00000000003892f0	str	x0, [x19, #0x8]
00000000003892f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003892f8	mov	x0, x20
00000000003892fc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CHotkeyXMLParser::GetCommands(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK16CHotkeyXMLParser11GetCommandsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：127 行

```asm
0000000000389e1c	stp	x28, x27, [sp, #-0x60]!
0000000000389e20	stp	x26, x25, [sp, #0x10]
0000000000389e24	stp	x24, x23, [sp, #0x20]
0000000000389e28	stp	x22, x21, [sp, #0x30]
0000000000389e2c	stp	x20, x19, [sp, #0x40]
0000000000389e30	stp	x29, x30, [sp, #0x50]
0000000000389e34	add	x29, sp, #0x50
0000000000389e38	mov	x19, x8
0000000000389e3c	stp	xzr, xzr, [x8]
0000000000389e40	str	xzr, [x8, #0x10]
0000000000389e44	ldrb	w8, [x1, #0x17]
0000000000389e48	sxtb	w9, w8
0000000000389e4c	ldr	x10, [x1, #0x8]
0000000000389e50	cmp	w9, #0x0
0000000000389e54	csel	x8, x10, x8, lt
0000000000389e58	cbz	x8, 0x389fd0
0000000000389e5c	mov	x20, x1
0000000000389e60	mov	x21, x0
0000000000389e64	mov	x23, x0
0000000000389e68	ldr	x25, [x23, #0xc8]!
0000000000389e6c	mov	x24, x23
0000000000389e70	cbz	x25, 0x389ea4
0000000000389e74	add	x22, x21, #0xd0
0000000000389e78	mov	x24, x23
0000000000389e7c	add	x1, x25, #0x20
0000000000389e80	mov	x0, x22
0000000000389e84	mov	x2, x20
0000000000389e88	bl	__ZNKSt3__14lessINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEclB8ue170006ERKS6_S9_
0000000000389e8c	add	x8, x25, #0x8
0000000000389e90	cmp	w0, #0x0
0000000000389e94	csel	x8, x8, x25, ne
0000000000389e98	csel	x24, x24, x25, ne
0000000000389e9c	ldr	x25, [x8]
0000000000389ea0	cbnz	x25, 0x389e7c
0000000000389ea4	add	x21, x21, #0xd0
0000000000389ea8	add	x22, x19, #0x10
0000000000389eac	mov	x25, #0x7ffffffffffffff8
0000000000389eb0	mov	x26, #0x1fffffffffffffff
0000000000389eb4	ldr	x28, [x23]
0000000000389eb8	mov	x27, x23
0000000000389ebc	cbz	x28, 0x389eec
0000000000389ec0	mov	x27, x23
0000000000389ec4	add	x2, x28, #0x20
0000000000389ec8	mov	x0, x21
0000000000389ecc	mov	x1, x20
0000000000389ed0	bl	__ZNKSt3__14lessINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEclB8ue170006ERKS6_S9_
0000000000389ed4	add	x8, x28, #0x8
0000000000389ed8	cmp	w0, #0x0
0000000000389edc	csel	x8, x28, x8, ne
0000000000389ee0	csel	x27, x28, x27, ne
0000000000389ee4	ldr	x28, [x8]
0000000000389ee8	cbnz	x28, 0x389ec4
0000000000389eec	cmp	x24, x27
0000000000389ef0	b.eq	0x389fd0
0000000000389ef4	ldp	x8, x9, [x19, #0x8]
0000000000389ef8	cmp	x8, x9
0000000000389efc	b.eq	0x389f10
0000000000389f00	ldr	x9, [x24, #0x38]
0000000000389f04	str	x9, [x8], #0x8
0000000000389f08	str	x8, [x19, #0x8]
0000000000389f0c	b	0x389f98
0000000000389f10	ldr	x9, [x19]
0000000000389f14	sub	x8, x8, x9
0000000000389f18	asr	x27, x8, #3
0000000000389f1c	add	x9, x27, #0x1
0000000000389f20	lsr	x10, x9, #61
0000000000389f24	cbnz	x10, 0x389fec
0000000000389f28	asr	x10, x8, #2
0000000000389f2c	cmp	x10, x9
0000000000389f30	csel	x9, x10, x9, hi
0000000000389f34	cmp	x8, x25
0000000000389f38	csel	x1, x9, x26, lo
0000000000389f3c	cbz	x1, 0x389f4c
0000000000389f40	mov	x0, x22
0000000000389f44	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP14CHotkeyCommandEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000389f48	b	0x389f50
0000000000389f4c	mov	x0, #0x0
0000000000389f50	add	x9, x0, x27, lsl #3
0000000000389f54	ldr	x8, [x24, #0x38]
0000000000389f58	mov	x10, x9
0000000000389f5c	str	x8, [x10], #0x8
0000000000389f60	ldp	x11, x8, [x19]
0000000000389f64	cmp	x8, x11
0000000000389f68	b.eq	0x389f80
0000000000389f6c	ldr	x12, [x8, #-0x8]!
0000000000389f70	str	x12, [x9, #-0x8]!
0000000000389f74	cmp	x8, x11
0000000000389f78	b.ne	0x389f6c
0000000000389f7c	ldr	x8, [x19]
0000000000389f80	add	x11, x0, x1, lsl #3
0000000000389f84	stp	x9, x10, [x19]
0000000000389f88	str	x11, [x19, #0x10]
0000000000389f8c	cbz	x8, 0x389f98
0000000000389f90	mov	x0, x8
0000000000389f94	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000389f98	ldr	x8, [x24, #0x8]
0000000000389f9c	mov	x9, x24
0000000000389fa0	cbz	x8, 0x389fb8
0000000000389fa4	ldr	x9, [x8]
0000000000389fa8	mov	x24, x8
0000000000389fac	mov	x8, x9
0000000000389fb0	cbnz	x9, 0x389fa4
0000000000389fb4	b	0x389eb4
0000000000389fb8	ldr	x24, [x9, #0x10]
0000000000389fbc	ldr	x8, [x24]
0000000000389fc0	cmp	x8, x9
0000000000389fc4	mov	x9, x24
0000000000389fc8	b.ne	0x389fb8
0000000000389fcc	b	0x389eb4
0000000000389fd0	ldp	x29, x30, [sp, #0x50]
0000000000389fd4	ldp	x20, x19, [sp, #0x40]
0000000000389fd8	ldp	x22, x21, [sp, #0x30]
0000000000389fdc	ldp	x24, x23, [sp, #0x20]
0000000000389fe0	ldp	x26, x25, [sp, #0x10]
0000000000389fe4	ldp	x28, x27, [sp], #0x60
0000000000389fe8	ret
0000000000389fec	mov	x0, x19
0000000000389ff0	bl	__ZNKSt3__16vectorIP14CHotkeyCommandNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000389ff4	brk	#0x1
0000000000389ff8	b	0x389ffc
0000000000389ffc	mov	x20, x0
000000000038a000	ldr	x0, [x19]
000000000038a004	cbz	x0, 0x38a010
000000000038a008	str	x0, [x19, #0x8]
000000000038a00c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038a010	mov	x0, x20
000000000038a014	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CHotkeyXMLParser::GetHotkeys() const`

- **符号原名**：`__ZNK16CHotkeyXMLParser10GetHotkeysEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：88 行

```asm
0000000000388fa4	stp	x26, x25, [sp, #-0x50]!
0000000000388fa8	stp	x24, x23, [sp, #0x10]
0000000000388fac	stp	x22, x21, [sp, #0x20]
0000000000388fb0	stp	x20, x19, [sp, #0x30]
0000000000388fb4	stp	x29, x30, [sp, #0x40]
0000000000388fb8	add	x29, sp, #0x40
0000000000388fbc	stp	xzr, xzr, [x8]
0000000000388fc0	str	xzr, [x8, #0x10]
0000000000388fc4	ldr	x24, [x0, #0xd8]
0000000000388fc8	add	x21, x0, #0xe0
0000000000388fcc	cmp	x24, x21
0000000000388fd0	b.eq	0x3890c0
0000000000388fd4	mov	x19, x8
0000000000388fd8	add	x20, x8, #0x10
0000000000388fdc	mov	x22, #0x7ffffffffffffff8
0000000000388fe0	mov	x23, #0x1fffffffffffffff
0000000000388fe4	ldp	x8, x9, [x19, #0x8]
0000000000388fe8	cmp	x8, x9
0000000000388fec	b.eq	0x389000
0000000000388ff0	ldr	x9, [x24, #0x38]
0000000000388ff4	str	x9, [x8], #0x8
0000000000388ff8	str	x8, [x19, #0x8]
0000000000388ffc	b	0x389088
0000000000389000	ldr	x9, [x19]
0000000000389004	sub	x8, x8, x9
0000000000389008	asr	x25, x8, #3
000000000038900c	add	x9, x25, #0x1
0000000000389010	lsr	x10, x9, #61
0000000000389014	cbnz	x10, 0x3890d8
0000000000389018	asr	x10, x8, #2
000000000038901c	cmp	x10, x9
0000000000389020	csel	x9, x10, x9, hi
0000000000389024	cmp	x8, x22
0000000000389028	csel	x1, x9, x23, lo
000000000038902c	cbz	x1, 0x38903c
0000000000389030	mov	x0, x20
0000000000389034	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP7CHotkeyEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000389038	b	0x389040
000000000038903c	mov	x0, #0x0
0000000000389040	add	x9, x0, x25, lsl #3
0000000000389044	ldr	x8, [x24, #0x38]
0000000000389048	mov	x10, x9
000000000038904c	str	x8, [x10], #0x8
0000000000389050	ldp	x11, x8, [x19]
0000000000389054	cmp	x8, x11
0000000000389058	b.eq	0x389070
000000000038905c	ldr	x12, [x8, #-0x8]!
0000000000389060	str	x12, [x9, #-0x8]!
0000000000389064	cmp	x8, x11
0000000000389068	b.ne	0x38905c
000000000038906c	ldr	x8, [x19]
0000000000389070	add	x11, x0, x1, lsl #3
0000000000389074	stp	x9, x10, [x19]
0000000000389078	str	x11, [x19, #0x10]
000000000038907c	cbz	x8, 0x389088
0000000000389080	mov	x0, x8
0000000000389084	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000389088	ldr	x9, [x24, #0x8]
000000000038908c	cbz	x9, 0x3890a0
0000000000389090	mov	x8, x9
0000000000389094	ldr	x9, [x9]
0000000000389098	cbnz	x9, 0x389090
000000000038909c	b	0x3890b4
00000000003890a0	ldr	x8, [x24, #0x10]
00000000003890a4	ldr	x9, [x8]
00000000003890a8	cmp	x9, x24
00000000003890ac	mov	x24, x8
00000000003890b0	b.ne	0x3890a0
00000000003890b4	mov	x24, x8
00000000003890b8	cmp	x8, x21
00000000003890bc	b.ne	0x388fe4
00000000003890c0	ldp	x29, x30, [sp, #0x40]
00000000003890c4	ldp	x20, x19, [sp, #0x30]
00000000003890c8	ldp	x22, x21, [sp, #0x20]
00000000003890cc	ldp	x24, x23, [sp, #0x10]
00000000003890d0	ldp	x26, x25, [sp], #0x50
00000000003890d4	ret
00000000003890d8	mov	x0, x19
00000000003890dc	bl	__ZNKSt3__16vectorIP7CHotkeyNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000003890e0	brk	#0x1
00000000003890e4	b	0x3890e8
00000000003890e8	mov	x20, x0
00000000003890ec	ldr	x0, [x19]
00000000003890f0	cbz	x0, 0x3890fc
00000000003890f4	str	x0, [x19, #0x8]
00000000003890f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003890fc	mov	x0, x20
0000000000389100	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CHotkeyXMLParser::AddHotkey(CHotkey*)`

- **符号原名**：`__ZN16CHotkeyXMLParser9AddHotkeyEP7CHotkey`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
0000000000388bec	sub	sp, sp, #0x70
0000000000388bf0	stp	x22, x21, [sp, #0x40]
0000000000388bf4	stp	x20, x19, [sp, #0x50]
0000000000388bf8	stp	x29, x30, [sp, #0x60]
0000000000388bfc	add	x29, sp, #0x60
0000000000388c00	ldr	x8, [x1, #0x48]
0000000000388c04	cbz	x8, 0x388cd8
0000000000388c08	mov	x19, x1
0000000000388c0c	mov	x20, x0
0000000000388c10	ldrsb	w9, [x8, #0x17]
0000000000388c14	tbnz	w9, #0x1f, 0x388c2c
0000000000388c18	ldr	q0, [x8]
0000000000388c1c	ldr	x8, [x8, #0x10]
0000000000388c20	str	x8, [sp, #0x10]
0000000000388c24	str	q0, [sp]
0000000000388c28	b	0x388c38
0000000000388c2c	ldp	x1, x2, [x8]
0000000000388c30	mov	x0, sp
0000000000388c34	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000388c38	add	x8, sp, #0x28
0000000000388c3c	mov	x0, x19
0000000000388c40	bl	__ZNK7CHotkey9GetObjectEv
0000000000388c44	mov	x1, sp
0000000000388c48	add	x2, sp, #0x28
0000000000388c4c	mov	x0, x20
0000000000388c50	bl	__ZNK16CHotkeyXMLParser16IsCommandDefinedERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000388c54	mov	x21, x0
0000000000388c58	ldrsb	w8, [sp, #0x3f]
0000000000388c5c	tbz	w8, #0x1f, 0x388c68
0000000000388c60	ldr	x0, [sp, #0x28]
0000000000388c64	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000388c68	ldrsb	w8, [sp, #0x17]
0000000000388c6c	tbnz	w8, #0x1f, 0x388c78
0000000000388c70	cbnz	w21, 0x388c84
0000000000388c74	b	0x388cd8
0000000000388c78	ldr	x0, [sp]
0000000000388c7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000388c80	cbz	w21, 0x388cd8
0000000000388c84	add	x20, x20, #0xd8
0000000000388c88	add	x8, sp, #0x28
0000000000388c8c	mov	x0, x19
0000000000388c90	bl	__ZNK7CHotkey9GetObjectEv
0000000000388c94	ldur	q0, [sp, #0x28]
0000000000388c98	str	q0, [sp]
0000000000388c9c	ldr	x8, [sp, #0x38]
0000000000388ca0	stp	xzr, xzr, [sp, #0x30]
0000000000388ca4	str	xzr, [sp, #0x28]
0000000000388ca8	stp	x8, x19, [sp, #0x10]
0000000000388cac	mov	x1, sp
0000000000388cb0	mov	x0, x20
0000000000388cb4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP7CHotkeyEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE15__emplace_multiIJNS_4pairIS7_S9_EEEEENS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEDpOT_
0000000000388cb8	ldrsb	w8, [sp, #0x17]
0000000000388cbc	tbz	w8, #0x1f, 0x388cc8
0000000000388cc0	ldr	x0, [sp]
0000000000388cc4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000388cc8	ldrsb	w8, [sp, #0x3f]
0000000000388ccc	tbz	w8, #0x1f, 0x388cd8
0000000000388cd0	ldr	x0, [sp, #0x28]
0000000000388cd4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000388cd8	ldp	x29, x30, [sp, #0x60]
0000000000388cdc	ldp	x20, x19, [sp, #0x50]
0000000000388ce0	ldp	x22, x21, [sp, #0x40]
0000000000388ce4	add	sp, sp, #0x70
0000000000388ce8	ret
0000000000388cec	mov	x19, x0
0000000000388cf0	ldrsb	w8, [sp, #0x17]
0000000000388cf4	tbz	w8, #0x1f, 0x388d00
0000000000388cf8	ldr	x0, [sp]
0000000000388cfc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000388d00	ldrsb	w8, [sp, #0x3f]
0000000000388d04	tbz	w8, #0x1f, 0x388d3c
0000000000388d08	ldr	x0, [sp, #0x28]
0000000000388d0c	b	0x388d38
0000000000388d10	mov	x19, x0
0000000000388d14	ldrsb	w8, [sp, #0x3f]
0000000000388d18	tbz	w8, #0x1f, 0x388d2c
0000000000388d1c	ldr	x0, [sp, #0x28]
0000000000388d20	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000388d24	b	0x388d2c
0000000000388d28	mov	x19, x0
0000000000388d2c	ldrsb	w8, [sp, #0x17]
0000000000388d30	tbz	w8, #0x1f, 0x388d3c
0000000000388d34	ldr	x0, [sp]
0000000000388d38	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000388d3c	mov	x0, x19
0000000000388d40	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CHotkeyXMLParser::GetHotkeysXMLFullPath()`

- **符号原名**：`__ZN16CHotkeyXMLParser21GetHotkeysXMLFullPathEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
0000000000388dec	sub	sp, sp, #0xf0
0000000000388df0	stp	x20, x19, [sp, #0xd0]
0000000000388df4	stp	x29, x30, [sp, #0xe0]
0000000000388df8	add	x29, sp, #0xe0
0000000000388dfc	mov	x19, x8
0000000000388e00	add	x0, sp, #0x18
0000000000388e04	bl	__ZN6CwFileC1Ev
0000000000388e08	adrp	x1, 679 ; 0x62f000
0000000000388e0c	add	x1, x1, #0x5bf ; literal pool for: "hotkeys.xml"
0000000000388e10	mov	x0, sp
0000000000388e14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000388e18	mov	x0, sp
0000000000388e1c	add	x1, sp, #0x18
0000000000388e20	mov	w2, #0x0
0000000000388e24	mov	w3, #0x0
0000000000388e28	bl	__Z22InitChemDrawFolderFileRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP6CwFileb14FinderFileType
0000000000388e2c	ldrsb	w8, [sp, #0x17]
0000000000388e30	tbz	w8, #0x1f, 0x388e3c
0000000000388e34	ldr	x0, [sp]
0000000000388e38	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000388e3c	add	x20, sp, #0x18
0000000000388e40	add	x0, sp, #0x18
0000000000388e44	mov	x8, x19
0000000000388e48	bl	__ZNK13FileInterface15GetFullPathNameEv
0000000000388e4c	adrp	x8, 779 ; 0x693000
0000000000388e50	add	x8, x8, #0x88
0000000000388e54	add	x8, x8, #0x10
0000000000388e58	str	x8, [sp, #0x18]
0000000000388e5c	add	x0, x20, #0x48
0000000000388e60	bl	__ZN16MacFileReferenceD1Ev
0000000000388e64	add	x0, sp, #0x18
0000000000388e68	bl	__ZN13FileInterfaceD2Ev
0000000000388e6c	ldp	x29, x30, [sp, #0xe0]
0000000000388e70	ldp	x20, x19, [sp, #0xd0]
0000000000388e74	add	sp, sp, #0xf0
0000000000388e78	ret
0000000000388e7c	b	0x388e98
0000000000388e80	mov	x19, x0
0000000000388e84	ldrsb	w8, [sp, #0x17]
0000000000388e88	tbz	w8, #0x1f, 0x388e9c
0000000000388e8c	ldr	x0, [sp]
0000000000388e90	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000388e94	b	0x388e9c
0000000000388e98	mov	x19, x0
0000000000388e9c	adrp	x8, 779 ; 0x693000
0000000000388ea0	add	x8, x8, #0x88
0000000000388ea4	add	x8, x8, #0x10
0000000000388ea8	str	x8, [sp, #0x18]
0000000000388eac	add	x8, sp, #0x18
0000000000388eb0	add	x0, x8, #0x48
0000000000388eb4	bl	__ZN16MacFileReferenceD1Ev
0000000000388eb8	add	x0, sp, #0x18
0000000000388ebc	bl	__ZN13FileInterfaceD2Ev
0000000000388ec0	mov	x0, x19
0000000000388ec4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CHotkeyXMLParser::GetHotkeysDTDFullPath()`

- **符号原名**：`__ZN16CHotkeyXMLParser21GetHotkeysDTDFullPathEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
0000000000388ec8	sub	sp, sp, #0xf0
0000000000388ecc	stp	x20, x19, [sp, #0xd0]
0000000000388ed0	stp	x29, x30, [sp, #0xe0]
0000000000388ed4	add	x29, sp, #0xe0
0000000000388ed8	mov	x19, x8
0000000000388edc	add	x0, sp, #0x18
0000000000388ee0	bl	__ZN6CwFileC1Ev
0000000000388ee4	adrp	x1, 679 ; 0x62f000
0000000000388ee8	add	x1, x1, #0x5cb ; literal pool for: "hotkeys.dtd"
0000000000388eec	mov	x0, sp
0000000000388ef0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000388ef4	mov	x0, sp
0000000000388ef8	add	x1, sp, #0x18
0000000000388efc	mov	w2, #0x0
0000000000388f00	mov	w3, #0x0
0000000000388f04	bl	__Z22InitChemDrawFolderFileRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP6CwFileb14FinderFileType
0000000000388f08	ldrsb	w8, [sp, #0x17]
0000000000388f0c	tbz	w8, #0x1f, 0x388f18
0000000000388f10	ldr	x0, [sp]
0000000000388f14	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000388f18	add	x20, sp, #0x18
0000000000388f1c	add	x0, sp, #0x18
0000000000388f20	mov	x8, x19
0000000000388f24	bl	__ZNK13FileInterface15GetFullPathNameEv
0000000000388f28	adrp	x8, 779 ; 0x693000
0000000000388f2c	add	x8, x8, #0x88
0000000000388f30	add	x8, x8, #0x10
0000000000388f34	str	x8, [sp, #0x18]
0000000000388f38	add	x0, x20, #0x48
0000000000388f3c	bl	__ZN16MacFileReferenceD1Ev
0000000000388f40	add	x0, sp, #0x18
0000000000388f44	bl	__ZN13FileInterfaceD2Ev
0000000000388f48	ldp	x29, x30, [sp, #0xe0]
0000000000388f4c	ldp	x20, x19, [sp, #0xd0]
0000000000388f50	add	sp, sp, #0xf0
0000000000388f54	ret
0000000000388f58	b	0x388f74
0000000000388f5c	mov	x19, x0
0000000000388f60	ldrsb	w8, [sp, #0x17]
0000000000388f64	tbz	w8, #0x1f, 0x388f78
0000000000388f68	ldr	x0, [sp]
0000000000388f6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000388f70	b	0x388f78
0000000000388f74	mov	x19, x0
0000000000388f78	adrp	x8, 779 ; 0x693000
0000000000388f7c	add	x8, x8, #0x88
0000000000388f80	add	x8, x8, #0x10
0000000000388f84	str	x8, [sp, #0x18]
0000000000388f88	add	x8, sp, #0x18
0000000000388f8c	add	x0, x8, #0x48
0000000000388f90	bl	__ZN16MacFileReferenceD1Ev
0000000000388f94	add	x0, sp, #0x18
0000000000388f98	bl	__ZN13FileInterfaceD2Ev
0000000000388f9c	mov	x0, x19
0000000000388fa0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CHotkeyXMLParser::AddCommand(CHotkeyCommand*)`

- **符号原名**：`__ZN16CHotkeyXMLParser10AddCommandEP14CHotkeyCommand`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
00000000003809f0	sub	sp, sp, #0x60
00000000003809f4	stp	x20, x19, [sp, #0x40]
00000000003809f8	stp	x29, x30, [sp, #0x50]
00000000003809fc	add	x29, sp, #0x50
0000000000380a00	mov	x20, x1
0000000000380a04	add	x19, x0, #0xc0
0000000000380a08	ldrsb	w8, [x1, #0x2f]
0000000000380a0c	tbnz	w8, #0x1f, 0x380a28
0000000000380a10	add	x8, x20, #0x18
0000000000380a14	ldr	q0, [x8]
0000000000380a18	str	q0, [sp]
0000000000380a1c	ldr	x8, [x8, #0x10]
0000000000380a20	str	x8, [sp, #0x10]
0000000000380a24	b	0x380a34
0000000000380a28	ldp	x1, x2, [x20, #0x18]
0000000000380a2c	mov	x0, sp
0000000000380a30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000380a34	ldr	q0, [sp]
0000000000380a38	str	q0, [sp, #0x20]
0000000000380a3c	ldr	x8, [sp, #0x10]
0000000000380a40	stp	xzr, xzr, [sp, #0x8]
0000000000380a44	str	xzr, [sp]
0000000000380a48	stp	x8, x20, [sp, #0x30]
0000000000380a4c	add	x1, sp, #0x20
0000000000380a50	mov	x0, x19
0000000000380a54	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP14CHotkeyCommandEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE15__emplace_multiIJNS_4pairIS7_S9_EEEEENS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEDpOT_
0000000000380a58	ldrsb	w8, [sp, #0x37]
0000000000380a5c	tbz	w8, #0x1f, 0x380a68
0000000000380a60	ldr	x0, [sp, #0x20]
0000000000380a64	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000380a68	ldrsb	w8, [sp, #0x17]
0000000000380a6c	tbz	w8, #0x1f, 0x380a78
0000000000380a70	ldr	x0, [sp]
0000000000380a74	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000380a78	ldp	x29, x30, [sp, #0x50]
0000000000380a7c	ldp	x20, x19, [sp, #0x40]
0000000000380a80	add	sp, sp, #0x60
0000000000380a84	ret
0000000000380a88	mov	x19, x0
0000000000380a8c	ldrsb	w8, [sp, #0x37]
0000000000380a90	tbz	w8, #0x1f, 0x380a9c
0000000000380a94	ldr	x0, [sp, #0x20]
0000000000380a98	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000380a9c	mov	x0, sp
0000000000380aa0	bl	__ZN16CHotkeyXMLParser10AddCommandEP14CHotkeyCommand.cold.1
0000000000380aa4	mov	x0, x19
0000000000380aa8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CHotkeyXMLParser::ClearHotkeys()`

- **符号原名**：`__ZN16CHotkeyXMLParser12ClearHotkeysEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000003888a4	stp	x22, x21, [sp, #-0x30]!
00000000003888a8	stp	x20, x19, [sp, #0x10]
00000000003888ac	stp	x29, x30, [sp, #0x20]
00000000003888b0	add	x29, sp, #0x20
00000000003888b4	mov	x19, x0
00000000003888b8	mov	x20, x0
00000000003888bc	ldr	x22, [x20, #0xd8]!
00000000003888c0	add	x21, x20, #0x8
00000000003888c4	cmp	x22, x21
00000000003888c8	b.eq	0x388914
00000000003888cc	ldr	x0, [x22, #0x38]
00000000003888d0	cbz	x0, 0x3888dc
00000000003888d4	bl	__ZN7CHotkeyD2Ev
00000000003888d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003888dc	ldr	x9, [x22, #0x8]
00000000003888e0	cbz	x9, 0x3888f4
00000000003888e4	mov	x8, x9
00000000003888e8	ldr	x9, [x9]
00000000003888ec	cbnz	x9, 0x3888e4
00000000003888f0	b	0x388908
00000000003888f4	ldr	x8, [x22, #0x10]
00000000003888f8	ldr	x9, [x8]
00000000003888fc	cmp	x9, x22
0000000000388900	mov	x22, x8
0000000000388904	b.ne	0x3888f4
0000000000388908	mov	x22, x8
000000000038890c	cmp	x8, x21
0000000000388910	b.ne	0x3888cc
0000000000388914	ldr	x1, [x19, #0xe0]
0000000000388918	mov	x0, x20
000000000038891c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP7CHotkeyEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
0000000000388920	stp	xzr, xzr, [x19, #0xe0]
0000000000388924	str	x21, [x19, #0xd8]
0000000000388928	ldp	x29, x30, [sp, #0x20]
000000000038892c	ldp	x20, x19, [sp, #0x10]
0000000000388930	ldp	x22, x21, [sp], #0x30
0000000000388934	ret
```

### `CHotkeyXMLParser::ClearCommands()`

- **符号原名**：`__ZN16CHotkeyXMLParser13ClearCommandsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
0000000000388938	stp	x22, x21, [sp, #-0x30]!
000000000038893c	stp	x20, x19, [sp, #0x10]
0000000000388940	stp	x29, x30, [sp, #0x20]
0000000000388944	add	x29, sp, #0x20
0000000000388948	mov	x19, x0
000000000038894c	mov	x20, x0
0000000000388950	ldr	x22, [x20, #0xc0]!
0000000000388954	add	x21, x20, #0x8
0000000000388958	cmp	x22, x21
000000000038895c	b.eq	0x3889a8
0000000000388960	ldr	x0, [x22, #0x38]
0000000000388964	cbz	x0, 0x388970
0000000000388968	bl	__ZN14CHotkeyCommandD2Ev
000000000038896c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000388970	ldr	x9, [x22, #0x8]
0000000000388974	cbz	x9, 0x388988
0000000000388978	mov	x8, x9
000000000038897c	ldr	x9, [x9]
0000000000388980	cbnz	x9, 0x388978
0000000000388984	b	0x38899c
0000000000388988	ldr	x8, [x22, #0x10]
000000000038898c	ldr	x9, [x8]
0000000000388990	cmp	x9, x22
0000000000388994	mov	x22, x8
0000000000388998	b.ne	0x388988
000000000038899c	mov	x22, x8
00000000003889a0	cmp	x8, x21
00000000003889a4	b.ne	0x388960
00000000003889a8	ldr	x1, [x19, #0xc8]
00000000003889ac	mov	x0, x20
00000000003889b0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP14CHotkeyCommandEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000003889b4	stp	xzr, xzr, [x19, #0xc8]
00000000003889b8	str	x21, [x19, #0xc0]
00000000003889bc	ldp	x29, x30, [sp, #0x20]
00000000003889c0	ldp	x20, x19, [sp, #0x10]
00000000003889c4	ldp	x22, x21, [sp], #0x30
00000000003889c8	ret
```

### `CHotkeyXMLParser::~CHotkeyXMLParser()`

- **符号原名**：`__ZN16CHotkeyXMLParserD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
0000000000388848	stp	x20, x19, [sp, #-0x20]!
000000000038884c	stp	x29, x30, [sp, #0x10]
0000000000388850	add	x29, sp, #0x10
0000000000388854	mov	x19, x0
0000000000388858	adrp	x8, 792 ; 0x6a0000
000000000038885c	add	x8, x8, #0x2b8
0000000000388860	str	x8, [x0]
0000000000388864	bl	__ZN16CHotkeyXMLParser12ClearHotkeysEv
0000000000388868	mov	x0, x19
000000000038886c	bl	__ZN16CHotkeyXMLParser13ClearCommandsEv
0000000000388870	add	x0, x19, #0xd8
0000000000388874	ldr	x1, [x19, #0xe0]
0000000000388878	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP7CHotkeyEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
000000000038887c	add	x0, x19, #0xc0
0000000000388880	ldr	x1, [x19, #0xc8]
0000000000388884	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP14CHotkeyCommandEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
0000000000388888	add	x0, x19, #0xa8
000000000038888c	ldr	x1, [x19, #0xb0]
0000000000388890	bl	__ZNSt3__16__treeINS_12__value_typeIPKctEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000388894	mov	x0, x19
0000000000388898	ldp	x29, x30, [sp, #0x10]
000000000038889c	ldp	x20, x19, [sp], #0x20
00000000003888a0	b	0x574954 ; symbol stub for: __ZN9XMLParserD2Ev
```

### `CHotkeyXMLParser::GetAttributeValue(CDXObject*, int) const`

- **符号原名**：`__ZNK16CHotkeyXMLParser17GetAttributeValueEP9CDXObjecti`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
0000000000388d90	stp	x20, x19, [sp, #-0x20]!
0000000000388d94	stp	x29, x30, [sp, #0x10]
0000000000388d98	add	x29, sp, #0x10
0000000000388d9c	mov	x0, x1
0000000000388da0	mov	x19, x8
0000000000388da4	stp	xzr, xzr, [x8]
0000000000388da8	str	xzr, [x8, #0x10]
0000000000388dac	mov	x1, x2
0000000000388db0	bl	__ZNK9CDXObject12GetAttributeE10CDXDatumID
0000000000388db4	cbz	x0, 0x388dc4
0000000000388db8	ldp	x1, x2, [x0]
0000000000388dbc	mov	x0, x19
0000000000388dc0	bl	0x5754b8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKcm
0000000000388dc4	ldp	x29, x30, [sp, #0x10]
0000000000388dc8	ldp	x20, x19, [sp], #0x20
0000000000388dcc	ret
0000000000388dd0	mov	x20, x0
0000000000388dd4	ldrsb	w8, [x19, #0x17]
0000000000388dd8	tbz	w8, #0x1f, 0x388de4
0000000000388ddc	ldr	x0, [x19]
0000000000388de0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000388de4	mov	x0, x20
0000000000388de8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CHotkeyXMLParser::getAttributeID(char const*) const`

- **符号原名**：`__ZNK16CHotkeyXMLParser14getAttributeIDEPKc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
0000000000388d44	sub	sp, sp, #0x30
0000000000388d48	stp	x20, x19, [sp, #0x10]
0000000000388d4c	stp	x29, x30, [sp, #0x20]
0000000000388d50	add	x29, sp, #0x20
0000000000388d54	mov	x19, x0
0000000000388d58	str	x1, [sp, #0x8]
0000000000388d5c	add	x0, x0, #0xa8
0000000000388d60	add	x1, sp, #0x8
0000000000388d64	bl	__ZNKSt3__16__treeINS_12__value_typeIPKctEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE4findIS3_EENS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
0000000000388d68	add	x8, x19, #0xb0
0000000000388d6c	cmp	x8, x0
0000000000388d70	b.eq	0x388d7c
0000000000388d74	ldrh	w0, [x0, #0x28]
0000000000388d78	b	0x388d80
0000000000388d7c	mov	w0, #0x0
0000000000388d80	ldp	x29, x30, [sp, #0x20]
0000000000388d84	ldp	x20, x19, [sp, #0x10]
0000000000388d88	add	sp, sp, #0x30
0000000000388d8c	ret
```

### `CHotkeyXMLParser::AddCommand(CHotkeyCommand*) (.cold.1)`

- **符号原名**：`__ZN16CHotkeyXMLParser10AddCommandEP14CHotkeyCommand.cold.1`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000572428	stp	x29, x30, [sp, #-0x10]!
000000000057242c	mov	x29, sp
0000000000572430	ldrsb	w8, [x0, #0x17]
0000000000572434	tbz	w8, #0x1f, 0x572440
0000000000572438	ldr	x0, [x0]
000000000057243c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000572440	ldp	x29, x30, [sp], #0x10
0000000000572444	ret
```

### `CHotkeyXMLParser::~CHotkeyXMLParser()`

- **符号原名**：`__ZN16CHotkeyXMLParserD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003889d0	stp	x29, x30, [sp, #-0x10]!
00000000003889d4	mov	x29, sp
00000000003889d8	bl	__ZN16CHotkeyXMLParserD2Ev
00000000003889dc	ldp	x29, x30, [sp], #0x10
00000000003889e0	b	0x5759a4 ; symbol stub for: __ZdlPv
```

