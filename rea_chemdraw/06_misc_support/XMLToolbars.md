# 类反汇编规范：`XMLToolbars`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：119

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `XMLToolbars::ToolbarModel::SCreate(boost::shared_ptr<LiteXMLParser> const&, boost::shared_ptr<LiteXMLNode> const&)` | 34 | Complex |
| `XMLToolbars::XMLToolbarBanner::SCreate(boost::shared_ptr<LiteXMLNode> const&)` | 37 | Complex |
| `XMLToolbars::XMLToolbarSeparator::SCreate(boost::shared_ptr<LiteXMLNode> const&)` | 31 | Medium |
| `XMLToolbars::ToolbarModel::IsCloneable() const` | 2 | Trivial/Inline |
| `XMLToolbars::ToolbarModel::GetDefaultOrientation() const` | 2 | Trivial/Inline |
| `XMLToolbars::ToolbarModel::GetCellGeometries() const` | 4 | Trivial/Inline |
| `XMLToolbars::ToolbarModel::SetItems(std::__1::vector<boost::shared_ptr<XMLToolbars::XMLToolbarItem>, std::__1::allocator<boost::shared_ptr<XMLToolbars::XMLToolbarItem>>> const&)` | 9 | Medium |
| `XMLToolbars::XMLToolbarBanner::~XMLToolbarBanner()` | 1 | Trivial/Inline |
| `XMLToolbars::XMLToolbarBanner::~XMLToolbarBanner()` | 5 | Medium |
| `XMLToolbars::XMLToolbarItem::Accept(GUIVisitor*, int)` | 2 | Trivial/Inline |
| `XMLToolbars::XMLToolbarItem::GetCommandTag() const` | 11 | Medium |
| `XMLToolbars::ToolbarModel::SHandleItemRollover(XMLToolbars::MouseHighlightable*)` | 1 | Trivial/Inline |
| `XMLToolbars::XMLToolbarButton::SCreate()` | 17 | Medium |
| `XMLToolbars::XMLToolbarButton::SCreate(boost::shared_ptr<LiteXMLNode> const&)` | 208 | Complex |
| `XMLToolbars::ToolbarModel::SContainsAValidToolbar(boost::shared_ptr<MacFileReference> const&)` | 282 | Complex |
| `XMLToolbars::ToolbarModel::SCreateAToolbar(boost::shared_ptr<LiteXMLParser> const&, boost::shared_ptr<LiteXMLNode> const&)` | 166 | Complex |
| `XMLToolbars::ToolbarModel::SCreateAToolbar(boost::shared_ptr<MacFileReference> const&)` | 125 | Complex |
| `XMLToolbars::ToolbarModel::SThemeHasAValidToolbar(boost::shared_ptr<MacFileReference> const&)` | 51 | Complex |
| `XMLToolbars::ToolbarModel::SCreateToolbars(boost::shared_ptr<MacFileReference> const&)` | 43 | Complex |
| `XMLToolbars::ToolbarModel::SSetupToolDefinitions(std::__1::vector<XMLToolbars::ToolDefinition, std::__1::allocator<XMLToolbars::ToolDefinition>> const&)` | 79 | Complex |
| `XMLToolbars::ToolbarModel::SAddToolDefinitions(XMLToolbars::ToolDefinition const*)` | 103 | Complex |
| `XMLToolbars::ToolbarModel::SLinkDynamicSources()` | 175 | Complex |
| `XMLToolbars::XMLToolbarItem::GetAppropriateGraphic() const` | 58 | Complex |
| `XMLToolbars::ToolbarModel::Clone() const` | 4 | Trivial/Inline |
| `XMLToolbars::ToolbarModel::ToolbarModel()` | 24 | Medium |
| `XMLToolbars::ToolbarModel::~ToolbarModel()` | 60 | Complex |
| `XMLToolbars::ToolbarModel::~ToolbarModel()` | 1 | Trivial/Inline |
| `XMLToolbars::ToolbarModel::~ToolbarModel()` | 1 | Trivial/Inline |
| `XMLToolbars::ToolbarModel::SetOriginalXML(boost::shared_ptr<LiteXMLParser> const&, boost::shared_ptr<LiteXMLNode> const&)` | 12 | Medium |
| `XMLToolbars::ToolbarModel::Complete(boost::shared_ptr<LiteXMLNode> const&)` | 92 | Complex |
| `XMLToolbars::ToolbarModel::GetColumnWidthPixels(ToolbarLayout::Orientation) const` | 13 | Medium |
| `XMLToolbars::ToolbarModel::GetRowHeightPixels(ToolbarLayout::Orientation) const` | 13 | Medium |
| `XMLToolbars::ToolbarModel::Accept(GUIVisitor*, int)` | 37 | Complex |
| `XMLToolbars::ToolbarModel::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 504 | Complex |
| `XMLToolbars::ToolbarModel::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)` | 271 | Complex |
| `XMLToolbars::ToolbarModel::FindSelectedToolCommandID() const` | 35 | Complex |
| `XMLToolbars::ToolbarModel::SGetLastRolloverItem()` | 20 | Medium |
| `XMLToolbars::ToolbarModel::HandleRollover(XMLToolbars::MouseHighlightable*)` | 28 | Medium |
| `XMLToolbars::ToolbarModel::SSetItemBeingRolledOver(XMLToolbars::MouseHighlightable*)` | 41 | Complex |
| `XMLToolbars::ToolbarModel::GetItemLocation(std::__1::vector<std::__1::vector<XMLToolbars::ToolbarCellGeometry, std::__1::allocator<XMLToolbars::ToolbarCellGeometry>>, std::__1::allocator<std::__1::vector<XMLToolbars::ToolbarCellGeometry, std::__1::allocator<XMLToolbars::ToolbarCellGeometry>>>> const&, boost::shared_ptr<XMLToolbars::XMLToolbarItem> const&) const` | 136 | Complex |
| `XMLToolbars::XMLToolbarItem::GetRowsHigh(ToolbarLayout::Orientation) const` | 6 | Medium |
| `XMLToolbars::XMLToolbarItem::GetColumnsWide(ToolbarLayout::Orientation) const` | 6 | Medium |
| `XMLToolbars::XMLToolbarSeparator::GetOrientation(ToolbarLayout::Orientation) const` | 6 | Medium |
| `XMLToolbars::ToolbarModel::CalculateRect(ToolbarLayout::Orientation) const` | 48 | Complex |
| `XMLToolbars::ToolbarModel::FillCellGeometries(ToolbarLayout::Orientation, std::__1::vector<std::__1::vector<XMLToolbars::ToolbarCellGeometry, std::__1::allocator<XMLToolbars::ToolbarCellGeometry>>, std::__1::allocator<std::__1::vector<XMLToolbars::ToolbarCellGeometry, std::__1::allocator<XMLToolbars::ToolbarCellGeometry>>>>&) const` | 240 | Complex |
| `XMLToolbars::ToolbarModel::GetCellGeometries(ToolbarLayout::Orientation) const` | 38 | Complex |
| `XMLToolbars::ToolbarModel::SetColumnCount(unsigned int)` | 11 | Medium |
| `XMLToolbars::ToolbarModel::GetItemByCommandTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 105 | Complex |
| `XMLToolbars::ToolbarModel::IsHandlerAssignedForCommandTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 96 | Complex |
| `XMLToolbars::ToolbarModel::SetDockPosition(ToolbarLayout::EdgeType)` | 13 | Medium |
| `XMLToolbars::XMLToolbarItem::XMLToolbarItem()` | 36 | Complex |
| `XMLToolbars::XMLToolbarItem::XMLToolbarItem()` | 1 | Trivial/Inline |
| `XMLToolbars::XMLToolbarItem::~XMLToolbarItem()` | 35 | Complex |
| `XMLToolbars::XMLToolbarItem::~XMLToolbarItem()` | 1 | Trivial/Inline |
| `XMLToolbars::XMLToolbarItem::~XMLToolbarItem()` | 5 | Medium |
| `XMLToolbars::MouseHighlightable::MouseHighlightable()` | 5 | Medium |
| `XMLToolbars::MouseHighlightable::~MouseHighlightable()` | 20 | Medium |
| `XMLToolbars::MouseHighlightable::~MouseHighlightable()` | 1 | Trivial/Inline |
| `XMLToolbars::MouseHighlightable::~MouseHighlightable()` | 1 | Trivial/Inline |
| `XMLToolbars::MouseHighlightable::HandleRolloverExit()` | 2 | Trivial/Inline |
| `XMLToolbars::MouseHighlightable::HandleRolloverEnter()` | 3 | Trivial/Inline |
| `XMLToolbars::MouseHighlightable::CheckRollover(ToolbarLayout::LayoutPoint const&)` | 32 | Medium |
| `XMLToolbars::XMLToolbarItem::SetParentToolbarID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `XMLToolbars::XMLToolbarItem::FireCommands(__CFString const*, int) const` | 19 | Medium |
| `XMLToolbars::XMLToolbarItem::GetAppropriateTooltip(bool) const` | 71 | Complex |
| `XMLToolbars::XMLToolbarItem::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 202 | Complex |
| `XMLToolbars::XMLToolbarItem::SetCommandID(unsigned int)` | 2 | Trivial/Inline |
| `XMLToolbars::XMLToolbarItem::SetCommandString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `XMLToolbars::XMLToolbarItem::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)` | 252 | Complex |
| `XMLToolbars::XMLToolbarItem::Complete(boost::shared_ptr<LiteXMLNode> const&)` | 42 | Complex |
| `XMLToolbars::XMLToolbarButton::XMLToolbarButton()` | 19 | Medium |
| `XMLToolbars::XMLToolbarButton::XMLToolbarButton()` | 19 | Medium |
| `XMLToolbars::XMLToolbarButton::~XMLToolbarButton()` | 28 | Medium |
| `XMLToolbars::XMLToolbarButton::~XMLToolbarButton()` | 1 | Trivial/Inline |
| `XMLToolbars::XMLToolbarButton::~XMLToolbarButton()` | 5 | Medium |
| `XMLToolbars::XMLToolbarButton::Complete(boost::shared_ptr<LiteXMLNode> const&)` | 105 | Complex |
| `XMLToolbars::XMLToolbarItem::HandleToggleChange()` | 54 | Complex |
| `XMLToolbars::XMLToolbarItem::SetColumn(unsigned int)` | 2 | Trivial/Inline |
| `XMLToolbars::XMLToolbarItem::SetCommandTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `XMLToolbars::XMLToolbarItem::AddGraphicID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 7 | Medium |
| `XMLToolbars::XMLToolbarItem::SetShortTooltipText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 31 | Medium |
| `XMLToolbars::XMLToolbarItem::SetLongTooltipText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 33 | Complex |
| `XMLToolbars::XMLToolbarItem::GetCommandID() const` | 37 | Complex |
| `XMLToolbars::XMLToolbarButton::Accept(GUIVisitor*, int)` | 91 | Complex |
| `XMLToolbars::XMLToolbarButton::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 378 | Complex |
| `XMLToolbars::XMLToolbarButton::GetDisplayColor(CDColor&) const` | 33 | Complex |
| `XMLToolbars::XMLToolbarButton::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)` | 221 | Complex |
| `XMLToolbars::XMLToolbarButton::GetAppropriateTitle() const` | 7 | Medium |
| `XMLToolbars::XMLToolbarButton::GetAppropriateMenu() const` | 44 | Complex |
| `XMLToolbars::XMLToolbarSeparator::XMLToolbarSeparator()` | 12 | Medium |
| `XMLToolbars::XMLToolbarSeparator::XMLToolbarSeparator()` | 12 | Medium |
| `XMLToolbars::XMLToolbarSeparator::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 86 | Complex |
| `XMLToolbars::XMLButtonWrapper::XMLButtonWrapper(boost::shared_ptr<XMLToolbars::XMLToolbarItem> const&)` | 21 | Medium |
| `XMLToolbars::XMLButtonWrapper::XMLButtonWrapper()` | 13 | Medium |
| `XMLToolbars::XMLButtonWrapper::~XMLButtonWrapper()` | 17 | Medium |
| `XMLToolbars::XMLButtonWrapper::~XMLButtonWrapper()` | 1 | Trivial/Inline |
| `XMLToolbars::XMLButtonWrapper::~XMLButtonWrapper()` | 1 | Trivial/Inline |
| `XMLToolbars::XMLButtonWrapper::GetCommandID() const` | 6 | Medium |
| `XMLToolbars::XMLButtonWrapper::FireCommands(__CFString const*, int) const` | 23 | Medium |
| `XMLToolbars::XMLButtonWrapper::FireNthCommand(__CFString const*, int)` | 178 | Complex |
| `XMLToolbars::XMLButtonWrapper::GetAppropriateMenu() const` | 37 | Complex |
| `XMLToolbars::XMLButtonWrapper::GetTitleSource() const` | 14 | Medium |
| `XMLToolbars::XMLButtonWrapper::SetTrackingClick(bool)` | 2 | Trivial/Inline |
| `XMLToolbars::XMLButtonWrapper::SetTrackingPopup(bool)` | 2 | Trivial/Inline |
| `XMLToolbars::XMLButtonWrapper::GetTitleMode() const` | 14 | Medium |
| `XMLToolbars::XMLButtonWrapper::GetAppropriateTooltip(bool) const` | 30 | Medium |
| `XMLToolbars::XMLButtonWrapper::GetShortTooltipTextSource() const` | 6 | Medium |
| `XMLToolbars::XMLButtonWrapper::ConnectToSources()` | 26 | Medium |
| `XMLToolbars::XMLButtonWrapper::GetSubToolbarID() const` | 28 | Medium |
| `XMLToolbars::XMLButtonWrapper::IsEnabled() const` | 56 | Complex |
| `XMLToolbars::XMLButtonWrapper::GetAppropriateGraphic() const` | 30 | Medium |
| `XMLToolbars::XMLButtonWrapper::GetAppropriateTitle() const` | 52 | Complex |
| `XMLToolbars::XMLButtonWrapper::GetButtonStyle(ToolbarLayout::Orientation) const` | 21 | Medium |
| `XMLToolbars::XMLToolbarSeparator::~XMLToolbarSeparator()` | 1 | Trivial/Inline |
| `XMLToolbars::XMLToolbarSeparator::~XMLToolbarSeparator()` | 5 | Medium |
| `XMLToolbars::MouseHighlightable::GetScreenRect() const` | 2 | Trivial/Inline |
| `XMLToolbars::XMLButtonWrapper::HandlePopupStart(ToolbarLayout::LayoutPoint const&)` | 1 | Trivial/Inline |
| `XMLToolbars::XMLButtonWrapper::HandlePopupFinish(ToolbarLayout::LayoutPoint const&)` | 1 | Trivial/Inline |
| `XMLToolbars::XMLButtonWrapper::HandlePopupMove(ToolbarLayout::LayoutPoint const&)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `XMLToolbars::ToolbarModel::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11XMLToolbars12ToolbarModel11SetPropertyERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：504 行

```asm
0000000000469bd0	sub	sp, sp, #0x70
0000000000469bd4	stp	x22, x21, [sp, #0x40]
0000000000469bd8	stp	x20, x19, [sp, #0x50]
0000000000469bdc	stp	x29, x30, [sp, #0x60]
0000000000469be0	add	x29, sp, #0x60
0000000000469be4	mov	x20, x2
0000000000469be8	mov	x21, x1
0000000000469bec	mov	x19, x0
0000000000469bf0	bl	__ZN14XMLBasedObject11SetPropertyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000469bf4	tbz	w0, #0x0, 0x469c14
0000000000469bf8	mov	w20, #0x1
0000000000469bfc	mov	x0, x20
0000000000469c00	ldp	x29, x30, [sp, #0x60]
0000000000469c04	ldp	x20, x19, [sp, #0x50]
0000000000469c08	ldp	x22, x21, [sp, #0x40]
0000000000469c0c	add	sp, sp, #0x70
0000000000469c10	ret
0000000000469c14	ldrsb	w8, [x21, #0x17]
0000000000469c18	tbnz	w8, #0x1f, 0x469c60
0000000000469c1c	and	w8, w8, #0xff
0000000000469c20	sub	w9, w8, #0x4
0000000000469c24	cmp	w9, #0x9
0000000000469c28	b.hi	0x469e74
0000000000469c2c	adrp	x10, 306 ; 0x59b000
0000000000469c30	add	x10, x10, #0x913
0000000000469c34	adr	x11, #20
0000000000469c38	ldrb	w12, [x10, x9]
0000000000469c3c	add	x11, x11, x12, lsl #2
0000000000469c40	mov	x9, x21
0000000000469c44	br	x11
0000000000469c48	ldr	w8, [x21]
0000000000469c4c	mov	w9, #0x6f72
0000000000469c50	movk	w9, #0x7377, lsl #16
0000000000469c54	cmp	w8, w9
0000000000469c58	b.eq	0x469d64
0000000000469c5c	b	0x469e74
0000000000469c60	ldr	x8, [x21, #0x8]
0000000000469c64	cmp	x8, #0x4
0000000000469c68	b.eq	0x469cb8
0000000000469c6c	cmp	x8, #0xd
0000000000469c70	b.ne	0x469cd4
0000000000469c74	ldr	x9, [x21]
0000000000469c78	ldr	x10, [x9]
0000000000469c7c	mov	x11, #0x7270
0000000000469c80	movk	x11, #0x6665, lsl #16
0000000000469c84	movk	x11, #0x7265, lsl #32
0000000000469c88	movk	x11, #0x6e65, lsl #48
0000000000469c8c	eor	x10, x10, x11
0000000000469c90	ldur	x9, [x9, #0x5]
0000000000469c94	mov	x11, #0x6572
0000000000469c98	movk	x11, #0x636e, lsl #16
0000000000469c9c	movk	x11, #0x4b65, lsl #32
0000000000469ca0	movk	x11, #0x7965, lsl #48
0000000000469ca4	eor	x9, x9, x11
0000000000469ca8	orr	x9, x10, x9
0000000000469cac	cbz	x9, 0x469ef0
0000000000469cb0	cmp	x8, #0x4
0000000000469cb4	b.ne	0x469cd4
0000000000469cb8	ldr	x8, [x21]
0000000000469cbc	ldr	w8, [x8]
0000000000469cc0	mov	w9, #0x6f72
0000000000469cc4	movk	w9, #0x7377, lsl #16
0000000000469cc8	cmp	w8, w9
0000000000469ccc	b.eq	0x469d64
0000000000469cd0	ldr	x8, [x21, #0x8]
0000000000469cd4	cmp	x8, #0x7
0000000000469cd8	b.ne	0x469d0c
0000000000469cdc	ldr	x8, [x21]
0000000000469ce0	ldr	w9, [x8]
0000000000469ce4	mov	w10, #0x6f63
0000000000469ce8	movk	w10, #0x756c, lsl #16
0000000000469cec	eor	w9, w9, w10
0000000000469cf0	ldur	w8, [x8, #0x3]
0000000000469cf4	mov	w10, #0x6d75
0000000000469cf8	movk	w10, #0x736e, lsl #16
0000000000469cfc	eor	w8, w8, w10
0000000000469d00	orr	w8, w9, w8
0000000000469d04	cbz	w8, 0x469da0
0000000000469d08	ldr	x8, [x21, #0x8]
0000000000469d0c	cmp	x8, #0xb
0000000000469d10	b.ne	0x469d54
0000000000469d14	ldr	x8, [x21]
0000000000469d18	ldr	x9, [x8]
0000000000469d1c	mov	x10, #0x6f63
0000000000469d20	movk	x10, #0x756c, lsl #16
0000000000469d24	movk	x10, #0x6e6d, lsl #32
0000000000469d28	movk	x10, #0x6957, lsl #48
0000000000469d2c	eor	x9, x9, x10
0000000000469d30	ldur	x8, [x8, #0x3]
0000000000469d34	mov	x10, #0x6d75
0000000000469d38	movk	x10, #0x576e, lsl #16
0000000000469d3c	movk	x10, #0x6469, lsl #32
0000000000469d40	movk	x10, #0x6874, lsl #48
0000000000469d44	eor	x8, x8, x10
0000000000469d48	orr	x8, x9, x8
0000000000469d4c	cbz	x8, 0x469f0c
0000000000469d50	ldr	x8, [x21, #0x8]
0000000000469d54	cmp	x8, #0x9
0000000000469d58	b.ne	0x469e74
0000000000469d5c	ldr	x9, [x21]
0000000000469d60	b	0x469df8
0000000000469d64	mov	x0, x20
0000000000469d68	bl	__ZN14XMLBasedObject10ValueToIntERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000469d6c	tbnz	w0, #0x1f, 0x469bf8
0000000000469d70	str	w0, [x19, #0x10c]
0000000000469d74	b	0x469bf8
0000000000469d78	ldr	w8, [x21]
0000000000469d7c	mov	w9, #0x6f63
0000000000469d80	movk	w9, #0x756c, lsl #16
0000000000469d84	eor	w8, w8, w9
0000000000469d88	ldur	w9, [x21, #0x3]
0000000000469d8c	mov	w10, #0x6d75
0000000000469d90	movk	w10, #0x736e, lsl #16
0000000000469d94	eor	w9, w9, w10
0000000000469d98	orr	w8, w8, w9
0000000000469d9c	cbnz	w8, 0x469e74
0000000000469da0	mov	x0, x20
0000000000469da4	bl	__ZN14XMLBasedObject10ValueToIntERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000469da8	tbnz	w0, #0x1f, 0x469bf8
0000000000469dac	str	w0, [x19, #0x108]
0000000000469db0	b	0x469bf8
0000000000469db4	ldr	x9, [x21]
0000000000469db8	mov	x10, #0x6f63
0000000000469dbc	movk	x10, #0x756c, lsl #16
0000000000469dc0	movk	x10, #0x6e6d, lsl #32
0000000000469dc4	movk	x10, #0x6957, lsl #48
0000000000469dc8	eor	x9, x9, x10
0000000000469dcc	ldur	x10, [x21, #0x3]
0000000000469dd0	mov	x11, #0x6d75
0000000000469dd4	movk	x11, #0x576e, lsl #16
0000000000469dd8	movk	x11, #0x6469, lsl #32
0000000000469ddc	movk	x11, #0x6874, lsl #48
0000000000469de0	eor	x10, x10, x11
0000000000469de4	orr	x9, x9, x10
0000000000469de8	cbz	x9, 0x469f0c
0000000000469dec	mov	x9, x21
0000000000469df0	cmp	w8, #0x9
0000000000469df4	b.ne	0x469e74
0000000000469df8	ldr	x8, [x9]
0000000000469dfc	mov	x10, #0x6f72
0000000000469e00	movk	x10, #0x4877, lsl #16
0000000000469e04	movk	x10, #0x6965, lsl #32
0000000000469e08	movk	x10, #0x6867, lsl #48
0000000000469e0c	eor	x8, x8, x10
0000000000469e10	ldrb	w9, [x9, #0x8]
0000000000469e14	mov	w10, #0x74
0000000000469e18	eor	x9, x9, x10
0000000000469e1c	orr	x8, x8, x9
0000000000469e20	cbnz	x8, 0x469e74
0000000000469e24	mov	x0, x20
0000000000469e28	bl	__ZN14XMLBasedObject10ValueToIntERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000469e2c	cmp	w0, #0xa
0000000000469e30	b.lt	0x469f50
0000000000469e34	str	w0, [x19, #0x114]
0000000000469e38	b	0x469bf8
0000000000469e3c	ldr	x8, [x21]
0000000000469e40	mov	x9, #0x7270
0000000000469e44	movk	x9, #0x6665, lsl #16
0000000000469e48	movk	x9, #0x7265, lsl #32
0000000000469e4c	movk	x9, #0x6e65, lsl #48
0000000000469e50	eor	x8, x8, x9
0000000000469e54	ldur	x9, [x21, #0x5]
0000000000469e58	mov	x10, #0x6572
0000000000469e5c	movk	x10, #0x636e, lsl #16
0000000000469e60	movk	x10, #0x4b65, lsl #32
0000000000469e64	movk	x10, #0x7965, lsl #48
0000000000469e68	eor	x9, x9, x10
0000000000469e6c	orr	x8, x8, x9
0000000000469e70	cbz	x8, 0x469ef0
0000000000469e74	adrp	x1, 459 ; 0x634000
0000000000469e78	add	x1, x1, #0x3ca ; literal pool for: "rowsVertical"
0000000000469e7c	mov	x0, x21
0000000000469e80	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000469e84	cbz	w0, 0x469e9c
0000000000469e88	mov	x0, x20
0000000000469e8c	bl	__ZN14XMLBasedObject10ValueToIntERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000469e90	tbnz	w0, #0x1f, 0x469bf8
0000000000469e94	str	w0, [x19, #0x11c]
0000000000469e98	b	0x469bf8
0000000000469e9c	adrp	x1, 459 ; 0x634000
0000000000469ea0	add	x1, x1, #0x3d7 ; literal pool for: "columnsVertical"
0000000000469ea4	mov	x0, x21
0000000000469ea8	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000469eac	cbz	w0, 0x469ec4
0000000000469eb0	mov	x0, x20
0000000000469eb4	bl	__ZN14XMLBasedObject10ValueToIntERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000469eb8	tbnz	w0, #0x1f, 0x469bf8
0000000000469ebc	str	w0, [x19, #0x118]
0000000000469ec0	b	0x469bf8
0000000000469ec4	adrp	x1, 459 ; 0x634000
0000000000469ec8	add	x1, x1, #0x3e7 ; literal pool for: "columnWidthVertical"
0000000000469ecc	mov	x0, x21
0000000000469ed0	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000469ed4	cbz	w0, 0x469f24
0000000000469ed8	mov	x0, x20
0000000000469edc	bl	__ZN14XMLBasedObject10ValueToIntERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000469ee0	cmp	w0, #0xa
0000000000469ee4	b.lt	0x469f68
0000000000469ee8	str	w0, [x19, #0x120]
0000000000469eec	b	0x469bf8
0000000000469ef0	ldrsb	w8, [x20, #0x17]
0000000000469ef4	tbnz	w8, #0x1f, 0x469fa8
0000000000469ef8	ldr	q0, [x20]
0000000000469efc	str	q0, [sp, #0x20]
0000000000469f00	ldr	x8, [x20, #0x10]
0000000000469f04	str	x8, [sp, #0x30]
0000000000469f08	b	0x469fb4
0000000000469f0c	mov	x0, x20
0000000000469f10	bl	__ZN14XMLBasedObject10ValueToIntERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000469f14	cmp	w0, #0xa
0000000000469f18	b.lt	0x469f5c
0000000000469f1c	str	w0, [x19, #0x110]
0000000000469f20	b	0x469bf8
0000000000469f24	adrp	x1, 459 ; 0x634000
0000000000469f28	add	x1, x1, #0x3fb ; literal pool for: "rowHeightVertical"
0000000000469f2c	mov	x0, x21
0000000000469f30	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000469f34	cbz	w0, 0x469f74
0000000000469f38	mov	x0, x20
0000000000469f3c	bl	__ZN14XMLBasedObject10ValueToIntERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000469f40	cmp	w0, #0xa
0000000000469f44	b.lt	0x469fd4
0000000000469f48	str	w0, [x19, #0x124]
0000000000469f4c	b	0x469bf8
0000000000469f50	mov	w8, #0xa
0000000000469f54	str	w8, [x19, #0x114]
0000000000469f58	b	0x469bf8
0000000000469f5c	mov	w8, #0xa
0000000000469f60	str	w8, [x19, #0x110]
0000000000469f64	b	0x469bf8
0000000000469f68	mov	w8, #0xa
0000000000469f6c	str	w8, [x19, #0x120]
0000000000469f70	b	0x469bf8
0000000000469f74	adrp	x1, 459 ; 0x634000
0000000000469f78	add	x1, x1, #0x40d ; literal pool for: "defaultOrientation"
0000000000469f7c	mov	x0, x21
0000000000469f80	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000469f84	cbz	w0, 0x469fe0
0000000000469f88	adrp	x1, 459 ; 0x634000
0000000000469f8c	add	x1, x1, #0x420 ; literal pool for: "vertical"
0000000000469f90	mov	x0, x20
0000000000469f94	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000469f98	cbz	w0, 0x46a03c
0000000000469f9c	mov	w8, #0x1
0000000000469fa0	str	w8, [x19, #0x128]
0000000000469fa4	b	0x46a0a0
0000000000469fa8	ldp	x1, x2, [x20]
0000000000469fac	add	x0, sp, #0x20
0000000000469fb0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000469fb4	add	x0, x19, #0x38
; ... (truncated 254 instructions)
```

### `XMLToolbars::XMLToolbarButton::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11XMLToolbars16XMLToolbarButton11SetPropertyERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：378 行

```asm
000000000046c84c	stp	x22, x21, [sp, #-0x30]!
000000000046c850	stp	x20, x19, [sp, #0x10]
000000000046c854	stp	x29, x30, [sp, #0x20]
000000000046c858	add	x29, sp, #0x20
000000000046c85c	mov	x20, x2
000000000046c860	mov	x21, x1
000000000046c864	mov	x19, x0
000000000046c868	bl	__ZN11XMLToolbars14XMLToolbarItem11SetPropertyERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_
000000000046c86c	tbnz	w0, #0x0, 0x46ce10
000000000046c870	ldrsb	w9, [x21, #0x17]
000000000046c874	and	w8, w9, #0xff
000000000046c878	tbnz	w9, #0x1f, 0x46c910
000000000046c87c	cmp	w8, #0xd
000000000046c880	b.gt	0x46ca4c
000000000046c884	cmp	w8, #0x9
000000000046c888	b.eq	0x46cb04
000000000046c88c	cmp	w8, #0xb
000000000046c890	b.ne	0x46cb30
000000000046c894	ldr	x9, [x21]
000000000046c898	mov	x10, #0x6d69
000000000046c89c	movk	x10, #0x6761, lsl #16
000000000046c8a0	movk	x10, #0x5365, lsl #32
000000000046c8a4	movk	x10, #0x756f, lsl #48
000000000046c8a8	eor	x9, x9, x10
000000000046c8ac	ldur	x10, [x21, #0x3]
000000000046c8b0	mov	x11, #0x6567
000000000046c8b4	movk	x11, #0x6f53, lsl #16
000000000046c8b8	movk	x11, #0x7275, lsl #32
000000000046c8bc	movk	x11, #0x6563, lsl #48
000000000046c8c0	eor	x10, x10, x11
000000000046c8c4	orr	x9, x9, x10
000000000046c8c8	cbz	x9, 0x46cba4
000000000046c8cc	cmp	w8, #0xb
000000000046c8d0	b.ne	0x46cb30
000000000046c8d4	ldr	x8, [x21]
000000000046c8d8	mov	x9, #0x7562
000000000046c8dc	movk	x9, #0x7474, lsl #16
000000000046c8e0	movk	x9, #0x6e6f, lsl #32
000000000046c8e4	movk	x9, #0x7453, lsl #48
000000000046c8e8	eor	x8, x8, x9
000000000046c8ec	ldur	x9, [x21, #0x3]
000000000046c8f0	mov	x10, #0x6f74
000000000046c8f4	movk	x10, #0x536e, lsl #16
000000000046c8f8	movk	x10, #0x7974, lsl #32
000000000046c8fc	movk	x10, #0x656c, lsl #48
000000000046c900	eor	x9, x9, x10
000000000046c904	orr	x8, x8, x9
000000000046c908	cbnz	x8, 0x46cb30
000000000046c90c	b	0x46cb54
000000000046c910	ldr	x9, [x21, #0x8]
000000000046c914	cmp	x9, #0x9
000000000046c918	b.ne	0x46c94c
000000000046c91c	ldr	x10, [x21]
000000000046c920	ldr	x11, [x10]
000000000046c924	mov	x12, #0x6974
000000000046c928	movk	x12, #0x6c74, lsl #16
000000000046c92c	movk	x12, #0x4d65, lsl #32
000000000046c930	movk	x12, #0x646f, lsl #48
000000000046c934	eor	x11, x11, x12
000000000046c938	ldrb	w10, [x10, #0x8]
000000000046c93c	mov	w12, #0x65
000000000046c940	eor	x10, x10, x12
000000000046c944	orr	x10, x11, x10
000000000046c948	cbz	x10, 0x46cbbc
000000000046c94c	cmp	x9, #0xb
000000000046c950	b.ne	0x46c9dc
000000000046c954	ldr	x9, [x21]
000000000046c958	ldr	x10, [x9]
000000000046c95c	mov	x11, #0x6d69
000000000046c960	movk	x11, #0x6761, lsl #16
000000000046c964	movk	x11, #0x5365, lsl #32
000000000046c968	movk	x11, #0x756f, lsl #48
000000000046c96c	eor	x10, x10, x11
000000000046c970	ldur	x9, [x9, #0x3]
000000000046c974	mov	x11, #0x6567
000000000046c978	movk	x11, #0x6f53, lsl #16
000000000046c97c	movk	x11, #0x7275, lsl #32
000000000046c980	movk	x11, #0x6563, lsl #48
000000000046c984	eor	x9, x9, x11
000000000046c988	orr	x9, x10, x9
000000000046c98c	cbz	x9, 0x46cba4
000000000046c990	ldr	x9, [x21, #0x8]
000000000046c994	cmp	x9, #0xb
000000000046c998	b.ne	0x46c9dc
000000000046c99c	ldr	x10, [x21]
000000000046c9a0	ldr	x11, [x10]
000000000046c9a4	mov	x12, #0x7562
000000000046c9a8	movk	x12, #0x7474, lsl #16
000000000046c9ac	movk	x12, #0x6e6f, lsl #32
000000000046c9b0	movk	x12, #0x7453, lsl #48
000000000046c9b4	eor	x11, x11, x12
000000000046c9b8	ldur	x10, [x10, #0x3]
000000000046c9bc	mov	x12, #0x6f74
000000000046c9c0	movk	x12, #0x536e, lsl #16
000000000046c9c4	movk	x12, #0x7974, lsl #32
000000000046c9c8	movk	x12, #0x656c, lsl #48
000000000046c9cc	eor	x10, x10, x12
000000000046c9d0	orr	x10, x11, x10
000000000046c9d4	cbz	x10, 0x46cb54
000000000046c9d8	tbz	w8, #0x7, 0x46cb30
000000000046c9dc	cmp	x9, #0x13
000000000046c9e0	b.ne	0x46ca3c
000000000046c9e4	ldr	x8, [x21]
000000000046c9e8	mov	x9, #0x7562
000000000046c9ec	movk	x9, #0x7474, lsl #16
000000000046c9f0	movk	x9, #0x6e6f, lsl #32
000000000046c9f4	movk	x9, #0x7453, lsl #48
000000000046c9f8	ldp	x10, x11, [x8]
000000000046c9fc	eor	x9, x10, x9
000000000046ca00	mov	x10, #0x6c79
000000000046ca04	movk	x10, #0x5665, lsl #16
000000000046ca08	movk	x10, #0x7265, lsl #32
000000000046ca0c	movk	x10, #0x6974, lsl #48
000000000046ca10	eor	x10, x11, x10
000000000046ca14	ldur	x8, [x8, #0xb]
000000000046ca18	mov	x11, #0x6556
000000000046ca1c	movk	x11, #0x7472, lsl #16
000000000046ca20	movk	x11, #0x6369, lsl #32
000000000046ca24	movk	x11, #0x6c61, lsl #48
000000000046ca28	eor	x8, x8, x11
000000000046ca2c	orr	x9, x9, x10
000000000046ca30	orr	x8, x9, x8
000000000046ca34	cbz	x8, 0x46cb54
000000000046ca38	ldr	x9, [x21, #0x8]
000000000046ca3c	cmp	x9, #0xe
000000000046ca40	b.ne	0x46cb30
000000000046ca44	ldr	x9, [x21]
000000000046ca48	b	0x46cabc
000000000046ca4c	mov	x9, x21
000000000046ca50	cmp	w8, #0xe
000000000046ca54	b.eq	0x46cabc
000000000046ca58	cmp	w8, #0x13
000000000046ca5c	b.ne	0x46cb30
000000000046ca60	mov	x9, #0x7562
000000000046ca64	movk	x9, #0x7474, lsl #16
000000000046ca68	movk	x9, #0x6e6f, lsl #32
000000000046ca6c	movk	x9, #0x7453, lsl #48
000000000046ca70	ldp	x10, x11, [x21]
000000000046ca74	eor	x9, x10, x9
000000000046ca78	mov	x10, #0x6c79
000000000046ca7c	movk	x10, #0x5665, lsl #16
000000000046ca80	movk	x10, #0x7265, lsl #32
000000000046ca84	movk	x10, #0x6974, lsl #48
000000000046ca88	eor	x10, x11, x10
000000000046ca8c	ldur	x11, [x21, #0xb]
000000000046ca90	mov	x12, #0x6556
000000000046ca94	movk	x12, #0x7472, lsl #16
000000000046ca98	movk	x12, #0x6369, lsl #32
000000000046ca9c	movk	x12, #0x6c61, lsl #48
000000000046caa0	eor	x11, x11, x12
000000000046caa4	orr	x9, x9, x10
000000000046caa8	orr	x9, x9, x11
000000000046caac	cbz	x9, 0x46cb54
000000000046cab0	mov	x9, x21
000000000046cab4	cmp	w8, #0xe
000000000046cab8	b.ne	0x46cb30
000000000046cabc	ldr	x8, [x9]
000000000046cac0	mov	x10, #0x7473
000000000046cac4	movk	x10, #0x7261, lsl #16
000000000046cac8	movk	x10, #0x4d74, lsl #32
000000000046cacc	movk	x10, #0x6e65, lsl #48
000000000046cad0	eor	x8, x8, x10
000000000046cad4	ldur	x9, [x9, #0x6]
000000000046cad8	mov	x10, #0x6e65
000000000046cadc	movk	x10, #0x4975, lsl #16
000000000046cae0	movk	x10, #0x646e, lsl #32
000000000046cae4	movk	x10, #0x7865, lsl #48
000000000046cae8	eor	x9, x9, x10
000000000046caec	orr	x8, x8, x9
000000000046caf0	cbnz	x8, 0x46cb30
000000000046caf4	mov	x0, x20
000000000046caf8	bl	__ZN14XMLBasedObject10ValueToIntERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000046cafc	str	w0, [x19, #0x110]
000000000046cb00	b	0x46ce10
000000000046cb04	ldr	x8, [x21]
000000000046cb08	mov	x9, #0x6974
000000000046cb0c	movk	x9, #0x6c74, lsl #16
000000000046cb10	movk	x9, #0x4d65, lsl #32
000000000046cb14	movk	x9, #0x646f, lsl #48
000000000046cb18	eor	x8, x8, x9
000000000046cb1c	ldrb	w9, [x21, #0x8]
000000000046cb20	mov	w10, #0x65
000000000046cb24	eor	x9, x9, x10
000000000046cb28	orr	x8, x8, x9
000000000046cb2c	cbz	x8, 0x46cbbc
000000000046cb30	adrp	x1, 456 ; 0x634000
000000000046cb34	add	x1, x1, #0x692 ; literal pool for: "subToolbarID"
000000000046cb38	mov	x0, x21
000000000046cb3c	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000046cb40	cbz	w0, 0x46ce14
000000000046cb44	add	x0, x19, #0x148
000000000046cb48	mov	x1, x20
000000000046cb4c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000046cb50	b	0x46ce10
000000000046cb54	ldrsb	w8, [x20, #0x17]
000000000046cb58	tbnz	w8, #0x1f, 0x46cc00
000000000046cb5c	and	w8, w8, #0xff
000000000046cb60	cmp	w8, #0x4
000000000046cb64	b.eq	0x46cd0c
000000000046cb68	cmp	w8, #0x6
000000000046cb6c	b.ne	0x46cd40
000000000046cb70	ldr	w9, [x20]
000000000046cb74	mov	w10, #0x6f74
000000000046cb78	movk	w10, #0x6767, lsl #16
000000000046cb7c	eor	w9, w9, w10
000000000046cb80	ldrh	w10, [x20, #0x4]
000000000046cb84	mov	w11, #0x656c
000000000046cb88	eor	w10, w10, w11
000000000046cb8c	orr	w9, w9, w10
000000000046cb90	cbz	w9, 0x46cda4
000000000046cb94	mov	x9, x20
000000000046cb98	cmp	w8, #0x4
000000000046cb9c	b.eq	0x46cd2c
000000000046cba0	b	0x46cd40
000000000046cba4	mov	x0, x20
000000000046cba8	bl	__ZN14ToolbarContext17StatusBroadcaster21SGetDataSourceFromTagERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000046cbac	cbz	w0, 0x46ce10
000000000046cbb0	add	x1, x19, #0x38
000000000046cbb4	bl	__ZN14ToolbarContext17StatusBroadcaster17SRegisterListenerEjPNS_14StatusListenerE
000000000046cbb8	b	0x46ce10
000000000046cbbc	ldrsb	w8, [x20, #0x17]
000000000046cbc0	tbnz	w8, #0x1f, 0x46cc68
000000000046cbc4	and	w8, w8, #0xff
000000000046cbc8	cmp	w8, #0x3
000000000046cbcc	b.eq	0x46cd7c
000000000046cbd0	cmp	w8, #0x6
000000000046cbd4	b.ne	0x46ce10
000000000046cbd8	ldr	w8, [x20]
000000000046cbdc	mov	w9, #0x6968
000000000046cbe0	movk	w9, #0x6464, lsl #16
000000000046cbe4	eor	w8, w8, w9
000000000046cbe8	ldrh	w9, [x20, #0x4]
000000000046cbec	mov	w10, #0x6e65
000000000046cbf0	eor	w9, w9, w10
000000000046cbf4	orr	w8, w8, w9
000000000046cbf8	cbnz	w8, 0x46ccdc
000000000046cbfc	b	0x46ce2c
000000000046cc00	ldr	x8, [x20, #0x8]
000000000046cc04	cmp	x8, #0x4
000000000046cc08	b.ne	0x46cc24
000000000046cc0c	ldr	x9, [x20]
000000000046cc10	ldr	w9, [x9]
000000000046cc14	mov	w10, #0x7570
000000000046cc18	movk	w10, #0x6873, lsl #16
000000000046cc1c	cmp	w9, w10
000000000046cc20	b.eq	0x46cd24
000000000046cc24	cmp	x8, #0x6
000000000046cc28	b.ne	0x46cc58
000000000046cc2c	ldr	x8, [x20]
000000000046cc30	ldr	w9, [x8]
; ... (truncated 128 instructions)
```

### `XMLToolbars::ToolbarModel::SContainsAValidToolbar(boost::shared_ptr<MacFileReference> const&)`

- **符号原名**：`__ZN11XMLToolbars12ToolbarModel22SContainsAValidToolbarERKN5boost10shared_ptrI16MacFileReferenceEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：282 行

```asm
0000000000468360	sub	sp, sp, #0xc0
0000000000468364	stp	x28, x27, [sp, #0x60]
0000000000468368	stp	x26, x25, [sp, #0x70]
000000000046836c	stp	x24, x23, [sp, #0x80]
0000000000468370	stp	x22, x21, [sp, #0x90]
0000000000468374	stp	x20, x19, [sp, #0xa0]
0000000000468378	stp	x29, x30, [sp, #0xb0]
000000000046837c	add	x29, sp, #0xb0
0000000000468380	ldr	x19, [x0]
0000000000468384	adrp	x1, 460 ; 0x634000
0000000000468388	add	x1, x1, #0x378 ; literal pool for: "Toolbar.xml"
000000000046838c	add	x0, sp, #0x20
0000000000468390	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000468394	add	x8, sp, #0x38
0000000000468398	add	x0, sp, #0x20
000000000046839c	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004683a0	ldr	x8, [x19]
00000000004683a4	ldr	x9, [x8, #0x88]
00000000004683a8	add	x8, sp, #0x50
00000000004683ac	add	x1, sp, #0x38
00000000004683b0	mov	x0, x19
00000000004683b4	blr	x9
00000000004683b8	ldrsb	w8, [sp, #0x4f]
00000000004683bc	tbz	w8, #0x1f, 0x4683c8
00000000004683c0	ldr	x0, [sp, #0x38]
00000000004683c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004683c8	ldrsb	w8, [sp, #0x37]
00000000004683cc	tbz	w8, #0x1f, 0x4683d8
00000000004683d0	ldr	x0, [sp, #0x20]
00000000004683d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004683d8	ldr	x0, [sp, #0x50]
00000000004683dc	cbz	x0, 0x4686dc
00000000004683e0	ldr	x8, [x0]
00000000004683e4	ldr	x8, [x8, #0x70]
00000000004683e8	blr	x8
00000000004683ec	cbz	w0, 0x4686dc
00000000004683f0	add	x8, sp, #0x20
00000000004683f4	add	x0, sp, #0x50
00000000004683f8	bl	__ZN13LiteXMLParser7SCreateERN5boost10shared_ptrI16MacFileReferenceEE
00000000004683fc	ldr	x0, [sp, #0x20]
0000000000468400	cbz	x0, 0x4686e4
0000000000468404	ldr	x8, [x0]
0000000000468408	ldr	x8, [x8, #0x18]
000000000046840c	blr	x8
0000000000468410	mov	x20, x0
0000000000468414	cmp	w0, #0x1
0000000000468418	b.lt	0x4686e4
000000000046841c	mov	w24, #0x0
0000000000468420	mov	w21, #0x0
0000000000468424	mov	x27, #0x6f54
0000000000468428	movk	x27, #0x6c6f, lsl #16
000000000046842c	movk	x27, #0x6162, lsl #32
0000000000468430	movk	x27, #0x4772, lsl #48
0000000000468434	mov	w28, #0x6f72
0000000000468438	movk	w28, #0x7075, lsl #16
000000000046843c	mov	w25, #0x6f6c
0000000000468440	movk	w25, #0x546f, lsl #16
0000000000468444	mov	x8, sp
0000000000468448	add	x22, x8, #0x8
000000000046844c	add	x8, sp, #0x10
0000000000468450	add	x19, x8, #0x8
0000000000468454	mov	w26, #-0x1
0000000000468458	ldr	x0, [sp, #0x20]
000000000046845c	ldr	x8, [x0]
0000000000468460	ldr	x9, [x8, #0x20]
0000000000468464	add	x8, sp, #0x10
0000000000468468	mov	x1, x21
000000000046846c	blr	x9
0000000000468470	ldr	x0, [sp, #0x10]
0000000000468474	ldr	x8, [x0]
0000000000468478	ldr	x9, [x8, #0x28]
000000000046847c	add	x8, sp, #0x38
0000000000468480	blr	x9
0000000000468484	ldrsb	w8, [sp, #0x4f]
0000000000468488	tbnz	w8, #0x1f, 0x4684b0
000000000046848c	cmp	w8, #0xc
0000000000468490	b.ne	0x46860c
0000000000468494	ldr	x8, [sp, #0x38]
0000000000468498	eor	x8, x8, x27
000000000046849c	ldr	w9, [sp, #0x40]
00000000004684a0	eor	x9, x9, x28
00000000004684a4	orr	x8, x8, x9
00000000004684a8	cbnz	x8, 0x46860c
00000000004684ac	b	0x4684d8
00000000004684b0	ldp	x0, x8, [sp, #0x38]
00000000004684b4	cmp	x8, #0xc
00000000004684b8	b.ne	0x468608
00000000004684bc	ldr	x8, [x0]
00000000004684c0	eor	x8, x8, x27
00000000004684c4	ldr	w9, [x0, #0x8]
00000000004684c8	eor	x9, x9, x28
00000000004684cc	orr	x23, x8, x9
00000000004684d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004684d4	cbnz	x23, 0x46860c
00000000004684d8	ldr	x0, [sp, #0x10]
00000000004684dc	ldr	x8, [x0]
00000000004684e0	ldr	x8, [x8, #0x18]
00000000004684e4	blr	x8
00000000004684e8	mov	x23, x0
00000000004684ec	cmp	w0, #0x1
00000000004684f0	b.lt	0x4686c4
00000000004684f4	mov	x28, x24
00000000004684f8	mov	w24, #0x0
00000000004684fc	ldr	x0, [sp, #0x10]
0000000000468500	ldr	x8, [x0]
0000000000468504	ldr	x9, [x8, #0x20]
0000000000468508	mov	x8, sp
000000000046850c	mov	x1, x24
0000000000468510	blr	x9
0000000000468514	ldr	x0, [sp]
0000000000468518	ldr	x8, [x0]
000000000046851c	ldr	x9, [x8, #0x28]
0000000000468520	add	x8, sp, #0x38
0000000000468524	blr	x9
0000000000468528	ldrsb	w8, [sp, #0x4f]
000000000046852c	tbnz	w8, #0x1f, 0x468578
0000000000468530	cmp	w8, #0x7
0000000000468534	b.ne	0x4685ec
0000000000468538	ldr	w8, [sp, #0x38]
000000000046853c	rev	w8, w8
0000000000468540	mov	w9, #0x6f6c
0000000000468544	movk	w9, #0x546f, lsl #16
0000000000468548	cmp	w8, w25
000000000046854c	b.ne	0x4685c4
0000000000468550	ldur	w8, [sp, #0x3b]
0000000000468554	rev	w8, w8
0000000000468558	mov	w9, #0x6172
000000000046855c	movk	w9, #0x6c62, lsl #16
0000000000468560	mov	w10, #0x6172
0000000000468564	movk	w10, #0x6c62, lsl #16
0000000000468568	cmp	w8, w10
000000000046856c	b.ne	0x4685c4
0000000000468570	mov	w8, #0x0
0000000000468574	b	0x4685cc
0000000000468578	ldp	x0, x8, [sp, #0x38]
000000000046857c	cmp	x8, #0x7
0000000000468580	b.ne	0x4685d4
0000000000468584	ldr	w8, [x0]
0000000000468588	rev	w8, w8
000000000046858c	mov	w9, #0x6f6c
0000000000468590	movk	w9, #0x546f, lsl #16
0000000000468594	cmp	w8, w25
0000000000468598	b.ne	0x4685dc
000000000046859c	ldur	w8, [x0, #0x3]
00000000004685a0	rev	w8, w8
00000000004685a4	mov	w9, #0x6172
00000000004685a8	movk	w9, #0x6c62, lsl #16
00000000004685ac	mov	w10, #0x6172
00000000004685b0	movk	w10, #0x6c62, lsl #16
00000000004685b4	cmp	w8, w10
00000000004685b8	b.ne	0x4685dc
00000000004685bc	mov	w27, #0x0
00000000004685c0	b	0x4685e4
00000000004685c4	cmp	w8, w9
00000000004685c8	cneg	w8, w26, hs
00000000004685cc	cbnz	w8, 0x4685ec
00000000004685d0	b	0x4686a0
00000000004685d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004685d8	b	0x4685ec
00000000004685dc	cmp	w8, w9
00000000004685e0	cneg	w27, w26, hs
00000000004685e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004685e8	cbz	w27, 0x4686a0
00000000004685ec	mov	x0, x22
00000000004685f0	bl	__ZN5boost6detail12shared_countD2Ev
00000000004685f4	add	w24, w24, #0x1
00000000004685f8	cmp	w23, w24
00000000004685fc	b.ne	0x4684fc
0000000000468600	mov	x24, x28
0000000000468604	b	0x4686ac
0000000000468608	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046860c	ldr	x0, [sp, #0x10]
0000000000468610	ldr	x8, [x0]
0000000000468614	ldr	x9, [x8, #0x28]
0000000000468618	add	x8, sp, #0x38
000000000046861c	blr	x9
0000000000468620	ldrsb	w8, [sp, #0x4f]
0000000000468624	tbnz	w8, #0x1f, 0x46865c
0000000000468628	cmp	w8, #0x7
000000000046862c	b.ne	0x4686c4
0000000000468630	ldr	w8, [sp, #0x38]
0000000000468634	mov	w9, #0x6f54
0000000000468638	movk	w9, #0x6c6f, lsl #16
000000000046863c	eor	w8, w8, w9
0000000000468640	ldur	w9, [sp, #0x3b]
0000000000468644	mov	w10, #0x626c
0000000000468648	movk	w10, #0x7261, lsl #16
000000000046864c	eor	w9, w9, w10
0000000000468650	orr	w8, w8, w9
0000000000468654	cbnz	w8, 0x4686c4
0000000000468658	b	0x468728
000000000046865c	ldp	x0, x8, [sp, #0x38]
0000000000468660	cmp	x8, #0x7
0000000000468664	b.ne	0x468698
0000000000468668	ldr	w8, [x0]
000000000046866c	mov	w9, #0x6f54
0000000000468670	movk	w9, #0x6c6f, lsl #16
0000000000468674	eor	w8, w8, w9
0000000000468678	ldur	w9, [x0, #0x3]
000000000046867c	mov	w10, #0x626c
0000000000468680	movk	w10, #0x7261, lsl #16
0000000000468684	eor	w9, w9, w10
0000000000468688	orr	w23, w8, w9
000000000046868c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000468690	cbnz	w23, 0x4686c4
0000000000468694	b	0x468728
0000000000468698	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046869c	b	0x4686c4
00000000004686a0	mov	x0, x22
00000000004686a4	bl	__ZN5boost6detail12shared_countD2Ev
00000000004686a8	mov	w24, #0x1
00000000004686ac	mov	x27, #0x6f54
00000000004686b0	movk	x27, #0x6c6f, lsl #16
00000000004686b4	movk	x27, #0x6162, lsl #32
00000000004686b8	movk	x27, #0x4772, lsl #48
00000000004686bc	mov	w28, #0x6f72
00000000004686c0	movk	w28, #0x7075, lsl #16
00000000004686c4	mov	x0, x19
00000000004686c8	bl	__ZN5boost6detail12shared_countD2Ev
00000000004686cc	add	w21, w21, #0x1
00000000004686d0	cmp	w21, w20
00000000004686d4	b.ne	0x468458
00000000004686d8	b	0x4686e8
00000000004686dc	mov	w19, #0x0
00000000004686e0	b	0x4686f8
00000000004686e4	mov	w24, #0x0
00000000004686e8	add	x8, sp, #0x20
00000000004686ec	add	x0, x8, #0x8
00000000004686f0	bl	__ZN5boost6detail12shared_countD2Ev
00000000004686f4	and	w19, w24, #0x1
00000000004686f8	add	x8, sp, #0x50
00000000004686fc	add	x0, x8, #0x8
0000000000468700	bl	__ZN5boost6detail12shared_countD2Ev
0000000000468704	mov	x0, x19
0000000000468708	ldp	x29, x30, [sp, #0xb0]
000000000046870c	ldp	x20, x19, [sp, #0xa0]
0000000000468710	ldp	x22, x21, [sp, #0x90]
0000000000468714	ldp	x24, x23, [sp, #0x80]
0000000000468718	ldp	x26, x25, [sp, #0x70]
000000000046871c	ldp	x28, x27, [sp, #0x60]
0000000000468720	add	sp, sp, #0xc0
0000000000468724	ret
0000000000468728	mov	x0, x19
000000000046872c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000468730	mov	w24, #0x1
0000000000468734	b	0x4686e8
0000000000468738	b	0x468784
000000000046873c	b	0x468744
0000000000468740	b	0x46879c
0000000000468744	mov	x20, x0
; ... (truncated 32 instructions)
```

### `XMLToolbars::ToolbarModel::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN11XMLToolbars12ToolbarModel13AddSubelementERKN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：271 行

```asm
000000000046a3b0	sub	sp, sp, #0x80
000000000046a3b4	stp	x22, x21, [sp, #0x50]
000000000046a3b8	stp	x20, x19, [sp, #0x60]
000000000046a3bc	stp	x29, x30, [sp, #0x70]
000000000046a3c0	add	x29, sp, #0x70
000000000046a3c4	mov	x20, x1
000000000046a3c8	mov	x19, x0
000000000046a3cc	bl	__ZN14XMLBasedObject13AddSubelementERKN5boost10shared_ptrI11LiteXMLNodeEE
000000000046a3d0	tbz	w0, #0x0, 0x46a3dc
000000000046a3d4	mov	w19, #0x1
000000000046a3d8	b	0x46a784
000000000046a3dc	ldr	x0, [x20]
000000000046a3e0	ldr	x8, [x0]
000000000046a3e4	ldr	x9, [x8, #0x28]
000000000046a3e8	add	x8, sp, #0x28
000000000046a3ec	blr	x9
000000000046a3f0	ldrsb	w8, [sp, #0x3f]
000000000046a3f4	tbnz	w8, #0x1f, 0x46a448
000000000046a3f8	and	w8, w8, #0xff
000000000046a3fc	sub	w9, w8, #0x5
000000000046a400	cmp	w9, #0x7
000000000046a404	b.hi	0x46a5fc
000000000046a408	adrp	x10, 305 ; 0x59b000
000000000046a40c	add	x10, x10, #0x91d
000000000046a410	adr	x11, #16
000000000046a414	ldrb	w12, [x10, x9]
000000000046a418	add	x11, x11, x12, lsl #2
000000000046a41c	br	x11
000000000046a420	ldr	w8, [sp, #0x28]
000000000046a424	mov	w9, #0x6954
000000000046a428	movk	w9, #0x6c74, lsl #16
000000000046a42c	eor	w8, w8, w9
000000000046a430	ldrb	w9, [sp, #0x2c]
000000000046a434	mov	w10, #0x65
000000000046a438	eor	w9, w9, w10
000000000046a43c	orr	w8, w8, w9
000000000046a440	cbnz	w8, 0x46a5fc
000000000046a444	b	0x46a708
000000000046a448	ldr	x8, [sp, #0x30]
000000000046a44c	cmp	x8, #0x5
000000000046a450	b.ne	0x46a47c
000000000046a454	ldr	x9, [sp, #0x28]
000000000046a458	ldr	w10, [x9]
000000000046a45c	mov	w11, #0x6954
000000000046a460	movk	w11, #0x6c74, lsl #16
000000000046a464	eor	w10, w10, w11
000000000046a468	ldrb	w9, [x9, #0x4]
000000000046a46c	mov	w11, #0x65
000000000046a470	eor	w9, w9, w11
000000000046a474	orr	w9, w10, w9
000000000046a478	cbz	w9, 0x46a708
000000000046a47c	cmp	x8, #0xc
000000000046a480	b.ne	0x46a4bc
000000000046a484	ldr	x8, [sp, #0x28]
000000000046a488	ldr	x9, [x8]
000000000046a48c	mov	x10, #0x6554
000000000046a490	movk	x10, #0x7478, lsl #16
000000000046a494	movk	x10, #0x654d, lsl #32
000000000046a498	movk	x10, #0x756e, lsl #48
000000000046a49c	eor	x9, x9, x10
000000000046a4a0	ldr	w8, [x8, #0x8]
000000000046a4a4	mov	w10, #0x7449
000000000046a4a8	movk	w10, #0x6d65, lsl #16
000000000046a4ac	eor	x8, x8, x10
000000000046a4b0	orr	x8, x9, x8
000000000046a4b4	cbz	x8, 0x46a6a8
000000000046a4b8	ldr	x8, [sp, #0x30]
000000000046a4bc	cmp	x8, #0x7
000000000046a4c0	b.ne	0x46a4f4
000000000046a4c4	ldr	x8, [sp, #0x28]
000000000046a4c8	ldr	w9, [x8]
000000000046a4cc	mov	w10, #0x6f54
000000000046a4d0	movk	w10, #0x6c6f, lsl #16
000000000046a4d4	eor	w9, w9, w10
000000000046a4d8	ldur	w8, [x8, #0x3]
000000000046a4dc	mov	w10, #0x746c
000000000046a4e0	movk	w10, #0x7069, lsl #16
000000000046a4e4	eor	w8, w8, w10
000000000046a4e8	orr	w8, w9, w8
000000000046a4ec	cbz	w8, 0x46a6cc
000000000046a4f0	ldr	x8, [sp, #0x30]
000000000046a4f4	cmp	x8, #0x6
000000000046a4f8	b.ne	0x46a5fc
000000000046a4fc	ldr	x8, [sp, #0x28]
000000000046a500	ldr	w9, [x8]
000000000046a504	mov	w10, #0x7542
000000000046a508	movk	w10, #0x7474, lsl #16
000000000046a50c	eor	w9, w9, w10
000000000046a510	ldrh	w8, [x8, #0x4]
000000000046a514	mov	w10, #0x6e6f
000000000046a518	eor	w8, w8, w10
000000000046a51c	orr	w8, w9, w8
000000000046a520	cbz	w8, 0x46a664
000000000046a524	ldr	x8, [sp, #0x30]
000000000046a528	cmp	x8, #0x6
000000000046a52c	b.ne	0x46a5fc
000000000046a530	ldr	x8, [sp, #0x28]
000000000046a534	b	0x46a5d8
000000000046a538	ldr	x9, [sp, #0x28]
000000000046a53c	mov	x10, #0x6554
000000000046a540	movk	x10, #0x7478, lsl #16
000000000046a544	movk	x10, #0x654d, lsl #32
000000000046a548	movk	x10, #0x756e, lsl #48
000000000046a54c	eor	x9, x9, x10
000000000046a550	ldr	w10, [sp, #0x30]
000000000046a554	mov	w11, #0x7449
000000000046a558	movk	w11, #0x6d65, lsl #16
000000000046a55c	eor	x10, x10, x11
000000000046a560	orr	x9, x9, x10
000000000046a564	cbz	x9, 0x46a6a8
000000000046a568	cmp	w8, #0x6
000000000046a56c	b.eq	0x46a5a8
000000000046a570	cmp	w8, #0x7
000000000046a574	b.ne	0x46a5fc
000000000046a578	ldr	w9, [sp, #0x28]
000000000046a57c	mov	w10, #0x6f54
000000000046a580	movk	w10, #0x6c6f, lsl #16
000000000046a584	eor	w9, w9, w10
000000000046a588	ldur	w10, [sp, #0x2b]
000000000046a58c	mov	w11, #0x746c
000000000046a590	movk	w11, #0x7069, lsl #16
000000000046a594	eor	w10, w10, w11
000000000046a598	orr	w9, w9, w10
000000000046a59c	cbz	w9, 0x46a6cc
000000000046a5a0	cmp	w8, #0x6
000000000046a5a4	b.ne	0x46a5fc
000000000046a5a8	ldr	w9, [sp, #0x28]
000000000046a5ac	mov	w10, #0x7542
000000000046a5b0	movk	w10, #0x7474, lsl #16
000000000046a5b4	eor	w9, w9, w10
000000000046a5b8	ldrh	w10, [sp, #0x2c]
000000000046a5bc	mov	w11, #0x6e6f
000000000046a5c0	eor	w10, w10, w11
000000000046a5c4	orr	w9, w9, w10
000000000046a5c8	cbz	w9, 0x46a664
000000000046a5cc	cmp	w8, #0x6
000000000046a5d0	b.ne	0x46a5fc
000000000046a5d4	add	x8, sp, #0x28
000000000046a5d8	ldr	w9, [x8]
000000000046a5dc	mov	w10, #0x6142
000000000046a5e0	movk	w10, #0x6e6e, lsl #16
000000000046a5e4	eor	w9, w9, w10
000000000046a5e8	ldrh	w8, [x8, #0x4]
000000000046a5ec	mov	w10, #0x7265
000000000046a5f0	eor	w8, w8, w10
000000000046a5f4	orr	w8, w9, w8
000000000046a5f8	cbz	w8, 0x46a74c
000000000046a5fc	adrp	x1, 431 ; 0x619000
000000000046a600	add	x1, x1, #0xe3d ; literal pool for: "Separator"
000000000046a604	add	x0, sp, #0x28
000000000046a608	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000046a60c	cbz	w0, 0x46a630
000000000046a610	sub	x8, x29, #0x30
000000000046a614	mov	x0, x20
000000000046a618	bl	__ZN11XMLToolbars19XMLToolbarSeparator7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE
000000000046a61c	add	x0, x19, #0xd8
000000000046a620	sub	x20, x29, #0x30
000000000046a624	sub	x1, x29, #0x30
000000000046a628	bl	__ZNSt3__16vectorIN5boost10shared_ptrIN11XMLToolbars14XMLToolbarItemEEENS_9allocatorIS5_EEE9push_backB8ue170006ERKS5_
000000000046a62c	b	0x46a768
000000000046a630	adrp	x1, 442 ; 0x624000
000000000046a634	add	x1, x1, #0x33b ; literal pool for: "Graphic"
000000000046a638	add	x0, sp, #0x28
000000000046a63c	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000046a640	cbz	w0, 0x46a65c
000000000046a644	add	x19, sp, #0x8
000000000046a648	add	x8, sp, #0x8
000000000046a64c	mov	x0, x20
000000000046a650	bl	__ZN14ToolbarContext7Graphic7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE
000000000046a654	add	x0, x19, #0x8
000000000046a658	b	0x46a76c
000000000046a65c	mov	w19, #0x0
000000000046a660	b	0x46a774
000000000046a664	sub	x8, x29, #0x30
000000000046a668	mov	x0, x20
000000000046a66c	bl	__ZN11XMLToolbars16XMLToolbarButton7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE
000000000046a670	ldp	x8, x9, [x19, #0xe0]
000000000046a674	cmp	x8, x9
000000000046a678	b.eq	0x46a730
000000000046a67c	ldur	x9, [x29, #-0x30]
000000000046a680	str	x9, [x8]
000000000046a684	ldur	x9, [x29, #-0x28]
000000000046a688	str	x9, [x8, #0x8]
000000000046a68c	cbz	x9, 0x46a69c
000000000046a690	add	x9, x9, #0x8
000000000046a694	mov	w10, #0x1
000000000046a698	ldadd	w10, w9, [x9]
000000000046a69c	add	x8, x8, #0x10
000000000046a6a0	str	x8, [x19, #0xe0]
000000000046a6a4	b	0x46a740
000000000046a6a8	sub	x21, x29, #0x30
000000000046a6ac	sub	x8, x29, #0x30
000000000046a6b0	mov	x0, x20
000000000046a6b4	bl	__ZN14ToolbarContext12TextMenuItem7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE
000000000046a6b8	add	x0, x19, #0x60
000000000046a6bc	sub	x1, x29, #0x30
000000000046a6c0	bl	__ZN5boost10shared_ptrIN14ToolbarContext12TextMenuItemEEaSERKS3_
000000000046a6c4	add	x0, x21, #0x8
000000000046a6c8	b	0x46a76c
000000000046a6cc	add	x21, sp, #0x18
000000000046a6d0	add	x8, sp, #0x18
000000000046a6d4	mov	x0, x20
000000000046a6d8	bl	__ZN14ToolbarContext7Tooltip7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE
000000000046a6dc	sub	x8, x29, #0x30
000000000046a6e0	add	x0, x8, #0x8
000000000046a6e4	add	x20, x21, #0x8
000000000046a6e8	ldp	x8, x9, [sp, #0x18]
000000000046a6ec	stp	xzr, xzr, [sp, #0x18]
000000000046a6f0	ldp	x10, x11, [x19, #0xc8]
000000000046a6f4	stp	x8, x9, [x19, #0xc8]
000000000046a6f8	stp	x10, x11, [x29, #-0x30]
000000000046a6fc	bl	__ZN5boost6detail12shared_countD2Ev
000000000046a700	mov	x0, x20
000000000046a704	b	0x46a76c
000000000046a708	sub	x8, x29, #0x30
000000000046a70c	mov	x0, x20
000000000046a710	bl	__ZN14ToolbarContext5Title7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE
000000000046a714	ldr	x8, [x19]
000000000046a718	ldr	x8, [x8, #0xa8]
000000000046a71c	sub	x20, x29, #0x30
000000000046a720	sub	x1, x29, #0x30
000000000046a724	mov	x0, x19
000000000046a728	blr	x8
000000000046a72c	b	0x46a768
000000000046a730	add	x0, x19, #0xd8
000000000046a734	sub	x20, x29, #0x30
000000000046a738	sub	x1, x29, #0x30
000000000046a73c	bl	__ZNSt3__16vectorIN5boost10shared_ptrIN11XMLToolbars14XMLToolbarItemEEENS_9allocatorIS5_EEE21__push_back_slow_pathIRKS5_EEvOT_
000000000046a740	sub	x8, x29, #0x30
000000000046a744	add	x0, x8, #0x8
000000000046a748	b	0x46a76c
000000000046a74c	sub	x8, x29, #0x30
000000000046a750	mov	x0, x20
000000000046a754	bl	__ZN11XMLToolbars16XMLToolbarBanner7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE
000000000046a758	add	x0, x19, #0xd8
000000000046a75c	sub	x20, x29, #0x30
000000000046a760	sub	x1, x29, #0x30
000000000046a764	bl	__ZNSt3__16vectorIN5boost10shared_ptrIN11XMLToolbars14XMLToolbarItemEEENS_9allocatorIS5_EEE9push_backB8ue170006ERKS5_
000000000046a768	add	x0, x20, #0x8
000000000046a76c	bl	__ZN5boost6detail12shared_countD2Ev
000000000046a770	mov	w19, #0x1
000000000046a774	ldrsb	w8, [sp, #0x3f]
000000000046a778	tbz	w8, #0x1f, 0x46a784
000000000046a77c	ldr	x0, [sp, #0x28]
000000000046a780	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046a784	mov	x0, x19
000000000046a788	ldp	x29, x30, [sp, #0x70]
000000000046a78c	ldp	x20, x19, [sp, #0x60]
000000000046a790	ldp	x22, x21, [sp, #0x50]
000000000046a794	add	sp, sp, #0x80
; ... (truncated 21 instructions)
```

### `XMLToolbars::XMLToolbarItem::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN11XMLToolbars14XMLToolbarItem13AddSubelementERKN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：252 行

```asm
000000000046bc14	sub	sp, sp, #0x90
000000000046bc18	stp	x22, x21, [sp, #0x60]
000000000046bc1c	stp	x20, x19, [sp, #0x70]
000000000046bc20	stp	x29, x30, [sp, #0x80]
000000000046bc24	add	x29, sp, #0x80
000000000046bc28	mov	x20, x1
000000000046bc2c	mov	x19, x0
000000000046bc30	bl	__ZN14XMLBasedObject13AddSubelementERKN5boost10shared_ptrI11LiteXMLNodeEE
000000000046bc34	tbz	w0, #0x0, 0x46bc40
000000000046bc38	mov	w19, #0x1
000000000046bc3c	b	0x46bf4c
000000000046bc40	ldr	x0, [x20]
000000000046bc44	ldr	x8, [x0]
000000000046bc48	ldr	x9, [x8, #0x28]
000000000046bc4c	sub	x8, x29, #0x38
000000000046bc50	blr	x9
000000000046bc54	ldursb	w8, [x29, #-0x21]
000000000046bc58	tbnz	w8, #0x1f, 0x46bcbc
000000000046bc5c	cmp	w8, #0x7
000000000046bc60	b.ne	0x46bd4c
000000000046bc64	ldur	w8, [x29, #-0x38]
000000000046bc68	mov	w9, #0x6f43
000000000046bc6c	movk	w9, #0x6d6d, lsl #16
000000000046bc70	eor	w8, w8, w9
000000000046bc74	ldur	w9, [x29, #-0x35]
000000000046bc78	mov	w10, #0x616d
000000000046bc7c	movk	w10, #0x646e, lsl #16
000000000046bc80	eor	w9, w9, w10
000000000046bc84	orr	w8, w8, w9
000000000046bc88	cbz	w8, 0x46bd54
000000000046bc8c	ldur	w8, [x29, #-0x38]
000000000046bc90	mov	w9, #0x6f54
000000000046bc94	movk	w9, #0x6c6f, lsl #16
000000000046bc98	eor	w8, w8, w9
000000000046bc9c	ldur	w9, [x29, #-0x35]
000000000046bca0	mov	w10, #0x746c
000000000046bca4	movk	w10, #0x7069, lsl #16
000000000046bca8	eor	w9, w9, w10
000000000046bcac	orr	w8, w8, w9
000000000046bcb0	cbz	w8, 0x46bdb8
000000000046bcb4	sub	x8, x29, #0x38
000000000046bcb8	b	0x46bd1c
000000000046bcbc	ldur	x8, [x29, #-0x30]
000000000046bcc0	cmp	x8, #0x7
000000000046bcc4	b.ne	0x46bd44
000000000046bcc8	ldur	x8, [x29, #-0x38]
000000000046bccc	ldr	w9, [x8]
000000000046bcd0	mov	w10, #0x6f43
000000000046bcd4	movk	w10, #0x6d6d, lsl #16
000000000046bcd8	eor	w9, w9, w10
000000000046bcdc	ldur	w10, [x8, #0x3]
000000000046bce0	mov	w11, #0x616d
000000000046bce4	movk	w11, #0x646e, lsl #16
000000000046bce8	eor	w10, w10, w11
000000000046bcec	orr	w9, w9, w10
000000000046bcf0	cbz	w9, 0x46bd54
000000000046bcf4	ldr	w9, [x8]
000000000046bcf8	mov	w10, #0x6f54
000000000046bcfc	movk	w10, #0x6c6f, lsl #16
000000000046bd00	eor	w9, w9, w10
000000000046bd04	ldur	w10, [x8, #0x3]
000000000046bd08	mov	w11, #0x746c
000000000046bd0c	movk	w11, #0x7069, lsl #16
000000000046bd10	eor	w10, w10, w11
000000000046bd14	orr	w9, w9, w10
000000000046bd18	cbz	w9, 0x46bdb8
000000000046bd1c	ldr	w9, [x8]
000000000046bd20	mov	w10, #0x7247
000000000046bd24	movk	w10, #0x7061, lsl #16
000000000046bd28	eor	w9, w9, w10
000000000046bd2c	ldur	w8, [x8, #0x3]
000000000046bd30	mov	w10, #0x6870
000000000046bd34	movk	w10, #0x6369, lsl #16
000000000046bd38	eor	w8, w8, w10
000000000046bd3c	orr	w8, w9, w8
000000000046bd40	cbz	w8, 0x46bde0
000000000046bd44	mov	w19, #0x0
000000000046bd48	b	0x46bf3c
000000000046bd4c	mov	w19, #0x0
000000000046bd50	b	0x46bf4c
000000000046bd54	ldr	x21, [x20]
000000000046bd58	adrp	x1, 434 ; 0x61d000
000000000046bd5c	add	x1, x1, #0xa39 ; literal pool for: "command"
000000000046bd60	add	x0, sp, #0x10
000000000046bd64	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000046bd68	ldr	x8, [x21]
000000000046bd6c	ldr	x9, [x8, #0x40]
000000000046bd70	add	x8, sp, #0x30
000000000046bd74	add	x1, sp, #0x10
000000000046bd78	mov	x0, x21
000000000046bd7c	blr	x9
000000000046bd80	add	x0, x19, #0x98
000000000046bd84	add	x1, sp, #0x30
000000000046bd88	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000046bd8c	ldrsb	w8, [sp, #0x47]
000000000046bd90	tbz	w8, #0x1f, 0x46bd9c
000000000046bd94	ldr	x0, [sp, #0x30]
000000000046bd98	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046bd9c	ldrsb	w8, [sp, #0x27]
000000000046bda0	tbz	w8, #0x1f, 0x46bdac
000000000046bda4	ldr	x0, [sp, #0x10]
000000000046bda8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046bdac	mov	x0, x20
000000000046bdb0	bl	__ZN14ToolbarContext7Command11SGetCommandERKN5boost10shared_ptrI11LiteXMLNodeEE
000000000046bdb4	b	0x46bf38
000000000046bdb8	mov	x8, sp
000000000046bdbc	mov	x0, x20
000000000046bdc0	bl	__ZN14ToolbarContext7Tooltip7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE
000000000046bdc4	ldr	x8, [sp]
000000000046bdc8	ldrb	w8, [x8, #0xa8]
000000000046bdcc	cbz	w8, 0x46be18
000000000046bdd0	add	x0, x19, #0xd8
000000000046bdd4	mov	x1, sp
000000000046bdd8	bl	__ZN5boost10shared_ptrIN14ToolbarContext7TooltipEEaSERKS3_
000000000046bddc	b	0x46bf2c
000000000046bde0	mov	x8, sp
000000000046bde4	mov	x0, x20
000000000046bde8	bl	__ZN14ToolbarContext7Graphic7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE
000000000046bdec	stp	xzr, xzr, [sp, #0x30]
000000000046bdf0	str	xzr, [sp, #0x40]
000000000046bdf4	ldr	x8, [sp]
000000000046bdf8	cbz	x8, 0x46bf1c
000000000046bdfc	ldrsb	w9, [x8, #0x8f]
000000000046be00	tbnz	w9, #0x1f, 0x46be98
000000000046be04	ldr	q0, [x8, #0x78]!
000000000046be08	str	q0, [sp, #0x10]
000000000046be0c	ldr	x8, [x8, #0x10]
000000000046be10	str	x8, [sp, #0x20]
000000000046be14	b	0x46bea4
000000000046be18	add	x0, x19, #0xc8
000000000046be1c	mov	x1, sp
000000000046be20	bl	__ZN5boost10shared_ptrIN14ToolbarContext7TooltipEEaSERKS3_
000000000046be24	ldr	x20, [x20]
000000000046be28	adrp	x1, 457 ; 0x634000
000000000046be2c	add	x1, x1, #0x613 ; literal pool for: "textSource"
000000000046be30	add	x0, sp, #0x10
000000000046be34	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000046be38	ldr	x8, [x20]
000000000046be3c	ldr	x9, [x8, #0x40]
000000000046be40	add	x8, sp, #0x30
000000000046be44	add	x1, sp, #0x10
000000000046be48	mov	x0, x20
000000000046be4c	blr	x9
000000000046be50	ldrsb	w8, [sp, #0x27]
000000000046be54	tbz	w8, #0x1f, 0x46be60
000000000046be58	ldr	x0, [sp, #0x10]
000000000046be5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046be60	ldrb	w9, [sp, #0x47]
000000000046be64	sxtb	w8, w9
000000000046be68	ldr	x10, [sp, #0x38]
000000000046be6c	cmp	w8, #0x0
000000000046be70	csel	x9, x10, x9, lt
000000000046be74	cbz	x9, 0x46be90
000000000046be78	ldr	x8, [x19, #0xc8]
000000000046be7c	ldr	w0, [x8, #0x88]
000000000046be80	str	w0, [x19, #0x100]
000000000046be84	add	x1, x19, #0x38
000000000046be88	bl	__ZN14ToolbarContext17StatusBroadcaster17SRegisterListenerEjPNS_14StatusListenerE
000000000046be8c	ldrb	w8, [sp, #0x47]
000000000046be90	tbz	w8, #0x7, 0x46bf2c
000000000046be94	b	0x46bf24
000000000046be98	ldp	x1, x2, [x8, #0x78]
000000000046be9c	add	x0, sp, #0x10
000000000046bea0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000046bea4	ldr	x8, [sp, #0x20]
000000000046bea8	str	x8, [sp, #0x40]
000000000046beac	ldr	q0, [sp, #0x10]
000000000046beb0	str	q0, [sp, #0x30]
000000000046beb4	lsr	x10, x8, #56
000000000046beb8	sxtb	w8, w10
000000000046bebc	ldr	x9, [sp, #0x38]
000000000046bec0	cmp	w8, #0x0
000000000046bec4	csel	x10, x9, x10, lt
000000000046bec8	cbnz	x10, 0x46bee4
000000000046becc	ldr	x8, [sp]
000000000046bed0	add	x1, x8, #0x8
000000000046bed4	add	x0, sp, #0x30
000000000046bed8	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000046bedc	ldrb	w8, [sp, #0x47]
000000000046bee0	ldr	x9, [sp, #0x38]
000000000046bee4	sxtb	w10, w8
000000000046bee8	and	x8, x8, #0xff
000000000046beec	cmp	w10, #0x0
000000000046bef0	csel	x8, x9, x8, lt
000000000046bef4	cbz	x8, 0x46bf1c
000000000046bef8	add	x0, x19, #0xe8
000000000046befc	ldp	x8, x9, [x19, #0xf0]
000000000046bf00	cmp	x8, x9
000000000046bf04	b.eq	0x46bf14
000000000046bf08	add	x1, sp, #0x30
000000000046bf0c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE22__construct_one_at_endB8ue170006IJRKS6_EEEvDpOT_
000000000046bf10	b	0x46bf1c
000000000046bf14	add	x1, sp, #0x30
000000000046bf18	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
000000000046bf1c	ldrsb	w8, [sp, #0x47]
000000000046bf20	tbz	w8, #0x1f, 0x46bf2c
000000000046bf24	ldr	x0, [sp, #0x30]
000000000046bf28	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046bf2c	mov	x8, sp
000000000046bf30	add	x0, x8, #0x8
000000000046bf34	bl	__ZN5boost6detail12shared_countD2Ev
000000000046bf38	mov	w19, #0x1
000000000046bf3c	ldursb	w8, [x29, #-0x21]
000000000046bf40	tbz	w8, #0x1f, 0x46bf4c
000000000046bf44	ldur	x0, [x29, #-0x38]
000000000046bf48	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046bf4c	mov	x0, x19
000000000046bf50	ldp	x29, x30, [sp, #0x80]
000000000046bf54	ldp	x20, x19, [sp, #0x70]
000000000046bf58	ldp	x22, x21, [sp, #0x60]
000000000046bf5c	add	sp, sp, #0x90
000000000046bf60	ret
000000000046bf64	b	0x46bf80
000000000046bf68	b	0x46bf88
000000000046bf6c	mov	x19, x0
000000000046bf70	ldrsb	w8, [sp, #0x27]
000000000046bf74	tbz	w8, #0x1f, 0x46bf9c
000000000046bf78	ldr	x0, [sp, #0x10]
000000000046bf7c	b	0x46bf98
000000000046bf80	mov	x19, x0
000000000046bf84	b	0x46bf9c
000000000046bf88	mov	x19, x0
000000000046bf8c	ldrsb	w8, [sp, #0x47]
000000000046bf90	tbz	w8, #0x1f, 0x46bf9c
000000000046bf94	ldr	x0, [sp, #0x30]
000000000046bf98	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046bf9c	mov	x8, sp
000000000046bfa0	add	x0, x8, #0x8
000000000046bfa4	bl	__ZN5boost6detail12shared_countD2Ev
000000000046bfa8	b	0x46bfec
000000000046bfac	b	0x46bfe8
000000000046bfb0	b	0x46bfe8
000000000046bfb4	b	0x46bfe8
000000000046bfb8	mov	x19, x0
000000000046bfbc	ldrsb	w8, [sp, #0x47]
000000000046bfc0	tbz	w8, #0x1f, 0x46bfd4
000000000046bfc4	ldr	x0, [sp, #0x30]
000000000046bfc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046bfcc	b	0x46bfd4
000000000046bfd0	mov	x19, x0
000000000046bfd4	ldrsb	w8, [sp, #0x27]
000000000046bfd8	tbz	w8, #0x1f, 0x46bfec
000000000046bfdc	ldr	x0, [sp, #0x10]
000000000046bfe0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046bfe4	b	0x46bfec
000000000046bfe8	mov	x19, x0
000000000046bfec	ldursb	w8, [x29, #-0x21]
000000000046bff0	tbz	w8, #0x1f, 0x46bffc
000000000046bff4	ldur	x0, [x29, #-0x38]
000000000046bff8	bl	0x5759a4 ; symbol stub for: __ZdlPv
; ... (truncated 2 instructions)
```

### `XMLToolbars::ToolbarModel::FillCellGeometries(ToolbarLayout::Orientation, std::__1::vector<std::__1::vector<XMLToolbars::ToolbarCellGeometry, std::__1::allocator<XMLToolbars::ToolbarCellGeometry>>, std::__1::allocator<std::__1::vector<XMLToolbars::ToolbarCellGeometry, std::__1::allocator<XMLToolbars::ToolbarCellGeometry>>>>&) const`

- **符号原名**：`__ZNK11XMLToolbars12ToolbarModel18FillCellGeometriesEN13ToolbarLayout11OrientationERNSt3__16vectorINS4_INS_19ToolbarCellGeometryENS3_9allocatorIS5_EEEENS6_IS8_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：240 行

```asm
000000000046ad38	sub	sp, sp, #0xa0
000000000046ad3c	stp	x28, x27, [sp, #0x40]
000000000046ad40	stp	x26, x25, [sp, #0x50]
000000000046ad44	stp	x24, x23, [sp, #0x60]
000000000046ad48	stp	x22, x21, [sp, #0x70]
000000000046ad4c	stp	x20, x19, [sp, #0x80]
000000000046ad50	stp	x29, x30, [sp, #0x90]
000000000046ad54	add	x29, sp, #0x90
000000000046ad58	mov	x25, x2
000000000046ad5c	mov	x19, x1
000000000046ad60	mov	x21, x0
000000000046ad64	cmp	w1, #0x0
000000000046ad68	mov	w8, #0x11c
000000000046ad6c	mov	w9, #0x10c
000000000046ad70	csel	x8, x9, x8, eq
000000000046ad74	ldr	w20, [x0, x8]
000000000046ad78	mov	w8, #0x118
000000000046ad7c	mov	w9, #0x108
000000000046ad80	csel	x8, x9, x8, eq
000000000046ad84	ldr	w26, [x0, x8]
000000000046ad88	ldr	x8, [x0]
000000000046ad8c	ldr	x8, [x8, #0x150]
000000000046ad90	blr	x8
000000000046ad94	mov	x22, x0
000000000046ad98	ldr	x8, [x21]
000000000046ad9c	ldr	x8, [x8, #0x148]
000000000046ada0	str	x21, [sp, #0x8]
000000000046ada4	mov	x0, x21
000000000046ada8	str	w19, [sp, #0x10]
000000000046adac	mov	x1, x19
000000000046adb0	blr	x8
000000000046adb4	str	x20, [sp, #0x20]
000000000046adb8	cbz	w20, 0x46af18
000000000046adbc	mov	x23, x0
000000000046adc0	mov	w27, #0x0
000000000046adc4	add	x8, sp, #0x28
000000000046adc8	add	x24, x8, #0x10
000000000046adcc	add	w28, w0, #0x3
000000000046add0	add	w8, w22, #0x3
000000000046add4	str	w8, [sp, #0x14]
000000000046add8	mov	w21, #0x2
000000000046addc	str	x25, [sp, #0x18]
000000000046ade0	stp	xzr, xzr, [sp, #0x28]
000000000046ade4	str	xzr, [sp, #0x38]
000000000046ade8	cbz	w26, 0x46aec4
000000000046adec	mov	w25, #0x0
000000000046adf0	mov	w20, #0x2
000000000046adf4	ldp	x8, x9, [sp, #0x30]
000000000046adf8	cmp	x8, x9
000000000046adfc	b.eq	0x46ae14
000000000046ae00	stp	w20, w21, [x8]
000000000046ae04	stp	w23, w22, [x8, #0x8]
000000000046ae08	add	x8, x8, #0x10
000000000046ae0c	str	x8, [sp, #0x30]
000000000046ae10	b	0x46aeb4
000000000046ae14	ldr	x9, [sp, #0x28]
000000000046ae18	sub	x8, x8, x9
000000000046ae1c	asr	x19, x8, #4
000000000046ae20	add	x9, x19, #0x1
000000000046ae24	lsr	x10, x9, #60
000000000046ae28	cbnz	x10, 0x46b0c8
000000000046ae2c	asr	x10, x8, #3
000000000046ae30	cmp	x10, x9
000000000046ae34	csel	x9, x10, x9, hi
000000000046ae38	mov	x10, #0x7ffffffffffffff0
000000000046ae3c	cmp	x8, x10
000000000046ae40	mov	x8, #0xfffffffffffffff
000000000046ae44	csel	x1, x9, x8, lo
000000000046ae48	cbz	x1, 0x46ae58
000000000046ae4c	mov	x0, x24
000000000046ae50	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN11XMLToolbars19ToolbarCellGeometryEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000046ae54	b	0x46ae5c
000000000046ae58	mov	x0, #0x0
000000000046ae5c	add	x9, x0, x19, lsl #4
000000000046ae60	stp	w20, w21, [x9]
000000000046ae64	stp	w23, w22, [x9, #0x8]
000000000046ae68	ldp	x11, x8, [sp, #0x28]
000000000046ae6c	mov	x10, x9
000000000046ae70	cmp	x8, x11
000000000046ae74	b.eq	0x46ae98
000000000046ae78	ldur	q0, [x8, #-0x10]
000000000046ae7c	sub	x12, x8, #0x10
000000000046ae80	stur	q0, [x10, #-0x10]
000000000046ae84	sub	x10, x10, #0x10
000000000046ae88	mov	x8, x12
000000000046ae8c	cmp	x12, x11
000000000046ae90	b.ne	0x46ae78
000000000046ae94	ldr	x8, [sp, #0x28]
000000000046ae98	add	x11, x0, x1, lsl #4
000000000046ae9c	add	x9, x9, #0x10
000000000046aea0	stp	x10, x9, [sp, #0x28]
000000000046aea4	str	x11, [sp, #0x38]
000000000046aea8	cbz	x8, 0x46aeb4
000000000046aeac	mov	x0, x8
000000000046aeb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046aeb4	add	w20, w28, w20
000000000046aeb8	add	w25, w25, #0x1
000000000046aebc	cmp	w25, w26
000000000046aec0	b.ne	0x46adf4
000000000046aec4	ldr	x25, [sp, #0x18]
000000000046aec8	ldp	x8, x9, [x25, #0x8]
000000000046aecc	cmp	x8, x9
000000000046aed0	b.eq	0x46aee4
000000000046aed4	add	x1, sp, #0x28
000000000046aed8	mov	x0, x25
000000000046aedc	bl	__ZNSt3__16vectorINS0_IN11XMLToolbars19ToolbarCellGeometryENS_9allocatorIS2_EEEENS3_IS5_EEE22__construct_one_at_endB8ue170006IJRKS5_EEEvDpOT_
000000000046aee0	b	0x46aef0
000000000046aee4	add	x1, sp, #0x28
000000000046aee8	mov	x0, x25
000000000046aeec	bl	__ZNSt3__16vectorINS0_IN11XMLToolbars19ToolbarCellGeometryENS_9allocatorIS2_EEEENS3_IS5_EEE21__push_back_slow_pathIRKS5_EEvOT_
000000000046aef0	ldr	x0, [sp, #0x28]
000000000046aef4	cbz	x0, 0x46af00
000000000046aef8	str	x0, [sp, #0x30]
000000000046aefc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046af00	ldr	w8, [sp, #0x14]
000000000046af04	add	w21, w8, w21
000000000046af08	add	w27, w27, #0x1
000000000046af0c	ldr	x8, [sp, #0x20]
000000000046af10	cmp	w27, w8
000000000046af14	b.ne	0x46ade0
000000000046af18	ldr	x8, [sp, #0x8]
000000000046af1c	ldp	x19, x20, [x8, #0xd8]
000000000046af20	cmp	x19, x20
000000000046af24	b.eq	0x46b0a8
000000000046af28	adrp	x21, 574 ; 0x6a8000
000000000046af2c	add	x21, x21, #0xf60
000000000046af30	mov	w24, #0x78
000000000046af34	mov	w27, #0x8c
000000000046af38	mov	w28, #0x7c
000000000046af3c	mov	w23, #0x18
000000000046af40	adrp	x22, 574 ; 0x6a8000
000000000046af44	add	x22, x22, #0xfb0
000000000046af48	ldr	x0, [x19]
000000000046af4c	cbz	x0, 0x46b040
000000000046af50	mov	x1, x21
000000000046af54	mov	x2, x22
000000000046af58	mov	x3, #0x0
000000000046af5c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000046af60	cbz	x0, 0x46b040
000000000046af64	ldr	w8, [x0, #0x104]
000000000046af68	cmp	w8, #0x0
000000000046af6c	cset	w9, eq
000000000046af70	cmp	w8, #0x1
000000000046af74	cset	w8, eq
000000000046af78	ldr	w10, [sp, #0x10]
000000000046af7c	cmp	w10, #0x0
000000000046af80	csel	w12, w8, w9, eq
000000000046af84	mov	w8, #0x80
000000000046af88	mov	w9, #0x70
000000000046af8c	csel	x8, x9, x8, eq
000000000046af90	ldr	w8, [x0, x8]
000000000046af94	mov	w9, #0x84
000000000046af98	mov	w10, #0x74
000000000046af9c	csel	x9, x10, x9, eq
000000000046afa0	ldr	w9, [x0, x9]
000000000046afa4	mov	w10, #0x88
000000000046afa8	csel	x10, x24, x10, eq
000000000046afac	csel	x11, x28, x27, eq
000000000046afb0	cmp	w12, #0x1
000000000046afb4	b.ne	0x46b028
000000000046afb8	ldr	w10, [x0, x10]
000000000046afbc	cmp	w9, #0x0
000000000046afc0	add	w10, w10, w8
000000000046afc4	ldr	x11, [sp, #0x20]
000000000046afc8	ccmp	w8, w11, #0x2, ne
000000000046afcc	ccmp	w8, w10, #0x2, lo
000000000046afd0	b.hs	0x46b040
000000000046afd4	ldr	x11, [x25]
000000000046afd8	lsl	x12, x9, #4
000000000046afdc	sub	x13, x26, x9
000000000046afe0	cmp	w9, w26
000000000046afe4	b.hs	0x46b00c
000000000046afe8	mul	x14, x8, x23
000000000046afec	ldr	x14, [x11, x14]
000000000046aff0	add	x14, x14, x12
000000000046aff4	mov	x15, x13
000000000046aff8	ldr	w16, [x14]
000000000046affc	add	w16, w16, #0x6
000000000046b000	str	w16, [x14], #0x10
000000000046b004	subs	x15, x15, #0x1
000000000046b008	b.ne	0x46aff8
000000000046b00c	add	x8, x8, #0x1
000000000046b010	ldr	x14, [sp, #0x20]
000000000046b014	cmp	x8, x14
000000000046b018	b.hs	0x46b040
000000000046b01c	cmp	x8, x10
000000000046b020	b.lo	0x46afe0
000000000046b024	b	0x46b040
000000000046b028	ldr	w10, [x0, x11]
000000000046b02c	cmp	w8, #0x0
000000000046b030	add	w10, w10, w9
000000000046b034	ccmp	w9, w26, #0x2, ne
000000000046b038	ccmp	w9, w10, #0x2, lo
000000000046b03c	b.lo	0x46b050
000000000046b040	add	x19, x19, #0x10
000000000046b044	cmp	x19, x20
000000000046b048	b.ne	0x46af48
000000000046b04c	b	0x46b0a8
000000000046b050	ldr	x11, [x25]
000000000046b054	madd	x11, x8, x23, x11
000000000046b058	ldr	x12, [sp, #0x20]
000000000046b05c	sub	x12, x12, x8
000000000046b060	mov	x13, x12
000000000046b064	mov	x14, x11
000000000046b068	ldr	x15, [sp, #0x20]
000000000046b06c	cmp	w8, w15
000000000046b070	b.hs	0x46b090
000000000046b074	ldr	x15, [x14], #0x18
000000000046b078	add	x15, x15, x9, lsl #4
000000000046b07c	ldr	w16, [x15, #0x4]
000000000046b080	add	w16, w16, #0x6
000000000046b084	str	w16, [x15, #0x4]
000000000046b088	subs	x13, x13, #0x1
000000000046b08c	b.ne	0x46b074
000000000046b090	add	x9, x9, #0x1
000000000046b094	cmp	x9, x26
000000000046b098	b.hs	0x46b040
000000000046b09c	cmp	x9, x10
000000000046b0a0	b.lo	0x46b060
000000000046b0a4	b	0x46b040
000000000046b0a8	ldp	x29, x30, [sp, #0x90]
000000000046b0ac	ldp	x20, x19, [sp, #0x80]
000000000046b0b0	ldp	x22, x21, [sp, #0x70]
000000000046b0b4	ldp	x24, x23, [sp, #0x60]
000000000046b0b8	ldp	x26, x25, [sp, #0x50]
000000000046b0bc	ldp	x28, x27, [sp, #0x40]
000000000046b0c0	add	sp, sp, #0xa0
000000000046b0c4	ret
000000000046b0c8	add	x0, sp, #0x28
000000000046b0cc	bl	__ZNKSt3__16vectorIN11XMLToolbars19ToolbarCellGeometryENS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000046b0d0	brk	#0x1
000000000046b0d4	b	0x46b0dc
000000000046b0d8	b	0x46b0dc
000000000046b0dc	mov	x19, x0
000000000046b0e0	ldr	x0, [sp, #0x28]
000000000046b0e4	cbz	x0, 0x46b0f0
000000000046b0e8	str	x0, [sp, #0x30]
000000000046b0ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046b0f0	mov	x0, x19
000000000046b0f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::XMLToolbarButton::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN11XMLToolbars16XMLToolbarButton13AddSubelementERKN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：221 行

```asm
000000000046cec0	sub	sp, sp, #0x70
000000000046cec4	stp	x20, x19, [sp, #0x50]
000000000046cec8	stp	x29, x30, [sp, #0x60]
000000000046cecc	add	x29, sp, #0x60
000000000046ced0	mov	x20, x1
000000000046ced4	mov	x19, x0
000000000046ced8	bl	__ZN11XMLToolbars14XMLToolbarItem13AddSubelementERKN5boost10shared_ptrI11LiteXMLNodeEE
000000000046cedc	tbz	w0, #0x0, 0x46cee8
000000000046cee0	mov	w19, #0x1
000000000046cee4	b	0x46d1d8
000000000046cee8	ldr	x0, [x20]
000000000046ceec	ldr	x8, [x0]
000000000046cef0	ldr	x9, [x8, #0x28]
000000000046cef4	add	x8, sp, #0x10
000000000046cef8	blr	x9
000000000046cefc	ldrsb	w8, [sp, #0x27]
000000000046cf00	tbnz	w8, #0x1f, 0x46cf40
000000000046cf04	and	w8, w8, #0xff
000000000046cf08	cmp	w8, #0x4
000000000046cf0c	b.eq	0x46cf8c
000000000046cf10	cmp	w8, #0x5
000000000046cf14	b.ne	0x46cfac
000000000046cf18	ldr	w8, [sp, #0x10]
000000000046cf1c	mov	w9, #0x6954
000000000046cf20	movk	w9, #0x6c74, lsl #16
000000000046cf24	eor	w8, w8, w9
000000000046cf28	ldrb	w9, [sp, #0x14]
000000000046cf2c	mov	w10, #0x65
000000000046cf30	eor	w9, w9, w10
000000000046cf34	orr	w8, w8, w9
000000000046cf38	cbnz	w8, 0x46cfa4
000000000046cf3c	b	0x46cfec
000000000046cf40	ldr	x8, [sp, #0x18]
000000000046cf44	cmp	x8, #0x4
000000000046cf48	b.eq	0x46cf84
000000000046cf4c	cmp	x8, #0x5
000000000046cf50	b.ne	0x46cfa4
000000000046cf54	ldr	x9, [sp, #0x10]
000000000046cf58	ldr	w10, [x9]
000000000046cf5c	mov	w11, #0x6954
000000000046cf60	movk	w11, #0x6c74, lsl #16
000000000046cf64	eor	w10, w10, w11
000000000046cf68	ldrb	w9, [x9, #0x4]
000000000046cf6c	mov	w11, #0x65
000000000046cf70	eor	w9, w9, w11
000000000046cf74	orr	w9, w10, w9
000000000046cf78	cbz	w9, 0x46cfec
000000000046cf7c	cmp	x8, #0x4
000000000046cf80	b.ne	0x46cfa4
000000000046cf84	ldr	x8, [sp, #0x10]
000000000046cf88	b	0x46cf90
000000000046cf8c	add	x8, sp, #0x10
000000000046cf90	ldr	w8, [x8]
000000000046cf94	mov	w9, #0x654d
000000000046cf98	movk	w9, #0x756e, lsl #16
000000000046cf9c	cmp	w8, w9
000000000046cfa0	b.eq	0x46cfb4
000000000046cfa4	mov	w19, #0x0
000000000046cfa8	b	0x46d1c8
000000000046cfac	mov	w19, #0x0
000000000046cfb0	b	0x46d1d8
000000000046cfb4	mov	x8, sp
000000000046cfb8	mov	x0, x20
000000000046cfbc	bl	__ZN14ToolbarContext7XMLMenu20SCreateAndInitializeERKN5boost10shared_ptrI11LiteXMLNodeEE
000000000046cfc0	ldp	x9, x8, [x19, #0x138]
000000000046cfc4	cmp	x9, x8
000000000046cfc8	b.hs	0x46d024
000000000046cfcc	ldr	x8, [sp]
000000000046cfd0	str	x8, [x9]
000000000046cfd4	ldr	x8, [sp, #0x8]
000000000046cfd8	str	x8, [x9, #0x8]
000000000046cfdc	stp	xzr, xzr, [sp]
000000000046cfe0	add	x8, x9, #0x10
000000000046cfe4	str	x8, [x19, #0x138]
000000000046cfe8	b	0x46d1b8
000000000046cfec	mov	x8, sp
000000000046cff0	mov	x0, x20
000000000046cff4	bl	__ZN14ToolbarContext5Title7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE
000000000046cff8	ldp	x9, x8, [x19, #0x120]
000000000046cffc	cmp	x9, x8
000000000046d000	b.hs	0x46d0c8
000000000046d004	ldr	x8, [sp]
000000000046d008	str	x8, [x9]
000000000046d00c	ldr	x8, [sp, #0x8]
000000000046d010	str	x8, [x9, #0x8]
000000000046d014	stp	xzr, xzr, [sp]
000000000046d018	add	x8, x9, #0x10
000000000046d01c	str	x8, [x19, #0x120]
000000000046d020	b	0x46d1b8
000000000046d024	add	x0, x19, #0x130
000000000046d028	ldr	x10, [x0]
000000000046d02c	sub	x9, x9, x10
000000000046d030	asr	x20, x9, #4
000000000046d034	add	x9, x20, #0x1
000000000046d038	lsr	x11, x9, #60
000000000046d03c	cbnz	x11, 0x46d1ec
000000000046d040	add	x0, x19, #0x140
000000000046d044	mov	x11, #0x7ffffffffffffff0
000000000046d048	sub	x8, x8, x10
000000000046d04c	asr	x10, x8, #3
000000000046d050	cmp	x10, x9
000000000046d054	csel	x9, x10, x9, hi
000000000046d058	cmp	x8, x11
000000000046d05c	mov	x8, #0xfffffffffffffff
000000000046d060	csel	x1, x9, x8, lo
000000000046d064	str	x0, [sp, #0x48]
000000000046d068	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN5boost10shared_ptrIN14ToolbarContext7XMLMenuEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
000000000046d06c	add	x8, x0, x20, lsl #4
000000000046d070	add	x9, x0, x1, lsl #4
000000000046d074	str	x9, [sp, #0x40]
000000000046d078	ldr	x9, [sp]
000000000046d07c	str	x9, [x8]
000000000046d080	ldr	x9, [sp, #0x8]
000000000046d084	str	x9, [x8, #0x8]
000000000046d088	stp	xzr, xzr, [sp]
000000000046d08c	add	x10, x8, #0x10
000000000046d090	str	x10, [sp, #0x38]
000000000046d094	ldp	x11, x9, [x19, #0x130]
000000000046d098	cmp	x9, x11
000000000046d09c	b.eq	0x46d16c
000000000046d0a0	ldr	x10, [x9, #-0x10]!
000000000046d0a4	str	x10, [x8, #-0x10]!
000000000046d0a8	ldr	x10, [x9, #0x8]
000000000046d0ac	str	x10, [x8, #0x8]
000000000046d0b0	stp	xzr, xzr, [x9]
000000000046d0b4	cmp	x9, x11
000000000046d0b8	b.ne	0x46d0a0
000000000046d0bc	ldp	x11, x9, [x19, #0x130]
000000000046d0c0	ldr	x10, [sp, #0x38]
000000000046d0c4	b	0x46d170
000000000046d0c8	add	x0, x19, #0x118
000000000046d0cc	ldr	x10, [x0]
000000000046d0d0	sub	x9, x9, x10
000000000046d0d4	asr	x20, x9, #4
000000000046d0d8	add	x9, x20, #0x1
000000000046d0dc	lsr	x11, x9, #60
000000000046d0e0	cbnz	x11, 0x46d1f4
000000000046d0e4	add	x0, x19, #0x128
000000000046d0e8	mov	x11, #0x7ffffffffffffff0
000000000046d0ec	sub	x8, x8, x10
000000000046d0f0	asr	x10, x8, #3
000000000046d0f4	cmp	x10, x9
000000000046d0f8	csel	x9, x10, x9, hi
000000000046d0fc	cmp	x8, x11
000000000046d100	mov	x8, #0xfffffffffffffff
000000000046d104	csel	x1, x9, x8, lo
000000000046d108	str	x0, [sp, #0x48]
000000000046d10c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN5boost10shared_ptrIN14ToolbarContext5TitleEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
000000000046d110	add	x8, x0, x20, lsl #4
000000000046d114	add	x9, x0, x1, lsl #4
000000000046d118	str	x9, [sp, #0x40]
000000000046d11c	ldr	x9, [sp]
000000000046d120	str	x9, [x8]
000000000046d124	ldr	x9, [sp, #0x8]
000000000046d128	str	x9, [x8, #0x8]
000000000046d12c	stp	xzr, xzr, [sp]
000000000046d130	add	x10, x8, #0x10
000000000046d134	str	x10, [sp, #0x38]
000000000046d138	ldp	x11, x9, [x19, #0x118]
000000000046d13c	cmp	x9, x11
000000000046d140	b.eq	0x46d194
000000000046d144	ldr	x10, [x9, #-0x10]!
000000000046d148	str	x10, [x8, #-0x10]!
000000000046d14c	ldr	x10, [x9, #0x8]
000000000046d150	str	x10, [x8, #0x8]
000000000046d154	stp	xzr, xzr, [x9]
000000000046d158	cmp	x9, x11
000000000046d15c	b.ne	0x46d144
000000000046d160	ldp	x11, x9, [x19, #0x118]
000000000046d164	ldr	x10, [sp, #0x38]
000000000046d168	b	0x46d198
000000000046d16c	mov	x11, x9
000000000046d170	stp	x8, x10, [x19, #0x130]
000000000046d174	ldr	x8, [x19, #0x140]
000000000046d178	ldr	x10, [sp, #0x40]
000000000046d17c	str	x10, [x19, #0x140]
000000000046d180	stp	x9, x8, [sp, #0x38]
000000000046d184	stp	x11, x11, [sp, #0x28]
000000000046d188	add	x0, sp, #0x28
000000000046d18c	bl	__ZNSt3__114__split_bufferIN5boost10shared_ptrIN14ToolbarContext7XMLMenuEEERNS_9allocatorIS5_EEED2Ev
000000000046d190	b	0x46d1b8
000000000046d194	mov	x11, x9
000000000046d198	stp	x8, x10, [x19, #0x118]
000000000046d19c	ldr	x8, [x19, #0x128]
000000000046d1a0	ldr	x10, [sp, #0x40]
000000000046d1a4	str	x10, [x19, #0x128]
000000000046d1a8	stp	x9, x8, [sp, #0x38]
000000000046d1ac	stp	x11, x11, [sp, #0x28]
000000000046d1b0	add	x0, sp, #0x28
000000000046d1b4	bl	__ZNSt3__114__split_bufferIN5boost10shared_ptrIN14ToolbarContext5TitleEEERNS_9allocatorIS5_EEED2Ev
000000000046d1b8	mov	x8, sp
000000000046d1bc	add	x0, x8, #0x8
000000000046d1c0	bl	__ZN5boost6detail12shared_countD2Ev
000000000046d1c4	mov	w19, #0x1
000000000046d1c8	ldrsb	w8, [sp, #0x27]
000000000046d1cc	tbz	w8, #0x1f, 0x46d1d8
000000000046d1d0	ldr	x0, [sp, #0x10]
000000000046d1d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046d1d8	mov	x0, x19
000000000046d1dc	ldp	x29, x30, [sp, #0x60]
000000000046d1e0	ldp	x20, x19, [sp, #0x50]
000000000046d1e4	add	sp, sp, #0x70
000000000046d1e8	ret
000000000046d1ec	bl	__ZNKSt3__16vectorIN5boost10shared_ptrIN14ToolbarContext7XMLMenuEEENS_9allocatorIS5_EEE20__throw_length_errorB8ue170006Ev
000000000046d1f0	b	0x46d1f8
000000000046d1f4	bl	__ZNKSt3__16vectorIN5boost10shared_ptrIN14ToolbarContext5TitleEEENS_9allocatorIS5_EEE20__throw_length_errorB8ue170006Ev
000000000046d1f8	brk	#0x1
000000000046d1fc	b	0x46d204
000000000046d200	b	0x46d218
000000000046d204	mov	x19, x0
000000000046d208	mov	x8, sp
000000000046d20c	add	x0, x8, #0x8
000000000046d210	bl	__ZN5boost6detail12shared_countD2Ev
000000000046d214	b	0x46d21c
000000000046d218	mov	x19, x0
000000000046d21c	ldrsb	w8, [sp, #0x27]
000000000046d220	tbz	w8, #0x1f, 0x46d22c
000000000046d224	ldr	x0, [sp, #0x10]
000000000046d228	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046d22c	mov	x0, x19
000000000046d230	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::XMLToolbarButton::SCreate(boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN11XMLToolbars16XMLToolbarButton7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：208 行

```asm
00000000003578d0	stp	x22, x21, [sp, #-0x30]!
00000000003578d4	stp	x20, x19, [sp, #0x10]
00000000003578d8	stp	x29, x30, [sp, #0x20]
00000000003578dc	add	x29, sp, #0x20
00000000003578e0	mov	x20, x0
00000000003578e4	mov	x19, x8
00000000003578e8	mov	w0, #0x180
00000000003578ec	bl	0x5759bc ; symbol stub for: __Znwm
00000000003578f0	mov	x21, x0
00000000003578f4	bl	__ZN11XMLToolbars16XMLToolbarButtonC2Ev
00000000003578f8	adrp	x8, 840 ; 0x69f000
00000000003578fc	add	x8, x8, #0x9d0
0000000000357900	add	x9, x8, #0x10
0000000000357904	str	x9, [x21]
0000000000357908	add	x8, x8, #0xb8
000000000035790c	str	x8, [x21, #0x38]
0000000000357910	add	x8, x21, #0x170
0000000000357914	stp	xzr, xzr, [x21, #0x170]
0000000000357918	str	x8, [x21, #0x168]
000000000035791c	mov	x0, x19
0000000000357920	mov	x1, x21
0000000000357924	bl	__ZN5boost10shared_ptrIN11XMLToolbars14XMLToolbarItemEEC2INS1_16XMLToolbarButtonEEEPT_
0000000000357928	ldr	x0, [x19]
000000000035792c	ldr	x8, [x0]
0000000000357930	ldr	x8, [x8, #0x20]
0000000000357934	mov	x1, x20
0000000000357938	blr	x8
000000000035793c	ldp	x29, x30, [sp, #0x20]
0000000000357940	ldp	x20, x19, [sp, #0x10]
0000000000357944	ldp	x22, x21, [sp], #0x30
0000000000357948	ret
000000000035794c	mov	x20, x0
0000000000357950	add	x0, x19, #0x8
0000000000357954	bl	__ZN5boost6detail12shared_countD2Ev
0000000000357958	b	0x357968
000000000035795c	mov	x20, x0
0000000000357960	mov	x0, x21
0000000000357964	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000357968	mov	x0, x20
000000000035796c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDXMLToolbarWidgetController initWithWidgetModel:toolbarModel:frame:]:
0000000000357970	sub	sp, sp, #0x70
0000000000357974	stp	d11, d10, [sp, #0x10]
0000000000357978	stp	d9, d8, [sp, #0x20]
000000000035797c	stp	x24, x23, [sp, #0x30]
0000000000357980	stp	x22, x21, [sp, #0x40]
0000000000357984	stp	x20, x19, [sp, #0x50]
0000000000357988	stp	x29, x30, [sp, #0x60]
000000000035798c	add	x29, sp, #0x60
0000000000357990	fmov	d8, d3
0000000000357994	fmov	d9, d2
0000000000357998	fmov	d10, d1
000000000035799c	fmov	d11, d0
00000000003579a0	mov	x21, x3
00000000003579a4	mov	x22, x2
00000000003579a8	mov	x19, x0
00000000003579ac	adrp	x8, 881 ; 0x6c8000
00000000003579b0	ldr	x0, [x8, #0x808] ; Objc class ref: bad class ref
00000000003579b4	bl	_objc_msgSend$baseBundle
00000000003579b8	mov	x29, x29
00000000003579bc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003579c0	mov	x20, x0
00000000003579c4	adrp	x8, 881 ; 0x6c8000
00000000003579c8	ldr	x8, [x8, #0xd88] ; Objc class ref: bad class ref
00000000003579cc	stp	x19, x8, [sp]
00000000003579d0	adrp	x8, 879 ; 0x6c6000
00000000003579d4	ldr	x1, [x8, #0x108]
00000000003579d8	mov	x0, sp
00000000003579dc	mov	x2, #0x0
00000000003579e0	mov	x3, x20
00000000003579e4	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
00000000003579e8	mov	x19, x0
00000000003579ec	mov	x0, x20
00000000003579f0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003579f4	cbz	x19, 0x357b30
00000000003579f8	adrp	x8, 882 ; 0x6c9000
00000000003579fc	ldrsw	x8, [x8, #0x5c]
0000000000357a00	add	x20, x19, x8
0000000000357a04	mov	x0, x20
0000000000357a08	mov	x1, x22
0000000000357a0c	bl	__ZN5boost10shared_ptrIN11XMLToolbars14XMLToolbarItemEEaSERKS3_
0000000000357a10	adrp	x8, 882 ; 0x6c9000
0000000000357a14	ldrsw	x8, [x8, #0x60]
0000000000357a18	str	x21, [x19, x8]
0000000000357a1c	ldr	x0, [x20]
0000000000357a20	cbz	x0, 0x357a5c
0000000000357a24	adrp	x1, 849 ; 0x6a8000
0000000000357a28	add	x1, x1, #0xf60
0000000000357a2c	adrp	x2, 840 ; 0x69f000
0000000000357a30	add	x2, x2, #0x9b8
0000000000357a34	mov	x3, #0x0
0000000000357a38	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000357a3c	mov	x21, x0
0000000000357a40	adrp	x8, 882 ; 0x6c9000
0000000000357a44	ldrsw	x8, [x8, #0x64]
0000000000357a48	str	x0, [x19, x8]
0000000000357a4c	ldr	x22, [x20]
0000000000357a50	cbnz	x22, 0x357a74
0000000000357a54	cbnz	x21, 0x357ab4
0000000000357a58	b	0x357ae8
0000000000357a5c	adrp	x8, 882 ; 0x6c9000
0000000000357a60	ldrsw	x8, [x8, #0x64]
0000000000357a64	str	xzr, [x19, x8]
0000000000357a68	ldr	x22, [x20]
0000000000357a6c	cbz	x22, 0x357ae8
0000000000357a70	mov	x21, #0x0
0000000000357a74	adrp	x24, 849 ; 0x6a8000
0000000000357a78	add	x24, x24, #0xf60
0000000000357a7c	adrp	x2, 849 ; 0x6a8000
0000000000357a80	add	x2, x2, #0xfb0
0000000000357a84	mov	x0, x22
0000000000357a88	mov	x1, x24
0000000000357a8c	mov	x3, #0x0
0000000000357a90	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000357a94	mov	x23, x0
0000000000357a98	adrp	x2, 816 ; 0x687000
0000000000357a9c	add	x2, x2, #0x5a0
0000000000357aa0	mov	x0, x22
0000000000357aa4	mov	x1, x24
0000000000357aa8	mov	x3, #0x0
0000000000357aac	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000357ab0	cbz	x21, 0x357ac4
0000000000357ab4	mov	x0, x19
0000000000357ab8	mov	x2, x21
0000000000357abc	bl	"_objc_msgSend$buildButtonFromModel:"
0000000000357ac0	b	0x357ae8
0000000000357ac4	cbz	x23, 0x357ad8
0000000000357ac8	mov	x0, x19
0000000000357acc	mov	x2, x23
0000000000357ad0	bl	"_objc_msgSend$buildSeparatorFromModel:"
0000000000357ad4	b	0x357ae8
0000000000357ad8	mov	x2, x0
0000000000357adc	cbz	x0, 0x357ae8
0000000000357ae0	mov	x0, x19
0000000000357ae4	bl	"_objc_msgSend$buildBannerFromModel:"
0000000000357ae8	ldr	x8, [x20]
0000000000357aec	add	x2, x8, #0x38
0000000000357af0	mov	x0, x19
0000000000357af4	bl	"_objc_msgSend$updateState:"
0000000000357af8	mov	x0, x19
0000000000357afc	bl	_objc_msgSend$view
0000000000357b00	mov	x29, x29
0000000000357b04	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000357b08	mov	x21, x0
0000000000357b0c	fmov	d0, d11
0000000000357b10	fmov	d1, d10
0000000000357b14	fmov	d2, d9
0000000000357b18	fmov	d3, d8
0000000000357b1c	bl	"_objc_msgSend$setFrame:"
0000000000357b20	mov	x0, x21
0000000000357b24	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000357b28	mov	x0, x19
0000000000357b2c	bl	_objc_msgSend$updateTooltip
0000000000357b30	mov	x0, x19
0000000000357b34	ldp	x29, x30, [sp, #0x60]
0000000000357b38	ldp	x20, x19, [sp, #0x50]
0000000000357b3c	ldp	x22, x21, [sp, #0x40]
0000000000357b40	ldp	x24, x23, [sp, #0x30]
0000000000357b44	ldp	d9, d8, [sp, #0x20]
0000000000357b48	ldp	d11, d10, [sp, #0x10]
0000000000357b4c	add	sp, sp, #0x70
0000000000357b50	ret
0000000000357b54	mov	x20, x0
0000000000357b58	mov	x0, x21
0000000000357b5c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000357b60	b	0x357b74
0000000000357b64	mov	x19, x20
0000000000357b68	b	0x357b70
0000000000357b6c	b	0x357b70
0000000000357b70	mov	x20, x0
0000000000357b74	mov	x0, x19
0000000000357b78	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000357b7c	mov	x0, x20
0000000000357b80	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDXMLToolbarWidgetController dealloc]:
0000000000357b84	sub	sp, sp, #0x40
0000000000357b88	stp	x20, x19, [sp, #0x20]
0000000000357b8c	stp	x29, x30, [sp, #0x30]
0000000000357b90	add	x29, sp, #0x30
0000000000357b94	mov	x19, x0
0000000000357b98	adrp	x8, 882 ; 0x6c9000
0000000000357b9c	ldrsw	x8, [x8, #0x64]
0000000000357ba0	ldr	x0, [x0, x8]
0000000000357ba4	cbz	x0, 0x357bb0
0000000000357ba8	mov	x1, x19
0000000000357bac	bl	__ZN19MToolbarButtonModel22RemoveWidgetControllerEP28CDXMLToolbarWidgetController
0000000000357bb0	adrp	x8, 881 ; 0x6c8000
0000000000357bb4	ldr	x8, [x8, #0xd88] ; Objc class ref: bad class ref
0000000000357bb8	stp	x19, x8, [sp, #0x10]
0000000000357bbc	adrp	x8, 878 ; 0x6c5000
0000000000357bc0	ldr	x1, [x8, #0x7a8]
0000000000357bc4	add	x0, sp, #0x10
0000000000357bc8	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
0000000000357bcc	ldp	x29, x30, [sp, #0x30]
0000000000357bd0	ldp	x20, x19, [sp, #0x20]
0000000000357bd4	add	sp, sp, #0x40
0000000000357bd8	ret
0000000000357bdc	mov	x20, x0
0000000000357be0	adrp	x8, 881 ; 0x6c8000
0000000000357be4	ldr	x8, [x8, #0xd88] ; Objc class ref: bad class ref
0000000000357be8	stp	x19, x8, [sp]
0000000000357bec	adrp	x8, 878 ; 0x6c5000
0000000000357bf0	ldr	x1, [x8, #0x7a8]
0000000000357bf4	mov	x0, sp
0000000000357bf8	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
0000000000357bfc	mov	x0, x20
0000000000357c00	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
0000000000357c04	bl	___clang_call_terminate
```

### `XMLToolbars::XMLToolbarItem::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11XMLToolbars14XMLToolbarItem11SetPropertyERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：202 行

```asm
000000000046b8dc	stp	x22, x21, [sp, #-0x30]!
000000000046b8e0	stp	x20, x19, [sp, #0x10]
000000000046b8e4	stp	x29, x30, [sp, #0x20]
000000000046b8e8	add	x29, sp, #0x20
000000000046b8ec	mov	x20, x2
000000000046b8f0	mov	x21, x1
000000000046b8f4	mov	x19, x0
000000000046b8f8	bl	__ZN14XMLBasedObject11SetPropertyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000046b8fc	tbnz	w0, #0x0, 0x46bbc0
000000000046b900	ldrsb	w9, [x21, #0x17]
000000000046b904	and	w8, w9, #0xff
000000000046b908	tbnz	w9, #0x1f, 0x46b958
000000000046b90c	sub	w9, w8, #0x3
000000000046b910	cmp	w9, #0x8
000000000046b914	b.hi	0x46bb08
000000000046b918	adrp	x10, 304 ; 0x59b000
000000000046b91c	add	x10, x10, #0x925
000000000046b920	adr	x11, #20
000000000046b924	ldrb	w12, [x10, x9]
000000000046b928	add	x11, x11, x12, lsl #2
000000000046b92c	mov	x9, x21
000000000046b930	br	x11
000000000046b934	ldrh	w8, [x21]
000000000046b938	mov	w9, #0x6f72
000000000046b93c	eor	w8, w8, w9
000000000046b940	ldrb	w9, [x21, #0x2]
000000000046b944	mov	w10, #0x77
000000000046b948	eor	w9, w9, w10
000000000046b94c	orr	w8, w8, w9
000000000046b950	cbnz	w8, 0x46bb08
000000000046b954	b	0x46bb9c
000000000046b958	ldr	x9, [x21, #0x8]
000000000046b95c	cmp	x9, #0x3
000000000046b960	b.ne	0x46b988
000000000046b964	ldr	x10, [x21]
000000000046b968	ldrh	w11, [x10]
000000000046b96c	mov	w12, #0x6f72
000000000046b970	eor	w11, w11, w12
000000000046b974	ldrb	w10, [x10, #0x2]
000000000046b978	mov	w12, #0x77
000000000046b97c	eor	w10, w10, w12
000000000046b980	orr	w10, w11, w10
000000000046b984	cbz	w10, 0x46bb9c
000000000046b988	cmp	x9, #0x6
000000000046b98c	b.ne	0x46b9fc
000000000046b990	ldr	x9, [x21]
000000000046b994	ldr	w10, [x9]
000000000046b998	mov	w11, #0x6f63
000000000046b99c	movk	w11, #0x756c, lsl #16
000000000046b9a0	eor	w10, w10, w11
000000000046b9a4	ldrh	w9, [x9, #0x4]
000000000046b9a8	mov	w11, #0x6e6d
000000000046b9ac	eor	w9, w9, w11
000000000046b9b0	orr	w9, w10, w9
000000000046b9b4	cbz	w9, 0x46bb78
000000000046b9b8	ldr	x9, [x21, #0x8]
000000000046b9bc	cmp	x9, #0x6
000000000046b9c0	b.ne	0x46b9fc
000000000046b9c4	ldr	x10, [x21]
000000000046b9c8	ldr	w11, [x10]
000000000046b9cc	mov	w12, #0x6568
000000000046b9d0	movk	w12, #0x6769, lsl #16
000000000046b9d4	eor	w11, w11, w12
000000000046b9d8	ldrh	w10, [x10, #0x4]
000000000046b9dc	mov	w12, #0x7468
000000000046b9e0	eor	w10, w10, w12
000000000046b9e4	orr	w10, w11, w10
000000000046b9e8	cbz	w10, 0x46ba88
000000000046b9ec	tbnz	w8, #0x7, 0x46b9fc
000000000046b9f0	cmp	w8, #0x5
000000000046b9f4	b.eq	0x46ba98
000000000046b9f8	b	0x46bb08
000000000046b9fc	cmp	x9, #0x5
000000000046ba00	b.ne	0x46bac4
000000000046ba04	ldr	x8, [x21]
000000000046ba08	ldr	w9, [x8]
000000000046ba0c	mov	w10, #0x6977
000000000046ba10	movk	w10, #0x7464, lsl #16
000000000046ba14	eor	w9, w9, w10
000000000046ba18	ldrb	w8, [x8, #0x4]
000000000046ba1c	mov	w10, #0x68
000000000046ba20	eor	w8, w8, w10
000000000046ba24	orr	w8, w9, w8
000000000046ba28	cbnz	w8, 0x46bac0
000000000046ba2c	b	0x46bb8c
000000000046ba30	ldr	w9, [x21]
000000000046ba34	mov	w10, #0x6f63
000000000046ba38	movk	w10, #0x756c, lsl #16
000000000046ba3c	eor	w9, w9, w10
000000000046ba40	ldrh	w10, [x21, #0x4]
000000000046ba44	mov	w11, #0x6e6d
000000000046ba48	eor	w10, w10, w11
000000000046ba4c	orr	w9, w9, w10
000000000046ba50	cbz	w9, 0x46bb78
000000000046ba54	cmp	w8, #0x5
000000000046ba58	b.eq	0x46ba98
000000000046ba5c	cmp	w8, #0x6
000000000046ba60	b.ne	0x46bb08
000000000046ba64	ldr	w8, [x21]
000000000046ba68	mov	w9, #0x6568
000000000046ba6c	movk	w9, #0x6769, lsl #16
000000000046ba70	eor	w8, w8, w9
000000000046ba74	ldrh	w9, [x21, #0x4]
000000000046ba78	mov	w10, #0x7468
000000000046ba7c	eor	w9, w9, w10
000000000046ba80	orr	w8, w8, w9
000000000046ba84	cbnz	w8, 0x46bb08
000000000046ba88	mov	x0, x20
000000000046ba8c	bl	__ZN14XMLBasedObject10ValueToIntERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000046ba90	str	w0, [x19, #0x78]
000000000046ba94	b	0x46bbc0
000000000046ba98	ldr	w9, [x21]
000000000046ba9c	mov	w10, #0x6977
000000000046baa0	movk	w10, #0x7464, lsl #16
000000000046baa4	eor	w9, w9, w10
000000000046baa8	ldrb	w10, [x21, #0x4]
000000000046baac	mov	w11, #0x68
000000000046bab0	eor	w10, w10, w11
000000000046bab4	orr	w9, w9, w10
000000000046bab8	cbz	w9, 0x46bb8c
000000000046babc	tbz	w8, #0x7, 0x46bb08
000000000046bac0	ldr	x9, [x21, #0x8]
000000000046bac4	cmp	x9, #0xb
000000000046bac8	b.ne	0x46bb08
000000000046bacc	ldr	x9, [x21]
000000000046bad0	ldr	x8, [x9]
000000000046bad4	mov	x10, #0x6f72
000000000046bad8	movk	x10, #0x5677, lsl #16
000000000046badc	movk	x10, #0x7265, lsl #32
000000000046bae0	movk	x10, #0x6974, lsl #48
000000000046bae4	eor	x8, x8, x10
000000000046bae8	ldur	x9, [x9, #0x3]
000000000046baec	mov	x10, #0x6556
000000000046baf0	movk	x10, #0x7472, lsl #16
000000000046baf4	movk	x10, #0x6369, lsl #32
000000000046baf8	movk	x10, #0x6c61, lsl #48
000000000046bafc	eor	x9, x9, x10
000000000046bb00	orr	x8, x8, x9
000000000046bb04	cbz	x8, 0x46bbb0
000000000046bb08	adrp	x1, 457 ; 0x634000
000000000046bb0c	add	x1, x1, #0x5e7 ; literal pool for: "columnVertical"
000000000046bb10	mov	x0, x21
000000000046bb14	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000046bb18	cbz	w0, 0x46bb30
000000000046bb1c	mov	x0, x20
000000000046bb20	bl	__ZN14XMLBasedObject10ValueToIntERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000046bb24	sub	w8, w0, #0x1
000000000046bb28	str	w8, [x19, #0x84]
000000000046bb2c	b	0x46bbc0
000000000046bb30	adrp	x1, 457 ; 0x634000
000000000046bb34	add	x1, x1, #0x5f6 ; literal pool for: "heightVertical"
000000000046bb38	mov	x0, x21
000000000046bb3c	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000046bb40	cbz	w0, 0x46bb54
000000000046bb44	mov	x0, x20
000000000046bb48	bl	__ZN14XMLBasedObject10ValueToIntERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000046bb4c	str	w0, [x19, #0x88]
000000000046bb50	b	0x46bbc0
000000000046bb54	adrp	x1, 457 ; 0x634000
000000000046bb58	add	x1, x1, #0x605 ; literal pool for: "widthVertical"
000000000046bb5c	mov	x0, x21
000000000046bb60	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000046bb64	cbz	w0, 0x46bbd4
000000000046bb68	mov	x0, x20
000000000046bb6c	bl	__ZN14XMLBasedObject10ValueToIntERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000046bb70	str	w0, [x19, #0x8c]
000000000046bb74	b	0x46bbc0
000000000046bb78	mov	x0, x20
000000000046bb7c	bl	__ZN14XMLBasedObject10ValueToIntERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000046bb80	sub	w8, w0, #0x1
000000000046bb84	str	w8, [x19, #0x74]
000000000046bb88	b	0x46bbc0
000000000046bb8c	mov	x0, x20
000000000046bb90	bl	__ZN14XMLBasedObject10ValueToIntERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000046bb94	str	w0, [x19, #0x7c]
000000000046bb98	b	0x46bbc0
000000000046bb9c	mov	x0, x20
000000000046bba0	bl	__ZN14XMLBasedObject10ValueToIntERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000046bba4	sub	w8, w0, #0x1
000000000046bba8	str	w8, [x19, #0x70]
000000000046bbac	b	0x46bbc0
000000000046bbb0	mov	x0, x20
000000000046bbb4	bl	__ZN14XMLBasedObject10ValueToIntERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000046bbb8	sub	w8, w0, #0x1
000000000046bbbc	str	w8, [x19, #0x80]
000000000046bbc0	mov	w0, #0x1
000000000046bbc4	ldp	x29, x30, [sp, #0x20]
000000000046bbc8	ldp	x20, x19, [sp, #0x10]
000000000046bbcc	ldp	x22, x21, [sp], #0x30
000000000046bbd0	ret
000000000046bbd4	adrp	x1, 434 ; 0x61d000
000000000046bbd8	add	x1, x1, #0xa6f ; literal pool for: "platformSpecific"
000000000046bbdc	mov	x0, x21
000000000046bbe0	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000046bbe4	cbz	w0, 0x46bbc4
000000000046bbe8	adrp	x0, 441 ; 0x624000
000000000046bbec	add	x0, x0, #0x2d2 ; literal pool for: "Windows"
000000000046bbf0	mov	x1, x20
000000000046bbf4	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbPKT_RKNS_12basic_stringIS5_T0_T1_EE
000000000046bbf8	cbz	w0, 0x46bbc0
000000000046bbfc	strb	wzr, [x19, #0x90]
000000000046bc00	b	0x46bbc0
```

### `XMLToolbars::XMLButtonWrapper::FireNthCommand(__CFString const*, int)`

- **符号原名**：`__ZN11XMLToolbars16XMLButtonWrapper14FireNthCommandEPK10__CFStringi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：178 行

```asm
000000000046d6c0	sub	sp, sp, #0xb0
000000000046d6c4	stp	x28, x27, [sp, #0x50]
000000000046d6c8	stp	x26, x25, [sp, #0x60]
000000000046d6cc	stp	x24, x23, [sp, #0x70]
000000000046d6d0	stp	x22, x21, [sp, #0x80]
000000000046d6d4	stp	x20, x19, [sp, #0x90]
000000000046d6d8	stp	x29, x30, [sp, #0xa0]
000000000046d6dc	add	x29, sp, #0xa0
000000000046d6e0	mov	x23, x2
000000000046d6e4	mov	x20, x1
000000000046d6e8	mov	x21, x0
000000000046d6ec	add	x19, sp, #0x30
000000000046d6f0	add	x8, sp, #0x30
000000000046d6f4	bl	__ZNK11XMLToolbars16XMLButtonWrapper18GetAppropriateMenuEv
000000000046d6f8	ldr	x27, [sp, #0x30]
000000000046d6fc	cbz	x27, 0x46d904
000000000046d700	cmn	w23, #0x1
000000000046d704	b.eq	0x46d8f0
000000000046d708	ldp	x28, x8, [x27, #0x48]
000000000046d70c	mov	w22, #0x1
000000000046d710	cmp	x28, x8
000000000046d714	b.eq	0x46d824
000000000046d718	str	x20, [sp, #0x8]
000000000046d71c	mov	w26, #0x0
000000000046d720	add	x8, sp, #0x20
000000000046d724	add	x20, x8, #0x8
000000000046d728	add	x8, sp, #0x40
000000000046d72c	add	x24, x8, #0x8
000000000046d730	add	x8, sp, #0x10
000000000046d734	add	x25, x8, #0x8
000000000046d738	ldr	x8, [x28]
000000000046d73c	str	x8, [sp, #0x20]
000000000046d740	ldr	x9, [x28, #0x8]
000000000046d744	str	x9, [sp, #0x28]
000000000046d748	cbz	x9, 0x46d754
000000000046d74c	add	x9, x9, #0x8
000000000046d750	ldadd	w22, w9, [x9]
000000000046d754	cbz	x8, 0x46d7e4
000000000046d758	ldrsb	w9, [x8, #0xbf]
000000000046d75c	tbnz	w9, #0x1f, 0x46d76c
000000000046d760	and	x9, x9, #0xff
000000000046d764	cbnz	x9, 0x46d774
000000000046d768	b	0x46d7ac
000000000046d76c	ldr	x9, [x8, #0xb0]
000000000046d770	cbz	x9, 0x46d7ac
000000000046d774	add	x0, x8, #0xa8
000000000046d778	add	x8, sp, #0x10
000000000046d77c	bl	__ZN14ToolbarContext7Context17SGetMenuItemForIDERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000046d780	ldp	x8, x9, [sp, #0x10]
000000000046d784	stp	xzr, xzr, [sp, #0x10]
000000000046d788	ldp	x10, x11, [sp, #0x20]
000000000046d78c	stp	x8, x9, [sp, #0x20]
000000000046d790	stp	x10, x11, [sp, #0x40]
000000000046d794	mov	x0, x24
000000000046d798	bl	__ZN5boost6detail12shared_countD2Ev
000000000046d79c	mov	x0, x25
000000000046d7a0	bl	__ZN5boost6detail12shared_countD2Ev
000000000046d7a4	ldr	x8, [sp, #0x20]
000000000046d7a8	cbz	x8, 0x46d7e4
000000000046d7ac	add	x0, x8, #0x38
000000000046d7b0	mov	w1, #0x2
000000000046d7b4	bl	__ZNK14ToolbarContext14StatusListener15GetDataSourceIDENS_14DataSourceTypeE
000000000046d7b8	cbz	w0, 0x46d7ec
000000000046d7bc	bl	__ZN14ToolbarContext17StatusBroadcaster22SGetSourcedStringArrayEj
000000000046d7c0	ldp	x8, x9, [x0]
000000000046d7c4	sub	x9, x9, x8
000000000046d7c8	lsr	x9, x9, #4
000000000046d7cc	mov	w10, #0xaaab
000000000046d7d0	movk	w10, #0xaaaa, lsl #16
000000000046d7d4	madd	w19, w9, w10, w26
000000000046d7d8	cmp	w19, w23
000000000046d7dc	b.ls	0x46d7f8
000000000046d7e0	b	0x46d828
000000000046d7e4	mov	x19, x26
000000000046d7e8	b	0x46d7f8
000000000046d7ec	cmp	w26, w23
000000000046d7f0	b.eq	0x46d864
000000000046d7f4	add	w19, w26, #0x1
000000000046d7f8	mov	x0, x20
000000000046d7fc	bl	__ZN5boost6detail12shared_countD2Ev
000000000046d800	ldr	x8, [x27, #0x50]
000000000046d804	add	x28, x28, #0x10
000000000046d808	mov	x26, x19
000000000046d80c	cmp	x28, x8
000000000046d810	b.ne	0x46d738
000000000046d814	mov	w22, #0x1
000000000046d818	add	x19, sp, #0x30
000000000046d81c	ldr	x20, [sp, #0x8]
000000000046d820	b	0x46d8cc
000000000046d824	b	0x46d8cc
000000000046d828	sub	w9, w23, w26
000000000046d82c	mov	w10, #0x30
000000000046d830	umaddl	x0, w9, w10, x8
000000000046d834	ldr	w21, [x0, #0x4]
000000000046d838	bl	__ZNK14ToolbarContext24DynamicCommandDefinition7GetTextEv
000000000046d83c	mov	x1, x0
000000000046d840	ldr	x8, [sp, #0x20]
000000000046d844	add	x9, x8, #0x38
000000000046d848	cmp	x8, #0x0
000000000046d84c	csel	x3, xzr, x9, eq
000000000046d850	mov	x0, x21
000000000046d854	mov	w2, #0x0
000000000046d858	bl	__ZN14ToolbarContext7Command5SFireEjPK10__CFStringiPKNS_14StatusListenerE
000000000046d85c	mov	w22, #0x1
000000000046d860	b	0x46d8b8
000000000046d864	ldr	x0, [sp, #0x20]
000000000046d868	ldrb	w8, [x0, #0x150]
000000000046d86c	cbz	w8, 0x46d92c
000000000046d870	ldr	x0, [x21, #0x48]
000000000046d874	cbz	x0, 0x46d89c
000000000046d878	adrp	x1, 571 ; 0x6a8000
000000000046d87c	add	x1, x1, #0xf60
000000000046d880	adrp	x2, 571 ; 0x6a8000
000000000046d884	add	x2, x2, #0xf98
000000000046d888	mov	x3, #0x0
000000000046d88c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000046d890	cbz	x0, 0x46d89c
000000000046d894	ldr	w1, [x0, #0x160]
000000000046d898	b	0x46d8a0
000000000046d89c	mov	w1, #0x0
000000000046d8a0	ldr	x8, [x21]
000000000046d8a4	ldr	x8, [x8, #0x60]
000000000046d8a8	mov	w22, #0x1
000000000046d8ac	mov	x0, x21
000000000046d8b0	mov	w2, #0x1
000000000046d8b4	blr	x8
000000000046d8b8	mov	x0, x20
000000000046d8bc	bl	__ZN5boost6detail12shared_countD2Ev
000000000046d8c0	add	x19, sp, #0x30
000000000046d8c4	ldr	x20, [sp, #0x8]
000000000046d8c8	cbz	x21, 0x46d904
000000000046d8cc	mov	x0, x21
000000000046d8d0	bl	0x572950 ; symbol stub for: _CFStringGetLength
000000000046d8d4	cmp	x0, #0x0
000000000046d8d8	cset	w8, eq
000000000046d8dc	orr	w8, w8, w22
000000000046d8e0	tbnz	w8, #0x0, 0x46d904
000000000046d8e4	mov	x0, x21
000000000046d8e8	bl	0x572950 ; symbol stub for: _CFStringGetLength
000000000046d8ec	cbnz	x0, 0x46d8f4
000000000046d8f0	mov	x21, x20
000000000046d8f4	ldr	x0, [sp, #0x30]
000000000046d8f8	mov	x1, x21
000000000046d8fc	mov	w2, #0x0
000000000046d900	bl	__ZNK14ToolbarContext7XMLMenu12FireCommandsEPK10__CFStringi
000000000046d904	add	x0, x19, #0x8
000000000046d908	bl	__ZN5boost6detail12shared_countD2Ev
000000000046d90c	ldp	x29, x30, [sp, #0xa0]
000000000046d910	ldp	x20, x19, [sp, #0x90]
000000000046d914	ldp	x22, x21, [sp, #0x80]
000000000046d918	ldp	x24, x23, [sp, #0x70]
000000000046d91c	ldp	x26, x25, [sp, #0x60]
000000000046d920	ldp	x28, x27, [sp, #0x50]
000000000046d924	add	sp, sp, #0xb0
000000000046d928	ret
000000000046d92c	ldr	x8, [x0]
000000000046d930	ldr	x8, [x8, #0x50]
000000000046d934	blr	x8
000000000046d938	mov	x21, x0
000000000046d93c	ldr	x0, [sp, #0x20]
000000000046d940	mov	x1, x21
000000000046d944	bl	__ZN14ToolbarContext12TextMenuItem11FireCommandEPK10__CFString
000000000046d948	mov	x22, x0
000000000046d94c	b	0x46d8b8
000000000046d950	b	0x46d968
000000000046d954	b	0x46d968
000000000046d958	mov	x19, x0
000000000046d95c	b	0x46d974
000000000046d960	b	0x46d968
000000000046d964	b	0x46d968
000000000046d968	mov	x19, x0
000000000046d96c	mov	x0, x20
000000000046d970	bl	__ZN5boost6detail12shared_countD2Ev
000000000046d974	add	x8, sp, #0x30
000000000046d978	add	x0, x8, #0x8
000000000046d97c	bl	__ZN5boost6detail12shared_countD2Ev
000000000046d980	mov	x0, x19
000000000046d984	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::ToolbarModel::SLinkDynamicSources()`

- **符号原名**：`__ZN11XMLToolbars12ToolbarModel19SLinkDynamicSourcesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：175 行

```asm
00000000004691e8	sub	sp, sp, #0xf0
00000000004691ec	stp	x28, x27, [sp, #0x90]
00000000004691f0	stp	x26, x25, [sp, #0xa0]
00000000004691f4	stp	x24, x23, [sp, #0xb0]
00000000004691f8	stp	x22, x21, [sp, #0xc0]
00000000004691fc	stp	x20, x19, [sp, #0xd0]
0000000000469200	stp	x29, x30, [sp, #0xe0]
0000000000469204	add	x29, sp, #0xe0
0000000000469208	sub	x8, x29, #0x68
000000000046920c	stp	xzr, xzr, [x29, #-0x60]
0000000000469210	add	x8, x8, #0x8
0000000000469214	stur	x8, [x29, #-0x68]
0000000000469218	add	x8, sp, #0x68
000000000046921c	bl	__ZN14ToolbarContext7Context18SGetCurrentContextEv
0000000000469220	ldr	x21, [sp, #0x68]
0000000000469224	cbz	x21, 0x4693e0
0000000000469228	ldp	x28, x8, [x21, #0x40]
000000000046922c	cmp	x28, x8
0000000000469230	b.eq	0x4693e0
0000000000469234	add	x8, sp, #0x30
0000000000469238	add	x20, x8, #0x8
000000000046923c	add	x8, sp, #0x40
0000000000469240	add	x19, x8, #0x8
0000000000469244	adrp	x23, 575 ; 0x6a8000
0000000000469248	add	x23, x23, #0xf60
000000000046924c	adrp	x24, 575 ; 0x6a8000
0000000000469250	add	x24, x24, #0xf98
0000000000469254	ldr	x0, [x28]
0000000000469258	cbz	x0, 0x4693d0
000000000046925c	adrp	x1, 580 ; 0x6ad000
0000000000469260	add	x1, x1, #0x7b0
0000000000469264	adrp	x2, 575 ; 0x6a8000
0000000000469268	add	x2, x2, #0xfc8
000000000046926c	mov	x3, #0x0
0000000000469270	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000469274	cbz	x0, 0x4693d0
0000000000469278	mov	x25, x0
000000000046927c	ldrsb	w8, [x0, #0x1f]
0000000000469280	tbnz	w8, #0x1f, 0x46929c
0000000000469284	add	x8, x25, #0x8
0000000000469288	ldr	q0, [x8]
000000000046928c	ldr	x8, [x8, #0x10]
0000000000469290	str	x8, [sp, #0x60]
0000000000469294	str	q0, [sp, #0x50]
0000000000469298	b	0x4692a8
000000000046929c	ldp	x1, x2, [x25, #0x8]
00000000004692a0	add	x0, sp, #0x50
00000000004692a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004692a8	add	x0, sp, #0x50
00000000004692ac	bl	__ZN14ToolbarContext17StatusBroadcaster21SGetDataSourceFromTagERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000004692b0	mov	x26, x0
00000000004692b4	cbz	w0, 0x4693bc
00000000004692b8	ldp	x21, x8, [x25, #0xd8]
00000000004692bc	cmp	x21, x8
00000000004692c0	b.eq	0x4693bc
00000000004692c4	mov	w22, #0x0
00000000004692c8	ldr	x0, [x21]
00000000004692cc	cbz	x0, 0x4693ac
00000000004692d0	mov	x1, x23
00000000004692d4	mov	x2, x24
00000000004692d8	mov	x3, #0x0
00000000004692dc	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004692e0	cbz	x0, 0x4693ac
00000000004692e4	mov	x27, x0
00000000004692e8	ldr	x8, [x0]
00000000004692ec	ldr	x8, [x8, #0x60]
00000000004692f0	blr	x8
00000000004692f4	bl	__ZN14ToolbarContext7Command16SGetCommandForIDEj
00000000004692f8	cbz	x0, 0x469304
00000000004692fc	str	w26, [x0, #0x40]
0000000000469300	str	w26, [x0, #0x74]
0000000000469304	tbnz	w22, #0x0, 0x4693a8
0000000000469308	add	x8, sp, #0x40
000000000046930c	mov	x0, x27
0000000000469310	bl	__ZNK11XMLToolbars14XMLToolbarItem21GetAppropriateGraphicEv
0000000000469314	ldp	x9, x8, [sp, #0x40]
0000000000469318	stp	x9, x8, [sp, #0x30]
000000000046931c	cbz	x8, 0x46932c
0000000000469320	add	x8, x8, #0x8
0000000000469324	mov	w9, #0x1
0000000000469328	ldadd	w9, w8, [x8]
000000000046932c	add	x1, sp, #0x30
0000000000469330	mov	x0, x26
0000000000469334	bl	__ZN14ToolbarContext17StatusBroadcaster16SSetSourcedImageEjN5boost10shared_ptrINS_7GraphicEEE
0000000000469338	mov	x0, x20
000000000046933c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000469340	ldr	x8, [x27]
0000000000469344	ldr	x9, [x8, #0x68]
0000000000469348	add	x8, sp, #0x18
000000000046934c	mov	x0, x27
0000000000469350	blr	x9
0000000000469354	ldrsb	w8, [sp, #0x2f]
0000000000469358	tbnz	w8, #0x1f, 0x469364
000000000046935c	cbnz	w8, 0x469370
0000000000469360	b	0x4693a0
0000000000469364	ldp	x0, x22, [sp, #0x18]
0000000000469368	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046936c	cbz	x22, 0x4693a0
0000000000469370	ldr	x8, [x27]
0000000000469374	ldr	x9, [x8, #0x68]
0000000000469378	mov	x8, sp
000000000046937c	mov	x0, x27
0000000000469380	blr	x9
0000000000469384	mov	x0, sp
0000000000469388	mov	x1, x26
000000000046938c	bl	__ZN14ToolbarContext7Command24SSetInitialToolForSourceENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEj
0000000000469390	ldrsb	w8, [sp, #0x17]
0000000000469394	tbz	w8, #0x1f, 0x4693a0
0000000000469398	ldr	x0, [sp]
000000000046939c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004693a0	mov	x0, x19
00000000004693a4	bl	__ZN5boost6detail12shared_countD2Ev
00000000004693a8	mov	w22, #0x1
00000000004693ac	add	x21, x21, #0x10
00000000004693b0	ldr	x8, [x25, #0xe0]
00000000004693b4	cmp	x21, x8
00000000004693b8	b.ne	0x4692c8
00000000004693bc	ldrsb	w8, [sp, #0x67]
00000000004693c0	tbz	w8, #0x1f, 0x4693cc
00000000004693c4	ldr	x0, [sp, #0x50]
00000000004693c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004693cc	ldr	x21, [sp, #0x68]
00000000004693d0	add	x28, x28, #0x10
00000000004693d4	ldr	x8, [x21, #0x48]
00000000004693d8	cmp	x28, x8
00000000004693dc	b.ne	0x469254
00000000004693e0	add	x8, sp, #0x68
00000000004693e4	add	x0, x8, #0x8
00000000004693e8	bl	__ZN5boost6detail12shared_countD2Ev
00000000004693ec	ldur	x1, [x29, #-0x60]
00000000004693f0	sub	x0, x29, #0x68
00000000004693f4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEjEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004693f8	ldp	x29, x30, [sp, #0xe0]
00000000004693fc	ldp	x20, x19, [sp, #0xd0]
0000000000469400	ldp	x22, x21, [sp, #0xc0]
0000000000469404	ldp	x24, x23, [sp, #0xb0]
0000000000469408	ldp	x26, x25, [sp, #0xa0]
000000000046940c	ldp	x28, x27, [sp, #0x90]
0000000000469410	add	sp, sp, #0xf0
0000000000469414	ret
0000000000469418	mov	x21, x0
000000000046941c	b	0x469490
0000000000469420	mov	x21, x0
0000000000469424	b	0x469484
0000000000469428	b	0x469470
000000000046942c	mov	x21, x0
0000000000469430	ldrsb	w8, [sp, #0x17]
0000000000469434	tbz	w8, #0x1f, 0x46945c
0000000000469438	ldr	x0, [sp]
000000000046943c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000469440	b	0x46945c
0000000000469444	b	0x469448
0000000000469448	mov	x21, x0
000000000046944c	b	0x46945c
0000000000469450	mov	x21, x0
0000000000469454	mov	x0, x20
0000000000469458	bl	__ZN5boost6detail12shared_countD2Ev
000000000046945c	mov	x0, x19
0000000000469460	bl	__ZN5boost6detail12shared_countD2Ev
0000000000469464	b	0x469474
0000000000469468	b	0x469470
000000000046946c	b	0x469470
0000000000469470	mov	x21, x0
0000000000469474	ldrsb	w8, [sp, #0x67]
0000000000469478	tbz	w8, #0x1f, 0x469484
000000000046947c	ldr	x0, [sp, #0x50]
0000000000469480	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000469484	add	x8, sp, #0x68
0000000000469488	add	x0, x8, #0x8
000000000046948c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000469490	ldur	x1, [x29, #-0x60]
0000000000469494	sub	x0, x29, #0x68
0000000000469498	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEjEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000046949c	mov	x0, x21
00000000004694a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::ToolbarModel::SCreateAToolbar(boost::shared_ptr<LiteXMLParser> const&, boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN11XMLToolbars12ToolbarModel15SCreateAToolbarERKN5boost10shared_ptrI13LiteXMLParserEERKNS2_I11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：166 行

```asm
00000000004687c8	sub	sp, sp, #0x90
00000000004687cc	stp	x28, x27, [sp, #0x30]
00000000004687d0	stp	x26, x25, [sp, #0x40]
00000000004687d4	stp	x24, x23, [sp, #0x50]
00000000004687d8	stp	x22, x21, [sp, #0x60]
00000000004687dc	stp	x20, x19, [sp, #0x70]
00000000004687e0	stp	x29, x30, [sp, #0x80]
00000000004687e4	add	x29, sp, #0x80
00000000004687e8	mov	x19, x1
00000000004687ec	mov	x20, x0
00000000004687f0	ldr	x0, [x1]
00000000004687f4	ldr	x8, [x0]
00000000004687f8	ldr	x9, [x8, #0x28]
00000000004687fc	add	x8, sp, #0x18
0000000000468800	blr	x9
0000000000468804	ldrsb	w8, [sp, #0x2f]
0000000000468808	tbnz	w8, #0x1f, 0x468848
000000000046880c	cmp	w8, #0xc
0000000000468810	b.ne	0x468978
0000000000468814	ldr	x8, [sp, #0x18]
0000000000468818	mov	x9, #0x6f54
000000000046881c	movk	x9, #0x6c6f, lsl #16
0000000000468820	movk	x9, #0x6162, lsl #32
0000000000468824	movk	x9, #0x4772, lsl #48
0000000000468828	eor	x8, x8, x9
000000000046882c	ldr	w9, [sp, #0x20]
0000000000468830	mov	w10, #0x6f72
0000000000468834	movk	w10, #0x7075, lsl #16
0000000000468838	eor	x9, x9, x10
000000000046883c	orr	x8, x8, x9
0000000000468840	cbnz	x8, 0x468978
0000000000468844	b	0x468888
0000000000468848	ldp	x0, x8, [sp, #0x18]
000000000046884c	cmp	x8, #0xc
0000000000468850	b.ne	0x468974
0000000000468854	ldr	x8, [x0]
0000000000468858	mov	x9, #0x6f54
000000000046885c	movk	x9, #0x6c6f, lsl #16
0000000000468860	movk	x9, #0x6162, lsl #32
0000000000468864	movk	x9, #0x4772, lsl #48
0000000000468868	eor	x8, x8, x9
000000000046886c	ldr	w9, [x0, #0x8]
0000000000468870	mov	w10, #0x6f72
0000000000468874	movk	w10, #0x7075, lsl #16
0000000000468878	eor	x9, x9, x10
000000000046887c	orr	x21, x8, x9
0000000000468880	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000468884	cbnz	x21, 0x468978
0000000000468888	ldr	x0, [x19]
000000000046888c	ldr	x8, [x0]
0000000000468890	ldr	x8, [x8, #0x18]
0000000000468894	blr	x8
0000000000468898	cmp	w0, #0x1
000000000046889c	b.lt	0x468a20
00000000004688a0	mov	x22, x0
00000000004688a4	mov	w23, #0x0
00000000004688a8	mov	w26, #0x0
00000000004688ac	mov	w24, #0x626c
00000000004688b0	movk	w24, #0x7261, lsl #16
00000000004688b4	mov	w25, #0x6f54
00000000004688b8	movk	w25, #0x6c6f, lsl #16
00000000004688bc	add	x8, sp, #0x8
00000000004688c0	add	x21, x8, #0x8
00000000004688c4	ldr	x0, [x19]
00000000004688c8	ldr	x8, [x0]
00000000004688cc	ldr	x9, [x8, #0x20]
00000000004688d0	add	x8, sp, #0x8
00000000004688d4	mov	x1, x23
00000000004688d8	blr	x9
00000000004688dc	ldr	x0, [sp, #0x8]
00000000004688e0	ldr	x8, [x0]
00000000004688e4	ldr	x9, [x8, #0x28]
00000000004688e8	add	x8, sp, #0x18
00000000004688ec	blr	x9
00000000004688f0	ldrsb	w8, [sp, #0x2f]
00000000004688f4	tbnz	w8, #0x1f, 0x46891c
00000000004688f8	cmp	w8, #0x7
00000000004688fc	b.ne	0x46895c
0000000000468900	ldr	w8, [sp, #0x18]
0000000000468904	eor	w8, w8, w25
0000000000468908	ldur	w9, [sp, #0x1b]
000000000046890c	eor	w9, w9, w24
0000000000468910	orr	w8, w8, w9
0000000000468914	cbnz	w8, 0x46895c
0000000000468918	b	0x468944
000000000046891c	ldp	x0, x8, [sp, #0x18]
0000000000468920	cmp	x8, #0x7
0000000000468924	b.ne	0x468958
0000000000468928	ldr	w8, [x0]
000000000046892c	eor	w8, w8, w25
0000000000468930	ldur	w9, [x0, #0x3]
0000000000468934	eor	w9, w9, w24
0000000000468938	orr	w27, w8, w9
000000000046893c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000468940	cbnz	w27, 0x46895c
0000000000468944	add	x1, sp, #0x8
0000000000468948	mov	x0, x20
000000000046894c	bl	__ZL14CreateAToolbarRKN5boost10shared_ptrI13LiteXMLParserEERKNS0_I11LiteXMLNodeEE
0000000000468950	mov	w26, #0x1
0000000000468954	b	0x46895c
0000000000468958	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046895c	mov	x0, x21
0000000000468960	bl	__ZN5boost6detail12shared_countD2Ev
0000000000468964	add	w23, w23, #0x1
0000000000468968	cmp	w22, w23
000000000046896c	b.ne	0x4688c4
0000000000468970	b	0x468a24
0000000000468974	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000468978	ldr	x0, [x19]
000000000046897c	ldr	x8, [x0]
0000000000468980	ldr	x9, [x8, #0x28]
0000000000468984	add	x8, sp, #0x18
0000000000468988	blr	x9
000000000046898c	ldrsb	w8, [sp, #0x2f]
0000000000468990	tbnz	w8, #0x1f, 0x4689c8
0000000000468994	cmp	w8, #0x7
0000000000468998	b.ne	0x468a18
000000000046899c	ldr	w8, [sp, #0x18]
00000000004689a0	mov	w9, #0x6f54
00000000004689a4	movk	w9, #0x6c6f, lsl #16
00000000004689a8	eor	w8, w8, w9
00000000004689ac	ldur	w9, [sp, #0x1b]
00000000004689b0	mov	w10, #0x626c
00000000004689b4	movk	w10, #0x7261, lsl #16
00000000004689b8	eor	w9, w9, w10
00000000004689bc	orr	w8, w8, w9
00000000004689c0	cbnz	w8, 0x468a18
00000000004689c4	b	0x468a00
00000000004689c8	ldp	x0, x8, [sp, #0x18]
00000000004689cc	cmp	x8, #0x7
00000000004689d0	b.ne	0x468a14
00000000004689d4	ldr	w8, [x0]
00000000004689d8	mov	w9, #0x6f54
00000000004689dc	movk	w9, #0x6c6f, lsl #16
00000000004689e0	eor	w8, w8, w9
00000000004689e4	ldur	w9, [x0, #0x3]
00000000004689e8	mov	w10, #0x626c
00000000004689ec	movk	w10, #0x7261, lsl #16
00000000004689f0	eor	w9, w9, w10
00000000004689f4	orr	w21, w8, w9
00000000004689f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004689fc	cbnz	w21, 0x468a18
0000000000468a00	mov	x0, x20
0000000000468a04	mov	x1, x19
0000000000468a08	bl	__ZL14CreateAToolbarRKN5boost10shared_ptrI13LiteXMLParserEERKNS0_I11LiteXMLNodeEE
0000000000468a0c	mov	w0, #0x1
0000000000468a10	b	0x468a28
0000000000468a14	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000468a18	mov	w0, #0x0
0000000000468a1c	b	0x468a28
0000000000468a20	mov	w26, #0x0
0000000000468a24	and	w0, w26, #0x1
0000000000468a28	ldp	x29, x30, [sp, #0x80]
0000000000468a2c	ldp	x20, x19, [sp, #0x70]
0000000000468a30	ldp	x22, x21, [sp, #0x60]
0000000000468a34	ldp	x24, x23, [sp, #0x50]
0000000000468a38	ldp	x26, x25, [sp, #0x40]
0000000000468a3c	ldp	x28, x27, [sp, #0x30]
0000000000468a40	add	sp, sp, #0x90
0000000000468a44	ret
0000000000468a48	b	0x468a4c
0000000000468a4c	mov	x19, x0
0000000000468a50	mov	x0, x21
0000000000468a54	bl	__ZN5boost6detail12shared_countD2Ev
0000000000468a58	mov	x0, x19
0000000000468a5c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::ToolbarModel::GetItemLocation(std::__1::vector<std::__1::vector<XMLToolbars::ToolbarCellGeometry, std::__1::allocator<XMLToolbars::ToolbarCellGeometry>>, std::__1::allocator<std::__1::vector<XMLToolbars::ToolbarCellGeometry, std::__1::allocator<XMLToolbars::ToolbarCellGeometry>>>> const&, boost::shared_ptr<XMLToolbars::XMLToolbarItem> const&) const`

- **符号原名**：`__ZNK11XMLToolbars12ToolbarModel15GetItemLocationERKNSt3__16vectorINS2_INS_19ToolbarCellGeometryENS1_9allocatorIS3_EEEENS4_IS6_EEEERKN5boost10shared_ptrINS_14XMLToolbarItemEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：136 行

```asm
000000000046aa10	stp	x22, x21, [sp, #-0x30]!
000000000046aa14	stp	x20, x19, [sp, #0x10]
000000000046aa18	stp	x29, x30, [sp, #0x20]
000000000046aa1c	add	x29, sp, #0x20
000000000046aa20	mov	x8, x0
000000000046aa24	ldr	x0, [x2]
000000000046aa28	cbz	x0, 0x46aaa8
000000000046aa2c	ldr	w20, [x8, #0x78]
000000000046aa30	ldp	x8, x9, [x1]
000000000046aa34	sub	x9, x9, x8
000000000046aa38	lsr	x9, x9, #3
000000000046aa3c	mov	w10, #0xaaab
000000000046aa40	movk	w10, #0xaaaa, lsl #16
000000000046aa44	mul	w9, w9, w10
000000000046aa48	cbz	w9, 0x46aa5c
000000000046aa4c	ldp	x11, x10, [x8]
000000000046aa50	sub	x10, x10, x11
000000000046aa54	lsr	x10, x10, #4
000000000046aa58	b	0x46aa60
000000000046aa5c	mov	w10, #0x0
000000000046aa60	cmp	w20, #0x0
000000000046aa64	mov	w11, #0x80
000000000046aa68	mov	w12, #0x70
000000000046aa6c	csel	x11, x12, x11, eq
000000000046aa70	ldr	w12, [x0, x11]
000000000046aa74	mov	w11, #0x84
000000000046aa78	mov	w13, #0x74
000000000046aa7c	csel	x11, x13, x11, eq
000000000046aa80	ldr	w11, [x0, x11]
000000000046aa84	mov	w13, #0x88
000000000046aa88	mov	w14, #0x78
000000000046aa8c	csel	x13, x14, x13, eq
000000000046aa90	mov	w14, #0x8c
000000000046aa94	mov	w15, #0x7c
000000000046aa98	csel	x14, x15, x14, eq
000000000046aa9c	cmp	w12, w9
000000000046aaa0	ccmp	w10, w11, #0x0, lo
000000000046aaa4	b.hi	0x46aad0
000000000046aaa8	mov	x19, #0x0
000000000046aaac	mov	w21, #0x0
000000000046aab0	mov	w22, #0x0
000000000046aab4	mov	w0, w22
000000000046aab8	bfi	x0, x21, #32, #32
000000000046aabc	mov	x1, x19
000000000046aac0	ldp	x29, x30, [sp, #0x20]
000000000046aac4	ldp	x20, x19, [sp, #0x10]
000000000046aac8	ldp	x22, x21, [sp], #0x30
000000000046aacc	ret
000000000046aad0	ldr	w13, [x0, x13]
000000000046aad4	ldr	w14, [x0, x14]
000000000046aad8	mov	w16, #0x18
000000000046aadc	mul	x15, x12, x16
000000000046aae0	ldr	x15, [x8, x15]
000000000046aae4	add	x17, x15, x11, lsl #4
000000000046aae8	ldp	w22, w21, [x17]
000000000046aaec	cmp	w14, #0x0
000000000046aaf0	ccmp	w13, #0x0, #0x4, eq
000000000046aaf4	b.ne	0x46ab58
000000000046aaf8	cbz	w13, 0x46ab90
000000000046aafc	cbz	w14, 0x46abc0
000000000046ab00	add	w11, w11, w14
000000000046ab04	sub	w11, w11, #0x1
000000000046ab08	add	w12, w12, w13
000000000046ab0c	sub	w12, w12, #0x1
000000000046ab10	sub	w13, w9, #0x1
000000000046ab14	cmp	w12, w9
000000000046ab18	csel	w9, w12, w13, lo
000000000046ab1c	sub	w12, w10, #0x1
000000000046ab20	cmp	w11, w10
000000000046ab24	csel	w10, w11, w12, lo
000000000046ab28	mov	w11, #0x18
000000000046ab2c	umull	x9, w9, w11
000000000046ab30	ldr	x8, [x8, x9]
000000000046ab34	add	x8, x8, w10, uxtw #4
000000000046ab38	ldp	w9, w10, [x8]
000000000046ab3c	ldp	w11, w8, [x8, #0x8]
000000000046ab40	sub	w9, w9, w22
000000000046ab44	add	w19, w9, w11
000000000046ab48	sub	w9, w10, w21
000000000046ab4c	add	w8, w9, w8
000000000046ab50	bfi	x19, x8, #32, #32
000000000046ab54	b	0x46abc4
000000000046ab58	add	w10, w12, w13
000000000046ab5c	sub	w10, w10, #0x1
000000000046ab60	sub	w12, w9, #0x1
000000000046ab64	cmp	w10, w9
000000000046ab68	csel	w9, w10, w12, lo
000000000046ab6c	umull	x9, w9, w16
000000000046ab70	ldr	x8, [x8, x9]
000000000046ab74	add	x8, x8, x11, lsl #4
000000000046ab78	ldr	w9, [x8, #0x4]
000000000046ab7c	ldr	w8, [x8, #0xc]
000000000046ab80	sub	w9, w9, w21
000000000046ab84	add	w8, w9, w8
000000000046ab88	lsl	x19, x8, #32
000000000046ab8c	b	0x46abc4
000000000046ab90	cbz	w14, 0x46abc0
000000000046ab94	add	w8, w11, w14
000000000046ab98	sub	w8, w8, #0x1
000000000046ab9c	sub	w9, w10, #0x1
000000000046aba0	cmp	w8, w10
000000000046aba4	csel	w8, w8, w9, lo
000000000046aba8	add	x8, x15, w8, uxtw #4
000000000046abac	ldr	w9, [x8]
000000000046abb0	ldr	w8, [x8, #0x8]
000000000046abb4	sub	w9, w9, w22
000000000046abb8	add	w19, w9, w8
000000000046abbc	b	0x46abc4
000000000046abc0	mov	x19, #0x0
000000000046abc4	adrp	x1, 574 ; 0x6a8000
000000000046abc8	add	x1, x1, #0xf60
000000000046abcc	adrp	x2, 574 ; 0x6a8000
000000000046abd0	add	x2, x2, #0xfb0
000000000046abd4	mov	x3, #0x0
000000000046abd8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000046abdc	cbz	x0, 0x46aab4
000000000046abe0	ldr	w8, [x0, #0x104]
000000000046abe4	cmp	w8, #0x0
000000000046abe8	cset	w9, eq
000000000046abec	cmp	w8, #0x1
000000000046abf0	cset	w8, eq
000000000046abf4	cmp	w20, #0x0
000000000046abf8	csel	w8, w8, w9, eq
000000000046abfc	cmp	w8, #0x1
000000000046ac00	b.ne	0x46ac1c
000000000046ac04	sub	w22, w22, #0x6
000000000046ac08	add	w21, w21, #0x2
000000000046ac0c	and	x8, x19, #0xffffffff00000000
000000000046ac10	mov	x9, #-0x3fffffffd
000000000046ac14	add	x19, x8, x9
000000000046ac18	b	0x46aab4
000000000046ac1c	add	w22, w22, #0x2
000000000046ac20	sub	w21, w21, #0x6
000000000046ac24	sub	w8, w19, #0x4
000000000046ac28	orr	x19, x8, #0x300000000
000000000046ac2c	b	0x46aab4
```

### `XMLToolbars::ToolbarModel::SCreateAToolbar(boost::shared_ptr<MacFileReference> const&)`

- **符号原名**：`__ZN11XMLToolbars12ToolbarModel15SCreateAToolbarERKN5boost10shared_ptrI16MacFileReferenceEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：125 行

```asm
0000000000468ba4	sub	sp, sp, #0x70
0000000000468ba8	stp	x22, x21, [sp, #0x40]
0000000000468bac	stp	x20, x19, [sp, #0x50]
0000000000468bb0	stp	x29, x30, [sp, #0x60]
0000000000468bb4	add	x29, sp, #0x60
0000000000468bb8	ldr	x19, [x0]
0000000000468bbc	adrp	x1, 460 ; 0x634000
0000000000468bc0	add	x1, x1, #0x378 ; literal pool for: "Toolbar.xml"
0000000000468bc4	mov	x0, sp
0000000000468bc8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000468bcc	add	x8, sp, #0x18
0000000000468bd0	mov	x0, sp
0000000000468bd4	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000468bd8	ldr	x8, [x19]
0000000000468bdc	ldr	x9, [x8, #0x88]
0000000000468be0	add	x8, sp, #0x30
0000000000468be4	add	x1, sp, #0x18
0000000000468be8	mov	x0, x19
0000000000468bec	blr	x9
0000000000468bf0	ldrsb	w8, [sp, #0x2f]
0000000000468bf4	tbz	w8, #0x1f, 0x468c00
0000000000468bf8	ldr	x0, [sp, #0x18]
0000000000468bfc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000468c00	ldrsb	w8, [sp, #0x17]
0000000000468c04	tbz	w8, #0x1f, 0x468c10
0000000000468c08	ldr	x0, [sp]
0000000000468c0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000468c10	ldr	x0, [sp, #0x30]
0000000000468c14	cbz	x0, 0x468ce0
0000000000468c18	ldr	x8, [x0]
0000000000468c1c	ldr	x8, [x8, #0x70]
0000000000468c20	blr	x8
0000000000468c24	cbz	w0, 0x468ce0
0000000000468c28	ldr	x0, [sp, #0x30]
0000000000468c2c	ldr	x8, [x0]
0000000000468c30	ldr	x9, [x8, #0x90]
0000000000468c34	add	x8, sp, #0x18
0000000000468c38	blr	x9
0000000000468c3c	ldr	x0, [sp, #0x18]
0000000000468c40	ldr	x8, [x0]
0000000000468c44	ldr	x8, [x8, #0xa8]
0000000000468c48	mov	w1, #0x3
0000000000468c4c	blr	x8
0000000000468c50	add	x8, sp, #0x18
0000000000468c54	add	x0, x8, #0x8
0000000000468c58	bl	__ZN5boost6detail12shared_countD2Ev
0000000000468c5c	add	x8, sp, #0x18
0000000000468c60	add	x0, sp, #0x30
0000000000468c64	bl	__ZN13LiteXMLParser7SCreateERN5boost10shared_ptrI16MacFileReferenceEE
0000000000468c68	ldr	x0, [sp, #0x18]
0000000000468c6c	cbz	x0, 0x468ce8
0000000000468c70	ldr	x8, [x0]
0000000000468c74	ldr	x8, [x8, #0x18]
0000000000468c78	blr	x8
0000000000468c7c	mov	x19, x0
0000000000468c80	cmp	w0, #0x1
0000000000468c84	b.lt	0x468ce8
0000000000468c88	mov	w21, #0x0
0000000000468c8c	mov	w22, #0x0
0000000000468c90	mov	x8, sp
0000000000468c94	add	x20, x8, #0x8
0000000000468c98	ldr	x0, [sp, #0x18]
0000000000468c9c	ldr	x8, [x0]
0000000000468ca0	ldr	x9, [x8, #0x20]
0000000000468ca4	mov	x8, sp
0000000000468ca8	mov	x1, x21
0000000000468cac	blr	x9
0000000000468cb0	add	x0, sp, #0x18
0000000000468cb4	mov	x1, sp
0000000000468cb8	bl	__ZN11XMLToolbars12ToolbarModel15SCreateAToolbarERKN5boost10shared_ptrI13LiteXMLParserEERKNS2_I11LiteXMLNodeEE
0000000000468cbc	cmp	w0, #0x0
0000000000468cc0	csinc	w22, w22, wzr, eq
0000000000468cc4	mov	x0, x20
0000000000468cc8	bl	__ZN5boost6detail12shared_countD2Ev
0000000000468ccc	add	w21, w21, #0x1
0000000000468cd0	cmp	w19, w21
0000000000468cd4	b.ne	0x468c98
0000000000468cd8	and	w19, w22, #0x1
0000000000468cdc	b	0x468cec
0000000000468ce0	mov	w19, #0x0
0000000000468ce4	b	0x468cf8
0000000000468ce8	mov	w19, #0x0
0000000000468cec	add	x8, sp, #0x18
0000000000468cf0	add	x0, x8, #0x8
0000000000468cf4	bl	__ZN5boost6detail12shared_countD2Ev
0000000000468cf8	add	x8, sp, #0x30
0000000000468cfc	add	x0, x8, #0x8
0000000000468d00	bl	__ZN5boost6detail12shared_countD2Ev
0000000000468d04	mov	x0, x19
0000000000468d08	ldp	x29, x30, [sp, #0x60]
0000000000468d0c	ldp	x20, x19, [sp, #0x50]
0000000000468d10	ldp	x22, x21, [sp, #0x40]
0000000000468d14	add	sp, sp, #0x70
0000000000468d18	ret
0000000000468d1c	b	0x468d74
0000000000468d20	b	0x468d2c
0000000000468d24	b	0x468d74
0000000000468d28	b	0x468d2c
0000000000468d2c	mov	x19, x0
0000000000468d30	b	0x468d84
0000000000468d34	mov	x19, x0
0000000000468d38	ldrsb	w8, [sp, #0x2f]
0000000000468d3c	tbz	w8, #0x1f, 0x468d50
0000000000468d40	ldr	x0, [sp, #0x18]
0000000000468d44	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000468d48	b	0x468d50
0000000000468d4c	mov	x19, x0
0000000000468d50	ldrsb	w8, [sp, #0x17]
0000000000468d54	tbz	w8, #0x1f, 0x468d90
0000000000468d58	ldr	x0, [sp]
0000000000468d5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000468d60	b	0x468d90
0000000000468d64	mov	x19, x0
0000000000468d68	mov	x0, x20
0000000000468d6c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000468d70	b	0x468d78
0000000000468d74	mov	x19, x0
0000000000468d78	add	x8, sp, #0x18
0000000000468d7c	add	x0, x8, #0x8
0000000000468d80	bl	__ZN5boost6detail12shared_countD2Ev
0000000000468d84	add	x8, sp, #0x30
0000000000468d88	add	x0, x8, #0x8
0000000000468d8c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000468d90	mov	x0, x19
0000000000468d94	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::ToolbarModel::GetItemByCommandTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK11XMLToolbars12ToolbarModel19GetItemByCommandTagERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：105 行

```asm
000000000046b1bc	sub	sp, sp, #0x90
000000000046b1c0	stp	x28, x27, [sp, #0x30]
000000000046b1c4	stp	x26, x25, [sp, #0x40]
000000000046b1c8	stp	x24, x23, [sp, #0x50]
000000000046b1cc	stp	x22, x21, [sp, #0x60]
000000000046b1d0	stp	x20, x19, [sp, #0x70]
000000000046b1d4	stp	x29, x30, [sp, #0x80]
000000000046b1d8	add	x29, sp, #0x80
000000000046b1dc	mov	x20, x0
000000000046b1e0	mov	x19, x8
000000000046b1e4	ldp	x25, x26, [x0, #0xd8]
000000000046b1e8	cmp	x25, x26
000000000046b1ec	b.eq	0x46b2f8
000000000046b1f0	mov	x21, x1
000000000046b1f4	add	x8, sp, #0x8
000000000046b1f8	add	x22, x8, #0x8
000000000046b1fc	add	x27, sp, #0x18
000000000046b200	mov	w28, #0x1
000000000046b204	ldp	x0, x8, [x25]
000000000046b208	stp	x0, x8, [sp, #0x8]
000000000046b20c	cbz	x8, 0x46b218
000000000046b210	add	x8, x8, #0x8
000000000046b214	ldadd	w28, w8, [x8]
000000000046b218	ldr	x8, [x0]
000000000046b21c	ldr	x9, [x8, #0x68]
000000000046b220	add	x8, sp, #0x18
000000000046b224	blr	x9
000000000046b228	ldrb	w8, [sp, #0x2f]
000000000046b22c	sxtb	w9, w8
000000000046b230	ldr	x10, [sp, #0x20]
000000000046b234	cmp	w9, #0x0
000000000046b238	csel	x2, x10, x8, lt
000000000046b23c	ldrb	w10, [x21, #0x17]
000000000046b240	sxtb	w9, w10
000000000046b244	ldr	x11, [x21, #0x8]
000000000046b248	cmp	w9, #0x0
000000000046b24c	csel	x10, x11, x10, lt
000000000046b250	cmp	x2, x10
000000000046b254	b.ne	0x46b2a0
000000000046b258	ldr	x10, [x21]
000000000046b25c	cmp	w9, #0x0
000000000046b260	csel	x1, x10, x21, lt
000000000046b264	tbnz	w8, #0x7, 0x46b2b8
000000000046b268	cbz	x2, 0x46b2f0
000000000046b26c	mov	x9, #0x0
000000000046b270	sub	x8, x8, #0x1
000000000046b274	ldrb	w23, [x27, x9]
000000000046b278	ldrb	w24, [x1, x9]
000000000046b27c	cmp	w23, w24
000000000046b280	ccmp	x8, x9, #0x4, eq
000000000046b284	add	x9, x9, #0x1
000000000046b288	b.ne	0x46b274
000000000046b28c	mov	x0, x22
000000000046b290	bl	__ZN5boost6detail12shared_countD2Ev
000000000046b294	cmp	w23, w24
000000000046b298	b.ne	0x46b2dc
000000000046b29c	b	0x46b2f8
000000000046b2a0	tbz	w8, #0x7, 0x46b2ac
000000000046b2a4	ldr	x0, [sp, #0x18]
000000000046b2a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046b2ac	mov	x0, x22
000000000046b2b0	bl	__ZN5boost6detail12shared_countD2Ev
000000000046b2b4	b	0x46b2dc
000000000046b2b8	ldr	x23, [sp, #0x18]
000000000046b2bc	mov	x0, x23
000000000046b2c0	bl	0x575e84 ; symbol stub for: _memcmp
000000000046b2c4	mov	x24, x0
000000000046b2c8	mov	x0, x23
000000000046b2cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046b2d0	mov	x0, x22
000000000046b2d4	bl	__ZN5boost6detail12shared_countD2Ev
000000000046b2d8	cbz	w24, 0x46b2f8
000000000046b2dc	add	x25, x25, #0x10
000000000046b2e0	cmp	x25, x26
000000000046b2e4	b.ne	0x46b204
000000000046b2e8	mov	x25, x26
000000000046b2ec	b	0x46b2f8
000000000046b2f0	mov	x0, x22
000000000046b2f4	bl	__ZN5boost6detail12shared_countD2Ev
000000000046b2f8	ldr	x8, [x20, #0xe0]
000000000046b2fc	cmp	x25, x8
000000000046b300	b.eq	0x46b328
000000000046b304	ldr	x8, [x25]
000000000046b308	str	x8, [x19]
000000000046b30c	ldr	x8, [x25, #0x8]
000000000046b310	str	x8, [x19, #0x8]
000000000046b314	cbz	x8, 0x46b32c
000000000046b318	add	x8, x8, #0x8
000000000046b31c	mov	w9, #0x1
000000000046b320	ldadd	w9, w8, [x8]
000000000046b324	b	0x46b32c
000000000046b328	stp	xzr, xzr, [x19]
000000000046b32c	ldp	x29, x30, [sp, #0x80]
000000000046b330	ldp	x20, x19, [sp, #0x70]
000000000046b334	ldp	x22, x21, [sp, #0x60]
000000000046b338	ldp	x24, x23, [sp, #0x50]
000000000046b33c	ldp	x26, x25, [sp, #0x40]
000000000046b340	ldp	x28, x27, [sp, #0x30]
000000000046b344	add	sp, sp, #0x90
000000000046b348	ret
000000000046b34c	mov	x19, x0
000000000046b350	mov	x0, x22
000000000046b354	bl	__ZN5boost6detail12shared_countD2Ev
000000000046b358	mov	x0, x19
000000000046b35c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::XMLToolbarButton::Complete(boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN11XMLToolbars16XMLToolbarButton8CompleteERKN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：105 行

```asm
000000000046c1ec	sub	sp, sp, #0x80
000000000046c1f0	stp	x22, x21, [sp, #0x50]
000000000046c1f4	stp	x20, x19, [sp, #0x60]
000000000046c1f8	stp	x29, x30, [sp, #0x70]
000000000046c1fc	add	x29, sp, #0x70
000000000046c200	mov	x20, x0
000000000046c204	bl	__ZN11XMLToolbars14XMLToolbarItem8CompleteERKN5boost10shared_ptrI11LiteXMLNodeEE
000000000046c208	mov	x19, x0
000000000046c20c	ldr	w8, [x20, #0x10c]
000000000046c210	cbnz	w8, 0x46c21c
000000000046c214	ldr	w8, [x20, #0x108]
000000000046c218	str	w8, [x20, #0x10c]
000000000046c21c	ldrsb	w8, [x20, #0x15f]
000000000046c220	tbnz	w8, #0x1f, 0x46c230
000000000046c224	and	x8, x8, #0xff
000000000046c228	cbnz	x8, 0x46c238
000000000046c22c	b	0x46c320
000000000046c230	ldr	x8, [x20, #0x150]
000000000046c234	cbz	x8, 0x46c320
000000000046c238	add	x21, x20, #0x148
000000000046c23c	mov	x0, x21
000000000046c240	bl	__ZN14ToolbarContext17StatusBroadcaster21SGetDataSourceFromTagERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000046c244	mov	x22, x0
000000000046c248	cbnz	w0, 0x46c300
000000000046c24c	adrp	x1, 424 ; 0x614000
000000000046c250	add	x1, x1, #0xcff ; literal pool for: ""
000000000046c254	mov	x0, sp
000000000046c258	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000046c25c	str	xzr, [sp, #0x18]
000000000046c260	add	x8, sp, #0x18
000000000046c264	add	x22, x8, #0x8
000000000046c268	ldrsb	w8, [sp, #0x17]
000000000046c26c	tbnz	w8, #0x1f, 0x46c28c
000000000046c270	ldr	q0, [sp]
000000000046c274	str	q0, [x22]
000000000046c278	ldr	x8, [sp, #0x10]
000000000046c27c	str	x8, [x22, #0x10]
000000000046c280	stp	xzr, xzr, [sp, #0x40]
000000000046c284	str	xzr, [sp, #0x38]
000000000046c288	b	0x46c2b0
000000000046c28c	ldp	x1, x2, [sp]
000000000046c290	mov	x0, x22
000000000046c294	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000046c298	ldrsb	w8, [sp, #0x17]
000000000046c29c	stp	xzr, xzr, [sp, #0x40]
000000000046c2a0	str	xzr, [sp, #0x38]
000000000046c2a4	tbz	w8, #0x1f, 0x46c2b0
000000000046c2a8	ldr	x0, [sp]
000000000046c2ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046c2b0	mov	w8, #0x4
000000000046c2b4	str	w8, [sp, #0x1c]
000000000046c2b8	mov	x0, x22
000000000046c2bc	mov	x1, x21
000000000046c2c0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000046c2c4	str	wzr, [sp, #0x18]
000000000046c2c8	add	x0, sp, #0x18
000000000046c2cc	mov	w1, #0x0
000000000046c2d0	bl	__ZN14ToolbarContext17StatusBroadcaster10SAddSourceERKNS_20DataSourceDefinitionEb
000000000046c2d4	mov	x0, x21
000000000046c2d8	bl	__ZN14ToolbarContext17StatusBroadcaster21SGetDataSourceFromTagERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000046c2dc	mov	x22, x0
000000000046c2e0	ldrsb	w8, [sp, #0x4f]
000000000046c2e4	tbz	w8, #0x1f, 0x46c2f0
000000000046c2e8	ldr	x0, [sp, #0x38]
000000000046c2ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046c2f0	ldrsb	w8, [sp, #0x37]
000000000046c2f4	tbz	w8, #0x1f, 0x46c300
000000000046c2f8	ldr	x0, [sp, #0x20]
000000000046c2fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046c300	add	x21, x20, #0x38
000000000046c304	mov	x0, x21
000000000046c308	mov	w1, #0x4
000000000046c30c	bl	__ZNK14ToolbarContext14StatusListener15GetDataSourceIDENS_14DataSourceTypeE
000000000046c310	cbnz	w0, 0x46c320
000000000046c314	mov	x0, x22
000000000046c318	mov	x1, x21
000000000046c31c	bl	__ZN14ToolbarContext17StatusBroadcaster17SRegisterListenerEjPNS_14StatusListenerE
000000000046c320	ldp	x8, x9, [x20, #0x118]
000000000046c324	cmp	x8, x9
000000000046c328	b.eq	0x46c34c
000000000046c32c	ldr	x10, [x8]
000000000046c330	ldr	w0, [x10, #0x88]
000000000046c334	cbnz	w0, 0x46c340
000000000046c338	add	x8, x8, #0x10
000000000046c33c	b	0x46c324
000000000046c340	str	w0, [x20, #0x160]
000000000046c344	add	x1, x20, #0x38
000000000046c348	bl	__ZN14ToolbarContext17StatusBroadcaster17SRegisterListenerEjPNS_14StatusListenerE
000000000046c34c	mov	x0, x19
000000000046c350	ldp	x29, x30, [sp, #0x70]
000000000046c354	ldp	x20, x19, [sp, #0x60]
000000000046c358	ldp	x22, x21, [sp, #0x50]
000000000046c35c	add	sp, sp, #0x80
000000000046c360	ret
000000000046c364	mov	x19, x0
000000000046c368	ldrsb	w8, [sp, #0x17]
000000000046c36c	tbz	w8, #0x1f, 0x46c388
000000000046c370	ldr	x0, [sp]
000000000046c374	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046c378	b	0x46c388
000000000046c37c	mov	x19, x0
000000000046c380	add	x0, sp, #0x18
000000000046c384	bl	__ZN14ToolbarContext20DataSourceDefinitionD1Ev
000000000046c388	mov	x0, x19
000000000046c38c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::ToolbarModel::SAddToolDefinitions(XMLToolbars::ToolDefinition const*)`

- **符号原名**：`__ZN11XMLToolbars12ToolbarModel19SAddToolDefinitionsEPKNS_14ToolDefinitionE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：103 行

```asm
000000000046904c	sub	sp, sp, #0x90
0000000000469050	stp	x22, x21, [sp, #0x60]
0000000000469054	stp	x20, x19, [sp, #0x70]
0000000000469058	stp	x29, x30, [sp, #0x80]
000000000046905c	add	x29, sp, #0x80
0000000000469060	stp	xzr, xzr, [x29, #-0x38]
0000000000469064	stur	xzr, [x29, #-0x28]
0000000000469068	stp	xzr, xzr, [sp, #0x30]
000000000046906c	str	xzr, [sp, #0x40]
0000000000469070	ldr	w8, [x0, #0x4]
0000000000469074	cbz	w8, 0x469158
0000000000469078	mov	x8, sp
000000000046907c	add	x19, x8, #0x10
0000000000469080	add	x20, x0, #0x27
0000000000469084	mov	w21, #0x2700
0000000000469088	ldur	q0, [x20, #-0x27]
000000000046908c	str	q0, [sp]
0000000000469090	ldrsb	w8, [x20]
0000000000469094	tbnz	w8, #0x1f, 0x4690b0
0000000000469098	sub	x8, x20, #0x17
000000000046909c	ldr	q0, [x8]
00000000004690a0	str	q0, [x19]
00000000004690a4	ldr	x8, [x8, #0x10]
00000000004690a8	str	x8, [x19, #0x10]
00000000004690ac	b	0x4690c0
00000000004690b0	ldur	x1, [x20, #-0x17]
00000000004690b4	ldur	x2, [x20, #-0xf]
00000000004690b8	mov	x0, x19
00000000004690bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004690c0	ldurh	w8, [x20, #0x1]
00000000004690c4	cmp	w8, #0x0
00000000004690c8	csel	w8, w21, w8, eq
00000000004690cc	cinc	w21, w21, eq
00000000004690d0	strh	w8, [sp, #0x28]
00000000004690d4	ldp	x22, x8, [x29, #-0x30]
00000000004690d8	cmp	x22, x8
00000000004690dc	b.eq	0x469108
00000000004690e0	ldr	q0, [sp]
00000000004690e4	str	q0, [x22]
00000000004690e8	add	x0, x22, #0x10
00000000004690ec	ldrsb	w8, [sp, #0x27]
00000000004690f0	tbnz	w8, #0x1f, 0x469118
00000000004690f4	ldr	q0, [x19]
00000000004690f8	ldr	x8, [x19, #0x10]
00000000004690fc	str	x8, [x0, #0x10]
0000000000469100	str	q0, [x0]
0000000000469104	b	0x469120
0000000000469108	sub	x0, x29, #0x38
000000000046910c	mov	x1, sp
0000000000469110	bl	__ZNSt3__16vectorIN11XMLToolbars14ToolDefinitionENS_9allocatorIS2_EEE21__push_back_slow_pathIRKS2_EEvOT_
0000000000469114	b	0x469130
0000000000469118	ldp	x1, x2, [sp, #0x10]
000000000046911c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000469120	ldrh	w8, [sp, #0x28]
0000000000469124	strh	w8, [x22, #0x28]
0000000000469128	add	x8, x22, #0x30
000000000046912c	stur	x8, [x29, #-0x30]
0000000000469130	ldrsb	w8, [sp, #0x27]
0000000000469134	tbz	w8, #0x1f, 0x469140
0000000000469138	ldr	x0, [sp, #0x10]
000000000046913c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000469140	ldur	w8, [x20, #0xd]
0000000000469144	cbz	w8, 0x469158
0000000000469148	add	x20, x20, #0x30
000000000046914c	ubfx	w8, w21, #8, #8
0000000000469150	cmp	w8, #0x29
0000000000469154	b.lo	0x469088
0000000000469158	sub	x19, x29, #0x38
000000000046915c	sub	x0, x29, #0x38
0000000000469160	bl	__ZN11XMLToolbars12ToolbarModel21SSetupToolDefinitionsERKNSt3__16vectorINS_14ToolDefinitionENS1_9allocatorIS3_EEEE
0000000000469164	add	x8, sp, #0x30
0000000000469168	str	x8, [sp]
000000000046916c	mov	x0, sp
0000000000469170	bl	__ZNSt3__16vectorIN14ToolbarContext17CommandDefinitionENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
0000000000469174	str	x19, [sp]
0000000000469178	mov	x0, sp
000000000046917c	bl	__ZNSt3__16vectorIN11XMLToolbars14ToolDefinitionENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
0000000000469180	ldp	x29, x30, [sp, #0x80]
0000000000469184	ldp	x20, x19, [sp, #0x70]
0000000000469188	ldp	x22, x21, [sp, #0x60]
000000000046918c	add	sp, sp, #0x90
0000000000469190	ret
0000000000469194	b	0x4691a4
0000000000469198	mov	x19, x0
000000000046919c	stur	x22, [x29, #-0x30]
00000000004691a0	b	0x4691b0
00000000004691a4	mov	x19, x0
00000000004691a8	b	0x4691c0
00000000004691ac	mov	x19, x0
00000000004691b0	ldrsb	w8, [sp, #0x27]
00000000004691b4	tbz	w8, #0x1f, 0x4691c0
00000000004691b8	ldr	x0, [sp, #0x10]
00000000004691bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004691c0	add	x8, sp, #0x30
00000000004691c4	str	x8, [sp]
00000000004691c8	mov	x0, sp
00000000004691cc	bl	__ZNSt3__16vectorIN14ToolbarContext17CommandDefinitionENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000004691d0	sub	x8, x29, #0x38
00000000004691d4	str	x8, [sp]
00000000004691d8	mov	x0, sp
00000000004691dc	bl	__ZNSt3__16vectorIN11XMLToolbars14ToolDefinitionENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000004691e0	mov	x0, x19
00000000004691e4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::ToolbarModel::IsHandlerAssignedForCommandTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK11XMLToolbars12ToolbarModel30IsHandlerAssignedForCommandTagERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：96 行

```asm
000000000046b360	sub	sp, sp, #0x70
000000000046b364	stp	x22, x21, [sp, #0x40]
000000000046b368	stp	x20, x19, [sp, #0x50]
000000000046b36c	stp	x29, x30, [sp, #0x60]
000000000046b370	add	x29, sp, #0x60
000000000046b374	add	x8, sp, #0x30
000000000046b378	bl	__ZNK11XMLToolbars12ToolbarModel19GetItemByCommandTagERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000046b37c	ldr	x20, [sp, #0x30]
000000000046b380	cbz	x20, 0x46b3ec
000000000046b384	bl	__ZN12CommandStash8InstanceEv
000000000046b388	mov	x19, x0
000000000046b38c	ldr	x8, [x20]
000000000046b390	ldr	x9, [x8, #0x68]
000000000046b394	add	x8, sp, #0x18
000000000046b398	mov	x0, x20
000000000046b39c	blr	x9
000000000046b3a0	add	x1, sp, #0x18
000000000046b3a4	mov	x0, x19
000000000046b3a8	bl	__ZNK12CommandStash12GetCommandIDERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000046b3ac	mov	x19, x0
000000000046b3b0	ldrsb	w8, [sp, #0x2f]
000000000046b3b4	tbz	w8, #0x1f, 0x46b3c0
000000000046b3b8	ldr	x0, [sp, #0x18]
000000000046b3bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046b3c0	cmp	w19, #0x0
000000000046b3c4	cset	w19, ne
000000000046b3c8	add	x8, sp, #0x30
000000000046b3cc	add	x0, x8, #0x8
000000000046b3d0	bl	__ZN5boost6detail12shared_countD2Ev
000000000046b3d4	mov	x0, x19
000000000046b3d8	ldp	x29, x30, [sp, #0x60]
000000000046b3dc	ldp	x20, x19, [sp, #0x50]
000000000046b3e0	ldp	x22, x21, [sp, #0x40]
000000000046b3e4	add	sp, sp, #0x70
000000000046b3e8	ret
000000000046b3ec	mov	w0, #0x20
000000000046b3f0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000046b3f4	mov	x19, x0
000000000046b3f8	adrp	x1, 457 ; 0x634000
000000000046b3fc	add	x1, x1, #0x55e ; literal pool for: "item"
000000000046b400	add	x0, sp, #0x18
000000000046b404	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000046b408	adrp	x1, 457 ; 0x634000
000000000046b40c	add	x1, x1, #0x563 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/XMLToolbar.cpp"
000000000046b410	mov	x0, sp
000000000046b414	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000046b418	mov	w21, #0x1
000000000046b41c	add	x1, sp, #0x18
000000000046b420	mov	x2, sp
000000000046b424	mov	x0, x19
000000000046b428	mov	w3, #0x3b5
000000000046b42c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000046b430	mov	w21, #0x0
000000000046b434	adrp	x1, 527 ; 0x67a000
000000000046b438	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000046b43c	adrp	x2, 526 ; 0x679000
000000000046b440	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000046b444	mov	x0, x19
000000000046b448	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000046b44c	brk	#0x1
000000000046b450	mov	x20, x0
000000000046b454	ldrsb	w8, [sp, #0x17]
000000000046b458	tbz	w8, #0x1f, 0x46b464
000000000046b45c	ldr	x0, [sp]
000000000046b460	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046b464	ldrsb	w8, [sp, #0x2f]
000000000046b468	tbz	w8, #0x1f, 0x46b47c
000000000046b46c	ldr	x0, [sp, #0x18]
000000000046b470	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046b474	tbnz	w21, #0x0, 0x46b4a0
000000000046b478	b	0x46b4cc
000000000046b47c	cbnz	w21, 0x46b4a0
000000000046b480	b	0x46b4cc
000000000046b484	mov	x20, x0
000000000046b488	ldrsb	w8, [sp, #0x2f]
000000000046b48c	tbz	w8, #0x1f, 0x46b4a0
000000000046b490	ldr	x0, [sp, #0x18]
000000000046b494	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046b498	b	0x46b4a0
000000000046b49c	mov	x20, x0
000000000046b4a0	mov	x0, x19
000000000046b4a4	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000046b4a8	b	0x46b4cc
000000000046b4ac	mov	x20, x0
000000000046b4b0	ldrsb	w8, [sp, #0x2f]
000000000046b4b4	tbz	w8, #0x1f, 0x46b4cc
000000000046b4b8	ldr	x0, [sp, #0x18]
000000000046b4bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046b4c0	b	0x46b4cc
000000000046b4c4	b	0x46b4c8
000000000046b4c8	mov	x20, x0
000000000046b4cc	add	x8, sp, #0x30
000000000046b4d0	add	x0, x8, #0x8
000000000046b4d4	bl	__ZN5boost6detail12shared_countD2Ev
000000000046b4d8	mov	x0, x20
000000000046b4dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::ToolbarModel::Complete(boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN11XMLToolbars12ToolbarModel8CompleteERKN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：92 行

```asm
0000000000469964	sub	sp, sp, #0x60
0000000000469968	stp	x22, x21, [sp, #0x30]
000000000046996c	stp	x20, x19, [sp, #0x40]
0000000000469970	stp	x29, x30, [sp, #0x50]
0000000000469974	add	x29, sp, #0x50
0000000000469978	mov	x19, x0
000000000046997c	ldp	x21, x8, [x0, #0xd8]
0000000000469980	movi.2d	v0, #0000000000000000
0000000000469984	cmp	x21, x8
0000000000469988	b.eq	0x469a10
000000000046998c	str	q0, [sp]
0000000000469990	ldr	x8, [x21]
0000000000469994	ldrb	w8, [x8, #0x90]
0000000000469998	cbz	w8, 0x4699ec
000000000046999c	bl	__ZN12CommandStash8InstanceEv
00000000004699a0	mov	x20, x0
00000000004699a4	ldr	x0, [x21]
00000000004699a8	ldr	x8, [x0]
00000000004699ac	ldr	x9, [x8, #0x68]
00000000004699b0	add	x8, sp, #0x18
00000000004699b4	blr	x9
00000000004699b8	add	x1, sp, #0x18
00000000004699bc	mov	x0, x20
00000000004699c0	bl	__ZNK12CommandStash12GetCommandIDERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004699c4	mov	x20, x0
00000000004699c8	ldrsb	w8, [sp, #0x2f]
00000000004699cc	tbnz	w8, #0x1f, 0x469a00
00000000004699d0	cbz	w20, 0x4699ec
00000000004699d4	ldr	x8, [x21]
00000000004699d8	ldr	d0, [x8, #0x70]
00000000004699dc	rev64.2s	v0, v0
00000000004699e0	ldr	q1, [sp]
00000000004699e4	umax.2s	v1, v1, v0
00000000004699e8	str	q1, [sp]
00000000004699ec	add	x21, x21, #0x10
00000000004699f0	ldr	x8, [x19, #0xe0]
00000000004699f4	cmp	x21, x8
00000000004699f8	b.ne	0x469990
00000000004699fc	b	0x469a14
0000000000469a00	ldr	x0, [sp, #0x18]
0000000000469a04	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000469a08	cbnz	w20, 0x4699d4
0000000000469a0c	b	0x4699ec
0000000000469a10	str	q0, [sp]
0000000000469a14	movi.2s	v0, #0x1
0000000000469a18	ldr	q1, [sp]
0000000000469a1c	add.2s	v0, v1, v0
0000000000469a20	str	d0, [x19, #0x108]
0000000000469a24	ldr	w8, [x19, #0x118]
0000000000469a28	cmn	w8, #0x1
0000000000469a2c	b.ne	0x469a38
0000000000469a30	add	x8, x19, #0x118
0000000000469a34	st1.s	{ v0 }[1], [x8]
0000000000469a38	ldr	w8, [x19, #0x11c]
0000000000469a3c	cmn	w8, #0x1
0000000000469a40	b.ne	0x469a48
0000000000469a44	str	s0, [x19, #0x11c]
0000000000469a48	ldr	w8, [x19, #0x120]
0000000000469a4c	cmn	w8, #0x1
0000000000469a50	b.ne	0x469a5c
0000000000469a54	ldr	w8, [x19, #0x114]
0000000000469a58	str	w8, [x19, #0x120]
0000000000469a5c	ldr	w8, [x19, #0x124]
0000000000469a60	cmn	w8, #0x1
0000000000469a64	b.ne	0x469a70
0000000000469a68	ldr	w8, [x19, #0x110]
0000000000469a6c	str	w8, [x19, #0x124]
0000000000469a70	ldr	x22, [x19, #0xd8]
0000000000469a74	cmp	x22, x21
0000000000469a78	b.eq	0x469aa0
0000000000469a7c	add	x20, x19, #0x8
0000000000469a80	ldr	x0, [x22], #0x10
0000000000469a84	ldr	x8, [x0]
0000000000469a88	ldr	x8, [x8, #0x58]
0000000000469a8c	mov	x1, x20
0000000000469a90	blr	x8
0000000000469a94	ldr	x8, [x19, #0xe0]
0000000000469a98	cmp	x22, x8
0000000000469a9c	b.ne	0x469a80
0000000000469aa0	mov	w0, #0x1
0000000000469aa4	ldp	x29, x30, [sp, #0x50]
0000000000469aa8	ldp	x20, x19, [sp, #0x40]
0000000000469aac	ldp	x22, x21, [sp, #0x30]
0000000000469ab0	add	sp, sp, #0x60
0000000000469ab4	ret
0000000000469ab8	mov	x19, x0
0000000000469abc	ldrsb	w8, [sp, #0x2f]
0000000000469ac0	tbz	w8, #0x1f, 0x469acc
0000000000469ac4	ldr	x0, [sp, #0x18]
0000000000469ac8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000469acc	mov	x0, x19
0000000000469ad0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::XMLToolbarButton::Accept(GUIVisitor*, int)`

- **符号原名**：`__ZN11XMLToolbars16XMLToolbarButton6AcceptEP10GUIVisitori`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：91 行

```asm
000000000046c6e0	sub	sp, sp, #0x70
000000000046c6e4	stp	x22, x21, [sp, #0x40]
000000000046c6e8	stp	x20, x19, [sp, #0x50]
000000000046c6ec	stp	x29, x30, [sp, #0x60]
000000000046c6f0	add	x29, sp, #0x60
000000000046c6f4	mov	x21, x2
000000000046c6f8	mov	x20, x1
000000000046c6fc	mov	x19, x0
000000000046c700	ldrsb	w8, [x0, #0x15f]
000000000046c704	tbnz	w8, #0x1f, 0x46c720
000000000046c708	add	x8, x19, #0x148
000000000046c70c	ldr	q0, [x8]
000000000046c710	str	q0, [sp, #0x20]
000000000046c714	ldr	x8, [x8, #0x10]
000000000046c718	str	x8, [sp, #0x30]
000000000046c71c	b	0x46c72c
000000000046c720	ldp	x1, x2, [x19, #0x148]
000000000046c724	add	x0, sp, #0x20
000000000046c728	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000046c72c	ldrb	w8, [sp, #0x37]
000000000046c730	sxtb	w9, w8
000000000046c734	ldr	x10, [sp, #0x28]
000000000046c738	cmp	w9, #0x0
000000000046c73c	csel	x8, x10, x8, lt
000000000046c740	cbz	x8, 0x46c7cc
000000000046c744	mov	x8, sp
000000000046c748	bl	__ZN14ToolbarContext7Context18SGetCurrentContextEv
000000000046c74c	mov	x22, sp
000000000046c750	add	x8, sp, #0x10
000000000046c754	add	x0, sp, #0x20
000000000046c758	mov	x1, sp
000000000046c75c	bl	__ZN14ToolbarContext17NativeWindowModel15SGetToolbarByIDERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEN5boost10shared_ptrINS_7ContextEEE
000000000046c760	add	x0, x22, #0x8
000000000046c764	bl	__ZN5boost6detail12shared_countD2Ev
000000000046c768	ldr	x0, [sp, #0x10]
000000000046c76c	cbz	x0, 0x46c7a4
000000000046c770	sub	w2, w21, #0x1
000000000046c774	ldr	x8, [x0]
000000000046c778	ldr	x8, [x8, #0x140]
000000000046c77c	mov	x1, x20
000000000046c780	blr	x8
000000000046c784	cbz	w0, 0x46c7a4
000000000046c788	ldr	x8, [x19, #0x38]!
000000000046c78c	ldr	x8, [x8, #0x18]
000000000046c790	mov	w20, #0x1
000000000046c794	mov	x0, x19
000000000046c798	mov	w1, #0x1
000000000046c79c	blr	x8
000000000046c7a0	b	0x46c7bc
000000000046c7a4	ldr	x8, [x19, #0x38]!
000000000046c7a8	ldr	x8, [x8, #0x18]
000000000046c7ac	mov	x0, x19
000000000046c7b0	mov	w1, #0x2
000000000046c7b4	blr	x8
000000000046c7b8	mov	w20, #0x0
000000000046c7bc	add	x8, sp, #0x10
000000000046c7c0	add	x0, x8, #0x8
000000000046c7c4	bl	__ZN5boost6detail12shared_countD2Ev
000000000046c7c8	b	0x46c7e4
000000000046c7cc	add	x1, x19, #0x38
000000000046c7d0	ldr	x8, [x20]
000000000046c7d4	ldr	x8, [x8, #0x10]
000000000046c7d8	mov	x0, x20
000000000046c7dc	blr	x8
000000000046c7e0	mov	x20, x0
000000000046c7e4	ldrsb	w8, [sp, #0x37]
000000000046c7e8	tbz	w8, #0x1f, 0x46c7f4
000000000046c7ec	ldr	x0, [sp, #0x20]
000000000046c7f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046c7f4	mov	x0, x20
000000000046c7f8	ldp	x29, x30, [sp, #0x60]
000000000046c7fc	ldp	x20, x19, [sp, #0x50]
000000000046c800	ldp	x22, x21, [sp, #0x40]
000000000046c804	add	sp, sp, #0x70
000000000046c808	ret
000000000046c80c	b	0x46c81c
000000000046c810	mov	x19, x0
000000000046c814	add	x0, x22, #0x8
000000000046c818	b	0x46c830
000000000046c81c	mov	x19, x0
000000000046c820	b	0x46c834
000000000046c824	mov	x19, x0
000000000046c828	add	x8, sp, #0x10
000000000046c82c	add	x0, x8, #0x8
000000000046c830	bl	__ZN5boost6detail12shared_countD2Ev
000000000046c834	ldrsb	w8, [sp, #0x37]
000000000046c838	tbz	w8, #0x1f, 0x46c844
000000000046c83c	ldr	x0, [sp, #0x20]
000000000046c840	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046c844	mov	x0, x19
000000000046c848	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::XMLToolbarSeparator::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11XMLToolbars19XMLToolbarSeparator11SetPropertyERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
000000000046d418	stp	x22, x21, [sp, #-0x30]!
000000000046d41c	stp	x20, x19, [sp, #0x10]
000000000046d420	stp	x29, x30, [sp, #0x20]
000000000046d424	add	x29, sp, #0x20
000000000046d428	mov	x20, x2
000000000046d42c	mov	x21, x1
000000000046d430	mov	x19, x0
000000000046d434	bl	__ZN11XMLToolbars14XMLToolbarItem11SetPropertyERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_
000000000046d438	tbz	w0, #0x0, 0x46d444
000000000046d43c	mov	w0, #0x1
000000000046d440	b	0x46d4a4
000000000046d444	ldrsb	w8, [x21, #0x17]
000000000046d448	tbnz	w8, #0x1f, 0x46d458
000000000046d44c	cmp	w8, #0xb
000000000046d450	b.eq	0x46d468
000000000046d454	b	0x46d4a0
000000000046d458	ldr	x8, [x21, #0x8]
000000000046d45c	cmp	x8, #0xb
000000000046d460	b.ne	0x46d4a0
000000000046d464	ldr	x21, [x21]
000000000046d468	ldr	x8, [x21]
000000000046d46c	mov	x9, #0x726f
000000000046d470	movk	x9, #0x6569, lsl #16
000000000046d474	movk	x9, #0x746e, lsl #32
000000000046d478	movk	x9, #0x7461, lsl #48
000000000046d47c	eor	x8, x8, x9
000000000046d480	ldur	x9, [x21, #0x3]
000000000046d484	mov	x10, #0x6e65
000000000046d488	movk	x10, #0x6174, lsl #16
000000000046d48c	movk	x10, #0x6974, lsl #32
000000000046d490	movk	x10, #0x6e6f, lsl #48
000000000046d494	eor	x9, x9, x10
000000000046d498	orr	x8, x8, x9
000000000046d49c	cbz	x8, 0x46d4b4
000000000046d4a0	mov	w0, #0x0
000000000046d4a4	ldp	x29, x30, [sp, #0x20]
000000000046d4a8	ldp	x20, x19, [sp, #0x10]
000000000046d4ac	ldp	x22, x21, [sp], #0x30
000000000046d4b0	ret
000000000046d4b4	ldrsb	w8, [x20, #0x17]
000000000046d4b8	tbnz	w8, #0x1f, 0x46d4d4
000000000046d4bc	and	w8, w8, #0xff
000000000046d4c0	cmp	w8, #0x8
000000000046d4c4	b.eq	0x46d540
000000000046d4c8	cmp	w8, #0xa
000000000046d4cc	b.eq	0x46d50c
000000000046d4d0	b	0x46d43c
000000000046d4d4	ldr	x8, [x20, #0x8]
000000000046d4d8	cmp	x8, #0x8
000000000046d4dc	b.ne	0x46d500
000000000046d4e0	ldr	x9, [x20]
000000000046d4e4	ldr	x9, [x9]
000000000046d4e8	mov	x10, #0x6576
000000000046d4ec	movk	x10, #0x7472, lsl #16
000000000046d4f0	movk	x10, #0x6369, lsl #32
000000000046d4f4	movk	x10, #0x6c61, lsl #48
000000000046d4f8	cmp	x9, x10
000000000046d4fc	b.eq	0x46d564
000000000046d500	cmp	x8, #0xa
000000000046d504	b.ne	0x46d43c
000000000046d508	ldr	x20, [x20]
000000000046d50c	ldr	x8, [x20]
000000000046d510	mov	x9, #0x6f68
000000000046d514	movk	x9, #0x6972, lsl #16
000000000046d518	movk	x9, #0x6f7a, lsl #32
000000000046d51c	movk	x9, #0x746e, lsl #48
000000000046d520	eor	x8, x8, x9
000000000046d524	ldrh	w9, [x20, #0x8]
000000000046d528	mov	w10, #0x6c61
000000000046d52c	eor	x9, x9, x10
000000000046d530	orr	x8, x8, x9
000000000046d534	cbnz	x8, 0x46d43c
000000000046d538	mov	w0, #0x0
000000000046d53c	b	0x46d568
000000000046d540	ldr	x8, [x20]
000000000046d544	mov	w0, #0x1
000000000046d548	mov	x9, #0x6576
000000000046d54c	movk	x9, #0x7472, lsl #16
000000000046d550	movk	x9, #0x6369, lsl #32
000000000046d554	movk	x9, #0x6c61, lsl #48
000000000046d558	cmp	x8, x9
000000000046d55c	b.ne	0x46d4a4
000000000046d560	b	0x46d568
000000000046d564	mov	w0, #0x1
000000000046d568	str	w0, [x19, #0x104]
000000000046d56c	b	0x46d43c
```

### `XMLToolbars::ToolbarModel::SSetupToolDefinitions(std::__1::vector<XMLToolbars::ToolDefinition, std::__1::allocator<XMLToolbars::ToolDefinition>> const&)`

- **符号原名**：`__ZN11XMLToolbars12ToolbarModel21SSetupToolDefinitionsERKNSt3__16vectorINS_14ToolDefinitionENS1_9allocatorIS3_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：79 行

```asm
0000000000468f10	sub	sp, sp, #0x90
0000000000468f14	stp	x24, x23, [sp, #0x50]
0000000000468f18	stp	x22, x21, [sp, #0x60]
0000000000468f1c	stp	x20, x19, [sp, #0x70]
0000000000468f20	stp	x29, x30, [sp, #0x80]
0000000000468f24	add	x29, sp, #0x80
0000000000468f28	ldp	x22, x8, [x0]
0000000000468f2c	cmp	x22, x8
0000000000468f30	b.eq	0x469004
0000000000468f34	mov	x19, x0
0000000000468f38	add	x8, sp, #0x20
0000000000468f3c	add	x20, x8, #0x10
0000000000468f40	adrp	x21, 428 ; 0x614000
0000000000468f44	add	x21, x21, #0xcff ; literal pool for: ""
0000000000468f48	mov	w23, #0x1
0000000000468f4c	add	x0, sp, #0x8
0000000000468f50	mov	x1, x21
0000000000468f54	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000468f58	str	wzr, [sp, #0x20]
0000000000468f5c	strb	wzr, [sp, #0x24]
0000000000468f60	str	wzr, [sp, #0x28]
0000000000468f64	ldrsb	w8, [sp, #0x1f]
0000000000468f68	tbnz	w8, #0x1f, 0x468f84
0000000000468f6c	ldur	q0, [sp, #0x8]
0000000000468f70	str	q0, [x20]
0000000000468f74	ldr	x8, [sp, #0x18]
0000000000468f78	str	x8, [x20, #0x10]
0000000000468f7c	str	wzr, [sp, #0x48]
0000000000468f80	b	0x468fa4
0000000000468f84	ldp	x1, x2, [sp, #0x8]
0000000000468f88	mov	x0, x20
0000000000468f8c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000468f90	ldrsb	w8, [sp, #0x1f]
0000000000468f94	str	wzr, [sp, #0x48]
0000000000468f98	tbz	w8, #0x1f, 0x468fa4
0000000000468f9c	ldr	x0, [sp, #0x8]
0000000000468fa0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000468fa4	strb	w23, [sp, #0x24]
0000000000468fa8	ldrh	w8, [x22, #0x28]
0000000000468fac	str	w8, [sp, #0x20]
0000000000468fb0	ldr	w8, [x22]
0000000000468fb4	str	w8, [sp, #0x28]
0000000000468fb8	add	x1, x22, #0x10
0000000000468fbc	mov	x0, x20
0000000000468fc0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000468fc4	ldr	w8, [x22, #0xc]
0000000000468fc8	str	w8, [sp, #0x48]
0000000000468fcc	add	x0, sp, #0x20
0000000000468fd0	bl	__ZN14ToolbarContext7Command11SAddCommandERKNS_17CommandDefinitionE
0000000000468fd4	ldrh	w0, [x22, #0x28]
0000000000468fd8	ldr	w1, [x22, #0x4]
0000000000468fdc	ldrh	w2, [x22, #0x8]
0000000000468fe0	bl	__ZN14ToolbarContext7Context15SAddToolCommandEjit
0000000000468fe4	ldrsb	w8, [sp, #0x47]
0000000000468fe8	tbz	w8, #0x1f, 0x468ff4
0000000000468fec	ldr	x0, [sp, #0x30]
0000000000468ff0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000468ff4	add	x22, x22, #0x30
0000000000468ff8	ldr	x8, [x19, #0x8]
0000000000468ffc	cmp	x22, x8
0000000000469000	b.ne	0x468f4c
0000000000469004	ldp	x29, x30, [sp, #0x80]
0000000000469008	ldp	x20, x19, [sp, #0x70]
000000000046900c	ldp	x22, x21, [sp, #0x60]
0000000000469010	ldp	x24, x23, [sp, #0x50]
0000000000469014	add	sp, sp, #0x90
0000000000469018	ret
000000000046901c	mov	x19, x0
0000000000469020	ldrsb	w8, [sp, #0x1f]
0000000000469024	tbz	w8, #0x1f, 0x469044
0000000000469028	ldr	x0, [sp, #0x8]
000000000046902c	b	0x469040
0000000000469030	mov	x19, x0
0000000000469034	ldrsb	w8, [sp, #0x47]
0000000000469038	tbz	w8, #0x1f, 0x469044
000000000046903c	ldr	x0, [sp, #0x30]
0000000000469040	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000469044	mov	x0, x19
0000000000469048	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::XMLToolbarItem::GetAppropriateTooltip(bool) const`

- **符号原名**：`__ZNK11XMLToolbars14XMLToolbarItem21GetAppropriateTooltipEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：71 行

```asm
000000000046b7c0	sub	sp, sp, #0x60
000000000046b7c4	stp	x22, x21, [sp, #0x30]
000000000046b7c8	stp	x20, x19, [sp, #0x40]
000000000046b7cc	stp	x29, x30, [sp, #0x50]
000000000046b7d0	add	x29, sp, #0x50
000000000046b7d4	mov	x21, x1
000000000046b7d8	mov	x22, x0
000000000046b7dc	mov	x20, x8
000000000046b7e0	ldp	x9, x8, [x0, #0xc8]
000000000046b7e4	str	x9, [x20]
000000000046b7e8	mov	x19, x20
000000000046b7ec	str	x8, [x19, #0x8]!
000000000046b7f0	cbz	x8, 0x46b800
000000000046b7f4	add	x8, x8, #0x8
000000000046b7f8	mov	w9, #0x1
000000000046b7fc	ldadd	w9, w8, [x8]
000000000046b800	cbz	w21, 0x46b818
000000000046b804	mov	x1, x22
000000000046b808	ldr	x8, [x1, #0xd8]!
000000000046b80c	cbz	x8, 0x46b818
000000000046b810	mov	x0, x20
000000000046b814	bl	__ZN5boost10shared_ptrIN14ToolbarContext7TooltipEEaSERKS3_
000000000046b818	ldr	x8, [x20]
000000000046b81c	cbnz	x8, 0x46b8a0
000000000046b820	ldrsb	w8, [x22, #0xaf]
000000000046b824	tbnz	w8, #0x1f, 0x46b834
000000000046b828	and	x8, x8, #0xff
000000000046b82c	cbnz	x8, 0x46b83c
000000000046b830	b	0x46b8a0
000000000046b834	ldr	x8, [x22, #0xa0]
000000000046b838	cbz	x8, 0x46b8a0
000000000046b83c	add	x0, x22, #0x98
000000000046b840	add	x8, sp, #0x10
000000000046b844	bl	__ZN14ToolbarContext10CommandSet21SGetDefinitionForNameERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000046b848	ldr	x0, [sp, #0x10]
000000000046b84c	cbz	x0, 0x46b894
000000000046b850	ldr	x8, [x0]
000000000046b854	ldr	x9, [x8, #0x50]
000000000046b858	mov	x22, sp
000000000046b85c	mov	x8, sp
000000000046b860	mov	x1, x21
000000000046b864	blr	x9
000000000046b868	add	x8, sp, #0x20
000000000046b86c	add	x0, x8, #0x8
000000000046b870	add	x19, x22, #0x8
000000000046b874	ldp	x8, x9, [sp]
000000000046b878	stp	xzr, xzr, [sp]
000000000046b87c	ldp	x10, x11, [x20]
000000000046b880	stp	x8, x9, [x20]
000000000046b884	stp	x10, x11, [sp, #0x20]
000000000046b888	bl	__ZN5boost6detail12shared_countD2Ev
000000000046b88c	mov	x0, x19
000000000046b890	bl	__ZN5boost6detail12shared_countD2Ev
000000000046b894	add	x8, sp, #0x10
000000000046b898	add	x0, x8, #0x8
000000000046b89c	bl	__ZN5boost6detail12shared_countD2Ev
000000000046b8a0	ldp	x29, x30, [sp, #0x50]
000000000046b8a4	ldp	x20, x19, [sp, #0x40]
000000000046b8a8	ldp	x22, x21, [sp, #0x30]
000000000046b8ac	add	sp, sp, #0x60
000000000046b8b0	ret
000000000046b8b4	mov	x20, x0
000000000046b8b8	add	x8, sp, #0x10
000000000046b8bc	add	x0, x8, #0x8
000000000046b8c0	bl	__ZN5boost6detail12shared_countD2Ev
000000000046b8c4	b	0x46b8cc
000000000046b8c8	mov	x20, x0
000000000046b8cc	mov	x0, x19
000000000046b8d0	bl	__ZN5boost6detail12shared_countD2Ev
000000000046b8d4	mov	x0, x20
000000000046b8d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::ToolbarModel::~ToolbarModel()`

- **符号原名**：`__ZN11XMLToolbars12ToolbarModelD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
0000000000469770	sub	sp, sp, #0x40
0000000000469774	stp	x22, x21, [sp, #0x10]
0000000000469778	stp	x20, x19, [sp, #0x20]
000000000046977c	stp	x29, x30, [sp, #0x30]
0000000000469780	add	x29, sp, #0x30
0000000000469784	mov	x19, x0
0000000000469788	adrp	x8, 575 ; 0x6a8000
000000000046978c	add	x8, x8, #0x898
0000000000469790	str	x8, [x0]
0000000000469794	mov	x22, x0
0000000000469798	ldr	x20, [x22, #0xd8]!
000000000046979c	ldr	x8, [x0, #0xe0]
00000000004697a0	cmp	x8, x20
00000000004697a4	b.eq	0x4697c0
00000000004697a8	sub	x21, x8, #0x10
00000000004697ac	sub	x0, x8, #0x8
00000000004697b0	bl	__ZN5boost6detail12shared_countD2Ev
00000000004697b4	mov	x8, x21
00000000004697b8	cmp	x21, x20
00000000004697bc	b.ne	0x4697a8
00000000004697c0	str	x20, [x19, #0xe0]
00000000004697c4	ldp	x8, x9, [x19, #0x160]
00000000004697c8	stp	xzr, xzr, [x19, #0x160]
00000000004697cc	mov	x10, sp
00000000004697d0	add	x0, x10, #0x8
00000000004697d4	add	x20, x19, #0x168
00000000004697d8	stp	x8, x9, [sp]
00000000004697dc	bl	__ZN5boost6detail12shared_countD2Ev
00000000004697e0	ldp	x8, x9, [x19, #0x170]
00000000004697e4	stp	xzr, xzr, [x19, #0x170]
00000000004697e8	add	x21, x19, #0x178
00000000004697ec	stp	x8, x9, [sp]
00000000004697f0	bl	__ZN5boost6detail12shared_countD2Ev
00000000004697f4	mov	x0, x21
00000000004697f8	bl	__ZN5boost6detail12shared_countD2Ev
00000000004697fc	mov	x0, x20
0000000000469800	bl	__ZN5boost6detail12shared_countD2Ev
0000000000469804	add	x8, x19, #0x148
0000000000469808	str	x8, [sp]
000000000046980c	mov	x0, sp
0000000000469810	bl	__ZNSt3__16vectorINS0_IN11XMLToolbars19ToolbarCellGeometryENS_9allocatorIS2_EEEENS3_IS5_EEE16__destroy_vectorclB8ue170006Ev
0000000000469814	add	x8, x19, #0x130
0000000000469818	str	x8, [sp]
000000000046981c	mov	x0, sp
0000000000469820	bl	__ZNSt3__16vectorINS0_IN11XMLToolbars19ToolbarCellGeometryENS_9allocatorIS2_EEEENS3_IS5_EEE16__destroy_vectorclB8ue170006Ev
0000000000469824	add	x0, x19, #0xf0
0000000000469828	ldr	x1, [x19, #0xf8]
000000000046982c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrIN14ToolbarContext7GraphicEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
0000000000469830	str	x22, [sp]
0000000000469834	mov	x0, sp
0000000000469838	bl	__ZNSt3__16vectorIN5boost10shared_ptrIN11XMLToolbars14XMLToolbarItemEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
000000000046983c	add	x0, x19, #0xd0
0000000000469840	bl	__ZN5boost6detail12shared_countD2Ev
0000000000469844	mov	x0, x19
0000000000469848	bl	__ZN14ToolbarContext17NativeWindowModelD2Ev
000000000046984c	ldp	x29, x30, [sp, #0x30]
0000000000469850	ldp	x20, x19, [sp, #0x20]
0000000000469854	ldp	x22, x21, [sp, #0x10]
0000000000469858	add	sp, sp, #0x40
000000000046985c	ret
```

### `XMLToolbars::XMLToolbarItem::GetAppropriateGraphic() const`

- **符号原名**：`__ZNK11XMLToolbars14XMLToolbarItem21GetAppropriateGraphicEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
00000000004694a4	sub	sp, sp, #0x60
00000000004694a8	stp	x24, x23, [sp, #0x20]
00000000004694ac	stp	x22, x21, [sp, #0x30]
00000000004694b0	stp	x20, x19, [sp, #0x40]
00000000004694b4	stp	x29, x30, [sp, #0x50]
00000000004694b8	add	x29, sp, #0x50
00000000004694bc	mov	x20, x0
00000000004694c0	mov	x19, x8
00000000004694c4	stp	xzr, xzr, [x8]
00000000004694c8	add	x0, x0, #0x38
00000000004694cc	mov	w1, #0x4
00000000004694d0	bl	__ZNK14ToolbarContext14StatusListener15GetDataSourceIDENS_14DataSourceTypeE
00000000004694d4	cbz	w0, 0x469514
00000000004694d8	mov	x21, sp
00000000004694dc	mov	x8, sp
00000000004694e0	bl	__ZN14ToolbarContext17StatusBroadcaster16SGetSourcedImageEj
00000000004694e4	add	x8, sp, #0x10
00000000004694e8	add	x0, x8, #0x8
00000000004694ec	add	x21, x21, #0x8
00000000004694f0	ldp	x23, x22, [sp]
00000000004694f4	stp	xzr, xzr, [sp]
00000000004694f8	stp	xzr, xzr, [sp, #0x10]
00000000004694fc	stp	x23, x22, [x19]
0000000000469500	bl	__ZN5boost6detail12shared_countD2Ev
0000000000469504	mov	x0, x21
0000000000469508	bl	__ZN5boost6detail12shared_countD2Ev
000000000046950c	cbnz	x23, 0x469558
0000000000469510	b	0x469518
0000000000469514	mov	x22, #0x0
0000000000469518	ldp	x0, x8, [x20, #0xe8]
000000000046951c	cmp	x0, x8
0000000000469520	b.eq	0x469558
0000000000469524	mov	x20, sp
0000000000469528	mov	x8, sp
000000000046952c	bl	__ZN14ToolbarContext7Context17SGetCachedGraphicERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000469530	add	x8, sp, #0x10
0000000000469534	add	x0, x8, #0x8
0000000000469538	add	x20, x20, #0x8
000000000046953c	ldp	x8, x9, [sp]
0000000000469540	stp	xzr, xzr, [sp]
0000000000469544	stp	x8, x9, [x19]
0000000000469548	stp	xzr, x22, [sp, #0x10]
000000000046954c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000469550	mov	x0, x20
0000000000469554	bl	__ZN5boost6detail12shared_countD2Ev
0000000000469558	ldp	x29, x30, [sp, #0x50]
000000000046955c	ldp	x20, x19, [sp, #0x40]
0000000000469560	ldp	x22, x21, [sp, #0x30]
0000000000469564	ldp	x24, x23, [sp, #0x20]
0000000000469568	add	sp, sp, #0x60
000000000046956c	ret
0000000000469570	b	0x469578
0000000000469574	b	0x469578
0000000000469578	mov	x20, x0
000000000046957c	add	x0, x19, #0x8
0000000000469580	bl	__ZN5boost6detail12shared_countD2Ev
0000000000469584	mov	x0, x20
0000000000469588	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::XMLButtonWrapper::IsEnabled() const`

- **符号原名**：`__ZNK11XMLToolbars16XMLButtonWrapper9IsEnabledEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
000000000046dc0c	sub	sp, sp, #0x50
000000000046dc10	stp	x20, x19, [sp, #0x30]
000000000046dc14	stp	x29, x30, [sp, #0x40]
000000000046dc18	add	x29, sp, #0x40
000000000046dc1c	ldrb	w8, [x0, #0x10]
000000000046dc20	cbz	w8, 0x46dc54
000000000046dc24	mov	x19, x0
000000000046dc28	add	x8, sp, #0x18
000000000046dc2c	bl	__ZNK11XMLToolbars16XMLButtonWrapper15GetSubToolbarIDEv
000000000046dc30	ldrb	w8, [sp, #0x2f]
000000000046dc34	sxtb	w20, w8
000000000046dc38	ldr	x9, [sp, #0x20]
000000000046dc3c	cmp	w20, #0x0
000000000046dc40	csel	x8, x9, x8, lt
000000000046dc44	cbz	x8, 0x46dc5c
000000000046dc48	mov	w19, #0x1
000000000046dc4c	tbz	w20, #0x7, 0x46dcbc
000000000046dc50	b	0x46dcb4
000000000046dc54	mov	w19, #0x0
000000000046dc58	b	0x46dcbc
000000000046dc5c	ldr	x0, [x19, #0x48]
000000000046dc60	cbz	x0, 0x46dc88
000000000046dc64	adrp	x1, 571 ; 0x6a8000
000000000046dc68	add	x1, x1, #0xf60
000000000046dc6c	adrp	x2, 571 ; 0x6a8000
000000000046dc70	add	x2, x2, #0xf98
000000000046dc74	mov	x3, #0x0
000000000046dc78	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000046dc7c	cbz	x0, 0x46dc88
000000000046dc80	ldr	w8, [x0, #0x104]
000000000046dc84	cbnz	w8, 0x46dc48
000000000046dc88	add	x20, sp, #0x8
000000000046dc8c	add	x8, sp, #0x8
000000000046dc90	mov	x0, x19
000000000046dc94	bl	__ZNK11XMLToolbars16XMLButtonWrapper21GetAppropriateGraphicEv
000000000046dc98	ldr	x8, [sp, #0x8]
000000000046dc9c	cmp	x8, #0x0
000000000046dca0	cset	w19, ne
000000000046dca4	add	x0, x20, #0x8
000000000046dca8	bl	__ZN5boost6detail12shared_countD2Ev
000000000046dcac	ldrb	w20, [sp, #0x2f]
000000000046dcb0	tbz	w20, #0x7, 0x46dcbc
000000000046dcb4	ldr	x0, [sp, #0x18]
000000000046dcb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046dcbc	mov	x0, x19
000000000046dcc0	ldp	x29, x30, [sp, #0x40]
000000000046dcc4	ldp	x20, x19, [sp, #0x30]
000000000046dcc8	add	sp, sp, #0x50
000000000046dccc	ret
000000000046dcd0	mov	x19, x0
000000000046dcd4	ldrsb	w8, [sp, #0x2f]
000000000046dcd8	tbz	w8, #0x1f, 0x46dce4
000000000046dcdc	ldr	x0, [sp, #0x18]
000000000046dce0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000046dce4	mov	x0, x19
000000000046dce8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::XMLToolbarItem::HandleToggleChange()`

- **符号原名**：`__ZN11XMLToolbars14XMLToolbarItem18HandleToggleChangeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
000000000046c390	sub	sp, sp, #0x50
000000000046c394	stp	x22, x21, [sp, #0x20]
000000000046c398	stp	x20, x19, [sp, #0x30]
000000000046c39c	stp	x29, x30, [sp, #0x40]
000000000046c3a0	add	x29, sp, #0x40
000000000046c3a4	mov	x19, x0
000000000046c3a8	ldrsb	w8, [x0, #0xc7]
000000000046c3ac	tbnz	w8, #0x1f, 0x46c3bc
000000000046c3b0	and	x8, x8, #0xff
000000000046c3b4	cbnz	x8, 0x46c3c4
000000000046c3b8	b	0x46c438
000000000046c3bc	ldr	x8, [x19, #0xb8]
000000000046c3c0	cbz	x8, 0x46c438
000000000046c3c4	add	x0, x19, #0x38
000000000046c3c8	ldr	x8, [x0]
000000000046c3cc	ldr	x8, [x8, #0x38]
000000000046c3d0	blr	x8
000000000046c3d4	cbz	w0, 0x46c438
000000000046c3d8	add	x0, x19, #0xb0
000000000046c3dc	bl	__ZN14ToolbarContext17StatusBroadcaster21SGetDataSourceFromTagERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000046c3e0	cbz	w0, 0x46c438
000000000046c3e4	mov	x20, x0
000000000046c3e8	add	x22, sp, #0x10
000000000046c3ec	add	x8, sp, #0x10
000000000046c3f0	mov	x0, x19
000000000046c3f4	bl	__ZNK11XMLToolbars14XMLToolbarItem21GetAppropriateGraphicEv
000000000046c3f8	mov	x8, sp
000000000046c3fc	add	x21, x8, #0x8
000000000046c400	add	x19, x22, #0x8
000000000046c404	ldp	x9, x8, [sp, #0x10]
000000000046c408	stp	x9, x8, [sp]
000000000046c40c	cbz	x8, 0x46c41c
000000000046c410	add	x8, x8, #0x8
000000000046c414	mov	w9, #0x1
000000000046c418	ldadd	w9, w8, [x8]
000000000046c41c	mov	x1, sp
000000000046c420	mov	x0, x20
000000000046c424	bl	__ZN14ToolbarContext17StatusBroadcaster16SSetSourcedImageEjN5boost10shared_ptrINS_7GraphicEEE
000000000046c428	mov	x0, x21
000000000046c42c	bl	__ZN5boost6detail12shared_countD2Ev
000000000046c430	mov	x0, x19
000000000046c434	bl	__ZN5boost6detail12shared_countD2Ev
000000000046c438	ldp	x29, x30, [sp, #0x40]
000000000046c43c	ldp	x20, x19, [sp, #0x30]
000000000046c440	ldp	x22, x21, [sp, #0x20]
000000000046c444	add	sp, sp, #0x50
000000000046c448	ret
000000000046c44c	mov	x20, x0
000000000046c450	mov	x0, x21
000000000046c454	bl	__ZN5boost6detail12shared_countD2Ev
000000000046c458	mov	x0, x19
000000000046c45c	bl	__ZN5boost6detail12shared_countD2Ev
000000000046c460	mov	x0, x20
000000000046c464	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::XMLButtonWrapper::GetAppropriateTitle() const`

- **符号原名**：`__ZNK11XMLToolbars16XMLButtonWrapper19GetAppropriateTitleEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
000000000046dd64	sub	sp, sp, #0x50
000000000046dd68	stp	x22, x21, [sp, #0x20]
000000000046dd6c	stp	x20, x19, [sp, #0x30]
000000000046dd70	stp	x29, x30, [sp, #0x40]
000000000046dd74	add	x29, sp, #0x40
000000000046dd78	stp	xzr, xzr, [x8]
000000000046dd7c	ldr	x0, [x0, #0x48]
000000000046dd80	cbz	x0, 0x46de20
000000000046dd84	mov	x19, x8
000000000046dd88	adrp	x1, 571 ; 0x6a8000
000000000046dd8c	add	x1, x1, #0xf60
000000000046dd90	adrp	x2, 571 ; 0x6a8000
000000000046dd94	add	x2, x2, #0xf98
000000000046dd98	mov	x3, #0x0
000000000046dd9c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000046dda0	cbz	x0, 0x46de20
000000000046dda4	stp	xzr, xzr, [sp]
000000000046dda8	ldp	x8, x9, [x0, #0x118]
000000000046ddac	cmp	x8, x9
000000000046ddb0	b.eq	0x46dde0
000000000046ddb4	add	x9, sp, #0x10
000000000046ddb8	add	x0, x9, #0x8
000000000046ddbc	ldp	x21, x8, [x8]
000000000046ddc0	str	x8, [sp, #0x18]
000000000046ddc4	cbz	x8, 0x46ddec
000000000046ddc8	add	x8, x8, #0x8
000000000046ddcc	mov	w9, #0x1
000000000046ddd0	ldadd	w9, w8, [x8]
000000000046ddd4	ldr	x22, [sp, #0x18]
000000000046ddd8	ldr	x8, [sp, #0x8]
000000000046dddc	b	0x46ddf0
000000000046dde0	mov	x22, #0x0
000000000046dde4	mov	x21, #0x0
000000000046dde8	b	0x46ddf8
000000000046ddec	mov	x22, #0x0
000000000046ddf0	stp	xzr, x8, [sp, #0x10]
000000000046ddf4	bl	__ZN5boost6detail12shared_countD2Ev
000000000046ddf8	add	x8, sp, #0x10
000000000046ddfc	add	x0, x8, #0x8
000000000046de00	mov	x8, sp
000000000046de04	stp	xzr, xzr, [sp]
000000000046de08	add	x20, x8, #0x8
000000000046de0c	stp	xzr, xzr, [sp, #0x10]
000000000046de10	stp	x21, x22, [x19]
000000000046de14	bl	__ZN5boost6detail12shared_countD2Ev
000000000046de18	mov	x0, x20
000000000046de1c	bl	__ZN5boost6detail12shared_countD2Ev
000000000046de20	ldp	x29, x30, [sp, #0x40]
000000000046de24	ldp	x20, x19, [sp, #0x30]
000000000046de28	ldp	x22, x21, [sp, #0x20]
000000000046de2c	add	sp, sp, #0x50
000000000046de30	ret
```

### `XMLToolbars::ToolbarModel::SThemeHasAValidToolbar(boost::shared_ptr<MacFileReference> const&)`

- **符号原名**：`__ZN11XMLToolbars12ToolbarModel22SThemeHasAValidToolbarERKN5boost10shared_ptrI16MacFileReferenceEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
0000000000468d98	sub	sp, sp, #0x40
0000000000468d9c	stp	x20, x19, [sp, #0x20]
0000000000468da0	stp	x29, x30, [sp, #0x30]
0000000000468da4	add	x29, sp, #0x30
0000000000468da8	mov	x19, x0
0000000000468dac	ldr	x0, [x0]
0000000000468db0	cbz	x0, 0x468e14
0000000000468db4	ldr	x8, [x0]
0000000000468db8	ldr	x8, [x8, #0x70]
0000000000468dbc	blr	x8
0000000000468dc0	cbz	w0, 0x468e14
0000000000468dc4	stp	xzr, xzr, [sp, #0x8]
0000000000468dc8	str	xzr, [sp]
0000000000468dcc	ldr	x0, [x19]
0000000000468dd0	ldr	x8, [x0]
0000000000468dd4	ldr	x8, [x8, #0x98]
0000000000468dd8	mov	x1, sp
0000000000468ddc	blr	x8
0000000000468de0	cbz	w0, 0x468e1c
0000000000468de4	ldr	x8, [sp]
0000000000468de8	mov	x19, x8
0000000000468dec	ldr	x20, [sp, #0x8]
0000000000468df0	cmp	x8, x20
0000000000468df4	b.eq	0x468e08
0000000000468df8	mov	x0, x19
0000000000468dfc	bl	__ZN11XMLToolbars12ToolbarModel22SContainsAValidToolbarERKN5boost10shared_ptrI16MacFileReferenceEE
0000000000468e00	add	x8, x19, #0x10
0000000000468e04	tbz	w0, #0x0, 0x468de8
0000000000468e08	cmp	x19, x20
0000000000468e0c	cset	w19, ne
0000000000468e10	b	0x468e20
0000000000468e14	mov	w19, #0x0
0000000000468e18	b	0x468e30
0000000000468e1c	mov	w19, #0x0
0000000000468e20	mov	x8, sp
0000000000468e24	str	x8, [sp, #0x18]
0000000000468e28	add	x0, sp, #0x18
0000000000468e2c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000468e30	mov	x0, x19
0000000000468e34	ldp	x29, x30, [sp, #0x30]
0000000000468e38	ldp	x20, x19, [sp, #0x20]
0000000000468e3c	add	sp, sp, #0x40
0000000000468e40	ret
0000000000468e44	b	0x468e48
0000000000468e48	mov	x19, x0
0000000000468e4c	mov	x8, sp
0000000000468e50	str	x8, [sp, #0x18]
0000000000468e54	add	x0, sp, #0x18
0000000000468e58	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000468e5c	mov	x0, x19
0000000000468e60	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::ToolbarModel::CalculateRect(ToolbarLayout::Orientation) const`

- **符号原名**：`__ZNK11XMLToolbars12ToolbarModel13CalculateRectEN13ToolbarLayout11OrientationE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
000000000046ac78	sub	sp, sp, #0x50
000000000046ac7c	stp	x22, x21, [sp, #0x20]
000000000046ac80	stp	x20, x19, [sp, #0x30]
000000000046ac84	stp	x29, x30, [sp, #0x40]
000000000046ac88	add	x29, sp, #0x40
000000000046ac8c	cmp	w1, #0x0
000000000046ac90	mov	w8, #0x11c
000000000046ac94	mov	w9, #0x10c
000000000046ac98	csel	x8, x9, x8, eq
000000000046ac9c	ldr	w19, [x0, x8]
000000000046aca0	mov	w8, #0x118
000000000046aca4	mov	w9, #0x108
000000000046aca8	csel	x8, x9, x8, eq
000000000046acac	ldr	w20, [x0, x8]
000000000046acb0	cmp	w19, #0x0
000000000046acb4	ccmp	w20, #0x0, #0x4, ne
000000000046acb8	b.ne	0x46acc4
000000000046acbc	mov	x0, #0x0
000000000046acc0	b	0x46ad24
000000000046acc4	ldr	x8, [x0]
000000000046acc8	ldr	x9, [x8, #0x160]
000000000046accc	mov	x21, sp
000000000046acd0	mov	x8, sp
000000000046acd4	blr	x9
000000000046acd8	sub	w8, w19, #0x1
000000000046acdc	ldr	x9, [sp]
000000000046ace0	mov	w10, #0x18
000000000046ace4	umull	x8, w8, w10
000000000046ace8	sub	w10, w20, #0x1
000000000046acec	ldr	x8, [x9, x8]
000000000046acf0	add	x8, x8, w10, uxtw #4
000000000046acf4	ldp	w9, w10, [x8]
000000000046acf8	ldp	w11, w8, [x8, #0x8]
000000000046acfc	add	w8, w10, w8
000000000046ad00	add	w19, w8, #0x2
000000000046ad04	add	w8, w9, w11
000000000046ad08	add	w20, w8, #0x2
000000000046ad0c	str	x21, [sp, #0x18]
000000000046ad10	add	x0, sp, #0x18
000000000046ad14	bl	__ZNSt3__16vectorINS0_IN11XMLToolbars19ToolbarCellGeometryENS_9allocatorIS2_EEEENS3_IS5_EEE16__destroy_vectorclB8ue170006Ev
000000000046ad18	lsl	x0, x20, #48
000000000046ad1c	and	w8, w19, #0xffff
000000000046ad20	bfi	x0, x8, #32, #16
000000000046ad24	ldp	x29, x30, [sp, #0x40]
000000000046ad28	ldp	x20, x19, [sp, #0x30]
000000000046ad2c	ldp	x22, x21, [sp, #0x20]
000000000046ad30	add	sp, sp, #0x50
000000000046ad34	ret
```

### `XMLToolbars::XMLToolbarButton::GetAppropriateMenu() const`

- **符号原名**：`__ZNK11XMLToolbars16XMLToolbarButton18GetAppropriateMenuEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
000000000046d2ac	sub	sp, sp, #0x40
000000000046d2b0	stp	x20, x19, [sp, #0x20]
000000000046d2b4	stp	x29, x30, [sp, #0x30]
000000000046d2b8	add	x29, sp, #0x30
000000000046d2bc	mov	x19, x8
000000000046d2c0	stp	xzr, xzr, [x8]
000000000046d2c4	ldp	x1, x8, [x0, #0x130]
000000000046d2c8	cmp	x1, x8
000000000046d2cc	b.eq	0x46d338
000000000046d2d0	mov	x0, x19
000000000046d2d4	bl	__ZN5boost10shared_ptrIN14ToolbarContext7XMLMenuEEaSERKS3_
000000000046d2d8	ldr	x8, [x19]
000000000046d2dc	cbz	x8, 0x46d338
000000000046d2e0	ldrsb	w9, [x8, #0x97]
000000000046d2e4	tbnz	w9, #0x1f, 0x46d2f4
000000000046d2e8	and	x9, x9, #0xff
000000000046d2ec	cbnz	x9, 0x46d2fc
000000000046d2f0	b	0x46d338
000000000046d2f4	ldr	x9, [x8, #0x88]
000000000046d2f8	cbz	x9, 0x46d338
000000000046d2fc	add	x0, x8, #0x80
000000000046d300	mov	x20, sp
000000000046d304	mov	x8, sp
000000000046d308	bl	__ZN14ToolbarContext7Context13SGetMenuForIDERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000046d30c	add	x8, sp, #0x10
000000000046d310	add	x0, x8, #0x8
000000000046d314	add	x20, x20, #0x8
000000000046d318	ldp	x8, x9, [sp]
000000000046d31c	stp	xzr, xzr, [sp]
000000000046d320	ldp	x10, x11, [x19]
000000000046d324	stp	x8, x9, [x19]
000000000046d328	stp	x10, x11, [sp, #0x10]
000000000046d32c	bl	__ZN5boost6detail12shared_countD2Ev
000000000046d330	mov	x0, x20
000000000046d334	bl	__ZN5boost6detail12shared_countD2Ev
000000000046d338	ldp	x29, x30, [sp, #0x30]
000000000046d33c	ldp	x20, x19, [sp, #0x20]
000000000046d340	add	sp, sp, #0x40
000000000046d344	ret
000000000046d348	mov	x20, x0
000000000046d34c	add	x0, x19, #0x8
000000000046d350	bl	__ZN5boost6detail12shared_countD2Ev
000000000046d354	mov	x0, x20
000000000046d358	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::ToolbarModel::SCreateToolbars(boost::shared_ptr<MacFileReference> const&)`

- **符号原名**：`__ZN11XMLToolbars12ToolbarModel15SCreateToolbarsERKN5boost10shared_ptrI16MacFileReferenceEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
0000000000468e64	sub	sp, sp, #0x40
0000000000468e68	stp	x20, x19, [sp, #0x20]
0000000000468e6c	stp	x29, x30, [sp, #0x30]
0000000000468e70	add	x29, sp, #0x30
0000000000468e74	mov	x19, x0
0000000000468e78	ldr	x0, [x0]
0000000000468e7c	cbz	x0, 0x468ee0
0000000000468e80	ldr	x8, [x0]
0000000000468e84	ldr	x8, [x8, #0x70]
0000000000468e88	blr	x8
0000000000468e8c	cbz	w0, 0x468ee0
0000000000468e90	stp	xzr, xzr, [sp, #0x8]
0000000000468e94	str	xzr, [sp]
0000000000468e98	ldr	x0, [x19]
0000000000468e9c	ldr	x8, [x0]
0000000000468ea0	ldr	x8, [x8, #0x98]
0000000000468ea4	mov	x1, sp
0000000000468ea8	blr	x8
0000000000468eac	cbz	w0, 0x468ed0
0000000000468eb0	ldr	x19, [sp]
0000000000468eb4	ldr	x8, [sp, #0x8]
0000000000468eb8	cmp	x19, x8
0000000000468ebc	b.eq	0x468ed0
0000000000468ec0	mov	x0, x19
0000000000468ec4	bl	__ZN11XMLToolbars12ToolbarModel15SCreateAToolbarERKN5boost10shared_ptrI16MacFileReferenceEE
0000000000468ec8	add	x19, x19, #0x10
0000000000468ecc	b	0x468eb4
0000000000468ed0	mov	x8, sp
0000000000468ed4	str	x8, [sp, #0x18]
0000000000468ed8	add	x0, sp, #0x18
0000000000468edc	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000468ee0	ldp	x29, x30, [sp, #0x30]
0000000000468ee4	ldp	x20, x19, [sp, #0x20]
0000000000468ee8	add	sp, sp, #0x40
0000000000468eec	ret
0000000000468ef0	b	0x468ef4
0000000000468ef4	mov	x19, x0
0000000000468ef8	mov	x8, sp
0000000000468efc	str	x8, [sp, #0x18]
0000000000468f00	add	x0, sp, #0x18
0000000000468f04	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000468f08	mov	x0, x19
0000000000468f0c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::XMLToolbarItem::Complete(boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN11XMLToolbars14XMLToolbarItem8CompleteERKN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
000000000046c004	stp	x20, x19, [sp, #-0x20]!
000000000046c008	stp	x29, x30, [sp, #0x10]
000000000046c00c	add	x29, sp, #0x10
000000000046c010	mov	x19, x0
000000000046c014	ldr	w8, [x0, #0x80]
000000000046c018	cmn	w8, #0x1
000000000046c01c	b.ne	0x46c028
000000000046c020	ldr	w8, [x19, #0x74]
000000000046c024	str	w8, [x19, #0x80]
000000000046c028	ldr	w8, [x19, #0x84]
000000000046c02c	cmn	w8, #0x1
000000000046c030	b.ne	0x46c03c
000000000046c034	ldr	w8, [x19, #0x70]
000000000046c038	str	w8, [x19, #0x84]
000000000046c03c	ldr	w8, [x19, #0x88]
000000000046c040	cmn	w8, #0x1
000000000046c044	b.ne	0x46c050
000000000046c048	ldr	w8, [x19, #0x7c]
000000000046c04c	str	w8, [x19, #0x88]
000000000046c050	ldr	w8, [x19, #0x8c]
000000000046c054	cmn	w8, #0x1
000000000046c058	b.ne	0x46c064
000000000046c05c	ldr	w8, [x19, #0x78]
000000000046c060	str	w8, [x19, #0x8c]
000000000046c064	ldr	x8, [x19]
000000000046c068	ldr	x8, [x8, #0x60]
000000000046c06c	mov	x0, x19
000000000046c070	blr	x8
000000000046c074	cbz	w0, 0x46c09c
000000000046c078	ldp	x8, x9, [x19, #0xe8]
000000000046c07c	cmp	x8, x9
000000000046c080	b.eq	0x46c09c
000000000046c084	ldr	x8, [x19]
000000000046c088	ldr	x8, [x8, #0x60]
000000000046c08c	mov	x0, x19
000000000046c090	blr	x8
000000000046c094	ldr	x1, [x19, #0xe8]
000000000046c098	bl	__ZN14ToolbarContext7Command21SAssociateWithGraphicEjRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000046c09c	mov	w0, #0x1
000000000046c0a0	ldp	x29, x30, [sp, #0x10]
000000000046c0a4	ldp	x20, x19, [sp], #0x20
000000000046c0a8	ret
```

### `XMLToolbars::ToolbarModel::SSetItemBeingRolledOver(XMLToolbars::MouseHighlightable*)`

- **符号原名**：`__ZN11XMLToolbars12ToolbarModel23SSetItemBeingRolledOverEPNS_18MouseHighlightableE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
000000000046a96c	sub	sp, sp, #0x30
000000000046a970	stp	x20, x19, [sp, #0x10]
000000000046a974	stp	x29, x30, [sp, #0x20]
000000000046a978	add	x29, sp, #0x20
000000000046a97c	mov	x19, x0
000000000046a980	mov	x20, sp
000000000046a984	mov	x8, sp
000000000046a988	mov	x0, #0x0
000000000046a98c	bl	__ZN14ToolbarContext21GetContextForDocumentEPK11DocumentMac
000000000046a990	ldr	x0, [sp]
000000000046a994	ldr	x8, [x0, #0x58]
000000000046a998	cmp	x8, x19
000000000046a99c	b.eq	0x46a9e0
000000000046a9a0	cbz	x8, 0x46a9b8
000000000046a9a4	ldr	x9, [x8]
000000000046a9a8	ldr	x9, [x9, #0x18]
000000000046a9ac	mov	x0, x8
000000000046a9b0	blr	x9
000000000046a9b4	ldr	x0, [sp]
000000000046a9b8	mov	x1, x19
000000000046a9bc	bl	__ZN14ToolbarContext7Context15SetRolloverItemEPN11XMLToolbars18MouseHighlightableE
000000000046a9c0	ldr	x8, [sp]
000000000046a9c4	ldr	x0, [x8, #0x58]
000000000046a9c8	cbz	x0, 0x46a9d8
000000000046a9cc	ldr	x8, [x0]
000000000046a9d0	ldr	x8, [x8, #0x10]
000000000046a9d4	blr	x8
000000000046a9d8	mov	x0, x19
000000000046a9dc	bl	__ZN11XMLToolbars12ToolbarModel19SHandleItemRolloverEPNS_18MouseHighlightableE
000000000046a9e0	add	x0, x20, #0x8
000000000046a9e4	bl	__ZN5boost6detail12shared_countD2Ev
000000000046a9e8	ldp	x29, x30, [sp, #0x20]
000000000046a9ec	ldp	x20, x19, [sp, #0x10]
000000000046a9f0	add	sp, sp, #0x30
000000000046a9f4	ret
000000000046a9f8	mov	x19, x0
000000000046a9fc	mov	x8, sp
000000000046aa00	add	x0, x8, #0x8
000000000046aa04	bl	__ZN5boost6detail12shared_countD2Ev
000000000046aa08	mov	x0, x19
000000000046aa0c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::ToolbarModel::GetCellGeometries(ToolbarLayout::Orientation) const`

- **符号原名**：`__ZNK11XMLToolbars12ToolbarModel17GetCellGeometriesEN13ToolbarLayout11OrientationE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
000000000046b0f8	stp	x20, x19, [sp, #-0x20]!
000000000046b0fc	stp	x29, x30, [sp, #0x10]
000000000046b100	add	x29, sp, #0x10
000000000046b104	mov	x20, x0
000000000046b108	mov	x19, x8
000000000046b10c	cbz	w1, 0x46b13c
000000000046b110	ldp	x1, x2, [x20, #0x130]
000000000046b114	cmp	x1, x2
000000000046b118	b.ne	0x46b164
000000000046b11c	add	x2, x20, #0x130
000000000046b120	ldr	x8, [x20]
000000000046b124	ldr	x8, [x8, #0x178]
000000000046b128	mov	x0, x20
000000000046b12c	mov	w1, #0x1
000000000046b130	blr	x8
000000000046b134	ldp	x1, x2, [x20, #0x130]
000000000046b138	b	0x46b164
000000000046b13c	ldp	x1, x2, [x20, #0x148]
000000000046b140	cmp	x1, x2
000000000046b144	b.ne	0x46b164
000000000046b148	add	x2, x20, #0x148
000000000046b14c	ldr	x8, [x20]
000000000046b150	ldr	x8, [x8, #0x178]
000000000046b154	mov	x0, x20
000000000046b158	mov	w1, #0x0
000000000046b15c	blr	x8
000000000046b160	ldp	x1, x2, [x20, #0x148]
000000000046b164	stp	xzr, xzr, [x19]
000000000046b168	str	xzr, [x19, #0x10]
000000000046b16c	sub	x8, x2, x1
000000000046b170	asr	x8, x8, #3
000000000046b174	mov	x9, #-0x5555555555555556
000000000046b178	movk	x9, #0xaaab
000000000046b17c	mul	x3, x8, x9
000000000046b180	mov	x0, x19
000000000046b184	ldp	x29, x30, [sp, #0x10]
000000000046b188	ldp	x20, x19, [sp], #0x20
000000000046b18c	b	__ZNSt3__16vectorINS0_IN11XMLToolbars19ToolbarCellGeometryENS_9allocatorIS2_EEEENS3_IS5_EEE16__init_with_sizeB8ue170006IPS5_S9_EEvT_T0_m
```

### `XMLToolbars::XMLToolbarBanner::SCreate(boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN11XMLToolbars16XMLToolbarBanner7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
000000000017c634	stp	x22, x21, [sp, #-0x30]!
000000000017c638	stp	x20, x19, [sp, #0x10]
000000000017c63c	stp	x29, x30, [sp, #0x20]
000000000017c640	add	x29, sp, #0x20
000000000017c644	mov	x20, x0
000000000017c648	mov	x19, x8
000000000017c64c	mov	w0, #0x108
000000000017c650	bl	0x5759bc ; symbol stub for: __Znwm
000000000017c654	mov	x21, x0
000000000017c658	bl	__ZN11XMLToolbars14XMLToolbarItemC2Ev
000000000017c65c	adrp	x8, 1291 ; 0x687000
000000000017c660	add	x8, x8, #0x468
000000000017c664	add	x9, x8, #0x10
000000000017c668	str	x9, [x21]
000000000017c66c	add	x8, x8, #0x98
000000000017c670	str	x8, [x21, #0x38]
000000000017c674	mov	x0, x19
000000000017c678	mov	x1, x21
000000000017c67c	bl	__ZN5boost10shared_ptrIN11XMLToolbars14XMLToolbarItemEEC2INS1_16XMLToolbarBannerEEEPT_
000000000017c680	ldr	x0, [x19]
000000000017c684	ldr	x8, [x0]
000000000017c688	ldr	x8, [x8, #0x20]
000000000017c68c	mov	x1, x20
000000000017c690	blr	x8
000000000017c694	ldp	x29, x30, [sp, #0x20]
000000000017c698	ldp	x20, x19, [sp, #0x10]
000000000017c69c	ldp	x22, x21, [sp], #0x30
000000000017c6a0	ret
000000000017c6a4	mov	x20, x0
000000000017c6a8	add	x0, x19, #0x8
000000000017c6ac	bl	__ZN5boost6detail12shared_countD2Ev
000000000017c6b0	b	0x17c6c0
000000000017c6b4	mov	x20, x0
000000000017c6b8	mov	x0, x21
000000000017c6bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000017c6c0	mov	x0, x20
000000000017c6c4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::ToolbarModel::Accept(GUIVisitor*, int)`

- **符号原名**：`__ZN11XMLToolbars12ToolbarModel6AcceptEP10GUIVisitori`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
0000000000469b3c	stp	x24, x23, [sp, #-0x40]!
0000000000469b40	stp	x22, x21, [sp, #0x10]
0000000000469b44	stp	x20, x19, [sp, #0x20]
0000000000469b48	stp	x29, x30, [sp, #0x30]
0000000000469b4c	add	x29, sp, #0x30
0000000000469b50	ldp	x24, x8, [x0, #0xd8]
0000000000469b54	cmp	x24, x8
0000000000469b58	b.eq	0x469bac
0000000000469b5c	mov	x19, x2
0000000000469b60	mov	x20, x1
0000000000469b64	mov	x21, x0
0000000000469b68	mov	w23, #0x0
0000000000469b6c	sub	w22, w2, #0x1
0000000000469b70	ldr	x0, [x24]
0000000000469b74	ldr	x8, [x0]
0000000000469b78	ldr	x8, [x8, #0x50]
0000000000469b7c	mov	x1, x20
0000000000469b80	mov	x2, x22
0000000000469b84	blr	x8
0000000000469b88	cmp	w0, #0x0
0000000000469b8c	ccmp	w19, #0x1, #0x0, ne
0000000000469b90	b.lt	0x469bb4
0000000000469b94	orr	w23, w0, w23
0000000000469b98	add	x24, x24, #0x10
0000000000469b9c	ldr	x8, [x21, #0xe0]
0000000000469ba0	cmp	x24, x8
0000000000469ba4	b.ne	0x469b70
0000000000469ba8	b	0x469bb8
0000000000469bac	mov	w23, #0x0
0000000000469bb0	b	0x469bb8
0000000000469bb4	mov	w23, #0x1
0000000000469bb8	and	w0, w23, #0x1
0000000000469bbc	ldp	x29, x30, [sp, #0x30]
0000000000469bc0	ldp	x20, x19, [sp, #0x20]
0000000000469bc4	ldp	x22, x21, [sp, #0x10]
0000000000469bc8	ldp	x24, x23, [sp], #0x40
0000000000469bcc	ret
```

### `XMLToolbars::XMLToolbarItem::GetCommandID() const`

- **符号原名**：`__ZNK11XMLToolbars14XMLToolbarItem12GetCommandIDEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
000000000046c644	sub	sp, sp, #0x30
000000000046c648	stp	x20, x19, [sp, #0x10]
000000000046c64c	stp	x29, x30, [sp, #0x20]
000000000046c650	add	x29, sp, #0x20
000000000046c654	ldr	w19, [x0, #0x94]
000000000046c658	cbnz	w19, 0x46c6ac
000000000046c65c	ldrsb	w8, [x0, #0xaf]
000000000046c660	tbnz	w8, #0x1f, 0x46c690
000000000046c664	and	x8, x8, #0xff
000000000046c668	cbz	x8, 0x46c698
000000000046c66c	add	x0, x0, #0x98
000000000046c670	mov	x20, sp
000000000046c674	mov	x8, sp
000000000046c678	bl	__ZN14ToolbarContext10CommandSet21SGetDefinitionForNameERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000046c67c	ldr	x0, [sp]
000000000046c680	cbz	x0, 0x46c6a0
000000000046c684	bl	__ZNK14ToolbarContext10XMLCommand16GetCommandNumberEv
000000000046c688	mov	x19, x0
000000000046c68c	b	0x46c6a4
000000000046c690	ldr	x8, [x0, #0xa0]
000000000046c694	cbnz	x8, 0x46c66c
000000000046c698	mov	w19, #0x0
000000000046c69c	b	0x46c6ac
000000000046c6a0	mov	w19, #0x0
000000000046c6a4	add	x0, x20, #0x8
000000000046c6a8	bl	__ZN5boost6detail12shared_countD2Ev
000000000046c6ac	mov	x0, x19
000000000046c6b0	ldp	x29, x30, [sp, #0x20]
000000000046c6b4	ldp	x20, x19, [sp, #0x10]
000000000046c6b8	add	sp, sp, #0x30
000000000046c6bc	ret
000000000046c6c0	mov	x19, x0
000000000046c6c4	mov	x8, sp
000000000046c6c8	add	x0, x8, #0x8
000000000046c6cc	bl	__ZN5boost6detail12shared_countD2Ev
000000000046c6d0	mov	x0, x19
000000000046c6d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::XMLButtonWrapper::GetAppropriateMenu() const`

- **符号原名**：`__ZNK11XMLToolbars16XMLButtonWrapper18GetAppropriateMenuEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
000000000046d988	sub	sp, sp, #0x40
000000000046d98c	stp	x20, x19, [sp, #0x20]
000000000046d990	stp	x29, x30, [sp, #0x30]
000000000046d994	add	x29, sp, #0x30
000000000046d998	stp	xzr, xzr, [x8]
000000000046d99c	ldr	x0, [x0, #0x48]
000000000046d9a0	cbz	x0, 0x46d9f8
000000000046d9a4	mov	x19, x8
000000000046d9a8	adrp	x1, 571 ; 0x6a8000
000000000046d9ac	add	x1, x1, #0xf60
000000000046d9b0	adrp	x2, 571 ; 0x6a8000
000000000046d9b4	add	x2, x2, #0xf98
000000000046d9b8	mov	x3, #0x0
000000000046d9bc	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000046d9c0	cbz	x0, 0x46d9f8
000000000046d9c4	mov	x20, sp
000000000046d9c8	mov	x8, sp
000000000046d9cc	bl	__ZNK11XMLToolbars16XMLToolbarButton18GetAppropriateMenuEv
000000000046d9d0	add	x8, sp, #0x10
000000000046d9d4	add	x0, x8, #0x8
000000000046d9d8	add	x20, x20, #0x8
000000000046d9dc	ldp	x8, x9, [sp]
000000000046d9e0	stp	xzr, xzr, [sp]
000000000046d9e4	stp	xzr, xzr, [sp, #0x10]
000000000046d9e8	stp	x8, x9, [x19]
000000000046d9ec	bl	__ZN5boost6detail12shared_countD2Ev
000000000046d9f0	mov	x0, x20
000000000046d9f4	bl	__ZN5boost6detail12shared_countD2Ev
000000000046d9f8	ldp	x29, x30, [sp, #0x30]
000000000046d9fc	ldp	x20, x19, [sp, #0x20]
000000000046da00	add	sp, sp, #0x40
000000000046da04	ret
000000000046da08	mov	x20, x0
000000000046da0c	add	x0, x19, #0x8
000000000046da10	bl	__ZN5boost6detail12shared_countD2Ev
000000000046da14	mov	x0, x20
000000000046da18	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `XMLToolbars::XMLToolbarItem::XMLToolbarItem()`

- **符号原名**：`__ZN11XMLToolbars14XMLToolbarItemC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
000000000046b514	stp	x20, x19, [sp, #-0x20]!
000000000046b518	stp	x29, x30, [sp, #0x10]
000000000046b51c	add	x29, sp, #0x10
000000000046b520	mov	x19, x0
000000000046b524	bl	__ZN14XMLBasedObjectC2Ev
000000000046b528	add	x0, x0, #0x38
000000000046b52c	bl	__ZN14ToolbarContext14StatusListenerC2Ev
000000000046b530	adrp	x8, 573 ; 0x6a8000
000000000046b534	add	x8, x8, #0xa30
000000000046b538	str	x8, [x19]
000000000046b53c	add	x8, x8, #0x88
000000000046b540	str	x8, [x19, #0x38]
000000000046b544	adrp	x8, 304 ; 0x59b000
000000000046b548	ldr	q0, [x8, #0xa90]
000000000046b54c	str	q0, [x19, #0x70]
000000000046b550	mov	x8, #-0x1
000000000046b554	stp	x8, x8, [x19, #0x80]
000000000046b558	mov	w8, #0x1
000000000046b55c	strb	w8, [x19, #0x90]
000000000046b560	movi.2d	v0, #0000000000000000
000000000046b564	stur	q0, [x19, #0x94]
000000000046b568	stur	q0, [x19, #0xa4]
000000000046b56c	stur	q0, [x19, #0xb4]
000000000046b570	stur	q0, [x19, #0xc4]
000000000046b574	stur	q0, [x19, #0xd4]
000000000046b578	stur	q0, [x19, #0xe4]
000000000046b57c	stur	q0, [x19, #0xf4]
000000000046b580	mov	x0, x19
000000000046b584	ldp	x29, x30, [sp, #0x10]
000000000046b588	ldp	x20, x19, [sp], #0x20
000000000046b58c	ret
000000000046b590	mov	x20, x0
000000000046b594	mov	x0, x19
000000000046b598	bl	__ZN14XMLBasedObjectD2Ev
000000000046b59c	mov	x0, x20
000000000046b5a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

