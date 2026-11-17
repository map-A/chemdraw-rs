# 类反汇编规范：`HotkeyHandler`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：66

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HotkeyHandler::GetHotKeyObject() const` | 2 | Trivial/Inline |
| `HotkeyHandler::GetHotKeyLastPoint() const` | 5 | Medium |
| `HotkeyHandler::ProcessAtomKeyStroke(CHotkey const*, char const&, CDAtom*)` | 264 | Complex |
| `HotkeyHandler::ProduceReaction(DocumentBase::Direction)` | 214 | Complex |
| `HotkeyHandler::CopyHotKeyHistory(HotkeyHandler const&)` | 172 | Complex |
| `HotkeyHandler::RelocateHotspot(CDGroupLikeThing const&, cs::PointTemplate3D<double> const&)` | 99 | Complex |
| `HotkeyHandler::HandleHotKeyAtomDelete(CDAtom*, char)` | 270 | Complex |
| `HotkeyHandler::MoveHotKeyCursor(char, bool, bool, bool)` | 515 | Complex |
| `HotkeyHandler::DoHotKeySelectionEnter()` | 492 | Complex |
| `HotkeyHandler::RestoreLastHotKeyObjectForSelectionFromHistory(CdSelection const&)` | 102 | Complex |
| `HotkeyHandler::Rotate2D(char)` | 22 | Medium |
| `HotkeyHandler::Rotate3D(char)` | 148 | Complex |
| `HotkeyHandler::ProcessArrowKey(char, bool, bool, bool)` | 70 | Complex |
| `HotkeyHandler::DoHotKey(char, bool, bool, bool)` | 2174 | Complex |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 952 | Complex |
| `HotkeyHandler::HotkeyHandler(DocumentMac&)` | 21 | Medium |
| `HotkeyHandler::~HotkeyHandler()` | 17 | Medium |
| `HotkeyHandler::~HotkeyHandler()` | 1 | Trivial/Inline |
| `HotkeyHandler::~HotkeyHandler()` | 1 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)::HotKeyTool::~HotKeyTool()` | 16 | Medium |
| `HotkeyHandler::Clear()` | 17 | Medium |
| `HotkeyHandler::SetHotKeyLastPoint(cs::PointTemplate3D<double> const&)` | 5 | Medium |
| `HotkeyHandler::SetHotKeyObject(CDObject*)` | 102 | Complex |
| `HotkeyHandler::InvertChainAngle()` | 7 | Medium |
| `HotkeyHandler::GetGrowthMode()` | 3 | Trivial/Inline |
| `HotkeyHandler::SetGrowthMode(HotkeyHandler::GrowthMode)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.1)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.2)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.3)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.4)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.5)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.6)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.7)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.8)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.9)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.10)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.11)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.12)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.13)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.14)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.15)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.16)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.17)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.18)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.19)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.20)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.21)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.22)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.23)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.24)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.25)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.26)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.27)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.28)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.29)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.30)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.31)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.32)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.33)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.34)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.35)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.36)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.37)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.38)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.39)` | 3 | Trivial/Inline |
| `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.40)` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HotkeyHandler::DoHotKey(char, bool, bool, bool)`

- **符号原名**：`__ZN13HotkeyHandler8DoHotKeyEcbbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：2174 行

```asm
000000000039be48	stp	x28, x27, [sp, #-0x60]!
000000000039be4c	stp	x26, x25, [sp, #0x10]
000000000039be50	stp	x24, x23, [sp, #0x20]
000000000039be54	stp	x22, x21, [sp, #0x30]
000000000039be58	stp	x20, x19, [sp, #0x40]
000000000039be5c	stp	x29, x30, [sp, #0x50]
000000000039be60	add	x29, sp, #0x50
000000000039be64	sub	sp, sp, #0x1a0
000000000039be68	mov	x21, x4
000000000039be6c	mov	x22, x3
000000000039be70	mov	x24, x2
000000000039be74	mov	x20, x1
000000000039be78	mov	x19, x0
000000000039be7c	sturb	w1, [x29, #-0x61]
000000000039be80	adrp	x8, 881 ; 0x70c000
000000000039be84	add	x8, x8, #0x820
000000000039be88	ldrh	w9, [x8]
000000000039be8c	add	w9, w9, #0x1
000000000039be90	strh	w9, [x8]
000000000039be94	ldrb	w26, [x0, #0x90]
000000000039be98	mov	w8, #0x1
000000000039be9c	strb	w8, [x0, #0x90]
000000000039bea0	bl	__ZN13HotkeyHandler15ProcessArrowKeyEcbbb
000000000039bea4	tbz	w0, #0x0, 0x39bed4
000000000039bea8	mov	w22, #0x0
000000000039beac	strb	w26, [x19, #0x90]
000000000039beb0	sxth	w0, w22
000000000039beb4	add	sp, sp, #0x1a0
000000000039beb8	ldp	x29, x30, [sp, #0x50]
000000000039bebc	ldp	x20, x19, [sp, #0x40]
000000000039bec0	ldp	x22, x21, [sp, #0x30]
000000000039bec4	ldp	x24, x23, [sp, #0x20]
000000000039bec8	ldp	x26, x25, [sp, #0x10]
000000000039becc	ldp	x28, x27, [sp], #0x60
000000000039bed0	ret
000000000039bed4	orr	w8, w22, w21
000000000039bed8	orr	w25, w8, w24
000000000039bedc	cmp	w20, #0xd
000000000039bee0	b.eq	0x39beec
000000000039bee4	cmp	w20, #0x3
000000000039bee8	b.ne	0x39bf28
000000000039beec	ldr	x0, [x19, #0x10]
000000000039bef0	bl	__ZNK12DocumentBase11LassoedOnlyEv
000000000039bef4	bl	__ZNK13CdLassoedOnly18GetNumItemsLassoedEv
000000000039bef8	cmp	w0, #0x1
000000000039befc	b.lt	0x39bf28
000000000039bf00	ldr	x0, [x19, #0x10]
000000000039bf04	bl	__ZNK12DocumentBase11LassoedOnlyEv
000000000039bf08	mov	x23, x0
000000000039bf0c	bl	__ZNK11CdSelection29RefreshCachedPartialFragmentsEv
000000000039bf10	ldr	x8, [x23, #0xf0]
000000000039bf14	ldr	x8, [x8, #0x10]
000000000039bf18	cmp	x8, #0x0
000000000039bf1c	cset	w8, ne
000000000039bf20	orr	w8, w25, w8
000000000039bf24	tbz	w8, #0x0, 0x39c030
000000000039bf28	bl	__Z14GetCurrentToolv
000000000039bf2c	cmp	w0, #0x26
000000000039bf30	b.ne	0x39bfc4
000000000039bf34	ldr	x8, [x19]
000000000039bf38	ldr	x8, [x8, #0x18]
000000000039bf3c	mov	x0, x19
000000000039bf40	blr	x8
000000000039bf44	cbz	x0, 0x39bfc4
000000000039bf48	ldr	x8, [x19]
000000000039bf4c	ldr	x8, [x8, #0x18]
000000000039bf50	mov	x0, x19
000000000039bf54	blr	x8
000000000039bf58	bl	__ZNK8CDObject11GetFragmentEv
000000000039bf5c	cbz	x0, 0x39bea8
000000000039bf60	ldr	x8, [x19]
000000000039bf64	ldr	x8, [x8, #0x18]
000000000039bf68	mov	x0, x19
000000000039bf6c	blr	x8
000000000039bf70	bl	__ZNK8CDObject11GetFragmentEv
000000000039bf74	mov	w1, #0x1
000000000039bf78	bl	__ZN10CDFragment24GetFragmentationAnalyzerEb
000000000039bf7c	cbz	x0, 0x39bea8
000000000039bf80	ldr	x8, [x19]
000000000039bf84	ldr	x8, [x8, #0x18]
000000000039bf88	mov	x0, x19
000000000039bf8c	blr	x8
000000000039bf90	bl	__ZNK8CDObject11GetFragmentEv
000000000039bf94	mov	w1, #0x1
000000000039bf98	bl	__ZN10CDFragment24GetFragmentationAnalyzerEb
000000000039bf9c	mov	x21, x0
000000000039bfa0	ldr	x8, [x19]
000000000039bfa4	ldr	x8, [x8, #0x18]
000000000039bfa8	mov	x0, x19
000000000039bfac	blr	x8
000000000039bfb0	mov	x2, x0
000000000039bfb4	mov	x0, x21
000000000039bfb8	mov	x1, x20
000000000039bfbc	bl	__ZN21FragmentationAnalyzer8DoHotKeyEcP8CDObject
000000000039bfc0	b	0x39bea8
000000000039bfc4	sub	x8, x29, #0x78
000000000039bfc8	bl	__ZN16CHotkeyXMLParser15GetSharedParserEv
000000000039bfcc	mov	w8, #0x1
000000000039bfd0	sturb	w8, [x29, #-0x79]
000000000039bfd4	sturb	w20, [x29, #-0x90]
000000000039bfd8	sturb	wzr, [x29, #-0x8f]
000000000039bfdc	adrp	x1, 659 ; 0x62e000
000000000039bfe0	add	x1, x1, #0xbda ; literal pool for: "LABELTEXT"
000000000039bfe4	sub	x0, x29, #0xb0
000000000039bfe8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039bfec	adrp	x1, 633 ; 0x614000
000000000039bff0	add	x1, x1, #0xcff ; literal pool for: ""
000000000039bff4	sub	x0, x29, #0xd0
000000000039bff8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039bffc	ldr	x8, [x19]
000000000039c000	ldr	x8, [x8, #0x18]
000000000039c004	mov	x0, x19
000000000039c008	blr	x8
000000000039c00c	cbz	x0, 0x39c03c
000000000039c010	adrp	x1, 759 ; 0x693000
000000000039c014	add	x1, x1, #0x818
000000000039c018	adrp	x2, 761 ; 0x695000
000000000039c01c	add	x2, x2, #0xa68
000000000039c020	mov	x3, #0x0
000000000039c024	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000039c028	mov	x27, x0
000000000039c02c	b	0x39c040
000000000039c030	mov	x0, x19
000000000039c034	bl	__ZN13HotkeyHandler22DoHotKeySelectionEnterEv
000000000039c038	b	0x39bea8
000000000039c03c	mov	x27, #0x0
000000000039c040	ldr	x8, [x19]
000000000039c044	ldr	x8, [x8, #0x18]
000000000039c048	mov	x0, x19
000000000039c04c	blr	x8
000000000039c050	cbz	x0, 0x39c074
000000000039c054	adrp	x1, 759 ; 0x693000
000000000039c058	add	x1, x1, #0x818
000000000039c05c	adrp	x2, 764 ; 0x698000
000000000039c060	add	x2, x2, #0x948
000000000039c064	mov	x3, #0x0
000000000039c068	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000039c06c	mov	x28, x0
000000000039c070	b	0x39c078
000000000039c074	mov	x28, #0x0
000000000039c078	ldr	x8, [x19]
000000000039c07c	ldr	x8, [x8, #0x18]
000000000039c080	mov	x0, x19
000000000039c084	blr	x8
000000000039c088	cbz	x0, 0x39c0b0
000000000039c08c	adrp	x1, 759 ; 0x693000
000000000039c090	add	x1, x1, #0x818
000000000039c094	adrp	x2, 751 ; 0x68b000
000000000039c098	add	x2, x2, #0x170
000000000039c09c	mov	x3, #0x0
000000000039c0a0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000039c0a4	str	x0, [sp, #0x30]
000000000039c0a8	cbnz	w24, 0x39c0b8
000000000039c0ac	b	0x39c0fc
000000000039c0b0	str	xzr, [sp, #0x30]
000000000039c0b4	cbz	w24, 0x39c0fc
000000000039c0b8	ldr	x0, [x19, #0x10]
000000000039c0bc	bl	__ZNK12DocumentBase11LassoedOnlyEv
000000000039c0c0	bl	__ZNK13CdLassoedOnly18GetNumItemsLassoedEv
000000000039c0c4	cmp	w0, #0x1
000000000039c0c8	b.lt	0x39c0fc
000000000039c0cc	and	w8, w20, #0xfffffffc
000000000039c0d0	cmp	w8, #0x1c
000000000039c0d4	b.ne	0x39c120
000000000039c0d8	sub	w8, w20, #0x1c
000000000039c0dc	mov	w9, #0x4
000000000039c0e0	cmp	w8, #0x4
000000000039c0e4	csel	w1, w8, w9, lo
000000000039c0e8	ldr	x8, [x19]
000000000039c0ec	ldr	x8, [x8, #0x60]
000000000039c0f0	mov	x0, x19
000000000039c0f4	blr	x8
000000000039c0f8	b	0x39cc20
000000000039c0fc	ldr	x8, [x19]
000000000039c100	ldr	x8, [x8, #0x38]
000000000039c104	mov	x0, x19
000000000039c108	mov	x1, x20
000000000039c10c	mov	x2, x24
000000000039c110	mov	x3, x22
000000000039c114	mov	x4, x21
000000000039c118	blr	x8
000000000039c11c	tbnz	w0, #0x0, 0x39cc20
000000000039c120	ldur	x21, [x29, #-0x78]
000000000039c124	adrp	x1, 658 ; 0x62e000
000000000039c128	add	x1, x1, #0xbe4 ; literal pool for: "Atom"
000000000039c12c	add	x0, sp, #0x50
000000000039c130	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039c134	sub	x1, x29, #0x90
000000000039c138	add	x2, sp, #0x50
000000000039c13c	mov	x0, x21
000000000039c140	bl	__ZNK16CHotkeyXMLParser9GetHotkeyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000039c144	mov	x22, x0
000000000039c148	ldrsb	w8, [sp, #0x67]
000000000039c14c	tbz	w8, #0x1f, 0x39c158
000000000039c150	ldr	x0, [sp, #0x50]
000000000039c154	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000039c158	ldur	x21, [x29, #-0x78]
000000000039c15c	adrp	x1, 658 ; 0x62e000
000000000039c160	add	x1, x1, #0xd7d ; literal pool for: "Bond"
000000000039c164	add	x0, sp, #0x50
000000000039c168	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039c16c	sub	x1, x29, #0x90
000000000039c170	add	x2, sp, #0x50
000000000039c174	mov	x0, x21
000000000039c178	bl	__ZNK16CHotkeyXMLParser9GetHotkeyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000039c17c	mov	x23, x0
000000000039c180	ldrsb	w8, [sp, #0x67]
000000000039c184	tbz	w8, #0x1f, 0x39c190
000000000039c188	ldr	x0, [sp, #0x50]
000000000039c18c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000039c190	cmp	x22, #0x0
000000000039c194	ccmp	x27, #0x0, #0x4, ne
000000000039c198	cset	w8, eq
000000000039c19c	orr	w8, w25, w8
000000000039c1a0	tbnz	w8, #0x0, 0x39c2b4
000000000039c1a4	ldrsb	w8, [x22, #0x17]
000000000039c1a8	tbnz	w8, #0x1f, 0x39c1c0
000000000039c1ac	ldr	q0, [x22]
000000000039c1b0	ldr	x8, [x22, #0x10]
000000000039c1b4	str	x8, [sp, #0x60]
000000000039c1b8	str	q0, [sp, #0x50]
000000000039c1bc	b	0x39c1cc
000000000039c1c0	ldp	x1, x2, [x22]
000000000039c1c4	add	x0, sp, #0x50
000000000039c1c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000039c1cc	ldrsb	w8, [sp, #0x67]
000000000039c1d0	tbnz	w8, #0x1f, 0x39c1e4
000000000039c1d4	cmp	w8, #0x1
000000000039c1d8	b.ne	0x39c2b4
000000000039c1dc	add	x0, sp, #0x50
000000000039c1e0	b	0x39c1f0
000000000039c1e4	ldp	x0, x9, [sp, #0x50]
000000000039c1e8	cmp	x9, #0x1
000000000039c1ec	b.ne	0x39c228
000000000039c1f0	ldrb	w9, [x0]
000000000039c1f4	cmp	w9, #0x67
000000000039c1f8	b.ne	0x39c220
000000000039c1fc	ldrsb	w8, [x22, #0x2f]
000000000039c200	tbnz	w8, #0x1f, 0x39c230
000000000039c204	add	x8, x22, #0x18
000000000039c208	ldr	q0, [x8]
000000000039c20c	add	x9, sp, #0xc0
000000000039c210	str	q0, [x9, #0x40]
000000000039c214	ldr	x8, [x8, #0x10]
000000000039c218	stur	x8, [x29, #-0xe0]
000000000039c21c	b	0x39c23c
000000000039c220	mov	w21, #0x0
000000000039c224	b	0x39c294
000000000039c228	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000039c22c	b	0x39c2b4
; ... (truncated 1924 instructions)
```

### `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN13HotkeyHandler10SelectToolERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：952 行

```asm
000000000039e070	stp	x26, x25, [sp, #-0x50]!
000000000039e074	stp	x24, x23, [sp, #0x10]
000000000039e078	stp	x22, x21, [sp, #0x20]
000000000039e07c	stp	x20, x19, [sp, #0x30]
000000000039e080	stp	x29, x30, [sp, #0x40]
000000000039e084	add	x29, sp, #0x40
000000000039e088	mov	x20, x1
000000000039e08c	mov	x19, x0
000000000039e090	adrp	x8, 819 ; 0x6d1000
000000000039e094	add	x8, x8, #0xa70
000000000039e098	ldaprb	w8, [x8]
000000000039e09c	tbz	w8, #0x0, 0x39e1dc
000000000039e0a0	mov	x24, #0x0
000000000039e0a4	ldrb	w25, [x20, #0x17]
000000000039e0a8	sxtb	w8, w25
000000000039e0ac	cmp	w8, #0x0
000000000039e0b0	ldp	x21, x8, [x20]
000000000039e0b4	csel	x22, x8, x25, lt
000000000039e0b8	mov	w26, #0x38
000000000039e0bc	adrp	x23, 819 ; 0x6d1000
000000000039e0c0	add	x23, x23, #0x1b0
000000000039e0c4	madd	x8, x24, x26, x23
000000000039e0c8	ldrb	w10, [x8, #0x17]
000000000039e0cc	sxtb	w9, w10
000000000039e0d0	ldr	x11, [x8, #0x8]
000000000039e0d4	cmp	w9, #0x0
000000000039e0d8	csel	x10, x11, x10, lt
000000000039e0dc	cmp	x22, x10
000000000039e0e0	b.ne	0x39e134
000000000039e0e4	ldr	x10, [x8]
000000000039e0e8	cmp	w9, #0x0
000000000039e0ec	csel	x1, x10, x8, lt
000000000039e0f0	tbnz	w25, #0x7, 0x39e124
000000000039e0f4	cbz	x22, 0x39e15c
000000000039e0f8	mov	x8, x20
000000000039e0fc	mov	x9, x25
000000000039e100	ldrb	w10, [x8]
000000000039e104	ldrb	w11, [x1]
000000000039e108	cmp	w10, w11
000000000039e10c	b.ne	0x39e134
000000000039e110	add	x8, x8, #0x1
000000000039e114	add	x1, x1, #0x1
000000000039e118	subs	x9, x9, #0x1
000000000039e11c	b.ne	0x39e100
000000000039e120	b	0x39e15c
000000000039e124	mov	x0, x21
000000000039e128	mov	x2, x22
000000000039e12c	bl	0x575e84 ; symbol stub for: _memcmp
000000000039e130	cbz	w0, 0x39e15c
000000000039e134	add	x24, x24, #0x1
000000000039e138	cmp	x24, #0x28
000000000039e13c	b.ne	0x39e0c4
000000000039e140	mov	w0, #0x5
000000000039e144	ldp	x29, x30, [sp, #0x40]
000000000039e148	ldp	x20, x19, [sp, #0x30]
000000000039e14c	ldp	x22, x21, [sp, #0x20]
000000000039e150	ldp	x24, x23, [sp, #0x10]
000000000039e154	ldp	x26, x25, [sp], #0x50
000000000039e158	b	__Z17PlayMacAlertSounds
000000000039e15c	and	x8, x24, #0xffffffff
000000000039e160	mov	w9, #0x38
000000000039e164	madd	x9, x8, x9, x23
000000000039e168	ldrh	w9, [x9, #0x1c]
000000000039e16c	mov	w10, #0xffff
000000000039e170	cmp	w9, w10
000000000039e174	b.ne	0x39e1a8
000000000039e178	mov	w9, #0x38
000000000039e17c	madd	x8, x8, x9, x23
000000000039e180	add	x1, x8, #0x20
000000000039e184	ldr	x8, [x19]
000000000039e188	ldr	x2, [x8, #0x78]
000000000039e18c	mov	x0, x19
000000000039e190	ldp	x29, x30, [sp, #0x40]
000000000039e194	ldp	x20, x19, [sp, #0x30]
000000000039e198	ldp	x22, x21, [sp, #0x20]
000000000039e19c	ldp	x24, x23, [sp, #0x10]
000000000039e1a0	ldp	x26, x25, [sp], #0x50
000000000039e1a4	br	x2
000000000039e1a8	mov	w10, #0x38
000000000039e1ac	madd	x8, x8, x10, x23
000000000039e1b0	ldr	w1, [x8, #0x18]
000000000039e1b4	ldr	x8, [x19]
000000000039e1b8	ldr	x3, [x8, #0x70]
000000000039e1bc	sxth	w2, w9
000000000039e1c0	mov	x0, x19
000000000039e1c4	ldp	x29, x30, [sp, #0x40]
000000000039e1c8	ldp	x20, x19, [sp, #0x30]
000000000039e1cc	ldp	x22, x21, [sp, #0x20]
000000000039e1d0	ldp	x24, x23, [sp, #0x10]
000000000039e1d4	ldp	x26, x25, [sp], #0x50
000000000039e1d8	br	x3
000000000039e1dc	adrp	x0, 819 ; 0x6d1000
000000000039e1e0	add	x0, x0, #0xa70
000000000039e1e4	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
000000000039e1e8	cbz	w0, 0x39e0a0
000000000039e1ec	mov	x21, x20
000000000039e1f0	mov	x22, x19
000000000039e1f4	adrp	x19, 819 ; 0x6d1000
000000000039e1f8	add	x19, x19, #0x1b0
000000000039e1fc	adrp	x1, 657 ; 0x62f000
000000000039e200	add	x1, x1, #0x8f4 ; literal pool for: "LASSO"
000000000039e204	mov	x0, x19
000000000039e208	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039e20c	adrp	x8, 506 ; 0x598000
000000000039e210	ldr	d0, [x8, #0x448]
000000000039e214	adrp	x0, 819 ; 0x6d1000
000000000039e218	add	x0, x0, #0x1c8
000000000039e21c	str	d0, [x0], #0x8
000000000039e220	adrp	x1, 630 ; 0x614000
000000000039e224	add	x1, x1, #0xcff ; literal pool for: ""
000000000039e228	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039e22c	adrp	x20, 819 ; 0x6d1000
000000000039e230	add	x20, x20, #0x1e8
000000000039e234	adrp	x1, 657 ; 0x62f000
000000000039e238	add	x1, x1, #0x53d ; literal pool for: "MARQUEE"
000000000039e23c	mov	x0, x20
000000000039e240	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039e244	adrp	x8, 506 ; 0x598000
000000000039e248	ldr	d0, [x8, #0x450]
000000000039e24c	adrp	x0, 819 ; 0x6d1000
000000000039e250	add	x0, x0, #0x200
000000000039e254	str	d0, [x0], #0x8
000000000039e258	adrp	x1, 630 ; 0x614000
000000000039e25c	add	x1, x1, #0xcff ; literal pool for: ""
000000000039e260	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039e264	adrp	x20, 819 ; 0x6d1000
000000000039e268	add	x20, x20, #0x220
000000000039e26c	adrp	x1, 657 ; 0x62f000
000000000039e270	add	x1, x1, #0x8fa ; literal pool for: "3DTRACKBALL"
000000000039e274	mov	x0, x20
000000000039e278	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039e27c	adrp	x8, 506 ; 0x598000
000000000039e280	ldr	d0, [x8, #0x458]
000000000039e284	adrp	x0, 819 ; 0x6d1000
000000000039e288	add	x0, x0, #0x238
000000000039e28c	str	d0, [x0], #0x8
000000000039e290	adrp	x1, 630 ; 0x614000
000000000039e294	add	x1, x1, #0xcff ; literal pool for: ""
000000000039e298	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039e29c	adrp	x20, 819 ; 0x6d1000
000000000039e2a0	add	x20, x20, #0x258
000000000039e2a4	adrp	x1, 657 ; 0x62f000
000000000039e2a8	add	x1, x1, #0x906 ; literal pool for: "MASSFRAG"
000000000039e2ac	mov	x0, x20
000000000039e2b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039e2b4	adrp	x8, 506 ; 0x598000
000000000039e2b8	ldr	d0, [x8, #0x460]
000000000039e2bc	adrp	x0, 819 ; 0x6d1000
000000000039e2c0	add	x0, x0, #0x270
000000000039e2c4	str	d0, [x0], #0x8
000000000039e2c8	adrp	x1, 630 ; 0x614000
000000000039e2cc	add	x1, x1, #0xcff ; literal pool for: ""
000000000039e2d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039e2d4	adrp	x20, 819 ; 0x6d1000
000000000039e2d8	add	x20, x20, #0x290
000000000039e2dc	adrp	x1, 657 ; 0x62f000
000000000039e2e0	add	x1, x1, #0x90f ; literal pool for: "MASSSPEC"
000000000039e2e4	mov	x0, x20
000000000039e2e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039e2ec	adrp	x8, 506 ; 0x598000
000000000039e2f0	ldr	d0, [x8, #0x468]
000000000039e2f4	adrp	x0, 819 ; 0x6d1000
000000000039e2f8	add	x0, x0, #0x2a8
000000000039e2fc	str	d0, [x0], #0x8
000000000039e300	adrp	x1, 630 ; 0x614000
000000000039e304	add	x1, x1, #0xcff ; literal pool for: ""
000000000039e308	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039e30c	adrp	x20, 819 ; 0x6d1000
000000000039e310	add	x20, x20, #0x2c8
000000000039e314	adrp	x1, 657 ; 0x62f000
000000000039e318	add	x1, x1, #0x918 ; literal pool for: "ERASER"
000000000039e31c	mov	x0, x20
000000000039e320	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039e324	adrp	x8, 503 ; 0x595000
000000000039e328	ldr	d0, [x8, #0xf18]
000000000039e32c	adrp	x0, 819 ; 0x6d1000
000000000039e330	add	x0, x0, #0x2e0
000000000039e334	str	d0, [x0], #0x8
000000000039e338	adrp	x1, 630 ; 0x614000
000000000039e33c	add	x1, x1, #0xcff ; literal pool for: ""
000000000039e340	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039e344	adrp	x20, 819 ; 0x6d1000
000000000039e348	add	x20, x20, #0x300
000000000039e34c	adrp	x1, 657 ; 0x62f000
000000000039e350	add	x1, x1, #0x4b3 ; literal pool for: "TEXT"
000000000039e354	mov	x0, x20
000000000039e358	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039e35c	adrp	x8, 506 ; 0x598000
000000000039e360	ldr	d0, [x8, #0x470]
000000000039e364	adrp	x0, 819 ; 0x6d1000
000000000039e368	add	x0, x0, #0x318
000000000039e36c	str	d0, [x0], #0x8
000000000039e370	adrp	x1, 630 ; 0x614000
000000000039e374	add	x1, x1, #0xcff ; literal pool for: ""
000000000039e378	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039e37c	adrp	x20, 819 ; 0x6d1000
000000000039e380	add	x20, x20, #0x338
000000000039e384	adrp	x1, 657 ; 0x62f000
000000000039e388	add	x1, x1, #0x406 ; literal pool for: "SOLIDBOND"
000000000039e38c	mov	x0, x20
000000000039e390	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039e394	adrp	x8, 506 ; 0x598000
000000000039e398	ldr	d0, [x8, #0x478]
000000000039e39c	adrp	x0, 819 ; 0x6d1000
000000000039e3a0	add	x0, x0, #0x350
000000000039e3a4	str	d0, [x0], #0x8
000000000039e3a8	adrp	x1, 630 ; 0x614000
000000000039e3ac	add	x1, x1, #0xcff ; literal pool for: ""
000000000039e3b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039e3b4	adrp	x20, 819 ; 0x6d1000
000000000039e3b8	add	x20, x20, #0x370
000000000039e3bc	adrp	x1, 657 ; 0x62f000
000000000039e3c0	add	x1, x1, #0x91f ; literal pool for: "MULTIBOND"
000000000039e3c4	mov	x0, x20
000000000039e3c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039e3cc	adrp	x8, 506 ; 0x598000
000000000039e3d0	ldr	d0, [x8, #0x480]
000000000039e3d4	adrp	x0, 819 ; 0x6d1000
000000000039e3d8	add	x0, x0, #0x388
000000000039e3dc	str	d0, [x0], #0x8
000000000039e3e0	adrp	x1, 630 ; 0x614000
000000000039e3e4	add	x1, x1, #0xcff ; literal pool for: ""
000000000039e3e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039e3ec	adrp	x20, 819 ; 0x6d1000
000000000039e3f0	add	x20, x20, #0x3a8
000000000039e3f4	adrp	x1, 657 ; 0x62f000
000000000039e3f8	add	x1, x1, #0x929 ; literal pool for: "DOTTEDHYDROGENBOND"
000000000039e3fc	mov	x0, x20
000000000039e400	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039e404	adrp	x8, 506 ; 0x598000
000000000039e408	ldr	d0, [x8, #0x488]
000000000039e40c	adrp	x0, 819 ; 0x6d1000
000000000039e410	add	x0, x0, #0x3c0
000000000039e414	str	d0, [x0], #0x8
000000000039e418	adrp	x1, 657 ; 0x62f000
000000000039e41c	add	x1, x1, #0x93c ; literal pool for: "DottedDashedToolBarID"
000000000039e420	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039e424	adrp	x20, 819 ; 0x6d1000
000000000039e428	add	x20, x20, #0x3e0
000000000039e42c	adrp	x1, 657 ; 0x62f000
000000000039e430	add	x1, x1, #0x952 ; literal pool for: "DASHEDBOND"
000000000039e434	mov	x0, x20
000000000039e438	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039e43c	adrp	x8, 506 ; 0x598000
000000000039e440	ldr	d0, [x8, #0x490]
000000000039e444	adrp	x0, 819 ; 0x6d1000
000000000039e448	add	x0, x0, #0x3f8
000000000039e44c	str	d0, [x0], #0x8
000000000039e450	adrp	x1, 657 ; 0x62f000
000000000039e454	add	x1, x1, #0x93c ; literal pool for: "DottedDashedToolBarID"
; ... (truncated 702 instructions)
```

### `HotkeyHandler::MoveHotKeyCursor(char, bool, bool, bool)`

- **符号原名**：`__ZN13HotkeyHandler16MoveHotKeyCursorEcbbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：515 行

```asm
000000000039a73c	sub	sp, sp, #0xe0
000000000039a740	stp	d15, d14, [sp, #0x50]
000000000039a744	stp	d13, d12, [sp, #0x60]
000000000039a748	stp	d11, d10, [sp, #0x70]
000000000039a74c	stp	d9, d8, [sp, #0x80]
000000000039a750	stp	x26, x25, [sp, #0x90]
000000000039a754	stp	x24, x23, [sp, #0xa0]
000000000039a758	stp	x22, x21, [sp, #0xb0]
000000000039a75c	stp	x20, x19, [sp, #0xc0]
000000000039a760	stp	x29, x30, [sp, #0xd0]
000000000039a764	add	x29, sp, #0xd0
000000000039a768	mov	x21, x4
000000000039a76c	mov	x25, x3
000000000039a770	mov	x23, x1
000000000039a774	mov	x20, x0
000000000039a778	ldr	x24, [x0, #0x18]
000000000039a77c	cbz	x24, 0x39a7c4
000000000039a780	adrp	x22, 761 ; 0x693000
000000000039a784	add	x22, x22, #0x818
000000000039a788	adrp	x2, 763 ; 0x695000
000000000039a78c	add	x2, x2, #0xa68
000000000039a790	mov	x0, x24
000000000039a794	mov	x1, x22
000000000039a798	mov	x3, #0x0
000000000039a79c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000039a7a0	mov	x19, x0
000000000039a7a4	adrp	x2, 766 ; 0x698000
000000000039a7a8	add	x2, x2, #0x948
000000000039a7ac	mov	x0, x24
000000000039a7b0	mov	x1, x22
000000000039a7b4	mov	x3, #0x0
000000000039a7b8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000039a7bc	mov	x22, x0
000000000039a7c0	b	0x39a7cc
000000000039a7c4	mov	x19, #0x0
000000000039a7c8	mov	x22, #0x0
000000000039a7cc	and	w26, w23, #0xfffffffc
000000000039a7d0	cmp	w26, #0x1c
000000000039a7d4	b.ne	0x39ae8c
000000000039a7d8	cbz	w25, 0x39a850
000000000039a7dc	cbz	x24, 0x39ae8c
000000000039a7e0	mov	x0, x24
000000000039a7e4	bl	__ZNK8CDObject11GetFragmentEv
000000000039a7e8	cbz	x0, 0x39ae8c
000000000039a7ec	ldr	x0, [x20, #0x18]
000000000039a7f0	bl	__ZNK8CDObject11GetFragmentEv
000000000039a7f4	mov	x22, x0
000000000039a7f8	add	x8, sp, #0x38
000000000039a7fc	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
000000000039a800	add	x24, x22, #0x480
000000000039a804	ldrb	w8, [x22, #0x488]
000000000039a808	cbnz	w8, 0x39a814
000000000039a80c	mov	x0, x24
000000000039a810	bl	__ZNK9LazyValueIdE11RecalculateEv
000000000039a814	ldr	d8, [x24]
000000000039a818	sub	w8, w23, #0x1c
000000000039a81c	cmp	w8, #0x3
000000000039a820	b.hi	0x39ac1c
000000000039a824	mov	w24, #0x0
000000000039a828	mov	w23, #0x1
000000000039a82c	adrp	x9, 509 ; 0x597000
000000000039a830	add	x9, x9, #0xd90
000000000039a834	adr	x10, #16
000000000039a838	ldrb	w11, [x9, x8]
000000000039a83c	add	x10, x10, x11, lsl #2
000000000039a840	br	x10
000000000039a844	mov	w23, #0x1
000000000039a848	mov	w24, #0x1
000000000039a84c	b	0x39ac24
000000000039a850	cbz	x19, 0x39aa9c
000000000039a854	sxtw	x8, w23
000000000039a858	sub	x8, x8, #0x1c
000000000039a85c	movi	d8, #0000000000000000
000000000039a860	movi	d9, #0000000000000000
000000000039a864	cmp	w8, #0x3
000000000039a868	b.hi	0x39a884
000000000039a86c	adrp	x9, 510 ; 0x598000
000000000039a870	add	x9, x9, #0x328
000000000039a874	ldr	d8, [x9, x8, lsl #3]
000000000039a878	adrp	x9, 510 ; 0x598000
000000000039a87c	add	x9, x9, #0x348
000000000039a880	ldr	d9, [x9, w8, sxtw #3]
000000000039a884	mov	x21, #0x0
000000000039a888	stp	xzr, xzr, [sp]
000000000039a88c	str	xzr, [sp, #0x10]
000000000039a890	mov	x8, sp
000000000039a894	add	x20, x8, #0x10
000000000039a898	adrp	x8, 494 ; 0x588000
000000000039a89c	ldr	d10, [x8, #0x3a0]
000000000039a8a0	mov	x22, #0x7ffffffffffffff0
000000000039a8a4	mov	x23, #0xfffffffffffffff
000000000039a8a8	mov	x0, x19
000000000039a8ac	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000039a8b0	ldp	x9, x8, [x0]
000000000039a8b4	sub	x8, x8, x9
000000000039a8b8	cmp	x21, x8, asr #3
000000000039a8bc	b.hs	0x39aa18
000000000039a8c0	mov	x0, x19
000000000039a8c4	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000039a8c8	ldr	x8, [x0]
000000000039a8cc	ldr	x8, [x8, x21, lsl #3]
000000000039a8d0	ldp	x9, x8, [x8, #0xf0]
000000000039a8d4	cmp	x8, x19
000000000039a8d8	csel	x10, x9, xzr, eq
000000000039a8dc	cmp	x9, x19
000000000039a8e0	csel	x0, x8, x10, eq
000000000039a8e4	ldr	x8, [x0]
000000000039a8e8	ldr	x9, [x8, #0x1f8]
000000000039a8ec	add	x8, sp, #0x38
000000000039a8f0	blr	x9
000000000039a8f4	ldr	x8, [x19]
000000000039a8f8	ldr	x9, [x8, #0x1f8]
000000000039a8fc	add	x8, sp, #0x20
000000000039a900	mov	x0, x19
000000000039a904	blr	x9
000000000039a908	ldp	d0, d2, [sp, #0x38]
000000000039a90c	ldp	d1, d3, [sp, #0x20]
000000000039a910	fsub	d1, d0, d1
000000000039a914	fsub	d0, d2, d3
000000000039a918	ldr	d2, [sp, #0x48]
000000000039a91c	ldr	d3, [sp, #0x30]
000000000039a920	fsub	d2, d2, d3
000000000039a924	fmul	d3, d0, d0
000000000039a928	fmadd	d3, d1, d1, d3
000000000039a92c	fmadd	d2, d2, d2, d3
000000000039a930	fsqrt	d2, d2
000000000039a934	fcmp	d2, d10
000000000039a938	b.le	0x39a944
000000000039a93c	fdiv	d1, d1, d2
000000000039a940	fdiv	d0, d0, d2
000000000039a944	fsub	d1, d1, d9
000000000039a948	fsub	d0, d0, d8
000000000039a94c	fmul	d0, d0, d0
000000000039a950	fmadd	d11, d1, d1, d0
000000000039a954	ldp	x9, x8, [sp, #0x8]
000000000039a958	cmp	x9, x8
000000000039a95c	b.hs	0x39a974
000000000039a960	str	d11, [x9]
000000000039a964	str	x21, [x9, #0x8]
000000000039a968	add	x8, x9, #0x10
000000000039a96c	str	x8, [sp, #0x8]
000000000039a970	b	0x39aa10
000000000039a974	ldr	x10, [sp]
000000000039a978	sub	x9, x9, x10
000000000039a97c	asr	x24, x9, #4
000000000039a980	add	x9, x24, #0x1
000000000039a984	lsr	x11, x9, #60
000000000039a988	cbnz	x11, 0x39aec0
000000000039a98c	sub	x8, x8, x10
000000000039a990	asr	x10, x8, #3
000000000039a994	cmp	x10, x9
000000000039a998	csel	x9, x10, x9, hi
000000000039a99c	cmp	x8, x22
000000000039a9a0	csel	x1, x9, x23, lo
000000000039a9a4	cbz	x1, 0x39a9b4
000000000039a9a8	mov	x0, x20
000000000039a9ac	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairIdmEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000039a9b0	b	0x39a9b8
000000000039a9b4	mov	x0, #0x0
000000000039a9b8	add	x9, x0, x24, lsl #4
000000000039a9bc	str	d11, [x9]
000000000039a9c0	str	x21, [x9, #0x8]
000000000039a9c4	ldp	x11, x8, [sp]
000000000039a9c8	mov	x10, x9
000000000039a9cc	cmp	x8, x11
000000000039a9d0	b.eq	0x39a9f4
000000000039a9d4	ldur	q0, [x8, #-0x10]
000000000039a9d8	stur	q0, [x10, #-0x10]
000000000039a9dc	sub	x10, x10, #0x10
000000000039a9e0	sub	x12, x8, #0x10
000000000039a9e4	mov	x8, x12
000000000039a9e8	cmp	x12, x11
000000000039a9ec	b.ne	0x39a9d4
000000000039a9f0	ldr	x8, [sp]
000000000039a9f4	add	x11, x0, x1, lsl #4
000000000039a9f8	add	x9, x9, #0x10
000000000039a9fc	stp	x10, x9, [sp]
000000000039aa00	str	x11, [sp, #0x10]
000000000039aa04	cbz	x8, 0x39aa10
000000000039aa08	mov	x0, x8
000000000039aa0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000039aa10	add	x21, x21, #0x1
000000000039aa14	b	0x39a8a8
000000000039aa18	ldp	x0, x1, [sp]
000000000039aa1c	cmp	x0, x1
000000000039aa20	b.eq	0x39aa8c
000000000039aa24	sub	x8, x1, x0
000000000039aa28	asr	x8, x8, #4
000000000039aa2c	clz	x8, x8
000000000039aa30	mov	w9, #0x7e
000000000039aa34	sub	x3, x9, x8, lsl #1
000000000039aa38	add	x2, sp, #0x38
000000000039aa3c	mov	w4, #0x1
000000000039aa40	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEPNS_4pairIdmEELb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb
000000000039aa44	ldp	x0, x8, [sp]
000000000039aa48	sub	x8, x8, x0
000000000039aa4c	cmp	x8, #0x10
000000000039aa50	b.eq	0x39aa64
000000000039aa54	ldr	d0, [x0]
000000000039aa58	ldr	d1, [x0, #0x10]
000000000039aa5c	fcmp	d0, d1
000000000039aa60	b.pl	0x39aa90
000000000039aa64	ldr	x21, [x0, #0x8]
000000000039aa68	ldr	x8, [x19, #0x70]
000000000039aa6c	ldr	x20, [x8, #0x8]
000000000039aa70	mov	x0, x19
000000000039aa74	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000039aa78	ldr	x8, [x0]
000000000039aa7c	ldr	x1, [x8, x21, lsl #3]
000000000039aa80	mov	x0, x20
000000000039aa84	bl	__ZN12DocumentBase15SetHotKeyObjectEP8CDObject
000000000039aa88	ldr	x0, [sp]
000000000039aa8c	cbz	x0, 0x39ae8c
000000000039aa90	str	x0, [sp, #0x8]
000000000039aa94	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000039aa98	b	0x39ae8c
000000000039aa9c	cbz	x22, 0x39ae8c
000000000039aaa0	sxtw	x8, w23
000000000039aaa4	sub	x8, x8, #0x1c
000000000039aaa8	movi	d8, #0000000000000000
000000000039aaac	movi	d9, #0000000000000000
000000000039aab0	cmp	w8, #0x3
000000000039aab4	b.hi	0x39aad0
000000000039aab8	adrp	x9, 510 ; 0x598000
000000000039aabc	add	x9, x9, #0x328
000000000039aac0	ldr	d8, [x9, x8, lsl #3]
000000000039aac4	adrp	x9, 510 ; 0x598000
000000000039aac8	add	x9, x9, #0x348
000000000039aacc	ldr	d9, [x9, w8, sxtw #3]
000000000039aad0	ldp	x19, x20, [x22, #0xf0]
000000000039aad4	ldr	x8, [x20]
000000000039aad8	ldr	x9, [x8, #0x1f8]
000000000039aadc	mov	x8, sp
000000000039aae0	mov	x0, x20
000000000039aae4	blr	x9
000000000039aae8	ldr	x8, [x19]
000000000039aaec	ldr	x9, [x8, #0x1f8]
000000000039aaf0	add	x8, sp, #0x38
000000000039aaf4	mov	x0, x19
000000000039aaf8	blr	x9
000000000039aafc	ldp	d0, d1, [sp]
000000000039ab00	ldp	d2, d3, [sp, #0x38]
000000000039ab04	fadd	d0, d0, d2
000000000039ab08	fadd	d1, d1, d3
000000000039ab0c	ldr	d2, [sp, #0x10]
000000000039ab10	ldr	d3, [sp, #0x48]
000000000039ab14	fadd	d2, d2, d3
000000000039ab18	fmov	d3, #0.50000000
000000000039ab1c	fmul	d13, d0, d3
000000000039ab20	fmul	d14, d1, d3
; ... (truncated 265 instructions)
```

### `HotkeyHandler::DoHotKeySelectionEnter()`

- **符号原名**：`__ZN13HotkeyHandler22DoHotKeySelectionEnterEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：492 行

```asm
000000000039af48	sub	sp, sp, #0x160
000000000039af4c	stp	d11, d10, [sp, #0xe0]
000000000039af50	stp	d9, d8, [sp, #0xf0]
000000000039af54	stp	x28, x27, [sp, #0x100]
000000000039af58	stp	x26, x25, [sp, #0x110]
000000000039af5c	stp	x24, x23, [sp, #0x120]
000000000039af60	stp	x22, x21, [sp, #0x130]
000000000039af64	stp	x20, x19, [sp, #0x140]
000000000039af68	stp	x29, x30, [sp, #0x150]
000000000039af6c	add	x29, sp, #0x150
000000000039af70	mov	x20, x0
000000000039af74	ldr	x0, [x0, #0x10]
000000000039af78	bl	__ZNK12DocumentBase11LassoedOnlyEv
000000000039af7c	mov	x21, x0
000000000039af80	ldr	x8, [x0]
000000000039af84	ldr	x8, [x8, #0xe8]
000000000039af88	blr	x8
000000000039af8c	ldr	x1, [x21, #0x20]
000000000039af90	add	x0, sp, #0x88
000000000039af94	bl	__ZNSt3__13setIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000039af98	ldr	x8, [sp, #0x98]
000000000039af9c	cmp	x8, #0x2
000000000039afa0	b.lo	0x39b5d4
000000000039afa4	ldr	x8, [sp, #0x88]
000000000039afa8	ldr	x8, [x8, #0x20]
000000000039afac	ldr	x0, [x8, #0x70]
000000000039afb0	add	x8, sp, #0x68
000000000039afb4	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
000000000039afb8	ldur	q0, [sp, #0x70]
000000000039afbc	str	q0, [sp, #0x50]
000000000039afc0	str	xzr, [sp, #0x60]
000000000039afc4	ldr	x0, [x20, #0x10]
000000000039afc8	bl	__ZNK12DocumentBase10AllObjectsEv
000000000039afcc	mov	x22, x0
000000000039afd0	sub	x8, x29, #0x98
000000000039afd4	add	x8, x8, #0x8
000000000039afd8	stp	xzr, xzr, [x29, #-0x90]
000000000039afdc	stur	x8, [x29, #-0x98]
000000000039afe0	str	xzr, [sp, #0x30]
000000000039afe4	add	x8, sp, #0x30
000000000039afe8	add	x19, x8, #0x8
000000000039afec	sub	x1, x29, #0x98
000000000039aff0	mov	x0, x19
000000000039aff4	bl	__ZNSt3__13setIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000039aff8	ldur	x1, [x29, #-0x90]
000000000039affc	sub	x0, x29, #0x98
000000000039b000	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000039b004	mov	x0, x21
000000000039b008	bl	__ZNK11CdSelection22RefreshCachedFragmentsEv
000000000039b00c	ldr	x1, [x21, #0xa0]
000000000039b010	sub	x0, x29, #0x98
000000000039b014	bl	__ZNSt3__13setIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000039b018	mov	x0, x21
000000000039b01c	bl	__ZNK11CdSelection36GetAllSelectableObjectsLogicalBoundsEv
000000000039b020	ldp	d8, d9, [x0]
000000000039b024	ldp	d10, d11, [x0, #0x10]
000000000039b028	mov	x0, x22
000000000039b02c	bl	__ZNK11CdSelection17GetRxnInterpreterEv
000000000039b030	mov	x23, x0
000000000039b034	bl	__ZNK14RxnInterpreter10GetSchemesEv
000000000039b038	mov	x22, x0
000000000039b03c	mov	x0, x23
000000000039b040	bl	__ZNK14RxnInterpreter21GetAllRxnReactionStepEv
000000000039b044	ldp	x8, x9, [x22]
000000000039b048	cmp	x8, x9
000000000039b04c	b.eq	0x39b064
000000000039b050	add	x8, sp, #0xa0
000000000039b054	stp	xzr, xzr, [sp, #0xa8]
000000000039b058	add	x8, x8, #0x8
000000000039b05c	str	x8, [sp, #0xa0]
000000000039b060	b	0x39b080
000000000039b064	ldp	x8, x9, [x0]
000000000039b068	add	x10, sp, #0xa0
000000000039b06c	add	x10, x10, #0x8
000000000039b070	stp	xzr, xzr, [sp, #0xa8]
000000000039b074	str	x10, [sp, #0xa0]
000000000039b078	cmp	x8, x9
000000000039b07c	b.eq	0x39b194
000000000039b080	ldp	x23, x24, [x0]
000000000039b084	cmp	x23, x24
000000000039b088	b.eq	0x39b0a4
000000000039b08c	add	x2, sp, #0xa0
000000000039b090	mov	x0, x21
000000000039b094	mov	x1, x23
000000000039b098	bl	__ZN12_GLOBAL__N_111ProcessStepERK11CdSelectionRK15RxnReactionStepRNSt3__13mapIPK7CDArrow11CDObjectSetI10CDFragmentENS6_4lessISA_EENS6_9allocatorINS6_4pairIKSA_SD_EEEEEE
000000000039b09c	add	x23, x23, #0xe0
000000000039b0a0	b	0x39b084
000000000039b0a4	ldp	x23, x24, [x22]
000000000039b0a8	cmp	x23, x24
000000000039b0ac	b.eq	0x39b0dc
000000000039b0b0	ldp	x22, x25, [x23, #0x8]
000000000039b0b4	cmp	x22, x25
000000000039b0b8	b.eq	0x39b0d4
000000000039b0bc	add	x2, sp, #0xa0
000000000039b0c0	mov	x0, x21
000000000039b0c4	mov	x1, x22
000000000039b0c8	bl	__ZN12_GLOBAL__N_111ProcessStepERK11CdSelectionRK15RxnReactionStepRNSt3__13mapIPK7CDArrow11CDObjectSetI10CDFragmentENS6_4lessISA_EENS6_9allocatorINS6_4pairIKSA_SD_EEEEEE
000000000039b0cc	add	x22, x22, #0xe0
000000000039b0d0	b	0x39b0b4
000000000039b0d4	add	x23, x23, #0x20
000000000039b0d8	b	0x39b0a8
000000000039b0dc	ldr	x23, [sp, #0xa0]
000000000039b0e0	add	x8, sp, #0xa0
000000000039b0e4	add	x22, x8, #0x8
000000000039b0e8	cmp	x23, x22
000000000039b0ec	b.eq	0x39b194
000000000039b0f0	fadd	d0, d9, d11
000000000039b0f4	fmov	d1, #0.50000000
000000000039b0f8	fmul	d9, d0, d1
000000000039b0fc	fadd	d0, d8, d10
000000000039b100	fmul	d8, d0, d1
000000000039b104	mov	x8, #0x7fefffffffffffff
000000000039b108	fmov	d0, x8
000000000039b10c	ldr	x8, [x23, #0x20]
000000000039b110	ldp	d1, d2, [x8, #0x1a0]
000000000039b114	fsub	d1, d1, d9
000000000039b118	fsub	d2, d2, d8
000000000039b11c	fmul	d2, d2, d2
000000000039b120	fmadd	d1, d1, d1, d2
000000000039b124	fsqrt	d10, d1
000000000039b128	fcmp	d10, d0
000000000039b12c	b.pl	0x39b15c
000000000039b130	str	x8, [sp, #0x30]
000000000039b134	add	x8, x23, #0x28
000000000039b138	cmp	x19, x8
000000000039b13c	b.eq	0x39b158
000000000039b140	ldr	x1, [x23, #0x28]
000000000039b144	add	x2, x23, #0x30
000000000039b148	mov	x0, x19
000000000039b14c	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000039b150	fmov	d0, d10
000000000039b154	b	0x39b15c
000000000039b158	fmov	d0, d10
000000000039b15c	ldr	x9, [x23, #0x8]
000000000039b160	cbz	x9, 0x39b174
000000000039b164	mov	x8, x9
000000000039b168	ldr	x9, [x9]
000000000039b16c	cbnz	x9, 0x39b164
000000000039b170	b	0x39b188
000000000039b174	ldr	x8, [x23, #0x10]
000000000039b178	ldr	x9, [x8]
000000000039b17c	cmp	x9, x23
000000000039b180	mov	x23, x8
000000000039b184	b.ne	0x39b174
000000000039b188	mov	x23, x8
000000000039b18c	cmp	x8, x22
000000000039b190	b.ne	0x39b10c
000000000039b194	ldr	x1, [sp, #0xa8]
000000000039b198	add	x24, sp, #0xa0
000000000039b19c	add	x0, sp, #0xa0
000000000039b1a0	bl	__ZNSt3__16__treeINS_12__value_typeIPK7CDArrow11CDObjectSetI10CDFragmentEEENS_19__map_value_compareIS4_S8_NS_4lessIS4_EELb1EEENS_9allocatorIS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000039b1a4	ldur	x1, [x29, #-0x90]
000000000039b1a8	sub	x27, x29, #0x98
000000000039b1ac	sub	x0, x29, #0x98
000000000039b1b0	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000039b1b4	ldr	x22, [sp, #0x30]
000000000039b1b8	cbz	x22, 0x39b2e0
000000000039b1bc	ldr	d0, [x22, #0x1b0]
000000000039b1c0	ldr	q1, [x22, #0x1a0]
000000000039b1c4	str	q1, [sp, #0x50]
000000000039b1c8	str	d0, [sp, #0x60]
000000000039b1cc	add	x8, sp, #0xa0
000000000039b1d0	mov	x0, x22
000000000039b1d4	bl	__ZNK7CDArrow20GetApparentDirectionEv
000000000039b1d8	ldp	d1, d0, [sp, #0xa0]
000000000039b1dc	fabs	d0, d0
000000000039b1e0	fabs	d1, d1
000000000039b1e4	fcmp	d0, d1
000000000039b1e8	cset	w26, le
000000000039b1ec	add	x8, sp, #0x18
000000000039b1f0	add	x8, x8, #0x8
000000000039b1f4	stp	xzr, xzr, [sp, #0x20]
000000000039b1f8	str	x8, [sp, #0x18]
000000000039b1fc	ldr	x23, [sp, #0x88]
000000000039b200	add	x8, sp, #0x88
000000000039b204	add	x24, x8, #0x8
000000000039b208	cmp	x23, x24
000000000039b20c	b.eq	0x39b28c
000000000039b210	add	x8, sp, #0x30
000000000039b214	add	x28, x8, #0x10
000000000039b218	ldr	x25, [x23, #0x20]
000000000039b21c	mov	x0, x25
000000000039b220	bl	__ZNK8CDObject11GetFragmentEv
000000000039b224	stur	x0, [x29, #-0x98]
000000000039b228	cbz	x0, 0x39b254
000000000039b22c	sub	x1, x29, #0x98
000000000039b230	mov	x0, x19
000000000039b234	bl	__ZNKSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000039b238	cmp	x28, x0
000000000039b23c	b.eq	0x39b254
000000000039b240	stur	x25, [x29, #-0x98]
000000000039b244	add	x0, sp, #0x18
000000000039b248	sub	x1, x29, #0x98
000000000039b24c	sub	x2, x29, #0x98
000000000039b250	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000039b254	ldr	x9, [x23, #0x8]
000000000039b258	cbz	x9, 0x39b26c
000000000039b25c	mov	x8, x9
000000000039b260	ldr	x9, [x9]
000000000039b264	cbnz	x9, 0x39b25c
000000000039b268	b	0x39b280
000000000039b26c	ldr	x8, [x23, #0x10]
000000000039b270	ldr	x9, [x8]
000000000039b274	cmp	x9, x23
000000000039b278	mov	x23, x8
000000000039b27c	b.ne	0x39b26c
000000000039b280	mov	x23, x8
000000000039b284	cmp	x8, x24
000000000039b288	b.ne	0x39b218
000000000039b28c	sub	x0, x29, #0x98
000000000039b290	add	x1, sp, #0x18
000000000039b294	bl	__ZNSt3__13setIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000039b298	ldr	x1, [sp, #0x88]
000000000039b29c	add	x0, sp, #0x18
000000000039b2a0	mov	x2, x24
000000000039b2a4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000039b2a8	mov	x23, x26
000000000039b2ac	ldur	x1, [x29, #-0x98]
000000000039b2b0	sub	x8, x29, #0x98
000000000039b2b4	add	x2, x8, #0x8
000000000039b2b8	add	x0, sp, #0x88
000000000039b2bc	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000039b2c0	ldur	x1, [x29, #-0x90]
000000000039b2c4	sub	x0, x29, #0x98
000000000039b2c8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000039b2cc	ldr	x1, [sp, #0x20]
000000000039b2d0	add	x0, sp, #0x18
000000000039b2d4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000039b2d8	add	x24, sp, #0xa0
000000000039b2dc	b	0x39b2e4
000000000039b2e0	mov	w23, #0x1
000000000039b2e4	add	x8, x27, #0x8
000000000039b2e8	stp	xzr, xzr, [x29, #-0x90]
000000000039b2ec	stur	x8, [x29, #-0x98]
000000000039b2f0	add	x8, x24, #0x8
000000000039b2f4	stp	xzr, xzr, [sp, #0xa8]
000000000039b2f8	str	x8, [sp, #0xa0]
000000000039b2fc	add	x8, sp, #0x18
000000000039b300	add	x26, x8, #0x8
000000000039b304	stp	xzr, xzr, [sp, #0x20]
000000000039b308	stp	xzr, x26, [sp, #0x10]
000000000039b30c	mov	x8, sp
000000000039b310	add	x25, x8, #0x8
000000000039b314	stp	x25, xzr, [sp]
000000000039b318	add	x8, sp, #0x88
000000000039b31c	add	x27, x8, #0x8
000000000039b320	ldr	x28, [sp, #0x88]
000000000039b324	cmp	x28, x27
000000000039b328	b.eq	0x39b3e4
000000000039b32c	ldr	x24, [x28, #0x20]
; ... (truncated 242 instructions)
```

### `HotkeyHandler::HandleHotKeyAtomDelete(CDAtom*, char)`

- **符号原名**：`__ZN13HotkeyHandler22HandleHotKeyAtomDeleteEP6CDAtomc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：270 行

```asm
000000000039a2a8	sub	sp, sp, #0xd0
000000000039a2ac	stp	d9, d8, [sp, #0x60]
000000000039a2b0	stp	x28, x27, [sp, #0x70]
000000000039a2b4	stp	x26, x25, [sp, #0x80]
000000000039a2b8	stp	x24, x23, [sp, #0x90]
000000000039a2bc	stp	x22, x21, [sp, #0xa0]
000000000039a2c0	stp	x20, x19, [sp, #0xb0]
000000000039a2c4	stp	x29, x30, [sp, #0xc0]
000000000039a2c8	add	x29, sp, #0xc0
000000000039a2cc	mov	x21, x2
000000000039a2d0	mov	x22, x1
000000000039a2d4	mov	x19, x0
000000000039a2d8	ldr	x0, [x0, #0x18]
000000000039a2dc	bl	__ZNK8CDObject11GetFragmentEv
000000000039a2e0	mov	x20, x0
000000000039a2e4	ldr	x0, [x19, #0x18]
000000000039a2e8	ldr	x8, [x0]
000000000039a2ec	ldr	x9, [x8, #0x1f8]
000000000039a2f0	add	x8, sp, #0x48
000000000039a2f4	blr	x9
000000000039a2f8	cbz	x22, 0x39a314
000000000039a2fc	ldr	x1, [x22, #0xf8]
000000000039a300	cbz	x1, 0x39a314
000000000039a304	ldr	x8, [x19]
000000000039a308	ldr	x8, [x8, #0x10]
000000000039a30c	mov	x0, x19
000000000039a310	blr	x8
000000000039a314	ldr	x8, [x19]
000000000039a318	ldr	x8, [x8, #0x18]
000000000039a31c	mov	x0, x19
000000000039a320	blr	x8
000000000039a324	cbz	x0, 0x39a340
000000000039a328	adrp	x1, 761 ; 0x693000
000000000039a32c	add	x1, x1, #0x818
000000000039a330	adrp	x2, 743 ; 0x681000
000000000039a334	add	x2, x2, #0xf18
000000000039a338	mov	x3, #0x0
000000000039a33c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000039a340	cmp	w21, #0x20
000000000039a344	b.ne	0x39a34c
000000000039a348	cbz	x0, 0x39a670
000000000039a34c	ldr	x8, [x19]
000000000039a350	ldr	x8, [x8, #0x18]
000000000039a354	mov	x0, x19
000000000039a358	blr	x8
000000000039a35c	ldr	x8, [x0]
000000000039a360	ldr	x8, [x8, #0x1c0]
000000000039a364	blr	x8
000000000039a368	ldr	x8, [x19]
000000000039a36c	ldr	x8, [x8, #0x18]
000000000039a370	mov	x0, x19
000000000039a374	blr	x8
000000000039a378	mov	x21, x0
000000000039a37c	ldr	x8, [x19]
000000000039a380	ldr	x8, [x8, #0x18]
000000000039a384	mov	x0, x19
000000000039a388	blr	x8
000000000039a38c	bl	__ZNK8CDObject8GetScaleEv
000000000039a390	mov	x22, x0
000000000039a394	ldr	x8, [x19]
000000000039a398	ldr	x8, [x8, #0x18]
000000000039a39c	mov	x0, x19
000000000039a3a0	blr	x8
000000000039a3a4	ldr	x0, [x0, #0x70]
000000000039a3a8	bl	__ZNK4Page7GetPortEv
000000000039a3ac	ldr	x8, [x0]
000000000039a3b0	ldr	x9, [x8, #0x3a0]
000000000039a3b4	mov	x8, sp
000000000039a3b8	blr	x9
000000000039a3bc	ldr	w8, [sp]
000000000039a3c0	scvtf	d0, w8
000000000039a3c4	mov	x0, x22
000000000039a3c8	bl	__ZNK8DocScale17CurToInternXCoordEd
000000000039a3cc	fmov	d8, d0
000000000039a3d0	ldr	w8, [sp, #0x4]
000000000039a3d4	scvtf	d0, w8
000000000039a3d8	mov	x0, x22
000000000039a3dc	bl	__ZNK8DocScale17CurToInternYCoordEd
000000000039a3e0	stp	d8, d0, [sp, #0x10]
000000000039a3e4	str	xzr, [sp, #0x20]
000000000039a3e8	ldr	x8, [x21]
000000000039a3ec	ldr	x8, [x8, #0x2c0]
000000000039a3f0	add	x1, sp, #0x10
000000000039a3f4	mov	x0, x21
000000000039a3f8	blr	x8
000000000039a3fc	mov	x1, x0
000000000039a400	add	x0, sp, #0x28
000000000039a404	bl	__ZN8SubIndexC2Ei
000000000039a408	ldr	x8, [x19]
000000000039a40c	ldr	x8, [x8, #0x18]
000000000039a410	mov	x0, x19
000000000039a414	blr	x8
000000000039a418	ldr	x8, [x0]
000000000039a41c	ldr	x8, [x8, #0x20]
000000000039a420	add	x1, sp, #0x28
000000000039a424	blr	x8
000000000039a428	cbz	w0, 0x39a450
000000000039a42c	ldr	x8, [x19]
000000000039a430	ldr	x8, [x8, #0x18]
000000000039a434	mov	x0, x19
000000000039a438	blr	x8
000000000039a43c	ldr	x8, [x0]
000000000039a440	ldr	x8, [x8, #0x18]
000000000039a444	add	x1, sp, #0x28
000000000039a448	mov	w2, #0x1
000000000039a44c	blr	x8
000000000039a450	ldr	x8, [x19]
000000000039a454	ldr	x8, [x8, #0x18]
000000000039a458	mov	x0, x19
000000000039a45c	blr	x8
000000000039a460	mov	x21, x0
000000000039a464	ldr	x8, [x19]
000000000039a468	ldr	x8, [x8, #0x10]
000000000039a46c	mov	x0, x19
000000000039a470	mov	x1, #0x0
000000000039a474	blr	x8
000000000039a478	mov	x0, x21
000000000039a47c	mov	w1, #0x0
000000000039a480	mov	w2, #0x1
000000000039a484	bl	__Z8DoDeleteP8CDObjectbb
000000000039a488	stp	xzr, xzr, [sp, #0x10]
000000000039a48c	str	xzr, [sp, #0x20]
000000000039a490	ldr	x0, [x19, #0x10]
000000000039a494	bl	__ZNK12DocumentBase10AllObjectsEv
000000000039a498	ldr	x8, [x0]
000000000039a49c	ldr	x8, [x8, #0x10]
000000000039a4a0	blr	x8
000000000039a4a4	ldp	x9, x8, [x19, #0x78]
000000000039a4a8	cmp	x9, x8
000000000039a4ac	b.eq	0x39a5dc
000000000039a4b0	mov	x21, x0
000000000039a4b4	mov	w25, #0x0
000000000039a4b8	add	x24, x0, #0x8
000000000039a4bc	add	x9, sp, #0x10
000000000039a4c0	add	x22, x9, #0x10
000000000039a4c4	mov	x26, #0x7ffffffffffffff8
000000000039a4c8	mov	x27, #0x1fffffffffffffff
000000000039a4cc	ldr	x23, [x8, #-0x8]!
000000000039a4d0	str	x8, [x19, #0x80]
000000000039a4d4	cbz	x23, 0x39a4e0
000000000039a4d8	ldrb	w8, [x23, #0x38]
000000000039a4dc	cbz	w8, 0x39a4f0
000000000039a4e0	ldp	x9, x8, [x19, #0x78]
000000000039a4e4	cmp	x9, x8
000000000039a4e8	b.ne	0x39a4cc
000000000039a4ec	b	0x39a5e0
000000000039a4f0	str	x23, [sp]
000000000039a4f4	mov	x1, sp
000000000039a4f8	mov	x0, x21
000000000039a4fc	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000039a500	cmp	x24, x0
000000000039a504	b.eq	0x39a4e0
000000000039a508	tbnz	w25, #0x0, 0x39a520
000000000039a50c	cbz	x20, 0x39a538
000000000039a510	mov	x0, x23
000000000039a514	bl	__ZNK8CDObject11GetFragmentEv
000000000039a518	cmp	x0, x20
000000000039a51c	b.eq	0x39a538
000000000039a520	ldp	x8, x9, [sp, #0x18]
000000000039a524	cmp	x8, x9
000000000039a528	b.eq	0x39a554
000000000039a52c	str	x23, [x8], #0x8
000000000039a530	str	x8, [sp, #0x18]
000000000039a534	b	0x39a4e0
000000000039a538	ldr	x8, [x19]
000000000039a53c	ldr	x8, [x8, #0x10]
000000000039a540	mov	x0, x19
000000000039a544	mov	x1, x23
000000000039a548	blr	x8
000000000039a54c	mov	w25, #0x1
000000000039a550	b	0x39a4e0
000000000039a554	ldr	x9, [sp, #0x10]
000000000039a558	sub	x8, x8, x9
000000000039a55c	asr	x28, x8, #3
000000000039a560	add	x9, x28, #0x1
000000000039a564	lsr	x10, x9, #61
000000000039a568	cbnz	x10, 0x39a694
000000000039a56c	asr	x10, x8, #2
000000000039a570	cmp	x10, x9
000000000039a574	csel	x9, x10, x9, hi
000000000039a578	cmp	x8, x26
000000000039a57c	csel	x1, x9, x27, lo
000000000039a580	cbz	x1, 0x39a590
000000000039a584	mov	x0, x22
000000000039a588	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000039a58c	b	0x39a594
000000000039a590	mov	x0, #0x0
000000000039a594	add	x9, x0, x28, lsl #3
000000000039a598	mov	x10, x9
000000000039a59c	str	x23, [x10], #0x8
000000000039a5a0	ldp	x11, x8, [sp, #0x10]
000000000039a5a4	cmp	x8, x11
000000000039a5a8	b.eq	0x39a5c0
000000000039a5ac	ldr	x12, [x8, #-0x8]!
000000000039a5b0	str	x12, [x9, #-0x8]!
000000000039a5b4	cmp	x8, x11
000000000039a5b8	b.ne	0x39a5ac
000000000039a5bc	ldr	x8, [sp, #0x10]
000000000039a5c0	add	x11, x0, x1, lsl #3
000000000039a5c4	stp	x9, x10, [sp, #0x10]
000000000039a5c8	str	x11, [sp, #0x20]
000000000039a5cc	cbz	x8, 0x39a4e0
000000000039a5d0	mov	x0, x8
000000000039a5d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000039a5d8	b	0x39a4e0
000000000039a5dc	mov	w25, #0x0
000000000039a5e0	tbnz	w25, #0x0, 0x39a600
000000000039a5e4	cbz	x20, 0x39a600
000000000039a5e8	ldr	x8, [x19]
000000000039a5ec	ldr	x8, [x8, #0x48]
000000000039a5f0	add	x2, sp, #0x48
000000000039a5f4	mov	x0, x19
000000000039a5f8	mov	x1, x20
000000000039a5fc	blr	x8
000000000039a600	ldp	x9, x10, [sp, #0x10]
000000000039a604	sub	x8, x10, #0x8
000000000039a608	cmp	x9, x10
000000000039a60c	ccmp	x8, x9, #0x0, ne
000000000039a610	b.ls	0x39a63c
000000000039a614	add	x9, x9, #0x8
000000000039a618	ldur	x10, [x9, #-0x8]
000000000039a61c	ldr	x11, [x8]
000000000039a620	stur	x11, [x9, #-0x8]
000000000039a624	str	x10, [x8], #-0x8
000000000039a628	add	x10, x9, #0x8
000000000039a62c	cmp	x9, x8
000000000039a630	mov	x9, x10
000000000039a634	b.lo	0x39a618
000000000039a638	ldp	x9, x10, [sp, #0x10]
000000000039a63c	ldr	x0, [x19, #0x78]
000000000039a640	stp	x9, x10, [x19, #0x78]
000000000039a644	ldr	x8, [x19, #0x88]
000000000039a648	ldr	x9, [sp, #0x20]
000000000039a64c	str	x9, [x19, #0x88]
000000000039a650	str	x0, [sp, #0x10]
000000000039a654	str	x8, [sp, #0x20]
000000000039a658	cbz	x0, 0x39a664
000000000039a65c	str	x0, [sp, #0x18]
000000000039a660	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000039a664	ldr	x1, [sp, #0x30]
000000000039a668	add	x0, sp, #0x28
000000000039a66c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000039a670	ldp	x29, x30, [sp, #0xc0]
000000000039a674	ldp	x20, x19, [sp, #0xb0]
000000000039a678	ldp	x22, x21, [sp, #0xa0]
000000000039a67c	ldp	x24, x23, [sp, #0x90]
000000000039a680	ldp	x26, x25, [sp, #0x80]
000000000039a684	ldp	x28, x27, [sp, #0x70]
000000000039a688	ldp	d9, d8, [sp, #0x60]
000000000039a68c	add	sp, sp, #0xd0
; ... (truncated 20 instructions)
```

### `HotkeyHandler::ProcessAtomKeyStroke(CHotkey const*, char const&, CDAtom*)`

- **符号原名**：`__ZN13HotkeyHandler20ProcessAtomKeyStrokeEPK7CHotkeyRKcP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：264 行

```asm
0000000000399534	sub	sp, sp, #0x80
0000000000399538	stp	x24, x23, [sp, #0x40]
000000000039953c	stp	x22, x21, [sp, #0x50]
0000000000399540	stp	x20, x19, [sp, #0x60]
0000000000399544	stp	x29, x30, [sp, #0x70]
0000000000399548	add	x29, sp, #0x70
000000000039954c	mov	x19, x3
0000000000399550	mov	x21, x2
0000000000399554	mov	x20, x1
0000000000399558	ldr	x0, [x0, #0x10]
000000000039955c	bl	__ZN12DocumentBase8SaveUndoEv
0000000000399560	cbz	x20, 0x3995d4
0000000000399564	add	x22, x20, #0x18
0000000000399568	ldrsb	w8, [x20, #0x2f]
000000000039956c	tbnz	w8, #0x1f, 0x399584
0000000000399570	ldr	q0, [x22]
0000000000399574	str	q0, [sp, #0x20]
0000000000399578	ldr	x8, [x22, #0x10]
000000000039957c	str	x8, [sp, #0x30]
0000000000399580	b	0x399590
0000000000399584	ldp	x1, x2, [x20, #0x18]
0000000000399588	add	x0, sp, #0x20
000000000039958c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000399590	ldrsb	w8, [sp, #0x37]
0000000000399594	ldr	x9, [sp, #0x28]
0000000000399598	and	x10, x8, #0xff
000000000039959c	cmp	w8, #0x0
00000000003995a0	csel	x23, x9, x10, lt
00000000003995a4	tbnz	w8, #0x1f, 0x3995c8
00000000003995a8	cbz	x23, 0x3995d4
00000000003995ac	ldrsb	w8, [x20, #0x2f]
00000000003995b0	tbnz	w8, #0x1f, 0x3996bc
00000000003995b4	ldr	q0, [x22]
00000000003995b8	str	q0, [sp, #0x20]
00000000003995bc	ldr	x8, [x22, #0x10]
00000000003995c0	str	x8, [sp, #0x30]
00000000003995c4	b	0x3996c8
00000000003995c8	ldr	x0, [sp, #0x20]
00000000003995cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003995d0	cbnz	x23, 0x3995ac
00000000003995d4	stp	xzr, xzr, [sp, #0x20]
00000000003995d8	str	xzr, [sp, #0x30]
00000000003995dc	ldrsb	w1, [x21]
00000000003995e0	add	x0, sp, #0x20
00000000003995e4	bl	0x57553c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000003995e8	mov	x0, x19
00000000003995ec	bl	__ZNK6CDAtom9IsLabeledEv
00000000003995f0	tbnz	w0, #0x0, 0x399600
00000000003995f4	mov	x0, x19
00000000003995f8	mov	x1, #0x0
00000000003995fc	bl	__ZN6CDAtom9MakeLabelEPK6CDText
0000000000399600	mov	w0, #0x50
0000000000399604	bl	0x5759bc ; symbol stub for: __Znwm
0000000000399608	mov	x20, x0
000000000039960c	ldr	x1, [x19, #0xf8]
0000000000399610	bl	__ZN13UndoTitleTextC1EP6CDText
0000000000399614	ldr	x8, [x19]
0000000000399618	ldr	x8, [x8, #0x1c8]
000000000039961c	mov	x0, x19
0000000000399620	mov	x1, x20
0000000000399624	mov	w2, #0x0
0000000000399628	blr	x8
000000000039962c	ldr	x0, [x19, #0xf8]
0000000000399630	ldr	x8, [x0]
0000000000399634	ldr	x8, [x8, #0x480]
0000000000399638	add	x1, sp, #0x20
000000000039963c	mov	w2, #0x0
0000000000399640	blr	x8
0000000000399644	ldr	x0, [x19, #0xf8]
0000000000399648	ldr	x8, [x0]
000000000039964c	ldr	x8, [x8, #0x320]
0000000000399650	blr	x8
0000000000399654	ldr	x0, [x19, #0x70]
0000000000399658	bl	__ZNK4Page20GetEditingTextObjectEv
000000000039965c	cbz	x0, 0x399680
0000000000399660	ldr	x0, [x19, #0x70]
0000000000399664	bl	__ZNK4Page19GetActiveTextEditorEv
0000000000399668	ldr	x8, [x0]
000000000039966c	ldr	x8, [x8, #0x118]
0000000000399670	mov	w1, #0x4
0000000000399674	mov	w2, #0x0
0000000000399678	mov	w3, #0x0
000000000039967c	blr	x8
0000000000399680	ldr	x8, [x19, #0x70]
0000000000399684	ldr	x0, [x8, #0x8]
0000000000399688	mov	x1, x19
000000000039968c	bl	__ZN12DocumentBase15SetHotKeyObjectEP8CDObject
0000000000399690	ldrsb	w8, [sp, #0x37]
0000000000399694	tbz	w8, #0x1f, 0x3996a0
0000000000399698	ldr	x0, [sp, #0x20]
000000000039969c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003996a0	mov	w0, #0x1
00000000003996a4	ldp	x29, x30, [sp, #0x70]
00000000003996a8	ldp	x20, x19, [sp, #0x60]
00000000003996ac	ldp	x22, x21, [sp, #0x50]
00000000003996b0	ldp	x24, x23, [sp, #0x40]
00000000003996b4	add	sp, sp, #0x80
00000000003996b8	ret
00000000003996bc	ldp	x1, x2, [x20, #0x18]
00000000003996c0	add	x0, sp, #0x20
00000000003996c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003996c8	ldrsb	w8, [sp, #0x37]
00000000003996cc	ldr	x9, [sp, #0x28]
00000000003996d0	and	x10, x8, #0xff
00000000003996d4	cmp	w8, #0x0
00000000003996d8	csel	x21, x9, x10, lt
00000000003996dc	tbnz	w8, #0x1f, 0x399708
00000000003996e0	cbz	x21, 0x399714
00000000003996e4	stp	xzr, xzr, [sp, #0x20]
00000000003996e8	str	xzr, [sp, #0x30]
00000000003996ec	ldrsb	w8, [x20, #0x2f]
00000000003996f0	tbnz	w8, #0x1f, 0x39971c
00000000003996f4	ldr	q0, [x22]
00000000003996f8	str	q0, [sp]
00000000003996fc	ldr	x8, [x22, #0x10]
0000000000399700	str	x8, [sp, #0x10]
0000000000399704	b	0x399728
0000000000399708	ldr	x0, [sp, #0x20]
000000000039970c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000399710	cbnz	x21, 0x3996e4
0000000000399714	mov	w0, #0x0
0000000000399718	b	0x3996a4
000000000039971c	ldp	x1, x2, [x20, #0x18]
0000000000399720	mov	x0, sp
0000000000399724	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000399728	ldrsb	w8, [sp, #0x17]
000000000039972c	tbnz	w8, #0x1f, 0x399748
0000000000399730	cmp	w8, #0x1
0000000000399734	b.ne	0x399784
0000000000399738	ldrb	w8, [sp]
000000000039973c	cmp	w8, #0x3f
0000000000399740	b.eq	0x399764
0000000000399744	b	0x399784
0000000000399748	ldp	x0, x8, [sp]
000000000039974c	cmp	x8, #0x1
0000000000399750	b.ne	0x399780
0000000000399754	ldrb	w21, [x0]
0000000000399758	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000039975c	cmp	w21, #0x3f
0000000000399760	b.ne	0x399784
0000000000399764	mov	x8, sp
0000000000399768	bl	__ZN12_GLOBAL__N_120GetAtomLabelFromUserEv
000000000039976c	ldr	q0, [sp]
0000000000399770	str	q0, [sp, #0x20]
0000000000399774	ldr	x8, [sp, #0x10]
0000000000399778	str	x8, [sp, #0x30]
000000000039977c	b	0x399784
0000000000399780	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000399784	ldr	x8, [x20, #0x48]
0000000000399788	ldrsb	w9, [x8, #0x17]
000000000039978c	tbnz	w9, #0x1f, 0x3997a4
0000000000399790	ldr	q0, [x8]
0000000000399794	ldr	x8, [x8, #0x10]
0000000000399798	str	x8, [sp, #0x10]
000000000039979c	str	q0, [sp]
00000000003997a0	b	0x3997b0
00000000003997a4	ldp	x1, x2, [x8]
00000000003997a8	mov	x0, sp
00000000003997ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003997b0	ldrsb	w8, [sp, #0x17]
00000000003997b4	tbnz	w8, #0x1f, 0x3997e8
00000000003997b8	cmp	w8, #0x6
00000000003997bc	b.ne	0x3998c8
00000000003997c0	ldr	w8, [sp]
00000000003997c4	mov	w9, #0x5053
00000000003997c8	movk	w9, #0x4f52, lsl #16
00000000003997cc	eor	w8, w8, w9
00000000003997d0	ldrh	w9, [sp, #0x4]
00000000003997d4	mov	w10, #0x5455
00000000003997d8	eor	w9, w9, w10
00000000003997dc	orr	w8, w8, w9
00000000003997e0	cbnz	w8, 0x3998c8
00000000003997e4	b	0x39981c
00000000003997e8	ldp	x0, x8, [sp]
00000000003997ec	cmp	x8, #0x6
00000000003997f0	b.ne	0x3998c4
00000000003997f4	ldr	w8, [x0]
00000000003997f8	mov	w9, #0x5053
00000000003997fc	movk	w9, #0x4f52, lsl #16
0000000000399800	eor	w8, w8, w9
0000000000399804	ldrh	w9, [x0, #0x4]
0000000000399808	mov	w10, #0x5455
000000000039980c	eor	w9, w9, w10
0000000000399810	orr	w21, w8, w9
0000000000399814	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000399818	cbnz	w21, 0x3998c8
000000000039981c	ldrsb	w8, [x20, #0x2f]
0000000000399820	tbnz	w8, #0x1f, 0x399838
0000000000399824	ldr	q0, [x22]
0000000000399828	str	q0, [sp]
000000000039982c	ldr	x8, [x22, #0x10]
0000000000399830	str	x8, [sp, #0x10]
0000000000399834	b	0x399844
0000000000399838	ldp	x1, x2, [x20, #0x18]
000000000039983c	mov	x0, sp
0000000000399840	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000399844	ldrsb	w22, [sp, #0x17]
0000000000399848	tbnz	w22, #0x1f, 0x399864
000000000039984c	mov	x21, sp
0000000000399850	mov	x0, sp
0000000000399854	bl	0x575b6c ; symbol stub for: _atoi
0000000000399858	mov	x8, x0
000000000039985c	cbnz	w22, 0x39987c
0000000000399860	b	0x39989c
0000000000399864	ldr	x21, [sp]
0000000000399868	mov	x0, x21
000000000039986c	bl	0x575b6c ; symbol stub for: _atoi
0000000000399870	mov	x8, x0
0000000000399874	ldr	x9, [sp, #0x8]
0000000000399878	cbz	x9, 0x39989c
000000000039987c	ldrsb	w9, [x21]
0000000000399880	tbnz	w9, #0x1f, 0x39989c
0000000000399884	and	x9, x9, #0xff
0000000000399888	adrp	x10, 735 ; 0x678000
000000000039988c	ldr	x10, [x10, #0x8d8] ; literal pool symbol address: __DefaultRuneLocale
0000000000399890	add	x9, x10, x9, lsl #2
0000000000399894	ldr	w9, [x9, #0x3c]
0000000000399898	tbnz	w9, #0xa, 0x399908
000000000039989c	mov	w9, #0x0
00000000003998a0	cmp	w8, #0x0
00000000003998a4	cset	w8, eq
00000000003998a8	tst	w9, w8
00000000003998ac	mov	w8, #-0x1
00000000003998b0	cneg	w8, w8, eq
00000000003998b4	adrp	x9, 818 ; 0x6cb000
00000000003998b8	str	w8, [x9, #0xc10]
00000000003998bc	tbz	w22, #0x1f, 0x3998c8
00000000003998c0	ldr	x0, [sp]
00000000003998c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003998c8	add	x2, sp, #0x20
00000000003998cc	mov	x0, x19
00000000003998d0	mov	x1, x20
00000000003998d4	bl	__Z22Hotkey_ApplyAtomHotkeyP6CDAtomPK7CHotkeyRKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEE
00000000003998d8	and	w8, w0, #0xffff
00000000003998dc	adrp	x9, 883 ; 0x70c000
00000000003998e0	add	x9, x9, #0x768
00000000003998e4	ldrh	w9, [x9]
00000000003998e8	orr	w8, w8, w9
00000000003998ec	cbnz	w8, 0x399690
00000000003998f0	ldr	x0, [x19, #0xf8]
00000000003998f4	cbz	x0, 0x399690
00000000003998f8	ldr	x8, [x0]
00000000003998fc	ldr	x8, [x8, #0x1c0]
0000000000399900	blr	x8
0000000000399904	b	0x399690
0000000000399908	mov	w9, #0x1
000000000039990c	b	0x3998a0
0000000000399910	b	0x399938
0000000000399914	b	0x399938
0000000000399918	b	0x399938
; ... (truncated 14 instructions)
```

### `HotkeyHandler::ProduceReaction(DocumentBase::Direction)`

- **符号原名**：`__ZN13HotkeyHandler15ProduceReactionEN12DocumentBase9DirectionE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：214 行

```asm
0000000000399b14	stp	x28, x27, [sp, #-0x50]!
0000000000399b18	stp	x24, x23, [sp, #0x10]
0000000000399b1c	stp	x22, x21, [sp, #0x20]
0000000000399b20	stp	x20, x19, [sp, #0x30]
0000000000399b24	stp	x29, x30, [sp, #0x40]
0000000000399b28	add	x29, sp, #0x40
0000000000399b2c	sub	sp, sp, #0x2e0
0000000000399b30	mov	x23, x1
0000000000399b34	mov	x19, x0
0000000000399b38	ldr	x0, [x0, #0x10]
0000000000399b3c	bl	__ZNK12DocumentBase11LassoedOnlyEv
0000000000399b40	mov	x21, x0
0000000000399b44	bl	__ZNK11CdSelection22RefreshCachedFragmentsEv
0000000000399b48	ldr	x8, [x21, #0xa0]
0000000000399b4c	ldr	x8, [x8, #0x10]
0000000000399b50	cbz	x8, 0x399e28
0000000000399b54	ldr	x0, [x19, #0x10]
0000000000399b58	bl	__ZN12DocumentBase13EndRecordUndoEv
0000000000399b5c	ldr	x8, [x19]
0000000000399b60	ldr	x8, [x8, #0x10]
0000000000399b64	mov	x0, x19
0000000000399b68	mov	x1, #0x0
0000000000399b6c	blr	x8
0000000000399b70	ldr	x8, [x21]
0000000000399b74	ldr	x8, [x8, #0x98]
0000000000399b78	mov	x0, x21
0000000000399b7c	blr	x8
0000000000399b80	mov	x20, x0
0000000000399b84	adrp	x8, 503 ; 0x590000
0000000000399b88	add	x8, x8, #0xd94
0000000000399b8c	ldr	w1, [x8]
0000000000399b90	bl	__ZN4Page11MakeCDArrowEi
0000000000399b94	mov	x22, x0
0000000000399b98	adrp	x0, 661 ; 0x62e000
0000000000399b9c	add	x0, x0, #0x425 ; literal pool for: "lastStraightArrowSubtype"
0000000000399ba0	bl	__Z14GetPrefIntegerPKc
0000000000399ba4	mov	x1, x0
0000000000399ba8	mov	x0, x22
0000000000399bac	bl	__ZN7CDArrow12ApplySubtypeE9ArrowType
0000000000399bb0	sub	x8, x29, #0x60
0000000000399bb4	mov	x0, x21
0000000000399bb8	bl	__ZNK13CdLassoedOnly12GetLassoRectEv
0000000000399bbc	ldr	x24, [x20, #0x2b0]
0000000000399bc0	bl	__Z18GetRTISLassoMarginv
0000000000399bc4	scvtf	d0, w0
0000000000399bc8	ldr	d1, [x24, #0x8]
0000000000399bcc	fmul	d1, d1, d0
0000000000399bd0	fmov	d2, #2.00000000
0000000000399bd4	ldur	d3, [x29, #-0x60]
0000000000399bd8	fmadd	d1, d1, d2, d3
0000000000399bdc	stur	d1, [x29, #-0x60]
0000000000399be0	ldp	d0, d3, [x29, #-0x50]
0000000000399be4	fadd	d2, d1, d0
0000000000399be8	fmov	d4, #0.50000000
0000000000399bec	fmul	d2, d2, d4
0000000000399bf0	stur	xzr, [x29, #-0x68]
0000000000399bf4	mov	x8, #0x4059000000000000
0000000000399bf8	fmov	d4, x8
0000000000399bfc	fadd	d4, d3, d4
0000000000399c00	stp	d4, d2, [x29, #-0x78]
0000000000399c04	stur	xzr, [x29, #-0x80]
0000000000399c08	adrp	x8, 511 ; 0x598000
0000000000399c0c	ldr	d5, [x8, #0x430]
0000000000399c10	fadd	d6, d4, d5
0000000000399c14	stp	d6, d2, [x29, #-0x90]
0000000000399c18	cmp	w23, #0x3
0000000000399c1c	b.hi	0x399c7c
0000000000399c20	ldur	d4, [x29, #-0x58]
0000000000399c24	mov	w8, w23
0000000000399c28	adrp	x9, 510 ; 0x597000
0000000000399c2c	add	x9, x9, #0xd8c
0000000000399c30	adr	x10, #16
0000000000399c34	ldrb	w11, [x9, x8]
0000000000399c38	add	x10, x10, x11, lsl #2
0000000000399c3c	br	x10
0000000000399c40	stur	xzr, [x29, #-0x68]
0000000000399c44	mov	x8, #-0x3fa7000000000000
0000000000399c48	fmov	d0, x8
0000000000399c4c	fadd	d1, d4, d0
0000000000399c50	stur	d1, [x29, #-0x78]
0000000000399c54	stur	xzr, [x29, #-0x80]
0000000000399c58	adrp	x8, 511 ; 0x598000
0000000000399c5c	ldr	d5, [x8, #0x438]
0000000000399c60	fadd	d1, d1, d5
0000000000399c64	stur	d1, [x29, #-0x90]
0000000000399c68	stur	xzr, [x29, #-0x98]
0000000000399c6c	fadd	d0, d1, d0
0000000000399c70	fsub	d1, d3, d4
0000000000399c74	fmov	d3, #-0.50000000
0000000000399c78	b	0x399ca8
0000000000399c7c	stp	xzr, xzr, [x29, #-0xa8]
0000000000399c80	stur	xzr, [x29, #-0x98]
0000000000399c84	b	0x399d2c
0000000000399c88	stur	xzr, [x29, #-0x68]
0000000000399c8c	stp	d6, d2, [x29, #-0x90]
0000000000399c90	stur	xzr, [x29, #-0x98]
0000000000399c94	mov	x8, #0x4059000000000000
0000000000399c98	fmov	d0, x8
0000000000399c9c	fadd	d0, d6, d0
0000000000399ca0	fsub	d1, d3, d4
0000000000399ca4	fmov	d3, #0.50000000
0000000000399ca8	fmadd	d0, d1, d3, d0
0000000000399cac	stp	d0, d2, [x29, #-0xa8]
0000000000399cb0	b	0x399d2c
0000000000399cb4	fadd	d2, d3, d4
0000000000399cb8	fmov	d3, #0.50000000
0000000000399cbc	fmul	d2, d2, d3
0000000000399cc0	mov	x8, #-0x3fa7000000000000
0000000000399cc4	fmov	d4, x8
0000000000399cc8	fadd	d5, d1, d4
0000000000399ccc	stp	d2, d5, [x29, #-0x78]
0000000000399cd0	adrp	x8, 511 ; 0x598000
0000000000399cd4	ldr	d6, [x8, #0x438]
0000000000399cd8	fadd	d5, d5, d6
0000000000399cdc	stp	d2, d5, [x29, #-0x90]
0000000000399ce0	stur	xzr, [x29, #-0x98]
0000000000399ce4	fadd	d4, d5, d4
0000000000399ce8	fsub	d0, d0, d1
0000000000399cec	fmsub	d0, d0, d3, d4
0000000000399cf0	b	0x399d28
0000000000399cf4	fadd	d2, d3, d4
0000000000399cf8	fmov	d3, #0.50000000
0000000000399cfc	fmul	d2, d2, d3
0000000000399d00	mov	x8, #0x4059000000000000
0000000000399d04	fmov	d4, x8
0000000000399d08	fadd	d6, d0, d4
0000000000399d0c	stp	d2, d6, [x29, #-0x78]
0000000000399d10	fadd	d5, d6, d5
0000000000399d14	stp	d2, d5, [x29, #-0x90]
0000000000399d18	stur	xzr, [x29, #-0x98]
0000000000399d1c	fadd	d4, d5, d4
0000000000399d20	fsub	d0, d0, d1
0000000000399d24	fmadd	d0, d0, d3, d4
0000000000399d28	stp	d2, d0, [x29, #-0xa8]
0000000000399d2c	sub	x1, x29, #0x90
0000000000399d30	sub	x2, x29, #0x78
0000000000399d34	mov	x0, x22
0000000000399d38	bl	__ZN7CDArrow14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
0000000000399d3c	ldr	x8, [x22]
0000000000399d40	ldr	x8, [x8, #0x1c0]
0000000000399d44	mov	x0, x22
0000000000399d48	blr	x8
0000000000399d4c	sub	x1, x29, #0xa8
0000000000399d50	mov	x0, x20
0000000000399d54	mov	x2, #0x0
0000000000399d58	bl	__ZNK4Page10FindObjectERKN2cs15PointTemplate3DIdEEPK8CDObject
0000000000399d5c	cbnz	x0, 0x399d94
0000000000399d60	ldp	q0, q1, [x29, #-0x60]
0000000000399d64	fadd.2d	v0, v0, v1
0000000000399d68	fmov.2d	v1, #0.50000000
0000000000399d6c	fmul.2d	v0, v0, v1
0000000000399d70	ext.16b	v0, v0, v0, #0x8
0000000000399d74	str	q0, [sp]
0000000000399d78	str	xzr, [sp, #0x10]
0000000000399d7c	mov	x1, sp
0000000000399d80	sub	x2, x29, #0xa8
0000000000399d84	mov	x0, x21
0000000000399d88	mov	x3, x20
0000000000399d8c	mov	w4, #0x1
0000000000399d90	bl	__Z13CopyStructureRK11CdSelectionRKN2cs15PointTemplate3DIdEES6_P4Pageb
0000000000399d94	ldr	x8, [x19, #0x10]
0000000000399d98	add	x1, x8, #0x200
0000000000399d9c	sub	x0, x29, #0xc0
0000000000399da0	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000399da4	ldr	x0, [x19, #0x10]
0000000000399da8	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000399dac	mov	x21, x0
0000000000399db0	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
0000000000399db4	ldr	x2, [x21, #0x68]
0000000000399db8	mov	x0, sp
0000000000399dbc	mov	x1, x20
0000000000399dc0	mov	w3, #0x0
0000000000399dc4	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
0000000000399dc8	ldr	x0, [x19, #0x10]
0000000000399dcc	mov	x1, sp
0000000000399dd0	mov	w2, #0x1
0000000000399dd4	mov	w3, #0x0
0000000000399dd8	bl	__ZN12DocumentBase29MaybeRepositionOffpageObjectsERK11CdSelectionbb
0000000000399ddc	ldr	x0, [x19, #0x10]
0000000000399de0	bl	__ZN12DocumentBase13EndRecordUndoEv
0000000000399de4	ldr	x0, [x19, #0x10]
0000000000399de8	sub	x1, x29, #0xc0
0000000000399dec	mov	w2, #0x1
0000000000399df0	bl	__ZN12DocumentBase17LassoObjectsInSetERK11CDObjectSetI8CDObjectEb
0000000000399df4	adrp	x8, 742 ; 0x67f000
0000000000399df8	add	x8, x8, #0x120
0000000000399dfc	add	x8, x8, #0x10
0000000000399e00	str	x8, [sp]
0000000000399e04	mov	x8, sp
0000000000399e08	add	x0, x8, #0x238
0000000000399e0c	ldr	x1, [sp, #0x240]
0000000000399e10	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000399e14	mov	x0, sp
0000000000399e18	bl	__ZN11CdSelectionD2Ev
0000000000399e1c	ldur	x1, [x29, #-0xb8]
0000000000399e20	sub	x0, x29, #0xc0
0000000000399e24	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000399e28	add	sp, sp, #0x2e0
0000000000399e2c	ldp	x29, x30, [sp, #0x40]
0000000000399e30	ldp	x20, x19, [sp, #0x30]
0000000000399e34	ldp	x22, x21, [sp, #0x20]
0000000000399e38	ldp	x24, x23, [sp, #0x10]
0000000000399e3c	ldp	x28, x27, [sp], #0x50
0000000000399e40	ret
0000000000399e44	mov	x19, x0
0000000000399e48	mov	x0, sp
0000000000399e4c	bl	__ZN14CdSetSelectionD1Ev
0000000000399e50	b	0x399e58
0000000000399e54	mov	x19, x0
0000000000399e58	ldur	x1, [x29, #-0xb8]
0000000000399e5c	sub	x0, x29, #0xc0
0000000000399e60	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000399e64	mov	x0, x19
0000000000399e68	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HotkeyHandler::CopyHotKeyHistory(HotkeyHandler const&)`

- **符号原名**：`__ZN13HotkeyHandler17CopyHotKeyHistoryERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：172 行

```asm
0000000000399e6c	sub	sp, sp, #0xa0
0000000000399e70	stp	x28, x27, [sp, #0x40]
0000000000399e74	stp	x26, x25, [sp, #0x50]
0000000000399e78	stp	x24, x23, [sp, #0x60]
0000000000399e7c	stp	x22, x21, [sp, #0x70]
0000000000399e80	stp	x20, x19, [sp, #0x80]
0000000000399e84	stp	x29, x30, [sp, #0x90]
0000000000399e88	add	x29, sp, #0x90
0000000000399e8c	mov	x20, x1
0000000000399e90	mov	x19, x0
0000000000399e94	add	x8, sp, #0x20
0000000000399e98	add	x23, x8, #0x8
0000000000399e9c	stp	xzr, xzr, [sp, #0x28]
0000000000399ea0	str	x23, [sp, #0x20]
0000000000399ea4	ldr	x0, [x0, #0x10]
0000000000399ea8	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000399eac	mov	x21, x0
0000000000399eb0	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
0000000000399eb4	ldr	x24, [x21, #0x68]
0000000000399eb8	ldr	x26, [x24], #0x8
0000000000399ebc	cmp	x26, x24
0000000000399ec0	b.eq	0x399f54
0000000000399ec4	add	x25, sp, #0x1c
0000000000399ec8	adrp	x21, 737 ; 0x67a000
0000000000399ecc	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000399ed0	ldr	x22, [x26, #0x20]
0000000000399ed4	cbz	x22, 0x399f1c
0000000000399ed8	ldrb	w8, [x22, #0x38]
0000000000399edc	cbnz	w8, 0x399f1c
0000000000399ee0	ldr	x8, [x22]
0000000000399ee4	ldr	x8, [x8, #0x3b0]
0000000000399ee8	mov	x0, x22
0000000000399eec	blr	x8
0000000000399ef0	cbz	x0, 0x399f1c
0000000000399ef4	bl	__ZNK11CDObjectTag13GetInt32ValueEv
0000000000399ef8	str	w0, [sp, #0x1c]
0000000000399efc	str	x25, [sp]
0000000000399f00	add	x0, sp, #0x20
0000000000399f04	add	x1, sp, #0x1c
0000000000399f08	mov	x3, sp
0000000000399f0c	add	x4, sp, #0x38
0000000000399f10	mov	x2, x21
0000000000399f14	bl	__ZNSt3__16__treeINS_12__value_typeIiP8CDObjectEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000399f18	str	x22, [x0, #0x28]
0000000000399f1c	ldr	x9, [x26, #0x8]
0000000000399f20	cbz	x9, 0x399f34
0000000000399f24	mov	x8, x9
0000000000399f28	ldr	x9, [x9]
0000000000399f2c	cbnz	x9, 0x399f24
0000000000399f30	b	0x399f48
0000000000399f34	ldr	x8, [x26, #0x10]
0000000000399f38	ldr	x9, [x8]
0000000000399f3c	cmp	x9, x26
0000000000399f40	mov	x26, x8
0000000000399f44	b.ne	0x399f34
0000000000399f48	mov	x26, x8
0000000000399f4c	cmp	x8, x24
0000000000399f50	b.ne	0x399ed0
0000000000399f54	stp	xzr, xzr, [sp]
0000000000399f58	str	xzr, [sp, #0x10]
0000000000399f5c	ldp	x21, x22, [x20, #0x78]
0000000000399f60	cmp	x21, x22
0000000000399f64	b.eq	0x39a084
0000000000399f68	mov	x8, sp
0000000000399f6c	add	x20, x8, #0x10
0000000000399f70	mov	x24, #0x7ffffffffffffff8
0000000000399f74	mov	x25, #0x1fffffffffffffff
0000000000399f78	ldr	x12, [sp, #0x28]
0000000000399f7c	cbz	x12, 0x39a070
0000000000399f80	ldr	x8, [x21]
0000000000399f84	ldr	w8, [x8, #0x2c]
0000000000399f88	mov	x26, x23
0000000000399f8c	mov	x9, x12
0000000000399f90	mov	x10, x26
0000000000399f94	ldr	w11, [x12, #0x20]
0000000000399f98	add	x12, x12, #0x8
0000000000399f9c	cmp	w11, w8
0000000000399fa0	csel	x12, x12, x9, lt
0000000000399fa4	csel	x26, x26, x9, lt
0000000000399fa8	ldr	x12, [x12]
0000000000399fac	cbnz	x12, 0x399f8c
0000000000399fb0	cmp	x26, x23
0000000000399fb4	b.eq	0x39a070
0000000000399fb8	cmp	w11, w8
0000000000399fbc	csel	x9, x10, x9, lt
0000000000399fc0	ldr	w9, [x9, #0x20]
0000000000399fc4	cmp	w8, w9
0000000000399fc8	b.lt	0x39a070
0000000000399fcc	ldp	x8, x9, [sp, #0x8]
0000000000399fd0	cmp	x8, x9
0000000000399fd4	b.eq	0x399fe8
0000000000399fd8	ldr	x9, [x26, #0x28]
0000000000399fdc	str	x9, [x8], #0x8
0000000000399fe0	str	x8, [sp, #0x8]
0000000000399fe4	b	0x39a070
0000000000399fe8	ldr	x9, [sp]
0000000000399fec	sub	x8, x8, x9
0000000000399ff0	asr	x27, x8, #3
0000000000399ff4	add	x9, x27, #0x1
0000000000399ff8	lsr	x10, x9, #61
0000000000399ffc	cbnz	x10, 0x39a0d0
000000000039a000	asr	x10, x8, #2
000000000039a004	cmp	x10, x9
000000000039a008	csel	x9, x10, x9, hi
000000000039a00c	cmp	x8, x24
000000000039a010	csel	x1, x9, x25, lo
000000000039a014	cbz	x1, 0x39a024
000000000039a018	mov	x0, x20
000000000039a01c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000039a020	b	0x39a028
000000000039a024	mov	x0, #0x0
000000000039a028	add	x9, x0, x27, lsl #3
000000000039a02c	ldr	x8, [x26, #0x28]
000000000039a030	mov	x10, x9
000000000039a034	str	x8, [x10], #0x8
000000000039a038	ldp	x11, x8, [sp]
000000000039a03c	cmp	x8, x11
000000000039a040	b.eq	0x39a058
000000000039a044	ldr	x12, [x8, #-0x8]!
000000000039a048	str	x12, [x9, #-0x8]!
000000000039a04c	cmp	x8, x11
000000000039a050	b.ne	0x39a044
000000000039a054	ldr	x8, [sp]
000000000039a058	add	x11, x0, x1, lsl #3
000000000039a05c	stp	x9, x10, [sp]
000000000039a060	str	x11, [sp, #0x10]
000000000039a064	cbz	x8, 0x39a070
000000000039a068	mov	x0, x8
000000000039a06c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000039a070	add	x21, x21, #0x8
000000000039a074	cmp	x21, x22
000000000039a078	b.ne	0x399f78
000000000039a07c	ldp	x0, x1, [sp]
000000000039a080	b	0x39a08c
000000000039a084	mov	x1, #0x0
000000000039a088	mov	x0, #0x0
000000000039a08c	add	x2, x19, #0x78
000000000039a090	bl	__ZNSt3__121__unwrap_and_dispatchB8ue170006INS_10__overloadINS_11__copy_loopINS_17_ClassicAlgPolicyEEENS_14__copy_trivialEEENS_11__wrap_iterIPP8CDObjectEESB_NS_20back_insert_iteratorINS_6vectorIS9_NS_9allocatorIS9_EEEEEELi0EEENS_4pairIT0_T2_EESJ_T1_SK_
000000000039a094	ldr	x0, [sp]
000000000039a098	cbz	x0, 0x39a0a4
000000000039a09c	str	x0, [sp, #0x8]
000000000039a0a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000039a0a4	ldr	x1, [sp, #0x28]
000000000039a0a8	add	x0, sp, #0x20
000000000039a0ac	bl	__ZNSt3__16__treeINS_12__value_typeIiP8CDObjectEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000039a0b0	ldp	x29, x30, [sp, #0x90]
000000000039a0b4	ldp	x20, x19, [sp, #0x80]
000000000039a0b8	ldp	x22, x21, [sp, #0x70]
000000000039a0bc	ldp	x24, x23, [sp, #0x60]
000000000039a0c0	ldp	x26, x25, [sp, #0x50]
000000000039a0c4	ldp	x28, x27, [sp, #0x40]
000000000039a0c8	add	sp, sp, #0xa0
000000000039a0cc	ret
000000000039a0d0	mov	x0, sp
000000000039a0d4	bl	__ZNKSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000039a0d8	brk	#0x1
000000000039a0dc	b	0x39a0e4
000000000039a0e0	b	0x39a0e4
000000000039a0e4	mov	x19, x0
000000000039a0e8	ldr	x0, [sp]
000000000039a0ec	cbz	x0, 0x39a108
000000000039a0f0	str	x0, [sp, #0x8]
000000000039a0f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000039a0f8	b	0x39a108
000000000039a0fc	b	0x39a104
000000000039a100	b	0x39a104
000000000039a104	mov	x19, x0
000000000039a108	ldr	x1, [sp, #0x28]
000000000039a10c	add	x0, sp, #0x20
000000000039a110	bl	__ZNSt3__16__treeINS_12__value_typeIiP8CDObjectEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000039a114	mov	x0, x19
000000000039a118	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HotkeyHandler::Rotate3D(char)`

- **符号原名**：`__ZN13HotkeyHandler8Rotate3DEc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：148 行

```asm
000000000039baa8	sub	sp, sp, #0x110
000000000039baac	stp	d11, d10, [sp, #0xa0]
000000000039bab0	stp	d9, d8, [sp, #0xb0]
000000000039bab4	stp	x28, x27, [sp, #0xc0]
000000000039bab8	stp	x24, x23, [sp, #0xd0]
000000000039babc	stp	x22, x21, [sp, #0xe0]
000000000039bac0	stp	x20, x19, [sp, #0xf0]
000000000039bac4	stp	x29, x30, [sp, #0x100]
000000000039bac8	add	x29, sp, #0x100
000000000039bacc	sxtw	x8, w1
000000000039bad0	sub	x21, x8, #0x1c
000000000039bad4	cmp	w21, #0x3
000000000039bad8	b.hi	0x39bccc
000000000039badc	mov	x19, x0
000000000039bae0	adrp	x8, 509 ; 0x598000
000000000039bae4	add	x8, x8, #0x388
000000000039bae8	ldr	d8, [x8, x21, lsl #3]
000000000039baec	adrp	x8, 509 ; 0x598000
000000000039baf0	add	x8, x8, #0x3a8
000000000039baf4	ldr	d9, [x8, w21, sxtw #3]
000000000039baf8	ldr	x0, [x0, #0x10]
000000000039bafc	bl	__ZNK12DocumentBase11LassoedOnlyEv
000000000039bb00	bl	__ZNK11CdSelection36GetAllSelectableObjectsLogicalBoundsEv
000000000039bb04	ldp	q0, q1, [x0]
000000000039bb08	fadd.2d	v0, v0, v1
000000000039bb0c	fmov.2d	v1, #0.50000000
000000000039bb10	fmul.2d	v0, v0, v1
000000000039bb14	str	q0, [sp]
000000000039bb18	ldr	x0, [x19, #0x10]
000000000039bb1c	bl	__ZNK12DocumentBase11LassoedOnlyEv
000000000039bb20	mov	x20, x0
000000000039bb24	bl	__ZNK11CdSelection27RefreshCachedOrderedObjectsEv
000000000039bb28	ldr	x23, [x20, #0x60]
000000000039bb2c	ldr	x8, [x23]
000000000039bb30	ldr	x0, [x8, #0x20]
000000000039bb34	ldr	x8, [x0]
000000000039bb38	ldr	x9, [x8, #0x1f8]
000000000039bb3c	add	x22, sp, #0x18
000000000039bb40	add	x8, sp, #0x18
000000000039bb44	blr	x9
000000000039bb48	ldr	d10, [sp, #0x28]
000000000039bb4c	ldr	x24, [x23], #0x8
000000000039bb50	fmov	d11, d10
000000000039bb54	cmp	x24, x23
000000000039bb58	b.eq	0x39bbd8
000000000039bb5c	ldr	x20, [x24, #0x20]
000000000039bb60	ldr	x8, [x20]
000000000039bb64	ldr	x9, [x8, #0x1f8]
000000000039bb68	add	x8, sp, #0x18
000000000039bb6c	mov	x0, x20
000000000039bb70	blr	x9
000000000039bb74	ldr	d0, [sp, #0x28]
000000000039bb78	fcmp	d0, d10
000000000039bb7c	fcsel	d10, d0, d10, mi
000000000039bb80	ldr	x8, [x20]
000000000039bb84	ldr	x9, [x8, #0x1f8]
000000000039bb88	add	x8, sp, #0x18
000000000039bb8c	mov	x0, x20
000000000039bb90	blr	x9
000000000039bb94	ldr	d0, [sp, #0x28]
000000000039bb98	fcmp	d11, d0
000000000039bb9c	fcsel	d11, d0, d11, mi
000000000039bba0	ldr	x9, [x24, #0x8]
000000000039bba4	cbz	x9, 0x39bbb8
000000000039bba8	mov	x8, x9
000000000039bbac	ldr	x9, [x9]
000000000039bbb0	cbnz	x9, 0x39bba8
000000000039bbb4	b	0x39bbcc
000000000039bbb8	ldr	x8, [x24, #0x10]
000000000039bbbc	ldr	x9, [x8]
000000000039bbc0	cmp	x9, x24
000000000039bbc4	mov	x24, x8
000000000039bbc8	b.ne	0x39bbb8
000000000039bbcc	mov	x24, x8
000000000039bbd0	cmp	x8, x23
000000000039bbd4	b.ne	0x39bb5c
000000000039bbd8	mov	x8, #0x0
000000000039bbdc	ldr	q0, [sp]
000000000039bbe0	ext.16b	v2, v0, v0, #0x8
000000000039bbe4	fadd	d0, d11, d10
000000000039bbe8	adrp	x9, 737 ; 0x67c000
000000000039bbec	add	x9, x9, #0x728
000000000039bbf0	add	x9, x9, #0x10
000000000039bbf4	str	x9, [sp, #0x18]
000000000039bbf8	mov	x9, #0x3ff0000000000000
000000000039bbfc	add	x10, sp, #0x18
000000000039bc00	cmp	x8, #0x2
000000000039bc04	b.hi	0x39bc2c
000000000039bc08	mov	w11, #0x28
000000000039bc0c	mov	w12, #0x2
000000000039bc10	str	xzr, [x10, x11]
000000000039bc14	str	xzr, [x10, x12, lsl #3]
000000000039bc18	add	x12, x12, #0x1
000000000039bc1c	add	x13, x8, x12
000000000039bc20	add	x11, x11, #0x20
000000000039bc24	cmp	x13, #0x5
000000000039bc28	b.ne	0x39bc10
000000000039bc2c	add	x11, x22, x8, lsl #5
000000000039bc30	add	x11, x11, x8, lsl #3
000000000039bc34	add	x12, x8, #0x1
000000000039bc38	str	x9, [x11, #0x8]
000000000039bc3c	add	x10, x10, #0x28
000000000039bc40	mov	x8, x12
000000000039bc44	cmp	x12, #0x4
000000000039bc48	b.ne	0x39bc00
000000000039bc4c	fmov	d1, #0.50000000
000000000039bc50	fmul	d10, d0, d1
000000000039bc54	ldur	q0, [sp, #0x80]
000000000039bc58	fsub.2d	v0, v0, v2
000000000039bc5c	stur	q0, [sp, #0x80]
000000000039bc60	ldr	d0, [sp, #0x90]
000000000039bc64	fsub	d0, d0, d10
000000000039bc68	str	d0, [sp, #0x90]
000000000039bc6c	add	x0, sp, #0x18
000000000039bc70	fmov	d0, d9
000000000039bc74	str	q2, [sp]
000000000039bc78	bl	__ZN2cs16MatrixTemplate3DIdE9RotateByXEd
000000000039bc7c	add	x0, sp, #0x18
000000000039bc80	fmov	d0, d8
000000000039bc84	bl	__ZN2cs16MatrixTemplate3DIdE9RotateByYEd
000000000039bc88	ldur	q0, [sp, #0x80]
000000000039bc8c	ldr	q1, [sp]
000000000039bc90	fadd.2d	v0, v1, v0
000000000039bc94	stur	q0, [sp, #0x80]
000000000039bc98	ldr	d0, [sp, #0x90]
000000000039bc9c	fadd	d0, d10, d0
000000000039bca0	str	d0, [sp, #0x90]
000000000039bca4	ldr	x0, [x19, #0x10]
000000000039bca8	ldr	x8, [x0]
000000000039bcac	ldr	x8, [x8, #0xa8]
000000000039bcb0	mov	w1, #0xdb
000000000039bcb4	blr	x8
000000000039bcb8	ldr	x0, [x19, #0x10]
000000000039bcbc	bl	__ZNK12DocumentBase11LassoedOnlyEv
000000000039bcc0	add	x1, sp, #0x18
000000000039bcc4	mov	w2, #0x1
000000000039bcc8	bl	__Z13MoveStructureRK11CdSelectionRKN2cs16MatrixTemplate3DIdEEb
000000000039bccc	cmp	w21, #0x4
000000000039bcd0	cset	w0, lo
000000000039bcd4	ldp	x29, x30, [sp, #0x100]
000000000039bcd8	ldp	x20, x19, [sp, #0xf0]
000000000039bcdc	ldp	x22, x21, [sp, #0xe0]
000000000039bce0	ldp	x24, x23, [sp, #0xd0]
000000000039bce4	ldp	x28, x27, [sp, #0xc0]
000000000039bce8	ldp	d9, d8, [sp, #0xb0]
000000000039bcec	ldp	d11, d10, [sp, #0xa0]
000000000039bcf0	add	sp, sp, #0x110
000000000039bcf4	ret
```

### `HotkeyHandler::RestoreLastHotKeyObjectForSelectionFromHistory(CdSelection const&)`

- **符号原名**：`__ZN13HotkeyHandler46RestoreLastHotKeyObjectForSelectionFromHistoryERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：102 行

```asm
000000000039b8b8	sub	sp, sp, #0x60
000000000039b8bc	stp	x24, x23, [sp, #0x20]
000000000039b8c0	stp	x22, x21, [sp, #0x30]
000000000039b8c4	stp	x20, x19, [sp, #0x40]
000000000039b8c8	stp	x29, x30, [sp, #0x50]
000000000039b8cc	add	x29, sp, #0x50
000000000039b8d0	mov	x20, x1
000000000039b8d4	mov	x19, x0
000000000039b8d8	ldp	x21, x8, [x0, #0x78]
000000000039b8dc	cmp	x21, x8
000000000039b8e0	b.eq	0x39b960
000000000039b8e4	ldr	x9, [x21]
000000000039b8e8	cbz	x9, 0x39b8fc
000000000039b8ec	ldrb	w9, [x9, #0x38]
000000000039b8f0	cbnz	w9, 0x39b8fc
000000000039b8f4	add	x21, x21, #0x8
000000000039b8f8	b	0x39b8dc
000000000039b8fc	cmp	x21, x8
000000000039b900	b.eq	0x39b934
000000000039b904	add	x9, x21, #0x8
000000000039b908	cmp	x9, x8
000000000039b90c	b.eq	0x39b934
000000000039b910	ldr	x10, [x9]
000000000039b914	cbz	x10, 0x39b924
000000000039b918	ldrb	w11, [x10, #0x38]
000000000039b91c	cbnz	w11, 0x39b924
000000000039b920	str	x10, [x21], #0x8
000000000039b924	add	x9, x9, #0x8
000000000039b928	cmp	x9, x8
000000000039b92c	b.ne	0x39b910
000000000039b930	ldr	x8, [x19, #0x80]
000000000039b934	cmp	x21, x8
000000000039b938	b.eq	0x39b960
000000000039b93c	sub	x9, x8, x21
000000000039b940	add	x1, x21, x9
000000000039b944	subs	x22, x8, x1
000000000039b948	b.eq	0x39b958
000000000039b94c	mov	x0, x21
000000000039b950	mov	x2, x22
000000000039b954	bl	0x575e9c ; symbol stub for: _memmove
000000000039b958	add	x8, x21, x22
000000000039b95c	str	x8, [x19, #0x80]
000000000039b960	ldr	x8, [x20]
000000000039b964	ldr	x8, [x8, #0x10]
000000000039b968	mov	x0, x20
000000000039b96c	blr	x8
000000000039b970	mov	x1, x0
000000000039b974	mov	x22, sp
000000000039b978	mov	x0, sp
000000000039b97c	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000039b980	ldp	x21, x20, [x19, #0x78]
000000000039b984	cmp	x20, x21
000000000039b988	b.eq	0x39ba10
000000000039b98c	add	x22, x22, #0x8
000000000039b990	mov	x23, x20
000000000039b994	ldr	x8, [x23, #-0x8]!
000000000039b998	str	x8, [sp, #0x18]
000000000039b99c	cbz	x8, 0x39b9b4
000000000039b9a0	mov	x0, sp
000000000039b9a4	add	x1, sp, #0x18
000000000039b9a8	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000039b9ac	cmp	x22, x0
000000000039b9b0	b.ne	0x39b9c4
000000000039b9b4	mov	x20, x23
000000000039b9b8	cmp	x23, x21
000000000039b9bc	b.ne	0x39b994
000000000039b9c0	mov	x20, x21
000000000039b9c4	ldr	x8, [x19, #0x78]
000000000039b9c8	cmp	x20, x8
000000000039b9cc	b.eq	0x39ba10
000000000039b9d0	mov	x22, x20
000000000039b9d4	ldr	x21, [x22, #-0x8]!
000000000039b9d8	ldr	x8, [x19, #0x80]
000000000039b9dc	subs	x23, x8, x20
000000000039b9e0	b.eq	0x39b9f4
000000000039b9e4	mov	x0, x22
000000000039b9e8	mov	x1, x20
000000000039b9ec	mov	x2, x23
000000000039b9f0	bl	0x575e9c ; symbol stub for: _memmove
000000000039b9f4	add	x8, x22, x23
000000000039b9f8	str	x8, [x19, #0x80]
000000000039b9fc	ldr	x8, [x19]
000000000039ba00	ldr	x8, [x8, #0x10]
000000000039ba04	mov	x0, x19
000000000039ba08	mov	x1, x21
000000000039ba0c	blr	x8
000000000039ba10	ldr	x1, [sp, #0x8]
000000000039ba14	mov	x0, sp
000000000039ba18	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000039ba1c	ldp	x29, x30, [sp, #0x50]
000000000039ba20	ldp	x20, x19, [sp, #0x40]
000000000039ba24	ldp	x22, x21, [sp, #0x30]
000000000039ba28	ldp	x24, x23, [sp, #0x20]
000000000039ba2c	add	sp, sp, #0x60
000000000039ba30	ret
000000000039ba34	b	0x39ba38
000000000039ba38	mov	x19, x0
000000000039ba3c	ldr	x1, [sp, #0x8]
000000000039ba40	mov	x0, sp
000000000039ba44	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000039ba48	mov	x0, x19
000000000039ba4c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HotkeyHandler::SetHotKeyObject(CDObject*)`

- **符号原名**：`__ZN13HotkeyHandler15SetHotKeyObjectEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：102 行

```asm
000000000039f0c0	sub	sp, sp, #0x60
000000000039f0c4	stp	x24, x23, [sp, #0x20]
000000000039f0c8	stp	x22, x21, [sp, #0x30]
000000000039f0cc	stp	x20, x19, [sp, #0x40]
000000000039f0d0	stp	x29, x30, [sp, #0x50]
000000000039f0d4	add	x29, sp, #0x50
000000000039f0d8	mov	x20, x1
000000000039f0dc	mov	x19, x0
000000000039f0e0	ldr	x22, [x0, #0x18]
000000000039f0e4	mov	w0, #0x24
000000000039f0e8	bl	__Z18IsFeatureAvailable7Feature
000000000039f0ec	cbz	w0, 0x39f108
000000000039f0f0	bl	__Z14GetCurrentToolv
000000000039f0f4	cmp	w0, #0xd
000000000039f0f8	b.ne	0x39f108
000000000039f0fc	cbz	x22, 0x39f108
000000000039f100	ldrb	w8, [x22, #0x38]
000000000039f104	cbz	w8, 0x39f238
000000000039f108	ldrb	w8, [x19, #0x90]
000000000039f10c	cmp	w8, #0x0
000000000039f110	mov	w8, #0x1
000000000039f114	cinc	w8, w8, ne
000000000039f118	str	w8, [x19, #0x8]
000000000039f11c	cmp	x22, x20
000000000039f120	b.eq	0x39f230
000000000039f124	add	x21, x19, #0x38
000000000039f128	mov	x0, x21
000000000039f12c	bl	__ZN14HighlightState20InvalidateHighlightsEv
000000000039f130	str	x20, [x19, #0x18]
000000000039f134	mov	x0, x21
000000000039f138	bl	__ZN14HighlightState20InvalidateHighlightsEv
000000000039f13c	cbz	x22, 0x39f1f8
000000000039f140	mov	x21, x19
000000000039f144	ldp	x9, x8, [x21, #0x78]!
000000000039f148	cmp	x9, x8
000000000039f14c	b.eq	0x39f15c
000000000039f150	ldur	x10, [x8, #-0x8]
000000000039f154	cmp	x22, x10
000000000039f158	b.eq	0x39f1f8
000000000039f15c	mov	x0, x19
000000000039f160	ldr	x10, [x0, #0x88]!
000000000039f164	cmp	x8, x10
000000000039f168	b.eq	0x39f178
000000000039f16c	str	x22, [x8], #0x8
000000000039f170	str	x8, [x19, #0x80]
000000000039f174	b	0x39f1f8
000000000039f178	sub	x8, x8, x9
000000000039f17c	asr	x23, x8, #3
000000000039f180	add	x9, x23, #0x1
000000000039f184	lsr	x10, x9, #61
000000000039f188	cbnz	x10, 0x39f250
000000000039f18c	asr	x10, x8, #2
000000000039f190	cmp	x10, x9
000000000039f194	csel	x9, x10, x9, hi
000000000039f198	mov	x10, #0x7ffffffffffffff8
000000000039f19c	mov	x11, #0x1fffffffffffffff
000000000039f1a0	cmp	x8, x10
000000000039f1a4	csel	x1, x9, x11, lo
000000000039f1a8	cbz	x1, 0x39f1b4
000000000039f1ac	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000039f1b0	b	0x39f1b8
000000000039f1b4	mov	x0, #0x0
000000000039f1b8	add	x9, x0, x23, lsl #3
000000000039f1bc	add	x8, x0, x1, lsl #3
000000000039f1c0	mov	x10, x9
000000000039f1c4	str	x22, [x10], #0x8
000000000039f1c8	ldp	x11, x0, [x19, #0x78]
000000000039f1cc	cmp	x0, x11
000000000039f1d0	b.eq	0x39f1e8
000000000039f1d4	ldr	x12, [x0, #-0x8]!
000000000039f1d8	str	x12, [x9, #-0x8]!
000000000039f1dc	cmp	x0, x11
000000000039f1e0	b.ne	0x39f1d4
000000000039f1e4	ldr	x0, [x21]
000000000039f1e8	stp	x9, x10, [x19, #0x78]
000000000039f1ec	str	x8, [x19, #0x88]
000000000039f1f0	cbz	x0, 0x39f1f8
000000000039f1f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000039f1f8	cbz	x20, 0x39f214
000000000039f1fc	ldr	x8, [x20]
000000000039f200	ldr	x9, [x8, #0x1f8]
000000000039f204	add	x8, sp, #0x8
000000000039f208	mov	x0, x20
000000000039f20c	blr	x9
000000000039f210	b	0x39f21c
000000000039f214	stp	xzr, xzr, [sp, #0x8]
000000000039f218	str	xzr, [sp, #0x18]
000000000039f21c	ldr	x8, [x19]
000000000039f220	ldr	x8, [x8, #0x20]
000000000039f224	add	x1, sp, #0x8
000000000039f228	mov	x0, x19
000000000039f22c	blr	x8
000000000039f230	add	x0, x19, #0x38
000000000039f234	bl	__ZN14HighlightState30EnqueueHotKeyHighlightClearingEv
000000000039f238	ldp	x29, x30, [sp, #0x50]
000000000039f23c	ldp	x20, x19, [sp, #0x40]
000000000039f240	ldp	x22, x21, [sp, #0x30]
000000000039f244	ldp	x24, x23, [sp, #0x20]
000000000039f248	add	sp, sp, #0x60
000000000039f24c	ret
000000000039f250	mov	x0, x21
000000000039f254	bl	__ZNKSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `HotkeyHandler::RelocateHotspot(CDGroupLikeThing const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN13HotkeyHandler15RelocateHotspotERK16CDGroupLikeThingRKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：99 行

```asm
000000000039a11c	sub	sp, sp, #0xa0
000000000039a120	stp	x26, x25, [sp, #0x50]
000000000039a124	stp	x24, x23, [sp, #0x60]
000000000039a128	stp	x22, x21, [sp, #0x70]
000000000039a12c	stp	x20, x19, [sp, #0x80]
000000000039a130	stp	x29, x30, [sp, #0x90]
000000000039a134	add	x29, sp, #0x90
000000000039a138	mov	x20, x2
000000000039a13c	mov	x21, x1
000000000039a140	mov	x19, x0
000000000039a144	ldr	x8, [x1]
000000000039a148	ldr	x8, [x8, #0xb0]
000000000039a14c	mov	x0, x1
000000000039a150	blr	x8
000000000039a154	add	x22, sp, #0x8
000000000039a158	add	x8, sp, #0x8
000000000039a15c	mov	x0, x21
000000000039a160	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
000000000039a164	ldr	x8, [sp, #0x18]
000000000039a168	cbz	x8, 0x39a228
000000000039a16c	add	x8, sp, #0x28
000000000039a170	add	x8, x8, #0x8
000000000039a174	stp	xzr, xzr, [sp, #0x30]
000000000039a178	str	x8, [sp, #0x28]
000000000039a17c	ldr	x24, [sp, #0x8]
000000000039a180	add	x22, x22, #0x8
000000000039a184	cmp	x24, x22
000000000039a188	b.eq	0x39a230
000000000039a18c	add	x23, sp, #0x20
000000000039a190	adrp	x21, 736 ; 0x67a000
000000000039a194	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000039a198	ldr	x25, [x24, #0x20]
000000000039a19c	ldp	d0, d1, [x25, #0x1e0]
000000000039a1a0	ldp	d2, d3, [x20]
000000000039a1a4	fsub	d0, d0, d2
000000000039a1a8	fsub	d1, d1, d3
000000000039a1ac	ldr	d2, [x25, #0x1f0]
000000000039a1b0	ldr	d3, [x20, #0x10]
000000000039a1b4	fsub	d2, d2, d3
000000000039a1b8	fmul	d1, d1, d1
000000000039a1bc	fmadd	d0, d0, d0, d1
000000000039a1c0	fmadd	d0, d2, d2, d0
000000000039a1c4	str	d0, [sp, #0x20]
000000000039a1c8	str	x23, [sp, #0x48]
000000000039a1cc	add	x0, sp, #0x28
000000000039a1d0	add	x1, sp, #0x20
000000000039a1d4	add	x3, sp, #0x48
000000000039a1d8	add	x4, sp, #0x40
000000000039a1dc	mov	x2, x21
000000000039a1e0	bl	__ZNSt3__16__treeINS_12__value_typeIdP6CDAtomEENS_19__map_value_compareIdS4_NS_4lessIdEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIdJRKNS_21piecewise_construct_tENS_5tupleIJRKdEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000039a1e4	str	x25, [x0, #0x28]
000000000039a1e8	ldr	x9, [x24, #0x8]
000000000039a1ec	cbz	x9, 0x39a200
000000000039a1f0	mov	x8, x9
000000000039a1f4	ldr	x9, [x9]
000000000039a1f8	cbnz	x9, 0x39a1f0
000000000039a1fc	b	0x39a214
000000000039a200	ldr	x8, [x24, #0x10]
000000000039a204	ldr	x9, [x8]
000000000039a208	cmp	x9, x24
000000000039a20c	mov	x24, x8
000000000039a210	b.ne	0x39a200
000000000039a214	mov	x24, x8
000000000039a218	cmp	x8, x22
000000000039a21c	b.ne	0x39a198
000000000039a220	ldp	x8, x1, [sp, #0x28]
000000000039a224	b	0x39a234
000000000039a228	mov	x20, #0x0
000000000039a22c	b	0x39a240
000000000039a230	mov	x1, #0x0
000000000039a234	ldr	x20, [x8, #0x28]
000000000039a238	add	x0, sp, #0x28
000000000039a23c	bl	__ZNSt3__16__treeINS_12__value_typeIdP6CDAtomEENS_19__map_value_compareIdS4_NS_4lessIdEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000039a240	ldr	x8, [x19]
000000000039a244	ldr	x8, [x8, #0x10]
000000000039a248	mov	x0, x19
000000000039a24c	mov	x1, x20
000000000039a250	blr	x8
000000000039a254	ldr	x1, [sp, #0x10]
000000000039a258	add	x0, sp, #0x8
000000000039a25c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000039a260	ldp	x29, x30, [sp, #0x90]
000000000039a264	ldp	x20, x19, [sp, #0x80]
000000000039a268	ldp	x22, x21, [sp, #0x70]
000000000039a26c	ldp	x24, x23, [sp, #0x60]
000000000039a270	ldp	x26, x25, [sp, #0x50]
000000000039a274	add	sp, sp, #0xa0
000000000039a278	ret
000000000039a27c	mov	x19, x0
000000000039a280	b	0x39a294
000000000039a284	mov	x19, x0
000000000039a288	ldr	x1, [sp, #0x30]
000000000039a28c	add	x0, sp, #0x28
000000000039a290	bl	__ZNSt3__16__treeINS_12__value_typeIdP6CDAtomEENS_19__map_value_compareIdS4_NS_4lessIdEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000039a294	ldr	x1, [sp, #0x10]
000000000039a298	add	x0, sp, #0x8
000000000039a29c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000039a2a0	mov	x0, x19
000000000039a2a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HotkeyHandler::ProcessArrowKey(char, bool, bool, bool)`

- **符号原名**：`__ZN13HotkeyHandler15ProcessArrowKeyEcbbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
000000000039bcf8	sub	sp, sp, #0x40
000000000039bcfc	stp	x22, x21, [sp, #0x10]
000000000039bd00	stp	x20, x19, [sp, #0x20]
000000000039bd04	stp	x29, x30, [sp, #0x30]
000000000039bd08	add	x29, sp, #0x30
000000000039bd0c	tbnz	w2, #0x0, 0x39bde4
000000000039bd10	mov	x22, x4
000000000039bd14	mov	x19, x3
000000000039bd18	mov	x20, x1
000000000039bd1c	mov	x21, x0
000000000039bd20	ldr	x0, [x0, #0x10]
000000000039bd24	bl	__ZNK12DocumentBase11LassoedOnlyEv
000000000039bd28	bl	__ZNK13CdLassoedOnly18GetNumItemsLassoedEv
000000000039bd2c	cmp	w0, #0x1
000000000039bd30	b.lt	0x39bde4
000000000039bd34	ldr	x0, [x21, #0x10]
000000000039bd38	ldr	x8, [x0]
000000000039bd3c	ldr	x8, [x8, #0xd8]
000000000039bd40	blr	x8
000000000039bd44	cbz	w0, 0x39bde8
000000000039bd48	cbz	w19, 0x39bd6c
000000000039bd4c	cbz	w22, 0x39bd6c
000000000039bd50	mov	x0, x21
000000000039bd54	mov	x1, x20
000000000039bd58	ldp	x29, x30, [sp, #0x30]
000000000039bd5c	ldp	x20, x19, [sp, #0x20]
000000000039bd60	ldp	x22, x21, [sp, #0x10]
000000000039bd64	add	sp, sp, #0x40
000000000039bd68	b	__ZN13HotkeyHandler8Rotate3DEc
000000000039bd6c	cbz	w22, 0x39bd8c
000000000039bd70	mov	x0, x21
000000000039bd74	mov	x1, x20
000000000039bd78	ldp	x29, x30, [sp, #0x30]
000000000039bd7c	ldp	x20, x19, [sp, #0x20]
000000000039bd80	ldp	x22, x21, [sp, #0x10]
000000000039bd84	add	sp, sp, #0x40
000000000039bd88	b	__ZN13HotkeyHandler8Rotate2DEc
000000000039bd8c	and	w8, w20, #0xfffffffc
000000000039bd90	cmp	w8, #0x1c
000000000039bd94	b.ne	0x39bde4
000000000039bd98	mov	x8, sp
000000000039bd9c	bl	__ZN17FactoryInstancedTI23NudgeLassoedObjectsToolE6CreateEv
000000000039bda0	ldr	x22, [sp]
000000000039bda4	ldr	x0, [x21, #0x10]
000000000039bda8	bl	__ZNK12DocumentBase11LassoedOnlyEv
000000000039bdac	bl	__ZNK13CdLassoedOnly14GetPageOfLassoEv
000000000039bdb0	mov	x1, x0
000000000039bdb4	mov	x0, x22
000000000039bdb8	bl	__ZN23NudgeLassoedObjectsTool7SetPageER4Page
000000000039bdbc	ldr	x0, [sp]
000000000039bdc0	ldr	x8, [x0]
000000000039bdc4	ldr	x8, [x8, #0x10]
000000000039bdc8	and	w1, w20, #0xff
000000000039bdcc	mov	x2, x19
000000000039bdd0	blr	x8
000000000039bdd4	mov	x0, sp
000000000039bdd8	bl	__ZNSt3__110shared_ptrI23NudgeLassoedObjectsToolED2B8ue170006Ev
000000000039bddc	mov	w0, #0x1
000000000039bde0	b	0x39bde8
000000000039bde4	mov	w0, #0x0
000000000039bde8	ldp	x29, x30, [sp, #0x30]
000000000039bdec	ldp	x20, x19, [sp, #0x20]
000000000039bdf0	ldp	x22, x21, [sp, #0x10]
000000000039bdf4	add	sp, sp, #0x40
000000000039bdf8	ret
000000000039bdfc	mov	x19, x0
000000000039be00	mov	x0, sp
000000000039be04	bl	__ZNSt3__110shared_ptrI23NudgeLassoedObjectsToolED2B8ue170006Ev
000000000039be08	mov	x0, x19
000000000039be0c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HotkeyHandler::Rotate2D(char)`

- **符号原名**：`__ZN13HotkeyHandler8Rotate2DEc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000039ba50	stp	d9, d8, [sp, #-0x30]!
000000000039ba54	stp	x20, x19, [sp, #0x10]
000000000039ba58	stp	x29, x30, [sp, #0x20]
000000000039ba5c	add	x29, sp, #0x20
000000000039ba60	sxtw	x8, w1
000000000039ba64	sub	x19, x8, #0x1c
000000000039ba68	cmp	w19, #0x3
000000000039ba6c	b.hi	0x39ba90
000000000039ba70	adrp	x8, 509 ; 0x598000
000000000039ba74	add	x8, x8, #0x368
000000000039ba78	ldr	d8, [x8, x19, lsl #3]
000000000039ba7c	ldr	x0, [x0, #0x10]
000000000039ba80	bl	__ZN12DocumentBase11GetMainPageEv
000000000039ba84	add	x0, x0, #0x2b8
000000000039ba88	fmov	d0, d8
000000000039ba8c	bl	__ZNK11CdSelection6RotateEd
000000000039ba90	cmp	w19, #0x4
000000000039ba94	cset	w0, lo
000000000039ba98	ldp	x29, x30, [sp, #0x20]
000000000039ba9c	ldp	x20, x19, [sp, #0x10]
000000000039baa0	ldp	d9, d8, [sp], #0x30
000000000039baa4	ret
```

### `HotkeyHandler::HotkeyHandler(DocumentMac&)`

- **符号原名**：`__ZN13HotkeyHandlerC2ER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000039ef88	stp	x20, x19, [sp, #-0x20]!
000000000039ef8c	stp	x29, x30, [sp, #0x10]
000000000039ef90	add	x29, sp, #0x10
000000000039ef94	mov	x19, x0
000000000039ef98	adrp	x8, 770 ; 0x6a0000
000000000039ef9c	add	x8, x8, #0xf10
000000000039efa0	str	x8, [x0]
000000000039efa4	str	wzr, [x0, #0x8]
000000000039efa8	str	x1, [x0, #0x10]
000000000039efac	add	x0, x0, #0x38
000000000039efb0	movi.2d	v0, #0000000000000000
000000000039efb4	stur	q0, [x19, #0x18]
000000000039efb8	stur	q0, [x19, #0x28]
000000000039efbc	bl	__ZN14HighlightStateC1ER12DocumentBase
000000000039efc0	stp	xzr, xzr, [x19, #0x78]
000000000039efc4	strb	wzr, [x19, #0x90]
000000000039efc8	str	xzr, [x19, #0x88]
000000000039efcc	mov	x0, x19
000000000039efd0	ldp	x29, x30, [sp, #0x10]
000000000039efd4	ldp	x20, x19, [sp], #0x20
000000000039efd8	ret
```

### `HotkeyHandler::~HotkeyHandler()`

- **符号原名**：`__ZN13HotkeyHandlerD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000039efdc	stp	x20, x19, [sp, #-0x20]!
000000000039efe0	stp	x29, x30, [sp, #0x10]
000000000039efe4	add	x29, sp, #0x10
000000000039efe8	mov	x19, x0
000000000039efec	adrp	x8, 770 ; 0x6a0000
000000000039eff0	add	x8, x8, #0xf10
000000000039eff4	str	x8, [x0]
000000000039eff8	ldr	x0, [x0, #0x78]
000000000039effc	cbz	x0, 0x39f008
000000000039f000	str	x0, [x19, #0x80]
000000000039f004	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000039f008	add	x0, x19, #0x50
000000000039f00c	bl	__ZN11DelayedTaskD1Ev
000000000039f010	mov	x0, x19
000000000039f014	ldp	x29, x30, [sp, #0x10]
000000000039f018	ldp	x20, x19, [sp], #0x20
000000000039f01c	ret
```

### `HotkeyHandler::Clear()`

- **符号原名**：`__ZN13HotkeyHandler5ClearEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000039f068	stp	x20, x19, [sp, #-0x20]!
000000000039f06c	stp	x29, x30, [sp, #0x10]
000000000039f070	add	x29, sp, #0x10
000000000039f074	mov	x19, x0
000000000039f078	add	x0, x0, #0x38
000000000039f07c	mov	x1, #0x0
000000000039f080	bl	__ZN14HighlightState20SetHighlightedObjectEP8CDObject
000000000039f084	ldr	x8, [x19]
000000000039f088	ldr	x8, [x8, #0x10]
000000000039f08c	mov	x0, x19
000000000039f090	mov	x1, #0x0
000000000039f094	blr	x8
000000000039f098	ldr	x8, [x19, #0x78]
000000000039f09c	str	x8, [x19, #0x80]
000000000039f0a0	ldp	x29, x30, [sp, #0x10]
000000000039f0a4	ldp	x20, x19, [sp], #0x20
000000000039f0a8	ret
```

### `HotkeyHandler::SelectTool(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)::HotKeyTool::~HotKeyTool()`

- **符号原名**：`__ZZN13HotkeyHandler10SelectToolERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEN10HotKeyToolD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000039f028	stp	x20, x19, [sp, #-0x20]!
000000000039f02c	stp	x29, x30, [sp, #0x10]
000000000039f030	add	x29, sp, #0x10
000000000039f034	mov	x19, x0
000000000039f038	ldrsb	w8, [x0, #0x37]
000000000039f03c	tbz	w8, #0x1f, 0x39f048
000000000039f040	ldr	x0, [x19, #0x20]
000000000039f044	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000039f048	ldrsb	w8, [x19, #0x17]
000000000039f04c	tbz	w8, #0x1f, 0x39f058
000000000039f050	ldr	x0, [x19]
000000000039f054	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000039f058	mov	x0, x19
000000000039f05c	ldp	x29, x30, [sp, #0x10]
000000000039f060	ldp	x20, x19, [sp], #0x20
000000000039f064	ret
```

### `HotkeyHandler::InvertChainAngle()`

- **符号原名**：`__ZN13HotkeyHandler16InvertChainAngleEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
000000000039f258	adrp	x8, 812 ; 0x6cb000
000000000039f25c	ldr	w9, [x8, #0xc10]
000000000039f260	cmp	w9, #0x1
000000000039f264	mov	w9, #-0x1
000000000039f268	cneg	w9, w9, ne
000000000039f26c	str	w9, [x8, #0xc10]
000000000039f270	ret
```

### `HotkeyHandler::GetHotKeyLastPoint() const`

- **符号原名**：`__ZNK13HotkeyHandler18GetHotKeyLastPointEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003461b4	ldr	q0, [x0, #0x20]
00000000003461b8	str	q0, [x8]
00000000003461bc	ldr	d0, [x0, #0x30]
00000000003461c0	str	d0, [x8, #0x10]
00000000003461c4	ret
```

### `HotkeyHandler::SetHotKeyLastPoint(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN13HotkeyHandler18SetHotKeyLastPointERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000039f0ac	ldr	q0, [x1]
000000000039f0b0	str	q0, [x0, #0x20]
000000000039f0b4	ldr	d0, [x1, #0x10]
000000000039f0b8	str	d0, [x0, #0x30]
000000000039f0bc	ret
```

