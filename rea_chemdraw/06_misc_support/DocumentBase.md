# 类反汇编规范：`DocumentBase`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：231

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DocumentBase::DrawLasso(CwPortBase&)` | 39 | Complex |
| `DocumentBase::AskToScaleSettings(double)` | 256 | Complex |
| `DocumentBase::MaybeRepositionOffpageObjects(CdSelection const&, bool, bool)` | 594 | Complex |
| `DocumentBase::ClearPropertyCollection()` | 34 | Complex |
| `DocumentBase::SetDefaultXHairPt()` | 126 | Complex |
| `DocumentBase::SaveForUndo(int)` | 72 | Complex |
| `DocumentBase::AskForComment()` | 225 | Complex |
| `DocumentBase::GetPrinterScale()` | 22 | Medium |
| `DocumentBase::MyPrintDefault()` | 59 | Complex |
| `DocumentBase::FullClip() const` | 18 | Medium |
| `DocumentBase::CreateTemporaryDocument(DocumentMac const*, CwPortBase*)` | 132 | Complex |
| `DocumentBase::SShowDocumentsWindow(DocumentBase*)` | 42 | Complex |
| `DocumentBase::ClearPort()` | 2 | Trivial/Inline |
| `DocumentBase::IsOutOfPlaceActive() const` | 2 | Trivial/Inline |
| `DocumentBase::IsInPlaceActive() const` | 2 | Trivial/Inline |
| `DocumentBase::GetOutOfPlaceObjectName() const` | 3 | Trivial/Inline |
| `DocumentBase::PopRedoStack()` | 25 | Medium |
| `DocumentBase::PopUndoStack()` | 25 | Medium |
| `DocumentBase::BeginRecordUndo()` | 23 | Medium |
| `DocumentBase::SaveUndo()` | 6 | Medium |
| `DocumentBase::EndRecordUndo()` | 13 | Medium |
| `DocumentBase::CancelSavedUndo()` | 12 | Medium |
| `DocumentBase::SaveSettingsForUndo()` | 25 | Medium |
| `DocumentBase::UndoByObject(UndoCommand*, bool)` | 123 | Complex |
| `DocumentBase::UndoEnabled() const` | 8 | Medium |
| `DocumentBase::RedoEnabled() const` | 5 | Medium |
| `DocumentBase::UndoLabel() const` | 17 | Medium |
| `DocumentBase::NewSavedUndoHandle()` | 73 | Complex |
| `DocumentBase::StartNewUndo()` | 30 | Medium |
| `DocumentBase::ClearRedoStack()` | 31 | Medium |
| `DocumentBase::UndoStackSize()` | 2 | Trivial/Inline |
| `DocumentBase::RedoStackSize()` | 2 | Trivial/Inline |
| `DocumentBase::ClearUndoStack()` | 33 | Complex |
| `DocumentBase::PushUndoStack()` | 19 | Medium |
| `DocumentBase::PushRedoStack()` | 18 | Medium |
| `DocumentBase::InstallSavedUndo(SavedUndoRecord*)` | 25 | Medium |
| `DocumentBase::RedoLabel() const` | 15 | Medium |
| `DocumentBase::SetUndoLabel(int)` | 19 | Medium |
| `DocumentBase::PrintToCurHCoord(double) const` | 31 | Medium |
| `DocumentBase::PrintToCurVCoord(double) const` | 31 | Medium |
| `DocumentBase::PrintToCurDistance(double) const` | 27 | Medium |
| `DocumentBase::CurToPrintHCoord(int) const` | 19 | Medium |
| `DocumentBase::CurToPrintVCoord(int) const` | 19 | Medium |
| `DocumentBase::CurToPrintDistance(int) const` | 15 | Medium |
| `DocumentBase::PrintToCurRect(cs::RectTemplate<double> const&) const` | 27 | Medium |
| `DocumentBase::CurToPrintRect(cs::RectTemplate<int> const&) const` | 68 | Complex |
| `DocumentBase::GetObjectByID(int) const` | 20 | Medium |
| `DocumentBase::GetPropertyByID(int) const` | 18 | Medium |
| `DocumentBase::SAreUserDocumentsClosed()` | 70 | Complex |
| `DocumentBase::SDestroyInvisibleDocuments()` | 66 | Complex |
| `DocumentBase::HasInvisiblePortKind() const` | 11 | Medium |
| `DocumentBase::DocumentBase(DocViewType)` | 290 | Complex |
| `DocumentBase::Init()` | 230 | Complex |
| `DocumentBase::GetPlatformSpecificDocument()` | 8 | Medium |
| `DocumentBase::AttachFile(CwFile*)` | 2 | Trivial/Inline |
| `DocumentBase::GetMainPage()` | 10 | Medium |
| `DocumentBase::~DocumentBase()` | 264 | Complex |
| `DocumentBase::RemoveAllDataChangedHandlers()` | 14 | Medium |
| `DocumentBase::~DocumentBase()` | 1 | Trivial/Inline |
| `DocumentBase::~DocumentBase()` | 1 | Trivial/Inline |
| `DocumentBase::IsResponsibleForDrawingEnvironment() const` | 2 | Trivial/Inline |
| `DocumentBase::GetUserVisibleTitle() const` | 3 | Trivial/Inline |
| `DocumentBase::SSetupDocumentsMaxZoomSize(DocumentBase*)` | 33 | Complex |
| `DocumentBase::GetWindow() const` | 10 | Medium |
| `DocumentBase::GetNextUndoRecordId()` | 5 | Medium |
| `DocumentBase::IsTemplate() const` | 4 | Trivial/Inline |
| `DocumentBase::IsMakingTemplatePicture() const` | 2 | Trivial/Inline |
| `DocumentBase::GetForegroundColor() const` | 10 | Medium |
| `DocumentBase::GetDrawSetting(CDXDatumID) const` | 109 | Complex |
| `DocumentBase::GetBackgroundColor() const` | 10 | Medium |
| `DocumentBase::SetForegroundColor(CDColor const&)` | 46 | Complex |
| `DocumentBase::SetDrawSetting(CDXDatumID, CDVariant const&)` | 157 | Complex |
| `DocumentBase::SetBackgroundColor(CDColor const&)` | 46 | Complex |
| `DocumentBase::DeleteThis()` | 1 | Trivial/Inline |
| `DocumentBase::SetModifiedFlag(bool)` | 7 | Medium |
| `DocumentBase::EndEditing(bool)` | 56 | Complex |
| `DocumentBase::AllObjects() const` | 11 | Medium |
| `DocumentBase::BeginContextMenu(CDObjectSet<CDObject>&, std::__1::set<std::__1::pair<CDObject*, int>, std::__1::less<std::__1::pair<CDObject*, int>>, std::__1::allocator<std::__1::pair<CDObject*, int>>>&)` | 1 | Trivial/Inline |
| `DocumentBase::HandleCompletedContextMenu()` | 1 | Trivial/Inline |
| `DocumentBase::SetViewOnly(bool)` | 2 | Trivial/Inline |
| `DocumentBase::IsViewOnly() const` | 2 | Trivial/Inline |
| `DocumentBase::ConfirmIsWritable() const` | 4 | Trivial/Inline |
| `DocumentBase::GetLastContentChangeAction() const` | 12 | Medium |
| `DocumentBase::SetModified()` | 143 | Complex |
| `DocumentBase::SetNameFromFile(CwFile const*)` | 39 | Complex |
| `DocumentBase::GetFile() const` | 2 | Trivial/Inline |
| `DocumentBase::ClearModified()` | 28 | Medium |
| `DocumentBase::ModifiedWindow()` | 45 | Complex |
| `DocumentBase::SIsDocumentVisible(DocumentBase const*)` | 5 | Medium |
| `DocumentBase::ModifiedRect(cs::RectTemplate<int> const&)` | 40 | Complex |
| `DocumentBase::SetName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 32 | Medium |
| `DocumentBase::Save()` | 1 | Trivial/Inline |
| `DocumentBase::Reopen()` | 3 | Trivial/Inline |
| `DocumentBase::Untitled()` | 745 | Complex |
| `DocumentBase::GetCurrentPageForPrint() const` | 42 | Complex |
| `DocumentBase::GetMainPage() const` | 10 | Medium |
| `DocumentBase::DeselectSpline()` | 55 | Complex |
| `DocumentBase::ClearNewObjects()` | 14 | Medium |
| `DocumentBase::AddNewObject(CDObject*)` | 34 | Complex |
| `DocumentBase::DoAllIdleTasks()` | 12 | Medium |
| `DocumentBase::OnIdle()` | 222 | Complex |
| `DocumentBase::LassoedOnly() const` | 11 | Medium |
| `DocumentBase::SetSizeInPages(unsigned int, unsigned int)` | 98 | Complex |
| `DocumentBase::RecalculateDocumentSize()` | 15 | Medium |
| `DocumentBase::SetSizeAsPoster(double, double, double)` | 130 | Complex |
| `DocumentBase::IsSizeInPages() const` | 2 | Trivial/Inline |
| `DocumentBase::SetPageRect(cs::RectTemplate<double> const&)` | 22 | Medium |
| `DocumentBase::GetPageRect() const` | 2 | Trivial/Inline |
| `DocumentBase::ShouldWrapAtMainPageEdges() const` | 2 | Trivial/Inline |
| `DocumentBase::SetCurPage(int)` | 15 | Medium |
| `DocumentBase::GetPages()` | 46 | Complex |
| `DocumentBase::StatusStyle(bool) const` | 22 | Medium |
| `DocumentBase::EmptyDocument() const` | 22 | Medium |
| `DocumentBase::TotalObjectsInAllTopLevelPages() const` | 42 | Complex |
| `DocumentBase::Clear()` | 72 | Complex |
| `DocumentBase::NotifyDataChanged()` | 1 | Trivial/Inline |
| `DocumentBase::CheckChemistryChanged()` | 69 | Complex |
| `DocumentBase::IsEditingTitle()` | 38 | Complex |
| `DocumentBase::ChemistryChanged()` | 15 | Medium |
| `DocumentBase::HandleEditingTitleChangedForPage(Page const&)` | 1 | Trivial/Inline |
| `DocumentBase::SetNonDrawSetting(CDXDatumID, CDVariant const&)` | 98 | Complex |
| `DocumentBase::GetSetting(CDXDatumID) const` | 169 | Complex |
| `DocumentBase::SetSetting(CDXDatumID, CDVariant const&)` | 61 | Complex |
| `DocumentBase::ChangeDrawSetting(CdSelection const&, CDXDatumID, CDVariant const&, bool, bool)` | 224 | Complex |
| `DocumentBase::SGetDefaultLabelForProperty(CDXDatumID)` | 54 | Complex |
| `DocumentBase::ApplySettings(CdSelection const&, DocSettings&, bool, bool, std::__1::map<CDColor, CDColor, std::__1::less<CDColor>, std::__1::allocator<std::__1::pair<CDColor const, CDColor>>> const*)` | 1467 | Complex |
| `DocumentBase::Exists() const` | 41 | Complex |
| `DocumentBase::SExists(DocumentBase const*)` | 41 | Complex |
| `DocumentBase::SetPort(CwPortBase*)` | 46 | Complex |
| `DocumentBase::SetWindow(void*)` | 5 | Medium |
| `DocumentBase::SelectWindow()` | 1 | Trivial/Inline |
| `DocumentBase::CheckDataChange(bool)` | 19 | Medium |
| `DocumentBase::OnDataChange()` | 42 | Complex |
| `DocumentBase::InstallDataChangedHandler(void (*)(DocumentMac*))` | 39 | Complex |
| `DocumentBase::RemoveDataChangedHandler(int)` | 27 | Medium |
| `DocumentBase::ClearDataChangedEvent()` | 3 | Trivial/Inline |
| `DocumentBase::ExpandToFit(cs::PointTemplate3D<double> const&)` | 44 | Complex |
| `DocumentBase::AddPagesToFit(cs::PointTemplate3D<double> const&)` | 32 | Medium |
| `DocumentBase::ExpandPageToFit(cs::PointTemplate3D<double> const&)` | 19 | Medium |
| `DocumentBase::CanAnnotate() const` | 81 | Complex |
| `DocumentBase::ClearAnnotations()` | 31 | Medium |
| `DocumentBase::FitAndCenterObjects(int, int, cs::RectTemplate<double>*)` | 163 | Complex |
| `DocumentBase::IsMonomerEditorBased() const` | 2 | Trivial/Inline |
| `DocumentBase::HasOpenSheetDialog() const` | 2 | Trivial/Inline |
| `DocumentBase::RedrawViews()` | 6 | Medium |
| `DocumentBase::HandleKeyEvent(unsigned short, bool, bool, bool)` | 188 | Complex |
| `DocumentBase::SetHotKeyObject(CDObject*)` | 4 | Trivial/Inline |
| `DocumentBase::NothingLassoed()` | 18 | Medium |
| `DocumentBase::DoHotKey(char, bool, bool, bool)` | 4 | Trivial/Inline |
| `DocumentBase::HandleMouseEvent(DocumentDecorator::MouseEvent const&)` | 27 | Medium |
| `DocumentBase::AddDecorator(std::__1::shared_ptr<DocumentDecorator>)` | 80 | Complex |
| `DocumentBase::GetDecorators() const` | 2 | Trivial/Inline |
| `DocumentBase::GetContentArea() const` | 51 | Complex |
| `DocumentBase::GetDrawingPaneRect() const` | 3 | Trivial/Inline |
| `DocumentBase::IsWindowVisible() const` | 2 | Trivial/Inline |
| `DocumentBase::CanPasteClipBoard(bool) const` | 2 | Trivial/Inline |
| `DocumentBase::TitleKey(unsigned short, bool, bool)` | 1 | Trivial/Inline |
| `DocumentBase::ScrollObjectsIntoView(CdSelection const&)` | 1 | Trivial/Inline |
| `DocumentBase::DoZoom(cs::PointTemplate3D<double> const&, double, bool)` | 14 | Medium |
| `DocumentBase::DoZoomWithoutCenter(double, bool)` | 230 | Complex |
| `DocumentBase::UpdateObjectHit(CDObject*)` | 100 | Complex |
| `DocumentBase::SetSelectedZoom(double)` | 111 | Complex |
| `DocumentBase::WillFitToWindow() const` | 2 | Trivial/Inline |
| `DocumentBase::CenterObjectsForPlugin(bool, int)` | 1 | Trivial/Inline |
| `DocumentBase::NotifySelectionChanged()` | 2 | Trivial/Inline |
| `DocumentBase::NotifyContentChanged(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `DocumentBase::NotifyChemistryChanged()` | 2 | Trivial/Inline |
| `DocumentBase::NotifyAdjustCursor(cs::PointTemplate3D<double> const&, bool, bool, bool, bool)` | 2 | Trivial/Inline |
| `DocumentBase::WillRemoveObjectFromPage(CDObject const&)` | 34 | Complex |
| `DocumentBase::GetHighlightState()` | 3 | Trivial/Inline |
| `DocumentBase::GetHotKeyObject() const` | 4 | Trivial/Inline |
| `DocumentBase::TrackRulerBox(cs::RectTemplate<int> const&) const` | 1 | Trivial/Inline |
| `DocumentBase::RestrictCoordinatesToWindow(cs::RectTemplate<int> const&) const` | 46 | Complex |
| `DocumentBase::SetMySize()` | 1 | Trivial/Inline |
| `DocumentBase::ZoomChanged(cs::PointTemplate3D<double> const&)` | 1 | Trivial/Inline |
| `DocumentBase::AllocateOffscreenMap()` | 2 | Trivial/Inline |
| `DocumentBase::DisposeOffscreen()` | 1 | Trivial/Inline |
| `DocumentBase::OffscreenInvalidate()` | 1 | Trivial/Inline |
| `DocumentBase::GetOffscreenWorld() const` | 2 | Trivial/Inline |
| `DocumentBase::OffscreenAllocated() const` | 2 | Trivial/Inline |
| `DocumentBase::OffscreenValid() const` | 2 | Trivial/Inline |
| `DocumentBase::PrepareCleanOffscreen(cs::RectTemplate<int> const&)` | 1 | Trivial/Inline |
| `DocumentBase::SetOffscreenClipRect(cs::RectTemplate<int> const&)` | 22 | Medium |
| `DocumentBase::ClipToAllOffscreen()` | 20 | Medium |
| `DocumentBase::GetOffscreenRect() const` | 25 | Medium |
| `DocumentBase::SetOffscreenPage(Page const*)` | 20 | Medium |
| `DocumentBase::DoOffscreenAntialiasing(bool)` | 22 | Medium |
| `DocumentBase::SetOffScreenPort()` | 2 | Trivial/Inline |
| `DocumentBase::GetOffscreenMapRect() const` | 3 | Trivial/Inline |
| `DocumentBase::CenterObjectsToViewPort(CdSelection const&)` | 1 | Trivial/Inline |
| `DocumentBase::GetPlatformSpecificDocument() const` | 8 | Medium |
| `DocumentBase::GetNextMonomerNumberForPrefix(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 49 | Complex |
| `DocumentBase::GetAliasesForMonomer(cceMonomerIdentifier const&) const` | 2 | Trivial/Inline |
| `DocumentBase::AddAliasForMonomer(cceMonomerIdentifier const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 35 | Complex |
| `DocumentBase::DrawObjectAssignmentFlag(ObjectHighlighterBase const&, CDObject const*, bool)` | 299 | Complex |
| `DocumentBase::NeedToValidateObjects()` | 3 | Trivial/Inline |
| `DocumentBase::SetHotKeyLastPoint(cs::PointTemplate3D<double> const&)` | 4 | Trivial/Inline |
| `DocumentBase::GetHotKeyLastPoint() const` | 4 | Trivial/Inline |
| `DocumentBase::CopyHotKeyHistory(DocumentBase const&)` | 5 | Medium |
| `DocumentBase::HandleHotKeyAtomDelete(CDAtom*, char)` | 4 | Trivial/Inline |
| `DocumentBase::GetHeaderOrFooterStrings(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*) const` | 367 | Complex |
| `DocumentBase::DrawHeaderAndFooter(CwPortBase&, int, cs::RectTemplate<double>) const` | 391 | Complex |
| `DocumentBase::DrawXHair(CwPortBase&, cs::RectTemplate<double>*) const` | 151 | Complex |
| `DocumentBase::GetDrawingSurfaceRectForPort(CwPortBase*) const` | 4 | Trivial/Inline |
| `DocumentBase::FillXHairPrimitives(cs::RectTemplate<int> const&, DocScale const*, std::__1::vector<GraphicPrimitive, std::__1::allocator<GraphicPrimitive>>&, CDColor const&) const` | 393 | Complex |
| `DocumentBase::DrawGuides(CwPortBase&) const` | 162 | Complex |
| `DocumentBase::DrawOtherStuff(CwPortBase&, bool, cs::RectTemplate<double> const*)` | 274 | Complex |
| `DocumentBase::DrawPageDividers(CwPortBase&, cs::RectTemplate<double> const&)` | 123 | Complex |
| `DocumentBase::UpdateErrorsDisplayed(CwPortBase&)` | 121 | Complex |
| `DocumentBase::MaybeHighlightError(AnalysisError const&) const` | 17 | Medium |
| `DocumentBase::HighlightErrorOnObject(CDObject const&) const` | 33 | Complex |
| `DocumentBase::AreAllErrorsProcessed() const` | 50 | Complex |
| `DocumentBase::LassoNewObjects()` | 28 | Medium |
| `DocumentBase::LassoObjectsInSet(CDObjectSet<CDObject> const&, bool)` | 84 | Complex |
| `DocumentBase::GetParentType() const` | 12 | Medium |
| `DocumentBase::ReportDisappearingFile(CwFile*, short)` | 137 | Complex |
| `DocumentBase::SetCurFile(CwFile const*)` | 46 | Complex |
| `DocumentBase::SaveEPSF(CwFile*, FinderFileType, cs::RectTemplate<double> const&)` | 2 | Trivial/Inline |
| `DocumentBase::ResizeToFitContentWithBorder(double)` | 74 | Complex |
| `DocumentBase::SetSizeFromLayoutCalculator(DocumentPageLayoutCalculator const&)` | 139 | Complex |
| `DocumentBase::GetMaxID() const` | 21 | Medium |
| `DocumentBase::GenerateValidObjectID(int) const` | 37 | Complex |
| `DocumentBase::ConnectChemistryChangedSignal(boost::signals2::slot<void (), boost::function<void ()>> const&)` | 24 | Medium |
| `DocumentBase::ConnectDrawOverlaySignal(boost::signals2::slot<void (CwPortBase&, cs::RectTemplate<double> const*), boost::function<void (CwPortBase&, cs::RectTemplate<double> const*)>> const&)` | 24 | Medium |
| `DocumentBase::ConnectSelectionChangedSignal(boost::signals2::slot<void (), boost::function<void ()>> const&)` | 24 | Medium |
| `DocumentBase::ConnectAdjustCursorSignal(boost::signals2::slot<void (cs::PointTemplate3D<double> const&, bool, bool, bool, bool), boost::function<void (cs::PointTemplate3D<double> const&, bool, bool, bool, bool)>> const&)` | 24 | Medium |
| `DocumentBase::AdjustCursor(cs::PointTemplate3D<int> const&, bool, bool, bool, bool)` | 906 | Complex |
| `DocumentBase::PerformUndo()` | 138 | Complex |
| `DocumentBase::GetTopOfUndoStackId() const` | 16 | Medium |
| `DocumentBase::PerformRedo()` | 91 | Complex |
| `DocumentBase::SetDocSetting(DocSettings const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, CwPrintMac*, PastePreference, cs::RectTemplate<double>*)` | 251 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DocumentBase::ApplySettings(CdSelection const&, DocSettings&, bool, bool, std::__1::map<CDColor, CDColor, std::__1::less<CDColor>, std::__1::allocator<std::__1::pair<CDColor const, CDColor>>> const*)`

- **符号原名**：`__ZN12DocumentBase13ApplySettingsERK11CdSelectionR11DocSettingsbbPKNSt3__13mapI7CDColorS7_NS5_4lessIS7_EENS5_9allocatorINS5_4pairIKS7_S7_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1467 行

```asm
00000000003ce864	stp	d13, d12, [sp, #-0x90]!
00000000003ce868	stp	d11, d10, [sp, #0x10]
00000000003ce86c	stp	d9, d8, [sp, #0x20]
00000000003ce870	stp	x28, x27, [sp, #0x30]
00000000003ce874	stp	x26, x25, [sp, #0x40]
00000000003ce878	stp	x24, x23, [sp, #0x50]
00000000003ce87c	stp	x22, x21, [sp, #0x60]
00000000003ce880	stp	x20, x19, [sp, #0x70]
00000000003ce884	stp	x29, x30, [sp, #0x80]
00000000003ce888	add	x29, sp, #0x80
00000000003ce88c	sub	sp, sp, #0x2b0
00000000003ce890	mov	x25, x5
00000000003ce894	mov	x24, x4
00000000003ce898	str	w3, [sp, #0x2c]
00000000003ce89c	mov	x21, x2
00000000003ce8a0	mov	x23, x1
00000000003ce8a4	mov	x19, x0
00000000003ce8a8	mov	x0, x2
00000000003ce8ac	mov	w1, #0x834
00000000003ce8b0	bl	__ZNK11DocSettings10HasSettingE10CDXDatumID
00000000003ce8b4	cbz	w0, 0x3ce8fc
00000000003ce8b8	mov	x0, x21
00000000003ce8bc	mov	w1, #0x834
00000000003ce8c0	bl	__ZNK11DocSettings10GetSettingE10CDXDatumID
00000000003ce8c4	bl	__ZNK9CDVariant6AsBoolEv
00000000003ce8c8	tbnz	w0, #0x0, 0x3ce8f0
00000000003ce8cc	add	x0, sp, #0x30
00000000003ce8d0	mov	w1, #0xffff
00000000003ce8d4	bl	__ZN9CDVariantC1Ei
00000000003ce8d8	add	x2, sp, #0x30
00000000003ce8dc	mov	x0, x21
00000000003ce8e0	mov	w1, #0x82b
00000000003ce8e4	bl	__ZN11DocSettings10SetSettingE10CDXDatumIDRK9CDVariant
00000000003ce8e8	add	x0, sp, #0x30
00000000003ce8ec	bl	__ZN9CDVariantD1Ev
00000000003ce8f0	mov	x0, x21
00000000003ce8f4	mov	w1, #0x834
00000000003ce8f8	bl	__ZN11DocSettings13RemoveSettingE10CDXDatumID
00000000003ce8fc	str	xzr, [sp, #0x228]
00000000003ce900	str	xzr, [sp, #0x220]
00000000003ce904	str	xzr, [sp, #0x230]
00000000003ce908	ldr	x1, [x19, #0x2c8]
00000000003ce90c	ldr	x2, [x19, #0x2d0]
00000000003ce910	sub	x8, x2, x1
00000000003ce914	asr	x8, x8, #3
00000000003ce918	mov	x9, #0x6db7
00000000003ce91c	movk	x9, #0xb6db, lsl #16
00000000003ce920	movk	x9, #0xdb6d, lsl #32
00000000003ce924	movk	x9, #0x6db6, lsl #48
00000000003ce928	mul	x3, x8, x9
00000000003ce92c	add	x0, sp, #0x220
00000000003ce930	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000003ce934	cbz	w24, 0x3cebf0
00000000003ce938	add	x8, sp, #0x30
00000000003ce93c	add	x0, sp, #0x220
00000000003ce940	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
00000000003ce944	add	x0, x21, #0x48
00000000003ce948	sub	x8, x29, #0xa0
00000000003ce94c	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
00000000003ce950	ldp	x0, x1, [sp, #0x30]
00000000003ce954	subs	x8, x1, x0
00000000003ce958	asr	x8, x8, #3
00000000003ce95c	mov	x9, #0x6db7
00000000003ce960	movk	x9, #0xb6db, lsl #16
00000000003ce964	movk	x9, #0xdb6d, lsl #32
00000000003ce968	movk	x9, #0x6db6, lsl #48
00000000003ce96c	mul	x8, x8, x9
00000000003ce970	clz	x8, x8
00000000003ce974	mov	w9, #0x7e
00000000003ce978	str	xzr, [sp, #0x218]
00000000003ce97c	sub	x8, x9, x8, lsl #1
00000000003ce980	str	xzr, [sp, #0x208]
00000000003ce984	str	xzr, [sp, #0x210]
00000000003ce988	cmp	x1, x0
00000000003ce98c	csel	x3, xzr, x8, eq
00000000003ce990	add	x2, sp, #0x208
00000000003ce994	mov	w4, #0x1
00000000003ce998	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERN16DocumentProperty13CompareByNameEPS2_Lb0EEEvT1_S6_T0_NS_15iterator_traitsIS6_E15difference_typeEb
00000000003ce99c	ldrsb	w8, [sp, #0x21f]
00000000003ce9a0	tbz	w8, #0x1f, 0x3ce9ac
00000000003ce9a4	ldr	x0, [sp, #0x208]
00000000003ce9a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ce9ac	ldp	x0, x1, [x29, #-0xa0]
00000000003ce9b0	subs	x8, x1, x0
00000000003ce9b4	asr	x8, x8, #3
00000000003ce9b8	mov	x9, #0x6db7
00000000003ce9bc	movk	x9, #0xb6db, lsl #16
00000000003ce9c0	movk	x9, #0xdb6d, lsl #32
00000000003ce9c4	movk	x9, #0x6db6, lsl #48
00000000003ce9c8	mul	x8, x8, x9
00000000003ce9cc	clz	x8, x8
00000000003ce9d0	mov	w9, #0x7e
00000000003ce9d4	stp	xzr, xzr, [sp, #0x1f8]
00000000003ce9d8	sub	x8, x9, x8, lsl #1
00000000003ce9dc	str	xzr, [sp, #0x1f0]
00000000003ce9e0	cmp	x1, x0
00000000003ce9e4	csel	x3, xzr, x8, eq
00000000003ce9e8	add	x2, sp, #0x1f0
00000000003ce9ec	mov	w4, #0x1
00000000003ce9f0	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERN16DocumentProperty13CompareByNameEPS2_Lb0EEEvT1_S6_T0_NS_15iterator_traitsIS6_E15difference_typeEb
00000000003ce9f4	ldrsb	w8, [sp, #0x207]
00000000003ce9f8	tbz	w8, #0x1f, 0x3cea04
00000000003ce9fc	ldr	x0, [sp, #0x1f0]
00000000003cea00	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cea04	stp	xzr, xzr, [sp, #0x1d8]
00000000003cea08	str	xzr, [sp, #0x1e8]
00000000003cea0c	ldp	x0, x1, [sp, #0x30]
00000000003cea10	ldp	x2, x3, [x29, #-0xa0]
00000000003cea14	stp	xzr, xzr, [sp, #0x1c8]
00000000003cea18	str	xzr, [sp, #0x1c0]
00000000003cea1c	sub	x8, x29, #0xf0
00000000003cea20	add	x4, sp, #0x1d8
00000000003cea24	add	x5, sp, #0x1c0
00000000003cea28	bl	__ZNSt3__118__set_intersectionB8ue170006INS_17_ClassicAlgPolicyERN16DocumentProperty13CompareByNameENS_11__wrap_iterIPS2_EES7_S7_S7_NS_20back_insert_iteratorINS_6vectorIS2_NS_9allocatorIS2_EEEEEEEENS_25__set_intersection_resultIT1_T3_T5_EESF_T2_SG_T4_SH_OT0_
00000000003cea2c	ldrsb	w8, [sp, #0x1d7]
00000000003cea30	tbz	w8, #0x1f, 0x3cea3c
00000000003cea34	ldr	x0, [sp, #0x1c0]
00000000003cea38	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cea3c	ldr	x22, [sp, #0x1d8]
00000000003cea40	ldr	x8, [sp, #0x1e0]
00000000003cea44	cmp	x22, x8
00000000003cea48	b.eq	0x3ceb2c
00000000003cea4c	ldp	x20, x26, [sp, #0x30]
00000000003cea50	ldrsb	w8, [x22, #0x17]
00000000003cea54	tbnz	w8, #0x1f, 0x3cea6c
00000000003cea58	ldr	q0, [x22]
00000000003cea5c	ldr	x8, [x22, #0x10]
00000000003cea60	str	x8, [sp, #0x1b0]
00000000003cea64	str	q0, [sp, #0x1a0]
00000000003cea68	b	0x3cea78
00000000003cea6c	ldp	x1, x2, [x22]
00000000003cea70	add	x0, sp, #0x1a0
00000000003cea74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003cea78	cmp	x20, x26
00000000003cea7c	b.eq	0x3ceaa0
00000000003cea80	add	x0, sp, #0x1a0
00000000003cea84	mov	x1, x20
00000000003cea88	bl	__ZN16DocumentProperty13CompareByNameclERKS_
00000000003cea8c	tbnz	w0, #0x0, 0x3ceaa0
00000000003cea90	add	x20, x20, #0x38
00000000003cea94	cmp	x20, x26
00000000003cea98	b.ne	0x3cea80
00000000003cea9c	mov	x20, x26
00000000003ceaa0	ldrsb	w8, [sp, #0x1b7]
00000000003ceaa4	tbz	w8, #0x1f, 0x3ceab0
00000000003ceaa8	ldr	x0, [sp, #0x1a0]
00000000003ceaac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ceab0	ldp	x26, x27, [x29, #-0xa0]
00000000003ceab4	ldrsb	w8, [x22, #0x17]
00000000003ceab8	tbnz	w8, #0x1f, 0x3cead0
00000000003ceabc	ldr	q0, [x22]
00000000003ceac0	ldr	x8, [x22, #0x10]
00000000003ceac4	str	x8, [sp, #0x190]
00000000003ceac8	str	q0, [sp, #0x180]
00000000003ceacc	b	0x3ceadc
00000000003cead0	ldp	x1, x2, [x22]
00000000003cead4	add	x0, sp, #0x180
00000000003cead8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003ceadc	cmp	x26, x27
00000000003ceae0	b.eq	0x3ceb04
00000000003ceae4	add	x0, sp, #0x180
00000000003ceae8	mov	x1, x26
00000000003ceaec	bl	__ZN16DocumentProperty13CompareByNameclERKS_
00000000003ceaf0	tbnz	w0, #0x0, 0x3ceb04
00000000003ceaf4	add	x26, x26, #0x38
00000000003ceaf8	cmp	x26, x27
00000000003ceafc	b.ne	0x3ceae4
00000000003ceb00	mov	x26, x27
00000000003ceb04	ldrsb	w8, [sp, #0x197]
00000000003ceb08	tbz	w8, #0x1f, 0x3ceb14
00000000003ceb0c	ldr	x0, [sp, #0x180]
00000000003ceb10	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ceb14	mov	x0, x20
00000000003ceb18	mov	x1, x26
00000000003ceb1c	bl	__ZNK16DocumentPropertyeqERKS_
00000000003ceb20	tbz	w0, #0x0, 0x3cfb8c
00000000003ceb24	add	x22, x22, #0x38
00000000003ceb28	b	0x3cea40
00000000003ceb2c	ldur	x20, [x29, #-0xa0]
00000000003ceb30	ldur	x8, [x29, #-0x98]
00000000003ceb34	cmp	x20, x8
00000000003ceb38	b.eq	0x3cebc0
00000000003ceb3c	ldp	x26, x22, [sp, #0x1d8]
00000000003ceb40	ldrsb	w8, [x20, #0x17]
00000000003ceb44	tbnz	w8, #0x1f, 0x3ceb5c
00000000003ceb48	ldr	q0, [x20]
00000000003ceb4c	ldr	x8, [x20, #0x10]
00000000003ceb50	str	x8, [sp, #0x170]
00000000003ceb54	str	q0, [sp, #0x160]
00000000003ceb58	b	0x3ceb68
00000000003ceb5c	ldp	x1, x2, [x20]
00000000003ceb60	add	x0, sp, #0x160
00000000003ceb64	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003ceb68	cmp	x26, x22
00000000003ceb6c	b.eq	0x3ceb90
00000000003ceb70	add	x0, sp, #0x160
00000000003ceb74	mov	x1, x26
00000000003ceb78	bl	__ZN16DocumentProperty13CompareByNameclERKS_
00000000003ceb7c	tbnz	w0, #0x0, 0x3ceb90
00000000003ceb80	add	x26, x26, #0x38
00000000003ceb84	cmp	x26, x22
00000000003ceb88	b.ne	0x3ceb70
00000000003ceb8c	mov	x26, x22
00000000003ceb90	ldr	x22, [sp, #0x1e0]
00000000003ceb94	ldrsb	w8, [sp, #0x177]
00000000003ceb98	tbz	w8, #0x1f, 0x3ceba4
00000000003ceb9c	ldr	x0, [sp, #0x160]
00000000003ceba0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ceba4	cmp	x26, x22
00000000003ceba8	b.ne	0x3cebb8
00000000003cebac	add	x0, sp, #0x220
00000000003cebb0	mov	x1, x20
00000000003cebb4	bl	__ZN26DocumentPropertyCollection11AddPropertyERK16DocumentProperty
00000000003cebb8	add	x20, x20, #0x38
00000000003cebbc	b	0x3ceb30
00000000003cebc0	add	x8, sp, #0x1d8
00000000003cebc4	stur	x8, [x29, #-0xf0]
00000000003cebc8	sub	x0, x29, #0xf0
00000000003cebcc	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003cebd0	sub	x8, x29, #0xa0
00000000003cebd4	stur	x8, [x29, #-0xf0]
00000000003cebd8	sub	x0, x29, #0xf0
00000000003cebdc	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003cebe0	add	x8, sp, #0x30
00000000003cebe4	stur	x8, [x29, #-0xf0]
00000000003cebe8	sub	x0, x29, #0xf0
00000000003cebec	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003cebf0	ldr	x8, [x19]
00000000003cebf4	ldr	x8, [x8, #0xe0]
00000000003cebf8	mov	x0, x19
00000000003cebfc	blr	x8
00000000003cec00	ldr	w8, [x19, #0x274]
00000000003cec04	cmp	w8, #0x0
00000000003cec08	b.gt	0x3cec20
00000000003cec0c	ldr	x8, [x19]
00000000003cec10	ldr	x8, [x8, #0xa8]
00000000003cec14	mov	x0, x19
00000000003cec18	mov	w1, #0xe1
00000000003cec1c	blr	x8
00000000003cec20	ldr	x8, [x23]
00000000003cec24	ldr	x8, [x8, #0x10]
00000000003cec28	mov	x0, x23
00000000003cec2c	blr	x8
00000000003cec30	ldr	x8, [x0, #0x10]
00000000003cec34	cbz	x8, 0x3cec8c
00000000003cec38	add	x8, sp, #0x30
00000000003cec3c	mov	x0, x23
00000000003cec40	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
00000000003cec44	ldp	d10, d13, [sp, #0x30]
00000000003cec48	ldp	d11, d12, [sp, #0x40]
; ... (truncated 1217 instructions)
```

### `DocumentBase::AdjustCursor(cs::PointTemplate3D<int> const&, bool, bool, bool, bool)`

- **符号原名**：`__ZN12DocumentBase12AdjustCursorERKN2cs15PointTemplate3DIiEEbbbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：906 行

```asm
00000000003d527c	sub	sp, sp, #0x170
00000000003d5280	stp	d9, d8, [sp, #0x100]
00000000003d5284	stp	x28, x27, [sp, #0x110]
00000000003d5288	stp	x26, x25, [sp, #0x120]
00000000003d528c	stp	x24, x23, [sp, #0x130]
00000000003d5290	stp	x22, x21, [sp, #0x140]
00000000003d5294	stp	x20, x19, [sp, #0x150]
00000000003d5298	stp	x29, x30, [sp, #0x160]
00000000003d529c	add	x29, sp, #0x160
00000000003d52a0	mov	x27, x5
00000000003d52a4	mov	x20, x4
00000000003d52a8	mov	x21, x3
00000000003d52ac	mov	x22, x2
00000000003d52b0	mov	x25, x1
00000000003d52b4	mov	x23, x0
00000000003d52b8	cbz	x0, 0x3d52e0
00000000003d52bc	adrp	x1, 719 ; 0x6a4000
00000000003d52c0	add	x1, x1, #0x700
00000000003d52c4	adrp	x2, 710 ; 0x69b000
00000000003d52c8	add	x2, x2, #0x4d8
00000000003d52cc	mov	x0, x23
00000000003d52d0	mov	x3, #0x0
00000000003d52d4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003d52d8	mov	x26, x0
00000000003d52dc	b	0x3d52e4
00000000003d52e0	mov	x26, #0x0
00000000003d52e4	mov	x0, x26
00000000003d52e8	bl	__Z14IsNullOrIconicP11DocumentMac
00000000003d52ec	cbz	w0, 0x3d5318
00000000003d52f0	mov	w0, #0x1
00000000003d52f4	ldp	x29, x30, [sp, #0x160]
00000000003d52f8	ldp	x20, x19, [sp, #0x150]
00000000003d52fc	ldp	x22, x21, [sp, #0x140]
00000000003d5300	ldp	x24, x23, [sp, #0x130]
00000000003d5304	ldp	x26, x25, [sp, #0x120]
00000000003d5308	ldp	x28, x27, [sp, #0x110]
00000000003d530c	ldp	d9, d8, [sp, #0x100]
00000000003d5310	add	sp, sp, #0x170
00000000003d5314	b	__ZN32MouseSelectionTrackingStatistics6SClearEb
00000000003d5318	add	x19, sp, #0x80
00000000003d531c	ldr	x8, [x23]
00000000003d5320	ldr	x9, [x8, #0x70]
00000000003d5324	add	x8, sp, #0xa0
00000000003d5328	mov	x0, x23
00000000003d532c	blr	x9
00000000003d5330	ldp	w9, w8, [x25]
00000000003d5334	ldr	w10, [x19, #0x2c]
00000000003d5338	ldp	w12, w11, [x19, #0x20]
00000000003d533c	cmp	w11, w9
00000000003d5340	ccmp	w10, w9, #0x4, le
00000000003d5344	ccmp	w12, w8, #0x0, gt
00000000003d5348	b.gt	0x3d5358
00000000003d534c	ldr	w9, [x19, #0x28]
00000000003d5350	cmp	w9, w8
00000000003d5354	b.gt	0x3d5364
00000000003d5358	mov	x0, x23
00000000003d535c	mov	x1, #0x0
00000000003d5360	bl	__ZN12DocumentBase15UpdateObjectHitEP8CDObject
00000000003d5364	stp	xzr, xzr, [x19, #0x50]
00000000003d5368	str	xzr, [x19, #0x60]
00000000003d536c	ldr	w8, [x23, #0x2f8]
00000000003d5370	tbnz	w8, #0x1f, 0x3d538c
00000000003d5374	ldp	x9, x10, [x23, #0x188]
00000000003d5378	sub	x10, x10, x9
00000000003d537c	cmp	x8, x10, asr #3
00000000003d5380	b.hs	0x3d538c
00000000003d5384	ldr	x0, [x9, x8, lsl #3]
00000000003d5388	b	0x3d5390
00000000003d538c	mov	x0, #0x0
00000000003d5390	sub	x2, x29, #0x90
00000000003d5394	mov	x1, x25
00000000003d5398	mov	w3, #0x0
00000000003d539c	bl	__ZNK4Page25CurPointToPageInternPointERKN2cs15PointTemplate3DIiEEPNS1_IdEEb
00000000003d53a0	cbz	x0, 0x3d5998
00000000003d53a4	mov	x24, x0
00000000003d53a8	str	w27, [sp, #0x8]
00000000003d53ac	ldr	x27, [x0, #0x2b0]
00000000003d53b0	ldr	d0, [x19, #0x50]
00000000003d53b4	mov	x0, x27
00000000003d53b8	bl	__ZNK8DocScale17InternToCurXCoordEd
00000000003d53bc	mov	x28, x0
00000000003d53c0	ldr	d0, [x19, #0x58]
00000000003d53c4	mov	x0, x27
00000000003d53c8	bl	__ZNK8DocScale17InternToCurYCoordEd
00000000003d53cc	stp	w28, w0, [x19, #0x40]
00000000003d53d0	str	wzr, [x19, #0x48]
00000000003d53d4	ldr	x8, [x23]
00000000003d53d8	ldr	x9, [x8, #0x70]
00000000003d53dc	add	x8, sp, #0xa0
00000000003d53e0	mov	x0, x23
00000000003d53e4	blr	x9
00000000003d53e8	ldr	w8, [x25]
00000000003d53ec	ldr	w9, [x19, #0x24]
00000000003d53f0	cmp	w9, w8
00000000003d53f4	b.gt	0x3d5458
00000000003d53f8	ldr	w9, [x19, #0x2c]
00000000003d53fc	cmp	w9, w8
00000000003d5400	b.le	0x3d5458
00000000003d5404	ldr	w8, [x25, #0x4]
00000000003d5408	ldr	w9, [x19, #0x20]
00000000003d540c	cmp	w9, w8
00000000003d5410	b.gt	0x3d5458
00000000003d5414	ldr	w9, [x19, #0x28]
00000000003d5418	cmp	w9, w8
00000000003d541c	b.le	0x3d5458
00000000003d5420	ldr	q0, [x19, #0x50]
00000000003d5424	ext.16b	v0, v0, v0, #0x8
00000000003d5428	stp	xzr, xzr, [x19, #0x30]
00000000003d542c	movi.2d	v1, #0000000000000000
00000000003d5430	stp	q1, q0, [x19, #0x10]
00000000003d5434	str	q1, [sp, #0x80]
00000000003d5438	ldr	w8, [x23, #0x2f8]
00000000003d543c	tbnz	w8, #0x1f, 0x3d5464
00000000003d5440	ldp	x9, x10, [x23, #0x188]
00000000003d5444	sub	x10, x10, x9
00000000003d5448	cmp	x8, x10, asr #3
00000000003d544c	b.hs	0x3d5464
00000000003d5450	ldr	x8, [x9, x8, lsl #3]
00000000003d5454	b	0x3d5468
00000000003d5458	mov	x0, x26
00000000003d545c	bl	__ZN32MouseSelectionTrackingStatistics27SUpdateSelectionForDocumentEPK11DocumentMac
00000000003d5460	b	0x3d5488
00000000003d5464	mov	x8, #0x0
00000000003d5468	add	x0, x8, #0x7e0
00000000003d546c	bl	__ZNK11CdSelection36GetAllSelectableObjectsLogicalBoundsEv
00000000003d5470	mov	x2, x0
00000000003d5474	add	x0, sp, #0xa0
00000000003d5478	add	x1, sp, #0x80
00000000003d547c	mov	w3, #0x1
00000000003d5480	mov	w4, #0x0
00000000003d5484	bl	__ZN32MouseSelectionTrackingStatistics7SUpdateERKN2cs12RectTemplateIdEES4_S4_ib
00000000003d5488	ldrb	w8, [x23, #0x32c]
00000000003d548c	cbz	w8, 0x3d5498
00000000003d5490	bl	__Z18Cursor_ArrowCursorv
00000000003d5494	b	0x3d5998
00000000003d5498	ldr	x8, [x23, #0x300]
00000000003d549c	add	x0, x8, #0x38
00000000003d54a0	mov	x1, x21
00000000003d54a4	bl	__ZN14HighlightState16SetOptionKeyDownEb
00000000003d54a8	ldr	x8, [x23, #0x300]
00000000003d54ac	add	x0, x8, #0x38
00000000003d54b0	mov	x1, x22
00000000003d54b4	bl	__ZN14HighlightState15SetShiftKeyDownEb
00000000003d54b8	mov	w0, #0x1d
00000000003d54bc	bl	__Z18IsFeatureAvailable7Feature
00000000003d54c0	str	xzr, [sp, #0x78]
00000000003d54c4	strh	wzr, [sp, #0x76]
00000000003d54c8	mov	w0, #0x1d
00000000003d54cc	bl	__Z18IsFeatureAvailable7Feature
00000000003d54d0	cbz	w0, 0x3d5510
00000000003d54d4	ldr	x8, [x23]
00000000003d54d8	ldr	x8, [x8, #0x1d8]
00000000003d54dc	mov	x0, x23
00000000003d54e0	blr	x8
00000000003d54e4	cbz	w0, 0x3d5510
00000000003d54e8	ldr	w27, [x19, #0x44]
00000000003d54ec	ldr	x0, [x23, #0x268]
00000000003d54f0	ldr	x8, [x0]
00000000003d54f4	ldr	x9, [x8, #0x50]
00000000003d54f8	add	x8, sp, #0xa0
00000000003d54fc	blr	x9
00000000003d5500	ldr	w8, [x19, #0x20]
00000000003d5504	ldrsh	w9, [x23, #0x1d8]
00000000003d5508	add	w8, w8, w9
00000000003d550c	cmp	w27, w8
00000000003d5510	ldr	x8, [x23]
00000000003d5514	ldr	x9, [x8, #0x108]
00000000003d5518	add	x8, sp, #0xa0
00000000003d551c	mov	x0, x23
00000000003d5520	blr	x9
00000000003d5524	ldr	w8, [x25]
00000000003d5528	ldr	w9, [x19, #0x24]
00000000003d552c	cmp	w9, w8
00000000003d5530	b.gt	0x3d56e0
00000000003d5534	ldr	w9, [x19, #0x2c]
00000000003d5538	cmp	w9, w8
00000000003d553c	b.le	0x3d56e0
00000000003d5540	ldr	w8, [x25, #0x4]
00000000003d5544	ldr	w9, [x19, #0x20]
00000000003d5548	cmp	w9, w8
00000000003d554c	b.gt	0x3d56e0
00000000003d5550	ldr	w9, [x19, #0x28]
00000000003d5554	cmp	w9, w8
00000000003d5558	b.le	0x3d56e0
00000000003d555c	ldr	d0, [x19, #0x40]
00000000003d5560	str	d0, [sp, #0x68]
00000000003d5564	ldr	w8, [x19, #0x48]
00000000003d5568	str	w8, [sp, #0x70]
00000000003d556c	add	x0, sp, #0x68
00000000003d5570	mov	x1, x26
00000000003d5574	bl	__Z16LoadAndSetCursorN2cs15PointTemplate3DIiEEP11DocumentMac
00000000003d5578	tbnz	w0, #0x0, 0x3d5998
00000000003d557c	add	x8, sp, #0xa0
00000000003d5580	mov	x0, x24
00000000003d5584	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
00000000003d5588	ldr	d1, [x19, #0x50]
00000000003d558c	ldr	d2, [x19, #0x28]
00000000003d5590	adrp	x8, 435 ; 0x588000
00000000003d5594	ldr	d0, [x8, #0x3a0]
00000000003d5598	fadd	d3, d1, d0
00000000003d559c	fcmp	d2, d3
00000000003d55a0	b.hi	0x3d55d8
00000000003d55a4	ldr	d2, [x19, #0x38]
00000000003d55a8	fadd	d2, d2, d0
00000000003d55ac	fcmp	d2, d1
00000000003d55b0	b.le	0x3d55d8
00000000003d55b4	ldr	d1, [x19, #0x58]
00000000003d55b8	ldr	d2, [x19, #0x20]
00000000003d55bc	fadd	d3, d1, d0
00000000003d55c0	fcmp	d2, d3
00000000003d55c4	b.hi	0x3d55d8
00000000003d55c8	ldr	d2, [x19, #0x30]
00000000003d55cc	fadd	d0, d2, d0
00000000003d55d0	fcmp	d0, d1
00000000003d55d4	b.gt	0x3d55ec
00000000003d55d8	ldr	x0, [x24, #0x8]
00000000003d55dc	ldr	x8, [x0]
00000000003d55e0	ldr	x8, [x8, #0x1f0]
00000000003d55e4	blr	x8
00000000003d55e8	tbz	w0, #0x0, 0x3d56e0
00000000003d55ec	ldr	x8, [x23]
00000000003d55f0	ldr	x9, [x8, #0x70]
00000000003d55f4	add	x8, sp, #0xa0
00000000003d55f8	mov	x0, x23
00000000003d55fc	blr	x9
00000000003d5600	ldr	d0, [x25]
00000000003d5604	mov.d	v0[1], v0[0]
00000000003d5608	rev64.4s	v0, v0
00000000003d560c	ldr	q1, [x19, #0x20]
00000000003d5610	cmgt.4s	v2, v1, v0
00000000003d5614	xtn.4h	v2, v2
00000000003d5618	cmge.4s	v0, v0, v1
00000000003d561c	xtn.4h	v0, v0
00000000003d5620	mov.s	v0[1], v2[1]
00000000003d5624	umov.h	w8, v0[0]
00000000003d5628	umov.h	w9, v0[1]
00000000003d562c	and	w9, w9, #0x1
00000000003d5630	bfi	w8, w9, #1, #1
00000000003d5634	umov.h	w9, v0[2]
00000000003d5638	and	w9, w9, #0x1
00000000003d563c	bfi	w8, w9, #2, #1
00000000003d5640	umov.h	w9, v0[3]
00000000003d5644	bfi	w8, w9, #3, #29
00000000003d5648	mov	w9, #0xf
00000000003d564c	bics	wzr, w9, w8
00000000003d5650	b.eq	0x3d5668
00000000003d5654	ldr	x0, [x24, #0x8]
00000000003d5658	ldr	x8, [x0]
00000000003d565c	ldr	x8, [x8, #0x1f0]
00000000003d5660	blr	x8
; ... (truncated 656 instructions)
```

### `DocumentBase::Untitled()`

- **符号原名**：`__ZN12DocumentBase8UntitledEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：745 行

```asm
00000000003cc11c	sub	sp, sp, #0x1d0
00000000003cc120	stp	x28, x27, [sp, #0x170]
00000000003cc124	stp	x26, x25, [sp, #0x180]
00000000003cc128	stp	x24, x23, [sp, #0x190]
00000000003cc12c	stp	x22, x21, [sp, #0x1a0]
00000000003cc130	stp	x20, x19, [sp, #0x1b0]
00000000003cc134	stp	x29, x30, [sp, #0x1c0]
00000000003cc138	add	x29, sp, #0x1c0
00000000003cc13c	mov	x19, x0
00000000003cc140	adrp	x20, 584 ; 0x614000
00000000003cc144	add	x20, x20, #0xcff ; literal pool for: ""
00000000003cc148	add	x0, sp, #0x48
00000000003cc14c	mov	x1, x20
00000000003cc150	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cc154	sub	x0, x29, #0x90
00000000003cc158	mov	x1, x20
00000000003cc15c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cc160	adrp	x1, 584 ; 0x614000
00000000003cc164	add	x1, x1, #0xcff ; literal pool for: ""
00000000003cc168	sub	x0, x29, #0xa8
00000000003cc16c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cc170	adrp	x1, 584 ; 0x614000
00000000003cc174	add	x1, x1, #0xcff ; literal pool for: ""
00000000003cc178	sub	x0, x29, #0xc0
00000000003cc17c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cc180	sub	x8, x29, #0x78
00000000003cc184	add	x1, sp, #0x48
00000000003cc188	sub	x2, x29, #0x90
00000000003cc18c	sub	x3, x29, #0xa8
00000000003cc190	sub	x4, x29, #0xc0
00000000003cc194	mov	w0, #0xd
00000000003cc198	bl	__Z14Rsrc_GetStringiRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
00000000003cc19c	ldursb	w8, [x29, #-0xa9]
00000000003cc1a0	tbz	w8, #0x1f, 0x3cc1ac
00000000003cc1a4	ldur	x0, [x29, #-0xc0]
00000000003cc1a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cc1ac	ldursb	w8, [x29, #-0x91]
00000000003cc1b0	tbz	w8, #0x1f, 0x3cc1bc
00000000003cc1b4	ldur	x0, [x29, #-0xa8]
00000000003cc1b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cc1bc	ldursb	w8, [x29, #-0x79]
00000000003cc1c0	tbz	w8, #0x1f, 0x3cc1cc
00000000003cc1c4	ldur	x0, [x29, #-0x90]
00000000003cc1c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cc1cc	ldrsb	w8, [sp, #0x5f]
00000000003cc1d0	tbz	w8, #0x1f, 0x3cc1dc
00000000003cc1d4	ldr	x0, [sp, #0x48]
00000000003cc1d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cc1dc	add	x0, sp, #0x48
00000000003cc1e0	bl	__ZN6CwFileC1Ev
00000000003cc1e4	ldr	x1, [x19, #0x38]
00000000003cc1e8	cbz	x1, 0x3cc1f8
00000000003cc1ec	add	x0, sp, #0x48
00000000003cc1f0	bl	__ZN6CwFileaSERKS_
00000000003cc1f4	b	0x3cc2b0
00000000003cc1f8	adrp	x1, 584 ; 0x614000
00000000003cc1fc	add	x1, x1, #0xcff ; literal pool for: ""
00000000003cc200	sub	x0, x29, #0xa8
00000000003cc204	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cc208	adrp	x1, 584 ; 0x614000
00000000003cc20c	add	x1, x1, #0xcff ; literal pool for: ""
00000000003cc210	sub	x0, x29, #0xc0
00000000003cc214	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cc218	adrp	x1, 584 ; 0x614000
00000000003cc21c	add	x1, x1, #0xcff ; literal pool for: ""
00000000003cc220	add	x0, sp, #0x30
00000000003cc224	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cc228	adrp	x1, 584 ; 0x614000
00000000003cc22c	add	x1, x1, #0xcff ; literal pool for: ""
00000000003cc230	add	x0, sp, #0x18
00000000003cc234	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cc238	sub	x8, x29, #0x90
00000000003cc23c	sub	x1, x29, #0xa8
00000000003cc240	sub	x2, x29, #0xc0
00000000003cc244	add	x3, sp, #0x30
00000000003cc248	add	x4, sp, #0x18
00000000003cc24c	mov	w0, #0x36
00000000003cc250	bl	__Z14Rsrc_GetStringiRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
00000000003cc254	add	x0, sp, #0x48
00000000003cc258	sub	x1, x29, #0x90
00000000003cc25c	bl	__ZN6CwFile7SetNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003cc260	ldursb	w8, [x29, #-0x79]
00000000003cc264	tbz	w8, #0x1f, 0x3cc270
00000000003cc268	ldur	x0, [x29, #-0x90]
00000000003cc26c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cc270	ldrsb	w8, [sp, #0x2f]
00000000003cc274	tbz	w8, #0x1f, 0x3cc280
00000000003cc278	ldr	x0, [sp, #0x18]
00000000003cc27c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cc280	ldrsb	w8, [sp, #0x47]
00000000003cc284	tbz	w8, #0x1f, 0x3cc290
00000000003cc288	ldr	x0, [sp, #0x30]
00000000003cc28c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cc290	ldursb	w8, [x29, #-0xa9]
00000000003cc294	tbz	w8, #0x1f, 0x3cc2a0
00000000003cc298	ldur	x0, [x29, #-0xc0]
00000000003cc29c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cc2a0	ldursb	w8, [x29, #-0x91]
00000000003cc2a4	tbz	w8, #0x1f, 0x3cc2b0
00000000003cc2a8	ldur	x0, [x29, #-0xa8]
00000000003cc2ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cc2b0	stp	xzr, xzr, [x29, #-0x90]
00000000003cc2b4	stur	xzr, [x29, #-0x80]
00000000003cc2b8	sub	x8, x29, #0xa8
00000000003cc2bc	mov	w0, #0x4
00000000003cc2c0	bl	__Z18Rsrc_GetStringListi
00000000003cc2c4	ldp	x8, x9, [x29, #-0xa8]
00000000003cc2c8	cmp	x9, x8
00000000003cc2cc	b.eq	0x3cc3d0
00000000003cc2d0	mov	x20, #0x0
00000000003cc2d4	mov	w21, #0x18
00000000003cc2d8	mov	x22, #-0x5555555555555556
00000000003cc2dc	movk	x22, #0xaaab
00000000003cc2e0	madd	x8, x20, x21, x8
00000000003cc2e4	ldrsb	w9, [x8, #0x17]
00000000003cc2e8	tbnz	w9, #0x1f, 0x3cc300
00000000003cc2ec	ldr	q0, [x8]
00000000003cc2f0	ldr	x8, [x8, #0x10]
00000000003cc2f4	stur	x8, [x29, #-0xb0]
00000000003cc2f8	stur	q0, [x29, #-0xc0]
00000000003cc2fc	b	0x3cc30c
00000000003cc300	ldp	x1, x2, [x8]
00000000003cc304	sub	x0, x29, #0xc0
00000000003cc308	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003cc30c	add	x8, sp, #0x30
00000000003cc310	add	x0, sp, #0x48
00000000003cc314	bl	__ZNK13FileInterface7GetNameEv
00000000003cc318	ldrb	w8, [sp, #0x47]
00000000003cc31c	sxtb	w9, w8
00000000003cc320	ldr	x10, [sp, #0x38]
00000000003cc324	cmp	w9, #0x0
00000000003cc328	csel	x8, x10, x8, lt
00000000003cc32c	ldursb	w9, [x29, #-0xa9]
00000000003cc330	tbnz	w9, #0x1f, 0x3cc33c
00000000003cc334	and	x1, x9, #0xff
00000000003cc338	b	0x3cc340
00000000003cc33c	ldur	x1, [x29, #-0xb8]
00000000003cc340	cmp	x8, x1
00000000003cc344	b.ls	0x3cc354
00000000003cc348	add	x0, sp, #0x30
00000000003cc34c	mov	x2, #-0x1
00000000003cc350	bl	0x57547c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
00000000003cc354	add	x0, sp, #0x30
00000000003cc358	sub	x1, x29, #0xc0
00000000003cc35c	bl	__Z10IU_stricmpRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_
00000000003cc360	cbz	w0, 0x3cc3a4
00000000003cc364	ldrsb	w8, [sp, #0x47]
00000000003cc368	tbz	w8, #0x1f, 0x3cc374
00000000003cc36c	ldr	x0, [sp, #0x30]
00000000003cc370	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cc374	ldursb	w8, [x29, #-0xa9]
00000000003cc378	tbz	w8, #0x1f, 0x3cc384
00000000003cc37c	ldur	x0, [x29, #-0xc0]
00000000003cc380	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cc384	add	w20, w20, #0x1
00000000003cc388	ldp	x8, x9, [x29, #-0xa8]
00000000003cc38c	sub	x9, x9, x8
00000000003cc390	asr	x9, x9, #3
00000000003cc394	mul	x9, x9, x22
00000000003cc398	cmp	x9, x20
00000000003cc39c	b.hi	0x3cc2e0
00000000003cc3a0	b	0x3cc3d0
00000000003cc3a4	sub	x0, x29, #0x90
00000000003cc3a8	sub	x1, x29, #0xc0
00000000003cc3ac	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003cc3b0	ldrsb	w8, [sp, #0x47]
00000000003cc3b4	tbz	w8, #0x1f, 0x3cc3c0
00000000003cc3b8	ldr	x0, [sp, #0x30]
00000000003cc3bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cc3c0	ldursb	w8, [x29, #-0xa9]
00000000003cc3c4	tbz	w8, #0x1f, 0x3cc3d0
00000000003cc3c8	ldur	x0, [x29, #-0xc0]
00000000003cc3cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cc3d0	sub	x20, x29, #0xc0
00000000003cc3d4	sub	x8, x29, #0xc0
00000000003cc3d8	add	x0, sp, #0x48
00000000003cc3dc	bl	__ZNK13FileInterface7GetNameEv
00000000003cc3e0	ldurb	w10, [x29, #-0xa9]
00000000003cc3e4	sxtb	w8, w10
00000000003cc3e8	ldp	x0, x11, [x29, #-0xc0]
00000000003cc3ec	cmp	w8, #0x0
00000000003cc3f0	csel	x9, x0, x20, lt
00000000003cc3f4	csel	x11, x11, x10, lt
00000000003cc3f8	add	x10, x9, x11
00000000003cc3fc	cbz	x11, 0x3cc448
00000000003cc400	mov	x13, x9
00000000003cc404	mov	x1, x10
00000000003cc408	mov	x11, x13
00000000003cc40c	mov	x12, x13
00000000003cc410	ldrb	w13, [x12], #0x1
00000000003cc414	cmp	w13, #0x2e
00000000003cc418	b.eq	0x3cc42c
00000000003cc41c	mov	x11, x12
00000000003cc420	cmp	x12, x10
00000000003cc424	b.ne	0x3cc410
00000000003cc428	b	0x3cc440
00000000003cc42c	add	x13, x11, #0x1
00000000003cc430	mov	x1, x11
00000000003cc434	cmp	x12, x10
00000000003cc438	b.ne	0x3cc408
00000000003cc43c	b	0x3cc44c
00000000003cc440	mov	x11, x1
00000000003cc444	b	0x3cc44c
00000000003cc448	mov	x11, x10
00000000003cc44c	sub	x9, x11, x9
00000000003cc450	cmp	x11, x10
00000000003cc454	mov	x10, #-0x1
00000000003cc458	ccmp	x9, x10, #0x4, ne
00000000003cc45c	cset	w20, eq
00000000003cc460	tbnz	w8, #0x1f, 0x3cc474
00000000003cc464	tbz	w20, #0x0, 0x3cc47c
00000000003cc468	stp	xzr, xzr, [sp]
00000000003cc46c	str	wzr, [sp, #0x14]
00000000003cc470	b	0x3cc560
00000000003cc474	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cc478	tbnz	w20, #0x0, 0x3cc468
00000000003cc47c	add	x8, sp, #0x30
00000000003cc480	add	x0, sp, #0x48
00000000003cc484	bl	__ZNK13FileInterface7GetNameEv
00000000003cc488	add	x20, sp, #0x18
00000000003cc48c	add	x8, sp, #0x18
00000000003cc490	add	x0, sp, #0x48
00000000003cc494	bl	__ZNK13FileInterface7GetNameEv
00000000003cc498	ldrb	w9, [sp, #0x2f]
00000000003cc49c	sxtb	w8, w9
00000000003cc4a0	ldp	x10, x11, [sp, #0x18]
00000000003cc4a4	cmp	w8, #0x0
00000000003cc4a8	csel	x8, x10, x20, lt
00000000003cc4ac	csel	x10, x11, x9, lt
00000000003cc4b0	add	x9, x8, x10
00000000003cc4b4	cbz	x10, 0x3cc500
00000000003cc4b8	mov	x12, x8
00000000003cc4bc	mov	x0, x9
00000000003cc4c0	mov	x10, x12
00000000003cc4c4	mov	x11, x12
00000000003cc4c8	ldrb	w12, [x11], #0x1
00000000003cc4cc	cmp	w12, #0x2e
00000000003cc4d0	b.eq	0x3cc4e4
00000000003cc4d4	mov	x10, x11
00000000003cc4d8	cmp	x11, x9
00000000003cc4dc	b.ne	0x3cc4c8
00000000003cc4e0	b	0x3cc4f8
00000000003cc4e4	add	x12, x10, #0x1
00000000003cc4e8	mov	x0, x10
00000000003cc4ec	cmp	x11, x9
00000000003cc4f0	b.ne	0x3cc4c0
00000000003cc4f4	b	0x3cc504
00000000003cc4f8	mov	x10, x0
00000000003cc4fc	b	0x3cc504
00000000003cc500	mov	x10, x9
; ... (truncated 495 instructions)
```

### `DocumentBase::MaybeRepositionOffpageObjects(CdSelection const&, bool, bool)`

- **符号原名**：`__ZN12DocumentBase29MaybeRepositionOffpageObjectsERK11CdSelectionbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：594 行

```asm
000000000001fe64	stp	d13, d12, [sp, #-0x90]!
000000000001fe68	stp	d11, d10, [sp, #0x10]
000000000001fe6c	stp	d9, d8, [sp, #0x20]
000000000001fe70	stp	x28, x27, [sp, #0x30]
000000000001fe74	stp	x26, x25, [sp, #0x40]
000000000001fe78	stp	x24, x23, [sp, #0x50]
000000000001fe7c	stp	x22, x21, [sp, #0x60]
000000000001fe80	stp	x20, x19, [sp, #0x70]
000000000001fe84	stp	x29, x30, [sp, #0x80]
000000000001fe88	add	x29, sp, #0x80
000000000001fe8c	sub	sp, sp, #0x2f0
000000000001fe90	mov	x22, x3
000000000001fe94	mov	x21, x2
000000000001fe98	mov	x20, x1
000000000001fe9c	mov	x19, x0
000000000001fea0	mov	w0, #0x5c
000000000001fea4	bl	__Z18IsFeatureAvailable7Feature
000000000001fea8	tbnz	w0, #0x0, 0x1feb8
000000000001feac	bl	0x5733f4 ; symbol stub for: __Z6ccGlobv
000000000001feb0	bl	0x5752b4 ; symbol stub for: __ZNK9ccGlobals14NonInteractiveEv
000000000001feb4	tbnz	w0, #0x0, 0x20568
000000000001feb8	ldr	x8, [x19, #0x268]
000000000001febc	cbz	x8, 0x20568
000000000001fec0	ldr	x8, [x20]
000000000001fec4	ldr	x8, [x8, #0x10]
000000000001fec8	mov	x0, x20
000000000001fecc	blr	x8
000000000001fed0	mov	x1, x0
000000000001fed4	sub	x0, x29, #0xb8
000000000001fed8	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000001fedc	ldr	x8, [x20]
000000000001fee0	ldr	x8, [x8, #0xa0]
000000000001fee4	mov	x0, x20
000000000001fee8	blr	x8
000000000001feec	tbnz	w0, #0x0, 0x20018
000000000001fef0	add	x8, sp, #0x180
000000000001fef4	add	x23, x8, #0x8
000000000001fef8	stp	xzr, xzr, [sp, #0x188]
000000000001fefc	str	x23, [sp, #0x180]
000000000001ff00	ldur	x26, [x29, #-0xb8]
000000000001ff04	sub	x8, x29, #0xb8
000000000001ff08	add	x24, x8, #0x8
000000000001ff0c	cmp	x26, x24
000000000001ff10	b.eq	0x2000c
000000000001ff14	add	x8, sp, #0x78
000000000001ff18	add	x25, x8, #0x8
000000000001ff1c	ldr	x8, [x26, #0x20]
000000000001ff20	cbz	x8, 0x1ff2c
000000000001ff24	ldrb	w9, [x8, #0x38]
000000000001ff28	cbz	w9, 0x1ff68
000000000001ff2c	ldr	x9, [x26, #0x8]
000000000001ff30	cbz	x9, 0x1ff44
000000000001ff34	mov	x8, x9
000000000001ff38	ldr	x9, [x9]
000000000001ff3c	cbnz	x9, 0x1ff34
000000000001ff40	b	0x1ff58
000000000001ff44	ldr	x8, [x26, #0x10]
000000000001ff48	ldr	x9, [x8]
000000000001ff4c	cmp	x9, x26
000000000001ff50	mov	x26, x8
000000000001ff54	b.ne	0x1ff44
000000000001ff58	mov	x26, x8
000000000001ff5c	cmp	x8, x24
000000000001ff60	b.ne	0x1ff1c
000000000001ff64	b	0x20004
000000000001ff68	ldr	x0, [x8, #0x30]
000000000001ff6c	cbz	x0, 0x1ff2c
000000000001ff70	ldrb	w8, [x0, #0x38]
000000000001ff74	cbnz	w8, 0x1ff2c
000000000001ff78	ldr	x8, [x0]
000000000001ff7c	ldr	x8, [x8, #0x448]
000000000001ff80	blr	x8
000000000001ff84	cbz	w0, 0x1ff2c
000000000001ff88	ldr	x8, [x26, #0x20]
000000000001ff8c	ldr	x8, [x8, #0x30]
000000000001ff90	str	x8, [sp, #0x78]
000000000001ff94	add	x0, sp, #0x180
000000000001ff98	add	x1, sp, #0x78
000000000001ff9c	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000001ffa0	cmp	x23, x0
000000000001ffa4	b.ne	0x1ff2c
000000000001ffa8	ldr	x8, [x26, #0x20]
000000000001ffac	ldr	x0, [x8, #0x30]
000000000001ffb0	stp	xzr, xzr, [x25]
000000000001ffb4	str	x25, [sp, #0x78]
000000000001ffb8	ldr	x8, [x0]
000000000001ffbc	ldr	x8, [x8, #0x350]
000000000001ffc0	add	x1, sp, #0x78
000000000001ffc4	mov	w2, #0x0
000000000001ffc8	blr	x8
000000000001ffcc	sub	x0, x29, #0xb8
000000000001ffd0	add	x1, sp, #0x78
000000000001ffd4	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
000000000001ffd8	ldr	x8, [x26, #0x20]
000000000001ffdc	ldr	x8, [x8, #0x30]
000000000001ffe0	stur	x8, [x29, #-0xa0]
000000000001ffe4	add	x0, sp, #0x180
000000000001ffe8	sub	x1, x29, #0xa0
000000000001ffec	sub	x2, x29, #0xa0
000000000001fff0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000001fff4	ldr	x1, [sp, #0x80]
000000000001fff8	add	x0, sp, #0x78
000000000001fffc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000020000	b	0x1ff2c
0000000000020004	ldr	x1, [sp, #0x188]
0000000000020008	b	0x20010
000000000002000c	mov	x1, #0x0
0000000000020010	add	x0, sp, #0x180
0000000000020014	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000020018	ldr	q1, [x19, #0x240]
000000000002001c	ldr	q0, [x19, #0x250]
0000000000020020	stp	q0, q1, [sp, #0x10]
0000000000020024	ldr	x0, [x19, #0x268]
0000000000020028	bl	__ZNK10CwPortBase8GetScaleEv
000000000002002c	add	x8, x0, #0x8
0000000000020030	ld1r.2d	{ v0 }, [x8]
0000000000020034	str	q0, [sp]
0000000000020038	ldr	x0, [x19, #0x268]
000000000002003c	bl	__ZNK10CwPortBase8GetScaleEv
0000000000020040	mov	x23, x0
0000000000020044	add	x8, sp, #0x180
0000000000020048	sub	x0, x29, #0xb8
000000000002004c	bl	0x574b10 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE10GetCurRectEv
0000000000020050	sub	x8, x29, #0xe0
0000000000020054	add	x1, sp, #0x180
0000000000020058	mov	x0, x23
000000000002005c	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
0000000000020060	ldr	q0, [sp, #0x20]
0000000000020064	ldr	q1, [sp]
0000000000020068	fsub.2d	v2, v0, v1
000000000002006c	ldr	q0, [sp, #0x10]
0000000000020070	fadd.2d	v0, v0, v1
0000000000020074	stp	q0, q2, [sp, #0x10]
0000000000020078	tbnz	w22, #0x0, 0x2014c
000000000002007c	ldur	d0, [x29, #-0xc8]
0000000000020080	ldur	d1, [x29, #-0xd8]
0000000000020084	fsub	d2, d0, d1
0000000000020088	ldp	q4, q3, [sp, #0x10]
000000000002008c	fsub.2d	v3, v4, v3
0000000000020090	mov	d4, v3[1]
0000000000020094	fcmp	d2, d4
0000000000020098	b.pl	0x2014c
000000000002009c	ldur	d2, [x29, #-0xd0]
00000000000200a0	ldur	d4, [x29, #-0xe0]
00000000000200a4	fsub	d5, d2, d4
00000000000200a8	fcmp	d5, d3
00000000000200ac	b.pl	0x2014c
00000000000200b0	stp	d4, d1, [sp, #0x78]
00000000000200b4	stp	d2, d0, [sp, #0x88]
00000000000200b8	ldr	q3, [sp, #0x20]
00000000000200bc	ldr	q0, [sp, #0x10]
00000000000200c0	stp	q3, q0, [sp, #0x180]
00000000000200c4	add	x0, sp, #0x78
00000000000200c8	add	x1, sp, #0x180
00000000000200cc	bl	__ZNK2cs12RectTemplateIdE8IsWithinES1_
00000000000200d0	tbnz	w0, #0x0, 0x2014c
00000000000200d4	tbnz	w21, #0x0, 0x20114
00000000000200d8	adrp	x8, 1680 ; 0x6b0000
00000000000200dc	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000000200e0	str	x8, [sp, #0x180]
00000000000200e4	stur	x8, [x29, #-0xa0]
00000000000200e8	str	x8, [sp, #0x60]
00000000000200ec	str	x8, [sp, #0x48]
00000000000200f0	add	x2, sp, #0x180
00000000000200f4	sub	x3, x29, #0xa0
00000000000200f8	add	x4, sp, #0x60
00000000000200fc	add	x5, sp, #0x48
0000000000020100	mov	w0, #0x1
0000000000020104	mov	w1, #0x2a3
0000000000020108	bl	__Z15StringAlertWidessRKPK10__CFStringS3_S3_S3_
000000000002010c	cmp	w0, #0x1
0000000000020110	b.ne	0x2014c
0000000000020114	ldp	q0, q1, [x29, #-0xe0]
0000000000020118	ldp	q2, q3, [x19, #0x240]
000000000002011c	fcmgt.2d	v2, v2, v0
0000000000020120	fneg.2d	v0, v0
0000000000020124	and.16b	v0, v0, v2
0000000000020128	fcmgt.2d	v2, v1, v3
000000000002012c	fsub.2d	v1, v3, v1
0000000000020130	bit.16b	v0, v1, v2
0000000000020134	fcmeq.2d	v1, v0, #0.0
0000000000020138	xtn.2s	v1, v1
000000000002013c	mov.s	w8, v1[1]
0000000000020140	fmov	w9, s1
0000000000020144	and	w8, w8, w9
0000000000020148	tbz	w8, #0x0, 0x20594
000000000002014c	mov	w0, #0xa
0000000000020150	bl	__Z18IsFeatureAvailable7Feature
0000000000020154	cbz	w0, 0x2055c
0000000000020158	ldur	d0, [x29, #-0xc8]
000000000002015c	ldur	d1, [x29, #-0xd8]
0000000000020160	fsub	d1, d0, d1
0000000000020164	ldp	q2, q0, [sp, #0x10]
0000000000020168	fsub.2d	v0, v2, v0
000000000002016c	mov	d2, v0[1]
0000000000020170	fcmp	d1, d2
0000000000020174	adrp	x24, 1711 ; 0x6cf000
0000000000020178	b.le	0x20188
000000000002017c	ldrb	w8, [x24, #0xbb8]
0000000000020180	tbz	w8, #0x0, 0x201a4
0000000000020184	b	0x2055c
0000000000020188	ldur	d1, [x29, #-0xd0]
000000000002018c	ldur	d2, [x29, #-0xe0]
0000000000020190	fsub	d1, d1, d2
0000000000020194	ldrb	w8, [x24, #0xbb8]
0000000000020198	fcmp	d1, d0
000000000002019c	ccmp	w8, #0x0, #0x0, gt
00000000000201a0	b.ne	0x2055c
00000000000201a4	mov	w8, #0x1
00000000000201a8	strb	w8, [x24, #0xbb8]
00000000000201ac	mov	x0, x19
00000000000201b0	bl	__ZNK12DocumentBase13IsSizeInPagesEv
00000000000201b4	ldur	d0, [x29, #-0xc8]
00000000000201b8	ldur	d1, [x29, #-0xd8]
00000000000201bc	fsub	d2, d0, d1
00000000000201c0	ldr	d0, [x19, #0x258]
00000000000201c4	ldr	d1, [x19, #0x248]
00000000000201c8	fsub	d0, d0, d1
00000000000201cc	cbz	w0, 0x20460
00000000000201d0	stp	q0, q2, [sp, #0x10]
00000000000201d4	add	x25, x19, #0x21c
00000000000201d8	ldur	d8, [x29, #-0xd0]
00000000000201dc	ldur	d9, [x29, #-0xe0]
00000000000201e0	ldr	d10, [x19, #0x250]
00000000000201e4	ldr	d11, [x19, #0x240]
00000000000201e8	ldr	d12, [x25]
00000000000201ec	add	x0, sp, #0x180
00000000000201f0	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000000201f4	add	x0, sp, #0x78
00000000000201f8	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000000201fc	fsub	d0, d8, d9
0000000000020200	fsub	d1, d10, d11
0000000000020204	sshll.2d	v2, v12, #0x0
0000000000020208	scvtf.2d	v2, v2
000000000002020c	ldr	q3, [sp, #0x10]
0000000000020210	mov.d	v1[1], v3[0]
0000000000020214	fdiv.2d	v1, v1, v2
0000000000020218	ldr	q2, [sp, #0x20]
000000000002021c	mov.d	v0[1], v2[0]
0000000000020220	fdiv.2d	v0, v0, v1
0000000000020224	fmov.2d	v1, #1.00000000
0000000000020228	fadd.2d	v0, v0, v1
000000000002022c	fcvtzs.2d	v0, v0
0000000000020230	xtn.2s	v0, v0
0000000000020234	str	q0, [sp, #0x20]
0000000000020238	mov.s	w22, v0[1]
000000000002023c	add	x0, sp, #0x180
0000000000020240	mov	x1, x22
0000000000020244	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000020248	adrp	x1, 1525 ; 0x615000
; ... (truncated 344 instructions)
```

### `DocumentBase::FillXHairPrimitives(cs::RectTemplate<int> const&, DocScale const*, std::__1::vector<GraphicPrimitive, std::__1::allocator<GraphicPrimitive>>&, CDColor const&) const`

- **符号原名**：`__ZNK12DocumentBase19FillXHairPrimitivesERKN2cs12RectTemplateIiEEPK8DocScaleRNSt3__16vectorI16GraphicPrimitiveNS8_9allocatorISA_EEEERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：393 行

```asm
00000000003d3598	stp	d9, d8, [sp, #-0x70]!
00000000003d359c	stp	x28, x27, [sp, #0x10]
00000000003d35a0	stp	x26, x25, [sp, #0x20]
00000000003d35a4	stp	x24, x23, [sp, #0x30]
00000000003d35a8	stp	x22, x21, [sp, #0x40]
00000000003d35ac	stp	x20, x19, [sp, #0x50]
00000000003d35b0	stp	x29, x30, [sp, #0x60]
00000000003d35b4	add	x29, sp, #0x60
00000000003d35b8	sub	sp, sp, #0x240
00000000003d35bc	mov	x23, x4
00000000003d35c0	mov	x19, x3
00000000003d35c4	mov	x20, x2
00000000003d35c8	mov	x21, x1
00000000003d35cc	mov	x24, x0
00000000003d35d0	mov	w8, #0x1
00000000003d35d4	stp	w8, w8, [x29, #-0x70]
00000000003d35d8	mov	x8, #0x800000000000
00000000003d35dc	movk	x8, #0x4096, lsl #48
00000000003d35e0	stur	x8, [x29, #-0x78]
00000000003d35e4	ldr	d0, [x0, #0x10]
00000000003d35e8	sub	x1, x29, #0x6c
00000000003d35ec	sub	x2, x29, #0x70
00000000003d35f0	sub	x3, x29, #0x78
00000000003d35f4	mov	x0, x20
00000000003d35f8	bl	__Z18GetRulerSeparationPK8DocScaledRiS2_Rd
00000000003d35fc	adrp	x0, 578 ; 0x615000
00000000003d3600	add	x0, x0, #0xd34 ; literal pool for: "prefUnit"
00000000003d3604	bl	__Z14GetPrefIntegerPKc
00000000003d3608	cmp	w0, #0x1
00000000003d360c	b.eq	0x3d3638
00000000003d3610	adrp	x0, 578 ; 0x615000
00000000003d3614	add	x0, x0, #0xd34 ; literal pool for: "prefUnit"
00000000003d3618	bl	__Z14GetPrefIntegerPKc
00000000003d361c	cmp	w0, #0x3
00000000003d3620	b.eq	0x3d3638
00000000003d3624	adrp	x0, 578 ; 0x615000
00000000003d3628	add	x0, x0, #0xd34 ; literal pool for: "prefUnit"
00000000003d362c	bl	__Z14GetPrefIntegerPKc
00000000003d3630	cmp	w0, #0x4
00000000003d3634	b.ne	0x3d364c
00000000003d3638	ldur	w8, [x29, #-0x70]
00000000003d363c	cmp	w8, #0x0
00000000003d3640	cinc	w8, w8, lt
00000000003d3644	asr	w8, w8, #1
00000000003d3648	stur	w8, [x29, #-0x70]
00000000003d364c	ldr	d0, [x24, #0x110]
00000000003d3650	mov	x0, x20
00000000003d3654	bl	__ZNK8DocScale17InternToCurXCoordEd
00000000003d3658	mov	x22, x0
00000000003d365c	ldr	d0, [x24, #0x118]
00000000003d3660	mov	x0, x20
00000000003d3664	bl	__ZNK8DocScale17InternToCurYCoordEd
00000000003d3668	mov	x24, x0
00000000003d366c	ldur	d8, [x29, #-0x78]
00000000003d3670	ldp	w8, w9, [x21]
00000000003d3674	sub	w8, w0, w8
00000000003d3678	sub	w9, w22, w9
00000000003d367c	ldp	w10, w11, [x21, #0x8]
00000000003d3680	sub	w10, w10, w0
00000000003d3684	cmp	w8, w10
00000000003d3688	csel	w8, w8, w10, gt
00000000003d368c	sub	w10, w11, w22
00000000003d3690	cmp	w9, w10
00000000003d3694	csel	w9, w9, w10, gt
00000000003d3698	cmp	w8, w9
00000000003d369c	csel	w8, w8, w9, gt
00000000003d36a0	stp	xzr, xzr, [x29, #-0x90]
00000000003d36a4	stur	xzr, [x29, #-0x80]
00000000003d36a8	fcvtzs	w25, d8
00000000003d36ac	str	w8, [sp, #0x1c]
00000000003d36b0	cmp	w8, w25
00000000003d36b4	b.le	0x3d39dc
00000000003d36b8	stp	x23, x20, [sp]
00000000003d36bc	str	x19, [sp, #0x10]
00000000003d36c0	sub	w26, w24, #0x5
00000000003d36c4	add	w27, w24, #0x6
00000000003d36c8	ldur	w28, [x29, #-0x6c]
00000000003d36cc	sub	w23, w22, #0x5
00000000003d36d0	add	w19, w22, #0x6
00000000003d36d4	mov	w20, #0x2
00000000003d36d8	str	w28, [sp, #0x18]
00000000003d36dc	cmp	w28, #0x1
00000000003d36e0	ldr	w8, [sp, #0x18]
00000000003d36e4	csel	w8, w8, w28, lt
00000000003d36e8	sub	w9, w22, w25
00000000003d36ec	sub	w28, w8, #0x1
00000000003d36f0	cbz	w28, 0x3d3728
00000000003d36f4	add	w10, w9, #0x1
00000000003d36f8	str	w26, [sp, #0x128]
00000000003d36fc	str	w9, [sp, #0x12c]
00000000003d3700	str	w27, [sp, #0x130]
00000000003d3704	str	w10, [sp, #0x134]
00000000003d3708	ldp	x11, x8, [x29, #-0x88]
00000000003d370c	cmp	x11, x8
00000000003d3710	b.hs	0x3d3764
00000000003d3714	stp	w26, w9, [x11]
00000000003d3718	stp	w27, w10, [x11, #0x8]
00000000003d371c	add	x9, x11, #0x10
00000000003d3720	stur	x9, [x29, #-0x88]
00000000003d3724	b	0x3d3774
00000000003d3728	ldr	w11, [x21]
00000000003d372c	add	w10, w9, #0x1
00000000003d3730	ldr	w12, [x21, #0x8]
00000000003d3734	str	w11, [sp, #0x128]
00000000003d3738	str	w9, [sp, #0x12c]
00000000003d373c	str	w12, [sp, #0x130]
00000000003d3740	str	w10, [sp, #0x134]
00000000003d3744	ldp	x13, x8, [x29, #-0x88]
00000000003d3748	cmp	x13, x8
00000000003d374c	b.hs	0x3d3838
00000000003d3750	stp	w11, w9, [x13]
00000000003d3754	stp	w12, w10, [x13, #0x8]
00000000003d3758	add	x9, x13, #0x10
00000000003d375c	stur	x9, [x29, #-0x88]
00000000003d3760	b	0x3d3848
00000000003d3764	sub	x0, x29, #0x90
00000000003d3768	add	x1, sp, #0x128
00000000003d376c	bl	__ZNSt3__16vectorIN2cs12RectTemplateIiEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000003d3770	ldp	x9, x8, [x29, #-0x88]
00000000003d3774	add	w11, w25, w22
00000000003d3778	add	w10, w11, #0x1
00000000003d377c	str	w26, [sp, #0x128]
00000000003d3780	str	w11, [sp, #0x12c]
00000000003d3784	str	w27, [sp, #0x130]
00000000003d3788	str	w10, [sp, #0x134]
00000000003d378c	cmp	x9, x8
00000000003d3790	b.hs	0x3d37a8
00000000003d3794	stp	w26, w11, [x9]
00000000003d3798	stp	w27, w10, [x9, #0x8]
00000000003d379c	add	x9, x9, #0x10
00000000003d37a0	stur	x9, [x29, #-0x88]
00000000003d37a4	b	0x3d37b8
00000000003d37a8	sub	x0, x29, #0x90
00000000003d37ac	add	x1, sp, #0x128
00000000003d37b0	bl	__ZNSt3__16vectorIN2cs12RectTemplateIiEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000003d37b4	ldp	x9, x8, [x29, #-0x88]
00000000003d37b8	sub	w11, w24, w25
00000000003d37bc	add	w10, w11, #0x1
00000000003d37c0	str	w11, [sp, #0x128]
00000000003d37c4	str	w23, [sp, #0x12c]
00000000003d37c8	str	w10, [sp, #0x130]
00000000003d37cc	str	w19, [sp, #0x134]
00000000003d37d0	cmp	x9, x8
00000000003d37d4	b.hs	0x3d37ec
00000000003d37d8	stp	w11, w23, [x9]
00000000003d37dc	stp	w10, w19, [x9, #0x8]
00000000003d37e0	add	x9, x9, #0x10
00000000003d37e4	stur	x9, [x29, #-0x88]
00000000003d37e8	b	0x3d37fc
00000000003d37ec	sub	x0, x29, #0x90
00000000003d37f0	add	x1, sp, #0x128
00000000003d37f4	bl	__ZNSt3__16vectorIN2cs12RectTemplateIiEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000003d37f8	ldp	x9, x8, [x29, #-0x88]
00000000003d37fc	add	w11, w25, w24
00000000003d3800	add	w10, w11, #0x1
00000000003d3804	str	w11, [sp, #0x128]
00000000003d3808	str	w23, [sp, #0x12c]
00000000003d380c	str	w10, [sp, #0x130]
00000000003d3810	str	w19, [sp, #0x134]
00000000003d3814	cmp	x9, x8
00000000003d3818	b.hs	0x3d3828
00000000003d381c	stp	w11, w23, [x9]
00000000003d3820	stp	w10, w19, [x9, #0x8]
00000000003d3824	b	0x3d3910
00000000003d3828	sub	x0, x29, #0x90
00000000003d382c	add	x1, sp, #0x128
00000000003d3830	bl	__ZNSt3__16vectorIN2cs12RectTemplateIiEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000003d3834	b	0x3d3928
00000000003d3838	sub	x0, x29, #0x90
00000000003d383c	add	x1, sp, #0x128
00000000003d3840	bl	__ZNSt3__16vectorIN2cs12RectTemplateIiEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000003d3844	ldp	x9, x8, [x29, #-0x88]
00000000003d3848	add	w10, w25, w22
00000000003d384c	ldr	w12, [x21]
00000000003d3850	add	w11, w10, #0x1
00000000003d3854	ldr	w13, [x21, #0x8]
00000000003d3858	str	w12, [sp, #0x128]
00000000003d385c	str	w10, [sp, #0x12c]
00000000003d3860	str	w13, [sp, #0x130]
00000000003d3864	str	w11, [sp, #0x134]
00000000003d3868	cmp	x9, x8
00000000003d386c	b.hs	0x3d3884
00000000003d3870	stp	w12, w10, [x9]
00000000003d3874	stp	w13, w11, [x9, #0x8]
00000000003d3878	add	x9, x9, #0x10
00000000003d387c	stur	x9, [x29, #-0x88]
00000000003d3880	b	0x3d3894
00000000003d3884	sub	x0, x29, #0x90
00000000003d3888	add	x1, sp, #0x128
00000000003d388c	bl	__ZNSt3__16vectorIN2cs12RectTemplateIiEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000003d3890	ldp	x9, x8, [x29, #-0x88]
00000000003d3894	ldr	w10, [x21, #0x4]
00000000003d3898	sub	w12, w24, w25
00000000003d389c	ldr	w11, [x21, #0xc]
00000000003d38a0	add	w13, w12, #0x1
00000000003d38a4	str	w12, [sp, #0x128]
00000000003d38a8	str	w10, [sp, #0x12c]
00000000003d38ac	str	w13, [sp, #0x130]
00000000003d38b0	str	w11, [sp, #0x134]
00000000003d38b4	cmp	x9, x8
00000000003d38b8	b.hs	0x3d38d0
00000000003d38bc	stp	w12, w10, [x9]
00000000003d38c0	stp	w13, w11, [x9, #0x8]
00000000003d38c4	add	x9, x9, #0x10
00000000003d38c8	stur	x9, [x29, #-0x88]
00000000003d38cc	b	0x3d38e0
00000000003d38d0	sub	x0, x29, #0x90
00000000003d38d4	add	x1, sp, #0x128
00000000003d38d8	bl	__ZNSt3__16vectorIN2cs12RectTemplateIiEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000003d38dc	ldp	x9, x8, [x29, #-0x88]
00000000003d38e0	ldr	w10, [x21, #0x4]
00000000003d38e4	add	w12, w25, w24
00000000003d38e8	ldr	w11, [x21, #0xc]
00000000003d38ec	add	w13, w12, #0x1
00000000003d38f0	str	w12, [sp, #0x128]
00000000003d38f4	str	w10, [sp, #0x12c]
00000000003d38f8	str	w13, [sp, #0x130]
00000000003d38fc	str	w11, [sp, #0x134]
00000000003d3900	cmp	x9, x8
00000000003d3904	b.hs	0x3d391c
00000000003d3908	stp	w12, w10, [x9]
00000000003d390c	stp	w13, w11, [x9, #0x8]
00000000003d3910	add	x8, x9, #0x10
00000000003d3914	stur	x8, [x29, #-0x88]
00000000003d3918	b	0x3d3928
00000000003d391c	sub	x0, x29, #0x90
00000000003d3920	add	x1, sp, #0x128
00000000003d3924	bl	__ZNSt3__16vectorIN2cs12RectTemplateIiEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000003d3928	scvtf	d0, w20
00000000003d392c	fmul	d0, d8, d0
00000000003d3930	fcvtzs	w25, d0
00000000003d3934	add	w20, w20, #0x1
00000000003d3938	ldr	w8, [sp, #0x1c]
00000000003d393c	cmp	w8, w25
00000000003d3940	b.gt	0x3d36dc
00000000003d3944	ldp	x25, x8, [x29, #-0x90]
00000000003d3948	cmp	x25, x8
00000000003d394c	ldr	x23, [sp]
00000000003d3950	b.eq	0x3d39e4
00000000003d3954	ldp	x20, x19, [sp, #0x8]
00000000003d3958	ldp	d0, d1, [x25]
00000000003d395c	ldp	d2, d3, [x21]
00000000003d3960	smax.2s	v0, v0, v2
00000000003d3964	smin.2s	v1, v1, v3
00000000003d3968	smax.2s	v2, v1, v0
00000000003d396c	stp	d0, d2, [x25]
00000000003d3970	cmgt.2s	v0, v1, v0
00000000003d3974	mov.s	w8, v0[1]
00000000003d3978	fmov	w9, s0
00000000003d397c	and	w8, w8, w9
; ... (truncated 143 instructions)
```

### `DocumentBase::DrawHeaderAndFooter(CwPortBase&, int, cs::RectTemplate<double>) const`

- **符号原名**：`__ZNK12DocumentBase19DrawHeaderAndFooterER10CwPortBaseiN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：391 行

```asm
00000000003d2b94	sub	sp, sp, #0x120
00000000003d2b98	stp	d9, d8, [sp, #0xd0]
00000000003d2b9c	stp	x28, x27, [sp, #0xe0]
00000000003d2ba0	stp	x22, x21, [sp, #0xf0]
00000000003d2ba4	stp	x20, x19, [sp, #0x100]
00000000003d2ba8	stp	x29, x30, [sp, #0x110]
00000000003d2bac	add	x29, sp, #0x110
00000000003d2bb0	mov	x22, x2
00000000003d2bb4	mov	x19, x1
00000000003d2bb8	mov	x20, x0
00000000003d2bbc	ldr	w8, [x0, #0x2f8]
00000000003d2bc0	ldr	x9, [x0, #0x188]
00000000003d2bc4	ldr	x8, [x9, x8, lsl #3]
00000000003d2bc8	ldr	x0, [x8, #0x2b0]
00000000003d2bcc	sub	x8, x29, #0x50
00000000003d2bd0	mov	x1, x3
00000000003d2bd4	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
00000000003d2bd8	adrp	x8, 760 ; 0x6ca000
00000000003d2bdc	add	x8, x8, #0xb18
00000000003d2be0	ldr	d0, [x8]
00000000003d2be4	fmov	d1, #10.00000000
00000000003d2be8	fmul	d0, d0, d1
00000000003d2bec	mov	x0, x20
00000000003d2bf0	bl	__ZNK12DocumentBase18PrintToCurDistanceEd
00000000003d2bf4	scvtf	d0, w0
00000000003d2bf8	cmp	w0, #0x0
00000000003d2bfc	fmov	d1, #1.00000000
00000000003d2c00	fcsel	d8, d1, d0, eq
00000000003d2c04	sub	x0, x29, #0x68
00000000003d2c08	mov	w1, #0x3
00000000003d2c0c	bl	__ZN7CDColorC1E11ColorMethod
00000000003d2c10	ldr	x8, [x19]
00000000003d2c14	ldr	x8, [x8, #0x30]
00000000003d2c18	sub	x1, x29, #0x68
00000000003d2c1c	mov	x0, x19
00000000003d2c20	blr	x8
00000000003d2c24	mov	x0, x20
00000000003d2c28	mov	w1, #0x81b
00000000003d2c2c	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
00000000003d2c30	bl	__ZNK9CDVariant5AsIntEv
00000000003d2c34	mov	x21, x0
00000000003d2c38	mov	x0, x20
00000000003d2c3c	mov	w1, #0x81f
00000000003d2c40	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
00000000003d2c44	bl	__ZNK9CDVariant5AsIntEv
00000000003d2c48	ldr	x8, [x19]
00000000003d2c4c	ldr	x8, [x8, #0x2c0]
00000000003d2c50	sxth	w1, w21
00000000003d2c54	and	w2, w0, #0xff
00000000003d2c58	mov	x0, x19
00000000003d2c5c	fmov	d0, d8
00000000003d2c60	blr	x8
00000000003d2c64	ldr	x8, [x19]
00000000003d2c68	ldr	x8, [x8, #0x2f0]
00000000003d2c6c	mov	x0, x19
00000000003d2c70	blr	x8
00000000003d2c74	fmov	d8, d0
00000000003d2c78	ldr	x8, [x19]
00000000003d2c7c	ldr	x8, [x8, #0x310]
00000000003d2c80	mov	x0, x19
00000000003d2c84	blr	x8
00000000003d2c88	fadd	d0, d8, d0
00000000003d2c8c	fcvtzs	w21, d0
00000000003d2c90	stp	xzr, xzr, [x29, #-0x68]
00000000003d2c94	stur	xzr, [x29, #-0x58]
00000000003d2c98	stp	xzr, xzr, [x29, #-0x80]
00000000003d2c9c	stur	xzr, [x29, #-0x70]
00000000003d2ca0	stp	xzr, xzr, [sp, #0x78]
00000000003d2ca4	str	xzr, [sp, #0x88]
00000000003d2ca8	stp	xzr, xzr, [sp, #0x60]
00000000003d2cac	str	xzr, [sp, #0x70]
00000000003d2cb0	stp	xzr, xzr, [sp, #0x48]
00000000003d2cb4	str	xzr, [sp, #0x58]
00000000003d2cb8	stp	xzr, xzr, [sp, #0x30]
00000000003d2cbc	str	xzr, [sp, #0x40]
00000000003d2cc0	ldrsb	w8, [x20, #0x167]
00000000003d2cc4	tbnz	w8, #0x1f, 0x3d2cd0
00000000003d2cc8	cbnz	w8, 0x3d2cd8
00000000003d2ccc	b	0x3d2d48
00000000003d2cd0	ldr	x8, [x20, #0x158]
00000000003d2cd4	cbz	x8, 0x3d2d48
00000000003d2cd8	add	x8, sp, #0x18
00000000003d2cdc	mov	x0, x22
00000000003d2ce0	mov	x1, #0x0
00000000003d2ce4	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
00000000003d2ce8	add	x1, x20, #0x150
00000000003d2cec	add	x2, sp, #0x18
00000000003d2cf0	sub	x3, x29, #0x68
00000000003d2cf4	sub	x4, x29, #0x80
00000000003d2cf8	add	x5, sp, #0x78
00000000003d2cfc	mov	x0, x20
00000000003d2d00	bl	__ZNK12DocumentBase24GetHeaderOrFooterStringsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_PS6_S9_S9_
00000000003d2d04	ldrsb	w8, [sp, #0x2f]
00000000003d2d08	tbz	w8, #0x1f, 0x3d2d14
00000000003d2d0c	ldr	x0, [sp, #0x18]
00000000003d2d10	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d2d14	ldr	d0, [x20, #0x148]
00000000003d2d18	mov	x0, x20
00000000003d2d1c	bl	__ZNK12DocumentBase18PrintToCurDistanceEd
00000000003d2d20	mov	x8, x0
00000000003d2d24	mov	x0, x21
00000000003d2d28	cmp	w8, w21
00000000003d2d2c	b.le	0x3d2d3c
00000000003d2d30	ldr	d0, [x20, #0x148]
00000000003d2d34	mov	x0, x20
00000000003d2d38	bl	__ZNK12DocumentBase18PrintToCurDistanceEd
00000000003d2d3c	ldur	w8, [x29, #-0x50]
00000000003d2d40	add	w8, w8, w0
00000000003d2d44	stur	w8, [x29, #-0x50]
00000000003d2d48	ldrsb	w8, [x20, #0x187]
00000000003d2d4c	tbnz	w8, #0x1f, 0x3d2db8
00000000003d2d50	cbz	w8, 0x3d2dc0
00000000003d2d54	add	x8, sp, #0x18
00000000003d2d58	mov	x0, x22
00000000003d2d5c	mov	x1, #0x0
00000000003d2d60	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
00000000003d2d64	add	x1, x20, #0x170
00000000003d2d68	add	x2, sp, #0x18
00000000003d2d6c	add	x3, sp, #0x60
00000000003d2d70	add	x4, sp, #0x48
00000000003d2d74	add	x5, sp, #0x30
00000000003d2d78	mov	x0, x20
00000000003d2d7c	bl	__ZNK12DocumentBase24GetHeaderOrFooterStringsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_PS6_S9_S9_
00000000003d2d80	ldrsb	w8, [sp, #0x2f]
00000000003d2d84	tbz	w8, #0x1f, 0x3d2d90
00000000003d2d88	ldr	x0, [sp, #0x18]
00000000003d2d8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d2d90	ldr	d0, [x20, #0x168]
00000000003d2d94	mov	x0, x20
00000000003d2d98	bl	__ZNK12DocumentBase18PrintToCurDistanceEd
00000000003d2d9c	cmp	w0, w21
00000000003d2da0	b.le	0x3d2e2c
00000000003d2da4	ldr	d0, [x20, #0x168]
00000000003d2da8	mov	x0, x20
00000000003d2dac	bl	__ZNK12DocumentBase18PrintToCurDistanceEd
00000000003d2db0	mov	x21, x0
00000000003d2db4	b	0x3d2e2c
00000000003d2db8	ldr	x8, [x20, #0x178]
00000000003d2dbc	cbnz	x8, 0x3d2d54
00000000003d2dc0	adrp	x0, 581 ; 0x617000
00000000003d2dc4	add	x0, x0, #0xa24 ; literal pool for: "drawFooter"
00000000003d2dc8	bl	__Z11GetPrefBoolPKc
00000000003d2dcc	cbz	w0, 0x3d2e38
00000000003d2dd0	adrp	x1, 608 ; 0x632000
00000000003d2dd4	add	x1, x1, #0x6e4 ; literal pool for: "&f &d &t"
00000000003d2dd8	add	x0, sp, #0x18
00000000003d2ddc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d2de0	adrp	x1, 580 ; 0x616000
00000000003d2de4	add	x1, x1, #0xeb7 ; literal pool for: "0"
00000000003d2de8	mov	x0, sp
00000000003d2dec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d2df0	add	x1, sp, #0x18
00000000003d2df4	mov	x2, sp
00000000003d2df8	add	x3, sp, #0x60
00000000003d2dfc	add	x4, sp, #0x48
00000000003d2e00	add	x5, sp, #0x30
00000000003d2e04	mov	x0, x20
00000000003d2e08	bl	__ZNK12DocumentBase24GetHeaderOrFooterStringsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_PS6_S9_S9_
00000000003d2e0c	ldrsb	w8, [sp, #0x17]
00000000003d2e10	tbz	w8, #0x1f, 0x3d2e1c
00000000003d2e14	ldr	x0, [sp]
00000000003d2e18	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d2e1c	ldrsb	w8, [sp, #0x2f]
00000000003d2e20	tbz	w8, #0x1f, 0x3d2e2c
00000000003d2e24	ldr	x0, [sp, #0x18]
00000000003d2e28	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d2e2c	ldur	w8, [x29, #-0x48]
00000000003d2e30	sub	w8, w8, w21
00000000003d2e34	stur	w8, [x29, #-0x48]
00000000003d2e38	ldurb	w8, [x29, #-0x51]
00000000003d2e3c	sxtb	w9, w8
00000000003d2e40	ldur	x10, [x29, #-0x60]
00000000003d2e44	cmp	w9, #0x0
00000000003d2e48	csel	x8, x10, x8, lt
00000000003d2e4c	cbz	x8, 0x3d2e7c
00000000003d2e50	ldur	d0, [x29, #-0x50]
00000000003d2e54	rev64.2s	v0, v0
00000000003d2e58	str	d0, [sp, #0x18]
00000000003d2e5c	str	wzr, [sp, #0x20]
00000000003d2e60	ldr	x8, [x19]
00000000003d2e64	ldr	x8, [x8, #0x1a0]
00000000003d2e68	sub	x1, x29, #0x68
00000000003d2e6c	add	x2, sp, #0x18
00000000003d2e70	movi	d0, #0000000000000000
00000000003d2e74	mov	x0, x19
00000000003d2e78	blr	x8
00000000003d2e7c	ldurb	w8, [x29, #-0x69]
00000000003d2e80	sxtb	w9, w8
00000000003d2e84	ldur	x10, [x29, #-0x78]
00000000003d2e88	cmp	w9, #0x0
00000000003d2e8c	csel	x8, x10, x8, lt
00000000003d2e90	cbz	x8, 0x3d2ef0
00000000003d2e94	ldur	w20, [x29, #-0x4c]
00000000003d2e98	ldur	w21, [x29, #-0x44]
00000000003d2e9c	ldr	x8, [x19]
00000000003d2ea0	ldr	x8, [x8, #0x328]
00000000003d2ea4	sub	x1, x29, #0x80
00000000003d2ea8	mov	x0, x19
00000000003d2eac	blr	x8
00000000003d2eb0	add	w8, w21, w20
00000000003d2eb4	scvtf	d1, w8
00000000003d2eb8	fsub	d0, d1, d0
00000000003d2ebc	fmov	d1, #0.50000000
00000000003d2ec0	fmul	d0, d0, d1
00000000003d2ec4	fcvtzs	w8, d0
00000000003d2ec8	ldur	w9, [x29, #-0x50]
00000000003d2ecc	stp	w8, w9, [sp, #0x18]
00000000003d2ed0	str	wzr, [sp, #0x20]
00000000003d2ed4	ldr	x8, [x19]
00000000003d2ed8	ldr	x8, [x8, #0x1a0]
00000000003d2edc	sub	x1, x29, #0x80
00000000003d2ee0	add	x2, sp, #0x18
00000000003d2ee4	movi	d0, #0000000000000000
00000000003d2ee8	mov	x0, x19
00000000003d2eec	blr	x8
00000000003d2ef0	ldrb	w8, [sp, #0x8f]
00000000003d2ef4	sxtb	w9, w8
00000000003d2ef8	ldr	x10, [sp, #0x80]
00000000003d2efc	cmp	w9, #0x0
00000000003d2f00	csel	x8, x10, x8, lt
00000000003d2f04	cbz	x8, 0x3d2f54
00000000003d2f08	ldur	w20, [x29, #-0x44]
00000000003d2f0c	ldr	x8, [x19]
00000000003d2f10	ldr	x8, [x8, #0x328]
00000000003d2f14	add	x1, sp, #0x78
00000000003d2f18	mov	x0, x19
00000000003d2f1c	blr	x8
00000000003d2f20	scvtf	d1, w20
00000000003d2f24	fsub	d0, d1, d0
00000000003d2f28	fcvtzs	w8, d0
00000000003d2f2c	ldur	w9, [x29, #-0x50]
00000000003d2f30	stp	w8, w9, [sp, #0x18]
00000000003d2f34	str	wzr, [sp, #0x20]
00000000003d2f38	ldr	x8, [x19]
00000000003d2f3c	ldr	x8, [x8, #0x1a0]
00000000003d2f40	add	x1, sp, #0x78
00000000003d2f44	add	x2, sp, #0x18
00000000003d2f48	movi	d0, #0000000000000000
00000000003d2f4c	mov	x0, x19
00000000003d2f50	blr	x8
00000000003d2f54	ldrb	w8, [sp, #0x77]
00000000003d2f58	sxtb	w9, w8
00000000003d2f5c	ldr	x10, [sp, #0x68]
00000000003d2f60	cmp	w9, #0x0
00000000003d2f64	csel	x8, x10, x8, lt
00000000003d2f68	cbz	x8, 0x3d2f94
00000000003d2f6c	ldur	d0, [x29, #-0x4c]
00000000003d2f70	str	d0, [sp, #0x18]
00000000003d2f74	str	wzr, [sp, #0x20]
00000000003d2f78	ldr	x8, [x19]
; ... (truncated 141 instructions)
```

### `DocumentBase::GetHeaderOrFooterStrings(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*) const`

- **符号原名**：`__ZNK12DocumentBase24GetHeaderOrFooterStringsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_PS6_S9_S9_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：367 行

```asm
00000000003d24c4	sub	sp, sp, #0xc0
00000000003d24c8	stp	x28, x27, [sp, #0x60]
00000000003d24cc	stp	x26, x25, [sp, #0x70]
00000000003d24d0	stp	x24, x23, [sp, #0x80]
00000000003d24d4	stp	x22, x21, [sp, #0x90]
00000000003d24d8	stp	x20, x19, [sp, #0xa0]
00000000003d24dc	stp	x29, x30, [sp, #0xb0]
00000000003d24e0	add	x29, sp, #0xb0
00000000003d24e4	stp	x4, x5, [sp]
00000000003d24e8	mov	x19, x3
00000000003d24ec	mov	x22, x2
00000000003d24f0	mov	x23, x0
00000000003d24f4	ldrsb	w8, [x1, #0x17]
00000000003d24f8	tbnz	w8, #0x1f, 0x3d2510
00000000003d24fc	ldr	q0, [x1]
00000000003d2500	str	q0, [sp, #0x40]
00000000003d2504	ldr	x8, [x1, #0x10]
00000000003d2508	str	x8, [sp, #0x50]
00000000003d250c	b	0x3d2520
00000000003d2510	ldp	x8, x2, [x1]
00000000003d2514	add	x0, sp, #0x40
00000000003d2518	mov	x1, x8
00000000003d251c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003d2520	adrp	x1, 608 ; 0x632000
00000000003d2524	add	x1, x1, #0x6d1 ; literal pool for: "&d"
00000000003d2528	add	x0, sp, #0x28
00000000003d252c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d2530	add	x24, x23, #0x68
00000000003d2534	add	x8, sp, #0x10
00000000003d2538	mov	x0, x24
00000000003d253c	mov	w1, #0x0
00000000003d2540	bl	0x575218 ; symbol stub for: __ZNK7TimeRec13GetDateStringENS_14DateStringTypeE
00000000003d2544	add	x0, sp, #0x40
00000000003d2548	add	x1, sp, #0x28
00000000003d254c	add	x2, sp, #0x10
00000000003d2550	bl	__ZN12_GLOBAL__N_119SubstituteOneCookieEPNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKS6_S9_
00000000003d2554	ldrsb	w8, [sp, #0x27]
00000000003d2558	tbz	w8, #0x1f, 0x3d2564
00000000003d255c	ldr	x0, [sp, #0x10]
00000000003d2560	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d2564	ldrsb	w8, [sp, #0x3f]
00000000003d2568	tbz	w8, #0x1f, 0x3d2574
00000000003d256c	ldr	x0, [sp, #0x28]
00000000003d2570	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d2574	adrp	x1, 608 ; 0x632000
00000000003d2578	add	x1, x1, #0x6d4 ; literal pool for: "&t"
00000000003d257c	add	x0, sp, #0x28
00000000003d2580	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d2584	add	x8, sp, #0x10
00000000003d2588	mov	x0, x24
00000000003d258c	mov	w1, #0x0
00000000003d2590	bl	0x575224 ; symbol stub for: __ZNK7TimeRec13GetTimeStringEb
00000000003d2594	add	x0, sp, #0x40
00000000003d2598	add	x1, sp, #0x28
00000000003d259c	add	x2, sp, #0x10
00000000003d25a0	bl	__ZN12_GLOBAL__N_119SubstituteOneCookieEPNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKS6_S9_
00000000003d25a4	ldrsb	w8, [sp, #0x27]
00000000003d25a8	tbz	w8, #0x1f, 0x3d25b4
00000000003d25ac	ldr	x0, [sp, #0x10]
00000000003d25b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d25b4	ldrsb	w8, [sp, #0x3f]
00000000003d25b8	tbz	w8, #0x1f, 0x3d25c4
00000000003d25bc	ldr	x0, [sp, #0x28]
00000000003d25c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d25c4	adrp	x1, 608 ; 0x632000
00000000003d25c8	add	x1, x1, #0x6d7 ; literal pool for: "&f"
00000000003d25cc	add	x0, sp, #0x28
00000000003d25d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d25d4	add	x2, x23, #0x290
00000000003d25d8	add	x0, sp, #0x40
00000000003d25dc	add	x1, sp, #0x28
00000000003d25e0	bl	__ZN12_GLOBAL__N_119SubstituteOneCookieEPNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKS6_S9_
00000000003d25e4	ldrsb	w8, [sp, #0x3f]
00000000003d25e8	tbz	w8, #0x1f, 0x3d25f4
00000000003d25ec	ldr	x0, [sp, #0x28]
00000000003d25f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d25f4	adrp	x1, 608 ; 0x632000
00000000003d25f8	add	x1, x1, #0x6da ; literal pool for: "&p"
00000000003d25fc	add	x0, sp, #0x28
00000000003d2600	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d2604	add	x0, sp, #0x40
00000000003d2608	add	x1, sp, #0x28
00000000003d260c	mov	x2, x22
00000000003d2610	bl	__ZN12_GLOBAL__N_119SubstituteOneCookieEPNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKS6_S9_
00000000003d2614	ldrsb	w8, [sp, #0x3f]
00000000003d2618	tbz	w8, #0x1f, 0x3d2624
00000000003d261c	ldr	x0, [sp, #0x28]
00000000003d2620	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d2624	add	x0, sp, #0x40
00000000003d2628	mov	w1, #0x26
00000000003d262c	mov	x2, #0x0
00000000003d2630	bl	0x5752d8 ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
00000000003d2634	ldrb	w8, [sp, #0x57]
00000000003d2638	sxtb	w9, w8
00000000003d263c	ldr	x10, [sp, #0x48]
00000000003d2640	cmp	w9, #0x0
00000000003d2644	csel	x8, x10, x8, lt
00000000003d2648	cmp	x8, #0x2
00000000003d264c	b.lo	0x3d29ac
00000000003d2650	mov	x23, x0
00000000003d2654	cmn	x0, #0x1
00000000003d2658	b.eq	0x3d29ac
00000000003d265c	add	x8, sp, #0x40
00000000003d2660	orr	x26, x8, #0x1
00000000003d2664	mov	w21, #0x6c
00000000003d2668	add	x27, sp, #0x28
00000000003d266c	add	x28, sp, #0x40
00000000003d2670	mov	w20, #0x1
00000000003d2674	adrp	x22, 608 ; 0x632000
00000000003d2678	add	x22, x22, #0x6dd ; literal pool for: "LlCcRr"
00000000003d267c	ldrsb	w8, [sp, #0x57]
00000000003d2680	tbnz	w8, #0x1f, 0x3d269c
00000000003d2684	and	w8, w8, #0xff
00000000003d2688	cmp	w8, #0x0
00000000003d268c	ccmn	x23, #0x1, #0x4, ne
00000000003d2690	b.eq	0x3d2714
00000000003d2694	add	x8, sp, #0x40
00000000003d2698	b	0x3d26b0
00000000003d269c	ldr	x8, [sp, #0x48]
00000000003d26a0	cmp	x8, #0x0
00000000003d26a4	ccmn	x23, #0x1, #0x4, ne
00000000003d26a8	b.eq	0x3d2754
00000000003d26ac	ldr	x8, [sp, #0x40]
00000000003d26b0	ldrb	w8, [x8, x23]
00000000003d26b4	cmp	w8, #0x26
00000000003d26b8	b.ne	0x3d2734
00000000003d26bc	add	x0, sp, #0x28
00000000003d26c0	mov	x1, x22
00000000003d26c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d26c8	add	x24, x23, #0x1
00000000003d26cc	ldrsb	w8, [sp, #0x57]
00000000003d26d0	ldr	x9, [sp, #0x40]
00000000003d26d4	cmp	w8, #0x0
00000000003d26d8	csel	x8, x9, x28, lt
00000000003d26dc	ldrsb	w1, [x8, x24]
00000000003d26e0	add	x0, sp, #0x28
00000000003d26e4	mov	x2, #0x0
00000000003d26e8	bl	0x5752d8 ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
00000000003d26ec	mov	x25, x0
00000000003d26f0	ldrsb	w8, [sp, #0x3f]
00000000003d26f4	tbz	w8, #0x1f, 0x3d2700
00000000003d26f8	ldr	x0, [sp, #0x28]
00000000003d26fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d2700	cmn	x25, #0x1
00000000003d2704	b.eq	0x3d2738
00000000003d2708	ldrsb	w8, [sp, #0x57]
00000000003d270c	tbnz	w8, #0x1f, 0x3d2750
00000000003d2710	and	w8, w8, #0xff
00000000003d2714	cmp	x23, w8, uxtw
00000000003d2718	csinv	x23, x23, xzr, lo
00000000003d271c	cbz	w8, 0x3d27a8
00000000003d2720	ldrb	w9, [sp, #0x40]
00000000003d2724	mov	x8, x26
00000000003d2728	cmp	w9, #0x26
00000000003d272c	b.eq	0x3d2774
00000000003d2730	b	0x3d27a8
00000000003d2734	add	x24, x23, #0x1
00000000003d2738	add	x0, sp, #0x40
00000000003d273c	mov	w1, #0x26
00000000003d2740	mov	x2, x24
00000000003d2744	bl	0x5752d8 ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
00000000003d2748	mov	x23, x0
00000000003d274c	b	0x3d267c
00000000003d2750	ldr	x8, [sp, #0x48]
00000000003d2754	cmp	x23, x8
00000000003d2758	csinv	x23, x23, xzr, lo
00000000003d275c	cbz	x8, 0x3d27a8
00000000003d2760	ldr	x8, [sp, #0x40]
00000000003d2764	ldrb	w9, [x8]
00000000003d2768	cmp	w9, #0x26
00000000003d276c	b.ne	0x3d27a8
00000000003d2770	add	x8, x8, #0x1
00000000003d2774	ldrsb	w8, [x8]
00000000003d2778	sub	w8, w8, #0x43
00000000003d277c	cmp	w8, #0x2f
00000000003d2780	b.hi	0x3d27a8
00000000003d2784	lsl	x9, x20, x8
00000000003d2788	tst	x9, #0x100000001
00000000003d278c	b.ne	0x3d28ec
00000000003d2790	lsl	x9, x20, x8
00000000003d2794	tst	x9, #0x20000000200
00000000003d2798	b.ne	0x3d292c
00000000003d279c	lsl	x8, x20, x8
00000000003d27a0	tst	x8, #0x800000008000
00000000003d27a4	b.ne	0x3d296c
00000000003d27a8	and	w8, w21, #0xff
00000000003d27ac	cmp	w8, #0x63
00000000003d27b0	b.eq	0x3d2800
00000000003d27b4	cmp	w8, #0x72
00000000003d27b8	b.eq	0x3d283c
00000000003d27bc	cmp	w8, #0x6c
00000000003d27c0	b.ne	0x3d2884
00000000003d27c4	add	x0, sp, #0x28
00000000003d27c8	add	x1, sp, #0x40
00000000003d27cc	add	x4, sp, #0x10
00000000003d27d0	mov	x2, #0x0
00000000003d27d4	mov	x3, x23
00000000003d27d8	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000003d27dc	ldrb	w8, [sp, #0x3f]
00000000003d27e0	sxtb	w9, w8
00000000003d27e4	ldp	x10, x11, [sp, #0x28]
00000000003d27e8	cmp	w9, #0x0
00000000003d27ec	csel	x1, x10, x27, lt
00000000003d27f0	csel	x2, x11, x8, lt
00000000003d27f4	mov	x0, x19
00000000003d27f8	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003d27fc	b	0x3d2874
00000000003d2800	add	x0, sp, #0x28
00000000003d2804	add	x1, sp, #0x40
00000000003d2808	add	x4, sp, #0x10
00000000003d280c	mov	x2, #0x0
00000000003d2810	mov	x3, x23
00000000003d2814	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000003d2818	ldrb	w8, [sp, #0x3f]
00000000003d281c	sxtb	w9, w8
00000000003d2820	ldp	x10, x11, [sp, #0x28]
00000000003d2824	cmp	w9, #0x0
00000000003d2828	csel	x1, x10, x27, lt
00000000003d282c	csel	x2, x11, x8, lt
00000000003d2830	ldr	x0, [sp]
00000000003d2834	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003d2838	b	0x3d2874
00000000003d283c	add	x0, sp, #0x28
00000000003d2840	add	x1, sp, #0x40
00000000003d2844	add	x4, sp, #0x10
00000000003d2848	mov	x2, #0x0
00000000003d284c	mov	x3, x23
00000000003d2850	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000003d2854	ldrb	w8, [sp, #0x3f]
00000000003d2858	sxtb	w9, w8
00000000003d285c	ldp	x10, x11, [sp, #0x28]
00000000003d2860	cmp	w9, #0x0
00000000003d2864	csel	x1, x10, x27, lt
00000000003d2868	csel	x2, x11, x8, lt
00000000003d286c	ldr	x0, [sp, #0x8]
00000000003d2870	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003d2874	ldrsb	w8, [sp, #0x3f]
00000000003d2878	tbz	w8, #0x1f, 0x3d2884
00000000003d287c	ldr	x0, [sp, #0x28]
00000000003d2880	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d2884	ldrb	w8, [sp, #0x57]
00000000003d2888	sxtb	w9, w8
00000000003d288c	ldr	x10, [sp, #0x48]
00000000003d2890	cmp	w9, #0x0
00000000003d2894	csel	x8, x10, x8, lt
00000000003d2898	cbz	x8, 0x3d28e0
00000000003d289c	cmn	x23, #0x1
00000000003d28a0	b.eq	0x3d28e0
00000000003d28a4	add	x0, sp, #0x28
00000000003d28a8	add	x1, sp, #0x40
; ... (truncated 117 instructions)
```

### `DocumentBase::DrawObjectAssignmentFlag(ObjectHighlighterBase const&, CDObject const*, bool)`

- **符号原名**：`__ZN12DocumentBase24DrawObjectAssignmentFlagERK21ObjectHighlighterBasePK8CDObjectb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：299 行

```asm
00000000003d1fc8	sub	sp, sp, #0x110
00000000003d1fcc	stp	x28, x27, [sp, #0xb0]
00000000003d1fd0	stp	x26, x25, [sp, #0xc0]
00000000003d1fd4	stp	x24, x23, [sp, #0xd0]
00000000003d1fd8	stp	x22, x21, [sp, #0xe0]
00000000003d1fdc	stp	x20, x19, [sp, #0xf0]
00000000003d1fe0	stp	x29, x30, [sp, #0x100]
00000000003d1fe4	add	x29, sp, #0x100
00000000003d1fe8	mov	x19, x3
00000000003d1fec	mov	x21, x2
00000000003d1ff0	mov	x20, x1
00000000003d1ff4	mov	w0, #0xb
00000000003d1ff8	bl	__Z18IsFeatureAvailable7Feature
00000000003d1ffc	cbz	x21, 0x3d23e0
00000000003d2000	cbz	w0, 0x3d23e0
00000000003d2004	add	x22, x21, #0xb0
00000000003d2008	sub	x24, x29, #0x70
00000000003d200c	sub	x0, x29, #0x70
00000000003d2010	mov	x1, x22
00000000003d2014	bl	__ZNSt3__13setIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000003d2018	ldur	x8, [x29, #-0x60]
00000000003d201c	cbz	x8, 0x3d2248
00000000003d2020	str	x22, [sp, #0x10]
00000000003d2024	add	x8, sp, #0x78
00000000003d2028	stp	xzr, xzr, [sp, #0x80]
00000000003d202c	add	x28, x8, #0x8
00000000003d2030	str	x28, [sp, #0x78]
00000000003d2034	adrp	x1, 705 ; 0x693000
00000000003d2038	add	x1, x1, #0x818
00000000003d203c	adrp	x2, 696 ; 0x68a000
00000000003d2040	add	x2, x2, #0xbe8
00000000003d2044	mov	x0, x21
00000000003d2048	mov	x3, #0x0
00000000003d204c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003d2050	mov	x23, x0
00000000003d2054	ldur	x27, [x29, #-0x70]
00000000003d2058	add	x24, x24, #0x8
00000000003d205c	cmp	x27, x24
00000000003d2060	b.eq	0x3d21e4
00000000003d2064	mov	x25, #0x432f
00000000003d2068	movk	x25, #0x2f53, lsl #16
00000000003d206c	movk	x25, #0x4443, lsl #32
00000000003d2070	movk	x25, #0x612f, lsl #48
00000000003d2074	mov	x26, #0x2f44
00000000003d2078	movk	x26, #0x7361, lsl #16
00000000003d207c	movk	x26, #0x6973, lsl #32
00000000003d2080	movk	x26, #0x6e67, lsl #48
00000000003d2084	ldr	x1, [x27, #0x20]
00000000003d2088	add	x8, x1, #0x248
00000000003d208c	ldrsb	w9, [x1, #0x25f]
00000000003d2090	tbnz	w9, #0x1f, 0x3d20a0
00000000003d2094	cmp	w9, #0xd
00000000003d2098	b.eq	0x3d20b0
00000000003d209c	b	0x3d211c
00000000003d20a0	ldr	x9, [x1, #0x250]
00000000003d20a4	cmp	x9, #0xd
00000000003d20a8	b.ne	0x3d211c
00000000003d20ac	ldr	x8, [x8]
00000000003d20b0	ldr	x9, [x8]
00000000003d20b4	eor	x9, x9, x25
00000000003d20b8	ldur	x8, [x8, #0x5]
00000000003d20bc	eor	x8, x8, x26
00000000003d20c0	orr	x8, x9, x8
00000000003d20c4	cbnz	x8, 0x3d211c
00000000003d20c8	cbz	x23, 0x3d20f8
00000000003d20cc	mov	x0, x23
00000000003d20d0	bl	__ZNK10CDSpectrum13IsMatchingTagEPK11CDObjectTag
00000000003d20d4	cbz	w0, 0x3d211c
00000000003d20d8	ldr	x0, [x21, #0x70]
00000000003d20dc	ldr	x1, [x27, #0x20]
00000000003d20e0	add	x8, sp, #0x40
00000000003d20e4	bl	__ZNK4Page17GetMatchingTagSetEPK11CDObjectTag
00000000003d20e8	add	x0, sp, #0x78
00000000003d20ec	add	x1, sp, #0x40
00000000003d20f0	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
00000000003d20f4	b	0x3d2110
00000000003d20f8	ldr	x0, [x21, #0x70]
00000000003d20fc	add	x8, sp, #0x40
00000000003d2100	bl	__ZNK4Page17GetMatchingTagSetEPK11CDObjectTag
00000000003d2104	add	x0, sp, #0x78
00000000003d2108	add	x1, sp, #0x40
00000000003d210c	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
00000000003d2110	ldr	x1, [sp, #0x48]
00000000003d2114	add	x0, sp, #0x40
00000000003d2118	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003d211c	ldr	x9, [x27, #0x8]
00000000003d2120	cbz	x9, 0x3d2134
00000000003d2124	mov	x8, x9
00000000003d2128	ldr	x9, [x9]
00000000003d212c	cbnz	x9, 0x3d2124
00000000003d2130	b	0x3d2148
00000000003d2134	ldr	x8, [x27, #0x10]
00000000003d2138	ldr	x9, [x8]
00000000003d213c	cmp	x9, x27
00000000003d2140	mov	x27, x8
00000000003d2144	b.ne	0x3d2134
00000000003d2148	mov	x27, x8
00000000003d214c	cmp	x8, x24
00000000003d2150	b.ne	0x3d2084
00000000003d2154	ldr	x22, [sp, #0x78]
00000000003d2158	cmp	x22, x28
00000000003d215c	b.eq	0x3d21e4
00000000003d2160	adrp	x24, 705 ; 0x693000
00000000003d2164	add	x24, x24, #0x818
00000000003d2168	adrp	x25, 696 ; 0x68a000
00000000003d216c	add	x25, x25, #0xbe8
00000000003d2170	adrp	x26, 707 ; 0x695000
00000000003d2174	add	x26, x26, #0xa68
00000000003d2178	ldr	x27, [x22, #0x20]
00000000003d217c	cbz	x27, 0x3d21ac
00000000003d2180	mov	x0, x27
00000000003d2184	mov	x1, x24
00000000003d2188	mov	x2, x25
00000000003d218c	mov	x3, #0x0
00000000003d2190	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003d2194	cbnz	x0, 0x3d21ac
00000000003d2198	mov	x0, x27
00000000003d219c	mov	x1, x24
00000000003d21a0	mov	x2, x26
00000000003d21a4	mov	x3, #0x0
00000000003d21a8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003d21ac	ldr	x9, [x22, #0x8]
00000000003d21b0	cbz	x9, 0x3d21c4
00000000003d21b4	mov	x8, x9
00000000003d21b8	ldr	x9, [x9]
00000000003d21bc	cbnz	x9, 0x3d21b4
00000000003d21c0	b	0x3d21d8
00000000003d21c4	ldr	x8, [x22, #0x10]
00000000003d21c8	ldr	x9, [x8]
00000000003d21cc	cmp	x9, x22
00000000003d21d0	mov	x22, x8
00000000003d21d4	b.ne	0x3d21c4
00000000003d21d8	mov	x22, x8
00000000003d21dc	cmp	x8, x28
00000000003d21e0	b.ne	0x3d2178
00000000003d21e4	ldr	x8, [sp, #0x88]
00000000003d21e8	cbz	x8, 0x3d23c8
00000000003d21ec	add	x8, sp, #0x60
00000000003d21f0	stp	xzr, xzr, [sp, #0x68]
00000000003d21f4	add	x22, x8, #0x8
00000000003d21f8	str	x22, [sp, #0x60]
00000000003d21fc	cbz	x23, 0x3d2288
00000000003d2200	add	x24, sp, #0x40
00000000003d2204	add	x8, sp, #0x40
00000000003d2208	mov	x0, x23
00000000003d220c	bl	__ZNK10CDSpectrum24GetSelectedSubobjectTagsEv
00000000003d2210	ldr	x1, [sp, #0x68]
00000000003d2214	add	x0, sp, #0x60
00000000003d2218	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003d221c	ldp	x8, x1, [sp, #0x40]
00000000003d2220	stp	x8, x1, [sp, #0x60]
00000000003d2224	ldr	x8, [sp, #0x50]
00000000003d2228	str	x8, [sp, #0x70]
00000000003d222c	cbz	x8, 0x3d22a8
00000000003d2230	add	x8, x24, #0x8
00000000003d2234	str	x22, [x1, #0x10]
00000000003d2238	str	x8, [sp, #0x40]
00000000003d223c	stp	xzr, xzr, [x8]
00000000003d2240	mov	x1, #0x0
00000000003d2244	b	0x3d22ac
00000000003d2248	adrp	x1, 705 ; 0x693000
00000000003d224c	add	x1, x1, #0x818
00000000003d2250	adrp	x2, 709 ; 0x697000
00000000003d2254	add	x2, x2, #0x598
00000000003d2258	mov	x0, x21
00000000003d225c	mov	x3, #0x0
00000000003d2260	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003d2264	cbz	x0, 0x3d23d4
00000000003d2268	str	x0, [sp, #0x40]
00000000003d226c	sub	x0, x29, #0x70
00000000003d2270	add	x1, sp, #0x40
00000000003d2274	add	x2, sp, #0x40
00000000003d2278	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000003d227c	ldur	x8, [x29, #-0x60]
00000000003d2280	cbnz	x8, 0x3d2020
00000000003d2284	b	0x3d23d4
00000000003d2288	ldr	x9, [sp, #0x10]
00000000003d228c	cmp	x8, x9
00000000003d2290	b.eq	0x3d22b4
00000000003d2294	ldr	x1, [x21, #0xb0]
00000000003d2298	add	x2, x21, #0xb8
00000000003d229c	add	x0, sp, #0x60
00000000003d22a0	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000003d22a4	b	0x3d22b4
00000000003d22a8	str	x22, [sp, #0x60]
00000000003d22ac	add	x0, sp, #0x40
00000000003d22b0	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003d22b4	ldr	x8, [sp, #0x70]
00000000003d22b8	cbnz	x8, 0x3d22f0
00000000003d22bc	adrp	x1, 705 ; 0x693000
00000000003d22c0	add	x1, x1, #0x818
00000000003d22c4	adrp	x2, 709 ; 0x697000
00000000003d22c8	add	x2, x2, #0x598
00000000003d22cc	mov	x0, x21
00000000003d22d0	mov	x3, #0x0
00000000003d22d4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003d22d8	cbz	x0, 0x3d22f0
00000000003d22dc	str	x0, [sp, #0x40]
00000000003d22e0	add	x0, sp, #0x60
00000000003d22e4	add	x1, sp, #0x40
00000000003d22e8	add	x2, sp, #0x40
00000000003d22ec	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000003d22f0	ldr	x21, [sp, #0x78]
00000000003d22f4	cmp	x21, x28
00000000003d22f8	b.eq	0x3d23bc
00000000003d22fc	mov	x8, #-0x3f77000000000000
00000000003d2300	dup.2d	v1, x8
00000000003d2304	mov	x8, #0x4089000000000000
00000000003d2308	dup.2d	v0, x8
00000000003d230c	stp	q0, q1, [sp]
00000000003d2310	cbz	w19, 0x3d236c
00000000003d2314	ldr	x0, [x21, #0x20]
00000000003d2318	ldr	x8, [x0]
00000000003d231c	ldr	x9, [x8, #0x1d0]
00000000003d2320	add	x8, sp, #0x20
00000000003d2324	blr	x9
00000000003d2328	ldp	q0, q1, [sp, #0x20]
00000000003d232c	ldr	q2, [sp, #0x10]
00000000003d2330	fadd.2d	v0, v0, v2
00000000003d2334	ldr	q2, [sp]
00000000003d2338	fadd.2d	v1, v1, v2
00000000003d233c	stp	q0, q1, [sp, #0x40]
00000000003d2340	ldr	x0, [x21, #0x20]
00000000003d2344	bl	__ZNK8CDObject8GetScaleEv
00000000003d2348	add	x8, sp, #0x20
00000000003d234c	add	x1, sp, #0x40
00000000003d2350	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
00000000003d2354	ldr	x8, [x20]
00000000003d2358	ldr	x8, [x8, #0x10]
00000000003d235c	add	x1, sp, #0x20
00000000003d2360	mov	x0, x20
00000000003d2364	blr	x8
00000000003d2368	b	0x3d2384
00000000003d236c	ldr	x0, [x21, #0x20]
00000000003d2370	ldr	x8, [x0]
00000000003d2374	ldr	x8, [x8, #0x258]
00000000003d2378	add	x2, sp, #0x60
00000000003d237c	mov	x1, x20
00000000003d2380	blr	x8
00000000003d2384	ldr	x9, [x21, #0x8]
00000000003d2388	cbz	x9, 0x3d239c
00000000003d238c	mov	x8, x9
00000000003d2390	ldr	x9, [x9]
00000000003d2394	cbnz	x9, 0x3d238c
00000000003d2398	b	0x3d23b0
00000000003d239c	ldr	x8, [x21, #0x10]
00000000003d23a0	ldr	x9, [x8]
00000000003d23a4	cmp	x9, x21
00000000003d23a8	mov	x21, x8
00000000003d23ac	b.ne	0x3d239c
; ... (truncated 49 instructions)
```

### `DocumentBase::DocumentBase(DocViewType)`

- **符号原名**：`__ZN12DocumentBaseC2E11DocViewType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：290 行

```asm
00000000003ca54c	sub	sp, sp, #0x80
00000000003ca550	stp	x28, x27, [sp, #0x20]
00000000003ca554	stp	x26, x25, [sp, #0x30]
00000000003ca558	stp	x24, x23, [sp, #0x40]
00000000003ca55c	stp	x22, x21, [sp, #0x50]
00000000003ca560	stp	x20, x19, [sp, #0x60]
00000000003ca564	stp	x29, x30, [sp, #0x70]
00000000003ca568	add	x29, sp, #0x70
00000000003ca56c	mov	x22, x1
00000000003ca570	mov	x19, x0
00000000003ca574	adrp	x8, 730 ; 0x6a4000
00000000003ca578	add	x8, x8, #0x4a0
00000000003ca57c	str	x8, [x0]
00000000003ca580	mov	x20, x0
00000000003ca584	str	xzr, [x20, #0x50]!
00000000003ca588	strh	wzr, [x0, #0x8]
00000000003ca58c	str	xzr, [x0, #0x58]
00000000003ca590	movi.2d	v0, #0000000000000000
00000000003ca594	stur	q0, [x0, #0xc]
00000000003ca598	stur	q0, [x0, #0x1c]
00000000003ca59c	stur	q0, [x0, #0x2c]
00000000003ca5a0	stur	q0, [x0, #0x3c]
00000000003ca5a4	mov	x8, #0x7ff8000000000000
00000000003ca5a8	dup.2d	v1, x8
00000000003ca5ac	stp	xzr, xzr, [x0, #0x118]
00000000003ca5b0	str	xzr, [x0, #0x110]
00000000003ca5b4	stp	q1, q0, [x0, #0x60]
00000000003ca5b8	stp	q0, q0, [x0, #0x80]
00000000003ca5bc	stp	q0, q0, [x0, #0xa0]
00000000003ca5c0	stp	q0, q0, [x0, #0xc0]
00000000003ca5c4	stp	q0, q0, [x0, #0xe0]
00000000003ca5c8	stur	q0, [x0, #0xf9]
00000000003ca5cc	adrp	x0, 611 ; 0x62d000
00000000003ca5d0	add	x0, x0, #0x651 ; literal pool for: "showXHair"
00000000003ca5d4	bl	__Z11GetPrefBoolPKc
00000000003ca5d8	strb	w0, [x19, #0x128]
00000000003ca5dc	adrp	x0, 611 ; 0x62d000
00000000003ca5e0	add	x0, x0, #0x666 ; literal pool for: "showRulers"
00000000003ca5e4	bl	__Z11GetPrefBoolPKc
00000000003ca5e8	add	x8, x19, #0x21c
00000000003ca5ec	strb	w0, [x19, #0x129]
00000000003ca5f0	stp	xzr, xzr, [x19, #0x130]
00000000003ca5f4	mov	w9, #0x1
00000000003ca5f8	strb	w9, [x19, #0x140]
00000000003ca5fc	mov	x10, #0x800000000000
00000000003ca600	movk	x10, #0x4086, lsl #48
00000000003ca604	stp	x10, xzr, [x19, #0x148]
00000000003ca608	stp	xzr, xzr, [x19, #0x158]
00000000003ca60c	str	x10, [x19, #0x168]
00000000003ca610	add	x10, x19, #0x1b0
00000000003ca614	stp	xzr, xzr, [x19, #0x1b0]
00000000003ca618	movi.2d	v1, #0000000000000000
00000000003ca61c	stp	q1, q1, [x19, #0x170]
00000000003ca620	str	q1, [x19, #0x190]
00000000003ca624	strb	wzr, [x19, #0x1a0]
00000000003ca628	str	x10, [x19, #0x1a8]
00000000003ca62c	add	x10, x19, #0x1e4
00000000003ca630	add	x25, x19, #0x208
00000000003ca634	str	xzr, [x19, #0x210]
00000000003ca638	str	xzr, [x19, #0x208]
00000000003ca63c	strh	wzr, [x19, #0x1e0]
00000000003ca640	stp	q1, q1, [x19, #0x1c0]
00000000003ca644	str	xzr, [x10, #0x10]
00000000003ca648	str	wzr, [x19, #0x1fc]
00000000003ca64c	str	xzr, [x10]
00000000003ca650	add	x10, x19, #0x1ec
00000000003ca654	str	xzr, [x10]
00000000003ca658	str	x25, [x19, #0x200]
00000000003ca65c	strb	w9, [x19, #0x218]
00000000003ca660	movi.2s	v0, #0x1
00000000003ca664	str	d0, [x8]
00000000003ca668	adrp	x9, 462 ; 0x598000
00000000003ca66c	ldr	q0, [x9, #0xf40]
00000000003ca670	stur	q0, [x8, #0xc]
00000000003ca674	add	x8, x19, #0x238
00000000003ca678	str	wzr, [x19, #0x274]
00000000003ca67c	strb	wzr, [x19, #0x278]
00000000003ca680	str	xzr, [x19, #0x280]
00000000003ca684	strb	wzr, [x19, #0x288]
00000000003ca688	add	x21, x19, #0x2c8
00000000003ca68c	stur	q1, [x8, #0x29]
00000000003ca690	stp	q1, q1, [x8, #0x10]
00000000003ca694	str	q1, [x8]
00000000003ca698	str	xzr, [x19, #0x2c0]
00000000003ca69c	stp	q1, q1, [x19, #0x2a0]
00000000003ca6a0	str	q1, [x19, #0x290]
00000000003ca6a4	mov	x0, x21
00000000003ca6a8	bl	__ZN26DocumentPropertyCollectionC1Ev
00000000003ca6ac	adrp	x8, 730 ; 0x6a4000
00000000003ca6b0	add	x8, x8, #0x740
00000000003ca6b4	add	x8, x8, #0x10
00000000003ca6b8	str	x8, [x19, #0x2e0]
00000000003ca6bc	str	xzr, [x19, #0x2e8]
00000000003ca6c0	mov	w8, #-0x1
00000000003ca6c4	str	w8, [x19, #0x2f0]
00000000003ca6c8	str	wzr, [x19, #0x2f8]
00000000003ca6cc	movi.2d	v0, #0000000000000000
00000000003ca6d0	stp	q0, q0, [x19, #0x300]
00000000003ca6d4	str	xzr, [x19, #0x320]
00000000003ca6d8	str	w22, [x19, #0x328]
00000000003ca6dc	cmp	w22, #0x3
00000000003ca6e0	cset	w8, eq
00000000003ca6e4	strb	w8, [x19, #0x32c]
00000000003ca6e8	add	x22, x19, #0x330
00000000003ca6ec	str	xzr, [x19, #0x330]
00000000003ca6f0	stur	q0, [x22, #0x8]
00000000003ca6f4	add	x8, x19, #0x350
00000000003ca6f8	str	x8, [x19, #0x348]
00000000003ca6fc	stp	q0, q0, [x19, #0x350]
00000000003ca700	str	q0, [x19, #0x370]
00000000003ca704	mov	w8, #0x3f800000
00000000003ca708	str	w8, [x19, #0x380]
00000000003ca70c	add	x23, x19, #0x388
00000000003ca710	add	x8, x19, #0x390
00000000003ca714	str	q0, [x19, #0x390]
00000000003ca718	str	x8, [x19, #0x388]
00000000003ca71c	mov	x8, x23
00000000003ca720	str	q0, [x8, #0x20]!
00000000003ca724	str	x8, [x19, #0x3a0]
00000000003ca728	add	x8, x19, #0x3c0
00000000003ca72c	str	q0, [x19, #0x3c0]
00000000003ca730	str	x8, [x19, #0x3b8]
00000000003ca734	add	x24, x19, #0x3d0
00000000003ca738	mov	x8, x24
00000000003ca73c	str	q0, [x8, #0x8]!
00000000003ca740	str	x8, [x19, #0x3d0]
00000000003ca744	add	x27, x19, #0x3e8
00000000003ca748	str	wzr, [x19, #0x408]
00000000003ca74c	add	x0, x19, #0x418
00000000003ca750	str	xzr, [x19, #0x3f8]
00000000003ca754	stur	xzr, [x27, #0x15]
00000000003ca758	str	q0, [x27]
00000000003ca75c	add	x1, sp, #0x18
00000000003ca760	add	x2, sp, #0x10
00000000003ca764	bl	__ZN5boost8signals26signalIFvvENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS2_EENS8_IFvRKNS0_10connectionEEEENS0_5mutexEEC2ERKS4_RKS7_
00000000003ca768	add	x0, x19, #0x430
00000000003ca76c	add	x1, sp, #0x18
00000000003ca770	add	x2, sp, #0x10
00000000003ca774	bl	__ZN5boost8signals26signalIFvR10CwPortBasePKN2cs12RectTemplateIdEEENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS9_EENSF_IFvRKNS0_10connectionES3_S8_EEENS0_5mutexEEC2ERKSB_RKSE_
00000000003ca778	add	x0, x19, #0x448
00000000003ca77c	add	x1, sp, #0x18
00000000003ca780	add	x2, sp, #0x10
00000000003ca784	bl	__ZN5boost8signals26signalIFvvENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS2_EENS8_IFvRKNS0_10connectionEEEENS0_5mutexEEC2ERKS4_RKS7_
00000000003ca788	add	x0, x19, #0x460
00000000003ca78c	add	x1, sp, #0x18
00000000003ca790	add	x2, sp, #0x10
00000000003ca794	bl	__ZN5boost8signals26signalIFvRKN2cs15PointTemplate3DIdEEbbbbENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS7_EENSD_IFvRKNS0_10connectionES6_bbbbEEENS0_5mutexEEC2ERKS9_RKSC_
00000000003ca798	add	x0, x19, #0x478
00000000003ca79c	mov	x1, #0x0
00000000003ca7a0	mov	x2, #0x0
00000000003ca7a4	bl	0x5737e4 ; symbol stub for: __ZN12SubscriptionC1EyP15BroadcasterBase
00000000003ca7a8	add	x8, x19, #0x490
00000000003ca7ac	str	xzr, [x19, #0x498]
00000000003ca7b0	str	xzr, [x19, #0x490]
00000000003ca7b4	str	x8, [x19, #0x488]
00000000003ca7b8	str	xzr, [x19, #0x4a0]
00000000003ca7bc	str	xzr, [x19, #0x4b0]
00000000003ca7c0	str	xzr, [x19, #0x4a8]
00000000003ca7c4	mov	x0, x19
00000000003ca7c8	ldp	x29, x30, [sp, #0x70]
00000000003ca7cc	ldp	x20, x19, [sp, #0x60]
00000000003ca7d0	ldp	x22, x21, [sp, #0x50]
00000000003ca7d4	ldp	x24, x23, [sp, #0x40]
00000000003ca7d8	ldp	x26, x25, [sp, #0x30]
00000000003ca7dc	ldp	x28, x27, [sp, #0x20]
00000000003ca7e0	add	sp, sp, #0x80
00000000003ca7e4	ret
00000000003ca7e8	str	x22, [sp, #0x8]
00000000003ca7ec	mov	x22, x25
00000000003ca7f0	mov	x28, x0
00000000003ca7f4	adrp	x8, 730 ; 0x6a4000
00000000003ca7f8	add	x8, x8, #0x910
00000000003ca7fc	add	x8, x8, #0x10
00000000003ca800	str	x8, [x19, #0x460]
00000000003ca804	add	x0, x19, #0x470
00000000003ca808	bl	__ZN5boost6detail12shared_countD2Ev
00000000003ca80c	b	0x3ca81c
00000000003ca810	str	x22, [sp, #0x8]
00000000003ca814	mov	x22, x25
00000000003ca818	mov	x28, x0
00000000003ca81c	adrp	x8, 700 ; 0x686000
00000000003ca820	add	x8, x8, #0x8c8
00000000003ca824	add	x8, x8, #0x10
00000000003ca828	str	x8, [x19, #0x448]
00000000003ca82c	add	x0, x19, #0x458
00000000003ca830	bl	__ZN5boost6detail12shared_countD2Ev
00000000003ca834	b	0x3ca844
00000000003ca838	str	x22, [sp, #0x8]
00000000003ca83c	mov	x22, x25
00000000003ca840	mov	x28, x0
00000000003ca844	adrp	x8, 730 ; 0x6a4000
00000000003ca848	add	x8, x8, #0x770
00000000003ca84c	add	x8, x8, #0x10
00000000003ca850	str	x8, [x19, #0x430]
00000000003ca854	add	x0, x19, #0x440
00000000003ca858	bl	__ZN5boost6detail12shared_countD2Ev
00000000003ca85c	b	0x3ca86c
00000000003ca860	str	x22, [sp, #0x8]
00000000003ca864	mov	x22, x25
00000000003ca868	mov	x28, x0
00000000003ca86c	adrp	x8, 700 ; 0x686000
00000000003ca870	add	x8, x8, #0x8c8
00000000003ca874	add	x8, x8, #0x10
00000000003ca878	str	x8, [x19, #0x418]
00000000003ca87c	add	x0, x19, #0x428
00000000003ca880	bl	__ZN5boost6detail12shared_countD2Ev
00000000003ca884	b	0x3ca894
00000000003ca888	str	x22, [sp, #0x8]
00000000003ca88c	mov	x22, x25
00000000003ca890	mov	x28, x0
00000000003ca894	add	x25, x19, #0x348
00000000003ca898	add	x26, x19, #0x360
00000000003ca89c	ldrsb	w8, [x19, #0x3ff]
00000000003ca8a0	tbz	w8, #0x1f, 0x3ca8ac
00000000003ca8a4	ldr	x0, [x27]
00000000003ca8a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ca8ac	ldr	x1, [x19, #0x3d8]
00000000003ca8b0	mov	x0, x24
00000000003ca8b4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003ca8b8	mov	x0, x23
00000000003ca8bc	bl	__ZN20MonomerTemplateCacheD1Ev
00000000003ca8c0	mov	x0, x26
00000000003ca8c4	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIK20cceMonomerIdentifierNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_22__unordered_map_hasherIS3_SA_NS2_25cceMonomerIdentifier_hashENS_8equal_toIS3_EELb1EEENS_21__unordered_map_equalIS3_SA_SE_SC_Lb1EEENS7_ISA_EEED2Ev
00000000003ca8c8	ldr	x1, [x19, #0x350]
00000000003ca8cc	mov	x0, x25
00000000003ca8d0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000003ca8d4	ldrsb	w8, [x19, #0x347]
00000000003ca8d8	tbz	w8, #0x1f, 0x3ca8e8
00000000003ca8dc	ldr	x8, [sp, #0x8]
00000000003ca8e0	ldr	x0, [x8]
00000000003ca8e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ca8e8	ldrsb	w8, [x19, #0x327]
00000000003ca8ec	tbz	w8, #0x1f, 0x3ca8f8
00000000003ca8f0	ldr	x0, [x19, #0x310]
00000000003ca8f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ca8f8	add	x0, x19, #0x308
00000000003ca8fc	bl	__ZN5boost6detail12shared_countD2Ev
00000000003ca900	str	x21, [sp, #0x18]
00000000003ca904	add	x0, sp, #0x18
00000000003ca908	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003ca90c	add	x23, x19, #0x200
00000000003ca910	ldrsb	w8, [x19, #0x2bf]
00000000003ca914	tbz	w8, #0x1f, 0x3ca920
00000000003ca918	ldr	x0, [x19, #0x2a8]
00000000003ca91c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ca920	add	x21, x19, #0x1a8
00000000003ca924	add	x24, x19, #0x1c0
00000000003ca928	ldrsb	w8, [x19, #0x2a7]
00000000003ca92c	tbz	w8, #0x1f, 0x3ca93c
00000000003ca930	add	x8, x19, #0x290
; ... (truncated 40 instructions)
```

### `DocumentBase::DrawOtherStuff(CwPortBase&, bool, cs::RectTemplate<double> const*)`

- **符号原名**：`__ZN12DocumentBase14DrawOtherStuffER10CwPortBasebPKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：274 行

```asm
00000000003d3e44	sub	sp, sp, #0x160
00000000003d3e48	stp	d11, d10, [sp, #0xf0]
00000000003d3e4c	stp	d9, d8, [sp, #0x100]
00000000003d3e50	stp	x28, x27, [sp, #0x110]
00000000003d3e54	stp	x24, x23, [sp, #0x120]
00000000003d3e58	stp	x22, x21, [sp, #0x130]
00000000003d3e5c	stp	x20, x19, [sp, #0x140]
00000000003d3e60	stp	x29, x30, [sp, #0x150]
00000000003d3e64	add	x29, sp, #0x150
00000000003d3e68	mov	x19, x3
00000000003d3e6c	mov	x22, x2
00000000003d3e70	mov	x20, x1
00000000003d3e74	mov	x21, x0
00000000003d3e78	adrp	x23, 681 ; 0x67c000
00000000003d3e7c	add	x23, x23, #0x688
00000000003d3e80	add	x8, x23, #0x10
00000000003d3e84	stp	x8, x1, [x29, #-0x78]
00000000003d3e88	ldr	x8, [x1, #0x68]
00000000003d3e8c	stur	x8, [x29, #-0x68]
00000000003d3e90	ldr	w8, [x0, #0x2f8]
00000000003d3e94	tbnz	w8, #0x1f, 0x3d3eb0
00000000003d3e98	ldp	x9, x10, [x21, #0x188]
00000000003d3e9c	sub	x10, x10, x9
00000000003d3ea0	cmp	x8, x10, asr #3
00000000003d3ea4	b.hs	0x3d3eb0
00000000003d3ea8	ldr	x1, [x9, x8, lsl #3]
00000000003d3eac	b	0x3d3eb4
00000000003d3eb0	mov	x1, #0x0
00000000003d3eb4	mov	x0, x20
00000000003d3eb8	bl	__ZN10CwPortBase7SetPageEPK4Page
00000000003d3ebc	cbz	w22, 0x3d3ecc
00000000003d3ec0	mov	x0, x21
00000000003d3ec4	mov	x1, x20
00000000003d3ec8	bl	__ZN12DocumentBase9DrawLassoER10CwPortBase
00000000003d3ecc	ldr	w8, [x21, #0x2f8]
00000000003d3ed0	tbnz	w8, #0x1f, 0x3d3eec
00000000003d3ed4	ldp	x9, x10, [x21, #0x188]
00000000003d3ed8	sub	x10, x10, x9
00000000003d3edc	cmp	x8, x10, asr #3
00000000003d3ee0	b.hs	0x3d3eec
00000000003d3ee4	ldr	x1, [x9, x8, lsl #3]
00000000003d3ee8	b	0x3d3ef0
00000000003d3eec	mov	x1, #0x0
00000000003d3ef0	mov	x0, x20
00000000003d3ef4	bl	__Z13DrawSplittersR10CwPortBaseP4Page
00000000003d3ef8	ldrsb	w8, [x21, #0x167]
00000000003d3efc	tbnz	w8, #0x1f, 0x3d3f0c
00000000003d3f00	and	x8, x8, #0xff
00000000003d3f04	cbnz	x8, 0x3d3f40
00000000003d3f08	b	0x3d3f14
00000000003d3f0c	ldr	x8, [x21, #0x158]
00000000003d3f10	cbnz	x8, 0x3d3f40
00000000003d3f14	ldrsb	w8, [x21, #0x187]
00000000003d3f18	tbnz	w8, #0x1f, 0x3d3f28
00000000003d3f1c	and	x8, x8, #0xff
00000000003d3f20	cbnz	x8, 0x3d3f40
00000000003d3f24	b	0x3d3f30
00000000003d3f28	ldr	x8, [x21, #0x178]
00000000003d3f2c	cbnz	x8, 0x3d3f40
00000000003d3f30	adrp	x0, 580 ; 0x617000
00000000003d3f34	add	x0, x0, #0xa24 ; literal pool for: "drawFooter"
00000000003d3f38	bl	__Z11GetPrefBoolPKc
00000000003d3f3c	cbz	w0, 0x3d4064
00000000003d3f40	ldrb	w8, [x21, #0x218]
00000000003d3f44	cbz	w8, 0x3d4038
00000000003d3f48	ldr	w8, [x21, #0x2f8]
00000000003d3f4c	ldr	x9, [x21, #0x188]
00000000003d3f50	ldr	x8, [x9, x8, lsl #3]
00000000003d3f54	ldr	x8, [x8, #0x2b0]
00000000003d3f58	ldr	d0, [x21, #0x258]
00000000003d3f5c	ldr	d1, [x21, #0x248]
00000000003d3f60	fsub	d2, d0, d1
00000000003d3f64	fcmp	d2, #0.0
00000000003d3f68	fmov	d3, #-0.50000000
00000000003d3f6c	fmov	d4, #0.50000000
00000000003d3f70	fcsel	d3, d4, d3, ge
00000000003d3f74	ldr	d4, [x8, #0x8]
00000000003d3f78	fcmp	d4, #0.0
00000000003d3f7c	fmov	d5, #1.00000000
00000000003d3f80	fcsel	d4, d5, d4, eq
00000000003d3f84	fdiv	d4, d2, d4
00000000003d3f88	fadd	d3, d3, d4
00000000003d3f8c	fcvtzs	w8, d3
00000000003d3f90	cmp	w8, #0x3
00000000003d3f94	b.lt	0x3d4040
00000000003d3f98	ldr	w8, [x21, #0x220]
00000000003d3f9c	cmp	w8, #0x1
00000000003d3fa0	b.lt	0x3d4064
00000000003d3fa4	mov	w22, #0x0
00000000003d3fa8	scvtf	d0, w8
00000000003d3fac	fdiv	d8, d2, d0
00000000003d3fb0	ldr	d0, [x21, #0x250]
00000000003d3fb4	ldr	d1, [x21, #0x240]
00000000003d3fb8	fsub	d0, d0, d1
00000000003d3fbc	ldr	w9, [x21, #0x21c]
00000000003d3fc0	scvtf	d1, w9
00000000003d3fc4	fdiv	d9, d0, d1
00000000003d3fc8	cmp	w9, #0x0
00000000003d3fcc	b.le	0x3d4028
00000000003d3fd0	mov	w24, #0x0
00000000003d3fd4	scvtf	d0, w22
00000000003d3fd8	fmul	d10, d8, d0
00000000003d3fdc	fadd	d11, d8, d10
00000000003d3fe0	add	w22, w22, #0x1
00000000003d3fe4	scvtf	d0, w24
00000000003d3fe8	fmul	d0, d9, d0
00000000003d3fec	fadd	d1, d9, d0
00000000003d3ff0	ldr	w8, [x21, #0x220]
00000000003d3ff4	stp	d0, d10, [x29, #-0x98]
00000000003d3ff8	stp	d1, d11, [x29, #-0x88]
00000000003d3ffc	madd	w2, w8, w24, w22
00000000003d4000	sub	x3, x29, #0x98
00000000003d4004	mov	x0, x21
00000000003d4008	mov	x1, x20
00000000003d400c	bl	__ZNK12DocumentBase19DrawHeaderAndFooterER10CwPortBaseiN2cs12RectTemplateIdEE
00000000003d4010	add	w24, w24, #0x1
00000000003d4014	ldr	w9, [x21, #0x21c]
00000000003d4018	cmp	w24, w9
00000000003d401c	b.lt	0x3d3fe4
00000000003d4020	ldr	w8, [x21, #0x220]
00000000003d4024	b	0x3d402c
00000000003d4028	add	w22, w22, #0x1
00000000003d402c	cmp	w22, w8
00000000003d4030	b.lt	0x3d3fc8
00000000003d4034	b	0x3d4064
00000000003d4038	ldr	d1, [x21, #0x248]
00000000003d403c	ldr	d0, [x21, #0x258]
00000000003d4040	ldr	d2, [x21, #0x240]
00000000003d4044	stp	d2, d1, [sp, #0x98]
00000000003d4048	ldr	d1, [x21, #0x250]
00000000003d404c	stp	d1, d0, [sp, #0xa8]
00000000003d4050	add	x3, sp, #0x98
00000000003d4054	mov	x0, x21
00000000003d4058	mov	x1, x20
00000000003d405c	mov	w2, #0x1
00000000003d4060	bl	__ZNK12DocumentBase19DrawHeaderAndFooterER10CwPortBaseiN2cs12RectTemplateIdEE
00000000003d4064	ldr	w8, [x21, #0x2f8]
00000000003d4068	tbnz	w8, #0x1f, 0x3d4084
00000000003d406c	ldp	x9, x10, [x21, #0x188]
00000000003d4070	sub	x10, x10, x9
00000000003d4074	cmp	x8, x10, asr #3
00000000003d4078	b.hs	0x3d4084
00000000003d407c	ldr	x8, [x9, x8, lsl #3]
00000000003d4080	b	0x3d4088
00000000003d4084	mov	x8, #0x0
00000000003d4088	add	x0, x8, #0xa40
00000000003d408c	bl	__ZNK11CdSelection12GetCurSplineEv
00000000003d4090	cbz	x0, 0x3d416c
00000000003d4094	add	x8, x23, #0x10
00000000003d4098	stp	x8, x20, [sp, #0x10]
00000000003d409c	ldr	x8, [x20, #0x68]
00000000003d40a0	str	x8, [sp, #0x20]
00000000003d40a4	ldr	w8, [x21, #0x2f8]
00000000003d40a8	tbnz	w8, #0x1f, 0x3d40c4
00000000003d40ac	ldp	x9, x10, [x21, #0x188]
00000000003d40b0	sub	x10, x10, x9
00000000003d40b4	cmp	x8, x10, asr #3
00000000003d40b8	b.hs	0x3d40c4
00000000003d40bc	ldr	x8, [x9, x8, lsl #3]
00000000003d40c0	b	0x3d40c8
00000000003d40c4	mov	x8, #0x0
00000000003d40c8	add	x0, x8, #0xa40
00000000003d40cc	bl	__ZNK11CdSelection12GetCurSplineEv
00000000003d40d0	ldr	x1, [x0, #0x70]
00000000003d40d4	mov	x0, x20
00000000003d40d8	bl	__ZN10CwPortBase7SetPageEPK4Page
00000000003d40dc	ldr	w8, [x21, #0x2f8]
00000000003d40e0	tbnz	w8, #0x1f, 0x3d40fc
00000000003d40e4	ldp	x9, x10, [x21, #0x188]
00000000003d40e8	sub	x10, x10, x9
00000000003d40ec	cmp	x8, x10, asr #3
00000000003d40f0	b.hs	0x3d40fc
00000000003d40f4	ldr	x8, [x9, x8, lsl #3]
00000000003d40f8	b	0x3d4100
00000000003d40fc	mov	x8, #0x0
00000000003d4100	add	x0, x8, #0xa40
00000000003d4104	bl	__ZNK11CdSelection12GetCurSplineEv
00000000003d4108	ldr	x1, [x0, #0x70]
00000000003d410c	add	x0, sp, #0x30
00000000003d4110	mov	x2, x20
00000000003d4114	bl	__ZN16LassoHighlighterC1EP4PageP10CwPortBase
00000000003d4118	ldr	w8, [x21, #0x2f8]
00000000003d411c	tbnz	w8, #0x1f, 0x3d4138
00000000003d4120	ldp	x9, x10, [x21, #0x188]
00000000003d4124	sub	x10, x10, x9
00000000003d4128	cmp	x8, x10, asr #3
00000000003d412c	b.hs	0x3d4138
00000000003d4130	ldr	x8, [x9, x8, lsl #3]
00000000003d4134	b	0x3d413c
00000000003d4138	mov	x8, #0x0
00000000003d413c	add	x0, x8, #0xa40
00000000003d4140	bl	__ZNK11CdSelection12GetCurSplineEv
00000000003d4144	ldr	x8, [x0]
00000000003d4148	ldr	x8, [x8, #0x260]
00000000003d414c	add	x1, sp, #0x30
00000000003d4150	mov	w2, #0x0
00000000003d4154	mov	w3, #0x0
00000000003d4158	blr	x8
00000000003d415c	add	x0, sp, #0x30
00000000003d4160	bl	__ZN16LassoHighlighterD1Ev
00000000003d4164	add	x0, sp, #0x10
00000000003d4168	bl	__ZN15PortPageRestoreD2Ev
00000000003d416c	ldrb	w8, [x21, #0x218]
00000000003d4170	cbz	w8, 0x3d41f4
00000000003d4174	ldr	x8, [x21]
00000000003d4178	ldr	x8, [x8, #0x1c8]
00000000003d417c	mov	x0, x21
00000000003d4180	blr	x8
00000000003d4184	tbnz	w0, #0x0, 0x3d41f4
00000000003d4188	ldr	x8, [x21]
00000000003d418c	ldr	x8, [x8, #0x1f0]
00000000003d4190	mov	x0, x21
00000000003d4194	blr	x8
00000000003d4198	tbnz	w0, #0x0, 0x3d41f4
00000000003d419c	cbz	x19, 0x3d41a8
00000000003d41a0	ldp	q0, q1, [x19]
00000000003d41a4	b	0x3d41e0
00000000003d41a8	ldr	w8, [x21, #0x2f8]
00000000003d41ac	ldr	x9, [x21, #0x188]
00000000003d41b0	ldr	x8, [x9, x8, lsl #3]
00000000003d41b4	ldr	x22, [x8, #0x2b0]
00000000003d41b8	ldr	x8, [x20]
00000000003d41bc	ldr	x9, [x8, #0x50]
00000000003d41c0	mov	x8, sp
00000000003d41c4	mov	x0, x20
00000000003d41c8	blr	x9
00000000003d41cc	add	x8, sp, #0x10
00000000003d41d0	mov	x1, sp
00000000003d41d4	mov	x0, x22
00000000003d41d8	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
00000000003d41dc	ldp	q0, q1, [sp, #0x10]
00000000003d41e0	stp	q0, q1, [sp, #0x30]
00000000003d41e4	add	x2, sp, #0x30
00000000003d41e8	mov	x0, x21
00000000003d41ec	mov	x1, x20
00000000003d41f0	bl	__ZN12DocumentBase16DrawPageDividersER10CwPortBaseRKN2cs12RectTemplateIdEE
00000000003d41f4	mov	x0, x21
00000000003d41f8	mov	x1, x20
00000000003d41fc	bl	__ZN12DocumentBase21UpdateErrorsDisplayedER10CwPortBase
00000000003d4200	ldr	x8, [x21, #0x300]
00000000003d4204	add	x0, x8, #0x38
00000000003d4208	bl	__ZN14HighlightState4DrawEv
00000000003d420c	ldr	x0, [x21, #0x438]
00000000003d4210	mov	x1, x20
00000000003d4214	mov	x2, x19
00000000003d4218	bl	__ZN5boost8signals26detail11signal_implIFvR10CwPortBasePKN2cs12RectTemplateIdEEENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionISA_EENSG_IFvRKNS0_10connectionES4_S9_EEENS0_5mutexEEclES4_S9_
00000000003d421c	sub	x0, x29, #0x78
00000000003d4220	bl	__ZN15PortPageRestoreD2Ev
00000000003d4224	ldp	x29, x30, [sp, #0x150]
00000000003d4228	ldp	x20, x19, [sp, #0x140]
; ... (truncated 24 instructions)
```

### `DocumentBase::~DocumentBase()`

- **符号原名**：`__ZN12DocumentBaseD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：264 行

```asm
00000000003caf1c	sub	sp, sp, #0xa0
00000000003caf20	stp	x26, x25, [sp, #0x50]
00000000003caf24	stp	x24, x23, [sp, #0x60]
00000000003caf28	stp	x22, x21, [sp, #0x70]
00000000003caf2c	stp	x20, x19, [sp, #0x80]
00000000003caf30	stp	x29, x30, [sp, #0x90]
00000000003caf34	add	x29, sp, #0x90
00000000003caf38	mov	x19, x0
00000000003caf3c	adrp	x8, 730 ; 0x6a4000
00000000003caf40	add	x8, x8, #0x4a0
00000000003caf44	str	x8, [x0]
00000000003caf48	ldr	x0, [x0, #0x300]
00000000003caf4c	ldr	x8, [x0]
00000000003caf50	ldr	x8, [x8, #0x68]
00000000003caf54	blr	x8
00000000003caf58	ldr	x0, [x19, #0x260]
00000000003caf5c	cbz	x0, 0x3caf6c
00000000003caf60	ldr	x8, [x0]
00000000003caf64	ldr	x8, [x8, #0x8]
00000000003caf68	blr	x8
00000000003caf6c	str	xzr, [x19, #0x260]
00000000003caf70	add	x20, x19, #0x478
00000000003caf74	mov	x0, x20
00000000003caf78	bl	0x5737d8 ; symbol stub for: __ZN12Subscription11UnsubscribeEv
00000000003caf7c	ldr	x8, [x19]
00000000003caf80	ldr	x8, [x8, #0x20]
00000000003caf84	mov	x0, x19
00000000003caf88	mov	x1, #0x0
00000000003caf8c	blr	x8
00000000003caf90	ldr	x0, [x19, #0x40]
00000000003caf94	cbz	x0, 0x3cb0d8
00000000003caf98	ldr	x8, [x0]
00000000003caf9c	ldr	x9, [x8, #0x18]
00000000003cafa0	add	x21, sp, #0x20
00000000003cafa4	add	x8, sp, #0x20
00000000003cafa8	blr	x9
00000000003cafac	ldrsb	w8, [sp, #0x37]
00000000003cafb0	ldr	x9, [sp, #0x20]
00000000003cafb4	cmp	w8, #0x0
00000000003cafb8	adrp	x25, 834 ; 0x70c000
00000000003cafbc	add	x25, x25, #0x788
00000000003cafc0	csel	x21, x9, x21, lt
00000000003cafc4	ldrb	w8, [x25, #0x17]
00000000003cafc8	sxtb	w9, w8
00000000003cafcc	ldr	x10, [x25, #0x8]
00000000003cafd0	cmp	w9, #0x0
00000000003cafd4	csel	x23, x10, x8, lt
00000000003cafd8	mov	x0, x21
00000000003cafdc	bl	0x5762c8 ; symbol stub for: _strlen
00000000003cafe0	mov	x22, x0
00000000003cafe4	add	x1, x23, x0
00000000003cafe8	add	x24, sp, #0x38
00000000003cafec	add	x0, sp, #0x38
00000000003caff0	mov	x2, sp
00000000003caff4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000003caff8	ldrsb	w8, [sp, #0x4f]
00000000003caffc	ldr	x9, [sp, #0x38]
00000000003cb000	cmp	w8, #0x0
00000000003cb004	csel	x24, x9, x24, lt
00000000003cb008	cbz	x23, 0x3cb028
00000000003cb00c	ldrsb	w8, [x25, #0x17]
00000000003cb010	ldr	x9, [x25]
00000000003cb014	cmp	w8, #0x0
00000000003cb018	csel	x1, x9, x25, lt
00000000003cb01c	mov	x0, x24
00000000003cb020	mov	x2, x23
00000000003cb024	bl	0x575e9c ; symbol stub for: _memmove
00000000003cb028	add	x23, x24, x23
00000000003cb02c	cbz	x22, 0x3cb040
00000000003cb030	mov	x0, x23
00000000003cb034	mov	x1, x21
00000000003cb038	mov	x2, x22
00000000003cb03c	bl	0x575e9c ; symbol stub for: _memmove
00000000003cb040	strb	wzr, [x23, x22]
00000000003cb044	adrp	x1, 587 ; 0x616000
00000000003cb048	add	x1, x1, #0xceb ; literal pool for: ".tmp"
00000000003cb04c	add	x0, sp, #0x38
00000000003cb050	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000003cb054	ldr	q0, [x0]
00000000003cb058	ldr	x8, [x0, #0x10]
00000000003cb05c	str	x8, [sp, #0x10]
00000000003cb060	str	q0, [sp]
00000000003cb064	stp	xzr, xzr, [x0, #0x8]
00000000003cb068	str	xzr, [x0]
00000000003cb06c	ldrsb	w8, [sp, #0x4f]
00000000003cb070	tbz	w8, #0x1f, 0x3cb07c
00000000003cb074	ldr	x0, [sp, #0x38]
00000000003cb078	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cb07c	ldrsb	w8, [sp, #0x37]
00000000003cb080	tbz	w8, #0x1f, 0x3cb08c
00000000003cb084	ldr	x0, [sp, #0x20]
00000000003cb088	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cb08c	mov	x0, sp
00000000003cb090	bl	0x5731c0 ; symbol stub for: __Z10FileExistsRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003cb094	cbz	w0, 0x3cb0a0
00000000003cb098	mov	x0, sp
00000000003cb09c	bl	0x5731d8 ; symbol stub for: __Z10RemoveFileRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003cb0a0	ldr	x0, [x19, #0x40]
00000000003cb0a4	ldr	x8, [x0]
00000000003cb0a8	ldr	x8, [x8, #0x78]
00000000003cb0ac	blr	x8
00000000003cb0b0	ldr	x0, [x19, #0x40]
00000000003cb0b4	cbz	x0, 0x3cb0c4
00000000003cb0b8	ldr	x8, [x0]
00000000003cb0bc	ldr	x8, [x8, #0x8]
00000000003cb0c0	blr	x8
00000000003cb0c4	str	xzr, [x19, #0x40]
00000000003cb0c8	ldrsb	w8, [sp, #0x17]
00000000003cb0cc	tbz	w8, #0x1f, 0x3cb0d8
00000000003cb0d0	ldr	x0, [sp]
00000000003cb0d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cb0d8	add	x21, x19, #0x488
00000000003cb0dc	add	x22, x19, #0x490
00000000003cb0e0	ldr	x1, [x19, #0x490]
00000000003cb0e4	mov	x0, x21
00000000003cb0e8	bl	__ZNSt3__16__treeINS_12__value_typeIiPFvP11DocumentMacEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000003cb0ec	str	x22, [x19, #0x488]
00000000003cb0f0	str	xzr, [x19, #0x498]
00000000003cb0f4	str	xzr, [x19, #0x490]
00000000003cb0f8	mov	x0, x19
00000000003cb0fc	bl	__ZN12DocumentBase14ClearUndoStackEv
00000000003cb100	ldp	x22, x8, [x19, #0x188]
00000000003cb104	cmp	x22, x8
00000000003cb108	b.eq	0x3cb14c
00000000003cb10c	mov	x23, x22
00000000003cb110	ldr	x9, [x19, #0x188]
00000000003cb114	sub	x9, x23, x9
00000000003cb118	lsr	x9, x9, #3
00000000003cb11c	str	w9, [x19, #0x2f8]
00000000003cb120	ldr	x0, [x22]
00000000003cb124	cbz	x0, 0x3cb138
00000000003cb128	ldr	x8, [x0]
00000000003cb12c	ldr	x8, [x8, #0x8]
00000000003cb130	blr	x8
00000000003cb134	ldr	x8, [x19, #0x190]
00000000003cb138	add	x22, x22, #0x8
00000000003cb13c	add	x23, x23, #0x8
00000000003cb140	cmp	x22, x8
00000000003cb144	b.ne	0x3cb110
00000000003cb148	ldr	x22, [x19, #0x188]
00000000003cb14c	str	x22, [x19, #0x190]
00000000003cb150	bl	__ZN18DocumentController19GetSharedControllerEv
00000000003cb154	bl	__ZN18DocumentController25NotifyDocumentListChangedEv
00000000003cb158	ldr	x8, [x19]
00000000003cb15c	ldr	x8, [x8, #0x48]
00000000003cb160	mov	x0, x19
00000000003cb164	mov	x1, #0x0
00000000003cb168	blr	x8
00000000003cb16c	mov	x0, sp
00000000003cb170	mov	x1, x19
00000000003cb174	bl	__ZN15MonomerImporterC1ER12DocumentBase
00000000003cb178	mov	x0, sp
00000000003cb17c	bl	__ZN15MonomerImporter28DeleteInMemoryMonomerLibraryEv
00000000003cb180	add	x8, x19, #0x4a0
00000000003cb184	str	x8, [sp]
00000000003cb188	mov	x0, sp
00000000003cb18c	bl	__ZNSt3__16vectorINS_10shared_ptrI17DocumentDecoratorEENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
00000000003cb190	ldr	x1, [x19, #0x490]
00000000003cb194	mov	x0, x21
00000000003cb198	bl	__ZNSt3__16__treeINS_12__value_typeIiPFvP11DocumentMacEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000003cb19c	mov	x0, x20
00000000003cb1a0	bl	0x5737f0 ; symbol stub for: __ZN12SubscriptionD1Ev
00000000003cb1a4	adrp	x8, 729 ; 0x6a4000
00000000003cb1a8	add	x8, x8, #0x910
00000000003cb1ac	add	x8, x8, #0x10
00000000003cb1b0	str	x8, [x19, #0x460]
00000000003cb1b4	add	x0, x19, #0x470
00000000003cb1b8	bl	__ZN5boost6detail12shared_countD2Ev
00000000003cb1bc	adrp	x8, 699 ; 0x686000
00000000003cb1c0	add	x8, x8, #0x8c8
00000000003cb1c4	add	x20, x8, #0x10
00000000003cb1c8	str	x20, [x19, #0x448]
00000000003cb1cc	add	x0, x19, #0x458
00000000003cb1d0	bl	__ZN5boost6detail12shared_countD2Ev
00000000003cb1d4	adrp	x8, 729 ; 0x6a4000
00000000003cb1d8	add	x8, x8, #0x770
00000000003cb1dc	add	x8, x8, #0x10
00000000003cb1e0	str	x8, [x19, #0x430]
00000000003cb1e4	add	x0, x19, #0x440
00000000003cb1e8	bl	__ZN5boost6detail12shared_countD2Ev
00000000003cb1ec	str	x20, [x19, #0x418]
00000000003cb1f0	add	x0, x19, #0x428
00000000003cb1f4	bl	__ZN5boost6detail12shared_countD2Ev
00000000003cb1f8	ldrsb	w8, [x19, #0x3ff]
00000000003cb1fc	tbz	w8, #0x1f, 0x3cb208
00000000003cb200	ldr	x0, [x19, #0x3e8]
00000000003cb204	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cb208	add	x0, x19, #0x3d0
00000000003cb20c	ldr	x1, [x19, #0x3d8]
00000000003cb210	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003cb214	add	x20, x19, #0x388
00000000003cb218	add	x0, x19, #0x3b8
00000000003cb21c	ldr	x1, [x19, #0x3c0]
00000000003cb220	bl	__ZNSt3__16__treeINS_12__value_typeIN5boost10shared_ptrIK18cceMonomerTemplateEE12SubscriptionEENS_19__map_value_compareIS6_S8_NS_4lessIS6_EELb1EEENS_9allocatorIS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000003cb224	add	x0, x19, #0x3a0
00000000003cb228	ldr	x1, [x19, #0x3a8]
00000000003cb22c	bl	__ZNSt3__16__treeINS_12__value_typeIN5boost10shared_ptrIK18cceMonomerTemplateEENS2_5uuids4uuidEEENS_19__map_value_compareIS6_S9_NS_4lessIS6_EELb1EEENS_9allocatorIS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003cb230	ldr	x1, [x19, #0x390]
00000000003cb234	mov	x0, x20
00000000003cb238	bl	__ZNSt3__16__treeINS_12__value_typeIN5boost5uuids4uuidENS2_10shared_ptrIK18cceMonomerTemplateEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS_9allocatorIS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003cb23c	add	x0, x19, #0x360
00000000003cb240	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIK20cceMonomerIdentifierNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_22__unordered_map_hasherIS3_SA_NS2_25cceMonomerIdentifier_hashENS_8equal_toIS3_EELb1EEENS_21__unordered_map_equalIS3_SA_SE_SC_Lb1EEENS7_ISA_EEED2Ev
00000000003cb244	add	x0, x19, #0x348
00000000003cb248	ldr	x1, [x19, #0x350]
00000000003cb24c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000003cb250	ldrsb	w8, [x19, #0x347]
00000000003cb254	tbz	w8, #0x1f, 0x3cb260
00000000003cb258	ldr	x0, [x19, #0x330]
00000000003cb25c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cb260	ldrsb	w8, [x19, #0x327]
00000000003cb264	tbz	w8, #0x1f, 0x3cb270
00000000003cb268	ldr	x0, [x19, #0x310]
00000000003cb26c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cb270	add	x0, x19, #0x308
00000000003cb274	bl	__ZN5boost6detail12shared_countD2Ev
00000000003cb278	add	x8, x19, #0x2c8
00000000003cb27c	str	x8, [sp]
00000000003cb280	mov	x0, sp
00000000003cb284	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003cb288	ldrsb	w8, [x19, #0x2bf]
00000000003cb28c	tbz	w8, #0x1f, 0x3cb298
00000000003cb290	ldr	x0, [x19, #0x2a8]
00000000003cb294	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cb298	ldrsb	w8, [x19, #0x2a7]
00000000003cb29c	tbz	w8, #0x1f, 0x3cb2a8
00000000003cb2a0	ldr	x0, [x19, #0x290]
00000000003cb2a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cb2a8	add	x0, x19, #0x200
00000000003cb2ac	ldr	x1, [x19, #0x208]
00000000003cb2b0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003cb2b4	ldr	x0, [x19, #0x1c0]
00000000003cb2b8	cbz	x0, 0x3cb2c4
00000000003cb2bc	str	x0, [x19, #0x1c8]
00000000003cb2c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cb2c4	add	x0, x19, #0x1a8
00000000003cb2c8	ldr	x1, [x19, #0x1b0]
00000000003cb2cc	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000003cb2d0	ldr	x0, [x19, #0x188]
00000000003cb2d4	cbz	x0, 0x3cb2e0
00000000003cb2d8	str	x0, [x19, #0x190]
00000000003cb2dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cb2e0	ldrsb	w8, [x19, #0x187]
00000000003cb2e4	tbz	w8, #0x1f, 0x3cb2f0
00000000003cb2e8	ldr	x0, [x19, #0x170]
00000000003cb2ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cb2f0	ldrsb	w8, [x19, #0x167]
00000000003cb2f4	tbz	w8, #0x1f, 0x3cb300
00000000003cb2f8	ldr	x0, [x19, #0x150]
00000000003cb2fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cb300	add	x0, x19, #0xd0
; ... (truncated 14 instructions)
```

### `DocumentBase::AskToScaleSettings(double)`

- **符号原名**：`__ZN12DocumentBase18AskToScaleSettingsEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：256 行

```asm
000000000001fa64	sub	sp, sp, #0xd0
000000000001fa68	stp	d9, d8, [sp, #0x80]
000000000001fa6c	stp	x24, x23, [sp, #0x90]
000000000001fa70	stp	x22, x21, [sp, #0xa0]
000000000001fa74	stp	x20, x19, [sp, #0xb0]
000000000001fa78	stp	x29, x30, [sp, #0xc0]
000000000001fa7c	add	x29, sp, #0xc0
000000000001fa80	fmov	d8, d0
000000000001fa84	mov	x19, x0
000000000001fa88	ldr	x8, [x0]
000000000001fa8c	ldr	x8, [x8, #0x1d8]
000000000001fa90	blr	x8
000000000001fa94	tbnz	w0, #0x0, 0x1fdc0
000000000001fa98	mov	x0, x19
000000000001fa9c	bl	__ZNK12DocumentBase11LassoedOnlyEv
000000000001faa0	ldr	x8, [x0]
000000000001faa4	ldr	x8, [x8, #0xa0]
000000000001faa8	blr	x8
000000000001faac	cbz	w0, 0x1fdc0
000000000001fab0	mov	x0, x19
000000000001fab4	bl	__ZNK12DocumentBase10AllObjectsEv
000000000001fab8	ldr	x8, [x0]
000000000001fabc	ldr	x8, [x8, #0x88]
000000000001fac0	blr	x8
000000000001fac4	mov	x20, x0
000000000001fac8	mov	x0, x19
000000000001facc	bl	__ZNK12DocumentBase10AllObjectsEv
000000000001fad0	mov	x21, x0
000000000001fad4	bl	__ZNK11CdSelection20RefreshCachedSplinesEv
000000000001fad8	ldr	x8, [x21, #0x50]
000000000001fadc	ldr	x22, [x8, #0x10]
000000000001fae0	mov	x0, x19
000000000001fae4	bl	__ZNK12DocumentBase10AllObjectsEv
000000000001fae8	mov	x21, x0
000000000001faec	bl	__ZNK11CdSelection21RefreshCachedPicturesEv
000000000001faf0	ldr	x8, [x21, #0x88]
000000000001faf4	ldr	x8, [x8, #0x10]
000000000001faf8	add	x8, x8, x22
000000000001fafc	cmp	x8, w20, sxtw
000000000001fb00	b.hs	0x1fdc0
000000000001fb04	adrp	x20, 1525 ; 0x614000
000000000001fb08	add	x20, x20, #0xcff ; literal pool for: ""
000000000001fb0c	add	x0, sp, #0x8
000000000001fb10	mov	x1, x20
000000000001fb14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000001fb18	sub	x0, x29, #0x58
000000000001fb1c	mov	x1, x20
000000000001fb20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000001fb24	adrp	x1, 1525 ; 0x614000
000000000001fb28	add	x1, x1, #0xcff ; literal pool for: ""
000000000001fb2c	add	x0, sp, #0x50
000000000001fb30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000001fb34	adrp	x1, 1525 ; 0x614000
000000000001fb38	add	x1, x1, #0xcff ; literal pool for: ""
000000000001fb3c	add	x0, sp, #0x38
000000000001fb40	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000001fb44	add	x2, sp, #0x8
000000000001fb48	sub	x3, x29, #0x58
000000000001fb4c	add	x4, sp, #0x50
000000000001fb50	add	x5, sp, #0x38
000000000001fb54	mov	w0, #-0x1
000000000001fb58	mov	w1, #0x278
000000000001fb5c	bl	__Z11StringAlertssRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
000000000001fb60	mov	x20, x0
000000000001fb64	ldrsb	w8, [sp, #0x4f]
000000000001fb68	tbz	w8, #0x1f, 0x1fb74
000000000001fb6c	ldr	x0, [sp, #0x38]
000000000001fb70	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001fb74	ldrsb	w8, [sp, #0x67]
000000000001fb78	tbz	w8, #0x1f, 0x1fb84
000000000001fb7c	ldr	x0, [sp, #0x50]
000000000001fb80	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001fb84	ldursb	w8, [x29, #-0x41]
000000000001fb88	tbz	w8, #0x1f, 0x1fb94
000000000001fb8c	ldur	x0, [x29, #-0x58]
000000000001fb90	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001fb94	ldrsb	w8, [sp, #0x1f]
000000000001fb98	tbz	w8, #0x1f, 0x1fba4
000000000001fb9c	ldr	x0, [sp, #0x8]
000000000001fba0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001fba4	cmp	w20, #0x1
000000000001fba8	b.ne	0x1fdc0
000000000001fbac	adrp	x21, 1773 ; 0x70c000
000000000001fbb0	add	x21, x21, #0x782
000000000001fbb4	ldrb	w8, [x21]
000000000001fbb8	cbnz	w8, 0x1fd10
000000000001fbbc	mov	w8, #0x1
000000000001fbc0	strb	w8, [x21]
000000000001fbc4	movi	d0, #0000000000000000
000000000001fbc8	fmul	d0, d8, d0
000000000001fbcc	stp	d8, d0, [sp, #0x8]
000000000001fbd0	stp	d0, d8, [sp, #0x18]
000000000001fbd4	stp	d0, d0, [sp, #0x28]
000000000001fbd8	mov	x0, x19
000000000001fbdc	bl	__ZNK12DocumentBase10AllObjectsEv
000000000001fbe0	mov	x20, x0
000000000001fbe4	bl	__ZNK11CdSelection23RefreshCachedAtomLabelsEv
000000000001fbe8	ldr	x8, [x20, #0xb0]
000000000001fbec	ldr	x22, [x8]
000000000001fbf0	mov	x0, x19
000000000001fbf4	bl	__ZNK12DocumentBase10AllObjectsEv
000000000001fbf8	mov	x20, x0
000000000001fbfc	bl	__ZNK11CdSelection23RefreshCachedAtomLabelsEv
000000000001fc00	ldr	x8, [x20, #0xb0]
000000000001fc04	add	x8, x8, #0x8
000000000001fc08	cmp	x22, x8
000000000001fc0c	b.eq	0x1fc5c
000000000001fc10	ldr	x0, [x22, #0x20]
000000000001fc14	ldr	x8, [x0]
000000000001fc18	ldr	x8, [x8, #0x2e0]
000000000001fc1c	add	x1, sp, #0x8
000000000001fc20	blr	x8
000000000001fc24	ldr	x8, [x22, #0x8]
000000000001fc28	mov	x9, x22
000000000001fc2c	cbz	x8, 0x1fc44
000000000001fc30	ldr	x9, [x8]
000000000001fc34	mov	x22, x8
000000000001fc38	mov	x8, x9
000000000001fc3c	cbnz	x9, 0x1fc30
000000000001fc40	b	0x1fbf0
000000000001fc44	ldr	x22, [x9, #0x10]
000000000001fc48	ldr	x8, [x22]
000000000001fc4c	cmp	x8, x9
000000000001fc50	mov	x9, x22
000000000001fc54	b.ne	0x1fc44
000000000001fc58	b	0x1fbf0
000000000001fc5c	mov	x0, x19
000000000001fc60	bl	__ZNK12DocumentBase10AllObjectsEv
000000000001fc64	mov	x20, x0
000000000001fc68	ldr	x8, [x0]
000000000001fc6c	ldr	x8, [x8, #0x108]
000000000001fc70	blr	x8
000000000001fc74	ldr	x8, [x20, #0x80]
000000000001fc78	ldr	x22, [x8]
000000000001fc7c	mov	x0, x19
000000000001fc80	bl	__ZNK12DocumentBase10AllObjectsEv
000000000001fc84	mov	x20, x0
000000000001fc88	ldr	x8, [x0]
000000000001fc8c	ldr	x8, [x8, #0x108]
000000000001fc90	blr	x8
000000000001fc94	ldr	x8, [x20, #0x80]
000000000001fc98	add	x8, x8, #0x8
000000000001fc9c	cmp	x22, x8
000000000001fca0	b.eq	0x1fcec
000000000001fca4	ldr	x0, [x22, #0x20]
000000000001fca8	add	x1, sp, #0x8
000000000001fcac	mov	x2, #0x0
000000000001fcb0	bl	__ZN6CDText16ResizeOneCaptionERKN2cs16MatrixTemplate2DIdEEPS3_
000000000001fcb4	ldr	x8, [x22, #0x8]
000000000001fcb8	mov	x9, x22
000000000001fcbc	cbz	x8, 0x1fcd4
000000000001fcc0	ldr	x9, [x8]
000000000001fcc4	mov	x22, x8
000000000001fcc8	mov	x8, x9
000000000001fccc	cbnz	x9, 0x1fcc0
000000000001fcd0	b	0x1fc7c
000000000001fcd4	ldr	x22, [x9, #0x10]
000000000001fcd8	ldr	x8, [x22]
000000000001fcdc	cmp	x8, x9
000000000001fce0	mov	x9, x22
000000000001fce4	b.ne	0x1fcd4
000000000001fce8	b	0x1fc7c
000000000001fcec	mov	x0, x19
000000000001fcf0	bl	__ZN12DocumentBase11GetMainPageEv
000000000001fcf4	add	x0, x0, #0x518
000000000001fcf8	bl	__ZNK12CdAllObjects18InvalidateDocumentEv
000000000001fcfc	mov	x0, x19
000000000001fd00	bl	__ZN12DocumentBase11GetMainPageEv
000000000001fd04	add	x0, x0, #0x2b8
000000000001fd08	bl	__ZNK13CdLassoedOnly18InvalidateDocumentEv
000000000001fd0c	strb	wzr, [x21]
000000000001fd10	mov	x0, x19
000000000001fd14	bl	__ZN12DocumentBase19SaveSettingsForUndoEv
000000000001fd18	mov	x0, x19
000000000001fd1c	bl	__ZNK12DocumentBase10AllObjectsEv
000000000001fd20	mov	x20, x0
000000000001fd24	bl	__ZNK11CdSelection19RefreshCachedTablesEv
000000000001fd28	ldr	x8, [x20, #0x90]
000000000001fd2c	ldr	x22, [x8]
000000000001fd30	mov	x0, x19
000000000001fd34	bl	__ZNK12DocumentBase10AllObjectsEv
000000000001fd38	mov	x20, x0
000000000001fd3c	bl	__ZNK11CdSelection19RefreshCachedTablesEv
000000000001fd40	ldr	x8, [x20, #0x90]
000000000001fd44	add	x8, x8, #0x8
000000000001fd48	cmp	x22, x8
000000000001fd4c	b.eq	0x1fdac
000000000001fd50	ldr	x0, [x22, #0x20]
000000000001fd54	fmov	d0, d8
000000000001fd58	bl	__ZN7CDTable12ScaleBordersEd
000000000001fd5c	ldr	x8, [x22, #0x8]
000000000001fd60	cbz	x8, 0x1fd74
000000000001fd64	mov	x23, x8
000000000001fd68	ldr	x8, [x8]
000000000001fd6c	cbnz	x8, 0x1fd64
000000000001fd70	b	0x1fd88
000000000001fd74	ldr	x23, [x22, #0x10]
000000000001fd78	ldr	x8, [x23]
000000000001fd7c	cmp	x8, x22
000000000001fd80	mov	x22, x23
000000000001fd84	b.ne	0x1fd74
000000000001fd88	mov	x0, x19
000000000001fd8c	bl	__ZNK12DocumentBase10AllObjectsEv
000000000001fd90	mov	x20, x0
000000000001fd94	bl	__ZNK11CdSelection19RefreshCachedTablesEv
000000000001fd98	ldr	x8, [x20, #0x90]
000000000001fd9c	add	x8, x8, #0x8
000000000001fda0	mov	x22, x23
000000000001fda4	cmp	x23, x8
000000000001fda8	b.ne	0x1fd50
000000000001fdac	add	x0, x19, #0x1a8
000000000001fdb0	fmov	d0, d8
000000000001fdb4	bl	__Z17ScaleDrawSettingsRNSt3__13mapI10CDXDatumID9CDVariantNS_4lessIS1_EENS_9allocatorINS_4pairIKS1_S2_EEEEEEd
000000000001fdb8	mov	w8, #0x1
000000000001fdbc	strb	w8, [x21]
000000000001fdc0	ldp	x29, x30, [sp, #0xc0]
000000000001fdc4	ldp	x20, x19, [sp, #0xb0]
000000000001fdc8	ldp	x22, x21, [sp, #0xa0]
000000000001fdcc	ldp	x24, x23, [sp, #0x90]
000000000001fdd0	ldp	d9, d8, [sp, #0x80]
000000000001fdd4	add	sp, sp, #0xd0
000000000001fdd8	ret
000000000001fddc	b	0x1fe54
000000000001fde0	b	0x1fe54
000000000001fde4	b	0x1fe54
000000000001fde8	mov	x19, x0
000000000001fdec	ldrsb	w8, [sp, #0x4f]
000000000001fdf0	tbz	w8, #0x1f, 0x1fe04
000000000001fdf4	ldr	x0, [sp, #0x38]
000000000001fdf8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001fdfc	b	0x1fe04
000000000001fe00	mov	x19, x0
000000000001fe04	ldrsb	w8, [sp, #0x67]
000000000001fe08	tbz	w8, #0x1f, 0x1fe1c
000000000001fe0c	ldr	x0, [sp, #0x50]
000000000001fe10	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001fe14	b	0x1fe1c
000000000001fe18	mov	x19, x0
000000000001fe1c	ldursb	w8, [x29, #-0x41]
000000000001fe20	tbz	w8, #0x1f, 0x1fe34
000000000001fe24	ldur	x0, [x29, #-0x58]
000000000001fe28	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001fe2c	b	0x1fe34
000000000001fe30	mov	x19, x0
000000000001fe34	ldrsb	w8, [sp, #0x1f]
000000000001fe38	tbz	w8, #0x1f, 0x1fe5c
000000000001fe3c	ldr	x0, [sp, #0x8]
000000000001fe40	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001fe44	b	0x1fe5c
000000000001fe48	b	0x1fe54
; ... (truncated 6 instructions)
```

### `DocumentBase::SetDocSetting(DocSettings const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, CwPrintMac*, PastePreference, cs::RectTemplate<double>*)`

- **符号原名**：`__ZN12DocumentBase13SetDocSettingERK11DocSettingsNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEP10CwPrintMac15PastePreferencePN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：251 行

```asm
00000000004b0d94	sub	sp, sp, #0x110
00000000004b0d98	stp	d9, d8, [sp, #0xa0]
00000000004b0d9c	stp	x28, x27, [sp, #0xb0]
00000000004b0da0	stp	x26, x25, [sp, #0xc0]
00000000004b0da4	stp	x24, x23, [sp, #0xd0]
00000000004b0da8	stp	x22, x21, [sp, #0xe0]
00000000004b0dac	stp	x20, x19, [sp, #0xf0]
00000000004b0db0	stp	x29, x30, [sp, #0x100]
00000000004b0db4	add	x29, sp, #0x100
00000000004b0db8	cbz	w4, 0x4b0df4
00000000004b0dbc	mov	x19, x5
00000000004b0dc0	mov	x25, x4
00000000004b0dc4	mov	x20, x3
00000000004b0dc8	mov	x24, x2
00000000004b0dcc	mov	x21, x1
00000000004b0dd0	mov	x23, x0
00000000004b0dd4	ldr	x8, [x0]
00000000004b0dd8	ldr	x8, [x8, #0x1d8]
00000000004b0ddc	blr	x8
00000000004b0de0	tbz	w0, #0x0, 0x4b0e1c
00000000004b0de4	mov	w8, #0x0
00000000004b0de8	mov	w9, #0x1
00000000004b0dec	orr	w0, w9, w8
00000000004b0df0	b	0x4b0df8
00000000004b0df4	mov	w0, #0x1
00000000004b0df8	ldp	x29, x30, [sp, #0x100]
00000000004b0dfc	ldp	x20, x19, [sp, #0xf0]
00000000004b0e00	ldp	x22, x21, [sp, #0xe0]
00000000004b0e04	ldp	x24, x23, [sp, #0xd0]
00000000004b0e08	ldp	x26, x25, [sp, #0xc0]
00000000004b0e0c	ldp	x28, x27, [sp, #0xb0]
00000000004b0e10	ldp	d9, d8, [sp, #0xa0]
00000000004b0e14	add	sp, sp, #0x110
00000000004b0e18	ret
00000000004b0e1c	ldr	x27, [x21, #0x30]!
00000000004b0e20	add	x22, x21, #0x8
00000000004b0e24	adrp	x8, 236 ; 0x59c000
00000000004b0e28	ldr	d9, [x8, #0x960]
00000000004b0e2c	cmp	x27, x22
00000000004b0e30	b.eq	0x4b0de4
00000000004b0e34	add	x26, x27, #0x28
00000000004b0e38	ldr	w8, [x27, #0x6c]
00000000004b0e3c	orr	w8, w8, #0x2
00000000004b0e40	cmp	w8, #0x6
00000000004b0e44	b.ne	0x4b0e60
00000000004b0e48	ldr	w1, [x27, #0x20]
00000000004b0e4c	mov	x0, x23
00000000004b0e50	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
00000000004b0e54	mov	x1, x26
00000000004b0e58	bl	__ZNK9CDVarianteqERKS_
00000000004b0e5c	b	0x4b0e88
00000000004b0e60	ldr	w1, [x27, #0x20]
00000000004b0e64	mov	x0, x23
00000000004b0e68	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
00000000004b0e6c	bl	__ZNK9CDVariant8AsDoubleEv
00000000004b0e70	fmov	d8, d0
00000000004b0e74	mov	x0, x26
00000000004b0e78	bl	__ZNK9CDVariant8AsDoubleEv
00000000004b0e7c	fabd	d0, d8, d0
00000000004b0e80	fcmp	d0, d9
00000000004b0e84	cset	w0, mi
00000000004b0e88	ldr	x9, [x27, #0x8]
00000000004b0e8c	cbz	x9, 0x4b0ea0
00000000004b0e90	mov	x8, x9
00000000004b0e94	ldr	x9, [x9]
00000000004b0e98	cbnz	x9, 0x4b0e90
00000000004b0e9c	b	0x4b0eb4
00000000004b0ea0	ldr	x8, [x27, #0x10]
00000000004b0ea4	ldr	x9, [x8]
00000000004b0ea8	cmp	x9, x27
00000000004b0eac	mov	x27, x8
00000000004b0eb0	b.ne	0x4b0ea0
00000000004b0eb4	mov	x27, x8
00000000004b0eb8	tbnz	w0, #0x0, 0x4b0e2c
00000000004b0ebc	cmp	w25, #0x1
00000000004b0ec0	b.eq	0x4b1070
00000000004b0ec4	cmp	w25, #0x4
00000000004b0ec8	b.ne	0x4b10c4
00000000004b0ecc	mov	x0, x23
00000000004b0ed0	bl	__ZNK12DocumentBase10AllObjectsEv
00000000004b0ed4	ldr	x8, [x0]
00000000004b0ed8	ldr	x8, [x8, #0x88]
00000000004b0edc	blr	x8
00000000004b0ee0	cbnz	w0, 0x4b10c4
00000000004b0ee4	ldrsb	w8, [x24, #0x17]
00000000004b0ee8	tbnz	w8, #0x1f, 0x4b0f00
00000000004b0eec	ldr	q0, [x24]
00000000004b0ef0	str	q0, [sp, #0x80]
00000000004b0ef4	ldr	x8, [x24, #0x10]
00000000004b0ef8	str	x8, [sp, #0x90]
00000000004b0efc	b	0x4b0f0c
00000000004b0f00	ldp	x1, x2, [x24]
00000000004b0f04	add	x0, sp, #0x80
00000000004b0f08	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004b0f0c	ldrsb	w8, [sp, #0x97]
00000000004b0f10	tbnz	w8, #0x1f, 0x4b0f1c
00000000004b0f14	cbnz	w8, 0x4b0fe8
00000000004b0f18	b	0x4b0f24
00000000004b0f1c	ldr	x8, [sp, #0x88]
00000000004b0f20	cbnz	x8, 0x4b0fe8
00000000004b0f24	adrp	x1, 356 ; 0x614000
00000000004b0f28	add	x1, x1, #0xcff ; literal pool for: ""
00000000004b0f2c	add	x0, sp, #0x50
00000000004b0f30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004b0f34	adrp	x1, 356 ; 0x614000
00000000004b0f38	add	x1, x1, #0xcff ; literal pool for: ""
00000000004b0f3c	add	x0, sp, #0x38
00000000004b0f40	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004b0f44	adrp	x1, 356 ; 0x614000
00000000004b0f48	add	x1, x1, #0xcff ; literal pool for: ""
00000000004b0f4c	add	x0, sp, #0x20
00000000004b0f50	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004b0f54	adrp	x1, 356 ; 0x614000
00000000004b0f58	add	x1, x1, #0xcff ; literal pool for: ""
00000000004b0f5c	add	x0, sp, #0x8
00000000004b0f60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004b0f64	add	x8, sp, #0x68
00000000004b0f68	add	x1, sp, #0x50
00000000004b0f6c	add	x2, sp, #0x38
00000000004b0f70	add	x3, sp, #0x20
00000000004b0f74	add	x4, sp, #0x8
00000000004b0f78	mov	w0, #0x26
00000000004b0f7c	bl	__Z14Rsrc_GetStringiRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
00000000004b0f80	ldrsb	w8, [sp, #0x97]
00000000004b0f84	tbz	w8, #0x1f, 0x4b0f90
00000000004b0f88	ldr	x0, [sp, #0x80]
00000000004b0f8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b0f90	ldur	q0, [sp, #0x68]
00000000004b0f94	str	q0, [sp, #0x80]
00000000004b0f98	ldr	x8, [sp, #0x78]
00000000004b0f9c	str	x8, [sp, #0x90]
00000000004b0fa0	strb	wzr, [sp, #0x7f]
00000000004b0fa4	strb	wzr, [sp, #0x68]
00000000004b0fa8	ldrsb	w8, [sp, #0x1f]
00000000004b0fac	tbz	w8, #0x1f, 0x4b0fb8
00000000004b0fb0	ldr	x0, [sp, #0x8]
00000000004b0fb4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b0fb8	ldrsb	w8, [sp, #0x37]
00000000004b0fbc	tbz	w8, #0x1f, 0x4b0fc8
00000000004b0fc0	ldr	x0, [sp, #0x20]
00000000004b0fc4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b0fc8	ldrsb	w8, [sp, #0x4f]
00000000004b0fcc	tbz	w8, #0x1f, 0x4b0fd8
00000000004b0fd0	ldr	x0, [sp, #0x38]
00000000004b0fd4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b0fd8	ldrsb	w8, [sp, #0x67]
00000000004b0fdc	tbz	w8, #0x1f, 0x4b0fe8
00000000004b0fe0	ldr	x0, [sp, #0x50]
00000000004b0fe4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b0fe8	ldr	x8, [x23]
00000000004b0fec	ldr	x8, [x8, #0x58]
00000000004b0ff0	mov	x0, x23
00000000004b0ff4	blr	x8
00000000004b0ff8	ldr	x8, [x23]
00000000004b0ffc	ldr	x8, [x8, #0x60]
00000000004b1000	mov	x0, x23
00000000004b1004	blr	x8
00000000004b1008	str	x0, [sp, #0x38]
00000000004b100c	add	x8, sp, #0x68
00000000004b1010	add	x0, sp, #0x38
00000000004b1014	bl	__Z20StringFromUserStringRKPK10__CFString
00000000004b1018	add	x8, sp, #0x50
00000000004b101c	mov	w0, #0x6
00000000004b1020	mov	w1, #0x1
00000000004b1024	bl	__Z22Rsrc_GetStringFromListii
00000000004b1028	add	x0, sp, #0x68
00000000004b102c	add	x1, sp, #0x80
00000000004b1030	add	x2, sp, #0x50
00000000004b1034	bl	__Z22DoChangeSettingsDialogRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_
00000000004b1038	mov	x24, x0
00000000004b103c	ldrsb	w8, [sp, #0x67]
00000000004b1040	tbz	w8, #0x1f, 0x4b104c
00000000004b1044	ldr	x0, [sp, #0x50]
00000000004b1048	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b104c	ldrsb	w8, [sp, #0x7f]
00000000004b1050	tbz	w8, #0x1f, 0x4b105c
00000000004b1054	ldr	x0, [sp, #0x68]
00000000004b1058	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b105c	ldrsb	w8, [sp, #0x97]
00000000004b1060	tbz	w8, #0x1f, 0x4b106c
00000000004b1064	ldr	x0, [sp, #0x80]
00000000004b1068	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b106c	tbz	w24, #0x0, 0x4b10c4
00000000004b1070	mov	x0, x23
00000000004b1074	bl	__ZN12DocumentBase27GetPlatformSpecificDocumentEv
00000000004b1078	mov	x23, x0
00000000004b107c	bl	__ZN12DocumentBase19SaveSettingsForUndoEv
00000000004b1080	add	x0, x23, #0x1a8
00000000004b1084	cmp	x0, x21
00000000004b1088	b.eq	0x4b1098
00000000004b108c	ldr	x1, [x21]
00000000004b1090	mov	x2, x22
00000000004b1094	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE14__assign_multiINS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEEEvT_SJ_
00000000004b1098	mov	x0, x23
00000000004b109c	mov	x1, x20
00000000004b10a0	mov	x2, x19
00000000004b10a4	bl	__Z15CopyPreferencesP11DocumentMacP10CwPrintMacPN2cs12RectTemplateIdEE
00000000004b10a8	ldr	x8, [x23]
00000000004b10ac	ldr	x8, [x8, #0x38]
00000000004b10b0	mov	x0, x23
00000000004b10b4	blr	x8
00000000004b10b8	mov	w9, #0x0
00000000004b10bc	mov	w8, #0x1
00000000004b10c0	b	0x4b0dec
00000000004b10c4	mov	w9, #0x0
00000000004b10c8	mov	w8, #0x0
00000000004b10cc	b	0x4b0dec
00000000004b10d0	mov	x19, x0
00000000004b10d4	ldrsb	w8, [sp, #0x1f]
00000000004b10d8	tbz	w8, #0x1f, 0x4b10ec
00000000004b10dc	ldr	x0, [sp, #0x8]
00000000004b10e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b10e4	b	0x4b10ec
00000000004b10e8	mov	x19, x0
00000000004b10ec	ldrsb	w8, [sp, #0x37]
00000000004b10f0	tbz	w8, #0x1f, 0x4b1104
00000000004b10f4	ldr	x0, [sp, #0x20]
00000000004b10f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b10fc	b	0x4b1104
00000000004b1100	mov	x19, x0
00000000004b1104	ldrsb	w8, [sp, #0x4f]
00000000004b1108	tbz	w8, #0x1f, 0x4b111c
00000000004b110c	ldr	x0, [sp, #0x38]
00000000004b1110	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b1114	b	0x4b111c
00000000004b1118	mov	x19, x0
00000000004b111c	ldrsb	w8, [sp, #0x67]
00000000004b1120	tbz	w8, #0x1f, 0x4b1168
00000000004b1124	ldr	x0, [sp, #0x50]
00000000004b1128	b	0x4b1158
00000000004b112c	b	0x4b1164
00000000004b1130	mov	x19, x0
00000000004b1134	ldrsb	w8, [sp, #0x67]
00000000004b1138	tbz	w8, #0x1f, 0x4b114c
00000000004b113c	ldr	x0, [sp, #0x50]
00000000004b1140	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b1144	b	0x4b114c
00000000004b1148	mov	x19, x0
00000000004b114c	ldrsb	w8, [sp, #0x7f]
00000000004b1150	tbz	w8, #0x1f, 0x4b1168
00000000004b1154	ldr	x0, [sp, #0x68]
00000000004b1158	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b115c	b	0x4b1168
00000000004b1160	b	0x4b1164
00000000004b1164	mov	x19, x0
00000000004b1168	ldrsb	w8, [sp, #0x97]
00000000004b116c	tbz	w8, #0x1f, 0x4b1178
00000000004b1170	ldr	x0, [sp, #0x80]
00000000004b1174	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b1178	mov	x0, x19
; ... (truncated 1 instructions)
```

### `DocumentBase::Init()`

- **符号原名**：`__ZN12DocumentBase4InitEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：230 行

```asm
00000000003caa84	sub	sp, sp, #0xf0
00000000003caa88	stp	x24, x23, [sp, #0xb0]
00000000003caa8c	stp	x22, x21, [sp, #0xc0]
00000000003caa90	stp	x20, x19, [sp, #0xd0]
00000000003caa94	stp	x29, x30, [sp, #0xe0]
00000000003caa98	add	x29, sp, #0xe0
00000000003caa9c	mov	x20, x0
00000000003caaa0	adrp	x8, 688 ; 0x67a000
00000000003caaa4	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003caaa8	ldr	x8, [x8]
00000000003caaac	stur	x8, [x29, #-0x38]
00000000003caab0	add	x19, sp, #0x20
00000000003caab4	add	x0, sp, #0x20
00000000003caab8	bl	__ZN11DocSettingsC1Ev
00000000003caabc	add	x0, sp, #0x20
00000000003caac0	bl	__ZN11DocSettings20ApplyDefaultSettingsEv
00000000003caac4	add	x19, x19, #0x30
00000000003caac8	add	x0, x20, #0x1a8
00000000003caacc	cmp	x0, x19
00000000003caad0	b.eq	0x3caae4
00000000003caad4	ldr	x1, [sp, #0x50]
00000000003caad8	add	x8, sp, #0x20
00000000003caadc	add	x2, x8, #0x38
00000000003caae0	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE14__assign_multiINS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEEEvT_SJ_
00000000003caae4	ldp	q0, q1, [sp, #0x30]
00000000003caae8	stur	q0, [x20, #0x18]
00000000003caaec	stur	q1, [x20, #0x28]
00000000003caaf0	mov	w0, #0x1758
00000000003caaf4	bl	0x5759bc ; symbol stub for: __Znwm
00000000003caaf8	mov	x21, x0
00000000003caafc	adrp	x1, 730 ; 0x6a4000
00000000003cab00	add	x1, x1, #0x700
00000000003cab04	adrp	x2, 721 ; 0x69b000
00000000003cab08	add	x2, x2, #0x4d8
00000000003cab0c	mov	x0, x20
00000000003cab10	mov	x3, #0x0
00000000003cab14	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003cab18	mov	x1, x0
00000000003cab1c	mov	x0, x21
00000000003cab20	mov	x2, #0x0
00000000003cab24	bl	__ZN4PageC1EP11DocumentMacP7CDTable
00000000003cab28	ldp	x10, x8, [x20, #0x190]
00000000003cab2c	cmp	x10, x8
00000000003cab30	b.hs	0x3cab40
00000000003cab34	str	x21, [x10], #0x8
00000000003cab38	str	x10, [x20, #0x190]
00000000003cab3c	b	0x3cabd0
00000000003cab40	add	x22, x20, #0x188
00000000003cab44	ldr	x9, [x22]
00000000003cab48	sub	x10, x10, x9
00000000003cab4c	asr	x23, x10, #3
00000000003cab50	add	x10, x23, #0x1
00000000003cab54	lsr	x11, x10, #61
00000000003cab58	cbnz	x11, 0x3cad94
00000000003cab5c	mov	x11, #0x7ffffffffffffff8
00000000003cab60	sub	x8, x8, x9
00000000003cab64	asr	x9, x8, #2
00000000003cab68	cmp	x9, x10
00000000003cab6c	csel	x9, x9, x10, hi
00000000003cab70	cmp	x8, x11
00000000003cab74	mov	x8, #0x1fffffffffffffff
00000000003cab78	csel	x1, x9, x8, lo
00000000003cab7c	cbz	x1, 0x3cab8c
00000000003cab80	add	x0, x20, #0x198
00000000003cab84	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP4PageEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003cab88	b	0x3cab90
00000000003cab8c	mov	x0, #0x0
00000000003cab90	add	x9, x0, x23, lsl #3
00000000003cab94	add	x8, x0, x1, lsl #3
00000000003cab98	mov	x10, x9
00000000003cab9c	str	x21, [x10], #0x8
00000000003caba0	ldp	x11, x0, [x20, #0x188]
00000000003caba4	cmp	x0, x11
00000000003caba8	b.eq	0x3cabc0
00000000003cabac	ldr	x12, [x0, #-0x8]!
00000000003cabb0	str	x12, [x9, #-0x8]!
00000000003cabb4	cmp	x0, x11
00000000003cabb8	b.ne	0x3cabac
00000000003cabbc	ldr	x0, [x22]
00000000003cabc0	stp	x9, x10, [x20, #0x188]
00000000003cabc4	str	x8, [x20, #0x198]
00000000003cabc8	cbz	x0, 0x3cabd0
00000000003cabcc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cabd0	str	wzr, [x20, #0xc]
00000000003cabd4	mov	x8, #0x3ff0000000000000
00000000003cabd8	str	x8, [x20, #0x10]
00000000003cabdc	mov	w0, #0xb8
00000000003cabe0	bl	0x5759bc ; symbol stub for: __Znwm
00000000003cabe4	mov	x21, x0
00000000003cabe8	bl	__ZN6CwFileC1Ev
00000000003cabec	str	x21, [x20, #0x280]
00000000003cabf0	ldr	x8, [x20]
00000000003cabf4	ldr	x8, [x8, #0x20]
00000000003cabf8	mov	x0, x20
00000000003cabfc	mov	x1, #0x0
00000000003cac00	blr	x8
00000000003cac04	bl	0x5747f8 ; symbol stub for: __ZN7TimeRec11CurrentTimeEv
00000000003cac08	add	x8, x20, #0x1e4
00000000003cac0c	str	d0, [x20, #0x68]
00000000003cac10	movi.2d	v0, #0000000000000000
00000000003cac14	str	d0, [x8, #0x228]
00000000003cac18	movi.2d	v0, #0xffffffffffffffff
00000000003cac1c	str	d0, [x8]
00000000003cac20	mov	x8, #-0x1
00000000003cac24	stp	x8, x8, [x20, #0x1f0]
00000000003cac28	adrp	x1, 730 ; 0x6a4000
00000000003cac2c	add	x1, x1, #0x700
00000000003cac30	adrp	x2, 721 ; 0x69b000
00000000003cac34	add	x2, x2, #0x4d8
00000000003cac38	mov	x0, x20
00000000003cac3c	mov	x3, #0x0
00000000003cac40	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003cac44	str	x0, [sp, #0x8]
00000000003cac48	add	x21, sp, #0x10
00000000003cac4c	add	x8, sp, #0x10
00000000003cac50	add	x0, sp, #0x8
00000000003cac54	bl	__ZN5boost11make_sharedI20HotkeyHandlerDesktopJKNS_17reference_wrapperI11DocumentMacEEEEENS_6detail15sp_if_not_arrayIT_E4typeEDpOT0_
00000000003cac58	sub	x22, x29, #0x58
00000000003cac5c	add	x0, x22, #0x8
00000000003cac60	add	x21, x21, #0x8
00000000003cac64	ldp	x8, x9, [sp, #0x10]
00000000003cac68	stp	xzr, xzr, [sp, #0x10]
00000000003cac6c	ldr	x10, [x20, #0x300]
00000000003cac70	str	x8, [x20, #0x300]
00000000003cac74	ldr	x8, [x20, #0x308]
00000000003cac78	str	x9, [x20, #0x308]
00000000003cac7c	stp	x10, x8, [x29, #-0x58]
00000000003cac80	bl	__ZN5boost6detail12shared_countD2Ev
00000000003cac84	mov	x0, x21
00000000003cac88	bl	__ZN5boost6detail12shared_countD2Ev
00000000003cac8c	ldr	w8, [x20, #0x2f8]
00000000003cac90	tbnz	w8, #0x1f, 0x3cacac
00000000003cac94	ldp	x9, x10, [x20, #0x188]
00000000003cac98	sub	x10, x10, x9
00000000003cac9c	cmp	x8, x10, asr #3
00000000003caca0	b.hs	0x3cacac
00000000003caca4	ldr	x0, [x9, x8, lsl #3]
00000000003caca8	b	0x3cacb0
00000000003cacac	mov	x0, #0x0
00000000003cacb0	adrp	x8, 730 ; 0x6a4000
00000000003cacb4	add	x8, x8, #0xb30
00000000003cacb8	stp	x8, x20, [x29, #-0x58]
00000000003cacbc	stur	x22, [x29, #-0x40]
00000000003cacc0	add	x8, sp, #0x10
00000000003cacc4	sub	x1, x29, #0x58
00000000003cacc8	bl	__ZN4Page26SubscribeToChemistryChangeERKNSt3__18functionIFvvEEE
00000000003caccc	add	x0, x20, #0x478
00000000003cacd0	add	x1, sp, #0x10
00000000003cacd4	bl	0x5737fc ; symbol stub for: __ZN12SubscriptionaSERKS_
00000000003cacd8	add	x0, sp, #0x10
00000000003cacdc	bl	0x5737f0 ; symbol stub for: __ZN12SubscriptionD1Ev
00000000003cace0	ldur	x0, [x29, #-0x40]
00000000003cace4	sub	x8, x29, #0x58
00000000003cace8	cmp	x0, x8
00000000003cacec	b.eq	0x3cacfc
00000000003cacf0	cbz	x0, 0x3cad10
00000000003cacf4	mov	w8, #0x5
00000000003cacf8	b	0x3cad04
00000000003cacfc	mov	w8, #0x4
00000000003cad00	sub	x0, x29, #0x58
00000000003cad04	ldr	x9, [x0]
00000000003cad08	ldr	x8, [x9, x8, lsl #3]
00000000003cad0c	blr	x8
00000000003cad10	add	x8, sp, #0x20
00000000003cad14	add	x8, x8, #0x48
00000000003cad18	stur	x8, [x29, #-0x58]
00000000003cad1c	sub	x0, x29, #0x58
00000000003cad20	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003cad24	ldr	x1, [sp, #0x58]
00000000003cad28	mov	x0, x19
00000000003cad2c	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000003cad30	ldr	x19, [sp, #0x28]
00000000003cad34	cbz	x19, 0x3cad60
00000000003cad38	add	x8, x19, #0x8
00000000003cad3c	mov	x9, #-0x1
00000000003cad40	ldaddal	x9, x8, [x8]
00000000003cad44	cbnz	x8, 0x3cad60
00000000003cad48	ldr	x8, [x19]
00000000003cad4c	ldr	x8, [x8, #0x10]
00000000003cad50	mov	x0, x19
00000000003cad54	blr	x8
00000000003cad58	mov	x0, x19
00000000003cad5c	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000003cad60	ldur	x8, [x29, #-0x38]
00000000003cad64	adrp	x9, 688 ; 0x67a000
00000000003cad68	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003cad6c	ldr	x9, [x9]
00000000003cad70	cmp	x9, x8
00000000003cad74	b.ne	0x3cad90
00000000003cad78	ldp	x29, x30, [sp, #0xe0]
00000000003cad7c	ldp	x20, x19, [sp, #0xd0]
00000000003cad80	ldp	x22, x21, [sp, #0xc0]
00000000003cad84	ldp	x24, x23, [sp, #0xb0]
00000000003cad88	add	sp, sp, #0xf0
00000000003cad8c	ret
00000000003cad90	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000003cad94	mov	x0, x22
00000000003cad98	bl	__ZNKSt3__16vectorIP4PageNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000003cad9c	brk	#0x1
00000000003cada0	mov	x19, x0
00000000003cada4	add	x0, sp, #0x10
00000000003cada8	bl	0x5737f0 ; symbol stub for: __ZN12SubscriptionD1Ev
00000000003cadac	b	0x3cadb4
00000000003cadb0	mov	x19, x0
00000000003cadb4	ldur	x0, [x29, #-0x40]
00000000003cadb8	sub	x8, x29, #0x58
00000000003cadbc	cmp	x0, x8
00000000003cadc0	b.ne	0x3cadd0
00000000003cadc4	mov	w8, #0x4
00000000003cadc8	sub	x0, x29, #0x58
00000000003cadcc	b	0x3cadd8
00000000003cadd0	cbz	x0, 0x3cae0c
00000000003cadd4	mov	w8, #0x5
00000000003cadd8	ldr	x9, [x0]
00000000003caddc	ldr	x8, [x9, x8, lsl #3]
00000000003cade0	blr	x8
00000000003cade4	b	0x3cae0c
00000000003cade8	b	0x3cae08
00000000003cadec	b	0x3cae08
00000000003cadf0	b	0x3cadf4
00000000003cadf4	mov	x19, x0
00000000003cadf8	mov	x0, x21
00000000003cadfc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cae00	b	0x3cae0c
00000000003cae04	b	0x3cae08
00000000003cae08	mov	x19, x0
00000000003cae0c	add	x0, sp, #0x20
00000000003cae10	bl	__ZN11DocSettingsD1Ev
00000000003cae14	mov	x0, x19
00000000003cae18	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentBase::DoZoomWithoutCenter(double, bool)`

- **符号原名**：`__ZN12DocumentBase19DoZoomWithoutCenterEdb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：230 行

```asm
00000000003d1384	sub	sp, sp, #0xf0
00000000003d1388	stp	d13, d12, [sp, #0x60]
00000000003d138c	stp	d11, d10, [sp, #0x70]
00000000003d1390	stp	d9, d8, [sp, #0x80]
00000000003d1394	stp	x28, x27, [sp, #0x90]
00000000003d1398	stp	x26, x25, [sp, #0xa0]
00000000003d139c	stp	x24, x23, [sp, #0xb0]
00000000003d13a0	stp	x22, x21, [sp, #0xc0]
00000000003d13a4	stp	x20, x19, [sp, #0xd0]
00000000003d13a8	stp	x29, x30, [sp, #0xe0]
00000000003d13ac	add	x29, sp, #0xe0
00000000003d13b0	fmov	d8, d0
00000000003d13b4	ldr	w8, [x0, #0x2f8]
00000000003d13b8	ldr	x9, [x0, #0x188]
00000000003d13bc	ldr	x8, [x9, x8, lsl #3]
00000000003d13c0	ldr	x8, [x8, #0x2b0]
00000000003d13c4	ldr	d0, [x8, #0x8]
00000000003d13c8	fcmp	d0, d8
00000000003d13cc	b.eq	0x3d16c8
00000000003d13d0	mov	x19, x0
00000000003d13d4	str	w1, [sp, #0x4]
00000000003d13d8	ldr	x0, [x0, #0x268]
00000000003d13dc	ldr	x8, [x0]
00000000003d13e0	ldr	x9, [x8, #0x3a0]
00000000003d13e4	add	x8, sp, #0x50
00000000003d13e8	blr	x9
00000000003d13ec	ldr	w8, [x19, #0x2f8]
00000000003d13f0	ldr	x9, [x19, #0x188]
00000000003d13f4	ldr	x0, [x9, x8, lsl #3]
00000000003d13f8	ldp	w8, w9, [sp, #0x50]
00000000003d13fc	scvtf	d0, w8
00000000003d1400	ldr	x8, [x0, #0x2b0]
00000000003d1404	ldr	d1, [x8, #0x8]
00000000003d1408	ldp	d2, d3, [x8, #0x20]
00000000003d140c	fmadd	d0, d0, d1, d2
00000000003d1410	scvtf	d2, w9
00000000003d1414	fmadd	d1, d2, d1, d3
00000000003d1418	stp	d0, d1, [sp, #0x38]
00000000003d141c	str	xzr, [sp, #0x48]
00000000003d1420	add	x1, sp, #0x38
00000000003d1424	mov	x2, #0x0
00000000003d1428	bl	__ZNK4Page10FindObjectERKN2cs15PointTemplate3DIdEEPK8CDObject
00000000003d142c	ldr	x21, [x19, #0x268]
00000000003d1430	cbz	x0, 0x3d1440
00000000003d1434	mov	x0, x19
00000000003d1438	mov	x1, #0x0
00000000003d143c	bl	__ZN12DocumentBase15UpdateObjectHitEP8CDObject
00000000003d1440	ldr	x8, [x19]
00000000003d1444	ldr	x9, [x8, #0x70]
00000000003d1448	add	x8, sp, #0x28
00000000003d144c	mov	x0, x19
00000000003d1450	blr	x9
00000000003d1454	ldr	w28, [x19, #0x2f8]
00000000003d1458	ldr	x20, [x19, #0x188]
00000000003d145c	ldr	x8, [x20, x28, lsl #3]
00000000003d1460	ldr	x8, [x8, #0x2b0]
00000000003d1464	ldp	w26, w24, [sp, #0x28]
00000000003d1468	ldp	w27, w25, [sp, #0x30]
00000000003d146c	ldr	d9, [x8, #0x8]
00000000003d1470	ldp	d11, d10, [x8, #0x20]
00000000003d1474	mov	w0, #0x40
00000000003d1478	bl	0x5759bc ; symbol stub for: __Znwm
00000000003d147c	mov	x22, x0
00000000003d1480	adrp	x1, 723 ; 0x6a4000
00000000003d1484	add	x1, x1, #0x700
00000000003d1488	adrp	x2, 714 ; 0x69b000
00000000003d148c	add	x2, x2, #0x4d8
00000000003d1490	mov	x0, x19
00000000003d1494	mov	x3, #0x0
00000000003d1498	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003d149c	mov	x23, x0
00000000003d14a0	ldr	x8, [x20, x28, lsl #3]
00000000003d14a4	ldr	x8, [x8, #0x2b0]
00000000003d14a8	ldr	d12, [x8, #0x8]
00000000003d14ac	mov	x0, x22
00000000003d14b0	mov	x1, x23
00000000003d14b4	mov	w2, #0xe3
00000000003d14b8	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003d14bc	add	w8, w27, w26
00000000003d14c0	cmp	w8, #0x0
00000000003d14c4	cinc	w8, w8, lt
00000000003d14c8	asr	w8, w8, #1
00000000003d14cc	add	w9, w25, w24
00000000003d14d0	cmp	w9, #0x0
00000000003d14d4	cinc	w9, w9, lt
00000000003d14d8	asr	w9, w9, #1
00000000003d14dc	scvtf	d0, w9
00000000003d14e0	fmadd	d0, d0, d9, d11
00000000003d14e4	scvtf	d1, w8
00000000003d14e8	adrp	x8, 732 ; 0x6ad000
00000000003d14ec	add	x8, x8, #0xf8
00000000003d14f0	add	x8, x8, #0x10
00000000003d14f4	str	x8, [x22]
00000000003d14f8	str	x23, [x22, #0x18]
00000000003d14fc	stp	d12, d0, [x22, #0x20]
00000000003d1500	fmadd	d0, d1, d9, d10
00000000003d1504	str	d0, [x22, #0x30]
00000000003d1508	str	xzr, [x22, #0x38]
00000000003d150c	mov	x0, x19
00000000003d1510	mov	x1, x22
00000000003d1514	mov	w2, #0x1
00000000003d1518	bl	__ZN12DocumentBase12UndoByObjectEP11UndoCommandb
00000000003d151c	ldr	w8, [x19, #0x2f8]
00000000003d1520	tbnz	w8, #0x1f, 0x3d153c
00000000003d1524	ldp	x9, x10, [x19, #0x188]
00000000003d1528	sub	x10, x10, x9
00000000003d152c	cmp	x8, x10, asr #3
00000000003d1530	b.hs	0x3d153c
00000000003d1534	ldr	x0, [x9, x8, lsl #3]
00000000003d1538	b	0x3d1540
00000000003d153c	mov	x0, #0x0
00000000003d1540	fmov	d0, d8
00000000003d1544	bl	__ZN4Page11ChangeScaleEd
00000000003d1548	ldr	w8, [x19, #0x2f8]
00000000003d154c	tbnz	w8, #0x1f, 0x3d1568
00000000003d1550	ldp	x9, x10, [x19, #0x188]
00000000003d1554	sub	x10, x10, x9
00000000003d1558	cmp	x8, x10, asr #3
00000000003d155c	b.hs	0x3d1568
00000000003d1560	ldr	x8, [x9, x8, lsl #3]
00000000003d1564	b	0x3d156c
00000000003d1568	mov	x8, #0x0
00000000003d156c	add	x0, x8, #0xa40
00000000003d1570	bl	__ZNK11CdSelection6GetTerEv
00000000003d1574	cbz	x0, 0x3d15b0
00000000003d1578	ldr	w8, [x19, #0x2f8]
00000000003d157c	tbnz	w8, #0x1f, 0x3d1598
00000000003d1580	ldp	x9, x10, [x19, #0x188]
00000000003d1584	sub	x10, x10, x9
00000000003d1588	cmp	x8, x10, asr #3
00000000003d158c	b.hs	0x3d1598
00000000003d1590	ldr	x8, [x9, x8, lsl #3]
00000000003d1594	b	0x3d159c
00000000003d1598	mov	x8, #0x0
00000000003d159c	add	x0, x8, #0xa40
00000000003d15a0	bl	__ZNK11CdSelection6GetTerEv
00000000003d15a4	ldr	x8, [x0]
00000000003d15a8	ldr	x8, [x8, #0xe0]
00000000003d15ac	blr	x8
00000000003d15b0	mov	x0, x19
00000000003d15b4	bl	__ZN12DocumentBase13EndRecordUndoEv
00000000003d15b8	ldr	x8, [x21]
00000000003d15bc	ldr	x9, [x8, #0x3a0]
00000000003d15c0	add	x8, sp, #0x8
00000000003d15c4	mov	x0, x21
00000000003d15c8	blr	x9
00000000003d15cc	ldr	w8, [sp, #0x8]
00000000003d15d0	str	w8, [sp, #0x50]
00000000003d15d4	ldur	d0, [sp, #0xc]
00000000003d15d8	stur	d0, [sp, #0x54]
00000000003d15dc	ldr	w9, [x19, #0x2f8]
00000000003d15e0	ldr	x10, [x19, #0x188]
00000000003d15e4	ldr	x0, [x10, x9, lsl #3]
00000000003d15e8	scvtf	d1, w8
00000000003d15ec	ldr	x8, [x0, #0x2b0]
00000000003d15f0	ldr	d2, [x8, #0x8]
00000000003d15f4	ldp	d3, d4, [x8, #0x20]
00000000003d15f8	fmadd	d1, d1, d2, d3
00000000003d15fc	fmov	w8, s0
00000000003d1600	scvtf	d0, w8
00000000003d1604	fmadd	d0, d0, d2, d4
00000000003d1608	stp	d1, d0, [sp, #0x38]
00000000003d160c	str	xzr, [sp, #0x48]
00000000003d1610	add	x1, sp, #0x38
00000000003d1614	mov	x2, #0x0
00000000003d1618	bl	__ZNK4Page10FindObjectERKN2cs15PointTemplate3DIdEEPK8CDObject
00000000003d161c	cbz	x0, 0x3d166c
00000000003d1620	mov	x21, x0
00000000003d1624	ldr	x8, [x0]
00000000003d1628	ldr	x8, [x8, #0x2c0]
00000000003d162c	add	x1, sp, #0x38
00000000003d1630	blr	x8
00000000003d1634	mov	x1, x0
00000000003d1638	add	x0, sp, #0x8
00000000003d163c	bl	__ZN8SubIndexC2Ei
00000000003d1640	ldr	x8, [x21]
00000000003d1644	ldr	x8, [x8, #0x78]
00000000003d1648	add	x1, sp, #0x8
00000000003d164c	mov	x0, x21
00000000003d1650	blr	x8
00000000003d1654	ldr	x1, [sp, #0x10]
00000000003d1658	add	x0, sp, #0x8
00000000003d165c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000003d1660	mov	x0, x19
00000000003d1664	mov	x1, x21
00000000003d1668	bl	__ZN12DocumentBase15UpdateObjectHitEP8CDObject
00000000003d166c	ldr	w8, [x19, #0x2f8]
00000000003d1670	tbnz	w8, #0x1f, 0x3d1690
00000000003d1674	ldp	x9, x10, [x19, #0x188]
00000000003d1678	sub	x10, x10, x9
00000000003d167c	cmp	x8, x10, asr #3
00000000003d1680	ldr	w20, [sp, #0x4]
00000000003d1684	b.hs	0x3d169c
00000000003d1688	ldr	x8, [x9, x8, lsl #3]
00000000003d168c	b	0x3d16a0
00000000003d1690	mov	x8, #0x0
00000000003d1694	ldr	w20, [sp, #0x4]
00000000003d1698	b	0x3d16a0
00000000003d169c	mov	x8, #0x0
00000000003d16a0	add	x0, x8, #0x518
00000000003d16a4	bl	__ZNK12CdAllObjects18InvalidateDocumentEv
00000000003d16a8	cbz	w20, 0x3d16bc
00000000003d16ac	ldr	x8, [x19]
00000000003d16b0	ldr	x8, [x8, #0x200]
00000000003d16b4	mov	x0, x19
00000000003d16b8	blr	x8
00000000003d16bc	mov	x0, x19
00000000003d16c0	fmov	d0, d8
00000000003d16c4	bl	__ZN12DocumentBase15SetSelectedZoomEd
00000000003d16c8	ldp	x29, x30, [sp, #0xe0]
00000000003d16cc	ldp	x20, x19, [sp, #0xd0]
00000000003d16d0	ldp	x22, x21, [sp, #0xc0]
00000000003d16d4	ldp	x24, x23, [sp, #0xb0]
00000000003d16d8	ldp	x26, x25, [sp, #0xa0]
00000000003d16dc	ldp	x28, x27, [sp, #0x90]
00000000003d16e0	ldp	d9, d8, [sp, #0x80]
00000000003d16e4	ldp	d11, d10, [sp, #0x70]
00000000003d16e8	ldp	d13, d12, [sp, #0x60]
00000000003d16ec	add	sp, sp, #0xf0
00000000003d16f0	ret
00000000003d16f4	mov	x19, x0
00000000003d16f8	ldr	x1, [sp, #0x10]
00000000003d16fc	add	x0, sp, #0x8
00000000003d1700	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000003d1704	b	0x3d1714
00000000003d1708	mov	x19, x0
00000000003d170c	mov	x0, x22
00000000003d1710	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d1714	mov	x0, x19
00000000003d1718	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentBase::AskForComment()`

- **符号原名**：`__ZN12DocumentBase13AskForCommentEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：225 行

```asm
000000000008efa4	sub	sp, sp, #0x140
000000000008efa8	stp	x28, x27, [sp, #0x110]
000000000008efac	stp	x20, x19, [sp, #0x120]
000000000008efb0	stp	x29, x30, [sp, #0x130]
000000000008efb4	add	x29, sp, #0x130
000000000008efb8	mov	x19, x0
000000000008efbc	adrp	x1, 1414 ; 0x614000
000000000008efc0	add	x1, x1, #0xcff ; literal pool for: ""
000000000008efc4	sub	x0, x29, #0x68
000000000008efc8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000008efcc	adrp	x1, 1414 ; 0x614000
000000000008efd0	add	x1, x1, #0xcff ; literal pool for: ""
000000000008efd4	sub	x0, x29, #0x80
000000000008efd8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000008efdc	adrp	x1, 1414 ; 0x614000
000000000008efe0	add	x1, x1, #0xcff ; literal pool for: ""
000000000008efe4	add	x0, sp, #0x98
000000000008efe8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000008efec	adrp	x1, 1414 ; 0x614000
000000000008eff0	add	x1, x1, #0xcff ; literal pool for: ""
000000000008eff4	add	x0, sp, #0x80
000000000008eff8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000008effc	sub	x8, x29, #0x50
000000000008f000	sub	x1, x29, #0x68
000000000008f004	sub	x2, x29, #0x80
000000000008f008	add	x3, sp, #0x98
000000000008f00c	add	x4, sp, #0x80
000000000008f010	mov	w0, #0x232
000000000008f014	bl	__Z14Rsrc_GetStringiRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
000000000008f018	adrp	x1, 1413 ; 0x614000
000000000008f01c	add	x1, x1, #0xcff ; literal pool for: ""
000000000008f020	add	x0, sp, #0x50
000000000008f024	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000008f028	adrp	x1, 1413 ; 0x614000
000000000008f02c	add	x1, x1, #0xcff ; literal pool for: ""
000000000008f030	add	x0, sp, #0x38
000000000008f034	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000008f038	adrp	x1, 1413 ; 0x614000
000000000008f03c	add	x1, x1, #0xcff ; literal pool for: ""
000000000008f040	add	x0, sp, #0x20
000000000008f044	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000008f048	adrp	x1, 1413 ; 0x614000
000000000008f04c	add	x1, x1, #0xcff ; literal pool for: ""
000000000008f050	add	x0, sp, #0x8
000000000008f054	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000008f058	add	x8, sp, #0x68
000000000008f05c	add	x1, sp, #0x50
000000000008f060	add	x2, sp, #0x38
000000000008f064	add	x3, sp, #0x20
000000000008f068	add	x4, sp, #0x8
000000000008f06c	mov	w0, #0x233
000000000008f070	bl	__Z14Rsrc_GetStringiRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
000000000008f074	add	x20, x19, #0x2a8
000000000008f078	sub	x8, x29, #0x38
000000000008f07c	sub	x1, x29, #0x50
000000000008f080	add	x2, sp, #0x68
000000000008f084	mov	x0, x20
000000000008f088	bl	__Z14GetInputStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_
000000000008f08c	ldrsb	w8, [x19, #0x2bf]
000000000008f090	tbz	w8, #0x1f, 0x8f09c
000000000008f094	ldr	x0, [x20]
000000000008f098	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f09c	ldur	q0, [x29, #-0x38]
000000000008f0a0	str	q0, [x20]
000000000008f0a4	ldur	x8, [x29, #-0x28]
000000000008f0a8	str	x8, [x20, #0x10]
000000000008f0ac	sturb	wzr, [x29, #-0x21]
000000000008f0b0	sturb	wzr, [x29, #-0x38]
000000000008f0b4	ldrsb	w8, [sp, #0x7f]
000000000008f0b8	tbz	w8, #0x1f, 0x8f0c4
000000000008f0bc	ldr	x0, [sp, #0x68]
000000000008f0c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f0c4	ldrsb	w8, [sp, #0x1f]
000000000008f0c8	tbz	w8, #0x1f, 0x8f0d4
000000000008f0cc	ldr	x0, [sp, #0x8]
000000000008f0d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f0d4	ldrsb	w8, [sp, #0x37]
000000000008f0d8	tbz	w8, #0x1f, 0x8f0e4
000000000008f0dc	ldr	x0, [sp, #0x20]
000000000008f0e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f0e4	ldrsb	w8, [sp, #0x4f]
000000000008f0e8	tbz	w8, #0x1f, 0x8f0f4
000000000008f0ec	ldr	x0, [sp, #0x38]
000000000008f0f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f0f4	ldrsb	w8, [sp, #0x67]
000000000008f0f8	tbz	w8, #0x1f, 0x8f104
000000000008f0fc	ldr	x0, [sp, #0x50]
000000000008f100	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f104	ldursb	w8, [x29, #-0x39]
000000000008f108	tbz	w8, #0x1f, 0x8f114
000000000008f10c	ldur	x0, [x29, #-0x50]
000000000008f110	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f114	ldrsb	w8, [sp, #0x97]
000000000008f118	tbz	w8, #0x1f, 0x8f124
000000000008f11c	ldr	x0, [sp, #0x80]
000000000008f120	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f124	ldrsb	w8, [sp, #0xaf]
000000000008f128	tbz	w8, #0x1f, 0x8f134
000000000008f12c	ldr	x0, [sp, #0x98]
000000000008f130	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f134	ldursb	w8, [x29, #-0x69]
000000000008f138	tbz	w8, #0x1f, 0x8f144
000000000008f13c	ldur	x0, [x29, #-0x80]
000000000008f140	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f144	ldursb	w8, [x29, #-0x51]
000000000008f148	tbz	w8, #0x1f, 0x8f154
000000000008f14c	ldur	x0, [x29, #-0x68]
000000000008f150	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f154	mov	w19, #0x0
000000000008f158	sxth	w0, w19
000000000008f15c	ldp	x29, x30, [sp, #0x130]
000000000008f160	ldp	x20, x19, [sp, #0x120]
000000000008f164	ldp	x28, x27, [sp, #0x110]
000000000008f168	add	sp, sp, #0x140
000000000008f16c	ret
000000000008f170	mov	x19, x1
000000000008f174	mov	x20, x0
000000000008f178	ldrsb	w8, [sp, #0x7f]
000000000008f17c	tbz	w8, #0x1f, 0x8f194
000000000008f180	ldr	x0, [sp, #0x68]
000000000008f184	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f188	b	0x8f194
000000000008f18c	mov	x19, x1
000000000008f190	mov	x20, x0
000000000008f194	ldrsb	w8, [sp, #0x1f]
000000000008f198	tbz	w8, #0x1f, 0x8f1b0
000000000008f19c	ldr	x0, [sp, #0x8]
000000000008f1a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f1a4	b	0x8f1b0
000000000008f1a8	mov	x19, x1
000000000008f1ac	mov	x20, x0
000000000008f1b0	ldrsb	w8, [sp, #0x37]
000000000008f1b4	tbz	w8, #0x1f, 0x8f1cc
000000000008f1b8	ldr	x0, [sp, #0x20]
000000000008f1bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f1c0	b	0x8f1cc
000000000008f1c4	mov	x19, x1
000000000008f1c8	mov	x20, x0
000000000008f1cc	ldrsb	w8, [sp, #0x4f]
000000000008f1d0	tbz	w8, #0x1f, 0x8f1e8
000000000008f1d4	ldr	x0, [sp, #0x38]
000000000008f1d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f1dc	b	0x8f1e8
000000000008f1e0	mov	x19, x1
000000000008f1e4	mov	x20, x0
000000000008f1e8	ldrsb	w8, [sp, #0x67]
000000000008f1ec	tbz	w8, #0x1f, 0x8f204
000000000008f1f0	ldr	x0, [sp, #0x50]
000000000008f1f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f1f8	b	0x8f204
000000000008f1fc	mov	x19, x1
000000000008f200	mov	x20, x0
000000000008f204	ldursb	w8, [x29, #-0x39]
000000000008f208	tbz	w8, #0x1f, 0x8f220
000000000008f20c	ldur	x0, [x29, #-0x50]
000000000008f210	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f214	b	0x8f220
000000000008f218	mov	x19, x1
000000000008f21c	mov	x20, x0
000000000008f220	ldrsb	w8, [sp, #0x97]
000000000008f224	tbz	w8, #0x1f, 0x8f23c
000000000008f228	ldr	x0, [sp, #0x80]
000000000008f22c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f230	b	0x8f23c
000000000008f234	mov	x19, x1
000000000008f238	mov	x20, x0
000000000008f23c	ldrsb	w8, [sp, #0xaf]
000000000008f240	tbz	w8, #0x1f, 0x8f258
000000000008f244	ldr	x0, [sp, #0x98]
000000000008f248	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f24c	b	0x8f258
000000000008f250	mov	x19, x1
000000000008f254	mov	x20, x0
000000000008f258	ldursb	w8, [x29, #-0x69]
000000000008f25c	tbz	w8, #0x1f, 0x8f274
000000000008f260	ldur	x0, [x29, #-0x80]
000000000008f264	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f268	b	0x8f274
000000000008f26c	mov	x19, x1
000000000008f270	mov	x20, x0
000000000008f274	ldursb	w8, [x29, #-0x51]
000000000008f278	tbz	w8, #0x1f, 0x8f290
000000000008f27c	ldur	x0, [x29, #-0x68]
000000000008f280	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f284	b	0x8f290
000000000008f288	mov	x19, x1
000000000008f28c	mov	x20, x0
000000000008f290	mov	x0, x20
000000000008f294	cmp	w19, #0x3
000000000008f298	b.ne	0x8f2a8
000000000008f29c	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000008f2a0	ldrh	w19, [x0, #0x10]
000000000008f2a4	b	0x8f2e8
000000000008f2a8	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000008f2ac	cmp	w19, #0x2
000000000008f2b0	b.ne	0x8f2f0
000000000008f2b4	ldr	x8, [x0]
000000000008f2b8	ldr	x8, [x8, #0x10]
000000000008f2bc	blr	x8
000000000008f2c0	mov	x1, x0
000000000008f2c4	sub	x0, x29, #0x38
000000000008f2c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000008f2cc	sub	x0, x29, #0x38
000000000008f2d0	bl	__ZN14OSErrException18CustomErrorMessageERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000008f2d4	mov	x19, x0
000000000008f2d8	ldursb	w8, [x29, #-0x21]
000000000008f2dc	tbz	w8, #0x1f, 0x8f2e8
000000000008f2e0	ldur	x0, [x29, #-0x38]
000000000008f2e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f2e8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000008f2ec	b	0x8f158
000000000008f2f0	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000008f2f4	mov	w19, #0xffce
000000000008f2f8	b	0x8f158
000000000008f2fc	mov	x19, x0
000000000008f300	ldursb	w8, [x29, #-0x21]
000000000008f304	tbz	w8, #0x1f, 0x8f318
000000000008f308	ldur	x0, [x29, #-0x38]
000000000008f30c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008f310	b	0x8f318
000000000008f314	mov	x19, x0
000000000008f318	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000008f31c	mov	x0, x19
000000000008f320	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
000000000008f324	bl	___clang_call_terminate
```

### `DocumentBase::ChangeDrawSetting(CdSelection const&, CDXDatumID, CDVariant const&, bool, bool)`

- **符号原名**：`__ZN12DocumentBase17ChangeDrawSettingERK11CdSelection10CDXDatumIDRK9CDVariantbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：224 行

```asm
00000000003ce40c	sub	sp, sp, #0x160
00000000003ce410	stp	d9, d8, [sp, #0x100]
00000000003ce414	stp	x26, x25, [sp, #0x110]
00000000003ce418	stp	x24, x23, [sp, #0x120]
00000000003ce41c	stp	x22, x21, [sp, #0x130]
00000000003ce420	stp	x20, x19, [sp, #0x140]
00000000003ce424	stp	x29, x30, [sp, #0x150]
00000000003ce428	add	x29, sp, #0x150
00000000003ce42c	mov	x22, x5
00000000003ce430	mov	x21, x4
00000000003ce434	mov	x24, x3
00000000003ce438	mov	x23, x2
00000000003ce43c	mov	x20, x1
00000000003ce440	mov	x19, x0
00000000003ce444	movi	d8, #0000000000000000
00000000003ce448	cmp	w2, #0x81b
00000000003ce44c	b.gt	0x3ce48c
00000000003ce450	sub	w8, w23, #0x803
00000000003ce454	cmp	w8, #0x9
00000000003ce458	b.hi	0x3ce4b0
00000000003ce45c	adrp	x9, 442 ; 0x588000
00000000003ce460	ldr	d9, [x9, #0xc68]
00000000003ce464	adrp	x9, 458 ; 0x598000
00000000003ce468	add	x9, x9, #0xfa6
00000000003ce46c	adr	x10, #16
00000000003ce470	ldrb	w11, [x9, x8]
00000000003ce474	add	x10, x10, x11, lsl #2
00000000003ce478	br	x10
00000000003ce47c	fmov	d9, #1.00000000
00000000003ce480	adrp	x8, 442 ; 0x588000
00000000003ce484	ldr	d8, [x8, #0x530]
00000000003ce488	b	0x3ce584
00000000003ce48c	cmp	w23, #0x81c
00000000003ce490	b.eq	0x3ce4c0
00000000003ce494	cmp	w23, #0x81d
00000000003ce498	b.eq	0x3ce4c0
00000000003ce49c	cmp	w23, #0x823
00000000003ce4a0	b.ne	0x3ce4cc
00000000003ce4a4	fmov	d8, #-1.00000000
00000000003ce4a8	fmov	d9, #6.00000000
00000000003ce4ac	b	0x3ce584
00000000003ce4b0	cmp	w23, #0x706
00000000003ce4b4	b.eq	0x3ce4c0
00000000003ce4b8	cmp	w23, #0x707
00000000003ce4bc	b.ne	0x3ce4cc
00000000003ce4c0	adrp	x8, 447 ; 0x58d000
00000000003ce4c4	ldr	d9, [x8, #0x120]
00000000003ce4c8	b	0x3ce584
00000000003ce4cc	sub	x0, x29, #0x98
00000000003ce4d0	mov	x1, x24
00000000003ce4d4	bl	__ZN9CDVariantC1ERKS_
00000000003ce4d8	b	0x3ce5ec
00000000003ce4dc	mov	x8, #0x4054000000000000
00000000003ce4e0	fmov	d8, x8
00000000003ce4e4	adrp	x8, 458 ; 0x598000
00000000003ce4e8	ldr	d9, [x8, #0xf88]
00000000003ce4ec	b	0x3ce584
00000000003ce4f0	mov	x0, x19
00000000003ce4f4	mov	w1, #0x807
00000000003ce4f8	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
00000000003ce4fc	bl	__ZNK9CDVariant8AsDoubleEv
00000000003ce500	fmov	d8, d0
00000000003ce504	adrp	x8, 458 ; 0x598000
00000000003ce508	ldr	d9, [x8, #0xf80]
00000000003ce50c	b	0x3ce564
00000000003ce510	mov	x0, x19
00000000003ce514	mov	w1, #0x806
00000000003ce518	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
00000000003ce51c	bl	__ZNK9CDVariant8AsDoubleEv
00000000003ce520	fmov	d9, d0
00000000003ce524	b	0x3ce560
00000000003ce528	mov	x0, x19
00000000003ce52c	mov	w1, #0x805
00000000003ce530	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
00000000003ce534	bl	__ZNK9CDVariant8AsDoubleEv
00000000003ce538	fmov	d1, #-1.00000000
00000000003ce53c	fadd	d9, d0, d1
00000000003ce540	movi	d8, #0000000000000000
00000000003ce544	b	0x3ce564
00000000003ce548	mov	x0, x19
00000000003ce54c	mov	w1, #0x805
00000000003ce550	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
00000000003ce554	bl	__ZNK9CDVariant8AsDoubleEv
00000000003ce558	fmov	d1, #-1.00000000
00000000003ce55c	fadd	d9, d0, d1
00000000003ce560	fmov	d8, #1.00000000
00000000003ce564	sub	x0, x29, #0x98
00000000003ce568	mov	x1, x24
00000000003ce56c	bl	__ZN9CDVariantC1ERKS_
00000000003ce570	fcmp	d8, d9
00000000003ce574	b.mi	0x3ce590
00000000003ce578	b	0x3ce5ec
00000000003ce57c	fmov	d8, #-1.00000000
00000000003ce580	fmov	d9, #2.00000000
00000000003ce584	sub	x0, x29, #0x98
00000000003ce588	mov	x1, x24
00000000003ce58c	bl	__ZN9CDVariantC1ERKS_
00000000003ce590	mov	x0, x24
00000000003ce594	bl	__ZNK9CDVariant8AsDoubleEv
00000000003ce598	fcmp	d0, d8
00000000003ce59c	b.pl	0x3ce5bc
00000000003ce5a0	add	x0, sp, #0x50
00000000003ce5a4	fmov	d0, d8
00000000003ce5a8	bl	__ZN9CDVariantC1Ed
00000000003ce5ac	sub	x0, x29, #0x98
00000000003ce5b0	add	x1, sp, #0x50
00000000003ce5b4	bl	__ZN9CDVariantaSERKS_
00000000003ce5b8	b	0x3ce5e4
00000000003ce5bc	mov	x0, x24
00000000003ce5c0	bl	__ZNK9CDVariant8AsDoubleEv
00000000003ce5c4	fcmp	d0, d9
00000000003ce5c8	b.le	0x3ce5ec
00000000003ce5cc	add	x0, sp, #0x50
00000000003ce5d0	fmov	d0, d9
00000000003ce5d4	bl	__ZN9CDVariantC1Ed
00000000003ce5d8	sub	x0, x29, #0x98
00000000003ce5dc	add	x1, sp, #0x50
00000000003ce5e0	bl	__ZN9CDVariantaSERKS_
00000000003ce5e4	add	x0, sp, #0x50
00000000003ce5e8	bl	__ZN9CDVariantD1Ev
00000000003ce5ec	mov	x0, x19
00000000003ce5f0	mov	x1, x23
00000000003ce5f4	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
00000000003ce5f8	sub	x1, x29, #0x98
00000000003ce5fc	bl	__ZNK9CDVarianteqERKS_
00000000003ce600	mov	x24, x0
00000000003ce604	tbnz	w0, #0x0, 0x3ce6fc
00000000003ce608	add	x0, sp, #0x50
00000000003ce60c	bl	__ZN11DocSettingsC1Ev
00000000003ce610	str	w23, [sp]
00000000003ce614	mov	x8, sp
00000000003ce618	add	x25, x8, #0x8
00000000003ce61c	sub	x1, x29, #0x98
00000000003ce620	mov	x0, x25
00000000003ce624	bl	__ZN9CDVariantC1ERKS_
00000000003ce628	add	x8, sp, #0x50
00000000003ce62c	add	x23, x8, #0x30
00000000003ce630	mov	x1, sp
00000000003ce634	mov	x2, sp
00000000003ce638	mov	x0, x23
00000000003ce63c	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JNS_4pairIS2_S3_EEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003ce640	mov	x0, x25
00000000003ce644	bl	__ZN9CDVariantD1Ev
00000000003ce648	cbz	w21, 0x3ce66c
00000000003ce64c	mov	x8, sp
00000000003ce650	mov	x0, x20
00000000003ce654	bl	__ZNK11CdSelection26GetObjectsCurLogicalBoundsEv
00000000003ce658	ldr	x8, [x19]
00000000003ce65c	ldr	x8, [x8, #0x40]
00000000003ce660	mov	x1, sp
00000000003ce664	mov	x0, x19
00000000003ce668	blr	x8
00000000003ce66c	add	x2, sp, #0x50
00000000003ce670	mov	x0, x19
00000000003ce674	mov	x1, x20
00000000003ce678	mov	x3, x21
00000000003ce67c	mov	x4, x22
00000000003ce680	mov	x5, #0x0
00000000003ce684	bl	__ZN12DocumentBase13ApplySettingsERK11CdSelectionR11DocSettingsbbPKNSt3__13mapI7CDColorS7_NS5_4lessIS7_EENS5_9allocatorINS5_4pairIKS7_S7_EEEEEE
00000000003ce688	cbz	w21, 0x3ce6ac
00000000003ce68c	mov	x8, sp
00000000003ce690	mov	x0, x20
00000000003ce694	bl	__ZNK11CdSelection26GetObjectsCurLogicalBoundsEv
00000000003ce698	ldr	x8, [x19]
00000000003ce69c	ldr	x8, [x8, #0x40]
00000000003ce6a0	mov	x1, sp
00000000003ce6a4	mov	x0, x19
00000000003ce6a8	blr	x8
00000000003ce6ac	add	x8, sp, #0x50
00000000003ce6b0	add	x8, x8, #0x48
00000000003ce6b4	str	x8, [sp]
00000000003ce6b8	mov	x0, sp
00000000003ce6bc	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003ce6c0	ldr	x1, [sp, #0x88]
00000000003ce6c4	mov	x0, x23
00000000003ce6c8	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000003ce6cc	ldr	x19, [sp, #0x58]
00000000003ce6d0	cbz	x19, 0x3ce6fc
00000000003ce6d4	add	x8, x19, #0x8
00000000003ce6d8	mov	x9, #-0x1
00000000003ce6dc	ldaddal	x9, x8, [x8]
00000000003ce6e0	cbnz	x8, 0x3ce6fc
00000000003ce6e4	ldr	x8, [x19]
00000000003ce6e8	ldr	x8, [x8, #0x10]
00000000003ce6ec	mov	x0, x19
00000000003ce6f0	blr	x8
00000000003ce6f4	mov	x0, x19
00000000003ce6f8	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000003ce6fc	eor	w19, w24, #0x1
00000000003ce700	sub	x0, x29, #0x98
00000000003ce704	bl	__ZN9CDVariantD1Ev
00000000003ce708	mov	x0, x19
00000000003ce70c	ldp	x29, x30, [sp, #0x150]
00000000003ce710	ldp	x20, x19, [sp, #0x140]
00000000003ce714	ldp	x22, x21, [sp, #0x130]
00000000003ce718	ldp	x24, x23, [sp, #0x120]
00000000003ce71c	ldp	x26, x25, [sp, #0x110]
00000000003ce720	ldp	d9, d8, [sp, #0x100]
00000000003ce724	add	sp, sp, #0x160
00000000003ce728	ret
00000000003ce72c	b	0x3ce734
00000000003ce730	b	0x3ce778
00000000003ce734	mov	x19, x0
00000000003ce738	add	x0, sp, #0x50
00000000003ce73c	bl	__ZN9CDVariantD1Ev
00000000003ce740	b	0x3ce77c
00000000003ce744	b	0x3ce778
00000000003ce748	b	0x3ce764
00000000003ce74c	b	0x3ce764
00000000003ce750	b	0x3ce764
00000000003ce754	mov	x19, x0
00000000003ce758	mov	x0, x25
00000000003ce75c	bl	__ZN9CDVariantD1Ev
00000000003ce760	b	0x3ce768
00000000003ce764	mov	x19, x0
00000000003ce768	add	x0, sp, #0x50
00000000003ce76c	bl	__ZN11DocSettingsD1Ev
00000000003ce770	b	0x3ce77c
00000000003ce774	b	0x3ce778
00000000003ce778	mov	x19, x0
00000000003ce77c	sub	x0, x29, #0x98
00000000003ce780	bl	__ZN9CDVariantD1Ev
00000000003ce784	mov	x0, x19
00000000003ce788	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentBase::OnIdle()`

- **符号原名**：`__ZN12DocumentBase6OnIdleEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：222 行

```asm
00000000003ccf5c	sub	sp, sp, #0xb0
00000000003ccf60	stp	d9, d8, [sp, #0x60]
00000000003ccf64	stp	x24, x23, [sp, #0x70]
00000000003ccf68	stp	x22, x21, [sp, #0x80]
00000000003ccf6c	stp	x20, x19, [sp, #0x90]
00000000003ccf70	stp	x29, x30, [sp, #0xa0]
00000000003ccf74	add	x29, sp, #0xa0
00000000003ccf78	mov	x19, x0
00000000003ccf7c	bl	__ZN12DocumentBase8SaveUndoEv
00000000003ccf80	ldrb	w8, [x19, #0x404]
00000000003ccf84	cbz	w8, 0x3ccfc8
00000000003ccf88	ldr	w8, [x19, #0x2f8]
00000000003ccf8c	tbnz	w8, #0x1f, 0x3ccfa8
00000000003ccf90	ldp	x9, x10, [x19, #0x188]
00000000003ccf94	sub	x10, x10, x9
00000000003ccf98	cmp	x8, x10, asr #3
00000000003ccf9c	b.hs	0x3ccfa8
00000000003ccfa0	ldr	x8, [x9, x8, lsl #3]
00000000003ccfa4	b	0x3ccfac
00000000003ccfa8	mov	x8, #0x0
00000000003ccfac	add	x0, x8, #0xa40
00000000003ccfb0	mov	w1, #0x5
00000000003ccfb4	mov	w2, #0x0
00000000003ccfb8	bl	__ZNK11CdSelection19ValidateSomeObjectsElb
00000000003ccfbc	cbz	w0, 0x3ccfd0
00000000003ccfc0	mov	w20, #0x1
00000000003ccfc4	b	0x3cd014
00000000003ccfc8	mov	w23, #0x0
00000000003ccfcc	b	0x3cd034
00000000003ccfd0	ldr	w8, [x19, #0x2f8]
00000000003ccfd4	tbnz	w8, #0x1f, 0x3ccff0
00000000003ccfd8	ldp	x9, x10, [x19, #0x188]
00000000003ccfdc	sub	x10, x10, x9
00000000003ccfe0	cmp	x8, x10, asr #3
00000000003ccfe4	b.hs	0x3ccff0
00000000003ccfe8	ldr	x8, [x9, x8, lsl #3]
00000000003ccfec	b	0x3ccff4
00000000003ccff0	mov	x8, #0x0
00000000003ccff4	add	x0, x8, #0xa40
00000000003ccff8	mov	w20, #0x1
00000000003ccffc	mov	w1, #0x5
00000000003cd000	mov	w2, #0x1
00000000003cd004	bl	__ZNK11CdSelection19ValidateSomeObjectsElb
00000000003cd008	cbnz	w0, 0x3cd014
00000000003cd00c	mov	w20, #0x0
00000000003cd010	strb	wzr, [x19, #0x404]
00000000003cd014	ldr	x8, [x19]
00000000003cd018	ldr	x8, [x8, #0x138]
00000000003cd01c	mov	x0, x19
00000000003cd020	blr	x8
00000000003cd024	eor	w8, w0, #0x1
00000000003cd028	orr	w8, w20, w8
00000000003cd02c	cmp	w8, #0x0
00000000003cd030	cset	w23, ne
00000000003cd034	bl	__ZN16WatchCursorTimer12WatchShowingEv
00000000003cd038	tbnz	w0, #0x0, 0x3cd15c
00000000003cd03c	ldr	w8, [x19, #0x2f8]
00000000003cd040	tbnz	w8, #0x1f, 0x3cd05c
00000000003cd044	ldp	x9, x10, [x19, #0x188]
00000000003cd048	sub	x10, x10, x9
00000000003cd04c	cmp	x8, x10, asr #3
00000000003cd050	b.hs	0x3cd05c
00000000003cd054	ldr	x20, [x9, x8, lsl #3]
00000000003cd058	b	0x3cd060
00000000003cd05c	mov	x20, #0x0
00000000003cd060	add	x0, x20, #0xa40
00000000003cd064	ldr	x8, [x20, #0xa40]
00000000003cd068	ldr	x8, [x8, #0xe0]
00000000003cd06c	blr	x8
00000000003cd070	ldr	x8, [x20, #0xa58]
00000000003cd074	stp	xzr, xzr, [sp, #0x50]
00000000003cd078	str	xzr, [sp, #0x48]
00000000003cd07c	ldp	x1, x2, [x8]
00000000003cd080	sub	x8, x2, x1
00000000003cd084	asr	x3, x8, #3
00000000003cd088	add	x0, sp, #0x48
00000000003cd08c	bl	__ZNSt3__16vectorIP4PageNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000003cd090	ldp	x20, x24, [sp, #0x48]
00000000003cd094	cmp	x20, x24
00000000003cd098	b.eq	0x3cd14c
00000000003cd09c	adrp	x8, 443 ; 0x588000
00000000003cd0a0	ldr	d8, [x8, #0x3a0]
00000000003cd0a4	ldr	x22, [x20]
00000000003cd0a8	ldrb	w8, [x22, #0xdb0]
00000000003cd0ac	cbnz	w8, 0x3cd0b8
00000000003cd0b0	ldr	x8, [x22, #0xd8]
00000000003cd0b4	cbz	x8, 0x3cd13c
00000000003cd0b8	mov	x0, x22
00000000003cd0bc	bl	__ZNK4Page14IsEditingTitleEv
00000000003cd0c0	tbnz	w0, #0x0, 0x3cd13c
00000000003cd0c4	mov	x0, x22
00000000003cd0c8	mov	w1, #0x0
00000000003cd0cc	bl	__ZN4Page27ProcessSomeChangedChemistryEb
00000000003cd0d0	mov	x21, x0
00000000003cd0d4	add	x22, x22, #0x2b8
00000000003cd0d8	add	x8, sp, #0x20
00000000003cd0dc	mov	x0, x22
00000000003cd0e0	bl	__ZNK13CdLassoedOnly12GetLassoRectEv
00000000003cd0e4	ldr	d0, [sp, #0x38]
00000000003cd0e8	ldr	d1, [sp, #0x28]
00000000003cd0ec	fsub	d0, d0, d1
00000000003cd0f0	fneg	d1, d0
00000000003cd0f4	fcmp	d0, #0.0
00000000003cd0f8	fcsel	d0, d1, d0, mi
00000000003cd0fc	fcmp	d0, d8
00000000003cd100	b.ls	0x3cd124
00000000003cd104	ldr	d0, [sp, #0x30]
00000000003cd108	ldr	d1, [sp, #0x20]
00000000003cd10c	fsub	d0, d0, d1
00000000003cd110	fneg	d1, d0
00000000003cd114	fcmp	d0, #0.0
00000000003cd118	fcsel	d0, d1, d0, mi
00000000003cd11c	fcmp	d0, d8
00000000003cd120	b.hi	0x3cd138
00000000003cd124	stp	xzr, xzr, [sp, #0x8]
00000000003cd128	str	xzr, [sp, #0x18]
00000000003cd12c	add	x1, sp, #0x8
00000000003cd130	mov	x0, x22
00000000003cd134	bl	__ZN13CdLassoedOnly11SetCentroidERKN2cs15PointTemplate3DIdEE
00000000003cd138	orr	w23, w23, w21
00000000003cd13c	add	x20, x20, #0x8
00000000003cd140	cmp	x20, x24
00000000003cd144	b.ne	0x3cd0a4
00000000003cd148	ldr	x20, [sp, #0x48]
00000000003cd14c	cbz	x20, 0x3cd15c
00000000003cd150	str	x20, [sp, #0x50]
00000000003cd154	mov	x0, x20
00000000003cd158	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cd15c	ldrsb	w8, [x19, #0x3ff]
00000000003cd160	tbnz	w8, #0x1f, 0x3cd180
00000000003cd164	cbz	w8, 0x3cd1c8
00000000003cd168	add	x8, x19, #0x3e8
00000000003cd16c	ldr	q0, [x8]
00000000003cd170	str	q0, [sp, #0x20]
00000000003cd174	ldr	x8, [x8, #0x10]
00000000003cd178	str	x8, [sp, #0x30]
00000000003cd17c	b	0x3cd19c
00000000003cd180	ldr	x2, [x19, #0x3f0]
00000000003cd184	cbz	x2, 0x3cd1c8
00000000003cd188	ldr	x1, [x19, #0x3e8]
00000000003cd18c	add	x0, sp, #0x20
00000000003cd190	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003cd194	ldrsb	w8, [x19, #0x3ff]
00000000003cd198	tbnz	w8, #0x1f, 0x3cd28c
00000000003cd19c	strb	wzr, [x19, #0x3e8]
00000000003cd1a0	strb	wzr, [x19, #0x3ff]
00000000003cd1a4	ldr	x8, [x19]
00000000003cd1a8	ldr	x8, [x8, #0x240]
00000000003cd1ac	add	x1, sp, #0x20
00000000003cd1b0	mov	x0, x19
00000000003cd1b4	blr	x8
00000000003cd1b8	ldrsb	w8, [sp, #0x37]
00000000003cd1bc	tbz	w8, #0x1f, 0x3cd1c8
00000000003cd1c0	ldr	x0, [sp, #0x20]
00000000003cd1c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cd1c8	add	x20, x19, #0x3d0
00000000003cd1cc	ldr	w8, [x19, #0x2f8]
00000000003cd1d0	tbnz	w8, #0x1f, 0x3cd1ec
00000000003cd1d4	ldp	x9, x10, [x19, #0x188]
00000000003cd1d8	sub	x10, x10, x9
00000000003cd1dc	cmp	x8, x10, asr #3
00000000003cd1e0	b.hs	0x3cd1ec
00000000003cd1e4	ldr	x21, [x9, x8, lsl #3]
00000000003cd1e8	b	0x3cd1f0
00000000003cd1ec	mov	x21, #0x0
00000000003cd1f0	add	x0, x21, #0x7e0
00000000003cd1f4	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
00000000003cd1f8	ldr	x1, [x21, #0x848]
00000000003cd1fc	ldr	x8, [x19, #0x3e0]
00000000003cd200	ldr	x9, [x1, #0x10]
00000000003cd204	cmp	x8, x9
00000000003cd208	b.ne	0x3cd218
00000000003cd20c	mov	x0, x20
00000000003cd210	bl	__ZNK5CDSetI8CDObject16CDInstanceIDLessIS0_EE8ContainsERKS3_
00000000003cd214	tbnz	w0, #0x0, 0x3cd26c
00000000003cd218	ldr	w8, [x19, #0x2f8]
00000000003cd21c	tbnz	w8, #0x1f, 0x3cd238
00000000003cd220	ldp	x9, x10, [x19, #0x188]
00000000003cd224	sub	x10, x10, x9
00000000003cd228	cmp	x8, x10, asr #3
00000000003cd22c	b.hs	0x3cd238
00000000003cd230	ldr	x21, [x9, x8, lsl #3]
00000000003cd234	b	0x3cd23c
00000000003cd238	mov	x21, #0x0
00000000003cd23c	add	x0, x21, #0x7e0
00000000003cd240	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
00000000003cd244	ldr	x2, [x21, #0x848]
00000000003cd248	cmp	x20, x2
00000000003cd24c	b.eq	0x3cd25c
00000000003cd250	ldr	x1, [x2], #0x8
00000000003cd254	mov	x0, x20
00000000003cd258	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000003cd25c	ldr	x8, [x19]
00000000003cd260	ldr	x8, [x8, #0x238]
00000000003cd264	mov	x0, x19
00000000003cd268	blr	x8
00000000003cd26c	and	w0, w23, #0x1
00000000003cd270	ldp	x29, x30, [sp, #0xa0]
00000000003cd274	ldp	x20, x19, [sp, #0x90]
00000000003cd278	ldp	x22, x21, [sp, #0x80]
00000000003cd27c	ldp	x24, x23, [sp, #0x70]
00000000003cd280	ldp	d9, d8, [sp, #0x60]
00000000003cd284	add	sp, sp, #0xb0
00000000003cd288	ret
00000000003cd28c	ldr	x8, [x19, #0x3e8]
00000000003cd290	strb	wzr, [x8]
00000000003cd294	str	xzr, [x19, #0x3f0]
00000000003cd298	b	0x3cd1a4
00000000003cd29c	mov	x19, x0
00000000003cd2a0	ldrsb	w8, [sp, #0x37]
00000000003cd2a4	tbz	w8, #0x1f, 0x3cd2cc
00000000003cd2a8	ldr	x0, [sp, #0x20]
00000000003cd2ac	b	0x3cd2c8
00000000003cd2b0	b	0x3cd2b8
00000000003cd2b4	b	0x3cd2b8
00000000003cd2b8	mov	x19, x0
00000000003cd2bc	ldr	x0, [sp, #0x48]
00000000003cd2c0	cbz	x0, 0x3cd2cc
00000000003cd2c4	str	x0, [sp, #0x50]
00000000003cd2c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cd2cc	mov	x0, x19
00000000003cd2d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentBase::HandleKeyEvent(unsigned short, bool, bool, bool)`

- **符号原名**：`__ZN12DocumentBase14HandleKeyEventEtbbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：188 行

```asm
00000000003d0d50	sub	sp, sp, #0x60
00000000003d0d54	stp	x26, x25, [sp, #0x10]
00000000003d0d58	stp	x24, x23, [sp, #0x20]
00000000003d0d5c	stp	x22, x21, [sp, #0x30]
00000000003d0d60	stp	x20, x19, [sp, #0x40]
00000000003d0d64	stp	x29, x30, [sp, #0x50]
00000000003d0d68	add	x29, sp, #0x50
00000000003d0d6c	mov	x20, x4
00000000003d0d70	mov	x21, x3
00000000003d0d74	mov	x22, x2
00000000003d0d78	mov	x23, x1
00000000003d0d7c	mov	x19, x0
00000000003d0d80	add	x0, sp, #0x8
00000000003d0d84	bl	__ZN17DocumentDecorator8KeyEventC1Ejbbb
00000000003d0d88	ldr	x24, [x19, #0x4a0]
00000000003d0d8c	ldr	x25, [x19, #0x4a8]
00000000003d0d90	cmp	x24, x25
00000000003d0d94	b.eq	0x3d0db8
00000000003d0d98	ldr	x0, [x24]
00000000003d0d9c	ldr	x8, [x0]
00000000003d0da0	ldr	x8, [x8, #0x10]
00000000003d0da4	add	x1, sp, #0x8
00000000003d0da8	blr	x8
00000000003d0dac	cbz	w0, 0x3d1018
00000000003d0db0	add	x24, x24, #0x10
00000000003d0db4	b	0x3d0d90
00000000003d0db8	cmp	w23, #0x9
00000000003d0dbc	b.eq	0x3d0de0
00000000003d0dc0	cmp	w23, #0x1a
00000000003d0dc4	b.ne	0x3d0e14
00000000003d0dc8	ldr	x0, [x19, #0x300]
00000000003d0dcc	ldr	x8, [x0]
00000000003d0dd0	ldr	x8, [x8, #0x10]
00000000003d0dd4	mov	x1, #0x0
00000000003d0dd8	blr	x8
00000000003d0ddc	b	0x3d0e14
00000000003d0de0	tbnz	w22, #0x0, 0x3d0e14
00000000003d0de4	tbnz	w20, #0x0, 0x3d0e14
00000000003d0de8	cbz	w21, 0x3d0f5c
00000000003d0dec	cbz	x19, 0x3d0fc8
00000000003d0df0	adrp	x1, 724 ; 0x6a4000
00000000003d0df4	add	x1, x1, #0x700
00000000003d0df8	adrp	x2, 715 ; 0x69b000
00000000003d0dfc	add	x2, x2, #0x4d8
00000000003d0e00	mov	x0, x19
00000000003d0e04	mov	x3, #0x0
00000000003d0e08	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003d0e0c	mov	x1, x0
00000000003d0e10	b	0x3d0fcc
00000000003d0e14	ldr	w8, [x19, #0x2f8]
00000000003d0e18	tbnz	w8, #0x1f, 0x3d0e34
00000000003d0e1c	ldp	x9, x10, [x19, #0x188]
00000000003d0e20	sub	x10, x10, x9
00000000003d0e24	cmp	x8, x10, asr #3
00000000003d0e28	b.hs	0x3d0e34
00000000003d0e2c	ldr	x8, [x9, x8, lsl #3]
00000000003d0e30	b	0x3d0e38
00000000003d0e34	mov	x8, #0x0
00000000003d0e38	add	x0, x8, #0x7e0
00000000003d0e3c	bl	__ZNK13CdLassoedOnly18GetNumItemsLassoedEv
00000000003d0e40	cmp	w0, #0x0
00000000003d0e44	b.gt	0x3d0e78
00000000003d0e48	ldr	w8, [x19, #0x2f8]
00000000003d0e4c	tbnz	w8, #0x1f, 0x3d0e68
00000000003d0e50	ldp	x9, x10, [x19, #0x188]
00000000003d0e54	sub	x10, x10, x9
00000000003d0e58	cmp	x8, x10, asr #3
00000000003d0e5c	b.hs	0x3d0e68
00000000003d0e60	ldr	x8, [x9, x8, lsl #3]
00000000003d0e64	b	0x3d0e6c
00000000003d0e68	mov	x8, #0x0
00000000003d0e6c	add	x0, x8, #0xa40
00000000003d0e70	bl	__ZNK11CdSelection12GetCurSplineEv
00000000003d0e74	cbz	x0, 0x3d0efc
00000000003d0e78	cmp	w23, #0x1a
00000000003d0e7c	b.gt	0x3d0ebc
00000000003d0e80	cmp	w23, #0x8
00000000003d0e84	b.eq	0x3d0ecc
00000000003d0e88	cmp	w23, #0x1a
00000000003d0e8c	b.ne	0x3d0efc
00000000003d0e90	mov	x0, x19
00000000003d0e94	mov	w1, #0x0
00000000003d0e98	bl	__ZN12DocumentBase10EndEditingEb
00000000003d0e9c	ldr	w8, [x19, #0x2f8]
00000000003d0ea0	tbnz	w8, #0x1f, 0x3d0f40
00000000003d0ea4	ldp	x9, x10, [x19, #0x188]
00000000003d0ea8	sub	x10, x10, x9
00000000003d0eac	cmp	x8, x10, asr #3
00000000003d0eb0	b.hs	0x3d0f40
00000000003d0eb4	ldr	x8, [x9, x8, lsl #3]
00000000003d0eb8	b	0x3d0f44
00000000003d0ebc	cmp	w23, #0x7f
00000000003d0ec0	b.eq	0x3d0ecc
00000000003d0ec4	cmp	w23, #0x1b
00000000003d0ec8	b.ne	0x3d0efc
00000000003d0ecc	adrp	x1, 724 ; 0x6a4000
00000000003d0ed0	add	x1, x1, #0x700
00000000003d0ed4	adrp	x2, 715 ; 0x69b000
00000000003d0ed8	add	x2, x2, #0x4d8
00000000003d0edc	mov	x0, x19
00000000003d0ee0	mov	x3, #0x0
00000000003d0ee4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003d0ee8	mov	x1, x0
00000000003d0eec	mov	w0, #0x6561
00000000003d0ef0	movk	w0, #0x636c, lsl #16
00000000003d0ef4	bl	__Z13HandleCommandjP11DocumentMac
00000000003d0ef8	b	0x3d0f1c
00000000003d0efc	ldr	x0, [x19, #0x300]
00000000003d0f00	ldr	x8, [x0]
00000000003d0f04	ldr	x8, [x8, #0x30]
00000000003d0f08	sxtb	w1, w23
00000000003d0f0c	mov	x2, x22
00000000003d0f10	mov	x3, x21
00000000003d0f14	mov	x4, x20
00000000003d0f18	blr	x8
00000000003d0f1c	mov	x1, x0
00000000003d0f20	cmn	w0, #0x80
00000000003d0f24	cset	w20, ne
00000000003d0f28	cbz	w1, 0x3d0fec
00000000003d0f2c	mov	w0, #0x2
00000000003d0f30	mov	x2, #0x0
00000000003d0f34	bl	__Z11ReportErrorssPK12DocumentBase
00000000003d0f38	tbnz	w20, #0x0, 0x3d0ff0
00000000003d0f3c	b	0x3d1020
00000000003d0f40	mov	x8, #0x0
00000000003d0f44	add	x0, x8, #0xa40
00000000003d0f48	bl	__ZNK11CdSelection12GetCurSplineEv
00000000003d0f4c	cbz	x0, 0x3d0f84
00000000003d0f50	mov	x0, x19
00000000003d0f54	bl	__ZN12DocumentBase14DeselectSplineEv
00000000003d0f58	b	0x3d0ff0
00000000003d0f5c	cbz	x19, 0x3d0fd4
00000000003d0f60	adrp	x1, 724 ; 0x6a4000
00000000003d0f64	add	x1, x1, #0x700
00000000003d0f68	adrp	x2, 715 ; 0x69b000
00000000003d0f6c	add	x2, x2, #0x4d8
00000000003d0f70	mov	x0, x19
00000000003d0f74	mov	x3, #0x0
00000000003d0f78	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003d0f7c	mov	x1, x0
00000000003d0f80	b	0x3d0fd8
00000000003d0f84	mov	x0, x19
00000000003d0f88	bl	__ZN12DocumentBase14NothingLassoedEv
00000000003d0f8c	ldr	x0, [x19, #0x300]
00000000003d0f90	ldr	w8, [x19, #0x2f8]
00000000003d0f94	tbnz	w8, #0x1f, 0x3d0fb0
00000000003d0f98	ldp	x9, x10, [x19, #0x188]
00000000003d0f9c	sub	x10, x10, x9
00000000003d0fa0	cmp	x8, x10, asr #3
00000000003d0fa4	b.hs	0x3d0fb0
00000000003d0fa8	ldr	x8, [x9, x8, lsl #3]
00000000003d0fac	b	0x3d0fb4
00000000003d0fb0	mov	x8, #0x0
00000000003d0fb4	add	x1, x8, #0xa40
00000000003d0fb8	ldr	x8, [x0]
00000000003d0fbc	ldr	x8, [x8, #0x50]
00000000003d0fc0	blr	x8
00000000003d0fc4	b	0x3d0ff0
00000000003d0fc8	mov	x1, #0x0
00000000003d0fcc	mov	w0, #0xf9
00000000003d0fd0	b	0x3d0fdc
00000000003d0fd4	mov	x1, #0x0
00000000003d0fd8	mov	w0, #0xf8
00000000003d0fdc	bl	__Z13HandleCommandjP11DocumentMac
00000000003d0fe0	mov	x1, x0
00000000003d0fe4	mov	w20, #0x1
00000000003d0fe8	cbnz	w1, 0x3d0f2c
00000000003d0fec	cbz	w20, 0x3d1020
00000000003d0ff0	ldr	w8, [x19, #0x40c]
00000000003d0ff4	ldr	w9, [x19, #0x410]
00000000003d0ff8	cmp	w8, w9
00000000003d0ffc	b.eq	0x3d1018
00000000003d1000	mov	x0, x19
00000000003d1004	bl	__ZN12DocumentBase12OnDataChangeEv
00000000003d1008	ldr	x8, [x19]
00000000003d100c	ldr	x8, [x8, #0x200]
00000000003d1010	mov	x0, x19
00000000003d1014	blr	x8
00000000003d1018	mov	w0, #0x1
00000000003d101c	b	0x3d1024
00000000003d1020	mov	w0, #0x0
00000000003d1024	ldp	x29, x30, [sp, #0x50]
00000000003d1028	ldp	x20, x19, [sp, #0x40]
00000000003d102c	ldp	x22, x21, [sp, #0x30]
00000000003d1030	ldp	x24, x23, [sp, #0x20]
00000000003d1034	ldp	x26, x25, [sp, #0x10]
00000000003d1038	add	sp, sp, #0x60
00000000003d103c	ret
```

### `DocumentBase::GetSetting(CDXDatumID) const`

- **符号原名**：`__ZNK12DocumentBase10GetSettingE10CDXDatumID`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：169 行

```asm
00000000003ce074	sub	sp, sp, #0x80
00000000003ce078	stp	x22, x21, [sp, #0x50]
00000000003ce07c	stp	x20, x19, [sp, #0x60]
00000000003ce080	stp	x29, x30, [sp, #0x70]
00000000003ce084	add	x29, sp, #0x70
00000000003ce088	mov	x21, x1
00000000003ce08c	mov	x20, x0
00000000003ce090	mov	x19, x8
00000000003ce094	mov	x0, x8
00000000003ce098	bl	__ZN9CDVariantC1Ev
00000000003ce09c	ldr	x9, [x20, #0x1b0]
00000000003ce0a0	cbz	x9, 0x3ce0dc
00000000003ce0a4	add	x10, x20, #0x1b0
00000000003ce0a8	mov	x8, x10
00000000003ce0ac	ldr	w11, [x9, #0x20]
00000000003ce0b0	add	x12, x9, #0x8
00000000003ce0b4	cmp	w11, w21
00000000003ce0b8	csel	x11, x12, x9, lt
00000000003ce0bc	csel	x8, x8, x9, lt
00000000003ce0c0	ldr	x9, [x11]
00000000003ce0c4	cbnz	x9, 0x3ce0ac
00000000003ce0c8	cmp	x8, x10
00000000003ce0cc	b.eq	0x3ce0dc
00000000003ce0d0	ldr	w8, [x8, #0x20]
00000000003ce0d4	cmp	w8, w21
00000000003ce0d8	b.le	0x3ce12c
00000000003ce0dc	sub	w8, w21, #0x80f
00000000003ce0e0	cmp	w8, #0xa
00000000003ce0e4	b.hi	0x3ce11c
00000000003ce0e8	adrp	x9, 458 ; 0x598000
00000000003ce0ec	add	x9, x9, #0xf9b
00000000003ce0f0	adr	x10, #16
00000000003ce0f4	ldrb	w11, [x9, x8]
00000000003ce0f8	add	x10, x10, x11, lsl #2
00000000003ce0fc	br	x10
00000000003ce100	ldr	w1, [x20, #0x220]
00000000003ce104	add	x0, sp, #0x8
00000000003ce108	bl	__ZN9CDVariantC1Ei
00000000003ce10c	add	x1, sp, #0x8
00000000003ce110	mov	x0, x19
00000000003ce114	bl	__ZN9CDVariantaSERKS_
00000000003ce118	b	0x3ce27c
00000000003ce11c	cmp	w21, #0x9
00000000003ce120	b.eq	0x3ce264
00000000003ce124	cmp	w21, #0x834
00000000003ce128	b.ne	0x3ce284
00000000003ce12c	mov	x0, x20
00000000003ce130	mov	x1, x21
00000000003ce134	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
00000000003ce138	mov	x1, x0
00000000003ce13c	mov	x0, x19
00000000003ce140	bl	__ZN9CDVariantaSERKS_
00000000003ce144	b	0x3ce284
00000000003ce148	ldr	w1, [x20, #0x21c]
00000000003ce14c	add	x0, sp, #0x8
00000000003ce150	bl	__ZN9CDVariantC1Ei
00000000003ce154	add	x1, sp, #0x8
00000000003ce158	mov	x0, x19
00000000003ce15c	bl	__ZN9CDVariantaSERKS_
00000000003ce160	b	0x3ce27c
00000000003ce164	ldrb	w8, [x20, #0x218]
00000000003ce168	eor	w1, w8, #0x1
00000000003ce16c	add	x0, sp, #0x8
00000000003ce170	bl	__ZN9CDVariantC1Ei
00000000003ce174	add	x1, sp, #0x8
00000000003ce178	mov	x0, x19
00000000003ce17c	bl	__ZN9CDVariantaSERKS_
00000000003ce180	b	0x3ce27c
00000000003ce184	ldr	d0, [x20, #0x230]
00000000003ce188	add	x0, sp, #0x8
00000000003ce18c	bl	__ZN9CDVariantC1Ed
00000000003ce190	add	x1, sp, #0x8
00000000003ce194	mov	x0, x19
00000000003ce198	bl	__ZN9CDVariantaSERKS_
00000000003ce19c	b	0x3ce27c
00000000003ce1a0	ldr	d0, [x20, #0x228]
00000000003ce1a4	add	x0, sp, #0x8
00000000003ce1a8	bl	__ZN9CDVariantC1Ed
00000000003ce1ac	add	x1, sp, #0x8
00000000003ce1b0	mov	x0, x19
00000000003ce1b4	bl	__ZN9CDVariantaSERKS_
00000000003ce1b8	b	0x3ce27c
00000000003ce1bc	ldr	d0, [x20, #0x238]
00000000003ce1c0	add	x0, sp, #0x8
00000000003ce1c4	bl	__ZN9CDVariantC1Ed
00000000003ce1c8	add	x1, sp, #0x8
00000000003ce1cc	mov	x0, x19
00000000003ce1d0	bl	__ZN9CDVariantaSERKS_
00000000003ce1d4	b	0x3ce27c
00000000003ce1d8	add	x1, x20, #0x150
00000000003ce1dc	add	x0, sp, #0x8
00000000003ce1e0	bl	__ZN9CDVariantC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003ce1e4	add	x1, sp, #0x8
00000000003ce1e8	mov	x0, x19
00000000003ce1ec	bl	__ZN9CDVariantaSERKS_
00000000003ce1f0	b	0x3ce27c
00000000003ce1f4	ldr	d0, [x20, #0x148]
00000000003ce1f8	add	x0, sp, #0x8
00000000003ce1fc	bl	__ZN9CDVariantC1Ed
00000000003ce200	add	x1, sp, #0x8
00000000003ce204	mov	x0, x19
00000000003ce208	bl	__ZN9CDVariantaSERKS_
00000000003ce20c	b	0x3ce27c
00000000003ce210	add	x1, x20, #0x170
00000000003ce214	add	x0, sp, #0x8
00000000003ce218	bl	__ZN9CDVariantC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003ce21c	add	x1, sp, #0x8
00000000003ce220	mov	x0, x19
00000000003ce224	bl	__ZN9CDVariantaSERKS_
00000000003ce228	b	0x3ce27c
00000000003ce22c	ldr	d0, [x20, #0x168]
00000000003ce230	add	x0, sp, #0x8
00000000003ce234	bl	__ZN9CDVariantC1Ed
00000000003ce238	add	x1, sp, #0x8
00000000003ce23c	mov	x0, x19
00000000003ce240	bl	__ZN9CDVariantaSERKS_
00000000003ce244	b	0x3ce27c
00000000003ce248	ldrb	w1, [x20, #0x140]
00000000003ce24c	add	x0, sp, #0x8
00000000003ce250	bl	__ZN9CDVariantC1Eb
00000000003ce254	add	x1, sp, #0x8
00000000003ce258	mov	x0, x19
00000000003ce25c	bl	__ZN9CDVariantaSERKS_
00000000003ce260	b	0x3ce27c
00000000003ce264	add	x1, x20, #0x2a8
00000000003ce268	add	x0, sp, #0x8
00000000003ce26c	bl	__ZN9CDVariantC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003ce270	add	x1, sp, #0x8
00000000003ce274	mov	x0, x19
00000000003ce278	bl	__ZN9CDVariantaSERKS_
00000000003ce27c	add	x0, sp, #0x8
00000000003ce280	bl	__ZN9CDVariantD1Ev
00000000003ce284	ldp	x29, x30, [sp, #0x70]
00000000003ce288	ldp	x20, x19, [sp, #0x60]
00000000003ce28c	ldp	x22, x21, [sp, #0x50]
00000000003ce290	add	sp, sp, #0x80
00000000003ce294	ret
00000000003ce298	b	0x3ce2f0
00000000003ce29c	b	0x3ce2f0
00000000003ce2a0	b	0x3ce304
00000000003ce2a4	b	0x3ce2f0
00000000003ce2a8	b	0x3ce304
00000000003ce2ac	b	0x3ce2f0
00000000003ce2b0	b	0x3ce304
00000000003ce2b4	b	0x3ce304
00000000003ce2b8	b	0x3ce2f0
00000000003ce2bc	b	0x3ce304
00000000003ce2c0	b	0x3ce2f0
00000000003ce2c4	b	0x3ce304
00000000003ce2c8	b	0x3ce2f0
00000000003ce2cc	b	0x3ce304
00000000003ce2d0	b	0x3ce2f0
00000000003ce2d4	b	0x3ce304
00000000003ce2d8	b	0x3ce2f0
00000000003ce2dc	b	0x3ce304
00000000003ce2e0	b	0x3ce2f0
00000000003ce2e4	b	0x3ce304
00000000003ce2e8	b	0x3ce2f0
00000000003ce2ec	b	0x3ce304
00000000003ce2f0	mov	x20, x0
00000000003ce2f4	add	x0, sp, #0x8
00000000003ce2f8	bl	__ZN9CDVariantD1Ev
00000000003ce2fc	b	0x3ce308
00000000003ce300	b	0x3ce304
00000000003ce304	mov	x20, x0
00000000003ce308	mov	x0, x19
00000000003ce30c	bl	__ZN9CDVariantD1Ev
00000000003ce310	mov	x0, x20
00000000003ce314	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentBase::FitAndCenterObjects(int, int, cs::RectTemplate<double>*)`

- **符号原名**：`__ZN12DocumentBase19FitAndCenterObjectsEiiPN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：163 行

```asm
00000000003d0a9c	sub	sp, sp, #0xc0
00000000003d0aa0	stp	d9, d8, [sp, #0x70]
00000000003d0aa4	stp	x24, x23, [sp, #0x80]
00000000003d0aa8	stp	x22, x21, [sp, #0x90]
00000000003d0aac	stp	x20, x19, [sp, #0xa0]
00000000003d0ab0	stp	x29, x30, [sp, #0xb0]
00000000003d0ab4	add	x29, sp, #0xb0
00000000003d0ab8	mov	x23, x3
00000000003d0abc	mov	x22, x2
00000000003d0ac0	mov	x21, x1
00000000003d0ac4	ldr	w8, [x0, #0x2f8]
00000000003d0ac8	tbnz	w8, #0x1f, 0x3d0ae4
00000000003d0acc	ldp	x9, x10, [x0, #0x188]
00000000003d0ad0	sub	x10, x10, x9
00000000003d0ad4	cmp	x8, x10, asr #3
00000000003d0ad8	b.hs	0x3d0ae4
00000000003d0adc	ldr	x19, [x9, x8, lsl #3]
00000000003d0ae0	b	0x3d0ae8
00000000003d0ae4	mov	x19, #0x0
00000000003d0ae8	ldr	x20, [x19, #0x2b0]
00000000003d0aec	ldr	x8, [x0]
00000000003d0af0	ldr	x9, [x8, #0x108]
00000000003d0af4	sub	x8, x29, #0x50
00000000003d0af8	blr	x9
00000000003d0afc	cbz	x23, 0x3d0b0c
00000000003d0b00	ldp	q0, q1, [x23]
00000000003d0b04	stp	q0, q1, [sp, #0x40]
00000000003d0b08	b	0x3d0b18
00000000003d0b0c	add	x0, x19, #0x518
00000000003d0b10	add	x8, sp, #0x40
00000000003d0b14	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
00000000003d0b18	ldr	x0, [x19, #0x2b0]
00000000003d0b1c	add	x8, sp, #0x30
00000000003d0b20	add	x1, sp, #0x40
00000000003d0b24	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
00000000003d0b28	ldp	w12, w13, [x29, #-0x50]
00000000003d0b2c	ldp	w8, w10, [sp, #0x38]
00000000003d0b30	ldp	w11, w9, [sp, #0x30]
00000000003d0b34	sub	w14, w8, w11
00000000003d0b38	scvtf	d0, w14
00000000003d0b3c	ldp	w14, w15, [x29, #-0x48]
00000000003d0b40	ldr	d1, [x20, #0x8]
00000000003d0b44	fmul	d2, d1, d0
00000000003d0b48	add	w16, w12, w22, lsl #1
00000000003d0b4c	sub	w16, w14, w16
00000000003d0b50	scvtf	d3, w16
00000000003d0b54	adrp	x16, 762 ; 0x6ca000
00000000003d0b58	add	x16, x16, #0xb18
00000000003d0b5c	ldr	d0, [x16]
00000000003d0b60	fmul	d3, d0, d3
00000000003d0b64	fdiv	d2, d2, d3
00000000003d0b68	sub	w16, w10, w9
00000000003d0b6c	scvtf	d3, w16
00000000003d0b70	fmul	d3, d1, d3
00000000003d0b74	add	w16, w13, w21, lsl #1
00000000003d0b78	sub	w16, w15, w16
00000000003d0b7c	scvtf	d4, w16
00000000003d0b80	fmul	d4, d0, d4
00000000003d0b84	fdiv	d3, d3, d4
00000000003d0b88	fcmp	d2, d3
00000000003d0b8c	fcsel	d2, d2, d3, gt
00000000003d0b90	sub	w12, w14, w12
00000000003d0b94	sub	w13, w15, w13
00000000003d0b98	cmp	w12, w13
00000000003d0b9c	b.le	0x3d0bac
00000000003d0ba0	ldr	d3, [sp, #0x50]
00000000003d0ba4	ldr	d4, [sp, #0x40]
00000000003d0ba8	b	0x3d0bb4
00000000003d0bac	ldr	d3, [sp, #0x58]
00000000003d0bb0	ldr	d4, [sp, #0x48]
00000000003d0bb4	fsub	d3, d3, d4
00000000003d0bb8	fdiv	d4, d3, d2
00000000003d0bbc	fdiv	d4, d4, d0
00000000003d0bc0	fdiv	d1, d3, d1
00000000003d0bc4	fabd	d1, d4, d1
00000000003d0bc8	fmov	d3, #1.50000000
00000000003d0bcc	fcmp	d1, d3
00000000003d0bd0	b.le	0x3d0c28
00000000003d0bd4	fmul	d0, d0, d2
00000000003d0bd8	mov	x0, x19
00000000003d0bdc	bl	__ZN4Page11ChangeScaleEd
00000000003d0be0	ldr	x0, [x19, #0x2b0]
00000000003d0be4	mov	x8, sp
00000000003d0be8	add	x1, sp, #0x40
00000000003d0bec	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
00000000003d0bf0	ldr	q0, [sp]
00000000003d0bf4	str	q0, [sp, #0x30]
00000000003d0bf8	ldr	w10, [sp, #0x3c]
00000000003d0bfc	ldr	w9, [sp, #0x34]
00000000003d0c00	cmp	w10, w9
00000000003d0c04	b.eq	0x3d0c18
00000000003d0c08	ldr	w8, [sp, #0x38]
00000000003d0c0c	ldr	w11, [sp, #0x30]
00000000003d0c10	cmp	w8, w11
00000000003d0c14	b.ne	0x3d0c28
00000000003d0c18	ldur	q0, [x29, #-0x50]
00000000003d0c1c	str	q0, [sp, #0x30]
00000000003d0c20	ldp	w11, w9, [sp, #0x30]
00000000003d0c24	ldp	w8, w10, [sp, #0x38]
00000000003d0c28	ldp	w13, w12, [x29, #-0x50]
00000000003d0c2c	ldp	w15, w14, [x29, #-0x48]
00000000003d0c30	add	w12, w14, w12
00000000003d0c34	cmp	w12, #0x0
00000000003d0c38	cinc	w12, w12, lt
00000000003d0c3c	asr	w12, w12, #1
00000000003d0c40	add	w13, w15, w13
00000000003d0c44	cmp	w13, #0x0
00000000003d0c48	cinc	w13, w13, lt
00000000003d0c4c	asr	w13, w13, #1
00000000003d0c50	add	w9, w10, w9
00000000003d0c54	cmp	w9, #0x0
00000000003d0c58	cinc	w9, w9, lt
00000000003d0c5c	add	w8, w8, w11
00000000003d0c60	cmp	w8, #0x0
00000000003d0c64	cinc	w8, w8, lt
00000000003d0c68	sub	w9, w12, w9, asr #1
00000000003d0c6c	sub	w21, w13, w8, asr #1
00000000003d0c70	mov	x8, #0x3ff0000000000000
00000000003d0c74	stp	x8, xzr, [sp]
00000000003d0c78	stp	xzr, x8, [sp, #0x10]
00000000003d0c7c	scvtf	d0, w9
00000000003d0c80	mov	x0, x20
00000000003d0c84	bl	__ZNK8DocScale17CurToInternXCoordEd
00000000003d0c88	fmov	d8, d0
00000000003d0c8c	scvtf	d0, w21
00000000003d0c90	mov	x0, x20
00000000003d0c94	bl	__ZNK8DocScale17CurToInternYCoordEd
00000000003d0c98	movi	d1, #0000000000000000
00000000003d0c9c	fadd	d2, d8, d1
00000000003d0ca0	fadd	d0, d0, d1
00000000003d0ca4	stp	d2, d0, [sp, #0x20]
00000000003d0ca8	ldr	x21, [x19, #0xc8]
00000000003d0cac	add	x20, x19, #0xd0
00000000003d0cb0	cmp	x21, x20
00000000003d0cb4	b.eq	0x3d0d04
00000000003d0cb8	ldr	x0, [x21, #0x20]
00000000003d0cbc	ldr	x8, [x0]
00000000003d0cc0	ldr	x8, [x8, #0x2e0]
00000000003d0cc4	mov	x1, sp
00000000003d0cc8	blr	x8
00000000003d0ccc	ldr	x9, [x21, #0x8]
00000000003d0cd0	cbz	x9, 0x3d0ce4
00000000003d0cd4	mov	x8, x9
00000000003d0cd8	ldr	x9, [x9]
00000000003d0cdc	cbnz	x9, 0x3d0cd4
00000000003d0ce0	b	0x3d0cf8
00000000003d0ce4	ldr	x8, [x21, #0x10]
00000000003d0ce8	ldr	x9, [x8]
00000000003d0cec	cmp	x9, x21
00000000003d0cf0	mov	x21, x8
00000000003d0cf4	b.ne	0x3d0ce4
00000000003d0cf8	mov	x21, x8
00000000003d0cfc	cmp	x8, x20
00000000003d0d00	b.ne	0x3d0cb8
00000000003d0d04	add	x0, x19, #0x518
00000000003d0d08	bl	__ZNK12CdAllObjects18InvalidateDocumentEv
00000000003d0d0c	ldp	x29, x30, [sp, #0xb0]
00000000003d0d10	ldp	x20, x19, [sp, #0xa0]
00000000003d0d14	ldp	x22, x21, [sp, #0x90]
00000000003d0d18	ldp	x24, x23, [sp, #0x80]
00000000003d0d1c	ldp	d9, d8, [sp, #0x70]
00000000003d0d20	add	sp, sp, #0xc0
00000000003d0d24	ret
```

### `DocumentBase::DrawGuides(CwPortBase&) const`

- **符号原名**：`__ZNK12DocumentBase10DrawGuidesER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：162 行

```asm
00000000003d3bbc	sub	sp, sp, #0x90
00000000003d3bc0	stp	x22, x21, [sp, #0x60]
00000000003d3bc4	stp	x20, x19, [sp, #0x70]
00000000003d3bc8	stp	x29, x30, [sp, #0x80]
00000000003d3bcc	add	x29, sp, #0x80
00000000003d3bd0	mov	x19, x1
00000000003d3bd4	mov	x20, x0
00000000003d3bd8	adrp	x0, 602 ; 0x62d000
00000000003d3bdc	add	x0, x0, #0x228 ; literal pool for: "slideGuides"
00000000003d3be0	bl	__Z11GetPrefBoolPKc
00000000003d3be4	cbz	w0, 0x3d3de8
00000000003d3be8	add	x0, sp, #0x40
00000000003d3bec	mov	x1, x19
00000000003d3bf0	bl	__ZN15PenStateRestoreC1EP10CwPortBase
00000000003d3bf4	ldrb	w21, [x19, #0x20]
00000000003d3bf8	ldr	x8, [x19]
00000000003d3bfc	ldr	x8, [x8, #0x158]
00000000003d3c00	mov	x0, x19
00000000003d3c04	mov	w1, #0x0
00000000003d3c08	blr	x8
00000000003d3c0c	ldr	x8, [x19]
00000000003d3c10	ldr	x8, [x8, #0xf8]
00000000003d3c14	mov	x0, x19
00000000003d3c18	blr	x8
00000000003d3c1c	ldr	x8, [x19]
00000000003d3c20	ldr	x8, [x8, #0x188]
00000000003d3c24	mov	x0, x19
00000000003d3c28	mov	w1, #0x1
00000000003d3c2c	blr	x8
00000000003d3c30	ldr	x8, [x19]
00000000003d3c34	ldr	x9, [x8, #0x50]
00000000003d3c38	add	x8, sp, #0x30
00000000003d3c3c	mov	x0, x19
00000000003d3c40	blr	x9
00000000003d3c44	ldr	w8, [x20, #0x2f8]
00000000003d3c48	ldr	x9, [x20, #0x188]
00000000003d3c4c	ldr	x8, [x9, x8, lsl #3]
00000000003d3c50	ldr	x0, [x8, #0x2b0]
00000000003d3c54	add	x1, x20, #0x240
00000000003d3c58	mov	x8, sp
00000000003d3c5c	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
00000000003d3c60	add	x8, sp, #0x10
00000000003d3c64	mov	x1, sp
00000000003d3c68	mov	x0, x20
00000000003d3c6c	bl	__ZNK12DocumentBase14CurToPrintRectERKN2cs12RectTemplateIiEE
00000000003d3c70	ldur	q0, [x20, #0x18]
00000000003d3c74	ldp	q1, q2, [sp, #0x10]
00000000003d3c78	fsub.2d	v0, v1, v0
00000000003d3c7c	ldur	q1, [x20, #0x28]
00000000003d3c80	fadd.2d	v1, v1, v2
00000000003d3c84	fsub.2d	v2, v1, v0
00000000003d3c88	dup.2d	v3, v2[1]
00000000003d3c8c	fcmgt.2d	v3, v3, v2
00000000003d3c90	xtn.2s	v3, v3
00000000003d3c94	dup.2s	v3, v3[0]
00000000003d3c98	sshll.2d	v3, v3, #0x0
00000000003d3c9c	adrp	x8, 453 ; 0x598000
00000000003d3ca0	ldr	q4, [x8, #0xf50]
00000000003d3ca4	adrp	x8, 453 ; 0x598000
00000000003d3ca8	ldr	q5, [x8, #0xf60]
00000000003d3cac	bsl.16b	v3, v5, v4
00000000003d3cb0	fsub.2d	v2, v2, v3
00000000003d3cb4	fmov.2d	v3, #0.50000000
00000000003d3cb8	fmul.2d	v2, v2, v3
00000000003d3cbc	fadd.2d	v0, v0, v2
00000000003d3cc0	fsub.2d	v1, v1, v2
00000000003d3cc4	stp	q0, q1, [sp, #0x10]
00000000003d3cc8	mov	x8, sp
00000000003d3ccc	add	x1, sp, #0x10
00000000003d3cd0	mov	x0, x20
00000000003d3cd4	bl	__ZNK12DocumentBase14PrintToCurRectERKN2cs12RectTemplateIdEE
00000000003d3cd8	ldr	w2, [sp]
00000000003d3cdc	ldr	w8, [sp, #0x30]
00000000003d3ce0	cmp	w2, w8
00000000003d3ce4	b.le	0x3d3d14
00000000003d3ce8	ldr	w1, [sp, #0x34]
00000000003d3cec	ldr	x8, [x19]
00000000003d3cf0	ldr	x8, [x8, #0x10]
00000000003d3cf4	mov	x0, x19
00000000003d3cf8	blr	x8
00000000003d3cfc	ldr	w1, [sp, #0x3c]
00000000003d3d00	ldr	w2, [sp]
00000000003d3d04	ldr	x8, [x19]
00000000003d3d08	ldr	x8, [x8, #0x20]
00000000003d3d0c	mov	x0, x19
00000000003d3d10	blr	x8
00000000003d3d14	ldr	w2, [sp, #0x8]
00000000003d3d18	ldr	w8, [sp, #0x38]
00000000003d3d1c	cmp	w2, w8
00000000003d3d20	b.ge	0x3d3d50
00000000003d3d24	ldr	w1, [sp, #0x34]
00000000003d3d28	ldr	x8, [x19]
00000000003d3d2c	ldr	x8, [x8, #0x10]
00000000003d3d30	mov	x0, x19
00000000003d3d34	blr	x8
00000000003d3d38	ldr	w1, [sp, #0x3c]
00000000003d3d3c	ldr	w2, [sp, #0x8]
00000000003d3d40	ldr	x8, [x19]
00000000003d3d44	ldr	x8, [x8, #0x20]
00000000003d3d48	mov	x0, x19
00000000003d3d4c	blr	x8
00000000003d3d50	ldr	w1, [sp, #0x4]
00000000003d3d54	ldr	w8, [sp, #0x34]
00000000003d3d58	cmp	w1, w8
00000000003d3d5c	b.le	0x3d3d8c
00000000003d3d60	ldr	w2, [sp, #0x30]
00000000003d3d64	ldr	x8, [x19]
00000000003d3d68	ldr	x8, [x8, #0x10]
00000000003d3d6c	mov	x0, x19
00000000003d3d70	blr	x8
00000000003d3d74	ldr	w1, [sp, #0x4]
00000000003d3d78	ldr	w2, [sp, #0x38]
00000000003d3d7c	ldr	x8, [x19]
00000000003d3d80	ldr	x8, [x8, #0x20]
00000000003d3d84	mov	x0, x19
00000000003d3d88	blr	x8
00000000003d3d8c	ldr	w1, [sp, #0xc]
00000000003d3d90	ldr	w8, [sp, #0x3c]
00000000003d3d94	cmp	w1, w8
00000000003d3d98	b.ge	0x3d3dc8
00000000003d3d9c	ldr	w2, [sp, #0x30]
00000000003d3da0	ldr	x8, [x19]
00000000003d3da4	ldr	x8, [x8, #0x10]
00000000003d3da8	mov	x0, x19
00000000003d3dac	blr	x8
00000000003d3db0	ldr	w1, [sp, #0xc]
00000000003d3db4	ldr	w2, [sp, #0x38]
00000000003d3db8	ldr	x8, [x19]
00000000003d3dbc	ldr	x8, [x8, #0x20]
00000000003d3dc0	mov	x0, x19
00000000003d3dc4	blr	x8
00000000003d3dc8	cmp	w21, #0x0
00000000003d3dcc	cset	w1, ne
00000000003d3dd0	ldr	x8, [x19]
00000000003d3dd4	ldr	x8, [x8, #0x158]
00000000003d3dd8	mov	x0, x19
00000000003d3ddc	blr	x8
00000000003d3de0	add	x0, sp, #0x40
00000000003d3de4	bl	__ZN15PenStateRestoreD1Ev
00000000003d3de8	ldp	x29, x30, [sp, #0x80]
00000000003d3dec	ldp	x20, x19, [sp, #0x70]
00000000003d3df0	ldp	x22, x21, [sp, #0x60]
00000000003d3df4	add	sp, sp, #0x90
00000000003d3df8	ret
00000000003d3dfc	bl	___clang_call_terminate
00000000003d3e00	b	0x3d3e14
00000000003d3e04	mov	x20, x0
00000000003d3e08	b	0x3d3e30
00000000003d3e0c	b	0x3d3e14
00000000003d3e10	b	0x3d3e14
00000000003d3e14	mov	x20, x0
00000000003d3e18	cmp	w21, #0x0
00000000003d3e1c	cset	w1, ne
00000000003d3e20	ldr	x8, [x19]
00000000003d3e24	ldr	x8, [x8, #0x158]
00000000003d3e28	mov	x0, x19
00000000003d3e2c	blr	x8
00000000003d3e30	add	x0, sp, #0x40
00000000003d3e34	bl	__ZN15PenStateRestoreD1Ev
00000000003d3e38	mov	x0, x20
00000000003d3e3c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000003d3e40	bl	___clang_call_terminate
```

### `DocumentBase::SetDrawSetting(CDXDatumID, CDVariant const&)`

- **符号原名**：`__ZN12DocumentBase14SetDrawSettingE10CDXDatumIDRK9CDVariant`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：157 行

```asm
00000000003cb724	sub	sp, sp, #0xe0
00000000003cb728	stp	x22, x21, [sp, #0xb0]
00000000003cb72c	stp	x20, x19, [sp, #0xc0]
00000000003cb730	stp	x29, x30, [sp, #0xd0]
00000000003cb734	add	x29, sp, #0xd0
00000000003cb738	mov	x20, x2
00000000003cb73c	mov	x21, x1
00000000003cb740	mov	x19, x0
00000000003cb744	stur	w1, [x29, #-0x34]
00000000003cb748	add	x0, sp, #0x50
00000000003cb74c	mov	x1, x2
00000000003cb750	bl	__ZN9CDVariantC1ERKS_
00000000003cb754	cmp	w21, #0x834
00000000003cb758	b.ne	0x3cb794
00000000003cb75c	mov	x0, x20
00000000003cb760	bl	__ZNK9CDVariant6AsBoolEv
00000000003cb764	tbnz	w0, #0x0, 0x3cb810
00000000003cb768	mov	w8, #0x82b
00000000003cb76c	stur	w8, [x29, #-0x34]
00000000003cb770	add	x0, sp, #0x8
00000000003cb774	mov	w1, #0xffff
00000000003cb778	bl	__ZN9CDVariantC1Ei
00000000003cb77c	add	x0, sp, #0x50
00000000003cb780	add	x1, sp, #0x8
00000000003cb784	bl	__ZN9CDVariantaSERKS_
00000000003cb788	add	x0, sp, #0x8
00000000003cb78c	bl	__ZN9CDVariantD1Ev
00000000003cb790	mov	w21, #0x82b
00000000003cb794	add	x20, x19, #0x1a8
00000000003cb798	ldr	x10, [x19, #0x1b0]
00000000003cb79c	cbz	x10, 0x3cb7e0
00000000003cb7a0	add	x9, x19, #0x1b0
00000000003cb7a4	mov	x8, x9
00000000003cb7a8	ldr	w11, [x10, #0x20]
00000000003cb7ac	add	x12, x10, #0x8
00000000003cb7b0	cmp	w11, w21
00000000003cb7b4	csel	x11, x12, x10, lt
00000000003cb7b8	csel	x8, x8, x10, lt
00000000003cb7bc	ldr	x10, [x11]
00000000003cb7c0	cbnz	x10, 0x3cb7a8
00000000003cb7c4	cmp	x8, x9
00000000003cb7c8	b.eq	0x3cb7e0
00000000003cb7cc	ldr	w9, [x8, #0x20]
00000000003cb7d0	sub	w10, w21, #0x301
00000000003cb7d4	cmp	w21, w9
00000000003cb7d8	ccmp	w10, #0x2, #0x0, ge
00000000003cb7dc	b.hs	0x3cb82c
00000000003cb7e0	sub	x8, x29, #0x34
00000000003cb7e4	str	x8, [sp, #0x8]
00000000003cb7e8	adrp	x2, 687 ; 0x67a000
00000000003cb7ec	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003cb7f0	sub	x1, x29, #0x34
00000000003cb7f4	add	x3, sp, #0x8
00000000003cb7f8	sub	x4, x29, #0x28
00000000003cb7fc	mov	x0, x20
00000000003cb800	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003cb804	add	x0, x0, #0x28
00000000003cb808	add	x1, sp, #0x50
00000000003cb80c	bl	__ZN9CDVariantaSERKS_
00000000003cb810	add	x0, sp, #0x50
00000000003cb814	bl	__ZN9CDVariantD1Ev
00000000003cb818	ldp	x29, x30, [sp, #0xd0]
00000000003cb81c	ldp	x20, x19, [sp, #0xc0]
00000000003cb820	ldp	x22, x21, [sp, #0xb0]
00000000003cb824	add	sp, sp, #0xe0
00000000003cb828	ret
00000000003cb82c	add	x1, x8, #0x28
00000000003cb830	add	x0, sp, #0x8
00000000003cb834	bl	__ZN9CDVariantC1ERKS_
00000000003cb838	sub	x8, x29, #0x34
00000000003cb83c	stur	x8, [x29, #-0x28]
00000000003cb840	adrp	x2, 687 ; 0x67a000
00000000003cb844	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003cb848	sub	x1, x29, #0x34
00000000003cb84c	sub	x3, x29, #0x28
00000000003cb850	sub	x4, x29, #0x30
00000000003cb854	mov	x0, x20
00000000003cb858	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003cb85c	add	x0, x0, #0x28
00000000003cb860	add	x1, sp, #0x50
00000000003cb864	bl	__ZN9CDVariantaSERKS_
00000000003cb868	ldr	w8, [x19, #0x2f8]
00000000003cb86c	ldr	x9, [x19, #0x188]
00000000003cb870	ldr	x8, [x9, x8, lsl #3]
00000000003cb874	add	x0, x8, #0xa40
00000000003cb878	ldr	x8, [x8, #0xa40]
00000000003cb87c	ldr	x8, [x8, #0x10]
00000000003cb880	blr	x8
00000000003cb884	mov	x19, x0
00000000003cb888	ldr	x22, [x19], #0x8
00000000003cb88c	cmp	x22, x19
00000000003cb890	b.eq	0x3cb950
00000000003cb894	ldr	x20, [x22, #0x20]
00000000003cb898	mov	x8, x20
00000000003cb89c	ldr	x9, [x8, #0xa0]!
00000000003cb8a0	ldur	w21, [x29, #-0x34]
00000000003cb8a4	cbz	x9, 0x3cb8dc
00000000003cb8a8	mov	x10, x8
00000000003cb8ac	ldr	w11, [x9, #0x20]
00000000003cb8b0	add	x12, x9, #0x8
00000000003cb8b4	cmp	w11, w21
00000000003cb8b8	csel	x11, x12, x9, lt
00000000003cb8bc	csel	x10, x10, x9, lt
00000000003cb8c0	ldr	x9, [x11]
00000000003cb8c4	cbnz	x9, 0x3cb8ac
00000000003cb8c8	cmp	x10, x8
00000000003cb8cc	b.eq	0x3cb8dc
00000000003cb8d0	ldr	w8, [x10, #0x20]
00000000003cb8d4	cmp	w21, w8
00000000003cb8d8	b.ge	0x3cb928
00000000003cb8dc	add	x2, sp, #0x8
00000000003cb8e0	mov	x0, x20
00000000003cb8e4	mov	x1, x21
00000000003cb8e8	bl	__ZN8CDObject14SetDrawSettingE10CDXDatumIDRK9CDVariant
00000000003cb8ec	ldr	x9, [x22, #0x8]
00000000003cb8f0	cbz	x9, 0x3cb904
00000000003cb8f4	mov	x8, x9
00000000003cb8f8	ldr	x9, [x9]
00000000003cb8fc	cbnz	x9, 0x3cb8f4
00000000003cb900	b	0x3cb918
00000000003cb904	ldr	x8, [x22, #0x10]
00000000003cb908	ldr	x9, [x8]
00000000003cb90c	cmp	x9, x22
00000000003cb910	mov	x22, x8
00000000003cb914	b.ne	0x3cb904
00000000003cb918	mov	x22, x8
00000000003cb91c	cmp	x8, x19
00000000003cb920	b.ne	0x3cb894
00000000003cb924	b	0x3cb950
00000000003cb928	ldr	x8, [x20]
00000000003cb92c	ldr	x8, [x8, #0x50]
00000000003cb930	mov	x0, x20
00000000003cb934	mov	x1, x21
00000000003cb938	blr	x8
00000000003cb93c	mov	x2, x0
00000000003cb940	mov	x0, x20
00000000003cb944	mov	x1, x21
00000000003cb948	bl	__ZN8CDObject14SetDrawSettingE10CDXDatumIDRK9CDVariant
00000000003cb94c	b	0x3cb8ec
00000000003cb950	add	x0, sp, #0x8
00000000003cb954	bl	__ZN9CDVariantD1Ev
00000000003cb958	b	0x3cb810
00000000003cb95c	b	0x3cb97c
00000000003cb960	b	0x3cb974
00000000003cb964	b	0x3cb97c
00000000003cb968	b	0x3cb974
00000000003cb96c	b	0x3cb97c
00000000003cb970	b	0x3cb974
00000000003cb974	mov	x19, x0
00000000003cb978	b	0x3cb988
00000000003cb97c	mov	x19, x0
00000000003cb980	add	x0, sp, #0x8
00000000003cb984	bl	__ZN9CDVariantD1Ev
00000000003cb988	add	x0, sp, #0x50
00000000003cb98c	bl	__ZN9CDVariantD1Ev
00000000003cb990	mov	x0, x19
00000000003cb994	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentBase::DrawXHair(CwPortBase&, cs::RectTemplate<double>*) const`

- **符号原名**：`__ZNK12DocumentBase9DrawXHairER10CwPortBasePN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：151 行

```asm
00000000003d332c	sub	sp, sp, #0xc0
00000000003d3330	stp	x24, x23, [sp, #0x80]
00000000003d3334	stp	x22, x21, [sp, #0x90]
00000000003d3338	stp	x20, x19, [sp, #0xa0]
00000000003d333c	stp	x29, x30, [sp, #0xb0]
00000000003d3340	add	x29, sp, #0xb0
00000000003d3344	ldrb	w8, [x0, #0x128]
00000000003d3348	cbz	w8, 0x3d34f0
00000000003d334c	mov	x22, x2
00000000003d3350	mov	x19, x1
00000000003d3354	mov	x20, x0
00000000003d3358	stp	xzr, xzr, [x29, #-0x48]
00000000003d335c	stur	xzr, [x29, #-0x38]
00000000003d3360	add	x0, sp, #0x48
00000000003d3364	bl	__ZN15PenStateRestoreC1EP10CwPortBase
00000000003d3368	add	x0, sp, #0x40
00000000003d336c	mov	x1, x19
00000000003d3370	bl	__ZN17ClipRegionRestoreC1EP10CwPortBase
00000000003d3374	ldrb	w23, [x19, #0x20]
00000000003d3378	ldr	x8, [x19]
00000000003d337c	ldr	x8, [x8, #0x158]
00000000003d3380	mov	x0, x19
00000000003d3384	mov	w1, #0x0
00000000003d3388	blr	x8
00000000003d338c	adrp	x8, 681 ; 0x67c000
00000000003d3390	add	x8, x8, #0x688
00000000003d3394	add	x8, x8, #0x10
00000000003d3398	stp	x8, x19, [sp, #0x28]
00000000003d339c	ldr	x8, [x19, #0x68]
00000000003d33a0	str	x8, [sp, #0x38]
00000000003d33a4	ldr	w8, [x20, #0x2f8]
00000000003d33a8	ldr	x9, [x20, #0x188]
00000000003d33ac	ldr	x8, [x9, x8, lsl #3]
00000000003d33b0	ldr	x21, [x8, #0x2b0]
00000000003d33b4	add	x0, sp, #0x10
00000000003d33b8	mov	w1, #0x3
00000000003d33bc	bl	__ZN7CDColorC1E11ColorMethod
00000000003d33c0	ldr	x8, [x19]
00000000003d33c4	ldr	x8, [x8, #0x30]
00000000003d33c8	add	x1, sp, #0x10
00000000003d33cc	mov	x0, x19
00000000003d33d0	blr	x8
00000000003d33d4	ldr	w8, [x20, #0x2f8]
00000000003d33d8	tbnz	w8, #0x1f, 0x3d33f4
00000000003d33dc	ldp	x9, x10, [x20, #0x188]
00000000003d33e0	sub	x10, x10, x9
00000000003d33e4	cmp	x8, x10, asr #3
00000000003d33e8	b.hs	0x3d33f4
00000000003d33ec	ldr	x1, [x9, x8, lsl #3]
00000000003d33f0	b	0x3d33f8
00000000003d33f4	mov	x1, #0x0
00000000003d33f8	mov	x0, x19
00000000003d33fc	bl	__ZN10CwPortBase7SetPageEPK4Page
00000000003d3400	ldr	x8, [x19]
00000000003d3404	ldr	x8, [x8, #0xf8]
00000000003d3408	mov	x0, x19
00000000003d340c	blr	x8
00000000003d3410	mov	x0, x19
00000000003d3414	bl	__ZN10CwPortBase18SetComplementColorEv
00000000003d3418	cbz	x22, 0x3d3448
00000000003d341c	mov	x8, sp
00000000003d3420	mov	x0, x21
00000000003d3424	mov	x1, x22
00000000003d3428	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
00000000003d342c	ldr	q0, [sp]
00000000003d3430	str	q0, [sp, #0x10]
00000000003d3434	ldr	q0, [sp, #0x10]
00000000003d3438	adrp	x8, 439 ; 0x58a000
00000000003d343c	ldr	q1, [x8, #0xa80]
00000000003d3440	add.4s	v0, v0, v1
00000000003d3444	b	0x3d3460
00000000003d3448	ldr	x8, [x19]
00000000003d344c	ldr	x9, [x8, #0x50]
00000000003d3450	mov	x8, sp
00000000003d3454	mov	x0, x19
00000000003d3458	blr	x9
00000000003d345c	ldr	q0, [sp]
00000000003d3460	str	q0, [sp, #0x10]
00000000003d3464	ldr	x8, [x19]
00000000003d3468	ldr	x8, [x8, #0x188]
00000000003d346c	mov	x0, x19
00000000003d3470	mov	w1, #0x1
00000000003d3474	blr	x8
00000000003d3478	mov	x0, x20
00000000003d347c	mov	w1, #0x301
00000000003d3480	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
00000000003d3484	mov	x8, sp
00000000003d3488	bl	__ZNK9CDVariant7AsColorEv
00000000003d348c	add	x1, sp, #0x10
00000000003d3490	sub	x3, x29, #0x48
00000000003d3494	mov	x4, sp
00000000003d3498	mov	x0, x20
00000000003d349c	mov	x2, x21
00000000003d34a0	bl	__ZNK12DocumentBase19FillXHairPrimitivesERKN2cs12RectTemplateIiEEPK8DocScaleRNSt3__16vectorI16GraphicPrimitiveNS8_9allocatorISA_EEEERK7CDColor
00000000003d34a4	sub	x1, x29, #0x48
00000000003d34a8	mov	x0, x19
00000000003d34ac	bl	__ZN10CwPortBase16RenderPrimitivesERKNSt3__16vectorI16GraphicPrimitiveNS0_9allocatorIS2_EEEE
00000000003d34b0	add	x0, sp, #0x28
00000000003d34b4	bl	__ZN15PortPageRestoreD2Ev
00000000003d34b8	cmp	w23, #0x0
00000000003d34bc	cset	w1, ne
00000000003d34c0	ldr	x8, [x19]
00000000003d34c4	ldr	x8, [x8, #0x158]
00000000003d34c8	mov	x0, x19
00000000003d34cc	blr	x8
00000000003d34d0	add	x0, sp, #0x40
00000000003d34d4	bl	__ZN17ClipRegionRestoreD1Ev
00000000003d34d8	add	x0, sp, #0x48
00000000003d34dc	bl	__ZN15PenStateRestoreD1Ev
00000000003d34e0	sub	x8, x29, #0x48
00000000003d34e4	str	x8, [sp, #0x48]
00000000003d34e8	add	x0, sp, #0x48
00000000003d34ec	bl	__ZNSt3__16vectorI16GraphicPrimitiveNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003d34f0	ldp	x29, x30, [sp, #0xb0]
00000000003d34f4	ldp	x20, x19, [sp, #0xa0]
00000000003d34f8	ldp	x22, x21, [sp, #0x90]
00000000003d34fc	ldp	x24, x23, [sp, #0x80]
00000000003d3500	add	sp, sp, #0xc0
00000000003d3504	ret
00000000003d3508	b	0x3d3538
00000000003d350c	b	0x3d3538
00000000003d3510	bl	___clang_call_terminate
00000000003d3514	b	0x3d3538
00000000003d3518	mov	x20, x0
00000000003d351c	b	0x3d355c
00000000003d3520	mov	x20, x0
00000000003d3524	b	0x3d3564
00000000003d3528	mov	x20, x0
00000000003d352c	b	0x3d356c
00000000003d3530	b	0x3d3538
00000000003d3534	b	0x3d3538
00000000003d3538	mov	x20, x0
00000000003d353c	add	x0, sp, #0x28
00000000003d3540	bl	__ZN15PortPageRestoreD2Ev
00000000003d3544	cmp	w23, #0x0
00000000003d3548	cset	w1, ne
00000000003d354c	ldr	x8, [x19]
00000000003d3550	ldr	x8, [x8, #0x158]
00000000003d3554	mov	x0, x19
00000000003d3558	blr	x8
00000000003d355c	add	x0, sp, #0x40
00000000003d3560	bl	__ZN17ClipRegionRestoreD1Ev
00000000003d3564	add	x0, sp, #0x48
00000000003d3568	bl	__ZN15PenStateRestoreD1Ev
00000000003d356c	sub	x8, x29, #0x48
00000000003d3570	str	x8, [sp, #0x48]
00000000003d3574	add	x0, sp, #0x48
00000000003d3578	bl	__ZNSt3__16vectorI16GraphicPrimitiveNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003d357c	mov	x0, x20
00000000003d3580	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000003d3584	bl	___clang_call_terminate
```

### `DocumentBase::SetModified()`

- **符号原名**：`__ZN12DocumentBase11SetModifiedEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：143 行

```asm
00000000003cbbd4	sub	sp, sp, #0xb0
00000000003cbbd8	stp	x22, x21, [sp, #0x80]
00000000003cbbdc	stp	x20, x19, [sp, #0x90]
00000000003cbbe0	stp	x29, x30, [sp, #0xa0]
00000000003cbbe4	add	x29, sp, #0xa0
00000000003cbbe8	mov	x19, x0
00000000003cbbec	ldr	x8, [x0, #0x100]
00000000003cbbf0	cbz	x8, 0x3cbcc0
00000000003cbbf4	ldr	w20, [x8, #0x7c]
00000000003cbbf8	adrp	x21, 585 ; 0x614000
00000000003cbbfc	add	x21, x21, #0xcff ; literal pool for: ""
00000000003cbc00	add	x0, sp, #0x50
00000000003cbc04	mov	x1, x21
00000000003cbc08	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cbc0c	add	x0, sp, #0x38
00000000003cbc10	mov	x1, x21
00000000003cbc14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cbc18	adrp	x1, 585 ; 0x614000
00000000003cbc1c	add	x1, x1, #0xcff ; literal pool for: ""
00000000003cbc20	add	x0, sp, #0x20
00000000003cbc24	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cbc28	adrp	x1, 585 ; 0x614000
00000000003cbc2c	add	x1, x1, #0xcff ; literal pool for: ""
00000000003cbc30	add	x0, sp, #0x8
00000000003cbc34	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cbc38	sub	x8, x29, #0x38
00000000003cbc3c	add	x1, sp, #0x50
00000000003cbc40	add	x2, sp, #0x38
00000000003cbc44	add	x3, sp, #0x20
00000000003cbc48	add	x4, sp, #0x8
00000000003cbc4c	mov	x0, x20
00000000003cbc50	bl	__Z14Rsrc_GetStringiRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
00000000003cbc54	add	x20, x19, #0x3e8
00000000003cbc58	ldrsb	w8, [x19, #0x3ff]
00000000003cbc5c	tbz	w8, #0x1f, 0x3cbc68
00000000003cbc60	ldr	x0, [x20]
00000000003cbc64	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cbc68	ldur	q0, [x29, #-0x38]
00000000003cbc6c	str	q0, [x20]
00000000003cbc70	ldur	x8, [x29, #-0x28]
00000000003cbc74	str	x8, [x20, #0x10]
00000000003cbc78	sturb	wzr, [x29, #-0x21]
00000000003cbc7c	sturb	wzr, [x29, #-0x38]
00000000003cbc80	ldrsb	w8, [sp, #0x1f]
00000000003cbc84	tbz	w8, #0x1f, 0x3cbc90
00000000003cbc88	ldr	x0, [sp, #0x8]
00000000003cbc8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cbc90	ldrsb	w8, [sp, #0x37]
00000000003cbc94	tbz	w8, #0x1f, 0x3cbca0
00000000003cbc98	ldr	x0, [sp, #0x20]
00000000003cbc9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cbca0	ldrsb	w8, [sp, #0x4f]
00000000003cbca4	tbz	w8, #0x1f, 0x3cbcb0
00000000003cbca8	ldr	x0, [sp, #0x38]
00000000003cbcac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cbcb0	ldrsb	w8, [sp, #0x67]
00000000003cbcb4	tbz	w8, #0x1f, 0x3cbcc0
00000000003cbcb8	ldr	x0, [sp, #0x50]
00000000003cbcbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cbcc0	ldrsb	w8, [x19, #0x3ff]
00000000003cbcc4	tbnz	w8, #0x1f, 0x3cbd28
00000000003cbcc8	and	x8, x8, #0xff
00000000003cbccc	cbnz	x8, 0x3cbce0
00000000003cbcd0	add	x0, x19, #0x3e8
00000000003cbcd4	adrp	x1, 588 ; 0x617000
00000000003cbcd8	add	x1, x1, #0x357 ; literal pool for: "Unknown"
00000000003cbcdc	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003cbce0	ldr	w8, [x19, #0x2f8]
00000000003cbce4	tbnz	w8, #0x1f, 0x3cbd40
00000000003cbce8	ldp	x9, x10, [x19, #0x188]
00000000003cbcec	sub	x10, x10, x9
00000000003cbcf0	cmp	x8, x10, asr #3
00000000003cbcf4	b.hs	0x3cbd40
00000000003cbcf8	ldr	x8, [x9, x8, lsl #3]
00000000003cbcfc	cbz	x8, 0x3cbd40
00000000003cbd00	add	x0, x8, #0x518
00000000003cbd04	bl	__ZNK12CdAllObjects18InvalidateDocumentEv
00000000003cbd08	ldr	w8, [x19, #0x2f8]
00000000003cbd0c	tbnz	w8, #0x1f, 0x3cbd34
00000000003cbd10	ldp	x9, x10, [x19, #0x188]
00000000003cbd14	sub	x10, x10, x9
00000000003cbd18	cmp	x8, x10, asr #3
00000000003cbd1c	b.hs	0x3cbd34
00000000003cbd20	ldr	x8, [x9, x8, lsl #3]
00000000003cbd24	b	0x3cbd38
00000000003cbd28	ldr	x8, [x19, #0x3f0]
00000000003cbd2c	cbnz	x8, 0x3cbce0
00000000003cbd30	b	0x3cbcd0
00000000003cbd34	mov	x8, #0x0
00000000003cbd38	add	x0, x8, #0x2b8
00000000003cbd3c	bl	__ZNK13CdLassoedOnly18InvalidateDocumentEv
00000000003cbd40	ldrb	w8, [x19, #0x8]
00000000003cbd44	cbnz	w8, 0x3cbd98
00000000003cbd48	ldr	w8, [x19, #0x274]
00000000003cbd4c	cmp	w8, #0x0
00000000003cbd50	b.gt	0x3cbd98
00000000003cbd54	bl	0x5747f8 ; symbol stub for: __ZN7TimeRec11CurrentTimeEv
00000000003cbd58	str	d0, [x19, #0x68]
00000000003cbd5c	ldr	w8, [x19, #0x410]
00000000003cbd60	add	w8, w8, #0x1
00000000003cbd64	str	w8, [x19, #0x410]
00000000003cbd68	ldrb	w8, [x19, #0x288]
00000000003cbd6c	cbnz	w8, 0x3cbd98
00000000003cbd70	bl	0x5747f8 ; symbol stub for: __ZN7TimeRec11CurrentTimeEv
00000000003cbd74	str	d0, [x19, #0x60]
00000000003cbd78	ldr	x8, [x19]
00000000003cbd7c	ldr	x8, [x8, #0xe8]
00000000003cbd80	mov	x0, x19
00000000003cbd84	mov	w1, #0x1
00000000003cbd88	blr	x8
00000000003cbd8c	ldr	x1, [x19, #0x280]
00000000003cbd90	mov	x0, x19
00000000003cbd94	bl	__ZN12DocumentBase15SetNameFromFileEPK6CwFile
00000000003cbd98	ldp	x29, x30, [sp, #0xa0]
00000000003cbd9c	ldp	x20, x19, [sp, #0x90]
00000000003cbda0	ldp	x22, x21, [sp, #0x80]
00000000003cbda4	add	sp, sp, #0xb0
00000000003cbda8	ret
00000000003cbdac	mov	x19, x0
00000000003cbdb0	ldrsb	w8, [sp, #0x1f]
00000000003cbdb4	tbz	w8, #0x1f, 0x3cbdc8
00000000003cbdb8	ldr	x0, [sp, #0x8]
00000000003cbdbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cbdc0	b	0x3cbdc8
00000000003cbdc4	mov	x19, x0
00000000003cbdc8	ldrsb	w8, [sp, #0x37]
00000000003cbdcc	tbz	w8, #0x1f, 0x3cbde0
00000000003cbdd0	ldr	x0, [sp, #0x20]
00000000003cbdd4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cbdd8	b	0x3cbde0
00000000003cbddc	mov	x19, x0
00000000003cbde0	ldrsb	w8, [sp, #0x4f]
00000000003cbde4	tbz	w8, #0x1f, 0x3cbdf8
00000000003cbde8	ldr	x0, [sp, #0x38]
00000000003cbdec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cbdf0	b	0x3cbdf8
00000000003cbdf4	mov	x19, x0
00000000003cbdf8	ldrsb	w8, [sp, #0x67]
00000000003cbdfc	tbz	w8, #0x1f, 0x3cbe08
00000000003cbe00	ldr	x0, [sp, #0x50]
00000000003cbe04	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cbe08	mov	x0, x19
00000000003cbe0c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentBase::SetSizeFromLayoutCalculator(DocumentPageLayoutCalculator const&)`

- **符号原名**：`__ZN12DocumentBase27SetSizeFromLayoutCalculatorERK28DocumentPageLayoutCalculator`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：139 行

```asm
00000000003d4de8	sub	sp, sp, #0x70
00000000003d4dec	stp	d9, d8, [sp, #0x20]
00000000003d4df0	stp	x24, x23, [sp, #0x30]
00000000003d4df4	stp	x22, x21, [sp, #0x40]
00000000003d4df8	stp	x20, x19, [sp, #0x50]
00000000003d4dfc	stp	x29, x30, [sp, #0x60]
00000000003d4e00	add	x29, sp, #0x60
00000000003d4e04	mov	x20, x1
00000000003d4e08	mov	x19, x0
00000000003d4e0c	ldr	w8, [x0, #0x2f8]
00000000003d4e10	ldr	x9, [x0, #0x188]
00000000003d4e14	ldr	x8, [x9, x8, lsl #3]
00000000003d4e18	add	x23, x0, #0x21c
00000000003d4e1c	ldr	x8, [x8, #0x2b0]
00000000003d4e20	ldr	d8, [x8, #0x8]
00000000003d4e24	adrp	x8, 824 ; 0x70c000
00000000003d4e28	add	x8, x8, #0x808
00000000003d4e2c	ldrb	w8, [x8]
00000000003d4e30	cbnz	w8, 0x3d4e40
00000000003d4e34	mov	x21, x19
00000000003d4e38	ldr	x8, [x21, #0x50]!
00000000003d4e3c	cbz	x8, 0x3d4fbc
00000000003d4e40	mov	x0, x19
00000000003d4e44	bl	__ZN12DocumentBase15GetPrinterScaleEv
00000000003d4e48	ldrb	w8, [x20]
00000000003d4e4c	strb	w8, [x19, #0x218]
00000000003d4e50	ldur	d0, [x20, #0x4]
00000000003d4e54	rev64.2s	v0, v0
00000000003d4e58	str	d0, [x23]
00000000003d4e5c	ldr	q0, [x20, #0x10]
00000000003d4e60	ext.16b	v0, v0, v0, #0x8
00000000003d4e64	stur	q0, [x23, #0xc]
00000000003d4e68	ldr	d0, [x20, #0x20]
00000000003d4e6c	str	d0, [x19, #0x238]
00000000003d4e70	ldur	q0, [x20, #0x28]
00000000003d4e74	ldur	q1, [x20, #0x38]
00000000003d4e78	stur	q1, [x19, #0x28]
00000000003d4e7c	stur	q0, [x19, #0x18]
00000000003d4e80	mov	x8, sp
00000000003d4e84	mov	x0, x20
00000000003d4e88	bl	__ZNK28DocumentPageLayoutCalculator11GetPageRectEv
00000000003d4e8c	mov	x1, sp
00000000003d4e90	mov	x0, x19
00000000003d4e94	bl	__ZN12DocumentBase11SetPageRectERKN2cs12RectTemplateIdEE
00000000003d4e98	ldr	x8, [x19]
00000000003d4e9c	ldr	x8, [x8, #0x120]
00000000003d4ea0	mov	x0, x19
00000000003d4ea4	blr	x8
00000000003d4ea8	mov	x0, x19
00000000003d4eac	bl	__ZN12DocumentBase26SSetupDocumentsMaxZoomSizeEPS_
00000000003d4eb0	ldr	x0, [x19, #0x268]
00000000003d4eb4	cbz	x0, 0x3d4ec4
00000000003d4eb8	ldr	x8, [x0]
00000000003d4ebc	ldr	x8, [x8, #0xa8]
00000000003d4ec0	blr	x8
00000000003d4ec4	ldr	w8, [x19, #0x2f8]
00000000003d4ec8	tbnz	w8, #0x1f, 0x3d4ee8
00000000003d4ecc	ldr	x9, [x19, #0x188]
00000000003d4ed0	ldr	x9, [x9, x8, lsl #3]
00000000003d4ed4	ldr	x10, [x9, #0x2b0]
00000000003d4ed8	ldr	d0, [x10, #0x8]
00000000003d4edc	fcmp	d8, d0
00000000003d4ee0	b.ne	0x3d4f04
00000000003d4ee4	b	0x3d4f14
00000000003d4ee8	mov	x9, #0x0
00000000003d4eec	mov	x20, #0x0
00000000003d4ef0	mov	w8, #0x2b0
00000000003d4ef4	ldr	x8, [x8]
00000000003d4ef8	ldr	d0, [x8, #0x8]
00000000003d4efc	fcmp	d8, d0
00000000003d4f00	b.eq	0x3d4f34
00000000003d4f04	add	x0, x9, #0xa40
00000000003d4f08	bl	__ZNK11CdSelection15InvalAllObjectsEv
00000000003d4f0c	ldr	w8, [x19, #0x2f8]
00000000003d4f10	tbnz	w8, #0x1f, 0x3d4f30
00000000003d4f14	mov	w8, w8
00000000003d4f18	ldp	x9, x10, [x19, #0x188]
00000000003d4f1c	sub	x10, x10, x9
00000000003d4f20	cmp	x8, x10, asr #3
00000000003d4f24	b.hs	0x3d4f30
00000000003d4f28	ldr	x20, [x9, x8, lsl #3]
00000000003d4f2c	b	0x3d4f34
00000000003d4f30	mov	x20, #0x0
00000000003d4f34	add	x0, x20, #0x518
00000000003d4f38	bl	__ZNK11CdSelection23RefreshCachedAtomLabelsEv
00000000003d4f3c	ldr	x20, [x20, #0x5c8]
00000000003d4f40	ldr	x21, [x20], #0x8
00000000003d4f44	cmp	x21, x20
00000000003d4f48	b.eq	0x3d4fa0
00000000003d4f4c	ldr	x19, [x21, #0x20]
00000000003d4f50	mov	x0, x19
00000000003d4f54	bl	__ZN6CDText15ResetLineStartsEv
00000000003d4f58	ldr	x8, [x19]
00000000003d4f5c	ldr	x8, [x8, #0xb0]
00000000003d4f60	mov	x0, x19
00000000003d4f64	blr	x8
00000000003d4f68	ldr	x9, [x21, #0x8]
00000000003d4f6c	cbz	x9, 0x3d4f80
00000000003d4f70	mov	x8, x9
00000000003d4f74	ldr	x9, [x9]
00000000003d4f78	cbnz	x9, 0x3d4f70
00000000003d4f7c	b	0x3d4f94
00000000003d4f80	ldr	x8, [x21, #0x10]
00000000003d4f84	ldr	x9, [x8]
00000000003d4f88	cmp	x9, x21
00000000003d4f8c	mov	x21, x8
00000000003d4f90	b.ne	0x3d4f80
00000000003d4f94	mov	x21, x8
00000000003d4f98	cmp	x8, x20
00000000003d4f9c	b.ne	0x3d4f4c
00000000003d4fa0	ldp	x29, x30, [sp, #0x60]
00000000003d4fa4	ldp	x20, x19, [sp, #0x50]
00000000003d4fa8	ldp	x22, x21, [sp, #0x40]
00000000003d4fac	ldp	x24, x23, [sp, #0x30]
00000000003d4fb0	ldp	d9, d8, [sp, #0x20]
00000000003d4fb4	add	sp, sp, #0x70
00000000003d4fb8	ret
00000000003d4fbc	bl	__Z17CheckValidPrinterv
00000000003d4fc0	mov	x22, x0
00000000003d4fc4	mov	x0, x19
00000000003d4fc8	bl	__ZN12DocumentBase14MyPrintDefaultEv
00000000003d4fcc	cbz	w22, 0x3d4e40
00000000003d4fd0	stp	xzr, xzr, [sp]
00000000003d4fd4	mov	x1, sp
00000000003d4fd8	mov	x0, x21
00000000003d4fdc	bl	__ZNSt3__110shared_ptrI10CwPrintMacEaSB8ue170006EOS2_
00000000003d4fe0	ldr	x21, [sp, #0x8]
00000000003d4fe4	cbz	x21, 0x3d4e40
00000000003d4fe8	add	x8, x21, #0x8
00000000003d4fec	mov	x9, #-0x1
00000000003d4ff0	ldaddal	x9, x8, [x8]
00000000003d4ff4	cbnz	x8, 0x3d4e40
00000000003d4ff8	ldr	x8, [x21]
00000000003d4ffc	ldr	x8, [x8, #0x10]
00000000003d5000	mov	x0, x21
00000000003d5004	blr	x8
00000000003d5008	mov	x0, x21
00000000003d500c	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000003d5010	b	0x3d4e40
```

### `DocumentBase::PerformUndo()`

- **符号原名**：`__ZN12DocumentBase11PerformUndoEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：138 行

```asm
00000000003d658c	stp	x22, x21, [sp, #-0x30]!
00000000003d6590	stp	x20, x19, [sp, #0x10]
00000000003d6594	stp	x29, x30, [sp, #0x20]
00000000003d6598	add	x29, sp, #0x20
00000000003d659c	mov	x19, x0
00000000003d65a0	ldrb	w22, [x0, #0x278]
00000000003d65a4	mov	w8, #0x1
00000000003d65a8	strb	w8, [x0, #0x278]
00000000003d65ac	bl	__ZNK12DocumentBase11UndoEnabledEv
00000000003d65b0	tbz	w0, #0x0, 0x3d6754
00000000003d65b4	ldr	x20, [x19, #0x100]
00000000003d65b8	cbnz	x20, 0x3d65dc
00000000003d65bc	mov	x0, x19
00000000003d65c0	bl	__ZN12DocumentBase12PopUndoStackEv
00000000003d65c4	mov	x1, x0
00000000003d65c8	ldr	x8, [x19]
00000000003d65cc	ldr	x8, [x8, #0x90]
00000000003d65d0	mov	x0, x19
00000000003d65d4	blr	x8
00000000003d65d8	ldr	x20, [x19, #0x100]
00000000003d65dc	mov	w0, #0xa0
00000000003d65e0	bl	0x5759bc ; symbol stub for: __Znwm
00000000003d65e4	mov	x21, x0
00000000003d65e8	adrp	x1, 718 ; 0x6a4000
00000000003d65ec	add	x1, x1, #0x700
00000000003d65f0	adrp	x2, 709 ; 0x69b000
00000000003d65f4	add	x2, x2, #0x4d8
00000000003d65f8	mov	x0, x19
00000000003d65fc	mov	x3, #0x0
00000000003d6600	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003d6604	mov	x1, x0
00000000003d6608	ldr	w2, [x20]
00000000003d660c	mov	x0, x21
00000000003d6610	bl	__ZN15SavedUndoRecordC1EP11DocumentMacj
00000000003d6614	str	x21, [x19, #0x100]
00000000003d6618	ldr	w8, [x20, #0x7c]
00000000003d661c	str	w8, [x21, #0x7c]
00000000003d6620	ldr	x8, [x19, #0xc8]
00000000003d6624	cbz	x8, 0x3d6658
00000000003d6628	ldr	x9, [x19, #0xc0]
00000000003d662c	add	x8, x8, x9
00000000003d6630	sub	x8, x8, #0x1
00000000003d6634	ldr	x9, [x19, #0xa8]
00000000003d6638	lsr	x10, x8, #6
00000000003d663c	and	x10, x10, #0x3fffffffffffff8
00000000003d6640	ldr	x9, [x9, x10]
00000000003d6644	and	x8, x8, #0x1ff
00000000003d6648	ldr	x8, [x9, x8, lsl #3]
00000000003d664c	cbz	x8, 0x3d6658
00000000003d6650	ldr	w21, [x8]
00000000003d6654	b	0x3d665c
00000000003d6658	mov	w21, #0x0
00000000003d665c	adrp	x1, 718 ; 0x6a4000
00000000003d6660	add	x1, x1, #0x700
00000000003d6664	adrp	x2, 709 ; 0x69b000
00000000003d6668	add	x2, x2, #0x4d8
00000000003d666c	mov	x0, x19
00000000003d6670	mov	x3, #0x0
00000000003d6674	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003d6678	mov	x1, x0
00000000003d667c	mov	x0, x20
00000000003d6680	bl	__ZN15SavedUndoRecord7PerformEP11DocumentMac
00000000003d6684	adrp	x1, 718 ; 0x6a4000
00000000003d6688	add	x1, x1, #0x700
00000000003d668c	adrp	x2, 709 ; 0x69b000
00000000003d6690	add	x2, x2, #0x4d8
00000000003d6694	mov	x0, x19
00000000003d6698	mov	x3, #0x0
00000000003d669c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003d66a0	cbz	x0, 0x3d66ac
00000000003d66a4	mov	x1, x21
00000000003d66a8	bl	__ZN12_GLOBAL__N_119UpdateModifiedStateER11DocumentMacj
00000000003d66ac	ldr	x8, [x19, #0xc8]
00000000003d66b0	cbz	x8, 0x3d66f4
00000000003d66b4	ldr	x9, [x19, #0xc0]
00000000003d66b8	add	x8, x8, x9
00000000003d66bc	sub	x8, x8, #0x1
00000000003d66c0	ldr	x9, [x19, #0xa8]
00000000003d66c4	lsr	x10, x8, #6
00000000003d66c8	and	x10, x10, #0x3fffffffffffff8
00000000003d66cc	ldr	x9, [x9, x10]
00000000003d66d0	and	x8, x8, #0x1ff
00000000003d66d4	ldr	x8, [x9, x8, lsl #3]
00000000003d66d8	add	x9, x8, #0x20
00000000003d66dc	add	x0, x19, #0x200
00000000003d66e0	cmp	x0, x9
00000000003d66e4	b.eq	0x3d66f4
00000000003d66e8	ldr	x1, [x8, #0x20]
00000000003d66ec	add	x2, x8, #0x28
00000000003d66f0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000003d66f4	ldr	x8, [x19]
00000000003d66f8	ldr	x8, [x8, #0x88]
00000000003d66fc	mov	x0, x19
00000000003d6700	blr	x8
00000000003d6704	ldr	x8, [x19, #0xf8]
00000000003d6708	cbz	x8, 0x3d6748
00000000003d670c	ldr	x9, [x19, #0xf0]
00000000003d6710	add	x8, x8, x9
00000000003d6714	sub	x8, x8, #0x1
00000000003d6718	ldr	x9, [x19, #0xd8]
00000000003d671c	lsr	x10, x8, #6
00000000003d6720	and	x10, x10, #0x3fffffffffffff8
00000000003d6724	ldr	x9, [x9, x10]
00000000003d6728	and	x8, x8, #0x1ff
00000000003d672c	ldr	x8, [x9, x8, lsl #3]
00000000003d6730	cmp	x8, x20
00000000003d6734	b.eq	0x3d6748
00000000003d6738	add	x0, x8, #0x20
00000000003d673c	ldr	x1, [x20, #0x20]
00000000003d6740	add	x2, x20, #0x28
00000000003d6744	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000003d6748	mov	x0, x20
00000000003d674c	bl	__ZN15SavedUndoRecordD1Ev
00000000003d6750	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d6754	strb	w22, [x19, #0x278]
00000000003d6758	mov	w0, #0x0
00000000003d675c	ldp	x29, x30, [sp, #0x20]
00000000003d6760	ldp	x20, x19, [sp, #0x10]
00000000003d6764	ldp	x22, x21, [sp], #0x30
00000000003d6768	ret
00000000003d676c	b	0x3d6790
00000000003d6770	mov	x8, x21
00000000003d6774	mov	x21, x0
00000000003d6778	mov	x0, x8
00000000003d677c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d6780	b	0x3d6794
00000000003d6784	mov	x21, x0
00000000003d6788	cbnz	x20, 0x3d6794
00000000003d678c	b	0x3d67a8
00000000003d6790	mov	x21, x0
00000000003d6794	mov	x0, x20
00000000003d6798	bl	__ZN15SavedUndoRecordD1Ev
00000000003d679c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d67a0	b	0x3d67a8
00000000003d67a4	mov	x21, x0
00000000003d67a8	strb	w22, [x19, #0x278]
00000000003d67ac	mov	x0, x21
00000000003d67b0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentBase::ReportDisappearingFile(CwFile*, short)`

- **符号原名**：`__ZN12DocumentBase22ReportDisappearingFileEP6CwFiles`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：137 行

```asm
00000000003d49dc	sub	sp, sp, #0x1d0
00000000003d49e0	stp	x28, x27, [sp, #0x190]
00000000003d49e4	stp	x22, x21, [sp, #0x1a0]
00000000003d49e8	stp	x20, x19, [sp, #0x1b0]
00000000003d49ec	stp	x29, x30, [sp, #0x1c0]
00000000003d49f0	add	x29, sp, #0x1c0
00000000003d49f4	mov	x19, x2
00000000003d49f8	mov	x20, x0
00000000003d49fc	stp	xzr, xzr, [x29, #-0x50]
00000000003d4a00	stur	xzr, [x29, #-0x40]
00000000003d4a04	cbz	x1, 0x3d4a24
00000000003d4a08	add	x8, sp, #0x68
00000000003d4a0c	mov	x0, x1
00000000003d4a10	bl	__ZNK13FileInterface14GetDisplayNameEv
00000000003d4a14	ldur	q0, [sp, #0x68]
00000000003d4a18	stur	q0, [x29, #-0x50]
00000000003d4a1c	ldr	x8, [sp, #0x78]
00000000003d4a20	stur	x8, [x29, #-0x40]
00000000003d4a24	cbz	x20, 0x3d4a30
00000000003d4a28	mov	x0, x20
00000000003d4a2c	bl	__ZN12DocumentBase8UntitledEv
00000000003d4a30	add	x0, sp, #0x68
00000000003d4a34	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000003d4a38	add	x20, sp, #0x68
00000000003d4a3c	add	x0, sp, #0x68
00000000003d4a40	mov	x1, x19
00000000003d4a44	bl	0x5756ec ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEs
00000000003d4a48	add	x19, x20, #0x8
00000000003d4a4c	add	x8, sp, #0x38
00000000003d4a50	mov	x0, x19
00000000003d4a54	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000003d4a58	adrp	x1, 576 ; 0x614000
00000000003d4a5c	add	x1, x1, #0xcff ; literal pool for: ""
00000000003d4a60	add	x0, sp, #0x20
00000000003d4a64	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d4a68	adrp	x1, 576 ; 0x614000
00000000003d4a6c	add	x1, x1, #0xcff ; literal pool for: ""
00000000003d4a70	add	x0, sp, #0x8
00000000003d4a74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d4a78	add	x8, sp, #0x50
00000000003d4a7c	sub	x1, x29, #0x50
00000000003d4a80	add	x2, sp, #0x38
00000000003d4a84	add	x3, sp, #0x20
00000000003d4a88	add	x4, sp, #0x8
00000000003d4a8c	mov	w0, #0x22f
00000000003d4a90	bl	__Z14Rsrc_GetStringiRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
00000000003d4a94	add	x0, sp, #0x50
00000000003d4a98	bl	__ZN14OSErrException18CustomErrorMessageERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003d4a9c	mov	x20, x0
00000000003d4aa0	ldrsb	w8, [sp, #0x67]
00000000003d4aa4	tbz	w8, #0x1f, 0x3d4ab0
00000000003d4aa8	ldr	x0, [sp, #0x50]
00000000003d4aac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d4ab0	ldrsb	w8, [sp, #0x1f]
00000000003d4ab4	tbz	w8, #0x1f, 0x3d4ac0
00000000003d4ab8	ldr	x0, [sp, #0x8]
00000000003d4abc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d4ac0	ldrsb	w8, [sp, #0x37]
00000000003d4ac4	tbz	w8, #0x1f, 0x3d4ad0
00000000003d4ac8	ldr	x0, [sp, #0x20]
00000000003d4acc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d4ad0	ldrsb	w8, [sp, #0x4f]
00000000003d4ad4	tbz	w8, #0x1f, 0x3d4ae0
00000000003d4ad8	ldr	x0, [sp, #0x38]
00000000003d4adc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d4ae0	adrp	x21, 678 ; 0x67a000
00000000003d4ae4	ldr	x21, [x21, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003d4ae8	ldr	x8, [x21]
00000000003d4aec	str	x8, [sp, #0x68]
00000000003d4af0	ldr	x9, [x21, #0x18]
00000000003d4af4	ldur	x8, [x8, #-0x18]
00000000003d4af8	add	x22, sp, #0x68
00000000003d4afc	str	x9, [x22, x8]
00000000003d4b00	adrp	x8, 678 ; 0x67a000
00000000003d4b04	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003d4b08	add	x8, x8, #0x10
00000000003d4b0c	str	x8, [sp, #0x70]
00000000003d4b10	ldrsb	w8, [sp, #0xc7]
00000000003d4b14	tbz	w8, #0x1f, 0x3d4b20
00000000003d4b18	ldr	x0, [sp, #0xb0]
00000000003d4b1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d4b20	mov	x0, x19
00000000003d4b24	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000003d4b28	add	x1, x21, #0x8
00000000003d4b2c	add	x0, sp, #0x68
00000000003d4b30	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000003d4b34	add	x0, x22, #0x70
00000000003d4b38	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000003d4b3c	ldursb	w8, [x29, #-0x39]
00000000003d4b40	tbz	w8, #0x1f, 0x3d4b4c
00000000003d4b44	ldur	x0, [x29, #-0x50]
00000000003d4b48	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d4b4c	mov	x0, x20
00000000003d4b50	ldp	x29, x30, [sp, #0x1c0]
00000000003d4b54	ldp	x20, x19, [sp, #0x1b0]
00000000003d4b58	ldp	x22, x21, [sp, #0x1a0]
00000000003d4b5c	ldp	x28, x27, [sp, #0x190]
00000000003d4b60	add	sp, sp, #0x1d0
00000000003d4b64	ret
00000000003d4b68	b	0x3d4be4
00000000003d4b6c	b	0x3d4be4
00000000003d4b70	mov	x19, x0
00000000003d4b74	ldrsb	w8, [sp, #0x67]
00000000003d4b78	tbz	w8, #0x1f, 0x3d4b8c
00000000003d4b7c	ldr	x0, [sp, #0x50]
00000000003d4b80	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d4b84	b	0x3d4b8c
00000000003d4b88	mov	x19, x0
00000000003d4b8c	ldrsb	w8, [sp, #0x1f]
00000000003d4b90	tbz	w8, #0x1f, 0x3d4ba4
00000000003d4b94	ldr	x0, [sp, #0x8]
00000000003d4b98	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d4b9c	b	0x3d4ba4
00000000003d4ba0	mov	x19, x0
00000000003d4ba4	ldrsb	w8, [sp, #0x37]
00000000003d4ba8	tbz	w8, #0x1f, 0x3d4bbc
00000000003d4bac	ldr	x0, [sp, #0x20]
00000000003d4bb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d4bb4	b	0x3d4bbc
00000000003d4bb8	mov	x19, x0
00000000003d4bbc	ldrsb	w8, [sp, #0x4f]
00000000003d4bc0	tbz	w8, #0x1f, 0x3d4bd8
00000000003d4bc4	ldr	x0, [sp, #0x38]
00000000003d4bc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d4bcc	b	0x3d4bd8
00000000003d4bd0	b	0x3d4bd4
00000000003d4bd4	mov	x19, x0
00000000003d4bd8	add	x0, sp, #0x68
00000000003d4bdc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000003d4be0	b	0x3d4be8
00000000003d4be4	mov	x19, x0
00000000003d4be8	ldursb	w8, [x29, #-0x39]
00000000003d4bec	tbz	w8, #0x1f, 0x3d4bf8
00000000003d4bf0	ldur	x0, [x29, #-0x50]
00000000003d4bf4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d4bf8	mov	x0, x19
00000000003d4bfc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentBase::CreateTemporaryDocument(DocumentMac const*, CwPortBase*)`

- **符号原名**：`__ZN12DocumentBase23CreateTemporaryDocumentEPK11DocumentMacP10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：132 行

```asm
000000000015c220	sub	sp, sp, #0xc0
000000000015c224	stp	x24, x23, [sp, #0x80]
000000000015c228	stp	x22, x21, [sp, #0x90]
000000000015c22c	stp	x20, x19, [sp, #0xa0]
000000000015c230	stp	x29, x30, [sp, #0xb0]
000000000015c234	add	x29, sp, #0xb0
000000000015c238	mov	x20, x1
000000000015c23c	mov	x21, x0
000000000015c240	adrp	x22, 1456 ; 0x70c000
000000000015c244	add	x22, x22, #0x808
000000000015c248	ldrb	w23, [x22]
000000000015c24c	mov	w8, #0x1
000000000015c250	strb	w8, [x22]
000000000015c254	mov	w0, #0x508
000000000015c258	bl	0x5759bc ; symbol stub for: __Znwm
000000000015c25c	mov	x19, x0
000000000015c260	mov	w1, #0x2
000000000015c264	bl	__ZN11DocumentMacC1E11DocViewType
000000000015c268	cbz	x21, 0x15c324
000000000015c26c	add	x24, sp, #0x10
000000000015c270	add	x0, sp, #0x10
000000000015c274	mov	x1, x21
000000000015c278	bl	__ZN11DocSettingsC1ERK11DocumentMac
000000000015c27c	add	x0, x19, #0x1a8
000000000015c280	ldr	x1, [sp, #0x40]
000000000015c284	add	x2, x24, #0x38
000000000015c288	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE14__assign_multiINS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEEEvT_SJ_
000000000015c28c	ldp	q0, q1, [sp, #0x20]
000000000015c290	stur	q0, [x19, #0x18]
000000000015c294	stur	q1, [x19, #0x28]
000000000015c298	ldr	x1, [sp, #0x10]
000000000015c29c	cbz	x1, 0x15c2e8
000000000015c2a0	mov	x8, sp
000000000015c2a4	sub	x0, x29, #0x38
000000000015c2a8	bl	__ZNSt3__115allocate_sharedB8ue170006I10CwPrintMacNS_9allocatorIS1_EEJRS1_EvEENS_10shared_ptrIT_EERKT0_DpOT1_
000000000015c2ac	add	x0, x19, #0x50
000000000015c2b0	mov	x1, sp
000000000015c2b4	bl	__ZNSt3__110shared_ptrI10CwPrintMacEaSB8ue170006EOS2_
000000000015c2b8	ldr	x21, [sp, #0x8]
000000000015c2bc	cbz	x21, 0x15c2e8
000000000015c2c0	add	x8, x21, #0x8
000000000015c2c4	mov	x9, #-0x1
000000000015c2c8	ldaddal	x9, x8, [x8]
000000000015c2cc	cbnz	x8, 0x15c2e8
000000000015c2d0	ldr	x8, [x21]
000000000015c2d4	ldr	x8, [x8, #0x10]
000000000015c2d8	mov	x0, x21
000000000015c2dc	blr	x8
000000000015c2e0	mov	x0, x21
000000000015c2e4	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000015c2e8	add	x21, x24, #0x30
000000000015c2ec	add	x8, sp, #0x10
000000000015c2f0	add	x8, x8, #0x48
000000000015c2f4	str	x8, [sp]
000000000015c2f8	mov	x0, sp
000000000015c2fc	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000015c300	ldr	x1, [sp, #0x48]
000000000015c304	mov	x0, x21
000000000015c308	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000015c30c	ldr	x21, [sp, #0x18]
000000000015c310	cbz	x21, 0x15c324
000000000015c314	add	x8, x21, #0x8
000000000015c318	mov	x9, #-0x1
000000000015c31c	ldaddal	x9, x8, [x8]
000000000015c320	cbz	x8, 0x15c3c4
000000000015c324	cbnz	x20, 0x15c338
000000000015c328	mov	w0, #0xe8
000000000015c32c	bl	0x5759bc ; symbol stub for: __Znwm
000000000015c330	mov	x20, x0
000000000015c334	bl	__ZN18CwCoreGraphicsPortC1Ev
000000000015c338	ldr	x8, [x19]
000000000015c33c	ldr	x8, [x8, #0x48]
000000000015c340	mov	x0, x19
000000000015c344	mov	x1, x20
000000000015c348	blr	x8
000000000015c34c	ldr	x20, [x19, #0x268]
000000000015c350	mov	x0, x19
000000000015c354	bl	__ZN12DocumentBase11GetMainPageEv
000000000015c358	mov	x1, x0
000000000015c35c	mov	x0, x20
000000000015c360	bl	__ZN10CwPortBase7SetPageEPK4Page
000000000015c364	ldr	x20, [x19, #0x268]
000000000015c368	add	x8, sp, #0x10
000000000015c36c	mov	x0, x19
000000000015c370	bl	__ZNK12DocumentBase18GetBackgroundColorEv
000000000015c374	add	x1, sp, #0x10
000000000015c378	mov	x0, x20
000000000015c37c	bl	__ZN10CwPortBase17SetDefaultBGColorERK7CDColor
000000000015c380	ldr	x20, [x19, #0x268]
000000000015c384	add	x8, sp, #0x10
000000000015c388	mov	x0, x19
000000000015c38c	bl	__ZNK12DocumentBase18GetForegroundColorEv
000000000015c390	add	x1, sp, #0x10
000000000015c394	mov	x0, x20
000000000015c398	bl	__ZN10CwPortBase17SetDefaultFGColorERK7CDColor
000000000015c39c	mov	x0, x19
000000000015c3a0	bl	__ZN12DocumentBase23RecalculateDocumentSizeEv
000000000015c3a4	strb	w23, [x22]
000000000015c3a8	mov	x0, x19
000000000015c3ac	ldp	x29, x30, [sp, #0xb0]
000000000015c3b0	ldp	x20, x19, [sp, #0xa0]
000000000015c3b4	ldp	x22, x21, [sp, #0x90]
000000000015c3b8	ldp	x24, x23, [sp, #0x80]
000000000015c3bc	add	sp, sp, #0xc0
000000000015c3c0	ret
000000000015c3c4	ldr	x8, [x21]
000000000015c3c8	ldr	x8, [x8, #0x10]
000000000015c3cc	mov	x0, x21
000000000015c3d0	blr	x8
000000000015c3d4	mov	x0, x21
000000000015c3d8	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000015c3dc	cbnz	x20, 0x15c338
000000000015c3e0	b	0x15c328
000000000015c3e4	mov	x21, x0
000000000015c3e8	mov	x0, x20
000000000015c3ec	b	0x15c410
000000000015c3f0	b	0x15c3f4
000000000015c3f4	mov	x21, x0
000000000015c3f8	add	x0, sp, #0x10
000000000015c3fc	bl	__ZN11DocSettingsD1Ev
000000000015c400	b	0x15c424
000000000015c404	b	0x15c420
000000000015c408	mov	x21, x0
000000000015c40c	mov	x0, x19
000000000015c410	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000015c414	b	0x15c424
000000000015c418	b	0x15c420
000000000015c41c	b	0x15c420
000000000015c420	mov	x21, x0
000000000015c424	strb	w23, [x22]
000000000015c428	mov	x0, x21
000000000015c42c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentBase::SetSizeAsPoster(double, double, double)`

- **符号原名**：`__ZN12DocumentBase15SetSizeAsPosterEddd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：130 行

```asm
00000000003cd4c4	sub	sp, sp, #0xa0
00000000003cd4c8	stp	x22, x21, [sp, #0x70]
00000000003cd4cc	stp	x20, x19, [sp, #0x80]
00000000003cd4d0	stp	x29, x30, [sp, #0x90]
00000000003cd4d4	add	x29, sp, #0x90
00000000003cd4d8	fcmp	d0, #0.0
00000000003cd4dc	b.le	0x3cd530
00000000003cd4e0	fcmp	d1, #0.0
00000000003cd4e4	b.le	0x3cd594
00000000003cd4e8	fcmp	d2, #0.0
00000000003cd4ec	b.lt	0x3cd5f8
00000000003cd4f0	mov	x19, x0
00000000003cd4f4	strb	wzr, [x0, #0x218]
00000000003cd4f8	str	d0, [x0, #0x230]
00000000003cd4fc	str	d1, [x0, #0x228]
00000000003cd500	str	d2, [x0, #0x238]
00000000003cd504	add	x0, sp, #0x20
00000000003cd508	mov	x1, x19
00000000003cd50c	bl	__ZN28DocumentPageLayoutCalculatorC1ER12DocumentBase
00000000003cd510	add	x1, sp, #0x20
00000000003cd514	mov	x0, x19
00000000003cd518	bl	__ZN12DocumentBase27SetSizeFromLayoutCalculatorERK28DocumentPageLayoutCalculator
00000000003cd51c	ldp	x29, x30, [sp, #0x90]
00000000003cd520	ldp	x20, x19, [sp, #0x80]
00000000003cd524	ldp	x22, x21, [sp, #0x70]
00000000003cd528	add	sp, sp, #0xa0
00000000003cd52c	ret
00000000003cd530	mov	w0, #0x20
00000000003cd534	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000003cd538	mov	x19, x0
00000000003cd53c	adrp	x1, 613 ; 0x632000
00000000003cd540	add	x1, x1, #0x4ca ; literal pool for: "inWidth > 0.0"
00000000003cd544	add	x0, sp, #0x20
00000000003cd548	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cd54c	adrp	x1, 613 ; 0x632000
00000000003cd550	add	x1, x1, #0x44f ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/Document.cpp"
00000000003cd554	add	x0, sp, #0x8
00000000003cd558	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cd55c	mov	w21, #0x1
00000000003cd560	add	x1, sp, #0x20
00000000003cd564	add	x2, sp, #0x8
00000000003cd568	mov	x0, x19
00000000003cd56c	mov	w3, #0x4d7
00000000003cd570	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000003cd574	mov	w21, #0x0
00000000003cd578	adrp	x1, 685 ; 0x67a000
00000000003cd57c	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000003cd580	adrp	x2, 684 ; 0x679000
00000000003cd584	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000003cd588	mov	x0, x19
00000000003cd58c	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000003cd590	b	0x3cd658
00000000003cd594	mov	w0, #0x20
00000000003cd598	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000003cd59c	mov	x19, x0
00000000003cd5a0	adrp	x1, 613 ; 0x632000
00000000003cd5a4	add	x1, x1, #0x4d8 ; literal pool for: "inHeight > 0.0"
00000000003cd5a8	add	x0, sp, #0x20
00000000003cd5ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cd5b0	adrp	x1, 613 ; 0x632000
00000000003cd5b4	add	x1, x1, #0x44f ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/Document.cpp"
00000000003cd5b8	add	x0, sp, #0x8
00000000003cd5bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cd5c0	mov	w21, #0x1
00000000003cd5c4	add	x1, sp, #0x20
00000000003cd5c8	add	x2, sp, #0x8
00000000003cd5cc	mov	x0, x19
00000000003cd5d0	mov	w3, #0x4d8
00000000003cd5d4	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000003cd5d8	mov	w21, #0x0
00000000003cd5dc	adrp	x1, 685 ; 0x67a000
00000000003cd5e0	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000003cd5e4	adrp	x2, 684 ; 0x679000
00000000003cd5e8	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000003cd5ec	mov	x0, x19
00000000003cd5f0	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000003cd5f4	b	0x3cd658
00000000003cd5f8	mov	w0, #0x20
00000000003cd5fc	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000003cd600	mov	x19, x0
00000000003cd604	adrp	x1, 613 ; 0x632000
00000000003cd608	add	x1, x1, #0x4e7 ; literal pool for: "inOverlap >= 0.0"
00000000003cd60c	add	x0, sp, #0x20
00000000003cd610	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cd614	adrp	x1, 613 ; 0x632000
00000000003cd618	add	x1, x1, #0x44f ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/Document.cpp"
00000000003cd61c	add	x0, sp, #0x8
00000000003cd620	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cd624	mov	w21, #0x1
00000000003cd628	add	x1, sp, #0x20
00000000003cd62c	add	x2, sp, #0x8
00000000003cd630	mov	x0, x19
00000000003cd634	mov	w3, #0x4d9
00000000003cd638	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000003cd63c	mov	w21, #0x0
00000000003cd640	adrp	x1, 685 ; 0x67a000
00000000003cd644	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000003cd648	adrp	x2, 684 ; 0x679000
00000000003cd64c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000003cd650	mov	x0, x19
00000000003cd654	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000003cd658	brk	#0x1
00000000003cd65c	b	0x3cd66c
00000000003cd660	b	0x3cd698
00000000003cd664	b	0x3cd66c
00000000003cd668	b	0x3cd698
00000000003cd66c	mov	x20, x0
00000000003cd670	ldrsb	w8, [sp, #0x1f]
00000000003cd674	tbz	w8, #0x1f, 0x3cd680
00000000003cd678	ldr	x0, [sp, #0x8]
00000000003cd67c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cd680	ldrsb	w8, [sp, #0x37]
00000000003cd684	tbz	w8, #0x1f, 0x3cd690
00000000003cd688	ldr	x0, [sp, #0x20]
00000000003cd68c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cd690	tbnz	w21, #0x0, 0x3cd6bc
00000000003cd694	b	0x3cd6c4
00000000003cd698	mov	x20, x0
00000000003cd69c	ldrsb	w8, [sp, #0x37]
00000000003cd6a0	tbz	w8, #0x1f, 0x3cd6bc
00000000003cd6a4	ldr	x0, [sp, #0x20]
00000000003cd6a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cd6ac	b	0x3cd6bc
00000000003cd6b0	b	0x3cd6b8
00000000003cd6b4	b	0x3cd6b8
00000000003cd6b8	mov	x20, x0
00000000003cd6bc	mov	x0, x19
00000000003cd6c0	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000003cd6c4	mov	x0, x20
00000000003cd6c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentBase::SetDefaultXHairPt()`

- **符号原名**：`__ZN12DocumentBase17SetDefaultXHairPtEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：126 行

```asm
0000000000048d8c	sub	sp, sp, #0x80
0000000000048d90	stp	d9, d8, [sp, #0x50]
0000000000048d94	stp	x20, x19, [sp, #0x60]
0000000000048d98	stp	x29, x30, [sp, #0x70]
0000000000048d9c	add	x29, sp, #0x70
0000000000048da0	mov	x19, x0
0000000000048da4	bl	__ZNK12DocumentBase34IsResponsibleForDrawingEnvironmentEv
0000000000048da8	cbz	w0, 0x48ee8
0000000000048dac	mov	x0, x19
0000000000048db0	bl	__ZN12DocumentBase11GetMainPageEv
0000000000048db4	ldr	x20, [x0, #0x2b0]
0000000000048db8	ldr	x8, [x19]
0000000000048dbc	ldr	x9, [x8, #0x70]
0000000000048dc0	add	x8, sp, #0x10
0000000000048dc4	mov	x0, x19
0000000000048dc8	blr	x9
0000000000048dcc	add	x8, sp, #0x30
0000000000048dd0	add	x1, sp, #0x10
0000000000048dd4	mov	x0, x20
0000000000048dd8	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
0000000000048ddc	ldr	d1, [sp, #0x48]
0000000000048de0	ldr	d0, [sp, #0x38]
0000000000048de4	fsub	d2, d1, d0
0000000000048de8	fneg	d3, d2
0000000000048dec	fcmp	d2, #0.0
0000000000048df0	fcsel	d4, d3, d2, mi
0000000000048df4	adrp	x8, 1344 ; 0x588000
0000000000048df8	ldr	d8, [x8, #0x3a0]
0000000000048dfc	fcmp	d4, d8
0000000000048e00	b.ls	0x48e24
0000000000048e04	ldr	d4, [sp, #0x40]
0000000000048e08	ldr	d5, [sp, #0x30]
0000000000048e0c	fsub	d4, d4, d5
0000000000048e10	fneg	d5, d4
0000000000048e14	fcmp	d4, #0.0
0000000000048e18	fcsel	d4, d5, d4, mi
0000000000048e1c	fcmp	d4, d8
0000000000048e20	b.hi	0x48e6c
0000000000048e24	mov	x0, x19
0000000000048e28	bl	__ZN12DocumentBase11GetMainPageEv
0000000000048e2c	ldr	x20, [x0, #0x2b0]
0000000000048e30	ldr	x8, [x19]
0000000000048e34	ldr	x9, [x8, #0x108]
0000000000048e38	mov	x8, sp
0000000000048e3c	mov	x0, x19
0000000000048e40	blr	x9
0000000000048e44	add	x8, sp, #0x10
0000000000048e48	mov	x1, sp
0000000000048e4c	mov	x0, x20
0000000000048e50	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
0000000000048e54	ldp	q1, q0, [sp, #0x10]
0000000000048e58	stp	q1, q0, [sp, #0x30]
0000000000048e5c	ldr	d1, [sp, #0x48]
0000000000048e60	ldr	d0, [sp, #0x38]
0000000000048e64	fsub	d2, d1, d0
0000000000048e68	fneg	d3, d2
0000000000048e6c	fcmp	d2, #0.0
0000000000048e70	fcsel	d2, d3, d2, mi
0000000000048e74	fcmp	d2, d8
0000000000048e78	b.ls	0x48e9c
0000000000048e7c	ldr	d2, [sp, #0x40]
0000000000048e80	ldr	d3, [sp, #0x30]
0000000000048e84	fsub	d4, d2, d3
0000000000048e88	fneg	d5, d4
0000000000048e8c	fcmp	d4, #0.0
0000000000048e90	fcsel	d4, d5, d4, mi
0000000000048e94	fcmp	d4, d8
0000000000048e98	b.hi	0x48eac
0000000000048e9c	ldp	q0, q1, [x19, #0x240]
0000000000048ea0	stp	q0, q1, [sp, #0x30]
0000000000048ea4	ldp	d3, d0, [sp, #0x30]
0000000000048ea8	ldp	d2, d1, [sp, #0x40]
0000000000048eac	fadd	d0, d0, d1
0000000000048eb0	fmov	d1, #0.50000000
0000000000048eb4	fmul	d0, d0, d1
0000000000048eb8	fadd	d2, d3, d2
0000000000048ebc	fmul	d1, d2, d1
0000000000048ec0	stp	d0, d1, [x19, #0x110]
0000000000048ec4	str	xzr, [x19, #0x120]
0000000000048ec8	adrp	x0, 1485 ; 0x615000
0000000000048ecc	add	x0, x0, #0xd34 ; literal pool for: "prefUnit"
0000000000048ed0	bl	__Z14GetPrefIntegerPKc
0000000000048ed4	cmp	w0, #0x2
0000000000048ed8	b.ne	0x48f00
0000000000048edc	adrp	x8, 1344 ; 0x588000
0000000000048ee0	ldr	d0, [x8, #0xc60]
0000000000048ee4	b	0x48f44
0000000000048ee8	add	x8, x19, #0x228
0000000000048eec	ldr	q0, [x8]
0000000000048ef0	fmov.2d	v1, #0.50000000
0000000000048ef4	fmul.2d	v0, v0, v1
0000000000048ef8	ext.16b	v0, v0, v0, #0x8
0000000000048efc	b	0x48f6c
0000000000048f00	adrp	x0, 1485 ; 0x615000
0000000000048f04	add	x0, x0, #0xd34 ; literal pool for: "prefUnit"
0000000000048f08	bl	__Z14GetPrefIntegerPKc
0000000000048f0c	cmp	w0, #0x3
0000000000048f10	b.ne	0x48f20
0000000000048f14	mov	x8, #0x405e000000000000
0000000000048f18	fmov	d0, x8
0000000000048f1c	b	0x48f44
0000000000048f20	adrp	x0, 1485 ; 0x615000
0000000000048f24	add	x0, x0, #0xd34 ; literal pool for: "prefUnit"
0000000000048f28	bl	__Z14GetPrefIntegerPKc
0000000000048f2c	cmp	w0, #0x4
0000000000048f30	adrp	x8, 1344 ; 0x588000
0000000000048f34	ldr	d0, [x8, #0xc68]
0000000000048f38	mov	x8, #0x405e000000000000
0000000000048f3c	fmov	d1, x8
0000000000048f40	fcsel	d0, d1, d0, eq
0000000000048f44	ldr	q1, [x19, #0x110]
0000000000048f48	dup.2d	v2, v0[0]
0000000000048f4c	fdiv.2d	v1, v1, v2
0000000000048f50	fmov.2d	v2, #0.50000000
0000000000048f54	fadd.2d	v1, v1, v2
0000000000048f58	fcvtzs.2d	v1, v1
0000000000048f5c	xtn.2s	v1, v1
0000000000048f60	sshll.2d	v1, v1, #0x0
0000000000048f64	scvtf.2d	v1, v1
0000000000048f68	fmul.2d	v0, v1, v0[0]
0000000000048f6c	str	q0, [x19, #0x110]
0000000000048f70	ldp	x29, x30, [sp, #0x70]
0000000000048f74	ldp	x20, x19, [sp, #0x60]
0000000000048f78	ldp	d9, d8, [sp, #0x50]
0000000000048f7c	add	sp, sp, #0x80
0000000000048f80	ret
```

### `DocumentBase::UndoByObject(UndoCommand*, bool)`

- **符号原名**：`__ZN12DocumentBase12UndoByObjectEP11UndoCommandb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：123 行

```asm
00000000002099e4	stp	x22, x21, [sp, #-0x30]!
00000000002099e8	stp	x20, x19, [sp, #0x10]
00000000002099ec	stp	x29, x30, [sp, #0x20]
00000000002099f0	add	x29, sp, #0x20
00000000002099f4	mov	x19, x1
00000000002099f8	cbz	x0, 0x209a0c
00000000002099fc	mov	x20, x0
0000000000209a00	ldr	w8, [x0, #0x274]
0000000000209a04	cmp	w8, #0x0
0000000000209a08	b.le	0x209a2c
0000000000209a0c	cbz	x19, 0x209b90
0000000000209a10	ldr	x8, [x19]
0000000000209a14	ldr	x1, [x8, #0x8]
0000000000209a18	mov	x0, x19
0000000000209a1c	ldp	x29, x30, [sp, #0x20]
0000000000209a20	ldp	x20, x19, [sp, #0x10]
0000000000209a24	ldp	x22, x21, [sp], #0x30
0000000000209a28	br	x1
0000000000209a2c	tbnz	w2, #0x0, 0x209a38
0000000000209a30	ldrb	w8, [x20, #0x270]
0000000000209a34	cbnz	w8, 0x209a0c
0000000000209a38	ldr	x21, [x20, #0x100]
0000000000209a3c	mov	x8, x21
0000000000209a40	cbnz	x21, 0x209a90
0000000000209a44	ldr	x8, [x20]
0000000000209a48	ldr	x8, [x8, #0xa0]
0000000000209a4c	mov	x0, x20
0000000000209a50	blr	x8
0000000000209a54	ldr	x21, [x20, #0x100]
0000000000209a58	mov	x8, x21
0000000000209a5c	cbnz	x21, 0x209a90
0000000000209a60	ldr	x8, [x20, #0xc8]
0000000000209a64	cbz	x8, 0x209a9c
0000000000209a68	mov	x21, #0x0
0000000000209a6c	ldr	x9, [x20, #0xc0]
0000000000209a70	add	x8, x8, x9
0000000000209a74	sub	x8, x8, #0x1
0000000000209a78	ldr	x9, [x20, #0xa8]
0000000000209a7c	lsr	x10, x8, #6
0000000000209a80	and	x10, x10, #0x3fffffffffffff8
0000000000209a84	ldr	x9, [x9, x10]
0000000000209a88	and	x8, x8, #0x1ff
0000000000209a8c	ldr	x8, [x9, x8, lsl #3]
0000000000209a90	ldr	w8, [x8, #0x7c]
0000000000209a94	cmp	w8, #0xc8
0000000000209a98	b.ne	0x209ab4
0000000000209a9c	ldr	w1, [x19, #0x8]
0000000000209aa0	ldr	x8, [x20]
0000000000209aa4	ldr	x8, [x8, #0xa8]
0000000000209aa8	mov	x0, x20
0000000000209aac	blr	x8
0000000000209ab0	ldr	x21, [x20, #0x100]
0000000000209ab4	ldr	w8, [x21, #0x78]
0000000000209ab8	ldr	w9, [x20, #0x2f8]
0000000000209abc	cmp	w8, w9
0000000000209ac0	b.eq	0x209ad8
0000000000209ac4	ldr	x8, [x20]
0000000000209ac8	ldr	x8, [x8, #0xa0]
0000000000209acc	mov	x0, x20
0000000000209ad0	blr	x8
0000000000209ad4	ldr	x21, [x20, #0x100]
0000000000209ad8	mov	x0, x21
0000000000209adc	ldr	x8, [x0, #0x18]!
0000000000209ae0	ldur	x10, [x0, #-0x8]
0000000000209ae4	cmp	x10, x8
0000000000209ae8	b.hs	0x209af8
0000000000209aec	str	x19, [x10], #0x8
0000000000209af0	str	x10, [x21, #0x10]
0000000000209af4	b	0x209b90
0000000000209af8	sub	x20, x0, #0x10
0000000000209afc	ldr	x9, [x20]
0000000000209b00	sub	x10, x10, x9
0000000000209b04	asr	x22, x10, #3
0000000000209b08	add	x10, x22, #0x1
0000000000209b0c	lsr	x11, x10, #61
0000000000209b10	cbnz	x11, 0x209ba0
0000000000209b14	mov	x11, #0x7ffffffffffffff8
0000000000209b18	sub	x8, x8, x9
0000000000209b1c	asr	x9, x8, #2
0000000000209b20	cmp	x9, x10
0000000000209b24	csel	x9, x9, x10, hi
0000000000209b28	cmp	x8, x11
0000000000209b2c	mov	x8, #0x1fffffffffffffff
0000000000209b30	csel	x1, x9, x8, lo
0000000000209b34	cbz	x1, 0x209b40
0000000000209b38	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11UndoCommandEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000209b3c	b	0x209b44
0000000000209b40	mov	x0, #0x0
0000000000209b44	add	x9, x0, x22, lsl #3
0000000000209b48	add	x8, x0, x1, lsl #3
0000000000209b4c	mov	x10, x9
0000000000209b50	str	x19, [x10], #0x8
0000000000209b54	ldp	x11, x0, [x21, #0x8]
0000000000209b58	cmp	x0, x11
0000000000209b5c	b.eq	0x209b74
0000000000209b60	ldr	x12, [x0, #-0x8]!
0000000000209b64	str	x12, [x9, #-0x8]!
0000000000209b68	cmp	x0, x11
0000000000209b6c	b.ne	0x209b60
0000000000209b70	ldr	x0, [x20]
0000000000209b74	stp	x9, x10, [x21, #0x8]
0000000000209b78	str	x8, [x21, #0x18]
0000000000209b7c	cbz	x0, 0x209b90
0000000000209b80	ldp	x29, x30, [sp, #0x20]
0000000000209b84	ldp	x20, x19, [sp, #0x10]
0000000000209b88	ldp	x22, x21, [sp], #0x30
0000000000209b8c	b	0x5759a4 ; symbol stub for: __ZdlPv
0000000000209b90	ldp	x29, x30, [sp, #0x20]
0000000000209b94	ldp	x20, x19, [sp, #0x10]
0000000000209b98	ldp	x22, x21, [sp], #0x30
0000000000209b9c	ret
0000000000209ba0	mov	x0, x20
0000000000209ba4	bl	__ZNKSt3__16vectorIP11UndoCommandNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000209ba8	mov	x20, x0
0000000000209bac	b	0x209bb8
0000000000209bb0	mov	x20, x0
0000000000209bb4	cbz	x19, 0x209bc8
0000000000209bb8	ldr	x8, [x19]
0000000000209bbc	ldr	x8, [x8, #0x8]
0000000000209bc0	mov	x0, x19
0000000000209bc4	blr	x8
0000000000209bc8	mov	x0, x20
0000000000209bcc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentBase::DrawPageDividers(CwPortBase&, cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN12DocumentBase16DrawPageDividersER10CwPortBaseRKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：123 行

```asm
00000000003d428c	sub	sp, sp, #0x90
00000000003d4290	stp	d9, d8, [sp, #0x50]
00000000003d4294	stp	x22, x21, [sp, #0x60]
00000000003d4298	stp	x20, x19, [sp, #0x70]
00000000003d429c	stp	x29, x30, [sp, #0x80]
00000000003d42a0	add	x29, sp, #0x80
00000000003d42a4	mov	x21, x2
00000000003d42a8	mov	x19, x1
00000000003d42ac	mov	x20, x0
00000000003d42b0	add	x0, sp, #0x30
00000000003d42b4	bl	__ZN15PenStateRestoreC1EP10CwPortBase
00000000003d42b8	ldr	x8, [x19]
00000000003d42bc	ldr	x8, [x8, #0x38]
00000000003d42c0	mov	x0, x19
00000000003d42c4	mov	w1, #0x1
00000000003d42c8	blr	x8
00000000003d42cc	ldr	x8, [x19]
00000000003d42d0	ldr	x8, [x8, #0x188]
00000000003d42d4	mov	x0, x19
00000000003d42d8	mov	w1, #0x0
00000000003d42dc	blr	x8
00000000003d42e0	mov	w8, #0x5
00000000003d42e4	str	w8, [sp]
00000000003d42e8	ldr	x8, [x19]
00000000003d42ec	ldr	x8, [x8, #0x148]
00000000003d42f0	mov	x1, sp
00000000003d42f4	mov	x0, x19
00000000003d42f8	blr	x8
00000000003d42fc	ldr	w8, [x20, #0x2f8]
00000000003d4300	ldr	x9, [x20, #0x188]
00000000003d4304	ldr	x8, [x9, x8, lsl #3]
00000000003d4308	ldr	x0, [x8, #0x2b0]
00000000003d430c	mov	x8, sp
00000000003d4310	mov	x1, x21
00000000003d4314	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
00000000003d4318	ldr	q0, [sp]
00000000003d431c	adrp	x8, 452 ; 0x598000
00000000003d4320	ldr	q1, [x8, #0xf70]
00000000003d4324	add.4s	v0, v0, v1
00000000003d4328	str	q0, [sp, #0x20]
00000000003d432c	ldr	w8, [x20, #0x2f8]
00000000003d4330	ldr	x9, [x20, #0x188]
00000000003d4334	ldr	x8, [x9, x8, lsl #3]
00000000003d4338	ldr	x0, [x8, #0x2b0]
00000000003d433c	mov	x8, sp
00000000003d4340	add	x1, sp, #0x20
00000000003d4344	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
00000000003d4348	ldr	d0, [x20, #0x258]
00000000003d434c	ldr	w8, [x20, #0x220]
00000000003d4350	scvtf	d1, w8
00000000003d4354	fdiv	d8, d0, d1
00000000003d4358	ldr	d1, [sp, #0x18]
00000000003d435c	fcmp	d8, d1
00000000003d4360	b.pl	0x3d43bc
00000000003d4364	ldr	d2, [sp, #0x8]
00000000003d4368	fcmp	d8, d2
00000000003d436c	b.mi	0x3d43ac
00000000003d4370	ldr	d1, [sp]
00000000003d4374	ldr	x8, [x19]
00000000003d4378	ldr	x8, [x8, #0x258]
00000000003d437c	mov	x0, x19
00000000003d4380	fmov	d0, d8
00000000003d4384	blr	x8
00000000003d4388	ldr	d1, [sp, #0x10]
00000000003d438c	ldr	x8, [x19]
00000000003d4390	ldr	x8, [x8, #0x268]
00000000003d4394	mov	x0, x19
00000000003d4398	fmov	d0, d8
00000000003d439c	blr	x8
00000000003d43a0	ldr	d0, [x20, #0x258]
00000000003d43a4	ldr	w8, [x20, #0x220]
00000000003d43a8	ldr	d1, [sp, #0x18]
00000000003d43ac	scvtf	d2, w8
00000000003d43b0	fdiv	d2, d0, d2
00000000003d43b4	fadd	d8, d8, d2
00000000003d43b8	b	0x3d435c
00000000003d43bc	ldr	d0, [x20, #0x250]
00000000003d43c0	ldr	w8, [x20, #0x21c]
00000000003d43c4	scvtf	d1, w8
00000000003d43c8	fdiv	d8, d0, d1
00000000003d43cc	ldr	d1, [sp, #0x10]
00000000003d43d0	fcmp	d8, d1
00000000003d43d4	b.pl	0x3d4430
00000000003d43d8	ldr	d2, [sp]
00000000003d43dc	fcmp	d8, d2
00000000003d43e0	b.mi	0x3d4420
00000000003d43e4	ldr	d0, [sp, #0x8]
00000000003d43e8	ldr	x8, [x19]
00000000003d43ec	ldr	x8, [x8, #0x258]
00000000003d43f0	mov	x0, x19
00000000003d43f4	fmov	d1, d8
00000000003d43f8	blr	x8
00000000003d43fc	ldr	d0, [sp, #0x18]
00000000003d4400	ldr	x8, [x19]
00000000003d4404	ldr	x8, [x8, #0x268]
00000000003d4408	mov	x0, x19
00000000003d440c	fmov	d1, d8
00000000003d4410	blr	x8
00000000003d4414	ldr	d0, [x20, #0x250]
00000000003d4418	ldr	w8, [x20, #0x21c]
00000000003d441c	ldr	d1, [sp, #0x10]
00000000003d4420	scvtf	d2, w8
00000000003d4424	fdiv	d2, d0, d2
00000000003d4428	fadd	d8, d8, d2
00000000003d442c	b	0x3d43d0
00000000003d4430	add	x0, sp, #0x30
00000000003d4434	bl	__ZN15PenStateRestoreD1Ev
00000000003d4438	ldp	x29, x30, [sp, #0x80]
00000000003d443c	ldp	x20, x19, [sp, #0x70]
00000000003d4440	ldp	x22, x21, [sp, #0x60]
00000000003d4444	ldp	d9, d8, [sp, #0x50]
00000000003d4448	add	sp, sp, #0x90
00000000003d444c	ret
00000000003d4450	b	0x3d4464
00000000003d4454	b	0x3d4464
00000000003d4458	b	0x3d4464
00000000003d445c	b	0x3d4464
00000000003d4460	b	0x3d4464
00000000003d4464	mov	x19, x0
00000000003d4468	add	x0, sp, #0x30
00000000003d446c	bl	__ZN15PenStateRestoreD1Ev
00000000003d4470	mov	x0, x19
00000000003d4474	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentBase::UpdateErrorsDisplayed(CwPortBase&)`

- **符号原名**：`__ZN12DocumentBase21UpdateErrorsDisplayedER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：121 行

```asm
00000000003d4478	sub	sp, sp, #0xa0
00000000003d447c	stp	x28, x27, [sp, #0x40]
00000000003d4480	stp	x26, x25, [sp, #0x50]
00000000003d4484	stp	x24, x23, [sp, #0x60]
00000000003d4488	stp	x22, x21, [sp, #0x70]
00000000003d448c	stp	x20, x19, [sp, #0x80]
00000000003d4490	stp	x29, x30, [sp, #0x90]
00000000003d4494	add	x29, sp, #0x90
00000000003d4498	adrp	x8, 824 ; 0x70c000
00000000003d449c	add	x8, x8, #0x768
00000000003d44a0	ldrh	w8, [x8]
00000000003d44a4	cbnz	w8, 0x3d4600
00000000003d44a8	mov	x19, x1
00000000003d44ac	mov	x20, x0
00000000003d44b0	ldr	x8, [x0]
00000000003d44b4	ldr	x8, [x8, #0x228]
00000000003d44b8	blr	x8
00000000003d44bc	cbz	w0, 0x3d4600
00000000003d44c0	adrp	x0, 601 ; 0x62d000
00000000003d44c4	add	x0, x0, #0x4cd ; literal pool for: "showChemicalWarnings"
00000000003d44c8	bl	__Z11GetPrefBoolPKc
00000000003d44cc	mov	x21, x0
00000000003d44d0	adrp	x8, 680 ; 0x67c000
00000000003d44d4	add	x8, x8, #0x688
00000000003d44d8	add	x8, x8, #0x10
00000000003d44dc	stp	x8, x19, [sp, #0x20]
00000000003d44e0	ldr	x8, [x19, #0x68]
00000000003d44e4	str	x8, [sp, #0x30]
00000000003d44e8	ldr	w8, [x20, #0x2f8]
00000000003d44ec	tbnz	w8, #0x1f, 0x3d4508
00000000003d44f0	ldp	x9, x10, [x20, #0x188]
00000000003d44f4	sub	x10, x10, x9
00000000003d44f8	cmp	x8, x10, asr #3
00000000003d44fc	b.hs	0x3d4508
00000000003d4500	ldr	x22, [x9, x8, lsl #3]
00000000003d4504	b	0x3d450c
00000000003d4508	mov	x22, #0x0
00000000003d450c	add	x0, x22, #0xa40
00000000003d4510	ldr	x8, [x22, #0xa40]
00000000003d4514	ldr	x8, [x8, #0xe0]
00000000003d4518	blr	x8
00000000003d451c	ldr	x8, [x22, #0xa58]
00000000003d4520	ldp	x24, x25, [x8]
00000000003d4524	cmp	x24, x25
00000000003d4528	b.eq	0x3d45f8
00000000003d452c	add	x26, sp, #0x8
00000000003d4530	ldr	x22, [x24]
00000000003d4534	mov	x0, x19
00000000003d4538	mov	x1, x22
00000000003d453c	bl	__ZN10CwPortBase7SetPageEPK4Page
00000000003d4540	cbz	w21, 0x3d457c
00000000003d4544	add	x8, sp, #0x8
00000000003d4548	mov	x0, x22
00000000003d454c	bl	__ZNK4Page17GetAnalysisErrorsEv
00000000003d4550	ldp	x23, x27, [sp, #0x8]
00000000003d4554	cmp	x23, x27
00000000003d4558	b.eq	0x3d4570
00000000003d455c	mov	x0, x20
00000000003d4560	mov	x1, x23
00000000003d4564	bl	__ZNK12DocumentBase19MaybeHighlightErrorERK13AnalysisError
00000000003d4568	add	x23, x23, #0x30
00000000003d456c	b	0x3d4554
00000000003d4570	str	x26, [sp, #0x38]
00000000003d4574	add	x0, sp, #0x38
00000000003d4578	bl	__ZNSt3__16vectorI13AnalysisErrorNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003d457c	add	x0, x22, #0x518
00000000003d4580	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
00000000003d4584	ldr	x23, [x22, #0x580]
00000000003d4588	ldr	x27, [x23], #0x8
00000000003d458c	cmp	x27, x23
00000000003d4590	b.eq	0x3d45ec
00000000003d4594	ldr	x22, [x27, #0x20]
00000000003d4598	ldr	x8, [x22]
00000000003d459c	ldr	x8, [x8, #0x358]
00000000003d45a0	mov	x0, x22
00000000003d45a4	blr	x8
00000000003d45a8	cbz	w0, 0x3d45b4
00000000003d45ac	mov	x1, x22
00000000003d45b0	bl	__ZNK12DocumentBase22HighlightErrorOnObjectERK8CDObject
00000000003d45b4	ldr	x9, [x27, #0x8]
00000000003d45b8	cbz	x9, 0x3d45cc
00000000003d45bc	mov	x8, x9
00000000003d45c0	ldr	x9, [x9]
00000000003d45c4	cbnz	x9, 0x3d45bc
00000000003d45c8	b	0x3d45e0
00000000003d45cc	ldr	x8, [x27, #0x10]
00000000003d45d0	ldr	x9, [x8]
00000000003d45d4	cmp	x9, x27
00000000003d45d8	mov	x27, x8
00000000003d45dc	b.ne	0x3d45cc
00000000003d45e0	mov	x27, x8
00000000003d45e4	cmp	x8, x23
00000000003d45e8	b.ne	0x3d4594
00000000003d45ec	add	x24, x24, #0x8
00000000003d45f0	cmp	x24, x25
00000000003d45f4	b.ne	0x3d4530
00000000003d45f8	add	x0, sp, #0x20
00000000003d45fc	bl	__ZN15PortPageRestoreD2Ev
00000000003d4600	ldp	x29, x30, [sp, #0x90]
00000000003d4604	ldp	x20, x19, [sp, #0x80]
00000000003d4608	ldp	x22, x21, [sp, #0x70]
00000000003d460c	ldp	x24, x23, [sp, #0x60]
00000000003d4610	ldp	x26, x25, [sp, #0x50]
00000000003d4614	ldp	x28, x27, [sp, #0x40]
00000000003d4618	add	sp, sp, #0xa0
00000000003d461c	ret
00000000003d4620	b	0x3d4648
00000000003d4624	b	0x3d4648
00000000003d4628	b	0x3d4648
00000000003d462c	b	0x3d4648
00000000003d4630	mov	x19, x0
00000000003d4634	add	x8, sp, #0x8
00000000003d4638	str	x8, [sp, #0x38]
00000000003d463c	add	x0, sp, #0x38
00000000003d4640	bl	__ZNSt3__16vectorI13AnalysisErrorNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003d4644	b	0x3d464c
00000000003d4648	mov	x19, x0
00000000003d464c	add	x0, sp, #0x20
00000000003d4650	bl	__ZN15PortPageRestoreD2Ev
00000000003d4654	mov	x0, x19
00000000003d4658	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentBase::SetSelectedZoom(double)`

- **符号原名**：`__ZN12DocumentBase15SetSelectedZoomEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：111 行

```asm
00000000003d18ac	sub	sp, sp, #0xe0
00000000003d18b0	stp	x22, x21, [sp, #0xb0]
00000000003d18b4	stp	x20, x19, [sp, #0xc0]
00000000003d18b8	stp	x29, x30, [sp, #0xd0]
00000000003d18bc	add	x29, sp, #0xd0
00000000003d18c0	mov	x20, x0
00000000003d18c4	adrp	x8, 681 ; 0x67a000
00000000003d18c8	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003d18cc	ldr	x8, [x8]
00000000003d18d0	stur	x8, [x29, #-0x28]
00000000003d18d4	adrp	x8, 761 ; 0x6ca000
00000000003d18d8	add	x8, x8, #0xb18
00000000003d18dc	ldr	d1, [x8]
00000000003d18e0	mov	x8, #0x4059000000000000
00000000003d18e4	fmov	d2, x8
00000000003d18e8	fmul	d1, d1, d2
00000000003d18ec	fdiv	d0, d1, d0
00000000003d18f0	fmov	d1, #0.50000000
00000000003d18f4	fadd	d0, d0, d1
00000000003d18f8	fcvtzu	w8, d0
00000000003d18fc	str	x8, [sp]
00000000003d1900	adrp	x2, 609 ; 0x632000
00000000003d1904	add	x2, x2, #0x6cc ; literal pool for: "%u%%"
00000000003d1908	add	x0, sp, #0x44
00000000003d190c	mov	w1, #0x64
00000000003d1910	bl	0x576244 ; symbol stub for: _snprintf
00000000003d1914	add	x0, sp, #0x44
00000000003d1918	bl	0x5762c8 ; symbol stub for: _strlen
00000000003d191c	mov	x2, x0
00000000003d1920	add	x22, sp, #0x28
00000000003d1924	add	x0, sp, #0x28
00000000003d1928	add	x1, sp, #0x44
00000000003d192c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
00000000003d1930	add	x19, x20, #0x310
00000000003d1934	ldrb	w8, [x20, #0x327]
00000000003d1938	sxtb	w9, w8
00000000003d193c	ldr	x10, [x20, #0x318]
00000000003d1940	cmp	w9, #0x0
00000000003d1944	csel	x2, x10, x8, lt
00000000003d1948	ldrb	w9, [sp, #0x3f]
00000000003d194c	sxtb	w21, w9
00000000003d1950	ldr	x20, [sp, #0x30]
00000000003d1954	cmp	w21, #0x0
00000000003d1958	csel	x9, x20, x9, lt
00000000003d195c	cmp	x2, x9
00000000003d1960	b.ne	0x3d19b0
00000000003d1964	ldr	x9, [sp, #0x28]
00000000003d1968	cmp	w21, #0x0
00000000003d196c	csel	x1, x9, x22, lt
00000000003d1970	tbnz	w8, #0x7, 0x3d19a4
00000000003d1974	cbz	x2, 0x3d19f4
00000000003d1978	sub	x8, x8, #0x1
00000000003d197c	mov	x9, x19
00000000003d1980	ldrb	w10, [x9], #0x1
00000000003d1984	ldrb	w11, [x1], #0x1
00000000003d1988	cmp	w10, w11
00000000003d198c	ccmp	x8, #0x0, #0x4, eq
00000000003d1990	sub	x8, x8, #0x1
00000000003d1994	b.ne	0x3d1980
00000000003d1998	cmp	w10, w11
00000000003d199c	b.ne	0x3d19b0
00000000003d19a0	b	0x3d19f4
00000000003d19a4	ldr	x0, [x19]
00000000003d19a8	bl	0x575e84 ; symbol stub for: _memcmp
00000000003d19ac	cbz	w0, 0x3d19f4
00000000003d19b0	tbnz	w21, #0x1f, 0x3d19c8
00000000003d19b4	ldur	q0, [sp, #0x28]
00000000003d19b8	str	q0, [sp, #0x10]
00000000003d19bc	ldr	x8, [sp, #0x38]
00000000003d19c0	str	x8, [sp, #0x20]
00000000003d19c4	b	0x3d19d8
00000000003d19c8	ldr	x1, [sp, #0x28]
00000000003d19cc	add	x0, sp, #0x10
00000000003d19d0	mov	x2, x20
00000000003d19d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003d19d8	add	x1, sp, #0x10
00000000003d19dc	mov	x0, x19
00000000003d19e0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003d19e4	ldrsb	w8, [sp, #0x27]
00000000003d19e8	tbz	w8, #0x1f, 0x3d19f4
00000000003d19ec	ldr	x0, [sp, #0x10]
00000000003d19f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d19f4	ldrsb	w8, [sp, #0x3f]
00000000003d19f8	tbz	w8, #0x1f, 0x3d1a04
00000000003d19fc	ldr	x0, [sp, #0x28]
00000000003d1a00	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d1a04	ldur	x8, [x29, #-0x28]
00000000003d1a08	adrp	x9, 681 ; 0x67a000
00000000003d1a0c	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003d1a10	ldr	x9, [x9]
00000000003d1a14	cmp	x9, x8
00000000003d1a18	b.ne	0x3d1a30
00000000003d1a1c	ldp	x29, x30, [sp, #0xd0]
00000000003d1a20	ldp	x20, x19, [sp, #0xc0]
00000000003d1a24	ldp	x22, x21, [sp, #0xb0]
00000000003d1a28	add	sp, sp, #0xe0
00000000003d1a2c	ret
00000000003d1a30	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000003d1a34	mov	x19, x0
00000000003d1a38	b	0x3d1a50
00000000003d1a3c	mov	x19, x0
00000000003d1a40	ldrsb	w8, [sp, #0x27]
00000000003d1a44	tbz	w8, #0x1f, 0x3d1a50
00000000003d1a48	ldr	x0, [sp, #0x10]
00000000003d1a4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d1a50	ldrsb	w8, [sp, #0x3f]
00000000003d1a54	tbz	w8, #0x1f, 0x3d1a60
00000000003d1a58	ldr	x0, [sp, #0x28]
00000000003d1a5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d1a60	mov	x0, x19
00000000003d1a64	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentBase::GetDrawSetting(CDXDatumID) const`

- **符号原名**：`__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：109 行

```asm
00000000003cb490	sub	sp, sp, #0x70
00000000003cb494	stp	x20, x19, [sp, #0x50]
00000000003cb498	stp	x29, x30, [sp, #0x60]
00000000003cb49c	add	x29, sp, #0x60
00000000003cb4a0	mov	w8, #0x82b
00000000003cb4a4	cmp	w1, #0x834
00000000003cb4a8	csel	w8, w8, w1, eq
00000000003cb4ac	ldr	x9, [x0, #0x1b0]
00000000003cb4b0	cbz	x9, 0x3cb4ec
00000000003cb4b4	add	x10, x0, #0x1b0
00000000003cb4b8	mov	x19, x10
00000000003cb4bc	ldr	w11, [x9, #0x20]
00000000003cb4c0	add	x12, x9, #0x8
00000000003cb4c4	cmp	w11, w8
00000000003cb4c8	csel	x11, x12, x9, lt
00000000003cb4cc	csel	x19, x19, x9, lt
00000000003cb4d0	ldr	x9, [x11]
00000000003cb4d4	cbnz	x9, 0x3cb4bc
00000000003cb4d8	cmp	x19, x10
00000000003cb4dc	b.eq	0x3cb4ec
00000000003cb4e0	ldr	w9, [x19, #0x20]
00000000003cb4e4	cmp	w8, w9
00000000003cb4e8	b.ge	0x3cb514
00000000003cb4ec	adrp	x8, 774 ; 0x6d1000
00000000003cb4f0	add	x8, x8, #0xbc0
00000000003cb4f4	ldaprb	w8, [x8]
00000000003cb4f8	tbz	w8, #0x0, 0x3cb574
00000000003cb4fc	adrp	x0, 774 ; 0x6d1000
00000000003cb500	add	x0, x0, #0xb78
00000000003cb504	ldp	x29, x30, [sp, #0x60]
00000000003cb508	ldp	x20, x19, [sp, #0x50]
00000000003cb50c	add	sp, sp, #0x70
00000000003cb510	ret
00000000003cb514	cmp	w1, #0x834
00000000003cb518	b.ne	0x3cb56c
00000000003cb51c	adrp	x8, 774 ; 0x6d1000
00000000003cb520	add	x8, x8, #0xb70
00000000003cb524	ldaprb	w8, [x8]
00000000003cb528	tbz	w8, #0x0, 0x3cb5c4
00000000003cb52c	add	x0, x19, #0x28
00000000003cb530	bl	__ZNK9CDVariant5AsIntEv
00000000003cb534	mov	w8, #0xffff
00000000003cb538	cmp	w0, w8
00000000003cb53c	cset	w1, ne
00000000003cb540	add	x0, sp, #0x8
00000000003cb544	bl	__ZN9CDVariantC1Eb
00000000003cb548	adrp	x0, 774 ; 0x6d1000
00000000003cb54c	add	x0, x0, #0xb28
00000000003cb550	add	x1, sp, #0x8
00000000003cb554	bl	__ZN9CDVariantaSERKS_
00000000003cb558	add	x0, sp, #0x8
00000000003cb55c	bl	__ZN9CDVariantD1Ev
00000000003cb560	adrp	x0, 774 ; 0x6d1000
00000000003cb564	add	x0, x0, #0xb28
00000000003cb568	b	0x3cb504
00000000003cb56c	add	x0, x19, #0x28
00000000003cb570	b	0x3cb504
00000000003cb574	adrp	x0, 774 ; 0x6d1000
00000000003cb578	add	x0, x0, #0xbc0
00000000003cb57c	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
00000000003cb580	cbz	w0, 0x3cb4fc
00000000003cb584	adrp	x0, 774 ; 0x6d1000
00000000003cb588	add	x0, x0, #0xb78
00000000003cb58c	bl	__ZN9CDVariantC1Ev
00000000003cb590	adrp	x0, -473 ; 0x1f2000
00000000003cb594	add	x0, x0, #0xe60
00000000003cb598	adrp	x19, 774 ; 0x6d1000
00000000003cb59c	add	x19, x19, #0xb78
00000000003cb5a0	adrp	x2, -971 ; 0x0
00000000003cb5a4	add	x2, x2, #0x0
00000000003cb5a8	mov	x1, x19
00000000003cb5ac	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
00000000003cb5b0	adrp	x0, 774 ; 0x6d1000
00000000003cb5b4	add	x0, x0, #0xbc0
00000000003cb5b8	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
00000000003cb5bc	mov	x0, x19
00000000003cb5c0	b	0x3cb504
00000000003cb5c4	adrp	x0, 774 ; 0x6d1000
00000000003cb5c8	add	x0, x0, #0xb70
00000000003cb5cc	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
00000000003cb5d0	cbz	w0, 0x3cb52c
00000000003cb5d4	adrp	x0, 774 ; 0x6d1000
00000000003cb5d8	add	x0, x0, #0xb28
00000000003cb5dc	bl	__ZN9CDVariantC1Ev
00000000003cb5e0	adrp	x0, -473 ; 0x1f2000
00000000003cb5e4	add	x0, x0, #0xe60
00000000003cb5e8	adrp	x1, 774 ; 0x6d1000
00000000003cb5ec	add	x1, x1, #0xb28
00000000003cb5f0	adrp	x2, -971 ; 0x0
00000000003cb5f4	add	x2, x2, #0x0
00000000003cb5f8	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
00000000003cb5fc	adrp	x0, 774 ; 0x6d1000
00000000003cb600	add	x0, x0, #0xb70
00000000003cb604	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
00000000003cb608	b	0x3cb52c
00000000003cb60c	mov	x19, x0
00000000003cb610	adrp	x0, 774 ; 0x6d1000
00000000003cb614	add	x0, x0, #0xb70
00000000003cb618	b	0x3cb628
00000000003cb61c	mov	x19, x0
00000000003cb620	adrp	x0, 774 ; 0x6d1000
00000000003cb624	add	x0, x0, #0xbc0
00000000003cb628	bl	0x575a28 ; symbol stub for: ___cxa_guard_abort
00000000003cb62c	b	0x3cb63c
00000000003cb630	mov	x19, x0
00000000003cb634	add	x0, sp, #0x8
00000000003cb638	bl	__ZN9CDVariantD1Ev
00000000003cb63c	mov	x0, x19
00000000003cb640	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentBase::UpdateObjectHit(CDObject*)`

- **符号原名**：`__ZN12DocumentBase15UpdateObjectHitEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：100 行

```asm
00000000003d171c	sub	sp, sp, #0x60
00000000003d1720	stp	x24, x23, [sp, #0x20]
00000000003d1724	stp	x22, x21, [sp, #0x30]
00000000003d1728	stp	x20, x19, [sp, #0x40]
00000000003d172c	stp	x29, x30, [sp, #0x50]
00000000003d1730	add	x29, sp, #0x50
00000000003d1734	mov	x19, x1
00000000003d1738	mov	x20, x0
00000000003d173c	cbz	x1, 0x3d1768
00000000003d1740	ldr	x8, [x19]
00000000003d1744	ldr	x8, [x8, #0x40]
00000000003d1748	mov	x0, x19
00000000003d174c	blr	x8
00000000003d1750	cbz	x0, 0x3d1768
00000000003d1754	ldr	x8, [x19]
00000000003d1758	ldr	x8, [x8, #0x40]
00000000003d175c	mov	x0, x19
00000000003d1760	blr	x8
00000000003d1764	mov	x19, x0
00000000003d1768	add	x21, x20, #0x2e0
00000000003d176c	mov	x0, x21
00000000003d1770	mov	x1, x19
00000000003d1774	bl	__ZNK14CDSubobjectRef6IsSameEPK8CDObject
00000000003d1778	tbnz	w0, #0x0, 0x3d1878
00000000003d177c	ldr	x0, [x20, #0x2e8]
00000000003d1780	cbz	x0, 0x3d1848
00000000003d1784	ldr	x8, [x0]
00000000003d1788	ldr	x8, [x8, #0x70]
00000000003d178c	blr	x8
00000000003d1790	mov	x22, x0
00000000003d1794	ldr	x23, [x20, #0x2e8]
00000000003d1798	ldr	w1, [x20, #0x2f0]
00000000003d179c	mov	x0, sp
00000000003d17a0	bl	__ZN8SubIndexC2Ei
00000000003d17a4	ldr	x8, [x23]
00000000003d17a8	ldr	x8, [x8, #0x78]
00000000003d17ac	mov	x1, sp
00000000003d17b0	mov	x0, x23
00000000003d17b4	blr	x8
00000000003d17b8	ldr	x1, [sp, #0x8]
00000000003d17bc	mov	x0, sp
00000000003d17c0	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000003d17c4	ldr	x8, [x20, #0x300]
00000000003d17c8	add	x0, x8, #0x38
00000000003d17cc	bl	__ZNK14HighlightState20GetHighlightedObjectEv
00000000003d17d0	mov	x8, x0
00000000003d17d4	ldr	x0, [x20, #0x2e8]
00000000003d17d8	cmp	x8, x0
00000000003d17dc	b.eq	0x3d17e8
00000000003d17e0	cbnz	x0, 0x3d1800
00000000003d17e4	b	0x3d1848
00000000003d17e8	ldr	x8, [x20, #0x300]
00000000003d17ec	add	x0, x8, #0x38
00000000003d17f0	mov	x1, #0x0
00000000003d17f4	bl	__ZN14HighlightState20SetHighlightedObjectEP8CDObject
00000000003d17f8	ldr	x0, [x20, #0x2e8]
00000000003d17fc	cbz	x0, 0x3d1848
00000000003d1800	ldr	x8, [x0]
00000000003d1804	ldr	x8, [x8, #0x90]
00000000003d1808	blr	x8
00000000003d180c	ldr	x23, [x20, #0x2e8]
00000000003d1810	mov	x0, sp
00000000003d1814	mov	x1, x22
00000000003d1818	bl	__ZN8SubIndexC2Ei
00000000003d181c	ldr	x8, [x23]
00000000003d1820	ldr	x8, [x8, #0x78]
00000000003d1824	mov	x1, sp
00000000003d1828	mov	x0, x23
00000000003d182c	blr	x8
00000000003d1830	ldr	x1, [sp, #0x8]
00000000003d1834	mov	x0, sp
00000000003d1838	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000003d183c	mov	x0, x21
00000000003d1840	mov	x1, #0x0
00000000003d1844	bl	__ZN14CDSubobjectRefaSEP8CDObject
00000000003d1848	cbz	x19, 0x3d1878
00000000003d184c	ldr	x8, [x20, #0x300]
00000000003d1850	add	x0, x8, #0x38
00000000003d1854	mov	x1, x19
00000000003d1858	bl	__ZN14HighlightState20SetHighlightedObjectEP8CDObject
00000000003d185c	ldr	x8, [x19]
00000000003d1860	ldr	x8, [x8, #0x88]
00000000003d1864	mov	x0, x19
00000000003d1868	blr	x8
00000000003d186c	mov	x0, x21
00000000003d1870	mov	x1, x19
00000000003d1874	bl	__ZN14CDSubobjectRefaSEP8CDObject
00000000003d1878	ldp	x29, x30, [sp, #0x50]
00000000003d187c	ldp	x20, x19, [sp, #0x40]
00000000003d1880	ldp	x22, x21, [sp, #0x30]
00000000003d1884	ldp	x24, x23, [sp, #0x20]
00000000003d1888	add	sp, sp, #0x60
00000000003d188c	ret
00000000003d1890	b	0x3d1894
00000000003d1894	mov	x19, x0
00000000003d1898	ldr	x1, [sp, #0x8]
00000000003d189c	mov	x0, sp
00000000003d18a0	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000003d18a4	mov	x0, x19
00000000003d18a8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentBase::SetSizeInPages(unsigned int, unsigned int)`

- **符号原名**：`__ZN12DocumentBase14SetSizeInPagesEjj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：98 行

```asm
00000000003cd300	sub	sp, sp, #0xa0
00000000003cd304	stp	x22, x21, [sp, #0x70]
00000000003cd308	stp	x20, x19, [sp, #0x80]
00000000003cd30c	stp	x29, x30, [sp, #0x90]
00000000003cd310	add	x29, sp, #0x90
00000000003cd314	cbz	w1, 0x3cd35c
00000000003cd318	cbz	w2, 0x3cd3c0
00000000003cd31c	mov	x19, x0
00000000003cd320	mov	w8, #0x1
00000000003cd324	strb	w8, [x0, #0x218]
00000000003cd328	str	w1, [x0, #0x220]
00000000003cd32c	str	w2, [x0, #0x21c]
00000000003cd330	add	x0, sp, #0x20
00000000003cd334	mov	x1, x19
00000000003cd338	bl	__ZN28DocumentPageLayoutCalculatorC1ER12DocumentBase
00000000003cd33c	add	x1, sp, #0x20
00000000003cd340	mov	x0, x19
00000000003cd344	bl	__ZN12DocumentBase27SetSizeFromLayoutCalculatorERK28DocumentPageLayoutCalculator
00000000003cd348	ldp	x29, x30, [sp, #0x90]
00000000003cd34c	ldp	x20, x19, [sp, #0x80]
00000000003cd350	ldp	x22, x21, [sp, #0x70]
00000000003cd354	add	sp, sp, #0xa0
00000000003cd358	ret
00000000003cd35c	mov	w0, #0x20
00000000003cd360	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000003cd364	mov	x19, x0
00000000003cd368	adrp	x1, 613 ; 0x632000
00000000003cd36c	add	x1, x1, #0x43f ; literal pool for: "inPagesWide > 0"
00000000003cd370	add	x0, sp, #0x20
00000000003cd374	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cd378	adrp	x1, 613 ; 0x632000
00000000003cd37c	add	x1, x1, #0x44f ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/Document.cpp"
00000000003cd380	add	x0, sp, #0x8
00000000003cd384	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cd388	mov	w21, #0x1
00000000003cd38c	add	x1, sp, #0x20
00000000003cd390	add	x2, sp, #0x8
00000000003cd394	mov	x0, x19
00000000003cd398	mov	w3, #0x4c4
00000000003cd39c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000003cd3a0	mov	w21, #0x0
00000000003cd3a4	adrp	x1, 685 ; 0x67a000
00000000003cd3a8	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000003cd3ac	adrp	x2, 684 ; 0x679000
00000000003cd3b0	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000003cd3b4	mov	x0, x19
00000000003cd3b8	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000003cd3bc	b	0x3cd420
00000000003cd3c0	mov	w0, #0x20
00000000003cd3c4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000003cd3c8	mov	x19, x0
00000000003cd3cc	adrp	x1, 613 ; 0x632000
00000000003cd3d0	add	x1, x1, #0x4ba ; literal pool for: "inPagesHigh > 0"
00000000003cd3d4	add	x0, sp, #0x20
00000000003cd3d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cd3dc	adrp	x1, 613 ; 0x632000
00000000003cd3e0	add	x1, x1, #0x44f ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/Document.cpp"
00000000003cd3e4	add	x0, sp, #0x8
00000000003cd3e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cd3ec	mov	w21, #0x1
00000000003cd3f0	add	x1, sp, #0x20
00000000003cd3f4	add	x2, sp, #0x8
00000000003cd3f8	mov	x0, x19
00000000003cd3fc	mov	w3, #0x4c5
00000000003cd400	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000003cd404	mov	w21, #0x0
00000000003cd408	adrp	x1, 685 ; 0x67a000
00000000003cd40c	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000003cd410	adrp	x2, 684 ; 0x679000
00000000003cd414	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000003cd418	mov	x0, x19
00000000003cd41c	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000003cd420	brk	#0x1
00000000003cd424	b	0x3cd42c
00000000003cd428	b	0x3cd458
00000000003cd42c	mov	x20, x0
00000000003cd430	ldrsb	w8, [sp, #0x1f]
00000000003cd434	tbz	w8, #0x1f, 0x3cd440
00000000003cd438	ldr	x0, [sp, #0x8]
00000000003cd43c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cd440	ldrsb	w8, [sp, #0x37]
00000000003cd444	tbz	w8, #0x1f, 0x3cd450
00000000003cd448	ldr	x0, [sp, #0x20]
00000000003cd44c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cd450	tbnz	w21, #0x0, 0x3cd478
00000000003cd454	b	0x3cd480
00000000003cd458	mov	x20, x0
00000000003cd45c	ldrsb	w8, [sp, #0x37]
00000000003cd460	tbz	w8, #0x1f, 0x3cd478
00000000003cd464	ldr	x0, [sp, #0x20]
00000000003cd468	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cd46c	b	0x3cd478
00000000003cd470	b	0x3cd474
00000000003cd474	mov	x20, x0
00000000003cd478	mov	x0, x19
00000000003cd47c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000003cd480	mov	x0, x20
00000000003cd484	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentBase::SetNonDrawSetting(CDXDatumID, CDVariant const&)`

- **符号原名**：`__ZN12DocumentBase17SetNonDrawSettingE10CDXDatumIDRK9CDVariant`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：98 行

```asm
00000000003cdeec	sub	sp, sp, #0x40
00000000003cdef0	stp	x20, x19, [sp, #0x20]
00000000003cdef4	stp	x29, x30, [sp, #0x30]
00000000003cdef8	add	x29, sp, #0x30
00000000003cdefc	mov	x19, x0
00000000003cdf00	sub	w8, w1, #0x80f
00000000003cdf04	cmp	w8, #0xa
00000000003cdf08	b.hi	0x3cdf34
00000000003cdf0c	adrp	x9, 459 ; 0x598000
00000000003cdf10	add	x9, x9, #0xf90
00000000003cdf14	adr	x10, #16
00000000003cdf18	ldrb	w11, [x9, x8]
00000000003cdf1c	add	x10, x10, x11, lsl #2
00000000003cdf20	br	x10
00000000003cdf24	mov	x0, x2
00000000003cdf28	bl	__ZNK9CDVariant5AsIntEv
00000000003cdf2c	str	w0, [x19, #0x220]
00000000003cdf30	b	0x3ce03c
00000000003cdf34	cmp	w1, #0x9
00000000003cdf38	b.ne	0x3ce050
00000000003cdf3c	add	x8, sp, #0x8
00000000003cdf40	mov	x0, x2
00000000003cdf44	bl	__ZNK9CDVariant8AsStringEv
00000000003cdf48	add	x0, x19, #0x2a8
00000000003cdf4c	add	x1, sp, #0x8
00000000003cdf50	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003cdf54	ldrsb	w8, [sp, #0x1f]
00000000003cdf58	tbz	w8, #0x1f, 0x3ce03c
00000000003cdf5c	ldr	x0, [sp, #0x8]
00000000003cdf60	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cdf64	b	0x3ce03c
00000000003cdf68	mov	x0, x2
00000000003cdf6c	bl	__ZNK9CDVariant5AsIntEv
00000000003cdf70	cmp	w0, #0x0
00000000003cdf74	cset	w8, eq
00000000003cdf78	strb	w8, [x19, #0x218]
00000000003cdf7c	b	0x3ce03c
00000000003cdf80	mov	x0, x2
00000000003cdf84	bl	__ZNK9CDVariant8AsDoubleEv
00000000003cdf88	str	d0, [x19, #0x228]
00000000003cdf8c	b	0x3ce03c
00000000003cdf90	mov	x0, x2
00000000003cdf94	bl	__ZNK9CDVariant8AsDoubleEv
00000000003cdf98	str	d0, [x19, #0x168]
00000000003cdf9c	b	0x3ce03c
00000000003cdfa0	mov	x0, x2
00000000003cdfa4	bl	__ZNK9CDVariant5AsIntEv
00000000003cdfa8	str	w0, [x19, #0x21c]
00000000003cdfac	b	0x3ce03c
00000000003cdfb0	mov	x0, x2
00000000003cdfb4	bl	__ZNK9CDVariant8AsDoubleEv
00000000003cdfb8	str	d0, [x19, #0x230]
00000000003cdfbc	b	0x3ce03c
00000000003cdfc0	mov	x0, x2
00000000003cdfc4	bl	__ZNK9CDVariant8AsDoubleEv
00000000003cdfc8	str	d0, [x19, #0x238]
00000000003cdfcc	b	0x3ce03c
00000000003cdfd0	add	x8, sp, #0x8
00000000003cdfd4	mov	x0, x2
00000000003cdfd8	bl	__ZNK9CDVariant8AsStringEv
00000000003cdfdc	add	x20, x19, #0x150
00000000003cdfe0	ldrsb	w8, [x19, #0x167]
00000000003cdfe4	tbz	w8, #0x1f, 0x3cdff0
00000000003cdfe8	ldr	x0, [x20]
00000000003cdfec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003cdff0	ldur	q0, [sp, #0x8]
00000000003cdff4	str	q0, [x20]
00000000003cdff8	ldr	x8, [sp, #0x18]
00000000003cdffc	str	x8, [x20, #0x10]
00000000003ce000	b	0x3ce03c
00000000003ce004	mov	x0, x2
00000000003ce008	bl	__ZNK9CDVariant8AsDoubleEv
00000000003ce00c	str	d0, [x19, #0x148]
00000000003ce010	b	0x3ce03c
00000000003ce014	add	x8, sp, #0x8
00000000003ce018	mov	x0, x2
00000000003ce01c	bl	__ZNK9CDVariant8AsStringEv
00000000003ce020	add	x20, x19, #0x170
00000000003ce024	ldrsb	w8, [x19, #0x187]
00000000003ce028	tbz	w8, #0x1f, 0x3cdff0
00000000003ce02c	b	0x3cdfe8
00000000003ce030	mov	x0, x2
00000000003ce034	bl	__ZNK9CDVariant6AsBoolEv
00000000003ce038	strb	w0, [x19, #0x140]
00000000003ce03c	mov	w0, #0x1
00000000003ce040	ldp	x29, x30, [sp, #0x30]
00000000003ce044	ldp	x20, x19, [sp, #0x20]
00000000003ce048	add	sp, sp, #0x40
00000000003ce04c	ret
00000000003ce050	mov	w0, #0x0
00000000003ce054	b	0x3ce040
00000000003ce058	mov	x19, x0
00000000003ce05c	ldrsb	w8, [sp, #0x1f]
00000000003ce060	tbz	w8, #0x1f, 0x3ce06c
00000000003ce064	ldr	x0, [sp, #0x8]
00000000003ce068	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ce06c	mov	x0, x19
00000000003ce070	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentBase::PerformRedo()`

- **符号原名**：`__ZN12DocumentBase11PerformRedoEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：91 行

```asm
00000000003d68ec	stp	x22, x21, [sp, #-0x30]!
00000000003d68f0	stp	x20, x19, [sp, #0x10]
00000000003d68f4	stp	x29, x30, [sp, #0x20]
00000000003d68f8	add	x29, sp, #0x20
00000000003d68fc	mov	x19, x0
00000000003d6900	ldrb	w22, [x0, #0x278]
00000000003d6904	mov	w8, #0x1
00000000003d6908	strb	w8, [x0, #0x278]
00000000003d690c	bl	__ZNK12DocumentBase11RedoEnabledEv
00000000003d6910	tbz	w0, #0x0, 0x3d69f8
00000000003d6914	mov	x0, x19
00000000003d6918	bl	__ZN12DocumentBase8SaveUndoEv
00000000003d691c	mov	x0, x19
00000000003d6920	bl	__ZN12DocumentBase12PopRedoStackEv
00000000003d6924	mov	x1, x0
00000000003d6928	ldr	x8, [x19]
00000000003d692c	ldr	x8, [x8, #0x90]
00000000003d6930	mov	x0, x19
00000000003d6934	blr	x8
00000000003d6938	ldr	x20, [x19, #0x100]
00000000003d693c	mov	w0, #0xa0
00000000003d6940	bl	0x5759bc ; symbol stub for: __Znwm
00000000003d6944	mov	x21, x0
00000000003d6948	adrp	x1, 718 ; 0x6a4000
00000000003d694c	add	x1, x1, #0x700
00000000003d6950	adrp	x2, 709 ; 0x69b000
00000000003d6954	add	x2, x2, #0x4d8
00000000003d6958	mov	x0, x19
00000000003d695c	mov	x3, #0x0
00000000003d6960	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003d6964	mov	x1, x0
00000000003d6968	ldr	w2, [x20]
00000000003d696c	mov	x0, x21
00000000003d6970	bl	__ZN15SavedUndoRecordC1EP11DocumentMacj
00000000003d6974	str	x21, [x19, #0x100]
00000000003d6978	ldr	w8, [x20, #0x7c]
00000000003d697c	str	w8, [x21, #0x7c]
00000000003d6980	adrp	x1, 718 ; 0x6a4000
00000000003d6984	add	x1, x1, #0x700
00000000003d6988	adrp	x2, 709 ; 0x69b000
00000000003d698c	add	x2, x2, #0x4d8
00000000003d6990	mov	x0, x19
00000000003d6994	mov	x3, #0x0
00000000003d6998	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003d699c	mov	x1, x0
00000000003d69a0	mov	x0, x20
00000000003d69a4	bl	__ZN15SavedUndoRecord7PerformEP11DocumentMac
00000000003d69a8	adrp	x1, 718 ; 0x6a4000
00000000003d69ac	add	x1, x1, #0x700
00000000003d69b0	adrp	x2, 709 ; 0x69b000
00000000003d69b4	add	x2, x2, #0x4d8
00000000003d69b8	mov	x0, x19
00000000003d69bc	mov	x3, #0x0
00000000003d69c0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003d69c4	cbz	x0, 0x3d69d0
00000000003d69c8	ldr	w1, [x20]
00000000003d69cc	bl	__ZN12_GLOBAL__N_119UpdateModifiedStateER11DocumentMacj
00000000003d69d0	add	x8, x20, #0x20
00000000003d69d4	add	x0, x19, #0x200
00000000003d69d8	cmp	x0, x8
00000000003d69dc	b.eq	0x3d69ec
00000000003d69e0	ldr	x1, [x20, #0x20]
00000000003d69e4	add	x2, x20, #0x28
00000000003d69e8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000003d69ec	mov	x0, x20
00000000003d69f0	bl	__ZN15SavedUndoRecordD1Ev
00000000003d69f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d69f8	strb	w22, [x19, #0x278]
00000000003d69fc	mov	w0, #0x0
00000000003d6a00	ldp	x29, x30, [sp, #0x20]
00000000003d6a04	ldp	x20, x19, [sp, #0x10]
00000000003d6a08	ldp	x22, x21, [sp], #0x30
00000000003d6a0c	ret
00000000003d6a10	b	0x3d6a34
00000000003d6a14	mov	x8, x21
00000000003d6a18	mov	x21, x0
00000000003d6a1c	mov	x0, x8
00000000003d6a20	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d6a24	b	0x3d6a38
00000000003d6a28	mov	x21, x0
00000000003d6a2c	cbnz	x20, 0x3d6a38
00000000003d6a30	b	0x3d6a4c
00000000003d6a34	mov	x21, x0
00000000003d6a38	mov	x0, x20
00000000003d6a3c	bl	__ZN15SavedUndoRecordD1Ev
00000000003d6a40	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d6a44	b	0x3d6a4c
00000000003d6a48	mov	x21, x0
00000000003d6a4c	strb	w22, [x19, #0x278]
00000000003d6a50	mov	x0, x21
00000000003d6a54	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

