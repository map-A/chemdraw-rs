# 类反汇编规范：`CDAtom`

- **所属子系统**：`02_chemical_model`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：268

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDAtom::AtomBondsSaver::AtomBondsSaver(CDAtom&)` | 19 | Medium |
| `CDAtom::AtomBondsSaver::~AtomBondsSaver()` | 17 | Medium |
| `CDAtom::FindBestAngleForTertiaryAdditions(cs::PointTemplate3D<double>, double) const` | 135 | Complex |
| `CDAtom::CalcBestPosition(cs::PointTemplate3D<double> const&, double, signed char*, cs::PointTemplate3D<double>*, int, std::__1::vector<double, std::__1::allocator<double>>*) const` | 870 | Complex |
| `CDAtom::CalcLonePairBestPosition(cs::PointTemplate3D<double> const&, double, signed char*, cs::PointTemplate3D<double>*, int, std::__1::vector<double, std::__1::allocator<double>>*) const` | 177 | Complex |
| `CDAtom::AdjustHydrogensInLabel(signed char*, int, CdSelection*)` | 923 | Complex |
| `CDAtom::DeleteMapping() const` | 28 | Medium |
| `CDAtom::GetAtomMapNumber() const` | 8 | Medium |
| `CDAtom::GetMappedAtoms() const` | 8 | Medium |
| `CDAtom::IsMapNumberVisible() const` | 8 | Medium |
| `CDAtom::DrawAtomMapNumberGraphic(CwPortBase&) const` | 8 | Medium |
| `CDAtom::DrawAtomMapNumberNonGraphic(CwPortBase&) const` | 8 | Medium |
| `CDAtom::EraseAtomMapNumber(CwPortBase&) const` | 23 | Medium |
| `CDAtom::DefineAtomMap(CDAtom*, bool) const` | 42 | Complex |
| `CDAtom::GetMapNumberRect() const` | 25 | Medium |
| `CDAtom::CDAtom(Page const*)` | 159 | Complex |
| `CDAtom::SetDefaultProperties()` | 12 | Medium |
| `CDAtom::UpdateSequenceChangedSubscription()` | 83 | Complex |
| `CDAtom::CDAtom(Page const*)` | 1 | Trivial/Inline |
| `CDAtom::ReplaceLabel(CDText*)` | 21 | Medium |
| `CDAtom::~CDAtom()` | 66 | Complex |
| `CDAtom::~CDAtom()` | 1 | Trivial/Inline |
| `CDAtom::~CDAtom()` | 5 | Medium |
| `CDAtom::SetColor(CDColor const&)` | 23 | Medium |
| `CDAtom::IsLabeled() const` | 12 | Medium |
| `CDAtom::SetPaletteTool() const` | 8 | Medium |
| `CDAtom::GetSubObjectHit(cs::PointTemplate3D<double> const&) const` | 21 | Medium |
| `CDAtom::Invalidate() const` | 44 | Complex |
| `CDAtom::InvalAlphaBonds() const` | 32 | Medium |
| `CDAtom::Validate() const` | 22 | Medium |
| `CDAtom::CalcTags() const` | 1052 | Complex |
| `CDAtom::GetAllBonds() const` | 26 | Medium |
| `CDAtom::ValidateAlphaBonds() const` | 32 | Medium |
| `CDAtom::InvalBetaBonds()` | 45 | Complex |
| `CDAtom::ValidateBetaBonds() const` | 39 | Complex |
| `CDAtom::SetPos(cs::PointTemplate3D<double> const&)` | 118 | Complex |
| `CDAtom::SetRawPosition(cs::PointTemplate3D<double> const&)` | 54 | Complex |
| `CDAtom::WillDrawWithGraphic() const` | 36 | Complex |
| `CDAtom::WillDrawWithNonGraphic() const` | 43 | Complex |
| `CDAtom::DrawHighlight(CwPortBase&) const` | 92 | Complex |
| `CDAtom::GetChemicalBonds() const` | 2 | Trivial/Inline |
| `CDAtom::AddOutlineToPath(CwPortBase&) const` | 59 | Complex |
| `CDAtom::AddLassoUnderlayToPath(CwPortBase&) const` | 30 | Medium |
| `CDAtom::DrawGraphic(CwPortBase&) const` | 89 | Complex |
| `CDAtom::DrawHDot(CwPortBase&) const` | 27 | Medium |
| `CDAtom::DrawHDash(CwPortBase&) const` | 91 | Complex |
| `CDAtom::DrawAttachGraphic(CwPortBase&) const` | 415 | Complex |
| `CDAtom::DrawNonGraphic(CwPortBase&) const` | 34 | Complex |
| `CDAtom::DrawAttachNonGraphic(CwPortBase&) const` | 121 | Complex |
| `CDAtom::DrawLassoOverlay(CwPortBase&) const` | 1 | Trivial/Inline |
| `CDAtom::Modified()` | 29 | Medium |
| `CDAtom::ModifiedAttachment() const` | 141 | Complex |
| `CDAtom::ModifiedBonds(CDBond const*) const` | 141 | Complex |
| `CDAtom::ModifiedStructure() const` | 81 | Complex |
| `CDAtom::Near(cs::PointTemplate3D<double> const&) const` | 150 | Complex |
| `CDAtom::CalcRankIndicator() const` | 52 | Complex |
| `CDAtom::InvalidateHighlightingSelf() const` | 86 | Complex |
| `CDAtom::GetHotKeyBounds() const` | 36 | Complex |
| `CDAtom::GetChildHighlightObjects() const` | 104 | Complex |
| `CDAtom::ShouldShowTerminus() const` | 30 | Medium |
| `CDAtom::IsTerminus() const` | 283 | Complex |
| `CDAtom::IsResidue() const` | 29 | Medium |
| `CDAtom::ShouldShowUnlinkedBranch() const` | 101 | Complex |
| `CDAtom::IsUnlinkedBranch() const` | 10 | Medium |
| `CDAtom::IsBlobOrCollectionMonomer() const` | 14 | Medium |
| `CDAtom::WillDraw() const` | 19 | Medium |
| `CDAtom::HighlightObject(ObjectHighlighterBase const&) const` | 104 | Complex |
| `CDAtom::HighlightError(ObjectHighlighterBase const&) const` | 40 | Complex |
| `CDAtom::GetDescription() const` | 876 | Complex |
| `CDAtom::IsInExpandedHELMMonomer() const` | 39 | Complex |
| `CDAtom::GetMonomerTemplate() const` | 19 | Medium |
| `CDAtom::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 170 | Complex |
| `CDAtom::UpdateCursor(short&, ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 34 | Complex |
| `CDAtom::DrawAssignmentFlag(ObjectHighlighterBase const&, std::__1::set<CDObjectTag*, std::__1::less<CDObjectTag*>, std::__1::allocator<CDObjectTag*>> const&) const` | 114 | Complex |
| `CDAtom::CheckBondAttachments(int)` | 95 | Complex |
| `CDAtom::GetOwnBounds() const` | 220 | Complex |
| `CDAtom::CalcHDot() const` | 61 | Complex |
| `CDAtom::GetLogicalBounds() const` | 28 | Medium |
| `CDAtom::GetInkBounds() const` | 31 | Medium |
| `CDAtom::GetOutlineBounds() const` | 51 | Complex |
| `CDAtom::GetSelectionInkBounds() const` | 37 | Complex |
| `CDAtom::SetSubIndexOfHit(SubIndex const&)` | 18 | Medium |
| `CDAtom::GetPos() const` | 5 | Medium |
| `CDAtom::LabelHasSingleElement() const` | 61 | Complex |
| `CDAtom::GetAttachmentRank() const` | 26 | Medium |
| `CDAtom::InvalidateRank()` | 25 | Medium |
| `CDAtom::GetAdjacentTerminus() const` | 34 | Complex |
| `CDAtom::IsAdjacentToTerminus() const` | 7 | Medium |
| `CDAtom::IsCys() const` | 195 | Complex |
| `CDAtom::ConstructEcMap(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>>&) const` | 175 | Complex |
| `CDAtom::IsHELMMonomer() const` | 34 | Complex |
| `CDAtom::GetBondToAdjacentHead() const` | 126 | Complex |
| `CDAtom::GetBondToAdjacentTail() const` | 126 | Complex |
| `CDAtom::IsPeptide() const` | 227 | Complex |
| `CDAtom::IsElement(int, bool) const` | 182 | Complex |
| `CDAtom::IsCarbonyl() const` | 87 | Complex |
| `CDAtom::IsNucleotide() const` | 278 | Complex |
| `CDAtom::IsPhosphate() const` | 93 | Complex |
| `CDAtom::IntegrateIntoContractedLabel(Page*, unsigned long, AtomBondTable const&)` | 391 | Complex |
| `CDAtom::GetSortedBondsByAttachmentNumber() const` | 36 | Complex |
| `CDAtom::GetExternalBondByAttachmentNum(unsigned int) const` | 69 | Complex |
| `CDAtom::GetInternalAtomForExternalBond(CDBond const*) const` | 14 | Medium |
| `CDAtom::IsInExpandedPeptide() const` | 141 | Complex |
| `CDAtom::IsInExpandedNucleotide() const` | 141 | Complex |
| `CDAtom::RegenerateDerivedParser() const` | 54 | Complex |
| `CDAtom::SetAlias(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, bool, AtomLabelResolver)` | 246 | Complex |
| `CDAtom::MakeLabel(CDText const*)` | 78 | Complex |
| `CDAtom::ResolveAtomLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned long, AtomLabelResolver&)` | 352 | Complex |
| `CDAtom::HasStereoBonds() const` | 205 | Complex |
| `CDAtom::InvertChirality()` | 240 | Complex |
| `CDAtom::IsLabelEditable() const` | 16 | Medium |
| `CDAtom::SetLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 29 | Medium |
| `CDAtom::SetType(AtomType, CDXExternalConnectionType)` | 387 | Complex |
| `CDAtom::StereoShowing() const` | 29 | Medium |
| `CDAtom::SetCIPStereoDirectly(CIPAtomType)` | 2 | Trivial/Inline |
| `CDAtom::SetCIPStereo(CIPAtomType)` | 139 | Complex |
| `CDAtom::RemoveUserStereoLabel()` | 27 | Medium |
| `CDAtom::ManageImplicitUserStereoLabel()` | 194 | Complex |
| `CDAtom::SetAtomNumber(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 84 | Complex |
| `CDAtom::GetAtomID() const` | 2 | Trivial/Inline |
| `CDAtom::SetAtomID(unsigned int)` | 2 | Trivial/Inline |
| `CDAtom::CalcAtomIDTag() const` | 78 | Complex |
| `CDAtom::FinalizeRemovalFromPage()` | 29 | Medium |
| `CDAtom::ChemistryChanged()` | 44 | Complex |
| `CDAtom::GetExpandedResidue() const` | 32 | Medium |
| `CDAtom::CreateMonomerTemplateIfNotCached() const` | 167 | Complex |
| `CDAtom::SubscribeToMonomerTemplateRemovedBroadcaster() const` | 77 | Complex |
| `CDAtom::CreateMonomerTemplate() const` | 1870 | Complex |
| `CDAtom::GetResidueObjects() const` | 94 | Complex |
| `CDAtom::GetMonomerTags() const` | 49 | Complex |
| `CDAtom::SetMonomerTemplate(boost::shared_ptr<cceMonomerTemplate const>)` | 117 | Complex |
| `CDAtom::GetHELMPolymerType() const` | 34 | Complex |
| `CDAtom::GetMonomerTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 70 | Complex |
| `CDAtom::GetHELMMonomerType() const` | 34 | Complex |
| `CDAtom::GetHELMNaturalAnalog() const` | 46 | Complex |
| `CDAtom::GetHELMMonomerAnnotation() const` | 46 | Complex |
| `CDAtom::HasAtomNumber() const` | 17 | Medium |
| `CDAtom::AdjustTerminalCarbonDisplay()` | 122 | Complex |
| `CDAtom::IsPlainCarbon() const` | 99 | Complex |
| `CDAtom::AddTentativeAttachmentPoint(CDAtom const&, int&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)` | 189 | Complex |
| `CDAtom::ReplaceLeavingGroups() const` | 248 | Complex |
| `CDAtom::ContainsLeavingGroup() const` | 26 | Medium |
| `CDAtom::AdjustSequenceTerminiDisplay()` | 355 | Complex |
| `CDAtom::SetDrawSetting(CDXDatumID, CDVariant const&)` | 550 | Complex |
| `CDAtom::ValidSetting(CDXDatumID) const` | 89 | Complex |
| `CDAtom::SetGroupWithUndo(CDGroupLikeThing*)` | 19 | Medium |
| `CDAtom::SurvivesWithNoBonds() const` | 37 | Complex |
| `CDAtom::SurvivesWithNoBonds(bool)` | 3 | Trivial/Inline |
| `CDAtom::MergeGroups(CDAtom*)` | 81 | Complex |
| `CDAtom::AnyBondUnlassoed() const` | 14 | Medium |
| `CDAtom::FindLargestAngle(double*, std::__1::vector<double, std::__1::allocator<double>>*) const` | 272 | Complex |
| `CDAtom::CharPoint(CDBond const*) const` | 11 | Medium |
| `CDAtom::HasMultiAttachedLabel(bool*) const` | 25 | Medium |
| `CDAtom::GetBestLabelPosition() const` | 2 | Trivial/Inline |
| `CDAtom::SetupPositionForLabel(CDText*) const` | 433 | Complex |
| `CDAtom::GetAtomsConnectedTo(CDObjectSet<CDAtom>*, CDObjectSet<CDAtom> const*, CDObjectSet<CDBond> const*, bool) const` | 126 | Complex |
| `CDAtom::GetAtomsInSameStructure(CDObjectSet<CDAtom>*, CDObjectSet<CDAtom>*, CDObjectSet<CDBond>*, bool) const` | 63 | Complex |
| `CDAtom::ShouldHighlightErrorImpl(AnalysisError const&) const` | 17 | Medium |
| `CDAtom::SetTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDObjectTag*, bool)` | 199 | Complex |
| `CDAtom::HideTag(CDObjectTag*)` | 211 | Complex |
| `CDAtom::GetHiliteRect(int) const` | 72 | Complex |
| `CDAtom::Hilite(ObjectHighlighterBase const&, int) const` | 3 | Trivial/Inline |
| `CDAtom::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)` | 45 | Complex |
| `CDAtom::Flatten()` | 13 | Medium |
| `CDAtom::Transform(cs::MatrixTemplate2D<double> const&)` | 123 | Complex |
| `CDAtom::Transform(cs::MatrixTemplate3D<double> const&)` | 136 | Complex |
| `CDAtom::DrawRankIndicatorGraphic(Page const*, CwPortBase&, double, cs::PointTemplate3D<double> const&, CDColor const&, short, DrawRankInvert) const` | 103 | Complex |
| `CDAtom::DrawRankIndicatorNonGraphic(CwPortBase&, cs::PointTemplate3D<double> const&, CDColor const&, short, DrawRankInvert) const` | 189 | Complex |
| `CDAtom::CalculateOutlineBounds() const` | 139 | Complex |
| `CDAtom::GetLabelPoint() const` | 107 | Complex |
| `CDAtom::NearestBondOnAtom(cs::PointTemplate3D<double> const&) const` | 66 | Complex |
| `CDAtom::RepeatLabel()` | 163 | Complex |
| `CDAtom::WillTrack(cs::PointTemplate3D<double> const&, unsigned int, bool, bool, bool, bool) const` | 25 | Medium |
| `CDAtom::GetUserStereoLabel() const` | 119 | Complex |
| `CDAtom::UsesProperties(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*) const` | 114 | Complex |
| `CDAtom::CalcResidueIDTag() const` | 185 | Complex |
| `CDAtom::CalcPrimeLabelTags() const` | 210 | Complex |
| `CDAtom::GetTagRect(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double, double*, std::__1::vector<double, std::__1::allocator<double>>*, std::__1::vector<CDText*, std::__1::allocator<CDText*>>*) const` | 73 | Complex |
| `CDAtom::WriteCDX(CdSelection const&, int&) const` | 1268 | Complex |
| `CDAtom::SetEnhancedStereoTypeAndGroupNumber(CDXEnhancedStereoType, short)` | 353 | Complex |
| `CDAtom::AnyBondLassoed() const` | 14 | Medium |
| `CDAtom::Delete()` | 66 | Complex |
| `CDAtom::GetHydrogenBonds() const` | 2 | Trivial/Inline |
| `CDAtom::CreateUndoDeleteObject()` | 18 | Medium |
| `CDAtom::IsBackboneMonomer() const` | 7 | Medium |
| `CDAtom::IsDefaultCappingGroup() const` | 37 | Complex |
| `CDAtom::IsLegacyResidue() const` | 12 | Medium |
| `CDAtom::IsCollectionMonomer() const` | 34 | Complex |
| `CDAtom::IsBlobMonomer() const` | 66 | Complex |
| `CDAtom::IsRNAMonomer() const` | 7 | Medium |
| `CDAtom::IsRNARiboseMonomer() const` | 32 | Medium |
| `CDAtom::IsRNAPhosphateMonomer() const` | 32 | Medium |
| `CDAtom::IsRNABaseMonomer() const` | 7 | Medium |
| `CDAtom::IsChemMonomer() const` | 7 | Medium |
| `CDAtom::IsSingleLetterResidue() const` | 17 | Medium |
| `CDAtom::GetInternalAttachmentPointForExternalBond(CDBond const*, unsigned long*) const` | 72 | Complex |
| `CDAtom::GetInnerAttachmentPointNum(CDAtom const&) const` | 42 | Complex |
| `CDAtom::GetExternalBondsAndConnectedAtoms() const` | 133 | Complex |
| `CDAtom::IsLeavingGroup() const` | 27 | Medium |
| `CDAtom::AdjustMonomerForSenseStrandSequence(CDObjectSet<CDObject> const&)` | 381 | Complex |
| `CDAtom::AdjustExpandedHELMMonomerAttachments(CDAtom&, AtomAttachmentStatus&)` | 133 | Complex |
| `CDAtom::GetBondsConnectedToCappingGroups() const` | 92 | Complex |
| `CDAtom::FindMaxAttachNumInExpandedResidue()` | 105 | Complex |
| `CDAtom::SetAsUnknownMonomer()` | 43 | Complex |
| `CDAtom::GetUnlinkedBranches() const` | 96 | Complex |
| `CDAtom::FindConnectedDefaultCappingGroupByAttachmentNum(unsigned int) const` | 107 | Complex |
| `CDAtom::FindSurplusBonds() const` | 90 | Complex |
| `CDAtom::IsAnyAtom() const` | 39 | Complex |
| `CDAtom::IsLabeledCarbonAtom() const` | 4 | Trivial/Inline |
| `CDAtom::AddMonomerToImportedSet()` | 77 | Complex |
| `CDAtom::ShouldDrawHotKeyFeedbackSelf() const` | 30 | Medium |
| `CDAtom::DrawHotKeyFeedback(ObjectHighlighterBase const&) const` | 47 | Complex |
| `CDAtom::GetHotKeyNewPositionFeedbackBounds() const` | 84 | Complex |
| `CDAtom::SetAbsoluteStereoflagsVisible(bool const&)` | 53 | Complex |
| `CDAtom::IsMolecular() const` | 2 | Trivial/Inline |
| `CDAtom::IsMetal() const` | 141 | Complex |
| `CDAtom::IsChemOrBlobMonomer() const` | 15 | Medium |
| `CDAtom::GetHashString() const` | 206 | Complex |
| `CDAtom::AdjustAttachmentsInLabel()` | 254 | Complex |
| `CDAtom::SetChemicalBonds(std::__1::vector<CDBond*, std::__1::allocator<CDBond*>> const&)` | 45 | Complex |
| `CDAtom::HasContractedLabel() const` | 18 | Medium |
| `CDAtom::GetHitAtomPos(cs::PointTemplate3D<double> const&, signed char*, cs::PointTemplate3D<double>*) const` | 106 | Complex |
| `CDAtom::CharPoint(signed char) const` | 38 | Complex |
| `CDAtom::IsHeteroAtom() const` | 62 | Complex |
| `CDAtom::SetPerspective(bool)` | 17 | Medium |
| `CDAtom::SetMonomerDrawer(std::__1::shared_ptr<MonomerDrawer>)` | 2 | Trivial/Inline |
| `CDAtom::GetConnectionPointForBond(CDBond const&) const` | 98 | Complex |
| `CDAtom::GetBondEndPosition(signed char) const` | 76 | Complex |
| `CDAtom::GetConnectionPointForPolylineBond(CDBond const&, cs::PointTemplate3D<double> const&) const` | 194 | Complex |
| `CDAtom::HasCustomLabelColor() const` | 39 | Complex |
| `CDAtom::WillHandleTitleDrawing() const` | 4 | Trivial/Inline |
| `CDAtom::ClipOutShape(CwPortBase&) const` | 20 | Medium |
| `CDAtom::WillClipBonds() const` | 4 | Trivial/Inline |
| `CDAtom::CalculateDesiredDistanceToAtom(CDAtom const&) const` | 33 | Complex |
| `CDAtom::ApplySettings(DocSettings const&)` | 54 | Complex |
| `CDAtom::GetMonomerInsertionCaretBounds() const` | 93 | Complex |
| `CDAtom::AssignNextAvailableEnhancedStereoGroup()` | 13 | Medium |
| `CDAtom::HasDefinedStereo() const` | 7 | Medium |
| `CDAtom::GetStereoCategory() const` | 43 | Complex |
| `CDAtom::CalcResidueID() const` | 31 | Medium |
| `CDAtom::CalcHELMResidueID() const` | 128 | Complex |
| `CDAtom::CalcLegacyResidueID() const` | 83 | Complex |
| `CDAtom::ReadCDX(CDXGraphicObject const*, FontConversionTable&)` | 74 | Complex |
| `CDAtom::GenerateAtomIDs(Page const&)` | 108 | Complex |
| `CDAtom::GetPrimaryStereoAtom() const` | 2 | Trivial/Inline |
| `CDAtom::SetPrimaryStereoAtom(CDAtom const&)` | 2 | Trivial/Inline |
| `CDAtom::ClearPrimaryStereoAtom()` | 2 | Trivial/Inline |
| `CDAtom::GetStereoState() const` | 10 | Medium |
| `CDAtom::GetStereoRelatedAtoms() const` | 149 | Complex |
| `CDAtom::AddOrUpdateUserStereoLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 179 | Complex |
| `CDAtom::IsGraphicMonomer() const` | 56 | Complex |
| `CDAtom::SortBondsByAttachmentNumber()` | 25 | Medium |
| `CDAtom::AddHydrogenBond(CDBond&)` | 139 | Complex |
| `CDAtom::RemoveHydrogenBond(CDBond&)` | 165 | Complex |
| `CDAtom::NotifyBondConnectivityChanged()` | 4 | Trivial/Inline |
| `CDAtom::SetLassoed(bool)` | 23 | Medium |
| `CDAtom::IsAlternativeStereoAtom() const` | 2 | Trivial/Inline |
| `CDAtom::SetIsAlternativeStereoAtom()` | 3 | Trivial/Inline |
| `CDAtom::ClearIsAlternativeStereoAtom()` | 2 | Trivial/Inline |
| `CDAtom::IsSubselectable(SubIndex const&) const` | 12 | Medium |
| `CDAtom::CanFlip() const` | 2 | Trivial/Inline |
| `CDAtom::CanRotate() const` | 2 | Trivial/Inline |
| `CDAtom::CanScale() const` | 4 | Trivial/Inline |
| `CDAtom::CanBeFlattened() const` | 13 | Medium |
| `CDAtom::CanBeInFragment() const` | 2 | Trivial/Inline |
| `CDAtom::CanRotate3D() const` | 2 | Trivial/Inline |
| `CDAtom::Select()` | 1 | Trivial/Inline |
| `CDAtom::AddToPage(Page&)` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDAtom::CreateMonomerTemplate() const`

- **符号原名**：`__ZNK6CDAtom21CreateMonomerTemplateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1870 行

```asm
000000000023bd58	stp	x28, x27, [sp, #-0x60]!
000000000023bd5c	stp	x26, x25, [sp, #0x10]
000000000023bd60	stp	x24, x23, [sp, #0x20]
000000000023bd64	stp	x22, x21, [sp, #0x30]
000000000023bd68	stp	x20, x19, [sp, #0x40]
000000000023bd6c	stp	x29, x30, [sp, #0x50]
000000000023bd70	add	x29, sp, #0x50
000000000023bd74	sub	sp, sp, #0xb60
000000000023bd78	mov	x20, x0
000000000023bd7c	mov	x27, x8
000000000023bd80	adrp	x8, 1087 ; 0x67a000
000000000023bd84	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000023bd88	ldr	x8, [x8]
000000000023bd8c	stur	x8, [x29, #-0x60]
000000000023bd90	mov	x8, x27
000000000023bd94	bl	__ZN5boost11make_sharedI18cceMonomerTemplateJEEENS_6detail15sp_if_not_arrayIT_E4typeEDpOT0_
000000000023bd98	add	x8, sp, #0xf0
000000000023bd9c	mov	x0, x20
000000000023bda0	bl	__ZNK6CDAtom17GetResidueObjectsEv
000000000023bda4	ldr	x8, [x20, #0x70]
000000000023bda8	ldr	x8, [x8, #0x8]
000000000023bdac	ldr	x0, [x27]
000000000023bdb0	add	x1, x8, #0x330
000000000023bdb4	bl	0x573dcc ; symbol stub for: __ZN18cceMonomerTemplate12SetNamespaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000023bdb8	str	x27, [sp, #0x38]
000000000023bdbc	add	x8, sp, #0xd8
000000000023bdc0	stp	xzr, xzr, [sp, #0xe0]
000000000023bdc4	add	x8, x8, #0x8
000000000023bdc8	stp	x8, x20, [sp]
000000000023bdcc	stp	xzr, x8, [sp, #0xd0]
000000000023bdd0	stp	xzr, xzr, [sp, #0xc0]
000000000023bdd4	add	x19, sp, #0xa8
000000000023bdd8	add	x8, sp, #0xa8
000000000023bddc	mov	x0, x20
000000000023bde0	bl	__ZNK6CDAtom14GetMonomerTagsEv
000000000023bde4	ldr	x26, [sp, #0xa8]
000000000023bde8	add	x8, x19, #0x8
000000000023bdec	str	x8, [sp, #0x30]
000000000023bdf0	cmp	x26, x8
000000000023bdf4	b.eq	0x23c1b4
000000000023bdf8	mov	x19, #0x6c6f
000000000023bdfc	movk	x19, #0x6d79, lsl #16
000000000023be00	movk	x19, #0x7265, lsl #32
000000000023be04	movk	x19, #0x7954, lsl #48
000000000023be08	mov	x22, #0x7265
000000000023be0c	movk	x22, #0x7953, lsl #16
000000000023be10	movk	x22, #0x626d, lsl #32
000000000023be14	movk	x22, #0x6c6f, lsl #48
000000000023be18	mov	x24, #0x6d6f
000000000023be1c	movk	x24, #0x7265, lsl #16
000000000023be20	movk	x24, #0x614e, lsl #32
000000000023be24	movk	x24, #0x656d, lsl #48
000000000023be28	mov	x27, #0x6f6d
000000000023be2c	movk	x27, #0x6f6e, lsl #16
000000000023be30	movk	x27, #0x656d, lsl #32
000000000023be34	movk	x27, #0x5372, lsl #48
000000000023be38	mov	x28, #0x6f6d
000000000023be3c	movk	x28, #0x6f6e, lsl #16
000000000023be40	movk	x28, #0x656d, lsl #32
000000000023be44	movk	x28, #0x5072, lsl #48
000000000023be48	mov	x23, #0x6f6d
000000000023be4c	movk	x23, #0x6f6e, lsl #16
000000000023be50	movk	x23, #0x656d, lsl #32
000000000023be54	movk	x23, #0x4e72, lsl #48
000000000023be58	mov	w20, #0x6570
000000000023be5c	adrp	x25, 856 ; 0x593000
000000000023be60	add	x25, x25, #0x17c
000000000023be64	ldr	x0, [x26, #0x20]
000000000023be68	add	x8, x0, #0x248
000000000023be6c	ldrsb	w9, [x0, #0x25f]
000000000023be70	tbnz	w9, #0x1f, 0x23bee8
000000000023be74	and	w9, w9, #0xff
000000000023be78	sub	w10, w9, #0xb
000000000023be7c	cmp	w10, #0x9
000000000023be80	b.hi	0x23c178
000000000023be84	adr	x11, #16
000000000023be88	ldrb	w12, [x25, x10]
000000000023be8c	add	x11, x11, x12, lsl #2
000000000023be90	br	x11
000000000023be94	ldr	x9, [x8]
000000000023be98	eor	x9, x9, x23
000000000023be9c	ldur	x10, [x8, #0x3]
000000000023bea0	eor	x10, x10, x24
000000000023bea4	orr	x9, x9, x10
000000000023bea8	cbz	x9, 0x23c10c
000000000023beac	ldr	x9, [x8]
000000000023beb0	mov	x10, #0x6f6d
000000000023beb4	movk	x10, #0x6f6e, lsl #16
000000000023beb8	movk	x10, #0x656d, lsl #32
000000000023bebc	movk	x10, #0x5472, lsl #48
000000000023bec0	eor	x9, x9, x10
000000000023bec4	ldur	x8, [x8, #0x3]
000000000023bec8	mov	x10, #0x6d6f
000000000023becc	movk	x10, #0x7265, lsl #16
000000000023bed0	movk	x10, #0x7954, lsl #32
000000000023bed4	movk	x10, #0x6570, lsl #48
000000000023bed8	eor	x8, x8, x10
000000000023bedc	orr	x8, x9, x8
000000000023bee0	cbnz	x8, 0x23c178
000000000023bee4	b	0x23c160
000000000023bee8	ldr	x9, [x0, #0x250]
000000000023beec	cmp	x9, #0xb
000000000023bef0	b.ne	0x23bf4c
000000000023bef4	ldr	x9, [x8]
000000000023bef8	ldr	x10, [x9]
000000000023befc	eor	x10, x10, x23
000000000023bf00	ldur	x11, [x9, #0x3]
000000000023bf04	eor	x11, x11, x24
000000000023bf08	orr	x10, x10, x11
000000000023bf0c	cbz	x10, 0x23c10c
000000000023bf10	ldr	x10, [x9]
000000000023bf14	mov	x11, #0x6f6d
000000000023bf18	movk	x11, #0x6f6e, lsl #16
000000000023bf1c	movk	x11, #0x656d, lsl #32
000000000023bf20	movk	x11, #0x5472, lsl #48
000000000023bf24	eor	x10, x10, x11
000000000023bf28	ldur	x9, [x9, #0x3]
000000000023bf2c	mov	x11, #0x6d6f
000000000023bf30	movk	x11, #0x7265, lsl #16
000000000023bf34	movk	x11, #0x7954, lsl #32
000000000023bf38	movk	x11, #0x6570, lsl #48
000000000023bf3c	eor	x9, x9, x11
000000000023bf40	orr	x9, x10, x9
000000000023bf44	cbz	x9, 0x23c160
000000000023bf48	ldr	x9, [x0, #0x250]
000000000023bf4c	cmp	x9, #0x12
000000000023bf50	b.ne	0x23bf7c
000000000023bf54	ldr	x9, [x8]
000000000023bf58	ldp	x10, x11, [x9]
000000000023bf5c	eor	x10, x10, x28
000000000023bf60	eor	x11, x11, x19
000000000023bf64	ldrh	w9, [x9, #0x10]
000000000023bf68	eor	x9, x9, x20
000000000023bf6c	orr	x10, x10, x11
000000000023bf70	orr	x9, x10, x9
000000000023bf74	cbz	x9, 0x23c128
000000000023bf78	ldr	x9, [x0, #0x250]
000000000023bf7c	cmp	x9, #0x14
000000000023bf80	b.ne	0x23bfc4
000000000023bf84	ldr	x9, [x8]
000000000023bf88	ldp	x10, x11, [x9]
000000000023bf8c	eor	x10, x10, x23
000000000023bf90	mov	x12, #0x7461
000000000023bf94	movk	x12, #0x7275, lsl #16
000000000023bf98	movk	x12, #0x6c61, lsl #32
000000000023bf9c	movk	x12, #0x6e41, lsl #48
000000000023bfa0	eor	x11, x11, x12
000000000023bfa4	ldr	w9, [x9, #0x10]
000000000023bfa8	mov	w12, #0x6c61
000000000023bfac	movk	w12, #0x676f, lsl #16
000000000023bfb0	eor	x9, x9, x12
000000000023bfb4	orr	x10, x10, x11
000000000023bfb8	orr	x9, x10, x9
000000000023bfbc	cbz	x9, 0x23c144
000000000023bfc0	ldr	x9, [x0, #0x250]
000000000023bfc4	cmp	x9, #0xd
000000000023bfc8	b.ne	0x23bfec
000000000023bfcc	ldr	x9, [x8]
000000000023bfd0	ldr	x10, [x9]
000000000023bfd4	eor	x10, x10, x27
000000000023bfd8	ldur	x9, [x9, #0x5]
000000000023bfdc	eor	x9, x9, x22
000000000023bfe0	orr	x9, x10, x9
000000000023bfe4	cbz	x9, 0x23c090
000000000023bfe8	ldr	x9, [x0, #0x250]
000000000023bfec	cmp	x9, #0x12
000000000023bff0	b.ne	0x23c178
000000000023bff4	ldr	x8, [x8]
000000000023bff8	b	0x23c0ac
000000000023bffc	ldp	x10, x11, [x8]
000000000023c000	eor	x10, x10, x28
000000000023c004	eor	x11, x11, x19
000000000023c008	ldrh	w12, [x8, #0x10]
000000000023c00c	eor	x12, x12, x20
000000000023c010	orr	x10, x10, x11
000000000023c014	orr	x10, x10, x12
000000000023c018	cbz	x10, 0x23c128
000000000023c01c	cmp	w9, #0xd
000000000023c020	b.eq	0x23c078
000000000023c024	cmp	w9, #0x12
000000000023c028	b.eq	0x23c0ac
000000000023c02c	b	0x23c178
000000000023c030	ldp	x10, x11, [x8]
000000000023c034	eor	x10, x10, x23
000000000023c038	mov	x12, #0x7461
000000000023c03c	movk	x12, #0x7275, lsl #16
000000000023c040	movk	x12, #0x6c61, lsl #32
000000000023c044	movk	x12, #0x6e41, lsl #48
000000000023c048	eor	x11, x11, x12
000000000023c04c	ldr	w12, [x8, #0x10]
000000000023c050	mov	w13, #0x6c61
000000000023c054	movk	w13, #0x676f, lsl #16
000000000023c058	eor	x12, x12, x13
000000000023c05c	orr	x10, x10, x11
000000000023c060	orr	x10, x10, x12
000000000023c064	cbz	x10, 0x23c144
000000000023c068	cmp	w9, #0x12
000000000023c06c	b.eq	0x23c0ac
000000000023c070	cmp	w9, #0xd
000000000023c074	b.ne	0x23c178
000000000023c078	ldr	x9, [x8]
000000000023c07c	eor	x9, x9, x27
000000000023c080	ldur	x8, [x8, #0x5]
000000000023c084	eor	x8, x8, x22
000000000023c088	orr	x8, x9, x8
000000000023c08c	cbnz	x8, 0x23c178
000000000023c090	ldr	x8, [sp, #0x38]
000000000023c094	ldr	x21, [x8]
000000000023c098	bl	__ZNK11CDObjectTag14GetStringValueEv
000000000023c09c	mov	x1, x0
000000000023c0a0	mov	x0, x21
000000000023c0a4	bl	0x573e74 ; symbol stub for: __ZN18cceMonomerTemplate9SetSymbolERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000023c0a8	b	0x23c178
000000000023c0ac	ldp	x9, x10, [x8]
000000000023c0b0	mov	x11, #0x6f6d
000000000023c0b4	movk	x11, #0x6f6e, lsl #16
000000000023c0b8	movk	x11, #0x656d, lsl #32
000000000023c0bc	movk	x11, #0x4372, lsl #48
000000000023c0c0	eor	x9, x9, x11
000000000023c0c4	mov	x11, #0x6572
000000000023c0c8	movk	x11, #0x7461, lsl #16
000000000023c0cc	movk	x11, #0x6465, lsl #32
000000000023c0d0	movk	x11, #0x6144, lsl #48
000000000023c0d4	eor	x10, x10, x11
000000000023c0d8	ldrh	w8, [x8, #0x10]
000000000023c0dc	mov	w11, #0x6574
000000000023c0e0	eor	x8, x8, x11
000000000023c0e4	orr	x9, x9, x10
000000000023c0e8	orr	x8, x9, x8
000000000023c0ec	cbnz	x8, 0x23c178
000000000023c0f0	ldr	x8, [sp, #0x38]
000000000023c0f4	ldr	x21, [x8]
000000000023c0f8	bl	__ZNK11CDObjectTag14GetStringValueEv
000000000023c0fc	mov	x1, x0
000000000023c100	mov	x0, x21
000000000023c104	bl	0x573de4 ; symbol stub for: __ZN18cceMonomerTemplate14SetCreatedDateERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000023c108	b	0x23c178
000000000023c10c	ldr	x8, [sp, #0x38]
000000000023c110	ldr	x21, [x8]
000000000023c114	bl	__ZNK11CDObjectTag14GetStringValueEv
000000000023c118	mov	x1, x0
000000000023c11c	mov	x0, x21
000000000023c120	bl	0x573dc0 ; symbol stub for: __ZN18cceMonomerTemplate11SetFullNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000023c124	b	0x23c178
000000000023c128	ldr	x8, [sp, #0x38]
000000000023c12c	ldr	x21, [x8]
000000000023c130	bl	__ZNK11CDObjectTag13GetInt32ValueEv
000000000023c134	mov	x1, x0
000000000023c138	mov	x0, x21
000000000023c13c	bl	0x573dfc ; symbol stub for: __ZN18cceMonomerTemplate14SetPolymerTypeE14ccePolymerType
; ... (truncated 1620 instructions)
```

### `CDAtom::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK6CDAtom8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1268 行

```asm
00000000002438ac	stp	x28, x27, [sp, #-0x60]!
00000000002438b0	stp	x26, x25, [sp, #0x10]
00000000002438b4	stp	x24, x23, [sp, #0x20]
00000000002438b8	stp	x22, x21, [sp, #0x30]
00000000002438bc	stp	x20, x19, [sp, #0x40]
00000000002438c0	stp	x29, x30, [sp, #0x50]
00000000002438c4	add	x29, sp, #0x50
00000000002438c8	sub	sp, sp, #0x2e0
00000000002438cc	str	x2, [sp, #0x10]
00000000002438d0	mov	x20, x1
00000000002438d4	mov	x21, x0
00000000002438d8	adrp	x8, 1079 ; 0x67a000
00000000002438dc	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002438e0	ldr	x8, [x8]
00000000002438e4	stur	x8, [x29, #-0x60]
00000000002438e8	ldr	x8, [x0]
00000000002438ec	ldr	x8, [x8, #0xb8]
00000000002438f0	blr	x8
00000000002438f4	add	x8, sp, #0x38
00000000002438f8	stp	xzr, xzr, [sp, #0x40]
00000000002438fc	add	x22, x8, #0x8
0000000000243900	str	x22, [sp, #0x38]
0000000000243904	mov	w0, #0x268
0000000000243908	bl	0x5759bc ; symbol stub for: __Znwm
000000000024390c	mov	x19, x0
0000000000243910	ldr	w1, [x21, #0x2c]
0000000000243914	bl	0x5747a4 ; symbol stub for: __ZN7CDXNodeC1Ei
0000000000243918	ldr	w8, [x21, #0x28]
000000000024391c	tbnz	w8, #0x1f, 0x243930
0000000000243920	ldr	w9, [x19, #0xf0]
0000000000243924	orr	w9, w9, #0x8
0000000000243928	str	w9, [x19, #0xf0]
000000000024392c	strh	w8, [x19, #0x58]
0000000000243930	ldr	w0, [x21, #0x13c]
0000000000243934	cmp	w0, #0x1
0000000000243938	b.lt	0x243944
000000000024393c	strb	w0, [x19, #0x16c]
0000000000243940	b	0x243974
0000000000243944	ldr	w8, [x21, #0xf0]
0000000000243948	cmp	w8, #0x10
000000000024394c	b.ne	0x243974
0000000000243950	ldr	w8, [x21, #0x138]
0000000000243954	cmp	w8, #0x4
0000000000243958	b.hi	0x243974
000000000024395c	cmp	w8, #0x3
0000000000243960	b.eq	0x243974
0000000000243964	mov	x0, x21
0000000000243968	bl	__ZNK6CDAtom17GetAttachmentRankEv
000000000024396c	cmp	w0, #0x1
0000000000243970	b.ge	0x24393c
0000000000243974	mov	x8, #0x40f0000000000000
0000000000243978	fmov	d1, x8
000000000024397c	ldp	d0, d2, [x21, #0x1e0]
0000000000243980	fmul	d3, d0, d1
0000000000243984	fmov	d0, #20.00000000
0000000000243988	fdiv	d3, d3, d0
000000000024398c	fcvtzs	w8, d3
0000000000243990	fmul	d1, d2, d1
0000000000243994	fdiv	d1, d1, d0
0000000000243998	fcvtzs	w9, d1
000000000024399c	bfi	x8, x9, #32, #32
00000000002439a0	ldr	w9, [x19, #0xf0]
00000000002439a4	orr	w10, w9, #0x1
00000000002439a8	str	w10, [x19, #0xf0]
00000000002439ac	stur	x8, [x19, #0x34]
00000000002439b0	ldr	d1, [x21, #0x1f0]
00000000002439b4	fcmp	d1, #0.0
00000000002439b8	b.eq	0x2439e0
00000000002439bc	mov	x10, #0x40f0000000000000
00000000002439c0	fmov	d2, x10
00000000002439c4	fmul	d1, d1, d2
00000000002439c8	fdiv	d0, d1, d0
00000000002439cc	fcvtzs	w10, d0
00000000002439d0	orr	w9, w9, #0x3
00000000002439d4	str	w9, [x19, #0xf0]
00000000002439d8	stur	x8, [x19, #0x3c]
00000000002439dc	str	w10, [x19, #0x44]
00000000002439e0	ldr	x2, [x21, #0xf8]
00000000002439e4	str	x20, [sp, #0x18]
00000000002439e8	cbz	x2, 0x243ab0
00000000002439ec	ldrsb	w8, [x2, #0x107]
00000000002439f0	tbnz	w8, #0x1f, 0x243aa8
00000000002439f4	and	x8, x8, #0xff
00000000002439f8	cbz	x8, 0x243ab0
00000000002439fc	mov	x0, x20
0000000000243a00	ldr	x1, [sp, #0x10]
0000000000243a04	mov	x3, #0x0
0000000000243a08	bl	__Z13WriteCDXTitleRK11CdSelectionRiPK6CDTextP7CDXText
0000000000243a0c	mov	x1, x0
0000000000243a10	mov	x0, x19
0000000000243a14	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
0000000000243a18	ldr	x20, [x21, #0xf8]
0000000000243a1c	ldr	x23, [x20, #0x1b0]
0000000000243a20	cbnz	x23, 0x243a64
0000000000243a24	mov	w0, #0x1e0
0000000000243a28	bl	0x5759bc ; symbol stub for: __Znwm
0000000000243a2c	mov	x23, x0
0000000000243a30	mov	x1, x20
0000000000243a34	mov	x2, x21
0000000000243a38	ldr	x3, [sp, #0x18]
0000000000243a3c	mov	w4, #0x1
0000000000243a40	bl	__ZN18LabelParserDerivedC1EPK6CDTextPK6CDAtomRK11CdSelectionb
0000000000243a44	add	x0, sp, #0x70
0000000000243a48	mov	x1, x21
0000000000243a4c	bl	__ZN12UndoDisablerC1EPK8CDObject
0000000000243a50	ldr	x0, [x21, #0xf8]
0000000000243a54	mov	x1, x23
0000000000243a58	bl	__ZN6CDText9SetParserEP11LabelParser
0000000000243a5c	add	x0, sp, #0x70
0000000000243a60	bl	__ZN12UndoDisablerD1Ev
0000000000243a64	ldr	x8, [x23]
0000000000243a68	ldr	x8, [x8, #0x20]
0000000000243a6c	mov	x0, x23
0000000000243a70	blr	x8
0000000000243a74	mov	x25, x0
0000000000243a78	mov	x0, x23
0000000000243a7c	bl	__ZN11LabelParser16GetDerivedParserEv
0000000000243a80	mov	x24, x0
0000000000243a84	cbz	x0, 0x243d24
0000000000243a88	ldrsb	w8, [x24, #0xa7]
0000000000243a8c	tbnz	w8, #0x1f, 0x243c40
0000000000243a90	add	x8, x24, #0x90
0000000000243a94	ldr	q0, [x8]
0000000000243a98	str	q0, [sp, #0x70]
0000000000243a9c	ldr	x8, [x8, #0x10]
0000000000243aa0	str	x8, [sp, #0x80]
0000000000243aa4	b	0x243c4c
0000000000243aa8	ldr	x8, [x2, #0xf8]
0000000000243aac	cbnz	x8, 0x2439fc
0000000000243ab0	mov	w8, #0x0
0000000000243ab4	mov	x23, #0x0
0000000000243ab8	ldr	w9, [x21, #0xf0]
0000000000243abc	mov	w26, #0x1
0000000000243ac0	sub	w9, w9, #0xa
0000000000243ac4	cmp	w9, #0x7
0000000000243ac8	b.hi	0x243cd0
0000000000243acc	adrp	x10, 848 ; 0x593000
0000000000243ad0	add	x10, x10, #0x1a8
0000000000243ad4	adr	x11, #24
0000000000243ad8	ldrb	w12, [x10, x9]
0000000000243adc	add	x11, x11, x12, lsl #2
0000000000243ae0	mov	x24, x23
0000000000243ae4	mov	w25, #0x1
0000000000243ae8	br	x11
0000000000243aec	mov	x23, #0x0
0000000000243af0	mov	x24, #0x0
0000000000243af4	mov	w8, #0x0
0000000000243af8	mov	w9, #0x42e
0000000000243afc	b	0x243b2c
0000000000243b00	mov	x23, #0x0
0000000000243b04	mov	x24, #0x0
0000000000243b08	mov	w8, #0x0
0000000000243b0c	ldr	w9, [x21, #0x138]
0000000000243b10	str	w9, [x19, #0x168]
0000000000243b14	mov	w25, #0xc
0000000000243b18	b	0x243c38
0000000000243b1c	mov	x23, #0x0
0000000000243b20	mov	x24, #0x0
0000000000243b24	mov	w8, #0x0
0000000000243b28	mov	w9, #0x42f
0000000000243b2c	strh	w9, [x19, #0x180]
0000000000243b30	mov	w26, #0x1
0000000000243b34	mov	w25, #0x1
0000000000243b38	b	0x243d78
0000000000243b3c	ldr	x0, [x21, #0x160]
0000000000243b40	add	x20, sp, #0x70
0000000000243b44	add	x8, sp, #0x70
0000000000243b48	bl	__ZNK16CMultiCenterNode16GetAttachedAtomsEv
0000000000243b4c	ldr	x1, [sp, #0x70]
0000000000243b50	add	x2, x20, #0x8
0000000000243b54	add	x0, sp, #0x38
0000000000243b58	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
0000000000243b5c	ldr	x24, [sp, #0x18]
0000000000243b60	ldr	x1, [sp, #0x78]
0000000000243b64	add	x0, sp, #0x70
0000000000243b68	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000243b6c	ldr	x20, [sp, #0x38]
0000000000243b70	cmp	x20, x22
0000000000243b74	b.eq	0x243c0c
0000000000243b78	ldr	x1, [x20, #0x20]
0000000000243b7c	ldr	x8, [x24]
0000000000243b80	ldr	x8, [x8, #0x68]
0000000000243b84	mov	x0, x24
0000000000243b88	blr	x8
0000000000243b8c	ldr	x8, [x20, #0x8]
0000000000243b90	tbz	w0, #0x0, 0x243bc0
0000000000243b94	cbz	x8, 0x243ba8
0000000000243b98	mov	x23, x8
0000000000243b9c	ldr	x8, [x8]
0000000000243ba0	cbnz	x8, 0x243b98
0000000000243ba4	b	0x243c00
0000000000243ba8	ldr	x23, [x20, #0x10]
0000000000243bac	ldr	x8, [x23]
0000000000243bb0	cmp	x8, x20
0000000000243bb4	mov	x20, x23
0000000000243bb8	b.ne	0x243ba8
0000000000243bbc	b	0x243c00
0000000000243bc0	mov	x9, x20
0000000000243bc4	cbz	x8, 0x243bd8
0000000000243bc8	mov	x23, x8
0000000000243bcc	ldr	x8, [x8]
0000000000243bd0	cbnz	x8, 0x243bc8
0000000000243bd4	b	0x243bec
0000000000243bd8	ldr	x23, [x9, #0x10]
0000000000243bdc	ldr	x8, [x23]
0000000000243be0	cmp	x8, x9
0000000000243be4	mov	x9, x23
0000000000243be8	b.ne	0x243bd8
0000000000243bec	add	x0, sp, #0x38
0000000000243bf0	mov	x1, x20
0000000000243bf4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE21__remove_node_pointerEPNS_11__tree_nodeIS2_PvEE
0000000000243bf8	mov	x0, x20
0000000000243bfc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000243c00	mov	x20, x23
0000000000243c04	cmp	x23, x22
0000000000243c08	b.ne	0x243b78
0000000000243c0c	ldr	x8, [sp, #0x48]
0000000000243c10	cmp	x8, #0x1
0000000000243c14	b.ls	0x243cd8
0000000000243c18	mov	x23, #0x0
0000000000243c1c	mov	x24, #0x0
0000000000243c20	mov	w8, #0x0
0000000000243c24	ldr	x9, [x21, #0x160]
0000000000243c28	ldr	w9, [x9, #0x28]
0000000000243c2c	cmp	w9, #0x0
0000000000243c30	mov	w9, #0xa
0000000000243c34	cinc	w25, w9, ne
0000000000243c38	mov	w26, #0x1
0000000000243c3c	b	0x243d78
0000000000243c40	ldp	x1, x2, [x24, #0x90]
0000000000243c44	add	x0, sp, #0x70
0000000000243c48	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000243c4c	ldr	x8, [x21, #0xf8]
0000000000243c50	ldrb	w20, [sp, #0x87]
0000000000243c54	sxtb	w9, w20
0000000000243c58	ldr	x10, [sp, #0x78]
0000000000243c5c	cmp	w9, #0x0
0000000000243c60	csel	x2, x10, x20, lt
0000000000243c64	ldrb	w10, [x8, #0x107]
0000000000243c68	sxtb	w9, w10
0000000000243c6c	ldr	x11, [x8, #0xf8]
0000000000243c70	cmp	w9, #0x0
0000000000243c74	csel	x10, x11, x10, lt
0000000000243c78	cmp	x2, x10
0000000000243c7c	b.ne	0x243cc8
0000000000243c80	ldr	x10, [x8, #0xf0]!
0000000000243c84	cmp	w9, #0x0
0000000000243c88	csel	x1, x10, x8, lt
0000000000243c8c	tbnz	w20, #0x7, 0x243ce8
0000000000243c90	cbz	x2, 0x243cfc
; ... (truncated 1018 instructions)
```

### `CDAtom::CalcTags() const`

- **符号原名**：`__ZNK6CDAtom8CalcTagsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1052 行

```asm
00000000002315d4	stp	d9, d8, [sp, #-0x70]!
00000000002315d8	stp	x28, x27, [sp, #0x10]
00000000002315dc	stp	x26, x25, [sp, #0x20]
00000000002315e0	stp	x24, x23, [sp, #0x30]
00000000002315e4	stp	x22, x21, [sp, #0x40]
00000000002315e8	stp	x20, x19, [sp, #0x50]
00000000002315ec	stp	x29, x30, [sp, #0x60]
00000000002315f0	add	x29, sp, #0x60
00000000002315f4	sub	sp, sp, #0x320
00000000002315f8	mov	x19, x0
00000000002315fc	adrp	x8, 1097 ; 0x67a000
0000000000231600	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000231604	ldr	x8, [x8]
0000000000231608	stur	x8, [x29, #-0x78]
000000000023160c	ldr	x8, [x0, #0x70]
0000000000231610	ldr	x1, [x8, #0x8]
0000000000231614	sub	x0, x29, #0xa0
0000000000231618	bl	__ZN12UndoDisablerC1EP12DocumentBase
000000000023161c	stp	xzr, xzr, [x29, #-0xb8]
0000000000231620	stur	xzr, [x29, #-0xa8]
0000000000231624	stp	xzr, xzr, [x29, #-0xd0]
0000000000231628	stur	xzr, [x29, #-0xc0]
000000000023162c	stp	xzr, xzr, [x29, #-0xe8]
0000000000231630	stur	xzr, [x29, #-0xd8]
0000000000231634	stp	xzr, xzr, [x29, #-0x100]
0000000000231638	stur	xzr, [x29, #-0xf0]
000000000023163c	str	xzr, [sp, #0x270]
0000000000231640	str	xzr, [sp, #0x268]
0000000000231644	str	xzr, [sp, #0x278]
0000000000231648	adrp	x1, 1013 ; 0x626000
000000000023164c	add	x1, x1, #0x129 ; literal pool for: "query"
0000000000231650	add	x0, sp, #0x20
0000000000231654	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000231658	add	x1, sp, #0x20
000000000023165c	mov	x0, x19
0000000000231660	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000231664	mov	x21, x0
0000000000231668	ldrsb	w8, [sp, #0x37]
000000000023166c	tbz	w8, #0x1f, 0x231678
0000000000231670	ldr	x0, [sp, #0x20]
0000000000231674	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000231678	ldr	x8, [x19]
000000000023167c	ldr	x8, [x8, #0x50]
0000000000231680	mov	x0, x19
0000000000231684	mov	w1, #0x43a
0000000000231688	blr	x8
000000000023168c	bl	__ZNK9CDVariant6AsBoolEv
0000000000231690	cbz	w0, 0x2316a0
0000000000231694	sub	x1, x29, #0xb8
0000000000231698	mov	x0, x19
000000000023169c	bl	__ZNK6CDAtom14UsesPropertiesEPNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002316a0	sub	x1, x29, #0xb8
00000000002316a4	mov	x0, x21
00000000002316a8	bl	__Z16NewTagTextNeededP11CDObjectTagRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000002316ac	cbz	w0, 0x231864
00000000002316b0	cbz	x21, 0x2316dc
00000000002316b4	ldp	x8, x9, [x21, #0x108]
00000000002316b8	cmp	x8, x9
00000000002316bc	b.eq	0x2316dc
00000000002316c0	add	x0, x21, #0xf0
00000000002316c4	mov	w1, #0x2a
00000000002316c8	mov	x2, #0x0
00000000002316cc	bl	0x5752d8 ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
00000000002316d0	cmn	x0, #0x1
00000000002316d4	cset	w23, ne
00000000002316d8	b	0x2316e0
00000000002316dc	mov	w23, #0x0
00000000002316e0	adrp	x1, 1013 ; 0x626000
00000000002316e4	add	x1, x1, #0x129 ; literal pool for: "query"
00000000002316e8	add	x0, sp, #0x20
00000000002316ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002316f0	add	x2, sp, #0x20
00000000002316f4	sub	x3, x29, #0xb8
00000000002316f8	mov	x0, x19
00000000002316fc	mov	x1, x21
0000000000231700	bl	__Z10NewTagTextPK8CDObjectP11CDObjectTagRKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEESC_
0000000000231704	mov	x21, x0
0000000000231708	ldrsb	w8, [sp, #0x37]
000000000023170c	tbnz	w8, #0x1f, 0x231718
0000000000231710	cbnz	x21, 0x231724
0000000000231714	b	0x231864
0000000000231718	ldr	x0, [sp, #0x20]
000000000023171c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000231720	cbz	x21, 0x231864
0000000000231724	add	x22, x21, #0xf0
0000000000231728	mov	x0, x22
000000000023172c	mov	w1, #0x2a
0000000000231730	mov	x2, #0x0
0000000000231734	bl	0x5752d8 ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
0000000000231738	tbnz	w23, #0x0, 0x2317d0
000000000023173c	mov	x20, x0
0000000000231740	cmn	x0, #0x1
0000000000231744	b.eq	0x2317d0
0000000000231748	ldr	x8, [x21, #0x108]
000000000023174c	ldrb	w9, [x8, #0x10]
0000000000231750	ldr	q0, [x8]
0000000000231754	str	q0, [sp, #0x20]
0000000000231758	strb	w9, [sp, #0x30]
000000000023175c	add	x9, sp, #0x20
0000000000231760	add	x0, x9, #0x14
0000000000231764	add	x1, x8, #0x14
0000000000231768	bl	__ZN7CDColorC1ERKS_
000000000023176c	ldr	d0, [sp, #0x28]
0000000000231770	fmov	d1, #6.00000000
0000000000231774	fadd	d0, d0, d1
0000000000231778	str	d0, [sp, #0x28]
000000000023177c	strh	w20, [sp, #0x20]
0000000000231780	ldr	x8, [x19]
0000000000231784	ldr	x8, [x8, #0x50]
0000000000231788	mov	x0, x19
000000000023178c	mov	w1, #0x81a
0000000000231790	blr	x8
0000000000231794	bl	__ZNK9CDVariant5AsIntEv
0000000000231798	mov	x22, x0
000000000023179c	mov	w8, #0x17
00000000002317a0	strh	w8, [sp, #0x22]
00000000002317a4	cbnz	x20, 0x2317b0
00000000002317a8	ldr	x8, [x21, #0x108]
00000000002317ac	str	x8, [x21, #0x110]
00000000002317b0	add	x1, sp, #0x20
00000000002317b4	mov	x0, x21
00000000002317b8	mov	w2, #0xff
00000000002317bc	bl	__ZN6CDText11InsertStyleERK19CaptionStyleElementh
00000000002317c0	ldrsb	w8, [x21, #0x107]
00000000002317c4	tbnz	w8, #0x1f, 0x231824
00000000002317c8	and	x8, x8, #0xff
00000000002317cc	b	0x231828
00000000002317d0	ldp	x8, x9, [x21, #0x108]
00000000002317d4	cmp	x8, x9
00000000002317d8	b.eq	0x231864
00000000002317dc	ldrh	w8, [x8, #0x2]
00000000002317e0	cmp	w8, #0x17
00000000002317e4	b.ne	0x231864
00000000002317e8	ldrsb	w8, [x21, #0x107]
00000000002317ec	tbz	w8, #0x1f, 0x2317f4
00000000002317f0	ldr	x22, [x22]
00000000002317f4	ldrb	w8, [x22]
00000000002317f8	cmp	w8, #0x2a
00000000002317fc	b.eq	0x231864
0000000000231800	ldr	x8, [x19]
0000000000231804	ldr	x8, [x8, #0x50]
0000000000231808	mov	x0, x19
000000000023180c	mov	w1, #0x81a
0000000000231810	blr	x8
0000000000231814	bl	__ZNK9CDVariant5AsIntEv
0000000000231818	ldr	x8, [x21, #0x108]
000000000023181c	strh	w0, [x8, #0x2]
0000000000231820	b	0x231864
0000000000231824	ldr	x8, [x21, #0xf8]
0000000000231828	sub	x8, x8, #0x1
000000000023182c	cmp	x20, x8
0000000000231830	b.hs	0x231864
0000000000231834	ldr	d0, [sp, #0x28]
0000000000231838	fmov	d1, #-6.00000000
000000000023183c	fadd	d0, d0, d1
0000000000231840	str	d0, [sp, #0x28]
0000000000231844	strh	w22, [sp, #0x22]
0000000000231848	ldrh	w8, [sp, #0x20]
000000000023184c	add	w8, w8, #0x1
0000000000231850	strh	w8, [sp, #0x20]
0000000000231854	add	x1, sp, #0x20
0000000000231858	mov	x0, x21
000000000023185c	mov	w2, #0xff
0000000000231860	bl	__ZN6CDText11InsertStyleERK19CaptionStyleElementh
0000000000231864	adrp	x1, 1013 ; 0x626000
0000000000231868	add	x1, x1, #0x12f ; literal pool for: "stereo"
000000000023186c	add	x0, sp, #0x20
0000000000231870	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000231874	add	x1, sp, #0x20
0000000000231878	mov	x0, x19
000000000023187c	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000231880	mov	x23, x0
0000000000231884	ldrsb	w8, [sp, #0x37]
0000000000231888	tbz	w8, #0x1f, 0x231894
000000000023188c	ldr	x0, [sp, #0x20]
0000000000231890	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000231894	adrp	x1, 1013 ; 0x626000
0000000000231898	add	x1, x1, #0x178 ; literal pool for: "userstereo"
000000000023189c	add	x0, sp, #0x20
00000000002318a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002318a4	add	x1, sp, #0x20
00000000002318a8	mov	x0, x19
00000000002318ac	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002318b0	mov	x22, x0
00000000002318b4	ldrsb	w8, [sp, #0x37]
00000000002318b8	tbz	w8, #0x1f, 0x2318c4
00000000002318bc	ldr	x0, [sp, #0x20]
00000000002318c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002318c4	mov	x0, x19
00000000002318c8	bl	__ZNK6CDAtom18GetUserStereoLabelEv
00000000002318cc	mov	x28, x0
00000000002318d0	cbz	x0, 0x2318e4
00000000002318d4	add	x1, x28, #0xf0
00000000002318d8	sub	x0, x29, #0xe8
00000000002318dc	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002318e0	b	0x231968
00000000002318e4	mov	x0, x19
00000000002318e8	bl	__ZNK6CDAtom13StereoShowingEv
00000000002318ec	cbz	w0, 0x231968
00000000002318f0	sub	x8, x29, #0x90
00000000002318f4	bl	__ZN25StereoDescriptorGenerator11MakeServiceEv
00000000002318f8	ldur	x0, [x29, #-0x90]
00000000002318fc	ldr	x8, [x0]
0000000000231900	ldr	x9, [x8, #0x10]
0000000000231904	add	x8, sp, #0x20
0000000000231908	mov	x1, x19
000000000023190c	blr	x9
0000000000231910	ldursb	w8, [x29, #-0xb9]
0000000000231914	tbz	w8, #0x1f, 0x231920
0000000000231918	ldur	x0, [x29, #-0xd0]
000000000023191c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000231920	ldr	q0, [sp, #0x20]
0000000000231924	stur	q0, [x29, #-0xd0]
0000000000231928	ldr	x8, [sp, #0x30]
000000000023192c	stur	x8, [x29, #-0xc0]
0000000000231930	strb	wzr, [sp, #0x37]
0000000000231934	strb	wzr, [sp, #0x20]
0000000000231938	ldur	x24, [x29, #-0x88]
000000000023193c	cbz	x24, 0x231968
0000000000231940	add	x8, x24, #0x8
0000000000231944	mov	x9, #-0x1
0000000000231948	ldaddal	x9, x8, [x8]
000000000023194c	cbnz	x8, 0x231968
0000000000231950	ldr	x8, [x24]
0000000000231954	ldr	x8, [x8, #0x10]
0000000000231958	mov	x0, x24
000000000023195c	blr	x8
0000000000231960	mov	x0, x24
0000000000231964	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000231968	adrp	x1, 1013 ; 0x626000
000000000023196c	add	x1, x1, #0x12f ; literal pool for: "stereo"
0000000000231970	add	x0, sp, #0x20
0000000000231974	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000231978	add	x2, sp, #0x20
000000000023197c	sub	x3, x29, #0xd0
0000000000231980	mov	x0, x19
0000000000231984	mov	x1, x23
0000000000231988	bl	__ZN12_GLOBAL__N_115ManageStereoTagERK6CDAtomP11CDObjectTagRKNSt3__112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEESD_
000000000023198c	mov	x26, x0
0000000000231990	ldrsb	w8, [sp, #0x37]
0000000000231994	tbz	w8, #0x1f, 0x2319a0
0000000000231998	ldr	x0, [sp, #0x20]
000000000023199c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002319a0	adrp	x1, 1013 ; 0x626000
00000000002319a4	add	x1, x1, #0x178 ; literal pool for: "userstereo"
00000000002319a8	add	x0, sp, #0x20
00000000002319ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002319b0	add	x2, sp, #0x20
00000000002319b4	sub	x3, x29, #0xe8
00000000002319b8	mov	x0, x19
; ... (truncated 802 instructions)
```

### `CDAtom::AdjustHydrogensInLabel(signed char*, int, CdSelection*)`

- **符号原名**：`__ZN6CDAtom22AdjustHydrogensInLabelEPaiP11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：923 行

```asm
0000000000108d40	stp	x28, x27, [sp, #-0x60]!
0000000000108d44	stp	x26, x25, [sp, #0x10]
0000000000108d48	stp	x24, x23, [sp, #0x20]
0000000000108d4c	stp	x22, x21, [sp, #0x30]
0000000000108d50	stp	x20, x19, [sp, #0x40]
0000000000108d54	stp	x29, x30, [sp, #0x50]
0000000000108d58	add	x29, sp, #0x50
0000000000108d5c	sub	sp, sp, #0x430
0000000000108d60	cbz	x0, 0x108e58
0000000000108d64	mov	x22, x3
0000000000108d68	mov	x28, x2
0000000000108d6c	mov	x20, x1
0000000000108d70	mov	x19, x0
0000000000108d74	bl	__ZNK6CDAtom9IsResidueEv
0000000000108d78	tbnz	w0, #0x0, 0x108e58
0000000000108d7c	ldr	w8, [x19, #0x138]
0000000000108d80	cmp	w8, #0x9
0000000000108d84	b.ne	0x108da8
0000000000108d88	ldr	x8, [x19]
0000000000108d8c	ldr	x8, [x8, #0x50]
0000000000108d90	mov	x0, x19
0000000000108d94	mov	w1, #0x828
0000000000108d98	blr	x8
0000000000108d9c	bl	__ZNK9CDVariant5AsIntEv
0000000000108da0	cmp	w0, #0x2
0000000000108da4	b.eq	0x108e58
0000000000108da8	ldr	x27, [x19, #0xf8]
0000000000108dac	stur	xzr, [x29, #-0x60]
0000000000108db0	cbz	x27, 0x108df0
0000000000108db4	sub	x1, x29, #0x60
0000000000108db8	mov	x0, x27
0000000000108dbc	bl	__ZN6CDText10SwapParserEPP11LabelParser
0000000000108dc0	ldr	x8, [x19]
0000000000108dc4	ldr	x8, [x8, #0x348]
0000000000108dc8	mov	x0, x19
0000000000108dcc	blr	x8
0000000000108dd0	sub	x1, x29, #0x60
0000000000108dd4	mov	x0, x27
0000000000108dd8	bl	__ZN6CDText10SwapParserEPP11LabelParser
0000000000108ddc	ldrsb	w8, [x27, #0x107]
0000000000108de0	tbnz	w8, #0x1f, 0x108e04
0000000000108de4	and	x8, x8, #0xff
0000000000108de8	cbnz	x8, 0x108e0c
0000000000108dec	b	0x108e58
0000000000108df0	ldr	x8, [x19]
0000000000108df4	ldr	x8, [x8, #0x348]
0000000000108df8	mov	x0, x19
0000000000108dfc	blr	x8
0000000000108e00	b	0x108e58
0000000000108e04	ldr	x8, [x27, #0xf8]
0000000000108e08	cbz	x8, 0x108e58
0000000000108e0c	adrp	x0, 1296 ; 0x618000
0000000000108e10	add	x0, x0, #0xb11 ; literal pool for: "rectifyHydrogens"
0000000000108e14	bl	__Z11GetPrefBoolPKc
0000000000108e18	cbz	w0, 0x108e58
0000000000108e1c	sub	x8, x29, #0x78
0000000000108e20	add	x8, x8, #0x8
0000000000108e24	stp	xzr, xzr, [x29, #-0x70]
0000000000108e28	str	x8, [sp, #0x10]
0000000000108e2c	stur	x8, [x29, #-0x78]
0000000000108e30	ldr	x0, [x27, #0x1b0]
0000000000108e34	cbz	x0, 0x108e80
0000000000108e38	adrp	x1, 1428 ; 0x69c000
0000000000108e3c	add	x1, x1, #0x570
0000000000108e40	adrp	x2, 1428 ; 0x69c000
0000000000108e44	add	x2, x2, #0x610
0000000000108e48	mov	x3, #0x0
0000000000108e4c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000108e50	mov	x24, x0
0000000000108e54	b	0x108e84
0000000000108e58	mov	w25, #0x0
0000000000108e5c	mov	x0, x25
0000000000108e60	add	sp, sp, #0x430
0000000000108e64	ldp	x29, x30, [sp, #0x50]
0000000000108e68	ldp	x20, x19, [sp, #0x40]
0000000000108e6c	ldp	x22, x21, [sp, #0x30]
0000000000108e70	ldp	x24, x23, [sp, #0x20]
0000000000108e74	ldp	x26, x25, [sp, #0x10]
0000000000108e78	ldp	x28, x27, [sp], #0x60
0000000000108e7c	ret
0000000000108e80	mov	x24, #0x0
0000000000108e84	mov	x0, x19
0000000000108e88	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000108e8c	ldp	x8, x9, [x0]
0000000000108e90	cmp	x8, x9
0000000000108e94	str	x20, [sp, #0x30]
0000000000108e98	b.eq	0x108ea8
0000000000108e9c	mov	w8, #0x1
0000000000108ea0	str	w8, [sp, #0x78]
0000000000108ea4	b	0x108ec4
0000000000108ea8	ldr	x8, [x19]
0000000000108eac	ldr	x8, [x8, #0x50]
0000000000108eb0	mov	x0, x19
0000000000108eb4	mov	w1, #0x444
0000000000108eb8	blr	x8
0000000000108ebc	bl	__ZNK9CDVariant6AsBoolEv
0000000000108ec0	str	w0, [sp, #0x78]
0000000000108ec4	mov	w23, #0x0
0000000000108ec8	add	x10, x27, #0xf0
0000000000108ecc	add	x8, sp, #0x320
0000000000108ed0	add	x11, x8, #0x38
0000000000108ed4	add	x9, x8, #0x50
0000000000108ed8	stp	x9, x11, [sp, #0x20]
0000000000108edc	add	x9, x8, #0x60
0000000000108ee0	str	x9, [sp, #0xa0]
0000000000108ee4	add	x8, x8, #0xb8
0000000000108ee8	str	x8, [sp, #0x18]
0000000000108eec	add	x8, sp, #0x1d0
0000000000108ef0	add	x9, x8, #0x8
0000000000108ef4	stp	x9, x10, [sp, #0x88]
0000000000108ef8	add	x9, sp, #0xc8
0000000000108efc	add	x10, x9, #0x8
0000000000108f00	str	x10, [sp, #0x80]
0000000000108f04	adrp	x10, 1394 ; 0x67a000
0000000000108f08	ldr	x10, [x10, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000108f0c	ldr	x11, [x10]
0000000000108f10	str	x11, [sp, #0xa8]
0000000000108f14	ldr	x10, [x10, #0x18]
0000000000108f18	add	x9, x9, #0x70
0000000000108f1c	stp	x9, x10, [sp, #0x60]
0000000000108f20	add	x8, x8, #0x70
0000000000108f24	str	x8, [sp, #0x58]
0000000000108f28	mov	w8, #0x1
0000000000108f2c	str	x8, [sp, #0x70]
0000000000108f30	adrp	x8, 1394 ; 0x67a000
0000000000108f34	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000108f38	add	x8, x8, #0x10
0000000000108f3c	stp	x27, x8, [sp, #0x48]
0000000000108f40	str	w28, [sp, #0x44]
0000000000108f44	str	x22, [sp, #0x38]
0000000000108f48	cbz	x24, 0x108f6c
0000000000108f4c	ldr	x8, [x24]
0000000000108f50	ldr	x8, [x8, #0x28]
0000000000108f54	mov	x0, x24
0000000000108f58	blr	x8
0000000000108f5c	cmp	w0, #0x1
0000000000108f60	b.ne	0x109a88
0000000000108f64	ldrb	w8, [x19, #0x10c]
0000000000108f68	cbnz	w8, 0x109a88
0000000000108f6c	ldrsb	w8, [x27, #0x107]
0000000000108f70	tbnz	w8, #0x1f, 0x108f8c
0000000000108f74	ldr	x8, [sp, #0x90]
0000000000108f78	ldr	q0, [x8]
0000000000108f7c	stur	q0, [x29, #-0x90]
0000000000108f80	ldr	x8, [x8, #0x10]
0000000000108f84	stur	x8, [x29, #-0x80]
0000000000108f88	b	0x108f98
0000000000108f8c	ldp	x1, x2, [x27, #0xf0]
0000000000108f90	sub	x0, x29, #0x90
0000000000108f94	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000108f98	sub	x0, x29, #0x78
0000000000108f9c	sub	x1, x29, #0x90
0000000000108fa0	sub	x2, x29, #0x90
0000000000108fa4	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE25__emplace_unique_key_argsIS6_JRKS6_EEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000108fa8	ldr	x21, [sp, #0xa8]
0000000000108fac	cbnz	x24, 0x109064
0000000000108fb0	mov	w0, #0x1e0
0000000000108fb4	bl	0x5759bc ; symbol stub for: __Znwm
0000000000108fb8	mov	x24, x0
0000000000108fbc	mov	x3, x22
0000000000108fc0	cbnz	x22, 0x108fcc
0000000000108fc4	ldr	x8, [x19, #0x70]
0000000000108fc8	add	x3, x8, #0x518
0000000000108fcc	ldr	x1, [x19, #0xf8]
0000000000108fd0	mov	x0, x24
0000000000108fd4	mov	x2, x19
0000000000108fd8	mov	w4, #0x1
0000000000108fdc	bl	__ZN18LabelParserDerivedC1EPK6CDTextPK6CDAtomRK11CdSelectionb
0000000000108fe0	ldr	x8, [x27, #0x1b0]
0000000000108fe4	cbz	x8, 0x10901c
0000000000108fe8	mov	x0, x19
0000000000108fec	bl	__ZNK8CDObject14IsUndoDisabledEv
0000000000108ff0	cbz	w0, 0x109040
0000000000108ff4	ldr	x8, [x19, #0x70]
0000000000108ff8	ldr	x1, [x8, #0x8]
0000000000108ffc	add	x0, sp, #0x1d0
0000000000109000	bl	__ZN12UndoResetterC1EP12DocumentBase
0000000000109004	mov	x0, x27
0000000000109008	mov	x1, x24
000000000010900c	bl	__ZN6CDText9SetParserEP11LabelParser
0000000000109010	add	x0, sp, #0x1d0
0000000000109014	bl	__ZN12UndoResetterD1Ev
0000000000109018	b	0x10904c
000000000010901c	add	x0, sp, #0x1d0
0000000000109020	mov	x1, x19
0000000000109024	bl	__ZN12UndoDisablerC1EPK8CDObject
0000000000109028	mov	x0, x27
000000000010902c	mov	x1, x24
0000000000109030	bl	__ZN6CDText9SetParserEP11LabelParser
0000000000109034	add	x0, sp, #0x1d0
0000000000109038	bl	__ZN12UndoDisablerD1Ev
000000000010903c	b	0x10904c
0000000000109040	mov	x0, x27
0000000000109044	mov	x1, x24
0000000000109048	bl	__ZN6CDText9SetParserEP11LabelParser
000000000010904c	ldr	x8, [x24]
0000000000109050	ldr	x8, [x8, #0x28]
0000000000109054	mov	x0, x24
0000000000109058	blr	x8
000000000010905c	cmp	w0, #0x1
0000000000109060	b.ne	0x109148
0000000000109064	str	w25, [sp, #0x9c]
0000000000109068	add	x0, sp, #0x320
000000000010906c	bl	__ZN12AtomTabEntryC2Ev
0000000000109070	add	x1, sp, #0x320
0000000000109074	add	x2, sp, #0x31c
0000000000109078	mov	x0, x24
000000000010907c	bl	__ZNK18LabelParserDerived25GetInvalidValencePositionEP12AtomTabEntryPi
0000000000109080	mov	x25, x0
0000000000109084	cmp	w28, #0x1
0000000000109088	b.lt	0x10909c
000000000010908c	ldrh	w8, [sp, #0x338]
0000000000109090	cmp	w8, #0x1
0000000000109094	b.eq	0x109384
0000000000109098	str	w28, [sp, #0x31c]
000000000010909c	tbnz	w25, #0x1f, 0x109384
00000000001090a0	cbnz	w25, 0x109160
00000000001090a4	ldr	x8, [x24]
00000000001090a8	ldr	x8, [x8, #0x20]
00000000001090ac	mov	x0, x24
00000000001090b0	blr	x8
00000000001090b4	cmp	w0, #0x1
00000000001090b8	b.ne	0x109160
00000000001090bc	ldp	x8, x9, [x24, #0x8]
00000000001090c0	add	x10, x24, #0x100
00000000001090c4	cmp	x8, x9
00000000001090c8	csel	x26, x10, x8, eq
00000000001090cc	add	x0, sp, #0x320
00000000001090d0	mov	x1, x26
00000000001090d4	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001090d8	ldrh	w8, [x26, #0x18]
00000000001090dc	strh	w8, [sp, #0x338]
00000000001090e0	ldr	q0, [x26, #0x20]
00000000001090e4	str	q0, [sp, #0x340]
00000000001090e8	ldr	d0, [x26, #0x30]
00000000001090ec	str	d0, [sp, #0x350]
00000000001090f0	add	x8, sp, #0x320
00000000001090f4	cmp	x8, x26
00000000001090f8	b.eq	0x109154
00000000001090fc	ldp	x1, x2, [x26, #0x38]
0000000000109100	sub	x8, x2, x1
0000000000109104	asr	x3, x8, #2
0000000000109108	ldr	x0, [sp, #0x28]
000000000010910c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
0000000000109110	ldr	x8, [x26, #0x50]
0000000000109114	ldur	x9, [x26, #0x57]
0000000000109118	ldr	x10, [sp, #0x20]
000000000010911c	stur	x9, [x10, #0x7]
0000000000109120	str	x8, [x10]
0000000000109124	add	x1, x26, #0x60
; ... (truncated 673 instructions)
```

### `CDAtom::GetDescription() const`

- **符号原名**：`__ZNK6CDAtom14GetDescriptionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：876 行

```asm
0000000000235214	sub	sp, sp, #0x130
0000000000235218	stp	x28, x27, [sp, #0xd0]
000000000023521c	stp	x26, x25, [sp, #0xe0]
0000000000235220	stp	x24, x23, [sp, #0xf0]
0000000000235224	stp	x22, x21, [sp, #0x100]
0000000000235228	stp	x20, x19, [sp, #0x110]
000000000023522c	stp	x29, x30, [sp, #0x120]
0000000000235230	add	x29, sp, #0x120
0000000000235234	mov	x20, x0
0000000000235238	mov	x19, x8
000000000023523c	bl	__ZNK8CDObject14GetDescriptionEv
0000000000235240	mov	w0, #0x20
0000000000235244	bl	__Z18IsFeatureAvailable7Feature
0000000000235248	add	x22, sp, #0x90
000000000023524c	cbz	w0, 0x2356fc
0000000000235250	ldr	w8, [x20, #0x100]
0000000000235254	cmp	w8, #0x3
0000000000235258	b.eq	0x2352b8
000000000023525c	cmp	w8, #0x2
0000000000235260	b.eq	0x235304
0000000000235264	cmp	w8, #0x1
0000000000235268	b.ne	0x23536c
000000000023526c	ldrsb	w0, [x20, #0x104]
0000000000235270	add	x8, sp, #0x90
0000000000235274	mov	x1, #0x0
0000000000235278	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
000000000023527c	adrp	x2, 1008 ; 0x625000
0000000000235280	add	x2, x2, #0xe4c ; literal pool for: "Free sites: "
0000000000235284	add	x0, sp, #0x90
0000000000235288	mov	x1, #0x0
000000000023528c	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
0000000000235290	ldr	q0, [x0]
0000000000235294	ldr	x8, [x0, #0x10]
0000000000235298	stur	x8, [x29, #-0x60]
000000000023529c	str	q0, [x22, #0x20]
00000000002352a0	stp	xzr, xzr, [x0, #0x8]
00000000002352a4	str	xzr, [x0]
00000000002352a8	sub	x1, x29, #0x70
00000000002352ac	mov	x0, x19
00000000002352b0	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002352b4	b	0x23534c
00000000002352b8	ldrsb	w0, [x20, #0x104]
00000000002352bc	add	x8, sp, #0x90
00000000002352c0	mov	x1, #0x0
00000000002352c4	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
00000000002352c8	adrp	x2, 1008 ; 0x625000
00000000002352cc	add	x2, x2, #0xe6f ; literal pool for: "Substituents: Exactly: "
00000000002352d0	add	x0, sp, #0x90
00000000002352d4	mov	x1, #0x0
00000000002352d8	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000002352dc	ldr	q0, [x0]
00000000002352e0	ldr	x8, [x0, #0x10]
00000000002352e4	stur	x8, [x29, #-0x60]
00000000002352e8	str	q0, [x22, #0x20]
00000000002352ec	stp	xzr, xzr, [x0, #0x8]
00000000002352f0	str	xzr, [x0]
00000000002352f4	sub	x1, x29, #0x70
00000000002352f8	mov	x0, x19
00000000002352fc	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000235300	b	0x23534c
0000000000235304	ldrsb	w0, [x20, #0x104]
0000000000235308	add	x8, sp, #0x90
000000000023530c	mov	x1, #0x0
0000000000235310	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
0000000000235314	adrp	x2, 1008 ; 0x625000
0000000000235318	add	x2, x2, #0xe59 ; literal pool for: "Substituents: Up to: "
000000000023531c	add	x0, sp, #0x90
0000000000235320	mov	x1, #0x0
0000000000235324	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
0000000000235328	ldr	q0, [x0]
000000000023532c	ldr	x8, [x0, #0x10]
0000000000235330	stur	x8, [x29, #-0x60]
0000000000235334	str	q0, [x22, #0x20]
0000000000235338	stp	xzr, xzr, [x0, #0x8]
000000000023533c	str	xzr, [x0]
0000000000235340	sub	x1, x29, #0x70
0000000000235344	mov	x0, x19
0000000000235348	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000023534c	ldursb	w8, [x29, #-0x59]
0000000000235350	tbz	w8, #0x1f, 0x23535c
0000000000235354	ldur	x0, [x29, #-0x70]
0000000000235358	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023535c	ldrsb	w8, [sp, #0xa7]
0000000000235360	tbz	w8, #0x1f, 0x23536c
0000000000235364	ldr	x0, [sp, #0x90]
0000000000235368	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023536c	ldrb	w8, [x20, #0x105]
0000000000235370	cbnz	w8, 0x2353a0
0000000000235374	adrp	x1, 1008 ; 0x625000
0000000000235378	add	x1, x1, #0xe87 ; literal pool for: "Implicit hydrogens not allowed"
000000000023537c	sub	x0, x29, #0x70
0000000000235380	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000235384	sub	x1, x29, #0x70
0000000000235388	mov	x0, x19
000000000023538c	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000235390	ldursb	w8, [x29, #-0x59]
0000000000235394	tbz	w8, #0x1f, 0x2353a0
0000000000235398	ldur	x0, [x29, #-0x70]
000000000023539c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002353a0	ldrb	w8, [x20, #0x107]
00000000002353a4	cmp	w8, #0x2
00000000002353a8	b.eq	0x2353d4
00000000002353ac	cmp	w8, #0x1
00000000002353b0	b.ne	0x235400
00000000002353b4	adrp	x1, 1008 ; 0x625000
00000000002353b8	add	x1, x1, #0xea6 ; literal pool for: "Unsaturation must be absent"
00000000002353bc	sub	x0, x29, #0x70
00000000002353c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002353c4	sub	x1, x29, #0x70
00000000002353c8	mov	x0, x19
00000000002353cc	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002353d0	b	0x2353f0
00000000002353d4	adrp	x1, 1008 ; 0x625000
00000000002353d8	add	x1, x1, #0xec2 ; literal pool for: "Unsaturation must be present"
00000000002353dc	sub	x0, x29, #0x70
00000000002353e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002353e4	sub	x1, x29, #0x70
00000000002353e8	mov	x0, x19
00000000002353ec	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002353f0	ldursb	w8, [x29, #-0x59]
00000000002353f4	tbz	w8, #0x1f, 0x235400
00000000002353f8	ldur	x0, [x29, #-0x70]
00000000002353fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000235400	ldrb	w8, [x20, #0x106]
0000000000235404	cmp	w8, #0x4
0000000000235408	b.hi	0x2354d0
000000000023540c	adrp	x9, 862 ; 0x593000
0000000000235410	add	x9, x9, #0x16a
0000000000235414	adr	x10, #16
0000000000235418	ldrb	w11, [x9, x8]
000000000023541c	add	x10, x10, x11, lsl #2
0000000000235420	br	x10
0000000000235424	adrp	x1, 1008 ; 0x625000
0000000000235428	add	x1, x1, #0xedf ; literal pool for: "Ring bonds: none"
000000000023542c	sub	x0, x29, #0x70
0000000000235430	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000235434	sub	x1, x29, #0x70
0000000000235438	mov	x0, x19
000000000023543c	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000235440	b	0x2354c0
0000000000235444	adrp	x1, 1008 ; 0x625000
0000000000235448	add	x1, x1, #0xef0 ; literal pool for: "Ring bonds: as drawn"
000000000023544c	sub	x0, x29, #0x70
0000000000235450	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000235454	sub	x1, x29, #0x70
0000000000235458	mov	x0, x19
000000000023545c	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000235460	b	0x2354c0
0000000000235464	adrp	x1, 1008 ; 0x625000
0000000000235468	add	x1, x1, #0xf05 ; literal pool for: "Ring bonds: 2 (simple ring)"
000000000023546c	sub	x0, x29, #0x70
0000000000235470	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000235474	sub	x1, x29, #0x70
0000000000235478	mov	x0, x19
000000000023547c	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000235480	b	0x2354c0
0000000000235484	adrp	x1, 1008 ; 0x625000
0000000000235488	add	x1, x1, #0xf21 ; literal pool for: "Ring bonds: 3 (fusion)"
000000000023548c	sub	x0, x29, #0x70
0000000000235490	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000235494	sub	x1, x29, #0x70
0000000000235498	mov	x0, x19
000000000023549c	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002354a0	b	0x2354c0
00000000002354a4	adrp	x1, 1008 ; 0x625000
00000000002354a8	add	x1, x1, #0xf38 ; literal pool for: "Ring bonds: 4 (spiro) or higher"
00000000002354ac	sub	x0, x29, #0x70
00000000002354b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002354b4	sub	x1, x29, #0x70
00000000002354b8	mov	x0, x19
00000000002354bc	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002354c0	ldursb	w8, [x29, #-0x59]
00000000002354c4	tbz	w8, #0x1f, 0x2354d0
00000000002354c8	ldur	x0, [x29, #-0x70]
00000000002354cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002354d0	ldrb	w8, [x20, #0x108]
00000000002354d4	cmp	w8, #0x1
00000000002354d8	b.ne	0x235508
00000000002354dc	adrp	x1, 1008 ; 0x625000
00000000002354e0	add	x1, x1, #0xf58 ; literal pool for: "Reaction change must be as specified"
00000000002354e4	sub	x0, x29, #0x70
00000000002354e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002354ec	sub	x1, x29, #0x70
00000000002354f0	mov	x0, x19
00000000002354f4	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002354f8	ldursb	w8, [x29, #-0x59]
00000000002354fc	tbz	w8, #0x1f, 0x235508
0000000000235500	ldur	x0, [x29, #-0x70]
0000000000235504	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000235508	ldrb	w8, [x20, #0x109]
000000000023550c	cmp	w8, #0x2
0000000000235510	b.eq	0x23553c
0000000000235514	cmp	w8, #0x1
0000000000235518	b.ne	0x235568
000000000023551c	adrp	x1, 1008 ; 0x625000
0000000000235520	add	x1, x1, #0xf7d ; literal pool for: "Stereochemistry must be inverted during the reaction"
0000000000235524	sub	x0, x29, #0x70
0000000000235528	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000023552c	sub	x1, x29, #0x70
0000000000235530	mov	x0, x19
0000000000235534	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000235538	b	0x235558
000000000023553c	adrp	x1, 1008 ; 0x625000
0000000000235540	add	x1, x1, #0xfb2 ; literal pool for: "Stereochemistry must be retained during the reaction"
0000000000235544	sub	x0, x29, #0x70
0000000000235548	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000023554c	sub	x1, x29, #0x70
0000000000235550	mov	x0, x19
0000000000235554	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000235558	ldursb	w8, [x29, #-0x59]
000000000023555c	tbz	w8, #0x1f, 0x235568
0000000000235560	ldur	x0, [x29, #-0x70]
0000000000235564	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000235568	ldrb	w8, [x20, #0x10a]
000000000023556c	cmp	w8, #0x3
0000000000235570	b.eq	0x2355a4
0000000000235574	cmp	w8, #0x2
0000000000235578	b.eq	0x2355c4
000000000023557c	cmp	w8, #0x1
0000000000235580	b.ne	0x2355f0
0000000000235584	adrp	x1, 1008 ; 0x625000
0000000000235588	add	x1, x1, #0xfe7 ; literal pool for: "Translation is broad"
000000000023558c	sub	x0, x29, #0x70
0000000000235590	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000235594	sub	x1, x29, #0x70
0000000000235598	mov	x0, x19
000000000023559c	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002355a0	b	0x2355e0
00000000002355a4	adrp	x1, 1009 ; 0x626000
00000000002355a8	add	x1, x1, #0x12 ; literal pool for: "Translation is allowed to be anything"
00000000002355ac	sub	x0, x29, #0x70
00000000002355b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002355b4	sub	x1, x29, #0x70
00000000002355b8	mov	x0, x19
00000000002355bc	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002355c0	b	0x2355e0
00000000002355c4	adrp	x1, 1008 ; 0x625000
00000000002355c8	add	x1, x1, #0xffc ; literal pool for: "Translation is narrow"
00000000002355cc	sub	x0, x29, #0x70
00000000002355d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002355d4	sub	x1, x29, #0x70
00000000002355d8	mov	x0, x19
00000000002355dc	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002355e0	ldursb	w8, [x29, #-0x59]
00000000002355e4	tbz	w8, #0x1f, 0x2355f0
00000000002355e8	ldur	x0, [x29, #-0x70]
00000000002355ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002355f0	ldrb	w8, [x20, #0x10b]
00000000002355f4	sub	w8, w8, #0x1
00000000002355f8	cmp	w8, #0x4
; ... (truncated 626 instructions)
```

### `CDAtom::CalcBestPosition(cs::PointTemplate3D<double> const&, double, signed char*, cs::PointTemplate3D<double>*, int, std::__1::vector<double, std::__1::allocator<double>>*) const`

- **符号原名**：`__ZNK6CDAtom16CalcBestPositionERKN2cs15PointTemplate3DIdEEdPaPS2_iPNSt3__16vectorIdNS7_9allocatorIdEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：870 行

```asm
00000000001068f0	sub	sp, sp, #0x1b0
00000000001068f4	stp	d13, d12, [sp, #0x120]
00000000001068f8	stp	d11, d10, [sp, #0x130]
00000000001068fc	stp	d9, d8, [sp, #0x140]
0000000000106900	stp	x28, x27, [sp, #0x150]
0000000000106904	stp	x26, x25, [sp, #0x160]
0000000000106908	stp	x24, x23, [sp, #0x170]
000000000010690c	stp	x22, x21, [sp, #0x180]
0000000000106910	stp	x20, x19, [sp, #0x190]
0000000000106914	stp	x29, x30, [sp, #0x1a0]
0000000000106918	add	x29, sp, #0x1a0
000000000010691c	mov	x23, x5
0000000000106920	mov	x24, x4
0000000000106924	mov	x27, x3
0000000000106928	mov	x22, x2
000000000010692c	fmov	d8, d0
0000000000106930	mov	x20, x0
0000000000106934	ldr	x21, [x0, #0xf8]
0000000000106938	stp	xzr, xzr, [sp, #0x90]
000000000010693c	str	xzr, [sp, #0xa0]
0000000000106940	stp	xzr, xzr, [sp, #0x70]
0000000000106944	str	xzr, [sp, #0x80]
0000000000106948	stp	xzr, xzr, [sp, #0x50]
000000000010694c	str	xzr, [sp, #0x60]
0000000000106950	add	x3, sp, #0x50
0000000000106954	bl	__ZNK6CDAtom13GetHitAtomPosERKN2cs15PointTemplate3DIdEEPaPS2_
0000000000106958	mov	x0, x20
000000000010695c	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000106960	ldp	x8, x9, [x0]
0000000000106964	cmp	x8, x9
0000000000106968	b.eq	0x106bd4
000000000010696c	mov	x0, x20
0000000000106970	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000106974	ldp	x9, x8, [x0]
0000000000106978	sub	x8, x8, x9
000000000010697c	cmp	x8, #0x8
0000000000106980	b.ne	0x106994
0000000000106984	cbz	x23, 0x106c24
0000000000106988	ldp	x8, x9, [x23]
000000000010698c	cmp	x8, x9
0000000000106990	b.eq	0x106c24
0000000000106994	mov	x0, x20
0000000000106998	mov	x1, #0x0
000000000010699c	bl	__ZNK6CDAtom21HasMultiAttachedLabelEPb
00000000001069a0	tbnz	w0, #0x0, 0x1069ac
00000000001069a4	ldrsb	w8, [x22]
00000000001069a8	tbnz	w8, #0x1f, 0x106dec
00000000001069ac	mov	x0, x20
00000000001069b0	bl	__ZNK6CDAtom9IsResidueEv
00000000001069b4	tbnz	w0, #0x0, 0x106bfc
00000000001069b8	mov	x0, x20
00000000001069bc	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000001069c0	ldp	x9, x8, [x0]
00000000001069c4	sub	x8, x8, x9
00000000001069c8	cmp	x8, #0x9
00000000001069cc	b.lo	0x106bfc
00000000001069d0	str	x27, [sp, #0x10]
00000000001069d4	ldrsb	w24, [x22]
00000000001069d8	stp	xzr, xzr, [x29, #-0xa0]
00000000001069dc	stur	xzr, [x29, #-0x90]
00000000001069e0	ldr	x19, [x20, #0xf8]
00000000001069e4	mov	x0, x20
00000000001069e8	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000001069ec	cmn	w24, #0x1
00000000001069f0	ldr	x26, [x0]
00000000001069f4	str	x19, [sp, #0x8]
00000000001069f8	ccmp	x19, #0x0, #0x4, ne
00000000001069fc	cset	w27, ne
0000000000106a00	sub	x8, x29, #0xa0
0000000000106a04	add	x8, x8, #0x10
0000000000106a08	str	x8, [sp, #0x18]
0000000000106a0c	mov	w28, #0x104
0000000000106a10	mov	w23, #0x100
0000000000106a14	fmov.2d	v0, #0.50000000
0000000000106a18	str	q0, [sp, #0x20]
0000000000106a1c	fmov	d10, #0.25000000
0000000000106a20	mov	x0, x20
0000000000106a24	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000106a28	ldr	x8, [x0, #0x8]
0000000000106a2c	cmp	x26, x8
0000000000106a30	b.eq	0x106d7c
0000000000106a34	cbz	w27, 0x106ac8
0000000000106a38	ldr	x8, [x26]
0000000000106a3c	ldr	x9, [x8, #0xf0]
0000000000106a40	cmp	x9, x20
0000000000106a44	csel	x9, x23, x28, eq
0000000000106a48	ldrb	w8, [x8, x9]
0000000000106a4c	cmp	w8, #0xff
0000000000106a50	b.ne	0x106ac0
0000000000106a54	ldr	x0, [x20, #0xf8]
0000000000106a58	mov	x1, x24
0000000000106a5c	bl	__ZNK6CDText11GetCharRectEi
0000000000106a60	ldp	q0, q1, [x0]
0000000000106a64	fadd.2d	v0, v0, v1
0000000000106a68	ldr	q1, [sp, #0x20]
0000000000106a6c	fmul.2d	v0, v0, v1
0000000000106a70	ext.16b	v0, v0, v0, #0x8
0000000000106a74	stur	q0, [x29, #-0xc0]
0000000000106a78	stur	xzr, [x29, #-0xb0]
0000000000106a7c	ldr	x8, [x20]
0000000000106a80	ldr	x9, [x8, #0x1f8]
0000000000106a84	add	x8, sp, #0xc8
0000000000106a88	mov	x0, x20
0000000000106a8c	blr	x9
0000000000106a90	ldr	x0, [x20, #0xf8]
0000000000106a94	mov	x1, x24
0000000000106a98	bl	__ZNK6CDText11GetCharRectEi
0000000000106a9c	ldr	d0, [x0, #0x18]
0000000000106aa0	ldr	d1, [x0, #0x8]
0000000000106aa4	fsub	d0, d0, d1
0000000000106aa8	fmul	d0, d0, d10
0000000000106aac	sub	x0, x29, #0xc0
0000000000106ab0	add	x1, sp, #0xc8
0000000000106ab4	bl	__Z4NearN2cs15PointTemplate3DIdEES1_d
0000000000106ab8	cmp	w0, #0x0
0000000000106abc	csel	w8, w24, wzr, ne
0000000000106ac0	cmp	w24, w8, sxtb
0000000000106ac4	b.ne	0x106bcc
0000000000106ac8	ldr	x19, [x26]
0000000000106acc	ldrb	w8, [x19, #0x208]
0000000000106ad0	mov	x25, x19
0000000000106ad4	cbnz	w8, 0x106ae4
0000000000106ad8	add	x0, x19, #0x1f0
0000000000106adc	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
0000000000106ae0	ldr	x25, [x26]
0000000000106ae4	ldrb	w9, [x25, #0x268]
0000000000106ae8	mov	x8, x25
0000000000106aec	cbnz	w9, 0x106afc
0000000000106af0	add	x0, x25, #0x250
0000000000106af4	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
0000000000106af8	ldr	x8, [x26]
0000000000106afc	ldr	d0, [x25, #0x250]
0000000000106b00	ldp	d1, d2, [x19, #0x1f0]
0000000000106b04	fsub	d0, d1, d0
0000000000106b08	ldr	d1, [x25, #0x258]
0000000000106b0c	fsub	d2, d2, d1
0000000000106b10	ldr	x8, [x8, #0xf0]
0000000000106b14	fneg	d1, d0
0000000000106b18	fneg	d3, d2
0000000000106b1c	cmp	x8, x20
0000000000106b20	fcsel	d1, d1, d0, eq
0000000000106b24	fcsel	d0, d3, d2, eq
0000000000106b28	bl	0x575b54 ; symbol stub for: _atan2
0000000000106b2c	fmov	d9, d0
0000000000106b30	ldp	x9, x8, [x29, #-0x98]
0000000000106b34	cmp	x9, x8
0000000000106b38	b.eq	0x106b48
0000000000106b3c	str	d9, [x9], #0x8
0000000000106b40	stur	x9, [x29, #-0x98]
0000000000106b44	b	0x106bcc
0000000000106b48	ldur	x0, [x29, #-0xa0]
0000000000106b4c	sub	x8, x9, x0
0000000000106b50	asr	x25, x8, #3
0000000000106b54	add	x10, x25, #0x1
0000000000106b58	lsr	x11, x10, #61
0000000000106b5c	cbnz	x11, 0x1075f0
0000000000106b60	asr	x11, x8, #2
0000000000106b64	cmp	x11, x10
0000000000106b68	csel	x10, x11, x10, hi
0000000000106b6c	mov	x11, #0x7ffffffffffffff8
0000000000106b70	cmp	x8, x11
0000000000106b74	mov	x8, #0x1fffffffffffffff
0000000000106b78	csel	x1, x10, x8, lo
0000000000106b7c	cbz	x1, 0x106b94
0000000000106b80	ldr	x0, [sp, #0x18]
0000000000106b84	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000106b88	mov	x8, x0
0000000000106b8c	ldp	x0, x9, [x29, #-0xa0]
0000000000106b90	b	0x106b98
0000000000106b94	mov	x8, #0x0
0000000000106b98	add	x10, x8, x25, lsl #3
0000000000106b9c	mov	x11, x10
0000000000106ba0	str	d9, [x11], #0x8
0000000000106ba4	b	0x106bb0
0000000000106ba8	ldr	d0, [x9, #-0x8]!
0000000000106bac	str	d0, [x10, #-0x8]!
0000000000106bb0	cmp	x9, x0
0000000000106bb4	b.ne	0x106ba8
0000000000106bb8	add	x8, x8, x1, lsl #3
0000000000106bbc	stp	x10, x11, [x29, #-0xa0]
0000000000106bc0	stur	x8, [x29, #-0x90]
0000000000106bc4	cbz	x0, 0x106bcc
0000000000106bc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000106bcc	add	x26, x26, #0x8
0000000000106bd0	b	0x106a20
0000000000106bd4	cbz	x23, 0x106be4
0000000000106bd8	ldp	x8, x9, [x23]
0000000000106bdc	cmp	x8, x9
0000000000106be0	b.ne	0x10696c
0000000000106be4	ldp	d0, d1, [sp, #0x50]
0000000000106be8	ldr	d2, [sp, #0x60]
0000000000106bec	fadd	d1, d1, d8
0000000000106bf0	str	d0, [x27]
0000000000106bf4	stp	d1, d2, [x27, #0x8]
0000000000106bf8	b	0x1075c4
0000000000106bfc	mov	w24, #0x1
0000000000106c00	mov	x0, x20
0000000000106c04	mov	x1, #0x0
0000000000106c08	mov	x2, x23
0000000000106c0c	bl	__ZNK6CDAtom16FindLargestAngleEPdPNSt3__16vectorIdNS1_9allocatorIdEEEE
0000000000106c10	bl	0x575aac ; symbol stub for: ___sincos_stret
0000000000106c14	fmov	d9, d0
0000000000106c18	fmov	d10, d1
0000000000106c1c	tbnz	w24, #0x0, 0x1074c4
0000000000106c20	b	0x1074f4
0000000000106c24	mov	x0, x20
0000000000106c28	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000106c2c	ldr	x8, [x0]
0000000000106c30	ldr	x0, [x8]
0000000000106c34	ldp	x8, x9, [x0, #0xf0]
0000000000106c38	cmp	x9, x20
0000000000106c3c	csel	x10, x8, xzr, eq
0000000000106c40	cmp	x8, x20
0000000000106c44	csel	x23, x9, x10, eq
0000000000106c48	ldrb	w1, [x22]
0000000000106c4c	tbnz	w1, #0x7, 0x106e48
0000000000106c50	mov	x0, x21
0000000000106c54	bl	__ZNK6CDText11GetCharRectEi
0000000000106c58	mov	x20, x0
0000000000106c5c	mov	w24, #0x0
0000000000106c60	mov	w26, #0x1
0000000000106c64	mov	w25, #0x1
0000000000106c68	ldrsb	w8, [x21, #0x107]
0000000000106c6c	tbnz	w8, #0x1f, 0x106c78
0000000000106c70	and	x8, x8, #0xff
0000000000106c74	b	0x106c7c
0000000000106c78	ldr	x8, [x21, #0xf8]
0000000000106c7c	cmp	w24, w8
0000000000106c80	b.hs	0x106cd8
0000000000106c84	orr	w8, w25, w26
0000000000106c88	tbz	w8, #0x0, 0x106cd8
0000000000106c8c	ldrsb	w8, [x22]
0000000000106c90	cmp	w24, w8
0000000000106c94	b.eq	0x106cd0
0000000000106c98	mov	x0, x21
0000000000106c9c	mov	x1, x24
0000000000106ca0	bl	__ZNK6CDText11GetCharRectEi
0000000000106ca4	ldr	d0, [x0, #0x8]
0000000000106ca8	ldr	d1, [x20, #0x8]
0000000000106cac	fcmp	d0, d1
0000000000106cb0	b.pl	0x106cbc
0000000000106cb4	mov	w25, #0x0
0000000000106cb8	b	0x106cd0
0000000000106cbc	ldr	d0, [x0, #0x18]
0000000000106cc0	ldr	d1, [x20, #0x18]
0000000000106cc4	fcmp	d0, d1
0000000000106cc8	b.le	0x106cd0
0000000000106ccc	mov	w26, #0x0
0000000000106cd0	add	w24, w24, #0x1
0000000000106cd4	b	0x106c68
; ... (truncated 620 instructions)
```

### `CDAtom::SetDrawSetting(CDXDatumID, CDVariant const&)`

- **符号原名**：`__ZN6CDAtom14SetDrawSettingE10CDXDatumIDRK9CDVariant`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：550 行

```asm
000000000023f3e4	sub	sp, sp, #0x130
000000000023f3e8	stp	x28, x27, [sp, #0xf0]
000000000023f3ec	stp	x22, x21, [sp, #0x100]
000000000023f3f0	stp	x20, x19, [sp, #0x110]
000000000023f3f4	stp	x29, x30, [sp, #0x120]
000000000023f3f8	add	x29, sp, #0x120
000000000023f3fc	mov	x20, x2
000000000023f400	mov	x21, x1
000000000023f404	mov	x19, x0
000000000023f408	ldr	x8, [x0]
000000000023f40c	ldr	x8, [x8, #0x60]
000000000023f410	blr	x8
000000000023f414	cbz	w0, 0x23fbc0
000000000023f418	cmp	w21, #0x43b
000000000023f41c	b.le	0x23f43c
000000000023f420	cmp	w21, #0x43c
000000000023f424	b.eq	0x23f4b4
000000000023f428	cmp	w21, #0x445
000000000023f42c	b.eq	0x23f51c
000000000023f430	cmp	w21, #0x832
000000000023f434	b.eq	0x23f694
000000000023f438	b	0x23f818
000000000023f43c	cmp	w21, #0x43a
000000000023f440	b.eq	0x23f584
000000000023f444	cmp	w21, #0x43b
000000000023f448	b.ne	0x23f818
000000000023f44c	adrp	x1, 999 ; 0x626000
000000000023f450	add	x1, x1, #0x12f ; literal pool for: "stereo"
000000000023f454	mov	x0, sp
000000000023f458	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000023f45c	mov	x1, sp
000000000023f460	mov	x0, x19
000000000023f464	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000023f468	cbz	x0, 0x23f5ec
000000000023f46c	adrp	x1, 999 ; 0x626000
000000000023f470	add	x1, x1, #0x12f ; literal pool for: "stereo"
000000000023f474	sub	x0, x29, #0x50
000000000023f478	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000023f47c	sub	x1, x29, #0x50
000000000023f480	mov	x0, x19
000000000023f484	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000023f488	ldrb	w22, [x0, #0x3c]
000000000023f48c	mov	x0, x20
000000000023f490	bl	__ZNK9CDVariant6AsBoolEv
000000000023f494	cmp	w22, #0x0
000000000023f498	cset	w8, ne
000000000023f49c	eor	w22, w8, w0
000000000023f4a0	ldursb	w8, [x29, #-0x39]
000000000023f4a4	tbz	w8, #0x1f, 0x23f5f0
000000000023f4a8	ldur	x0, [x29, #-0x50]
000000000023f4ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023f4b0	b	0x23f5f0
000000000023f4b4	adrp	x1, 983 ; 0x616000
000000000023f4b8	add	x1, x1, #0x3c7 ; literal pool for: "number"
000000000023f4bc	mov	x0, sp
000000000023f4c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000023f4c4	mov	x1, sp
000000000023f4c8	mov	x0, x19
000000000023f4cc	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000023f4d0	cbz	x0, 0x23f600
000000000023f4d4	adrp	x1, 983 ; 0x616000
000000000023f4d8	add	x1, x1, #0x3c7 ; literal pool for: "number"
000000000023f4dc	sub	x0, x29, #0x50
000000000023f4e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000023f4e4	sub	x1, x29, #0x50
000000000023f4e8	mov	x0, x19
000000000023f4ec	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000023f4f0	ldrb	w22, [x0, #0x3c]
000000000023f4f4	mov	x0, x20
000000000023f4f8	bl	__ZNK9CDVariant6AsBoolEv
000000000023f4fc	cmp	w22, #0x0
000000000023f500	cset	w8, ne
000000000023f504	eor	w22, w8, w0
000000000023f508	ldursb	w8, [x29, #-0x39]
000000000023f50c	tbz	w8, #0x1f, 0x23f604
000000000023f510	ldur	x0, [x29, #-0x50]
000000000023f514	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023f518	b	0x23f604
000000000023f51c	adrp	x1, 999 ; 0x626000
000000000023f520	add	x1, x1, #0x136 ; literal pool for: "enhancedstereo"
000000000023f524	mov	x0, sp
000000000023f528	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000023f52c	mov	x1, sp
000000000023f530	mov	x0, x19
000000000023f534	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000023f538	cbz	x0, 0x23f614
000000000023f53c	adrp	x1, 999 ; 0x626000
000000000023f540	add	x1, x1, #0x136 ; literal pool for: "enhancedstereo"
000000000023f544	sub	x0, x29, #0x50
000000000023f548	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000023f54c	sub	x1, x29, #0x50
000000000023f550	mov	x0, x19
000000000023f554	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000023f558	ldrb	w22, [x0, #0x3c]
000000000023f55c	mov	x0, x20
000000000023f560	bl	__ZNK9CDVariant6AsBoolEv
000000000023f564	cmp	w22, #0x0
000000000023f568	cset	w8, ne
000000000023f56c	eor	w22, w8, w0
000000000023f570	ldursb	w8, [x29, #-0x39]
000000000023f574	tbz	w8, #0x1f, 0x23f618
000000000023f578	ldur	x0, [x29, #-0x50]
000000000023f57c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023f580	b	0x23f618
000000000023f584	adrp	x1, 999 ; 0x626000
000000000023f588	add	x1, x1, #0x129 ; literal pool for: "query"
000000000023f58c	mov	x0, sp
000000000023f590	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000023f594	mov	x1, sp
000000000023f598	mov	x0, x19
000000000023f59c	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000023f5a0	cbz	x0, 0x23f628
000000000023f5a4	adrp	x1, 999 ; 0x626000
000000000023f5a8	add	x1, x1, #0x129 ; literal pool for: "query"
000000000023f5ac	sub	x0, x29, #0x50
000000000023f5b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000023f5b4	sub	x1, x29, #0x50
000000000023f5b8	mov	x0, x19
000000000023f5bc	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000023f5c0	ldrb	w22, [x0, #0x3c]
000000000023f5c4	mov	x0, x20
000000000023f5c8	bl	__ZNK9CDVariant6AsBoolEv
000000000023f5cc	cmp	w22, #0x0
000000000023f5d0	cset	w8, ne
000000000023f5d4	eor	w22, w8, w0
000000000023f5d8	ldursb	w8, [x29, #-0x39]
000000000023f5dc	tbz	w8, #0x1f, 0x23f62c
000000000023f5e0	ldur	x0, [x29, #-0x50]
000000000023f5e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023f5e8	b	0x23f62c
000000000023f5ec	mov	w22, #0x0
000000000023f5f0	ldrsb	w8, [sp, #0x17]
000000000023f5f4	tbnz	w8, #0x1f, 0x23f6fc
000000000023f5f8	cbnz	w22, 0x23f708
000000000023f5fc	b	0x23f774
000000000023f600	mov	w22, #0x0
000000000023f604	ldrsb	w8, [sp, #0x17]
000000000023f608	tbnz	w8, #0x1f, 0x23f63c
000000000023f60c	cbnz	w22, 0x23f648
000000000023f610	b	0x23f818
000000000023f614	mov	w22, #0x0
000000000023f618	ldrsb	w8, [sp, #0x17]
000000000023f61c	tbnz	w8, #0x1f, 0x23f6b0
000000000023f620	cbnz	w22, 0x23f6bc
000000000023f624	b	0x23f818
000000000023f628	mov	w22, #0x0
000000000023f62c	ldrsb	w8, [sp, #0x17]
000000000023f630	tbnz	w8, #0x1f, 0x23f7a0
000000000023f634	cbnz	w22, 0x23f7ac
000000000023f638	b	0x23f818
000000000023f63c	ldr	x0, [sp]
000000000023f640	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023f644	cbz	w22, 0x23f818
000000000023f648	adrp	x1, 983 ; 0x616000
000000000023f64c	add	x1, x1, #0x3c7 ; literal pool for: "number"
000000000023f650	mov	x0, sp
000000000023f654	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000023f658	mov	x1, sp
000000000023f65c	mov	x0, x19
000000000023f660	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000023f664	mov	x22, x0
000000000023f668	mov	x0, x20
000000000023f66c	bl	__ZNK9CDVariant6AsBoolEv
000000000023f670	mov	x1, x0
000000000023f674	ldr	x8, [x22]
000000000023f678	ldr	x8, [x8, #0x28]
000000000023f67c	mov	x0, x22
000000000023f680	blr	x8
000000000023f684	ldrsb	w8, [sp, #0x17]
000000000023f688	tbz	w8, #0x1f, 0x23f694
000000000023f68c	ldr	x0, [sp]
000000000023f690	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023f694	ldr	x8, [x19, #0x70]
000000000023f698	add	x0, x8, #0x518
000000000023f69c	bl	__ZNK12CdAllObjects27InvalidateSelectableObjectsEv
000000000023f6a0	ldr	x8, [x19, #0x70]
000000000023f6a4	add	x0, x8, #0x2b8
000000000023f6a8	bl	__ZNK13CdLassoedOnly27InvalidateSelectableObjectsEv
000000000023f6ac	b	0x23f818
000000000023f6b0	ldr	x0, [sp]
000000000023f6b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023f6b8	cbz	w22, 0x23f818
000000000023f6bc	adrp	x1, 999 ; 0x626000
000000000023f6c0	add	x1, x1, #0x136 ; literal pool for: "enhancedstereo"
000000000023f6c4	mov	x0, sp
000000000023f6c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000023f6cc	mov	x1, sp
000000000023f6d0	mov	x0, x19
000000000023f6d4	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000023f6d8	mov	x22, x0
000000000023f6dc	mov	x0, x20
000000000023f6e0	bl	__ZNK9CDVariant6AsBoolEv
000000000023f6e4	mov	x1, x0
000000000023f6e8	ldr	x8, [x22]
000000000023f6ec	ldr	x8, [x8, #0x28]
000000000023f6f0	mov	x0, x22
000000000023f6f4	blr	x8
000000000023f6f8	b	0x23f7e8
000000000023f6fc	ldr	x0, [sp]
000000000023f700	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023f704	cbz	w22, 0x23f774
000000000023f708	adrp	x1, 999 ; 0x626000
000000000023f70c	add	x1, x1, #0x12f ; literal pool for: "stereo"
000000000023f710	mov	x0, sp
000000000023f714	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000023f718	mov	x1, sp
000000000023f71c	mov	x0, x19
000000000023f720	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000023f724	mov	x22, x0
000000000023f728	mov	x0, x20
000000000023f72c	bl	__ZNK9CDVariant6AsBoolEv
000000000023f730	mov	x1, x0
000000000023f734	ldr	x8, [x22]
000000000023f738	ldr	x8, [x8, #0x28]
000000000023f73c	mov	x0, x22
000000000023f740	blr	x8
000000000023f744	ldrsb	w8, [sp, #0x17]
000000000023f748	tbz	w8, #0x1f, 0x23f754
000000000023f74c	ldr	x0, [sp]
000000000023f750	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023f754	ldr	x8, [x19, #0x70]
000000000023f758	add	x0, x8, #0x518
000000000023f75c	bl	__ZNK12CdAllObjects27InvalidateSelectableObjectsEv
000000000023f760	ldr	x8, [x19, #0x70]
000000000023f764	add	x0, x8, #0x2b8
000000000023f768	bl	__ZNK13CdLassoedOnly27InvalidateSelectableObjectsEv
000000000023f76c	mov	x0, x19
000000000023f770	bl	__ZN6CDAtom8ModifiedEv
000000000023f774	ldr	w8, [x19, #0x118]
000000000023f778	cbnz	w8, 0x23f818
000000000023f77c	ldr	x8, [x19, #0x68]
000000000023f780	cbnz	x8, 0x23f818
000000000023f784	ldr	x8, [x19, #0x70]
000000000023f788	add	x0, x8, #0xd98
000000000023f78c	str	x19, [sp]
000000000023f790	mov	x1, sp
000000000023f794	mov	x2, sp
000000000023f798	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000023f79c	b	0x23f818
000000000023f7a0	ldr	x0, [sp]
000000000023f7a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023f7a8	cbz	w22, 0x23f818
000000000023f7ac	adrp	x1, 999 ; 0x626000
000000000023f7b0	add	x1, x1, #0x129 ; literal pool for: "query"
000000000023f7b4	mov	x0, sp
000000000023f7b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000023f7bc	mov	x1, sp
000000000023f7c0	mov	x0, x19
000000000023f7c4	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000023f7c8	mov	x22, x0
; ... (truncated 300 instructions)
```

### `CDAtom::SetupPositionForLabel(CDText*) const`

- **符号原名**：`__ZNK6CDAtom21SetupPositionForLabelEP6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：433 行

```asm
00000000002407dc	sub	sp, sp, #0x80
00000000002407e0	stp	d9, d8, [sp, #0x30]
00000000002407e4	stp	x24, x23, [sp, #0x40]
00000000002407e8	stp	x22, x21, [sp, #0x50]
00000000002407ec	stp	x20, x19, [sp, #0x60]
00000000002407f0	stp	x29, x30, [sp, #0x70]
00000000002407f4	add	x29, sp, #0x70
00000000002407f8	mov	x19, x1
00000000002407fc	mov	x20, x0
0000000000240800	bl	__ZNK6CDAtom9IsResidueEv
0000000000240804	cbz	w0, 0x240814
0000000000240808	mov	w21, #0x8
000000000024080c	cbnz	x19, 0x240e7c
0000000000240810	b	0x240e80
0000000000240814	ldp	x8, x9, [x20, #0x148]
0000000000240818	cmp	x8, x9
000000000024081c	b.eq	0x240864
0000000000240820	mov	w22, #0x0
0000000000240824	mov	w10, #0x104
0000000000240828	mov	w11, #0x100
000000000024082c	mov	x12, x8
0000000000240830	ldr	x13, [x12]
0000000000240834	ldr	x14, [x13, #0xf0]
0000000000240838	cmp	x14, x20
000000000024083c	csel	x14, x11, x10, eq
0000000000240840	ldr	w13, [x13, x14]
0000000000240844	lsl	w13, w13, #24
0000000000240848	cmp	w13, #0x0
000000000024084c	b.gt	0x2408a0
0000000000240850	csinc	w22, w22, wzr, ne
0000000000240854	add	x12, x12, #0x8
0000000000240858	cmp	x12, x9
000000000024085c	b.ne	0x240830
0000000000240860	b	0x240868
0000000000240864	mov	w22, #0x0
0000000000240868	mov	w23, #0x0
000000000024086c	cmp	x19, #0x0
0000000000240870	cset	w24, ne
0000000000240874	cbz	w24, 0x240918
0000000000240878	cmp	x8, x9
000000000024087c	b.ne	0x240918
0000000000240880	ldrsb	w8, [x19, #0x107]
0000000000240884	tbnz	w8, #0x1f, 0x2408c0
0000000000240888	add	x8, x19, #0xf0
000000000024088c	ldr	q0, [x8]
0000000000240890	str	q0, [sp, #0x10]
0000000000240894	ldr	x8, [x8, #0x10]
0000000000240898	str	x8, [sp, #0x20]
000000000024089c	b	0x2408cc
00000000002408a0	cbz	x19, 0x240910
00000000002408a4	ldr	w21, [x19, #0x188]
00000000002408a8	cmp	w21, #0xf
00000000002408ac	b.ne	0x240e70
00000000002408b0	mov	w24, #0x1
00000000002408b4	mov	w23, #0x1
00000000002408b8	cbnz	w24, 0x240878
00000000002408bc	b	0x240918
00000000002408c0	ldp	x1, x2, [x19, #0xf0]
00000000002408c4	add	x0, sp, #0x10
00000000002408c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002408cc	ldp	x8, x9, [x19, #0x108]
00000000002408d0	sub	x9, x9, x8
00000000002408d4	cmp	x9, #0x28
00000000002408d8	b.ne	0x240d34
00000000002408dc	ldrb	w8, [x8, #0x10]
00000000002408e0	mov	w9, #0x60
00000000002408e4	bics	wzr, w9, w8
00000000002408e8	b.ne	0x240d34
00000000002408ec	ldrsb	w8, [sp, #0x27]
00000000002408f0	tbnz	w8, #0x1f, 0x240bcc
00000000002408f4	and	w8, w8, #0xff
00000000002408f8	cmp	w8, #0x2
00000000002408fc	b.eq	0x240c7c
0000000000240900	cmp	w8, #0x3
0000000000240904	b.ne	0x240c8c
0000000000240908	add	x8, sp, #0x10
000000000024090c	b	0x240bf8
0000000000240910	mov	w24, #0x0
0000000000240914	mov	w23, #0x1
0000000000240918	sub	x9, x9, x8
000000000024091c	cmp	x9, #0x8
0000000000240920	b.ne	0x24097c
0000000000240924	ldr	x9, [x8]
0000000000240928	ldr	x8, [x9, #0xf0]
000000000024092c	cmp	x8, x20
0000000000240930	b.ne	0x240938
0000000000240934	ldr	x8, [x9, #0xf8]
0000000000240938	ldr	d8, [x8, #0x1e0]
000000000024093c	cbz	x19, 0x240a68
0000000000240940	ldrh	w9, [x19, #0x198]
0000000000240944	cbz	w9, 0x240a68
0000000000240948	ldr	d9, [x8, #0x1e8]
000000000024094c	sxth	w8, w9
0000000000240950	scvtf	d0, w8
0000000000240954	adrp	x8, 843 ; 0x58b000
0000000000240958	ldr	d1, [x8, #0x5e0]
000000000024095c	fmul	d0, d0, d1
0000000000240960	bl	0x575aac ; symbol stub for: ___sincos_stret
0000000000240964	ldp	d2, d3, [x20, #0x1e0]
0000000000240968	fsub	d2, d8, d2
000000000024096c	fsub	d3, d9, d3
0000000000240970	fmul	d0, d0, d3
0000000000240974	fmadd	d0, d1, d2, d0
0000000000240978	b	0x240a70
000000000024097c	mov	x8, #0x2d18
0000000000240980	movk	x8, #0x5444, lsl #16
0000000000240984	movk	x8, #0x21fb, lsl #32
0000000000240988	movk	x8, #0x4019, lsl #48
000000000024098c	str	x8, [sp, #0x10]
0000000000240990	add	x1, sp, #0x10
0000000000240994	mov	x0, x20
0000000000240998	mov	x2, #0x0
000000000024099c	bl	__ZNK6CDAtom16FindLargestAngleEPdPNSt3__16vectorIdNS1_9allocatorIdEEEE
00000000002409a0	cbz	w24, 0x2409b8
00000000002409a4	ldrsh	w8, [x19, #0x198]
00000000002409a8	scvtf	d1, w8
00000000002409ac	adrp	x8, 851 ; 0x593000
00000000002409b0	ldr	d2, [x8, #0x128]
00000000002409b4	fmadd	d0, d1, d2, d0
00000000002409b8	fcmp	d0, #0.0
00000000002409bc	b.pl	0x2409d4
00000000002409c0	adrp	x8, 840 ; 0x588000
00000000002409c4	ldr	d1, [x8, #0x538]
00000000002409c8	fadd	d0, d0, d1
00000000002409cc	fcmp	d0, #0.0
00000000002409d0	b.mi	0x2409c8
00000000002409d4	adrp	x8, 840 ; 0x588000
00000000002409d8	ldr	d1, [x8, #0x538]
00000000002409dc	fcmp	d0, d1
00000000002409e0	b.lt	0x2409f8
00000000002409e4	adrp	x8, 842 ; 0x58a000
00000000002409e8	ldr	d2, [x8, #0xd30]
00000000002409ec	fadd	d0, d0, d2
00000000002409f0	fcmp	d0, d1
00000000002409f4	b.ge	0x2409ec
00000000002409f8	adrp	x8, 840 ; 0x588000
00000000002409fc	ldr	d1, [x8, #0x548]
0000000000240a00	fadd	d0, d0, d1
0000000000240a04	adrp	x8, 840 ; 0x588000
0000000000240a08	ldr	d1, [x8, #0x558]
0000000000240a0c	fdiv	d0, d0, d1
0000000000240a10	fcvtzs	w8, d0
0000000000240a14	scvtf	d8, w8
0000000000240a18	cbz	w24, 0x240d5c
0000000000240a1c	ldrsb	w8, [x19, #0x107]
0000000000240a20	tbnz	w8, #0x1f, 0x240a8c
0000000000240a24	cmp	w8, #0x2
0000000000240a28	b.ne	0x240ad8
0000000000240a2c	ldr	d0, [sp, #0x10]
0000000000240a30	adrp	x8, 851 ; 0x593000
0000000000240a34	ldr	d1, [x8, #0x130]
0000000000240a38	fcmp	d0, d1
0000000000240a3c	b.pl	0x240ad8
0000000000240a40	mov	x20, x19
0000000000240a44	ldrb	w0, [x20, #0xf0]!
0000000000240a48	sub	w8, w0, #0x41
0000000000240a4c	cmp	w8, #0x19
0000000000240a50	b.hi	0x240dfc
0000000000240a54	ldrb	w8, [x19, #0xf1]
0000000000240a58	sub	w8, w8, #0x41
0000000000240a5c	cmp	w8, #0x1a
0000000000240a60	b.lo	0x240ad8
0000000000240a64	b	0x240e00
0000000000240a68	ldr	d0, [x20, #0x1e0]
0000000000240a6c	fsub	d0, d8, d0
0000000000240a70	fmov	d1, #10.00000000
0000000000240a74	fcmp	d0, d1
0000000000240a78	mov	w8, #0x7
0000000000240a7c	mov	w9, #0x9
0000000000240a80	csel	w21, w9, w8, gt
0000000000240a84	tbnz	w24, #0x0, 0x240db8
0000000000240a88	b	0x240e80
0000000000240a8c	ldr	w8, [x19, #0xf8]
0000000000240a90	cmp	w8, #0x2
0000000000240a94	b.ne	0x240ad8
0000000000240a98	ldr	d0, [sp, #0x10]
0000000000240a9c	adrp	x8, 851 ; 0x593000
0000000000240aa0	ldr	d1, [x8, #0x130]
0000000000240aa4	fcmp	d0, d1
0000000000240aa8	b.pl	0x240ad8
0000000000240aac	mov	x20, x19
0000000000240ab0	ldr	x8, [x20, #0xf0]!
0000000000240ab4	ldrb	w0, [x8]
0000000000240ab8	sub	w9, w0, #0x41
0000000000240abc	cmp	w9, #0x1a
0000000000240ac0	b.hs	0x240df4
0000000000240ac4	ldrsb	w8, [x8, #0x1]
0000000000240ac8	cmp	w8, #0x41
0000000000240acc	b.lt	0x240e00
0000000000240ad0	cmp	w8, #0x5b
0000000000240ad4	b.ge	0x240df4
0000000000240ad8	ldp	x8, x9, [x19, #0x108]
0000000000240adc	sub	x9, x9, x8
0000000000240ae0	cmp	x9, #0x50
0000000000240ae4	b.ne	0x240b04
0000000000240ae8	ldrsh	w9, [x8, #0x28]
0000000000240aec	cmp	w9, #0x2
0000000000240af0	b.gt	0x240b04
0000000000240af4	ldrb	w8, [x8, #0x38]
0000000000240af8	and	w8, w8, #0x60
0000000000240afc	cmp	w8, #0x40
0000000000240b00	b.eq	0x240e68
0000000000240b04	str	wzr, [sp, #0xc]
0000000000240b08	bl	0x573214 ; symbol stub for: __Z11csGetPTablev
0000000000240b0c	add	x20, x19, #0xf0
0000000000240b10	add	x2, sp, #0xc
0000000000240b14	mov	x1, x20
0000000000240b18	mov	w3, #0x1
0000000000240b1c	mov	x4, #0x0
0000000000240b20	bl	0x575014 ; symbol stub for: __ZNK2cs15csPeriodicTable11FindElementERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPibPs
0000000000240b24	cbz	w0, 0x240d5c
0000000000240b28	ldrsb	w9, [x19, #0x107]
0000000000240b2c	and	x8, x9, #0xff
0000000000240b30	ldrsw	x10, [sp, #0xc]
0000000000240b34	adrp	x21, 1080 ; 0x678000
0000000000240b38	ldr	x21, [x21, #0x8d8] ; literal pool symbol address: __DefaultRuneLocale
0000000000240b3c	tbnz	w9, #0x1f, 0x240b50
0000000000240b40	mov	x11, x20
0000000000240b44	cmp	x8, x10
0000000000240b48	b.hi	0x240b60
0000000000240b4c	b	0x240b80
0000000000240b50	ldr	x11, [x19, #0xf8]
0000000000240b54	cmp	x11, x10
0000000000240b58	b.ls	0x240b80
0000000000240b5c	ldr	x11, [x20]
0000000000240b60	ldrb	w11, [x11, x10]
0000000000240b64	add	x11, x21, x11, lsl #2
0000000000240b68	ldr	w11, [x11, #0x3c]
0000000000240b6c	tbz	w11, #0xa, 0x240b80
0000000000240b70	add	x10, x10, #0x1
0000000000240b74	str	w10, [sp, #0xc]
0000000000240b78	tbz	w9, #0x1f, 0x240b40
0000000000240b7c	b	0x240b50
0000000000240b80	mov	x9, x10
0000000000240b84	sxtw	x10, w9
0000000000240b88	tbnz	w8, #0x7, 0x240b9c
0000000000240b8c	mov	x11, x20
0000000000240b90	cmp	x8, x10
0000000000240b94	b.hi	0x240bac
0000000000240b98	b	0x240c24
0000000000240b9c	ldr	x11, [x19, #0xf8]
0000000000240ba0	cmp	x11, x10
0000000000240ba4	b.ls	0x240c24
0000000000240ba8	ldr	x11, [x20]
0000000000240bac	ldrsb	w0, [x11, x10]
0000000000240bb0	bl	0x57421c ; symbol stub for: __ZN2cs12IsChargeSignEc
0000000000240bb4	tbz	w0, #0x0, 0x240c1c
0000000000240bb8	ldr	w8, [sp, #0xc]
0000000000240bbc	add	w9, w8, #0x1
0000000000240bc0	str	w9, [sp, #0xc]
; ... (truncated 183 instructions)
```

### `CDAtom::DrawAttachGraphic(CwPortBase&) const`

- **符号原名**：`__ZNK6CDAtom17DrawAttachGraphicER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：415 行

```asm
0000000000233280	sub	sp, sp, #0xe0
0000000000233284	stp	d11, d10, [sp, #0x70]
0000000000233288	stp	d9, d8, [sp, #0x80]
000000000023328c	stp	x26, x25, [sp, #0x90]
0000000000233290	stp	x24, x23, [sp, #0xa0]
0000000000233294	stp	x22, x21, [sp, #0xb0]
0000000000233298	stp	x20, x19, [sp, #0xc0]
000000000023329c	stp	x29, x30, [sp, #0xd0]
00000000002332a0	add	x29, sp, #0xd0
00000000002332a4	mov	x19, x1
00000000002332a8	mov	x20, x0
00000000002332ac	ldr	x8, [x0, #0x70]
00000000002332b0	ldr	x1, [x8, #0x8]
00000000002332b4	add	x0, sp, #0x60
00000000002332b8	bl	__ZN12UndoDisablerC1EP12DocumentBase
00000000002332bc	mov	x0, x20
00000000002332c0	bl	__ZNK6CDAtom17GetAttachmentRankEv
00000000002332c4	ldr	w8, [x20, #0x138]
00000000002332c8	sub	w8, w8, #0x2
00000000002332cc	cmp	w8, #0x8
00000000002332d0	b.hi	0x2336c0
00000000002332d4	adrp	x9, 864 ; 0x593000
00000000002332d8	add	x9, x9, #0x158
00000000002332dc	adr	x10, #16
00000000002332e0	ldrh	w11, [x9, x8, lsl #1]
00000000002332e4	add	x10, x10, x11, lsl #2
00000000002332e8	br	x10
00000000002332ec	mov	w0, #0x1b0
00000000002332f0	bl	0x5759bc ; symbol stub for: __Znwm
00000000002332f4	mov	x21, x0
00000000002332f8	ldr	x1, [x20, #0x70]
00000000002332fc	bl	__ZN9CDGraphicC2EPK4Page
0000000000233300	adrp	x26, 1126 ; 0x699000
0000000000233304	add	x26, x26, #0xa00
0000000000233308	add	x8, x26, #0x10
000000000023330c	str	x8, [x21]
0000000000233310	str	xzr, [x21, #0x1a8]
0000000000233314	ldr	x25, [x26, #0x558]
0000000000233318	mov	x0, x21
000000000023331c	mov	w1, #0x1
0000000000233320	blr	x25
0000000000233324	add	x24, x20, #0x98
0000000000233328	mov	x0, x21
000000000023332c	mov	x1, x24
0000000000233330	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
0000000000233334	add	x23, x20, #0x1e0
0000000000233338	ldr	x8, [x21]
000000000023333c	ldr	x8, [x8, #0x200]
0000000000233340	mov	x0, x21
0000000000233344	mov	x1, x23
0000000000233348	blr	x8
000000000023334c	mov	x0, x20
0000000000233350	bl	__ZNK8CDObject14HasPerspectiveEv
0000000000233354	mov	x1, x0
0000000000233358	ldr	x8, [x21]
000000000023335c	ldr	x8, [x8, #0x3b8]
0000000000233360	mov	x0, x21
0000000000233364	blr	x8
0000000000233368	ldr	d9, [x20, #0x1e0]
000000000023336c	mov	x0, x20
0000000000233370	bl	__ZNK6CDAtom17CalcRankIndicatorEv
0000000000233374	fmov	d8, d0
0000000000233378	ldr	d10, [x20, #0x1e8]
000000000023337c	mov	x0, x20
0000000000233380	bl	__ZNK6CDAtom17CalcRankIndicatorEv
0000000000233384	fmov	d1, #-0.25000000
0000000000233388	fmul	d1, d8, d1
000000000023338c	fadd	d1, d9, d1
0000000000233390	fmov	d2, #-6.00000000
0000000000233394	fdiv	d0, d0, d2
0000000000233398	fadd	d0, d10, d0
000000000023339c	stp	d1, d0, [sp, #0x18]
00000000002333a0	str	xzr, [sp, #0x28]
00000000002333a4	ldr	x8, [x21]
00000000002333a8	ldr	x8, [x8, #0x480]
00000000002333ac	add	x1, sp, #0x18
00000000002333b0	mov	x0, x21
00000000002333b4	blr	x8
00000000002333b8	ldr	d9, [x20, #0x1e0]
00000000002333bc	mov	x0, x20
00000000002333c0	bl	__ZNK6CDAtom17CalcRankIndicatorEv
00000000002333c4	fmov	d8, d0
00000000002333c8	ldr	d10, [x20, #0x1e8]
00000000002333cc	mov	x0, x20
00000000002333d0	bl	__ZNK6CDAtom17CalcRankIndicatorEv
00000000002333d4	fmov	d1, #0.25000000
00000000002333d8	fmul	d1, d8, d1
00000000002333dc	fadd	d1, d9, d1
00000000002333e0	fmov	d2, #-6.00000000
00000000002333e4	fdiv	d0, d0, d2
00000000002333e8	fadd	d0, d10, d0
00000000002333ec	stp	d1, d0, [sp, #0x18]
00000000002333f0	str	xzr, [sp, #0x28]
00000000002333f4	ldr	x8, [x21]
00000000002333f8	ldr	x8, [x8, #0x488]
00000000002333fc	add	x1, sp, #0x18
0000000000233400	mov	x0, x21
0000000000233404	blr	x8
0000000000233408	ldr	x8, [x21]
000000000023340c	ldr	x8, [x8, #0x240]
0000000000233410	mov	x0, x21
0000000000233414	mov	x1, x19
0000000000233418	blr	x8
000000000023341c	ldr	x8, [x20, #0x70]
0000000000233420	ldr	x0, [x8, #0x8]
0000000000233424	bl	__ZNK12DocumentBase15GetHotKeyObjectEv
0000000000233428	cmp	x0, x20
000000000023342c	b.ne	0x233804
0000000000233430	mov	w0, #0x1b0
0000000000233434	bl	0x5759bc ; symbol stub for: __Znwm
0000000000233438	mov	x22, x0
000000000023343c	ldr	x1, [x20, #0x70]
0000000000233440	bl	__ZN9CDGraphicC2EPK4Page
0000000000233444	add	x8, x26, #0x10
0000000000233448	str	x8, [x22]
000000000023344c	str	xzr, [x22, #0x1a8]
0000000000233450	mov	x0, x22
0000000000233454	mov	w1, #0x1
0000000000233458	blr	x25
000000000023345c	mov	x0, x22
0000000000233460	mov	x1, x24
0000000000233464	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
0000000000233468	ldr	x8, [x22]
000000000023346c	ldr	x8, [x8, #0x200]
0000000000233470	mov	x0, x22
0000000000233474	mov	x1, x23
0000000000233478	blr	x8
000000000023347c	mov	x0, x20
0000000000233480	bl	__ZNK8CDObject14HasPerspectiveEv
0000000000233484	mov	x1, x0
0000000000233488	ldr	x8, [x22]
000000000023348c	ldr	x8, [x8, #0x3b8]
0000000000233490	mov	x0, x22
0000000000233494	blr	x8
0000000000233498	ldr	d9, [x20, #0x1e0]
000000000023349c	mov	x0, x20
00000000002334a0	bl	__ZNK6CDAtom17CalcRankIndicatorEv
00000000002334a4	fmov	d8, d0
00000000002334a8	ldr	d10, [x20, #0x1e8]
00000000002334ac	mov	x0, x20
00000000002334b0	bl	__ZNK6CDAtom17CalcRankIndicatorEv
00000000002334b4	fmov	d1, #-0.12500000
00000000002334b8	fmul	d1, d8, d1
00000000002334bc	fadd	d1, d9, d1
00000000002334c0	fmov	d2, #-12.00000000
00000000002334c4	fdiv	d0, d0, d2
00000000002334c8	fadd	d0, d10, d0
00000000002334cc	stp	d1, d0, [sp, #0x18]
00000000002334d0	str	xzr, [sp, #0x28]
00000000002334d4	ldr	x8, [x22]
00000000002334d8	ldr	x8, [x8, #0x480]
00000000002334dc	add	x1, sp, #0x18
00000000002334e0	mov	x0, x22
00000000002334e4	blr	x8
00000000002334e8	ldr	d9, [x20, #0x1e0]
00000000002334ec	mov	x0, x20
00000000002334f0	bl	__ZNK6CDAtom17CalcRankIndicatorEv
00000000002334f4	fmov	d8, d0
00000000002334f8	ldr	d10, [x20, #0x1e8]
00000000002334fc	mov	x0, x20
0000000000233500	bl	__ZNK6CDAtom17CalcRankIndicatorEv
0000000000233504	fmov	d1, #0.12500000
0000000000233508	fmul	d1, d8, d1
000000000023350c	fadd	d1, d9, d1
0000000000233510	fmov	d2, #-12.00000000
0000000000233514	fdiv	d0, d0, d2
0000000000233518	fadd	d0, d10, d0
000000000023351c	stp	d1, d0, [sp, #0x18]
0000000000233520	str	xzr, [sp, #0x28]
0000000000233524	ldr	x8, [x22]
0000000000233528	ldr	x8, [x8, #0x488]
000000000023352c	add	x1, sp, #0x18
0000000000233530	mov	x0, x22
0000000000233534	blr	x8
0000000000233538	ldr	x8, [x22]
000000000023353c	ldr	x8, [x8, #0x240]
0000000000233540	mov	x0, x22
0000000000233544	mov	x1, x19
0000000000233548	blr	x8
000000000023354c	ldr	x8, [x22]
0000000000233550	ldr	x8, [x8, #0x8]
0000000000233554	mov	x0, x22
0000000000233558	blr	x8
000000000023355c	b	0x233804
0000000000233560	ldr	x8, [x20, #0x148]
0000000000233564	ldr	x8, [x8]
0000000000233568	ldp	x9, x8, [x8, #0xf0]
000000000023356c	cmp	x8, x20
0000000000233570	csel	x10, x9, xzr, eq
0000000000233574	cmp	x9, x20
0000000000233578	csel	x8, x8, x10, eq
000000000023357c	ldp	d0, d1, [x20, #0x1e0]
0000000000233580	ldp	d2, d3, [x8, #0x1e0]
0000000000233584	fsub	d9, d0, d2
0000000000233588	fsub	d11, d1, d3
000000000023358c	ldr	d0, [x20, #0x1f0]
0000000000233590	ldr	d1, [x8, #0x1f0]
0000000000233594	fsub	d10, d0, d1
0000000000233598	fmul	d0, d11, d11
000000000023359c	fmadd	d0, d9, d9, d0
00000000002335a0	fmadd	d0, d10, d10, d0
00000000002335a4	fsqrt	d0, d0
00000000002335a8	adrp	x8, 853 ; 0x588000
00000000002335ac	ldr	d1, [x8, #0x3a0]
00000000002335b0	fcmp	d0, d1
00000000002335b4	b.le	0x2335c4
00000000002335b8	fdiv	d9, d9, d0
00000000002335bc	fdiv	d11, d11, d0
00000000002335c0	fdiv	d10, d10, d0
00000000002335c4	mov	x0, x20
00000000002335c8	bl	__ZNK6CDAtom17CalcRankIndicatorEv
00000000002335cc	fmov	d8, d0
00000000002335d0	mov	w0, #0x240
00000000002335d4	bl	0x5759bc ; symbol stub for: __Znwm
00000000002335d8	mov	x21, x0
00000000002335dc	ldr	x1, [x20, #0x70]
00000000002335e0	bl	__ZN7CDArrowC1EPK4Page
00000000002335e4	ldr	x8, [x21]
00000000002335e8	ldr	x8, [x8, #0x4c0]
00000000002335ec	mov	x0, x21
00000000002335f0	mov	w1, #0x1
00000000002335f4	blr	x8
00000000002335f8	add	x1, x20, #0x98
00000000002335fc	mov	x0, x21
0000000000233600	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
0000000000233604	mov	x0, x21
0000000000233608	bl	__ZNK8CDObject14GetPropBoldWidEv
000000000023360c	fmov	d1, #0.50000000
0000000000233610	fmul	d0, d0, d1
0000000000233614	add	x0, sp, #0x18
0000000000233618	bl	__ZN9CDVariantC1Ed
000000000023361c	ldr	x8, [x21]
0000000000233620	ldr	x8, [x8, #0x58]
0000000000233624	add	x2, sp, #0x18
0000000000233628	mov	x0, x21
000000000023362c	mov	w1, #0x806
0000000000233630	blr	x8
0000000000233634	add	x0, sp, #0x18
0000000000233638	bl	__ZN9CDVariantD1Ev
000000000023363c	mov	x0, x20
0000000000233640	bl	__ZNK8CDObject14HasPerspectiveEv
0000000000233644	mov	x1, x0
0000000000233648	ldr	x8, [x21]
000000000023364c	ldr	x8, [x8, #0x3b8]
0000000000233650	mov	x0, x21
0000000000233654	blr	x8
0000000000233658	fneg	d0, d11
000000000023365c	fmul	d0, d8, d0
0000000000233660	fmul	d1, d9, d8
0000000000233664	fmul	d2, d10, d8
; ... (truncated 165 instructions)
```

### `CDAtom::IntegrateIntoContractedLabel(Page*, unsigned long, AtomBondTable const&)`

- **符号原名**：`__ZN6CDAtom28IntegrateIntoContractedLabelEP4PagemRK13AtomBondTable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：391 行

```asm
00000000002389b4	stp	x28, x27, [sp, #-0x60]!
00000000002389b8	stp	x26, x25, [sp, #0x10]
00000000002389bc	stp	x24, x23, [sp, #0x20]
00000000002389c0	stp	x22, x21, [sp, #0x30]
00000000002389c4	stp	x20, x19, [sp, #0x40]
00000000002389c8	stp	x29, x30, [sp, #0x50]
00000000002389cc	add	x29, sp, #0x50
00000000002389d0	sub	sp, sp, #0x2e0
00000000002389d4	mov	x28, x3
00000000002389d8	mov	x21, x1
00000000002389dc	mov	x19, x0
00000000002389e0	ldr	x3, [x1, #0xd8]
00000000002389e4	add	x0, sp, #0x80
00000000002389e8	mov	w4, #0x0
00000000002389ec	bl	__ZN14CdSetSelectionC1EPK4Pagemmb
00000000002389f0	add	x0, sp, #0x80
00000000002389f4	bl	__ZNK11CdSelection27RefreshCachedOrderedObjectsEv
00000000002389f8	ldr	x22, [sp, #0xe0]
00000000002389fc	add	x8, sp, #0x68
0000000000238a00	add	x26, x8, #0x8
0000000000238a04	stp	xzr, xzr, [sp, #0x70]
0000000000238a08	stp	xzr, x26, [sp, #0x60]
0000000000238a0c	stp	xzr, xzr, [sp, #0x50]
0000000000238a10	add	x8, sp, #0x38
0000000000238a14	add	x8, x8, #0x8
0000000000238a18	stp	xzr, xzr, [sp, #0x40]
0000000000238a1c	str	x8, [sp, #0x38]
0000000000238a20	ldr	x24, [x22], #0x8
0000000000238a24	cmp	x24, x22
0000000000238a28	b.eq	0x238c84
0000000000238a2c	add	x8, sp, #0x50
0000000000238a30	add	x8, x8, #0x10
0000000000238a34	stp	x28, x8, [sp, #0x8]
0000000000238a38	adrp	x23, 1115 ; 0x693000
0000000000238a3c	add	x23, x23, #0x818
0000000000238a40	adrp	x27, 1097 ; 0x681000
0000000000238a44	add	x27, x27, #0xf18
0000000000238a48	adrp	x25, 1131 ; 0x6a3000
0000000000238a4c	add	x25, x25, #0xc78
0000000000238a50	str	x21, [sp, #0x18]
0000000000238a54	ldr	x28, [x24, #0x20]
0000000000238a58	cbz	x28, 0x238a98
0000000000238a5c	mov	x0, x28
0000000000238a60	mov	x1, x23
0000000000238a64	mov	x2, x25
0000000000238a68	mov	x3, #0x0
0000000000238a6c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000238a70	cbnz	x0, 0x238c40
0000000000238a74	mov	x0, x28
0000000000238a78	mov	x1, x23
0000000000238a7c	adrp	x2, 1120 ; 0x698000
0000000000238a80	add	x2, x2, #0x948
0000000000238a84	mov	x3, #0x0
0000000000238a88	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000238a8c	cbz	x0, 0x238a98
0000000000238a90	mov	w1, #0x0
0000000000238a94	bl	__ZN6CDBond15SetConnectivityE15CDXConnectivity
0000000000238a98	ldr	x8, [x28, #0x68]
0000000000238a9c	cbnz	x8, 0x238b00
0000000000238aa0	mov	w0, #0x28
0000000000238aa4	bl	0x5759bc ; symbol stub for: __Znwm
0000000000238aa8	mov	x20, x0
0000000000238aac	mov	x1, x28
0000000000238ab0	bl	__ZN13UndoRemoveObjC1EP8CDObject
0000000000238ab4	ldr	x8, [x19]
0000000000238ab8	ldr	x8, [x8, #0x1c8]
0000000000238abc	mov	x0, x19
0000000000238ac0	mov	x1, x20
0000000000238ac4	mov	w2, #0x1
0000000000238ac8	blr	x8
0000000000238acc	mov	x0, x28
0000000000238ad0	mov	x1, x19
0000000000238ad4	bl	__ZN8CDObject9SetParentEPS_
0000000000238ad8	ldr	x8, [x28]
0000000000238adc	ldr	x8, [x8, #0x48]
0000000000238ae0	mov	x0, x28
0000000000238ae4	mov	x1, #0x0
0000000000238ae8	blr	x8
0000000000238aec	str	x28, [sp, #0x20]
0000000000238af0	add	x0, sp, #0x68
0000000000238af4	add	x1, sp, #0x20
0000000000238af8	add	x2, sp, #0x20
0000000000238afc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000238b00	mov	x0, x28
0000000000238b04	mov	x1, x23
0000000000238b08	adrp	x2, 1117 ; 0x695000
0000000000238b0c	add	x2, x2, #0xa68
0000000000238b10	mov	x3, #0x0
0000000000238b14	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000238b18	cbz	x0, 0x238c00
0000000000238b1c	mov	x20, x0
0000000000238b20	ldr	w8, [x0, #0xf0]
0000000000238b24	cmp	w8, #0x10
0000000000238b28	b.ne	0x238c00
0000000000238b2c	ldr	w8, [x20, #0x138]
0000000000238b30	cmp	w8, #0x4
0000000000238b34	ccmp	w8, #0x3, #0x4, ls
0000000000238b38	b.eq	0x238c00
0000000000238b3c	ldp	x8, x9, [sp, #0x58]
0000000000238b40	cmp	x8, x9
0000000000238b44	b.eq	0x238b54
0000000000238b48	str	x20, [x8], #0x8
0000000000238b4c	str	x8, [sp, #0x58]
0000000000238b50	b	0x238c00
0000000000238b54	mov	x21, x19
0000000000238b58	mov	x19, x25
0000000000238b5c	mov	x25, x27
0000000000238b60	ldr	x9, [sp, #0x50]
0000000000238b64	sub	x8, x8, x9
0000000000238b68	asr	x27, x8, #3
0000000000238b6c	add	x9, x27, #0x1
0000000000238b70	lsr	x10, x9, #61
0000000000238b74	cbnz	x10, 0x238f2c
0000000000238b78	asr	x10, x8, #2
0000000000238b7c	cmp	x10, x9
0000000000238b80	csel	x9, x10, x9, hi
0000000000238b84	mov	x10, #0x7ffffffffffffff8
0000000000238b88	cmp	x8, x10
0000000000238b8c	mov	x8, #0x1fffffffffffffff
0000000000238b90	csel	x1, x9, x8, lo
0000000000238b94	cbz	x1, 0x238ba4
0000000000238b98	ldr	x0, [sp, #0x10]
0000000000238b9c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000238ba0	b	0x238ba8
0000000000238ba4	mov	x0, #0x0
0000000000238ba8	add	x9, x0, x27, lsl #3
0000000000238bac	mov	x10, x9
0000000000238bb0	str	x20, [x10], #0x8
0000000000238bb4	ldp	x11, x8, [sp, #0x50]
0000000000238bb8	mov	x27, x25
0000000000238bbc	cmp	x8, x11
0000000000238bc0	b.eq	0x238bd8
0000000000238bc4	ldr	x12, [x8, #-0x8]!
0000000000238bc8	str	x12, [x9, #-0x8]!
0000000000238bcc	cmp	x8, x11
0000000000238bd0	b.ne	0x238bc4
0000000000238bd4	ldr	x8, [sp, #0x50]
0000000000238bd8	mov	x25, x19
0000000000238bdc	add	x11, x0, x1, lsl #3
0000000000238be0	stp	x9, x10, [sp, #0x50]
0000000000238be4	str	x11, [sp, #0x60]
0000000000238be8	mov	x19, x21
0000000000238bec	cbz	x8, 0x238bf8
0000000000238bf0	mov	x0, x8
0000000000238bf4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000238bf8	ldr	x21, [sp, #0x18]
0000000000238bfc	cbz	x28, 0x238c40
0000000000238c00	mov	x0, x28
0000000000238c04	mov	x1, x23
0000000000238c08	mov	x2, x27
0000000000238c0c	mov	x3, #0x0
0000000000238c10	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000238c14	cbz	x0, 0x238c40
0000000000238c18	mov	x20, x0
0000000000238c1c	bl	__ZNK6CDText19GetChemicalPropertyEv
0000000000238c20	cbz	x0, 0x238c40
0000000000238c24	bl	__ZNK18CDChemicalProperty14IsAttachedDataEv
0000000000238c28	cbz	w0, 0x238c40
0000000000238c2c	str	x20, [sp, #0x20]
0000000000238c30	add	x0, sp, #0x38
0000000000238c34	add	x1, sp, #0x20
0000000000238c38	add	x2, sp, #0x20
0000000000238c3c	bl	__ZNSt3__16__treeIP8CDObjectNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000238c40	ldr	x9, [x24, #0x8]
0000000000238c44	cbz	x9, 0x238c58
0000000000238c48	mov	x8, x9
0000000000238c4c	ldr	x9, [x9]
0000000000238c50	cbnz	x9, 0x238c48
0000000000238c54	b	0x238c6c
0000000000238c58	ldr	x8, [x24, #0x10]
0000000000238c5c	ldr	x9, [x8]
0000000000238c60	cmp	x9, x24
0000000000238c64	mov	x24, x8
0000000000238c68	b.ne	0x238c58
0000000000238c6c	mov	x24, x8
0000000000238c70	cmp	x8, x22
0000000000238c74	b.ne	0x238a54
0000000000238c78	ldp	x0, x1, [sp, #0x50]
0000000000238c7c	ldr	x28, [sp, #0x8]
0000000000238c80	b	0x238c8c
0000000000238c84	mov	x1, #0x0
0000000000238c88	mov	x0, #0x0
0000000000238c8c	subs	x8, x1, x0
0000000000238c90	asr	x8, x8, #3
0000000000238c94	clz	x8, x8
0000000000238c98	mov	w9, #0x7e
0000000000238c9c	sub	x8, x9, x8, lsl #1
0000000000238ca0	cmp	x1, x0
0000000000238ca4	csel	x2, xzr, x8, eq
0000000000238ca8	mov	w3, #0x1
0000000000238cac	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERN12_GLOBAL__N_119CDAtomAttachNumLessEPP6CDAtomLb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb
0000000000238cb0	ldp	x20, x22, [sp, #0x50]
0000000000238cb4	cmp	x20, x22
0000000000238cb8	b.eq	0x238ccc
0000000000238cbc	ldr	x0, [x20]
0000000000238cc0	bl	__ZN8CDObject12BringToFrontEv
0000000000238cc4	add	x20, x20, #0x8
0000000000238cc8	b	0x238cb4
0000000000238ccc	add	x8, sp, #0x20
0000000000238cd0	add	x1, sp, #0x50
0000000000238cd4	mov	x0, x19
0000000000238cd8	bl	__ZNK6CDAtom14ConstructEcMapERNSt3__16vectorIPS_NS0_9allocatorIS2_EEEE
0000000000238cdc	ldr	x27, [sp, #0x68]
0000000000238ce0	cmp	x27, x26
0000000000238ce4	b.eq	0x238e70
0000000000238ce8	adrp	x22, 1115 ; 0x693000
0000000000238cec	add	x22, x22, #0x818
0000000000238cf0	adrp	x23, 1097 ; 0x681000
0000000000238cf4	add	x23, x23, #0xf18
0000000000238cf8	ldr	x25, [x27, #0x20]
0000000000238cfc	cbz	x25, 0x238d8c
0000000000238d00	mov	x0, x25
0000000000238d04	mov	x1, x22
0000000000238d08	mov	x2, x23
0000000000238d0c	mov	x3, #0x0
0000000000238d10	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000238d14	ldr	x8, [sp, #0x40]
0000000000238d18	cmp	x0, #0x0
0000000000238d1c	ccmp	x8, #0x0, #0x4, ne
0000000000238d20	b.eq	0x238d8c
0000000000238d24	mov	x24, x0
0000000000238d28	ldr	x9, [x8, #0x20]
0000000000238d2c	cmp	x25, x9
0000000000238d30	b.lo	0x238d40
0000000000238d34	cmp	x9, x25
0000000000238d38	b.hs	0x238d4c
0000000000238d3c	add	x8, x8, #0x8
0000000000238d40	ldr	x8, [x8]
0000000000238d44	cbnz	x8, 0x238d28
0000000000238d48	b	0x238d8c
0000000000238d4c	mov	x0, x24
0000000000238d50	bl	__ZNK6CDText19GetChemicalPropertyEv
0000000000238d54	mov	x20, x0
0000000000238d58	cbz	x0, 0x238d8c
0000000000238d5c	mov	x0, x21
0000000000238d60	mov	x1, x20
0000000000238d64	bl	__ZN4Page14RemovePropertyEP18CDChemicalProperty
0000000000238d68	mov	x0, x21
0000000000238d6c	mov	x1, x25
0000000000238d70	bl	__ZN4Page12RemoveObjectEP8CDObject
0000000000238d74	mov	x0, x24
0000000000238d78	mov	w1, #0x0
0000000000238d7c	bl	__ZN8CDObject10SetDeletedEb
0000000000238d80	mov	x0, x24
0000000000238d84	mov	x1, x20
0000000000238d88	bl	__ZN8CDObject16RegisterPropertyEP18CDChemicalProperty
0000000000238d8c	ldr	x9, [x27, #0x8]
0000000000238d90	cbz	x9, 0x238da4
0000000000238d94	mov	x8, x9
0000000000238d98	ldr	x9, [x9]
; ... (truncated 141 instructions)
```

### `CDAtom::SetType(AtomType, CDXExternalConnectionType)`

- **符号原名**：`__ZN6CDAtom7SetTypeE8AtomType25CDXExternalConnectionType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：387 行

```asm
000000000023a924	sub	sp, sp, #0x70
000000000023a928	stp	x28, x27, [sp, #0x10]
000000000023a92c	stp	x26, x25, [sp, #0x20]
000000000023a930	stp	x24, x23, [sp, #0x30]
000000000023a934	stp	x22, x21, [sp, #0x40]
000000000023a938	stp	x20, x19, [sp, #0x50]
000000000023a93c	stp	x29, x30, [sp, #0x60]
000000000023a940	add	x29, sp, #0x60
000000000023a944	mov	x20, x2
000000000023a948	mov	x21, x1
000000000023a94c	mov	x19, x0
000000000023a950	sub	w8, w1, #0x74
000000000023a954	cmp	w8, #0xb
000000000023a958	b.hi	0x23a968
000000000023a95c	mov	w9, #0xbff
000000000023a960	lsr	w9, w9, w8
000000000023a964	tbnz	w9, #0x0, 0x23a9a4
000000000023a968	mov	x22, x19
000000000023a96c	ldr	w8, [x22, #0xf0]!
000000000023a970	cmp	w21, #0x10
000000000023a974	cset	w24, eq
000000000023a978	b.eq	0x23a9c0
000000000023a97c	cmp	w8, w21
000000000023a980	b.ne	0x23a9c0
000000000023a984	ldp	x29, x30, [sp, #0x60]
000000000023a988	ldp	x20, x19, [sp, #0x50]
000000000023a98c	ldp	x22, x21, [sp, #0x40]
000000000023a990	ldp	x24, x23, [sp, #0x30]
000000000023a994	ldp	x26, x25, [sp, #0x20]
000000000023a998	ldp	x28, x27, [sp, #0x10]
000000000023a99c	add	sp, sp, #0x70
000000000023a9a0	ret
000000000023a9a4	adrp	x9, 857 ; 0x593000
000000000023a9a8	add	x9, x9, #0x660
000000000023a9ac	ldr	w20, [x9, w8, sxtw #2]
000000000023a9b0	mov	x22, x19
000000000023a9b4	ldr	w8, [x22, #0xf0]!
000000000023a9b8	mov	w21, #0x10
000000000023a9bc	mov	w24, #0x1
000000000023a9c0	cmp	w8, #0xb
000000000023a9c4	and	w9, w21, #0xfffffffe
000000000023a9c8	ccmp	w8, #0xa, #0x4, ne
000000000023a9cc	ccmp	w9, #0xa, #0x4, ne
000000000023a9d0	b.ne	0x23a9e8
000000000023a9d4	ldr	x8, [x19]
000000000023a9d8	ldr	x8, [x8, #0x348]
000000000023a9dc	mov	x0, x19
000000000023a9e0	blr	x8
000000000023a9e4	ldr	w8, [x19, #0xf0]
000000000023a9e8	cmp	w8, #0x10
000000000023a9ec	cset	w9, eq
000000000023a9f0	cmp	w8, w21
000000000023a9f4	b.eq	0x23aa10
000000000023a9f8	orr	w8, w24, w9
000000000023a9fc	cbz	w8, 0x23aa10
000000000023aa00	ldr	x8, [x19]
000000000023aa04	ldr	x8, [x8, #0x348]
000000000023aa08	mov	x0, x19
000000000023aa0c	blr	x8
000000000023aa10	bl	__Z14GetCurrentToolv
000000000023aa14	cmp	w0, #0x6
000000000023aa18	b.ne	0x23aa58
000000000023aa1c	ldr	w8, [x22]
000000000023aa20	cmp	w8, #0x1
000000000023aa24	b.ne	0x23aa58
000000000023aa28	ldr	x8, [x19, #0x18]
000000000023aa2c	cbnz	x8, 0x23aa58
000000000023aa30	ldrb	w8, [x19, #0x20]
000000000023aa34	cbnz	w8, 0x23aa58
000000000023aa38	mov	x0, x19
000000000023aa3c	bl	__ZNK8CDObject9IsUndoingEv
000000000023aa40	cbz	w0, 0x23aa58
000000000023aa44	ldr	x8, [x19]
000000000023aa48	ldr	x8, [x8, #0x10]
000000000023aa4c	mov	x0, x19
000000000023aa50	mov	w1, #0x1
000000000023aa54	b	0x23af00
000000000023aa58	cmp	w21, #0x1
000000000023aa5c	b.ne	0x23aa78
000000000023aa60	ldr	x8, [x19, #0x18]
000000000023aa64	cbnz	x8, 0x23aa70
000000000023aa68	ldrb	w8, [x19, #0x20]
000000000023aa6c	cbz	w8, 0x23aa78
000000000023aa70	ldr	x8, [x19, #0xf8]
000000000023aa74	cbz	x8, 0x23aebc
000000000023aa78	ldr	x23, [x19, #0xf8]
000000000023aa7c	cmp	x23, #0x0
000000000023aa80	ccmp	w21, #0x10, #0x2, ne
000000000023aa84	mov	w8, #0x1
000000000023aa88	lsl	w8, w8, w21
000000000023aa8c	mov	w9, #0xc02
000000000023aa90	movk	w9, #0x1, lsl #16
000000000023aa94	and	w8, w8, w9
000000000023aa98	ccmp	w8, #0x0, #0x4, ls
000000000023aa9c	stp	w24, w20, [sp, #0x8]
000000000023aaa0	b.eq	0x23ac8c
000000000023aaa4	ldr	x8, [x19, #0x70]
000000000023aaa8	ldr	x0, [x8, #0x8]
000000000023aaac	bl	__ZNK12DocumentBase9UndoLabelEv
000000000023aab0	cmp	w21, #0x1
000000000023aab4	b.ne	0x23aad8
000000000023aab8	cmp	w0, #0xc8
000000000023aabc	b.ne	0x23aad8
000000000023aac0	ldr	x8, [x19, #0x70]
000000000023aac4	ldr	x0, [x8, #0x8]
000000000023aac8	ldr	x8, [x0]
000000000023aacc	ldr	x8, [x8, #0xa8]
000000000023aad0	mov	w1, #0xcf
000000000023aad4	blr	x8
000000000023aad8	mov	w0, #0x28
000000000023aadc	bl	0x5759bc ; symbol stub for: __Znwm
000000000023aae0	mov	x22, x0
000000000023aae4	ldr	x8, [x19, #0x70]
000000000023aae8	ldr	x1, [x8, #0x8]
000000000023aaec	mov	w2, #0xd5
000000000023aaf0	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000023aaf4	adrp	x8, 1115 ; 0x695000
000000000023aaf8	add	x8, x8, #0xac0
000000000023aafc	str	x8, [x22]
000000000023ab00	str	x19, [x22, #0x18]
000000000023ab04	ldr	w8, [x19, #0xf0]
000000000023ab08	ldr	w9, [x19, #0x138]
000000000023ab0c	stp	w8, w9, [x22, #0x20]
000000000023ab10	ldr	x8, [x19]
000000000023ab14	ldr	x8, [x8, #0x1c8]
000000000023ab18	mov	x0, x19
000000000023ab1c	mov	x1, x22
000000000023ab20	mov	w2, #0x1
000000000023ab24	blr	x8
000000000023ab28	ldr	x8, [x23]
000000000023ab2c	ldr	x8, [x8, #0x270]
000000000023ab30	mov	x0, x23
000000000023ab34	blr	x8
000000000023ab38	mov	x0, x19
000000000023ab3c	bl	__ZNK8CDObject9IsUndoingEv
000000000023ab40	tbnz	w0, #0x0, 0x23ad90
000000000023ab44	mov	w25, #-0x1
000000000023ab48	mov	w26, #0x100
000000000023ab4c	mov	w27, #0x104
000000000023ab50	ldr	x24, [x19, #0x148]
000000000023ab54	ldr	x8, [x19, #0x150]
000000000023ab58	cmp	x24, x8
000000000023ab5c	b.eq	0x23ad90
000000000023ab60	mov	x28, x24
000000000023ab64	add	x24, x24, #0x8
000000000023ab68	cmp	x24, x8
000000000023ab6c	b.eq	0x23abe4
000000000023ab70	ldr	x9, [x28]
000000000023ab74	ldp	x10, x11, [x9, #0xf0]
000000000023ab78	cmp	x11, x19
000000000023ab7c	csel	x12, x10, xzr, eq
000000000023ab80	cmp	x10, x19
000000000023ab84	csel	x10, x11, x12, eq
000000000023ab88	csel	x11, x27, x26, eq
000000000023ab8c	mov	x12, x24
000000000023ab90	ldr	x0, [x12]
000000000023ab94	ldp	x13, x14, [x0, #0xf0]
000000000023ab98	cmp	x14, x19
000000000023ab9c	csel	x15, x13, xzr, eq
000000000023aba0	cmp	x13, x19
000000000023aba4	csel	x14, x14, x15, eq
000000000023aba8	cmp	x10, x14
000000000023abac	b.ne	0x23abd8
000000000023abb0	ldr	w14, [x9, x11]
000000000023abb4	cmp	x13, x19
000000000023abb8	csel	x13, x27, x26, eq
000000000023abbc	ldr	w13, [x0, x13]
000000000023abc0	cmp	w14, #0x0
000000000023abc4	csel	w14, w14, wzr, gt
000000000023abc8	cmp	w13, #0x0
000000000023abcc	csel	w13, w13, wzr, gt
000000000023abd0	cmp	w14, w13
000000000023abd4	b.eq	0x23ac78
000000000023abd8	add	x12, x12, #0x8
000000000023abdc	cmp	x12, x8
000000000023abe0	b.ne	0x23ab90
000000000023abe4	mov	w20, #0x1
000000000023abe8	ldr	x23, [x28]
000000000023abec	ldr	x8, [x23, #0xf0]
000000000023abf0	cmp	x8, x19
000000000023abf4	b.eq	0x23ac3c
000000000023abf8	ldr	x8, [x23, #0xf8]
000000000023abfc	cmp	x8, x19
000000000023ac00	b.ne	0x23ac70
000000000023ac04	mov	w0, #0x70
000000000023ac08	bl	0x5759bc ; symbol stub for: __Znwm
000000000023ac0c	mov	x22, x0
000000000023ac10	ldr	x1, [x28]
000000000023ac14	bl	__ZN18UndoBondPropertiesC1EP6CDBond
000000000023ac18	ldr	x8, [x23]
000000000023ac1c	ldr	x8, [x8, #0x1c8]
000000000023ac20	mov	x0, x23
000000000023ac24	mov	x1, x22
000000000023ac28	mov	w2, #0x1
000000000023ac2c	blr	x8
000000000023ac30	ldr	x8, [x28]
000000000023ac34	str	w25, [x8, #0x104]
000000000023ac38	b	0x23ac70
000000000023ac3c	mov	w0, #0x70
000000000023ac40	bl	0x5759bc ; symbol stub for: __Znwm
000000000023ac44	mov	x22, x0
000000000023ac48	ldr	x1, [x28]
000000000023ac4c	bl	__ZN18UndoBondPropertiesC1EP6CDBond
000000000023ac50	ldr	x8, [x23]
000000000023ac54	ldr	x8, [x8, #0x1c8]
000000000023ac58	mov	x0, x23
000000000023ac5c	mov	x1, x22
000000000023ac60	mov	w2, #0x1
000000000023ac64	blr	x8
000000000023ac68	ldr	x8, [x28]
000000000023ac6c	str	w25, [x8, #0x100]
000000000023ac70	tbnz	w20, #0x0, 0x23ab54
000000000023ac74	b	0x23ab50
000000000023ac78	ldr	x8, [x0]
000000000023ac7c	ldr	x8, [x8, #0x270]
000000000023ac80	blr	x8
000000000023ac84	mov	w20, #0x0
000000000023ac88	b	0x23abe8
000000000023ac8c	ldr	w8, [x22]
000000000023ac90	cmp	w8, #0x11
000000000023ac94	b.ne	0x23ad04
000000000023ac98	mov	x0, x19
000000000023ac9c	bl	__ZNK8CDObject9IsUndoingEv
000000000023aca0	tbnz	w0, #0x0, 0x23ad90
000000000023aca4	mov	w0, #0x78
000000000023aca8	bl	0x5759bc ; symbol stub for: __Znwm
000000000023acac	mov	x22, x0
000000000023acb0	mov	w1, #0xcf
000000000023acb4	mov	x2, x19
000000000023acb8	bl	__ZN14UndoAtomValuesC2EiP6CDAtom
000000000023acbc	adrp	x8, 1115 ; 0x695000
000000000023acc0	add	x8, x8, #0xa90
000000000023acc4	str	x8, [x22]
000000000023acc8	ldr	w8, [x19, #0xf0]
000000000023accc	str	w8, [x22, #0x74]
000000000023acd0	ldr	x8, [x19]
000000000023acd4	ldr	x8, [x8, #0x1c8]
000000000023acd8	mov	x0, x19
000000000023acdc	mov	x1, x22
000000000023ace0	mov	w2, #0x1
000000000023ace4	blr	x8
000000000023ace8	ldr	x8, [x19, #0x70]
000000000023acec	ldr	x0, [x8, #0x8]
000000000023acf0	ldr	x8, [x0]
000000000023acf4	ldr	x8, [x8, #0xa8]
000000000023acf8	mov	w1, #0xf8
000000000023acfc	blr	x8
000000000023ad00	b	0x23ad88
000000000023ad04	ldr	x8, [x19, #0x70]
000000000023ad08	ldr	x0, [x8, #0x8]
; ... (truncated 137 instructions)
```

### `CDAtom::AdjustMonomerForSenseStrandSequence(CDObjectSet<CDObject> const&)`

- **符号原名**：`__ZN6CDAtom35AdjustMonomerForSenseStrandSequenceERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：381 行

```asm
0000000000245c8c	sub	sp, sp, #0x160
0000000000245c90	stp	d9, d8, [sp, #0x100]
0000000000245c94	stp	x26, x25, [sp, #0x110]
0000000000245c98	stp	x24, x23, [sp, #0x120]
0000000000245c9c	stp	x22, x21, [sp, #0x130]
0000000000245ca0	stp	x20, x19, [sp, #0x140]
0000000000245ca4	stp	x29, x30, [sp, #0x150]
0000000000245ca8	add	x29, sp, #0x150
0000000000245cac	mov	x19, x0
0000000000245cb0	sub	x8, x29, #0x70
0000000000245cb4	add	x22, x8, #0x8
0000000000245cb8	stp	xzr, xzr, [x29, #-0x68]
0000000000245cbc	stp	xzr, x22, [x29, #-0x78]
0000000000245cc0	sub	x8, x29, #0x88
0000000000245cc4	add	x21, x8, #0x8
0000000000245cc8	stp	x21, xzr, [x29, #-0x88]
0000000000245ccc	sub	x0, x29, #0x88
0000000000245cd0	mov	x1, x19
0000000000245cd4	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
0000000000245cd8	ldur	x24, [x29, #-0x88]
0000000000245cdc	cmp	x24, x21
0000000000245ce0	b.eq	0x245d74
0000000000245ce4	sub	x23, x29, #0xa0
0000000000245ce8	adrp	x20, 1077 ; 0x67a000
0000000000245cec	ldr	x20, [x20, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000245cf0	ldr	x25, [x24, #0x20]
0000000000245cf4	cbz	x25, 0x245d3c
0000000000245cf8	ldr	w8, [x25, #0xf0]
0000000000245cfc	cmp	w8, #0x10
0000000000245d00	b.ne	0x245d3c
0000000000245d04	ldr	w8, [x25, #0x138]
0000000000245d08	cmp	w8, #0x4
0000000000245d0c	ccmp	w8, #0x3, #0x4, ls
0000000000245d10	b.eq	0x245d3c
0000000000245d14	ldr	w8, [x25, #0x13c]
0000000000245d18	stur	w8, [x29, #-0xa0]
0000000000245d1c	str	x23, [sp, #0x20]
0000000000245d20	sub	x0, x29, #0x70
0000000000245d24	sub	x1, x29, #0xa0
0000000000245d28	add	x3, sp, #0x20
0000000000245d2c	add	x4, sp, #0x8
0000000000245d30	mov	x2, x20
0000000000245d34	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDAtomEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000245d38	str	x25, [x0, #0x28]
0000000000245d3c	ldr	x9, [x24, #0x8]
0000000000245d40	cbz	x9, 0x245d54
0000000000245d44	mov	x8, x9
0000000000245d48	ldr	x9, [x9]
0000000000245d4c	cbnz	x9, 0x245d44
0000000000245d50	b	0x245d68
0000000000245d54	ldr	x8, [x24, #0x10]
0000000000245d58	ldr	x9, [x8]
0000000000245d5c	cmp	x9, x24
0000000000245d60	mov	x24, x8
0000000000245d64	b.ne	0x245d54
0000000000245d68	mov	x24, x8
0000000000245d6c	cmp	x8, x21
0000000000245d70	b.ne	0x245cf0
0000000000245d74	ldur	x9, [x29, #-0x68]
0000000000245d78	cbz	x9, 0x2461e8
0000000000245d7c	mov	x8, x22
0000000000245d80	mov	x13, x22
0000000000245d84	mov	x14, x9
0000000000245d88	mov	x10, x14
0000000000245d8c	mov	x11, x13
0000000000245d90	ldr	w12, [x14, #0x20]
0000000000245d94	add	x13, x14, #0x8
0000000000245d98	cmp	w12, #0x1
0000000000245d9c	csel	x14, x13, x14, lt
0000000000245da0	csel	x13, x11, x10, lt
0000000000245da4	ldr	x14, [x14]
0000000000245da8	cbnz	x14, 0x245d88
0000000000245dac	cmp	x13, x22
0000000000245db0	b.eq	0x245f28
0000000000245db4	cmp	w12, #0x1
0000000000245db8	csel	x10, x11, x10, lt
0000000000245dbc	ldr	w10, [x10, #0x20]
0000000000245dc0	cmp	w10, #0x1
0000000000245dc4	b.gt	0x245f28
0000000000245dc8	mov	x13, x8
0000000000245dcc	mov	x14, x9
0000000000245dd0	mov	x10, x14
0000000000245dd4	mov	x11, x13
0000000000245dd8	ldr	w12, [x14, #0x20]
0000000000245ddc	add	x13, x14, #0x8
0000000000245de0	cmp	w12, #0x2
0000000000245de4	csel	x14, x13, x14, lt
0000000000245de8	csel	x13, x11, x10, lt
0000000000245dec	ldr	x14, [x14]
0000000000245df0	cbnz	x14, 0x245dd0
0000000000245df4	cmp	x13, x22
0000000000245df8	b.eq	0x245f28
0000000000245dfc	cmp	w12, #0x2
0000000000245e00	csel	x10, x11, x10, lt
0000000000245e04	ldr	w10, [x10, #0x20]
0000000000245e08	cmp	w10, #0x2
0000000000245e0c	b.gt	0x245f28
0000000000245e10	mov	x13, x8
0000000000245e14	mov	x14, x9
0000000000245e18	mov	x10, x14
0000000000245e1c	mov	x11, x13
0000000000245e20	ldr	w12, [x14, #0x20]
0000000000245e24	add	x13, x14, #0x8
0000000000245e28	cmp	w12, #0x3
0000000000245e2c	csel	x14, x13, x14, lt
0000000000245e30	csel	x13, x11, x10, lt
0000000000245e34	ldr	x14, [x14]
0000000000245e38	cbnz	x14, 0x245e18
0000000000245e3c	cmp	x13, x22
0000000000245e40	b.eq	0x245f28
0000000000245e44	cmp	w12, #0x3
0000000000245e48	csel	x10, x11, x10, lt
0000000000245e4c	ldr	w10, [x10, #0x20]
0000000000245e50	cmp	w10, #0x4
0000000000245e54	b.ge	0x245f28
0000000000245e58	movi	d8, #0000000000000000
0000000000245e5c	mov	w22, #0x1
0000000000245e60	add	x23, sp, #0x8
0000000000245e64	adrp	x20, 1077 ; 0x67a000
0000000000245e68	ldr	x20, [x20, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000245e6c	add	x24, sp, #0xa8
0000000000245e70	mov	w25, #0xab
0000000000245e74	str	w22, [sp, #0x8]
0000000000245e78	stur	x23, [x29, #-0xa0]
0000000000245e7c	sub	x0, x29, #0x70
0000000000245e80	add	x1, sp, #0x8
0000000000245e84	sub	x3, x29, #0xa0
0000000000245e88	add	x4, sp, #0xa8
0000000000245e8c	mov	x2, x20
0000000000245e90	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDAtomEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000245e94	ldr	x0, [x0, #0x28]
0000000000245e98	ldr	x8, [x0]
0000000000245e9c	ldr	x9, [x8, #0x1f8]
0000000000245ea0	add	x8, sp, #0x20
0000000000245ea4	blr	x9
0000000000245ea8	and	w8, w22, #0xff
0000000000245eac	mul	w8, w8, w25
0000000000245eb0	lsr	w9, w8, #9
0000000000245eb4	lsl	w9, w9, #1
0000000000245eb8	add	w8, w9, w8, lsr #9
0000000000245ebc	sub	w8, w22, w8
0000000000245ec0	add	w8, w8, #0x1
0000000000245ec4	and	w8, w8, #0xff
0000000000245ec8	str	w8, [sp, #0xa8]
0000000000245ecc	str	x24, [sp, #0x8]
0000000000245ed0	sub	x0, x29, #0x70
0000000000245ed4	add	x1, sp, #0xa8
0000000000245ed8	add	x3, sp, #0x8
0000000000245edc	sub	x4, x29, #0x58
0000000000245ee0	mov	x2, x20
0000000000245ee4	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDAtomEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000245ee8	ldr	x0, [x0, #0x28]
0000000000245eec	ldr	x8, [x0]
0000000000245ef0	ldr	x9, [x8, #0x1f8]
0000000000245ef4	sub	x8, x29, #0xa0
0000000000245ef8	blr	x9
0000000000245efc	ldp	d0, d1, [x29, #-0xa0]
0000000000245f00	ldp	d2, d3, [sp, #0x20]
0000000000245f04	fsub	d0, d0, d2
0000000000245f08	fsub	d1, d1, d3
0000000000245f0c	fmadd	d8, d0, d1, d8
0000000000245f10	add	w22, w22, #0x1
0000000000245f14	cmp	w22, #0x4
0000000000245f18	b.ne	0x245e74
0000000000245f1c	fcmp	d8, #0.0
0000000000245f20	b.gt	0x246074
0000000000245f24	b	0x2461e8
0000000000245f28	mov	x10, x9
0000000000245f2c	mov	x11, x8
0000000000245f30	ldr	w12, [x9, #0x20]
0000000000245f34	add	x8, x9, #0x8
0000000000245f38	cmp	w12, #0x1
0000000000245f3c	csel	x9, x8, x9, lt
0000000000245f40	csel	x8, x11, x10, lt
0000000000245f44	ldr	x9, [x9]
0000000000245f48	cbnz	x9, 0x245f28
0000000000245f4c	cmp	x8, x22
0000000000245f50	b.eq	0x2461e8
0000000000245f54	cmp	w12, #0x1
0000000000245f58	csel	x8, x11, x10, lt
0000000000245f5c	ldr	w8, [x8, #0x20]
0000000000245f60	cmp	w8, #0x1
0000000000245f64	b.gt	0x2461e8
0000000000245f68	mov	w8, #0x1
0000000000245f6c	stur	w8, [x29, #-0xa0]
0000000000245f70	sub	x8, x29, #0xa0
0000000000245f74	str	x8, [sp, #0x20]
0000000000245f78	adrp	x2, 1077 ; 0x67a000
0000000000245f7c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000245f80	sub	x0, x29, #0x70
0000000000245f84	sub	x1, x29, #0xa0
0000000000245f88	add	x3, sp, #0x20
0000000000245f8c	add	x4, sp, #0x8
0000000000245f90	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDAtomEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000245f94	ldr	x8, [x0, #0x28]
0000000000245f98	ldp	x9, x8, [x8, #0x148]
0000000000245f9c	cmp	x9, x8
0000000000245fa0	b.eq	0x2461e8
0000000000245fa4	mov	w22, #0x1
0000000000245fa8	stur	w22, [x29, #-0xa0]
0000000000245fac	sub	x23, x29, #0xa0
0000000000245fb0	str	x23, [sp, #0x20]
0000000000245fb4	adrp	x2, 1077 ; 0x67a000
0000000000245fb8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000245fbc	sub	x0, x29, #0x70
0000000000245fc0	sub	x1, x29, #0xa0
0000000000245fc4	add	x3, sp, #0x20
0000000000245fc8	add	x4, sp, #0x8
0000000000245fcc	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDAtomEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000245fd0	ldr	x8, [x0, #0x28]
0000000000245fd4	ldr	x8, [x8, #0x148]
0000000000245fd8	ldr	x20, [x8]
0000000000245fdc	ldr	x24, [x20, #0xf0]
0000000000245fe0	stur	w22, [x29, #-0xa0]
0000000000245fe4	str	x23, [sp, #0x20]
0000000000245fe8	adrp	x2, 1077 ; 0x67a000
0000000000245fec	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000245ff0	sub	x0, x29, #0x70
0000000000245ff4	sub	x1, x29, #0xa0
0000000000245ff8	add	x3, sp, #0x20
0000000000245ffc	add	x4, sp, #0xa8
0000000000246000	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDAtomEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000246004	ldr	x8, [x0, #0x28]
0000000000246008	cmp	x24, x8
000000000024600c	b.eq	0x246064
0000000000246010	ldr	x22, [x20, #0xf8]
0000000000246014	mov	w8, #0x1
0000000000246018	str	w8, [sp, #0x8]
000000000024601c	add	x8, sp, #0x8
0000000000246020	str	x8, [sp, #0x20]
0000000000246024	adrp	x2, 1076 ; 0x67a000
0000000000246028	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000024602c	sub	x0, x29, #0x70
0000000000246030	add	x1, sp, #0x8
0000000000246034	add	x3, sp, #0x20
0000000000246038	add	x4, sp, #0xa8
000000000024603c	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDAtomEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000246040	ldr	x8, [x0, #0x28]
0000000000246044	cmp	x22, x8
0000000000246048	b.ne	0x2461e8
000000000024604c	ldrb	w8, [x20, #0x108]
0000000000246050	cmp	w8, #0x4
0000000000246054	b.eq	0x246074
0000000000246058	cmp	w8, #0x8
000000000024605c	b.eq	0x246074
0000000000246060	b	0x2461e8
0000000000246064	ldrb	w8, [x20, #0x108]
0000000000246068	orr	w8, w8, #0x2
000000000024606c	cmp	w8, #0x7
0000000000246070	b.ne	0x246010
; ... (truncated 131 instructions)
```

### `CDAtom::AdjustSequenceTerminiDisplay()`

- **符号原名**：`__ZN6CDAtom28AdjustSequenceTerminiDisplayEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：355 行

```asm
000000000023ee58	sub	sp, sp, #0x60
000000000023ee5c	stp	x24, x23, [sp, #0x20]
000000000023ee60	stp	x22, x21, [sp, #0x30]
000000000023ee64	stp	x20, x19, [sp, #0x40]
000000000023ee68	stp	x29, x30, [sp, #0x50]
000000000023ee6c	add	x29, sp, #0x50
000000000023ee70	ldr	x8, [x0, #0x30]
000000000023ee74	cbz	x8, 0x23f394
000000000023ee78	mov	x19, x0
000000000023ee7c	ldp	x8, x9, [x0, #0x148]
000000000023ee80	cmp	x8, x9
000000000023ee84	b.eq	0x23f394
000000000023ee88	ldr	x8, [x19, #0xf8]
000000000023ee8c	cbz	x8, 0x23f394
000000000023ee90	ldrsb	w9, [x8, #0x107]
000000000023ee94	tbnz	w9, #0x1f, 0x23eea4
000000000023ee98	and	x8, x9, #0xff
000000000023ee9c	cbnz	x8, 0x23eeac
000000000023eea0	b	0x23f394
000000000023eea4	ldr	x8, [x8, #0xf8]
000000000023eea8	cbz	x8, 0x23f394
000000000023eeac	ldr	x8, [x19]
000000000023eeb0	ldr	x8, [x8, #0x60]
000000000023eeb4	mov	x0, x19
000000000023eeb8	mov	w1, #0x828
000000000023eebc	blr	x8
000000000023eec0	cbz	w0, 0x23f394
000000000023eec4	mov	x0, x19
000000000023eec8	bl	__ZNK6CDAtom10IsTerminusEv
000000000023eecc	cbz	w0, 0x23f394
000000000023eed0	ldr	x8, [x19, #0x148]
000000000023eed4	ldr	x8, [x8]
000000000023eed8	ldp	x9, x8, [x8, #0xf0]
000000000023eedc	cmp	x8, x19
000000000023eee0	csel	x10, x9, xzr, eq
000000000023eee4	cmp	x9, x19
000000000023eee8	csel	x20, x8, x10, eq
000000000023eeec	mov	x0, x20
000000000023eef0	bl	__ZNK6CDAtom9IsPeptideEv
000000000023eef4	tbnz	w0, #0x0, 0x23ef04
000000000023eef8	mov	x0, x20
000000000023eefc	bl	__ZNK6CDAtom19IsInExpandedPeptideEv
000000000023ef00	cbz	w0, 0x23f394
000000000023ef04	mov	x0, x19
000000000023ef08	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000023ef0c	mov	x20, x0
000000000023ef10	cbz	x0, 0x23ef1c
000000000023ef14	ldr	x21, [x20, #0xe0]
000000000023ef18	b	0x23ef20
000000000023ef1c	mov	x21, #0x0
000000000023ef20	ldr	x8, [x19, #0xf8]
000000000023ef24	ldr	x22, [x8, #0x1b0]
000000000023ef28	cbz	x22, 0x23f394
000000000023ef2c	ldrb	w8, [x22, #0x38]
000000000023ef30	cbnz	w8, 0x23ef44
000000000023ef34	ldr	x8, [x22]
000000000023ef38	ldr	x8, [x8, #0x10]
000000000023ef3c	mov	x0, x22
000000000023ef40	blr	x8
000000000023ef44	ldp	x9, x8, [x22, #0x8]
000000000023ef48	sub	x8, x8, x9
000000000023ef4c	cmp	x8, #0xd0
000000000023ef50	b.ne	0x23f394
000000000023ef54	ldr	x8, [x19]
000000000023ef58	ldr	x8, [x8, #0x50]
000000000023ef5c	mov	x0, x19
000000000023ef60	mov	w1, #0x828
000000000023ef64	blr	x8
000000000023ef68	bl	__ZNK9CDVariant5AsIntEv
000000000023ef6c	cmp	w0, #0x1
000000000023ef70	cbz	x21, 0x23efe4
000000000023ef74	b.ne	0x23f058
000000000023ef78	add	x23, x21, #0xf0
000000000023ef7c	adrp	x1, 984 ; 0x616000
000000000023ef80	add	x1, x1, #0xf9b ; literal pool for: "NH2"
000000000023ef84	mov	x0, x23
000000000023ef88	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000023ef8c	cbz	w0, 0x23f0e4
000000000023ef90	ldrb	w8, [x22, #0x38]
000000000023ef94	cbnz	w8, 0x23efa8
000000000023ef98	ldr	x8, [x22]
000000000023ef9c	ldr	x8, [x8, #0x10]
000000000023efa0	mov	x0, x22
000000000023efa4	blr	x8
000000000023efa8	ldr	x8, [x22, #0x8]
000000000023efac	ldrh	w8, [x8, #0x18]
000000000023efb0	cmp	w8, #0x1
000000000023efb4	b.ne	0x23f0e4
000000000023efb8	adrp	x1, 983 ; 0x615000
000000000023efbc	add	x1, x1, #0x987 ; literal pool for: "H"
000000000023efc0	add	x0, sp, #0x8
000000000023efc4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000023efc8	ldr	x8, [x21]
000000000023efcc	ldr	x8, [x8, #0x480]
000000000023efd0	add	x1, sp, #0x8
000000000023efd4	mov	x0, x21
000000000023efd8	mov	w2, #0x0
000000000023efdc	blr	x8
000000000023efe0	b	0x23f2c0
000000000023efe4	b.ne	0x23f14c
000000000023efe8	ldr	x8, [x19, #0xf8]
000000000023efec	add	x0, x8, #0xf0
000000000023eff0	adrp	x1, 984 ; 0x616000
000000000023eff4	add	x1, x1, #0xf9b ; literal pool for: "NH2"
000000000023eff8	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000023effc	cbz	w0, 0x23f1dc
000000000023f000	ldrb	w8, [x22, #0x38]
000000000023f004	cbnz	w8, 0x23f018
000000000023f008	ldr	x8, [x22]
000000000023f00c	ldr	x8, [x8, #0x10]
000000000023f010	mov	x0, x22
000000000023f014	blr	x8
000000000023f018	ldr	x8, [x22, #0x8]
000000000023f01c	ldrh	w8, [x8, #0x18]
000000000023f020	cmp	w8, #0x1
000000000023f024	b.ne	0x23f1dc
000000000023f028	ldr	x20, [x19, #0xf8]
000000000023f02c	adrp	x1, 982 ; 0x615000
000000000023f030	add	x1, x1, #0x987 ; literal pool for: "H"
000000000023f034	add	x0, sp, #0x8
000000000023f038	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000023f03c	ldr	x8, [x20]
000000000023f040	ldr	x8, [x8, #0x480]
000000000023f044	add	x1, sp, #0x8
000000000023f048	mov	x0, x20
000000000023f04c	mov	w2, #0x1
000000000023f050	blr	x8
000000000023f054	b	0x23f248
000000000023f058	ldr	x8, [x19]
000000000023f05c	ldr	x8, [x8, #0x50]
000000000023f060	mov	x0, x19
000000000023f064	mov	w1, #0x828
000000000023f068	blr	x8
000000000023f06c	bl	__ZNK9CDVariant5AsIntEv
000000000023f070	cmp	w0, #0x2
000000000023f074	b.ne	0x23f2d0
000000000023f078	add	x23, x21, #0xf0
000000000023f07c	adrp	x1, 982 ; 0x615000
000000000023f080	add	x1, x1, #0x987 ; literal pool for: "H"
000000000023f084	mov	x0, x23
000000000023f088	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000023f08c	cbz	w0, 0x23f25c
000000000023f090	ldrb	w8, [x22, #0x38]
000000000023f094	cbnz	w8, 0x23f0a8
000000000023f098	ldr	x8, [x22]
000000000023f09c	ldr	x8, [x8, #0x10]
000000000023f0a0	mov	x0, x22
000000000023f0a4	blr	x8
000000000023f0a8	ldr	x8, [x22, #0x8]
000000000023f0ac	ldrh	w8, [x8, #0x18]
000000000023f0b0	cmp	w8, #0x1
000000000023f0b4	b.ne	0x23f25c
000000000023f0b8	adrp	x1, 983 ; 0x616000
000000000023f0bc	add	x1, x1, #0xf9b ; literal pool for: "NH2"
000000000023f0c0	add	x0, sp, #0x8
000000000023f0c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000023f0c8	ldr	x8, [x21]
000000000023f0cc	ldr	x8, [x8, #0x480]
000000000023f0d0	add	x1, sp, #0x8
000000000023f0d4	mov	x0, x21
000000000023f0d8	mov	w2, #0x0
000000000023f0dc	blr	x8
000000000023f0e0	b	0x23f2c0
000000000023f0e4	adrp	x1, 999 ; 0x626000
000000000023f0e8	add	x1, x1, #0x124 ; literal pool for: "COOH"
000000000023f0ec	mov	x0, x23
000000000023f0f0	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000023f0f4	cbz	w0, 0x23f2d0
000000000023f0f8	ldrb	w8, [x22, #0x38]
000000000023f0fc	cbnz	w8, 0x23f110
000000000023f100	ldr	x8, [x22]
000000000023f104	ldr	x8, [x8, #0x10]
000000000023f108	mov	x0, x22
000000000023f10c	blr	x8
000000000023f110	ldr	x8, [x22, #0x8]
000000000023f114	ldrh	w8, [x8, #0x18]
000000000023f118	cmp	w8, #0x8
000000000023f11c	b.ne	0x23f2d0
000000000023f120	adrp	x1, 982 ; 0x615000
000000000023f124	add	x1, x1, #0x755 ; literal pool for: "OH"
000000000023f128	add	x0, sp, #0x8
000000000023f12c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000023f130	ldr	x8, [x21]
000000000023f134	ldr	x8, [x8, #0x480]
000000000023f138	add	x1, sp, #0x8
000000000023f13c	mov	x0, x21
000000000023f140	mov	w2, #0x0
000000000023f144	blr	x8
000000000023f148	b	0x23f2c0
000000000023f14c	ldr	x8, [x19]
000000000023f150	ldr	x8, [x8, #0x50]
000000000023f154	mov	x0, x19
000000000023f158	mov	w1, #0x828
000000000023f15c	blr	x8
000000000023f160	bl	__ZNK9CDVariant5AsIntEv
000000000023f164	cmp	w0, #0x2
000000000023f168	b.ne	0x23f384
000000000023f16c	ldr	x8, [x19, #0xf8]
000000000023f170	add	x0, x8, #0xf0
000000000023f174	adrp	x1, 982 ; 0x615000
000000000023f178	add	x1, x1, #0x987 ; literal pool for: "H"
000000000023f17c	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000023f180	cbz	w0, 0x23f300
000000000023f184	ldrb	w8, [x22, #0x38]
000000000023f188	cbnz	w8, 0x23f19c
000000000023f18c	ldr	x8, [x22]
000000000023f190	ldr	x8, [x8, #0x10]
000000000023f194	mov	x0, x22
000000000023f198	blr	x8
000000000023f19c	ldr	x8, [x22, #0x8]
000000000023f1a0	ldrh	w8, [x8, #0x18]
000000000023f1a4	cmp	w8, #0x1
000000000023f1a8	b.ne	0x23f300
000000000023f1ac	ldr	x20, [x19, #0xf8]
000000000023f1b0	adrp	x1, 983 ; 0x616000
000000000023f1b4	add	x1, x1, #0xf9b ; literal pool for: "NH2"
000000000023f1b8	add	x0, sp, #0x8
000000000023f1bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000023f1c0	ldr	x8, [x20]
000000000023f1c4	ldr	x8, [x8, #0x480]
000000000023f1c8	add	x1, sp, #0x8
000000000023f1cc	mov	x0, x20
000000000023f1d0	mov	w2, #0x1
000000000023f1d4	blr	x8
000000000023f1d8	b	0x23f36c
000000000023f1dc	ldr	x8, [x19, #0xf8]
000000000023f1e0	add	x0, x8, #0xf0
000000000023f1e4	adrp	x1, 999 ; 0x626000
000000000023f1e8	add	x1, x1, #0x124 ; literal pool for: "COOH"
000000000023f1ec	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000023f1f0	cbz	w0, 0x23f384
000000000023f1f4	ldrb	w8, [x22, #0x38]
000000000023f1f8	cbnz	w8, 0x23f20c
000000000023f1fc	ldr	x8, [x22]
000000000023f200	ldr	x8, [x8, #0x10]
000000000023f204	mov	x0, x22
000000000023f208	blr	x8
000000000023f20c	ldr	x8, [x22, #0x8]
000000000023f210	ldrh	w8, [x8, #0x18]
000000000023f214	cmp	w8, #0x8
000000000023f218	b.ne	0x23f384
000000000023f21c	ldr	x20, [x19, #0xf8]
000000000023f220	adrp	x1, 982 ; 0x615000
000000000023f224	add	x1, x1, #0x755 ; literal pool for: "OH"
000000000023f228	add	x0, sp, #0x8
000000000023f22c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000023f230	ldr	x8, [x20]
000000000023f234	ldr	x8, [x8, #0x480]
000000000023f238	add	x1, sp, #0x8
000000000023f23c	mov	x0, x20
; ... (truncated 105 instructions)
```

### `CDAtom::SetEnhancedStereoTypeAndGroupNumber(CDXEnhancedStereoType, short)`

- **符号原名**：`__ZN6CDAtom35SetEnhancedStereoTypeAndGroupNumberE21CDXEnhancedStereoTypes`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：353 行

```asm
0000000000244c7c	sub	sp, sp, #0xc0
0000000000244c80	stp	x28, x27, [sp, #0x60]
0000000000244c84	stp	x26, x25, [sp, #0x70]
0000000000244c88	stp	x24, x23, [sp, #0x80]
0000000000244c8c	stp	x22, x21, [sp, #0x90]
0000000000244c90	stp	x20, x19, [sp, #0xa0]
0000000000244c94	stp	x29, x30, [sp, #0xb0]
0000000000244c98	add	x29, sp, #0xb0
0000000000244c9c	mov	x20, x1
0000000000244ca0	mov	x19, x0
0000000000244ca4	and	w21, w2, #0xffff
0000000000244ca8	sub	w8, w1, #0x3
0000000000244cac	cmp	w8, #0x1
0000000000244cb0	b.hi	0x244d24
0000000000244cb4	sxth	w8, w21
0000000000244cb8	cmp	w8, #0x0
0000000000244cbc	b.gt	0x244d28
0000000000244cc0	mov	w0, #0x20
0000000000244cc4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000244cc8	mov	x20, x0
0000000000244ccc	adrp	x1, 994 ; 0x626000
0000000000244cd0	add	x1, x1, #0x22c ; literal pool for: "groupNumber > 0"
0000000000244cd4	add	x0, sp, #0x38
0000000000244cd8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000244cdc	adrp	x1, 993 ; 0x625000
0000000000244ce0	add	x1, x1, #0xde3 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDAtom.cpp"
0000000000244ce4	add	x0, sp, #0x20
0000000000244ce8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000244cec	mov	w21, #0x1
0000000000244cf0	add	x1, sp, #0x38
0000000000244cf4	add	x2, sp, #0x20
0000000000244cf8	mov	x0, x20
0000000000244cfc	mov	w3, #0x2350
0000000000244d00	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000244d04	mov	w21, #0x0
0000000000244d08	adrp	x1, 1078 ; 0x67a000
0000000000244d0c	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000244d10	adrp	x2, 1077 ; 0x679000
0000000000244d14	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000244d18	mov	x0, x20
0000000000244d1c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000244d20	b	0x2450f4
0000000000244d24	cbnz	w21, 0x245030
0000000000244d28	ldr	w8, [x19, #0x118]
0000000000244d2c	cmp	w8, #0xb
0000000000244d30	mov	w9, #0x1
0000000000244d34	lsl	w9, w9, w8
0000000000244d38	mov	w10, #0xdbc
0000000000244d3c	and	w9, w9, w10
0000000000244d40	ccmp	w9, #0x0, #0x4, ls
0000000000244d44	b.eq	0x245014
0000000000244d48	ldr	w22, [x19, #0x140]
0000000000244d4c	cmp	w22, w20
0000000000244d50	b.ne	0x244d60
0000000000244d54	ldrh	w9, [x19, #0x144]
0000000000244d58	cmp	w9, w21
0000000000244d5c	b.eq	0x244d74
0000000000244d60	mov	x24, x20
0000000000244d64	cbz	w20, 0x244d88
0000000000244d68	mov	x24, x20
0000000000244d6c	cmp	w8, #0x1
0000000000244d70	b.ne	0x244d88
0000000000244d74	cbz	w20, 0x244ff4
0000000000244d78	cbz	w22, 0x244ff4
0000000000244d7c	cmp	w8, #0x1
0000000000244d80	b.ne	0x244ff4
0000000000244d84	mov	w24, #0x0
0000000000244d88	ldr	x8, [x19, #0x70]
0000000000244d8c	ldr	x1, [x8, #0x8]
0000000000244d90	mov	x0, sp
0000000000244d94	bl	__ZN12UndoResetterC1EP12DocumentBase
0000000000244d98	ldr	w23, [x19, #0x140]
0000000000244d9c	str	w24, [x19, #0x140]
0000000000244da0	strh	w21, [x19, #0x144]
0000000000244da4	cmp	w22, w20
0000000000244da8	b.eq	0x244db4
0000000000244dac	mov	x0, x19
0000000000244db0	bl	__ZN6CDAtom21RemoveUserStereoLabelEv
0000000000244db4	cmp	w20, #0x4
0000000000244db8	b.eq	0x244dc4
0000000000244dbc	cmp	w23, #0x4
0000000000244dc0	b.ne	0x244fb4
0000000000244dc4	mov	x0, x19
0000000000244dc8	bl	__ZNK8CDObject11GetFragmentEv
0000000000244dcc	cbz	x0, 0x245094
0000000000244dd0	mov	x0, x19
0000000000244dd4	bl	__ZNK8CDObject11GetFragmentEv
0000000000244dd8	add	x8, sp, #0x38
0000000000244ddc	stp	xzr, xzr, [sp, #0x40]
0000000000244de0	add	x24, x8, #0x8
0000000000244de4	str	x24, [sp, #0x38]
0000000000244de8	add	x21, sp, #0x20
0000000000244dec	add	x8, sp, #0x20
0000000000244df0	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
0000000000244df4	ldr	x27, [sp, #0x20]
0000000000244df8	add	x25, x21, #0x8
0000000000244dfc	cmp	x27, x25
0000000000244e00	b.eq	0x244f30
0000000000244e04	add	x26, sp, #0x1c
0000000000244e08	adrp	x21, 1078 ; 0x67a000
0000000000244e0c	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000244e10	ldr	x8, [x27, #0x20]
0000000000244e14	ldr	w9, [x8, #0x140]
0000000000244e18	cmp	w9, #0x4
0000000000244e1c	b.ne	0x244ef8
0000000000244e20	ldrsh	w8, [x8, #0x144]
0000000000244e24	str	w8, [sp, #0x1c]
0000000000244e28	str	x26, [sp, #0x58]
0000000000244e2c	add	x0, sp, #0x38
0000000000244e30	add	x1, sp, #0x1c
0000000000244e34	add	x3, sp, #0x58
0000000000244e38	add	x4, sp, #0x50
0000000000244e3c	mov	x2, x21
0000000000244e40	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP6CDAtomNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000244e44	mov	x22, x0
0000000000244e48	ldr	x8, [x0, #0x30]
0000000000244e4c	ldr	x9, [x0, #0x38]!
0000000000244e50	cmp	x8, x9
0000000000244e54	b.eq	0x244e68
0000000000244e58	ldr	x9, [x27, #0x20]
0000000000244e5c	str	x9, [x8], #0x8
0000000000244e60	str	x8, [x22, #0x30]
0000000000244e64	b	0x244ef8
0000000000244e68	add	x23, x22, #0x28
0000000000244e6c	ldr	x9, [x23]
0000000000244e70	sub	x8, x8, x9
0000000000244e74	asr	x28, x8, #3
0000000000244e78	add	x9, x28, #0x1
0000000000244e7c	lsr	x10, x9, #61
0000000000244e80	cbnz	x10, 0x245024
0000000000244e84	asr	x10, x8, #2
0000000000244e88	cmp	x10, x9
0000000000244e8c	csel	x9, x10, x9, hi
0000000000244e90	mov	x10, #0x7ffffffffffffff8
0000000000244e94	cmp	x8, x10
0000000000244e98	mov	x8, #0x1fffffffffffffff
0000000000244e9c	csel	x1, x9, x8, lo
0000000000244ea0	cbz	x1, 0x244eac
0000000000244ea4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000244ea8	b	0x244eb0
0000000000244eac	mov	x0, #0x0
0000000000244eb0	add	x9, x0, x28, lsl #3
0000000000244eb4	ldr	x8, [x27, #0x20]
0000000000244eb8	mov	x10, x9
0000000000244ebc	str	x8, [x10], #0x8
0000000000244ec0	ldp	x11, x8, [x22, #0x28]
0000000000244ec4	cmp	x8, x11
0000000000244ec8	b.eq	0x244ee0
0000000000244ecc	ldr	x12, [x8, #-0x8]!
0000000000244ed0	str	x12, [x9, #-0x8]!
0000000000244ed4	cmp	x8, x11
0000000000244ed8	b.ne	0x244ecc
0000000000244edc	ldr	x8, [x23]
0000000000244ee0	add	x11, x0, x1, lsl #3
0000000000244ee4	stp	x9, x10, [x22, #0x28]
0000000000244ee8	str	x11, [x22, #0x38]
0000000000244eec	cbz	x8, 0x244ef8
0000000000244ef0	mov	x0, x8
0000000000244ef4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000244ef8	ldr	x9, [x27, #0x8]
0000000000244efc	cbz	x9, 0x244f10
0000000000244f00	mov	x8, x9
0000000000244f04	ldr	x9, [x9]
0000000000244f08	cbnz	x9, 0x244f00
0000000000244f0c	b	0x244f24
0000000000244f10	ldr	x8, [x27, #0x10]
0000000000244f14	ldr	x9, [x8]
0000000000244f18	cmp	x9, x27
0000000000244f1c	mov	x27, x8
0000000000244f20	b.ne	0x244f10
0000000000244f24	mov	x27, x8
0000000000244f28	cmp	x8, x25
0000000000244f2c	b.ne	0x244e10
0000000000244f30	ldr	x1, [sp, #0x28]
0000000000244f34	add	x0, sp, #0x20
0000000000244f38	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000244f3c	ldr	x21, [sp, #0x38]
0000000000244f40	cmp	x21, x24
0000000000244f44	b.eq	0x244fa8
0000000000244f48	ldp	x23, x22, [x21, #0x28]
0000000000244f4c	sub	x8, x22, x23
0000000000244f50	cmp	x8, #0xf
0000000000244f54	ccmp	x23, x22, #0x4, ls
0000000000244f58	b.eq	0x244f70
0000000000244f5c	ldr	x0, [x23]
0000000000244f60	bl	__ZN6CDAtom21RemoveUserStereoLabelEv
0000000000244f64	add	x23, x23, #0x8
0000000000244f68	cmp	x23, x22
0000000000244f6c	b.ne	0x244f5c
0000000000244f70	ldr	x9, [x21, #0x8]
0000000000244f74	cbz	x9, 0x244f88
0000000000244f78	mov	x8, x9
0000000000244f7c	ldr	x9, [x9]
0000000000244f80	cbnz	x9, 0x244f78
0000000000244f84	b	0x244f9c
0000000000244f88	ldr	x8, [x21, #0x10]
0000000000244f8c	ldr	x9, [x8]
0000000000244f90	cmp	x9, x21
0000000000244f94	mov	x21, x8
0000000000244f98	b.ne	0x244f88
0000000000244f9c	mov	x21, x8
0000000000244fa0	cmp	x8, x24
0000000000244fa4	b.ne	0x244f48
0000000000244fa8	ldr	x1, [sp, #0x40]
0000000000244fac	add	x0, sp, #0x38
0000000000244fb0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP6CDAtomNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000244fb4	cmp	w20, #0x3
0000000000244fb8	b.ne	0x244fd4
0000000000244fbc	mov	x0, x19
0000000000244fc0	bl	__ZNK6CDAtom17GetStereoCategoryEv
0000000000244fc4	cmp	w0, #0x1
0000000000244fc8	b.ne	0x244fd4
0000000000244fcc	mov	x0, x19
0000000000244fd0	bl	__ZN6CDAtom29ManageImplicitUserStereoLabelEv
0000000000244fd4	mov	x0, x19
0000000000244fd8	bl	__ZN6CDAtom8ModifiedEv
0000000000244fdc	ldr	x8, [x19]
0000000000244fe0	ldr	x8, [x8, #0x348]
0000000000244fe4	mov	x0, x19
0000000000244fe8	blr	x8
0000000000244fec	mov	x0, sp
0000000000244ff0	bl	__ZN12UndoResetterD1Ev
0000000000244ff4	ldp	x29, x30, [sp, #0xb0]
0000000000244ff8	ldp	x20, x19, [sp, #0xa0]
0000000000244ffc	ldp	x22, x21, [sp, #0x90]
0000000000245000	ldp	x24, x23, [sp, #0x80]
0000000000245004	ldp	x26, x25, [sp, #0x70]
0000000000245008	ldp	x28, x27, [sp, #0x60]
000000000024500c	add	sp, sp, #0xc0
0000000000245010	ret
0000000000245014	sub	w9, w20, #0x2
0000000000245018	cmp	w9, #0x3
000000000024501c	b.hs	0x244d48
0000000000245020	b	0x244ff4
0000000000245024	mov	x0, x23
0000000000245028	bl	__ZNKSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000024502c	b	0x2450f4
0000000000245030	mov	w0, #0x20
0000000000245034	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000245038	mov	x20, x0
000000000024503c	adrp	x1, 993 ; 0x626000
0000000000245040	add	x1, x1, #0x23c ; literal pool for: "groupNumber == 0"
0000000000245044	add	x0, sp, #0x38
0000000000245048	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000024504c	adrp	x1, 992 ; 0x625000
0000000000245050	add	x1, x1, #0xde3 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDAtom.cpp"
0000000000245054	add	x0, sp, #0x20
0000000000245058	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000024505c	mov	w21, #0x1
0000000000245060	add	x1, sp, #0x38
; ... (truncated 103 instructions)
```

### `CDAtom::ResolveAtomLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned long, AtomLabelResolver&)`

- **符号原名**：`__ZN6CDAtom16ResolveAtomLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_mR17AtomLabelResolver`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：352 行

```asm
0000000000239bfc	stp	d9, d8, [sp, #-0x60]!
0000000000239c00	stp	x26, x25, [sp, #0x10]
0000000000239c04	stp	x24, x23, [sp, #0x20]
0000000000239c08	stp	x22, x21, [sp, #0x30]
0000000000239c0c	stp	x20, x19, [sp, #0x40]
0000000000239c10	stp	x29, x30, [sp, #0x50]
0000000000239c14	add	x29, sp, #0x50
0000000000239c18	sub	sp, sp, #0x4d0
0000000000239c1c	mov	x24, x4
0000000000239c20	mov	x21, x3
0000000000239c24	mov	x19, x0
0000000000239c28	ldr	w8, [x4]
0000000000239c2c	cmp	w8, #0x2
0000000000239c30	b.eq	0x239cf0
0000000000239c34	cmp	w8, #0x1
0000000000239c38	b.eq	0x239e40
0000000000239c3c	cbnz	w8, 0x23a060
0000000000239c40	mov	x20, x1
0000000000239c44	bl	__ZN17LocatableServiceTI15NicknameServiceE10GetServiceEv
0000000000239c48	ldr	x8, [x0]
0000000000239c4c	ldr	x8, [x8, #0x30]
0000000000239c50	mov	x1, x20
0000000000239c54	blr	x8
0000000000239c58	cbz	x0, 0x23a058
0000000000239c5c	mov	x20, x0
0000000000239c60	bl	__ZNK8Nickname10GetContentEv
0000000000239c64	cbz	x0, 0x23a058
0000000000239c68	ldr	x22, [x19, #0x70]
0000000000239c6c	mov	x0, x20
0000000000239c70	bl	__ZNK8Nickname10GetContentEv
0000000000239c74	mov	x23, x0
0000000000239c78	str	xzr, [sp, #0x268]
0000000000239c7c	str	xzr, [sp, #0x260]
0000000000239c80	str	xzr, [sp, #0x270]
0000000000239c84	adrp	x1, 987 ; 0x614000
0000000000239c88	add	x1, x1, #0xcff ; literal pool for: ""
0000000000239c8c	add	x0, sp, #0x8
0000000000239c90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000239c94	add	x5, sp, #0x260
0000000000239c98	add	x7, sp, #0x8
0000000000239c9c	mov	x0, x22
0000000000239ca0	mov	x1, x23
0000000000239ca4	mov	w2, #0x1
0000000000239ca8	mov	w3, #0x4
0000000000239cac	mov	x4, #0x0
0000000000239cb0	mov	x6, #0x0
0000000000239cb4	bl	__Z7ReadCDXP4PagePK11CDXDocument11CDXReadType15PastePreferencePNSt3__13mapIiP6CDAtomNS6_4lessIiEENS6_9allocatorINS6_4pairIKiS9_EEEEEERKN2cs15PointTemplate3DIdEEPbRKNS6_12basic_stringIcNS6_11char_traitsIcEENSC_IcEEEE
0000000000239cb8	ldrsb	w8, [sp, #0x1f]
0000000000239cbc	tbz	w8, #0x1f, 0x239cc8
0000000000239cc0	ldr	x0, [sp, #0x8]
0000000000239cc4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000239cc8	ldr	x22, [x19, #0x70]
0000000000239ccc	mov	x0, x20
0000000000239cd0	bl	__ZN8Nickname25GetContentAsAtomBondTableEv
0000000000239cd4	mov	x3, x0
0000000000239cd8	mov	x0, x19
0000000000239cdc	mov	x1, x22
0000000000239ce0	mov	x2, x21
0000000000239ce4	bl	__ZN6CDAtom28IntegrateIntoContractedLabelEP4PagemRK13AtomBondTable
0000000000239ce8	mov	w20, #0x1
0000000000239cec	b	0x23a0b4
0000000000239cf0	add	x8, sp, #0x260
0000000000239cf4	add	x0, x8, #0x8
0000000000239cf8	ldp	x22, x8, [x24, #0x8]
0000000000239cfc	str	x22, [sp, #0x260]
0000000000239d00	str	x8, [sp, #0x268]
0000000000239d04	cbz	x8, 0x239d14
0000000000239d08	add	x8, x8, #0x8
0000000000239d0c	mov	w9, #0x1
0000000000239d10	ldadd	w9, w8, [x8]
0000000000239d14	cmp	x22, #0x0
0000000000239d18	cset	w20, ne
0000000000239d1c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000239d20	cbz	x22, 0x23a068
0000000000239d24	ldr	x23, [x19, #0x70]
0000000000239d28	sub	x8, x29, #0x68
0000000000239d2c	add	x22, x8, #0x8
0000000000239d30	ldp	x25, x8, [x24, #0x8]
0000000000239d34	stp	x25, x8, [x29, #-0x68]
0000000000239d38	cbz	x8, 0x239d48
0000000000239d3c	add	x8, x8, #0x8
0000000000239d40	mov	w9, #0x1
0000000000239d44	ldadd	w9, w8, [x8]
0000000000239d48	str	xzr, [sp, #0x268]
0000000000239d4c	str	xzr, [sp, #0x260]
0000000000239d50	str	xzr, [sp, #0x270]
0000000000239d54	adrp	x1, 987 ; 0x614000
0000000000239d58	add	x1, x1, #0xcff ; literal pool for: ""
0000000000239d5c	add	x0, sp, #0x8
0000000000239d60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000239d64	add	x5, sp, #0x260
0000000000239d68	add	x7, sp, #0x8
0000000000239d6c	mov	x0, x23
0000000000239d70	mov	x1, x25
0000000000239d74	mov	w2, #0x1
0000000000239d78	mov	w3, #0x4
0000000000239d7c	mov	x4, #0x0
0000000000239d80	mov	x6, #0x0
0000000000239d84	bl	__Z7ReadCDXP4PagePK11CDXDocument11CDXReadType15PastePreferencePNSt3__13mapIiP6CDAtomNS6_4lessIiEENS6_9allocatorINS6_4pairIKiS9_EEEEEERKN2cs15PointTemplate3DIdEEPbRKNS6_12basic_stringIcNS6_11char_traitsIcEENSC_IcEEEE
0000000000239d88	ldrsb	w8, [sp, #0x1f]
0000000000239d8c	tbz	w8, #0x1f, 0x239d98
0000000000239d90	ldr	x0, [sp, #0x8]
0000000000239d94	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000239d98	mov	x0, x22
0000000000239d9c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000239da0	ldr	x1, [x19, #0x70]
0000000000239da4	ldr	x3, [x1, #0xd8]
0000000000239da8	add	x0, sp, #0x260
0000000000239dac	mov	x2, x21
0000000000239db0	mov	w4, #0x0
0000000000239db4	bl	__ZN14CdSetSelectionC1EPK4Pagemmb
0000000000239db8	add	x0, sp, #0x260
0000000000239dbc	bl	__Z20ConvertAromaticRingsRK11CdSelection
0000000000239dc0	ldr	x1, [x19, #0x70]
0000000000239dc4	ldr	x3, [x1, #0xd8]
0000000000239dc8	add	x0, sp, #0x8
0000000000239dcc	mov	x2, x21
0000000000239dd0	mov	w4, #0x0
0000000000239dd4	bl	__ZN14CdSetSelectionC1EPK4Pagemmb
0000000000239dd8	ldr	x22, [x19, #0x70]
0000000000239ddc	add	x0, sp, #0x8
0000000000239de0	bl	__ZNK11CdSelection23GetDerivedAtomBondTableEv
0000000000239de4	mov	x3, x0
0000000000239de8	mov	x0, x19
0000000000239dec	mov	x1, x22
0000000000239df0	mov	x2, x21
0000000000239df4	bl	__ZN6CDAtom28IntegrateIntoContractedLabelEP4PagemRK13AtomBondTable
0000000000239df8	adrp	x8, 1094 ; 0x67f000
0000000000239dfc	add	x8, x8, #0x120
0000000000239e00	add	x21, x8, #0x10
0000000000239e04	str	x21, [sp, #0x8]
0000000000239e08	add	x8, sp, #0x8
0000000000239e0c	add	x0, x8, #0x238
0000000000239e10	ldr	x1, [sp, #0x248]
0000000000239e14	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000239e18	add	x0, sp, #0x8
0000000000239e1c	bl	__ZN11CdSelectionD2Ev
0000000000239e20	str	x21, [sp, #0x260]
0000000000239e24	add	x8, sp, #0x260
0000000000239e28	add	x0, x8, #0x238
0000000000239e2c	ldr	x1, [sp, #0x4a0]
0000000000239e30	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000239e34	add	x0, sp, #0x260
0000000000239e38	bl	__ZN11CdSelectionD2Ev
0000000000239e3c	b	0x23a070
0000000000239e40	sub	x8, x29, #0x68
0000000000239e44	add	x22, x8, #0x8
0000000000239e48	ldp	x23, x8, [x24, #0x8]
0000000000239e4c	stp	x23, x8, [x29, #-0x68]
0000000000239e50	cbz	x8, 0x239e60
0000000000239e54	add	x8, x8, #0x8
0000000000239e58	mov	w9, #0x1
0000000000239e5c	ldadd	w9, w8, [x8]
0000000000239e60	cmp	x23, #0x0
0000000000239e64	cset	w20, ne
0000000000239e68	cbz	x23, 0x23a08c
0000000000239e6c	ldr	x24, [x19, #0x70]
0000000000239e70	str	xzr, [sp, #0x268]
0000000000239e74	str	xzr, [sp, #0x260]
0000000000239e78	str	xzr, [sp, #0x270]
0000000000239e7c	adrp	x1, 987 ; 0x614000
0000000000239e80	add	x1, x1, #0xcff ; literal pool for: ""
0000000000239e84	add	x0, sp, #0x8
0000000000239e88	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000239e8c	add	x5, sp, #0x260
0000000000239e90	add	x7, sp, #0x8
0000000000239e94	mov	x0, x24
0000000000239e98	mov	x1, x23
0000000000239e9c	mov	w2, #0x1
0000000000239ea0	mov	w3, #0x4
0000000000239ea4	mov	x4, #0x0
0000000000239ea8	mov	x6, #0x0
0000000000239eac	bl	__Z7ReadCDXP4PagePK11CDXDocument11CDXReadType15PastePreferencePNSt3__13mapIiP6CDAtomNS6_4lessIiEENS6_9allocatorINS6_4pairIKiS9_EEEEEERKN2cs15PointTemplate3DIdEEPbRKNS6_12basic_stringIcNS6_11char_traitsIcEENSC_IcEEEE
0000000000239eb0	ldrsb	w8, [sp, #0x1f]
0000000000239eb4	tbz	w8, #0x1f, 0x239ec0
0000000000239eb8	ldr	x0, [sp, #0x8]
0000000000239ebc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000239ec0	ldr	x1, [x19, #0x70]
0000000000239ec4	ldr	x3, [x1, #0xd8]
0000000000239ec8	add	x0, sp, #0x260
0000000000239ecc	mov	x2, x21
0000000000239ed0	mov	w4, #0x0
0000000000239ed4	bl	__ZN14CdSetSelectionC1EPK4Pagemmb
0000000000239ed8	ldr	x8, [sp, #0x260]
0000000000239edc	ldr	x8, [x8, #0xf0]
0000000000239ee0	add	x0, sp, #0x260
0000000000239ee4	blr	x8
0000000000239ee8	ldr	x8, [sp, #0x288]
0000000000239eec	ldr	x8, [x8, #0x10]
0000000000239ef0	cbz	x8, 0x239f90
0000000000239ef4	ldr	x8, [x19]
0000000000239ef8	ldr	x8, [x8, #0x50]
0000000000239efc	mov	x0, x19
0000000000239f00	mov	w1, #0x805
0000000000239f04	blr	x8
0000000000239f08	bl	__ZNK9CDVariant8AsDoubleEv
0000000000239f0c	fmov	d8, d0
0000000000239f10	add	x24, sp, #0x260
0000000000239f14	add	x0, sp, #0x260
0000000000239f18	bl	__ZNK11CdSelection14FindMedianBondEv
0000000000239f1c	fdiv	d0, d8, d0
0000000000239f20	movi	d1, #0000000000000000
0000000000239f24	fmul	d1, d0, d1
0000000000239f28	stp	d0, d1, [sp, #0x8]
0000000000239f2c	stp	d1, d0, [sp, #0x18]
0000000000239f30	stp	d1, d1, [sp, #0x28]
0000000000239f34	ldr	x25, [sp, #0x498]
0000000000239f38	add	x24, x24, #0x240
0000000000239f3c	cmp	x25, x24
0000000000239f40	b.eq	0x239f90
0000000000239f44	ldr	x0, [x25, #0x20]
0000000000239f48	ldr	x8, [x0]
0000000000239f4c	ldr	x8, [x8, #0x2e0]
0000000000239f50	add	x1, sp, #0x8
0000000000239f54	blr	x8
0000000000239f58	ldr	x9, [x25, #0x8]
0000000000239f5c	cbz	x9, 0x239f70
0000000000239f60	mov	x8, x9
0000000000239f64	ldr	x9, [x9]
0000000000239f68	cbnz	x9, 0x239f60
0000000000239f6c	b	0x239f84
0000000000239f70	ldr	x8, [x25, #0x10]
0000000000239f74	ldr	x9, [x8]
0000000000239f78	cmp	x9, x25
0000000000239f7c	mov	x25, x8
0000000000239f80	b.ne	0x239f70
0000000000239f84	mov	x25, x8
0000000000239f88	cmp	x8, x24
0000000000239f8c	b.ne	0x239f44
0000000000239f90	ldr	w8, [x19, #0x138]
0000000000239f94	sub	w8, w8, #0x7
0000000000239f98	cmp	w8, #0x1
0000000000239f9c	b.hi	0x239fac
0000000000239fa0	add	x8, sp, #0x260
0000000000239fa4	add	x0, x8, #0x238
0000000000239fa8	bl	__ZN6CDAtom35AdjustMonomerForSenseStrandSequenceERK11CDObjectSetI8CDObjectE
0000000000239fac	ldr	x24, [x19, #0x70]
0000000000239fb0	add	x8, sp, #0x8
0000000000239fb4	mov	x0, x23
0000000000239fb8	bl	__Z27GetAtomBondTableForDocumentRK11CDXDocument
0000000000239fbc	add	x23, sp, #0x8
0000000000239fc0	add	x3, sp, #0x8
0000000000239fc4	mov	x0, x19
0000000000239fc8	mov	x1, x24
0000000000239fcc	mov	x2, x21
0000000000239fd0	bl	__ZN6CDAtom28IntegrateIntoContractedLabelEP4PagemRK13AtomBondTable
0000000000239fd4	add	x21, x23, #0x60
0000000000239fd8	add	x0, x23, #0x78
0000000000239fdc	ldr	x1, [sp, #0x88]
0000000000239fe0	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
; ... (truncated 102 instructions)
```

### `CDAtom::IsTerminus() const`

- **符号原名**：`__ZNK6CDAtom10IsTerminusEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：283 行

```asm
00000000002348b4	sub	sp, sp, #0x60
00000000002348b8	stp	x24, x23, [sp, #0x20]
00000000002348bc	stp	x22, x21, [sp, #0x30]
00000000002348c0	stp	x20, x19, [sp, #0x40]
00000000002348c4	stp	x29, x30, [sp, #0x50]
00000000002348c8	add	x29, sp, #0x50
00000000002348cc	ldp	x9, x8, [x0, #0x148]
00000000002348d0	sub	x8, x8, x9
00000000002348d4	cmp	x8, #0x8
00000000002348d8	b.ne	0x2348f8
00000000002348dc	mov	x21, x0
00000000002348e0	ldr	w8, [x0, #0x138]
00000000002348e4	cmp	w8, #0xc
00000000002348e8	b.eq	0x2348f8
00000000002348ec	mov	x0, x21
00000000002348f0	bl	__ZNK6CDAtom13IsHELMMonomerEv
00000000002348f4	tbz	w0, #0x0, 0x234918
00000000002348f8	mov	w21, #0x0
00000000002348fc	mov	x0, x21
0000000000234900	ldp	x29, x30, [sp, #0x50]
0000000000234904	ldp	x20, x19, [sp, #0x40]
0000000000234908	ldp	x22, x21, [sp, #0x30]
000000000023490c	ldp	x24, x23, [sp, #0x20]
0000000000234910	add	sp, sp, #0x60
0000000000234914	ret
0000000000234918	ldr	w8, [x21, #0x138]
000000000023491c	cmp	w8, #0x9
0000000000234920	b.ne	0x23492c
0000000000234924	mov	w21, #0x1
0000000000234928	b	0x2348fc
000000000023492c	ldr	x8, [x21, #0xf8]
0000000000234930	cbz	x8, 0x234984
0000000000234934	ldrsb	w9, [x8, #0x107]
0000000000234938	tbnz	w9, #0x1f, 0x234948
000000000023493c	and	x9, x9, #0xff
0000000000234940	cbnz	x9, 0x234950
0000000000234944	b	0x234984
0000000000234948	ldr	x9, [x8, #0xf8]
000000000023494c	cbz	x9, 0x234984
0000000000234950	ldr	x0, [x8, #0x1b0]
0000000000234954	cbz	x0, 0x234984
0000000000234958	bl	__ZN11LabelParser19GetContractedParserEv
000000000023495c	cbz	x0, 0x234984
0000000000234960	mov	x8, sp
0000000000234964	bl	__ZNK21LabelParserContracted19GetAttachmentPointsEv
0000000000234968	ldp	x0, x8, [sp]
000000000023496c	sub	x19, x8, x0
0000000000234970	cbz	x0, 0x23497c
0000000000234974	str	x0, [sp, #0x8]
0000000000234978	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023497c	cmp	x19, #0x8
0000000000234980	b.hi	0x2348f8
0000000000234984	ldr	x8, [x21, #0x148]
0000000000234988	ldr	x20, [x8]
000000000023498c	ldr	w8, [x20, #0x10c]
0000000000234990	cmp	w8, #0x1
0000000000234994	b.ne	0x2348f8
0000000000234998	ldp	x8, x9, [x20, #0xf0]
000000000023499c	cmp	x9, x21
00000000002349a0	csel	x10, x8, xzr, eq
00000000002349a4	cmp	x8, x21
00000000002349a8	csel	x19, x9, x10, eq
00000000002349ac	mov	x0, x19
00000000002349b0	bl	__ZNK6CDAtom13IsHELMMonomerEv
00000000002349b4	cbz	w0, 0x2349f8
00000000002349b8	mov	x0, x19
00000000002349bc	bl	__ZNK6CDAtom18GetHELMMonomerTypeEv
00000000002349c0	cmp	w0, #0x4
00000000002349c4	b.eq	0x2348f8
00000000002349c8	mov	w21, #0x1
00000000002349cc	mov	x0, x19
00000000002349d0	mov	w1, #0x1
00000000002349d4	bl	__ZNK6CDAtom30GetExternalBondByAttachmentNumEj
00000000002349d8	cmp	x20, x0
00000000002349dc	b.eq	0x2348fc
00000000002349e0	mov	x0, x19
00000000002349e4	mov	w1, #0x2
00000000002349e8	bl	__ZNK6CDAtom30GetExternalBondByAttachmentNumEj
00000000002349ec	cmp	x20, x0
00000000002349f0	b.ne	0x2348f8
00000000002349f4	b	0x234924
00000000002349f8	mov	x0, x21
00000000002349fc	bl	__ZNK6CDAtom18GetExpandedResidueEv
0000000000234a00	cbz	x0, 0x234a7c
0000000000234a04	mov	x0, x21
0000000000234a08	bl	__ZNK6CDAtom18GetExpandedResidueEv
0000000000234a0c	ldr	x8, [x0, #0x20]
0000000000234a10	cmp	x8, #0x2
0000000000234a14	b.lo	0x234924
0000000000234a18	mov	x20, x0
0000000000234a1c	str	x19, [sp]
0000000000234a20	cbz	x19, 0x234a3c
0000000000234a24	add	x0, x20, #0x10
0000000000234a28	mov	x1, sp
0000000000234a2c	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000234a30	add	x8, x20, #0x18
0000000000234a34	cmp	x8, x0
0000000000234a38	b.ne	0x2348f8
0000000000234a3c	ldr	x8, [x21, #0x70]
0000000000234a40	ldr	x8, [x8, #0x8]
0000000000234a44	ldr	x0, [x8, #0x260]
0000000000234a48	mov	x8, sp
0000000000234a4c	mov	x1, x20
0000000000234a50	bl	__ZN15SequenceHandler19FindResidueEndAtomsEP18CDChemicalProperty
0000000000234a54	str	x19, [sp, #0x18]
0000000000234a58	cbz	x19, 0x234c84
0000000000234a5c	mov	x19, sp
0000000000234a60	mov	x0, sp
0000000000234a64	add	x1, sp, #0x18
0000000000234a68	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000234a6c	add	x8, x19, #0x8
0000000000234a70	cmp	x8, x0
0000000000234a74	cset	w21, ne
0000000000234a78	b	0x234c88
0000000000234a7c	ldr	x8, [x21, #0xf8]
0000000000234a80	cbz	x8, 0x234ac8
0000000000234a84	ldrsb	w9, [x8, #0x107]
0000000000234a88	tbnz	w9, #0x1f, 0x234a94
0000000000234a8c	and	x9, x9, #0xff
0000000000234a90	b	0x234a98
0000000000234a94	ldr	x9, [x8, #0xf8]
0000000000234a98	cbz	x9, 0x234ac8
0000000000234a9c	add	x0, x8, #0xf0
0000000000234aa0	adrp	x1, 1010 ; 0x626000
0000000000234aa4	add	x1, x1, #0x1a2 ; literal pool for: "3'"
0000000000234aa8	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000234aac	tbnz	w0, #0x0, 0x234924
0000000000234ab0	ldr	x8, [x21, #0xf8]
0000000000234ab4	add	x0, x8, #0xf0
0000000000234ab8	adrp	x1, 1010 ; 0x626000
0000000000234abc	add	x1, x1, #0x1a5 ; literal pool for: "5'"
0000000000234ac0	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000234ac4	tbnz	w0, #0x0, 0x234924
0000000000234ac8	ldp	x21, x8, [x19, #0x148]
0000000000234acc	sub	x9, x8, x21
0000000000234ad0	cmp	x9, #0x11
0000000000234ad4	ccmp	x21, x8, #0x4, hs
0000000000234ad8	b.eq	0x234b28
0000000000234adc	mov	w22, #0x0
0000000000234ae0	ldr	x8, [x21]
0000000000234ae4	ldp	x9, x8, [x8, #0xf0]
0000000000234ae8	cmp	x8, x19
0000000000234aec	csel	x10, x9, xzr, eq
0000000000234af0	cmp	x9, x19
0000000000234af4	csel	x0, x8, x10, eq
0000000000234af8	bl	__ZNK6CDAtom9IsResidueEv
0000000000234afc	cbz	w0, 0x234b10
0000000000234b00	ldr	x0, [x21]
0000000000234b04	bl	__ZNK6CDBond15GetConnectivityEv
0000000000234b08	cmp	w0, #0x2
0000000000234b0c	cinc	w22, w22, ne
0000000000234b10	add	x21, x21, #0x8
0000000000234b14	ldr	x8, [x19, #0x150]
0000000000234b18	cmp	x21, x8
0000000000234b1c	b.ne	0x234ae0
0000000000234b20	cmp	w22, #0x1
0000000000234b24	b.gt	0x2348f8
0000000000234b28	mov	x0, x19
0000000000234b2c	bl	__ZNK6CDAtom18GetExpandedResidueEv
0000000000234b30	cbz	x0, 0x234bac
0000000000234b34	mov	x0, x19
0000000000234b38	bl	__ZNK6CDAtom18GetExpandedResidueEv
0000000000234b3c	ldp	x23, x8, [x19, #0x148]
0000000000234b40	cmp	x23, x8
0000000000234b44	b.eq	0x234c10
0000000000234b48	mov	x21, x0
0000000000234b4c	ldr	x8, [x23]
0000000000234b50	cmp	x8, x20
0000000000234b54	b.eq	0x234b98
0000000000234b58	ldp	x9, x8, [x8, #0xf0]
0000000000234b5c	cmp	x8, x19
0000000000234b60	csel	x10, x9, xzr, eq
0000000000234b64	cmp	x9, x19
0000000000234b68	csel	x22, x8, x10, eq
0000000000234b6c	mov	x0, x22
0000000000234b70	bl	__ZNK6CDAtom18GetExpandedResidueEv
0000000000234b74	cbz	x0, 0x234b98
0000000000234b78	mov	x0, x22
0000000000234b7c	bl	__ZNK6CDAtom18GetExpandedResidueEv
0000000000234b80	cmp	x0, x21
0000000000234b84	b.eq	0x234b98
0000000000234b88	ldr	x0, [x23]
0000000000234b8c	bl	__ZNK6CDBond15GetConnectivityEv
0000000000234b90	cmp	w0, #0x2
0000000000234b94	b.ne	0x2348f8
0000000000234b98	add	x23, x23, #0x8
0000000000234b9c	ldr	x8, [x19, #0x150]
0000000000234ba0	cmp	x23, x8
0000000000234ba4	b.ne	0x234b4c
0000000000234ba8	b	0x234c10
0000000000234bac	mov	x0, x19
0000000000234bb0	bl	__ZNK6CDAtom9IsResidueEv
0000000000234bb4	cbz	w0, 0x234c10
0000000000234bb8	mov	x0, x19
0000000000234bbc	mov	x1, x20
0000000000234bc0	bl	__ZNK6CDAtom30GetInternalAtomForExternalBondEPK6CDBond
0000000000234bc4	ldp	x22, x8, [x19, #0x148]
0000000000234bc8	cmp	x22, x8
0000000000234bcc	b.eq	0x234c10
0000000000234bd0	mov	x21, x0
0000000000234bd4	ldr	x1, [x22]
0000000000234bd8	cmp	x1, x20
0000000000234bdc	b.eq	0x234c00
0000000000234be0	mov	x0, x19
0000000000234be4	bl	__ZNK6CDAtom30GetInternalAtomForExternalBondEPK6CDBond
0000000000234be8	cmp	x0, x21
0000000000234bec	b.ne	0x234c00
0000000000234bf0	ldr	x0, [x22]
0000000000234bf4	bl	__ZNK6CDBond15GetConnectivityEv
0000000000234bf8	cmp	w0, #0x2
0000000000234bfc	b.ne	0x2348f8
0000000000234c00	add	x22, x22, #0x8
0000000000234c04	ldr	x8, [x19, #0x150]
0000000000234c08	cmp	x22, x8
0000000000234c0c	b.ne	0x234bd4
0000000000234c10	mov	x0, x19
0000000000234c14	mov	x1, x20
0000000000234c18	bl	__ZNK6CDAtom30GetInternalAtomForExternalBondEPK6CDBond
0000000000234c1c	mov	x20, x0
0000000000234c20	mov	x0, x19
0000000000234c24	bl	__ZNK6CDAtom9IsPeptideEv
0000000000234c28	cbz	w0, 0x234c4c
0000000000234c2c	cbz	x20, 0x2348f8
0000000000234c30	mov	x0, x20
0000000000234c34	bl	__ZNK6CDAtom10IsCarbonylEv
0000000000234c38	tbnz	w0, #0x0, 0x234924
0000000000234c3c	mov	w21, #0x1
0000000000234c40	mov	x0, x20
0000000000234c44	mov	w1, #0x7
0000000000234c48	b	0x234c74
0000000000234c4c	mov	x0, x19
0000000000234c50	bl	__ZNK6CDAtom12IsNucleotideEv
0000000000234c54	cbz	w0, 0x234c98
0000000000234c58	cbz	x20, 0x2348f8
0000000000234c5c	mov	x0, x20
0000000000234c60	bl	__ZNK6CDAtom11IsPhosphateEv
0000000000234c64	tbnz	w0, #0x0, 0x234924
0000000000234c68	mov	w21, #0x1
0000000000234c6c	mov	x0, x20
0000000000234c70	mov	w1, #0x8
0000000000234c74	mov	w2, #0x1
0000000000234c78	bl	__ZNK6CDAtom9IsElementEib
0000000000234c7c	tbz	w0, #0x0, 0x2348f8
0000000000234c80	b	0x2348fc
0000000000234c84	mov	w21, #0x0
0000000000234c88	ldr	x1, [sp, #0x8]
0000000000234c8c	mov	x0, sp
0000000000234c90	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000234c94	b	0x2348fc
0000000000234c98	mov	x0, x19
; ... (truncated 33 instructions)
```

### `CDAtom::IsNucleotide() const`

- **符号原名**：`__ZNK6CDAtom12IsNucleotideEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：278 行

```asm
00000000002383e8	sub	sp, sp, #0x150
00000000002383ec	stp	x26, x25, [sp, #0x100]
00000000002383f0	stp	x24, x23, [sp, #0x110]
00000000002383f4	stp	x22, x21, [sp, #0x120]
00000000002383f8	stp	x20, x19, [sp, #0x130]
00000000002383fc	stp	x29, x30, [sp, #0x140]
0000000000238400	add	x29, sp, #0x140
0000000000238404	mov	x19, x0
0000000000238408	ldr	w8, [x0, #0x138]
000000000023840c	mov	w0, #0x1
0000000000238410	cmp	w8, #0xb
0000000000238414	lsl	w8, w0, w8
0000000000238418	mov	w9, #0x980
000000000023841c	and	w8, w8, w9
0000000000238420	ccmp	w8, #0x0, #0x4, ls
0000000000238424	b.ne	0x238708
0000000000238428	ldr	x8, [x19, #0xf8]
000000000023842c	cbz	x8, 0x238704
0000000000238430	ldrsb	w9, [x8, #0x107]
0000000000238434	tbnz	w9, #0x1f, 0x238444
0000000000238438	and	x9, x9, #0xff
000000000023843c	cbnz	x9, 0x23844c
0000000000238440	b	0x238704
0000000000238444	ldr	x9, [x8, #0xf8]
0000000000238448	cbz	x9, 0x238704
000000000023844c	ldr	x21, [x8, #0x1b0]
0000000000238450	cbz	x21, 0x238704
0000000000238454	adrp	x22, 1124 ; 0x69c000
0000000000238458	add	x22, x22, #0x570
000000000023845c	adrp	x2, 1124 ; 0x69c000
0000000000238460	add	x2, x2, #0x628
0000000000238464	mov	x0, x21
0000000000238468	mov	x1, x22
000000000023846c	mov	x3, #0x0
0000000000238470	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000238474	mov	x20, x0
0000000000238478	adrp	x2, 1124 ; 0x69c000
000000000023847c	add	x2, x2, #0x610
0000000000238480	mov	x0, x21
0000000000238484	mov	x1, x22
0000000000238488	mov	x3, #0x0
000000000023848c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000238490	cbz	x20, 0x238550
0000000000238494	mov	x8, sp
0000000000238498	mov	x0, x20
000000000023849c	bl	__ZNK21LabelParserContracted19GetAttachmentPointsEv
00000000002384a0	ldp	x24, x8, [sp]
00000000002384a4	cmp	x24, x8
00000000002384a8	b.eq	0x2385a4
00000000002384ac	mov	w22, #0x0
00000000002384b0	mov	w23, #0x0
00000000002384b4	ldr	x8, [x24]
00000000002384b8	ldr	x9, [x8, #0x148]
00000000002384bc	ldr	x9, [x9]
00000000002384c0	ldp	x10, x9, [x9, #0xf0]
00000000002384c4	cmp	x9, x8
00000000002384c8	csel	x11, x10, xzr, eq
00000000002384cc	cmp	x10, x8
00000000002384d0	csel	x21, x9, x11, eq
00000000002384d4	ldr	x8, [x21, #0xf8]
00000000002384d8	cbz	x8, 0x238520
00000000002384dc	ldrsb	w9, [x8, #0x107]
00000000002384e0	tbnz	w9, #0x1f, 0x2384f0
00000000002384e4	and	x8, x9, #0xff
00000000002384e8	cbnz	x8, 0x2384f8
00000000002384ec	b	0x238520
00000000002384f0	ldr	x8, [x8, #0xf8]
00000000002384f4	cbz	x8, 0x238520
00000000002384f8	mov	x0, x21
00000000002384fc	bl	__ZNK6CDAtom11IsPhosphateEv
0000000000238500	cbz	w0, 0x23850c
0000000000238504	add	w22, w22, #0x1
0000000000238508	b	0x238520
000000000023850c	mov	x0, x21
0000000000238510	mov	w1, #0x8
0000000000238514	mov	w2, #0x1
0000000000238518	bl	__ZNK6CDAtom9IsElementEib
000000000023851c	add	w23, w23, w0
0000000000238520	add	x24, x24, #0x8
0000000000238524	ldr	x8, [sp, #0x8]
0000000000238528	cmp	x24, x8
000000000023852c	b.ne	0x2384b4
0000000000238530	cmp	w22, #0x1
0000000000238534	b.lt	0x2385ac
0000000000238538	cmp	w23, #0x0
000000000023853c	b.le	0x2385ac
0000000000238540	mov	w20, #0x0
0000000000238544	mov	w8, #0xb
0000000000238548	str	w8, [x19, #0x138]
000000000023854c	b	0x2386f0
0000000000238550	mov	x21, x0
0000000000238554	cbz	x0, 0x238704
0000000000238558	ldrb	w8, [x21, #0x38]
000000000023855c	cbnz	w8, 0x238570
0000000000238560	ldr	x8, [x21]
0000000000238564	ldr	x8, [x8, #0x10]
0000000000238568	mov	x0, x21
000000000023856c	blr	x8
0000000000238570	ldp	x9, x8, [x21, #0x8]
0000000000238574	sub	x8, x8, x9
0000000000238578	asr	x8, x8, #4
000000000023857c	mov	x9, #0x4ec5
0000000000238580	movk	x9, #0xc4ec, lsl #16
0000000000238584	movk	x9, #0xec4e, lsl #32
0000000000238588	movk	x9, #0x4ec4, lsl #48
000000000023858c	mul	x20, x8, x9
0000000000238590	cmp	x20, #0xa
0000000000238594	b.hs	0x23872c
0000000000238598	cmp	x20, #0x9
000000000023859c	cset	w0, hi
00000000002385a0	b	0x238708
00000000002385a4	mov	w22, #0x0
00000000002385a8	mov	w23, #0x0
00000000002385ac	ldp	x9, x8, [x19, #0x148]
00000000002385b0	sub	x8, x8, x9
00000000002385b4	add	w9, w22, w23
00000000002385b8	cmp	x8, #0x8
00000000002385bc	ccmp	w9, #0x1, #0x0, eq
00000000002385c0	b.ne	0x2386ec
00000000002385c4	sub	x8, x29, #0x58
00000000002385c8	stp	xzr, xzr, [x29, #-0x50]
00000000002385cc	add	x21, x8, #0x8
00000000002385d0	stur	x21, [x29, #-0x58]
00000000002385d4	sub	x8, x29, #0x70
00000000002385d8	mov	x0, x20
00000000002385dc	bl	__ZNK21LabelParserContracted10GetObjectsEv
00000000002385e0	sub	x0, x29, #0x58
00000000002385e4	sub	x1, x29, #0x70
00000000002385e8	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
00000000002385ec	ldur	x1, [x29, #-0x68]
00000000002385f0	sub	x0, x29, #0x70
00000000002385f4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002385f8	ldur	x10, [x29, #-0x58]
00000000002385fc	cmp	x10, x21
0000000000238600	b.eq	0x2386e0
0000000000238604	mov	w8, #0x2735
0000000000238608	mov	w9, #0x2733
000000000023860c	ldr	x11, [x10, #0x20]
0000000000238610	ldr	x12, [x11, #0xf8]
0000000000238614	cbz	x12, 0x238694
0000000000238618	ldrsb	w13, [x12, #0x107]
000000000023861c	and	w11, w13, #0xff
0000000000238620	tbnz	w13, #0x1f, 0x238638
0000000000238624	cbz	w11, 0x238694
0000000000238628	cmp	w11, #0x2
000000000023862c	b.ne	0x238664
0000000000238630	add	x13, x12, #0xf0
0000000000238634	b	0x23864c
0000000000238638	ldr	x13, [x12, #0xf8]
000000000023863c	cbz	x13, 0x23865c
0000000000238640	cmp	x13, #0x2
0000000000238644	b.ne	0x23866c
0000000000238648	ldr	x13, [x12, #0xf0]
000000000023864c	ldrh	w13, [x13]
0000000000238650	cmp	w13, w9
0000000000238654	ccmp	w22, #0x1, #0x0, eq
0000000000238658	b.eq	0x2387e0
000000000023865c	tbnz	w11, #0x7, 0x23866c
0000000000238660	cbz	w11, 0x238694
0000000000238664	add	x12, x12, #0xf0
0000000000238668	b	0x23867c
000000000023866c	ldr	x13, [x12, #0xf8]
0000000000238670	cbz	x13, 0x238694
0000000000238674	add	x12, x12, #0xf0
0000000000238678	tbnz	w11, #0x7, 0x2386d0
000000000023867c	cmp	w11, #0x2
0000000000238680	b.ne	0x238694
0000000000238684	ldrh	w11, [x12]
0000000000238688	cmp	w11, w8
000000000023868c	ccmp	w23, #0x1, #0x0, eq
0000000000238690	b.eq	0x2387e0
0000000000238694	ldr	x12, [x10, #0x8]
0000000000238698	cbz	x12, 0x2386ac
000000000023869c	mov	x11, x12
00000000002386a0	ldr	x12, [x12]
00000000002386a4	cbnz	x12, 0x23869c
00000000002386a8	b	0x2386c0
00000000002386ac	ldr	x11, [x10, #0x10]
00000000002386b0	ldr	x12, [x11]
00000000002386b4	cmp	x12, x10
00000000002386b8	mov	x10, x11
00000000002386bc	b.ne	0x2386ac
00000000002386c0	mov	x10, x11
00000000002386c4	cmp	x11, x21
00000000002386c8	b.ne	0x23860c
00000000002386cc	b	0x2386e0
00000000002386d0	cmp	x13, #0x2
00000000002386d4	b.ne	0x238694
00000000002386d8	ldr	x12, [x12]
00000000002386dc	b	0x238684
00000000002386e0	ldur	x1, [x29, #-0x50]
00000000002386e4	sub	x0, x29, #0x58
00000000002386e8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002386ec	mov	w20, #0x1
00000000002386f0	ldr	x0, [sp]
00000000002386f4	cbz	x0, 0x238700
00000000002386f8	str	x0, [sp, #0x8]
00000000002386fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000238700	tbz	w20, #0x0, 0x238724
0000000000238704	mov	w0, #0x0
0000000000238708	ldp	x29, x30, [sp, #0x140]
000000000023870c	ldp	x20, x19, [sp, #0x130]
0000000000238710	ldp	x22, x21, [sp, #0x120]
0000000000238714	ldp	x24, x23, [sp, #0x110]
0000000000238718	ldp	x26, x25, [sp, #0x100]
000000000023871c	add	sp, sp, #0x150
0000000000238720	ret
0000000000238724	mov	w0, #0x1
0000000000238728	b	0x238708
000000000023872c	ldp	x22, x8, [x21, #0x20]
0000000000238730	cmp	x22, x8
0000000000238734	b.eq	0x238704
0000000000238738	mov	w23, #0x0
000000000023873c	mov	w24, #0x0
0000000000238740	mov	x8, sp
0000000000238744	add	x19, x8, #0x60
0000000000238748	mov	w25, #0xd0
000000000023874c	ldrsh	w8, [x22]
0000000000238750	tbz	w8, #0x1f, 0x2387b8
0000000000238754	ldrsh	x8, [x22, #0x2]
0000000000238758	ldr	x9, [x21, #0x8]
000000000023875c	smaddl	x1, w8, w25, x9
0000000000238760	mov	x0, sp
0000000000238764	bl	__ZN12AtomTabEntryC2ERKS_
0000000000238768	ldrh	w8, [sp, #0x18]
000000000023876c	cmp	w8, #0xf
0000000000238770	cinc	w9, w23, eq
0000000000238774	cmp	w8, #0x8
0000000000238778	csel	w23, w23, w9, eq
000000000023877c	cinc	w24, w24, eq
0000000000238780	ldr	x0, [sp, #0xb8]
0000000000238784	cbz	x0, 0x238790
0000000000238788	str	x0, [sp, #0xc0]
000000000023878c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000238790	mov	x0, x19
0000000000238794	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
0000000000238798	ldr	x0, [sp, #0x38]
000000000023879c	cbz	x0, 0x2387a8
00000000002387a0	str	x0, [sp, #0x40]
00000000002387a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002387a8	ldrsb	w8, [sp, #0x17]
00000000002387ac	tbz	w8, #0x1f, 0x2387b8
00000000002387b0	ldr	x0, [sp]
00000000002387b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002387b8	cmp	w23, #0x1
00000000002387bc	b.lt	0x2387c8
00000000002387c0	cmp	w24, #0x1
00000000002387c4	b.ge	0x238598
00000000002387c8	mov	w0, #0x0
00000000002387cc	add	x22, x22, #0x6
; ... (truncated 28 instructions)
```

### `CDAtom::FindLargestAngle(double*, std::__1::vector<double, std::__1::allocator<double>>*) const`

- **符号原名**：`__ZNK6CDAtom16FindLargestAngleEPdPNSt3__16vectorIdNS1_9allocatorIdEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：272 行

```asm
0000000000240304	sub	sp, sp, #0xf0
0000000000240308	stp	d15, d14, [sp, #0x50]
000000000024030c	stp	d13, d12, [sp, #0x60]
0000000000240310	stp	d11, d10, [sp, #0x70]
0000000000240314	stp	d9, d8, [sp, #0x80]
0000000000240318	stp	x28, x27, [sp, #0x90]
000000000024031c	stp	x26, x25, [sp, #0xa0]
0000000000240320	stp	x24, x23, [sp, #0xb0]
0000000000240324	stp	x22, x21, [sp, #0xc0]
0000000000240328	stp	x20, x19, [sp, #0xd0]
000000000024032c	stp	x29, x30, [sp, #0xe0]
0000000000240330	add	x29, sp, #0xe0
0000000000240334	str	x1, [sp]
0000000000240338	mov	x20, x0
000000000024033c	stp	xzr, xzr, [sp, #0x38]
0000000000240340	str	xzr, [sp, #0x48]
0000000000240344	stp	xzr, xzr, [sp, #0x20]
0000000000240348	str	xzr, [sp, #0x30]
000000000024034c	cbz	x2, 0x24035c
0000000000240350	ldp	x0, x1, [x2]
0000000000240354	add	x2, sp, #0x38
0000000000240358	bl	__ZNSt3__121__unwrap_and_dispatchB8ue170006INS_10__overloadINS_11__copy_loopINS_17_ClassicAlgPolicyEEENS_14__copy_trivialEEENS_11__wrap_iterIPdEES9_NS_20back_insert_iteratorINS_6vectorIdNS_9allocatorIdEEEEEELi0EEENS_4pairIT0_T2_EESH_T1_SI_
000000000024035c	ldp	x26, x8, [x20, #0x148]
0000000000240360	cmp	x26, x8
0000000000240364	b.eq	0x24067c
0000000000240368	ldp	d12, d11, [x20, #0x1e0]
000000000024036c	add	x8, sp, #0x38
0000000000240370	add	x21, x8, #0x10
0000000000240374	add	x8, sp, #0x20
0000000000240378	add	x22, x8, #0x10
000000000024037c	mov	x27, #0x3cb0000000000000
0000000000240380	movi	d9, #0000000000000000
0000000000240384	adrp	x8, 842 ; 0x58a000
0000000000240388	ldr	d10, [x8, #0xa90]
000000000024038c	mov	x28, #0x7ffffffffffffff8
0000000000240390	mov	x19, #0x1fffffffffffffff
0000000000240394	ldr	x8, [x26]
0000000000240398	ldp	x9, x8, [x8, #0xf0]
000000000024039c	cmp	x8, x20
00000000002403a0	csel	x10, x9, xzr, eq
00000000002403a4	cmp	x9, x20
00000000002403a8	csel	x23, x8, x10, eq
00000000002403ac	ldr	x0, [x20, #0x1f8]
00000000002403b0	ldr	x8, [x0]
00000000002403b4	ldr	x8, [x8, #0x10]
00000000002403b8	blr	x8
00000000002403bc	tbnz	w0, #0x0, 0x2403e4
00000000002403c0	ldr	x8, [x20, #0xf8]
00000000002403c4	cbz	x8, 0x2403e4
00000000002403c8	ldrb	w8, [x8, #0x39]
00000000002403cc	cbz	w8, 0x2403e4
00000000002403d0	ldr	x1, [x26]
00000000002403d4	add	x8, sp, #0x8
00000000002403d8	mov	x0, x20
00000000002403dc	bl	__ZNK6CDAtom9CharPointEPK6CDBond
00000000002403e0	ldp	d12, d11, [sp, #0x8]
00000000002403e4	ldp	d13, d14, [x23, #0x1e0]
00000000002403e8	mov	x0, x20
00000000002403ec	bl	__ZNK6CDAtom21GetBondToAdjacentHeadEv
00000000002403f0	mov	x25, x0
00000000002403f4	mov	x0, x20
00000000002403f8	bl	__ZNK6CDAtom21GetBondToAdjacentTailEv
00000000002403fc	mov	x24, x0
0000000000240400	mov	x0, x20
0000000000240404	bl	__ZNK6CDAtom13IsHELMMonomerEv
0000000000240408	cbz	w0, 0x240430
000000000024040c	ldp	x9, x8, [x23, #0x148]
0000000000240410	sub	x8, x8, x9
0000000000240414	cmp	x8, #0x8
0000000000240418	b.ne	0x24043c
000000000024041c	ldr	w8, [x23, #0x138]
0000000000240420	cmp	w8, #0xc
0000000000240424	cset	w8, eq
0000000000240428	cbnz	x25, 0x240444
000000000024042c	b	0x24046c
0000000000240430	mov	w8, #0x1
0000000000240434	cbnz	x25, 0x240444
0000000000240438	b	0x24046c
000000000024043c	mov	w8, #0x0
0000000000240440	cbz	x25, 0x24046c
0000000000240444	ldp	x9, x10, [x25, #0xf0]
0000000000240448	cmp	x10, x20
000000000024044c	csel	x11, x9, xzr, eq
0000000000240450	cmp	x9, x20
0000000000240454	csel	x9, x10, x11, eq
0000000000240458	cmp	x9, x23
000000000024045c	cset	w9, ne
0000000000240460	orr	w9, w9, w8
0000000000240464	movi	d8, #0000000000000000
0000000000240468	tbz	w9, #0x0, 0x240528
000000000024046c	cbz	x24, 0x24049c
0000000000240470	ldp	x9, x10, [x24, #0xf0]
0000000000240474	cmp	x10, x20
0000000000240478	csel	x11, x9, xzr, eq
000000000024047c	cmp	x9, x20
0000000000240480	csel	x9, x10, x11, eq
0000000000240484	cmp	x9, x23
0000000000240488	cset	w9, ne
000000000024048c	orr	w8, w9, w8
0000000000240490	fmov	d8, d10
0000000000240494	cmp	w8, #0x1
0000000000240498	b.ne	0x240528
000000000024049c	ldr	x0, [x20, #0x1f8]
00000000002404a0	ldr	x8, [x0]
00000000002404a4	ldr	x8, [x8, #0x10]
00000000002404a8	blr	x8
00000000002404ac	tbnz	w0, #0x0, 0x2404d4
00000000002404b0	ldr	x8, [x23, #0xf8]
00000000002404b4	cbz	x8, 0x2404d4
00000000002404b8	ldrb	w8, [x8, #0x39]
00000000002404bc	cbz	w8, 0x2404d4
00000000002404c0	ldr	x1, [x26]
00000000002404c4	add	x8, sp, #0x8
00000000002404c8	mov	x0, x23
00000000002404cc	bl	__ZNK6CDAtom9CharPointEPK6CDBond
00000000002404d0	ldp	d13, d14, [sp, #0x8]
00000000002404d4	fabd	d0, d11, d14
00000000002404d8	fabs	d1, d11
00000000002404dc	fabs	d2, d14
00000000002404e0	fcmp	d2, d1
00000000002404e4	fcsel	d1, d2, d1, mi
00000000002404e8	fmov	d2, x27
00000000002404ec	fmul	d1, d1, d2
00000000002404f0	fsub	d3, d14, d11
00000000002404f4	fcmp	d0, d1
00000000002404f8	fcsel	d0, d9, d3, ls
00000000002404fc	fabd	d1, d12, d13
0000000000240500	fabs	d3, d12
0000000000240504	fabs	d4, d13
0000000000240508	fcmp	d4, d3
000000000024050c	fcsel	d3, d4, d3, mi
0000000000240510	fmul	d2, d3, d2
0000000000240514	fsub	d3, d13, d12
0000000000240518	fcmp	d1, d2
000000000024051c	fcsel	d1, d9, d3, ls
0000000000240520	bl	0x575b54 ; symbol stub for: _atan2
0000000000240524	fmov	d8, d0
0000000000240528	ldp	x9, x8, [sp, #0x40]
000000000024052c	cmp	x9, x8
0000000000240530	b.eq	0x240540
0000000000240534	str	d8, [x9], #0x8
0000000000240538	str	x9, [sp, #0x40]
000000000024053c	b	0x2405bc
0000000000240540	ldr	x0, [sp, #0x38]
0000000000240544	sub	x8, x9, x0
0000000000240548	asr	x23, x8, #3
000000000024054c	add	x10, x23, #0x1
0000000000240550	lsr	x11, x10, #61
0000000000240554	cbnz	x11, 0x2406e4
0000000000240558	asr	x11, x8, #2
000000000024055c	cmp	x11, x10
0000000000240560	csel	x10, x11, x10, hi
0000000000240564	cmp	x8, x28
0000000000240568	csel	x1, x10, x19, lo
000000000024056c	cbz	x1, 0x240584
0000000000240570	mov	x0, x21
0000000000240574	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000240578	mov	x8, x0
000000000024057c	ldp	x0, x9, [sp, #0x38]
0000000000240580	b	0x240588
0000000000240584	mov	x8, #0x0
0000000000240588	add	x10, x8, x23, lsl #3
000000000024058c	mov	x11, x10
0000000000240590	str	d8, [x11], #0x8
0000000000240594	cmp	x9, x0
0000000000240598	b.eq	0x2405a8
000000000024059c	ldr	d0, [x9, #-0x8]!
00000000002405a0	str	d0, [x10, #-0x8]!
00000000002405a4	b	0x240594
00000000002405a8	add	x8, x8, x1, lsl #3
00000000002405ac	stp	x10, x11, [sp, #0x38]
00000000002405b0	str	x8, [sp, #0x48]
00000000002405b4	cbz	x0, 0x2405bc
00000000002405b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002405bc	ldr	x8, [x26]
00000000002405c0	ldr	w9, [x8, #0x10c]
00000000002405c4	cmp	w9, #0x1
00000000002405c8	b.ne	0x2405d8
00000000002405cc	ldrsb	w8, [x8, #0x108]
00000000002405d0	cmp	w8, #0x2
00000000002405d4	b.lt	0x24066c
00000000002405d8	ldp	x9, x8, [sp, #0x28]
00000000002405dc	cmp	x9, x8
00000000002405e0	b.eq	0x2405f0
00000000002405e4	str	d8, [x9], #0x8
00000000002405e8	str	x9, [sp, #0x28]
00000000002405ec	b	0x24066c
00000000002405f0	ldr	x0, [sp, #0x20]
00000000002405f4	sub	x8, x9, x0
00000000002405f8	asr	x23, x8, #3
00000000002405fc	add	x10, x23, #0x1
0000000000240600	lsr	x11, x10, #61
0000000000240604	cbnz	x11, 0x2406ec
0000000000240608	asr	x11, x8, #2
000000000024060c	cmp	x11, x10
0000000000240610	csel	x10, x11, x10, hi
0000000000240614	cmp	x8, x28
0000000000240618	csel	x1, x10, x19, lo
000000000024061c	cbz	x1, 0x240634
0000000000240620	mov	x0, x22
0000000000240624	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000240628	mov	x8, x0
000000000024062c	ldp	x0, x9, [sp, #0x20]
0000000000240630	b	0x240638
0000000000240634	mov	x8, #0x0
0000000000240638	add	x10, x8, x23, lsl #3
000000000024063c	mov	x11, x10
0000000000240640	str	d8, [x11], #0x8
0000000000240644	cmp	x9, x0
0000000000240648	b.eq	0x240658
000000000024064c	ldr	d0, [x9, #-0x8]!
0000000000240650	str	d0, [x10, #-0x8]!
0000000000240654	b	0x240644
0000000000240658	add	x8, x8, x1, lsl #3
000000000024065c	stp	x10, x11, [sp, #0x20]
0000000000240660	str	x8, [sp, #0x30]
0000000000240664	cbz	x0, 0x24066c
0000000000240668	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000024066c	add	x26, x26, #0x8
0000000000240670	ldr	x8, [x20, #0x150]
0000000000240674	cmp	x26, x8
0000000000240678	b.ne	0x240394
000000000024067c	add	x1, sp, #0x38
0000000000240680	add	x2, sp, #0x20
0000000000240684	ldr	x0, [sp]
0000000000240688	bl	__Z27FindLargestAngleAroundPointPdRNSt3__16vectorIdNS0_9allocatorIdEEEEPS4_
000000000024068c	fmov	d8, d0
0000000000240690	ldr	x0, [sp, #0x20]
0000000000240694	cbz	x0, 0x2406a0
0000000000240698	str	x0, [sp, #0x28]
000000000024069c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002406a0	ldr	x0, [sp, #0x38]
00000000002406a4	cbz	x0, 0x2406b0
00000000002406a8	str	x0, [sp, #0x40]
00000000002406ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002406b0	fmov	d0, d8
00000000002406b4	ldp	x29, x30, [sp, #0xe0]
00000000002406b8	ldp	x20, x19, [sp, #0xd0]
00000000002406bc	ldp	x22, x21, [sp, #0xc0]
00000000002406c0	ldp	x24, x23, [sp, #0xb0]
00000000002406c4	ldp	x26, x25, [sp, #0xa0]
00000000002406c8	ldp	x28, x27, [sp, #0x90]
00000000002406cc	ldp	d9, d8, [sp, #0x80]
00000000002406d0	ldp	d11, d10, [sp, #0x70]
00000000002406d4	ldp	d13, d12, [sp, #0x60]
00000000002406d8	ldp	d15, d14, [sp, #0x50]
00000000002406dc	add	sp, sp, #0xf0
00000000002406e0	ret
00000000002406e4	add	x0, sp, #0x38
00000000002406e8	b	0x2406f0
; ... (truncated 22 instructions)
```

### `CDAtom::AdjustAttachmentsInLabel()`

- **符号原名**：`__ZN6CDAtom24AdjustAttachmentsInLabelEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：254 行

```asm
0000000000247a3c	sub	sp, sp, #0x120
0000000000247a40	stp	d9, d8, [sp, #0xb0]
0000000000247a44	stp	x28, x27, [sp, #0xc0]
0000000000247a48	stp	x26, x25, [sp, #0xd0]
0000000000247a4c	stp	x24, x23, [sp, #0xe0]
0000000000247a50	stp	x22, x21, [sp, #0xf0]
0000000000247a54	stp	x20, x19, [sp, #0x100]
0000000000247a58	stp	x29, x30, [sp, #0x110]
0000000000247a5c	add	x29, sp, #0x110
0000000000247a60	mov	x19, x0
0000000000247a64	bl	__ZNK6CDAtom9IsResidueEv
0000000000247a68	cbz	w0, 0x247d74
0000000000247a6c	ldr	x8, [x19, #0xf8]
0000000000247a70	ldr	x0, [x8, #0x1b0]
0000000000247a74	cbz	x0, 0x247d74
0000000000247a78	adrp	x1, 1109 ; 0x69c000
0000000000247a7c	add	x1, x1, #0x570
0000000000247a80	adrp	x2, 1109 ; 0x69c000
0000000000247a84	add	x2, x2, #0x628
0000000000247a88	mov	x3, #0x0
0000000000247a8c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000247a90	cbz	x0, 0x247d74
0000000000247a94	mov	x20, x0
0000000000247a98	sub	x8, x29, #0x80
0000000000247a9c	bl	__ZNK21LabelParserContracted19GetAttachmentPointsEv
0000000000247aa0	ldp	x0, x8, [x29, #-0x80]
0000000000247aa4	sub	x8, x8, x0
0000000000247aa8	ldp	x10, x9, [x19, #0x148]
0000000000247aac	sub	x9, x9, x10
0000000000247ab0	cmp	x8, x9
0000000000247ab4	b.ls	0x247d68
0000000000247ab8	add	x8, sp, #0x78
0000000000247abc	mov	x0, x20
0000000000247ac0	bl	__ZNK21LabelParserContracted10GetObjectsEv
0000000000247ac4	ldp	x21, x8, [x29, #-0x80]
0000000000247ac8	cmp	x21, x8
0000000000247acc	b.eq	0x247d58
0000000000247ad0	add	x23, x20, #0x48
0000000000247ad4	add	x28, x20, #0x50
0000000000247ad8	add	x8, sp, #0x40
0000000000247adc	add	x22, x8, #0x8
0000000000247ae0	adrp	x24, 974 ; 0x615000
0000000000247ae4	add	x24, x24, #0x755 ; literal pool for: "OH"
0000000000247ae8	mov	x0, x23
0000000000247aec	mov	x1, x21
0000000000247af0	bl	__ZNKSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE4findIS3_EENS_21__tree_const_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEERKT_
0000000000247af4	cmp	x28, x0
0000000000247af8	b.ne	0x247d48
0000000000247afc	ldr	x8, [x21]
0000000000247b00	ldr	x9, [x8, #0x148]
0000000000247b04	ldr	x26, [x9]
0000000000247b08	ldp	x9, x10, [x26, #0xf0]
0000000000247b0c	cmp	x10, x8
0000000000247b10	csel	x11, x9, xzr, eq
0000000000247b14	cmp	x9, x8
0000000000247b18	csel	x25, x10, x11, eq
0000000000247b1c	add	x8, sp, #0x40
0000000000247b20	mov	x0, x19
0000000000247b24	bl	__ZNK6CDAtom18GetMonomerTemplateEv
0000000000247b28	ldr	x8, [sp, #0x40]
0000000000247b2c	cbz	x8, 0x247b3c
0000000000247b30	mov	x0, x22
0000000000247b34	bl	__ZN5boost6detail12shared_countD2Ev
0000000000247b38	b	0x247cbc
0000000000247b3c	mov	x0, x25
0000000000247b40	bl	__ZNK6CDAtom10IsCarbonylEv
0000000000247b44	mov	x27, x0
0000000000247b48	mov	x0, x22
0000000000247b4c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000247b50	cbz	w27, 0x247cbc
0000000000247b54	ldr	x0, [x21]
0000000000247b58	mov	w1, #0x1
0000000000247b5c	mov	w2, #0x0
0000000000247b60	bl	__ZN6CDAtom7SetTypeE8AtomType25CDXExternalConnectionType
0000000000247b64	ldr	x27, [x21]
0000000000247b68	add	x0, sp, #0x40
0000000000247b6c	mov	x1, x24
0000000000247b70	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000247b74	add	x1, sp, #0x40
0000000000247b78	mov	x0, x27
0000000000247b7c	bl	__ZN6CDAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000247b80	ldrsb	w8, [sp, #0x57]
0000000000247b84	tbz	w8, #0x1f, 0x247b90
0000000000247b88	ldr	x0, [sp, #0x40]
0000000000247b8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000247b90	ldr	x0, [x21]
0000000000247b94	ldr	x8, [x0]
0000000000247b98	ldr	x9, [x8, #0x1f8]
0000000000247b9c	add	x8, sp, #0x60
0000000000247ba0	blr	x9
0000000000247ba4	str	x25, [sp, #0x40]
0000000000247ba8	stp	xzr, xzr, [x22, #0x8]
0000000000247bac	str	xzr, [x22]
0000000000247bb0	ldp	x1, x2, [x25, #0x148]
0000000000247bb4	sub	x8, x2, x1
0000000000247bb8	asr	x3, x8, #3
0000000000247bbc	mov	x0, x22
0000000000247bc0	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000247bc4	stp	xzr, xzr, [sp, #0x28]
0000000000247bc8	str	xzr, [sp, #0x38]
0000000000247bcc	ldp	x1, x2, [x25, #0x148]
0000000000247bd0	sub	x8, x2, x1
0000000000247bd4	asr	x3, x8, #3
0000000000247bd8	add	x0, sp, #0x28
0000000000247bdc	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000247be0	ldp	x27, x8, [sp, #0x28]
0000000000247be4	cmp	x27, x8
0000000000247be8	b.eq	0x247c08
0000000000247bec	ldr	x9, [x27]
0000000000247bf0	cmp	x9, x26
0000000000247bf4	b.eq	0x247c08
0000000000247bf8	add	x27, x27, #0x8
0000000000247bfc	cmp	x27, x8
0000000000247c00	b.ne	0x247bec
0000000000247c04	mov	x27, x8
0000000000247c08	cmp	x27, x8
0000000000247c0c	b.eq	0x247c3c
0000000000247c10	add	x1, x27, #0x8
0000000000247c14	subs	x26, x8, x1
0000000000247c18	b.eq	0x247c28
0000000000247c1c	mov	x0, x27
0000000000247c20	mov	x2, x26
0000000000247c24	bl	0x575e9c ; symbol stub for: _memmove
0000000000247c28	add	x8, x27, x26
0000000000247c2c	str	x8, [sp, #0x30]
0000000000247c30	add	x1, sp, #0x28
0000000000247c34	mov	x0, x25
0000000000247c38	bl	__ZN6CDAtom16SetChemicalBondsERKNSt3__16vectorIP6CDBondNS0_9allocatorIS3_EEEE
0000000000247c3c	ldr	x0, [x25, #0x70]
0000000000247c40	mov	w1, #0x805
0000000000247c44	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000247c48	bl	__ZNK9CDVariant8AsDoubleEv
0000000000247c4c	fmov	d8, d0
0000000000247c50	mov	w8, #0xff
0000000000247c54	strb	w8, [sp, #0x27]
0000000000247c58	ldr	x8, [x25]
0000000000247c5c	ldr	x9, [x8, #0x1f8]
0000000000247c60	add	x8, sp, #0x8
0000000000247c64	mov	x0, x25
0000000000247c68	blr	x9
0000000000247c6c	add	x1, sp, #0x8
0000000000247c70	add	x2, sp, #0x27
0000000000247c74	add	x3, sp, #0x60
0000000000247c78	mov	x0, x25
0000000000247c7c	fmov	d0, d8
0000000000247c80	mov	x5, #0x0
0000000000247c84	mov	w4, #0x1
0000000000247c88	bl	__ZNK6CDAtom16CalcBestPositionERKN2cs15PointTemplate3DIdEEdPaPS2_iPNSt3__16vectorIdNS7_9allocatorIdEEEE
0000000000247c8c	ldr	x0, [sp, #0x28]
0000000000247c90	cbz	x0, 0x247c9c
0000000000247c94	str	x0, [sp, #0x30]
0000000000247c98	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000247c9c	add	x0, sp, #0x40
0000000000247ca0	bl	__ZN6CDAtom14AtomBondsSaverD2Ev
0000000000247ca4	ldr	x0, [x21]
0000000000247ca8	ldr	x8, [x0]
0000000000247cac	ldr	x8, [x8, #0x200]
0000000000247cb0	add	x1, sp, #0x60
0000000000247cb4	blr	x8
0000000000247cb8	b	0x247cf8
0000000000247cbc	ldr	x1, [x21]
0000000000247cc0	add	x0, sp, #0x78
0000000000247cc4	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
0000000000247cc8	add	x0, sp, #0x78
0000000000247ccc	mov	x1, x26
0000000000247cd0	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
0000000000247cd4	mov	x0, x26
0000000000247cd8	mov	x1, x25
0000000000247cdc	bl	__Z13DelBondOnAtomP6CDBondP6CDAtom
0000000000247ce0	ldr	x0, [x21]
0000000000247ce4	mov	x1, #0x0
0000000000247ce8	bl	__ZN8CDObject9SetParentEPS_
0000000000247cec	mov	x0, x26
0000000000247cf0	mov	x1, #0x0
0000000000247cf4	bl	__ZN8CDObject9SetParentEPS_
0000000000247cf8	ldr	x0, [x25, #0xf8]
0000000000247cfc	cbz	x0, 0x247d34
0000000000247d00	ldrsb	w8, [x0, #0x107]
0000000000247d04	tbnz	w8, #0x1f, 0x247d14
0000000000247d08	and	x8, x8, #0xff
0000000000247d0c	cbnz	x8, 0x247d1c
0000000000247d10	b	0x247d34
0000000000247d14	ldr	x8, [x0, #0xf8]
0000000000247d18	cbz	x8, 0x247d34
0000000000247d1c	bl	__ZN6CDText11ClearParserEv
0000000000247d20	mov	x0, x25
0000000000247d24	mov	x1, #0x0
0000000000247d28	mov	w2, #0x0
0000000000247d2c	mov	x3, #0x0
0000000000247d30	bl	__ZN6CDAtom22AdjustHydrogensInLabelEPaiP11CdSelection
0000000000247d34	add	x1, sp, #0x78
0000000000247d38	mov	x0, x20
0000000000247d3c	mov	w2, #0x1
0000000000247d40	mov	w3, #0x1
0000000000247d44	bl	__ZN21LabelParserContracted10SetObjectsERK11CDObjectSetI8CDObjectEbb
0000000000247d48	add	x21, x21, #0x8
0000000000247d4c	ldur	x8, [x29, #-0x78]
0000000000247d50	cmp	x21, x8
0000000000247d54	b.ne	0x247ae8
0000000000247d58	ldr	x1, [sp, #0x80]
0000000000247d5c	add	x0, sp, #0x78
0000000000247d60	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000247d64	ldur	x0, [x29, #-0x80]
0000000000247d68	cbz	x0, 0x247d74
0000000000247d6c	stur	x0, [x29, #-0x78]
0000000000247d70	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000247d74	ldp	x29, x30, [sp, #0x110]
0000000000247d78	ldp	x20, x19, [sp, #0x100]
0000000000247d7c	ldp	x22, x21, [sp, #0xf0]
0000000000247d80	ldp	x24, x23, [sp, #0xe0]
0000000000247d84	ldp	x26, x25, [sp, #0xd0]
0000000000247d88	ldp	x28, x27, [sp, #0xc0]
0000000000247d8c	ldp	d9, d8, [sp, #0xb0]
0000000000247d90	add	sp, sp, #0x120
0000000000247d94	ret
0000000000247d98	b	0x247dd4
0000000000247d9c	mov	x19, x0
0000000000247da0	b	0x247e1c
0000000000247da4	mov	x19, x0
0000000000247da8	b	0x247de8
0000000000247dac	b	0x247e0c
0000000000247db0	mov	x19, x0
0000000000247db4	ldrsb	w8, [sp, #0x57]
0000000000247db8	tbz	w8, #0x1f, 0x247e10
0000000000247dbc	ldr	x0, [sp, #0x40]
0000000000247dc0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000247dc4	b	0x247e10
0000000000247dc8	b	0x247e0c
0000000000247dcc	b	0x247e0c
0000000000247dd0	b	0x247dd4
0000000000247dd4	mov	x19, x0
0000000000247dd8	ldr	x0, [sp, #0x28]
0000000000247ddc	cbz	x0, 0x247de8
0000000000247de0	str	x0, [sp, #0x30]
0000000000247de4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000247de8	add	x0, sp, #0x40
0000000000247dec	bl	__ZN6CDAtom14AtomBondsSaverD2Ev
0000000000247df0	b	0x247e10
0000000000247df4	mov	x19, x0
0000000000247df8	mov	x0, x22
0000000000247dfc	bl	__ZN5boost6detail12shared_countD2Ev
0000000000247e00	b	0x247e10
0000000000247e04	b	0x247e0c
0000000000247e08	b	0x247e0c
0000000000247e0c	mov	x19, x0
0000000000247e10	ldr	x1, [sp, #0x80]
0000000000247e14	add	x0, sp, #0x78
0000000000247e18	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000247e1c	ldur	x0, [x29, #-0x80]
0000000000247e20	cbz	x0, 0x247e2c
; ... (truncated 4 instructions)
```

### `CDAtom::ReplaceLeavingGroups() const`

- **符号原名**：`__ZNK6CDAtom20ReplaceLeavingGroupsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：248 行

```asm
000000000023ea10	sub	sp, sp, #0xf0
000000000023ea14	stp	x28, x27, [sp, #0x90]
000000000023ea18	stp	x26, x25, [sp, #0xa0]
000000000023ea1c	stp	x24, x23, [sp, #0xb0]
000000000023ea20	stp	x22, x21, [sp, #0xc0]
000000000023ea24	stp	x20, x19, [sp, #0xd0]
000000000023ea28	stp	x29, x30, [sp, #0xe0]
000000000023ea2c	add	x29, sp, #0xe0
000000000023ea30	mov	x21, x0
000000000023ea34	bl	__ZNK6CDAtom20ContainsLeavingGroupEv
000000000023ea38	cbz	w0, 0x23ed48
000000000023ea3c	mov	x0, x21
000000000023ea40	bl	__ZNK8CDObject14IsUndoDisabledEv
000000000023ea44	mov	x19, x0
000000000023ea48	ldr	x8, [x21, #0xf8]
000000000023ea4c	ldr	x0, [x8, #0x1b0]
000000000023ea50	cbz	x0, 0x23eb84
000000000023ea54	ldr	x8, [x0]
000000000023ea58	ldr	x8, [x8, #0x70]
000000000023ea5c	blr	x8
000000000023ea60	cbz	w0, 0x23eb84
000000000023ea64	eor	w19, w19, #0x1
000000000023ea68	ldr	x8, [x21, #0xf8]
000000000023ea6c	ldr	x0, [x8, #0x1b0]
000000000023ea70	bl	__ZN11LabelParser19GetContractedParserEv
000000000023ea74	mov	x20, x0
000000000023ea78	add	x8, sp, #0x70
000000000023ea7c	bl	__ZNK21LabelParserContracted16GetLeavingGroupsEv
000000000023ea80	ldp	x9, x8, [x21, #0x148]
000000000023ea84	sub	x8, x8, x9
000000000023ea88	cmp	x8, #0x10
000000000023ea8c	b.ne	0x23eb8c
000000000023ea90	ldp	x21, x8, [sp, #0x70]
000000000023ea94	cmp	x21, x8
000000000023ea98	b.eq	0x23ed18
000000000023ea9c	mov	w22, #0x0
000000000023eaa0	ldr	x9, [x21]
000000000023eaa4	ldr	x9, [x9, #0xf8]
000000000023eaa8	cbz	x9, 0x23eb74
000000000023eaac	ldrsb	w10, [x9, #0x107]
000000000023eab0	tbnz	w10, #0x1f, 0x23eac4
000000000023eab4	cmp	w10, #0x1
000000000023eab8	b.ne	0x23eb74
000000000023eabc	add	x9, x9, #0xf0
000000000023eac0	b	0x23ead4
000000000023eac4	ldr	x10, [x9, #0xf8]
000000000023eac8	cmp	x10, #0x1
000000000023eacc	b.ne	0x23eb74
000000000023ead0	ldr	x9, [x9, #0xf0]
000000000023ead4	ldrb	w9, [x9]
000000000023ead8	cmp	w9, #0x48
000000000023eadc	b.ne	0x23eb74
000000000023eae0	add	x8, sp, #0x40
000000000023eae4	mov	x0, x20
000000000023eae8	bl	__ZNK21LabelParserContracted10GetObjectsEv
000000000023eaec	ldr	x1, [x21]
000000000023eaf0	add	x0, sp, #0x40
000000000023eaf4	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
000000000023eaf8	ldr	x8, [x21]
000000000023eafc	ldr	x8, [x8, #0x148]
000000000023eb00	ldr	x1, [x8]
000000000023eb04	add	x0, sp, #0x40
000000000023eb08	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
000000000023eb0c	ldr	x22, [x21]
000000000023eb10	ldr	x8, [x22, #0x148]
000000000023eb14	ldr	x8, [x8]
000000000023eb18	ldp	x23, x24, [x8, #0xf0]
000000000023eb1c	ldr	x8, [x22]
000000000023eb20	ldr	x8, [x8, #0x270]
000000000023eb24	mov	x0, x22
000000000023eb28	blr	x8
000000000023eb2c	cmp	x24, x22
000000000023eb30	csel	x8, x23, xzr, eq
000000000023eb34	cmp	x23, x22
000000000023eb38	csel	x0, x24, x8, eq
000000000023eb3c	mov	x1, #0x0
000000000023eb40	mov	w2, #0x0
000000000023eb44	mov	x3, #0x0
000000000023eb48	bl	__ZN6CDAtom22AdjustHydrogensInLabelEPaiP11CdSelection
000000000023eb4c	add	x1, sp, #0x40
000000000023eb50	mov	x0, x20
000000000023eb54	mov	w2, #0x1
000000000023eb58	mov	x3, x19
000000000023eb5c	bl	__ZN21LabelParserContracted10SetObjectsERK11CDObjectSetI8CDObjectEbb
000000000023eb60	ldr	x1, [sp, #0x48]
000000000023eb64	add	x0, sp, #0x40
000000000023eb68	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000023eb6c	mov	w22, #0x1
000000000023eb70	ldr	x8, [sp, #0x78]
000000000023eb74	add	x21, x21, #0x8
000000000023eb78	cmp	x21, x8
000000000023eb7c	b.ne	0x23eaa0
000000000023eb80	b	0x23ed30
000000000023eb84	mov	w22, #0x0
000000000023eb88	b	0x23ed44
000000000023eb8c	bl	__Z14GetCurrentToolv
000000000023eb90	mov	x23, x0
000000000023eb94	str	w0, [sp, #0x68]
000000000023eb98	bl	__Z21GetCurrentToolSubTypev
000000000023eb9c	mov	x25, x0
000000000023eba0	strh	w0, [sp, #0x6c]
000000000023eba4	mov	w0, #0x3
000000000023eba8	mov	w1, #0x1
000000000023ebac	bl	__Z24SetCurrentToolAndSubType6ToolIDs
000000000023ebb0	ldp	x24, x8, [sp, #0x70]
000000000023ebb4	cmp	x24, x8
000000000023ebb8	b.eq	0x23ed20
000000000023ebbc	stp	w25, w23, [sp, #0x8]
000000000023ebc0	adrp	x8, 850 ; 0x590000
000000000023ebc4	add	x8, x8, #0xd94
000000000023ebc8	add	x25, x21, #0x1e0
000000000023ebcc	ldr	w26, [x8]
000000000023ebd0	add	x27, x20, #0x48
000000000023ebd4	adrp	x28, 1084 ; 0x67a000
000000000023ebd8	ldr	x28, [x28, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000023ebdc	str	xzr, [sp, #0x60]
000000000023ebe0	ldr	x0, [x21, #0xf8]
000000000023ebe4	add	x1, sp, #0x60
000000000023ebe8	bl	__ZN6CDText10SwapParserEPP11LabelParser
000000000023ebec	mov	w8, #0xff
000000000023ebf0	strb	w8, [sp, #0x5f]
000000000023ebf4	add	x8, sp, #0x40
000000000023ebf8	add	x1, sp, #0x5f
000000000023ebfc	mov	x0, x25
000000000023ec00	mov	w2, #0x1
000000000023ec04	mov	x3, x21
000000000023ec08	bl	__Z17GetOtherPtForBondRKN2cs15PointTemplate3DIdEEPabP6CDAtom
000000000023ec0c	ldr	x0, [x21, #0x70]
000000000023ec10	ldr	x2, [x21, #0x30]
000000000023ec14	add	x1, sp, #0x40
000000000023ec18	mov	x3, x26
000000000023ec1c	bl	__ZN4Page10MakeCDAtomERKN2cs15PointTemplate3DIdEEP16CDGroupLikeThingi
000000000023ec20	mov	x23, x0
000000000023ec24	mov	x0, x21
000000000023ec28	mov	x1, x23
000000000023ec2c	mov	w2, #-0x1
000000000023ec30	mov	w3, #-0x1
000000000023ec34	mov	w4, #0x1
000000000023ec38	mov	w5, #0x1
000000000023ec3c	bl	__Z20DropBondBetweenAtomsP6CDAtomS0_aaia
000000000023ec40	mov	x22, x0
000000000023ec44	ldr	x0, [x21, #0xf8]
000000000023ec48	add	x1, sp, #0x60
000000000023ec4c	bl	__ZN6CDText10SwapParserEPP11LabelParser
000000000023ec50	mov	x0, x23
000000000023ec54	mov	w1, #0x7c
000000000023ec58	mov	w2, #0x0
000000000023ec5c	bl	__ZN6CDAtom7SetTypeE8AtomType25CDXExternalConnectionType
000000000023ec60	ldr	x8, [x24]
000000000023ec64	ldr	x8, [x8, #0xf8]
000000000023ec68	add	x1, x8, #0xf0
000000000023ec6c	mov	x0, x23
000000000023ec70	bl	__ZN6CDAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000023ec74	mov	x0, x23
000000000023ec78	bl	__ZN6CDAtom28AdjustSequenceTerminiDisplayEv
000000000023ec7c	ldr	x0, [x24]
000000000023ec80	mov	w1, #0x10
000000000023ec84	mov	w2, #0x0
000000000023ec88	bl	__ZN6CDAtom7SetTypeE8AtomType25CDXExternalConnectionType
000000000023ec8c	add	x0, sp, #0x28
000000000023ec90	mov	x1, x27
000000000023ec94	bl	__ZNSt3__13mapIP6CDAtomP6CDBond6CDlessNS_9allocatorINS_4pairIKS2_S4_EEEEEC2B8ue170006ERKSB_
000000000023ec98	str	x24, [sp, #0x10]
000000000023ec9c	add	x0, sp, #0x28
000000000023eca0	add	x3, sp, #0x10
000000000023eca4	sub	x4, x29, #0x58
000000000023eca8	mov	x1, x24
000000000023ecac	mov	x2, x28
000000000023ecb0	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
000000000023ecb4	str	x22, [x0, #0x28]
000000000023ecb8	add	x1, sp, #0x28
000000000023ecbc	mov	x0, x20
000000000023ecc0	bl	__ZN21LabelParserContracted8SetECMapERKNSt3__13mapIP6CDAtomP6CDBond6CDlessNS0_9allocatorINS0_4pairIKS3_S5_EEEEEE
000000000023ecc4	add	x8, sp, #0x10
000000000023ecc8	mov	x0, x20
000000000023eccc	bl	__ZNK21LabelParserContracted10GetObjectsEv
000000000023ecd0	add	x1, sp, #0x10
000000000023ecd4	mov	x0, x20
000000000023ecd8	mov	w2, #0x1
000000000023ecdc	mov	x3, x19
000000000023ece0	bl	__ZN21LabelParserContracted10SetObjectsERK11CDObjectSetI8CDObjectEbb
000000000023ece4	ldr	x1, [sp, #0x18]
000000000023ece8	add	x0, sp, #0x10
000000000023ecec	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000023ecf0	ldr	x1, [sp, #0x30]
000000000023ecf4	add	x0, sp, #0x28
000000000023ecf8	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000023ecfc	add	x24, x24, #0x8
000000000023ed00	ldr	x8, [sp, #0x78]
000000000023ed04	cmp	x24, x8
000000000023ed08	b.ne	0x23ebdc
000000000023ed0c	mov	w22, #0x1
000000000023ed10	ldp	w25, w23, [sp, #0x8]
000000000023ed14	b	0x23ed24
000000000023ed18	mov	w22, #0x0
000000000023ed1c	b	0x23ed34
000000000023ed20	mov	w22, #0x0
000000000023ed24	mov	x0, x23
000000000023ed28	mov	x1, x25
000000000023ed2c	bl	__Z24SetCurrentToolAndSubType6ToolIDs
000000000023ed30	ldr	x21, [sp, #0x70]
000000000023ed34	cbz	x21, 0x23ed44
000000000023ed38	str	x21, [sp, #0x78]
000000000023ed3c	mov	x0, x21
000000000023ed40	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023ed44	and	w0, w22, #0x1
000000000023ed48	ldp	x29, x30, [sp, #0xe0]
000000000023ed4c	ldp	x20, x19, [sp, #0xd0]
000000000023ed50	ldp	x22, x21, [sp, #0xc0]
000000000023ed54	ldp	x24, x23, [sp, #0xb0]
000000000023ed58	ldp	x26, x25, [sp, #0xa0]
000000000023ed5c	ldp	x28, x27, [sp, #0x90]
000000000023ed60	add	sp, sp, #0xf0
000000000023ed64	ret
000000000023ed68	bl	___clang_call_terminate
000000000023ed6c	b	0x23ed70
000000000023ed70	mov	x19, x0
000000000023ed74	b	0x23edd8
000000000023ed78	b	0x23ed7c
000000000023ed7c	mov	x19, x0
000000000023ed80	ldr	x1, [sp, #0x48]
000000000023ed84	add	x0, sp, #0x40
000000000023ed88	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000023ed8c	b	0x23edd8
000000000023ed90	mov	x19, x0
000000000023ed94	ldr	x1, [sp, #0x18]
000000000023ed98	add	x0, sp, #0x10
000000000023ed9c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000023eda0	b	0x23edbc
000000000023eda4	b	0x23edb8
000000000023eda8	b	0x23edcc
000000000023edac	b	0x23edcc
000000000023edb0	b	0x23edcc
000000000023edb4	b	0x23edcc
000000000023edb8	mov	x19, x0
000000000023edbc	ldr	x1, [sp, #0x30]
000000000023edc0	add	x0, sp, #0x28
000000000023edc4	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000023edc8	b	0x23edd0
000000000023edcc	mov	x19, x0
000000000023edd0	add	x0, sp, #0x68
000000000023edd4	bl	__ZN21StCurrentToolRestorerD2Ev
000000000023edd8	ldr	x0, [sp, #0x70]
000000000023eddc	cbz	x0, 0x23ede8
000000000023ede0	str	x0, [sp, #0x78]
000000000023ede4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023ede8	mov	x0, x19
000000000023edec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDAtom::SetAlias(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, bool, AtomLabelResolver)`

- **符号原名**：`__ZN6CDAtom8SetAliasENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_b17AtomLabelResolver`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：246 行

```asm
00000000002396ec	sub	sp, sp, #0x90
00000000002396f0	stp	x26, x25, [sp, #0x40]
00000000002396f4	stp	x24, x23, [sp, #0x50]
00000000002396f8	stp	x22, x21, [sp, #0x60]
00000000002396fc	stp	x20, x19, [sp, #0x70]
0000000000239700	stp	x29, x30, [sp, #0x80]
0000000000239704	add	x29, sp, #0x80
0000000000239708	mov	x20, x4
000000000023970c	mov	x22, x3
0000000000239710	mov	x21, x2
0000000000239714	mov	x23, x1
0000000000239718	mov	x19, x0
000000000023971c	ldr	x8, [x0, #0x70]
0000000000239720	ldr	x24, [x8, #0xd8]
0000000000239724	add	x0, sp, #0x18
0000000000239728	add	x4, sp, #0x8
000000000023972c	mov	x2, #0x0
0000000000239730	mov	w3, #0x2
0000000000239734	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000239738	ldrsb	w8, [sp, #0x2f]
000000000023973c	tbnz	w8, #0x1f, 0x23975c
0000000000239740	cmp	w8, #0x2
0000000000239744	b.ne	0x239798
0000000000239748	ldrh	w8, [sp, #0x18]
000000000023974c	mov	w9, #0x2d44
0000000000239750	cmp	w8, w9
0000000000239754	b.ne	0x239798
0000000000239758	b	0x23977c
000000000023975c	ldp	x0, x8, [sp, #0x18]
0000000000239760	cmp	x8, #0x2
0000000000239764	b.ne	0x239794
0000000000239768	ldrh	w25, [x0]
000000000023976c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000239770	mov	w8, #0x2d44
0000000000239774	cmp	w25, w8
0000000000239778	b.ne	0x239798
000000000023977c	mov	x0, x23
0000000000239780	mov	x1, #0x0
0000000000239784	mov	w2, #0x2
0000000000239788	bl	0x57547c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000023978c	mov	w26, #0x1
0000000000239790	b	0x23979c
0000000000239794	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000239798	mov	w26, #0x0
000000000023979c	ldr	x25, [x19, #0xf8]
00000000002397a0	cbnz	x25, 0x2397b4
00000000002397a4	mov	x0, x19
00000000002397a8	mov	x1, #0x0
00000000002397ac	bl	__ZN6CDAtom9MakeLabelEPK6CDText
00000000002397b0	mov	x25, x0
00000000002397b4	mov	x0, x25
00000000002397b8	bl	__ZN6CDText11ClearParserEv
00000000002397bc	ldr	x8, [x25]
00000000002397c0	ldr	x8, [x8, #0x480]
00000000002397c4	mov	x0, x25
00000000002397c8	mov	x1, x23
00000000002397cc	mov	w2, #0x0
00000000002397d0	blr	x8
00000000002397d4	mov	x0, x19
00000000002397d8	mov	x1, x23
00000000002397dc	mov	x3, x24
00000000002397e0	mov	x4, x20
00000000002397e4	bl	__ZN6CDAtom16ResolveAtomLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_mR17AtomLabelResolver
00000000002397e8	cbz	w26, 0x239878
00000000002397ec	mov	x0, x19
00000000002397f0	bl	__ZNK6CDAtom14HasStereoBondsEv
00000000002397f4	cbz	w0, 0x239804
00000000002397f8	mov	x0, x19
00000000002397fc	bl	__ZN6CDAtom15InvertChiralityEv
0000000000239800	b	0x239878
0000000000239804	add	x0, sp, #0x18
0000000000239808	add	x4, sp, #0x8
000000000023980c	mov	x1, x21
0000000000239810	mov	x2, #0x0
0000000000239814	mov	w3, #0x2
0000000000239818	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000023981c	ldrsb	w8, [sp, #0x2f]
0000000000239820	tbnz	w8, #0x1f, 0x239840
0000000000239824	cmp	w8, #0x2
0000000000239828	b.ne	0x239878
000000000023982c	ldrh	w8, [sp, #0x18]
0000000000239830	mov	w9, #0x2d44
0000000000239834	cmp	w8, w9
0000000000239838	b.ne	0x239878
000000000023983c	b	0x239860
0000000000239840	ldp	x0, x8, [sp, #0x18]
0000000000239844	cmp	x8, #0x2
0000000000239848	b.ne	0x239874
000000000023984c	ldrh	w24, [x0]
0000000000239850	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000239854	mov	w8, #0x2d44
0000000000239858	cmp	w24, w8
000000000023985c	b.ne	0x239878
0000000000239860	mov	x0, x21
0000000000239864	mov	x1, #0x0
0000000000239868	mov	w2, #0x2
000000000023986c	bl	0x57547c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
0000000000239870	b	0x239878
0000000000239874	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000239878	ldrsb	w9, [x21, #0x17]
000000000023987c	and	x8, x9, #0xff
0000000000239880	tbnz	w9, #0x1f, 0x239890
0000000000239884	mov	x9, x8
0000000000239888	cbnz	x9, 0x239898
000000000023988c	b	0x239934
0000000000239890	ldr	x9, [x21, #0x8]
0000000000239894	cbz	x9, 0x239934
0000000000239898	sxtb	w9, w8
000000000023989c	ldr	x10, [x21, #0x8]
00000000002398a0	cmp	w9, #0x0
00000000002398a4	csel	x2, x10, x8, lt
00000000002398a8	ldrb	w10, [x23, #0x17]
00000000002398ac	sxtb	w9, w10
00000000002398b0	ldr	x11, [x23, #0x8]
00000000002398b4	cmp	w9, #0x0
00000000002398b8	csel	x10, x11, x10, lt
00000000002398bc	cmp	x2, x10
00000000002398c0	b.ne	0x239910
00000000002398c4	ldr	x10, [x23]
00000000002398c8	cmp	w9, #0x0
00000000002398cc	csel	x1, x10, x23, lt
00000000002398d0	tbnz	w8, #0x7, 0x239904
00000000002398d4	cbz	x2, 0x239934
00000000002398d8	sub	x8, x8, #0x1
00000000002398dc	mov	x9, x21
00000000002398e0	ldrb	w10, [x9], #0x1
00000000002398e4	ldrb	w11, [x1], #0x1
00000000002398e8	cmp	w10, w11
00000000002398ec	ccmp	x8, #0x0, #0x4, eq
00000000002398f0	sub	x8, x8, #0x1
00000000002398f4	b.ne	0x2398e0
00000000002398f8	cmp	w10, w11
00000000002398fc	b.ne	0x239910
0000000000239900	b	0x239934
0000000000239904	ldr	x0, [x21]
0000000000239908	bl	0x575e84 ; symbol stub for: _memcmp
000000000023990c	cbz	w0, 0x239934
0000000000239910	ldr	x0, [x19, #0xf8]
0000000000239914	strb	w22, [x0, #0x1a8]
0000000000239918	mov	w8, #0xf
000000000023991c	str	w8, [x0, #0x188]
0000000000239920	ldr	x8, [x0]
0000000000239924	ldr	x8, [x8, #0x480]
0000000000239928	mov	x1, x21
000000000023992c	mov	w2, #0x1
0000000000239930	blr	x8
0000000000239934	ldr	x8, [x19, #0xf8]
0000000000239938	ldrsb	w9, [x8, #0x107]
000000000023993c	tbnz	w9, #0x1f, 0x239948
0000000000239940	and	x1, x9, #0xff
0000000000239944	b	0x23994c
0000000000239948	ldr	x1, [x8, #0xf8]
000000000023994c	mov	x0, x19
0000000000239950	bl	__ZN6CDAtom20CheckBondAttachmentsEi
0000000000239954	ldr	w8, [x20]
0000000000239958	cbz	w8, 0x239a40
000000000023995c	str	wzr, [sp, #0x18]
0000000000239960	str	xzr, [sp, #0x20]
0000000000239964	strb	wzr, [sp, #0x28]
0000000000239968	add	x8, sp, #0x18
000000000023996c	add	x20, x8, #0x14
0000000000239970	mov	x0, x20
0000000000239974	mov	w1, #0x3
0000000000239978	bl	__ZN7CDColorC1E11ColorMethod
000000000023997c	ldr	x8, [x19]
0000000000239980	ldr	x8, [x8, #0x50]
0000000000239984	mov	x0, x19
0000000000239988	mov	w1, #0x81a
000000000023998c	blr	x8
0000000000239990	bl	__ZNK9CDVariant5AsIntEv
0000000000239994	strh	w0, [sp, #0x1a]
0000000000239998	ldr	x8, [x19]
000000000023999c	ldr	x8, [x8, #0x50]
00000000002399a0	mov	x0, x19
00000000002399a4	mov	w1, #0x81c
00000000002399a8	blr	x8
00000000002399ac	bl	__ZNK9CDVariant8AsDoubleEv
00000000002399b0	str	d0, [sp, #0x20]
00000000002399b4	ldr	x8, [x19]
00000000002399b8	ldr	x8, [x8, #0x50]
00000000002399bc	mov	x0, x19
00000000002399c0	mov	w1, #0x81e
00000000002399c4	blr	x8
00000000002399c8	bl	__ZNK9CDVariant5AsIntEv
00000000002399cc	and	w8, w0, #0xffffff9f
00000000002399d0	strb	w8, [sp, #0x28]
00000000002399d4	ldr	x0, [x19, #0xf8]
00000000002399d8	ldr	x8, [x0]
00000000002399dc	ldr	x9, [x8, #0x308]
00000000002399e0	add	x8, sp, #0x8
00000000002399e4	blr	x9
00000000002399e8	ldur	q0, [sp, #0x8]
00000000002399ec	stur	q0, [sp, #0x2c]
00000000002399f0	strh	wzr, [sp, #0x18]
00000000002399f4	ldr	x21, [x19, #0xf8]
00000000002399f8	ldr	x22, [x21, #0x108]
00000000002399fc	str	x22, [x21, #0x110]
0000000000239a00	ldr	x8, [x21, #0x118]
0000000000239a04	cmp	x22, x8
0000000000239a08	b.eq	0x239a34
0000000000239a0c	ldur	q0, [sp, #0x18]
0000000000239a10	ldrb	w8, [sp, #0x28]
0000000000239a14	strb	w8, [x22, #0x10]
0000000000239a18	str	q0, [x22]
0000000000239a1c	add	x0, x22, #0x14
0000000000239a20	mov	x1, x20
0000000000239a24	bl	__ZN7CDColorC1ERKS_
0000000000239a28	add	x8, x22, #0x28
0000000000239a2c	str	x8, [x21, #0x110]
0000000000239a30	b	0x239a40
0000000000239a34	add	x0, x21, #0x108
0000000000239a38	add	x1, sp, #0x18
0000000000239a3c	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
0000000000239a40	ldr	x20, [x19, #0xf8]
0000000000239a44	adrp	x0, 1001 ; 0x622000
0000000000239a48	add	x0, x0, #0xbb3 ; literal pool for: "enableSequenceEdit"
0000000000239a4c	bl	__Z11GetPrefBoolPKc
0000000000239a50	tbz	w0, #0x0, 0x239a5c
0000000000239a54	mov	w8, #0x1
0000000000239a58	b	0x239a68
0000000000239a5c	mov	x0, x19
0000000000239a60	bl	__ZNK6CDAtom9IsResidueEv
0000000000239a64	eor	w8, w0, #0x1
0000000000239a68	strb	w8, [sp, #0x18]
0000000000239a6c	ldr	x8, [x20]
0000000000239a70	ldr	x8, [x8, #0x498]
0000000000239a74	add	x1, sp, #0x18
0000000000239a78	mov	x0, x20
0000000000239a7c	blr	x8
0000000000239a80	ldr	x8, [x19]
0000000000239a84	ldr	x8, [x8, #0xb0]
0000000000239a88	mov	x0, x19
0000000000239a8c	blr	x8
0000000000239a90	ldr	x8, [x19]
0000000000239a94	ldr	x8, [x8, #0xb8]
0000000000239a98	mov	x0, x19
0000000000239a9c	blr	x8
0000000000239aa0	ldp	x29, x30, [sp, #0x80]
0000000000239aa4	ldp	x20, x19, [sp, #0x70]
0000000000239aa8	ldp	x22, x21, [sp, #0x60]
0000000000239aac	ldp	x24, x23, [sp, #0x50]
0000000000239ab0	ldp	x26, x25, [sp, #0x40]
0000000000239ab4	add	sp, sp, #0x90
0000000000239ab8	ret
0000000000239abc	str	x22, [x21, #0x110]
0000000000239ac0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDAtom::InvertChirality()`

- **符号原名**：`__ZN6CDAtom15InvertChiralityEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：240 行

```asm
000000000023a4b0	sub	sp, sp, #0x80
000000000023a4b4	stp	x26, x25, [sp, #0x30]
000000000023a4b8	stp	x24, x23, [sp, #0x40]
000000000023a4bc	stp	x22, x21, [sp, #0x50]
000000000023a4c0	stp	x20, x19, [sp, #0x60]
000000000023a4c4	stp	x29, x30, [sp, #0x70]
000000000023a4c8	add	x29, sp, #0x70
000000000023a4cc	mov	x19, x0
000000000023a4d0	mov	w0, #0x20
000000000023a4d4	bl	0x5759bc ; symbol stub for: __Znwm
000000000023a4d8	mov	x20, x0
000000000023a4dc	ldr	x8, [x19, #0x70]
000000000023a4e0	ldr	x1, [x8, #0x8]
000000000023a4e4	mov	w2, #0xd2
000000000023a4e8	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000023a4ec	adrp	x8, 1115 ; 0x695000
000000000023a4f0	add	x8, x8, #0xba0
000000000023a4f4	add	x8, x8, #0x10
000000000023a4f8	str	x8, [x20]
000000000023a4fc	str	x19, [x20, #0x18]
000000000023a500	ldr	x8, [x19]
000000000023a504	ldr	x8, [x8, #0x1c8]
000000000023a508	mov	x0, x19
000000000023a50c	mov	x1, x20
000000000023a510	mov	w2, #0x1
000000000023a514	blr	x8
000000000023a518	adrp	x8, 1174 ; 0x6d0000
000000000023a51c	add	x8, x8, #0xb90
000000000023a520	ldaprb	w8, [x8]
000000000023a524	tbz	w8, #0x0, 0x23a7ec
000000000023a528	mov	w8, #0x704
000000000023a52c	strh	w8, [sp, #0x18]
000000000023a530	adrp	x20, 1174 ; 0x6d0000
000000000023a534	add	x20, x20, #0xb78
000000000023a538	add	x1, sp, #0x18
000000000023a53c	add	x2, sp, #0x18
000000000023a540	mov	x0, x20
000000000023a544	bl	__ZNSt3__16__treeINS_12__value_typeIaaEENS_19__map_value_compareIaS2_NS_4lessIaEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIaJNS_4pairIaaEEEEENSB_INS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000023a548	mov	w8, #0x805
000000000023a54c	strh	w8, [sp, #0x18]
000000000023a550	add	x1, sp, #0x18
000000000023a554	add	x2, sp, #0x18
000000000023a558	mov	x0, x20
000000000023a55c	bl	__ZNSt3__16__treeINS_12__value_typeIaaEENS_19__map_value_compareIaS2_NS_4lessIaEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIaJNS_4pairIaaEEEEENSB_INS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000023a560	mov	w8, #0x80b
000000000023a564	strh	w8, [sp, #0x18]
000000000023a568	add	x1, sp, #0x18
000000000023a56c	add	x2, sp, #0x18
000000000023a570	mov	x0, x20
000000000023a574	bl	__ZNSt3__16__treeINS_12__value_typeIaaEENS_19__map_value_compareIaS2_NS_4lessIaEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIaJNS_4pairIaaEEEEENSB_INS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000023a578	mov	w8, #0x70a
000000000023a57c	strh	w8, [sp, #0x18]
000000000023a580	add	x1, sp, #0x18
000000000023a584	add	x2, sp, #0x18
000000000023a588	mov	x0, x20
000000000023a58c	bl	__ZNSt3__16__treeINS_12__value_typeIaaEENS_19__map_value_compareIaS2_NS_4lessIaEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIaJNS_4pairIaaEEEEENSB_INS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000023a590	ldr	x8, [x19, #0xf8]
000000000023a594	cbz	x8, 0x23a69c
000000000023a598	ldr	x21, [x8, #0x1b0]
000000000023a59c	cbz	x21, 0x23a694
000000000023a5a0	ldr	x8, [x21]
000000000023a5a4	ldr	x8, [x8, #0x70]
000000000023a5a8	mov	x0, x21
000000000023a5ac	blr	x8
000000000023a5b0	cbz	w0, 0x23a694
000000000023a5b4	mov	x0, x21
000000000023a5b8	bl	__ZN11LabelParser19GetContractedParserEv
000000000023a5bc	mov	x22, x0
000000000023a5c0	ldrb	w8, [x21, #0x38]
000000000023a5c4	cbnz	w8, 0x23a5d8
000000000023a5c8	ldr	x8, [x21]
000000000023a5cc	ldr	x8, [x8, #0x10]
000000000023a5d0	mov	x0, x21
000000000023a5d4	blr	x8
000000000023a5d8	mov	w23, #0x0
000000000023a5dc	ldr	x25, [x21, #0x20]
000000000023a5e0	adrp	x24, 1174 ; 0x6d0000
000000000023a5e4	add	x24, x24, #0xb80
000000000023a5e8	ldrb	w8, [x21, #0x38]
000000000023a5ec	cbnz	w8, 0x23a600
000000000023a5f0	ldr	x8, [x21]
000000000023a5f4	ldr	x8, [x8, #0x10]
000000000023a5f8	mov	x0, x21
000000000023a5fc	blr	x8
000000000023a600	ldr	x8, [x21, #0x28]
000000000023a604	cmp	x25, x8
000000000023a608	b.eq	0x23a6a4
000000000023a60c	ldrb	w8, [x25, #0x4]
000000000023a610	cmp	w8, #0x1
000000000023a614	b.ne	0x23a68c
000000000023a618	mov	x8, x20
000000000023a61c	ldr	x9, [x8], #0x8
000000000023a620	cmp	x9, x8
000000000023a624	b.eq	0x23a68c
000000000023a628	ldrb	w8, [x25, #0x5]
000000000023a62c	ldrb	w11, [x9, #0x19]
000000000023a630	ldrb	w10, [x9, #0x1a]
000000000023a634	cmp	w8, w11
000000000023a638	b.eq	0x23a684
000000000023a63c	cmp	w8, w10
000000000023a640	b.eq	0x23a680
000000000023a644	ldr	x11, [x9, #0x8]
000000000023a648	cbz	x11, 0x23a65c
000000000023a64c	mov	x10, x11
000000000023a650	ldr	x11, [x11]
000000000023a654	cbnz	x11, 0x23a64c
000000000023a658	b	0x23a670
000000000023a65c	ldr	x10, [x9, #0x10]
000000000023a660	ldr	x11, [x10]
000000000023a664	cmp	x11, x9
000000000023a668	mov	x9, x10
000000000023a66c	b.ne	0x23a65c
000000000023a670	mov	x9, x10
000000000023a674	cmp	x10, x24
000000000023a678	b.ne	0x23a62c
000000000023a67c	b	0x23a68c
000000000023a680	mov	x10, x11
000000000023a684	strb	w10, [x25, #0x5]
000000000023a688	mov	w23, #0x1
000000000023a68c	add	x25, x25, #0x6
000000000023a690	b	0x23a5e8
000000000023a694	mov	w23, #0x0
000000000023a698	b	0x23a7b8
000000000023a69c	mov	w20, #0x0
000000000023a6a0	b	0x23a7bc
000000000023a6a4	cbz	x22, 0x23a7b8
000000000023a6a8	add	x8, sp, #0x18
000000000023a6ac	mov	x0, x22
000000000023a6b0	bl	__ZNK21LabelParserContracted10GetObjectsEv
000000000023a6b4	mov	x8, sp
000000000023a6b8	stp	xzr, xzr, [sp, #0x8]
000000000023a6bc	add	x21, x8, #0x8
000000000023a6c0	str	x21, [sp]
000000000023a6c4	mov	x0, sp
000000000023a6c8	add	x1, sp, #0x18
000000000023a6cc	bl	__ZN11CDObjectSetI6CDBondE5UnionERKS_I8CDObjectE
000000000023a6d0	ldr	x22, [sp]
000000000023a6d4	cmp	x22, x21
000000000023a6d8	b.eq	0x23a7a0
000000000023a6dc	ldr	x8, [x22, #0x20]
000000000023a6e0	ldr	w9, [x8, #0x10c]
000000000023a6e4	cmp	w9, #0x1
000000000023a6e8	b.ne	0x23a768
000000000023a6ec	mov	x9, x20
000000000023a6f0	ldr	x10, [x9], #0x8
000000000023a6f4	cmp	x10, x9
000000000023a6f8	b.eq	0x23a768
000000000023a6fc	ldrb	w9, [x8, #0x108]
000000000023a700	ldrb	w12, [x10, #0x19]
000000000023a704	ldrb	w11, [x10, #0x1a]
000000000023a708	cmp	w9, w12
000000000023a70c	b.eq	0x23a758
000000000023a710	cmp	w9, w11
000000000023a714	b.eq	0x23a754
000000000023a718	ldr	x12, [x10, #0x8]
000000000023a71c	cbz	x12, 0x23a730
000000000023a720	mov	x11, x12
000000000023a724	ldr	x12, [x12]
000000000023a728	cbnz	x12, 0x23a720
000000000023a72c	b	0x23a744
000000000023a730	ldr	x11, [x10, #0x10]
000000000023a734	ldr	x12, [x11]
000000000023a738	cmp	x12, x10
000000000023a73c	mov	x10, x11
000000000023a740	b.ne	0x23a730
000000000023a744	mov	x10, x11
000000000023a748	cmp	x11, x24
000000000023a74c	b.ne	0x23a700
000000000023a750	b	0x23a768
000000000023a754	mov	x11, x12
000000000023a758	sxtb	w1, w11
000000000023a75c	mov	x0, x8
000000000023a760	bl	__ZN6CDBond11SetBondTypeEa
000000000023a764	mov	w23, #0x1
000000000023a768	ldr	x9, [x22, #0x8]
000000000023a76c	cbz	x9, 0x23a780
000000000023a770	mov	x8, x9
000000000023a774	ldr	x9, [x9]
000000000023a778	cbnz	x9, 0x23a770
000000000023a77c	b	0x23a794
000000000023a780	ldr	x8, [x22, #0x10]
000000000023a784	ldr	x9, [x8]
000000000023a788	cmp	x9, x22
000000000023a78c	mov	x22, x8
000000000023a790	b.ne	0x23a780
000000000023a794	mov	x22, x8
000000000023a798	cmp	x8, x21
000000000023a79c	b.ne	0x23a6dc
000000000023a7a0	ldr	x1, [sp, #0x8]
000000000023a7a4	mov	x0, sp
000000000023a7a8	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000023a7ac	ldr	x1, [sp, #0x20]
000000000023a7b0	add	x0, sp, #0x18
000000000023a7b4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000023a7b8	and	w20, w23, #0x1
000000000023a7bc	ldr	x8, [x19]
000000000023a7c0	ldr	x8, [x8, #0x348]
000000000023a7c4	mov	x0, x19
000000000023a7c8	blr	x8
000000000023a7cc	mov	x0, x20
000000000023a7d0	ldp	x29, x30, [sp, #0x70]
000000000023a7d4	ldp	x20, x19, [sp, #0x60]
000000000023a7d8	ldp	x22, x21, [sp, #0x50]
000000000023a7dc	ldp	x24, x23, [sp, #0x40]
000000000023a7e0	ldp	x26, x25, [sp, #0x30]
000000000023a7e4	add	sp, sp, #0x80
000000000023a7e8	ret
000000000023a7ec	adrp	x0, 1174 ; 0x6d0000
000000000023a7f0	add	x0, x0, #0xb90
000000000023a7f4	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
000000000023a7f8	cbz	w0, 0x23a528
000000000023a7fc	adrp	x1, 1174 ; 0x6d0000
000000000023a800	add	x1, x1, #0xb78
000000000023a804	str	xzr, [x1, #0x10]
000000000023a808	mov	x8, x1
000000000023a80c	str	xzr, [x8, #0x8]!
000000000023a810	str	x8, [x1]
000000000023a814	adrp	x0, 4 ; 0x23e000
000000000023a818	add	x0, x0, #0x9e8
000000000023a81c	adrp	x2, -570 ; 0x0
000000000023a820	add	x2, x2, #0x0
000000000023a824	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
000000000023a828	adrp	x0, 1174 ; 0x6d0000
000000000023a82c	add	x0, x0, #0xb90
000000000023a830	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
000000000023a834	b	0x23a528
000000000023a838	b	0x23a83c
000000000023a83c	mov	x19, x0
000000000023a840	ldr	x1, [sp, #0x8]
000000000023a844	mov	x0, sp
000000000023a848	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000023a84c	ldr	x1, [sp, #0x20]
000000000023a850	add	x0, sp, #0x18
000000000023a854	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000023a858	b	0x23a868
000000000023a85c	mov	x19, x0
000000000023a860	mov	x0, x20
000000000023a864	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023a868	mov	x0, x19
000000000023a86c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDAtom::IsPeptide() const`

- **符号原名**：`__ZNK6CDAtom9IsPeptideEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：227 行

```asm
0000000000237c28	stp	x28, x27, [sp, #-0x60]!
0000000000237c2c	stp	x26, x25, [sp, #0x10]
0000000000237c30	stp	x24, x23, [sp, #0x20]
0000000000237c34	stp	x22, x21, [sp, #0x30]
0000000000237c38	stp	x20, x19, [sp, #0x40]
0000000000237c3c	stp	x29, x30, [sp, #0x50]
0000000000237c40	add	x29, sp, #0x50
0000000000237c44	sub	sp, sp, #0x1b0
0000000000237c48	ldr	w8, [x0, #0x138]
0000000000237c4c	cmp	w8, #0x6
0000000000237c50	b.ne	0x237c5c
0000000000237c54	mov	w0, #0x1
0000000000237c58	b	0x237f64
0000000000237c5c	ldr	x8, [x0, #0xf8]
0000000000237c60	cbz	x8, 0x237f60
0000000000237c64	ldrsb	w9, [x8, #0x107]
0000000000237c68	tbnz	w9, #0x1f, 0x237c78
0000000000237c6c	and	x9, x9, #0xff
0000000000237c70	cbnz	x9, 0x237c80
0000000000237c74	b	0x237f60
0000000000237c78	ldr	x9, [x8, #0xf8]
0000000000237c7c	cbz	x9, 0x237f60
0000000000237c80	ldr	x19, [x8, #0x1b0]
0000000000237c84	cbz	x19, 0x237f60
0000000000237c88	adrp	x21, 1125 ; 0x69c000
0000000000237c8c	add	x21, x21, #0x570
0000000000237c90	adrp	x2, 1125 ; 0x69c000
0000000000237c94	add	x2, x2, #0x628
0000000000237c98	mov	x0, x19
0000000000237c9c	mov	x1, x21
0000000000237ca0	mov	x3, #0x0
0000000000237ca4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000237ca8	mov	x20, x0
0000000000237cac	adrp	x2, 1125 ; 0x69c000
0000000000237cb0	add	x2, x2, #0x610
0000000000237cb4	mov	x0, x19
0000000000237cb8	mov	x1, x21
0000000000237cbc	mov	x3, #0x0
0000000000237cc0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000237cc4	cbz	x20, 0x237d58
0000000000237cc8	add	x8, sp, #0xd8
0000000000237ccc	mov	x0, x20
0000000000237cd0	bl	__ZNK21LabelParserContracted19GetAttachmentPointsEv
0000000000237cd4	ldp	x19, x8, [sp, #0xd8]
0000000000237cd8	cmp	x19, x8
0000000000237cdc	b.eq	0x237f38
0000000000237ce0	mov	w23, #0x0
0000000000237ce4	mov	w22, #0x0
0000000000237ce8	ldr	x8, [x19]
0000000000237cec	ldp	x9, x10, [x8, #0x148]
0000000000237cf0	cmp	x9, x10
0000000000237cf4	b.eq	0x237d3c
0000000000237cf8	ldr	x9, [x9]
0000000000237cfc	ldp	x10, x9, [x9, #0xf0]
0000000000237d00	cmp	x9, x8
0000000000237d04	csel	x11, x10, xzr, eq
0000000000237d08	cmp	x10, x8
0000000000237d0c	csel	x20, x9, x11, eq
0000000000237d10	cbz	x20, 0x237d3c
0000000000237d14	mov	x0, x20
0000000000237d18	bl	__ZNK6CDAtom10IsCarbonylEv
0000000000237d1c	cbz	w0, 0x237d28
0000000000237d20	add	w23, w23, #0x1
0000000000237d24	b	0x237d3c
0000000000237d28	mov	x0, x20
0000000000237d2c	mov	w1, #0x7
0000000000237d30	mov	w2, #0x1
0000000000237d34	bl	__ZNK6CDAtom9IsElementEib
0000000000237d38	add	w22, w22, w0
0000000000237d3c	add	x19, x19, #0x8
0000000000237d40	ldr	x8, [sp, #0xe0]
0000000000237d44	cmp	x19, x8
0000000000237d48	b.ne	0x237ce8
0000000000237d4c	ldr	x19, [sp, #0xd8]
0000000000237d50	cbnz	x19, 0x237f44
0000000000237d54	b	0x237f50
0000000000237d58	mov	x19, x0
0000000000237d5c	cbz	x0, 0x237f60
0000000000237d60	ldrb	w8, [x19, #0x38]
0000000000237d64	cbnz	w8, 0x237d78
0000000000237d68	ldr	x8, [x19]
0000000000237d6c	ldr	x8, [x8, #0x10]
0000000000237d70	mov	x0, x19
0000000000237d74	blr	x8
0000000000237d78	ldp	x9, x8, [x19, #0x8]
0000000000237d7c	sub	x8, x8, x9
0000000000237d80	asr	x8, x8, #4
0000000000237d84	mov	x9, #0x4ec5
0000000000237d88	movk	x9, #0xc4ec, lsl #16
0000000000237d8c	movk	x9, #0xec4e, lsl #32
0000000000237d90	movk	x9, #0x4ec4, lsl #48
0000000000237d94	mul	x8, x8, x9
0000000000237d98	cmp	x8, #0x4
0000000000237d9c	b.lo	0x237f60
0000000000237da0	ldp	x24, x8, [x19, #0x20]
0000000000237da4	cmp	x24, x8
0000000000237da8	b.eq	0x237f60
0000000000237dac	mov	w23, #0x0
0000000000237db0	mov	w22, #0x0
0000000000237db4	add	x9, sp, #0x8
0000000000237db8	add	x20, x9, #0x60
0000000000237dbc	add	x9, sp, #0xd8
0000000000237dc0	add	x21, x9, #0x60
0000000000237dc4	mov	w25, #0xd0
0000000000237dc8	mov	w26, #0x6
0000000000237dcc	ldrsh	w9, [x24]
0000000000237dd0	tbz	w9, #0x1f, 0x237e38
0000000000237dd4	ldrsh	x8, [x24, #0x2]
0000000000237dd8	ldr	x9, [x19, #0x8]
0000000000237ddc	smaddl	x1, w8, w25, x9
0000000000237de0	add	x0, sp, #0xd8
0000000000237de4	bl	__ZN12AtomTabEntryC2ERKS_
0000000000237de8	ldrh	w8, [sp, #0xf0]
0000000000237dec	cmp	w8, #0x6
0000000000237df0	b.eq	0x237e48
0000000000237df4	cmp	w8, #0x7
0000000000237df8	cinc	w22, w22, eq
0000000000237dfc	ldr	x0, [sp, #0x190]
0000000000237e00	cbz	x0, 0x237e0c
0000000000237e04	str	x0, [sp, #0x198]
0000000000237e08	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000237e0c	mov	x0, x21
0000000000237e10	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
0000000000237e14	ldr	x0, [sp, #0x110]
0000000000237e18	cbz	x0, 0x237e24
0000000000237e1c	str	x0, [sp, #0x118]
0000000000237e20	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000237e24	ldrsb	w8, [sp, #0xef]
0000000000237e28	tbz	w8, #0x1f, 0x237e34
0000000000237e2c	ldr	x0, [sp, #0xd8]
0000000000237e30	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000237e34	ldr	x8, [x19, #0x28]
0000000000237e38	add	x24, x24, #0x6
0000000000237e3c	cmp	x24, x8
0000000000237e40	b.ne	0x237dcc
0000000000237e44	b	0x237f50
0000000000237e48	ldr	x27, [sp, #0x110]
0000000000237e4c	ldr	x8, [sp, #0x118]
0000000000237e50	cmp	x27, x8
0000000000237e54	b.eq	0x237dfc
0000000000237e58	ldrsw	x8, [x27]
0000000000237e5c	ldr	x9, [x19, #0x20]
0000000000237e60	smaddl	x9, w8, w26, x9
0000000000237e64	ldrb	w8, [x9, #0x4]
0000000000237e68	cmp	w8, #0x2
0000000000237e6c	b.ne	0x237f30
0000000000237e70	ldrh	w8, [x9]
0000000000237e74	ldrh	w28, [x9, #0x2]
0000000000237e78	tbnz	w8, #0xf, 0x237ec8
0000000000237e7c	ldr	x9, [x19, #0x8]
0000000000237e80	smaddl	x1, w8, w25, x9
0000000000237e84	add	x0, sp, #0x8
0000000000237e88	bl	__ZN12AtomTabEntryC2ERKS_
0000000000237e8c	ldrh	w8, [sp, #0x20]
0000000000237e90	cmp	w8, #0x8
0000000000237e94	cinc	w23, w23, eq
0000000000237e98	ldr	x0, [sp, #0xc0]
0000000000237e9c	cbz	x0, 0x237ea8
0000000000237ea0	str	x0, [sp, #0xc8]
0000000000237ea4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000237ea8	mov	x0, x20
0000000000237eac	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
0000000000237eb0	ldr	x0, [sp, #0x40]
0000000000237eb4	cbz	x0, 0x237ec0
0000000000237eb8	str	x0, [sp, #0x48]
0000000000237ebc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000237ec0	ldrsb	w8, [sp, #0x1f]
0000000000237ec4	tbnz	w8, #0x1f, 0x237f24
0000000000237ec8	tbnz	w28, #0xf, 0x237f30
0000000000237ecc	ldr	x8, [x19, #0x8]
0000000000237ed0	smaddl	x1, w28, w25, x8
0000000000237ed4	add	x0, sp, #0x8
0000000000237ed8	bl	__ZN12AtomTabEntryC2ERKS_
0000000000237edc	ldrh	w8, [sp, #0x20]
0000000000237ee0	cmp	w8, #0x8
0000000000237ee4	cinc	w23, w23, eq
0000000000237ee8	ldr	x0, [sp, #0xc0]
0000000000237eec	cbz	x0, 0x237ef8
0000000000237ef0	str	x0, [sp, #0xc8]
0000000000237ef4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000237ef8	mov	x0, x20
0000000000237efc	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
0000000000237f00	ldr	x0, [sp, #0x40]
0000000000237f04	cbz	x0, 0x237f10
0000000000237f08	str	x0, [sp, #0x48]
0000000000237f0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000237f10	ldrsb	w8, [sp, #0x1f]
0000000000237f14	tbz	w8, #0x1f, 0x237f30
0000000000237f18	ldr	x0, [sp, #0x8]
0000000000237f1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000237f20	b	0x237f30
0000000000237f24	ldr	x0, [sp, #0x8]
0000000000237f28	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000237f2c	tbz	w28, #0xf, 0x237ecc
0000000000237f30	add	x27, x27, #0x4
0000000000237f34	b	0x237e4c
0000000000237f38	mov	w22, #0x0
0000000000237f3c	mov	w23, #0x0
0000000000237f40	cbz	x19, 0x237f50
0000000000237f44	str	x19, [sp, #0xe0]
0000000000237f48	mov	x0, x19
0000000000237f4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000237f50	cmp	w23, #0x1
0000000000237f54	b.lt	0x237f60
0000000000237f58	cmp	w22, #0x1
0000000000237f5c	b.ge	0x237c54
0000000000237f60	mov	w0, #0x0
0000000000237f64	add	sp, sp, #0x1b0
0000000000237f68	ldp	x29, x30, [sp, #0x50]
0000000000237f6c	ldp	x20, x19, [sp, #0x40]
0000000000237f70	ldp	x22, x21, [sp, #0x30]
0000000000237f74	ldp	x24, x23, [sp, #0x20]
0000000000237f78	ldp	x26, x25, [sp, #0x10]
0000000000237f7c	ldp	x28, x27, [sp], #0x60
0000000000237f80	ret
0000000000237f84	b	0x237f88
0000000000237f88	mov	x19, x0
0000000000237f8c	add	x0, sp, #0xd8
0000000000237f90	bl	__ZN12AtomTabEntryD1Ev
0000000000237f94	b	0x237fac
0000000000237f98	mov	x19, x0
0000000000237f9c	ldr	x0, [sp, #0xd8]
0000000000237fa0	cbz	x0, 0x237fac
0000000000237fa4	str	x0, [sp, #0xe0]
0000000000237fa8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000237fac	mov	x0, x19
0000000000237fb0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDAtom::GetOwnBounds() const`

- **符号原名**：`__ZNK6CDAtom12GetOwnBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：220 行

```asm
0000000000236720	sub	sp, sp, #0x90
0000000000236724	stp	d9, d8, [sp, #0x60]
0000000000236728	stp	x20, x19, [sp, #0x70]
000000000023672c	stp	x29, x30, [sp, #0x80]
0000000000236730	add	x29, sp, #0x80
0000000000236734	mov	x20, x0
0000000000236738	mov	x19, x8
000000000023673c	ldr	x0, [x0, #0x1f8]
0000000000236740	ldr	x8, [x0]
0000000000236744	ldr	x8, [x8, #0x10]
0000000000236748	blr	x8
000000000023674c	cbz	w0, 0x236774
0000000000236750	ldr	x0, [x20, #0x1f8]
0000000000236754	ldr	x8, [x0]
0000000000236758	ldr	x1, [x8, #0x20]
000000000023675c	mov	x8, x19
0000000000236760	ldp	x29, x30, [sp, #0x80]
0000000000236764	ldp	x20, x19, [sp, #0x70]
0000000000236768	ldp	d9, d8, [sp, #0x60]
000000000023676c	add	sp, sp, #0x90
0000000000236770	br	x1
0000000000236774	movi.2d	v0, #0000000000000000
0000000000236778	stp	q0, q0, [x19]
000000000023677c	ldr	x0, [x20, #0xf8]
0000000000236780	cbz	x0, 0x2367b0
0000000000236784	ldr	x8, [x0]
0000000000236788	ldr	x9, [x8, #0x1d0]
000000000023678c	add	x8, sp, #0x40
0000000000236790	blr	x9
0000000000236794	ldp	q0, q1, [sp, #0x40]
0000000000236798	stp	q0, q1, [x19]
000000000023679c	ldp	x29, x30, [sp, #0x80]
00000000002367a0	ldp	x20, x19, [sp, #0x70]
00000000002367a4	ldp	d9, d8, [sp, #0x60]
00000000002367a8	add	sp, sp, #0x90
00000000002367ac	ret
00000000002367b0	ldr	q3, [x20, #0x1e0]
00000000002367b4	ldr	w8, [x20, #0xf0]
00000000002367b8	sub	w8, w8, #0xa
00000000002367bc	cmp	w8, #0x7
00000000002367c0	b.hi	0x236854
00000000002367c4	adrp	x9, 861 ; 0x593000
00000000002367c8	add	x9, x9, #0x174
00000000002367cc	adr	x10, #16
00000000002367d0	ldrb	w11, [x9, x8]
00000000002367d4	add	x10, x10, x11, lsl #2
00000000002367d8	br	x10
00000000002367dc	mov	x0, x20
00000000002367e0	str	q3, [sp, #0x30]
00000000002367e4	bl	__ZNK6CDAtom8CalcHDotEv
00000000002367e8	b	0x236a2c
00000000002367ec	mov	x0, x20
00000000002367f0	str	q3, [sp, #0x30]
00000000002367f4	bl	__ZNK6CDAtom8CalcHDotEv
00000000002367f8	fmov	d8, d0
00000000002367fc	fneg	d9, d0
0000000000236800	mov	x0, x20
0000000000236804	bl	__ZNK8CDObject14GetPropLineWidEv
0000000000236808	fcmp	d8, #0.0
000000000023680c	fcsel	d1, d9, d8, mi
0000000000236810	fmov	d2, #2.00000000
0000000000236814	fadd	d1, d1, d2
0000000000236818	fmadd	d2, d1, d2, d2
000000000023681c	fadd	d0, d0, d2
0000000000236820	movi	d2, #0000000000000000
0000000000236824	fcsel	d2, d0, d2, mi
0000000000236828	ldr	q4, [sp, #0x30]
000000000023682c	mov	d3, v4[1]
0000000000236830	fsub	d2, d3, d2
0000000000236834	fmov	d3, #-0.50000000
0000000000236838	fmul	d3, d1, d3
000000000023683c	fadd	d3, d4, d3
0000000000236840	stp	d2, d3, [x19]
0000000000236844	fadd	d0, d0, d2
0000000000236848	fadd	d1, d1, d3
000000000023684c	stp	d0, d1, [x19, #0x10]
0000000000236850	b	0x23679c
0000000000236854	ext.16b	v0, v3, v3, #0x8
0000000000236858	str	q0, [x19]
000000000023685c	ldp	x8, x9, [x20, #0x148]
0000000000236860	cmp	x8, x9
0000000000236864	b.eq	0x236a4c
0000000000236868	movi.2d	v0, #0000000000000000
000000000023686c	ldr	x10, [x8], #0x8
0000000000236870	ldp	x11, x10, [x10, #0xf0]
0000000000236874	cmp	x10, x20
0000000000236878	csel	x12, x11, xzr, eq
000000000023687c	cmp	x11, x20
0000000000236880	csel	x10, x10, x12, eq
0000000000236884	ldr	q1, [x10, #0x1e0]
0000000000236888	fsub.2d	v1, v1, v3
000000000023688c	fadd.2d	v0, v0, v1
0000000000236890	cmp	x8, x9
0000000000236894	b.ne	0x23686c
0000000000236898	fcmgt.2d	v0, v0, #0.0
000000000023689c	fmov.2d	v1, #-1.00000000
00000000002368a0	fmov.2d	v2, #1.00000000
00000000002368a4	bsl.16b	v0, v2, v1
00000000002368a8	b	0x236a50
00000000002368ac	ldr	w8, [x20, #0x138]
00000000002368b0	cmp	w8, #0x4
00000000002368b4	b.ne	0x236a18
00000000002368b8	ldp	x8, x9, [x20, #0x148]
00000000002368bc	cmp	x9, x8
00000000002368c0	b.eq	0x23679c
00000000002368c4	ldr	d0, [x20, #0x1f0]
00000000002368c8	ldr	x8, [x8]
00000000002368cc	ldp	x9, x8, [x8, #0xf0]
00000000002368d0	cmp	x8, x20
00000000002368d4	csel	x10, x9, xzr, eq
00000000002368d8	cmp	x9, x20
00000000002368dc	csel	x8, x8, x10, eq
00000000002368e0	ldr	q1, [x8, #0x1e0]
00000000002368e4	fsub.2d	v2, v3, v1
00000000002368e8	ldr	d1, [x8, #0x1f0]
00000000002368ec	fsub	d0, d0, d1
00000000002368f0	fmul.2d	v1, v2, v2
00000000002368f4	mov	d1, v1[1]
00000000002368f8	fmla.d	d1, d2, v2[0]
00000000002368fc	fmadd	d0, d0, d0, d1
0000000000236900	fsqrt	d0, d0
0000000000236904	adrp	x8, 850 ; 0x588000
0000000000236908	ldr	d1, [x8, #0x3a0]
000000000023690c	fcmp	d0, d1
0000000000236910	str	q3, [sp, #0x30]
0000000000236914	b.le	0x236920
0000000000236918	dup.2d	v0, v0[0]
000000000023691c	fdiv.2d	v2, v2, v0
0000000000236920	str	q2, [sp, #0x20]
0000000000236924	mov	x0, x20
0000000000236928	bl	__ZNK8CDObject14GetPropBoldWidEv
000000000023692c	fmov	d1, #0.50000000
0000000000236930	fmul	d2, d0, d1
0000000000236934	ldr	q0, [sp, #0x20]
0000000000236938	mov	d0, v0[1]
000000000023693c	fneg	d0, d0
0000000000236940	stp	q0, q2, [sp]
0000000000236944	mov	x0, x20
0000000000236948	bl	__ZNK6CDAtom17CalcRankIndicatorEv
000000000023694c	ldp	q1, q2, [sp, #0x10]
0000000000236950	fmul.2d	v1, v2, v1[0]
0000000000236954	ldr	q3, [sp]
0000000000236958	zip1.2d	v2, v3, v2
000000000023695c	fmul.2d	v0, v2, v0[0]
0000000000236960	ldr	q7, [sp, #0x30]
0000000000236964	fadd.2d	v2, v7, v1
0000000000236968	fadd.2d	v3, v0, v2
000000000023696c	fcmgt.2d	v4, v3, v7
0000000000236970	bsl.16b	v4, v7, v3
0000000000236974	fsub.2d	v2, v2, v0
0000000000236978	fcmgt.2d	v5, v2, v4
000000000023697c	bif.16b	v4, v2, v5
0000000000236980	fsub.2d	v1, v7, v1
0000000000236984	fadd.2d	v5, v0, v1
0000000000236988	fcmgt.2d	v6, v5, v4
000000000023698c	bif.16b	v4, v5, v6
0000000000236990	fsub.2d	v0, v1, v0
0000000000236994	fcmgt.2d	v1, v0, v4
0000000000236998	bsl.16b	v1, v4, v0
000000000023699c	ext.16b	v1, v1, v1, #0x8
00000000002369a0	fcmgt.2d	v4, v7, v3
00000000002369a4	bit.16b	v3, v7, v4
00000000002369a8	fcmgt.2d	v4, v3, v2
00000000002369ac	bit.16b	v2, v3, v4
00000000002369b0	fcmgt.2d	v3, v2, v5
00000000002369b4	bif.16b	v2, v5, v3
00000000002369b8	fcmgt.2d	v3, v2, v0
00000000002369bc	bit.16b	v0, v2, v3
00000000002369c0	b	0x236a40
00000000002369c4	mov	x0, x20
00000000002369c8	str	q3, [sp, #0x30]
00000000002369cc	bl	__ZNK8CDObject14GetPropLineWidEv
00000000002369d0	fadd	d1, d0, d0
00000000002369d4	adrp	x8, 861 ; 0x593000
00000000002369d8	ldr	d2, [x8, #0x120]
00000000002369dc	fmul	d2, d1, d2
00000000002369e0	fmov	d3, #0.50000000
00000000002369e4	fmul	d0, d0, d3
00000000002369e8	fadd	d2, d0, d2
00000000002369ec	fmov	d3, #2.00000000
00000000002369f0	fmadd	d0, d1, d3, d0
00000000002369f4	ldr	q3, [sp, #0x30]
00000000002369f8	fsub	d1, d3, d2
00000000002369fc	fadd	d2, d3, d2
0000000000236a00	mov	d3, v3[1]
0000000000236a04	fsub	d4, d3, d0
0000000000236a08	stp	d4, d1, [x19]
0000000000236a0c	fadd	d0, d3, d0
0000000000236a10	stp	d0, d2, [x19, #0x10]
0000000000236a14	b	0x23679c
0000000000236a18	mov	x0, x20
0000000000236a1c	str	q3, [sp, #0x30]
0000000000236a20	bl	__ZNK6CDAtom17CalcRankIndicatorEv
0000000000236a24	fmov	d1, #0.50000000
0000000000236a28	fmul	d0, d0, d1
0000000000236a2c	dup.2d	v0, v0[0]
0000000000236a30	ldr	q2, [sp, #0x30]
0000000000236a34	fsub.2d	v1, v2, v0
0000000000236a38	ext.16b	v1, v1, v1, #0x8
0000000000236a3c	fadd.2d	v0, v0, v2
0000000000236a40	ext.16b	v0, v0, v0, #0x8
0000000000236a44	stp	q1, q0, [x19]
0000000000236a48	b	0x23679c
0000000000236a4c	fmov.2d	v0, #-1.00000000
0000000000236a50	fadd.2d	v0, v0, v3
0000000000236a54	ext.16b	v1, v0, v0, #0x8
0000000000236a58	str	q1, [x19, #0x10]
0000000000236a5c	fcmgt.2d	v1, v3, v0
0000000000236a60	xtn.2s	v1, v1
0000000000236a64	fmov	w8, s1
0000000000236a68	tbz	w8, #0x0, 0x236a74
0000000000236a6c	str	d0, [x19, #0x8]
0000000000236a70	str	d3, [x19, #0x18]
0000000000236a74	mov	d0, v0[1]
0000000000236a78	mov	d1, v3[1]
0000000000236a7c	fcmp	d1, d0
0000000000236a80	b.le	0x23679c
0000000000236a84	str	d0, [x19]
0000000000236a88	str	d1, [x19, #0x10]
0000000000236a8c	b	0x23679c
```

### `CDAtom::HideTag(CDObjectTag*)`

- **符号原名**：`__ZN6CDAtom7HideTagEP11CDObjectTag`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：211 行

```asm
00000000002414f4	sub	sp, sp, #0x70
00000000002414f8	stp	x20, x19, [sp, #0x50]
00000000002414fc	stp	x29, x30, [sp, #0x60]
0000000000241500	add	x29, sp, #0x60
0000000000241504	cbz	x1, 0x24180c
0000000000241508	mov	x19, x0
000000000024150c	add	x8, x1, #0x248
0000000000241510	ldrsb	w9, [x1, #0x25f]
0000000000241514	tbnz	w9, #0x1f, 0x24156c
0000000000241518	and	w9, w9, #0xff
000000000024151c	sub	w10, w9, #0x5
0000000000241520	cmp	w10, #0x9
0000000000241524	b.hi	0x241770
0000000000241528	adrp	x11, 850 ; 0x593000
000000000024152c	add	x11, x11, #0x19a
0000000000241530	adr	x12, #16
0000000000241534	ldrb	w13, [x11, x10]
0000000000241538	add	x12, x12, x13, lsl #2
000000000024153c	br	x12
0000000000241540	ldr	w9, [x8]
0000000000241544	mov	w10, #0x7473
0000000000241548	movk	w10, #0x7265, lsl #16
000000000024154c	add	w10, w10, #0xfe
0000000000241550	eor	w9, w9, w10
0000000000241554	ldrb	w8, [x8, #0x4]
0000000000241558	mov	w10, #0x79
000000000024155c	eor	w8, w8, w10
0000000000241560	orr	w8, w9, w8
0000000000241564	cbnz	w8, 0x241770
0000000000241568	b	0x2417b8
000000000024156c	ldr	x9, [x1, #0x250]
0000000000241570	cmp	x9, #0x5
0000000000241574	b.ne	0x2415a4
0000000000241578	ldr	x10, [x8]
000000000024157c	ldr	w11, [x10]
0000000000241580	mov	w12, #0x7473
0000000000241584	movk	w12, #0x7265, lsl #16
0000000000241588	add	w12, w12, #0xfe
000000000024158c	eor	w11, w11, w12
0000000000241590	ldrb	w10, [x10, #0x4]
0000000000241594	mov	w12, #0x79
0000000000241598	eor	w10, w10, w12
000000000024159c	orr	w10, w11, w10
00000000002415a0	cbz	w10, 0x2417b8
00000000002415a4	cmp	x9, #0x6
00000000002415a8	b.ne	0x2415d8
00000000002415ac	ldr	x9, [x8]
00000000002415b0	ldr	w10, [x9]
00000000002415b4	mov	w11, #0x7473
00000000002415b8	movk	w11, #0x7265, lsl #16
00000000002415bc	eor	w10, w10, w11
00000000002415c0	ldrh	w9, [x9, #0x4]
00000000002415c4	mov	w11, #0x6f65
00000000002415c8	eor	w9, w9, w11
00000000002415cc	orr	w9, w10, w9
00000000002415d0	cbz	w9, 0x241688
00000000002415d4	ldr	x9, [x1, #0x250]
00000000002415d8	cmp	x9, #0xe
00000000002415dc	b.ne	0x241620
00000000002415e0	ldr	x9, [x8]
00000000002415e4	ldr	x10, [x9]
00000000002415e8	mov	x11, #0x6e65
00000000002415ec	movk	x11, #0x6168, lsl #16
00000000002415f0	movk	x11, #0x636e, lsl #32
00000000002415f4	movk	x11, #0x6465, lsl #48
00000000002415f8	eor	x10, x10, x11
00000000002415fc	ldur	x9, [x9, #0x6]
0000000000241600	mov	x11, #0x6465
0000000000241604	movk	x11, #0x7473, lsl #16
0000000000241608	movk	x11, #0x7265, lsl #32
000000000024160c	movk	x11, #0x6f65, lsl #48
0000000000241610	eor	x9, x9, x11
0000000000241614	orr	x9, x10, x9
0000000000241618	cbz	x9, 0x241790
000000000024161c	ldr	x9, [x1, #0x250]
0000000000241620	cmp	x9, #0x6
0000000000241624	b.ne	0x241654
0000000000241628	ldr	x9, [x8]
000000000024162c	ldr	w10, [x9]
0000000000241630	mov	w11, #0x756e
0000000000241634	movk	w11, #0x626d, lsl #16
0000000000241638	eor	w10, w10, w11
000000000024163c	ldrh	w9, [x9, #0x4]
0000000000241640	mov	w11, #0x7265
0000000000241644	eor	w9, w9, w11
0000000000241648	orr	w9, w10, w9
000000000024164c	cbz	w9, 0x24171c
0000000000241650	ldr	x9, [x1, #0x250]
0000000000241654	cmp	x9, #0x9
0000000000241658	b.ne	0x241770
000000000024165c	ldr	x8, [x8]
0000000000241660	b	0x241744
0000000000241664	ldr	w10, [x8]
0000000000241668	mov	w11, #0x7473
000000000024166c	movk	w11, #0x7265, lsl #16
0000000000241670	eor	w10, w10, w11
0000000000241674	ldrh	w11, [x8, #0x4]
0000000000241678	mov	w12, #0x6f65
000000000024167c	eor	w11, w11, w12
0000000000241680	orr	w10, w10, w11
0000000000241684	cbnz	w10, 0x2416f0
0000000000241688	add	x0, sp, #0x8
000000000024168c	mov	w1, #0x0
0000000000241690	bl	__ZN9CDVariantC1Eb
0000000000241694	ldr	x8, [x19]
0000000000241698	ldr	x8, [x8, #0x58]
000000000024169c	add	x2, sp, #0x8
00000000002416a0	mov	x0, x19
00000000002416a4	mov	w1, #0x43b
00000000002416a8	blr	x8
00000000002416ac	b	0x241804
00000000002416b0	ldr	x10, [x8]
00000000002416b4	mov	x11, #0x6e65
00000000002416b8	movk	x11, #0x6168, lsl #16
00000000002416bc	movk	x11, #0x636e, lsl #32
00000000002416c0	movk	x11, #0x6465, lsl #48
00000000002416c4	eor	x10, x10, x11
00000000002416c8	ldur	x11, [x8, #0x6]
00000000002416cc	mov	x12, #0x6465
00000000002416d0	movk	x12, #0x7473, lsl #16
00000000002416d4	movk	x12, #0x7265, lsl #32
00000000002416d8	movk	x12, #0x6f65, lsl #48
00000000002416dc	eor	x11, x11, x12
00000000002416e0	orr	x10, x10, x11
00000000002416e4	cbz	x10, 0x241790
00000000002416e8	cmp	w9, #0x9
00000000002416ec	b.eq	0x241744
00000000002416f0	cmp	w9, #0x6
00000000002416f4	b.ne	0x241770
00000000002416f8	ldr	w9, [x8]
00000000002416fc	mov	w10, #0x756e
0000000000241700	movk	w10, #0x626d, lsl #16
0000000000241704	eor	w9, w9, w10
0000000000241708	ldrh	w8, [x8, #0x4]
000000000024170c	mov	w10, #0x7265
0000000000241710	eor	w8, w8, w10
0000000000241714	orr	w8, w9, w8
0000000000241718	cbnz	w8, 0x241770
000000000024171c	add	x0, sp, #0x8
0000000000241720	mov	w1, #0x0
0000000000241724	bl	__ZN9CDVariantC1Eb
0000000000241728	ldr	x8, [x19]
000000000024172c	ldr	x8, [x8, #0x58]
0000000000241730	add	x2, sp, #0x8
0000000000241734	mov	x0, x19
0000000000241738	mov	w1, #0x43c
000000000024173c	blr	x8
0000000000241740	b	0x241804
0000000000241744	ldr	x9, [x8]
0000000000241748	mov	x10, #0x6572
000000000024174c	movk	x10, #0x6973, lsl #16
0000000000241750	movk	x10, #0x7564, lsl #32
0000000000241754	movk	x10, #0x4965, lsl #48
0000000000241758	eor	x9, x9, x10
000000000024175c	ldrb	w8, [x8, #0x8]
0000000000241760	mov	w10, #0x44
0000000000241764	eor	x8, x8, x10
0000000000241768	orr	x8, x9, x8
000000000024176c	cbz	x8, 0x2417e0
0000000000241770	ldr	x8, [x1]
0000000000241774	ldr	x2, [x8, #0x28]
0000000000241778	mov	x0, x1
000000000024177c	mov	w1, #0x0
0000000000241780	ldp	x29, x30, [sp, #0x60]
0000000000241784	ldp	x20, x19, [sp, #0x50]
0000000000241788	add	sp, sp, #0x70
000000000024178c	br	x2
0000000000241790	add	x0, sp, #0x8
0000000000241794	mov	w1, #0x0
0000000000241798	bl	__ZN9CDVariantC1Eb
000000000024179c	ldr	x8, [x19]
00000000002417a0	ldr	x8, [x8, #0x58]
00000000002417a4	add	x2, sp, #0x8
00000000002417a8	mov	x0, x19
00000000002417ac	mov	w1, #0x445
00000000002417b0	blr	x8
00000000002417b4	b	0x241804
00000000002417b8	add	x0, sp, #0x8
00000000002417bc	mov	w1, #0x0
00000000002417c0	bl	__ZN9CDVariantC1Eb
00000000002417c4	ldr	x8, [x19]
00000000002417c8	ldr	x8, [x8, #0x58]
00000000002417cc	add	x2, sp, #0x8
00000000002417d0	mov	x0, x19
00000000002417d4	mov	w1, #0x43a
00000000002417d8	blr	x8
00000000002417dc	b	0x241804
00000000002417e0	add	x0, sp, #0x8
00000000002417e4	mov	w1, #0x0
00000000002417e8	bl	__ZN9CDVariantC1Eb
00000000002417ec	ldr	x8, [x19]
00000000002417f0	ldr	x8, [x8, #0x58]
00000000002417f4	add	x2, sp, #0x8
00000000002417f8	mov	x0, x19
00000000002417fc	mov	w1, #0x44a
0000000000241800	blr	x8
0000000000241804	add	x0, sp, #0x8
0000000000241808	bl	__ZN9CDVariantD1Ev
000000000024180c	ldp	x29, x30, [sp, #0x60]
0000000000241810	ldp	x20, x19, [sp, #0x50]
0000000000241814	add	sp, sp, #0x70
0000000000241818	ret
000000000024181c	b	0x24182c
0000000000241820	b	0x24182c
0000000000241824	b	0x24182c
0000000000241828	b	0x24182c
000000000024182c	mov	x19, x0
0000000000241830	add	x0, sp, #0x8
0000000000241834	bl	__ZN9CDVariantD1Ev
0000000000241838	mov	x0, x19
000000000024183c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDAtom::CalcPrimeLabelTags() const`

- **符号原名**：`__ZNK6CDAtom18CalcPrimeLabelTagsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：210 行

```asm
0000000000243440	sub	sp, sp, #0xd0
0000000000243444	stp	x28, x27, [sp, #0x70]
0000000000243448	stp	x26, x25, [sp, #0x80]
000000000024344c	stp	x24, x23, [sp, #0x90]
0000000000243450	stp	x22, x21, [sp, #0xa0]
0000000000243454	stp	x20, x19, [sp, #0xb0]
0000000000243458	stp	x29, x30, [sp, #0xc0]
000000000024345c	add	x29, sp, #0xc0
0000000000243460	mov	x19, x0
0000000000243464	bl	__ZNK8CDObject11GetFragmentEv
0000000000243468	cbz	x0, 0x243700
000000000024346c	mov	x0, x19
0000000000243470	bl	__ZNK8CDObject11GetFragmentEv
0000000000243474	ldr	x8, [x0]
0000000000243478	ldr	x8, [x8, #0x50]
000000000024347c	mov	w1, #0x835
0000000000243480	blr	x8
0000000000243484	bl	__ZNK9CDVariant6AsBoolEv
0000000000243488	mov	x22, x0
000000000024348c	mov	x0, x19
0000000000243490	mov	w1, #0x1
0000000000243494	bl	__ZN12_GLOBAL__N_111IsPrimeAtomERK6CDAtomi
0000000000243498	mov	x21, x0
000000000024349c	mov	x0, x19
00000000002434a0	mov	w1, #0x2
00000000002434a4	bl	__ZN12_GLOBAL__N_111IsPrimeAtomERK6CDAtomi
00000000002434a8	mov	x20, x0
00000000002434ac	mov	x0, x19
00000000002434b0	bl	__ZNK8CDObject11GetFragmentEv
00000000002434b4	ldr	x8, [x0]
00000000002434b8	ldr	x8, [x8, #0x50]
00000000002434bc	mov	w1, #0x835
00000000002434c0	blr	x8
00000000002434c4	bl	__ZNK9CDVariant6AsBoolEv
00000000002434c8	mov	x23, x0
00000000002434cc	mov	x0, x19
00000000002434d0	mov	w1, #0x1
00000000002434d4	bl	__ZN12_GLOBAL__N_111IsPrimeAtomERK6CDAtomi
00000000002434d8	mov	x25, x0
00000000002434dc	mov	x0, x19
00000000002434e0	mov	w1, #0x2
00000000002434e4	bl	__ZN12_GLOBAL__N_111IsPrimeAtomERK6CDAtomi
00000000002434e8	mov	x24, x0
00000000002434ec	adrp	x1, 980 ; 0x617000
00000000002434f0	add	x1, x1, #0x26d ; literal pool for: "monomerFivePrimeLabel"
00000000002434f4	add	x0, sp, #0x50
00000000002434f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002434fc	add	x1, sp, #0x50
0000000000243500	mov	x0, x19
0000000000243504	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000243508	mov	x26, x0
000000000024350c	ldrsb	w8, [sp, #0x67]
0000000000243510	tbz	w8, #0x1f, 0x24351c
0000000000243514	ldr	x0, [sp, #0x50]
0000000000243518	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000024351c	adrp	x1, 980 ; 0x617000
0000000000243520	add	x1, x1, #0x283 ; literal pool for: "monomerThreePrimeLabel"
0000000000243524	add	x0, sp, #0x50
0000000000243528	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000024352c	add	x1, sp, #0x50
0000000000243530	mov	x0, x19
0000000000243534	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000243538	mov	x27, x0
000000000024353c	ldrsb	w8, [sp, #0x67]
0000000000243540	tbnz	w8, #0x1f, 0x24354c
0000000000243544	cbnz	x26, 0x243558
0000000000243548	b	0x243570
000000000024354c	ldr	x0, [sp, #0x50]
0000000000243550	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000243554	cbz	x26, 0x243570
0000000000243558	and	w8, w23, w25
000000000024355c	tbnz	w8, #0x0, 0x243570
0000000000243560	ldr	x8, [x26]
0000000000243564	ldr	x8, [x8, #0x270]
0000000000243568	mov	x0, x26
000000000024356c	blr	x8
0000000000243570	cbz	x27, 0x24358c
0000000000243574	and	w8, w23, w24
0000000000243578	tbnz	w8, #0x0, 0x24358c
000000000024357c	ldr	x8, [x27]
0000000000243580	ldr	x8, [x8, #0x270]
0000000000243584	mov	x0, x27
0000000000243588	blr	x8
000000000024358c	tbz	w22, #0x0, 0x243700
0000000000243590	stp	xzr, xzr, [sp, #0x38]
0000000000243594	str	xzr, [sp, #0x48]
0000000000243598	stp	xzr, xzr, [sp, #0x20]
000000000024359c	str	xzr, [sp, #0x30]
00000000002435a0	stp	xzr, xzr, [sp, #0x8]
00000000002435a4	str	xzr, [sp, #0x18]
00000000002435a8	mov	x0, x19
00000000002435ac	bl	__ZNK6CDAtom13IsHELMMonomerEv
00000000002435b0	and	w8, w0, w21
00000000002435b4	cmp	w8, #0x1
00000000002435b8	b.ne	0x243644
00000000002435bc	adrp	x1, 995 ; 0x626000
00000000002435c0	add	x1, x1, #0x1a5 ; literal pool for: "5'"
00000000002435c4	add	x0, sp, #0x38
00000000002435c8	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002435cc	adrp	x1, 980 ; 0x617000
00000000002435d0	add	x1, x1, #0x26d ; literal pool for: "monomerFivePrimeLabel"
00000000002435d4	add	x0, sp, #0x20
00000000002435d8	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002435dc	mov	x0, x19
00000000002435e0	bl	__ZNK8CDObject11GetFragmentEv
00000000002435e4	mov	x21, x0
00000000002435e8	ldr	x8, [x19]
00000000002435ec	ldr	x9, [x8, #0x1d8]
00000000002435f0	add	x8, sp, #0x50
00000000002435f4	mov	x0, x19
00000000002435f8	blr	x9
00000000002435fc	ldp	d1, d0, [sp, #0x50]
0000000000243600	cbz	x21, 0x243628
0000000000243604	ldrb	w8, [x21, #0x21a]
0000000000243608	cbz	w8, 0x243628
000000000024360c	ldr	x8, [x19]
0000000000243610	ldr	x9, [x8, #0x1d8]
0000000000243614	add	x8, sp, #0x50
0000000000243618	mov	x0, x19
000000000024361c	blr	x9
0000000000243620	ldr	d0, [sp, #0x68]
0000000000243624	ldr	d1, [sp, #0x50]
0000000000243628	stp	d0, d1, [sp, #0x8]
000000000024362c	str	xzr, [sp, #0x18]
0000000000243630	add	x1, sp, #0x20
0000000000243634	add	x2, sp, #0x38
0000000000243638	add	x3, sp, #0x8
000000000024363c	mov	x0, x19
0000000000243640	bl	__ZN12_GLOBAL__N_116CreatePrimeLabelERK6CDAtomRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEESB_RKN2cs15PointTemplate3DIdEE
0000000000243644	mov	x0, x19
0000000000243648	bl	__ZNK6CDAtom13IsHELMMonomerEv
000000000024364c	and	w8, w0, w20
0000000000243650	cmp	w8, #0x1
0000000000243654	b.ne	0x2436e0
0000000000243658	adrp	x1, 995 ; 0x626000
000000000024365c	add	x1, x1, #0x1a2 ; literal pool for: "3'"
0000000000243660	add	x0, sp, #0x38
0000000000243664	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000243668	adrp	x1, 980 ; 0x617000
000000000024366c	add	x1, x1, #0x283 ; literal pool for: "monomerThreePrimeLabel"
0000000000243670	add	x0, sp, #0x20
0000000000243674	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000243678	mov	x0, x19
000000000024367c	bl	__ZNK8CDObject11GetFragmentEv
0000000000243680	mov	x20, x0
0000000000243684	ldr	x8, [x19]
0000000000243688	ldr	x9, [x8, #0x1d8]
000000000024368c	add	x8, sp, #0x50
0000000000243690	mov	x0, x19
0000000000243694	blr	x9
0000000000243698	ldr	d0, [sp, #0x68]
000000000024369c	ldr	d1, [sp, #0x50]
00000000002436a0	cbz	x20, 0x2436c4
00000000002436a4	ldrb	w8, [x20, #0x21a]
00000000002436a8	cbz	w8, 0x2436c4
00000000002436ac	ldr	x8, [x19]
00000000002436b0	ldr	x9, [x8, #0x1d8]
00000000002436b4	add	x8, sp, #0x50
00000000002436b8	mov	x0, x19
00000000002436bc	blr	x9
00000000002436c0	ldp	d1, d0, [sp, #0x50]
00000000002436c4	stp	d0, d1, [sp, #0x8]
00000000002436c8	str	xzr, [sp, #0x18]
00000000002436cc	add	x1, sp, #0x20
00000000002436d0	add	x2, sp, #0x38
00000000002436d4	add	x3, sp, #0x8
00000000002436d8	mov	x0, x19
00000000002436dc	bl	__ZN12_GLOBAL__N_116CreatePrimeLabelERK6CDAtomRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEESB_RKN2cs15PointTemplate3DIdEE
00000000002436e0	ldrsb	w8, [sp, #0x37]
00000000002436e4	tbz	w8, #0x1f, 0x2436f0
00000000002436e8	ldr	x0, [sp, #0x20]
00000000002436ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002436f0	ldrsb	w8, [sp, #0x4f]
00000000002436f4	tbz	w8, #0x1f, 0x243700
00000000002436f8	ldr	x0, [sp, #0x38]
00000000002436fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000243700	ldp	x29, x30, [sp, #0xc0]
0000000000243704	ldp	x20, x19, [sp, #0xb0]
0000000000243708	ldp	x22, x21, [sp, #0xa0]
000000000024370c	ldp	x24, x23, [sp, #0x90]
0000000000243710	ldp	x26, x25, [sp, #0x80]
0000000000243714	ldp	x28, x27, [sp, #0x70]
0000000000243718	add	sp, sp, #0xd0
000000000024371c	ret
0000000000243720	b	0x243748
0000000000243724	b	0x243748
0000000000243728	b	0x24372c
000000000024372c	mov	x19, x0
0000000000243730	ldrsb	w8, [sp, #0x67]
0000000000243734	tbz	w8, #0x1f, 0x243778
0000000000243738	ldr	x0, [sp, #0x50]
000000000024373c	b	0x243768
0000000000243740	b	0x243774
0000000000243744	b	0x243774
0000000000243748	mov	x19, x0
000000000024374c	ldrsb	w8, [sp, #0x37]
0000000000243750	tbz	w8, #0x1f, 0x24375c
0000000000243754	ldr	x0, [sp, #0x20]
0000000000243758	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000024375c	ldrsb	w8, [sp, #0x4f]
0000000000243760	tbz	w8, #0x1f, 0x243778
0000000000243764	ldr	x0, [sp, #0x38]
0000000000243768	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000024376c	b	0x243778
0000000000243770	b	0x243774
0000000000243774	mov	x19, x0
0000000000243778	mov	x0, x19
000000000024377c	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000243780	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000243784	b	0x243700
```

### `CDAtom::GetHashString() const`

- **符号原名**：`__ZNK6CDAtom13GetHashStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：206 行

```asm
0000000000247704	sub	sp, sp, #0x140
0000000000247708	stp	x22, x21, [sp, #0x110]
000000000024770c	stp	x20, x19, [sp, #0x120]
0000000000247710	stp	x29, x30, [sp, #0x130]
0000000000247714	add	x29, sp, #0x130
0000000000247718	mov	x20, x0
000000000024771c	mov	x19, x8
0000000000247720	mov	x0, sp
0000000000247724	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000247728	adrp	x1, 991 ; 0x626000
000000000024772c	add	x1, x1, #0x1cd ; literal pool for: "cdatom\n"
0000000000247730	mov	x0, sp
0000000000247734	mov	w2, #0x7
0000000000247738	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000024773c	ldr	x8, [x20, #0x160]
0000000000247740	cbz	x8, 0x247754
0000000000247744	ldr	w1, [x8, #0x28]
0000000000247748	mov	x0, sp
000000000024774c	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000247750	b	0x247768
0000000000247754	adrp	x1, 974 ; 0x615000
0000000000247758	add	x1, x1, #0x8fb ; literal pool for: "-"
000000000024775c	mov	x0, sp
0000000000247760	mov	w2, #0x1
0000000000247764	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000247768	adrp	x1, 974 ; 0x615000
000000000024776c	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000247770	mov	w2, #0x1
0000000000247774	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000247778	ldr	w1, [x20, #0x13c]
000000000024777c	mov	x0, sp
0000000000247780	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000247784	adrp	x1, 974 ; 0x615000
0000000000247788	add	x1, x1, #0x98b ; literal pool for: "\n"
000000000024778c	mov	w2, #0x1
0000000000247790	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000247794	ldrb	w8, [x20, #0x10c]
0000000000247798	sturb	w8, [x29, #-0x21]
000000000024779c	mov	x0, sp
00000000002477a0	sub	x1, x29, #0x21
00000000002477a4	mov	w2, #0x1
00000000002477a8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002477ac	adrp	x1, 974 ; 0x615000
00000000002477b0	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000002477b4	mov	w2, #0x1
00000000002477b8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002477bc	ldr	w1, [x20, #0x138]
00000000002477c0	mov	x0, sp
00000000002477c4	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000002477c8	adrp	x1, 974 ; 0x615000
00000000002477cc	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000002477d0	mov	w2, #0x1
00000000002477d4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002477d8	ldrsh	w1, [x20, #0x144]
00000000002477dc	mov	x0, sp
00000000002477e0	bl	0x5756ec ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEs
00000000002477e4	adrp	x1, 974 ; 0x615000
00000000002477e8	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000002477ec	mov	w2, #0x1
00000000002477f0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002477f4	ldr	w1, [x20, #0x140]
00000000002477f8	mov	x0, sp
00000000002477fc	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000247800	adrp	x1, 974 ; 0x615000
0000000000247804	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000247808	mov	w2, #0x1
000000000024780c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000247810	ldrb	w8, [x20, #0x105]
0000000000247814	sturb	w8, [x29, #-0x21]
0000000000247818	mov	x0, sp
000000000024781c	sub	x1, x29, #0x21
0000000000247820	mov	w2, #0x1
0000000000247824	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000247828	adrp	x1, 974 ; 0x615000
000000000024782c	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000247830	mov	w2, #0x1
0000000000247834	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000247838	ldrb	w8, [x20, #0x10b]
000000000024783c	sturb	w8, [x29, #-0x21]
0000000000247840	mov	x0, sp
0000000000247844	sub	x1, x29, #0x21
0000000000247848	mov	w2, #0x1
000000000024784c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000247850	adrp	x1, 974 ; 0x615000
0000000000247854	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000247858	mov	w2, #0x1
000000000024785c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000247860	ldrb	w8, [x20, #0x106]
0000000000247864	sturb	w8, [x29, #-0x21]
0000000000247868	mov	x0, sp
000000000024786c	sub	x1, x29, #0x21
0000000000247870	mov	w2, #0x1
0000000000247874	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000247878	adrp	x1, 974 ; 0x615000
000000000024787c	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000247880	mov	w2, #0x1
0000000000247884	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000247888	ldrb	w8, [x20, #0x108]
000000000024788c	sturb	w8, [x29, #-0x21]
0000000000247890	mov	x0, sp
0000000000247894	sub	x1, x29, #0x21
0000000000247898	mov	w2, #0x1
000000000024789c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002478a0	adrp	x1, 974 ; 0x615000
00000000002478a4	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000002478a8	mov	w2, #0x1
00000000002478ac	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002478b0	ldrb	w8, [x20, #0x109]
00000000002478b4	sturb	w8, [x29, #-0x21]
00000000002478b8	mov	x0, sp
00000000002478bc	sub	x1, x29, #0x21
00000000002478c0	mov	w2, #0x1
00000000002478c4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002478c8	adrp	x1, 974 ; 0x615000
00000000002478cc	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000002478d0	mov	w2, #0x1
00000000002478d4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002478d8	ldr	w1, [x20, #0x100]
00000000002478dc	mov	x0, sp
00000000002478e0	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000002478e4	adrp	x1, 974 ; 0x615000
00000000002478e8	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000002478ec	mov	w2, #0x1
00000000002478f0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002478f4	ldrb	w8, [x20, #0x104]
00000000002478f8	sturb	w8, [x29, #-0x21]
00000000002478fc	mov	x0, sp
0000000000247900	sub	x1, x29, #0x21
0000000000247904	mov	w2, #0x1
0000000000247908	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000024790c	adrp	x1, 974 ; 0x615000
0000000000247910	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000247914	mov	w2, #0x1
0000000000247918	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000024791c	ldr	w1, [x20, #0xf0]
0000000000247920	mov	x0, sp
0000000000247924	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000247928	adrp	x1, 974 ; 0x615000
000000000024792c	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000247930	mov	w2, #0x1
0000000000247934	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000247938	ldrb	w8, [x20, #0x107]
000000000024793c	sturb	w8, [x29, #-0x21]
0000000000247940	mov	x0, sp
0000000000247944	sub	x1, x29, #0x21
0000000000247948	mov	w2, #0x1
000000000024794c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000247950	adrp	x1, 974 ; 0x615000
0000000000247954	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000247958	mov	w2, #0x1
000000000024795c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000247960	mov	x0, x20
0000000000247964	bl	__ZNK6CDAtom18GetUserStereoLabelEv
0000000000247968	cbz	x0, 0x2479a0
000000000024796c	ldr	x8, [x0, #0xf0]!
0000000000247970	ldrb	w9, [x0, #0x17]
0000000000247974	sxtb	w10, w9
0000000000247978	ldr	x11, [x0, #0x8]
000000000024797c	cmp	w10, #0x0
0000000000247980	csel	x1, x8, x0, lt
0000000000247984	csel	x2, x11, x9, lt
0000000000247988	mov	x0, sp
000000000024798c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000247990	adrp	x1, 974 ; 0x615000
0000000000247994	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000247998	mov	w2, #0x1
000000000024799c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002479a0	mov	x21, sp
00000000002479a4	add	x20, x21, #0x8
00000000002479a8	mov	x8, x19
00000000002479ac	mov	x0, x20
00000000002479b0	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000002479b4	adrp	x19, 1075 ; 0x67a000
00000000002479b8	ldr	x19, [x19, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002479bc	ldr	x8, [x19]
00000000002479c0	str	x8, [sp]
00000000002479c4	ldr	x9, [x19, #0x18]
00000000002479c8	ldur	x8, [x8, #-0x18]
00000000002479cc	str	x9, [x21, x8]
00000000002479d0	adrp	x8, 1075 ; 0x67a000
00000000002479d4	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002479d8	add	x8, x8, #0x10
00000000002479dc	str	x8, [sp, #0x8]
00000000002479e0	ldrsb	w8, [sp, #0x5f]
00000000002479e4	tbz	w8, #0x1f, 0x2479f0
00000000002479e8	ldr	x0, [sp, #0x48]
00000000002479ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002479f0	mov	x0, x20
00000000002479f4	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000002479f8	add	x1, x19, #0x8
00000000002479fc	mov	x19, sp
0000000000247a00	mov	x0, sp
0000000000247a04	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000247a08	add	x0, x19, #0x70
0000000000247a0c	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000247a10	ldp	x29, x30, [sp, #0x130]
0000000000247a14	ldp	x20, x19, [sp, #0x120]
0000000000247a18	ldp	x22, x21, [sp, #0x110]
0000000000247a1c	add	sp, sp, #0x140
0000000000247a20	ret
0000000000247a24	b	0x247a28
0000000000247a28	mov	x19, x0
0000000000247a2c	mov	x0, sp
0000000000247a30	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000247a34	mov	x0, x19
0000000000247a38	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDAtom::HasStereoBonds() const`

- **符号原名**：`__ZNK6CDAtom14HasStereoBondsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：205 行

```asm
000000000023a17c	sub	sp, sp, #0x80
000000000023a180	stp	x22, x21, [sp, #0x50]
000000000023a184	stp	x20, x19, [sp, #0x60]
000000000023a188	stp	x29, x30, [sp, #0x70]
000000000023a18c	add	x29, sp, #0x70
000000000023a190	mov	x19, x0
000000000023a194	add	x8, sp, #0x38
000000000023a198	add	x22, x8, #0x8
000000000023a19c	stp	xzr, xzr, [sp, #0x40]
000000000023a1a0	str	x22, [sp, #0x38]
000000000023a1a4	mov	w8, #0x4
000000000023a1a8	strb	w8, [sp, #0x20]
000000000023a1ac	add	x0, sp, #0x38
000000000023a1b0	add	x1, sp, #0x20
000000000023a1b4	add	x2, sp, #0x20
000000000023a1b8	bl	__ZNSt3__16__treeIaNS_4lessIaEENS_9allocatorIaEEE25__emplace_unique_key_argsIaJaEEENS_4pairINS_15__tree_iteratorIaPNS_11__tree_nodeIaPvEElEEbEERKT_DpOT0_
000000000023a1bc	mov	w8, #0x5
000000000023a1c0	strb	w8, [sp, #0x20]
000000000023a1c4	add	x0, sp, #0x38
000000000023a1c8	add	x1, sp, #0x20
000000000023a1cc	add	x2, sp, #0x20
000000000023a1d0	bl	__ZNSt3__16__treeIaNS_4lessIaEENS_9allocatorIaEEE25__emplace_unique_key_argsIaJaEEENS_4pairINS_15__tree_iteratorIaPNS_11__tree_nodeIaPvEElEEbEERKT_DpOT0_
000000000023a1d4	mov	w8, #0x8
000000000023a1d8	strb	w8, [sp, #0x20]
000000000023a1dc	add	x0, sp, #0x38
000000000023a1e0	add	x1, sp, #0x20
000000000023a1e4	add	x2, sp, #0x20
000000000023a1e8	bl	__ZNSt3__16__treeIaNS_4lessIaEENS_9allocatorIaEEE25__emplace_unique_key_argsIaJaEEENS_4pairINS_15__tree_iteratorIaPNS_11__tree_nodeIaPvEElEEbEERKT_DpOT0_
000000000023a1ec	mov	w8, #0x7
000000000023a1f0	strb	w8, [sp, #0x20]
000000000023a1f4	add	x0, sp, #0x38
000000000023a1f8	add	x1, sp, #0x20
000000000023a1fc	add	x2, sp, #0x20
000000000023a200	bl	__ZNSt3__16__treeIaNS_4lessIaEENS_9allocatorIaEEE25__emplace_unique_key_argsIaJaEEENS_4pairINS_15__tree_iteratorIaPNS_11__tree_nodeIaPvEElEEbEERKT_DpOT0_
000000000023a204	ldr	x8, [x19, #0xf8]
000000000023a208	cbz	x8, 0x23a39c
000000000023a20c	ldr	x21, [x8, #0x1b0]
000000000023a210	cbz	x21, 0x23a39c
000000000023a214	mov	x0, x21
000000000023a218	bl	__ZN11LabelParser19GetContractedParserEv
000000000023a21c	mov	x20, x0
000000000023a220	ldrb	w8, [x21, #0x38]
000000000023a224	cbnz	w8, 0x23a238
000000000023a228	ldr	x8, [x21]
000000000023a22c	ldr	x8, [x8, #0x10]
000000000023a230	mov	x0, x21
000000000023a234	blr	x8
000000000023a238	ldp	x8, x9, [x21, #0x20]
000000000023a23c	cmp	x8, x9
000000000023a240	b.eq	0x23a2b0
000000000023a244	ldr	x10, [sp, #0x40]
000000000023a248	ldrb	w11, [x8, #0x4]
000000000023a24c	cmp	w11, #0x1
000000000023a250	ccmp	x10, #0x0, #0x4, eq
000000000023a254	b.eq	0x23a2a4
000000000023a258	ldrsb	w11, [x8, #0x5]
000000000023a25c	mov	x15, x22
000000000023a260	mov	x16, x10
000000000023a264	mov	x12, x16
000000000023a268	mov	x13, x15
000000000023a26c	ldrsb	w14, [x16, #0x19]
000000000023a270	add	x15, x16, #0x8
000000000023a274	cmp	w14, w11
000000000023a278	csel	x16, x15, x16, lt
000000000023a27c	csel	x15, x13, x12, lt
000000000023a280	ldr	x16, [x16]
000000000023a284	cbnz	x16, 0x23a264
000000000023a288	cmp	x15, x22
000000000023a28c	b.eq	0x23a2a4
000000000023a290	cmp	w14, w11
000000000023a294	csel	x12, x13, x12, lt
000000000023a298	ldrsb	w12, [x12, #0x19]
000000000023a29c	cmp	w11, w12
000000000023a2a0	b.ge	0x23a458
000000000023a2a4	add	x8, x8, #0x6
000000000023a2a8	cmp	x8, x9
000000000023a2ac	b.ne	0x23a248
000000000023a2b0	cbz	x20, 0x23a39c
000000000023a2b4	add	x8, sp, #0x20
000000000023a2b8	mov	x0, x20
000000000023a2bc	bl	__ZNK21LabelParserContracted10GetObjectsEv
000000000023a2c0	add	x8, sp, #0x8
000000000023a2c4	stp	xzr, xzr, [sp, #0x10]
000000000023a2c8	add	x20, x8, #0x8
000000000023a2cc	str	x20, [sp, #0x8]
000000000023a2d0	add	x0, sp, #0x8
000000000023a2d4	add	x1, sp, #0x20
000000000023a2d8	bl	__ZN11CDObjectSetI6CDBondE5UnionERKS_I8CDObjectE
000000000023a2dc	ldr	x9, [sp, #0x8]
000000000023a2e0	cmp	x9, x20
000000000023a2e4	b.eq	0x23a384
000000000023a2e8	ldr	x8, [sp, #0x40]
000000000023a2ec	ldr	x10, [x9, #0x20]
000000000023a2f0	ldr	w11, [x10, #0x10c]
000000000023a2f4	cmp	w11, #0x1
000000000023a2f8	b.ne	0x23a34c
000000000023a2fc	cbz	x8, 0x23a34c
000000000023a300	ldrsb	w10, [x10, #0x108]
000000000023a304	mov	x14, x22
000000000023a308	mov	x15, x8
000000000023a30c	mov	x11, x15
000000000023a310	mov	x12, x14
000000000023a314	ldrsb	w13, [x15, #0x19]
000000000023a318	add	x14, x15, #0x8
000000000023a31c	cmp	w13, w10
000000000023a320	csel	x15, x14, x15, lt
000000000023a324	csel	x14, x12, x11, lt
000000000023a328	ldr	x15, [x15]
000000000023a32c	cbnz	x15, 0x23a30c
000000000023a330	cmp	x14, x22
000000000023a334	b.eq	0x23a34c
000000000023a338	cmp	w13, w10
000000000023a33c	csel	x11, x12, x11, lt
000000000023a340	ldrsb	w11, [x11, #0x19]
000000000023a344	cmp	w10, w11
000000000023a348	b.ge	0x23a440
000000000023a34c	ldr	x11, [x9, #0x8]
000000000023a350	cbz	x11, 0x23a364
000000000023a354	mov	x10, x11
000000000023a358	ldr	x11, [x11]
000000000023a35c	cbnz	x11, 0x23a354
000000000023a360	b	0x23a378
000000000023a364	ldr	x10, [x9, #0x10]
000000000023a368	ldr	x11, [x10]
000000000023a36c	cmp	x11, x9
000000000023a370	mov	x9, x10
000000000023a374	b.ne	0x23a364
000000000023a378	mov	x9, x10
000000000023a37c	cmp	x10, x20
000000000023a380	b.ne	0x23a2ec
000000000023a384	ldr	x1, [sp, #0x10]
000000000023a388	add	x0, sp, #0x8
000000000023a38c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000023a390	ldr	x1, [sp, #0x28]
000000000023a394	add	x0, sp, #0x20
000000000023a398	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000023a39c	ldp	x8, x9, [x19, #0x148]
000000000023a3a0	cmp	x8, x9
000000000023a3a4	b.eq	0x23a418
000000000023a3a8	ldr	x10, [sp, #0x40]
000000000023a3ac	ldr	x11, [x8]
000000000023a3b0	ldr	w12, [x11, #0x10c]
000000000023a3b4	cmp	w12, #0x1
000000000023a3b8	b.ne	0x23a40c
000000000023a3bc	cbz	x10, 0x23a40c
000000000023a3c0	ldrsb	w11, [x11, #0x108]
000000000023a3c4	mov	x15, x22
000000000023a3c8	mov	x16, x10
000000000023a3cc	mov	x12, x16
000000000023a3d0	mov	x13, x15
000000000023a3d4	ldrsb	w14, [x16, #0x19]
000000000023a3d8	add	x15, x16, #0x8
000000000023a3dc	cmp	w14, w11
000000000023a3e0	csel	x16, x15, x16, lt
000000000023a3e4	csel	x15, x13, x12, lt
000000000023a3e8	ldr	x16, [x16]
000000000023a3ec	cbnz	x16, 0x23a3cc
000000000023a3f0	cmp	x15, x22
000000000023a3f4	b.eq	0x23a40c
000000000023a3f8	cmp	w14, w11
000000000023a3fc	csel	x12, x13, x12, lt
000000000023a400	ldrsb	w12, [x12, #0x19]
000000000023a404	cmp	w11, w12
000000000023a408	b.ge	0x23a458
000000000023a40c	add	x8, x8, #0x8
000000000023a410	cmp	x8, x9
000000000023a414	b.ne	0x23a3ac
000000000023a418	mov	w19, #0x0
000000000023a41c	ldr	x1, [sp, #0x40]
000000000023a420	add	x0, sp, #0x38
000000000023a424	bl	__ZNSt3__16__treeIaNS_4lessIaEENS_9allocatorIaEEE7destroyEPNS_11__tree_nodeIaPvEE
000000000023a428	mov	x0, x19
000000000023a42c	ldp	x29, x30, [sp, #0x70]
000000000023a430	ldp	x20, x19, [sp, #0x60]
000000000023a434	ldp	x22, x21, [sp, #0x50]
000000000023a438	add	sp, sp, #0x80
000000000023a43c	ret
000000000023a440	ldr	x1, [sp, #0x10]
000000000023a444	add	x0, sp, #0x8
000000000023a448	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000023a44c	ldr	x1, [sp, #0x28]
000000000023a450	add	x0, sp, #0x20
000000000023a454	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000023a458	mov	w19, #0x1
000000000023a45c	b	0x23a41c
000000000023a460	b	0x23a498
000000000023a464	mov	x19, x0
000000000023a468	ldr	x1, [sp, #0x10]
000000000023a46c	add	x0, sp, #0x8
000000000023a470	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000023a474	ldr	x1, [sp, #0x28]
000000000023a478	add	x0, sp, #0x20
000000000023a47c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000023a480	b	0x23a49c
000000000023a484	b	0x23a498
000000000023a488	b	0x23a498
000000000023a48c	b	0x23a498
000000000023a490	b	0x23a498
000000000023a494	b	0x23a498
000000000023a498	mov	x19, x0
000000000023a49c	ldr	x1, [sp, #0x40]
000000000023a4a0	add	x0, sp, #0x38
000000000023a4a4	bl	__ZNSt3__16__treeIaNS_4lessIaEENS_9allocatorIaEEE7destroyEPNS_11__tree_nodeIaPvEE
000000000023a4a8	mov	x0, x19
000000000023a4ac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDAtom::SetTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDObjectTag*, bool)`

- **符号原名**：`__ZN6CDAtom6SetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP11CDObjectTagb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：199 行

```asm
00000000002411d8	sub	sp, sp, #0x90
00000000002411dc	stp	x24, x23, [sp, #0x50]
00000000002411e0	stp	x22, x21, [sp, #0x60]
00000000002411e4	stp	x20, x19, [sp, #0x70]
00000000002411e8	stp	x29, x30, [sp, #0x80]
00000000002411ec	add	x29, sp, #0x80
00000000002411f0	mov	x19, x3
00000000002411f4	mov	x20, x2
00000000002411f8	mov	x21, x1
00000000002411fc	mov	x22, x0
0000000000241200	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000241204	cbnz	x20, 0x241218
0000000000241208	cbz	x0, 0x241218
000000000024120c	mov	x0, x22
0000000000241210	bl	__ZNK8CDObject9IsUndoingEv
0000000000241214	tbz	w0, #0x0, 0x241244
0000000000241218	mov	x0, x22
000000000024121c	mov	x1, x21
0000000000241220	mov	x2, x20
0000000000241224	mov	x3, x19
0000000000241228	bl	__ZN8CDObject6SetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP11CDObjectTagb
000000000024122c	ldp	x29, x30, [sp, #0x80]
0000000000241230	ldp	x20, x19, [sp, #0x70]
0000000000241234	ldp	x22, x21, [sp, #0x60]
0000000000241238	ldp	x24, x23, [sp, #0x50]
000000000024123c	add	sp, sp, #0x90
0000000000241240	ret
0000000000241244	mov	w0, #0x78
0000000000241248	bl	0x5759bc ; symbol stub for: __Znwm
000000000024124c	mov	x23, x0
0000000000241250	mov	x1, x22
0000000000241254	bl	__ZN18UndoAtomPropertiesC1EP6CDAtom
0000000000241258	ldr	x8, [x22]
000000000024125c	ldr	x8, [x8, #0x1c8]
0000000000241260	mov	x0, x22
0000000000241264	mov	x1, x23
0000000000241268	mov	w2, #0x1
000000000024126c	blr	x8
0000000000241270	ldrsb	w8, [x21, #0x17]
0000000000241274	tbnz	w8, #0x1f, 0x2412d0
0000000000241278	and	w8, w8, #0xff
000000000024127c	cmp	w8, #0x5
0000000000241280	b.eq	0x241394
0000000000241284	cmp	w8, #0x6
0000000000241288	b.eq	0x2413e0
000000000024128c	cmp	w8, #0xe
0000000000241290	b.ne	0x241218
0000000000241294	ldr	x9, [x21]
0000000000241298	mov	x10, #0x6e65
000000000024129c	movk	x10, #0x6168, lsl #16
00000000002412a0	movk	x10, #0x636e, lsl #32
00000000002412a4	movk	x10, #0x6465, lsl #48
00000000002412a8	eor	x9, x9, x10
00000000002412ac	ldur	x10, [x21, #0x6]
00000000002412b0	mov	x11, #0x6465
00000000002412b4	movk	x11, #0x7473, lsl #16
00000000002412b8	movk	x11, #0x7265, lsl #32
00000000002412bc	movk	x11, #0x6f65, lsl #48
00000000002412c0	eor	x10, x10, x11
00000000002412c4	orr	x9, x9, x10
00000000002412c8	cbnz	x9, 0x241404
00000000002412cc	b	0x2414a0
00000000002412d0	ldr	x8, [x21, #0x8]
00000000002412d4	cmp	x8, #0x5
00000000002412d8	b.ne	0x241308
00000000002412dc	ldr	x9, [x21]
00000000002412e0	ldr	w10, [x9]
00000000002412e4	mov	w11, #0x7473
00000000002412e8	movk	w11, #0x7265, lsl #16
00000000002412ec	add	w11, w11, #0xfe
00000000002412f0	eor	w10, w10, w11
00000000002412f4	ldrb	w9, [x9, #0x4]
00000000002412f8	mov	w11, #0x79
00000000002412fc	eor	w9, w9, w11
0000000000241300	orr	w9, w10, w9
0000000000241304	cbz	w9, 0x2413bc
0000000000241308	cmp	x8, #0x6
000000000024130c	b.ne	0x24133c
0000000000241310	ldr	x8, [x21]
0000000000241314	ldr	w9, [x8]
0000000000241318	mov	w10, #0x7473
000000000024131c	movk	w10, #0x7265, lsl #16
0000000000241320	eor	w9, w9, w10
0000000000241324	ldrh	w8, [x8, #0x4]
0000000000241328	mov	w10, #0x6f65
000000000024132c	eor	w8, w8, w10
0000000000241330	orr	w8, w9, w8
0000000000241334	cbz	w8, 0x241464
0000000000241338	ldr	x8, [x21, #0x8]
000000000024133c	cmp	x8, #0xe
0000000000241340	b.ne	0x241384
0000000000241344	ldr	x8, [x21]
0000000000241348	ldr	x9, [x8]
000000000024134c	mov	x10, #0x6e65
0000000000241350	movk	x10, #0x6168, lsl #16
0000000000241354	movk	x10, #0x636e, lsl #32
0000000000241358	movk	x10, #0x6465, lsl #48
000000000024135c	eor	x9, x9, x10
0000000000241360	ldur	x8, [x8, #0x6]
0000000000241364	mov	x10, #0x6465
0000000000241368	movk	x10, #0x7473, lsl #16
000000000024136c	movk	x10, #0x7265, lsl #32
0000000000241370	movk	x10, #0x6f65, lsl #48
0000000000241374	eor	x8, x8, x10
0000000000241378	orr	x8, x9, x8
000000000024137c	cbz	x8, 0x2414a0
0000000000241380	ldr	x8, [x21, #0x8]
0000000000241384	cmp	x8, #0x6
0000000000241388	b.ne	0x241218
000000000024138c	ldr	x9, [x21]
0000000000241390	b	0x241410
0000000000241394	ldr	w8, [x21]
0000000000241398	mov	w9, #0x7473
000000000024139c	movk	w9, #0x7265, lsl #16
00000000002413a0	add	w9, w9, #0xfe
00000000002413a4	eor	w8, w8, w9
00000000002413a8	ldrb	w9, [x21, #0x4]
00000000002413ac	mov	w10, #0x79
00000000002413b0	eor	w9, w9, w10
00000000002413b4	orr	w8, w8, w9
00000000002413b8	cbnz	w8, 0x241218
00000000002413bc	str	wzr, [x22, #0x100]
00000000002413c0	mov	w8, #0x100
00000000002413c4	strh	w8, [x22, #0x104]
00000000002413c8	mov	w8, #0xff
00000000002413cc	strb	w8, [x22, #0x106]
00000000002413d0	add	x8, x22, #0x107
00000000002413d4	strb	wzr, [x22, #0x10b]
00000000002413d8	str	wzr, [x8]
00000000002413dc	b	0x241218
00000000002413e0	ldr	w9, [x21]
00000000002413e4	mov	w10, #0x7473
00000000002413e8	movk	w10, #0x7265, lsl #16
00000000002413ec	eor	w9, w9, w10
00000000002413f0	ldrh	w10, [x21, #0x4]
00000000002413f4	mov	w11, #0x6f65
00000000002413f8	eor	w10, w10, w11
00000000002413fc	orr	w9, w9, w10
0000000000241400	cbz	w9, 0x241464
0000000000241404	mov	x9, x21
0000000000241408	cmp	w8, #0x6
000000000024140c	b.ne	0x241218
0000000000241410	ldr	w8, [x9]
0000000000241414	mov	w10, #0x756e
0000000000241418	movk	w10, #0x626d, lsl #16
000000000024141c	eor	w8, w8, w10
0000000000241420	ldrh	w9, [x9, #0x4]
0000000000241424	mov	w10, #0x7265
0000000000241428	eor	w9, w9, w10
000000000024142c	orr	w8, w8, w9
0000000000241430	cbnz	w8, 0x241218
0000000000241434	adrp	x1, 979 ; 0x614000
0000000000241438	add	x1, x1, #0xcff ; literal pool for: ""
000000000024143c	add	x0, sp, #0x8
0000000000241440	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000241444	add	x1, sp, #0x8
0000000000241448	mov	x0, x22
000000000024144c	bl	__ZN6CDAtom13SetAtomNumberERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000241450	ldrsb	w8, [sp, #0x1f]
0000000000241454	tbz	w8, #0x1f, 0x241218
0000000000241458	ldr	x0, [sp, #0x8]
000000000024145c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000241460	b	0x241218
0000000000241464	mov	x0, x22
0000000000241468	mov	w1, #0x0
000000000024146c	bl	__ZN6CDAtom12SetCIPStereoE11CIPAtomType
0000000000241470	add	x0, sp, #0x8
0000000000241474	mov	w1, #0x0
0000000000241478	bl	__ZN9CDVariantC1Eb
000000000024147c	ldr	x8, [x22]
0000000000241480	ldr	x8, [x8, #0x58]
0000000000241484	add	x2, sp, #0x8
0000000000241488	mov	x0, x22
000000000024148c	mov	w1, #0x445
0000000000241490	blr	x8
0000000000241494	add	x0, sp, #0x8
0000000000241498	bl	__ZN9CDVariantD1Ev
000000000024149c	b	0x241218
00000000002414a0	str	wzr, [x22, #0x140]
00000000002414a4	strh	wzr, [x22, #0x144]
00000000002414a8	ldr	x8, [x22]
00000000002414ac	ldr	x8, [x8, #0x348]
00000000002414b0	mov	x0, x22
00000000002414b4	blr	x8
00000000002414b8	b	0x241218
00000000002414bc	mov	x19, x0
00000000002414c0	ldrsb	w8, [sp, #0x1f]
00000000002414c4	tbz	w8, #0x1f, 0x2414ec
00000000002414c8	ldr	x0, [sp, #0x8]
00000000002414cc	b	0x2414e8
00000000002414d0	mov	x19, x0
00000000002414d4	add	x0, sp, #0x8
00000000002414d8	bl	__ZN9CDVariantD1Ev
00000000002414dc	b	0x2414ec
00000000002414e0	mov	x19, x0
00000000002414e4	mov	x0, x23
00000000002414e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002414ec	mov	x0, x19
00000000002414f0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDAtom::IsCys() const`

- **符号原名**：`__ZNK6CDAtom5IsCysEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：195 行

```asm
0000000000237114	sub	sp, sp, #0x60
0000000000237118	stp	x20, x19, [sp, #0x40]
000000000023711c	stp	x29, x30, [sp, #0x50]
0000000000237120	add	x29, sp, #0x50
0000000000237124	mov	x19, x0
0000000000237128	bl	__ZNK6CDAtom9IsResidueEv
000000000023712c	cbz	w0, 0x2373f0
0000000000237130	ldr	x8, [x19, #0xf8]
0000000000237134	cbz	x8, 0x2373ec
0000000000237138	ldrsb	w10, [x8, #0x107]
000000000023713c	and	w9, w10, #0xff
0000000000237140	tbnz	w10, #0x1f, 0x237184
0000000000237144	cbz	w9, 0x2373ec
0000000000237148	add	x0, x8, #0xf0
000000000023714c	cmp	w9, #0x1
0000000000237150	b.eq	0x2371e0
0000000000237154	cmp	w9, #0x3
0000000000237158	b.ne	0x237250
000000000023715c	ldrh	w9, [x0]
0000000000237160	mov	w10, #0x7943
0000000000237164	eor	w10, w9, w10
0000000000237168	ldrb	w9, [x0, #0x2]
000000000023716c	mov	w11, #0x73
0000000000237170	eor	w11, w9, w11
0000000000237174	mov	x9, x0
0000000000237178	orr	w10, w10, w11
000000000023717c	cbnz	w10, 0x237230
0000000000237180	b	0x237264
0000000000237184	ldr	x10, [x8, #0xf8]
0000000000237188	cbz	x10, 0x2373ec
000000000023718c	add	x0, x8, #0xf0
0000000000237190	cmp	x10, #0x1
0000000000237194	b.eq	0x2371cc
0000000000237198	cmp	x10, #0x3
000000000023719c	b.ne	0x237224
00000000002371a0	ldr	x11, [x0]
00000000002371a4	ldrh	w12, [x11]
00000000002371a8	mov	w13, #0x7943
00000000002371ac	eor	w12, w12, w13
00000000002371b0	ldrb	w11, [x11, #0x2]
00000000002371b4	mov	w13, #0x73
00000000002371b8	eor	w11, w11, w13
00000000002371bc	orr	w11, w12, w11
00000000002371c0	cbz	w11, 0x237264
00000000002371c4	cmp	x10, #0x1
00000000002371c8	b.ne	0x237224
00000000002371cc	ldr	x10, [x0]
00000000002371d0	ldrb	w10, [x10]
00000000002371d4	cmp	w10, #0x43
00000000002371d8	b.ne	0x237204
00000000002371dc	b	0x237264
00000000002371e0	ldrb	w10, [x0]
00000000002371e4	cmp	w10, #0x43
00000000002371e8	b.eq	0x237264
00000000002371ec	tbnz	w9, #0x7, 0x237204
00000000002371f0	cmp	w9, #0x1
00000000002371f4	b.ne	0x237250
00000000002371f8	cmp	w10, #0x63
00000000002371fc	b.eq	0x237264
0000000000237200	b	0x237250
0000000000237204	ldr	x10, [x8, #0xf8]
0000000000237208	cmp	x10, #0x1
000000000023720c	b.ne	0x237224
0000000000237210	ldr	x11, [x0]
0000000000237214	ldrb	w11, [x11]
0000000000237218	cmp	w11, #0x63
000000000023721c	b.eq	0x237264
0000000000237220	tbz	w9, #0x7, 0x237250
0000000000237224	cmp	x10, #0x3
0000000000237228	b.ne	0x237250
000000000023722c	ldr	x9, [x0]
0000000000237230	ldrh	w10, [x9]
0000000000237234	mov	w11, #0x7963
0000000000237238	eor	w10, w10, w11
000000000023723c	ldrb	w9, [x9, #0x2]
0000000000237240	mov	w11, #0x73
0000000000237244	eor	w9, w9, w11
0000000000237248	orr	w9, w10, w9
000000000023724c	cbz	w9, 0x237264
0000000000237250	adrp	x1, 1007 ; 0x626000
0000000000237254	add	x1, x1, #0x108 ; literal pool for: "D-Cys"
0000000000237258	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000023725c	cbz	w0, 0x2373ec
0000000000237260	ldr	x8, [x19, #0xf8]
0000000000237264	ldr	x19, [x8, #0x1b0]
0000000000237268	cbz	x19, 0x2373ec
000000000023726c	ldr	x8, [x19]
0000000000237270	ldr	x8, [x8, #0x70]
0000000000237274	mov	x0, x19
0000000000237278	blr	x8
000000000023727c	tbnz	w0, #0x0, 0x237320
0000000000237280	mov	x0, x19
0000000000237284	bl	__ZN11LabelParser16GetDerivedParserEv
0000000000237288	ldrsb	w8, [x0, #0xa7]
000000000023728c	tbnz	w8, #0x1f, 0x2372a8
0000000000237290	add	x8, x0, #0x90
0000000000237294	ldr	q0, [x8]
0000000000237298	str	q0, [sp]
000000000023729c	ldr	x8, [x8, #0x10]
00000000002372a0	str	x8, [sp, #0x10]
00000000002372a4	b	0x2372b4
00000000002372a8	ldp	x1, x2, [x0, #0x90]
00000000002372ac	mov	x0, sp
00000000002372b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002372b4	ldrsb	w8, [sp, #0x17]
00000000002372b8	tbnz	w8, #0x1f, 0x2372e8
00000000002372bc	cmp	w8, #0x3
00000000002372c0	b.ne	0x237320
00000000002372c4	ldrh	w8, [sp]
00000000002372c8	mov	w9, #0x7943
00000000002372cc	eor	w8, w8, w9
00000000002372d0	ldrb	w9, [sp, #0x2]
00000000002372d4	mov	w10, #0x73
00000000002372d8	eor	w9, w9, w10
00000000002372dc	orr	w8, w8, w9
00000000002372e0	cbnz	w8, 0x237320
00000000002372e4	b	0x237400
00000000002372e8	ldp	x0, x8, [sp]
00000000002372ec	cmp	x8, #0x3
00000000002372f0	b.ne	0x23731c
00000000002372f4	ldrh	w8, [x0]
00000000002372f8	mov	w9, #0x7943
00000000002372fc	eor	w8, w8, w9
0000000000237300	ldrb	w9, [x0, #0x2]
0000000000237304	mov	w10, #0x73
0000000000237308	eor	w9, w9, w10
000000000023730c	orr	w20, w8, w9
0000000000237310	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000237314	cbnz	w20, 0x237320
0000000000237318	b	0x237400
000000000023731c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000237320	ldrb	w8, [x19, #0x38]
0000000000237324	cbnz	w8, 0x237338
0000000000237328	ldr	x8, [x19]
000000000023732c	ldr	x8, [x8, #0x10]
0000000000237330	mov	x0, x19
0000000000237334	blr	x8
0000000000237338	stp	xzr, xzr, [sp, #0x8]
000000000023733c	str	xzr, [sp]
0000000000237340	ldp	x1, x2, [x19, #0x8]
0000000000237344	sub	x8, x2, x1
0000000000237348	asr	x8, x8, #4
000000000023734c	mov	x9, #0x4ec5
0000000000237350	movk	x9, #0xc4ec, lsl #16
0000000000237354	movk	x9, #0xec4e, lsl #32
0000000000237358	movk	x9, #0x4ec4, lsl #48
000000000023735c	mul	x3, x8, x9
0000000000237360	mov	x20, sp
0000000000237364	mov	x0, sp
0000000000237368	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000023736c	add	x0, x20, #0x18
0000000000237370	stp	xzr, xzr, [sp, #0x20]
0000000000237374	str	xzr, [sp, #0x18]
0000000000237378	ldp	x1, x2, [x19, #0x20]
000000000023737c	sub	x8, x2, x1
0000000000237380	asr	x8, x8, #1
0000000000237384	mov	x9, #-0x5555555555555556
0000000000237388	movk	x9, #0xaaab
000000000023738c	mul	x3, x8, x9
0000000000237390	bl	__ZNSt3__16vectorI12BondTabEntryNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000237394	ldp	x9, x8, [sp]
0000000000237398	cmp	x9, x8
000000000023739c	b.eq	0x2373c4
00000000002373a0	add	x9, x9, #0xd0
00000000002373a4	ldurh	w10, [x9, #-0xb8]
00000000002373a8	cmp	w10, #0x10
00000000002373ac	ccmp	x9, x8, #0x4, ne
00000000002373b0	add	x9, x9, #0xd0
00000000002373b4	b.ne	0x2373a4
00000000002373b8	cmp	w10, #0x10
00000000002373bc	cset	w19, ne
00000000002373c0	b	0x2373c8
00000000002373c4	mov	w19, #0x1
00000000002373c8	ldr	x0, [sp, #0x18]
00000000002373cc	cbz	x0, 0x2373d8
00000000002373d0	str	x0, [sp, #0x20]
00000000002373d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002373d8	mov	x8, sp
00000000002373dc	stur	x8, [x29, #-0x18]
00000000002373e0	sub	x0, x29, #0x18
00000000002373e4	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002373e8	cbz	w19, 0x237400
00000000002373ec	mov	w0, #0x0
00000000002373f0	ldp	x29, x30, [sp, #0x50]
00000000002373f4	ldp	x20, x19, [sp, #0x40]
00000000002373f8	add	sp, sp, #0x60
00000000002373fc	ret
0000000000237400	mov	w0, #0x1
0000000000237404	b	0x2373f0
0000000000237408	mov	x19, x0
000000000023740c	stur	x20, [x29, #-0x18]
0000000000237410	sub	x0, x29, #0x18
0000000000237414	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000237418	mov	x0, x19
000000000023741c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDAtom::ManageImplicitUserStereoLabel()`

- **符号原名**：`__ZN6CDAtom29ManageImplicitUserStereoLabelEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：194 行

```asm
000000000023b244	sub	sp, sp, #0x70
000000000023b248	stp	x22, x21, [sp, #0x40]
000000000023b24c	stp	x20, x19, [sp, #0x50]
000000000023b250	stp	x29, x30, [sp, #0x60]
000000000023b254	add	x29, sp, #0x60
000000000023b258	mov	x19, x0
000000000023b25c	bl	__ZNK6CDAtom18GetUserStereoLabelEv
000000000023b260	cbz	x0, 0x23b2dc
000000000023b264	ldr	x8, [x19, #0x70]
000000000023b268	ldr	x9, [x8, #0x1690]
000000000023b26c	ldr	x10, [x8, #0x1698]
000000000023b270	cmp	x9, x10
000000000023b274	b.eq	0x23b2d8
000000000023b278	mov	x20, x0
000000000023b27c	ldr	x8, [x9]
000000000023b280	ldr	x11, [x8, #0xe0]
000000000023b284	cmp	x11, x20
000000000023b288	b.eq	0x23b29c
000000000023b28c	add	x9, x9, #0x8
000000000023b290	cmp	x9, x10
000000000023b294	b.ne	0x23b27c
000000000023b298	b	0x23b2d8
000000000023b29c	ldr	x10, [x8, #0xb0]!
000000000023b2a0	cbz	x10, 0x23b2d8
000000000023b2a4	mov	x9, x8
000000000023b2a8	ldr	w11, [x10, #0x1c]
000000000023b2ac	add	x12, x10, #0x8
000000000023b2b0	cmp	w11, #0x1a
000000000023b2b4	csel	x11, x12, x10, lt
000000000023b2b8	csel	x9, x9, x10, lt
000000000023b2bc	ldr	x10, [x11]
000000000023b2c0	cbnz	x10, 0x23b2a8
000000000023b2c4	cmp	x9, x8
000000000023b2c8	b.eq	0x23b2d8
000000000023b2cc	ldr	w8, [x9, #0x1c]
000000000023b2d0	cmp	w8, #0x1a
000000000023b2d4	b.le	0x23b2f0
000000000023b2d8	mov	w0, #0x0
000000000023b2dc	ldp	x29, x30, [sp, #0x60]
000000000023b2e0	ldp	x20, x19, [sp, #0x50]
000000000023b2e4	ldp	x22, x21, [sp, #0x40]
000000000023b2e8	add	sp, sp, #0x70
000000000023b2ec	ret
000000000023b2f0	stp	xzr, xzr, [sp, #0x8]
000000000023b2f4	str	xzr, [sp, #0x18]
000000000023b2f8	mov	x0, x19
000000000023b2fc	bl	__ZNK8CDObject11GetFragmentEv
000000000023b300	cbz	x0, 0x23b4d0
000000000023b304	bl	__ZNK10CDFragment18IsFromGuidedStereoEv
000000000023b308	cbz	w0, 0x23b4d0
000000000023b30c	ldr	w21, [x19, #0x140]
000000000023b310	mov	x0, x19
000000000023b314	bl	__ZNK6CDAtom17GetStereoCategoryEv
000000000023b318	cmp	w21, #0x3
000000000023b31c	b.ne	0x23b4d0
000000000023b320	cmp	w0, #0x1
000000000023b324	b.ne	0x23b4d0
000000000023b328	adrp	x8, 1134 ; 0x6a9000
000000000023b32c	add	x8, x8, #0x1b8
000000000023b330	add	x8, x8, #0x10
000000000023b334	str	x8, [sp, #0x20]
000000000023b338	add	x8, sp, #0x28
000000000023b33c	add	x0, sp, #0x20
000000000023b340	mov	x1, x19
000000000023b344	bl	__ZNK25StereoDescriptorGenerator17GetAtomDescriptorERK6CDAtom
000000000023b348	ldrb	w8, [sp, #0x3f]
000000000023b34c	tbnz	w8, #0x7, 0x23b388
000000000023b350	cbz	w8, 0x23b484
000000000023b354	cmp	w8, #0x1
000000000023b358	b.eq	0x23b3d0
000000000023b35c	cmp	w8, #0x3
000000000023b360	b.ne	0x23b40c
000000000023b364	ldrh	w8, [sp, #0x28]
000000000023b368	mov	w9, #0x7328
000000000023b36c	eor	w8, w8, w9
000000000023b370	ldrb	w9, [sp, #0x2a]
000000000023b374	mov	w10, #0x29
000000000023b378	eor	w9, w9, w10
000000000023b37c	orr	w8, w8, w9
000000000023b380	cbnz	w8, 0x23b40c
000000000023b384	b	0x23b400
000000000023b388	ldr	x8, [sp, #0x30]
000000000023b38c	cbz	x8, 0x23b47c
000000000023b390	cmp	x8, #0x1
000000000023b394	b.eq	0x23b3e0
000000000023b398	cmp	x8, #0x3
000000000023b39c	b.ne	0x23b40c
000000000023b3a0	ldr	x9, [sp, #0x28]
000000000023b3a4	ldrh	w10, [x9]
000000000023b3a8	mov	w11, #0x7328
000000000023b3ac	eor	w10, w10, w11
000000000023b3b0	ldrb	w9, [x9, #0x2]
000000000023b3b4	mov	w11, #0x29
000000000023b3b8	eor	w9, w9, w11
000000000023b3bc	orr	w9, w10, w9
000000000023b3c0	cbz	w9, 0x23b400
000000000023b3c4	cmp	x8, #0x1
000000000023b3c8	b.eq	0x23b3f0
000000000023b3cc	b	0x23b40c
000000000023b3d0	ldrb	w8, [sp, #0x28]
000000000023b3d4	cmp	w8, #0x73
000000000023b3d8	b.ne	0x23b3f8
000000000023b3dc	b	0x23b400
000000000023b3e0	ldr	x8, [sp, #0x28]
000000000023b3e4	ldrb	w8, [x8]
000000000023b3e8	cmp	w8, #0x73
000000000023b3ec	b.eq	0x23b400
000000000023b3f0	ldr	x8, [sp, #0x28]
000000000023b3f4	ldrb	w8, [x8]
000000000023b3f8	cmp	w8, #0x53
000000000023b3fc	b.ne	0x23b40c
000000000023b400	adrp	x21, 1003 ; 0x626000
000000000023b404	add	x21, x21, #0x357 ; literal pool for: "(S)"
000000000023b408	b	0x23b468
000000000023b40c	adrp	x21, 1003 ; 0x626000
000000000023b410	add	x21, x21, #0x357 ; literal pool for: "(S)"
000000000023b414	add	x0, sp, #0x28
000000000023b418	mov	x1, x21
000000000023b41c	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000023b420	tbnz	w0, #0x0, 0x23b468
000000000023b424	adrp	x1, 990 ; 0x619000
000000000023b428	add	x1, x1, #0xf56 ; literal pool for: "r"
000000000023b42c	add	x0, sp, #0x28
000000000023b430	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000023b434	tbnz	w0, #0x0, 0x23b460
000000000023b438	adrp	x1, 1003 ; 0x626000
000000000023b43c	add	x1, x1, #0x35b ; literal pool for: "(r)"
000000000023b440	add	x0, sp, #0x28
000000000023b444	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000023b448	tbnz	w0, #0x0, 0x23b460
000000000023b44c	adrp	x1, 986 ; 0x615000
000000000023b450	add	x1, x1, #0xaac ; literal pool for: "R"
000000000023b454	add	x0, sp, #0x28
000000000023b458	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000023b45c	tbz	w0, #0x0, 0x23b4f8
000000000023b460	adrp	x21, 1003 ; 0x626000
000000000023b464	add	x21, x21, #0x35f ; literal pool for: "(R)"
000000000023b468	add	x0, sp, #0x8
000000000023b46c	mov	x1, x21
000000000023b470	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000023b474	ldrsb	w8, [sp, #0x3f]
000000000023b478	tbz	w8, #0x1f, 0x23b484
000000000023b47c	ldr	x0, [sp, #0x28]
000000000023b480	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023b484	ldrb	w8, [sp, #0x1f]
000000000023b488	sxtb	w9, w8
000000000023b48c	ldr	x10, [sp, #0x10]
000000000023b490	and	x8, x8, #0xff
000000000023b494	cmp	w9, #0x0
000000000023b498	csel	x8, x10, x8, lt
000000000023b49c	cbz	x8, 0x23b4d0
000000000023b4a0	ldr	x8, [x20]
000000000023b4a4	ldr	x8, [x8, #0x28]
000000000023b4a8	mov	x0, x20
000000000023b4ac	mov	w1, #0x0
000000000023b4b0	blr	x8
000000000023b4b4	ldr	x8, [x20]
000000000023b4b8	ldr	x8, [x8, #0x480]
000000000023b4bc	add	x1, sp, #0x8
000000000023b4c0	mov	x0, x20
000000000023b4c4	mov	w2, #0x0
000000000023b4c8	blr	x8
000000000023b4cc	b	0x23b4d8
000000000023b4d0	mov	x0, x19
000000000023b4d4	bl	__ZN6CDAtom21RemoveUserStereoLabelEv
000000000023b4d8	mov	x0, x19
000000000023b4dc	bl	__ZNK6CDAtom8CalcTagsEv
000000000023b4e0	ldrsb	w8, [sp, #0x1f]
000000000023b4e4	tbz	w8, #0x1f, 0x23b4f0
000000000023b4e8	ldr	x0, [sp, #0x8]
000000000023b4ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023b4f0	mov	w0, #0x1
000000000023b4f4	b	0x23b2dc
000000000023b4f8	adrp	x21, 1003 ; 0x626000
000000000023b4fc	add	x21, x21, #0x35f ; literal pool for: "(R)"
000000000023b500	add	x0, sp, #0x28
000000000023b504	mov	x1, x21
000000000023b508	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000023b50c	cbnz	w0, 0x23b468
000000000023b510	b	0x23b474
000000000023b514	mov	x19, x0
000000000023b518	ldrsb	w8, [sp, #0x3f]
000000000023b51c	tbz	w8, #0x1f, 0x23b534
000000000023b520	ldr	x0, [sp, #0x28]
000000000023b524	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023b528	b	0x23b534
000000000023b52c	b	0x23b530
000000000023b530	mov	x19, x0
000000000023b534	ldrsb	w8, [sp, #0x1f]
000000000023b538	tbz	w8, #0x1f, 0x23b544
000000000023b53c	ldr	x0, [sp, #0x8]
000000000023b540	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023b544	mov	x0, x19
000000000023b548	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDAtom::GetConnectionPointForPolylineBond(CDBond const&, cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK6CDAtom33GetConnectionPointForPolylineBondERK6CDBondRKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：194 行

```asm
00000000002485d4	sub	sp, sp, #0x110
00000000002485d8	stp	d11, d10, [sp, #0xb0]
00000000002485dc	stp	d9, d8, [sp, #0xc0]
00000000002485e0	stp	x28, x27, [sp, #0xd0]
00000000002485e4	stp	x22, x21, [sp, #0xe0]
00000000002485e8	stp	x20, x19, [sp, #0xf0]
00000000002485ec	stp	x29, x30, [sp, #0x100]
00000000002485f0	add	x29, sp, #0x100
00000000002485f4	mov	x19, x8
00000000002485f8	ldp	x8, x9, [x1, #0xf0]
00000000002485fc	cmp	x8, x0
0000000000248600	ccmp	x9, x0, #0x4, ne
0000000000248604	b.ne	0x248850
0000000000248608	mov	x21, x2
000000000024860c	mov	x20, x1
0000000000248610	mov	x22, x0
0000000000248614	ldr	x0, [x0, #0x1f8]
0000000000248618	ldr	x8, [x0]
000000000024861c	ldr	x8, [x8, #0x10]
0000000000248620	blr	x8
0000000000248624	cbz	w0, 0x248660
0000000000248628	ldr	x0, [x22, #0x1f8]
000000000024862c	ldr	x8, [x0]
0000000000248630	ldr	x3, [x8, #0x30]
0000000000248634	mov	x8, x19
0000000000248638	mov	x1, x20
000000000024863c	mov	x2, x21
0000000000248640	ldp	x29, x30, [sp, #0x100]
0000000000248644	ldp	x20, x19, [sp, #0xf0]
0000000000248648	ldp	x22, x21, [sp, #0xe0]
000000000024864c	ldp	x28, x27, [sp, #0xd0]
0000000000248650	ldp	d9, d8, [sp, #0xc0]
0000000000248654	ldp	d11, d10, [sp, #0xb0]
0000000000248658	add	sp, sp, #0x110
000000000024865c	br	x3
0000000000248660	ldr	x8, [x22]
0000000000248664	ldr	x9, [x8, #0x1d8]
0000000000248668	sub	x8, x29, #0x70
000000000024866c	mov	x0, x22
0000000000248670	blr	x9
0000000000248674	add	x0, sp, #0x70
0000000000248678	mov	x1, #0x0
000000000024867c	bl	__ZN6CwPolyC1EPK8DocScale
0000000000248680	ldur	q0, [x29, #-0x70]
0000000000248684	ext.16b	v0, v0, v0, #0x8
0000000000248688	str	q0, [sp, #0x50]
000000000024868c	str	xzr, [sp, #0x60]
0000000000248690	add	x0, sp, #0x70
0000000000248694	add	x1, sp, #0x50
0000000000248698	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
000000000024869c	ldur	d0, [x29, #-0x58]
00000000002486a0	ldur	d1, [x29, #-0x70]
00000000002486a4	stp	d0, d1, [sp, #0x50]
00000000002486a8	str	xzr, [sp, #0x60]
00000000002486ac	add	x0, sp, #0x70
00000000002486b0	add	x1, sp, #0x50
00000000002486b4	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
00000000002486b8	ldur	q0, [x29, #-0x60]
00000000002486bc	ext.16b	v0, v0, v0, #0x8
00000000002486c0	str	q0, [sp, #0x50]
00000000002486c4	str	xzr, [sp, #0x60]
00000000002486c8	add	x0, sp, #0x70
00000000002486cc	add	x1, sp, #0x50
00000000002486d0	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
00000000002486d4	ldur	q0, [x29, #-0x68]
00000000002486d8	str	q0, [sp, #0x50]
00000000002486dc	str	xzr, [sp, #0x60]
00000000002486e0	add	x0, sp, #0x70
00000000002486e4	add	x1, sp, #0x50
00000000002486e8	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
00000000002486ec	stp	xzr, xzr, [x19]
00000000002486f0	str	xzr, [x19, #0x10]
00000000002486f4	ldr	x8, [x22]
00000000002486f8	ldr	x9, [x8, #0x1f8]
00000000002486fc	add	x8, sp, #0x30
0000000000248700	mov	x0, x22
0000000000248704	blr	x9
0000000000248708	add	x8, sp, #0x50
000000000024870c	add	x0, sp, #0x70
0000000000248710	add	x1, sp, #0x30
0000000000248714	mov	x2, x21
0000000000248718	bl	__ZNK6CwPoly25FindIntersectionsWithLineERKN2cs15PointTemplate3DIdEES4_
000000000024871c	ldp	x8, x9, [sp, #0x50]
0000000000248720	cmp	x9, x8
0000000000248724	b.eq	0x248738
0000000000248728	ldr	q0, [x8]
000000000024872c	str	d0, [x19]
0000000000248730	ldr	d8, [x8, #0x10]
0000000000248734	b	0x248758
0000000000248738	ldr	x8, [sp, #0x70]
000000000024873c	ldr	q0, [x8]
0000000000248740	ldur	q1, [x8, #0x18]
0000000000248744	fadd.2d	v0, v0, v1
0000000000248748	fmov.2d	v1, #0.50000000
000000000024874c	fmul.2d	v0, v0, v1
0000000000248750	str	d0, [x19]
0000000000248754	movi	d8, #0000000000000000
0000000000248758	add	x8, x19, #0x8
000000000024875c	str	q0, [sp, #0x20]
0000000000248760	st1.d	{ v0 }[1], [x8]
0000000000248764	str	d8, [x19, #0x10]
0000000000248768	mov	x0, x20
000000000024876c	bl	__ZNK6CDBond15GetConnectivityEv
0000000000248770	cmp	w0, #0x3
0000000000248774	b.eq	0x248790
0000000000248778	mov	x0, x20
000000000024877c	bl	__ZNK6CDBond22HasBridgedConnectivityEv
0000000000248780	tbnz	w0, #0x0, 0x248790
0000000000248784	mov	x0, x20
0000000000248788	bl	__ZNK6CDBond21HasCyclicConnectivityEv
000000000024878c	cbz	w0, 0x248810
0000000000248790	ldr	x8, [x22]
0000000000248794	ldr	x9, [x8, #0x1f8]
0000000000248798	add	x8, sp, #0x30
000000000024879c	mov	x0, x22
00000000002487a0	blr	x9
00000000002487a4	ldr	q1, [x21]
00000000002487a8	ldr	q0, [sp, #0x30]
00000000002487ac	stp	q0, q1, [sp]
00000000002487b0	ldr	d9, [x21, #0x10]
00000000002487b4	ldr	d10, [sp, #0x40]
00000000002487b8	mov	x0, x20
00000000002487bc	bl	__ZNK8CDObject17GetPropClipMarginEv
00000000002487c0	ldp	q2, q1, [sp]
00000000002487c4	fsub.2d	v2, v1, v2
00000000002487c8	fsub	d1, d9, d10
00000000002487cc	fmul.2d	v3, v2, v2
00000000002487d0	mov	d3, v3[1]
00000000002487d4	fmla.d	d3, d2, v2[0]
00000000002487d8	fmadd	d3, d1, d1, d3
00000000002487dc	fsqrt	d3, d3
00000000002487e0	adrp	x8, 832 ; 0x588000
00000000002487e4	ldr	d4, [x8, #0x3a0]
00000000002487e8	fcmp	d3, d4
00000000002487ec	b.le	0x2487fc
00000000002487f0	fdiv	d0, d0, d3
00000000002487f4	fmul.2d	v2, v2, v0[0]
00000000002487f8	fmul	d1, d1, d0
00000000002487fc	ldr	q0, [sp, #0x20]
0000000000248800	fadd.2d	v0, v2, v0
0000000000248804	str	q0, [x19]
0000000000248808	fadd	d0, d1, d8
000000000024880c	str	d0, [x19, #0x10]
0000000000248810	ldr	x0, [sp, #0x50]
0000000000248814	cbz	x0, 0x248820
0000000000248818	str	x0, [sp, #0x58]
000000000024881c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000248820	ldr	x0, [sp, #0x70]
0000000000248824	cbz	x0, 0x248830
0000000000248828	str	x0, [sp, #0x78]
000000000024882c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000248830	ldp	x29, x30, [sp, #0x100]
0000000000248834	ldp	x20, x19, [sp, #0xf0]
0000000000248838	ldp	x22, x21, [sp, #0xe0]
000000000024883c	ldp	x28, x27, [sp, #0xd0]
0000000000248840	ldp	d9, d8, [sp, #0xc0]
0000000000248844	ldp	d11, d10, [sp, #0xb0]
0000000000248848	add	sp, sp, #0x110
000000000024884c	ret
0000000000248850	mov	w0, #0x10
0000000000248854	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000248858	mov	x20, x0
000000000024885c	adrp	x1, 990 ; 0x626000
0000000000248860	add	x1, x1, #0x1d5 ; literal pool for: "Unable to get a connection point for the bond because it is not connected to this atom"
0000000000248864	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000248868	adrp	x1, 1074 ; 0x67a000
000000000024886c	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000248870	adrp	x2, 1074 ; 0x67a000
0000000000248874	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000248878	mov	x0, x20
000000000024887c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000248880	b	0x2488a8
0000000000248884	b	0x2488a8
0000000000248888	mov	x19, x0
000000000024888c	mov	x0, x20
0000000000248890	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000248894	b	0x2488d4
0000000000248898	b	0x2488c0
000000000024889c	b	0x2488c0
00000000002488a0	b	0x2488c0
00000000002488a4	b	0x2488c0
00000000002488a8	mov	x19, x0
00000000002488ac	ldr	x0, [sp, #0x50]
00000000002488b0	cbz	x0, 0x2488c4
00000000002488b4	str	x0, [sp, #0x58]
00000000002488b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002488bc	b	0x2488c4
00000000002488c0	mov	x19, x0
00000000002488c4	ldr	x0, [sp, #0x70]
00000000002488c8	cbz	x0, 0x2488d4
00000000002488cc	str	x0, [sp, #0x78]
00000000002488d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002488d4	mov	x0, x19
00000000002488d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDAtom::AddTentativeAttachmentPoint(CDAtom const&, int&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)`

- **符号原名**：`__ZN6CDAtom27AddTentativeAttachmentPointERKS_RiRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：189 行

```asm
000000000023e6f4	sub	sp, sp, #0xc0
000000000023e6f8	stp	d9, d8, [sp, #0x50]
000000000023e6fc	stp	x28, x27, [sp, #0x60]
000000000023e700	stp	x26, x25, [sp, #0x70]
000000000023e704	stp	x24, x23, [sp, #0x80]
000000000023e708	stp	x22, x21, [sp, #0x90]
000000000023e70c	stp	x20, x19, [sp, #0xa0]
000000000023e710	stp	x29, x30, [sp, #0xb0]
000000000023e714	add	x29, sp, #0xb0
000000000023e718	mov	x20, x4
000000000023e71c	mov	x21, x3
000000000023e720	mov	x22, x2
000000000023e724	mov	x23, x1
000000000023e728	mov	x24, x0
000000000023e72c	mov	w19, #0x1
000000000023e730	str	w19, [sp, #0x4c]
000000000023e734	ldr	x8, [x0, #0x70]
000000000023e738	add	x1, x8, #0x518
000000000023e73c	ldr	x8, [x0]
000000000023e740	ldr	x8, [x8, #0x330]
000000000023e744	add	x2, sp, #0x4c
000000000023e748	blr	x8
000000000023e74c	cbz	x0, 0x23e78c
000000000023e750	adrp	x1, 1084 ; 0x67a000
000000000023e754	ldr	x1, [x1, #0x808] ; literal pool symbol address: __ZTI16CDXGraphicObject
000000000023e758	adrp	x2, 1084 ; 0x67a000
000000000023e75c	ldr	x2, [x2, #0x898] ; literal pool symbol address: __ZTI7CDXNode
000000000023e760	mov	x3, #0x0
000000000023e764	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000023e768	mov	x26, x0
000000000023e76c	cbz	x0, 0x23e794
000000000023e770	ldr	x8, [x24, #0x70]
000000000023e774	add	x1, x8, #0x518
000000000023e778	ldrh	w2, [x26, #0x140]
000000000023e77c	mov	x0, x24
000000000023e780	bl	__Z14UnusedValencesRK6CDAtomRK11CdSelectionN2cs13ElementNumberE
000000000023e784	mov	w19, #0x0
000000000023e788	b	0x23e798
000000000023e78c	mov	x26, #0x0
000000000023e790	b	0x23e798
000000000023e794	mov	w19, #0x1
000000000023e798	ldp	x8, x9, [x23, #0x148]
000000000023e79c	cmp	x8, x9
000000000023e7a0	b.eq	0x23e7c4
000000000023e7a4	mov	w10, #0x0
000000000023e7a8	mov	x11, x8
000000000023e7ac	ldr	x12, [x11], #0x8
000000000023e7b0	ldr	w12, [x12, #0x10c]
000000000023e7b4	add	w10, w12, w10
000000000023e7b8	cmp	x11, x9
000000000023e7bc	b.ne	0x23e7ac
000000000023e7c0	b	0x23e7c8
000000000023e7c4	mov	w10, #0x0
000000000023e7c8	ldr	w11, [x22]
000000000023e7cc	sub	w10, w10, w11
000000000023e7d0	cmp	w0, w10
000000000023e7d4	b.hs	0x23e818
000000000023e7d8	mov	w25, #0x0
000000000023e7dc	tbnz	w19, #0x0, 0x23e7f0
000000000023e7e0	ldr	x8, [x26]
000000000023e7e4	ldr	x8, [x8, #0x48]
000000000023e7e8	mov	x0, x26
000000000023e7ec	blr	x8
000000000023e7f0	mov	x0, x25
000000000023e7f4	ldp	x29, x30, [sp, #0xb0]
000000000023e7f8	ldp	x20, x19, [sp, #0xa0]
000000000023e7fc	ldp	x22, x21, [sp, #0x90]
000000000023e800	ldp	x24, x23, [sp, #0x80]
000000000023e804	ldp	x26, x25, [sp, #0x70]
000000000023e808	ldp	x28, x27, [sp, #0x60]
000000000023e80c	ldp	d9, d8, [sp, #0x50]
000000000023e810	add	sp, sp, #0xc0
000000000023e814	ret
000000000023e818	cbz	w20, 0x23e82c
000000000023e81c	sub	x8, x9, x8
000000000023e820	lsr	x8, x8, #3
000000000023e824	sub	w8, w8, #0x1
000000000023e828	str	w8, [x22]
000000000023e82c	str	x26, [sp, #0x8]
000000000023e830	mov	x0, x24
000000000023e834	bl	__Z21GetSproutedBondLengthRK6CDAtom
000000000023e838	stp	xzr, xzr, [sp, #0x30]
000000000023e83c	str	xzr, [sp, #0x40]
000000000023e840	mov	w8, #0xff
000000000023e844	strb	w8, [sp, #0x2f]
000000000023e848	ldrsw	x8, [x22]
000000000023e84c	ldp	x10, x9, [x23, #0x148]
000000000023e850	sub	x9, x9, x10
000000000023e854	asr	x9, x9, #3
000000000023e858	cmp	x9, x8
000000000023e85c	cset	w25, hi
000000000023e860	b.ls	0x23e988
000000000023e864	fmov	d8, d0
000000000023e868	adrp	x8, 850 ; 0x590000
000000000023e86c	add	x8, x8, #0xd94
000000000023e870	ldr	w26, [x8]
000000000023e874	adrp	x27, 853 ; 0x593000
000000000023e878	add	x27, x27, #0x22c
000000000023e87c	ldr	x8, [x24]
000000000023e880	ldr	x9, [x8, #0x1f8]
000000000023e884	add	x8, sp, #0x10
000000000023e888	mov	x0, x24
000000000023e88c	blr	x9
000000000023e890	add	x1, sp, #0x10
000000000023e894	add	x2, sp, #0x2f
000000000023e898	add	x3, sp, #0x30
000000000023e89c	mov	x0, x24
000000000023e8a0	fmov	d0, d8
000000000023e8a4	mov	x5, #0x0
000000000023e8a8	mov	w4, #0x1
000000000023e8ac	bl	__ZNK6CDAtom16CalcBestPositionERKN2cs15PointTemplate3DIdEEdPaPS2_iPNSt3__16vectorIdNS7_9allocatorIdEEEE
000000000023e8b0	ldr	x0, [x24, #0x70]
000000000023e8b4	add	x1, sp, #0x30
000000000023e8b8	mov	x2, #0x0
000000000023e8bc	mov	x3, x26
000000000023e8c0	bl	__ZN4Page10MakeCDAtomERKN2cs15PointTemplate3DIdEEP16CDGroupLikeThingi
000000000023e8c4	mov	x28, x0
000000000023e8c8	mov	x0, x24
000000000023e8cc	mov	x1, x28
000000000023e8d0	mov	w2, #-0x1
000000000023e8d4	mov	w3, #-0x1
000000000023e8d8	mov	w4, #0x1
000000000023e8dc	mov	w5, #0x1
000000000023e8e0	bl	__Z20DropBondBetweenAtomsP6CDAtomS0_aaia
000000000023e8e4	ldr	w8, [x22]
000000000023e8e8	add	w8, w8, #0x1
000000000023e8ec	str	w8, [x22]
000000000023e8f0	cbz	w20, 0x23e910
000000000023e8f4	ldrsb	w8, [x21, #0x17]
000000000023e8f8	tbnz	w8, #0x1f, 0x23e92c
000000000023e8fc	ldr	q0, [x21]
000000000023e900	str	q0, [sp, #0x10]
000000000023e904	ldr	x8, [x21, #0x10]
000000000023e908	str	x8, [sp, #0x20]
000000000023e90c	b	0x23e938
000000000023e910	mov	x0, x28
000000000023e914	mov	w1, #0x10
000000000023e918	mov	w2, #0x0
000000000023e91c	bl	__ZN6CDAtom7SetTypeE8AtomType25CDXExternalConnectionType
000000000023e920	ldr	w8, [x22]
000000000023e924	str	w8, [x28, #0x13c]
000000000023e928	b	0x23e954
000000000023e92c	ldp	x1, x2, [x21]
000000000023e930	add	x0, sp, #0x10
000000000023e934	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000023e938	add	x1, sp, #0x10
000000000023e93c	mov	x0, x28
000000000023e940	bl	__ZN6CDAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000023e944	ldrsb	w8, [sp, #0x27]
000000000023e948	tbz	w8, #0x1f, 0x23e954
000000000023e94c	ldr	x0, [sp, #0x10]
000000000023e950	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023e954	add	x0, sp, #0x10
000000000023e958	mov	x1, x27
000000000023e95c	bl	__ZN7CDColorC1ERK8RGBColor
000000000023e960	ldr	x8, [x28]
000000000023e964	ldr	x8, [x8, #0x318]
000000000023e968	add	x1, sp, #0x10
000000000023e96c	mov	x0, x28
000000000023e970	blr	x8
000000000023e974	ldrsw	x8, [x22]
000000000023e978	ldp	x10, x9, [x23, #0x148]
000000000023e97c	sub	x9, x9, x10
000000000023e980	cmp	x8, x9, asr #3
000000000023e984	b.lo	0x23e87c
000000000023e988	ldr	x26, [sp, #0x8]
000000000023e98c	tbz	w19, #0x0, 0x23e7e0
000000000023e990	b	0x23e7f0
000000000023e994	str	x26, [sp, #0x8]
000000000023e998	mov	x20, x0
000000000023e99c	b	0x23e9d0
000000000023e9a0	b	0x23e9c8
000000000023e9a4	b	0x23e9c8
000000000023e9a8	mov	x20, x0
000000000023e9ac	ldrsb	w8, [sp, #0x27]
000000000023e9b0	tbz	w8, #0x1f, 0x23e9cc
000000000023e9b4	ldr	x0, [sp, #0x10]
000000000023e9b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023e9bc	b	0x23e9cc
000000000023e9c0	b	0x23e9c8
000000000023e9c4	b	0x23e9c8
000000000023e9c8	mov	x20, x0
000000000023e9cc	tbnz	w19, #0x0, 0x23e9e0
000000000023e9d0	ldr	x0, [sp, #0x8]
000000000023e9d4	ldr	x8, [x0]
000000000023e9d8	ldr	x8, [x8, #0x48]
000000000023e9dc	blr	x8
000000000023e9e0	mov	x0, x20
000000000023e9e4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDAtom::DrawRankIndicatorNonGraphic(CwPortBase&, cs::PointTemplate3D<double> const&, CDColor const&, short, DrawRankInvert) const`

- **符号原名**：`__ZNK6CDAtom27DrawRankIndicatorNonGraphicER10CwPortBaseRKN2cs15PointTemplate3DIdEERK7CDColors14DrawRankInvert`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：189 行

```asm
0000000000241ffc	sub	sp, sp, #0x120
0000000000242000	stp	d11, d10, [sp, #0xb0]
0000000000242004	stp	d9, d8, [sp, #0xc0]
0000000000242008	stp	x28, x27, [sp, #0xd0]
000000000024200c	stp	x24, x23, [sp, #0xe0]
0000000000242010	stp	x22, x21, [sp, #0xf0]
0000000000242014	stp	x20, x19, [sp, #0x100]
0000000000242018	stp	x29, x30, [sp, #0x110]
000000000024201c	add	x29, sp, #0x110
0000000000242020	mov	x21, x5
0000000000242024	mov	x24, x4
0000000000242028	mov	x20, x3
000000000024202c	mov	x23, x2
0000000000242030	mov	x19, x1
0000000000242034	mov	x22, x0
0000000000242038	bl	__ZNK6CDAtom18IsMapNumberVisibleEv
000000000024203c	tbnz	w0, #0x0, 0x242050
0000000000242040	adrp	x0, 995 ; 0x625000
0000000000242044	add	x0, x0, #0xdb5 ; literal pool for: "showAttachRank"
0000000000242048	bl	__Z11GetPrefBoolPKc
000000000024204c	cbz	w0, 0x24227c
0000000000242050	str	wzr, [sp, #0x88]
0000000000242054	str	xzr, [sp, #0x90]
0000000000242058	strb	wzr, [sp, #0x98]
000000000024205c	add	x8, sp, #0x88
0000000000242060	add	x0, x8, #0x14
0000000000242064	mov	w1, #0x3
0000000000242068	bl	__ZN7CDColorC1E11ColorMethod
000000000024206c	strh	wzr, [sp, #0x88]
0000000000242070	ldr	x8, [x22]
0000000000242074	ldr	x8, [x8, #0x50]
0000000000242078	mov	x0, x22
000000000024207c	mov	w1, #0x81a
0000000000242080	blr	x8
0000000000242084	bl	__ZNK9CDVariant5AsIntEv
0000000000242088	strh	w0, [sp, #0x8a]
000000000024208c	ldr	x8, [x22]
0000000000242090	ldr	x8, [x8, #0x50]
0000000000242094	mov	x0, x22
0000000000242098	mov	w1, #0x81c
000000000024209c	blr	x8
00000000002420a0	bl	__ZNK9CDVariant8AsDoubleEv
00000000002420a4	fmov	d1, #0.75000000
00000000002420a8	fmul	d0, d0, d1
00000000002420ac	str	d0, [sp, #0x90]
00000000002420b0	ldr	x8, [x22]
00000000002420b4	ldr	x8, [x8, #0x50]
00000000002420b8	mov	x0, x22
00000000002420bc	mov	w1, #0x81e
00000000002420c0	blr	x8
00000000002420c4	bl	__ZNK9CDVariant5AsIntEv
00000000002420c8	and	w8, w0, #0xffffff9f
00000000002420cc	strb	w8, [sp, #0x98]
00000000002420d0	ldr	q0, [x20]
00000000002420d4	stur	q0, [sp, #0x9c]
00000000002420d8	add	x8, sp, #0x70
00000000002420dc	mov	x0, x24
00000000002420e0	mov	x1, #0x0
00000000002420e4	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
00000000002420e8	ldrsh	w1, [sp, #0x8a]
00000000002420ec	ldr	d0, [sp, #0x90]
00000000002420f0	ldrb	w2, [sp, #0x98]
00000000002420f4	add	x0, sp, #0x58
00000000002420f8	bl	__ZN4FontC1Esdh
00000000002420fc	bl	__ZN17LocatableServiceTI11FontServiceE10GetServiceEv
0000000000242100	add	x8, sp, #0x48
0000000000242104	add	x1, sp, #0x58
0000000000242108	bl	__ZN11FontService11GetMeasurerERK4Font
000000000024210c	ldr	x0, [sp, #0x48]
0000000000242110	ldr	x8, [x0]
0000000000242114	ldr	x8, [x8, #0x28]
0000000000242118	add	x1, sp, #0x70
000000000024211c	blr	x8
0000000000242120	fmov	d8, d0
0000000000242124	ldr	x0, [sp, #0x48]
0000000000242128	bl	__ZNK18CwFontMeasurerBase12GetCapHeightEv
000000000024212c	fmov	d1, #0.50000000
0000000000242130	fmul	d2, d8, d1
0000000000242134	fmul	d0, d0, d1
0000000000242138	ldp	d1, d3, [x23]
000000000024213c	fsub	d1, d1, d2
0000000000242140	fadd	d0, d0, d3
0000000000242144	stp	d1, d0, [sp, #0x30]
0000000000242148	str	xzr, [sp, #0x40]
000000000024214c	add	x0, sp, #0x10
0000000000242150	mov	x1, x19
0000000000242154	bl	__ZN15PenStateRestoreC1EP10CwPortBase
0000000000242158	mov	x0, x22
000000000024215c	bl	__ZNK8CDObject8GetScaleEv
0000000000242160	mov	x23, x0
0000000000242164	ldr	x8, [x22]
0000000000242168	ldr	x8, [x8, #0x50]
000000000024216c	mov	x0, x22
0000000000242170	mov	w1, #0x81c
0000000000242174	blr	x8
0000000000242178	bl	__ZNK9CDVariant8AsDoubleEv
000000000024217c	fmov	d1, #0.75000000
0000000000242180	fmul	d8, d0, d1
0000000000242184	fcmp	d8, #0.0
0000000000242188	fmov	d0, #-0.50000000
000000000024218c	fmov	d1, #0.50000000
0000000000242190	fcsel	d9, d1, d0, ge
0000000000242194	ldr	d0, [x23, #0x8]
0000000000242198	fcmp	d0, #0.0
000000000024219c	fmov	d1, #1.00000000
00000000002421a0	fcsel	d10, d1, d0, eq
00000000002421a4	ldr	x8, [x22]
00000000002421a8	ldr	x8, [x8, #0x50]
00000000002421ac	mov	x0, x22
00000000002421b0	mov	w1, #0x81a
00000000002421b4	blr	x8
00000000002421b8	bl	__ZNK9CDVariant5AsIntEv
00000000002421bc	mov	x23, x0
00000000002421c0	ldr	x8, [x22]
00000000002421c4	ldr	x8, [x8, #0x50]
00000000002421c8	mov	x0, x22
00000000002421cc	mov	w1, #0x81e
00000000002421d0	blr	x8
00000000002421d4	bl	__ZNK9CDVariant5AsIntEv
00000000002421d8	fdiv	d0, d8, d10
00000000002421dc	fadd	d0, d9, d0
00000000002421e0	fcvtzs	w8, d0
00000000002421e4	scvtf	d0, w8
00000000002421e8	ldr	x8, [x19]
00000000002421ec	ldr	x8, [x8, #0x2c0]
00000000002421f0	mov	w9, #0x9f
00000000002421f4	and	w2, w0, w9
00000000002421f8	sxth	w1, w23
00000000002421fc	mov	x0, x19
0000000000242200	blr	x8
0000000000242204	cmp	w21, #0x1
0000000000242208	b.ne	0x24221c
000000000024220c	mov	x0, sp
0000000000242210	mov	x1, x20
0000000000242214	bl	__ZN7CDColorC1ERKS_
0000000000242218	b	0x242228
000000000024221c	mov	x0, sp
0000000000242220	mov	w1, #0x2
0000000000242224	bl	__ZN7CDColorC1E11ColorMethod
0000000000242228	ldr	x8, [x19]
000000000024222c	ldr	x8, [x8, #0x30]
0000000000242230	mov	x1, sp
0000000000242234	mov	x0, x19
0000000000242238	blr	x8
000000000024223c	ldr	x8, [x19]
0000000000242240	ldr	x8, [x8, #0x1a8]
0000000000242244	add	x1, sp, #0x70
0000000000242248	add	x2, sp, #0x30
000000000024224c	movi	d0, #0000000000000000
0000000000242250	mov	x0, x19
0000000000242254	blr	x8
0000000000242258	add	x0, sp, #0x10
000000000024225c	bl	__ZN15PenStateRestoreD1Ev
0000000000242260	add	x8, sp, #0x48
0000000000242264	add	x0, x8, #0x8
0000000000242268	bl	__ZN5boost6detail12shared_countD2Ev
000000000024226c	ldrsb	w8, [sp, #0x87]
0000000000242270	tbz	w8, #0x1f, 0x24227c
0000000000242274	ldr	x0, [sp, #0x70]
0000000000242278	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000024227c	ldp	x29, x30, [sp, #0x110]
0000000000242280	ldp	x20, x19, [sp, #0x100]
0000000000242284	ldp	x22, x21, [sp, #0xf0]
0000000000242288	ldp	x24, x23, [sp, #0xe0]
000000000024228c	ldp	x28, x27, [sp, #0xd0]
0000000000242290	ldp	d9, d8, [sp, #0xc0]
0000000000242294	ldp	d11, d10, [sp, #0xb0]
0000000000242298	add	sp, sp, #0x120
000000000024229c	ret
00000000002422a0	b	0x2422a8
00000000002422a4	b	0x2422a8
00000000002422a8	mov	x19, x0
00000000002422ac	b	0x2422cc
00000000002422b0	b	0x2422b8
00000000002422b4	b	0x2422c0
00000000002422b8	mov	x19, x0
00000000002422bc	b	0x2422d8
00000000002422c0	mov	x19, x0
00000000002422c4	add	x0, sp, #0x10
00000000002422c8	bl	__ZN15PenStateRestoreD1Ev
00000000002422cc	add	x8, sp, #0x48
00000000002422d0	add	x0, x8, #0x8
00000000002422d4	bl	__ZN5boost6detail12shared_countD2Ev
00000000002422d8	ldrsb	w8, [sp, #0x87]
00000000002422dc	tbz	w8, #0x1f, 0x2422e8
00000000002422e0	ldr	x0, [sp, #0x70]
00000000002422e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002422e8	mov	x0, x19
00000000002422ec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDAtom::CalcResidueIDTag() const`

- **符号原名**：`__ZNK6CDAtom16CalcResidueIDTagEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：185 行

```asm
000000000024315c	sub	sp, sp, #0xc0
0000000000243160	stp	x22, x21, [sp, #0x90]
0000000000243164	stp	x20, x19, [sp, #0xa0]
0000000000243168	stp	x29, x30, [sp, #0xb0]
000000000024316c	add	x29, sp, #0xb0
0000000000243170	mov	x19, x0
0000000000243174	adrp	x8, 1079 ; 0x67a000
0000000000243178	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000024317c	ldr	x8, [x8]
0000000000243180	stur	x8, [x29, #-0x28]
0000000000243184	stp	xzr, xzr, [sp, #0x20]
0000000000243188	str	xzr, [sp, #0x30]
000000000024318c	ldr	x8, [x0]
0000000000243190	ldr	x8, [x8, #0x50]
0000000000243194	mov	w1, #0x44a
0000000000243198	blr	x8
000000000024319c	bl	__ZNK9CDVariant6AsBoolEv
00000000002431a0	cbz	w0, 0x24323c
00000000002431a4	add	x20, x19, #0x190
00000000002431a8	ldrb	w8, [x19, #0x194]
00000000002431ac	cbnz	w8, 0x2431b8
00000000002431b0	mov	x0, x20
00000000002431b4	bl	__ZNK9LazyValueIiE11RecalculateEv
00000000002431b8	ldr	w21, [x20]
00000000002431bc	cbz	w21, 0x24323c
00000000002431c0	stp	xzr, xzr, [sp, #0x8]
00000000002431c4	str	xzr, [sp, #0x18]
00000000002431c8	sub	x8, x29, #0x50
00000000002431cc	add	x20, x8, #0x15
00000000002431d0	stp	x8, x20, [x29, #-0x38]
00000000002431d4	cmp	w21, #0x0
00000000002431d8	cneg	w8, w21, mi
00000000002431dc	str	w8, [sp, #0x40]
00000000002431e0	str	x20, [sp, #0x48]
00000000002431e4	mov	w8, #0x30
00000000002431e8	strb	w8, [sp, #0x50]
00000000002431ec	str	w8, [sp, #0x54]
00000000002431f0	add	x0, sp, #0x40
00000000002431f4	bl	__ZN5boost6detail18lcast_put_unsignedINSt3__111char_traitsIcEEjcE7convertEv
00000000002431f8	mov	x1, x0
00000000002431fc	tbz	w21, #0x1f, 0x243208
0000000000243200	mov	w8, #0x2d
0000000000243204	strb	w8, [x1, #-0x1]!
0000000000243208	stp	x1, x20, [x29, #-0x38]
000000000024320c	sub	x3, x20, x1
0000000000243210	add	x0, sp, #0x8
0000000000243214	mov	x2, x20
0000000000243218	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE16__assign_trivialB8ue170006IPKcS8_EEvT_T0_m
000000000024321c	ldrsb	w8, [sp, #0x37]
0000000000243220	tbz	w8, #0x1f, 0x24322c
0000000000243224	ldr	x0, [sp, #0x20]
0000000000243228	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000024322c	ldur	q0, [sp, #0x8]
0000000000243230	str	q0, [sp, #0x20]
0000000000243234	ldr	x8, [sp, #0x18]
0000000000243238	str	x8, [sp, #0x30]
000000000024323c	adrp	x1, 995 ; 0x626000
0000000000243240	add	x1, x1, #0x16e ; literal pool for: "residueID"
0000000000243244	sub	x0, x29, #0x50
0000000000243248	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000024324c	sub	x1, x29, #0x50
0000000000243250	mov	x0, x19
0000000000243254	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000243258	mov	x20, x0
000000000024325c	adrp	x1, 995 ; 0x626000
0000000000243260	add	x1, x1, #0x16e ; literal pool for: "residueID"
0000000000243264	add	x0, sp, #0x40
0000000000243268	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000024326c	add	x2, sp, #0x40
0000000000243270	add	x3, sp, #0x20
0000000000243274	mov	x0, x19
0000000000243278	mov	x1, x20
000000000024327c	bl	__Z10NewTagTextPK8CDObjectP11CDObjectTagRKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEESC_
0000000000243280	mov	x20, x0
0000000000243284	ldrsb	w8, [sp, #0x57]
0000000000243288	tbz	w8, #0x1f, 0x243294
000000000024328c	ldr	x0, [sp, #0x40]
0000000000243290	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000243294	ldursb	w8, [x29, #-0x39]
0000000000243298	tbnz	w8, #0x1f, 0x2432a4
000000000024329c	cbnz	x20, 0x2432b0
00000000002432a0	b	0x24337c
00000000002432a4	ldur	x0, [x29, #-0x50]
00000000002432a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002432ac	cbz	x20, 0x24337c
00000000002432b0	adrp	x1, 848 ; 0x593000
00000000002432b4	add	x1, x1, #0x232
00000000002432b8	sub	x0, x29, #0x50
00000000002432bc	bl	__ZN7CDColorC1ERK8RGBColor
00000000002432c0	ldr	x8, [x20]
00000000002432c4	ldr	x8, [x8, #0x318]
00000000002432c8	sub	x1, x29, #0x50
00000000002432cc	mov	x0, x20
00000000002432d0	blr	x8
00000000002432d4	add	x21, x20, #0x210
00000000002432d8	mov	x0, x21
00000000002432dc	mov	w1, #0x2
00000000002432e0	bl	__ZN20CDPositionableObject14SetPositioningE15PositioningType
00000000002432e4	stp	xzr, xzr, [x29, #-0x48]
00000000002432e8	stur	xzr, [x29, #-0x50]
00000000002432ec	ldr	x0, [x19, #0x1f8]
00000000002432f0	ldr	x8, [x0]
00000000002432f4	ldr	x8, [x8, #0x10]
00000000002432f8	blr	x8
00000000002432fc	cbz	w0, 0x243320
0000000000243300	ldr	x0, [x19, #0x1f8]
0000000000243304	add	x8, sp, #0x40
0000000000243308	bl	__ZNK13MonomerDrawer18GetResidueIDOffsetEv
000000000024330c	ldr	q0, [sp, #0x40]
0000000000243310	stur	q0, [x29, #-0x50]
0000000000243314	ldr	d0, [sp, #0x50]
0000000000243318	stur	d0, [x29, #-0x40]
000000000024331c	b	0x24334c
0000000000243320	ldr	x8, [x19]
0000000000243324	ldr	x8, [x8, #0x50]
0000000000243328	mov	x0, x19
000000000024332c	mov	w1, #0x81c
0000000000243330	blr	x8
0000000000243334	bl	__ZNK9CDVariant8AsDoubleEv
0000000000243338	fmov	d1, #-1.25000000
000000000024333c	stur	xzr, [x29, #-0x50]
0000000000243340	fmul	d0, d0, d1
0000000000243344	stur	d0, [x29, #-0x48]
0000000000243348	stur	xzr, [x29, #-0x40]
000000000024334c	sub	x1, x29, #0x50
0000000000243350	mov	x0, x21
0000000000243354	bl	__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE
0000000000243358	ldr	x8, [x20]
000000000024335c	ldr	x8, [x8, #0x28]
0000000000243360	mov	x0, x20
0000000000243364	mov	w1, #0x1
0000000000243368	blr	x8
000000000024336c	ldr	x8, [x20]
0000000000243370	ldr	x8, [x8, #0xb0]
0000000000243374	mov	x0, x20
0000000000243378	blr	x8
000000000024337c	ldrsb	w8, [sp, #0x37]
0000000000243380	tbz	w8, #0x1f, 0x24338c
0000000000243384	ldr	x0, [sp, #0x20]
0000000000243388	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000024338c	ldur	x8, [x29, #-0x28]
0000000000243390	adrp	x9, 1079 ; 0x67a000
0000000000243394	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000243398	ldr	x9, [x9]
000000000024339c	cmp	x9, x8
00000000002433a0	b.ne	0x2433bc
00000000002433a4	mov	x0, x20
00000000002433a8	ldp	x29, x30, [sp, #0xb0]
00000000002433ac	ldp	x20, x19, [sp, #0xa0]
00000000002433b0	ldp	x22, x21, [sp, #0x90]
00000000002433b4	add	sp, sp, #0xc0
00000000002433b8	ret
00000000002433bc	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000002433c0	b	0x243424
00000000002433c4	b	0x243424
00000000002433c8	b	0x243424
00000000002433cc	b	0x243424
00000000002433d0	mov	x19, x0
00000000002433d4	ldrsb	w8, [sp, #0x1f]
00000000002433d8	tbz	w8, #0x1f, 0x243428
00000000002433dc	ldr	x0, [sp, #0x8]
00000000002433e0	b	0x243410
00000000002433e4	mov	x19, x0
00000000002433e8	ldrsb	w8, [sp, #0x57]
00000000002433ec	tbz	w8, #0x1f, 0x243404
00000000002433f0	ldr	x0, [sp, #0x40]
00000000002433f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002433f8	b	0x243404
00000000002433fc	b	0x243400
0000000000243400	mov	x19, x0
0000000000243404	ldursb	w8, [x29, #-0x39]
0000000000243408	tbz	w8, #0x1f, 0x243428
000000000024340c	ldur	x0, [x29, #-0x50]
0000000000243410	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000243414	b	0x243428
0000000000243418	b	0x243424
000000000024341c	b	0x243424
0000000000243420	b	0x243424
0000000000243424	mov	x19, x0
0000000000243428	ldrsb	w8, [sp, #0x37]
000000000024342c	tbz	w8, #0x1f, 0x243438
0000000000243430	ldr	x0, [sp, #0x20]
0000000000243434	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000243438	mov	x0, x19
000000000024343c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDAtom::IsElement(int, bool) const`

- **符号原名**：`__ZNK6CDAtom9IsElementEib`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：182 行

```asm
0000000000237fb4	sub	sp, sp, #0x80
0000000000237fb8	stp	x24, x23, [sp, #0x40]
0000000000237fbc	stp	x22, x21, [sp, #0x50]
0000000000237fc0	stp	x20, x19, [sp, #0x60]
0000000000237fc4	stp	x29, x30, [sp, #0x70]
0000000000237fc8	add	x29, sp, #0x70
0000000000237fcc	ldr	x8, [x0, #0xf8]
0000000000237fd0	cbz	x8, 0x23802c
0000000000237fd4	mov	x19, x2
0000000000237fd8	mov	x20, x1
0000000000237fdc	mov	x21, x0
0000000000237fe0	ldrsb	w9, [x8, #0x107]
0000000000237fe4	tbnz	w9, #0x1f, 0x238024
0000000000237fe8	cbz	w9, 0x23802c
0000000000237fec	bl	0x573214 ; symbol stub for: __Z11csGetPTablev
0000000000237ff0	cmp	w20, #0x1
0000000000237ff4	b.lt	0x238034
0000000000237ff8	ldp	x9, x8, [x0, #0x8]
0000000000237ffc	sub	x8, x8, x9
0000000000238000	lsr	x8, x8, #3
0000000000238004	mov	w10, #0xaf8b
0000000000238008	movk	w10, #0x8af8, lsl #16
000000000023800c	mul	w8, w8, w10
0000000000238010	cmp	w8, w20
0000000000238014	mov	w8, #0x118
0000000000238018	umaddl	x8, w20, w8, x9
000000000023801c	csel	x8, xzr, x8, le
0000000000238020	b	0x238038
0000000000238024	ldr	x8, [x8, #0xf8]
0000000000238028	cbnz	x8, 0x237fec
000000000023802c	mov	w19, #0x0
0000000000238030	b	0x238234
0000000000238034	mov	x8, #0x0
0000000000238038	ldrsb	w9, [x8, #0x4f]
000000000023803c	tbnz	w9, #0x1f, 0x238054
0000000000238040	ldr	q0, [x8, #0x38]!
0000000000238044	str	q0, [sp, #0x20]
0000000000238048	ldr	x8, [x8, #0x10]
000000000023804c	str	x8, [sp, #0x30]
0000000000238050	b	0x238060
0000000000238054	ldp	x1, x2, [x8, #0x38]
0000000000238058	add	x0, sp, #0x20
000000000023805c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000238060	ldr	x8, [x21, #0xf8]
0000000000238064	ldrsb	w9, [x8, #0x107]
0000000000238068	tbnz	w9, #0x1f, 0x238080
000000000023806c	ldr	q0, [x8, #0xf0]!
0000000000238070	str	q0, [sp]
0000000000238074	ldr	x8, [x8, #0x10]
0000000000238078	str	x8, [sp, #0x10]
000000000023807c	b	0x23808c
0000000000238080	ldp	x1, x2, [x8, #0xf0]
0000000000238084	mov	x0, sp
0000000000238088	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000023808c	ldrb	w8, [sp, #0x17]
0000000000238090	sxtb	w9, w8
0000000000238094	ldr	x10, [sp, #0x8]
0000000000238098	cmp	w9, #0x0
000000000023809c	csel	x2, x10, x8, lt
00000000002380a0	ldrb	w10, [sp, #0x37]
00000000002380a4	sxtb	w9, w10
00000000002380a8	ldr	x11, [sp, #0x28]
00000000002380ac	cmp	w9, #0x0
00000000002380b0	csel	x10, x11, x10, lt
00000000002380b4	cmp	x2, x10
00000000002380b8	b.ne	0x238108
00000000002380bc	ldr	x10, [sp, #0x20]
00000000002380c0	cmp	w9, #0x0
00000000002380c4	add	x9, sp, #0x20
00000000002380c8	csel	x1, x10, x9, lt
00000000002380cc	tbnz	w8, #0x7, 0x2380fc
00000000002380d0	cbz	x2, 0x238200
00000000002380d4	mov	x9, sp
00000000002380d8	ldrb	w10, [x9]
00000000002380dc	ldrb	w11, [x1]
00000000002380e0	cmp	w10, w11
00000000002380e4	b.ne	0x238108
00000000002380e8	add	x9, x9, #0x1
00000000002380ec	add	x1, x1, #0x1
00000000002380f0	subs	x8, x8, #0x1
00000000002380f4	b.ne	0x2380d8
00000000002380f8	b	0x238200
00000000002380fc	ldr	x0, [sp]
0000000000238100	bl	0x575e84 ; symbol stub for: _memcmp
0000000000238104	cbz	w0, 0x238200
0000000000238108	cbz	w19, 0x238174
000000000023810c	adrp	x1, 989 ; 0x615000
0000000000238110	add	x1, x1, #0x987 ; literal pool for: "H"
0000000000238114	add	x22, sp, #0x20
0000000000238118	add	x0, sp, #0x20
000000000023811c	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000238120	ldrsb	w8, [sp, #0x37]
0000000000238124	ldr	x9, [sp, #0x20]
0000000000238128	cmp	w8, #0x0
000000000023812c	csel	x22, x9, x22, lt
0000000000238130	ldrsb	w8, [sp, #0x17]
0000000000238134	tbnz	w8, #0x1f, 0x23814c
0000000000238138	cbz	w8, 0x238174
000000000023813c	mov	x0, x22
0000000000238140	bl	0x5762c8 ; symbol stub for: _strlen
0000000000238144	mov	x8, sp
0000000000238148	b	0x238160
000000000023814c	ldr	x8, [sp, #0x8]
0000000000238150	cbz	x8, 0x238174
0000000000238154	mov	x0, x22
0000000000238158	bl	0x5762c8 ; symbol stub for: _strlen
000000000023815c	ldr	x8, [sp]
0000000000238160	sxtw	x2, w0
0000000000238164	mov	x0, x8
0000000000238168	mov	x1, x22
000000000023816c	bl	0x5762d4 ; symbol stub for: _strncmp
0000000000238170	cbz	w0, 0x238200
0000000000238174	ldr	x8, [x21, #0xf8]
0000000000238178	ldr	x21, [x8, #0x1b0]
000000000023817c	cbz	x21, 0x238208
0000000000238180	ldrb	w8, [x21, #0x38]
0000000000238184	cbnz	w8, 0x238198
0000000000238188	ldr	x8, [x21]
000000000023818c	ldr	x8, [x8, #0x10]
0000000000238190	mov	x0, x21
0000000000238194	blr	x8
0000000000238198	mov	w22, #0x0
000000000023819c	ldr	x23, [x21, #0x8]
00000000002381a0	mov	w24, #0x4
00000000002381a4	ldrb	w8, [x21, #0x38]
00000000002381a8	cbnz	w8, 0x2381bc
00000000002381ac	ldr	x8, [x21]
00000000002381b0	ldr	x8, [x8, #0x10]
00000000002381b4	mov	x0, x21
00000000002381b8	blr	x8
00000000002381bc	ldr	x8, [x21, #0x10]
00000000002381c0	cmp	x23, x8
00000000002381c4	b.eq	0x238210
00000000002381c8	ldrsh	w8, [x23, #0x18]
00000000002381cc	cmp	w8, #0x1
00000000002381d0	cset	w9, eq
00000000002381d4	tst	w19, w9
00000000002381d8	csinc	w9, w24, wzr, ne
00000000002381dc	cmp	w8, w20
00000000002381e0	csel	w9, wzr, w9, eq
00000000002381e4	orr	w9, w9, #0x4
00000000002381e8	cmp	w9, #0x4
00000000002381ec	b.ne	0x238208
00000000002381f0	cmp	w8, w20
00000000002381f4	csinc	w22, w22, wzr, ne
00000000002381f8	add	x23, x23, #0xd0
00000000002381fc	b	0x2381a4
0000000000238200	mov	w19, #0x1
0000000000238204	b	0x238214
0000000000238208	mov	w19, #0x0
000000000023820c	b	0x238214
0000000000238210	and	w19, w22, #0x1
0000000000238214	ldrsb	w8, [sp, #0x17]
0000000000238218	tbz	w8, #0x1f, 0x238224
000000000023821c	ldr	x0, [sp]
0000000000238220	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000238224	ldrsb	w8, [sp, #0x37]
0000000000238228	tbz	w8, #0x1f, 0x238234
000000000023822c	ldr	x0, [sp, #0x20]
0000000000238230	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000238234	mov	x0, x19
0000000000238238	ldp	x29, x30, [sp, #0x70]
000000000023823c	ldp	x20, x19, [sp, #0x60]
0000000000238240	ldp	x22, x21, [sp, #0x50]
0000000000238244	ldp	x24, x23, [sp, #0x40]
0000000000238248	add	sp, sp, #0x80
000000000023824c	ret
0000000000238250	b	0x238260
0000000000238254	b	0x238260
0000000000238258	mov	x19, x0
000000000023825c	b	0x238274
0000000000238260	mov	x19, x0
0000000000238264	ldrsb	w8, [sp, #0x17]
0000000000238268	tbz	w8, #0x1f, 0x238274
000000000023826c	ldr	x0, [sp]
0000000000238270	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000238274	ldrsb	w8, [sp, #0x37]
0000000000238278	tbz	w8, #0x1f, 0x238284
000000000023827c	ldr	x0, [sp, #0x20]
0000000000238280	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000238284	mov	x0, x19
0000000000238288	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDAtom::AddOrUpdateUserStereoLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN6CDAtom26AddOrUpdateUserStereoLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：179 行

```asm
00000000002499cc	sub	sp, sp, #0x70
00000000002499d0	stp	x22, x21, [sp, #0x40]
00000000002499d4	stp	x20, x19, [sp, #0x50]
00000000002499d8	stp	x29, x30, [sp, #0x60]
00000000002499dc	add	x29, sp, #0x60
00000000002499e0	mov	x20, x1
00000000002499e4	mov	x19, x0
00000000002499e8	bl	__ZNK6CDAtom18GetUserStereoLabelEv
00000000002499ec	cbz	x0, 0x249a2c
00000000002499f0	ldrb	w8, [x20, #0x17]
00000000002499f4	sxtb	w9, w8
00000000002499f8	ldr	x10, [x20, #0x8]
00000000002499fc	cmp	w9, #0x0
0000000000249a00	csel	x8, x10, x8, lt
0000000000249a04	cbz	x8, 0x249b1c
0000000000249a08	ldr	x8, [x0]
0000000000249a0c	ldr	x3, [x8, #0x480]
0000000000249a10	mov	x1, x20
0000000000249a14	mov	w2, #0x1
0000000000249a18	ldp	x29, x30, [sp, #0x60]
0000000000249a1c	ldp	x20, x19, [sp, #0x50]
0000000000249a20	ldp	x22, x21, [sp, #0x40]
0000000000249a24	add	sp, sp, #0x70
0000000000249a28	br	x3
0000000000249a2c	mov	x0, x19
0000000000249a30	bl	__ZNK8CDObject11GetFragmentEv
0000000000249a34	cbz	x0, 0x249ba8
0000000000249a38	ldr	x21, [x0, #0x70]
0000000000249a3c	mov	w8, #0x17
0000000000249a40	str	w8, [sp, #0x10]
0000000000249a44	add	x0, sp, #0x28
0000000000249a48	add	x1, sp, #0x10
0000000000249a4c	add	x3, sp, #0x8
0000000000249a50	mov	w2, #0x1
0000000000249a54	bl	__ZNSt3__13setI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEEC2B8ue170006ESt16initializer_listIS1_ERKS3_
0000000000249a58	add	x1, sp, #0x28
0000000000249a5c	mov	x0, x21
0000000000249a60	mov	x2, #0x0
0000000000249a64	mov	w3, #0x0
0000000000249a68	bl	__ZN4Page22MakeCDChemicalPropertyERKNSt3__13setI23CDXChemicalPropertyTypeNS0_4lessIS2_EENS0_9allocatorIS2_EEEEP12StyledStringIcEi
0000000000249a6c	mov	x21, x0
0000000000249a70	ldr	x1, [sp, #0x30]
0000000000249a74	add	x0, sp, #0x28
0000000000249a78	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
0000000000249a7c	adrp	x1, 989 ; 0x626000
0000000000249a80	add	x1, x1, #0x2bf ; literal pool for: "StereoLabel"
0000000000249a84	add	x0, sp, #0x28
0000000000249a88	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000249a8c	add	x0, x21, #0xe8
0000000000249a90	add	x1, sp, #0x28
0000000000249a94	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000249a98	ldrsb	w8, [sp, #0x3f]
0000000000249a9c	tbz	w8, #0x1f, 0x249aa8
0000000000249aa0	ldr	x0, [sp, #0x28]
0000000000249aa4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000249aa8	add	x0, x21, #0x28
0000000000249aac	mov	w1, #0x2
0000000000249ab0	bl	__ZN20CDPositionableObject14SetPositioningE15PositioningType
0000000000249ab4	mov	x0, x21
0000000000249ab8	mov	w1, #0x1
0000000000249abc	bl	__ZN18CDChemicalProperty24SetChemicallySignificantEb
0000000000249ac0	ldr	x8, [x21]
0000000000249ac4	ldr	x8, [x8, #0x40]
0000000000249ac8	mov	x0, x21
0000000000249acc	mov	x1, x19
0000000000249ad0	blr	x8
0000000000249ad4	mov	x0, x19
0000000000249ad8	bl	__ZNK6CDAtom17GetStereoCategoryEv
0000000000249adc	cmp	w0, #0x2
0000000000249ae0	b.ne	0x249b58
0000000000249ae4	ldp	x22, x8, [x19, #0x148]
0000000000249ae8	cmp	x22, x8
0000000000249aec	b.eq	0x249b58
0000000000249af0	ldr	x9, [x22]
0000000000249af4	ldp	x10, x9, [x9, #0xf0]
0000000000249af8	cmp	x9, x19
0000000000249afc	csel	x11, x10, xzr, eq
0000000000249b00	cmp	x10, x19
0000000000249b04	csel	x1, x9, x11, eq
0000000000249b08	ldr	x9, [x1, #0x220]
0000000000249b0c	cmp	x9, x19
0000000000249b10	b.eq	0x249b34
0000000000249b14	add	x22, x22, #0x8
0000000000249b18	b	0x249ae8
0000000000249b1c	mov	x0, x19
0000000000249b20	ldp	x29, x30, [sp, #0x60]
0000000000249b24	ldp	x20, x19, [sp, #0x50]
0000000000249b28	ldp	x22, x21, [sp, #0x40]
0000000000249b2c	add	sp, sp, #0x70
0000000000249b30	b	__ZN6CDAtom21RemoveUserStereoLabelEv
0000000000249b34	ldr	x8, [x21]
0000000000249b38	ldr	x8, [x8, #0x40]
0000000000249b3c	mov	x0, x21
0000000000249b40	blr	x8
0000000000249b44	ldr	x1, [x22]
0000000000249b48	ldr	x8, [x21]
0000000000249b4c	ldr	x8, [x8, #0x40]
0000000000249b50	mov	x0, x21
0000000000249b54	blr	x8
0000000000249b58	ldr	x0, [x21, #0xe0]
0000000000249b5c	ldr	x8, [x0]
0000000000249b60	ldr	x8, [x8, #0x480]
0000000000249b64	mov	x1, x20
0000000000249b68	mov	w2, #0x0
0000000000249b6c	blr	x8
0000000000249b70	ldr	x0, [x21, #0xe0]
0000000000249b74	ldr	x8, [x0]
0000000000249b78	ldr	x8, [x8, #0x28]
0000000000249b7c	mov	w1, #0x0
0000000000249b80	blr	x8
0000000000249b84	ldr	x8, [x19]
0000000000249b88	ldr	x8, [x8, #0xb0]
0000000000249b8c	mov	x0, x19
0000000000249b90	blr	x8
0000000000249b94	ldp	x29, x30, [sp, #0x60]
0000000000249b98	ldp	x20, x19, [sp, #0x50]
0000000000249b9c	ldp	x22, x21, [sp, #0x40]
0000000000249ba0	add	sp, sp, #0x70
0000000000249ba4	ret
0000000000249ba8	mov	w0, #0x20
0000000000249bac	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000249bb0	mov	x19, x0
0000000000249bb4	adrp	x1, 989 ; 0x626000
0000000000249bb8	add	x1, x1, #0x2b6 ; literal pool for: "fragment"
0000000000249bbc	add	x0, sp, #0x28
0000000000249bc0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000249bc4	adrp	x1, 988 ; 0x625000
0000000000249bc8	add	x1, x1, #0xde3 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDAtom.cpp"
0000000000249bcc	add	x0, sp, #0x10
0000000000249bd0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000249bd4	mov	w21, #0x1
0000000000249bd8	add	x1, sp, #0x28
0000000000249bdc	add	x2, sp, #0x10
0000000000249be0	mov	x0, x19
0000000000249be4	mov	w3, #0x25a8
0000000000249be8	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000249bec	mov	w21, #0x0
0000000000249bf0	adrp	x1, 1073 ; 0x67a000
0000000000249bf4	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000249bf8	adrp	x2, 1072 ; 0x679000
0000000000249bfc	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000249c00	mov	x0, x19
0000000000249c04	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000249c08	brk	#0x1
0000000000249c0c	mov	x20, x0
0000000000249c10	ldrsb	w8, [sp, #0x27]
0000000000249c14	tbz	w8, #0x1f, 0x249c20
0000000000249c18	ldr	x0, [sp, #0x10]
0000000000249c1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000249c20	ldrsb	w8, [sp, #0x3f]
0000000000249c24	tbz	w8, #0x1f, 0x249c38
0000000000249c28	ldr	x0, [sp, #0x28]
0000000000249c2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000249c30	tbnz	w21, #0x0, 0x249c5c
0000000000249c34	b	0x249c90
0000000000249c38	cbnz	w21, 0x249c5c
0000000000249c3c	b	0x249c90
0000000000249c40	mov	x20, x0
0000000000249c44	ldrsb	w8, [sp, #0x3f]
0000000000249c48	tbz	w8, #0x1f, 0x249c5c
0000000000249c4c	ldr	x0, [sp, #0x28]
0000000000249c50	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000249c54	b	0x249c5c
0000000000249c58	mov	x20, x0
0000000000249c5c	mov	x0, x19
0000000000249c60	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000249c64	b	0x249c90
0000000000249c68	mov	x20, x0
0000000000249c6c	ldrsb	w8, [sp, #0x3f]
0000000000249c70	tbz	w8, #0x1f, 0x249c90
0000000000249c74	ldr	x0, [sp, #0x28]
0000000000249c78	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000249c7c	b	0x249c90
0000000000249c80	mov	x20, x0
0000000000249c84	ldr	x1, [sp, #0x30]
0000000000249c88	add	x0, sp, #0x28
0000000000249c8c	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
0000000000249c90	mov	x0, x20
0000000000249c94	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDAtom::CalcLonePairBestPosition(cs::PointTemplate3D<double> const&, double, signed char*, cs::PointTemplate3D<double>*, int, std::__1::vector<double, std::__1::allocator<double>>*) const`

- **符号原名**：`__ZNK6CDAtom24CalcLonePairBestPositionERKN2cs15PointTemplate3DIdEEdPaPS2_iPNSt3__16vectorIdNS7_9allocatorIdEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：177 行

```asm
0000000000107688	sub	sp, sp, #0xa0
000000000010768c	stp	d11, d10, [sp, #0x20]
0000000000107690	stp	d9, d8, [sp, #0x30]
0000000000107694	stp	x28, x27, [sp, #0x40]
0000000000107698	stp	x26, x25, [sp, #0x50]
000000000010769c	stp	x24, x23, [sp, #0x60]
00000000001076a0	stp	x22, x21, [sp, #0x70]
00000000001076a4	stp	x20, x19, [sp, #0x80]
00000000001076a8	stp	x29, x30, [sp, #0x90]
00000000001076ac	add	x29, sp, #0x90
00000000001076b0	mov	x19, x3
00000000001076b4	mov	x22, x2
00000000001076b8	fmov	d8, d0
00000000001076bc	mov	x20, x1
00000000001076c0	mov	x23, x0
00000000001076c4	cbz	x5, 0x10786c
00000000001076c8	str	w4, [sp, #0x4]
00000000001076cc	stp	xzr, xzr, [sp, #0x8]
00000000001076d0	str	xzr, [sp, #0x18]
00000000001076d4	ldp	x1, x2, [x5]
00000000001076d8	sub	x8, x2, x1
00000000001076dc	asr	x3, x8, #3
00000000001076e0	add	x21, sp, #0x8
00000000001076e4	add	x0, sp, #0x8
00000000001076e8	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE16__init_with_sizeB8ue170006IPdS5_EEvT_T0_m
00000000001076ec	mov	x0, x23
00000000001076f0	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000001076f4	ldr	x25, [x0]
00000000001076f8	add	x24, x21, #0x10
00000000001076fc	movi	d10, #0000000000000000
0000000000107700	mov	x26, #0x7ffffffffffffff8
0000000000107704	mov	x27, #0x1fffffffffffffff
0000000000107708	mov	x0, x23
000000000010770c	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000107710	ldr	x8, [x0, #0x8]
0000000000107714	cmp	x25, x8
0000000000107718	b.eq	0x107838
000000000010771c	ldr	x21, [x25]
0000000000107720	ldrb	w8, [x21, #0x268]
0000000000107724	mov	x28, x21
0000000000107728	cbnz	w8, 0x107738
000000000010772c	add	x0, x21, #0x250
0000000000107730	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
0000000000107734	ldr	x28, [x25]
0000000000107738	ldrb	w9, [x28, #0x208]
000000000010773c	mov	x8, x28
0000000000107740	cbnz	w9, 0x107750
0000000000107744	add	x0, x28, #0x1f0
0000000000107748	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
000000000010774c	ldr	x8, [x25]
0000000000107750	ldr	d0, [x21, #0x250]
0000000000107754	ldp	d1, d2, [x28, #0x1f0]
0000000000107758	fsub	d3, d0, d1
000000000010775c	ldr	d4, [x21, #0x258]
0000000000107760	fsub	d5, d4, d2
0000000000107764	ldr	x8, [x8, #0xf8]
0000000000107768	fneg	d6, d3
000000000010776c	fneg	d7, d5
0000000000107770	cmp	x8, x23
0000000000107774	fcsel	d3, d6, d3, eq
0000000000107778	fcsel	d5, d7, d5, eq
000000000010777c	fabd	d0, d0, d1
0000000000107780	fabd	d1, d4, d2
0000000000107784	fcmp	d0, d1
0000000000107788	fcsel	d1, d3, d10, gt
000000000010778c	fcsel	d0, d10, d5, gt
0000000000107790	bl	0x575b54 ; symbol stub for: _atan2
0000000000107794	fmov	d9, d0
0000000000107798	ldp	x9, x8, [sp, #0x10]
000000000010779c	cmp	x9, x8
00000000001077a0	b.hs	0x1077b0
00000000001077a4	str	d9, [x9], #0x8
00000000001077a8	str	x9, [sp, #0x10]
00000000001077ac	b	0x107830
00000000001077b0	ldr	x0, [sp, #0x8]
00000000001077b4	sub	x10, x9, x0
00000000001077b8	asr	x28, x10, #3
00000000001077bc	add	x10, x28, #0x1
00000000001077c0	lsr	x11, x10, #61
00000000001077c4	cbnz	x11, 0x107910
00000000001077c8	sub	x8, x8, x0
00000000001077cc	asr	x11, x8, #2
00000000001077d0	cmp	x11, x10
00000000001077d4	csel	x10, x11, x10, hi
00000000001077d8	cmp	x8, x26
00000000001077dc	csel	x1, x10, x27, lo
00000000001077e0	cbz	x1, 0x1077f8
00000000001077e4	mov	x0, x24
00000000001077e8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000001077ec	mov	x8, x0
00000000001077f0	ldp	x0, x9, [sp, #0x8]
00000000001077f4	b	0x1077fc
00000000001077f8	mov	x8, #0x0
00000000001077fc	add	x10, x8, x28, lsl #3
0000000000107800	mov	x11, x10
0000000000107804	str	d9, [x11], #0x8
0000000000107808	cmp	x9, x0
000000000010780c	b.eq	0x10781c
0000000000107810	ldr	d0, [x9, #-0x8]!
0000000000107814	str	d0, [x10, #-0x8]!
0000000000107818	b	0x107808
000000000010781c	add	x8, x8, x1, lsl #3
0000000000107820	stp	x10, x11, [sp, #0x8]
0000000000107824	str	x8, [sp, #0x18]
0000000000107828	cbz	x0, 0x107830
000000000010782c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000107830	add	x25, x25, #0x8
0000000000107834	b	0x107708
0000000000107838	add	x5, sp, #0x8
000000000010783c	mov	x0, x23
0000000000107840	mov	x1, x20
0000000000107844	fmov	d0, d8
0000000000107848	mov	x2, x22
000000000010784c	mov	x3, x19
0000000000107850	ldr	w4, [sp, #0x4]
0000000000107854	bl	__ZNK6CDAtom16CalcBestPositionERKN2cs15PointTemplate3DIdEEdPaPS2_iPNSt3__16vectorIdNS7_9allocatorIdEEEE
0000000000107858	ldr	x0, [sp, #0x8]
000000000010785c	cbz	x0, 0x107884
0000000000107860	str	x0, [sp, #0x10]
0000000000107864	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000107868	b	0x107884
000000000010786c	mov	x0, x23
0000000000107870	mov	x1, x20
0000000000107874	fmov	d0, d8
0000000000107878	mov	x2, x22
000000000010787c	mov	x3, x19
0000000000107880	bl	__ZNK6CDAtom16CalcBestPositionERKN2cs15PointTemplate3DIdEEdPaPS2_iPNSt3__16vectorIdNS7_9allocatorIdEEEE
0000000000107884	ldp	d3, d4, [x19]
0000000000107888	ldp	d0, d2, [x20]
000000000010788c	ldr	d1, [x20, #0x10]
0000000000107890	fabd	d5, d4, d2
0000000000107894	fabd	d6, d3, d0
0000000000107898	stp	d0, d2, [x19]
000000000010789c	str	d1, [x19, #0x10]
00000000001078a0	fabs	d1, d8
00000000001078a4	fcmp	d5, d6
00000000001078a8	b.le	0x1078c0
00000000001078ac	fsub	d0, d4, d2
00000000001078b0	fcmp	d0, #0.0
00000000001078b4	b.le	0x1078d4
00000000001078b8	fadd	d0, d1, d2
00000000001078bc	b	0x1078d8
00000000001078c0	fsub	d2, d3, d0
00000000001078c4	fcmp	d2, #0.0
00000000001078c8	b.le	0x1078e0
00000000001078cc	fadd	d0, d1, d0
00000000001078d0	b	0x1078e4
00000000001078d4	fsub	d0, d2, d1
00000000001078d8	str	d0, [x19, #0x8]
00000000001078dc	b	0x1078e8
00000000001078e0	fsub	d0, d0, d1
00000000001078e4	str	d0, [x19]
00000000001078e8	ldp	x29, x30, [sp, #0x90]
00000000001078ec	ldp	x20, x19, [sp, #0x80]
00000000001078f0	ldp	x22, x21, [sp, #0x70]
00000000001078f4	ldp	x24, x23, [sp, #0x60]
00000000001078f8	ldp	x26, x25, [sp, #0x50]
00000000001078fc	ldp	x28, x27, [sp, #0x40]
0000000000107900	ldp	d9, d8, [sp, #0x30]
0000000000107904	ldp	d11, d10, [sp, #0x20]
0000000000107908	add	sp, sp, #0xa0
000000000010790c	ret
0000000000107910	add	x0, sp, #0x8
0000000000107914	bl	__ZNKSt3__16vectorIdNS_9allocatorIdEEE20__throw_length_errorB8ue170006Ev
0000000000107918	brk	#0x1
000000000010791c	b	0x107930
0000000000107920	b	0x107930
0000000000107924	b	0x107930
0000000000107928	b	0x107930
000000000010792c	b	0x107930
0000000000107930	mov	x19, x0
0000000000107934	ldr	x0, [sp, #0x8]
0000000000107938	cbz	x0, 0x107944
000000000010793c	str	x0, [sp, #0x10]
0000000000107940	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000107944	mov	x0, x19
0000000000107948	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDAtom::ConstructEcMap(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>>&) const`

- **符号原名**：`__ZNK6CDAtom14ConstructEcMapERNSt3__16vectorIPS_NS0_9allocatorIS2_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：175 行

```asm
00000000002374f4	sub	sp, sp, #0x90
00000000002374f8	stp	x26, x25, [sp, #0x40]
00000000002374fc	stp	x24, x23, [sp, #0x50]
0000000000237500	stp	x22, x21, [sp, #0x60]
0000000000237504	stp	x20, x19, [sp, #0x70]
0000000000237508	stp	x29, x30, [sp, #0x80]
000000000023750c	add	x29, sp, #0x80
0000000000237510	mov	x20, x1
0000000000237514	mov	x21, x0
0000000000237518	mov	x19, x8
000000000023751c	mov	x25, x8
0000000000237520	str	xzr, [x25, #0x8]!
0000000000237524	str	xzr, [x8, #0x10]
0000000000237528	str	x25, [x8]
000000000023752c	stp	xzr, xzr, [sp, #0x28]
0000000000237530	str	xzr, [sp, #0x38]
0000000000237534	ldp	x2, x3, [x0, #0x148]
0000000000237538	sub	x8, x3, x2
000000000023753c	asr	x4, x8, #3
0000000000237540	add	x0, sp, #0x28
0000000000237544	mov	x1, #0x0
0000000000237548	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPKS2_EESA_EENS7_IPS2_EESA_T_T0_l
000000000023754c	mov	x0, x21
0000000000237550	bl	__ZNK6CDAtom13IsHELMMonomerEv
0000000000237554	cbz	w0, 0x237610
0000000000237558	ldr	x23, [x20, #0x8]
000000000023755c	ldr	x21, [x20]
0000000000237560	cmp	x21, x23
0000000000237564	b.eq	0x2375e4
0000000000237568	adrp	x22, 1091 ; 0x67a000
000000000023756c	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000237570	mov	x0, x19
0000000000237574	mov	x1, x21
0000000000237578	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE4findIS3_EENS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEERKT_
000000000023757c	cmp	x25, x0
0000000000237580	b.ne	0x2375d4
0000000000237584	ldp	x23, x8, [sp, #0x28]
0000000000237588	cmp	x23, x8
000000000023758c	b.eq	0x2375d4
0000000000237590	mov	x1, x23
0000000000237594	ldr	x26, [x1], #0x8
0000000000237598	subs	x24, x8, x1
000000000023759c	b.eq	0x2375ac
00000000002375a0	mov	x0, x23
00000000002375a4	mov	x2, x24
00000000002375a8	bl	0x575e9c ; symbol stub for: _memmove
00000000002375ac	add	x8, x23, x24
00000000002375b0	str	x8, [sp, #0x30]
00000000002375b4	str	x21, [sp]
00000000002375b8	mov	x3, sp
00000000002375bc	add	x4, sp, #0x20
00000000002375c0	mov	x0, x19
00000000002375c4	mov	x1, x21
00000000002375c8	mov	x2, x22
00000000002375cc	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000002375d0	str	x26, [x0, #0x28]
00000000002375d4	add	x21, x21, #0x8
00000000002375d8	ldr	x8, [x20, #0x8]
00000000002375dc	cmp	x21, x8
00000000002375e0	b.ne	0x237570
00000000002375e4	ldr	x0, [sp, #0x28]
00000000002375e8	cbz	x0, 0x2375f4
00000000002375ec	str	x0, [sp, #0x30]
00000000002375f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002375f4	ldp	x29, x30, [sp, #0x80]
00000000002375f8	ldp	x20, x19, [sp, #0x70]
00000000002375fc	ldp	x22, x21, [sp, #0x60]
0000000000237600	ldp	x24, x23, [sp, #0x50]
0000000000237604	ldp	x26, x25, [sp, #0x40]
0000000000237608	add	sp, sp, #0x90
000000000023760c	ret
0000000000237610	mov	x0, x21
0000000000237614	bl	__ZNK6CDAtom21GetBondToAdjacentHeadEv
0000000000237618	str	x0, [sp, #0x20]
000000000023761c	mov	x0, x21
0000000000237620	bl	__ZNK6CDAtom21GetBondToAdjacentTailEv
0000000000237624	str	x0, [sp, #0x18]
0000000000237628	ldr	x23, [x20]
000000000023762c	ldr	x8, [x20, #0x8]
0000000000237630	cmp	x23, x8
0000000000237634	b.eq	0x23755c
0000000000237638	ldr	x8, [x23]
000000000023763c	stp	xzr, xzr, [sp]
0000000000237640	str	xzr, [sp, #0x10]
0000000000237644	ldp	x1, x2, [x8, #0x148]
0000000000237648	sub	x8, x2, x1
000000000023764c	asr	x3, x8, #3
0000000000237650	mov	x0, sp
0000000000237654	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000237658	ldp	x0, x8, [sp]
000000000023765c	cmp	x0, x8
0000000000237660	b.eq	0x237744
0000000000237664	ldr	x8, [x0]
0000000000237668	ldr	x9, [x23]
000000000023766c	ldp	x10, x8, [x8, #0xf0]
0000000000237670	cmp	x8, x9
0000000000237674	csel	x11, x10, xzr, eq
0000000000237678	cmp	x10, x9
000000000023767c	csel	x22, x8, x11, eq
0000000000237680	cbz	x22, 0x237740
0000000000237684	mov	x0, x21
0000000000237688	bl	__ZNK6CDAtom9IsPeptideEv
000000000023768c	cbz	w0, 0x2376d4
0000000000237690	mov	x0, x22
0000000000237694	mov	w1, #0x7
0000000000237698	mov	w2, #0x1
000000000023769c	bl	__ZNK6CDAtom9IsElementEib
00000000002376a0	ldr	x8, [sp, #0x18]
00000000002376a4	cmp	x8, #0x0
00000000002376a8	cset	w8, ne
00000000002376ac	and	w8, w0, w8
00000000002376b0	tbnz	w8, #0x0, 0x2376fc
00000000002376b4	mov	x0, x22
00000000002376b8	bl	__ZNK6CDAtom10IsCarbonylEv
00000000002376bc	ldr	x8, [sp, #0x20]
00000000002376c0	cmp	x8, #0x0
00000000002376c4	cset	w8, ne
00000000002376c8	and	w8, w0, w8
00000000002376cc	tbnz	w8, #0x0, 0x23772c
00000000002376d0	b	0x237740
00000000002376d4	mov	x0, x21
00000000002376d8	bl	__ZNK6CDAtom12IsNucleotideEv
00000000002376dc	cbz	w0, 0x237740
00000000002376e0	mov	x0, x22
00000000002376e4	bl	__ZNK6CDAtom11IsPhosphateEv
00000000002376e8	ldr	x8, [sp, #0x18]
00000000002376ec	cmp	x8, #0x0
00000000002376f0	cset	w8, ne
00000000002376f4	and	w8, w0, w8
00000000002376f8	tbz	w8, #0x0, 0x237704
00000000002376fc	add	x2, sp, #0x18
0000000000237700	b	0x237730
0000000000237704	mov	x0, x22
0000000000237708	mov	w1, #0x8
000000000023770c	mov	w2, #0x1
0000000000237710	bl	__ZNK6CDAtom9IsElementEib
0000000000237714	ldr	x8, [sp, #0x20]
0000000000237718	cmp	x8, #0x0
000000000023771c	cset	w8, ne
0000000000237720	and	w8, w0, w8
0000000000237724	cmp	w8, #0x1
0000000000237728	b.ne	0x237740
000000000023772c	add	x2, sp, #0x20
0000000000237730	ldr	x1, [x23]
0000000000237734	add	x3, sp, #0x28
0000000000237738	mov	x0, x19
000000000023773c	bl	__Z21AddExternalConnectionRNSt3__13mapIP6CDAtomP6CDBond6CDlessNS_9allocatorINS_4pairIKS2_S4_EEEEEES2_RS4_RNS_6vectorIS4_NS6_IS4_EEEE
0000000000237740	ldr	x0, [sp]
0000000000237744	cbz	x0, 0x237750
0000000000237748	str	x0, [sp, #0x8]
000000000023774c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000237750	add	x23, x23, #0x8
0000000000237754	b	0x23762c
0000000000237758	b	0x237788
000000000023775c	b	0x237788
0000000000237760	b	0x237788
0000000000237764	b	0x237788
0000000000237768	b	0x237788
000000000023776c	b	0x237788
0000000000237770	mov	x20, x0
0000000000237774	ldr	x0, [sp]
0000000000237778	cbz	x0, 0x23778c
000000000023777c	str	x0, [sp, #0x8]
0000000000237780	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000237784	b	0x23778c
0000000000237788	mov	x20, x0
000000000023778c	ldr	x0, [sp, #0x28]
0000000000237790	cbz	x0, 0x23779c
0000000000237794	str	x0, [sp, #0x30]
0000000000237798	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000023779c	ldr	x1, [x19, #0x8]
00000000002377a0	mov	x0, x19
00000000002377a4	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002377a8	mov	x0, x20
00000000002377ac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDAtom::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const`

- **符号原名**：`__ZNK6CDAtom11IsHitByToolE6ToolIDsRKN2cs15PointTemplate3DIdEEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：170 行

```asm
00000000002360ac	stp	x22, x21, [sp, #-0x30]!
00000000002360b0	stp	x20, x19, [sp, #0x10]
00000000002360b4	stp	x29, x30, [sp, #0x20]
00000000002360b8	add	x29, sp, #0x20
00000000002360bc	mov	x22, x4
00000000002360c0	mov	x20, x2
00000000002360c4	mov	x21, x1
00000000002360c8	mov	x19, x0
00000000002360cc	ldr	x8, [x0]
00000000002360d0	ldr	x8, [x8, #0xc0]
00000000002360d4	blr	x8
00000000002360d8	cbz	w0, 0x23631c
00000000002360dc	ldr	x0, [x19, #0x70]
00000000002360e0	bl	__ZNK4Page14IsEditingTitleEv
00000000002360e4	cbz	w0, 0x23610c
00000000002360e8	ldr	x0, [x19, #0x70]
00000000002360ec	bl	__ZNK4Page20GetEditingTextObjectEv
00000000002360f0	ldr	x8, [x0, #0x190]
00000000002360f4	cbz	x8, 0x23610c
00000000002360f8	ldr	x0, [x19, #0x70]
00000000002360fc	bl	__ZNK4Page20GetEditingTextObjectEv
0000000000236100	ldr	x8, [x0, #0x190]
0000000000236104	cmp	x8, x19
0000000000236108	b.eq	0x236318
000000000023610c	cmp	w21, #0x2
0000000000236110	b.ne	0x23613c
0000000000236114	ldr	w8, [x19, #0xf0]
0000000000236118	cmp	w8, #0x10
000000000023611c	b.ne	0x23613c
0000000000236120	sub	w8, w20, #0x74
0000000000236124	mov	w9, #0xbff
0000000000236128	lsr	w9, w9, w8
000000000023612c	and	w9, w9, #0x1
0000000000236130	cmp	w8, #0xc
0000000000236134	csel	w0, w9, wzr, lo
0000000000236138	b	0x23631c
000000000023613c	ldr	w8, [x19, #0x138]
0000000000236140	cmp	w8, #0x3
0000000000236144	b.ne	0x23617c
0000000000236148	and	w8, w21, #0xfffffffb
000000000023614c	cmp	w8, #0x3
0000000000236150	b.eq	0x2361b0
0000000000236154	mov	w0, #0x3d
0000000000236158	bl	__Z18IsFeatureAvailable7Feature
000000000023615c	cmp	w21, #0x9
0000000000236160	cset	w8, eq
0000000000236164	and	w8, w8, w0
0000000000236168	sub	w9, w21, #0x5
000000000023616c	cmp	w9, #0x2
0000000000236170	cset	w9, lo
0000000000236174	orr	w0, w9, w8
0000000000236178	b	0x23631c
000000000023617c	mov	x0, x19
0000000000236180	bl	__ZNK6CDAtom9IsResidueEv
0000000000236184	cbz	w0, 0x2361b8
0000000000236188	cmp	w21, #0x28
000000000023618c	b.hi	0x236318
0000000000236190	mov	w8, w21
0000000000236194	mov	w9, #0x1
0000000000236198	lsl	x9, x9, x8
000000000023619c	mov	x10, #0x860
00000000002361a0	movk	x10, #0x1c0, lsl #16
00000000002361a4	movk	x10, #0x100, lsl #32
00000000002361a8	tst	x9, x10
00000000002361ac	b.eq	0x236298
00000000002361b0	mov	w0, #0x1
00000000002361b4	b	0x23631c
00000000002361b8	ldr	w8, [x19, #0xf0]
00000000002361bc	cmp	w8, #0x10
00000000002361c0	b.ne	0x2361d4
00000000002361c4	sub	w8, w21, #0x5
00000000002361c8	cmp	w8, #0x2
00000000002361cc	cset	w0, lo
00000000002361d0	b	0x23631c
00000000002361d4	cmp	w21, #0xb
00000000002361d8	b.hi	0x2361f0
00000000002361dc	mov	w0, #0x1
00000000002361e0	lsl	w8, w0, w21
00000000002361e4	mov	w9, #0x888
00000000002361e8	tst	w8, w9
00000000002361ec	b.ne	0x23631c
00000000002361f0	mov	w0, #0x3d
00000000002361f4	bl	__Z18IsFeatureAvailable7Feature
00000000002361f8	cmp	w21, #0x9
00000000002361fc	b.ne	0x236204
0000000000236200	tbnz	w0, #0x0, 0x2361b0
0000000000236204	mov	w0, #0x20
0000000000236208	bl	__Z18IsFeatureAvailable7Feature
000000000023620c	mov	x8, x0
0000000000236210	cmp	w21, #0xe
0000000000236214	cset	w9, eq
0000000000236218	mov	w0, #0x1
000000000023621c	cmp	w21, #0x28
0000000000236220	b.eq	0x23631c
0000000000236224	and	w8, w9, w8
0000000000236228	tbnz	w8, #0x0, 0x23631c
000000000023622c	mov	w0, #0x1
0000000000236230	cmp	w21, #0x27
0000000000236234	b.eq	0x23631c
0000000000236238	cmp	w21, #0x2c
000000000023623c	b.eq	0x23631c
0000000000236240	mov	w0, #0x38
0000000000236244	bl	__Z18IsFeatureAvailable7Feature
0000000000236248	cmp	w21, #0x4
000000000023624c	b.ne	0x236254
0000000000236250	tbnz	w0, #0x0, 0x2361b0
0000000000236254	mov	w0, #0x24
0000000000236258	bl	__Z18IsFeatureAvailable7Feature
000000000023625c	cmp	w21, #0xd
0000000000236260	b.ne	0x236268
0000000000236264	tbnz	w0, #0x0, 0x2361b0
0000000000236268	tbnz	w22, #0x0, 0x2362b0
000000000023626c	sub	w8, w21, #0x19
0000000000236270	cmp	w8, #0x5
0000000000236274	b.hs	0x2362b0
0000000000236278	mov	w9, #0x17
000000000023627c	lsr	w8, w9, w8
0000000000236280	mov	w0, #0x1
0000000000236284	tbnz	w8, #0x0, 0x23631c
0000000000236288	sub	w8, w21, #0x16
000000000023628c	cmp	w8, #0x2
0000000000236290	b.hi	0x2362bc
0000000000236294	b	0x23631c
0000000000236298	cmp	x8, #0x3
000000000023629c	b.ne	0x236318
00000000002362a0	cmp	w20, #0x13
00000000002362a4	ccmp	w20, #0x1, #0x4, ne
00000000002362a8	cset	w0, eq
00000000002362ac	b	0x23631c
00000000002362b0	sub	w8, w21, #0x16
00000000002362b4	cmp	w8, #0x3
00000000002362b8	b.lo	0x2361b0
00000000002362bc	cmp	w21, #0x2
00000000002362c0	b.ne	0x2361c4
00000000002362c4	sub	w8, w20, #0x74
00000000002362c8	cmp	w8, #0xb
00000000002362cc	b.hi	0x236344
00000000002362d0	mov	w9, #0x1
00000000002362d4	lsl	w9, w9, w8
00000000002362d8	mov	w10, #0xb0b
00000000002362dc	tst	w9, w10
00000000002362e0	b.eq	0x2362f8
00000000002362e4	ldp	x9, x8, [x19, #0x148]
00000000002362e8	sub	x8, x8, x9
00000000002362ec	cmp	x8, #0x8
00000000002362f0	b.ne	0x236318
00000000002362f4	b	0x236334
00000000002362f8	tst	w9, #0xf0
00000000002362fc	b.eq	0x23632c
0000000000236300	ldp	x9, x8, [x19, #0x148]
0000000000236304	sub	x8, x8, x9
0000000000236308	asr	x8, x8, #3
000000000023630c	sub	x8, x8, #0x1
0000000000236310	cmp	x8, #0x1
0000000000236314	b.ls	0x236334
0000000000236318	mov	w0, #0x0
000000000023631c	ldp	x29, x30, [sp, #0x20]
0000000000236320	ldp	x20, x19, [sp, #0x10]
0000000000236324	ldp	x22, x21, [sp], #0x30
0000000000236328	ret
000000000023632c	cmp	w8, #0x2
0000000000236330	b.ne	0x236344
0000000000236334	ldr	w8, [x19, #0xf0]
0000000000236338	cmp	w8, #0x11
000000000023633c	cset	w0, ne
0000000000236340	b	0x23631c
0000000000236344	ldr	w8, [x19, #0xf0]
0000000000236348	sub	w8, w8, #0x12
000000000023634c	cmn	w8, #0x2
0000000000236350	b	0x2361cc
```

