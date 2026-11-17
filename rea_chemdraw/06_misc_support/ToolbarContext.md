# 类反汇编规范：`ToolbarContext`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：489

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ToolbarContext::StContextGuard::StContextGuard(boost::shared_ptr<ToolbarContext::Context>&)` | 8 | Medium |
| `ToolbarContext::StContextGuard::StContextGuard(boost::shared_ptr<ToolbarContext::Context>&)` | 8 | Medium |
| `ToolbarContext::StContextGuard::~StContextGuard()` | 12 | Medium |
| `ToolbarContext::StContextGuard::~StContextGuard()` | 12 | Medium |
| `ToolbarContext::DataSourceInstaller::~DataSourceInstaller()` | 12 | Medium |
| `ToolbarContext::GlobalSource::GlobalSource(ToolbarContext::DataSourceDefinition const&)` | 17 | Medium |
| `ToolbarContext::StatusBroadcaster::StatusBroadcaster(ToolbarContext::DataSourceDefinition const&)` | 11 | Medium |
| `ToolbarContext::GlobalSource::GlobalSource(ToolbarContext::DataSourceDefinition const&)` | 17 | Medium |
| `ToolbarContext::GlobalSource::~GlobalSource()` | 27 | Medium |
| `ToolbarContext::GlobalSource::ClearStringArray()` | 2 | Trivial/Inline |
| `ToolbarContext::StatusBroadcaster::~StatusBroadcaster()` | 25 | Medium |
| `ToolbarContext::GlobalSource::~GlobalSource()` | 1 | Trivial/Inline |
| `ToolbarContext::GlobalSource::~GlobalSource()` | 5 | Medium |
| `ToolbarContext::GlobalSource::SetStringValue(__CFString const* const&)` | 45 | Complex |
| `ToolbarContext::StatusBroadcaster::NotifyDataSourceListeners()` | 21 | Medium |
| `ToolbarContext::GlobalSource::SetStringArray(std::__1::vector<ToolbarContext::DynamicCommandDefinition, std::__1::allocator<ToolbarContext::DynamicCommandDefinition>> const&, bool)` | 136 | Complex |
| `ToolbarContext::StatusBroadcaster::SGetSourceDefinition(unsigned int)` | 96 | Complex |
| `ToolbarContext::DynamicCommandDefinition::~DynamicCommandDefinition()` | 16 | Medium |
| `ToolbarContext::DataSourceDefinition::~DataSourceDefinition()` | 16 | Medium |
| `ToolbarContext::GlobalSource::SetImage(boost::shared_ptr<ToolbarContext::Graphic> const&)` | 67 | Complex |
| `ToolbarContext::StatusBroadcaster::StatusBroadcaster()` | 8 | Medium |
| `ToolbarContext::StatusBroadcaster::StatusBroadcaster()` | 8 | Medium |
| `ToolbarContext::StatusBroadcaster::StatusBroadcaster(ToolbarContext::DataSourceDefinition const&)` | 11 | Medium |
| `ToolbarContext::StatusBroadcaster::~StatusBroadcaster()` | 1 | Trivial/Inline |
| `ToolbarContext::StatusBroadcaster::~StatusBroadcaster()` | 5 | Medium |
| `ToolbarContext::StatusBroadcaster::SGetDataSourceFromTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 37 | Complex |
| `ToolbarContext::StatusBroadcaster::SAddSources(std::__1::vector<ToolbarContext::DataSourceDefinition, std::__1::allocator<ToolbarContext::DataSourceDefinition>> const&)` | 17 | Medium |
| `ToolbarContext::StatusBroadcaster::SAddSource(ToolbarContext::DataSourceDefinition const&, bool)` | 101 | Complex |
| `ToolbarContext::StatusBroadcaster::SRegisterAllSources(boost::shared_ptr<ToolbarContext::Context>&)` | 34 | Complex |
| `ToolbarContext::DataSourceInstaller::DataSourceInstaller(unsigned int, ToolbarContext::DataSourceType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)` | 86 | Complex |
| `ToolbarContext::DataSourceInstaller::DataSourceInstaller(unsigned int, ToolbarContext::DataSourceType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)` | 1 | Trivial/Inline |
| `ToolbarContext::DataSourceInstaller::GetDataSource() const` | 6 | Medium |
| `ToolbarContext::StatusBroadcaster::SGetSourceType(unsigned int)` | 48 | Complex |
| `ToolbarContext::StatusBroadcaster::SSetXMLEnumerationForEmptySubMenu(unsigned int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)` | 50 | Complex |
| `ToolbarContext::Context::SetXMLEnumerationForEmptySubMenu(unsigned int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)` | 25 | Medium |
| `ToolbarContext::StatusBroadcaster::SRegisterListener(unsigned int, ToolbarContext::StatusListener*)` | 51 | Complex |
| `ToolbarContext::StatusBroadcaster::SSetSourcedString(unsigned int, __CFString const* const&)` | 44 | Complex |
| `ToolbarContext::StatusBroadcaster::SGetSourcedString(unsigned int)` | 38 | Complex |
| `ToolbarContext::StatusBroadcaster::SSetSourcedStringArray(unsigned int, std::__1::vector<ToolbarContext::DynamicCommandDefinition, std::__1::allocator<ToolbarContext::DynamicCommandDefinition>> const&, bool)` | 46 | Complex |
| `ToolbarContext::StatusBroadcaster::SSetSourcedImage(unsigned int, boost::shared_ptr<ToolbarContext::Graphic>)` | 44 | Complex |
| `ToolbarContext::StatusBroadcaster::SGetSourcedImage(unsigned int)` | 61 | Complex |
| `ToolbarContext::StatusBroadcaster::SGetSourcedStringArray(unsigned int)` | 60 | Complex |
| `ToolbarContext::StatusBroadcaster::SGetSourcedStringArrayNonConst(unsigned int)` | 60 | Complex |
| `ToolbarContext::StatusBroadcaster::AddListener(ToolbarContext::StatusListener*)` | 29 | Medium |
| `ToolbarContext::StatusBroadcaster::RemoveListener(ToolbarContext::StatusListener*)` | 20 | Medium |
| `ToolbarContext::StatusBroadcaster::SetListenersToggleState(bool) const` | 21 | Medium |
| `ToolbarContext::StatusBroadcaster::SetListenersEnableStatus(EnableStatus) const` | 21 | Medium |
| `ToolbarContext::StatusBroadcaster::SSetEnableStatusInVisible(unsigned int)` | 52 | Complex |
| `ToolbarContext::StatusListener::StatusListener()` | 17 | Medium |
| `ToolbarContext::StatusListener::StatusListener()` | 17 | Medium |
| `ToolbarContext::StatusListener::~StatusListener()` | 32 | Medium |
| `ToolbarContext::StatusListener::~StatusListener()` | 1 | Trivial/Inline |
| `ToolbarContext::StatusListener::~StatusListener()` | 5 | Medium |
| `ToolbarContext::StatusListener::GetDataSourceID(ToolbarContext::DataSourceType) const` | 20 | Medium |
| `ToolbarContext::StatusListener::GetSource(ToolbarContext::DataSourceType) const` | 19 | Medium |
| `ToolbarContext::StatusListener::SetSource(ToolbarContext::StatusBroadcaster*, ToolbarContext::DataSourceType)` | 78 | Complex |
| `ToolbarContext::StatusListener::SetToggleState(bool)` | 23 | Medium |
| `ToolbarContext::StatusListener::GetUserViewableString() const` | 3 | Trivial/Inline |
| `ToolbarContext::StatusListener::SetEnabled(bool)` | 20 | Medium |
| `ToolbarContext::StatusListener::Enable(EnableStatus)` | 20 | Medium |
| `ToolbarContext::StatusListener::SetVisibility(bool)` | 20 | Medium |
| `ToolbarContext::StatusListener::Select(SelectionStatus)` | 4 | Trivial/Inline |
| `ToolbarContext::StatusListener::GetCommandID() const` | 2 | Trivial/Inline |
| `ToolbarContext::StatusListener::IsEnabled() const` | 2 | Trivial/Inline |
| `ToolbarContext::StatusListener::IsVisible() const` | 2 | Trivial/Inline |
| `ToolbarContext::StatusListener::IsToggledOn() const` | 9 | Medium |
| `ToolbarContext::StatusListener::GetSelectionState() const` | 2 | Trivial/Inline |
| `ToolbarContext::StatusListener::HandleDataSourceChange(unsigned int, ToolbarContext::DataSourceType)` | 1 | Trivial/Inline |
| `ToolbarContext::StatusListener::GetDisplayColor(CDColor&) const` | 2 | Trivial/Inline |
| `ToolbarContext::StatusListener::HandleEnableChange()` | 1 | Trivial/Inline |
| `ToolbarContext::StatusListener::HandleToggleChange()` | 1 | Trivial/Inline |
| `ToolbarContext::StatusListener::HandleVisibilityChange()` | 1 | Trivial/Inline |
| `ToolbarContext::DynamicCommandDefinition* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, ToolbarContext::DynamicCommandDefinition*, std::__1::__less<void, void>&>(ToolbarContext::DynamicCommandDefinition*, ToolbarContext::DynamicCommandDefinition*, std::__1::__less<void, void>&)` | 98 | Complex |
| `ToolbarContext::DynamicCommandDefinition* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ToolbarContext::DynamicCommandDefinition*, ToolbarContext::DynamicCommandDefinition*>(ToolbarContext::DynamicCommandDefinition*, ToolbarContext::DynamicCommandDefinition*, ToolbarContext::DynamicCommandDefinition*, std::__1::__less<void, void>&)` | 85 | Complex |
| `ToolbarContext::DynamicCommandDefinition* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ToolbarContext::DynamicCommandDefinition*>(ToolbarContext::DynamicCommandDefinition*, std::__1::__less<void, void>&, std::__1::iterator_traits<ToolbarContext::DynamicCommandDefinition*>::difference_type)` | 44 | Complex |
| `ToolbarContext::Tooltip::SCreate(boost::shared_ptr<LiteXMLNode> const&)` | 31 | Medium |
| `ToolbarContext::Command::SCreate(boost::shared_ptr<LiteXMLNode> const&)` | 22 | Medium |
| `ToolbarContext::NativeWindowModel::Hide(bool)` | 1 | Trivial/Inline |
| `ToolbarContext::NativeWindowModel::GetScreenRect() const` | 2 | Trivial/Inline |
| `ToolbarContext::NativeWindowModel::IsCloseable() const` | 2 | Trivial/Inline |
| `ToolbarContext::NativeWindowModel::ShouldHideOnApplicationDeactivation() const` | 2 | Trivial/Inline |
| `ToolbarContext::NativeWindowModel::SetShouldHideOnApplicationDeactivation(bool)` | 2 | Trivial/Inline |
| `ToolbarContext::NativeWindowModel::SavePreferences(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)` | 1 | Trivial/Inline |
| `ToolbarContext::NativeWindowModel::GetPreferenceSection() const` | 4 | Trivial/Inline |
| `ToolbarContext::NativeWindowModel::SetDockingDelegate(ToolbarLayout::DockingDelegate*)` | 2 | Trivial/Inline |
| `ToolbarContext::NativeWindowModel::GetDraggingLayout(bool, ToolbarLayout::LayoutPoint const&)` | 2 | Trivial/Inline |
| `ToolbarContext::CommandAccelerator::STranslatePlatformKey(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `ToolbarContext::CommandAccelerator::STranslatePlatformName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 3 | Trivial/Inline |
| `ToolbarContext::CommandSet::SCreate()` | 18 | Medium |
| `ToolbarContext::MenuBar::SCreate(boost::shared_ptr<LiteXMLNode> const&)` | 31 | Medium |
| `ToolbarContext::Title::SCreate(boost::shared_ptr<LiteXMLNode> const&)` | 37 | Complex |
| `ToolbarContext::TextMenuItem::SCreate(boost::shared_ptr<LiteXMLNode> const&)` | 31 | Medium |
| `ToolbarContext::TextMenuItem::SCreate(__CFString const* const&, unsigned int)` | 24 | Medium |
| `ToolbarContext::TextMenuItem::GetUserViewableString() const` | 1 | Trivial/Inline |
| `ToolbarContext::MenuSet::SCreate(boost::shared_ptr<LiteXMLNode> const&)` | 33 | Complex |
| `ToolbarContext::XMLMenu::SCreate(boost::shared_ptr<LiteXMLNode> const&)` | 31 | Medium |
| `ToolbarContext::TextMenuItem::~TextMenuItem()` | 1 | Trivial/Inline |
| `ToolbarContext::TextMenuItem::~TextMenuItem()` | 5 | Medium |
| `ToolbarContext::TextMenuItem::Validate()` | 1 | Trivial/Inline |
| `ToolbarContext::Title::~Title()` | 1 | Trivial/Inline |
| `ToolbarContext::Title::~Title()` | 5 | Medium |
| `ToolbarContext::UserViewableText::~UserViewableText()` | 25 | Medium |
| `ToolbarContext::TextMenuItem::~TextMenuItem()` | 43 | Complex |
| `ToolbarContext::Command::Command()` | 28 | Medium |
| `ToolbarContext::Command::Command()` | 1 | Trivial/Inline |
| `ToolbarContext::Command::Command(ToolbarContext::CommandDefinition const&)` | 56 | Complex |
| `ToolbarContext::Command::Command(ToolbarContext::CommandDefinition const&)` | 1 | Trivial/Inline |
| `ToolbarContext::Command::~Command()` | 40 | Complex |
| `ToolbarContext::Command::~Command()` | 1 | Trivial/Inline |
| `ToolbarContext::Command::~Command()` | 5 | Medium |
| `ToolbarContext::Command::SGetCommandForTool(int, short)` | 33 | Complex |
| `ToolbarContext::Command::SGetKeyForCommand(unsigned int)` | 29 | Medium |
| `ToolbarContext::Command::SGetUserViewableString(unsigned int)` | 47 | Complex |
| `ToolbarContext::Command::SGetAuxDataForCommand(unsigned int)` | 1 | Trivial/Inline |
| `ToolbarContext::Command::SSetCurrentTool(unsigned int)` | 38 | Complex |
| `ToolbarContext::Command::SSetCommandToggle(unsigned int, bool)` | 53 | Complex |
| `ToolbarContext::Command::SGetCurrentToolIdentifier()` | 36 | Complex |
| `ToolbarContext::Command::SGetCommandForID(unsigned int)` | 52 | Complex |
| `ToolbarContext::Command::SSetAuxDataForCommand(unsigned int, boost::shared_ptr<AuxData> const&)` | 1 | Trivial/Inline |
| `ToolbarContext::Command::SGetCurrentToolForSource(unsigned int const&)` | 51 | Complex |
| `ToolbarContext::Command::SSetCurrentToolForSource(unsigned int)` | 25 | Medium |
| `ToolbarContext::Command::GetAssociatedGraphic() const` | 36 | Complex |
| `ToolbarContext::Command::SSetInitialToolForSource(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, unsigned int)` | 44 | Complex |
| `ToolbarContext::Command::SGetCommandIDForSource(unsigned int)` | 52 | Complex |
| `ToolbarContext::Command::SGetCommandForSource(unsigned int)` | 58 | Complex |
| `ToolbarContext::Command::SFire(unsigned int, __CFString const*, int, ToolbarContext::StatusListener const*)` | 71 | Complex |
| `ToolbarContext::Command::SSendCommand(unsigned int, __CFString const*)` | 185 | Complex |
| `ToolbarContext::Command::SGetImageSourceEnum(unsigned int)` | 53 | Complex |
| `ToolbarContext::Command::SAssociateWithGraphic(unsigned int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 53 | Complex |
| `ToolbarContext::Command::AssociateWithGraphic(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `ToolbarContext::Command::SGetCommand(boost::shared_ptr<LiteXMLNode> const&)` | 122 | Complex |
| `ToolbarContext::Command::SAddCommands(std::__1::vector<ToolbarContext::CommandDefinition, std::__1::allocator<ToolbarContext::CommandDefinition>> const&)` | 16 | Medium |
| `ToolbarContext::Command::SAddCommand(ToolbarContext::CommandDefinition const&)` | 157 | Complex |
| `ToolbarContext::Command::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 81 | Complex |
| `ToolbarContext::Command::Fire(__CFString const*, int)` | 3 | Trivial/Inline |
| `ToolbarContext::CommandAccelerator::SCreate(boost::shared_ptr<LiteXMLNode> const&, unsigned int)` | 42 | Complex |
| `ToolbarContext::CommandAccelerator::CommandAccelerator(unsigned int)` | 18 | Medium |
| `ToolbarContext::CommandAccelerator::SCreate(unsigned int, unsigned short, __CFString const* const&, bool, bool, bool)` | 36 | Complex |
| `ToolbarContext::CommandAccelerator::CommandAccelerator(unsigned int, unsigned short, __CFString const* const&, bool, bool, bool)` | 1 | Trivial/Inline |
| `ToolbarContext::CommandAccelerator::CommandAccelerator(unsigned int)` | 18 | Medium |
| `ToolbarContext::CommandAccelerator::CommandAccelerator(unsigned int, unsigned short, __CFString const* const&, bool, bool, bool)` | 40 | Complex |
| `ToolbarContext::CommandAccelerator::~CommandAccelerator()` | 18 | Medium |
| `ToolbarContext::CommandAccelerator::~CommandAccelerator()` | 1 | Trivial/Inline |
| `ToolbarContext::CommandAccelerator::~CommandAccelerator()` | 5 | Medium |
| `ToolbarContext::CommandAccelerator::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 213 | Complex |
| `ToolbarContext::CommandAccelerator::SGetUniqueKey(unsigned short, bool, bool, bool)` | 11 | Medium |
| `ToolbarContext::CommandAccelerator::GetUniqueKey() const` | 14 | Medium |
| `ToolbarContext::XMLCommand::SCreate(boost::shared_ptr<LiteXMLNode> const&)` | 41 | Complex |
| `ToolbarContext::XMLCommand::XMLCommand()` | 15 | Medium |
| `ToolbarContext::XMLCommand::XMLCommand()` | 15 | Medium |
| `ToolbarContext::XMLCommand::XMLCommand(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 31 | Medium |
| `ToolbarContext::XMLCommand::XMLCommand(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `ToolbarContext::XMLCommand::GetCommandNumber() const` | 29 | Medium |
| `ToolbarContext::XMLCommand::AllocateDynamicCommandNumber() const` | 51 | Complex |
| `ToolbarContext::XMLCommand::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `ToolbarContext::XMLCommand::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)` | 234 | Complex |
| `ToolbarContext::XMLCommand::GetAppropriateTooltip(bool)` | 10 | Medium |
| `ToolbarContext::XMLCommand::Complete(boost::shared_ptr<LiteXMLNode> const&)` | 36 | Complex |
| `ToolbarContext::XMLCommand::DeallocateDynamicCommandNumber(unsigned int)` | 8 | Medium |
| `ToolbarContext::CommandSet::SCreate(boost::shared_ptr<LiteXMLNode> const&)` | 21 | Medium |
| `ToolbarContext::CommandSet::SGetDefinitionForName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 44 | Complex |
| `ToolbarContext::CommandSet::GetDefinitionForName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 24 | Medium |
| `ToolbarContext::CommandSet::SGetAcceleratorForKeyPress(unsigned short, bool, bool, bool)` | 52 | Complex |
| `ToolbarContext::CommandSet::GetAcceleratorForKeyPress(unsigned short, bool, bool, bool) const` | 30 | Medium |
| `ToolbarContext::CommandSet::SSetDefinitionForName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, boost::shared_ptr<ToolbarContext::XMLCommand> const&)` | 36 | Complex |
| `ToolbarContext::CommandSet::SetDefinitionForName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, boost::shared_ptr<ToolbarContext::XMLCommand> const&)` | 19 | Medium |
| `ToolbarContext::CommandSet::AddAccelerator(boost::shared_ptr<ToolbarContext::CommandAccelerator> const&)` | 36 | Complex |
| `ToolbarContext::CommandSet::AddCommandDefinition(boost::shared_ptr<ToolbarContext::XMLCommand> const&)` | 71 | Complex |
| `ToolbarContext::CommandSet::CommandSet()` | 15 | Medium |
| `ToolbarContext::CommandSet::CommandSet()` | 15 | Medium |
| `ToolbarContext::CommandSet::~CommandSet()` | 16 | Medium |
| `ToolbarContext::CommandSet::~CommandSet()` | 1 | Trivial/Inline |
| `ToolbarContext::CommandSet::~CommandSet()` | 5 | Medium |
| `ToolbarContext::CommandSet::SLoadCommands(boost::shared_ptr<LiteXMLNode> const&, boost::shared_ptr<MacFileReference> const&)` | 355 | Complex |
| `ToolbarContext::CommandSet::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)` | 84 | Complex |
| `ToolbarContext::CommandSet::SLoadCommandDefinitions(boost::shared_ptr<MacFileReference>&)` | 123 | Complex |
| `ToolbarContext::CommandSet::SContainsAValidCommandSet(boost::shared_ptr<MacFileReference>&)` | 211 | Complex |
| `ToolbarContext::CommandSet::Merge(boost::shared_ptr<ToolbarContext::CommandSet> const&) const` | 134 | Complex |
| `ToolbarContext::DynamicCommandDefinition::DynamicCommandDefinition(unsigned int, boost::shared_ptr<AuxData>)` | 39 | Complex |
| `ToolbarContext::DynamicCommandDefinition::DynamicCommandDefinition(unsigned int, boost::shared_ptr<AuxData>)` | 1 | Trivial/Inline |
| `ToolbarContext::DynamicCommandDefinition::DynamicCommandDefinition(unsigned int, boost::shared_ptr<AuxData>, std::__1::vector<ToolbarContext::DynamicCommandDefinition, std::__1::allocator<ToolbarContext::DynamicCommandDefinition>> const&)` | 53 | Complex |
| `ToolbarContext::DynamicCommandDefinition::DynamicCommandDefinition(unsigned int, boost::shared_ptr<AuxData>, std::__1::vector<ToolbarContext::DynamicCommandDefinition, std::__1::allocator<ToolbarContext::DynamicCommandDefinition>> const&)` | 1 | Trivial/Inline |
| `ToolbarContext::DynamicCommandDefinition::DynamicCommandDefinition()` | 7 | Medium |
| `ToolbarContext::DynamicCommandDefinition::DynamicCommandDefinition()` | 7 | Medium |
| `ToolbarContext::DynamicCommandDefinition::DynamicCommandDefinition(ToolbarContext::DynamicCommandDefinition const&)` | 42 | Complex |
| `ToolbarContext::DynamicCommandDefinition::DynamicCommandDefinition(ToolbarContext::DynamicCommandDefinition const&)` | 1 | Trivial/Inline |
| `ToolbarContext::DynamicCommandDefinition::operator=(ToolbarContext::DynamicCommandDefinition const&)` | 24 | Medium |
| `ToolbarContext::DynamicCommandDefinition::GetText() const` | 7 | Medium |
| `ToolbarContext::DynamicCommandDefinition::operator<(ToolbarContext::DynamicCommandDefinition const&) const` | 24 | Medium |
| `ToolbarContext::XMLCommand::~XMLCommand()` | 24 | Medium |
| `ToolbarContext::XMLCommand::~XMLCommand()` | 25 | Medium |
| `ToolbarContext::DynamicCommandDefinition* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<ToolbarContext::DynamicCommandDefinition>, ToolbarContext::DynamicCommandDefinition*, ToolbarContext::DynamicCommandDefinition*, ToolbarContext::DynamicCommandDefinition*>(std::__1::allocator<ToolbarContext::DynamicCommandDefinition>&, ToolbarContext::DynamicCommandDefinition*, ToolbarContext::DynamicCommandDefinition*, ToolbarContext::DynamicCommandDefinition*)` | 40 | Complex |
| `ToolbarContext::TextMenuItem::TextMenuItem()` | 29 | Medium |
| `ToolbarContext::TextMenuItem::TextMenuItem()` | 29 | Medium |
| `ToolbarContext::TextMenuItem::TextMenuItem(__CFString const* const&, unsigned int)` | 74 | Complex |
| `ToolbarContext::TextMenuItem::TextMenuItem(__CFString const* const&, unsigned int)` | 1 | Trivial/Inline |
| `ToolbarContext::TextMenuItem::GetCommandNumber(unsigned int) const` | 49 | Complex |
| `ToolbarContext::TextMenuItem::GetCommmand() const` | 36 | Complex |
| `ToolbarContext::TextMenuItem::GetCommandAccelerator() const` | 43 | Complex |
| `ToolbarContext::TextMenuItem::FireCommand(__CFString const*)` | 27 | Medium |
| `ToolbarContext::TextMenuItem::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 329 | Complex |
| `ToolbarContext::TextMenuItem::GetTooltip() const` | 55 | Complex |
| `ToolbarContext::TextMenuItem::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)` | 358 | Complex |
| `ToolbarContext::TextMenuItem::GetGraphic() const` | 50 | Complex |
| `ToolbarContext::TextMenuItem::GetImageSourceEnum() const` | 10 | Medium |
| `ToolbarContext::TextMenuItem::SCreateAndInitialize(boost::shared_ptr<LiteXMLNode> const&)` | 81 | Complex |
| `ToolbarContext::TextMenuItem::SGetMenuItemForSpecialLocation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 28 | Medium |
| `ToolbarContext::TextMenuItem::GetLineCount() const` | 17 | Medium |
| `ToolbarContext::XMLMenu::SCreateAndInitialize(boost::shared_ptr<LiteXMLNode> const&)` | 100 | Complex |
| `ToolbarContext::XMLMenu::SGetMenuForUsage(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 28 | Medium |
| `ToolbarContext::XMLMenu::XMLMenu()` | 21 | Medium |
| `ToolbarContext::XMLMenu::XMLMenu()` | 21 | Medium |
| `ToolbarContext::XMLMenu::FireCommands(__CFString const*, int) const` | 43 | Complex |
| `ToolbarContext::XMLMenu::GetCommandEnum() const` | 13 | Medium |
| `ToolbarContext::XMLMenu::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 259 | Complex |
| `ToolbarContext::XMLMenu::Complete(boost::shared_ptr<LiteXMLNode> const&)` | 2 | Trivial/Inline |
| `ToolbarContext::XMLMenu::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)` | 252 | Complex |
| `ToolbarContext::XMLMenu::SetCommandString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 43 | Complex |
| `ToolbarContext::XMLMenu::SetCommandEnum(unsigned int)` | 5 | Medium |
| `ToolbarContext::MenuBar::SAccept(GUIVisitor*, int)` | 65 | Complex |
| `ToolbarContext::MenuSet::GetMenuBar(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>) const` | 24 | Medium |
| `ToolbarContext::MenuBar::MenuBar()` | 30 | Medium |
| `ToolbarContext::MenuBar::MenuBar()` | 1 | Trivial/Inline |
| `ToolbarContext::MenuBar::~MenuBar()` | 22 | Medium |
| `ToolbarContext::MenuBar::~MenuBar()` | 1 | Trivial/Inline |
| `ToolbarContext::MenuBar::~MenuBar()` | 5 | Medium |
| `ToolbarContext::MenuBar::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 38 | Complex |
| `ToolbarContext::MenuBar::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)` | 86 | Complex |
| `ToolbarContext::MenuBar::Complete(boost::shared_ptr<LiteXMLNode> const&)` | 2 | Trivial/Inline |
| `ToolbarContext::MenuSet::SLoadMenuSet(boost::shared_ptr<LiteXMLNode> const&)` | 69 | Complex |
| `ToolbarContext::MenuSet::SLoadMenuSet(boost::shared_ptr<MacFileReference> const&)` | 99 | Complex |
| `ToolbarContext::MenuSet::SContainsAValidMenuSet(boost::shared_ptr<MacFileReference> const&)` | 238 | Complex |
| `ToolbarContext::MenuSet::SGetMenuBar(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)` | 65 | Complex |
| `ToolbarContext::MenuSet::MenuSet()` | 12 | Medium |
| `ToolbarContext::MenuSet::MenuSet()` | 12 | Medium |
| `ToolbarContext::MenuSet::~MenuSet()` | 13 | Medium |
| `ToolbarContext::MenuSet::~MenuSet()` | 13 | Medium |
| `ToolbarContext::MenuSet::~MenuSet()` | 14 | Medium |
| `ToolbarContext::MenuSet::Append(boost::shared_ptr<ToolbarContext::MenuSet> const&) const` | 87 | Complex |
| `ToolbarContext::MenuSet::SetMenuBar(boost::shared_ptr<ToolbarContext::MenuBar> const&)` | 29 | Medium |
| `ToolbarContext::MenuSet::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)` | 130 | Complex |
| `ToolbarContext::MenuSet::Complete(boost::shared_ptr<LiteXMLNode> const&)` | 2 | Trivial/Inline |
| `ToolbarContext::MenuItemWrapper::MenuItemWrapper()` | 12 | Medium |
| `ToolbarContext::MenuItemWrapper::MenuItemWrapper()` | 12 | Medium |
| `ToolbarContext::MenuItemWrapper::MenuItemWrapper(boost::shared_ptr<ToolbarContext::TextMenuItem> const&)` | 20 | Medium |
| `ToolbarContext::MenuItemWrapper::MenuItemWrapper(boost::shared_ptr<ToolbarContext::TextMenuItem> const&)` | 20 | Medium |
| `ToolbarContext::MenuItemWrapper::SetParent(ToolbarContext::MenuWrapper*)` | 2 | Trivial/Inline |
| `ToolbarContext::MenuItemWrapper::GetImageSourceEnum() const` | 12 | Medium |
| `ToolbarContext::MenuItemWrapper::SetShowAccelerators(bool)` | 2 | Trivial/Inline |
| `ToolbarContext::MenuItemWrapper::GetCommandNumber(unsigned int) const` | 35 | Complex |
| `ToolbarContext::MenuItemWrapper::GetSubmenuID() const` | 21 | Medium |
| `ToolbarContext::MenuItemWrapper::GetCommandAccelerator() const` | 33 | Complex |
| `ToolbarContext::MenuItemWrapper::GetTextStyle() const` | 6 | Medium |
| `ToolbarContext::MenuItemWrapper::GetGraphic(unsigned int) const` | 30 | Medium |
| `ToolbarContext::MenuItemWrapper::GetCount() const` | 21 | Medium |
| `ToolbarContext::MenuItemWrapper::IsDynamic() const` | 13 | Medium |
| `ToolbarContext::MenuItemWrapper::GetTitles() const` | 8 | Medium |
| `ToolbarContext::MenuItemWrapper::GetUserViewableString(unsigned int, bool) const` | 48 | Complex |
| `ToolbarContext::MenuItemWrapper::GetTooltip() const` | 30 | Medium |
| `ToolbarContext::MenuItemWrapper::IsSeparator() const` | 8 | Medium |
| `ToolbarContext::MenuItemWrapper::GetMaximumDepth() const` | 6 | Medium |
| `ToolbarContext::MenuItemWrapper::HandleDataSourceChange(unsigned int, ToolbarContext::DataSourceType)` | 7 | Medium |
| `ToolbarContext::MenuItemWrapper::ConnectToSources()` | 26 | Medium |
| `ToolbarContext::MenuWrapper::MenuWrapper(boost::shared_ptr<ToolbarContext::XMLMenu> const&, int, bool)` | 16 | Medium |
| `ToolbarContext::MenuWrapper::MenuWrapper(boost::shared_ptr<ToolbarContext::XMLMenu> const&, int, bool)` | 16 | Medium |
| `ToolbarContext::MenuWrapper::~MenuWrapper()` | 17 | Medium |
| `ToolbarContext::MenuWrapper::~MenuWrapper()` | 1 | Trivial/Inline |
| `ToolbarContext::MenuWrapper::~MenuWrapper()` | 5 | Medium |
| `ToolbarContext::MenuWrapper::AreInvisiblesStillInvisible(GUIVisitor*) const` | 34 | Complex |
| `ToolbarContext::MenuWrapper::AddInvisible(unsigned int)` | 56 | Complex |
| `ToolbarContext::MenuWrapper::SetShowAccelerators(bool)` | 2 | Trivial/Inline |
| `ToolbarContext::MenuWrapper::Build(GUIVisitor*)` | 6 | Medium |
| `ToolbarContext::MenuWrapper::MenuWrapper()` | 11 | Medium |
| `ToolbarContext::MenuWrapper::MenuWrapper()` | 11 | Medium |
| `ToolbarContext::MenuWrapper::SetNeedsRebuild(bool)` | 5 | Medium |
| `ToolbarContext::MenuSet::SSetup()` | 40 | Complex |
| `ToolbarContext::MenuSet::Cleanup()` | 28 | Medium |
| `ToolbarContext::MenuSet::Rebuild()` | 1 | Trivial/Inline |
| `ToolbarContext::MenuSet::SCleanup()` | 44 | Complex |
| `ToolbarContext::XMLMenu::~XMLMenu()` | 1 | Trivial/Inline |
| `ToolbarContext::XMLMenu::~XMLMenu()` | 5 | Medium |
| `ToolbarContext::XMLMenu::GetTitle() const` | 7 | Medium |
| `ToolbarContext::MenuItemWrapper::~MenuItemWrapper()` | 12 | Medium |
| `ToolbarContext::MenuItemWrapper::~MenuItemWrapper()` | 13 | Medium |
| `ToolbarContext::MenuBar::Setup()` | 1 | Trivial/Inline |
| `ToolbarContext::MenuBar::Cleanup()` | 1 | Trivial/Inline |
| `ToolbarContext::MenuBar::Accept(boost::shared_ptr<ToolbarContext::MenuSet>&, GUIVisitor*, int)` | 2 | Trivial/Inline |
| `ToolbarContext::MenuSet::Setup()` | 1 | Trivial/Inline |
| `ToolbarContext::MenuSet::AddAMenu(boost::shared_ptr<ToolbarContext::XMLMenu>&)` | 1 | Trivial/Inline |
| `ToolbarContext::MenuWrapper::WillBuildSubmenus() const` | 2 | Trivial/Inline |
| `ToolbarContext::MenuWrapper::Clean(bool)` | 1 | Trivial/Inline |
| `ToolbarContext::MenuWrapper::Accept(GUIVisitor*, int)` | 2 | Trivial/Inline |
| `ToolbarContext::MenuWrapper::ConnectToSources()` | 1 | Trivial/Inline |
| `ToolbarContext::MenuWrapper::IsValid() const` | 4 | Trivial/Inline |
| `ToolbarContext::XMLMenu::~XMLMenu()` | 32 | Medium |
| `ToolbarContext::CDReleaseXMLToolbarsCommandIds()` | 20 | Medium |
| `ToolbarContext::Context::SCreate(unsigned int)` | 22 | Medium |
| `ToolbarContext::Graphic::SCreate(boost::shared_ptr<LiteXMLNode> const&)` | 122 | Complex |
| `ToolbarContext::Graphic::SCreate(CDColor const&)` | 26 | Medium |
| `ToolbarContext::Graphic::SCreate(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&)` | 184 | Complex |
| `ToolbarContext::Graphic::Preload() const` | 1 | Trivial/Inline |
| `ToolbarContext::NativeWindowModel::~NativeWindowModel()` | 28 | Medium |
| `ToolbarContext::StatusBroadcaster::SSetSourcedString(unsigned int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 17 | Medium |
| `ToolbarContext::Context::SPreloadGraphics()` | 48 | Complex |
| `ToolbarContext::Context::SGetCurrentContext()` | 17 | Medium |
| `ToolbarContext::Context::SHasContext()` | 5 | Medium |
| `ToolbarContext::Context::SSetCurrentContext(boost::shared_ptr<ToolbarContext::Context>)` | 45 | Complex |
| `ToolbarContext::Context::Clear()` | 106 | Complex |
| `ToolbarContext::Context::PreloadGraphics() const` | 77 | Complex |
| `ToolbarContext::Context::SIsPreloading()` | 31 | Medium |
| `ToolbarContext::Context::SGetCommandFromXMLEnumeration(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 49 | Complex |
| `ToolbarContext::Context::GetCommandFromXMLEnumeration(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 15 | Medium |
| `ToolbarContext::Context::GetCommandDefinitionMap() const` | 2 | Trivial/Inline |
| `ToolbarContext::Context::SAllocateDynamicCommandNumber(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int, unsigned int)` | 137 | Complex |
| `ToolbarContext::Context::SDeallocDynamicCommandNumber(unsigned int, unsigned int)` | 54 | Complex |
| `ToolbarContext::Context::SReleaseDynamicCommands()` | 56 | Complex |
| `ToolbarContext::Context::SGetMenuForID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 58 | Complex |
| `ToolbarContext::Context::GetMenuForID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 3 | Trivial/Inline |
| `ToolbarContext::Context::SSetMenuForID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, boost::shared_ptr<ToolbarContext::XMLMenu>)` | 61 | Complex |
| `ToolbarContext::Context::SetMenuForID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, boost::shared_ptr<ToolbarContext::XMLMenu>)` | 19 | Medium |
| `ToolbarContext::Context::SAddCommandDefinitions(boost::shared_ptr<ToolbarContext::CommandSet>&)` | 39 | Complex |
| `ToolbarContext::Context::AddCommandDefinitions(boost::shared_ptr<ToolbarContext::CommandSet>&)` | 30 | Medium |
| `ToolbarContext::Context::SGetCommandDefinitions()` | 45 | Complex |
| `ToolbarContext::Context::SGetMenuItemForID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 58 | Complex |
| `ToolbarContext::Context::GetMenuItemForID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 3 | Trivial/Inline |
| `ToolbarContext::Context::SGetMenuItemWithCommand(unsigned int)` | 56 | Complex |
| `ToolbarContext::Context::GetMenuItemWithCommand(unsigned int) const` | 45 | Complex |
| `ToolbarContext::Context::SSetMenuItemForID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, boost::shared_ptr<ToolbarContext::TextMenuItem>)` | 61 | Complex |
| `ToolbarContext::Context::SetMenuItemForID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, boost::shared_ptr<ToolbarContext::TextMenuItem>)` | 19 | Medium |
| `ToolbarContext::Context::AddTheme(boost::shared_ptr<ToolbarContext::Theme> const&)` | 58 | Complex |
| `ToolbarContext::Context::SGetMenuSet()` | 50 | Complex |
| `ToolbarContext::Context::SAddMenuSet(boost::shared_ptr<ToolbarContext::MenuSet>&)` | 39 | Complex |
| `ToolbarContext::Context::AddMenuSet(boost::shared_ptr<ToolbarContext::MenuSet>&)` | 29 | Medium |
| `ToolbarContext::Context::SSetMenuSet(boost::shared_ptr<ToolbarContext::MenuSet>&)` | 31 | Medium |
| `ToolbarContext::Context::SetMenuSet(boost::shared_ptr<ToolbarContext::MenuSet>&)` | 21 | Medium |
| `ToolbarContext::Context::GetCommandDefinitionMapNonConst()` | 2 | Trivial/Inline |
| `ToolbarContext::Context::GetCommandMap() const` | 2 | Trivial/Inline |
| `ToolbarContext::Context::GetCommandMapNonConst()` | 2 | Trivial/Inline |
| `ToolbarContext::Context::GetCommandSourceMap() const` | 2 | Trivial/Inline |
| `ToolbarContext::Context::GetCommandSourceMapNonConst()` | 2 | Trivial/Inline |
| `ToolbarContext::Context::GetStringToSourceDefinitionMap() const` | 2 | Trivial/Inline |
| `ToolbarContext::Context::RegisterSource(ToolbarContext::DataSourceDefinition const&)` | 243 | Complex |
| `ToolbarContext::Context::SAddToolCommand(unsigned int, int, unsigned short)` | 41 | Complex |
| `ToolbarContext::Context::AddToolCommand(unsigned int, int, unsigned short)` | 37 | Complex |
| `ToolbarContext::Context::SSetAuxDataForCommand(unsigned int, boost::shared_ptr<AuxData> const&)` | 40 | Complex |
| `ToolbarContext::Context::SetAuxDataForCommand(unsigned int, boost::shared_ptr<AuxData> const&)` | 22 | Medium |
| `ToolbarContext::Context::SGetAuxDataForCommand(unsigned int)` | 48 | Complex |
| `ToolbarContext::Context::GetAuxDataForCommand(unsigned int) const` | 21 | Medium |
| `ToolbarContext::Context::SCountToolbars()` | 40 | Complex |
| `ToolbarContext::Context::CountToolbars() const` | 4 | Trivial/Inline |
| `ToolbarContext::Context::SAddToolbar(boost::shared_ptr<ToolbarContext::NativeWindowModel>&)` | 37 | Complex |
| `ToolbarContext::Context::AddToolbar(boost::shared_ptr<ToolbarContext::NativeWindowModel>&)` | 14 | Medium |
| `ToolbarContext::Context::SRemoveToolbar(boost::shared_ptr<ToolbarContext::NativeWindowModel>&)` | 37 | Complex |
| `ToolbarContext::Context::RemoveToolbar(boost::shared_ptr<ToolbarContext::NativeWindowModel>&)` | 39 | Complex |
| `ToolbarContext::Context::SGetLocalizedFormattedText(__CFString const* const&, __CFString const* const&, __CFString const* const&, __CFString const* const&, __CFString const* const&)` | 635 | Complex |
| `ToolbarContext::Context::SGetLocalizedFormattedText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, __CFString const* const&, __CFString const* const&, __CFString const* const&, __CFString const* const&)` | 28 | Medium |
| `ToolbarContext::Context::SGetLocalizedText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 86 | Complex |
| `ToolbarContext::Context::SGetLocalizedText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 45 | Complex |
| `ToolbarContext::Context::GetLocalizedText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 16 | Medium |
| `ToolbarContext::Context::SSetLocalizedText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, __CFString const* const&, bool)` | 39 | Complex |
| `ToolbarContext::Context::SetLocalizedText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, __CFString const* const&, bool)` | 46 | Complex |
| `ToolbarContext::Context::SGetCurrentImageFolder()` | 46 | Complex |
| `ToolbarContext::Context::SGetCurrentTheme()` | 46 | Complex |
| `ToolbarContext::Context::SSetCurrentTheme(boost::shared_ptr<ToolbarContext::Theme> const&)` | 33 | Complex |
| `ToolbarContext::Context::SetCurrentTheme(boost::shared_ptr<ToolbarContext::Theme> const&)` | 7 | Medium |
| `ToolbarContext::Context::SGUIFolderIsValid(boost::shared_ptr<MacFileReference> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 255 | Complex |
| `ToolbarContext::Theme::SSearchForThemes(boost::shared_ptr<MacFileReference> const&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, boost::shared_ptr<ToolbarContext::Theme>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, boost::shared_ptr<ToolbarContext::Theme>>>>&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&)` | 201 | Complex |
| `ToolbarContext::Theme::SMakeAvailableThemeList(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, boost::shared_ptr<ToolbarContext::Theme>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, boost::shared_ptr<ToolbarContext::Theme>>>> const&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)` | 51 | Complex |
| `ToolbarContext::Context::SLoadGUIFolder(boost::shared_ptr<MacFileReference> const&, std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 46 | Complex |
| `ToolbarContext::Context::LoadGUIFolder(boost::shared_ptr<MacFileReference> const&, std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 139 | Complex |
| `ToolbarContext::Context::SGetCachedGraphic(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 56 | Complex |
| `ToolbarContext::Context::GetCachedGraphic(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 122 | Complex |
| `ToolbarContext::Context::SGetNthToolbar(unsigned int)` | 66 | Complex |
| `ToolbarContext::Context::GetNthToolbar(unsigned int) const` | 10 | Medium |
| `ToolbarContext::Context::Context(unsigned int)` | 166 | Complex |
| `ToolbarContext::Context::Context(unsigned int)` | 1 | Trivial/Inline |
| `ToolbarContext::Context::~Context()` | 90 | Complex |
| `ToolbarContext::Context::~Context()` | 1 | Trivial/Inline |
| `ToolbarContext::Context::~Context()` | 5 | Medium |
| `ToolbarContext::Context::SetCurrentThemeID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 32 | Medium |
| `ToolbarContext::Context::LoadXMLFile(boost::shared_ptr<MacFileReference> const&)` | 99 | Complex |
| `ToolbarContext::TranslationSet::SLoadText(boost::shared_ptr<LiteXMLNode> const&)` | 68 | Complex |
| `ToolbarContext::GraphicSet::SLoadGraphics(boost::shared_ptr<LiteXMLNode> const&)` | 69 | Complex |
| `ToolbarContext::GUIConfiguration::SLoadConfiguration(boost::shared_ptr<LiteXMLNode> const&)` | 149 | Complex |
| `ToolbarContext::Context::LoadGUIFolder(boost::shared_ptr<MacFileReference> const&, std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&)` | 449 | Complex |
| `ToolbarContext::Context::SetCurrentImageFolder(boost::shared_ptr<MacFileReference> const&)` | 7 | Medium |
| `ToolbarContext::Context::CleanUnusedToolbars()` | 206 | Complex |
| `ToolbarContext::Theme::GetMainToolbarIDs() const` | 32 | Medium |
| `ToolbarContext::Theme::GetOtherToolbarIDs() const` | 32 | Medium |
| `ToolbarContext::Theme::GetVisibleToolbarIDs() const` | 22 | Medium |
| `ToolbarContext::NativeWindowModel::SetStartShowing(bool)` | 2 | Trivial/Inline |
| `ToolbarContext::Context::LoadGUIFolder(boost::shared_ptr<MacFileReference> const&, std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 243 | Complex |
| `ToolbarContext::Context::SGetAvailableThemes(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 58 | Complex |
| `ToolbarContext::Context::GetAvailableThemes(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 146 | Complex |
| `ToolbarContext::Context::SetAvailableThemeIDs(std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)` | 14 | Medium |
| `ToolbarContext::Context::StartGUIPreloadThread()` | 11 | Medium |
| `ToolbarContext::Context::ClearGlobalSources()` | 41 | Complex |
| `ToolbarContext::Context::RemoveCommand(ToolbarContext::Command*)` | 34 | Complex |
| `ToolbarContext::Context::SetRolloverItem(XMLToolbars::MouseHighlightable*)` | 5 | Medium |
| `ToolbarContext::Context::SetCurrentToolCommand(unsigned int)` | 5 | Medium |
| `ToolbarContext::Context::SetTemplateManager(boost::shared_ptr<TemplateManager>&)` | 2 | Trivial/Inline |
| `ToolbarContext::Context::SetCurrentToolForSource(unsigned int)` | 73 | Complex |
| `ToolbarContext::Context::CacheGraphic(boost::shared_ptr<ToolbarContext::Graphic>&)` | 77 | Complex |
| `ToolbarContext::Context::GetKeyForCommand(unsigned int) const` | 20 | Medium |
| `ToolbarContext::Context::GetToolIDForCommand(unsigned int) const` | 20 | Medium |
| `ToolbarContext::Context::GetToolSubTypeForCommand(unsigned int) const` | 21 | Medium |
| `ToolbarContext::Context::GetCommandForTool(int, short) const` | 22 | Medium |
| `ToolbarContext::Context::SHasValidGUIFolder()` | 43 | Complex |
| `ToolbarContext::Graphic::Graphic()` | 35 | Complex |
| `ToolbarContext::Graphic::Graphic(CDColor const&)` | 38 | Complex |
| `ToolbarContext::Graphic::GetImageFile() const` | 7 | Medium |
| `ToolbarContext::Graphic::Complete(boost::shared_ptr<LiteXMLNode> const&)` | 233 | Complex |
| `ToolbarContext::Graphic::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 116 | Complex |
| `ToolbarContext::UserViewableText::UserViewableText()` | 26 | Medium |
| `ToolbarContext::UserViewableText::UserViewableText()` | 1 | Trivial/Inline |
| `ToolbarContext::UserViewableText::SetDataSourceID(unsigned int)` | 2 | Trivial/Inline |
| `ToolbarContext::UserViewableText::SetStringDefaultID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `ToolbarContext::UserViewableText::SetContent(__CFString const* const&)` | 20 | Medium |
| `ToolbarContext::UserViewableText::Complete(boost::shared_ptr<LiteXMLNode> const&)` | 28 | Medium |
| `ToolbarContext::UserViewableText::GetUserViewableString() const` | 14 | Medium |
| `ToolbarContext::UserViewableText::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 110 | Complex |
| `ToolbarContext::Tooltip::Tooltip()` | 11 | Medium |
| `ToolbarContext::Tooltip::Tooltip()` | 11 | Medium |
| `ToolbarContext::Tooltip::SetText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 26 | Medium |
| `ToolbarContext::Tooltip::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 36 | Complex |
| `ToolbarContext::NativeWindowModel::SHide(bool)` | 42 | Complex |
| `ToolbarContext::GetContextForDocument(DocumentMac const*)` | 17 | Medium |
| `ToolbarContext::NativeWindowModel::SGetToolbarByID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, boost::shared_ptr<ToolbarContext::Context>)` | 61 | Complex |
| `ToolbarContext::NativeWindowModel::NativeWindowModel()` | 53 | Complex |
| `ToolbarContext::NativeWindowModel::GetDataModel() const` | 7 | Medium |
| `ToolbarContext::NativeWindowModel::SetDataModel(boost::shared_ptr<IDialogModelBase> const&)` | 6 | Medium |
| `ToolbarContext::NativeWindowModel::GetTitle() const` | 7 | Medium |
| `ToolbarContext::NativeWindowModel::SetTitle(boost::shared_ptr<ToolbarContext::Title>&)` | 2 | Trivial/Inline |
| `ToolbarContext::NativeWindowModel::FloatAt(ToolbarLayout::LayoutPoint const&)` | 1 | Trivial/Inline |
| `ToolbarContext::NativeWindowModel::SetBounds(Rect const&)` | 14 | Medium |
| `ToolbarContext::NativeWindowModel::SetLocation(ToolbarLayout::LayoutPoint const&, bool)` | 15 | Medium |
| `ToolbarContext::NativeWindowModel::DockAtPoint(ToolbarLayout::LayoutPoint const&, bool)` | 1 | Trivial/Inline |
| `ToolbarContext::NativeWindowModel::SetDockPosition(ToolbarLayout::EdgeType)` | 22 | Medium |
| `ToolbarContext::NativeWindowModel::CalcOrientationForDockPosition(ToolbarLayout::EdgeType) const` | 16 | Medium |
| `ToolbarContext::NativeWindowModel::SetStartFloating(bool)` | 5 | Medium |
| `ToolbarContext::NativeWindowModel::IsDockable() const` | 12 | Medium |
| `ToolbarContext::NativeWindowModel::CreateSnapLayout(std::__1::vector<Rect, std::__1::allocator<Rect>> const&) const` | 29 | Medium |
| `ToolbarContext::NativeWindowModel::ConnectModelChangedSignal(boost::signals2::slot<void (), boost::function<void ()>> const&)` | 3 | Trivial/Inline |
| `ToolbarContext::NativeWindowModel::NotifyModelChanged()` | 2 | Trivial/Inline |
| `ToolbarContext::TranslationSet::TranslationSet()` | 8 | Medium |
| `ToolbarContext::TranslationSet::~TranslationSet()` | 1 | Trivial/Inline |
| `ToolbarContext::TranslationSet::~TranslationSet()` | 1 | Trivial/Inline |
| `ToolbarContext::TranslationSet::~TranslationSet()` | 5 | Medium |
| `ToolbarContext::TranslationSet::TranslationSet()` | 8 | Medium |
| `ToolbarContext::TranslationSet::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)` | 134 | Complex |
| `ToolbarContext::GUIConfiguration::GUIConfiguration()` | 13 | Medium |
| `ToolbarContext::GUIConfiguration::GetAvailableThemeIDs() const` | 22 | Medium |
| `ToolbarContext::GUIConfiguration::~GUIConfiguration()` | 1 | Trivial/Inline |
| `ToolbarContext::GUIConfiguration::SRetrieveThemes(boost::shared_ptr<LiteXMLNode> const&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, boost::shared_ptr<ToolbarContext::Theme>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, boost::shared_ptr<ToolbarContext::Theme>>>>&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&)` | 138 | Complex |
| `ToolbarContext::GUIConfiguration::~GUIConfiguration()` | 18 | Medium |
| `ToolbarContext::GUIConfiguration::~GUIConfiguration()` | 5 | Medium |
| `ToolbarContext::GUIConfiguration::GUIConfiguration()` | 13 | Medium |
| `ToolbarContext::GUIConfiguration::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 43 | Complex |
| `ToolbarContext::GUIConfiguration::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)` | 83 | Complex |
| `ToolbarContext::Theme::SCreate(boost::shared_ptr<LiteXMLNode> const&)` | 40 | Complex |
| `ToolbarContext::GraphicSet::GraphicSet()` | 8 | Medium |
| `ToolbarContext::GraphicSet::~GraphicSet()` | 1 | Trivial/Inline |
| `ToolbarContext::GraphicSet::~GraphicSet()` | 1 | Trivial/Inline |
| `ToolbarContext::GraphicSet::~GraphicSet()` | 5 | Medium |
| `ToolbarContext::GraphicSet::GraphicSet()` | 8 | Medium |
| `ToolbarContext::GraphicSet::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)` | 66 | Complex |
| `ToolbarContext::Theme::Theme()` | 14 | Medium |
| `ToolbarContext::Theme::SGetDefaultToolbarButtonHeight()` | 19 | Medium |
| `ToolbarContext::Theme::SGetDefaultToolbarButtonWidth()` | 19 | Medium |
| `ToolbarContext::Theme::Theme()` | 14 | Medium |
| `ToolbarContext::Theme::~Theme()` | 23 | Medium |
| `ToolbarContext::Theme::~Theme()` | 1 | Trivial/Inline |
| `ToolbarContext::Theme::~Theme()` | 5 | Medium |
| `ToolbarContext::Theme::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 204 | Complex |
| `ToolbarContext::StContextGuard::StContextGuard()` | 43 | Complex |
| `ToolbarContext::StContextGuard::StContextGuard()` | 1 | Trivial/Inline |
| `ToolbarContext::NativeWindowModel::IsCloneable() const` | 2 | Trivial/Inline |
| `ToolbarContext::NativeWindowModel::Clone() const` | 2 | Trivial/Inline |
| `ToolbarContext::NativeWindowModel::FindSelectedToolCommandID() const` | 4 | Trivial/Inline |
| `ToolbarContext::NativeWindowModel::GetDefaultOrientation() const` | 2 | Trivial/Inline |
| `ToolbarContext::NativeWindowModel::Accept(GUIVisitor*, int)` | 2 | Trivial/Inline |
| `ToolbarContext::UserViewableText::~UserViewableText()` | 1 | Trivial/Inline |
| `ToolbarContext::UserViewableText::~UserViewableText()` | 5 | Medium |
| `ToolbarContext::Tooltip::~Tooltip()` | 1 | Trivial/Inline |
| `ToolbarContext::Tooltip::~Tooltip()` | 5 | Medium |
| `ToolbarContext::NativeWindowModel::~NativeWindowModel()` | 1 | Trivial/Inline |
| `ToolbarContext::NativeWindowModel::~NativeWindowModel()` | 1 | Trivial/Inline |
| `ToolbarContext::Graphic::~Graphic()` | 1 | Trivial/Inline |
| `ToolbarContext::Graphic::~Graphic()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ToolbarContext::Context::SGetLocalizedFormattedText(__CFString const* const&, __CFString const* const&, __CFString const* const&, __CFString const* const&, __CFString const* const&)`

- **符号原名**：`__ZN14ToolbarContext7Context26SGetLocalizedFormattedTextERKPK10__CFStringS5_S5_S5_S5_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：635 行

```asm
00000000004c149c	sub	sp, sp, #0x100
00000000004c14a0	stp	x24, x23, [sp, #0xc0]
00000000004c14a4	stp	x22, x21, [sp, #0xd0]
00000000004c14a8	stp	x20, x19, [sp, #0xe0]
00000000004c14ac	stp	x29, x30, [sp, #0xf0]
00000000004c14b0	add	x29, sp, #0xf0
00000000004c14b4	mov	x23, x0
00000000004c14b8	ldr	x0, [x0]
00000000004c14bc	cbz	x0, 0x4c16b0
00000000004c14c0	mov	x19, x4
00000000004c14c4	mov	x20, x3
00000000004c14c8	mov	x21, x2
00000000004c14cc	mov	x22, x1
00000000004c14d0	bl	0x572950 ; symbol stub for: _CFStringGetLength
00000000004c14d4	cbz	x0, 0x4c16b0
00000000004c14d8	ldr	x0, [x23]
00000000004c14dc	sub	x8, x29, #0x48
00000000004c14e0	bl	0x573370 ; symbol stub for: __Z24CFStringGetUnicodeStringPK10__CFString
00000000004c14e4	ldr	x0, [x22]
00000000004c14e8	sub	x8, x29, #0x60
00000000004c14ec	bl	0x573370 ; symbol stub for: __Z24CFStringGetUnicodeStringPK10__CFString
00000000004c14f0	ldr	x0, [x21]
00000000004c14f4	add	x8, sp, #0x78
00000000004c14f8	bl	0x573370 ; symbol stub for: __Z24CFStringGetUnicodeStringPK10__CFString
00000000004c14fc	ldr	x0, [x20]
00000000004c1500	add	x8, sp, #0x60
00000000004c1504	bl	0x573370 ; symbol stub for: __Z24CFStringGetUnicodeStringPK10__CFString
00000000004c1508	ldr	x0, [x19]
00000000004c150c	add	x8, sp, #0x48
00000000004c1510	bl	0x573370 ; symbol stub for: __Z24CFStringGetUnicodeStringPK10__CFString
00000000004c1514	stp	xzr, xzr, [sp, #0x30]
00000000004c1518	str	xzr, [sp, #0x40]
00000000004c151c	add	x0, sp, #0x30
00000000004c1520	mov	w1, #0x5c
00000000004c1524	bl	__ZNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEE9push_backEDs
00000000004c1528	add	x0, sp, #0x30
00000000004c152c	mov	w1, #0x30
00000000004c1530	bl	__ZNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEE9push_backEDs
00000000004c1534	add	x0, sp, #0x30
00000000004c1538	mov	w1, #0x30
00000000004c153c	bl	__ZNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEE9push_backEDs
00000000004c1540	add	x0, sp, #0x30
00000000004c1544	mov	w1, #0x31
00000000004c1548	bl	__ZNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEE9push_backEDs
00000000004c154c	stp	xzr, xzr, [sp, #0x18]
00000000004c1550	str	xzr, [sp, #0x28]
00000000004c1554	add	x0, sp, #0x18
00000000004c1558	mov	w1, #0x1
00000000004c155c	bl	__ZNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEE9push_backEDs
00000000004c1560	ldurb	w13, [x29, #-0x31]
00000000004c1564	sxtb	w8, w13
00000000004c1568	ldur	x9, [x29, #-0x48]
00000000004c156c	cmp	w8, #0x0
00000000004c1570	sub	x19, x29, #0x48
00000000004c1574	csel	x8, x9, x19, lt
00000000004c1578	ldrb	w9, [sp, #0x47]
00000000004c157c	sxtb	w11, w9
00000000004c1580	ldp	x12, x10, [sp, #0x30]
00000000004c1584	cmp	w11, #0x0
00000000004c1588	add	x20, sp, #0x30
00000000004c158c	csel	x11, x12, x20, lt
00000000004c1590	csel	x12, x10, x9, lt
00000000004c1594	cbz	x12, 0x4c16bc
00000000004c1598	sxtb	w14, w13
00000000004c159c	ldur	x15, [x29, #-0x40]
00000000004c15a0	cmp	w14, #0x0
00000000004c15a4	csel	x0, x15, x13, lt
00000000004c15a8	cmp	x0, x12
00000000004c15ac	b.ge	0x4c1c98
00000000004c15b0	stp	xzr, xzr, [sp]
00000000004c15b4	str	xzr, [sp, #0x10]
00000000004c15b8	mov	x0, sp
00000000004c15bc	mov	w1, #0x5e
00000000004c15c0	bl	__ZNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEE9push_backEDs
00000000004c15c4	mov	x19, sp
00000000004c15c8	mov	x0, sp
00000000004c15cc	mov	w1, #0x30
00000000004c15d0	bl	__ZNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEE9push_backEDs
00000000004c15d4	ldurb	w13, [x29, #-0x31]
00000000004c15d8	sxtb	w8, w13
00000000004c15dc	ldur	x9, [x29, #-0x48]
00000000004c15e0	cmp	w8, #0x0
00000000004c15e4	sub	x8, x29, #0x48
00000000004c15e8	csel	x10, x9, x8, lt
00000000004c15ec	ldrb	w12, [sp, #0x17]
00000000004c15f0	sxtb	w9, w12
00000000004c15f4	ldp	x8, x14, [sp]
00000000004c15f8	cmp	w9, #0x0
00000000004c15fc	csel	x11, x8, x19, lt
00000000004c1600	csel	x12, x14, x12, lt
00000000004c1604	cbz	x12, 0x4c1800
00000000004c1608	sxtb	w14, w13
00000000004c160c	ldur	x15, [x29, #-0x40]
00000000004c1610	cmp	w14, #0x0
00000000004c1614	csel	x0, x15, x13, lt
00000000004c1618	cmp	x0, x12
00000000004c161c	b.lt	0x4c1840
00000000004c1620	add	x13, x10, x0, lsl #1
00000000004c1624	ldrh	w14, [x11]
00000000004c1628	sub	x15, x13, #0x2
00000000004c162c	mov	x16, x10
00000000004c1630	sub	x17, x0, x12
00000000004c1634	cmn	x17, #0x1
00000000004c1638	b.hs	0x4c1840
00000000004c163c	mov	x17, #0x0
00000000004c1640	add	x0, x0, #0x1
00000000004c1644	ldrh	w1, [x16, x17]
00000000004c1648	cmp	w1, w14
00000000004c164c	b.eq	0x4c1664
00000000004c1650	sub	x0, x0, #0x1
00000000004c1654	add	x17, x17, #0x2
00000000004c1658	cmp	x12, x0
00000000004c165c	b.ne	0x4c1644
00000000004c1660	b	0x4c1840
00000000004c1664	mov	x0, #0x0
00000000004c1668	add	x1, x16, x17
00000000004c166c	ldrh	w2, [x1, x0, lsl #1]
00000000004c1670	ldrh	w3, [x11, x0, lsl #1]
00000000004c1674	cmp	w3, w2
00000000004c1678	b.ne	0x4c168c
00000000004c167c	add	x0, x0, #0x1
00000000004c1680	cmp	x12, x0
00000000004c1684	b.ne	0x4c166c
00000000004c1688	b	0x4c1d48
00000000004c168c	add	x0, x16, x17
00000000004c1690	add	x1, x0, #0x2
00000000004c1694	sub	x16, x15, x16
00000000004c1698	sub	x16, x16, x17
00000000004c169c	asr	x0, x16, #1
00000000004c16a0	mov	x16, x1
00000000004c16a4	cmp	x0, x12
00000000004c16a8	b.ge	0x4c1630
00000000004c16ac	b	0x4c1840
00000000004c16b0	adrp	x19, 495 ; 0x6b0000
00000000004c16b4	add	x19, x19, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000004c16b8	b	0x4c1c7c
00000000004c16bc	mov	x8, #0x0
00000000004c16c0	add	x21, sp, #0x18
00000000004c16c4	sxtb	w11, w9
00000000004c16c8	cmp	w11, #0x0
00000000004c16cc	csel	x2, x10, x9, lt
00000000004c16d0	ldrb	w9, [sp, #0x2f]
00000000004c16d4	sxtb	w10, w9
00000000004c16d8	ldp	x11, x12, [sp, #0x18]
00000000004c16dc	cmp	w10, #0x0
00000000004c16e0	csel	x3, x11, x21, lt
00000000004c16e4	csel	x4, x12, x9, lt
00000000004c16e8	sub	x0, x29, #0x48
00000000004c16ec	mov	x1, x8
00000000004c16f0	bl	__ZNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEE7replaceEmmPKDsm
00000000004c16f4	mov	x1, x0
00000000004c16f8	sub	x0, x29, #0x48
00000000004c16fc	bl	__ZNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEEaSERKS5_
00000000004c1700	ldurb	w13, [x29, #-0x31]
00000000004c1704	sxtb	w8, w13
00000000004c1708	ldur	x9, [x29, #-0x48]
00000000004c170c	cmp	w8, #0x0
00000000004c1710	csel	x8, x9, x19, lt
00000000004c1714	ldrb	w9, [sp, #0x47]
00000000004c1718	sxtb	w11, w9
00000000004c171c	ldp	x12, x10, [sp, #0x30]
00000000004c1720	cmp	w11, #0x0
00000000004c1724	csel	x11, x12, x20, lt
00000000004c1728	csel	x12, x10, x9, lt
00000000004c172c	cbz	x12, 0x4c17d8
00000000004c1730	sxtb	w14, w13
00000000004c1734	ldur	x15, [x29, #-0x40]
00000000004c1738	cmp	w14, #0x0
00000000004c173c	csel	x0, x15, x13, lt
00000000004c1740	cmp	x0, x12
00000000004c1744	b.lt	0x4c15b0
00000000004c1748	add	x13, x8, x0, lsl #1
00000000004c174c	ldrh	w14, [x11]
00000000004c1750	sub	x15, x13, #0x2
00000000004c1754	mov	x16, x8
00000000004c1758	sub	x17, x0, x12
00000000004c175c	cmn	x17, #0x1
00000000004c1760	b.hs	0x4c15b0
00000000004c1764	mov	x17, #0x0
00000000004c1768	add	x0, x0, #0x1
00000000004c176c	ldrh	w1, [x16, x17]
00000000004c1770	cmp	w1, w14
00000000004c1774	b.eq	0x4c178c
00000000004c1778	sub	x0, x0, #0x1
00000000004c177c	add	x17, x17, #0x2
00000000004c1780	cmp	x12, x0
00000000004c1784	b.ne	0x4c176c
00000000004c1788	b	0x4c15b0
00000000004c178c	mov	x0, #0x0
00000000004c1790	add	x1, x16, x17
00000000004c1794	ldrh	w2, [x1, x0, lsl #1]
00000000004c1798	ldrh	w3, [x11, x0, lsl #1]
00000000004c179c	cmp	w3, w2
00000000004c17a0	b.ne	0x4c17b4
00000000004c17a4	add	x0, x0, #0x1
00000000004c17a8	cmp	x12, x0
00000000004c17ac	b.ne	0x4c1794
00000000004c17b0	b	0x4c17e0
00000000004c17b4	add	x0, x16, x17
00000000004c17b8	add	x1, x0, #0x2
00000000004c17bc	sub	x16, x15, x16
00000000004c17c0	sub	x16, x16, x17
00000000004c17c4	asr	x0, x16, #1
00000000004c17c8	mov	x16, x1
00000000004c17cc	cmp	x0, x12
00000000004c17d0	b.ge	0x4c1758
00000000004c17d4	b	0x4c15b0
00000000004c17d8	mov	x8, #0x0
00000000004c17dc	b	0x4c17f4
00000000004c17e0	add	x11, x16, x17
00000000004c17e4	cmp	x11, x13
00000000004c17e8	b.eq	0x4c15b0
00000000004c17ec	sub	x8, x11, x8
00000000004c17f0	asr	x8, x8, #1
00000000004c17f4	cmn	x8, #0x1
00000000004c17f8	b.ne	0x4c16c4
00000000004c17fc	b	0x4c15b0
00000000004c1800	mov	x1, #0x0
00000000004c1804	ldurb	w8, [x29, #-0x49]
00000000004c1808	sxtb	w9, w8
00000000004c180c	ldp	x10, x11, [x29, #-0x60]
00000000004c1810	cmp	w9, #0x0
00000000004c1814	sub	x9, x29, #0x60
00000000004c1818	csel	x3, x10, x9, lt
00000000004c181c	csel	x4, x11, x8, lt
00000000004c1820	sub	x0, x29, #0x48
00000000004c1824	mov	w2, #0x2
00000000004c1828	bl	__ZNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEE7replaceEmmPKDsm
00000000004c182c	mov	x1, x0
00000000004c1830	sub	x0, x29, #0x48
00000000004c1834	bl	__ZNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEEaSERKS5_
00000000004c1838	ldrb	w9, [sp, #0x17]
00000000004c183c	ldr	x8, [sp]
00000000004c1840	sxtb	w9, w9
00000000004c1844	cmp	w9, #0x0
00000000004c1848	mov	x11, sp
00000000004c184c	csel	x8, x8, x11, lt
00000000004c1850	mov	w9, #0x31
00000000004c1854	strh	w9, [x8, #0x2]
00000000004c1858	ldurb	w13, [x29, #-0x31]
00000000004c185c	sxtb	w8, w13
00000000004c1860	ldur	x9, [x29, #-0x48]
00000000004c1864	cmp	w8, #0x0
00000000004c1868	sub	x8, x29, #0x48
00000000004c186c	csel	x10, x9, x8, lt
00000000004c1870	ldrb	w12, [sp, #0x17]
00000000004c1874	sxtb	w9, w12
00000000004c1878	ldp	x8, x14, [sp]
00000000004c187c	cmp	w9, #0x0
00000000004c1880	csel	x11, x8, x11, lt
; ... (truncated 385 instructions)
```

### `ToolbarContext::Context::LoadGUIFolder(boost::shared_ptr<MacFileReference> const&, std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&)`

- **符号原名**：`__ZN14ToolbarContext7Context13LoadGUIFolderERKN5boost10shared_ptrI16MacFileReferenceEERKNSt3__112basic_stringIDsNS7_11char_traitsIDsEENS7_9allocatorIDsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：449 行

```asm
00000000004c3e10	sub	sp, sp, #0x140
00000000004c3e14	stp	x28, x27, [sp, #0xe0]
00000000004c3e18	stp	x26, x25, [sp, #0xf0]
00000000004c3e1c	stp	x24, x23, [sp, #0x100]
00000000004c3e20	stp	x22, x21, [sp, #0x110]
00000000004c3e24	stp	x20, x19, [sp, #0x120]
00000000004c3e28	stp	x29, x30, [sp, #0x130]
00000000004c3e2c	add	x29, sp, #0x130
00000000004c3e30	mov	x20, x2
00000000004c3e34	mov	x21, x1
00000000004c3e38	mov	x19, x0
00000000004c3e3c	ldr	x22, [x1]
00000000004c3e40	adrp	x1, 375 ; 0x63a000
00000000004c3e44	add	x1, x1, #0x5c9 ; literal pool for: "XML"
00000000004c3e48	add	x0, sp, #0x80
00000000004c3e4c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c3e50	add	x8, sp, #0x98
00000000004c3e54	add	x0, sp, #0x80
00000000004c3e58	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004c3e5c	ldr	x8, [x22]
00000000004c3e60	ldr	x9, [x8, #0x88]
00000000004c3e64	sub	x8, x29, #0x80
00000000004c3e68	add	x1, sp, #0x98
00000000004c3e6c	mov	x0, x22
00000000004c3e70	blr	x9
00000000004c3e74	ldrsb	w8, [sp, #0xaf]
00000000004c3e78	tbz	w8, #0x1f, 0x4c3e84
00000000004c3e7c	ldr	x0, [sp, #0x98]
00000000004c3e80	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c3e84	ldrsb	w8, [sp, #0x97]
00000000004c3e88	tbz	w8, #0x1f, 0x4c3e94
00000000004c3e8c	ldr	x0, [sp, #0x80]
00000000004c3e90	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c3e94	ldr	x21, [x21]
00000000004c3e98	adrp	x1, 375 ; 0x63a000
00000000004c3e9c	add	x1, x1, #0x5cd ; literal pool for: "Images"
00000000004c3ea0	add	x0, sp, #0x80
00000000004c3ea4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c3ea8	add	x8, sp, #0x98
00000000004c3eac	add	x0, sp, #0x80
00000000004c3eb0	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004c3eb4	ldr	x8, [x21]
00000000004c3eb8	ldr	x9, [x8, #0x88]
00000000004c3ebc	add	x8, sp, #0x70
00000000004c3ec0	add	x1, sp, #0x98
00000000004c3ec4	mov	x0, x21
00000000004c3ec8	blr	x9
00000000004c3ecc	ldrsb	w8, [sp, #0xaf]
00000000004c3ed0	tbz	w8, #0x1f, 0x4c3edc
00000000004c3ed4	ldr	x0, [sp, #0x98]
00000000004c3ed8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c3edc	ldrsb	w8, [sp, #0x97]
00000000004c3ee0	tbz	w8, #0x1f, 0x4c3eec
00000000004c3ee4	ldr	x0, [sp, #0x80]
00000000004c3ee8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c3eec	stp	xzr, xzr, [sp, #0x60]
00000000004c3ef0	stp	xzr, xzr, [sp, #0x98]
00000000004c3ef4	str	xzr, [sp, #0xa8]
00000000004c3ef8	ldr	x0, [sp, #0x70]
00000000004c3efc	cbz	x0, 0x4c3f18
00000000004c3f00	ldr	x8, [x0]
00000000004c3f04	ldr	x8, [x8, #0xa8]
00000000004c3f08	mov	w1, #0x2
00000000004c3f0c	blr	x8
00000000004c3f10	ldr	x8, [sp, #0x70]
00000000004c3f14	b	0x4c3f1c
00000000004c3f18	mov	x8, #0x0
00000000004c3f1c	add	x21, x19, #0x210
00000000004c3f20	ldr	x9, [x19, #0x210]
00000000004c3f24	cmp	x8, x9
00000000004c3f28	b.eq	0x4c3f38
00000000004c3f2c	add	x1, sp, #0x70
00000000004c3f30	mov	x0, x21
00000000004c3f34	bl	__ZN5boost10shared_ptrI16MacFileReferenceEaSERKS2_
00000000004c3f38	ldur	x0, [x29, #-0x80]
00000000004c3f3c	cbz	x0, 0x4c42e8
00000000004c3f40	ldr	x8, [x0]
00000000004c3f44	ldr	x8, [x8, #0x68]
00000000004c3f48	blr	x8
00000000004c3f4c	cbz	w0, 0x4c42e8
00000000004c3f50	stp	xzr, xzr, [sp, #0x80]
00000000004c3f54	str	xzr, [sp, #0x90]
00000000004c3f58	adrp	x1, 342 ; 0x619000
00000000004c3f5c	add	x1, x1, #0xf42 ; literal pool for: "xml"
00000000004c3f60	add	x0, sp, #0x48
00000000004c3f64	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c3f68	ldur	x0, [x29, #-0x80]
00000000004c3f6c	ldr	x8, [x0]
00000000004c3f70	ldr	x8, [x8, #0xa8]
00000000004c3f74	mov	w1, #0x2
00000000004c3f78	blr	x8
00000000004c3f7c	ldur	x22, [x29, #-0x80]
00000000004c3f80	adrp	x1, 375 ; 0x63a000
00000000004c3f84	add	x1, x1, #0x5d4 ; literal pool for: "Locales"
00000000004c3f88	add	x0, sp, #0x8
00000000004c3f8c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c3f90	add	x8, sp, #0x20
00000000004c3f94	add	x0, sp, #0x8
00000000004c3f98	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004c3f9c	ldr	x8, [x22]
00000000004c3fa0	ldr	x9, [x8, #0x88]
00000000004c3fa4	add	x23, sp, #0x38
00000000004c3fa8	add	x8, sp, #0x38
00000000004c3fac	add	x1, sp, #0x20
00000000004c3fb0	mov	x0, x22
00000000004c3fb4	blr	x9
00000000004c3fb8	sub	x8, x29, #0x70
00000000004c3fbc	add	x0, x8, #0x8
00000000004c3fc0	add	x22, x23, #0x8
00000000004c3fc4	ldp	x8, x9, [sp, #0x38]
00000000004c3fc8	stp	xzr, xzr, [sp, #0x38]
00000000004c3fcc	stp	xzr, xzr, [x29, #-0x70]
00000000004c3fd0	stp	x8, x9, [sp, #0x60]
00000000004c3fd4	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c3fd8	mov	x0, x22
00000000004c3fdc	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c3fe0	ldrsb	w8, [sp, #0x37]
00000000004c3fe4	tbz	w8, #0x1f, 0x4c3ff0
00000000004c3fe8	ldr	x0, [sp, #0x20]
00000000004c3fec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c3ff0	ldrsb	w8, [sp, #0x1f]
00000000004c3ff4	tbz	w8, #0x1f, 0x4c4000
00000000004c3ff8	ldr	x0, [sp, #0x8]
00000000004c3ffc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c4000	ldur	x0, [x29, #-0x80]
00000000004c4004	ldr	x8, [x0]
00000000004c4008	ldr	x8, [x8, #0x98]
00000000004c400c	add	x1, sp, #0x80
00000000004c4010	blr	x8
00000000004c4014	cbz	w0, 0x4c42c8
00000000004c4018	ldp	x26, x8, [sp, #0x80]
00000000004c401c	cmp	x26, x8
00000000004c4020	b.eq	0x4c42c8
00000000004c4024	sub	x8, x29, #0x70
00000000004c4028	add	x22, x8, #0x8
00000000004c402c	add	x8, sp, #0x38
00000000004c4030	add	x23, x8, #0x8
00000000004c4034	add	x27, sp, #0x20
00000000004c4038	mov	w28, #0x1
00000000004c403c	ldp	x8, x9, [x26]
00000000004c4040	stp	x8, x9, [x29, #-0x70]
00000000004c4044	cbz	x9, 0x4c4050
00000000004c4048	add	x9, x9, #0x8
00000000004c404c	ldadd	w28, w9, [x9]
00000000004c4050	ldr	x0, [sp, #0x60]
00000000004c4054	cbz	x0, 0x4c41e8
00000000004c4058	mov	x1, x8
00000000004c405c	bl	__ZNK16MacFileReferenceeqERKS_
00000000004c4060	tbz	w0, #0x0, 0x4c41e4
00000000004c4064	add	x0, sp, #0x8
00000000004c4068	adrp	x1, 374 ; 0x63a000
00000000004c406c	add	x1, x1, #0x5dc ; literal pool for: "en"
00000000004c4070	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c4074	add	x8, sp, #0x20
00000000004c4078	add	x0, sp, #0x8
00000000004c407c	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004c4080	ldrsb	w8, [sp, #0x1f]
00000000004c4084	tbz	w8, #0x1f, 0x4c4090
00000000004c4088	ldr	x0, [sp, #0x8]
00000000004c408c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c4090	mov	w8, #0x1
00000000004c4094	mov	x24, x8
00000000004c4098	ldr	x0, [sp, #0x60]
00000000004c409c	ldr	x8, [x0]
00000000004c40a0	ldr	x9, [x8, #0x88]
00000000004c40a4	add	x8, sp, #0x38
00000000004c40a8	add	x1, sp, #0x20
00000000004c40ac	blr	x9
00000000004c40b0	stp	xzr, xzr, [sp, #0x8]
00000000004c40b4	str	xzr, [sp, #0x18]
00000000004c40b8	ldr	x0, [sp, #0x38]
00000000004c40bc	cbz	x0, 0x4c4144
00000000004c40c0	ldr	x8, [x0]
00000000004c40c4	ldr	x8, [x8, #0xa0]
00000000004c40c8	add	x1, sp, #0x8
00000000004c40cc	blr	x8
00000000004c40d0	cbz	w0, 0x4c4144
00000000004c40d4	ldr	x25, [sp, #0x8]
00000000004c40d8	ldr	x8, [sp, #0x10]
00000000004c40dc	cmp	x25, x8
00000000004c40e0	b.eq	0x4c4144
00000000004c40e4	ldr	x0, [x25]
00000000004c40e8	ldr	x8, [x0]
00000000004c40ec	ldr	x8, [x8, #0x60]
00000000004c40f0	add	x1, sp, #0x48
00000000004c40f4	blr	x8
00000000004c40f8	cbz	w0, 0x4c413c
00000000004c40fc	ldp	x8, x9, [sp, #0xa0]
00000000004c4100	cmp	x8, x9
00000000004c4104	b.eq	0x4c4130
00000000004c4108	ldr	x9, [x25]
00000000004c410c	str	x9, [x8]
00000000004c4110	ldr	x9, [x25, #0x8]
00000000004c4114	str	x9, [x8, #0x8]
00000000004c4118	cbz	x9, 0x4c4124
00000000004c411c	add	x9, x9, #0x8
00000000004c4120	ldadd	w28, w9, [x9]
00000000004c4124	add	x8, x8, #0x10
00000000004c4128	str	x8, [sp, #0xa0]
00000000004c412c	b	0x4c413c
00000000004c4130	add	x0, sp, #0x98
00000000004c4134	mov	x1, x25
00000000004c4138	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
00000000004c413c	add	x25, x25, #0x10
00000000004c4140	b	0x4c40d8
00000000004c4144	ldrb	w8, [x20, #0x17]
00000000004c4148	sxtb	w10, w8
00000000004c414c	ldr	x9, [x20, #0x8]
00000000004c4150	cmp	w10, #0x0
00000000004c4154	csel	x8, x9, x8, lt
00000000004c4158	ldrb	w11, [sp, #0x37]
00000000004c415c	sxtb	w9, w11
00000000004c4160	ldr	x12, [sp, #0x28]
00000000004c4164	cmp	w9, #0x0
00000000004c4168	csel	x11, x12, x11, lt
00000000004c416c	cmp	x8, x11
00000000004c4170	b.ne	0x4c41b4
00000000004c4174	cbz	x8, 0x4c4288
00000000004c4178	ldr	x11, [sp, #0x20]
00000000004c417c	cmp	w9, #0x0
00000000004c4180	csel	x9, x11, x27, lt
00000000004c4184	ldr	x11, [x20]
00000000004c4188	cmp	w10, #0x0
00000000004c418c	csel	x10, x11, x20, lt
00000000004c4190	ldrh	w11, [x10]
00000000004c4194	ldrh	w12, [x9]
00000000004c4198	cmp	w12, w11
00000000004c419c	b.ne	0x4c41b4
00000000004c41a0	add	x10, x10, #0x2
00000000004c41a4	add	x9, x9, #0x2
00000000004c41a8	subs	x8, x8, #0x1
00000000004c41ac	b.ne	0x4c4190
00000000004c41b0	b	0x4c4288
00000000004c41b4	add	x0, sp, #0x20
00000000004c41b8	mov	x1, x20
00000000004c41bc	bl	__ZNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEEaSERKS5_
00000000004c41c0	add	x8, sp, #0x8
00000000004c41c4	stur	x8, [x29, #-0x60]
00000000004c41c8	sub	x0, x29, #0x60
00000000004c41cc	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000004c41d0	mov	x0, x23
00000000004c41d4	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c41d8	mov	w8, #0x0
00000000004c41dc	tbnz	w24, #0x0, 0x4c4094
00000000004c41e0	b	0x4c42a0
00000000004c41e4	ldur	x8, [x29, #-0x70]
00000000004c41e8	stp	xzr, xzr, [sp, #0x28]
00000000004c41ec	str	xzr, [sp, #0x20]
00000000004c41f0	ldr	x9, [x8]
00000000004c41f4	ldr	x9, [x9, #0xa0]
; ... (truncated 199 instructions)
```

### `ToolbarContext::TextMenuItem::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN14ToolbarContext12TextMenuItem13AddSubelementERKN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：358 行

```asm
00000000001f46c0	sub	sp, sp, #0xb0
00000000001f46c4	stp	x22, x21, [sp, #0x80]
00000000001f46c8	stp	x20, x19, [sp, #0x90]
00000000001f46cc	stp	x29, x30, [sp, #0xa0]
00000000001f46d0	add	x29, sp, #0xa0
00000000001f46d4	mov	x20, x1
00000000001f46d8	mov	x19, x0
00000000001f46dc	bl	__ZN14XMLBasedObject13AddSubelementERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000001f46e0	tbz	w0, #0x0, 0x1f46ec
00000000001f46e4	mov	w19, #0x1
00000000001f46e8	b	0x1f4afc
00000000001f46ec	ldr	x0, [x20]
00000000001f46f0	ldr	x8, [x0]
00000000001f46f4	ldr	x9, [x8, #0x28]
00000000001f46f8	sub	x8, x29, #0x38
00000000001f46fc	blr	x9
00000000001f4700	ldursb	w8, [x29, #-0x21]
00000000001f4704	tbnz	w8, #0x1f, 0x1f47a4
00000000001f4708	and	w8, w8, #0xff
00000000001f470c	cmp	w8, #0x5
00000000001f4710	b.eq	0x1f477c
00000000001f4714	cmp	w8, #0x7
00000000001f4718	b.ne	0x1f484c
00000000001f471c	ldur	w9, [x29, #-0x38]
00000000001f4720	mov	w10, #0x6f43
00000000001f4724	movk	w10, #0x6d6d, lsl #16
00000000001f4728	eor	w9, w9, w10
00000000001f472c	ldur	w10, [x29, #-0x35]
00000000001f4730	mov	w11, #0x616d
00000000001f4734	movk	w11, #0x646e, lsl #16
00000000001f4738	eor	w10, w10, w11
00000000001f473c	orr	w9, w9, w10
00000000001f4740	cbz	w9, 0x1f4854
00000000001f4744	ldur	w9, [x29, #-0x38]
00000000001f4748	mov	w10, #0x6f54
00000000001f474c	movk	w10, #0x6c6f, lsl #16
00000000001f4750	eor	w9, w9, w10
00000000001f4754	ldur	w10, [x29, #-0x35]
00000000001f4758	mov	w11, #0x746c
00000000001f475c	movk	w11, #0x7069, lsl #16
00000000001f4760	eor	w10, w10, w11
00000000001f4764	orr	w9, w9, w10
00000000001f4768	cbz	w9, 0x1f4918
00000000001f476c	cmp	w8, #0x7
00000000001f4770	b.eq	0x1f4a0c
00000000001f4774	cmp	w8, #0x5
00000000001f4778	b.ne	0x1f4a38
00000000001f477c	ldur	w8, [x29, #-0x38]
00000000001f4780	mov	w9, #0x6954
00000000001f4784	movk	w9, #0x6c74, lsl #16
00000000001f4788	eor	w8, w8, w9
00000000001f478c	ldurb	w9, [x29, #-0x34]
00000000001f4790	mov	w10, #0x65
00000000001f4794	eor	w9, w9, w10
00000000001f4798	orr	w8, w8, w9
00000000001f479c	cbnz	w8, 0x1f4a38
00000000001f47a0	b	0x1f48b0
00000000001f47a4	ldur	x8, [x29, #-0x30]
00000000001f47a8	cmp	x8, #0x7
00000000001f47ac	b.ne	0x1f4808
00000000001f47b0	ldur	x8, [x29, #-0x38]
00000000001f47b4	ldr	w9, [x8]
00000000001f47b8	mov	w10, #0x6f43
00000000001f47bc	movk	w10, #0x6d6d, lsl #16
00000000001f47c0	eor	w9, w9, w10
00000000001f47c4	ldur	w10, [x8, #0x3]
00000000001f47c8	mov	w11, #0x616d
00000000001f47cc	movk	w11, #0x646e, lsl #16
00000000001f47d0	eor	w10, w10, w11
00000000001f47d4	orr	w9, w9, w10
00000000001f47d8	cbz	w9, 0x1f4854
00000000001f47dc	ldr	w9, [x8]
00000000001f47e0	mov	w10, #0x6f54
00000000001f47e4	movk	w10, #0x6c6f, lsl #16
00000000001f47e8	eor	w9, w9, w10
00000000001f47ec	ldur	w8, [x8, #0x3]
00000000001f47f0	mov	w10, #0x746c
00000000001f47f4	movk	w10, #0x7069, lsl #16
00000000001f47f8	eor	w8, w8, w10
00000000001f47fc	orr	w8, w9, w8
00000000001f4800	cbz	w8, 0x1f4918
00000000001f4804	ldur	x8, [x29, #-0x30]
00000000001f4808	cmp	x8, #0x5
00000000001f480c	b.ne	0x1f483c
00000000001f4810	ldur	x8, [x29, #-0x38]
00000000001f4814	ldr	w9, [x8]
00000000001f4818	mov	w10, #0x6954
00000000001f481c	movk	w10, #0x6c74, lsl #16
00000000001f4820	eor	w9, w9, w10
00000000001f4824	ldrb	w8, [x8, #0x4]
00000000001f4828	mov	w10, #0x65
00000000001f482c	eor	w8, w8, w10
00000000001f4830	orr	w8, w9, w8
00000000001f4834	cbz	w8, 0x1f48b0
00000000001f4838	ldur	x8, [x29, #-0x30]
00000000001f483c	cmp	x8, #0x7
00000000001f4840	b.ne	0x1f4a38
00000000001f4844	ldur	x8, [x29, #-0x38]
00000000001f4848	b	0x1f4a10
00000000001f484c	mov	w19, #0x0
00000000001f4850	b	0x1f4afc
00000000001f4854	ldr	x20, [x20]
00000000001f4858	adrp	x1, 1065 ; 0x61d000
00000000001f485c	add	x1, x1, #0xa39 ; literal pool for: "command"
00000000001f4860	add	x0, sp, #0x30
00000000001f4864	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001f4868	ldr	x8, [x20]
00000000001f486c	ldr	x9, [x8, #0x40]
00000000001f4870	add	x8, sp, #0x50
00000000001f4874	add	x1, sp, #0x30
00000000001f4878	mov	x0, x20
00000000001f487c	blr	x9
00000000001f4880	add	x0, x19, #0xc0
00000000001f4884	add	x1, sp, #0x50
00000000001f4888	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001f488c	ldrsb	w8, [sp, #0x67]
00000000001f4890	tbz	w8, #0x1f, 0x1f489c
00000000001f4894	ldr	x0, [sp, #0x50]
00000000001f4898	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f489c	ldrsb	w8, [sp, #0x47]
00000000001f48a0	tbz	w8, #0x1f, 0x1f4ae8
00000000001f48a4	ldr	x0, [sp, #0x30]
00000000001f48a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f48ac	b	0x1f4ae8
00000000001f48b0	add	x8, sp, #0x20
00000000001f48b4	mov	x0, x20
00000000001f48b8	bl	__ZN14ToolbarContext5Title7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000001f48bc	ldr	x0, [sp, #0x20]
00000000001f48c0	cbz	x0, 0x1f4adc
00000000001f48c4	ldr	x8, [x0]
00000000001f48c8	ldr	x8, [x8, #0x28]
00000000001f48cc	blr	x8
00000000001f48d0	str	x0, [sp, #0x50]
00000000001f48d4	ldr	x8, [x19]
00000000001f48d8	ldr	x8, [x8, #0x40]
00000000001f48dc	add	x1, sp, #0x50
00000000001f48e0	mov	x0, x19
00000000001f48e4	blr	x8
00000000001f48e8	adrp	x1, 1072 ; 0x624000
00000000001f48ec	add	x1, x1, #0x32a ; literal pool for: "localizationName"
00000000001f48f0	add	x0, sp, #0x50
00000000001f48f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001f48f8	ldr	x8, [sp, #0x20]
00000000001f48fc	ldrsb	w9, [x8, #0x87]
00000000001f4900	tbnz	w9, #0x1f, 0x1f4954
00000000001f4904	ldr	q0, [x8, #0x70]!
00000000001f4908	str	q0, [sp, #0x30]
00000000001f490c	ldr	x8, [x8, #0x10]
00000000001f4910	str	x8, [sp, #0x40]
00000000001f4914	b	0x1f4960
00000000001f4918	add	x21, sp, #0x30
00000000001f491c	add	x8, sp, #0x30
00000000001f4920	mov	x0, x20
00000000001f4924	bl	__ZN14ToolbarContext7Tooltip7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000001f4928	add	x8, sp, #0x50
00000000001f492c	add	x0, x8, #0x8
00000000001f4930	add	x20, x21, #0x8
00000000001f4934	ldp	x8, x9, [sp, #0x30]
00000000001f4938	stp	xzr, xzr, [sp, #0x30]
00000000001f493c	ldp	x10, x11, [x19, #0x160]
00000000001f4940	stp	x8, x9, [x19, #0x160]
00000000001f4944	stp	x10, x11, [sp, #0x50]
00000000001f4948	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f494c	mov	x0, x20
00000000001f4950	b	0x1f4ae4
00000000001f4954	ldp	x1, x2, [x8, #0x70]
00000000001f4958	add	x0, sp, #0x30
00000000001f495c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001f4960	ldr	x8, [x19]
00000000001f4964	ldr	x8, [x8, #0x18]
00000000001f4968	add	x1, sp, #0x50
00000000001f496c	add	x2, sp, #0x30
00000000001f4970	mov	x0, x19
00000000001f4974	blr	x8
00000000001f4978	ldrsb	w8, [sp, #0x47]
00000000001f497c	tbz	w8, #0x1f, 0x1f4988
00000000001f4980	ldr	x0, [sp, #0x30]
00000000001f4984	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f4988	ldrsb	w8, [sp, #0x67]
00000000001f498c	tbz	w8, #0x1f, 0x1f4998
00000000001f4990	ldr	x0, [sp, #0x50]
00000000001f4994	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f4998	ldr	x8, [sp, #0x20]
00000000001f499c	ldr	w20, [x8, #0x88]
00000000001f49a0	cbz	w20, 0x1f4adc
00000000001f49a4	mov	x0, x20
00000000001f49a8	bl	__ZN14ToolbarContext17StatusBroadcaster14SGetSourceTypeEj
00000000001f49ac	cmp	w0, #0x2
00000000001f49b0	b.eq	0x1f49e0
00000000001f49b4	mov	x0, x19
00000000001f49b8	mov	x1, x20
00000000001f49bc	bl	__ZN14ToolbarContext16UserViewableText15SetDataSourceIDEj
00000000001f49c0	mov	x0, x20
00000000001f49c4	bl	__ZN14ToolbarContext17StatusBroadcaster17SGetSourcedStringEj
00000000001f49c8	str	x0, [sp, #0x50]
00000000001f49cc	ldr	x8, [x19]
00000000001f49d0	ldr	x8, [x8, #0x40]
00000000001f49d4	add	x1, sp, #0x50
00000000001f49d8	mov	x0, x19
00000000001f49dc	blr	x8
00000000001f49e0	add	x1, x19, #0x38
00000000001f49e4	mov	x0, x20
00000000001f49e8	bl	__ZN14ToolbarContext17StatusBroadcaster17SRegisterListenerEjPNS_14StatusListenerE
00000000001f49ec	ldr	x8, [sp, #0x20]
00000000001f49f0	ldrsb	w9, [x8, #0xa7]
00000000001f49f4	tbnz	w9, #0x1f, 0x1f4a70
00000000001f49f8	ldr	q0, [x8, #0x90]!
00000000001f49fc	str	q0, [sp, #0x50]
00000000001f4a00	ldr	x8, [x8, #0x10]
00000000001f4a04	str	x8, [sp, #0x60]
00000000001f4a08	b	0x1f4a7c
00000000001f4a0c	sub	x8, x29, #0x38
00000000001f4a10	ldr	w9, [x8]
00000000001f4a14	mov	w10, #0x7247
00000000001f4a18	movk	w10, #0x7061, lsl #16
00000000001f4a1c	eor	w9, w9, w10
00000000001f4a20	ldur	w8, [x8, #0x3]
00000000001f4a24	mov	w10, #0x6870
00000000001f4a28	movk	w10, #0x6369, lsl #16
00000000001f4a2c	eor	w8, w8, w10
00000000001f4a30	orr	w8, w9, w8
00000000001f4a34	cbz	w8, 0x1f4a40
00000000001f4a38	mov	w19, #0x0
00000000001f4a3c	b	0x1f4aec
00000000001f4a40	add	x8, sp, #0x20
00000000001f4a44	mov	x0, x20
00000000001f4a48	bl	__ZN14ToolbarContext7Graphic7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000001f4a4c	ldr	x8, [sp, #0x20]
00000000001f4a50	cbz	x8, 0x1f4adc
00000000001f4a54	ldrsb	w9, [x8, #0x8f]
00000000001f4a58	tbnz	w9, #0x1f, 0x1f4b14
00000000001f4a5c	ldr	q0, [x8, #0x78]!
00000000001f4a60	str	q0, [sp, #0x30]
00000000001f4a64	ldr	x8, [x8, #0x10]
00000000001f4a68	str	x8, [sp, #0x40]
00000000001f4a6c	b	0x1f4b20
00000000001f4a70	ldp	x1, x2, [x8, #0x90]
00000000001f4a74	add	x0, sp, #0x50
00000000001f4a78	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001f4a7c	ldrsb	w8, [sp, #0x67]
00000000001f4a80	tbnz	w8, #0x1f, 0x1f4a9c
00000000001f4a84	cbz	w8, 0x1f4adc
00000000001f4a88	ldr	q0, [sp, #0x50]
00000000001f4a8c	str	q0, [sp]
00000000001f4a90	ldr	x8, [sp, #0x60]
00000000001f4a94	str	x8, [sp, #0x10]
00000000001f4a98	b	0x1f4ab0
00000000001f4a9c	ldr	x2, [sp, #0x58]
00000000001f4aa0	cbz	x2, 0x1f4acc
00000000001f4aa4	ldr	x1, [sp, #0x50]
; ... (truncated 108 instructions)
```

### `ToolbarContext::CommandSet::SLoadCommands(boost::shared_ptr<LiteXMLNode> const&, boost::shared_ptr<MacFileReference> const&)`

- **符号原名**：`__ZN14ToolbarContext10CommandSet13SLoadCommandsERKN5boost10shared_ptrI11LiteXMLNodeEERKNS2_I16MacFileReferenceEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：355 行

```asm
00000000001c645c	sub	sp, sp, #0x190
00000000001c6460	stp	x28, x27, [sp, #0x130]
00000000001c6464	stp	x26, x25, [sp, #0x140]
00000000001c6468	stp	x24, x23, [sp, #0x150]
00000000001c646c	stp	x22, x21, [sp, #0x160]
00000000001c6470	stp	x20, x19, [sp, #0x170]
00000000001c6474	stp	x29, x30, [sp, #0x180]
00000000001c6478	add	x29, sp, #0x180
00000000001c647c	mov	x19, x0
00000000001c6480	ldr	x0, [x0]
00000000001c6484	ldr	x8, [x0]
00000000001c6488	ldr	x9, [x8, #0x28]
00000000001c648c	sub	x8, x29, #0x80
00000000001c6490	blr	x9
00000000001c6494	ldursb	w8, [x29, #-0x69]
00000000001c6498	tbnz	w8, #0x1f, 0x1c64ac
00000000001c649c	cmp	w8, #0xa
00000000001c64a0	b.ne	0x1c64f8
00000000001c64a4	sub	x9, x29, #0x80
00000000001c64a8	b	0x1c64bc
00000000001c64ac	ldur	x9, [x29, #-0x78]
00000000001c64b0	cmp	x9, #0xa
00000000001c64b4	b.ne	0x1c6500
00000000001c64b8	ldur	x9, [x29, #-0x80]
00000000001c64bc	ldr	x10, [x9]
00000000001c64c0	mov	x11, #0x6f43
00000000001c64c4	movk	x11, #0x6d6d, lsl #16
00000000001c64c8	movk	x11, #0x6e61, lsl #32
00000000001c64cc	movk	x11, #0x5364, lsl #48
00000000001c64d0	eor	x10, x10, x11
00000000001c64d4	ldrh	w9, [x9, #0x8]
00000000001c64d8	mov	w11, #0x7465
00000000001c64dc	eor	x9, x9, x11
00000000001c64e0	orr	x9, x10, x9
00000000001c64e4	cmp	x9, #0x0
00000000001c64e8	cset	w21, eq
00000000001c64ec	cbz	x9, 0x1c6508
00000000001c64f0	tbz	w8, #0x7, 0x1c68a4
00000000001c64f4	b	0x1c689c
00000000001c64f8	mov	w21, #0x0
00000000001c64fc	b	0x1c68a4
00000000001c6500	mov	w21, #0x0
00000000001c6504	b	0x1c689c
00000000001c6508	sub	x8, x29, #0x90
00000000001c650c	mov	x0, x19
00000000001c6510	bl	__ZN14ToolbarContext10CommandSet7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000001c6514	mov	w0, #0x32
00000000001c6518	bl	__Z18IsFeatureAvailable7Feature
00000000001c651c	cbz	w0, 0x1c6888
00000000001c6520	stp	xzr, xzr, [x29, #-0xa8]
00000000001c6524	stur	xzr, [x29, #-0x98]
00000000001c6528	ldur	x8, [x29, #-0x90]
00000000001c652c	ldr	x25, [x8, #0x38]
00000000001c6530	add	x8, x8, #0x40
00000000001c6534	cmp	x25, x8
00000000001c6538	b.eq	0x1c6870
00000000001c653c	add	x28, sp, #0x98
00000000001c6540	sub	x8, x29, #0xb8
00000000001c6544	add	x19, x8, #0x8
00000000001c6548	add	x8, sp, #0xb8
00000000001c654c	add	x20, x8, #0x8
00000000001c6550	add	x8, sp, #0x30
00000000001c6554	adrp	x22, 1111 ; 0x61d000
00000000001c6558	add	x22, x22, #0xab5 ; literal pool for: "MajorTool"
00000000001c655c	add	x23, x8, #0x10
00000000001c6560	adrp	x24, 1290 ; 0x6d0000
00000000001c6564	add	x24, x24, #0x9b0
00000000001c6568	mov	w26, #0x1
00000000001c656c	ldp	x0, x8, [x25, #0x38]
00000000001c6570	stp	x0, x8, [x29, #-0xb8]
00000000001c6574	cbz	x8, 0x1c6580
00000000001c6578	add	x8, x8, #0x8
00000000001c657c	ldadd	w26, w8, [x8]
00000000001c6580	cbz	x0, 0x1c6828
00000000001c6584	ldr	x8, [x0]
00000000001c6588	ldr	x8, [x8, #0x30]
00000000001c658c	blr	x8
00000000001c6590	ldp	x27, x8, [x0]
00000000001c6594	stp	x27, x8, [sp, #0xb8]
00000000001c6598	cbz	x8, 0x1c65a4
00000000001c659c	add	x8, x8, #0x8
00000000001c65a0	ldadd	w26, w8, [x8]
00000000001c65a4	cbz	x27, 0x1c6820
00000000001c65a8	add	x0, sp, #0x30
00000000001c65ac	mov	x1, x22
00000000001c65b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001c65b4	ldr	x8, [x27]
00000000001c65b8	ldr	x8, [x8, #0x10]
00000000001c65bc	add	x1, sp, #0x30
00000000001c65c0	mov	x0, x27
00000000001c65c4	blr	x8
00000000001c65c8	mov	x27, x0
00000000001c65cc	ldrsb	w8, [sp, #0x47]
00000000001c65d0	tbz	w8, #0x1f, 0x1c65dc
00000000001c65d4	ldr	x0, [sp, #0x30]
00000000001c65d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c65dc	str	x27, [sp, #0xb0]
00000000001c65e0	cbz	x27, 0x1c6820
00000000001c65e4	mov	x0, x27
00000000001c65e8	bl	0x572950 ; symbol stub for: _CFStringGetLength
00000000001c65ec	cbz	x0, 0x1c6820
00000000001c65f0	add	x8, sp, #0x98
00000000001c65f4	add	x0, sp, #0xb0
00000000001c65f8	bl	__Z20StringFromUserStringRKPK10__CFString
00000000001c65fc	ldrsb	w8, [sp, #0xaf]
00000000001c6600	tbnz	w8, #0x1f, 0x1c6618
00000000001c6604	ldr	q0, [x28]
00000000001c6608	str	q0, [sp, #0x80]
00000000001c660c	ldr	x8, [sp, #0xa8]
00000000001c6610	str	x8, [sp, #0x90]
00000000001c6614	b	0x1c6624
00000000001c6618	ldp	x1, x2, [sp, #0x98]
00000000001c661c	add	x0, sp, #0x80
00000000001c6620	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001c6624	add	x0, sp, #0x80
00000000001c6628	bl	__ZL16StringToToolTypeNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001c662c	mov	x27, x0
00000000001c6630	ldrsb	w8, [sp, #0x97]
00000000001c6634	tbz	w8, #0x1f, 0x1c6640
00000000001c6638	ldr	x0, [sp, #0x80]
00000000001c663c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c6640	cmp	w27, #0x2d
00000000001c6644	b.eq	0x1c6810
00000000001c6648	ldrsb	w8, [x25, #0x37]
00000000001c664c	tbnz	w8, #0x1f, 0x1c6668
00000000001c6650	add	x8, x25, #0x20
00000000001c6654	ldr	q0, [x8]
00000000001c6658	str	q0, [sp, #0x60]
00000000001c665c	ldr	x8, [x8, #0x10]
00000000001c6660	str	x8, [sp, #0x70]
00000000001c6664	b	0x1c6674
00000000001c6668	ldp	x1, x2, [x25, #0x20]
00000000001c666c	add	x0, sp, #0x60
00000000001c6670	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001c6674	add	x1, sp, #0x60
00000000001c6678	mov	x0, x24
00000000001c667c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEtEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000001c6680	adrp	x8, 1290 ; 0x6d0000
00000000001c6684	add	x8, x8, #0x9b8
00000000001c6688	cmp	x0, x8
00000000001c668c	b.eq	0x1c6698
00000000001c6690	ldrh	w27, [x0, #0x38]
00000000001c6694	b	0x1c66d0
00000000001c6698	adrp	x9, 1285 ; 0x6cb000
00000000001c669c	ldrh	w27, [x9, #0x308]
00000000001c66a0	add	w8, w27, #0x1
00000000001c66a4	strh	w8, [x9, #0x308]
00000000001c66a8	add	x8, sp, #0x60
00000000001c66ac	str	x8, [sp, #0x18]
00000000001c66b0	add	x1, sp, #0x60
00000000001c66b4	add	x3, sp, #0x18
00000000001c66b8	sub	x4, x29, #0x68
00000000001c66bc	mov	x0, x24
00000000001c66c0	adrp	x2, 1204 ; 0x67a000
00000000001c66c4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001c66c8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEtEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000001c66cc	strh	w27, [x0, #0x38]
00000000001c66d0	add	x0, sp, #0x18
00000000001c66d4	adrp	x1, 1102 ; 0x614000
00000000001c66d8	add	x1, x1, #0xcff ; literal pool for: ""
00000000001c66dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001c66e0	str	xzr, [sp, #0x30]
00000000001c66e4	strh	wzr, [sp, #0x38]
00000000001c66e8	str	wzr, [sp, #0x3c]
00000000001c66ec	ldrsb	w8, [sp, #0x2f]
00000000001c66f0	tbnz	w8, #0x1f, 0x1c670c
00000000001c66f4	ldur	q0, [sp, #0x18]
00000000001c66f8	str	q0, [x23]
00000000001c66fc	ldr	x8, [sp, #0x28]
00000000001c6700	str	x8, [x23, #0x10]
00000000001c6704	strh	wzr, [sp, #0x58]
00000000001c6708	b	0x1c672c
00000000001c670c	ldp	x1, x2, [sp, #0x18]
00000000001c6710	mov	x0, x23
00000000001c6714	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001c6718	ldrsb	w8, [sp, #0x2f]
00000000001c671c	strh	wzr, [sp, #0x58]
00000000001c6720	tbz	w8, #0x1f, 0x1c672c
00000000001c6724	ldr	x0, [sp, #0x18]
00000000001c6728	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c672c	str	wzr, [sp, #0x3c]
00000000001c6730	str	wzr, [sp, #0x30]
00000000001c6734	ldrsb	w8, [sp, #0xaf]
00000000001c6738	tbnz	w8, #0x1f, 0x1c6750
00000000001c673c	ldr	q0, [x28]
00000000001c6740	str	q0, [sp]
00000000001c6744	ldr	x8, [sp, #0xa8]
00000000001c6748	str	x8, [sp, #0x10]
00000000001c674c	b	0x1c675c
00000000001c6750	ldp	x1, x2, [sp, #0x98]
00000000001c6754	mov	x0, sp
00000000001c6758	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001c675c	mov	x0, sp
00000000001c6760	bl	__ZL16StringToToolTypeNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001c6764	str	w0, [sp, #0x34]
00000000001c6768	ldrsb	w8, [sp, #0x17]
00000000001c676c	tbz	w8, #0x1f, 0x1c6778
00000000001c6770	ldr	x0, [sp]
00000000001c6774	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c6778	strh	w27, [sp, #0x38]
00000000001c677c	add	x1, sp, #0x60
00000000001c6780	mov	x0, x23
00000000001c6784	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001c6788	ldur	x0, [x29, #-0xb8]
00000000001c678c	bl	__ZNK14ToolbarContext10XMLCommand16GetCommandNumberEv
00000000001c6790	strh	w0, [sp, #0x58]
00000000001c6794	ldp	x27, x8, [x29, #-0xa0]
00000000001c6798	cmp	x27, x8
00000000001c679c	b.eq	0x1c67c8
00000000001c67a0	ldr	q0, [sp, #0x30]
00000000001c67a4	str	q0, [x27]
00000000001c67a8	add	x0, x27, #0x10
00000000001c67ac	ldrsb	w8, [sp, #0x57]
00000000001c67b0	tbnz	w8, #0x1f, 0x1c67d8
00000000001c67b4	ldr	q0, [x23]
00000000001c67b8	ldr	x8, [x23, #0x10]
00000000001c67bc	str	x8, [x0, #0x10]
00000000001c67c0	str	q0, [x0]
00000000001c67c4	b	0x1c67e0
00000000001c67c8	sub	x0, x29, #0xa8
00000000001c67cc	add	x1, sp, #0x30
00000000001c67d0	bl	__ZNSt3__16vectorIN11XMLToolbars14ToolDefinitionENS_9allocatorIS2_EEE21__push_back_slow_pathIRKS2_EEvOT_
00000000001c67d4	b	0x1c67f0
00000000001c67d8	ldp	x1, x2, [sp, #0x40]
00000000001c67dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001c67e0	ldrh	w8, [sp, #0x58]
00000000001c67e4	strh	w8, [x27, #0x28]
00000000001c67e8	add	x8, x27, #0x30
00000000001c67ec	stur	x8, [x29, #-0xa0]
00000000001c67f0	ldrsb	w8, [sp, #0x57]
00000000001c67f4	tbz	w8, #0x1f, 0x1c6800
00000000001c67f8	ldr	x0, [sp, #0x40]
00000000001c67fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c6800	ldrsb	w8, [sp, #0x77]
00000000001c6804	tbz	w8, #0x1f, 0x1c6810
00000000001c6808	ldr	x0, [sp, #0x60]
00000000001c680c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c6810	ldrsb	w8, [sp, #0xaf]
00000000001c6814	tbz	w8, #0x1f, 0x1c6820
00000000001c6818	ldr	x0, [sp, #0x98]
00000000001c681c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c6820	mov	x0, x20
00000000001c6824	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c6828	mov	x0, x19
00000000001c682c	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c6830	ldr	x9, [x25, #0x8]
00000000001c6834	cbz	x9, 0x1c6848
00000000001c6838	mov	x8, x9
00000000001c683c	ldr	x9, [x9]
00000000001c6840	cbnz	x9, 0x1c6838
; ... (truncated 105 instructions)
```

### `ToolbarContext::TextMenuItem::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14ToolbarContext12TextMenuItem11SetPropertyERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：329 行

```asm
00000000001f3dec	sub	sp, sp, #0x80
00000000001f3df0	stp	x28, x27, [sp, #0x20]
00000000001f3df4	stp	x26, x25, [sp, #0x30]
00000000001f3df8	stp	x24, x23, [sp, #0x40]
00000000001f3dfc	stp	x22, x21, [sp, #0x50]
00000000001f3e00	stp	x20, x19, [sp, #0x60]
00000000001f3e04	stp	x29, x30, [sp, #0x70]
00000000001f3e08	add	x29, sp, #0x70
00000000001f3e0c	mov	x20, x2
00000000001f3e10	mov	x21, x1
00000000001f3e14	mov	x19, x0
00000000001f3e18	bl	__ZN14ToolbarContext16UserViewableText11SetPropertyERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_
00000000001f3e1c	tbnz	w0, #0x0, 0x1f42ac
00000000001f3e20	ldrsb	w8, [x21, #0x17]
00000000001f3e24	tbnz	w8, #0x1f, 0x1f3e90
00000000001f3e28	and	w8, w8, #0xff
00000000001f3e2c	sub	w9, w8, #0x8
00000000001f3e30	cmp	w9, #0x7
00000000001f3e34	b.hi	0x1f409c
00000000001f3e38	adrp	x10, 925 ; 0x590000
00000000001f3e3c	add	x10, x10, #0xac5
00000000001f3e40	adr	x11, #20
00000000001f3e44	ldrb	w12, [x10, x9]
00000000001f3e48	add	x11, x11, x12, lsl #2
00000000001f3e4c	mov	x9, x21
00000000001f3e50	br	x11
00000000001f3e54	ldr	x9, [x21]
00000000001f3e58	mov	x10, #0x7369
00000000001f3e5c	movk	x10, #0x6553, lsl #16
00000000001f3e60	movk	x10, #0x6170, lsl #32
00000000001f3e64	movk	x10, #0x6172, lsl #48
00000000001f3e68	eor	x9, x9, x10
00000000001f3e6c	ldur	x10, [x21, #0x3]
00000000001f3e70	mov	x11, #0x7065
00000000001f3e74	movk	x11, #0x7261, lsl #16
00000000001f3e78	movk	x11, #0x7461, lsl #32
00000000001f3e7c	movk	x11, #0x726f, lsl #48
00000000001f3e80	eor	x10, x10, x11
00000000001f3e84	orr	x9, x9, x10
00000000001f3e88	cbnz	x9, 0x1f4034
00000000001f3e8c	b	0x1f4288
00000000001f3e90	ldr	x8, [x21, #0x8]
00000000001f3e94	cmp	x8, #0xb
00000000001f3e98	b.eq	0x1f3ee8
00000000001f3e9c	cmp	x8, #0xe
00000000001f3ea0	b.ne	0x1f3f28
00000000001f3ea4	ldr	x9, [x21]
00000000001f3ea8	ldr	x10, [x9]
00000000001f3eac	mov	x11, #0x6873
00000000001f3eb0	movk	x11, #0x7261, lsl #16
00000000001f3eb4	movk	x11, #0x6465, lsl #32
00000000001f3eb8	movk	x11, #0x654d, lsl #48
00000000001f3ebc	eor	x10, x10, x11
00000000001f3ec0	ldur	x9, [x9, #0x6]
00000000001f3ec4	mov	x11, #0x654d
00000000001f3ec8	movk	x11, #0x756e, lsl #16
00000000001f3ecc	movk	x11, #0x7449, lsl #32
00000000001f3ed0	movk	x11, #0x6d65, lsl #48
00000000001f3ed4	eor	x9, x9, x11
00000000001f3ed8	orr	x9, x10, x9
00000000001f3edc	cbz	x9, 0x1f3ff4
00000000001f3ee0	cmp	x8, #0xb
00000000001f3ee4	b.ne	0x1f3f28
00000000001f3ee8	ldr	x8, [x21]
00000000001f3eec	ldr	x9, [x8]
00000000001f3ef0	mov	x10, #0x7369
00000000001f3ef4	movk	x10, #0x6553, lsl #16
00000000001f3ef8	movk	x10, #0x6170, lsl #32
00000000001f3efc	movk	x10, #0x6172, lsl #48
00000000001f3f00	eor	x9, x9, x10
00000000001f3f04	ldur	x8, [x8, #0x3]
00000000001f3f08	mov	x10, #0x7065
00000000001f3f0c	movk	x10, #0x7261, lsl #16
00000000001f3f10	movk	x10, #0x7461, lsl #32
00000000001f3f14	movk	x10, #0x726f, lsl #48
00000000001f3f18	eor	x8, x8, x10
00000000001f3f1c	orr	x8, x9, x8
00000000001f3f20	cbz	x8, 0x1f4288
00000000001f3f24	ldr	x8, [x21, #0x8]
00000000001f3f28	cmp	x8, #0xf
00000000001f3f2c	b.ne	0x1f3f70
00000000001f3f30	ldr	x8, [x21]
00000000001f3f34	ldr	x9, [x8]
00000000001f3f38	mov	x10, #0x7073
00000000001f3f3c	movk	x10, #0x6365, lsl #16
00000000001f3f40	movk	x10, #0x6169, lsl #32
00000000001f3f44	movk	x10, #0x4c6c, lsl #48
00000000001f3f48	eor	x9, x9, x10
00000000001f3f4c	ldur	x8, [x8, #0x7]
00000000001f3f50	mov	x10, #0x6f4c
00000000001f3f54	movk	x10, #0x6163, lsl #16
00000000001f3f58	movk	x10, #0x6974, lsl #32
00000000001f3f5c	movk	x10, #0x6e6f, lsl #48
00000000001f3f60	eor	x8, x8, x10
00000000001f3f64	orr	x8, x9, x8
00000000001f3f68	cbz	x8, 0x1f42a0
00000000001f3f6c	ldr	x8, [x21, #0x8]
00000000001f3f70	cmp	x8, #0x9
00000000001f3f74	b.ne	0x1f3fac
00000000001f3f78	ldr	x8, [x21]
00000000001f3f7c	ldr	x9, [x8]
00000000001f3f80	mov	x10, #0x7573
00000000001f3f84	movk	x10, #0x4d62, lsl #16
00000000001f3f88	movk	x10, #0x6e65, lsl #32
00000000001f3f8c	movk	x10, #0x4975, lsl #48
00000000001f3f90	eor	x9, x9, x10
00000000001f3f94	ldrb	w8, [x8, #0x8]
00000000001f3f98	mov	w10, #0x44
00000000001f3f9c	eor	x8, x8, x10
00000000001f3fa0	orr	x8, x9, x8
00000000001f3fa4	cbz	x8, 0x1f4298
00000000001f3fa8	ldr	x8, [x21, #0x8]
00000000001f3fac	cmp	x8, #0x8
00000000001f3fb0	b.ne	0x1f409c
00000000001f3fb4	ldr	x9, [x21]
00000000001f3fb8	b	0x1f4080
00000000001f3fbc	ldr	x8, [x21]
00000000001f3fc0	mov	x9, #0x6873
00000000001f3fc4	movk	x9, #0x7261, lsl #16
00000000001f3fc8	movk	x9, #0x6465, lsl #32
00000000001f3fcc	movk	x9, #0x654d, lsl #48
00000000001f3fd0	eor	x8, x8, x9
00000000001f3fd4	ldur	x9, [x21, #0x6]
00000000001f3fd8	mov	x10, #0x654d
00000000001f3fdc	movk	x10, #0x756e, lsl #16
00000000001f3fe0	movk	x10, #0x7449, lsl #32
00000000001f3fe4	movk	x10, #0x6d65, lsl #48
00000000001f3fe8	eor	x9, x9, x10
00000000001f3fec	orr	x8, x8, x9
00000000001f3ff0	cbnz	x8, 0x1f409c
00000000001f3ff4	add	x0, x19, #0xa8
00000000001f3ff8	b	0x1f42a4
00000000001f3ffc	ldr	x9, [x21]
00000000001f4000	mov	x10, #0x7073
00000000001f4004	movk	x10, #0x6365, lsl #16
00000000001f4008	movk	x10, #0x6169, lsl #32
00000000001f400c	movk	x10, #0x4c6c, lsl #48
00000000001f4010	eor	x9, x9, x10
00000000001f4014	ldur	x10, [x21, #0x7]
00000000001f4018	mov	x11, #0x6f4c
00000000001f401c	movk	x11, #0x6163, lsl #16
00000000001f4020	movk	x11, #0x6974, lsl #32
00000000001f4024	movk	x11, #0x6e6f, lsl #48
00000000001f4028	eor	x10, x10, x11
00000000001f402c	orr	x9, x9, x10
00000000001f4030	cbz	x9, 0x1f42a0
00000000001f4034	mov	x9, x21
00000000001f4038	cmp	w8, #0x8
00000000001f403c	b.eq	0x1f4080
00000000001f4040	cmp	w8, #0x9
00000000001f4044	b.ne	0x1f409c
00000000001f4048	ldr	x9, [x21]
00000000001f404c	mov	x10, #0x7573
00000000001f4050	movk	x10, #0x4d62, lsl #16
00000000001f4054	movk	x10, #0x6e65, lsl #32
00000000001f4058	movk	x10, #0x4975, lsl #48
00000000001f405c	eor	x9, x9, x10
00000000001f4060	ldrb	w10, [x21, #0x8]
00000000001f4064	mov	w11, #0x44
00000000001f4068	eor	x10, x10, x11
00000000001f406c	orr	x9, x9, x10
00000000001f4070	cbz	x9, 0x1f4298
00000000001f4074	mov	x9, x21
00000000001f4078	cmp	w8, #0x8
00000000001f407c	b.ne	0x1f409c
00000000001f4080	ldr	x8, [x9]
00000000001f4084	mov	x9, #0x6977
00000000001f4088	movk	x9, #0x646e, lsl #16
00000000001f408c	movk	x9, #0x776f, lsl #32
00000000001f4090	movk	x9, #0x4449, lsl #48
00000000001f4094	cmp	x8, x9
00000000001f4098	b.eq	0x1f4280
00000000001f409c	adrp	x1, 1072 ; 0x624000
00000000001f40a0	add	x1, x1, #0x2c6 ; literal pool for: "imageSource"
00000000001f40a4	mov	x0, x21
00000000001f40a8	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000001f40ac	cbz	w0, 0x1f40b8
00000000001f40b0	add	x0, x19, #0x120
00000000001f40b4	b	0x1f42a4
00000000001f40b8	adrp	x1, 1065 ; 0x61d000
00000000001f40bc	add	x1, x1, #0xa6f ; literal pool for: "platformSpecific"
00000000001f40c0	mov	x0, x21
00000000001f40c4	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000001f40c8	cbz	w0, 0x1f40e8
00000000001f40cc	adrp	x0, 1072 ; 0x624000
00000000001f40d0	add	x0, x0, #0x2d2 ; literal pool for: "Windows"
00000000001f40d4	mov	x1, x20
00000000001f40d8	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbPKT_RKNS_12basic_stringIS5_T0_T1_EE
00000000001f40dc	cbz	w0, 0x1f42ac
00000000001f40e0	strb	wzr, [x19, #0x151]
00000000001f40e4	b	0x1f42ac
00000000001f40e8	adrp	x1, 1072 ; 0x624000
00000000001f40ec	add	x1, x1, #0x2da ; literal pool for: "textStyle"
00000000001f40f0	mov	x0, x21
00000000001f40f4	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000001f40f8	cbz	w0, 0x1f42d0
00000000001f40fc	stp	xzr, xzr, [sp]
00000000001f4100	str	xzr, [sp, #0x10]
00000000001f4104	adrp	x2, 1072 ; 0x624000
00000000001f4108	add	x2, x2, #0x2e4 ; literal pool for: " \t\n"
00000000001f410c	mov	x21, sp
00000000001f4110	mov	x0, sp
00000000001f4114	mov	x1, x20
00000000001f4118	bl	__ZN5boost9stringtokINSt3__16vectorINS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEENS6_IS8_EEEEEEvRT_RKS8_PKc
00000000001f411c	str	wzr, [x19, #0x154]
00000000001f4120	ldp	x20, x8, [sp]
00000000001f4124	cmp	x20, x8
00000000001f4128	b.eq	0x1f426c
00000000001f412c	mov	w25, #0x6c50
00000000001f4130	movk	w25, #0x6961, lsl #16
00000000001f4134	mov	w26, #0x6e
00000000001f4138	mov	w27, #0x7449
00000000001f413c	movk	w27, #0x6c61, lsl #16
00000000001f4140	mov	w28, #0x6369
00000000001f4144	adrp	x21, 1072 ; 0x624000
00000000001f4148	add	x21, x21, #0x2f5 ; literal pool for: "Underlined"
00000000001f414c	adrp	x22, 1072 ; 0x624000
00000000001f4150	add	x22, x22, #0x300 ; literal pool for: "Bold"
00000000001f4154	adrp	x23, 1072 ; 0x624000
00000000001f4158	add	x23, x23, #0x305 ; literal pool for: "Shadowed"
00000000001f415c	adrp	x24, 1072 ; 0x624000
00000000001f4160	add	x24, x24, #0x30e ; literal pool for: "Outlined"
00000000001f4164	ldrsb	w8, [x20, #0x17]
00000000001f4168	tbnz	w8, #0x1f, 0x1f4188
00000000001f416c	and	w9, w8, #0xff
00000000001f4170	cmp	w9, #0x5
00000000001f4174	b.eq	0x1f41dc
00000000001f4178	mov	x8, x20
00000000001f417c	cmp	w9, #0x6
00000000001f4180	b.eq	0x1f41bc
00000000001f4184	b	0x1f41f4
00000000001f4188	ldr	x8, [x20, #0x8]
00000000001f418c	cmp	x8, #0x5
00000000001f4190	b.ne	0x1f41b0
00000000001f4194	ldr	x9, [x20]
00000000001f4198	ldr	w10, [x9]
00000000001f419c	eor	w10, w10, w25
00000000001f41a0	ldrb	w9, [x9, #0x4]
00000000001f41a4	eor	w9, w9, w26
00000000001f41a8	orr	w9, w10, w9
00000000001f41ac	cbz	w9, 0x1f425c
00000000001f41b0	cmp	x8, #0x6
00000000001f41b4	b.ne	0x1f41f4
00000000001f41b8	ldr	x8, [x20]
00000000001f41bc	ldr	w9, [x8]
00000000001f41c0	eor	w9, w9, w27
00000000001f41c4	ldrh	w8, [x8, #0x4]
00000000001f41c8	eor	w8, w8, w28
00000000001f41cc	orr	w8, w9, w8
00000000001f41d0	cbnz	w8, 0x1f41f4
; ... (truncated 79 instructions)
```

### `ToolbarContext::XMLMenu::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14ToolbarContext7XMLMenu11SetPropertyERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：259 行

```asm
00000000001f52c8	stp	x22, x21, [sp, #-0x30]!
00000000001f52cc	stp	x20, x19, [sp, #0x10]
00000000001f52d0	stp	x29, x30, [sp, #0x20]
00000000001f52d4	add	x29, sp, #0x20
00000000001f52d8	mov	x20, x2
00000000001f52dc	mov	x21, x1
00000000001f52e0	mov	x19, x0
00000000001f52e4	bl	__ZN14XMLBasedObject11SetPropertyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000001f52e8	tbz	w0, #0x0, 0x1f52f4
00000000001f52ec	mov	w0, #0x1
00000000001f52f0	b	0x1f54cc
00000000001f52f4	ldrsb	w8, [x21, #0x17]
00000000001f52f8	tbnz	w8, #0x1f, 0x1f534c
00000000001f52fc	mov	w0, #0x0
00000000001f5300	and	w8, w8, #0xff
00000000001f5304	cmp	w8, #0xb
00000000001f5308	b.gt	0x1f5414
00000000001f530c	cmp	w8, #0x5
00000000001f5310	b.eq	0x1f546c
00000000001f5314	cmp	w8, #0xa
00000000001f5318	b.ne	0x1f54cc
00000000001f531c	ldr	x8, [x21]
00000000001f5320	mov	x9, #0x6873
00000000001f5324	movk	x9, #0x7261, lsl #16
00000000001f5328	movk	x9, #0x6465, lsl #32
00000000001f532c	movk	x9, #0x654d, lsl #48
00000000001f5330	eor	x8, x8, x9
00000000001f5334	ldrh	w9, [x21, #0x8]
00000000001f5338	mov	w10, #0x756e
00000000001f533c	eor	x9, x9, x10
00000000001f5340	orr	x8, x8, x9
00000000001f5344	cbnz	x8, 0x1f54c8
00000000001f5348	b	0x1f54dc
00000000001f534c	ldr	x8, [x21, #0x8]
00000000001f5350	cmp	x8, #0x5
00000000001f5354	b.eq	0x1f539c
00000000001f5358	cmp	x8, #0xc
00000000001f535c	b.ne	0x1f53c8
00000000001f5360	ldr	x9, [x21]
00000000001f5364	ldr	x10, [x9]
00000000001f5368	mov	x11, #0x7473
00000000001f536c	movk	x11, #0x6e61, lsl #16
00000000001f5370	movk	x11, #0x6164, lsl #32
00000000001f5374	movk	x11, #0x6472, lsl #48
00000000001f5378	eor	x10, x10, x11
00000000001f537c	ldr	w9, [x9, #0x8]
00000000001f5380	mov	w11, #0x654d
00000000001f5384	movk	w11, #0x756e, lsl #16
00000000001f5388	eor	x9, x9, x11
00000000001f538c	orr	x9, x10, x9
00000000001f5390	cbz	x9, 0x1f54ec
00000000001f5394	cmp	x8, #0x5
00000000001f5398	b.ne	0x1f53c8
00000000001f539c	ldr	x8, [x21]
00000000001f53a0	ldr	w9, [x8]
00000000001f53a4	mov	w10, #0x7375
00000000001f53a8	movk	w10, #0x6761, lsl #16
00000000001f53ac	eor	w9, w9, w10
00000000001f53b0	ldrb	w8, [x8, #0x4]
00000000001f53b4	mov	w10, #0x65
00000000001f53b8	eor	w8, w8, w10
00000000001f53bc	orr	w8, w9, w8
00000000001f53c0	cbz	w8, 0x1f5490
00000000001f53c4	ldr	x8, [x21, #0x8]
00000000001f53c8	cmp	x8, #0xa
00000000001f53cc	b.ne	0x1f5404
00000000001f53d0	ldr	x8, [x21]
00000000001f53d4	ldr	x9, [x8]
00000000001f53d8	mov	x10, #0x6873
00000000001f53dc	movk	x10, #0x7261, lsl #16
00000000001f53e0	movk	x10, #0x6465, lsl #32
00000000001f53e4	movk	x10, #0x654d, lsl #48
00000000001f53e8	eor	x9, x9, x10
00000000001f53ec	ldrh	w8, [x8, #0x8]
00000000001f53f0	mov	w10, #0x756e
00000000001f53f4	eor	x8, x8, x10
00000000001f53f8	orr	x8, x9, x8
00000000001f53fc	cbz	x8, 0x1f54dc
00000000001f5400	ldr	x8, [x21, #0x8]
00000000001f5404	cmp	x8, #0x10
00000000001f5408	b.ne	0x1f54c8
00000000001f540c	ldr	x21, [x21]
00000000001f5410	b	0x1f5424
00000000001f5414	cmp	w8, #0xc
00000000001f5418	b.eq	0x1f5498
00000000001f541c	cmp	w8, #0x10
00000000001f5420	b.ne	0x1f54cc
00000000001f5424	mov	x8, #0x6c70
00000000001f5428	movk	x8, #0x7461, lsl #16
00000000001f542c	movk	x8, #0x6f66, lsl #32
00000000001f5430	movk	x8, #0x6d72, lsl #48
00000000001f5434	ldp	x9, x10, [x21]
00000000001f5438	eor	x8, x9, x8
00000000001f543c	mov	x9, #0x7053
00000000001f5440	movk	x9, #0x6365, lsl #16
00000000001f5444	movk	x9, #0x6669, lsl #32
00000000001f5448	movk	x9, #0x6369, lsl #48
00000000001f544c	eor	x9, x10, x9
00000000001f5450	orr	x8, x8, x9
00000000001f5454	cbnz	x8, 0x1f54c8
00000000001f5458	ldrsb	w8, [x20, #0x17]
00000000001f545c	tbnz	w8, #0x1f, 0x1f5620
00000000001f5460	cmp	w8, #0x7
00000000001f5464	b.ne	0x1f52ec
00000000001f5468	b	0x1f5630
00000000001f546c	ldr	w8, [x21]
00000000001f5470	mov	w9, #0x7375
00000000001f5474	movk	w9, #0x6761, lsl #16
00000000001f5478	eor	w8, w8, w9
00000000001f547c	ldrb	w9, [x21, #0x4]
00000000001f5480	mov	w10, #0x65
00000000001f5484	eor	w9, w9, w10
00000000001f5488	orr	w8, w8, w9
00000000001f548c	cbnz	w8, 0x1f54c8
00000000001f5490	add	x0, x19, #0x68
00000000001f5494	b	0x1f54e0
00000000001f5498	ldr	x8, [x21]
00000000001f549c	mov	x9, #0x7473
00000000001f54a0	movk	x9, #0x6e61, lsl #16
00000000001f54a4	movk	x9, #0x6164, lsl #32
00000000001f54a8	movk	x9, #0x6472, lsl #48
00000000001f54ac	eor	x8, x8, x9
00000000001f54b0	ldr	w9, [x21, #0x8]
00000000001f54b4	mov	w10, #0x654d
00000000001f54b8	movk	w10, #0x756e, lsl #16
00000000001f54bc	eor	x9, x9, x10
00000000001f54c0	orr	x8, x8, x9
00000000001f54c4	cbz	x8, 0x1f54ec
00000000001f54c8	mov	w0, #0x0
00000000001f54cc	ldp	x29, x30, [sp, #0x20]
00000000001f54d0	ldp	x20, x19, [sp, #0x10]
00000000001f54d4	ldp	x22, x21, [sp], #0x30
00000000001f54d8	ret
00000000001f54dc	add	x0, x19, #0x80
00000000001f54e0	mov	x1, x20
00000000001f54e4	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001f54e8	b	0x1f52ec
00000000001f54ec	ldrsb	w8, [x20, #0x17]
00000000001f54f0	tbnz	w8, #0x1f, 0x1f554c
00000000001f54f4	and	w8, w8, #0xff
00000000001f54f8	cmp	w8, #0x4
00000000001f54fc	b.eq	0x1f5660
00000000001f5500	cmp	w8, #0x5
00000000001f5504	b.eq	0x1f567c
00000000001f5508	cmp	w8, #0x9
00000000001f550c	b.ne	0x1f56a0
00000000001f5510	ldr	x9, [x20]
00000000001f5514	mov	x10, #0x6574
00000000001f5518	movk	x10, #0x706d, lsl #16
00000000001f551c	movk	x10, #0x616c, lsl #32
00000000001f5520	movk	x10, #0x6574, lsl #48
00000000001f5524	eor	x9, x9, x10
00000000001f5528	ldrb	w10, [x20, #0x8]
00000000001f552c	mov	w11, #0x73
00000000001f5530	eor	x10, x10, x11
00000000001f5534	orr	x9, x9, x10
00000000001f5538	cbz	x9, 0x1f56c8
00000000001f553c	mov	x9, x20
00000000001f5540	cmp	w8, #0x9
00000000001f5544	b.eq	0x1f55ec
00000000001f5548	b	0x1f56a0
00000000001f554c	ldr	x8, [x20, #0x8]
00000000001f5550	cmp	x8, #0x4
00000000001f5554	b.ne	0x1f5570
00000000001f5558	ldr	x9, [x20]
00000000001f555c	ldr	w9, [x9]
00000000001f5560	mov	w10, #0x6f6e
00000000001f5564	movk	w10, #0x656e, lsl #16
00000000001f5568	cmp	w9, w10
00000000001f556c	b.eq	0x1f5674
00000000001f5570	cmp	x8, #0x5
00000000001f5574	b.ne	0x1f55a4
00000000001f5578	ldr	x8, [x20]
00000000001f557c	ldr	w9, [x8]
00000000001f5580	mov	w10, #0x6f63
00000000001f5584	movk	w10, #0x6f6c, lsl #16
00000000001f5588	eor	w9, w9, w10
00000000001f558c	ldrb	w8, [x8, #0x4]
00000000001f5590	mov	w10, #0x72
00000000001f5594	eor	w8, w8, w10
00000000001f5598	orr	w8, w9, w8
00000000001f559c	cbz	w8, 0x1f56bc
00000000001f55a0	ldr	x8, [x20, #0x8]
00000000001f55a4	cmp	x8, #0x9
00000000001f55a8	b.ne	0x1f56a0
00000000001f55ac	ldr	x8, [x20]
00000000001f55b0	ldr	x9, [x8]
00000000001f55b4	mov	x10, #0x6574
00000000001f55b8	movk	x10, #0x706d, lsl #16
00000000001f55bc	movk	x10, #0x616c, lsl #32
00000000001f55c0	movk	x10, #0x6574, lsl #48
00000000001f55c4	eor	x9, x9, x10
00000000001f55c8	ldrb	w8, [x8, #0x8]
00000000001f55cc	mov	w10, #0x73
00000000001f55d0	eor	x8, x8, x10
00000000001f55d4	orr	x8, x9, x8
00000000001f55d8	cbz	x8, 0x1f56c8
00000000001f55dc	ldr	x8, [x20, #0x8]
00000000001f55e0	cmp	x8, #0x9
00000000001f55e4	b.ne	0x1f56a0
00000000001f55e8	ldr	x9, [x20]
00000000001f55ec	ldr	x8, [x9]
00000000001f55f0	mov	x10, #0x6f66
00000000001f55f4	movk	x10, #0x746e, lsl #16
00000000001f55f8	movk	x10, #0x6146, lsl #32
00000000001f55fc	movk	x10, #0x6563, lsl #48
00000000001f5600	eor	x8, x8, x10
00000000001f5604	ldrb	w9, [x9, #0x8]
00000000001f5608	mov	w10, #0x73
00000000001f560c	eor	x9, x9, x10
00000000001f5610	orr	x8, x8, x9
00000000001f5614	cbnz	x8, 0x1f56a0
00000000001f5618	mov	w8, #0x3
00000000001f561c	b	0x1f56c0
00000000001f5620	ldr	x8, [x20, #0x8]
00000000001f5624	cmp	x8, #0x7
00000000001f5628	b.ne	0x1f52ec
00000000001f562c	ldr	x20, [x20]
00000000001f5630	ldr	w8, [x20]
00000000001f5634	mov	w9, #0x6957
00000000001f5638	movk	w9, #0x646e, lsl #16
00000000001f563c	eor	w8, w8, w9
00000000001f5640	ldur	w9, [x20, #0x3]
00000000001f5644	mov	w10, #0x6f64
00000000001f5648	movk	w10, #0x7377, lsl #16
00000000001f564c	eor	w9, w9, w10
00000000001f5650	orr	w8, w8, w9
00000000001f5654	cbnz	w8, 0x1f52ec
00000000001f5658	strb	wzr, [x19, #0x98]
00000000001f565c	b	0x1f52ec
00000000001f5660	ldr	w8, [x20]
00000000001f5664	mov	w9, #0x6f6e
00000000001f5668	movk	w9, #0x656e, lsl #16
00000000001f566c	cmp	w8, w9
00000000001f5670	b.ne	0x1f56a0
00000000001f5674	str	wzr, [x19, #0x60]
00000000001f5678	b	0x1f52ec
00000000001f567c	ldr	w8, [x20]
00000000001f5680	mov	w9, #0x6f63
00000000001f5684	movk	w9, #0x6f6c, lsl #16
00000000001f5688	eor	w8, w8, w9
00000000001f568c	ldrb	w9, [x20, #0x4]
00000000001f5690	mov	w10, #0x72
00000000001f5694	eor	w9, w9, w10
00000000001f5698	orr	w8, w8, w9
00000000001f569c	cbz	w8, 0x1f56bc
00000000001f56a0	adrp	x1, 1071 ; 0x624000
00000000001f56a4	add	x1, x1, #0x386 ; literal pool for: "fontSizes"
00000000001f56a8	mov	x0, x20
00000000001f56ac	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
; ... (truncated 9 instructions)
```

### `ToolbarContext::Context::SGUIFolderIsValid(boost::shared_ptr<MacFileReference> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14ToolbarContext7Context17SGUIFolderIsValidERKN5boost10shared_ptrI16MacFileReferenceEERKNSt3__112basic_stringIcNS7_11char_traitsIcEENS7_9allocatorIcEEEESF_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：255 行

```asm
00000000004c24a8	sub	sp, sp, #0xd0
00000000004c24ac	stp	x24, x23, [sp, #0x90]
00000000004c24b0	stp	x22, x21, [sp, #0xa0]
00000000004c24b4	stp	x20, x19, [sp, #0xb0]
00000000004c24b8	stp	x29, x30, [sp, #0xc0]
00000000004c24bc	add	x29, sp, #0xc0
00000000004c24c0	mov	x21, x0
00000000004c24c4	ldr	x0, [x0]
00000000004c24c8	cbz	x0, 0x4c2750
00000000004c24cc	mov	x19, x2
00000000004c24d0	mov	x20, x1
00000000004c24d4	ldr	x8, [x0]
00000000004c24d8	ldr	x8, [x8, #0x70]
00000000004c24dc	blr	x8
00000000004c24e0	stp	xzr, xzr, [x29, #-0x40]
00000000004c24e4	sub	x8, x29, #0x48
00000000004c24e8	add	x8, x8, #0x8
00000000004c24ec	stur	x8, [x29, #-0x48]
00000000004c24f0	stp	xzr, xzr, [sp, #0x60]
00000000004c24f4	str	xzr, [sp, #0x70]
00000000004c24f8	cbz	w0, 0x4c2770
00000000004c24fc	ldr	x22, [x21]
00000000004c2500	adrp	x1, 376 ; 0x63a000
00000000004c2504	add	x1, x1, #0x5c2 ; literal pool for: "Common"
00000000004c2508	add	x0, sp, #0x20
00000000004c250c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c2510	add	x8, sp, #0x38
00000000004c2514	add	x0, sp, #0x20
00000000004c2518	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004c251c	ldr	x8, [x22]
00000000004c2520	ldr	x9, [x8, #0x88]
00000000004c2524	add	x8, sp, #0x50
00000000004c2528	add	x1, sp, #0x38
00000000004c252c	mov	x0, x22
00000000004c2530	blr	x9
00000000004c2534	ldrsb	w8, [sp, #0x4f]
00000000004c2538	tbz	w8, #0x1f, 0x4c2544
00000000004c253c	ldr	x0, [sp, #0x38]
00000000004c2540	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c2544	ldrsb	w8, [sp, #0x37]
00000000004c2548	tbz	w8, #0x1f, 0x4c2554
00000000004c254c	ldr	x0, [sp, #0x20]
00000000004c2550	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c2554	ldr	x0, [sp, #0x50]
00000000004c2558	cbz	x0, 0x4c2778
00000000004c255c	ldr	x8, [x0]
00000000004c2560	ldr	x8, [x8, #0x68]
00000000004c2564	blr	x8
00000000004c2568	cbz	w0, 0x4c2778
00000000004c256c	add	x0, sp, #0x50
00000000004c2570	sub	x1, x29, #0x48
00000000004c2574	add	x2, sp, #0x60
00000000004c2578	bl	__ZN14ToolbarContext5Theme16SSearchForThemesERKN5boost10shared_ptrI16MacFileReferenceEERNSt3__13mapINS7_12basic_stringIcNS7_11char_traitsIcEENS7_9allocatorIcEEEENS2_IS0_EENS7_4lessISE_EENSC_INS7_4pairIKSE_SF_EEEEEERNS7_6vectorISE_NSC_ISE_EEEE
00000000004c257c	ldr	x21, [x21]
00000000004c2580	add	x8, sp, #0x38
00000000004c2584	mov	x0, x20
00000000004c2588	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004c258c	ldr	x8, [x21]
00000000004c2590	ldr	x9, [x8, #0x88]
00000000004c2594	add	x8, sp, #0x10
00000000004c2598	add	x1, sp, #0x38
00000000004c259c	mov	x0, x21
00000000004c25a0	blr	x9
00000000004c25a4	ldrsb	w8, [sp, #0x4f]
00000000004c25a8	tbz	w8, #0x1f, 0x4c25b4
00000000004c25ac	ldr	x0, [sp, #0x38]
00000000004c25b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c25b4	ldr	x0, [sp, #0x10]
00000000004c25b8	cbz	x0, 0x4c2780
00000000004c25bc	ldr	x8, [x0]
00000000004c25c0	ldr	x8, [x8, #0x68]
00000000004c25c4	blr	x8
00000000004c25c8	cbz	w0, 0x4c2780
00000000004c25cc	add	x0, sp, #0x10
00000000004c25d0	sub	x1, x29, #0x48
00000000004c25d4	add	x2, sp, #0x60
00000000004c25d8	bl	__ZN14ToolbarContext5Theme16SSearchForThemesERKN5boost10shared_ptrI16MacFileReferenceEERNSt3__13mapINS7_12basic_stringIcNS7_11char_traitsIcEENS7_9allocatorIcEEEENS2_IS0_EENS7_4lessISE_EENSC_INS7_4pairIKSE_SF_EEEEEERNS7_6vectorISE_NSC_ISE_EEEE
00000000004c25dc	add	x8, sp, #0x38
00000000004c25e0	sub	x0, x29, #0x48
00000000004c25e4	add	x1, sp, #0x60
00000000004c25e8	bl	__ZN14ToolbarContext5Theme23SMakeAvailableThemeListERKNSt3__13mapINS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEN5boost10shared_ptrIS0_EENS1_4lessIS8_EENS6_INS1_4pairIKS8_SB_EEEEEERKNS1_6vectorIS8_NS6_IS8_EEEE
00000000004c25ec	ldp	x21, x8, [sp, #0x38]
00000000004c25f0	cmp	x21, x8
00000000004c25f4	b.eq	0x4c2748
00000000004c25f8	add	x22, sp, #0x20
00000000004c25fc	ldr	x20, [x21]
00000000004c2600	ldrb	w8, [x19, #0x17]
00000000004c2604	sxtb	w9, w8
00000000004c2608	ldr	x10, [x19, #0x8]
00000000004c260c	cmp	w9, #0x0
00000000004c2610	csel	x2, x10, x8, lt
00000000004c2614	ldrb	w10, [x20, #0x1f]
00000000004c2618	sxtb	w9, w10
00000000004c261c	ldr	x11, [x20, #0x10]
00000000004c2620	cmp	w9, #0x0
00000000004c2624	csel	x10, x11, x10, lt
00000000004c2628	cmp	x2, x10
00000000004c262c	b.ne	0x4c267c
00000000004c2630	mov	x10, x20
00000000004c2634	ldr	x11, [x10, #0x8]!
00000000004c2638	cmp	w9, #0x0
00000000004c263c	csel	x1, x11, x10, lt
00000000004c2640	tbnz	w8, #0x7, 0x4c2670
00000000004c2644	cbz	x2, 0x4c2788
00000000004c2648	mov	x9, x19
00000000004c264c	ldrb	w10, [x9]
00000000004c2650	ldrb	w11, [x1]
00000000004c2654	cmp	w10, w11
00000000004c2658	b.ne	0x4c267c
00000000004c265c	add	x9, x9, #0x1
00000000004c2660	add	x1, x1, #0x1
00000000004c2664	subs	x8, x8, #0x1
00000000004c2668	b.ne	0x4c264c
00000000004c266c	b	0x4c2788
00000000004c2670	ldr	x0, [x19]
00000000004c2674	bl	0x575e84 ; symbol stub for: _memcmp
00000000004c2678	cbz	w0, 0x4c2788
00000000004c267c	ldr	x8, [x20]
00000000004c2680	ldr	x8, [x8, #0x28]
00000000004c2684	mov	x0, x20
00000000004c2688	blr	x8
00000000004c268c	str	x0, [sp, #0x8]
00000000004c2690	add	x8, sp, #0x20
00000000004c2694	add	x0, sp, #0x8
00000000004c2698	bl	__Z20StringFromUserStringRKPK10__CFString
00000000004c269c	ldrb	w8, [x19, #0x17]
00000000004c26a0	sxtb	w9, w8
00000000004c26a4	ldr	x10, [x19, #0x8]
00000000004c26a8	cmp	w9, #0x0
00000000004c26ac	csel	x2, x10, x8, lt
00000000004c26b0	ldrb	w9, [sp, #0x37]
00000000004c26b4	sxtb	w20, w9
00000000004c26b8	ldr	x10, [sp, #0x28]
00000000004c26bc	cmp	w20, #0x0
00000000004c26c0	csel	x9, x10, x9, lt
00000000004c26c4	cmp	x2, x9
00000000004c26c8	b.ne	0x4c2708
00000000004c26cc	ldr	x9, [sp, #0x20]
00000000004c26d0	cmp	w20, #0x0
00000000004c26d4	csel	x1, x9, x22, lt
00000000004c26d8	tbnz	w8, #0x7, 0x4c2710
00000000004c26dc	cbz	x2, 0x4c2724
00000000004c26e0	sub	x8, x8, #0x1
00000000004c26e4	mov	x9, x19
00000000004c26e8	ldrb	w10, [x9], #0x1
00000000004c26ec	ldrb	w11, [x1], #0x1
00000000004c26f0	cmp	w10, w11
00000000004c26f4	cset	w23, eq
00000000004c26f8	ccmp	x8, #0x0, #0x4, eq
00000000004c26fc	sub	x8, x8, #0x1
00000000004c2700	b.ne	0x4c26e8
00000000004c2704	b	0x4c2728
00000000004c2708	mov	w23, #0x0
00000000004c270c	b	0x4c2728
00000000004c2710	ldr	x0, [x19]
00000000004c2714	bl	0x575e84 ; symbol stub for: _memcmp
00000000004c2718	cmp	w0, #0x0
00000000004c271c	cset	w23, eq
00000000004c2720	b	0x4c2728
00000000004c2724	mov	w23, #0x1
00000000004c2728	tbz	w20, #0x1f, 0x4c2734
00000000004c272c	ldr	x0, [sp, #0x20]
00000000004c2730	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c2734	tbnz	w23, #0x0, 0x4c2788
00000000004c2738	ldr	x8, [sp, #0x40]
00000000004c273c	add	x21, x21, #0x10
00000000004c2740	cmp	x21, x8
00000000004c2744	b.ne	0x4c25fc
00000000004c2748	mov	w19, #0x0
00000000004c274c	b	0x4c278c
00000000004c2750	mov	w19, #0x0
00000000004c2754	stp	xzr, xzr, [x29, #-0x40]
00000000004c2758	sub	x8, x29, #0x48
00000000004c275c	add	x8, x8, #0x8
00000000004c2760	stur	x8, [x29, #-0x48]
00000000004c2764	stp	xzr, xzr, [sp, #0x60]
00000000004c2768	str	xzr, [sp, #0x70]
00000000004c276c	b	0x4c27b4
00000000004c2770	mov	w19, #0x0
00000000004c2774	b	0x4c27b4
00000000004c2778	mov	w19, #0x0
00000000004c277c	b	0x4c27a8
00000000004c2780	mov	w19, #0x0
00000000004c2784	b	0x4c279c
00000000004c2788	mov	w19, #0x1
00000000004c278c	add	x8, sp, #0x38
00000000004c2790	str	x8, [sp, #0x20]
00000000004c2794	add	x0, sp, #0x20
00000000004c2798	bl	__ZNSt3__16vectorIN5boost10shared_ptrIN14ToolbarContext5ThemeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000004c279c	add	x8, sp, #0x10
00000000004c27a0	add	x0, x8, #0x8
00000000004c27a4	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c27a8	add	x8, sp, #0x50
00000000004c27ac	add	x0, x8, #0x8
00000000004c27b0	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c27b4	add	x8, sp, #0x60
00000000004c27b8	str	x8, [sp, #0x38]
00000000004c27bc	add	x0, sp, #0x38
00000000004c27c0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004c27c4	ldur	x1, [x29, #-0x40]
00000000004c27c8	sub	x0, x29, #0x48
00000000004c27cc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrIN14ToolbarContext5ThemeEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
00000000004c27d0	mov	x0, x19
00000000004c27d4	ldp	x29, x30, [sp, #0xc0]
00000000004c27d8	ldp	x20, x19, [sp, #0xb0]
00000000004c27dc	ldp	x22, x21, [sp, #0xa0]
00000000004c27e0	ldp	x24, x23, [sp, #0x90]
00000000004c27e4	add	sp, sp, #0xd0
00000000004c27e8	ret
00000000004c27ec	b	0x4c27f0
00000000004c27f0	mov	x19, x0
00000000004c27f4	b	0x4c2828
00000000004c27f8	mov	x19, x0
00000000004c27fc	ldrsb	w8, [sp, #0x4f]
00000000004c2800	tbz	w8, #0x1f, 0x4c283c
00000000004c2804	ldr	x0, [sp, #0x38]
00000000004c2808	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c280c	b	0x4c283c
00000000004c2810	b	0x4c2838
00000000004c2814	mov	x19, x0
00000000004c2818	add	x8, sp, #0x38
00000000004c281c	str	x8, [sp, #0x20]
00000000004c2820	add	x0, sp, #0x20
00000000004c2824	bl	__ZNSt3__16vectorIN5boost10shared_ptrIN14ToolbarContext5ThemeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000004c2828	add	x8, sp, #0x10
00000000004c282c	add	x0, x8, #0x8
00000000004c2830	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c2834	b	0x4c283c
00000000004c2838	mov	x19, x0
00000000004c283c	add	x8, sp, #0x50
00000000004c2840	add	x0, x8, #0x8
00000000004c2844	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c2848	b	0x4c2880
00000000004c284c	mov	x19, x0
00000000004c2850	ldrsb	w8, [sp, #0x4f]
00000000004c2854	tbz	w8, #0x1f, 0x4c2868
00000000004c2858	ldr	x0, [sp, #0x38]
00000000004c285c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c2860	b	0x4c2868
00000000004c2864	mov	x19, x0
00000000004c2868	ldrsb	w8, [sp, #0x37]
00000000004c286c	tbz	w8, #0x1f, 0x4c2880
00000000004c2870	ldr	x0, [sp, #0x20]
00000000004c2874	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c2878	b	0x4c2880
00000000004c287c	mov	x19, x0
00000000004c2880	add	x8, sp, #0x60
00000000004c2884	str	x8, [sp, #0x38]
00000000004c2888	add	x0, sp, #0x38
00000000004c288c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
; ... (truncated 5 instructions)
```

### `ToolbarContext::XMLMenu::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN14ToolbarContext7XMLMenu13AddSubelementERKN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：252 行

```asm
00000000001f56dc	sub	sp, sp, #0x90
00000000001f56e0	stp	x22, x21, [sp, #0x60]
00000000001f56e4	stp	x20, x19, [sp, #0x70]
00000000001f56e8	stp	x29, x30, [sp, #0x80]
00000000001f56ec	add	x29, sp, #0x80
00000000001f56f0	mov	x20, x1
00000000001f56f4	mov	x19, x0
00000000001f56f8	bl	__ZN14XMLBasedObject13AddSubelementERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000001f56fc	tbz	w0, #0x0, 0x1f5708
00000000001f5700	mov	w19, #0x1
00000000001f5704	b	0x1f5a3c
00000000001f5708	ldr	x0, [x20]
00000000001f570c	ldr	x8, [x0]
00000000001f5710	ldr	x9, [x8, #0x28]
00000000001f5714	add	x8, sp, #0x20
00000000001f5718	blr	x9
00000000001f571c	ldrsb	w8, [sp, #0x37]
00000000001f5720	tbnz	w8, #0x1f, 0x1f5774
00000000001f5724	and	w8, w8, #0xff
00000000001f5728	cmp	w8, #0x5
00000000001f572c	b.eq	0x1f58a8
00000000001f5730	cmp	w8, #0x7
00000000001f5734	b.eq	0x1f5800
00000000001f5738	cmp	w8, #0xc
00000000001f573c	b.ne	0x1f58d4
00000000001f5740	ldr	x8, [sp, #0x20]
00000000001f5744	mov	x9, #0x6554
00000000001f5748	movk	x9, #0x7478, lsl #16
00000000001f574c	movk	x9, #0x654d, lsl #32
00000000001f5750	movk	x9, #0x756e, lsl #48
00000000001f5754	eor	x8, x8, x9
00000000001f5758	ldr	w9, [sp, #0x28]
00000000001f575c	mov	w10, #0x7449
00000000001f5760	movk	w10, #0x6d65, lsl #16
00000000001f5764	eor	x9, x9, x10
00000000001f5768	orr	x8, x8, x9
00000000001f576c	cbnz	x8, 0x1f58cc
00000000001f5770	b	0x1f5918
00000000001f5774	ldr	x8, [sp, #0x28]
00000000001f5778	cmp	x8, #0x5
00000000001f577c	b.eq	0x1f57c4
00000000001f5780	cmp	x8, #0xc
00000000001f5784	b.ne	0x1f57f0
00000000001f5788	ldr	x9, [sp, #0x20]
00000000001f578c	ldr	x10, [x9]
00000000001f5790	mov	x11, #0x6554
00000000001f5794	movk	x11, #0x7478, lsl #16
00000000001f5798	movk	x11, #0x654d, lsl #32
00000000001f579c	movk	x11, #0x756e, lsl #48
00000000001f57a0	eor	x10, x10, x11
00000000001f57a4	ldr	w9, [x9, #0x8]
00000000001f57a8	mov	w11, #0x7449
00000000001f57ac	movk	w11, #0x6d65, lsl #16
00000000001f57b0	eor	x9, x9, x11
00000000001f57b4	orr	x9, x10, x9
00000000001f57b8	cbz	x9, 0x1f5918
00000000001f57bc	cmp	x8, #0x5
00000000001f57c0	b.ne	0x1f57f0
00000000001f57c4	ldr	x8, [sp, #0x20]
00000000001f57c8	ldr	w9, [x8]
00000000001f57cc	mov	w10, #0x6954
00000000001f57d0	movk	w10, #0x6c74, lsl #16
00000000001f57d4	eor	w9, w9, w10
00000000001f57d8	ldrb	w8, [x8, #0x4]
00000000001f57dc	mov	w10, #0x65
00000000001f57e0	eor	w8, w8, w10
00000000001f57e4	orr	w8, w9, w8
00000000001f57e8	cbz	w8, 0x1f58dc
00000000001f57ec	ldr	x8, [sp, #0x28]
00000000001f57f0	cmp	x8, #0x7
00000000001f57f4	b.ne	0x1f58cc
00000000001f57f8	ldr	x8, [sp, #0x20]
00000000001f57fc	b	0x1f5804
00000000001f5800	add	x8, sp, #0x20
00000000001f5804	ldr	w9, [x8]
00000000001f5808	mov	w10, #0x6f43
00000000001f580c	movk	w10, #0x6d6d, lsl #16
00000000001f5810	eor	w9, w9, w10
00000000001f5814	ldur	w8, [x8, #0x3]
00000000001f5818	mov	w10, #0x616d
00000000001f581c	movk	w10, #0x646e, lsl #16
00000000001f5820	eor	w8, w8, w10
00000000001f5824	orr	w8, w9, w8
00000000001f5828	cbnz	w8, 0x1f58cc
00000000001f582c	ldr	x21, [x20]
00000000001f5830	adrp	x1, 1064 ; 0x61d000
00000000001f5834	add	x1, x1, #0xa39 ; literal pool for: "command"
00000000001f5838	add	x0, sp, #0x8
00000000001f583c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001f5840	ldr	x8, [x21]
00000000001f5844	ldr	x9, [x8, #0x40]
00000000001f5848	add	x8, sp, #0x38
00000000001f584c	add	x1, sp, #0x8
00000000001f5850	mov	x0, x21
00000000001f5854	blr	x9
00000000001f5858	add	x1, sp, #0x38
00000000001f585c	mov	x0, x19
00000000001f5860	bl	__ZN14ToolbarContext7XMLMenu16SetCommandStringERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000001f5864	ldrsb	w8, [sp, #0x4f]
00000000001f5868	tbz	w8, #0x1f, 0x1f5874
00000000001f586c	ldr	x0, [sp, #0x38]
00000000001f5870	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f5874	ldrsb	w8, [sp, #0x1f]
00000000001f5878	tbz	w8, #0x1f, 0x1f5884
00000000001f587c	ldr	x0, [sp, #0x8]
00000000001f5880	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f5884	mov	x0, x20
00000000001f5888	bl	__ZN14ToolbarContext7Command11SGetCommandERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000001f588c	cbz	x0, 0x1f5a28
00000000001f5890	ldr	w8, [x0, #0x68]
00000000001f5894	ldr	w9, [x19, #0x9c]
00000000001f5898	cmp	w9, w8
00000000001f589c	b.eq	0x1f5a28
00000000001f58a0	str	w8, [x19, #0x9c]
00000000001f58a4	b	0x1f5a28
00000000001f58a8	ldr	w8, [sp, #0x20]
00000000001f58ac	mov	w9, #0x6954
00000000001f58b0	movk	w9, #0x6c74, lsl #16
00000000001f58b4	eor	w8, w8, w9
00000000001f58b8	ldrb	w9, [sp, #0x24]
00000000001f58bc	mov	w10, #0x65
00000000001f58c0	eor	w9, w9, w10
00000000001f58c4	orr	w8, w8, w9
00000000001f58c8	cbz	w8, 0x1f58dc
00000000001f58cc	mov	w19, #0x0
00000000001f58d0	b	0x1f5a2c
00000000001f58d4	mov	w19, #0x0
00000000001f58d8	b	0x1f5a3c
00000000001f58dc	add	x21, sp, #0x8
00000000001f58e0	add	x8, sp, #0x8
00000000001f58e4	mov	x0, x20
00000000001f58e8	bl	__ZN14ToolbarContext5Title7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000001f58ec	add	x8, sp, #0x38
00000000001f58f0	add	x0, x8, #0x8
00000000001f58f4	add	x20, x21, #0x8
00000000001f58f8	ldp	x8, x9, [sp, #0x8]
00000000001f58fc	stp	xzr, xzr, [sp, #0x8]
00000000001f5900	ldp	x10, x11, [x19, #0x38]
00000000001f5904	stp	x8, x9, [x19, #0x38]
00000000001f5908	stp	x10, x11, [sp, #0x38]
00000000001f590c	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f5910	mov	x0, x20
00000000001f5914	b	0x1f5a24
00000000001f5918	add	x8, sp, #0x8
00000000001f591c	mov	x0, x20
00000000001f5920	bl	__ZN14ToolbarContext12TextMenuItem20SCreateAndInitializeERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000001f5924	mov	x0, x19
00000000001f5928	ldr	x9, [x0, #0x58]!
00000000001f592c	ldur	x10, [x0, #-0x8]
00000000001f5930	cmp	x10, x9
00000000001f5934	b.hs	0x1f5958
00000000001f5938	ldr	x8, [sp, #0x8]
00000000001f593c	str	x8, [x10]
00000000001f5940	ldr	x8, [sp, #0x10]
00000000001f5944	str	x8, [x10, #0x8]
00000000001f5948	stp	xzr, xzr, [sp, #0x8]
00000000001f594c	add	x8, x10, #0x10
00000000001f5950	str	x8, [x19, #0x50]
00000000001f5954	b	0x1f5a1c
00000000001f5958	sub	x8, x0, #0x10
00000000001f595c	ldr	x11, [x8]
00000000001f5960	sub	x10, x10, x11
00000000001f5964	asr	x20, x10, #4
00000000001f5968	add	x10, x20, #0x1
00000000001f596c	lsr	x12, x10, #60
00000000001f5970	cbnz	x12, 0x1f5a54
00000000001f5974	mov	x8, #0x7ffffffffffffff0
00000000001f5978	sub	x9, x9, x11
00000000001f597c	asr	x11, x9, #3
00000000001f5980	cmp	x11, x10
00000000001f5984	csel	x10, x11, x10, hi
00000000001f5988	cmp	x9, x8
00000000001f598c	mov	x8, #0xfffffffffffffff
00000000001f5990	csel	x1, x10, x8, lo
00000000001f5994	str	x0, [sp, #0x58]
00000000001f5998	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN5boost10shared_ptrIN14ToolbarContext12TextMenuItemEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
00000000001f599c	add	x8, x0, x20, lsl #4
00000000001f59a0	add	x9, x0, x1, lsl #4
00000000001f59a4	str	x9, [sp, #0x50]
00000000001f59a8	ldr	x9, [sp, #0x8]
00000000001f59ac	str	x9, [x8]
00000000001f59b0	ldr	x9, [sp, #0x10]
00000000001f59b4	str	x9, [x8, #0x8]
00000000001f59b8	stp	xzr, xzr, [sp, #0x8]
00000000001f59bc	add	x10, x8, #0x10
00000000001f59c0	str	x10, [sp, #0x48]
00000000001f59c4	ldp	x11, x9, [x19, #0x48]
00000000001f59c8	cmp	x9, x11
00000000001f59cc	b.eq	0x1f59f8
00000000001f59d0	ldr	x10, [x9, #-0x10]!
00000000001f59d4	str	x10, [x8, #-0x10]!
00000000001f59d8	ldr	x10, [x9, #0x8]
00000000001f59dc	str	x10, [x8, #0x8]
00000000001f59e0	stp	xzr, xzr, [x9]
00000000001f59e4	cmp	x9, x11
00000000001f59e8	b.ne	0x1f59d0
00000000001f59ec	ldp	x11, x9, [x19, #0x48]
00000000001f59f0	ldr	x10, [sp, #0x48]
00000000001f59f4	b	0x1f59fc
00000000001f59f8	mov	x11, x9
00000000001f59fc	stp	x8, x10, [x19, #0x48]
00000000001f5a00	ldr	x8, [x19, #0x58]
00000000001f5a04	ldr	x10, [sp, #0x50]
00000000001f5a08	str	x10, [x19, #0x58]
00000000001f5a0c	stp	x9, x8, [sp, #0x48]
00000000001f5a10	stp	x11, x11, [sp, #0x38]
00000000001f5a14	add	x0, sp, #0x38
00000000001f5a18	bl	__ZNSt3__114__split_bufferIN5boost10shared_ptrIN14ToolbarContext12TextMenuItemEEERNS_9allocatorIS5_EEED2Ev
00000000001f5a1c	add	x8, sp, #0x8
00000000001f5a20	add	x0, x8, #0x8
00000000001f5a24	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f5a28	mov	w19, #0x1
00000000001f5a2c	ldrsb	w8, [sp, #0x37]
00000000001f5a30	tbz	w8, #0x1f, 0x1f5a3c
00000000001f5a34	ldr	x0, [sp, #0x20]
00000000001f5a38	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f5a3c	mov	x0, x19
00000000001f5a40	ldp	x29, x30, [sp, #0x80]
00000000001f5a44	ldp	x20, x19, [sp, #0x70]
00000000001f5a48	ldp	x22, x21, [sp, #0x60]
00000000001f5a4c	add	sp, sp, #0x90
00000000001f5a50	ret
00000000001f5a54	mov	x0, x8
00000000001f5a58	bl	__ZNKSt3__16vectorIN5boost10shared_ptrIN14ToolbarContext12TextMenuItemEEENS_9allocatorIS5_EEE20__throw_length_errorB8ue170006Ev
00000000001f5a5c	brk	#0x1
00000000001f5a60	mov	x19, x0
00000000001f5a64	add	x8, sp, #0x8
00000000001f5a68	add	x0, x8, #0x8
00000000001f5a6c	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f5a70	b	0x1f5ab4
00000000001f5a74	b	0x1f5ab0
00000000001f5a78	b	0x1f5ab0
00000000001f5a7c	mov	x19, x0
00000000001f5a80	ldrsb	w8, [sp, #0x4f]
00000000001f5a84	tbz	w8, #0x1f, 0x1f5a98
00000000001f5a88	ldr	x0, [sp, #0x38]
00000000001f5a8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f5a90	b	0x1f5a98
00000000001f5a94	mov	x19, x0
00000000001f5a98	ldrsb	w8, [sp, #0x1f]
00000000001f5a9c	tbz	w8, #0x1f, 0x1f5ab4
00000000001f5aa0	ldr	x0, [sp, #0x8]
00000000001f5aa4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f5aa8	b	0x1f5ab4
00000000001f5aac	b	0x1f5ab0
00000000001f5ab0	mov	x19, x0
00000000001f5ab4	ldrsb	w8, [sp, #0x37]
00000000001f5ab8	tbz	w8, #0x1f, 0x1f5ac4
00000000001f5abc	ldr	x0, [sp, #0x20]
00000000001f5ac0	bl	0x5759a4 ; symbol stub for: __ZdlPv
; ... (truncated 2 instructions)
```

### `ToolbarContext::Context::RegisterSource(ToolbarContext::DataSourceDefinition const&)`

- **符号原名**：`__ZN14ToolbarContext7Context14RegisterSourceERKNS_20DataSourceDefinitionE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：243 行

```asm
00000000004c0a28	sub	sp, sp, #0xf0
00000000004c0a2c	stp	x26, x25, [sp, #0xa0]
00000000004c0a30	stp	x24, x23, [sp, #0xb0]
00000000004c0a34	stp	x22, x21, [sp, #0xc0]
00000000004c0a38	stp	x20, x19, [sp, #0xd0]
00000000004c0a3c	stp	x29, x30, [sp, #0xe0]
00000000004c0a40	add	x29, sp, #0xe0
00000000004c0a44	mov	x22, x1
00000000004c0a48	mov	x19, x0
00000000004c0a4c	ldr	x8, [x1]
00000000004c0a50	str	x8, [sp, #0x58]
00000000004c0a54	add	x8, sp, #0x58
00000000004c0a58	add	x20, x8, #0x8
00000000004c0a5c	ldrsb	w8, [x1, #0x1f]
00000000004c0a60	tbnz	w8, #0x1f, 0x4c0a7c
00000000004c0a64	add	x8, x22, #0x8
00000000004c0a68	ldr	q0, [x8]
00000000004c0a6c	str	q0, [x20]
00000000004c0a70	ldr	x8, [x8, #0x10]
00000000004c0a74	str	x8, [x20, #0x10]
00000000004c0a78	b	0x4c0a88
00000000004c0a7c	ldp	x1, x2, [x22, #0x8]
00000000004c0a80	mov	x0, x20
00000000004c0a84	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004c0a88	add	x8, sp, #0x58
00000000004c0a8c	add	x21, x8, #0x20
00000000004c0a90	ldrsb	w8, [x22, #0x37]
00000000004c0a94	tbnz	w8, #0x1f, 0x4c0ab0
00000000004c0a98	add	x8, x22, #0x20
00000000004c0a9c	ldr	q0, [x8]
00000000004c0aa0	str	q0, [x21]
00000000004c0aa4	ldr	x8, [x8, #0x10]
00000000004c0aa8	str	x8, [x21, #0x10]
00000000004c0aac	b	0x4c0abc
00000000004c0ab0	ldp	x1, x2, [x22, #0x20]
00000000004c0ab4	mov	x0, x21
00000000004c0ab8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004c0abc	add	x22, x19, #0x28
00000000004c0ac0	ldr	x8, [x19, #0x38]
00000000004c0ac4	cbnz	x8, 0x4c0bc0
00000000004c0ac8	adrp	x1, 348 ; 0x61c000
00000000004c0acc	add	x1, x1, #0x4a3 ; literal pool for: "none"
00000000004c0ad0	add	x0, sp, #0x8
00000000004c0ad4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c0ad8	str	xzr, [sp, #0x20]
00000000004c0adc	add	x8, sp, #0x20
00000000004c0ae0	add	x23, x8, #0x8
00000000004c0ae4	ldrsb	w9, [sp, #0x1f]
00000000004c0ae8	tbnz	w9, #0x1f, 0x4c0b0c
00000000004c0aec	ldur	q0, [sp, #0x8]
00000000004c0af0	str	q0, [x23]
00000000004c0af4	ldr	x9, [sp, #0x18]
00000000004c0af8	str	x9, [x23, #0x10]
00000000004c0afc	add	x24, x8, #0x20
00000000004c0b00	stp	xzr, xzr, [sp, #0x48]
00000000004c0b04	str	xzr, [sp, #0x40]
00000000004c0b08	b	0x4c0b38
00000000004c0b0c	ldp	x1, x2, [sp, #0x8]
00000000004c0b10	mov	x0, x23
00000000004c0b14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004c0b18	ldrsb	w8, [sp, #0x1f]
00000000004c0b1c	add	x9, sp, #0x20
00000000004c0b20	add	x24, x9, #0x20
00000000004c0b24	stp	xzr, xzr, [sp, #0x48]
00000000004c0b28	str	xzr, [sp, #0x40]
00000000004c0b2c	tbz	w8, #0x1f, 0x4c0b38
00000000004c0b30	ldr	x0, [sp, #0x8]
00000000004c0b34	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c0b38	adrp	x1, 348 ; 0x61c000
00000000004c0b3c	add	x1, x1, #0x4a3 ; literal pool for: "none"
00000000004c0b40	add	x25, sp, #0x8
00000000004c0b44	add	x0, sp, #0x8
00000000004c0b48	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c0b4c	stur	x25, [x29, #-0x48]
00000000004c0b50	adrp	x2, 442 ; 0x67a000
00000000004c0b54	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004c0b58	add	x1, sp, #0x8
00000000004c0b5c	sub	x3, x29, #0x48
00000000004c0b60	sub	x4, x29, #0x50
00000000004c0b64	mov	x0, x22
00000000004c0b68	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ToolbarContext20DataSourceDefinitionEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000004c0b6c	mov	x25, x0
00000000004c0b70	ldr	x8, [sp, #0x20]
00000000004c0b74	str	x8, [x0, #0x38]
00000000004c0b78	add	x0, x0, #0x40
00000000004c0b7c	mov	x1, x23
00000000004c0b80	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004c0b84	add	x0, x25, #0x58
00000000004c0b88	mov	x1, x24
00000000004c0b8c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004c0b90	ldrsb	w8, [sp, #0x1f]
00000000004c0b94	tbz	w8, #0x1f, 0x4c0ba0
00000000004c0b98	ldr	x0, [sp, #0x8]
00000000004c0b9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c0ba0	ldrsb	w8, [sp, #0x57]
00000000004c0ba4	tbz	w8, #0x1f, 0x4c0bb0
00000000004c0ba8	ldr	x0, [sp, #0x40]
00000000004c0bac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c0bb0	ldrsb	w8, [sp, #0x3f]
00000000004c0bb4	tbz	w8, #0x1f, 0x4c0bc0
00000000004c0bb8	ldr	x0, [sp, #0x28]
00000000004c0bbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c0bc0	ldr	w8, [sp, #0x58]
00000000004c0bc4	cbz	w8, 0x4c0c08
00000000004c0bc8	mov	x0, x22
00000000004c0bcc	mov	x1, x20
00000000004c0bd0	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ToolbarContext20DataSourceDefinitionEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE4findIS7_EENS_21__tree_const_iteratorISA_PNS_11__tree_nodeISA_PvEElEERKT_
00000000004c0bd4	add	x8, x19, #0x30
00000000004c0bd8	cmp	x8, x0
00000000004c0bdc	b.eq	0x4c0c00
00000000004c0be0	ldr	w8, [x0, #0x38]
00000000004c0be4	ldr	w9, [sp, #0x58]
00000000004c0be8	cmp	w8, w9
00000000004c0bec	b.eq	0x4c0cb8
00000000004c0bf0	mov	x0, x22
00000000004c0bf4	mov	x1, x20
00000000004c0bf8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ToolbarContext20DataSourceDefinitionEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE14__erase_uniqueIS7_EEmRKT_
00000000004c0bfc	b	0x4c0c08
00000000004c0c00	ldr	w8, [sp, #0x58]
00000000004c0c04	cbnz	w8, 0x4c0c18
00000000004c0c08	ldr	w8, [x19, #0x60]
00000000004c0c0c	add	w9, w8, #0x1
00000000004c0c10	str	w9, [x19, #0x60]
00000000004c0c14	str	w8, [sp, #0x58]
00000000004c0c18	str	x20, [sp, #0x20]
00000000004c0c1c	adrp	x2, 442 ; 0x67a000
00000000004c0c20	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004c0c24	add	x3, sp, #0x20
00000000004c0c28	add	x4, sp, #0x8
00000000004c0c2c	mov	x0, x22
00000000004c0c30	mov	x1, x20
00000000004c0c34	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ToolbarContext20DataSourceDefinitionEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000004c0c38	mov	x23, x0
00000000004c0c3c	ldr	x8, [sp, #0x58]
00000000004c0c40	str	x8, [x0, #0x38]
00000000004c0c44	add	x0, x0, #0x40
00000000004c0c48	mov	x1, x20
00000000004c0c4c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004c0c50	add	x0, x23, #0x58
00000000004c0c54	mov	x1, x21
00000000004c0c58	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004c0c5c	ldrb	w8, [sp, #0x8f]
00000000004c0c60	sxtb	w9, w8
00000000004c0c64	ldr	x10, [sp, #0x80]
00000000004c0c68	cmp	w9, #0x0
00000000004c0c6c	csel	x8, x10, x8, lt
00000000004c0c70	cbz	x8, 0x4c0cb8
00000000004c0c74	str	x21, [sp, #0x20]
00000000004c0c78	adrp	x2, 442 ; 0x67a000
00000000004c0c7c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004c0c80	add	x3, sp, #0x20
00000000004c0c84	add	x4, sp, #0x8
00000000004c0c88	mov	x0, x22
00000000004c0c8c	mov	x1, x21
00000000004c0c90	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ToolbarContext20DataSourceDefinitionEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000004c0c94	mov	x22, x0
00000000004c0c98	ldr	x8, [sp, #0x58]
00000000004c0c9c	str	x8, [x0, #0x38]
00000000004c0ca0	add	x0, x0, #0x40
00000000004c0ca4	mov	x1, x20
00000000004c0ca8	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004c0cac	add	x0, x22, #0x58
00000000004c0cb0	mov	x1, x21
00000000004c0cb4	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004c0cb8	ldr	x10, [x19, #0x18]!
00000000004c0cbc	cbz	x10, 0x4c0cf8
00000000004c0cc0	ldr	w8, [sp, #0x58]
00000000004c0cc4	mov	x9, x19
00000000004c0cc8	ldr	w11, [x10, #0x20]
00000000004c0ccc	add	x12, x10, #0x8
00000000004c0cd0	cmp	w11, w8
00000000004c0cd4	csel	x11, x12, x10, lo
00000000004c0cd8	csel	x9, x9, x10, lo
00000000004c0cdc	ldr	x10, [x11]
00000000004c0ce0	cbnz	x10, 0x4c0cc8
00000000004c0ce4	cmp	x9, x19
00000000004c0ce8	b.eq	0x4c0cf8
00000000004c0cec	ldr	w9, [x9, #0x20]
00000000004c0cf0	cmp	w8, w9
00000000004c0cf4	b.hs	0x4c0d34
00000000004c0cf8	mov	w0, #0x60
00000000004c0cfc	bl	0x5759bc ; symbol stub for: __Znwm
00000000004c0d00	mov	x20, x0
00000000004c0d04	add	x21, sp, #0x58
00000000004c0d08	add	x1, sp, #0x58
00000000004c0d0c	bl	__ZN14ToolbarContext12GlobalSourceC1ERKNS_20DataSourceDefinitionE
00000000004c0d10	sub	x0, x19, #0x8
00000000004c0d14	str	x21, [sp, #0x20]
00000000004c0d18	adrp	x2, 442 ; 0x67a000
00000000004c0d1c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004c0d20	add	x1, sp, #0x58
00000000004c0d24	add	x3, sp, #0x20
00000000004c0d28	add	x4, sp, #0x8
00000000004c0d2c	bl	__ZNSt3__16__treeINS_12__value_typeIjPN14ToolbarContext17StatusBroadcasterEEENS_19__map_value_compareIjS5_NS_4lessIjEELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIjJRKNS_21piecewise_construct_tENS_5tupleIJRKjEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000004c0d30	str	x20, [x0, #0x28]
00000000004c0d34	ldrsb	w8, [sp, #0x8f]
00000000004c0d38	tbz	w8, #0x1f, 0x4c0d44
00000000004c0d3c	ldr	x0, [sp, #0x78]
00000000004c0d40	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c0d44	ldrsb	w8, [sp, #0x77]
00000000004c0d48	tbz	w8, #0x1f, 0x4c0d54
00000000004c0d4c	ldr	x0, [sp, #0x60]
00000000004c0d50	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c0d54	ldp	x29, x30, [sp, #0xe0]
00000000004c0d58	ldp	x20, x19, [sp, #0xd0]
00000000004c0d5c	ldp	x22, x21, [sp, #0xc0]
00000000004c0d60	ldp	x24, x23, [sp, #0xb0]
00000000004c0d64	ldp	x26, x25, [sp, #0xa0]
00000000004c0d68	add	sp, sp, #0xf0
00000000004c0d6c	ret
00000000004c0d70	mov	x19, x0
00000000004c0d74	ldrsb	w8, [sp, #0x1f]
00000000004c0d78	tbz	w8, #0x1f, 0x4c0de4
00000000004c0d7c	ldr	x0, [sp, #0x8]
00000000004c0d80	b	0x4c0db0
00000000004c0d84	mov	x19, x0
00000000004c0d88	b	0x4c0dd0
00000000004c0d8c	b	0x4c0de0
00000000004c0d90	mov	x19, x0
00000000004c0d94	ldrsb	w8, [sp, #0x77]
00000000004c0d98	tbz	w8, #0x1f, 0x4c0dec
00000000004c0d9c	ldr	x0, [sp, #0x60]
00000000004c0da0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c0da4	b	0x4c0dec
00000000004c0da8	mov	x19, x0
00000000004c0dac	mov	x0, x20
00000000004c0db0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c0db4	b	0x4c0de4
00000000004c0db8	b	0x4c0de0
00000000004c0dbc	mov	x19, x0
00000000004c0dc0	ldrsb	w8, [sp, #0x1f]
00000000004c0dc4	tbz	w8, #0x1f, 0x4c0dd0
00000000004c0dc8	ldr	x0, [sp, #0x8]
00000000004c0dcc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c0dd0	add	x0, sp, #0x20
00000000004c0dd4	bl	__ZN14ToolbarContext20DataSourceDefinitionD1Ev
00000000004c0dd8	b	0x4c0de4
00000000004c0ddc	b	0x4c0de0
00000000004c0de0	mov	x19, x0
00000000004c0de4	add	x0, sp, #0x58
00000000004c0de8	bl	__ZN14ToolbarContext20DataSourceDefinitionD1Ev
00000000004c0dec	mov	x0, x19
00000000004c0df0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::Context::LoadGUIFolder(boost::shared_ptr<MacFileReference> const&, std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14ToolbarContext7Context13LoadGUIFolderERKN5boost10shared_ptrI16MacFileReferenceEERKNSt3__112basic_stringIDsNS7_11char_traitsIDsEENS7_9allocatorIDsEEEERKNS8_IcNS9_IcEENSB_IcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：243 行

```asm
00000000004c49c8	sub	sp, sp, #0xb0
00000000004c49cc	stp	x28, x27, [sp, #0x50]
00000000004c49d0	stp	x26, x25, [sp, #0x60]
00000000004c49d4	stp	x24, x23, [sp, #0x70]
00000000004c49d8	stp	x22, x21, [sp, #0x80]
00000000004c49dc	stp	x20, x19, [sp, #0x90]
00000000004c49e0	stp	x29, x30, [sp, #0xa0]
00000000004c49e4	add	x29, sp, #0xa0
00000000004c49e8	mov	x21, x3
00000000004c49ec	mov	x19, x2
00000000004c49f0	mov	x22, x1
00000000004c49f4	mov	x20, x0
00000000004c49f8	mov	x1, x3
00000000004c49fc	bl	__ZN14ToolbarContext7Context17SetCurrentThemeIDERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000004c4a00	mov	x0, x20
00000000004c4a04	mov	x1, x22
00000000004c4a08	mov	x2, x19
00000000004c4a0c	bl	__ZN14ToolbarContext7Context13LoadGUIFolderERKN5boost10shared_ptrI16MacFileReferenceEERKNSt3__112basic_stringIDsNS7_11char_traitsIDsEENS7_9allocatorIDsEEEE
00000000004c4a10	ldr	x22, [x22]
00000000004c4a14	adrp	x1, 374 ; 0x63a000
00000000004c4a18	add	x1, x1, #0x5df ; literal pool for: "Themes"
00000000004c4a1c	add	x0, sp, #0x10
00000000004c4a20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c4a24	add	x8, sp, #0x28
00000000004c4a28	add	x0, sp, #0x10
00000000004c4a2c	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004c4a30	ldr	x8, [x22]
00000000004c4a34	ldr	x9, [x8, #0x88]
00000000004c4a38	add	x8, sp, #0x40
00000000004c4a3c	add	x1, sp, #0x28
00000000004c4a40	mov	x0, x22
00000000004c4a44	blr	x9
00000000004c4a48	ldrsb	w8, [sp, #0x3f]
00000000004c4a4c	tbz	w8, #0x1f, 0x4c4a58
00000000004c4a50	ldr	x0, [sp, #0x28]
00000000004c4a54	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c4a58	ldrsb	w8, [sp, #0x27]
00000000004c4a5c	tbz	w8, #0x1f, 0x4c4a68
00000000004c4a60	ldr	x0, [sp, #0x10]
00000000004c4a64	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c4a68	ldr	x0, [sp, #0x40]
00000000004c4a6c	cbz	x0, 0x4c4cd8
00000000004c4a70	ldr	x8, [x0]
00000000004c4a74	ldr	x8, [x8, #0x68]
00000000004c4a78	blr	x8
00000000004c4a7c	cbz	w0, 0x4c4cd8
00000000004c4a80	stp	xzr, xzr, [sp, #0x10]
00000000004c4a84	add	x23, x20, #0x110
00000000004c4a88	mov	x0, x23
00000000004c4a8c	mov	x1, x21
00000000004c4a90	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrIN14ToolbarContext5ThemeEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE4findIS7_EENS_15__tree_iteratorISD_PNS_11__tree_nodeISD_PvEElEERKT_
00000000004c4a94	mov	x22, x0
00000000004c4a98	add	x8, x20, #0x118
00000000004c4a9c	cmp	x8, x0
00000000004c4aa0	b.eq	0x4c4ad0
00000000004c4aa4	add	x8, sp, #0x28
00000000004c4aa8	add	x0, x8, #0x8
00000000004c4aac	ldp	x24, x8, [x22, #0x38]
00000000004c4ab0	str	x8, [sp, #0x30]
00000000004c4ab4	cbz	x8, 0x4c4c38
00000000004c4ab8	add	x8, x8, #0x8
00000000004c4abc	mov	w9, #0x1
00000000004c4ac0	ldadd	w9, w8, [x8]
00000000004c4ac4	ldr	x9, [sp, #0x30]
00000000004c4ac8	ldr	x8, [sp, #0x18]
00000000004c4acc	b	0x4c4c3c
00000000004c4ad0	ldr	x27, [x23]
00000000004c4ad4	cmp	x27, x22
00000000004c4ad8	b.eq	0x4c4ccc
00000000004c4adc	mov	x28, #0x0
00000000004c4ae0	mov	x24, #0x0
00000000004c4ae4	add	x8, sp, #0x28
00000000004c4ae8	add	x23, x8, #0x8
00000000004c4aec	ldr	x0, [x27, #0x38]
00000000004c4af0	ldr	x8, [x0]
00000000004c4af4	ldr	x8, [x8, #0x28]
00000000004c4af8	blr	x8
00000000004c4afc	str	x0, [sp]
00000000004c4b00	add	x8, sp, #0x28
00000000004c4b04	mov	x0, sp
00000000004c4b08	bl	__Z20StringFromUserStringRKPK10__CFString
00000000004c4b0c	ldrb	w8, [x21, #0x17]
00000000004c4b10	sxtb	w9, w8
00000000004c4b14	ldr	x10, [x21, #0x8]
00000000004c4b18	cmp	w9, #0x0
00000000004c4b1c	csel	x2, x10, x8, lt
00000000004c4b20	ldrb	w9, [sp, #0x3f]
00000000004c4b24	sxtb	w26, w9
00000000004c4b28	ldr	x10, [sp, #0x30]
00000000004c4b2c	cmp	w26, #0x0
00000000004c4b30	csel	x9, x10, x9, lt
00000000004c4b34	cmp	x2, x9
00000000004c4b38	b.ne	0x4c4b7c
00000000004c4b3c	ldr	x9, [sp, #0x28]
00000000004c4b40	cmp	w26, #0x0
00000000004c4b44	add	x10, sp, #0x28
00000000004c4b48	csel	x1, x9, x10, lt
00000000004c4b4c	tbnz	w8, #0x7, 0x4c4b88
00000000004c4b50	cbz	x2, 0x4c4ba4
00000000004c4b54	sub	x8, x8, #0x1
00000000004c4b58	mov	x9, x21
00000000004c4b5c	ldrb	w10, [x9], #0x1
00000000004c4b60	ldrb	w11, [x1], #0x1
00000000004c4b64	cmp	w10, w11
00000000004c4b68	cset	w25, eq
00000000004c4b6c	ccmp	x8, #0x0, #0x4, eq
00000000004c4b70	sub	x8, x8, #0x1
00000000004c4b74	b.ne	0x4c4b5c
00000000004c4b78	b	0x4c4b98
00000000004c4b7c	mov	w25, #0x0
00000000004c4b80	tbz	w26, #0x1f, 0x4c4b9c
00000000004c4b84	b	0x4c4bac
00000000004c4b88	ldr	x0, [x21]
00000000004c4b8c	bl	0x575e84 ; symbol stub for: _memcmp
00000000004c4b90	cmp	w0, #0x0
00000000004c4b94	cset	w25, eq
00000000004c4b98	tbnz	w26, #0x1f, 0x4c4bac
00000000004c4b9c	cbnz	w25, 0x4c4bb8
00000000004c4ba0	b	0x4c4bf8
00000000004c4ba4	mov	w25, #0x1
00000000004c4ba8	tbz	w26, #0x1f, 0x4c4b9c
00000000004c4bac	ldr	x0, [sp, #0x28]
00000000004c4bb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c4bb4	cbz	w25, 0x4c4bf8
00000000004c4bb8	ldp	x25, x8, [x27, #0x38]
00000000004c4bbc	str	x8, [sp, #0x30]
00000000004c4bc0	cbz	x8, 0x4c4bdc
00000000004c4bc4	add	x8, x8, #0x8
00000000004c4bc8	mov	w9, #0x1
00000000004c4bcc	ldadd	w9, w8, [x8]
00000000004c4bd0	ldr	x26, [sp, #0x30]
00000000004c4bd4	ldr	x28, [sp, #0x18]
00000000004c4bd8	b	0x4c4be0
00000000004c4bdc	mov	x26, #0x0
00000000004c4be0	stp	x25, x26, [sp, #0x10]
00000000004c4be4	stp	x24, x28, [sp, #0x28]
00000000004c4be8	mov	x0, x23
00000000004c4bec	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c4bf0	mov	x28, x26
00000000004c4bf4	mov	x24, x25
00000000004c4bf8	ldr	x9, [x27, #0x8]
00000000004c4bfc	cbz	x9, 0x4c4c10
00000000004c4c00	mov	x8, x9
00000000004c4c04	ldr	x9, [x9]
00000000004c4c08	cbnz	x9, 0x4c4c00
00000000004c4c0c	b	0x4c4c24
00000000004c4c10	ldr	x8, [x27, #0x10]
00000000004c4c14	ldr	x9, [x8]
00000000004c4c18	cmp	x9, x27
00000000004c4c1c	mov	x27, x8
00000000004c4c20	b.ne	0x4c4c10
00000000004c4c24	mov	x27, x8
00000000004c4c28	cmp	x8, x22
00000000004c4c2c	b.ne	0x4c4aec
00000000004c4c30	cbnz	x24, 0x4c4c4c
00000000004c4c34	b	0x4c4ccc
00000000004c4c38	mov	x9, #0x0
00000000004c4c3c	stp	x24, x9, [sp, #0x10]
00000000004c4c40	stp	xzr, x8, [sp, #0x28]
00000000004c4c44	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c4c48	cbz	x24, 0x4c4ccc
00000000004c4c4c	add	x0, x20, #0x230
00000000004c4c50	add	x1, sp, #0x10
00000000004c4c54	bl	__ZN5boost10shared_ptrIN14ToolbarContext5ThemeEEaSERKS3_
00000000004c4c58	ldr	x0, [sp, #0x10]
00000000004c4c5c	ldr	x8, [x0]
00000000004c4c60	ldr	x8, [x8, #0x28]
00000000004c4c64	blr	x8
00000000004c4c68	add	x8, sp, #0x28
00000000004c4c6c	bl	0x573370 ; symbol stub for: __Z24CFStringGetUnicodeStringPK10__CFString
00000000004c4c70	ldr	x0, [sp, #0x40]
00000000004c4c74	ldr	x8, [x0]
00000000004c4c78	ldr	x9, [x8, #0x88]
00000000004c4c7c	mov	x8, sp
00000000004c4c80	add	x1, sp, #0x28
00000000004c4c84	blr	x9
00000000004c4c88	ldr	x0, [sp]
00000000004c4c8c	cbz	x0, 0x4c4cb0
00000000004c4c90	ldr	x8, [x0]
00000000004c4c94	ldr	x8, [x8, #0x68]
00000000004c4c98	blr	x8
00000000004c4c9c	cbz	w0, 0x4c4cb0
00000000004c4ca0	mov	x1, sp
00000000004c4ca4	mov	x0, x20
00000000004c4ca8	mov	x2, x19
00000000004c4cac	bl	__ZN14ToolbarContext7Context13LoadGUIFolderERKN5boost10shared_ptrI16MacFileReferenceEERKNSt3__112basic_stringIDsNS7_11char_traitsIDsEENS7_9allocatorIDsEEEE
00000000004c4cb0	mov	x8, sp
00000000004c4cb4	add	x0, x8, #0x8
00000000004c4cb8	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c4cbc	ldrsb	w8, [sp, #0x3f]
00000000004c4cc0	tbz	w8, #0x1f, 0x4c4ccc
00000000004c4cc4	ldr	x0, [sp, #0x28]
00000000004c4cc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c4ccc	add	x8, sp, #0x10
00000000004c4cd0	add	x0, x8, #0x8
00000000004c4cd4	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c4cd8	add	x8, sp, #0x40
00000000004c4cdc	add	x0, x8, #0x8
00000000004c4ce0	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c4ce4	ldp	x29, x30, [sp, #0xa0]
00000000004c4ce8	ldp	x20, x19, [sp, #0x90]
00000000004c4cec	ldp	x22, x21, [sp, #0x80]
00000000004c4cf0	ldp	x24, x23, [sp, #0x70]
00000000004c4cf4	ldp	x26, x25, [sp, #0x60]
00000000004c4cf8	ldp	x28, x27, [sp, #0x50]
00000000004c4cfc	add	sp, sp, #0xb0
00000000004c4d00	ret
00000000004c4d04	mov	x19, x0
00000000004c4d08	mov	x8, sp
00000000004c4d0c	add	x0, x8, #0x8
00000000004c4d10	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c4d14	b	0x4c4d1c
00000000004c4d18	mov	x19, x0
00000000004c4d1c	ldrsb	w8, [sp, #0x3f]
00000000004c4d20	tbz	w8, #0x1f, 0x4c4d74
00000000004c4d24	ldr	x0, [sp, #0x28]
00000000004c4d28	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c4d2c	b	0x4c4d74
00000000004c4d30	b	0x4c4d70
00000000004c4d34	b	0x4c4d70
00000000004c4d38	mov	x19, x0
00000000004c4d3c	b	0x4c4d80
00000000004c4d40	mov	x19, x0
00000000004c4d44	ldrsb	w8, [sp, #0x3f]
00000000004c4d48	tbz	w8, #0x1f, 0x4c4d5c
00000000004c4d4c	ldr	x0, [sp, #0x28]
00000000004c4d50	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c4d54	b	0x4c4d5c
00000000004c4d58	mov	x19, x0
00000000004c4d5c	ldrsb	w8, [sp, #0x27]
00000000004c4d60	tbz	w8, #0x1f, 0x4c4d8c
00000000004c4d64	ldr	x0, [sp, #0x10]
00000000004c4d68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c4d6c	b	0x4c4d8c
00000000004c4d70	mov	x19, x0
00000000004c4d74	add	x8, sp, #0x10
00000000004c4d78	add	x0, x8, #0x8
00000000004c4d7c	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c4d80	add	x8, sp, #0x40
00000000004c4d84	add	x0, x8, #0x8
00000000004c4d88	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c4d8c	mov	x0, x19
00000000004c4d90	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::MenuSet::SContainsAValidMenuSet(boost::shared_ptr<MacFileReference> const&)`

- **符号原名**：`__ZN14ToolbarContext7MenuSet22SContainsAValidMenuSetERKN5boost10shared_ptrI16MacFileReferenceEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：238 行

```asm
00000000001f6274	sub	sp, sp, #0xc0
00000000001f6278	stp	x28, x27, [sp, #0x60]
00000000001f627c	stp	x26, x25, [sp, #0x70]
00000000001f6280	stp	x24, x23, [sp, #0x80]
00000000001f6284	stp	x22, x21, [sp, #0x90]
00000000001f6288	stp	x20, x19, [sp, #0xa0]
00000000001f628c	stp	x29, x30, [sp, #0xb0]
00000000001f6290	add	x29, sp, #0xb0
00000000001f6294	ldr	x19, [x0]
00000000001f6298	adrp	x1, 1070 ; 0x624000
00000000001f629c	add	x1, x1, #0x3c7 ; literal pool for: "Menus.xml"
00000000001f62a0	add	x0, sp, #0x20
00000000001f62a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001f62a8	add	x8, sp, #0x38
00000000001f62ac	add	x0, sp, #0x20
00000000001f62b0	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001f62b4	ldr	x8, [x19]
00000000001f62b8	ldr	x9, [x8, #0x88]
00000000001f62bc	add	x8, sp, #0x50
00000000001f62c0	add	x1, sp, #0x38
00000000001f62c4	mov	x0, x19
00000000001f62c8	blr	x9
00000000001f62cc	ldrsb	w8, [sp, #0x4f]
00000000001f62d0	tbz	w8, #0x1f, 0x1f62dc
00000000001f62d4	ldr	x0, [sp, #0x38]
00000000001f62d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f62dc	ldrsb	w8, [sp, #0x37]
00000000001f62e0	tbz	w8, #0x1f, 0x1f62ec
00000000001f62e4	ldr	x0, [sp, #0x20]
00000000001f62e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f62ec	ldr	x0, [sp, #0x50]
00000000001f62f0	cbz	x0, 0x1f6554
00000000001f62f4	ldr	x8, [x0]
00000000001f62f8	ldr	x8, [x8, #0x70]
00000000001f62fc	blr	x8
00000000001f6300	cbz	w0, 0x1f6554
00000000001f6304	add	x8, sp, #0x20
00000000001f6308	add	x0, sp, #0x50
00000000001f630c	bl	__ZN13LiteXMLParser7SCreateERN5boost10shared_ptrI16MacFileReferenceEE
00000000001f6310	ldr	x0, [sp, #0x20]
00000000001f6314	cbz	x0, 0x1f655c
00000000001f6318	ldr	x8, [x0]
00000000001f631c	ldr	x8, [x8, #0x18]
00000000001f6320	blr	x8
00000000001f6324	mov	x20, x0
00000000001f6328	cmp	w0, #0x1
00000000001f632c	b.lt	0x1f655c
00000000001f6330	mov	w25, #0x0
00000000001f6334	mov	w21, #0x0
00000000001f6338	mov	w24, #0x654d
00000000001f633c	movk	w24, #0x756e, lsl #16
00000000001f6340	mov	w26, #0x6e75
00000000001f6344	movk	w26, #0x4d65, lsl #16
00000000001f6348	mov	x8, sp
00000000001f634c	add	x22, x8, #0x8
00000000001f6350	add	x8, sp, #0x10
00000000001f6354	add	x19, x8, #0x8
00000000001f6358	mov	w28, #-0x1
00000000001f635c	ldr	x0, [sp, #0x20]
00000000001f6360	ldr	x8, [x0]
00000000001f6364	ldr	x9, [x8, #0x20]
00000000001f6368	add	x8, sp, #0x10
00000000001f636c	mov	x1, x21
00000000001f6370	blr	x9
00000000001f6374	ldr	x0, [sp, #0x10]
00000000001f6378	ldr	x8, [x0]
00000000001f637c	ldr	x9, [x8, #0x28]
00000000001f6380	add	x8, sp, #0x38
00000000001f6384	blr	x9
00000000001f6388	ldrsb	w8, [sp, #0x4f]
00000000001f638c	tbnz	w8, #0x1f, 0x1f63bc
00000000001f6390	cmp	w8, #0x7
00000000001f6394	b.ne	0x1f6538
00000000001f6398	ldr	w8, [sp, #0x38]
00000000001f639c	eor	w8, w8, w24
00000000001f63a0	ldur	w9, [sp, #0x3b]
00000000001f63a4	mov	w10, #0x5375
00000000001f63a8	movk	w10, #0x7465, lsl #16
00000000001f63ac	eor	w9, w9, w10
00000000001f63b0	orr	w8, w8, w9
00000000001f63b4	cbnz	w8, 0x1f6538
00000000001f63b8	b	0x1f63ec
00000000001f63bc	ldp	x0, x8, [sp, #0x38]
00000000001f63c0	cmp	x8, #0x7
00000000001f63c4	b.ne	0x1f651c
00000000001f63c8	ldr	w8, [x0]
00000000001f63cc	eor	w8, w8, w24
00000000001f63d0	ldur	w9, [x0, #0x3]
00000000001f63d4	mov	w10, #0x5375
00000000001f63d8	movk	w10, #0x7465, lsl #16
00000000001f63dc	eor	w9, w9, w10
00000000001f63e0	orr	w23, w8, w9
00000000001f63e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f63e8	cbnz	w23, 0x1f6538
00000000001f63ec	ldr	x0, [sp, #0x10]
00000000001f63f0	ldr	x8, [x0]
00000000001f63f4	ldr	x8, [x8, #0x18]
00000000001f63f8	blr	x8
00000000001f63fc	mov	x23, x0
00000000001f6400	and	w8, w25, #0x1
00000000001f6404	cmp	w0, #0x1
00000000001f6408	ccmp	w8, #0x0, #0x0, ge
00000000001f640c	b.ne	0x1f6538
00000000001f6410	mov	w24, #0x0
00000000001f6414	ldr	x0, [sp, #0x10]
00000000001f6418	ldr	x8, [x0]
00000000001f641c	ldr	x9, [x8, #0x20]
00000000001f6420	mov	x8, sp
00000000001f6424	mov	x1, x24
00000000001f6428	blr	x9
00000000001f642c	ldr	x0, [sp]
00000000001f6430	ldr	x8, [x0]
00000000001f6434	ldr	x9, [x8, #0x28]
00000000001f6438	add	x8, sp, #0x38
00000000001f643c	blr	x9
00000000001f6440	ldrsb	w8, [sp, #0x4f]
00000000001f6444	tbnz	w8, #0x1f, 0x1f6490
00000000001f6448	cmp	w8, #0x7
00000000001f644c	b.ne	0x1f6504
00000000001f6450	ldr	w8, [sp, #0x38]
00000000001f6454	rev	w8, w8
00000000001f6458	mov	w9, #0x6e75
00000000001f645c	movk	w9, #0x4d65, lsl #16
00000000001f6460	cmp	w8, w26
00000000001f6464	b.ne	0x1f64dc
00000000001f6468	ldur	w8, [sp, #0x3b]
00000000001f646c	rev	w8, w8
00000000001f6470	mov	w9, #0x6172
00000000001f6474	movk	w9, #0x7542, lsl #16
00000000001f6478	mov	w10, #0x6172
00000000001f647c	movk	w10, #0x7542, lsl #16
00000000001f6480	cmp	w8, w10
00000000001f6484	b.ne	0x1f64dc
00000000001f6488	mov	w8, #0x0
00000000001f648c	b	0x1f64e4
00000000001f6490	ldp	x0, x8, [sp, #0x38]
00000000001f6494	cmp	x8, #0x7
00000000001f6498	b.ne	0x1f64ec
00000000001f649c	ldr	w8, [x0]
00000000001f64a0	rev	w8, w8
00000000001f64a4	mov	w9, #0x6e75
00000000001f64a8	movk	w9, #0x4d65, lsl #16
00000000001f64ac	cmp	w8, w26
00000000001f64b0	b.ne	0x1f64f4
00000000001f64b4	ldur	w8, [x0, #0x3]
00000000001f64b8	rev	w8, w8
00000000001f64bc	mov	w9, #0x6172
00000000001f64c0	movk	w9, #0x7542, lsl #16
00000000001f64c4	mov	w10, #0x6172
00000000001f64c8	movk	w10, #0x7542, lsl #16
00000000001f64cc	cmp	w8, w10
00000000001f64d0	b.ne	0x1f64f4
00000000001f64d4	mov	w27, #0x0
00000000001f64d8	b	0x1f64fc
00000000001f64dc	cmp	w8, w9
00000000001f64e0	cneg	w8, w28, hs
00000000001f64e4	cbnz	w8, 0x1f6504
00000000001f64e8	b	0x1f6524
00000000001f64ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f64f0	b	0x1f6504
00000000001f64f4	cmp	w8, w9
00000000001f64f8	cneg	w27, w28, hs
00000000001f64fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f6500	cbz	w27, 0x1f6524
00000000001f6504	mov	x0, x22
00000000001f6508	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f650c	add	w24, w24, #0x1
00000000001f6510	cmp	w24, w23
00000000001f6514	b.lt	0x1f6414
00000000001f6518	b	0x1f6530
00000000001f651c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f6520	b	0x1f6538
00000000001f6524	mov	x0, x22
00000000001f6528	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f652c	mov	w25, #0x1
00000000001f6530	mov	w24, #0x654d
00000000001f6534	movk	w24, #0x756e, lsl #16
00000000001f6538	mov	x0, x19
00000000001f653c	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f6540	add	w21, w21, #0x1
00000000001f6544	cmp	w21, w20
00000000001f6548	b.ge	0x1f6560
00000000001f654c	tbz	w25, #0x0, 0x1f635c
00000000001f6550	b	0x1f6560
00000000001f6554	mov	w19, #0x0
00000000001f6558	b	0x1f6570
00000000001f655c	mov	w25, #0x0
00000000001f6560	add	x8, sp, #0x20
00000000001f6564	add	x0, x8, #0x8
00000000001f6568	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f656c	and	w19, w25, #0x1
00000000001f6570	add	x8, sp, #0x50
00000000001f6574	add	x0, x8, #0x8
00000000001f6578	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f657c	mov	x0, x19
00000000001f6580	ldp	x29, x30, [sp, #0xb0]
00000000001f6584	ldp	x20, x19, [sp, #0xa0]
00000000001f6588	ldp	x22, x21, [sp, #0x90]
00000000001f658c	ldp	x24, x23, [sp, #0x80]
00000000001f6590	ldp	x26, x25, [sp, #0x70]
00000000001f6594	ldp	x28, x27, [sp, #0x60]
00000000001f6598	add	sp, sp, #0xc0
00000000001f659c	ret
00000000001f65a0	b	0x1f65e8
00000000001f65a4	b	0x1f65a8
00000000001f65a8	mov	x20, x0
00000000001f65ac	b	0x1f6618
00000000001f65b0	b	0x1f6600
00000000001f65b4	mov	x20, x0
00000000001f65b8	ldrsb	w8, [sp, #0x4f]
00000000001f65bc	tbz	w8, #0x1f, 0x1f65d0
00000000001f65c0	ldr	x0, [sp, #0x38]
00000000001f65c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f65c8	b	0x1f65d0
00000000001f65cc	mov	x20, x0
00000000001f65d0	ldrsb	w8, [sp, #0x37]
00000000001f65d4	tbz	w8, #0x1f, 0x1f6624
00000000001f65d8	ldr	x0, [sp, #0x20]
00000000001f65dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f65e0	b	0x1f6624
00000000001f65e4	b	0x1f6600
00000000001f65e8	mov	x20, x0
00000000001f65ec	b	0x1f660c
00000000001f65f0	mov	x20, x0
00000000001f65f4	mov	x0, x22
00000000001f65f8	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f65fc	b	0x1f6604
00000000001f6600	mov	x20, x0
00000000001f6604	mov	x0, x19
00000000001f6608	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f660c	add	x8, sp, #0x20
00000000001f6610	add	x0, x8, #0x8
00000000001f6614	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f6618	add	x8, sp, #0x50
00000000001f661c	add	x0, x8, #0x8
00000000001f6620	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f6624	mov	x0, x20
00000000001f6628	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::XMLCommand::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN14ToolbarContext10XMLCommand13AddSubelementERKN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：234 行

```asm
00000000001c58f0	sub	sp, sp, #0x70
00000000001c58f4	stp	x20, x19, [sp, #0x50]
00000000001c58f8	stp	x29, x30, [sp, #0x60]
00000000001c58fc	add	x29, sp, #0x60
00000000001c5900	mov	x20, x1
00000000001c5904	mov	x19, x0
00000000001c5908	bl	__ZN14XMLBasedObject13AddSubelementERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000001c590c	tbz	w0, #0x0, 0x1c5918
00000000001c5910	mov	w19, #0x1
00000000001c5914	b	0x1c5c3c
00000000001c5918	ldr	x0, [x20]
00000000001c591c	ldr	x8, [x0]
00000000001c5920	ldr	x9, [x8, #0x28]
00000000001c5924	sub	x8, x29, #0x28
00000000001c5928	blr	x9
00000000001c592c	ldursb	w9, [x29, #-0x11]
00000000001c5930	and	w8, w9, #0xff
00000000001c5934	tbnz	w9, #0x1f, 0x1c5990
00000000001c5938	cmp	w8, #0x7
00000000001c593c	b.eq	0x1c5a68
00000000001c5940	cmp	w8, #0x11
00000000001c5944	b.ne	0x1c5af4
00000000001c5948	mov	x8, #0x6f43
00000000001c594c	movk	x8, #0x6d6d, lsl #16
00000000001c5950	movk	x8, #0x6e61, lsl #32
00000000001c5954	movk	x8, #0x4564, lsl #48
00000000001c5958	ldp	x9, x10, [x29, #-0x28]
00000000001c595c	eor	x8, x9, x8
00000000001c5960	mov	x9, #0x7571
00000000001c5964	movk	x9, #0x7669, lsl #16
00000000001c5968	movk	x9, #0x6c61, lsl #32
00000000001c596c	movk	x9, #0x6e65, lsl #48
00000000001c5970	eor	x9, x10, x9
00000000001c5974	ldurb	w10, [x29, #-0x18]
00000000001c5978	mov	w11, #0x74
00000000001c597c	eor	x10, x10, x11
00000000001c5980	orr	x8, x8, x9
00000000001c5984	orr	x8, x8, x10
00000000001c5988	cbnz	x8, 0x1c5aec
00000000001c598c	b	0x1c5b68
00000000001c5990	ldur	x9, [x29, #-0x20]
00000000001c5994	cmp	x9, #0x7
00000000001c5998	b.eq	0x1c59f4
00000000001c599c	cmp	x9, #0x11
00000000001c59a0	b.ne	0x1c5aec
00000000001c59a4	ldur	x10, [x29, #-0x28]
00000000001c59a8	mov	x11, #0x6f43
00000000001c59ac	movk	x11, #0x6d6d, lsl #16
00000000001c59b0	movk	x11, #0x6e61, lsl #32
00000000001c59b4	movk	x11, #0x4564, lsl #48
00000000001c59b8	ldp	x12, x13, [x10]
00000000001c59bc	eor	x11, x12, x11
00000000001c59c0	mov	x12, #0x7571
00000000001c59c4	movk	x12, #0x7669, lsl #16
00000000001c59c8	movk	x12, #0x6c61, lsl #32
00000000001c59cc	movk	x12, #0x6e65, lsl #48
00000000001c59d0	eor	x12, x13, x12
00000000001c59d4	ldrb	w10, [x10, #0x10]
00000000001c59d8	mov	w13, #0x74
00000000001c59dc	eor	x10, x10, x13
00000000001c59e0	orr	x11, x11, x12
00000000001c59e4	orr	x10, x11, x10
00000000001c59e8	cbz	x10, 0x1c5b68
00000000001c59ec	cmp	x9, #0x7
00000000001c59f0	b.ne	0x1c5aec
00000000001c59f4	mov	w10, #0x6148
00000000001c59f8	movk	w10, #0x646e, lsl #16
00000000001c59fc	ldur	x9, [x29, #-0x28]
00000000001c5a00	ldr	w11, [x9]
00000000001c5a04	mov	w12, #0x6f43
00000000001c5a08	movk	w12, #0x6d6d, lsl #16
00000000001c5a0c	eor	w11, w11, w12
00000000001c5a10	ldur	w9, [x9, #0x3]
00000000001c5a14	mov	w12, #0x25
00000000001c5a18	orr	w12, w10, w12
00000000001c5a1c	eor	w9, w9, w12
00000000001c5a20	orr	w9, w11, w9
00000000001c5a24	cbz	w9, 0x1c5afc
00000000001c5a28	ldur	x9, [x29, #-0x20]
00000000001c5a2c	cmp	x9, #0x7
00000000001c5a30	b.ne	0x1c5aec
00000000001c5a34	ldur	x9, [x29, #-0x28]
00000000001c5a38	ldr	w11, [x9]
00000000001c5a3c	eor	w10, w11, w10
00000000001c5a40	ldur	w11, [x9, #0x3]
00000000001c5a44	mov	w12, #0x6c64
00000000001c5a48	movk	w12, #0x7265, lsl #16
00000000001c5a4c	eor	w11, w11, w12
00000000001c5a50	orr	w10, w10, w11
00000000001c5a54	cbz	w10, 0x1c5bb0
00000000001c5a58	tbnz	w8, #0x7, 0x1c5ac4
00000000001c5a5c	cmp	w8, #0x7
00000000001c5a60	b.eq	0x1c5ac0
00000000001c5a64	b	0x1c5aec
00000000001c5a68	mov	w9, #0x6148
00000000001c5a6c	movk	w9, #0x646e, lsl #16
00000000001c5a70	ldur	w10, [x29, #-0x28]
00000000001c5a74	mov	w11, #0x6f43
00000000001c5a78	movk	w11, #0x6d6d, lsl #16
00000000001c5a7c	eor	w10, w10, w11
00000000001c5a80	ldur	w11, [x29, #-0x25]
00000000001c5a84	mov	w12, #0x25
00000000001c5a88	orr	w12, w9, w12
00000000001c5a8c	eor	w11, w11, w12
00000000001c5a90	orr	w10, w10, w11
00000000001c5a94	cbz	w10, 0x1c5afc
00000000001c5a98	cmp	w8, #0x7
00000000001c5a9c	b.ne	0x1c5aec
00000000001c5aa0	ldur	w8, [x29, #-0x28]
00000000001c5aa4	eor	w8, w8, w9
00000000001c5aa8	ldur	w9, [x29, #-0x25]
00000000001c5aac	mov	w10, #0x6c64
00000000001c5ab0	movk	w10, #0x7265, lsl #16
00000000001c5ab4	eor	w9, w9, w10
00000000001c5ab8	orr	w8, w8, w9
00000000001c5abc	cbz	w8, 0x1c5bb0
00000000001c5ac0	sub	x9, x29, #0x28
00000000001c5ac4	ldr	w8, [x9]
00000000001c5ac8	mov	w10, #0x6f54
00000000001c5acc	movk	w10, #0x6c6f, lsl #16
00000000001c5ad0	eor	w8, w8, w10
00000000001c5ad4	ldur	w9, [x9, #0x3]
00000000001c5ad8	mov	w10, #0x746c
00000000001c5adc	movk	w10, #0x7069, lsl #16
00000000001c5ae0	eor	w9, w9, w10
00000000001c5ae4	orr	w8, w8, w9
00000000001c5ae8	cbz	w8, 0x1c5bec
00000000001c5aec	mov	w19, #0x0
00000000001c5af0	b	0x1c5c2c
00000000001c5af4	mov	w19, #0x0
00000000001c5af8	b	0x1c5c3c
00000000001c5afc	ldr	x20, [x20]
00000000001c5b00	adrp	x1, 1112 ; 0x61d000
00000000001c5b04	add	x1, x1, #0xa39 ; literal pool for: "command"
00000000001c5b08	add	x0, sp, #0x8
00000000001c5b0c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001c5b10	ldr	x8, [x20]
00000000001c5b14	ldr	x9, [x8, #0x40]
00000000001c5b18	add	x8, sp, #0x20
00000000001c5b1c	add	x1, sp, #0x8
00000000001c5b20	mov	x0, x20
00000000001c5b24	blr	x9
00000000001c5b28	add	x20, x19, #0x38
00000000001c5b2c	ldrsb	w8, [x19, #0x4f]
00000000001c5b30	tbz	w8, #0x1f, 0x1c5b3c
00000000001c5b34	ldr	x0, [x20]
00000000001c5b38	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c5b3c	ldr	q0, [sp, #0x20]
00000000001c5b40	str	q0, [x20]
00000000001c5b44	ldr	x8, [sp, #0x30]
00000000001c5b48	str	x8, [x20, #0x10]
00000000001c5b4c	strb	wzr, [sp, #0x37]
00000000001c5b50	strb	wzr, [sp, #0x20]
00000000001c5b54	ldrsb	w8, [sp, #0x1f]
00000000001c5b58	tbz	w8, #0x1f, 0x1c5c28
00000000001c5b5c	ldr	x0, [sp, #0x8]
00000000001c5b60	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c5b64	b	0x1c5c28
00000000001c5b68	ldr	w9, [x19, #0x78]
00000000001c5b6c	cbnz	w9, 0x1c5b80
00000000001c5b70	add	x0, x19, #0x38
00000000001c5b74	bl	__Z17GetCommandForNameRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001c5b78	mov	x9, x0
00000000001c5b7c	str	w0, [x19, #0x78]
00000000001c5b80	add	x8, sp, #0x20
00000000001c5b84	mov	x0, x20
00000000001c5b88	mov	x1, x9
00000000001c5b8c	bl	__ZN14ToolbarContext18CommandAccelerator7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEEj
00000000001c5b90	ldr	x8, [sp, #0x20]
00000000001c5b94	cbz	x8, 0x1c5c1c
00000000001c5b98	ldrb	w8, [x8, #0x41]
00000000001c5b9c	cbz	w8, 0x1c5c1c
00000000001c5ba0	add	x0, x19, #0x68
00000000001c5ba4	add	x1, sp, #0x20
00000000001c5ba8	bl	__ZN5boost10shared_ptrIN14ToolbarContext18CommandAcceleratorEEaSERKS3_
00000000001c5bac	b	0x1c5c1c
00000000001c5bb0	ldr	x20, [x20]
00000000001c5bb4	adrp	x1, 1108 ; 0x619000
00000000001c5bb8	add	x1, x1, #0xfb7 ; literal pool for: "name"
00000000001c5bbc	add	x0, sp, #0x8
00000000001c5bc0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001c5bc4	ldr	x8, [x20]
00000000001c5bc8	ldr	x9, [x8, #0x40]
00000000001c5bcc	add	x8, sp, #0x20
00000000001c5bd0	add	x1, sp, #0x8
00000000001c5bd4	mov	x0, x20
00000000001c5bd8	blr	x9
00000000001c5bdc	add	x20, x19, #0x50
00000000001c5be0	ldrsb	w8, [x19, #0x67]
00000000001c5be4	tbz	w8, #0x1f, 0x1c5b3c
00000000001c5be8	b	0x1c5b34
00000000001c5bec	add	x8, sp, #0x20
00000000001c5bf0	mov	x0, x20
00000000001c5bf4	bl	__ZN14ToolbarContext7Tooltip7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000001c5bf8	ldr	x8, [sp, #0x20]
00000000001c5bfc	cbz	x8, 0x1c5c1c
00000000001c5c00	ldrb	w8, [x8, #0xa8]
00000000001c5c04	add	x9, x19, #0x80
00000000001c5c08	add	x10, x19, #0x90
00000000001c5c0c	cmp	w8, #0x0
00000000001c5c10	csel	x0, x10, x9, eq
00000000001c5c14	add	x1, sp, #0x20
00000000001c5c18	bl	__ZN5boost10shared_ptrIN14ToolbarContext7TooltipEEaSERKS3_
00000000001c5c1c	add	x8, sp, #0x20
00000000001c5c20	add	x0, x8, #0x8
00000000001c5c24	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c5c28	mov	w19, #0x1
00000000001c5c2c	ldursb	w8, [x29, #-0x11]
00000000001c5c30	tbz	w8, #0x1f, 0x1c5c3c
00000000001c5c34	ldur	x0, [x29, #-0x28]
00000000001c5c38	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c5c3c	mov	x0, x19
00000000001c5c40	ldp	x29, x30, [sp, #0x60]
00000000001c5c44	ldp	x20, x19, [sp, #0x50]
00000000001c5c48	add	sp, sp, #0x70
00000000001c5c4c	ret
00000000001c5c50	b	0x1c5c7c
00000000001c5c54	b	0x1c5c64
00000000001c5c58	b	0x1c5c7c
00000000001c5c5c	b	0x1c5c7c
00000000001c5c60	b	0x1c5c7c
00000000001c5c64	mov	x19, x0
00000000001c5c68	ldrsb	w8, [sp, #0x1f]
00000000001c5c6c	tbz	w8, #0x1f, 0x1c5c80
00000000001c5c70	ldr	x0, [sp, #0x8]
00000000001c5c74	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c5c78	b	0x1c5c80
00000000001c5c7c	mov	x19, x0
00000000001c5c80	ldursb	w8, [x29, #-0x11]
00000000001c5c84	tbz	w8, #0x1f, 0x1c5c90
00000000001c5c88	ldur	x0, [x29, #-0x28]
00000000001c5c8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c5c90	mov	x0, x19
00000000001c5c94	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::Graphic::Complete(boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN14ToolbarContext7Graphic8CompleteERKN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：233 行

```asm
00000000004c5870	sub	sp, sp, #0x80
00000000004c5874	stp	x22, x21, [sp, #0x50]
00000000004c5878	stp	x20, x19, [sp, #0x60]
00000000004c587c	stp	x29, x30, [sp, #0x70]
00000000004c5880	add	x29, sp, #0x70
00000000004c5884	mov	x19, x0
00000000004c5888	ldrsb	w8, [x0, #0x1f]
00000000004c588c	tbnz	w8, #0x1f, 0x4c589c
00000000004c5890	and	x8, x8, #0xff
00000000004c5894	cbnz	x8, 0x4c5938
00000000004c5898	b	0x4c58a4
00000000004c589c	ldr	x8, [x19, #0x10]
00000000004c58a0	cbnz	x8, 0x4c5938
00000000004c58a4	ldr	x20, [x1]
00000000004c58a8	adrp	x1, 373 ; 0x63a000
00000000004c58ac	add	x1, x1, #0x5e6 ; literal pool for: "fileName"
00000000004c58b0	add	x0, sp, #0x20
00000000004c58b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c58b8	ldr	x8, [x20]
00000000004c58bc	ldr	x9, [x8, #0x40]
00000000004c58c0	add	x8, sp, #0x38
00000000004c58c4	add	x1, sp, #0x20
00000000004c58c8	mov	x0, x20
00000000004c58cc	blr	x9
00000000004c58d0	ldrsb	w8, [sp, #0x37]
00000000004c58d4	tbz	w8, #0x1f, 0x4c58e0
00000000004c58d8	ldr	x0, [sp, #0x20]
00000000004c58dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c58e0	ldrb	w9, [sp, #0x4f]
00000000004c58e4	sxtb	w8, w9
00000000004c58e8	ldr	x10, [sp, #0x40]
00000000004c58ec	cmp	w8, #0x0
00000000004c58f0	csel	x9, x10, x9, lt
00000000004c58f4	cbz	x9, 0x4c592c
00000000004c58f8	adrp	x1, 366 ; 0x633000
00000000004c58fc	add	x1, x1, #0xb81 ; literal pool for: "uniqueID"
00000000004c5900	add	x0, sp, #0x20
00000000004c5904	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c5908	add	x1, sp, #0x20
00000000004c590c	add	x2, sp, #0x38
00000000004c5910	mov	x0, x19
00000000004c5914	bl	__ZN14XMLBasedObject11SetPropertyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000004c5918	ldrsb	w8, [sp, #0x37]
00000000004c591c	tbz	w8, #0x1f, 0x4c5928
00000000004c5920	ldr	x0, [sp, #0x20]
00000000004c5924	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c5928	ldrb	w8, [sp, #0x4f]
00000000004c592c	tbz	w8, #0x7, 0x4c5938
00000000004c5930	ldr	x0, [sp, #0x38]
00000000004c5934	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c5938	ldrsb	w8, [x19, #0x4f]
00000000004c593c	tbnz	w8, #0x1f, 0x4c5948
00000000004c5940	and	x9, x8, #0xff
00000000004c5944	b	0x4c594c
00000000004c5948	ldr	x9, [x19, #0x40]
00000000004c594c	add	x20, x19, #0x38
00000000004c5950	cbnz	x9, 0x4c595c
00000000004c5954	ldrb	w9, [x19, #0x60]
00000000004c5958	cbz	w9, 0x4c5a7c
00000000004c595c	tbnz	w8, #0x7, 0x4c596c
00000000004c5960	and	x8, x8, #0xff
00000000004c5964	cbnz	x8, 0x4c5974
00000000004c5968	b	0x4c5a64
00000000004c596c	ldr	x8, [x19, #0x40]
00000000004c5970	cbz	x8, 0x4c5a64
00000000004c5974	add	x22, sp, #0x10
00000000004c5978	add	x8, sp, #0x10
00000000004c597c	bl	__ZN14ToolbarContext7Context22SGetCurrentImageFolderEv
00000000004c5980	ldr	x21, [sp, #0x10]
00000000004c5984	cbz	x21, 0x4c5a5c
00000000004c5988	ldr	x8, [x21]
00000000004c598c	ldr	x8, [x8, #0x68]
00000000004c5990	mov	x0, x21
00000000004c5994	blr	x8
00000000004c5998	cbz	w0, 0x4c5a5c
00000000004c599c	adrp	x1, 373 ; 0x63a000
00000000004c59a0	add	x1, x1, #0x5ef ; literal pool for: "Small"
00000000004c59a4	add	x0, sp, #0x20
00000000004c59a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c59ac	add	x8, sp, #0x38
00000000004c59b0	add	x0, sp, #0x20
00000000004c59b4	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004c59b8	ldr	x8, [x21]
00000000004c59bc	ldr	x9, [x8, #0x88]
00000000004c59c0	mov	x8, sp
00000000004c59c4	add	x1, sp, #0x38
00000000004c59c8	mov	x0, x21
00000000004c59cc	blr	x9
00000000004c59d0	ldrsb	w8, [sp, #0x4f]
00000000004c59d4	tbz	w8, #0x1f, 0x4c59e0
00000000004c59d8	ldr	x0, [sp, #0x38]
00000000004c59dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c59e0	ldrsb	w8, [sp, #0x37]
00000000004c59e4	tbz	w8, #0x1f, 0x4c59f0
00000000004c59e8	ldr	x0, [sp, #0x20]
00000000004c59ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c59f0	ldr	x0, [sp]
00000000004c59f4	cbz	x0, 0x4c5a50
00000000004c59f8	ldr	x8, [x0]
00000000004c59fc	ldr	x8, [x8, #0x68]
00000000004c5a00	blr	x8
00000000004c5a04	cbz	w0, 0x4c5a50
00000000004c5a08	ldr	x0, [sp]
00000000004c5a0c	ldr	x8, [x0]
00000000004c5a10	ldr	x9, [x8, #0x88]
00000000004c5a14	add	x21, sp, #0x20
00000000004c5a18	add	x8, sp, #0x20
00000000004c5a1c	mov	x1, x20
00000000004c5a20	blr	x9
00000000004c5a24	add	x8, sp, #0x38
00000000004c5a28	add	x0, x8, #0x8
00000000004c5a2c	add	x20, x21, #0x8
00000000004c5a30	ldp	x8, x9, [sp, #0x20]
00000000004c5a34	stp	xzr, xzr, [sp, #0x20]
00000000004c5a38	ldp	x10, x11, [x19, #0x50]
00000000004c5a3c	stp	x8, x9, [x19, #0x50]
00000000004c5a40	stp	x10, x11, [sp, #0x38]
00000000004c5a44	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c5a48	mov	x0, x20
00000000004c5a4c	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c5a50	mov	x8, sp
00000000004c5a54	add	x0, x8, #0x8
00000000004c5a58	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c5a5c	add	x0, x22, #0x8
00000000004c5a60	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c5a64	mov	w0, #0x1
00000000004c5a68	ldp	x29, x30, [sp, #0x70]
00000000004c5a6c	ldp	x20, x19, [sp, #0x60]
00000000004c5a70	ldp	x22, x21, [sp, #0x50]
00000000004c5a74	add	sp, sp, #0x80
00000000004c5a78	ret
00000000004c5a7c	ldrsb	w9, [x19, #0x8f]
00000000004c5a80	tbnz	w9, #0x1f, 0x4c5a90
00000000004c5a84	and	x9, x9, #0xff
00000000004c5a88	cbnz	x9, 0x4c595c
00000000004c5a8c	b	0x4c5a98
00000000004c5a90	ldr	x9, [x19, #0x80]
00000000004c5a94	cbnz	x9, 0x4c595c
00000000004c5a98	ldrsb	w10, [x19, #0x1f]
00000000004c5a9c	and	x9, x10, #0xff
00000000004c5aa0	tbnz	w10, #0x1f, 0x4c5ab0
00000000004c5aa4	mov	x10, x9
00000000004c5aa8	cbnz	x10, 0x4c5ab8
00000000004c5aac	b	0x4c595c
00000000004c5ab0	ldr	x10, [x19, #0x10]
00000000004c5ab4	cbz	x10, 0x4c595c
00000000004c5ab8	sxtb	w8, w9
00000000004c5abc	ldr	x10, [x19, #0x10]
00000000004c5ac0	cmp	w8, #0x0
00000000004c5ac4	csel	x21, x10, x9, lt
00000000004c5ac8	add	x1, x21, #0x4
00000000004c5acc	add	x22, sp, #0x38
00000000004c5ad0	add	x0, sp, #0x38
00000000004c5ad4	add	x2, sp, #0x20
00000000004c5ad8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000004c5adc	ldrsb	w8, [sp, #0x4f]
00000000004c5ae0	ldr	x9, [sp, #0x38]
00000000004c5ae4	cmp	w8, #0x0
00000000004c5ae8	csel	x22, x9, x22, lt
00000000004c5aec	cbz	x21, 0x4c5b10
00000000004c5af0	add	x8, x19, #0x8
00000000004c5af4	ldrsb	w9, [x19, #0x1f]
00000000004c5af8	ldr	x10, [x19, #0x8]
00000000004c5afc	cmp	w9, #0x0
00000000004c5b00	csel	x1, x10, x8, lt
00000000004c5b04	mov	x0, x22
00000000004c5b08	mov	x2, x21
00000000004c5b0c	bl	0x575e9c ; symbol stub for: _memmove
00000000004c5b10	add	x8, x22, x21
00000000004c5b14	mov	w9, #0x702e
00000000004c5b18	movk	w9, #0x676e, lsl #16
00000000004c5b1c	str	w9, [x8]
00000000004c5b20	strb	wzr, [x8, #0x4]
00000000004c5b24	add	x8, sp, #0x20
00000000004c5b28	add	x0, sp, #0x38
00000000004c5b2c	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004c5b30	ldrsb	w8, [x19, #0x4f]
00000000004c5b34	tbz	w8, #0x1f, 0x4c5b40
00000000004c5b38	ldr	x0, [x20]
00000000004c5b3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c5b40	ldr	q0, [sp, #0x20]
00000000004c5b44	str	q0, [x20]
00000000004c5b48	ldr	x8, [sp, #0x30]
00000000004c5b4c	str	x8, [x20, #0x10]
00000000004c5b50	ldrsb	w8, [sp, #0x4f]
00000000004c5b54	tbz	w8, #0x1f, 0x4c5b60
00000000004c5b58	ldr	x0, [sp, #0x38]
00000000004c5b5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c5b60	ldrb	w8, [x19, #0x4f]
00000000004c5b64	b	0x4c595c
00000000004c5b68	b	0x4c5bd0
00000000004c5b6c	b	0x4c5b70
00000000004c5b70	mov	x19, x0
00000000004c5b74	mov	x8, sp
00000000004c5b78	add	x0, x8, #0x8
00000000004c5b7c	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c5b80	b	0x4c5c00
00000000004c5b84	mov	x19, x0
00000000004c5b88	ldrsb	w8, [sp, #0x4f]
00000000004c5b8c	tbz	w8, #0x1f, 0x4c5ba0
00000000004c5b90	ldr	x0, [sp, #0x38]
00000000004c5b94	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c5b98	b	0x4c5ba0
00000000004c5b9c	mov	x19, x0
00000000004c5ba0	ldrsb	w8, [sp, #0x37]
00000000004c5ba4	tbz	w8, #0x1f, 0x4c5c00
00000000004c5ba8	ldr	x0, [sp, #0x20]
00000000004c5bac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c5bb0	b	0x4c5c00
00000000004c5bb4	b	0x4c5bfc
00000000004c5bb8	mov	x19, x0
00000000004c5bbc	ldrsb	w8, [sp, #0x37]
00000000004c5bc0	tbz	w8, #0x1f, 0x4c5bd4
00000000004c5bc4	ldr	x0, [sp, #0x20]
00000000004c5bc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c5bcc	b	0x4c5bd4
00000000004c5bd0	mov	x19, x0
00000000004c5bd4	ldrsb	w8, [sp, #0x4f]
00000000004c5bd8	tbz	w8, #0x1f, 0x4c5c0c
00000000004c5bdc	ldr	x0, [sp, #0x38]
00000000004c5be0	b	0x4c5bf4
00000000004c5be4	mov	x19, x0
00000000004c5be8	ldrsb	w8, [sp, #0x37]
00000000004c5bec	tbz	w8, #0x1f, 0x4c5c0c
00000000004c5bf0	ldr	x0, [sp, #0x20]
00000000004c5bf4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c5bf8	b	0x4c5c0c
00000000004c5bfc	mov	x19, x0
00000000004c5c00	add	x8, sp, #0x10
00000000004c5c04	add	x0, x8, #0x8
00000000004c5c08	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c5c0c	mov	x0, x19
00000000004c5c10	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::CommandAccelerator::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14ToolbarContext18CommandAccelerator11SetPropertyERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：213 行

```asm
00000000001c5258	sub	sp, sp, #0x50
00000000001c525c	stp	x22, x21, [sp, #0x20]
00000000001c5260	stp	x20, x19, [sp, #0x30]
00000000001c5264	stp	x29, x30, [sp, #0x40]
00000000001c5268	add	x29, sp, #0x40
00000000001c526c	mov	x20, x2
00000000001c5270	mov	x21, x1
00000000001c5274	mov	x19, x0
00000000001c5278	bl	__ZN14XMLBasedObject11SetPropertyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000001c527c	tbz	w0, #0x0, 0x1c5288
00000000001c5280	mov	w0, #0x1
00000000001c5284	b	0x1c5508
00000000001c5288	ldrsb	w8, [x21, #0x17]
00000000001c528c	tbnz	w8, #0x1f, 0x1c52ec
00000000001c5290	mov	w0, #0x0
00000000001c5294	and	w8, w8, #0xff
00000000001c5298	sub	w8, w8, #0x9
00000000001c529c	cmp	w8, #0x7
00000000001c52a0	b.hi	0x1c5508
00000000001c52a4	adrp	x9, 970 ; 0x58f000
00000000001c52a8	add	x9, x9, #0xee6
00000000001c52ac	adr	x10, #16
00000000001c52b0	ldrb	w11, [x9, x8]
00000000001c52b4	add	x10, x10, x11, lsl #2
00000000001c52b8	br	x10
00000000001c52bc	ldr	x8, [x21]
00000000001c52c0	mov	x9, #0x6873
00000000001c52c4	movk	x9, #0x6669, lsl #16
00000000001c52c8	movk	x9, #0x4474, lsl #32
00000000001c52cc	movk	x9, #0x776f, lsl #48
00000000001c52d0	eor	x8, x8, x9
00000000001c52d4	ldrb	w9, [x21, #0x8]
00000000001c52d8	mov	w10, #0x6e
00000000001c52dc	eor	x9, x9, x10
00000000001c52e0	orr	x8, x8, x9
00000000001c52e4	cbnz	x8, 0x1c5504
00000000001c52e8	b	0x1c551c
00000000001c52ec	ldr	x8, [x21, #0x8]
00000000001c52f0	cmp	x8, #0x9
00000000001c52f4	b.eq	0x1c533c
00000000001c52f8	cmp	x8, #0xc
00000000001c52fc	b.ne	0x1c5370
00000000001c5300	ldr	x9, [x21]
00000000001c5304	ldr	x10, [x9]
00000000001c5308	mov	x11, #0x656b
00000000001c530c	movk	x11, #0x4379, lsl #16
00000000001c5310	movk	x11, #0x6168, lsl #32
00000000001c5314	movk	x11, #0x6172, lsl #48
00000000001c5318	eor	x10, x10, x11
00000000001c531c	ldr	w9, [x9, #0x8]
00000000001c5320	mov	w11, #0x7463
00000000001c5324	movk	w11, #0x7265, lsl #16
00000000001c5328	eor	x9, x9, x11
00000000001c532c	orr	x9, x10, x9
00000000001c5330	cbz	x9, 0x1c552c
00000000001c5334	cmp	x8, #0x9
00000000001c5338	b.ne	0x1c5370
00000000001c533c	ldr	x8, [x21]
00000000001c5340	ldr	x9, [x8]
00000000001c5344	mov	x10, #0x6873
00000000001c5348	movk	x10, #0x6669, lsl #16
00000000001c534c	movk	x10, #0x4474, lsl #32
00000000001c5350	movk	x10, #0x776f, lsl #48
00000000001c5354	eor	x9, x9, x10
00000000001c5358	ldrb	w8, [x8, #0x8]
00000000001c535c	mov	w10, #0x6e
00000000001c5360	eor	x8, x8, x10
00000000001c5364	orr	x8, x9, x8
00000000001c5368	cbz	x8, 0x1c551c
00000000001c536c	ldr	x8, [x21, #0x8]
00000000001c5370	cmp	x8, #0xa
00000000001c5374	b.ne	0x1c53ac
00000000001c5378	ldr	x8, [x21]
00000000001c537c	ldr	x9, [x8]
00000000001c5380	mov	x10, #0x706f
00000000001c5384	movk	x10, #0x6974, lsl #16
00000000001c5388	movk	x10, #0x6e6f, lsl #32
00000000001c538c	movk	x10, #0x6f44, lsl #48
00000000001c5390	eor	x9, x9, x10
00000000001c5394	ldrh	w8, [x8, #0x8]
00000000001c5398	mov	w10, #0x6e77
00000000001c539c	eor	x8, x8, x10
00000000001c53a0	orr	x8, x9, x8
00000000001c53a4	cbz	x8, 0x1c547c
00000000001c53a8	ldr	x8, [x21, #0x8]
00000000001c53ac	cmp	x8, #0xb
00000000001c53b0	b.ne	0x1c53f4
00000000001c53b4	ldr	x8, [x21]
00000000001c53b8	ldr	x9, [x8]
00000000001c53bc	mov	x10, #0x6f63
00000000001c53c0	movk	x10, #0x6d6d, lsl #16
00000000001c53c4	movk	x10, #0x6e61, lsl #32
00000000001c53c8	movk	x10, #0x4464, lsl #48
00000000001c53cc	eor	x9, x9, x10
00000000001c53d0	ldur	x8, [x8, #0x3]
00000000001c53d4	mov	x10, #0x616d
00000000001c53d8	movk	x10, #0x646e, lsl #16
00000000001c53dc	movk	x10, #0x6f44, lsl #32
00000000001c53e0	movk	x10, #0x6e77, lsl #48
00000000001c53e4	eor	x8, x8, x10
00000000001c53e8	orr	x8, x9, x8
00000000001c53ec	cbz	x8, 0x1c54c4
00000000001c53f0	ldr	x8, [x21, #0x8]
00000000001c53f4	cmp	x8, #0x10
00000000001c53f8	b.ne	0x1c5504
00000000001c53fc	ldr	x21, [x21]
00000000001c5400	mov	x8, #0x6c70
00000000001c5404	movk	x8, #0x7461, lsl #16
00000000001c5408	movk	x8, #0x6f66, lsl #32
00000000001c540c	movk	x8, #0x6d72, lsl #48
00000000001c5410	ldp	x9, x10, [x21]
00000000001c5414	eor	x8, x9, x8
00000000001c5418	mov	x9, #0x7053
00000000001c541c	movk	x9, #0x6365, lsl #16
00000000001c5420	movk	x9, #0x6669, lsl #32
00000000001c5424	movk	x9, #0x6369, lsl #48
00000000001c5428	eor	x9, x10, x9
00000000001c542c	orr	x8, x8, x9
00000000001c5430	cbnz	x8, 0x1c5504
00000000001c5434	ldrsb	w8, [x20, #0x17]
00000000001c5438	tbnz	w8, #0x1f, 0x1c5564
00000000001c543c	ldr	q0, [x20]
00000000001c5440	str	q0, [sp]
00000000001c5444	ldr	x8, [x20, #0x10]
00000000001c5448	str	x8, [sp, #0x10]
00000000001c544c	b	0x1c5570
00000000001c5450	ldr	x8, [x21]
00000000001c5454	mov	x9, #0x706f
00000000001c5458	movk	x9, #0x6974, lsl #16
00000000001c545c	movk	x9, #0x6e6f, lsl #32
00000000001c5460	movk	x9, #0x6f44, lsl #48
00000000001c5464	eor	x8, x8, x9
00000000001c5468	ldrh	w9, [x21, #0x8]
00000000001c546c	mov	w10, #0x6e77
00000000001c5470	eor	x9, x9, x10
00000000001c5474	orr	x8, x8, x9
00000000001c5478	cbnz	x8, 0x1c5504
00000000001c547c	mov	x0, x20
00000000001c5480	bl	__ZN14XMLBasedObject14ValueToBooleanERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001c5484	strb	w0, [x19, #0x3f]
00000000001c5488	b	0x1c5280
00000000001c548c	ldr	x8, [x21]
00000000001c5490	mov	x9, #0x6f63
00000000001c5494	movk	x9, #0x6d6d, lsl #16
00000000001c5498	movk	x9, #0x6e61, lsl #32
00000000001c549c	movk	x9, #0x4464, lsl #48
00000000001c54a0	eor	x8, x8, x9
00000000001c54a4	ldur	x9, [x21, #0x3]
00000000001c54a8	mov	x10, #0x616d
00000000001c54ac	movk	x10, #0x646e, lsl #16
00000000001c54b0	movk	x10, #0x6f44, lsl #32
00000000001c54b4	movk	x10, #0x6e77, lsl #48
00000000001c54b8	eor	x9, x9, x10
00000000001c54bc	orr	x8, x8, x9
00000000001c54c0	cbnz	x8, 0x1c5504
00000000001c54c4	mov	x0, x20
00000000001c54c8	bl	__ZN14XMLBasedObject14ValueToBooleanERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001c54cc	strb	w0, [x19, #0x40]
00000000001c54d0	b	0x1c5280
00000000001c54d4	ldr	x8, [x21]
00000000001c54d8	mov	x9, #0x656b
00000000001c54dc	movk	x9, #0x4379, lsl #16
00000000001c54e0	movk	x9, #0x6168, lsl #32
00000000001c54e4	movk	x9, #0x6172, lsl #48
00000000001c54e8	eor	x8, x8, x9
00000000001c54ec	ldr	w9, [x21, #0x8]
00000000001c54f0	mov	w10, #0x7463
00000000001c54f4	movk	w10, #0x7265, lsl #16
00000000001c54f8	eor	x9, x9, x10
00000000001c54fc	orr	x8, x8, x9
00000000001c5500	cbz	x8, 0x1c552c
00000000001c5504	mov	w0, #0x0
00000000001c5508	ldp	x29, x30, [sp, #0x40]
00000000001c550c	ldp	x20, x19, [sp, #0x30]
00000000001c5510	ldp	x22, x21, [sp, #0x20]
00000000001c5514	add	sp, sp, #0x50
00000000001c5518	ret
00000000001c551c	mov	x0, x20
00000000001c5520	bl	__ZN14XMLBasedObject14ValueToBooleanERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001c5524	strb	w0, [x19, #0x3e]
00000000001c5528	b	0x1c5280
00000000001c552c	mov	x0, x19
00000000001c5530	mov	x1, x20
00000000001c5534	bl	__ZN14ToolbarContext18CommandAccelerator22STranslatePlatformNameERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000001c5538	str	x0, [x19, #0x48]
00000000001c553c	cbz	x0, 0x1c5548
00000000001c5540	bl	0x572950 ; symbol stub for: _CFStringGetLength
00000000001c5544	cbnz	x0, 0x1c5554
00000000001c5548	mov	x0, x20
00000000001c554c	bl	__Z20UserStringFromStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001c5550	str	x0, [x19, #0x48]
00000000001c5554	mov	x0, x20
00000000001c5558	bl	__ZN14ToolbarContext18CommandAccelerator21STranslatePlatformKeyERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000001c555c	strh	w0, [x19, #0x3c]
00000000001c5560	b	0x1c5280
00000000001c5564	ldp	x1, x2, [x20]
00000000001c5568	mov	x0, sp
00000000001c556c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001c5570	mov	x0, sp
00000000001c5574	bl	__Z21IsValidOnThisPlatformNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001c5578	strb	w0, [x19, #0x41]
00000000001c557c	ldrsb	w8, [sp, #0x17]
00000000001c5580	tbz	w8, #0x1f, 0x1c5280
00000000001c5584	ldr	x0, [sp]
00000000001c5588	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c558c	b	0x1c5280
00000000001c5590	mov	x19, x0
00000000001c5594	ldrsb	w8, [sp, #0x17]
00000000001c5598	tbz	w8, #0x1f, 0x1c55a4
00000000001c559c	ldr	x0, [sp]
00000000001c55a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c55a4	mov	x0, x19
00000000001c55a8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::CommandSet::SContainsAValidCommandSet(boost::shared_ptr<MacFileReference>&)`

- **符号原名**：`__ZN14ToolbarContext10CommandSet25SContainsAValidCommandSetERN5boost10shared_ptrI16MacFileReferenceEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：211 行

```asm
00000000001c746c	sub	sp, sp, #0xb0
00000000001c7470	stp	x28, x27, [sp, #0x50]
00000000001c7474	stp	x26, x25, [sp, #0x60]
00000000001c7478	stp	x24, x23, [sp, #0x70]
00000000001c747c	stp	x22, x21, [sp, #0x80]
00000000001c7480	stp	x20, x19, [sp, #0x90]
00000000001c7484	stp	x29, x30, [sp, #0xa0]
00000000001c7488	add	x29, sp, #0xa0
00000000001c748c	mov	x19, x0
00000000001c7490	ldr	x0, [x0]
00000000001c7494	cbz	x0, 0x1c7754
00000000001c7498	ldr	x8, [x0]
00000000001c749c	ldr	x8, [x8, #0x70]
00000000001c74a0	blr	x8
00000000001c74a4	cbz	w0, 0x1c7754
00000000001c74a8	add	x8, sp, #0x40
00000000001c74ac	mov	x0, x19
00000000001c74b0	bl	__ZN13LiteXMLParser7SCreateERN5boost10shared_ptrI16MacFileReferenceEE
00000000001c74b4	ldr	x0, [sp, #0x40]
00000000001c74b8	cbz	x0, 0x1c7740
00000000001c74bc	ldr	x8, [x0]
00000000001c74c0	ldr	x8, [x8, #0x18]
00000000001c74c4	blr	x8
00000000001c74c8	mov	x20, x0
00000000001c74cc	cmp	w0, #0x1
00000000001c74d0	b.lt	0x1c7740
00000000001c74d4	mov	w26, #0x0
00000000001c74d8	mov	w21, #0x0
00000000001c74dc	mov	x24, #0x6f43
00000000001c74e0	movk	x24, #0x6d6d, lsl #16
00000000001c74e4	movk	x24, #0x6e61, lsl #32
00000000001c74e8	movk	x24, #0x5364, lsl #48
00000000001c74ec	mov	x25, #0x6444
00000000001c74f0	movk	x25, #0x616e, lsl #16
00000000001c74f4	movk	x25, #0x6d6d, lsl #32
00000000001c74f8	movk	x25, #0x436f, lsl #48
00000000001c74fc	add	x8, sp, #0x8
00000000001c7500	add	x22, x8, #0x8
00000000001c7504	add	x8, sp, #0x30
00000000001c7508	add	x19, x8, #0x8
00000000001c750c	mov	w27, #-0x1
00000000001c7510	ldr	x0, [sp, #0x40]
00000000001c7514	ldr	x8, [x0]
00000000001c7518	ldr	x9, [x8, #0x20]
00000000001c751c	add	x8, sp, #0x30
00000000001c7520	mov	x1, x21
00000000001c7524	blr	x9
00000000001c7528	ldr	x0, [sp, #0x30]
00000000001c752c	ldr	x8, [x0]
00000000001c7530	ldr	x9, [x8, #0x28]
00000000001c7534	add	x8, sp, #0x18
00000000001c7538	blr	x9
00000000001c753c	ldrsb	w8, [sp, #0x2f]
00000000001c7540	tbnz	w8, #0x1f, 0x1c756c
00000000001c7544	cmp	w8, #0xa
00000000001c7548	b.ne	0x1c7724
00000000001c754c	ldr	x8, [sp, #0x18]
00000000001c7550	eor	x8, x8, x24
00000000001c7554	ldrh	w9, [sp, #0x20]
00000000001c7558	mov	w10, #0x7465
00000000001c755c	eor	x9, x9, x10
00000000001c7560	orr	x8, x8, x9
00000000001c7564	cbnz	x8, 0x1c7724
00000000001c7568	b	0x1c7598
00000000001c756c	ldp	x0, x8, [sp, #0x18]
00000000001c7570	cmp	x8, #0xa
00000000001c7574	b.ne	0x1c7700
00000000001c7578	ldr	x8, [x0]
00000000001c757c	eor	x8, x8, x24
00000000001c7580	ldrh	w9, [x0, #0x8]
00000000001c7584	mov	w10, #0x7465
00000000001c7588	eor	x9, x9, x10
00000000001c758c	orr	x23, x8, x9
00000000001c7590	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c7594	cbnz	x23, 0x1c7724
00000000001c7598	ldr	x0, [sp, #0x30]
00000000001c759c	ldr	x8, [x0]
00000000001c75a0	ldr	x8, [x8, #0x18]
00000000001c75a4	blr	x8
00000000001c75a8	mov	x23, x0
00000000001c75ac	and	w8, w26, #0x1
00000000001c75b0	cmp	w0, #0x1
00000000001c75b4	ccmp	w8, #0x0, #0x0, ge
00000000001c75b8	b.ne	0x1c7724
00000000001c75bc	mov	w24, #0x0
00000000001c75c0	ldr	x0, [sp, #0x30]
00000000001c75c4	ldr	x8, [x0]
00000000001c75c8	ldr	x9, [x8, #0x20]
00000000001c75cc	add	x8, sp, #0x8
00000000001c75d0	mov	x1, x24
00000000001c75d4	blr	x9
00000000001c75d8	ldr	x0, [sp, #0x8]
00000000001c75dc	ldr	x8, [x0]
00000000001c75e0	ldr	x9, [x8, #0x28]
00000000001c75e4	add	x8, sp, #0x18
00000000001c75e8	blr	x9
00000000001c75ec	ldrsb	w8, [sp, #0x2f]
00000000001c75f0	tbnz	w8, #0x1f, 0x1c7658
00000000001c75f4	cmp	w8, #0x11
00000000001c75f8	b.ne	0x1c76e8
00000000001c75fc	ldr	x8, [sp, #0x18]
00000000001c7600	rev	x8, x8
00000000001c7604	mov	x9, #0x6444
00000000001c7608	movk	x9, #0x616e, lsl #16
00000000001c760c	movk	x9, #0x6d6d, lsl #32
00000000001c7610	movk	x9, #0x436f, lsl #48
00000000001c7614	cmp	x8, x25
00000000001c7618	b.ne	0x1c76c0
00000000001c761c	ldr	x8, [sp, #0x20]
00000000001c7620	rev	x8, x8
00000000001c7624	mov	x9, #0x696f
00000000001c7628	movk	x9, #0x6974, lsl #16
00000000001c762c	movk	x9, #0x696e, lsl #32
00000000001c7630	movk	x9, #0x6566, lsl #48
00000000001c7634	mov	x10, #0x696f
00000000001c7638	movk	x10, #0x6974, lsl #16
00000000001c763c	movk	x10, #0x696e, lsl #32
00000000001c7640	movk	x10, #0x6566, lsl #48
00000000001c7644	cmp	x8, x10
00000000001c7648	b.ne	0x1c76c0
00000000001c764c	ldrb	w8, [sp, #0x28]
00000000001c7650	sub	w8, w8, #0x6e
00000000001c7654	b	0x1c76c8
00000000001c7658	ldp	x0, x8, [sp, #0x18]
00000000001c765c	cmp	x8, #0x11
00000000001c7660	b.ne	0x1c76d0
00000000001c7664	ldr	x8, [x0]
00000000001c7668	rev	x8, x8
00000000001c766c	mov	x9, #0x6444
00000000001c7670	movk	x9, #0x616e, lsl #16
00000000001c7674	movk	x9, #0x6d6d, lsl #32
00000000001c7678	movk	x9, #0x436f, lsl #48
00000000001c767c	cmp	x8, x25
00000000001c7680	b.ne	0x1c76d8
00000000001c7684	ldr	x8, [x0, #0x8]
00000000001c7688	rev	x8, x8
00000000001c768c	mov	x9, #0x696f
00000000001c7690	movk	x9, #0x6974, lsl #16
00000000001c7694	movk	x9, #0x696e, lsl #32
00000000001c7698	movk	x9, #0x6566, lsl #48
00000000001c769c	mov	x10, #0x696f
00000000001c76a0	movk	x10, #0x6974, lsl #16
00000000001c76a4	movk	x10, #0x696e, lsl #32
00000000001c76a8	movk	x10, #0x6566, lsl #48
00000000001c76ac	cmp	x8, x10
00000000001c76b0	b.ne	0x1c76d8
00000000001c76b4	ldrb	w8, [x0, #0x10]
00000000001c76b8	sub	w28, w8, #0x6e
00000000001c76bc	b	0x1c76e0
00000000001c76c0	cmp	x8, x9
00000000001c76c4	cneg	w8, w27, hs
00000000001c76c8	cbnz	w8, 0x1c76e8
00000000001c76cc	b	0x1c7708
00000000001c76d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c76d4	b	0x1c76e8
00000000001c76d8	cmp	x8, x9
00000000001c76dc	cneg	w28, w27, hs
00000000001c76e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c76e4	cbz	w28, 0x1c7708
00000000001c76e8	mov	x0, x22
00000000001c76ec	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c76f0	add	w24, w24, #0x1
00000000001c76f4	cmp	w24, w23
00000000001c76f8	b.lt	0x1c75c0
00000000001c76fc	b	0x1c7714
00000000001c7700	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c7704	b	0x1c7724
00000000001c7708	mov	x0, x22
00000000001c770c	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c7710	mov	w26, #0x1
00000000001c7714	mov	x24, #0x6f43
00000000001c7718	movk	x24, #0x6d6d, lsl #16
00000000001c771c	movk	x24, #0x6e61, lsl #32
00000000001c7720	movk	x24, #0x5364, lsl #48
00000000001c7724	mov	x0, x19
00000000001c7728	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c772c	add	w21, w21, #0x1
00000000001c7730	cmp	w21, w20
00000000001c7734	b.ge	0x1c7744
00000000001c7738	tbz	w26, #0x0, 0x1c7510
00000000001c773c	b	0x1c7744
00000000001c7740	mov	w26, #0x0
00000000001c7744	add	x8, sp, #0x40
00000000001c7748	add	x0, x8, #0x8
00000000001c774c	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c7750	and	w0, w26, #0x1
00000000001c7754	ldp	x29, x30, [sp, #0xa0]
00000000001c7758	ldp	x20, x19, [sp, #0x90]
00000000001c775c	ldp	x22, x21, [sp, #0x80]
00000000001c7760	ldp	x24, x23, [sp, #0x70]
00000000001c7764	ldp	x26, x25, [sp, #0x60]
00000000001c7768	ldp	x28, x27, [sp, #0x50]
00000000001c776c	add	sp, sp, #0xb0
00000000001c7770	ret
00000000001c7774	b	0x1c7780
00000000001c7778	b	0x1c7798
00000000001c777c	b	0x1c7798
00000000001c7780	mov	x20, x0
00000000001c7784	b	0x1c77a4
00000000001c7788	mov	x20, x0
00000000001c778c	mov	x0, x22
00000000001c7790	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c7794	b	0x1c779c
00000000001c7798	mov	x20, x0
00000000001c779c	mov	x0, x19
00000000001c77a0	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c77a4	add	x8, sp, #0x40
00000000001c77a8	add	x0, x8, #0x8
00000000001c77ac	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c77b0	mov	x0, x20
00000000001c77b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::Context::CleanUnusedToolbars()`

- **符号原名**：`__ZN14ToolbarContext7Context19CleanUnusedToolbarsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：206 行

```asm
00000000004c4530	sub	sp, sp, #0xc0
00000000004c4534	stp	x24, x23, [sp, #0x80]
00000000004c4538	stp	x22, x21, [sp, #0x90]
00000000004c453c	stp	x20, x19, [sp, #0xa0]
00000000004c4540	stp	x29, x30, [sp, #0xb0]
00000000004c4544	add	x29, sp, #0xb0
00000000004c4548	mov	x19, x0
00000000004c454c	sub	x8, x29, #0x50
00000000004c4550	add	x21, x8, #0x8
00000000004c4554	stp	xzr, xzr, [x29, #-0x48]
00000000004c4558	stur	x21, [x29, #-0x50]
00000000004c455c	add	x8, sp, #0x48
00000000004c4560	add	x20, x8, #0x8
00000000004c4564	stp	xzr, xzr, [sp, #0x50]
00000000004c4568	stp	xzr, x20, [sp, #0x40]
00000000004c456c	stp	xzr, xzr, [sp, #0x30]
00000000004c4570	ldr	x0, [x0, #0x230]
00000000004c4574	cbz	x0, 0x4c47b4
00000000004c4578	add	x22, sp, #0x18
00000000004c457c	add	x8, sp, #0x18
00000000004c4580	bl	__ZNK14ToolbarContext5Theme17GetMainToolbarIDsEv
00000000004c4584	ldur	x1, [x29, #-0x48]
00000000004c4588	sub	x0, x29, #0x50
00000000004c458c	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000004c4590	ldp	x8, x1, [sp, #0x18]
00000000004c4594	stp	x8, x1, [x29, #-0x50]
00000000004c4598	ldr	x8, [sp, #0x28]
00000000004c459c	stur	x8, [x29, #-0x40]
00000000004c45a0	cbz	x8, 0x4c45bc
00000000004c45a4	add	x8, x22, #0x8
00000000004c45a8	str	x21, [x1, #0x10]
00000000004c45ac	str	x8, [sp, #0x18]
00000000004c45b0	stp	xzr, xzr, [x8]
00000000004c45b4	mov	x1, #0x0
00000000004c45b8	b	0x4c45c0
00000000004c45bc	stur	x21, [x29, #-0x50]
00000000004c45c0	add	x0, sp, #0x18
00000000004c45c4	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000004c45c8	ldr	x0, [x19, #0x230]
00000000004c45cc	add	x21, sp, #0x18
00000000004c45d0	add	x8, sp, #0x18
00000000004c45d4	bl	__ZNK14ToolbarContext5Theme18GetOtherToolbarIDsEv
00000000004c45d8	ldr	x1, [sp, #0x50]
00000000004c45dc	add	x0, sp, #0x48
00000000004c45e0	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000004c45e4	ldp	x8, x1, [sp, #0x18]
00000000004c45e8	stp	x8, x1, [sp, #0x48]
00000000004c45ec	ldr	x8, [sp, #0x28]
00000000004c45f0	str	x8, [sp, #0x58]
00000000004c45f4	cbz	x8, 0x4c4610
00000000004c45f8	add	x8, x21, #0x8
00000000004c45fc	str	x20, [x1, #0x10]
00000000004c4600	str	x8, [sp, #0x18]
00000000004c4604	stp	xzr, xzr, [x8]
00000000004c4608	mov	x1, #0x0
00000000004c460c	b	0x4c4614
00000000004c4610	str	x20, [sp, #0x48]
00000000004c4614	add	x0, sp, #0x18
00000000004c4618	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000004c461c	ldr	x0, [x19, #0x230]
00000000004c4620	add	x21, sp, #0x18
00000000004c4624	add	x8, sp, #0x18
00000000004c4628	bl	__ZNK14ToolbarContext5Theme20GetVisibleToolbarIDsEv
00000000004c462c	add	x0, sp, #0x30
00000000004c4630	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE13__vdeallocateEv
00000000004c4634	ldur	q0, [sp, #0x18]
00000000004c4638	str	q0, [sp, #0x30]
00000000004c463c	ldr	x8, [sp, #0x28]
00000000004c4640	str	x8, [sp, #0x40]
00000000004c4644	stp	xzr, xzr, [sp, #0x18]
00000000004c4648	str	xzr, [sp, #0x28]
00000000004c464c	str	x21, [sp]
00000000004c4650	mov	x0, sp
00000000004c4654	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004c4658	ldur	x8, [x29, #-0x40]
00000000004c465c	cbz	x8, 0x4c47b4
00000000004c4660	add	x0, sp, #0x18
00000000004c4664	sub	x1, x29, #0x50
00000000004c4668	bl	__ZNSt3__13setINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEEC2B8ue170006ERKSA_
00000000004c466c	ldr	x21, [sp, #0x48]
00000000004c4670	cmp	x21, x20
00000000004c4674	b.eq	0x4c46c0
00000000004c4678	add	x1, x21, #0x20
00000000004c467c	add	x0, sp, #0x18
00000000004c4680	mov	x2, x1
00000000004c4684	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE25__emplace_unique_key_argsIS6_JRKS6_EEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000004c4688	ldr	x9, [x21, #0x8]
00000000004c468c	cbz	x9, 0x4c46a0
00000000004c4690	mov	x8, x9
00000000004c4694	ldr	x9, [x9]
00000000004c4698	cbnz	x9, 0x4c4690
00000000004c469c	b	0x4c46b4
00000000004c46a0	ldr	x8, [x21, #0x10]
00000000004c46a4	ldr	x9, [x8]
00000000004c46a8	cmp	x9, x21
00000000004c46ac	mov	x21, x8
00000000004c46b0	b.ne	0x4c46a0
00000000004c46b4	mov	x21, x8
00000000004c46b8	cmp	x8, x20
00000000004c46bc	b.ne	0x4c4678
00000000004c46c0	ldp	x20, x8, [x19, #0x40]
00000000004c46c4	cmp	x20, x8
00000000004c46c8	b.eq	0x4c47a8
00000000004c46cc	add	x8, sp, #0x18
00000000004c46d0	add	x22, x8, #0x8
00000000004c46d4	mov	w23, #0x1
00000000004c46d8	ldr	x8, [x20]
00000000004c46dc	ldrsb	w9, [x8, #0x1f]
00000000004c46e0	tbnz	w9, #0x1f, 0x4c46f8
00000000004c46e4	ldr	q0, [x8, #0x8]!
00000000004c46e8	ldr	x8, [x8, #0x10]
00000000004c46ec	str	x8, [sp, #0x10]
00000000004c46f0	str	q0, [sp]
00000000004c46f4	b	0x4c4704
00000000004c46f8	ldp	x1, x2, [x8, #0x8]
00000000004c46fc	mov	x0, sp
00000000004c4700	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004c4704	add	x0, sp, #0x18
00000000004c4708	mov	x1, sp
00000000004c470c	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE4findIS6_EENS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEERKT_
00000000004c4710	cmp	x22, x0
00000000004c4714	b.eq	0x4c474c
00000000004c4718	ldr	x8, [x19, #0x230]
00000000004c471c	cbz	x8, 0x4c4744
00000000004c4720	ldp	x0, x1, [sp, #0x30]
00000000004c4724	mov	x2, sp
00000000004c4728	sub	x3, x29, #0x38
00000000004c472c	bl	__ZNSt3__111__find_implB8ue170006IPNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S6_NS_10__identityEEET_S9_T0_RKT1_RT2_
00000000004c4730	ldr	x8, [sp, #0x38]
00000000004c4734	cmp	x0, x8
00000000004c4738	b.eq	0x4c4744
00000000004c473c	ldr	x8, [x20]
00000000004c4740	strb	w23, [x8, #0x70]
00000000004c4744	add	x20, x20, #0x10
00000000004c4748	b	0x4c478c
00000000004c474c	add	x1, x20, #0x10
00000000004c4750	ldr	x2, [x19, #0x48]
00000000004c4754	sub	x0, x29, #0x38
00000000004c4758	mov	x3, x20
00000000004c475c	bl	__ZNKSt3__111__move_loopINS_17_ClassicAlgPolicyEEclB8ue170006IPN5boost10shared_ptrIN14ToolbarContext17NativeWindowModelEEES9_S9_EENS_4pairIT_T1_EESB_T0_SC_
00000000004c4760	mov	x21, x1
00000000004c4764	ldr	x8, [x19, #0x48]
00000000004c4768	cmp	x8, x1
00000000004c476c	b.eq	0x4c4788
00000000004c4770	sub	x24, x8, #0x10
00000000004c4774	sub	x0, x8, #0x8
00000000004c4778	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c477c	mov	x8, x24
00000000004c4780	cmp	x24, x21
00000000004c4784	b.ne	0x4c4770
00000000004c4788	str	x21, [x19, #0x48]
00000000004c478c	ldrsb	w8, [sp, #0x17]
00000000004c4790	tbz	w8, #0x1f, 0x4c479c
00000000004c4794	ldr	x0, [sp]
00000000004c4798	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c479c	ldr	x8, [x19, #0x48]
00000000004c47a0	cmp	x20, x8
00000000004c47a4	b.ne	0x4c46d8
00000000004c47a8	ldr	x1, [sp, #0x20]
00000000004c47ac	add	x0, sp, #0x18
00000000004c47b0	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000004c47b4	add	x8, sp, #0x30
00000000004c47b8	str	x8, [sp, #0x18]
00000000004c47bc	add	x0, sp, #0x18
00000000004c47c0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004c47c4	ldr	x1, [sp, #0x50]
00000000004c47c8	add	x0, sp, #0x48
00000000004c47cc	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000004c47d0	ldur	x1, [x29, #-0x48]
00000000004c47d4	sub	x0, x29, #0x50
00000000004c47d8	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000004c47dc	ldp	x29, x30, [sp, #0xb0]
00000000004c47e0	ldp	x20, x19, [sp, #0xa0]
00000000004c47e4	ldp	x22, x21, [sp, #0x90]
00000000004c47e8	ldp	x24, x23, [sp, #0x80]
00000000004c47ec	add	sp, sp, #0xc0
00000000004c47f0	ret
00000000004c47f4	b	0x4c4800
00000000004c47f8	b	0x4c4800
00000000004c47fc	b	0x4c4800
00000000004c4800	mov	x19, x0
00000000004c4804	b	0x4c4838
00000000004c4808	b	0x4c4810
00000000004c480c	b	0x4c4828
00000000004c4810	mov	x19, x0
00000000004c4814	ldrsb	w8, [sp, #0x17]
00000000004c4818	tbz	w8, #0x1f, 0x4c482c
00000000004c481c	ldr	x0, [sp]
00000000004c4820	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c4824	b	0x4c482c
00000000004c4828	mov	x19, x0
00000000004c482c	ldr	x1, [sp, #0x20]
00000000004c4830	add	x0, sp, #0x18
00000000004c4834	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000004c4838	add	x8, sp, #0x30
00000000004c483c	str	x8, [sp, #0x18]
00000000004c4840	add	x0, sp, #0x18
00000000004c4844	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004c4848	ldr	x1, [sp, #0x50]
00000000004c484c	add	x0, sp, #0x48
00000000004c4850	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000004c4854	ldur	x1, [x29, #-0x48]
00000000004c4858	sub	x0, x29, #0x50
00000000004c485c	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000004c4860	mov	x0, x19
00000000004c4864	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::Theme::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14ToolbarContext5Theme11SetPropertyERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：204 行

```asm
00000000004c75dc	stp	x22, x21, [sp, #-0x30]!
00000000004c75e0	stp	x20, x19, [sp, #0x10]
00000000004c75e4	stp	x29, x30, [sp, #0x20]
00000000004c75e8	add	x29, sp, #0x20
00000000004c75ec	mov	x19, x2
00000000004c75f0	mov	x21, x1
00000000004c75f4	mov	x20, x0
00000000004c75f8	bl	__ZN14XMLBasedObject11SetPropertyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000004c75fc	tbz	w0, #0x0, 0x4c7608
00000000004c7600	mov	w0, #0x1
00000000004c7604	b	0x4c78c4
00000000004c7608	ldrsb	w9, [x21, #0x17]
00000000004c760c	and	w8, w9, #0xff
00000000004c7610	tbnz	w9, #0x1f, 0x4c76b0
00000000004c7614	cmp	w8, #0xd
00000000004c7618	b.eq	0x4c7798
00000000004c761c	cmp	w8, #0xe
00000000004c7620	b.eq	0x4c7888
00000000004c7624	cmp	w8, #0xf
00000000004c7628	b.ne	0x4c78c0
00000000004c762c	ldr	x9, [x21]
00000000004c7630	mov	x10, #0x7473
00000000004c7634	movk	x10, #0x4264, lsl #16
00000000004c7638	movk	x10, #0x7475, lsl #32
00000000004c763c	movk	x10, #0x6f74, lsl #48
00000000004c7640	eor	x9, x9, x10
00000000004c7644	ldur	x10, [x21, #0x7]
00000000004c7648	mov	x11, #0x6e6f
00000000004c764c	movk	x11, #0x6548, lsl #16
00000000004c7650	movk	x11, #0x6769, lsl #32
00000000004c7654	movk	x11, #0x7468, lsl #48
00000000004c7658	eor	x10, x10, x11
00000000004c765c	orr	x9, x9, x10
00000000004c7660	cbz	x9, 0x4c78d4
00000000004c7664	cmp	w8, #0xd
00000000004c7668	b.eq	0x4c7798
00000000004c766c	cmp	w8, #0xf
00000000004c7670	b.ne	0x4c78c0
00000000004c7674	ldr	x8, [x21]
00000000004c7678	mov	x9, #0x7270
00000000004c767c	movk	x9, #0x6d69, lsl #16
00000000004c7680	movk	x9, #0x7261, lsl #32
00000000004c7684	movk	x9, #0x5479, lsl #48
00000000004c7688	eor	x8, x8, x9
00000000004c768c	ldur	x9, [x21, #0x7]
00000000004c7690	mov	x10, #0x6f54
00000000004c7694	movk	x10, #0x6c6f, lsl #16
00000000004c7698	movk	x10, #0x6162, lsl #32
00000000004c769c	movk	x10, #0x7372, lsl #48
00000000004c76a0	eor	x9, x9, x10
00000000004c76a4	orr	x8, x8, x9
00000000004c76a8	cbnz	x8, 0x4c782c
00000000004c76ac	b	0x4c78fc
00000000004c76b0	ldr	x9, [x21, #0x8]
00000000004c76b4	cmp	x9, #0xe
00000000004c76b8	b.ne	0x4c76f8
00000000004c76bc	ldr	x10, [x21]
00000000004c76c0	ldr	x11, [x10]
00000000004c76c4	mov	x12, #0x7473
00000000004c76c8	movk	x12, #0x4264, lsl #16
00000000004c76cc	movk	x12, #0x7475, lsl #32
00000000004c76d0	movk	x12, #0x6f74, lsl #48
00000000004c76d4	eor	x11, x11, x12
00000000004c76d8	ldur	x10, [x10, #0x6]
00000000004c76dc	mov	x12, #0x6f74
00000000004c76e0	movk	x12, #0x576e, lsl #16
00000000004c76e4	movk	x12, #0x6469, lsl #32
00000000004c76e8	movk	x12, #0x6874, lsl #48
00000000004c76ec	eor	x10, x10, x12
00000000004c76f0	orr	x10, x11, x10
00000000004c76f4	cbz	x10, 0x4c78ec
00000000004c76f8	cmp	x9, #0xf
00000000004c76fc	b.ne	0x4c77d8
00000000004c7700	ldr	x9, [x21]
00000000004c7704	ldr	x10, [x9]
00000000004c7708	mov	x11, #0x7473
00000000004c770c	movk	x11, #0x4264, lsl #16
00000000004c7710	movk	x11, #0x7475, lsl #32
00000000004c7714	movk	x11, #0x6f74, lsl #48
00000000004c7718	eor	x10, x10, x11
00000000004c771c	ldur	x9, [x9, #0x7]
00000000004c7720	mov	x11, #0x6e6f
00000000004c7724	movk	x11, #0x6548, lsl #16
00000000004c7728	movk	x11, #0x6769, lsl #32
00000000004c772c	movk	x11, #0x7468, lsl #48
00000000004c7730	eor	x9, x9, x11
00000000004c7734	orr	x9, x10, x9
00000000004c7738	cbz	x9, 0x4c78d4
00000000004c773c	ldr	x9, [x21, #0x8]
00000000004c7740	cmp	x9, #0xf
00000000004c7744	b.ne	0x4c77d8
00000000004c7748	ldr	x10, [x21]
00000000004c774c	ldr	x11, [x10]
00000000004c7750	mov	x12, #0x7270
00000000004c7754	movk	x12, #0x6d69, lsl #16
00000000004c7758	movk	x12, #0x7261, lsl #32
00000000004c775c	movk	x12, #0x5479, lsl #48
00000000004c7760	eor	x11, x11, x12
00000000004c7764	ldur	x10, [x10, #0x7]
00000000004c7768	mov	x12, #0x6f54
00000000004c776c	movk	x12, #0x6c6f, lsl #16
00000000004c7770	movk	x12, #0x6162, lsl #32
00000000004c7774	movk	x12, #0x7372, lsl #48
00000000004c7778	eor	x10, x10, x12
00000000004c777c	orr	x10, x11, x10
00000000004c7780	cbz	x10, 0x4c78fc
00000000004c7784	tbnz	w8, #0x7, 0x4c77d8
00000000004c7788	cmp	w8, #0xf
00000000004c778c	b.eq	0x4c782c
00000000004c7790	cmp	w8, #0xd
00000000004c7794	b.ne	0x4c78c0
00000000004c7798	ldr	x9, [x21]
00000000004c779c	mov	x10, #0x746f
00000000004c77a0	movk	x10, #0x6568, lsl #16
00000000004c77a4	movk	x10, #0x5472, lsl #32
00000000004c77a8	movk	x10, #0x6f6f, lsl #48
00000000004c77ac	eor	x9, x9, x10
00000000004c77b0	ldur	x10, [x21, #0x5]
00000000004c77b4	mov	x11, #0x6f54
00000000004c77b8	movk	x11, #0x6c6f, lsl #16
00000000004c77bc	movk	x11, #0x6162, lsl #32
00000000004c77c0	movk	x11, #0x7372, lsl #48
00000000004c77c4	eor	x10, x10, x11
00000000004c77c8	orr	x9, x9, x10
00000000004c77cc	cbz	x9, 0x4c78e4
00000000004c77d0	tbz	w8, #0x7, 0x4c78c0
00000000004c77d4	b	0x4c781c
00000000004c77d8	cmp	x9, #0xd
00000000004c77dc	b.ne	0x4c7820
00000000004c77e0	ldr	x8, [x21]
00000000004c77e4	ldr	x9, [x8]
00000000004c77e8	mov	x10, #0x746f
00000000004c77ec	movk	x10, #0x6568, lsl #16
00000000004c77f0	movk	x10, #0x5472, lsl #32
00000000004c77f4	movk	x10, #0x6f6f, lsl #48
00000000004c77f8	eor	x9, x9, x10
00000000004c77fc	ldur	x8, [x8, #0x5]
00000000004c7800	mov	x10, #0x6f54
00000000004c7804	movk	x10, #0x6c6f, lsl #16
00000000004c7808	movk	x10, #0x6162, lsl #32
00000000004c780c	movk	x10, #0x7372, lsl #48
00000000004c7810	eor	x8, x8, x10
00000000004c7814	orr	x8, x9, x8
00000000004c7818	cbz	x8, 0x4c78e4
00000000004c781c	ldr	x9, [x21, #0x8]
00000000004c7820	cmp	x9, #0xf
00000000004c7824	b.ne	0x4c78c0
00000000004c7828	ldr	x21, [x21]
00000000004c782c	ldr	x8, [x21]
00000000004c7830	mov	x9, #0x6976
00000000004c7834	movk	x9, #0x6973, lsl #16
00000000004c7838	movk	x9, #0x6c62, lsl #32
00000000004c783c	movk	x9, #0x5465, lsl #48
00000000004c7840	eor	x8, x8, x9
00000000004c7844	ldur	x9, [x21, #0x7]
00000000004c7848	mov	x10, #0x6f54
00000000004c784c	movk	x10, #0x6c6f, lsl #16
00000000004c7850	movk	x10, #0x6162, lsl #32
00000000004c7854	movk	x10, #0x7372, lsl #48
00000000004c7858	eor	x9, x9, x10
00000000004c785c	orr	x8, x8, x9
00000000004c7860	cbnz	x8, 0x4c78c0
00000000004c7864	adrp	x8, 581 ; 0x70c000
00000000004c7868	add	x8, x8, #0x81e
00000000004c786c	ldrb	w8, [x8]
00000000004c7870	add	x0, x20, #0x70
00000000004c7874	cbz	w8, 0x4c7900
00000000004c7878	adrp	x1, 336 ; 0x617000
00000000004c787c	add	x1, x1, #0x468 ; literal pool for: "MainToolBarID"
00000000004c7880	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000004c7884	b	0x4c7600
00000000004c7888	ldr	x8, [x21]
00000000004c788c	mov	x9, #0x7473
00000000004c7890	movk	x9, #0x4264, lsl #16
00000000004c7894	movk	x9, #0x7475, lsl #32
00000000004c7898	movk	x9, #0x6f74, lsl #48
00000000004c789c	eor	x8, x8, x9
00000000004c78a0	ldur	x9, [x21, #0x6]
00000000004c78a4	mov	x10, #0x6f74
00000000004c78a8	movk	x10, #0x576e, lsl #16
00000000004c78ac	movk	x10, #0x6469, lsl #32
00000000004c78b0	movk	x10, #0x6874, lsl #48
00000000004c78b4	eor	x9, x9, x10
00000000004c78b8	orr	x8, x8, x9
00000000004c78bc	cbz	x8, 0x4c78ec
00000000004c78c0	mov	w0, #0x0
00000000004c78c4	ldp	x29, x30, [sp, #0x20]
00000000004c78c8	ldp	x20, x19, [sp, #0x10]
00000000004c78cc	ldp	x22, x21, [sp], #0x30
00000000004c78d0	ret
00000000004c78d4	mov	x0, x19
00000000004c78d8	bl	__ZN14XMLBasedObject10ValueToIntERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004c78dc	str	w0, [x20, #0x38]
00000000004c78e0	b	0x4c7600
00000000004c78e4	add	x0, x20, #0x58
00000000004c78e8	b	0x4c7900
00000000004c78ec	mov	x0, x19
00000000004c78f0	bl	__ZN14XMLBasedObject10ValueToIntERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004c78f4	str	w0, [x20, #0x3c]
00000000004c78f8	b	0x4c7600
00000000004c78fc	add	x0, x20, #0x40
00000000004c7900	mov	x1, x19
00000000004c7904	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004c7908	b	0x4c7600
```

### `ToolbarContext::Theme::SSearchForThemes(boost::shared_ptr<MacFileReference> const&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, boost::shared_ptr<ToolbarContext::Theme>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, boost::shared_ptr<ToolbarContext::Theme>>>>&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&)`

- **符号原名**：`__ZN14ToolbarContext5Theme16SSearchForThemesERKN5boost10shared_ptrI16MacFileReferenceEERNSt3__13mapINS7_12basic_stringIcNS7_11char_traitsIcEENS7_9allocatorIcEEEENS2_IS0_EENS7_4lessISE_EENSC_INS7_4pairIKSE_SF_EEEEEERNS7_6vectorISE_NSC_ISE_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：201 行

```asm
00000000004c28a4	sub	sp, sp, #0xb0
00000000004c28a8	stp	x24, x23, [sp, #0x70]
00000000004c28ac	stp	x22, x21, [sp, #0x80]
00000000004c28b0	stp	x20, x19, [sp, #0x90]
00000000004c28b4	stp	x29, x30, [sp, #0xa0]
00000000004c28b8	add	x29, sp, #0xa0
00000000004c28bc	ldr	x21, [x0]
00000000004c28c0	cbz	x21, 0x4c2aac
00000000004c28c4	mov	x19, x2
00000000004c28c8	mov	x20, x1
00000000004c28cc	adrp	x1, 376 ; 0x63a000
00000000004c28d0	add	x1, x1, #0x5c9 ; literal pool for: "XML"
00000000004c28d4	add	x0, sp, #0x30
00000000004c28d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c28dc	add	x8, sp, #0x48
00000000004c28e0	add	x0, sp, #0x30
00000000004c28e4	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004c28e8	ldr	x8, [x21]
00000000004c28ec	ldr	x9, [x8, #0x88]
00000000004c28f0	sub	x8, x29, #0x40
00000000004c28f4	add	x1, sp, #0x48
00000000004c28f8	mov	x0, x21
00000000004c28fc	blr	x9
00000000004c2900	ldrsb	w8, [sp, #0x5f]
00000000004c2904	tbz	w8, #0x1f, 0x4c2910
00000000004c2908	ldr	x0, [sp, #0x48]
00000000004c290c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c2910	ldrsb	w8, [sp, #0x47]
00000000004c2914	tbz	w8, #0x1f, 0x4c2920
00000000004c2918	ldr	x0, [sp, #0x30]
00000000004c291c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c2920	ldur	x21, [x29, #-0x40]
00000000004c2924	cbz	x21, 0x4c2aa0
00000000004c2928	adrp	x1, 376 ; 0x63a000
00000000004c292c	add	x1, x1, #0x639 ; literal pool for: "Configuration"
00000000004c2930	add	x0, sp, #0x30
00000000004c2934	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c2938	add	x8, sp, #0x48
00000000004c293c	add	x0, sp, #0x30
00000000004c2940	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004c2944	ldr	x8, [x21]
00000000004c2948	ldr	x9, [x8, #0x88]
00000000004c294c	add	x8, sp, #0x20
00000000004c2950	add	x1, sp, #0x48
00000000004c2954	mov	x0, x21
00000000004c2958	blr	x9
00000000004c295c	ldrsb	w8, [sp, #0x5f]
00000000004c2960	tbz	w8, #0x1f, 0x4c296c
00000000004c2964	ldr	x0, [sp, #0x48]
00000000004c2968	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c296c	ldrsb	w8, [sp, #0x47]
00000000004c2970	tbz	w8, #0x1f, 0x4c297c
00000000004c2974	ldr	x0, [sp, #0x30]
00000000004c2978	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c297c	ldr	x21, [sp, #0x20]
00000000004c2980	cbz	x21, 0x4c2a94
00000000004c2984	adrp	x1, 376 ; 0x63a000
00000000004c2988	add	x1, x1, #0x647 ; literal pool for: "GUI.xml"
00000000004c298c	add	x0, sp, #0x30
00000000004c2990	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c2994	add	x8, sp, #0x48
00000000004c2998	add	x0, sp, #0x30
00000000004c299c	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004c29a0	ldr	x8, [x21]
00000000004c29a4	ldr	x9, [x8, #0x88]
00000000004c29a8	add	x8, sp, #0x10
00000000004c29ac	add	x1, sp, #0x48
00000000004c29b0	mov	x0, x21
00000000004c29b4	blr	x9
00000000004c29b8	ldrsb	w8, [sp, #0x5f]
00000000004c29bc	tbz	w8, #0x1f, 0x4c29c8
00000000004c29c0	ldr	x0, [sp, #0x48]
00000000004c29c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c29c8	ldrsb	w8, [sp, #0x47]
00000000004c29cc	tbz	w8, #0x1f, 0x4c29d8
00000000004c29d0	ldr	x0, [sp, #0x30]
00000000004c29d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c29d8	ldr	x8, [sp, #0x10]
00000000004c29dc	cbz	x8, 0x4c2a88
00000000004c29e0	add	x10, sp, #0x48
00000000004c29e4	ldr	x9, [sp, #0x18]
00000000004c29e8	add	x21, x10, #0x8
00000000004c29ec	stp	x8, x9, [sp, #0x48]
00000000004c29f0	cbz	x9, 0x4c2a00
00000000004c29f4	add	x8, x9, #0x8
00000000004c29f8	mov	w9, #0x1
00000000004c29fc	ldadd	w9, w8, [x8]
00000000004c2a00	add	x8, sp, #0x30
00000000004c2a04	add	x0, sp, #0x48
00000000004c2a08	bl	__ZN13LiteXMLParser7SCreateERN5boost10shared_ptrI16MacFileReferenceEE
00000000004c2a0c	ldr	x0, [sp, #0x30]
00000000004c2a10	cbz	x0, 0x4c2a74
00000000004c2a14	ldr	x8, [x0]
00000000004c2a18	ldr	x8, [x8, #0x18]
00000000004c2a1c	blr	x8
00000000004c2a20	mov	x22, x0
00000000004c2a24	cmp	w0, #0x1
00000000004c2a28	b.lt	0x4c2a74
00000000004c2a2c	mov	w24, #0x0
00000000004c2a30	mov	x8, sp
00000000004c2a34	add	x23, x8, #0x8
00000000004c2a38	ldr	x0, [sp, #0x30]
00000000004c2a3c	ldr	x8, [x0]
00000000004c2a40	ldr	x9, [x8, #0x20]
00000000004c2a44	mov	x8, sp
00000000004c2a48	mov	x1, x24
00000000004c2a4c	blr	x9
00000000004c2a50	mov	x0, sp
00000000004c2a54	mov	x1, x20
00000000004c2a58	mov	x2, x19
00000000004c2a5c	bl	__ZN14ToolbarContext16GUIConfiguration15SRetrieveThemesERKN5boost10shared_ptrI11LiteXMLNodeEERNSt3__13mapINS7_12basic_stringIcNS7_11char_traitsIcEENS7_9allocatorIcEEEENS2_INS_5ThemeEEENS7_4lessISE_EENSC_INS7_4pairIKSE_SG_EEEEEERNS7_6vectorISE_NSC_ISE_EEEE
00000000004c2a60	mov	x0, x23
00000000004c2a64	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c2a68	add	w24, w24, #0x1
00000000004c2a6c	cmp	w22, w24
00000000004c2a70	b.ne	0x4c2a38
00000000004c2a74	add	x8, sp, #0x30
00000000004c2a78	add	x0, x8, #0x8
00000000004c2a7c	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c2a80	mov	x0, x21
00000000004c2a84	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c2a88	add	x8, sp, #0x10
00000000004c2a8c	add	x0, x8, #0x8
00000000004c2a90	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c2a94	add	x8, sp, #0x20
00000000004c2a98	add	x0, x8, #0x8
00000000004c2a9c	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c2aa0	sub	x8, x29, #0x40
00000000004c2aa4	add	x0, x8, #0x8
00000000004c2aa8	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c2aac	ldp	x29, x30, [sp, #0xa0]
00000000004c2ab0	ldp	x20, x19, [sp, #0x90]
00000000004c2ab4	ldp	x22, x21, [sp, #0x80]
00000000004c2ab8	ldp	x24, x23, [sp, #0x70]
00000000004c2abc	add	sp, sp, #0xb0
00000000004c2ac0	ret
00000000004c2ac4	b	0x4c2b80
00000000004c2ac8	mov	x19, x0
00000000004c2acc	b	0x4c2b90
00000000004c2ad0	mov	x19, x0
00000000004c2ad4	ldrsb	w8, [sp, #0x5f]
00000000004c2ad8	tbz	w8, #0x1f, 0x4c2aec
00000000004c2adc	ldr	x0, [sp, #0x48]
00000000004c2ae0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c2ae4	b	0x4c2aec
00000000004c2ae8	mov	x19, x0
00000000004c2aec	ldrsb	w8, [sp, #0x47]
00000000004c2af0	tbz	w8, #0x1f, 0x4c2ba8
00000000004c2af4	ldr	x0, [sp, #0x30]
00000000004c2af8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c2afc	b	0x4c2ba8
00000000004c2b00	mov	x19, x0
00000000004c2b04	b	0x4c2ba8
00000000004c2b08	mov	x19, x0
00000000004c2b0c	ldrsb	w8, [sp, #0x5f]
00000000004c2b10	tbz	w8, #0x1f, 0x4c2b24
00000000004c2b14	ldr	x0, [sp, #0x48]
00000000004c2b18	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c2b1c	b	0x4c2b24
00000000004c2b20	mov	x19, x0
00000000004c2b24	ldrsb	w8, [sp, #0x47]
00000000004c2b28	tbz	w8, #0x1f, 0x4c2bb4
00000000004c2b2c	ldr	x0, [sp, #0x30]
00000000004c2b30	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c2b34	b	0x4c2bb4
00000000004c2b38	mov	x19, x0
00000000004c2b3c	b	0x4c2bb4
00000000004c2b40	mov	x19, x0
00000000004c2b44	ldrsb	w8, [sp, #0x5f]
00000000004c2b48	tbz	w8, #0x1f, 0x4c2b5c
00000000004c2b4c	ldr	x0, [sp, #0x48]
00000000004c2b50	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c2b54	b	0x4c2b5c
00000000004c2b58	mov	x19, x0
00000000004c2b5c	ldrsb	w8, [sp, #0x47]
00000000004c2b60	tbz	w8, #0x1f, 0x4c2bc0
00000000004c2b64	ldr	x0, [sp, #0x30]
00000000004c2b68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c2b6c	b	0x4c2bc0
00000000004c2b70	mov	x19, x0
00000000004c2b74	mov	x0, x23
00000000004c2b78	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c2b7c	b	0x4c2b84
00000000004c2b80	mov	x19, x0
00000000004c2b84	add	x8, sp, #0x30
00000000004c2b88	add	x0, x8, #0x8
00000000004c2b8c	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c2b90	add	x8, sp, #0x10
00000000004c2b94	add	x20, x8, #0x8
00000000004c2b98	mov	x0, x21
00000000004c2b9c	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c2ba0	mov	x0, x20
00000000004c2ba4	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c2ba8	add	x8, sp, #0x20
00000000004c2bac	add	x0, x8, #0x8
00000000004c2bb0	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c2bb4	sub	x8, x29, #0x40
00000000004c2bb8	add	x0, x8, #0x8
00000000004c2bbc	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c2bc0	mov	x0, x19
00000000004c2bc4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::Command::SSendCommand(unsigned int, __CFString const*)`

- **符号原名**：`__ZN14ToolbarContext7Command12SSendCommandEjPK10__CFString`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：185 行

```asm
00000000001c450c	sub	sp, sp, #0xb0
00000000001c4510	stp	x22, x21, [sp, #0x80]
00000000001c4514	stp	x20, x19, [sp, #0x90]
00000000001c4518	stp	x29, x30, [sp, #0xa0]
00000000001c451c	add	x29, sp, #0xa0
00000000001c4520	mov	x21, x1
00000000001c4524	mov	x19, x0
00000000001c4528	stur	x1, [x29, #-0x38]
00000000001c452c	sub	x0, x29, #0x48
00000000001c4530	bl	__ZN7CDColorC1Ev
00000000001c4534	adrp	x8, 1352 ; 0x70c000
00000000001c4538	ldr	x20, [x8, #0xa60]
00000000001c453c	add	x8, sp, #0x48
00000000001c4540	mov	x0, x19
00000000001c4544	bl	__ZN14ToolbarContext7Context21SGetAuxDataForCommandEj
00000000001c4548	cbz	w19, 0x1c45ec
00000000001c454c	cbz	x21, 0x1c45ec
00000000001c4550	mov	x0, x21
00000000001c4554	bl	0x572950 ; symbol stub for: _CFStringGetLength
00000000001c4558	cbz	x0, 0x1c45ec
00000000001c455c	ldr	x0, [sp, #0x48]
00000000001c4560	cbz	x0, 0x1c4570
00000000001c4564	sub	x1, x29, #0x38
00000000001c4568	bl	__ZN7AuxData7SetTextERKPK10__CFString
00000000001c456c	b	0x1c45ec
00000000001c4570	add	x8, sp, #0x30
00000000001c4574	stp	xzr, xzr, [sp, #0x38]
00000000001c4578	add	x8, x8, #0x8
00000000001c457c	str	x8, [sp, #0x30]
00000000001c4580	stp	xzr, xzr, [sp, #0x10]
00000000001c4584	add	x21, sp, #0x20
00000000001c4588	add	x22, sp, #0x10
00000000001c458c	add	x8, sp, #0x20
00000000001c4590	sub	x0, x29, #0x38
00000000001c4594	add	x1, sp, #0x30
00000000001c4598	add	x2, sp, #0x10
00000000001c459c	bl	__ZN7AuxData7SCreateERKPK10__CFStringRKNSt3__13mapINS5_12basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEESC_NS5_4lessISC_EENSA_INS5_4pairIKSC_SC_EEEEEEN5boost10shared_ptrI16MacFileReferenceEE
00000000001c45a0	sub	x8, x29, #0x30
00000000001c45a4	add	x0, x8, #0x8
00000000001c45a8	add	x21, x21, #0x8
00000000001c45ac	ldp	x8, x9, [sp, #0x20]
00000000001c45b0	stp	xzr, xzr, [sp, #0x20]
00000000001c45b4	ldp	x10, x11, [sp, #0x48]
00000000001c45b8	stp	x8, x9, [sp, #0x48]
00000000001c45bc	stp	x10, x11, [x29, #-0x30]
00000000001c45c0	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c45c4	mov	x0, x21
00000000001c45c8	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c45cc	add	x0, x22, #0x8
00000000001c45d0	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c45d4	add	x1, sp, #0x48
00000000001c45d8	mov	x0, x19
00000000001c45dc	bl	__ZN14ToolbarContext7Context21SSetAuxDataForCommandEjRKN5boost10shared_ptrI7AuxDataEE
00000000001c45e0	ldr	x1, [sp, #0x38]
00000000001c45e4	add	x0, sp, #0x30
00000000001c45e8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000001c45ec	sub	w8, w19, #0x80
00000000001c45f0	cmp	w8, #0x9
00000000001c45f4	b.hs	0x1c4620
00000000001c45f8	bl	__Z13FrontDocumentv
00000000001c45fc	mov	x20, x0
00000000001c4600	cbz	x0, 0x1c4674
00000000001c4604	mov	w0, #0x5
00000000001c4608	bl	__Z18ShouldApp_SetMenus14SetMenusReason
00000000001c460c	cbz	w0, 0x1c4674
00000000001c4610	mov	x0, x20
00000000001c4614	mov	w1, #0x0
00000000001c4618	bl	__Z12App_SetMenusPK11DocumentMacb
00000000001c461c	b	0x1c4674
00000000001c4620	cmp	w19, #0x89
00000000001c4624	b.eq	0x1c46a0
00000000001c4628	cmp	w19, #0xd1
00000000001c462c	b.ne	0x1c4674
00000000001c4630	bl	__Z13FrontDocumentv
00000000001c4634	mov	x19, x0
00000000001c4638	cbz	x0, 0x1c4730
00000000001c463c	cbz	x20, 0x1c4730
00000000001c4640	ldr	x8, [x20]
00000000001c4644	ldr	x8, [x8, #0x70]
00000000001c4648	sub	x1, x29, #0x48
00000000001c464c	mov	x0, x20
00000000001c4650	blr	x8
00000000001c4654	cbz	w0, 0x1c4734
00000000001c4658	sub	x1, x29, #0x48
00000000001c465c	mov	x0, x19
00000000001c4660	bl	__Z11ColorMenuIDP11DocumentMacRK7CDColor
00000000001c4664	mov	x0, x19
00000000001c4668	mov	w1, #0x0
00000000001c466c	bl	__ZN12DocumentBase15CheckDataChangeEb
00000000001c4670	b	0x1c4740
00000000001c4674	bl	__Z13FrontDocumentv
00000000001c4678	mov	x1, x0
00000000001c467c	mov	x0, x19
00000000001c4680	bl	__Z13HandleCommandjP11DocumentMac
00000000001c4684	mov	x1, x0
00000000001c4688	cbz	w1, 0x1c4740
00000000001c468c	mov	w0, #0x0
00000000001c4690	mov	x2, #0x0
00000000001c4694	bl	__Z8ErrCheckssPK12DocumentBase
00000000001c4698	mov	w19, #0x0
00000000001c469c	b	0x1c4744
00000000001c46a0	bl	__Z13FrontDocumentv
00000000001c46a4	mov	x19, x0
00000000001c46a8	cbz	x0, 0x1c4740
00000000001c46ac	sub	x0, x29, #0x30
00000000001c46b0	bl	__ZN7CDColorC1Ev
00000000001c46b4	adrp	x21, 1292 ; 0x6d0000
00000000001c46b8	ldrb	w8, [x21, #0x9aa]
00000000001c46bc	tbnz	w8, #0x0, 0x1c4740
00000000001c46c0	mov	w8, #0x1
00000000001c46c4	strb	w8, [x21, #0x9aa]
00000000001c46c8	stp	xzr, xzr, [sp, #0x38]
00000000001c46cc	str	xzr, [sp, #0x30]
00000000001c46d0	ldr	x0, [x19, #0x268]
00000000001c46d4	movi.2d	v0, #0xffffffffffffffff
00000000001c46d8	str	d0, [sp]
00000000001c46dc	str	wzr, [sp, #0x8]
00000000001c46e0	ldr	x8, [x0]
00000000001c46e4	ldr	x8, [x8, #0x358]
00000000001c46e8	mov	x1, sp
00000000001c46ec	sub	x2, x29, #0x30
00000000001c46f0	add	x3, sp, #0x30
00000000001c46f4	blr	x8
00000000001c46f8	mov	x20, x0
00000000001c46fc	ldr	x0, [sp, #0x30]
00000000001c4700	cbz	x0, 0x1c470c
00000000001c4704	str	x0, [sp, #0x38]
00000000001c4708	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c470c	strb	wzr, [x21, #0x9aa]
00000000001c4710	tbz	w20, #0x0, 0x1c4740
00000000001c4714	sub	x1, x29, #0x30
00000000001c4718	mov	x0, x19
00000000001c471c	bl	__Z11ColorMenuIDP11DocumentMacRK7CDColor
00000000001c4720	mov	x0, x19
00000000001c4724	mov	w1, #0x0
00000000001c4728	bl	__ZN12DocumentBase15CheckDataChangeEb
00000000001c472c	b	0x1c4740
00000000001c4730	cbz	x19, 0x1c4740
00000000001c4734	ldur	x1, [x29, #-0x38]
00000000001c4738	mov	w0, #0x89
00000000001c473c	bl	__ZN14ToolbarContext7Command12SSendCommandEjPK10__CFString
00000000001c4740	mov	w19, #0x1
00000000001c4744	bl	__Z12App_InvalGUIv
00000000001c4748	add	x8, sp, #0x48
00000000001c474c	add	x0, x8, #0x8
00000000001c4750	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c4754	mov	x0, x19
00000000001c4758	ldp	x29, x30, [sp, #0xa0]
00000000001c475c	ldp	x20, x19, [sp, #0x90]
00000000001c4760	ldp	x22, x21, [sp, #0x80]
00000000001c4764	add	sp, sp, #0xb0
00000000001c4768	ret
00000000001c476c	mov	x19, x0
00000000001c4770	ldr	x0, [sp, #0x30]
00000000001c4774	cbz	x0, 0x1c4780
00000000001c4778	str	x0, [sp, #0x38]
00000000001c477c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c4780	mov	x0, x19
00000000001c4784	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000001c4788	strb	wzr, [x21, #0x9aa]
00000000001c478c	bl	0x575a4c ; symbol stub for: ___cxa_rethrow
00000000001c4790	brk	#0x1
00000000001c4794	mov	x19, x0
00000000001c4798	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000001c479c	b	0x1c47dc
00000000001c47a0	bl	___clang_call_terminate
00000000001c47a4	b	0x1c47d8
00000000001c47a8	b	0x1c47d8
00000000001c47ac	mov	x19, x0
00000000001c47b0	b	0x1c47c0
00000000001c47b4	mov	x19, x0
00000000001c47b8	add	x0, x22, #0x8
00000000001c47bc	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c47c0	ldr	x1, [sp, #0x38]
00000000001c47c4	add	x0, sp, #0x30
00000000001c47c8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000001c47cc	b	0x1c47dc
00000000001c47d0	b	0x1c47d8
00000000001c47d4	b	0x1c47d8
00000000001c47d8	mov	x19, x0
00000000001c47dc	add	x8, sp, #0x48
00000000001c47e0	add	x0, x8, #0x8
00000000001c47e4	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c47e8	mov	x0, x19
00000000001c47ec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::Graphic::SCreate(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&)`

- **符号原名**：`__ZN14ToolbarContext7Graphic7SCreateERKNSt3__16vectorIhNS1_9allocatorIhEEEES7_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：184 行

```asm
00000000003e56d4	sub	sp, sp, #0x70
00000000003e56d8	stp	x24, x23, [sp, #0x30]
00000000003e56dc	stp	x22, x21, [sp, #0x40]
00000000003e56e0	stp	x20, x19, [sp, #0x50]
00000000003e56e4	stp	x29, x30, [sp, #0x60]
00000000003e56e8	add	x29, sp, #0x60
00000000003e56ec	mov	x21, x8
00000000003e56f0	ldp	x2, x8, [x0]
00000000003e56f4	subs	x3, x8, x2
00000000003e56f8	b.eq	0x3e581c
00000000003e56fc	mov	x22, x1
00000000003e5700	ldp	x9, x8, [x1]
00000000003e5704	cmp	x8, x9
00000000003e5708	b.eq	0x3e5880
00000000003e570c	adrp	x24, 739 ; 0x6c8000
00000000003e5710	ldr	x0, [x24, #0x7f0] ; Objc class ref: bad class ref
00000000003e5714	bl	"_objc_msgSend$dataWithBytes:length:"
00000000003e5718	mov	x29, x29
00000000003e571c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e5720	mov	x19, x0
00000000003e5724	adrp	x23, 739 ; 0x6c8000
00000000003e5728	ldr	x0, [x23, #0x870] ; Objc class ref: bad class ref
00000000003e572c	mov	x2, x19
00000000003e5730	bl	"_objc_msgSend$imageRepWithData:"
00000000003e5734	mov	x29, x29
00000000003e5738	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e573c	mov	x20, x0
00000000003e5740	bl	__ZN12_GLOBAL__N_124ThrowIfImageRepIsInvalidEP16NSBitmapImageRep
00000000003e5744	ldr	x0, [x24, #0x7f0]
00000000003e5748	ldp	x2, x8, [x22]
00000000003e574c	sub	x3, x8, x2
00000000003e5750	bl	"_objc_msgSend$dataWithBytes:length:"
00000000003e5754	mov	x29, x29
00000000003e5758	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e575c	mov	x22, x0
00000000003e5760	ldr	x0, [x23, #0x870]
00000000003e5764	mov	x2, x22
00000000003e5768	bl	"_objc_msgSend$imageRepWithData:"
00000000003e576c	mov	x29, x29
00000000003e5770	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e5774	mov	x23, x0
00000000003e5778	bl	__ZN12_GLOBAL__N_124ThrowIfImageRepIsInvalidEP16NSBitmapImageRep
00000000003e577c	adrp	x8, 739 ; 0x6c8000
00000000003e5780	ldr	x0, [x8, #0x8f0] ; Objc class ref: bad class ref
00000000003e5784	bl	0x575ed8 ; symbol stub for: _objc_alloc
00000000003e5788	mov	x24, x0
00000000003e578c	mov	x0, x20
00000000003e5790	bl	_objc_msgSend$size
00000000003e5794	mov	x0, x24
00000000003e5798	bl	"_objc_msgSend$initWithSize:"
00000000003e579c	mov	x24, x0
00000000003e57a0	str	x0, [sp]
00000000003e57a4	mov	x2, x20
00000000003e57a8	bl	"_objc_msgSend$addRepresentation:"
00000000003e57ac	mov	x0, x24
00000000003e57b0	mov	x2, x23
00000000003e57b4	bl	"_objc_msgSend$addRepresentation:"
00000000003e57b8	add	x24, sp, #0x18
00000000003e57bc	add	x8, sp, #0x18
00000000003e57c0	mov	x0, sp
00000000003e57c4	bl	__ZN5boost11make_sharedI10MacGraphicJRU8__strongP7NSImageEEENS_6detail15sp_if_not_arrayIT_E4typeEDpOT0_
00000000003e57c8	add	x0, x24, #0x8
00000000003e57cc	ldp	x8, x9, [sp, #0x18]
00000000003e57d0	stp	x8, x9, [x21]
00000000003e57d4	stp	xzr, xzr, [sp, #0x18]
00000000003e57d8	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e57dc	ldr	x0, [sp]
00000000003e57e0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e57e4	mov	x0, x23
00000000003e57e8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e57ec	mov	x0, x22
00000000003e57f0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e57f4	mov	x0, x20
00000000003e57f8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e57fc	mov	x0, x19
00000000003e5800	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e5804	ldp	x29, x30, [sp, #0x60]
00000000003e5808	ldp	x20, x19, [sp, #0x50]
00000000003e580c	ldp	x22, x21, [sp, #0x40]
00000000003e5810	ldp	x24, x23, [sp, #0x30]
00000000003e5814	add	sp, sp, #0x70
00000000003e5818	ret
00000000003e581c	mov	w0, #0x20
00000000003e5820	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000003e5824	mov	x19, x0
00000000003e5828	adrp	x1, 589 ; 0x632000
00000000003e582c	add	x1, x1, #0x983 ; literal pool for: "standardImageData.size() > 0"
00000000003e5830	add	x0, sp, #0x18
00000000003e5834	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003e5838	adrp	x1, 589 ; 0x632000
00000000003e583c	add	x1, x1, #0x9a0 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/Mac/MacGraphic.mm"
00000000003e5840	mov	x0, sp
00000000003e5844	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003e5848	mov	w20, #0x1
00000000003e584c	add	x1, sp, #0x18
00000000003e5850	mov	x2, sp
00000000003e5854	mov	x0, x19
00000000003e5858	mov	w3, #0x114
00000000003e585c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000003e5860	mov	w20, #0x0
00000000003e5864	adrp	x1, 661 ; 0x67a000
00000000003e5868	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000003e586c	adrp	x2, 660 ; 0x679000
00000000003e5870	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000003e5874	mov	x0, x19
00000000003e5878	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000003e587c	b	0x3e58e0
00000000003e5880	mov	w0, #0x20
00000000003e5884	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000003e5888	mov	x19, x0
00000000003e588c	adrp	x1, 589 ; 0x632000
00000000003e5890	add	x1, x1, #0xa05 ; literal pool for: "highResImageData.size() > 0"
00000000003e5894	add	x0, sp, #0x18
00000000003e5898	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003e589c	adrp	x1, 589 ; 0x632000
00000000003e58a0	add	x1, x1, #0x9a0 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/Mac/MacGraphic.mm"
00000000003e58a4	mov	x0, sp
00000000003e58a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003e58ac	mov	w20, #0x1
00000000003e58b0	add	x1, sp, #0x18
00000000003e58b4	mov	x2, sp
00000000003e58b8	mov	x0, x19
00000000003e58bc	mov	w3, #0x115
00000000003e58c0	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000003e58c4	mov	w20, #0x0
00000000003e58c8	adrp	x1, 661 ; 0x67a000
00000000003e58cc	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000003e58d0	adrp	x2, 660 ; 0x679000
00000000003e58d4	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000003e58d8	mov	x0, x19
00000000003e58dc	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000003e58e0	brk	#0x1
00000000003e58e4	b	0x3e58ec
00000000003e58e8	b	0x3e5920
00000000003e58ec	mov	x21, x0
00000000003e58f0	ldrsb	w8, [sp, #0x17]
00000000003e58f4	tbz	w8, #0x1f, 0x3e5900
00000000003e58f8	ldr	x0, [sp]
00000000003e58fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e5900	ldrsb	w8, [sp, #0x2f]
00000000003e5904	tbz	w8, #0x1f, 0x3e5918
00000000003e5908	ldr	x0, [sp, #0x18]
00000000003e590c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e5910	tbnz	w20, #0x0, 0x3e5940
00000000003e5914	b	0x3e59ac
00000000003e5918	cbnz	w20, 0x3e5940
00000000003e591c	b	0x3e59ac
00000000003e5920	mov	x21, x0
00000000003e5924	ldrsb	w8, [sp, #0x2f]
00000000003e5928	tbz	w8, #0x1f, 0x3e5940
00000000003e592c	ldr	x0, [sp, #0x18]
00000000003e5930	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e5934	b	0x3e5940
00000000003e5938	b	0x3e593c
00000000003e593c	mov	x21, x0
00000000003e5940	mov	x0, x19
00000000003e5944	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000003e5948	b	0x3e59ac
00000000003e594c	mov	x21, x0
00000000003e5950	ldr	x24, [sp]
00000000003e5954	b	0x3e597c
00000000003e5958	b	0x3e5988
00000000003e595c	mov	x21, x0
00000000003e5960	b	0x3e5994
00000000003e5964	b	0x3e5968
00000000003e5968	mov	x21, x0
00000000003e596c	b	0x3e599c
00000000003e5970	mov	x21, x0
00000000003e5974	b	0x3e59a4
00000000003e5978	mov	x21, x0
00000000003e597c	mov	x0, x24
00000000003e5980	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e5984	b	0x3e598c
00000000003e5988	mov	x21, x0
00000000003e598c	mov	x0, x23
00000000003e5990	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e5994	mov	x0, x22
00000000003e5998	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e599c	mov	x0, x20
00000000003e59a0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e59a4	mov	x0, x19
00000000003e59a8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e59ac	mov	x0, x21
00000000003e59b0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::Context::Context(unsigned int)`

- **符号原名**：`__ZN14ToolbarContext7ContextC2Ej`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：166 行

```asm
00000000004c3370	sub	sp, sp, #0xb0
00000000004c3374	stp	x28, x27, [sp, #0x50]
00000000004c3378	stp	x26, x25, [sp, #0x60]
00000000004c337c	stp	x24, x23, [sp, #0x70]
00000000004c3380	stp	x22, x21, [sp, #0x80]
00000000004c3384	stp	x20, x19, [sp, #0x90]
00000000004c3388	stp	x29, x30, [sp, #0xa0]
00000000004c338c	add	x29, sp, #0xa0
00000000004c3390	mov	x19, x0
00000000004c3394	mov	x8, x0
00000000004c3398	str	xzr, [x8, #0x18]!
00000000004c339c	mov	x9, x0
00000000004c33a0	str	x8, [x9, #0x10]!
00000000004c33a4	str	x9, [sp, #0x40]
00000000004c33a8	adrp	x8, 490 ; 0x6ad000
00000000004c33ac	add	x8, x8, #0x218
00000000004c33b0	stp	x8, xzr, [x0]
00000000004c33b4	str	xzr, [x0, #0x20]
00000000004c33b8	mov	x8, x0
00000000004c33bc	str	xzr, [x8, #0x30]!
00000000004c33c0	mov	x9, x0
00000000004c33c4	str	x8, [x9, #0x28]!
00000000004c33c8	movi.2d	v0, #0000000000000000
00000000004c33cc	mov	x8, x0
00000000004c33d0	str	q0, [x8, #0x40]!
00000000004c33d4	stp	x8, x9, [sp, #0x30]
00000000004c33d8	str	xzr, [x0, #0x38]
00000000004c33dc	str	q0, [x0, #0x50]
00000000004c33e0	str	w1, [x0, #0x60]
00000000004c33e4	mov	x8, x0
00000000004c33e8	str	xzr, [x8, #0x70]!
00000000004c33ec	mov	x9, x0
00000000004c33f0	str	x8, [x9, #0x68]!
00000000004c33f4	str	x9, [sp, #0x28]
00000000004c33f8	mov	x8, x0
00000000004c33fc	str	xzr, [x8, #0x88]!
00000000004c3400	str	xzr, [x0, #0x78]
00000000004c3404	mov	x23, x0
00000000004c3408	str	x8, [x23, #0x80]!
00000000004c340c	str	xzr, [x0, #0x90]
00000000004c3410	str	xzr, [x0, #0xa8]
00000000004c3414	mov	x8, x0
00000000004c3418	str	xzr, [x8, #0xa0]!
00000000004c341c	mov	x24, x0
00000000004c3420	str	x8, [x24, #0x98]!
00000000004c3424	mov	x8, x24
00000000004c3428	str	xzr, [x8, #0x20]!
00000000004c342c	mov	x25, x24
00000000004c3430	str	x8, [x25, #0x18]!
00000000004c3434	mov	x8, x24
00000000004c3438	str	xzr, [x8, #0x38]!
00000000004c343c	mov	x26, x24
00000000004c3440	str	x8, [x26, #0x30]!
00000000004c3444	str	xzr, [x24, #0x28]
00000000004c3448	str	xzr, [x24, #0x40]
00000000004c344c	mov	x8, x24
00000000004c3450	str	xzr, [x8, #0x50]!
00000000004c3454	mov	x27, x24
00000000004c3458	str	x8, [x27, #0x48]!
00000000004c345c	str	xzr, [x24, #0x58]
00000000004c3460	mov	x8, x24
00000000004c3464	str	xzr, [x8, #0x68]!
00000000004c3468	mov	x28, x24
00000000004c346c	str	x8, [x28, #0x60]!
00000000004c3470	mov	x8, x24
00000000004c3474	str	xzr, [x8, #0x80]!
00000000004c3478	str	xzr, [x24, #0x70]
00000000004c347c	mov	x20, x24
00000000004c3480	str	x8, [x20, #0x78]!
00000000004c3484	add	x9, x24, #0x90
00000000004c3488	mov	x8, x24
00000000004c348c	str	xzr, [x8, #0x98]!
00000000004c3490	stp	xzr, x8, [x24, #0x88]
00000000004c3494	add	x8, x24, #0xa8
00000000004c3498	stp	x8, x9, [sp, #0x18]
00000000004c349c	add	x8, x24, #0xb0
00000000004c34a0	stp	xzr, xzr, [x24, #0xb0]
00000000004c34a4	stp	xzr, x8, [x24, #0xa0]
00000000004c34a8	add	x8, x24, #0xe8
00000000004c34ac	str	x8, [sp, #0x10]
00000000004c34b0	add	x8, x24, #0xf0
00000000004c34b4	stp	q0, q0, [x24, #0xc0]
00000000004c34b8	str	wzr, [x24, #0xe0]
00000000004c34bc	stp	x8, xzr, [x24, #0xe8]
00000000004c34c0	add	x21, x24, #0x100
00000000004c34c4	add	x8, x24, #0x108
00000000004c34c8	stp	xzr, xzr, [x24, #0x108]
00000000004c34cc	stp	xzr, x8, [x24, #0xf8]
00000000004c34d0	add	x22, x24, #0x118
00000000004c34d4	add	x8, x24, #0x120
00000000004c34d8	stp	xzr, xzr, [x24, #0x120]
00000000004c34dc	str	x8, [x24, #0x118]
00000000004c34e0	add	x0, x24, #0x138
00000000004c34e4	strb	wzr, [x24, #0x130]
00000000004c34e8	bl	__ZN5boost5mutexC2Ev
00000000004c34ec	str	xzr, [x19, #0x290]
00000000004c34f0	movi.2d	v0, #0000000000000000
00000000004c34f4	stp	q0, q0, [x19, #0x270]
00000000004c34f8	stp	q0, q0, [x19, #0x250]
00000000004c34fc	stp	q0, q0, [x19, #0x230]
00000000004c3500	stp	q0, q0, [x19, #0x210]
00000000004c3504	mov	x0, x19
00000000004c3508	ldp	x29, x30, [sp, #0xa0]
00000000004c350c	ldp	x20, x19, [sp, #0x90]
00000000004c3510	ldp	x22, x21, [sp, #0x80]
00000000004c3514	ldp	x24, x23, [sp, #0x70]
00000000004c3518	ldp	x26, x25, [sp, #0x60]
00000000004c351c	ldp	x28, x27, [sp, #0x50]
00000000004c3520	add	sp, sp, #0xb0
00000000004c3524	ret
00000000004c3528	str	x0, [sp, #0x8]
00000000004c352c	ldr	x1, [x19, #0x1b8]
00000000004c3530	mov	x0, x22
00000000004c3534	bl	__ZNSt3__16__treeINS_12__value_typeIjN5boost10shared_ptrI7AuxDataEEEENS_19__map_value_compareIjS6_NS_4lessIjEELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000004c3538	ldr	x1, [x19, #0x1a0]
00000000004c353c	mov	x0, x21
00000000004c3540	bl	__ZNSt3__16__treeINS_12__value_typeImjEENS_19__map_value_compareImS2_NS_4lessImEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004c3544	ldr	x1, [x19, #0x188]
00000000004c3548	ldr	x0, [sp, #0x10]
00000000004c354c	bl	__ZNSt3__16__treeINS_12__value_typeIjmEENS_19__map_value_compareIjS2_NS_4lessIjEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004c3550	add	x0, x19, #0x170
00000000004c3554	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c3558	add	x0, x19, #0x160
00000000004c355c	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c3560	ldr	x1, [x19, #0x148]
00000000004c3564	ldr	x0, [sp, #0x18]
00000000004c3568	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_6vectorIN5boost10shared_ptrIN14ToolbarContext5ThemeEEENS5_ISD_EEEEEENS_19__map_value_compareIS7_SG_NS_4lessIS7_EELb1EEENS5_ISG_EEE7destroyEPNS_11__tree_nodeISG_PvEE
00000000004c356c	ldr	x1, [x19, #0x130]
00000000004c3570	ldr	x0, [sp, #0x20]
00000000004c3574	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrIN14ToolbarContext5ThemeEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
00000000004c3578	ldr	x1, [x19, #0x118]
00000000004c357c	mov	x0, x20
00000000004c3580	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrIN14ToolbarContext5ThemeEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
00000000004c3584	ldr	x1, [x19, #0x100]
00000000004c3588	mov	x0, x28
00000000004c358c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrIN14ToolbarContext12TextMenuItemEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
00000000004c3590	ldr	x1, [x19, #0xe8]
00000000004c3594	mov	x0, x27
00000000004c3598	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK10__CFStringEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
00000000004c359c	ldr	x1, [x19, #0xd0]
00000000004c35a0	mov	x0, x26
00000000004c35a4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrIN14ToolbarContext7XMLMenuEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
00000000004c35a8	ldr	x1, [x19, #0xb8]
00000000004c35ac	mov	x0, x25
00000000004c35b0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrIN14ToolbarContext7GraphicEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
00000000004c35b4	ldr	x1, [x19, #0xa0]
00000000004c35b8	mov	x0, x24
00000000004c35bc	bl	__ZNSt3__16__treeINS_12__value_typeIjjEENS_19__map_value_compareIjS2_NS_4lessIjEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004c35c0	ldr	x1, [x19, #0x88]
00000000004c35c4	mov	x0, x23
00000000004c35c8	bl	__ZNSt3__16__treeINS_12__value_typeIjPN14ToolbarContext7CommandEEENS_19__map_value_compareIjS5_NS_4lessIjEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000004c35cc	ldr	x1, [x19, #0x70]
00000000004c35d0	ldr	x0, [sp, #0x28]
00000000004c35d4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ToolbarContext17CommandDefinitionEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000004c35d8	ldr	x8, [sp, #0x30]
00000000004c35dc	str	x8, [sp, #0x48]
00000000004c35e0	add	x0, sp, #0x48
00000000004c35e4	bl	__ZNSt3__16vectorIN5boost10shared_ptrIN14ToolbarContext17NativeWindowModelEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000004c35e8	ldr	x1, [x19, #0x30]
00000000004c35ec	ldr	x0, [sp, #0x38]
00000000004c35f0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ToolbarContext20DataSourceDefinitionEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000004c35f4	ldr	x1, [x19, #0x18]
00000000004c35f8	ldr	x0, [sp, #0x40]
00000000004c35fc	bl	__ZNSt3__16__treeINS_12__value_typeIjPN14ToolbarContext17StatusBroadcasterEEENS_19__map_value_compareIjS5_NS_4lessIjEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000004c3600	ldr	x0, [sp, #0x8]
00000000004c3604	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::Command::SAddCommand(ToolbarContext::CommandDefinition const&)`

- **符号原名**：`__ZN14ToolbarContext7Command11SAddCommandERKNS_17CommandDefinitionE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：157 行

```asm
00000000001c4bc8	sub	sp, sp, #0xb0
00000000001c4bcc	stp	x24, x23, [sp, #0x70]
00000000001c4bd0	stp	x22, x21, [sp, #0x80]
00000000001c4bd4	stp	x20, x19, [sp, #0x90]
00000000001c4bd8	stp	x29, x30, [sp, #0xa0]
00000000001c4bdc	add	x29, sp, #0xa0
00000000001c4be0	mov	x19, x0
00000000001c4be4	add	x22, sp, #0x50
00000000001c4be8	add	x8, sp, #0x50
00000000001c4bec	mov	x0, #0x0
00000000001c4bf0	bl	__ZN14ToolbarContext21GetContextForDocumentEPK11DocumentMac
00000000001c4bf4	ldr	x0, [sp, #0x50]
00000000001c4bf8	cbz	x0, 0x1c4dac
00000000001c4bfc	bl	__ZNK14ToolbarContext7Context23GetCommandDefinitionMapEv
00000000001c4c00	ldr	x8, [x0, #0x10]
00000000001c4c04	cbnz	x8, 0x1c4cf4
00000000001c4c08	adrp	x1, 1112 ; 0x61c000
00000000001c4c0c	add	x1, x1, #0x4a3 ; literal pool for: "none"
00000000001c4c10	add	x0, sp, #0x8
00000000001c4c14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001c4c18	str	wzr, [sp, #0x20]
00000000001c4c1c	strb	wzr, [sp, #0x24]
00000000001c4c20	str	wzr, [sp, #0x28]
00000000001c4c24	add	x8, sp, #0x20
00000000001c4c28	add	x20, x8, #0x10
00000000001c4c2c	ldrsb	w8, [sp, #0x1f]
00000000001c4c30	tbnz	w8, #0x1f, 0x1c4c4c
00000000001c4c34	ldur	q0, [sp, #0x8]
00000000001c4c38	str	q0, [x20]
00000000001c4c3c	ldr	x8, [sp, #0x18]
00000000001c4c40	str	x8, [x20, #0x10]
00000000001c4c44	str	wzr, [sp, #0x48]
00000000001c4c48	b	0x1c4c6c
00000000001c4c4c	ldp	x1, x2, [sp, #0x8]
00000000001c4c50	mov	x0, x20
00000000001c4c54	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001c4c58	ldrsb	w8, [sp, #0x1f]
00000000001c4c5c	str	wzr, [sp, #0x48]
00000000001c4c60	tbz	w8, #0x1f, 0x1c4c6c
00000000001c4c64	ldr	x0, [sp, #0x8]
00000000001c4c68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c4c6c	ldr	x0, [sp, #0x50]
00000000001c4c70	bl	__ZN14ToolbarContext7Context31GetCommandDefinitionMapNonConstEv
00000000001c4c74	mov	x21, x0
00000000001c4c78	adrp	x1, 1112 ; 0x61c000
00000000001c4c7c	add	x1, x1, #0x4a3 ; literal pool for: "none"
00000000001c4c80	add	x23, sp, #0x8
00000000001c4c84	add	x0, sp, #0x8
00000000001c4c88	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001c4c8c	stur	x23, [x29, #-0x38]
00000000001c4c90	adrp	x2, 1206 ; 0x67a000
00000000001c4c94	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001c4c98	add	x1, sp, #0x8
00000000001c4c9c	sub	x3, x29, #0x38
00000000001c4ca0	sub	x4, x29, #0x40
00000000001c4ca4	mov	x0, x21
00000000001c4ca8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ToolbarContext17CommandDefinitionEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000001c4cac	mov	x21, x0
00000000001c4cb0	ldr	x8, [sp, #0x20]
00000000001c4cb4	str	x8, [x0, #0x38]
00000000001c4cb8	ldr	w8, [sp, #0x28]
00000000001c4cbc	str	w8, [x0, #0x40]
00000000001c4cc0	add	x0, x0, #0x48
00000000001c4cc4	mov	x1, x20
00000000001c4cc8	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001c4ccc	ldr	w8, [sp, #0x48]
00000000001c4cd0	str	w8, [x21, #0x60]
00000000001c4cd4	ldrsb	w8, [sp, #0x1f]
00000000001c4cd8	tbz	w8, #0x1f, 0x1c4ce4
00000000001c4cdc	ldr	x0, [sp, #0x8]
00000000001c4ce0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c4ce4	ldrsb	w8, [sp, #0x47]
00000000001c4ce8	tbz	w8, #0x1f, 0x1c4cf4
00000000001c4cec	ldr	x0, [sp, #0x30]
00000000001c4cf0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c4cf4	ldr	w20, [x19]
00000000001c4cf8	ldr	x0, [sp, #0x50]
00000000001c4cfc	bl	__ZN14ToolbarContext7Context27GetCommandSourceMapNonConstEv
00000000001c4d00	add	x1, x19, #0x8
00000000001c4d04	str	x1, [sp, #0x20]
00000000001c4d08	adrp	x2, 1206 ; 0x67a000
00000000001c4d0c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001c4d10	add	x3, sp, #0x20
00000000001c4d14	add	x4, sp, #0x8
00000000001c4d18	bl	__ZNSt3__16__treeINS_12__value_typeIjjEENS_19__map_value_compareIjS2_NS_4lessIjEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIjJRKNS_21piecewise_construct_tENS_5tupleIJRKjEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001c4d1c	str	w20, [x0, #0x20]
00000000001c4d20	ldr	x0, [sp, #0x50]
00000000001c4d24	bl	__ZN14ToolbarContext7Context31GetCommandDefinitionMapNonConstEv
00000000001c4d28	add	x20, x19, #0x10
00000000001c4d2c	str	x20, [sp, #0x20]
00000000001c4d30	adrp	x2, 1206 ; 0x67a000
00000000001c4d34	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001c4d38	add	x3, sp, #0x20
00000000001c4d3c	add	x4, sp, #0x8
00000000001c4d40	mov	x1, x20
00000000001c4d44	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ToolbarContext17CommandDefinitionEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000001c4d48	mov	x21, x0
00000000001c4d4c	ldr	x8, [x19]
00000000001c4d50	ldr	w9, [x19, #0x8]
00000000001c4d54	str	w9, [x0, #0x40]
00000000001c4d58	str	x8, [x0, #0x38]
00000000001c4d5c	add	x0, x0, #0x48
00000000001c4d60	mov	x1, x20
00000000001c4d64	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001c4d68	ldr	w8, [x19, #0x28]
00000000001c4d6c	str	w8, [x21, #0x60]
00000000001c4d70	mov	w0, #0xa8
00000000001c4d74	bl	0x5759bc ; symbol stub for: __Znwm
00000000001c4d78	mov	x20, x0
00000000001c4d7c	mov	x1, x19
00000000001c4d80	bl	__ZN14ToolbarContext7CommandC2ERKNS_17CommandDefinitionE
00000000001c4d84	ldr	x0, [sp, #0x50]
00000000001c4d88	bl	__ZN14ToolbarContext7Context21GetCommandMapNonConstEv
00000000001c4d8c	str	x19, [sp, #0x20]
00000000001c4d90	adrp	x2, 1206 ; 0x67a000
00000000001c4d94	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001c4d98	add	x3, sp, #0x20
00000000001c4d9c	add	x4, sp, #0x8
00000000001c4da0	mov	x1, x19
00000000001c4da4	bl	__ZNSt3__16__treeINS_12__value_typeIjPN14ToolbarContext7CommandEEENS_19__map_value_compareIjS5_NS_4lessIjEELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIjJRKNS_21piecewise_construct_tENS_5tupleIJRKjEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000001c4da8	str	x20, [x0, #0x28]
00000000001c4dac	add	x0, x22, #0x8
00000000001c4db0	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c4db4	ldp	x29, x30, [sp, #0xa0]
00000000001c4db8	ldp	x20, x19, [sp, #0x90]
00000000001c4dbc	ldp	x22, x21, [sp, #0x80]
00000000001c4dc0	ldp	x24, x23, [sp, #0x70]
00000000001c4dc4	add	sp, sp, #0xb0
00000000001c4dc8	ret
00000000001c4dcc	mov	x19, x0
00000000001c4dd0	ldrsb	w8, [sp, #0x1f]
00000000001c4dd4	tbz	w8, #0x1f, 0x1c4e28
00000000001c4dd8	ldr	x0, [sp, #0x8]
00000000001c4ddc	b	0x1c4e1c
00000000001c4de0	b	0x1c4de4
00000000001c4de4	mov	x19, x0
00000000001c4de8	b	0x1c4e04
00000000001c4dec	b	0x1c4e24
00000000001c4df0	mov	x19, x0
00000000001c4df4	ldrsb	w8, [sp, #0x1f]
00000000001c4df8	tbz	w8, #0x1f, 0x1c4e04
00000000001c4dfc	ldr	x0, [sp, #0x8]
00000000001c4e00	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c4e04	ldrsb	w8, [sp, #0x47]
00000000001c4e08	tbz	w8, #0x1f, 0x1c4e28
00000000001c4e0c	ldr	x0, [sp, #0x30]
00000000001c4e10	b	0x1c4e1c
00000000001c4e14	mov	x19, x0
00000000001c4e18	mov	x0, x20
00000000001c4e1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c4e20	b	0x1c4e28
00000000001c4e24	mov	x19, x0
00000000001c4e28	add	x8, sp, #0x50
00000000001c4e2c	add	x0, x8, #0x8
00000000001c4e30	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c4e34	mov	x0, x19
00000000001c4e38	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::GUIConfiguration::SLoadConfiguration(boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN14ToolbarContext16GUIConfiguration18SLoadConfigurationERKN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：149 行

```asm
00000000004c3bbc	sub	sp, sp, #0xe0
00000000004c3bc0	stp	x22, x21, [sp, #0xb0]
00000000004c3bc4	stp	x20, x19, [sp, #0xc0]
00000000004c3bc8	stp	x29, x30, [sp, #0xd0]
00000000004c3bcc	add	x29, sp, #0xd0
00000000004c3bd0	mov	x20, x0
00000000004c3bd4	ldr	x0, [x0]
00000000004c3bd8	ldr	x8, [x0]
00000000004c3bdc	ldr	x9, [x8, #0x28]
00000000004c3be0	sub	x8, x29, #0x40
00000000004c3be4	blr	x9
00000000004c3be8	ldursb	w8, [x29, #-0x29]
00000000004c3bec	tbnz	w8, #0x1f, 0x4c3c00
00000000004c3bf0	cmp	w8, #0x9
00000000004c3bf4	b.ne	0x4c3c4c
00000000004c3bf8	sub	x9, x29, #0x40
00000000004c3bfc	b	0x4c3c10
00000000004c3c00	ldur	x9, [x29, #-0x38]
00000000004c3c04	cmp	x9, #0x9
00000000004c3c08	b.ne	0x4c3c54
00000000004c3c0c	ldur	x9, [x29, #-0x40]
00000000004c3c10	ldr	x10, [x9]
00000000004c3c14	mov	x11, #0x5547
00000000004c3c18	movk	x11, #0x4349, lsl #16
00000000004c3c1c	movk	x11, #0x6e6f, lsl #32
00000000004c3c20	movk	x11, #0x6966, lsl #48
00000000004c3c24	eor	x10, x10, x11
00000000004c3c28	ldrb	w9, [x9, #0x8]
00000000004c3c2c	mov	w11, #0x67
00000000004c3c30	eor	x9, x9, x11
00000000004c3c34	orr	x9, x10, x9
00000000004c3c38	cmp	x9, #0x0
00000000004c3c3c	cset	w19, eq
00000000004c3c40	cbz	x9, 0x4c3c5c
00000000004c3c44	tbz	w8, #0x7, 0x4c3d9c
00000000004c3c48	b	0x4c3d94
00000000004c3c4c	mov	w19, #0x0
00000000004c3c50	b	0x4c3d9c
00000000004c3c54	mov	w19, #0x0
00000000004c3c58	b	0x4c3d94
00000000004c3c5c	add	x21, sp, #0x28
00000000004c3c60	add	x0, sp, #0x28
00000000004c3c64	bl	__ZN14XMLBasedObjectC2Ev
00000000004c3c68	adrp	x8, 490 ; 0x6ad000
00000000004c3c6c	add	x8, x8, #0x6a0
00000000004c3c70	add	x21, x21, #0x40
00000000004c3c74	stp	xzr, xzr, [sp, #0x68]
00000000004c3c78	str	x8, [sp, #0x28]
00000000004c3c7c	str	x21, [sp, #0x60]
00000000004c3c80	stp	xzr, xzr, [sp, #0x80]
00000000004c3c84	str	xzr, [sp, #0x78]
00000000004c3c88	add	x0, sp, #0x28
00000000004c3c8c	mov	x1, x20
00000000004c3c90	bl	__ZN14XMLBasedObject4LoadERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000004c3c94	adrp	x8, 588 ; 0x70f000
00000000004c3c98	ldr	x8, [x8, #0xd50]
00000000004c3c9c	cbz	x8, 0x4c3d74
00000000004c3ca0	add	x8, x8, #0x8
00000000004c3ca4	ldapr	w8, [x8]
00000000004c3ca8	cbz	w8, 0x4c3d74
00000000004c3cac	adrp	x8, 588 ; 0x70f000
00000000004c3cb0	add	x8, x8, #0xd48
00000000004c3cb4	ldp	x20, x8, [x8]
00000000004c3cb8	stp	x20, x8, [sp, #0x18]
00000000004c3cbc	cbz	x8, 0x4c3ccc
00000000004c3cc0	add	x8, x8, #0x8
00000000004c3cc4	mov	w9, #0x1
00000000004c3cc8	ldadd	w9, w8, [x8]
00000000004c3ccc	cbz	x20, 0x4c3d78
00000000004c3cd0	mov	x8, sp
00000000004c3cd4	add	x0, sp, #0x28
00000000004c3cd8	bl	__ZNK14ToolbarContext16GUIConfiguration20GetAvailableThemeIDsEv
00000000004c3cdc	ldp	x1, x2, [sp]
00000000004c3ce0	cmp	x1, x2
00000000004c3ce4	b.eq	0x4c3d10
00000000004c3ce8	add	x0, x20, #0x258
00000000004c3cec	mov	x8, sp
00000000004c3cf0	cmp	x0, x8
00000000004c3cf4	b.eq	0x4c3d10
00000000004c3cf8	sub	x8, x2, x1
00000000004c3cfc	asr	x8, x8, #3
00000000004c3d00	mov	x9, #-0x5555555555555556
00000000004c3d04	movk	x9, #0xaaab
00000000004c3d08	mul	x3, x8, x9
00000000004c3d0c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE18__assign_with_sizeB8ue170006IPS6_SA_EEvT_T0_l
00000000004c3d10	ldr	x22, [sp, #0x60]
00000000004c3d14	cmp	x22, x21
00000000004c3d18	b.eq	0x4c3d60
00000000004c3d1c	add	x1, x22, #0x38
00000000004c3d20	mov	x0, x20
00000000004c3d24	bl	__ZN14ToolbarContext7Context8AddThemeERKN5boost10shared_ptrINS_5ThemeEEE
00000000004c3d28	ldr	x9, [x22, #0x8]
00000000004c3d2c	cbz	x9, 0x4c3d40
00000000004c3d30	mov	x8, x9
00000000004c3d34	ldr	x9, [x9]
00000000004c3d38	cbnz	x9, 0x4c3d30
00000000004c3d3c	b	0x4c3d54
00000000004c3d40	ldr	x8, [x22, #0x10]
00000000004c3d44	ldr	x9, [x8]
00000000004c3d48	cmp	x9, x22
00000000004c3d4c	mov	x22, x8
00000000004c3d50	b.ne	0x4c3d40
00000000004c3d54	mov	x22, x8
00000000004c3d58	cmp	x8, x21
00000000004c3d5c	b.ne	0x4c3d1c
00000000004c3d60	mov	x8, sp
00000000004c3d64	stur	x8, [x29, #-0x28]
00000000004c3d68	sub	x0, x29, #0x28
00000000004c3d6c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004c3d70	b	0x4c3d78
00000000004c3d74	stp	xzr, xzr, [sp, #0x18]
00000000004c3d78	add	x8, sp, #0x18
00000000004c3d7c	add	x0, x8, #0x8
00000000004c3d80	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c3d84	add	x0, sp, #0x28
00000000004c3d88	bl	__ZN14ToolbarContext16GUIConfigurationD2Ev
00000000004c3d8c	ldurb	w8, [x29, #-0x29]
00000000004c3d90	tbz	w8, #0x7, 0x4c3d9c
00000000004c3d94	ldur	x0, [x29, #-0x40]
00000000004c3d98	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c3d9c	mov	x0, x19
00000000004c3da0	ldp	x29, x30, [sp, #0xd0]
00000000004c3da4	ldp	x20, x19, [sp, #0xc0]
00000000004c3da8	ldp	x22, x21, [sp, #0xb0]
00000000004c3dac	add	sp, sp, #0xe0
00000000004c3db0	ret
00000000004c3db4	b	0x4c3dd0
00000000004c3db8	mov	x19, x0
00000000004c3dbc	b	0x4c3de4
00000000004c3dc0	mov	x19, x0
00000000004c3dc4	b	0x4c3df0
00000000004c3dc8	mov	x19, x0
00000000004c3dcc	b	0x4c3df8
00000000004c3dd0	mov	x19, x0
00000000004c3dd4	mov	x8, sp
00000000004c3dd8	stur	x8, [x29, #-0x28]
00000000004c3ddc	sub	x0, x29, #0x28
00000000004c3de0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004c3de4	add	x8, sp, #0x18
00000000004c3de8	add	x0, x8, #0x8
00000000004c3dec	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c3df0	add	x0, sp, #0x28
00000000004c3df4	bl	__ZN14ToolbarContext16GUIConfigurationD2Ev
00000000004c3df8	ldursb	w8, [x29, #-0x29]
00000000004c3dfc	tbz	w8, #0x1f, 0x4c3e08
00000000004c3e00	ldur	x0, [x29, #-0x40]
00000000004c3e04	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c3e08	mov	x0, x19
00000000004c3e0c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::Context::GetAvailableThemes(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK14ToolbarContext7Context18GetAvailableThemesERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：146 行

```asm
00000000004c4e7c	sub	sp, sp, #0xa0
00000000004c4e80	stp	x22, x21, [sp, #0x70]
00000000004c4e84	stp	x20, x19, [sp, #0x80]
00000000004c4e88	stp	x29, x30, [sp, #0x90]
00000000004c4e8c	add	x29, sp, #0x90
00000000004c4e90	mov	x20, x1
00000000004c4e94	mov	x22, x0
00000000004c4e98	mov	x19, x8
00000000004c4e9c	stp	xzr, xzr, [x8]
00000000004c4ea0	str	xzr, [x8, #0x10]
00000000004c4ea4	add	x21, x0, #0x140
00000000004c4ea8	mov	x0, x21
00000000004c4eac	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_6vectorIN5boost10shared_ptrIN14ToolbarContext5ThemeEEENS5_ISD_EEEEEENS_19__map_value_compareIS7_SG_NS_4lessIS7_EELb1EEENS5_ISG_EEE4findIS7_EENS_15__tree_iteratorISG_PNS_11__tree_nodeISG_PvEElEERKT_
00000000004c4eb0	add	x8, x22, #0x148
00000000004c4eb4	cmp	x8, x0
00000000004c4eb8	b.eq	0x4c4ee0
00000000004c4ebc	add	x8, x0, #0x38
00000000004c4ec0	cmp	x8, x19
00000000004c4ec4	b.eq	0x4c5020
00000000004c4ec8	ldp	x1, x2, [x0, #0x38]
00000000004c4ecc	sub	x8, x2, x1
00000000004c4ed0	asr	x3, x8, #4
00000000004c4ed4	mov	x0, x19
00000000004c4ed8	bl	__ZNSt3__16vectorIN5boost10shared_ptrIN14ToolbarContext5ThemeEEENS_9allocatorIS5_EEE18__assign_with_sizeB8ue170006IPS5_SA_EEvT_T0_l
00000000004c4edc	b	0x4c5020
00000000004c4ee0	ldr	x0, [x22, #0x220]
00000000004c4ee4	cbz	x0, 0x4c5020
00000000004c4ee8	ldr	x8, [x0]
00000000004c4eec	ldr	x8, [x8, #0x70]
00000000004c4ef0	blr	x8
00000000004c4ef4	cbz	w0, 0x4c5020
00000000004c4ef8	add	x1, x22, #0x128
00000000004c4efc	add	x0, sp, #0x40
00000000004c4f00	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrIN14ToolbarContext5ThemeEEENS_4lessIS6_EENS4_INS_4pairIKS6_SB_EEEEEC2B8ue170006ERKSI_
00000000004c4f04	stp	xzr, xzr, [sp, #0x28]
00000000004c4f08	str	xzr, [sp, #0x38]
00000000004c4f0c	ldr	x1, [x22, #0x270]
00000000004c4f10	ldr	x2, [x22, #0x278]
00000000004c4f14	sub	x8, x2, x1
00000000004c4f18	asr	x8, x8, #3
00000000004c4f1c	mov	x9, #-0x5555555555555556
00000000004c4f20	movk	x9, #0xaaab
00000000004c4f24	mul	x3, x8, x9
00000000004c4f28	add	x0, sp, #0x28
00000000004c4f2c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__init_with_sizeB8ue170006IPS6_SA_EEvT_T0_m
00000000004c4f30	ldr	x22, [x22, #0x220]
00000000004c4f34	mov	x8, sp
00000000004c4f38	mov	x0, x20
00000000004c4f3c	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004c4f40	ldr	x8, [x22]
00000000004c4f44	ldr	x9, [x8, #0x88]
00000000004c4f48	add	x8, sp, #0x18
00000000004c4f4c	mov	x1, sp
00000000004c4f50	mov	x0, x22
00000000004c4f54	blr	x9
00000000004c4f58	ldrsb	w8, [sp, #0x17]
00000000004c4f5c	tbz	w8, #0x1f, 0x4c4f68
00000000004c4f60	ldr	x0, [sp]
00000000004c4f64	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c4f68	add	x0, sp, #0x18
00000000004c4f6c	add	x1, sp, #0x40
00000000004c4f70	add	x2, sp, #0x28
00000000004c4f74	bl	__ZN14ToolbarContext5Theme16SSearchForThemesERKN5boost10shared_ptrI16MacFileReferenceEERNSt3__13mapINS7_12basic_stringIcNS7_11char_traitsIcEENS7_9allocatorIcEEEENS2_IS0_EENS7_4lessISE_EENSC_INS7_4pairIKSE_SF_EEEEEERNS7_6vectorISE_NSC_ISE_EEEE
00000000004c4f78	mov	x8, sp
00000000004c4f7c	add	x0, sp, #0x40
00000000004c4f80	add	x1, sp, #0x28
00000000004c4f84	bl	__ZN14ToolbarContext5Theme23SMakeAvailableThemeListERKNSt3__13mapINS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEN5boost10shared_ptrIS0_EENS1_4lessIS8_EENS6_INS1_4pairIKS8_SB_EEEEEERKNS1_6vectorIS8_NS6_IS8_EEEE
00000000004c4f88	stur	x20, [x29, #-0x30]
00000000004c4f8c	adrp	x2, 438 ; 0x67a000
00000000004c4f90	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004c4f94	sub	x3, x29, #0x30
00000000004c4f98	sub	x4, x29, #0x38
00000000004c4f9c	mov	x0, x21
00000000004c4fa0	mov	x1, x20
00000000004c4fa4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_6vectorIN5boost10shared_ptrIN14ToolbarContext5ThemeEEENS5_ISD_EEEEEENS_19__map_value_compareIS7_SG_NS_4lessIS7_EELb1EEENS5_ISG_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSR_IJEEEEEENS_4pairINS_15__tree_iteratorISG_PNS_11__tree_nodeISG_PvEElEEbEERKT_DpOT0_
00000000004c4fa8	mov	x20, x0
00000000004c4fac	add	x21, x0, #0x38
00000000004c4fb0	mov	x0, x21
00000000004c4fb4	bl	__ZNSt3__16vectorIN5boost10shared_ptrIN14ToolbarContext5ThemeEEENS_9allocatorIS5_EEE13__vdeallocateEv
00000000004c4fb8	ldp	x1, x2, [sp]
00000000004c4fbc	stp	x1, x2, [x20, #0x38]
00000000004c4fc0	ldr	x8, [sp, #0x10]
00000000004c4fc4	str	x8, [x20, #0x48]
00000000004c4fc8	stp	xzr, xzr, [sp]
00000000004c4fcc	str	xzr, [sp, #0x10]
00000000004c4fd0	cmp	x21, x19
00000000004c4fd4	b.eq	0x4c4fe8
00000000004c4fd8	sub	x8, x2, x1
00000000004c4fdc	asr	x3, x8, #4
00000000004c4fe0	mov	x0, x19
00000000004c4fe4	bl	__ZNSt3__16vectorIN5boost10shared_ptrIN14ToolbarContext5ThemeEEENS_9allocatorIS5_EEE18__assign_with_sizeB8ue170006IPS5_SA_EEvT_T0_l
00000000004c4fe8	mov	x8, sp
00000000004c4fec	stur	x8, [x29, #-0x28]
00000000004c4ff0	sub	x0, x29, #0x28
00000000004c4ff4	bl	__ZNSt3__16vectorIN5boost10shared_ptrIN14ToolbarContext5ThemeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000004c4ff8	add	x8, sp, #0x18
00000000004c4ffc	add	x0, x8, #0x8
00000000004c5000	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c5004	add	x8, sp, #0x28
00000000004c5008	str	x8, [sp]
00000000004c500c	mov	x0, sp
00000000004c5010	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004c5014	ldr	x1, [sp, #0x48]
00000000004c5018	add	x0, sp, #0x40
00000000004c501c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrIN14ToolbarContext5ThemeEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
00000000004c5020	ldp	x29, x30, [sp, #0x90]
00000000004c5024	ldp	x20, x19, [sp, #0x80]
00000000004c5028	ldp	x22, x21, [sp, #0x70]
00000000004c502c	add	sp, sp, #0xa0
00000000004c5030	ret
00000000004c5034	b	0x4c5038
00000000004c5038	mov	x20, x0
00000000004c503c	b	0x4c5080
00000000004c5040	mov	x20, x0
00000000004c5044	ldrsb	w8, [sp, #0x17]
00000000004c5048	tbz	w8, #0x1f, 0x4c508c
00000000004c504c	ldr	x0, [sp]
00000000004c5050	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c5054	b	0x4c508c
00000000004c5058	mov	x20, x0
00000000004c505c	b	0x4c508c
00000000004c5060	mov	x20, x0
00000000004c5064	b	0x4c509c
00000000004c5068	b	0x4c50ac
00000000004c506c	mov	x20, x0
00000000004c5070	mov	x8, sp
00000000004c5074	stur	x8, [x29, #-0x28]
00000000004c5078	sub	x0, x29, #0x28
00000000004c507c	bl	__ZNSt3__16vectorIN5boost10shared_ptrIN14ToolbarContext5ThemeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000004c5080	add	x8, sp, #0x18
00000000004c5084	add	x0, x8, #0x8
00000000004c5088	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c508c	add	x8, sp, #0x28
00000000004c5090	str	x8, [sp]
00000000004c5094	mov	x0, sp
00000000004c5098	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004c509c	ldr	x1, [sp, #0x48]
00000000004c50a0	add	x0, sp, #0x40
00000000004c50a4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrIN14ToolbarContext5ThemeEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
00000000004c50a8	b	0x4c50b0
00000000004c50ac	mov	x20, x0
00000000004c50b0	str	x19, [sp, #0x40]
00000000004c50b4	add	x0, sp, #0x40
00000000004c50b8	bl	__ZNSt3__16vectorIN5boost10shared_ptrIN14ToolbarContext5ThemeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000004c50bc	mov	x0, x20
00000000004c50c0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::Context::LoadGUIFolder(boost::shared_ptr<MacFileReference> const&, std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14ToolbarContext7Context13LoadGUIFolderERKN5boost10shared_ptrI16MacFileReferenceEERKNSt3__112basic_stringIDsNS7_11char_traitsIDsEENS7_9allocatorIDsEEEERKNS8_IcNS9_IcEENSB_IcEEEESK_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：139 行

```asm
00000000004c2d4c	sub	sp, sp, #0x80
00000000004c2d50	stp	x24, x23, [sp, #0x40]
00000000004c2d54	stp	x22, x21, [sp, #0x50]
00000000004c2d58	stp	x20, x19, [sp, #0x60]
00000000004c2d5c	stp	x29, x30, [sp, #0x70]
00000000004c2d60	add	x29, sp, #0x70
00000000004c2d64	mov	x20, x4
00000000004c2d68	mov	x22, x3
00000000004c2d6c	mov	x21, x2
00000000004c2d70	mov	x23, x1
00000000004c2d74	mov	x19, x0
00000000004c2d78	add	x0, x0, #0x220
00000000004c2d7c	bl	__ZN5boost10shared_ptrI16MacFileReferenceEaSERKS2_
00000000004c2d80	ldr	x24, [x23]
00000000004c2d84	adrp	x1, 376 ; 0x63a000
00000000004c2d88	add	x1, x1, #0x5c2 ; literal pool for: "Common"
00000000004c2d8c	mov	x0, sp
00000000004c2d90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c2d94	add	x8, sp, #0x18
00000000004c2d98	mov	x0, sp
00000000004c2d9c	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004c2da0	ldr	x8, [x24]
00000000004c2da4	ldr	x9, [x8, #0x88]
00000000004c2da8	add	x8, sp, #0x30
00000000004c2dac	add	x1, sp, #0x18
00000000004c2db0	mov	x0, x24
00000000004c2db4	blr	x9
00000000004c2db8	ldrsb	w8, [sp, #0x2f]
00000000004c2dbc	tbz	w8, #0x1f, 0x4c2dc8
00000000004c2dc0	ldr	x0, [sp, #0x18]
00000000004c2dc4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c2dc8	ldrsb	w8, [sp, #0x17]
00000000004c2dcc	tbz	w8, #0x1f, 0x4c2dd8
00000000004c2dd0	ldr	x0, [sp]
00000000004c2dd4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c2dd8	ldr	x0, [sp, #0x30]
00000000004c2ddc	cbz	x0, 0x4c2e04
00000000004c2de0	ldr	x8, [x0]
00000000004c2de4	ldr	x8, [x8, #0x68]
00000000004c2de8	blr	x8
00000000004c2dec	cbz	w0, 0x4c2e04
00000000004c2df0	add	x1, sp, #0x30
00000000004c2df4	mov	x0, x19
00000000004c2df8	mov	x2, x21
00000000004c2dfc	mov	x3, x20
00000000004c2e00	bl	__ZN14ToolbarContext7Context13LoadGUIFolderERKN5boost10shared_ptrI16MacFileReferenceEERKNSt3__112basic_stringIDsNS7_11char_traitsIDsEENS7_9allocatorIDsEEEERKNS8_IcNS9_IcEENSB_IcEEEE
00000000004c2e04	ldr	x8, [x19, #0x138]
00000000004c2e08	cbnz	x8, 0x4c2e40
00000000004c2e0c	add	x0, x19, #0x128
00000000004c2e10	ldr	x1, [x19, #0x110]
00000000004c2e14	add	x2, x19, #0x118
00000000004c2e18	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrIN14ToolbarContext5ThemeEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE14__assign_multiINS_21__tree_const_iteratorISD_PNS_11__tree_nodeISD_PvEElEEEEvT_SR_
00000000004c2e1c	add	x0, x19, #0x270
00000000004c2e20	ldr	x1, [x19, #0x258]
00000000004c2e24	ldr	x2, [x19, #0x260]
00000000004c2e28	sub	x8, x2, x1
00000000004c2e2c	asr	x8, x8, #3
00000000004c2e30	mov	x9, #-0x5555555555555556
00000000004c2e34	movk	x9, #0xaaab
00000000004c2e38	mul	x3, x8, x9
00000000004c2e3c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE18__assign_with_sizeB8ue170006IPS6_SA_EEvT_T0_l
00000000004c2e40	ldr	x23, [x23]
00000000004c2e44	add	x8, sp, #0x18
00000000004c2e48	mov	x0, x22
00000000004c2e4c	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004c2e50	ldr	x8, [x23]
00000000004c2e54	ldr	x9, [x8, #0x88]
00000000004c2e58	mov	x8, sp
00000000004c2e5c	add	x1, sp, #0x18
00000000004c2e60	mov	x0, x23
00000000004c2e64	blr	x9
00000000004c2e68	ldrsb	w8, [sp, #0x2f]
00000000004c2e6c	tbz	w8, #0x1f, 0x4c2e78
00000000004c2e70	ldr	x0, [sp, #0x18]
00000000004c2e74	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c2e78	ldr	x0, [sp]
00000000004c2e7c	cbz	x0, 0x4c2ea4
00000000004c2e80	ldr	x8, [x0]
00000000004c2e84	ldr	x8, [x8, #0x68]
00000000004c2e88	blr	x8
00000000004c2e8c	cbz	w0, 0x4c2ea4
00000000004c2e90	mov	x1, sp
00000000004c2e94	mov	x0, x19
00000000004c2e98	mov	x2, x21
00000000004c2e9c	mov	x3, x20
00000000004c2ea0	bl	__ZN14ToolbarContext7Context13LoadGUIFolderERKN5boost10shared_ptrI16MacFileReferenceEERKNSt3__112basic_stringIDsNS7_11char_traitsIDsEENS7_9allocatorIDsEEEERKNS8_IcNS9_IcEENSB_IcEEEE
00000000004c2ea4	mov	x0, x19
00000000004c2ea8	bl	__ZN14ToolbarContext7Context19CleanUnusedToolbarsEv
00000000004c2eac	bl	__ZN11XMLToolbars12ToolbarModel19SLinkDynamicSourcesEv
00000000004c2eb0	bl	__ZN14ToolbarContext7Context14SCountToolbarsEv
00000000004c2eb4	cbz	w0, 0x4c2ec8
00000000004c2eb8	ldr	x8, [x19, #0xd8]
00000000004c2ebc	cmp	x8, #0x0
00000000004c2ec0	cset	w19, ne
00000000004c2ec4	b	0x4c2ecc
00000000004c2ec8	mov	w19, #0x0
00000000004c2ecc	mov	x8, sp
00000000004c2ed0	add	x0, x8, #0x8
00000000004c2ed4	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c2ed8	add	x8, sp, #0x30
00000000004c2edc	add	x0, x8, #0x8
00000000004c2ee0	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c2ee4	mov	x0, x19
00000000004c2ee8	ldp	x29, x30, [sp, #0x70]
00000000004c2eec	ldp	x20, x19, [sp, #0x60]
00000000004c2ef0	ldp	x22, x21, [sp, #0x50]
00000000004c2ef4	ldp	x24, x23, [sp, #0x40]
00000000004c2ef8	add	sp, sp, #0x80
00000000004c2efc	ret
00000000004c2f00	mov	x19, x0
00000000004c2f04	ldrsb	w8, [sp, #0x2f]
00000000004c2f08	tbz	w8, #0x1f, 0x4c2f64
00000000004c2f0c	ldr	x0, [sp, #0x18]
00000000004c2f10	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c2f14	b	0x4c2f64
00000000004c2f18	b	0x4c2f4c
00000000004c2f1c	mov	x19, x0
00000000004c2f20	ldrsb	w8, [sp, #0x2f]
00000000004c2f24	tbz	w8, #0x1f, 0x4c2f38
00000000004c2f28	ldr	x0, [sp, #0x18]
00000000004c2f2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c2f30	b	0x4c2f38
00000000004c2f34	mov	x19, x0
00000000004c2f38	ldrsb	w8, [sp, #0x17]
00000000004c2f3c	tbz	w8, #0x1f, 0x4c2f70
00000000004c2f40	ldr	x0, [sp]
00000000004c2f44	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c2f48	b	0x4c2f70
00000000004c2f4c	mov	x19, x0
00000000004c2f50	b	0x4c2f64
00000000004c2f54	mov	x19, x0
00000000004c2f58	mov	x8, sp
00000000004c2f5c	add	x0, x8, #0x8
00000000004c2f60	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c2f64	add	x8, sp, #0x30
00000000004c2f68	add	x0, x8, #0x8
00000000004c2f6c	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c2f70	mov	x0, x19
00000000004c2f74	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::GUIConfiguration::SRetrieveThemes(boost::shared_ptr<LiteXMLNode> const&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, boost::shared_ptr<ToolbarContext::Theme>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, boost::shared_ptr<ToolbarContext::Theme>>>>&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&)`

- **符号原名**：`__ZN14ToolbarContext16GUIConfiguration15SRetrieveThemesERKN5boost10shared_ptrI11LiteXMLNodeEERNSt3__13mapINS7_12basic_stringIcNS7_11char_traitsIcEENS7_9allocatorIcEEEENS2_INS_5ThemeEEENS7_4lessISE_EENSC_INS7_4pairIKSE_SG_EEEEEERNS7_6vectorISE_NSC_ISE_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：138 行

```asm
00000000004c6dac	sub	sp, sp, #0xf0
00000000004c6db0	stp	x24, x23, [sp, #0xb0]
00000000004c6db4	stp	x22, x21, [sp, #0xc0]
00000000004c6db8	stp	x20, x19, [sp, #0xd0]
00000000004c6dbc	stp	x29, x30, [sp, #0xe0]
00000000004c6dc0	add	x29, sp, #0xe0
00000000004c6dc4	mov	x21, x2
00000000004c6dc8	mov	x19, x1
00000000004c6dcc	mov	x22, x0
00000000004c6dd0	ldr	x0, [x0]
00000000004c6dd4	ldr	x8, [x0]
00000000004c6dd8	ldr	x9, [x8, #0x28]
00000000004c6ddc	sub	x8, x29, #0x60
00000000004c6de0	blr	x9
00000000004c6de4	ldursb	w8, [x29, #-0x49]
00000000004c6de8	tbnz	w8, #0x1f, 0x4c6dfc
00000000004c6dec	cmp	w8, #0x9
00000000004c6df0	b.ne	0x4c6e48
00000000004c6df4	sub	x9, x29, #0x60
00000000004c6df8	b	0x4c6e0c
00000000004c6dfc	ldur	x9, [x29, #-0x58]
00000000004c6e00	cmp	x9, #0x9
00000000004c6e04	b.ne	0x4c6e50
00000000004c6e08	ldur	x9, [x29, #-0x60]
00000000004c6e0c	ldr	x10, [x9]
00000000004c6e10	mov	x11, #0x5547
00000000004c6e14	movk	x11, #0x4349, lsl #16
00000000004c6e18	movk	x11, #0x6e6f, lsl #32
00000000004c6e1c	movk	x11, #0x6966, lsl #48
00000000004c6e20	eor	x10, x10, x11
00000000004c6e24	ldrb	w9, [x9, #0x8]
00000000004c6e28	mov	w11, #0x67
00000000004c6e2c	eor	x9, x9, x11
00000000004c6e30	orr	x9, x10, x9
00000000004c6e34	cmp	x9, #0x0
00000000004c6e38	cset	w20, eq
00000000004c6e3c	cbz	x9, 0x4c6e58
00000000004c6e40	tbz	w8, #0x7, 0x4c6f6c
00000000004c6e44	b	0x4c6f64
00000000004c6e48	mov	w20, #0x0
00000000004c6e4c	b	0x4c6f6c
00000000004c6e50	mov	w20, #0x0
00000000004c6e54	b	0x4c6f64
00000000004c6e58	add	x23, sp, #0x18
00000000004c6e5c	add	x0, sp, #0x18
00000000004c6e60	bl	__ZN14XMLBasedObjectC2Ev
00000000004c6e64	adrp	x8, 487 ; 0x6ad000
00000000004c6e68	add	x8, x8, #0x6a0
00000000004c6e6c	add	x23, x23, #0x40
00000000004c6e70	stp	xzr, xzr, [sp, #0x58]
00000000004c6e74	str	x8, [sp, #0x18]
00000000004c6e78	str	x23, [sp, #0x50]
00000000004c6e7c	stp	xzr, xzr, [sp, #0x70]
00000000004c6e80	str	xzr, [sp, #0x68]
00000000004c6e84	add	x0, sp, #0x18
00000000004c6e88	mov	x1, x22
00000000004c6e8c	bl	__ZN14XMLBasedObject4LoadERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000004c6e90	mov	x22, sp
00000000004c6e94	mov	x8, sp
00000000004c6e98	add	x0, sp, #0x18
00000000004c6e9c	bl	__ZNK14ToolbarContext16GUIConfiguration20GetAvailableThemeIDsEv
00000000004c6ea0	cmp	x22, x21
00000000004c6ea4	b.eq	0x4c6ed0
00000000004c6ea8	ldp	x1, x2, [sp]
00000000004c6eac	cmp	x1, x2
00000000004c6eb0	b.eq	0x4c6ed0
00000000004c6eb4	sub	x8, x2, x1
00000000004c6eb8	asr	x8, x8, #3
00000000004c6ebc	mov	x9, #-0x5555555555555556
00000000004c6ec0	movk	x9, #0xaaab
00000000004c6ec4	mul	x3, x8, x9
00000000004c6ec8	mov	x0, x21
00000000004c6ecc	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE18__assign_with_sizeB8ue170006IPS6_SA_EEvT_T0_l
00000000004c6ed0	ldr	x22, [sp, #0x50]
00000000004c6ed4	cmp	x22, x23
00000000004c6ed8	b.eq	0x4c6f44
00000000004c6edc	adrp	x21, 436 ; 0x67a000
00000000004c6ee0	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004c6ee4	add	x1, x22, #0x20
00000000004c6ee8	stur	x1, [x29, #-0x40]
00000000004c6eec	sub	x3, x29, #0x40
00000000004c6ef0	sub	x4, x29, #0x48
00000000004c6ef4	mov	x0, x19
00000000004c6ef8	mov	x2, x21
00000000004c6efc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrIN14ToolbarContext5ThemeEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSO_IJEEEEEENS_4pairINS_15__tree_iteratorISD_PNS_11__tree_nodeISD_PvEElEEbEERKT_DpOT0_
00000000004c6f00	add	x1, x22, #0x38
00000000004c6f04	add	x0, x0, #0x38
00000000004c6f08	bl	__ZN5boost10shared_ptrIN14ToolbarContext5ThemeEEaSERKS3_
00000000004c6f0c	ldr	x9, [x22, #0x8]
00000000004c6f10	cbz	x9, 0x4c6f24
00000000004c6f14	mov	x8, x9
00000000004c6f18	ldr	x9, [x9]
00000000004c6f1c	cbnz	x9, 0x4c6f14
00000000004c6f20	b	0x4c6f38
00000000004c6f24	ldr	x8, [x22, #0x10]
00000000004c6f28	ldr	x9, [x8]
00000000004c6f2c	cmp	x9, x22
00000000004c6f30	mov	x22, x8
00000000004c6f34	b.ne	0x4c6f24
00000000004c6f38	mov	x22, x8
00000000004c6f3c	cmp	x8, x23
00000000004c6f40	b.ne	0x4c6ee4
00000000004c6f44	mov	x8, sp
00000000004c6f48	stur	x8, [x29, #-0x38]
00000000004c6f4c	sub	x0, x29, #0x38
00000000004c6f50	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004c6f54	add	x0, sp, #0x18
00000000004c6f58	bl	__ZN14ToolbarContext16GUIConfigurationD2Ev
00000000004c6f5c	ldurb	w8, [x29, #-0x49]
00000000004c6f60	tbz	w8, #0x7, 0x4c6f6c
00000000004c6f64	ldur	x0, [x29, #-0x60]
00000000004c6f68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c6f6c	mov	x0, x20
00000000004c6f70	ldp	x29, x30, [sp, #0xe0]
00000000004c6f74	ldp	x20, x19, [sp, #0xd0]
00000000004c6f78	ldp	x22, x21, [sp, #0xc0]
00000000004c6f7c	ldp	x24, x23, [sp, #0xb0]
00000000004c6f80	add	sp, sp, #0xf0
00000000004c6f84	ret
00000000004c6f88	b	0x4c6fa0
00000000004c6f8c	b	0x4c6f90
00000000004c6f90	mov	x19, x0
00000000004c6f94	b	0x4c6fb4
00000000004c6f98	mov	x19, x0
00000000004c6f9c	b	0x4c6fbc
00000000004c6fa0	mov	x19, x0
00000000004c6fa4	mov	x8, sp
00000000004c6fa8	stur	x8, [x29, #-0x38]
00000000004c6fac	sub	x0, x29, #0x38
00000000004c6fb0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004c6fb4	add	x0, sp, #0x18
00000000004c6fb8	bl	__ZN14ToolbarContext16GUIConfigurationD2Ev
00000000004c6fbc	ldursb	w8, [x29, #-0x49]
00000000004c6fc0	tbz	w8, #0x1f, 0x4c6fcc
00000000004c6fc4	ldur	x0, [x29, #-0x60]
00000000004c6fc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c6fcc	mov	x0, x19
00000000004c6fd0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::Context::SAllocateDynamicCommandNumber(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int, unsigned int)`

- **符号原名**：`__ZN14ToolbarContext7Context29SAllocateDynamicCommandNumberERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEjj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：137 行

```asm
00000000004bf748	sub	sp, sp, #0x70
00000000004bf74c	stp	x28, x27, [sp, #0x10]
00000000004bf750	stp	x26, x25, [sp, #0x20]
00000000004bf754	stp	x24, x23, [sp, #0x30]
00000000004bf758	stp	x22, x21, [sp, #0x40]
00000000004bf75c	stp	x20, x19, [sp, #0x50]
00000000004bf760	stp	x29, x30, [sp, #0x60]
00000000004bf764	add	x29, sp, #0x60
00000000004bf768	mov	x21, x2
00000000004bf76c	mov	x19, x1
00000000004bf770	mov	x20, x0
00000000004bf774	bl	__ZN14ToolbarContext7Context29SGetCommandFromXMLEnumerationERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000004bf778	cbz	w0, 0x4bf79c
00000000004bf77c	ldp	x29, x30, [sp, #0x60]
00000000004bf780	ldp	x20, x19, [sp, #0x50]
00000000004bf784	ldp	x22, x21, [sp, #0x40]
00000000004bf788	ldp	x24, x23, [sp, #0x30]
00000000004bf78c	ldp	x26, x25, [sp, #0x20]
00000000004bf790	ldp	x28, x27, [sp, #0x10]
00000000004bf794	add	sp, sp, #0x70
00000000004bf798	ret
00000000004bf79c	adrp	x0, 531 ; 0x6d2000
00000000004bf7a0	add	x0, x0, #0xae8
00000000004bf7a4	mov	x1, x20
00000000004bf7a8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEjEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000004bf7ac	mov	x22, x0
00000000004bf7b0	adrp	x9, 531 ; 0x6d2000
00000000004bf7b4	add	x9, x9, #0xb00
00000000004bf7b8	ldp	x8, x9, [x9]
00000000004bf7bc	cmp	x8, x9
00000000004bf7c0	b.ne	0x4bf8ac
00000000004bf7c4	sub	w24, w21, w19
00000000004bf7c8	add	x1, x24, #0x1
00000000004bf7cc	adrp	x23, 531 ; 0x6d2000
00000000004bf7d0	add	x23, x23, #0xb00
00000000004bf7d4	mov	x0, x23
00000000004bf7d8	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
00000000004bf7dc	cmp	w21, w19
00000000004bf7e0	b.eq	0x4bf8ac
00000000004bf7e4	mov	x25, #0x0
00000000004bf7e8	cmp	x24, #0x1
00000000004bf7ec	csinc	x26, x24, xzr, hi
00000000004bf7f0	mov	x27, #0x3fffffffffffffff
00000000004bf7f4	adrp	x28, 531 ; 0x6d2000
00000000004bf7f8	add	x28, x28, #0xb08
00000000004bf7fc	ldp	x9, x8, [x28]
00000000004bf800	cmp	x9, x8
00000000004bf804	b.hs	0x4bf818
00000000004bf808	str	wzr, [x9], #0x4
00000000004bf80c	adrp	x8, 531 ; 0x6d2000
00000000004bf810	str	x9, [x8, #0xb08]
00000000004bf814	b	0x4bf8a0
00000000004bf818	adrp	x10, 531 ; 0x6d2000
00000000004bf81c	ldr	x0, [x10, #0xb00]
00000000004bf820	sub	x10, x9, x0
00000000004bf824	asr	x24, x10, #2
00000000004bf828	add	x10, x24, #0x1
00000000004bf82c	lsr	x11, x10, #62
00000000004bf830	cbnz	x11, 0x4bf960
00000000004bf834	sub	x8, x8, x0
00000000004bf838	asr	x11, x8, #1
00000000004bf83c	cmp	x11, x10
00000000004bf840	csel	x10, x11, x10, hi
00000000004bf844	mov	x11, #0x7ffffffffffffffc
00000000004bf848	cmp	x8, x11
00000000004bf84c	csel	x1, x10, x27, lo
00000000004bf850	cbz	x1, 0x4bf868
00000000004bf854	add	x0, x23, #0x10
00000000004bf858	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000004bf85c	mov	x8, x0
00000000004bf860	ldp	x0, x9, [x23]
00000000004bf864	b	0x4bf86c
00000000004bf868	mov	x8, #0x0
00000000004bf86c	add	x10, x8, x24, lsl #2
00000000004bf870	mov	x11, x10
00000000004bf874	str	wzr, [x11], #0x4
00000000004bf878	cmp	x9, x0
00000000004bf87c	b.eq	0x4bf88c
00000000004bf880	ldr	w12, [x9, #-0x4]!
00000000004bf884	str	w12, [x10, #-0x4]!
00000000004bf888	b	0x4bf878
00000000004bf88c	add	x8, x8, x1, lsl #2
00000000004bf890	stp	x10, x11, [x23]
00000000004bf894	str	x8, [x23, #0x10]
00000000004bf898	cbz	x0, 0x4bf8a0
00000000004bf89c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bf8a0	add	x25, x25, #0x1
00000000004bf8a4	cmp	x25, x26
00000000004bf8a8	b.ne	0x4bf7fc
00000000004bf8ac	adrp	x8, 531 ; 0x6d2000
00000000004bf8b0	add	x8, x8, #0xaf0
00000000004bf8b4	cmp	x22, x8
00000000004bf8b8	b.eq	0x4bf8e4
00000000004bf8bc	ldr	w0, [x22, #0x38]
00000000004bf8c0	subs	w8, w0, w19
00000000004bf8c4	ccmp	w0, w21, #0x2, hs
00000000004bf8c8	b.hi	0x4bf77c
00000000004bf8cc	adrp	x9, 531 ; 0x6d2000
00000000004bf8d0	ldr	x9, [x9, #0xb00]
00000000004bf8d4	ldr	w10, [x9, w8, sxtw #2]
00000000004bf8d8	add	w10, w10, #0x1
00000000004bf8dc	str	w10, [x9, w8, sxtw #2]
00000000004bf8e0	b	0x4bf77c
00000000004bf8e4	adrp	x9, 531 ; 0x6d2000
00000000004bf8e8	add	x9, x9, #0xb00
00000000004bf8ec	ldp	x8, x9, [x9]
00000000004bf8f0	cmp	x8, x9
00000000004bf8f4	b.eq	0x4bf918
00000000004bf8f8	mov	x21, #0x0
00000000004bf8fc	ldr	w10, [x8, x21]
00000000004bf900	cbz	w10, 0x4bf920
00000000004bf904	add	x21, x21, #0x4
00000000004bf908	add	w19, w19, #0x1
00000000004bf90c	add	x10, x8, x21
00000000004bf910	cmp	x10, x9
00000000004bf914	b.ne	0x4bf8fc
00000000004bf918	mov	w0, #0x0
00000000004bf91c	b	0x4bf77c
00000000004bf920	str	x20, [sp, #0x8]
00000000004bf924	adrp	x0, 531 ; 0x6d2000
00000000004bf928	add	x0, x0, #0xae8
00000000004bf92c	adrp	x2, 443 ; 0x67a000
00000000004bf930	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004bf934	add	x3, sp, #0x8
00000000004bf938	mov	x4, sp
00000000004bf93c	mov	x1, x20
00000000004bf940	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEjEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000004bf944	str	w19, [x0, #0x38]
00000000004bf948	adrp	x8, 531 ; 0x6d2000
00000000004bf94c	ldr	x8, [x8, #0xb00]
00000000004bf950	mov	w9, #0x1
00000000004bf954	str	w9, [x8, x21]
00000000004bf958	mov	x0, x19
00000000004bf95c	b	0x4bf77c
00000000004bf960	adrp	x0, 531 ; 0x6d2000
00000000004bf964	add	x0, x0, #0xb00
00000000004bf968	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
```

### `ToolbarContext::GlobalSource::SetStringArray(std::__1::vector<ToolbarContext::DynamicCommandDefinition, std::__1::allocator<ToolbarContext::DynamicCommandDefinition>> const&, bool)`

- **符号原名**：`__ZN14ToolbarContext12GlobalSource14SetStringArrayERKNSt3__16vectorINS_24DynamicCommandDefinitionENS1_9allocatorIS3_EEEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：136 行

```asm
00000000001182a0	sub	sp, sp, #0xf0
00000000001182a4	stp	x24, x23, [sp, #0xb0]
00000000001182a8	stp	x22, x21, [sp, #0xc0]
00000000001182ac	stp	x20, x19, [sp, #0xd0]
00000000001182b0	stp	x29, x30, [sp, #0xe0]
00000000001182b4	add	x29, sp, #0xe0
00000000001182b8	mov	x21, x2
00000000001182bc	mov	x22, x1
00000000001182c0	mov	x19, x0
00000000001182c4	ldr	x23, [x1]
00000000001182c8	mov	x20, x0
00000000001182cc	ldr	x1, [x20, #0x38]!
00000000001182d0	mov	x0, x20
00000000001182d4	bl	__ZNSt3__16vectorIN14ToolbarContext24DynamicCommandDefinitionENS_9allocatorIS2_EEE22__base_destruct_at_endB8ue170006EPS2_
00000000001182d8	ldr	x8, [x22, #0x8]
00000000001182dc	cmp	x23, x8
00000000001182e0	b.eq	0x1182f8
00000000001182e4	mov	x0, x20
00000000001182e8	mov	x1, x23
00000000001182ec	bl	__ZNSt3__16vectorIN14ToolbarContext24DynamicCommandDefinitionENS_9allocatorIS2_EEE9push_backB8ue170006ERKS2_
00000000001182f0	add	x23, x23, #0x30
00000000001182f4	b	0x1182d8
00000000001182f8	ldp	x0, x1, [x19, #0x38]
00000000001182fc	cmp	x0, x1
0000000000118300	b.eq	0x118338
0000000000118304	cbz	w21, 0x118428
0000000000118308	sub	x8, x1, x0
000000000011830c	asr	x8, x8, #4
0000000000118310	mov	x9, #-0x5555555555555556
0000000000118314	movk	x9, #0xaaab
0000000000118318	mul	x8, x8, x9
000000000011831c	clz	x8, x8
0000000000118320	mov	w9, #0x7e
0000000000118324	sub	x3, x9, x8, lsl #1
0000000000118328	add	x2, sp, #0x70
000000000011832c	mov	w4, #0x1
0000000000118330	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN14ToolbarContext24DynamicCommandDefinitionELb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb
0000000000118334	b	0x118428
0000000000118338	ldr	w0, [x19, #0x10]
000000000011833c	cbz	w0, 0x118428
0000000000118340	add	x8, sp, #0x70
0000000000118344	bl	__ZN14ToolbarContext17StatusBroadcaster20SGetSourceDefinitionEj
0000000000118348	ldr	w8, [sp, #0x70]
000000000011834c	cbz	w8, 0x118408
0000000000118350	ldrb	w8, [sp, #0xa7]
0000000000118354	sxtb	w9, w8
0000000000118358	ldr	x10, [sp, #0x98]
000000000011835c	cmp	w9, #0x0
0000000000118360	csel	x8, x10, x8, lt
0000000000118364	cbz	x8, 0x118408
0000000000118368	add	x8, sp, #0x70
000000000011836c	add	x0, x8, #0x20
0000000000118370	bl	__ZN14ToolbarContext7Context17SGetLocalizedTextERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000118374	str	x0, [sp, #0x68]
0000000000118378	cbz	x0, 0x118408
000000000011837c	bl	0x572950 ; symbol stub for: _CFStringGetLength
0000000000118380	cbz	x0, 0x118408
0000000000118384	add	x8, sp, #0x50
0000000000118388	stp	xzr, xzr, [sp, #0x58]
000000000011838c	add	x8, x8, #0x8
0000000000118390	str	x8, [sp, #0x50]
0000000000118394	stp	xzr, xzr, [sp]
0000000000118398	add	x8, sp, #0x10
000000000011839c	add	x0, sp, #0x68
00000000001183a0	add	x1, sp, #0x50
00000000001183a4	mov	x2, sp
00000000001183a8	bl	__ZN7AuxData7SCreateERKPK10__CFStringRKNSt3__13mapINS5_12basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEESC_NS5_4lessISC_EENSA_INS5_4pairIKSC_SC_EEEEEEN5boost10shared_ptrI16MacFileReferenceEE
00000000001183ac	add	x21, sp, #0x10
00000000001183b0	add	x0, sp, #0x20
00000000001183b4	add	x2, sp, #0x10
00000000001183b8	mov	w1, #0xc
00000000001183bc	bl	__ZN14ToolbarContext24DynamicCommandDefinitionC1EjN5boost10shared_ptrI7AuxDataEE
00000000001183c0	add	x0, x21, #0x8
00000000001183c4	bl	__ZN5boost6detail12shared_countD2Ev
00000000001183c8	mov	x8, sp
00000000001183cc	add	x0, x8, #0x8
00000000001183d0	bl	__ZN5boost6detail12shared_countD2Ev
00000000001183d4	add	x21, sp, #0x20
00000000001183d8	add	x1, sp, #0x20
00000000001183dc	mov	x0, x20
00000000001183e0	bl	__ZNSt3__16vectorIN14ToolbarContext24DynamicCommandDefinitionENS_9allocatorIS2_EEE9push_backB8ue170006ERKS2_
00000000001183e4	add	x8, x21, #0x18
00000000001183e8	stur	x8, [x29, #-0x38]
00000000001183ec	sub	x0, x29, #0x38
00000000001183f0	bl	__ZNSt3__16vectorIN14ToolbarContext24DynamicCommandDefinitionENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000001183f4	add	x0, x21, #0x10
00000000001183f8	bl	__ZN5boost6detail12shared_countD2Ev
00000000001183fc	ldr	x1, [sp, #0x58]
0000000000118400	add	x0, sp, #0x50
0000000000118404	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000118408	ldrsb	w8, [sp, #0xa7]
000000000011840c	tbz	w8, #0x1f, 0x118418
0000000000118410	ldr	x0, [sp, #0x90]
0000000000118414	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000118418	ldrsb	w8, [sp, #0x8f]
000000000011841c	tbz	w8, #0x1f, 0x118428
0000000000118420	ldr	x0, [sp, #0x78]
0000000000118424	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000118428	add	x20, x19, #0x18
000000000011842c	ldr	x21, [x19, #0x20]
0000000000118430	cmp	x21, x20
0000000000118434	b.eq	0x118454
0000000000118438	ldr	x0, [x21, #0x10]
000000000011843c	ldp	w2, w1, [x19, #0xc]
0000000000118440	ldr	x8, [x0]
0000000000118444	ldr	x8, [x8, #0x60]
0000000000118448	blr	x8
000000000011844c	ldr	x21, [x21, #0x8]
0000000000118450	b	0x118430
0000000000118454	ldp	x29, x30, [sp, #0xe0]
0000000000118458	ldp	x20, x19, [sp, #0xd0]
000000000011845c	ldp	x22, x21, [sp, #0xc0]
0000000000118460	ldp	x24, x23, [sp, #0xb0]
0000000000118464	add	sp, sp, #0xf0
0000000000118468	ret
000000000011846c	mov	x19, x0
0000000000118470	add	x0, sp, #0x20
0000000000118474	bl	__ZN14ToolbarContext24DynamicCommandDefinitionD1Ev
0000000000118478	b	0x11849c
000000000011847c	mov	x19, x0
0000000000118480	add	x0, x21, #0x8
0000000000118484	bl	__ZN5boost6detail12shared_countD2Ev
0000000000118488	b	0x118490
000000000011848c	mov	x19, x0
0000000000118490	mov	x8, sp
0000000000118494	add	x0, x8, #0x8
0000000000118498	bl	__ZN5boost6detail12shared_countD2Ev
000000000011849c	ldr	x1, [sp, #0x58]
00000000001184a0	add	x0, sp, #0x50
00000000001184a4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000001184a8	b	0x1184b0
00000000001184ac	mov	x19, x0
00000000001184b0	add	x0, sp, #0x70
00000000001184b4	bl	__ZN14ToolbarContext20DataSourceDefinitionD1Ev
00000000001184b8	mov	x0, x19
00000000001184bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::CommandSet::Merge(boost::shared_ptr<ToolbarContext::CommandSet> const&) const`

- **符号原名**：`__ZNK14ToolbarContext10CommandSet5MergeERKN5boost10shared_ptrIS0_EE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：134 行

```asm
00000000001c77b8	sub	sp, sp, #0x50
00000000001c77bc	stp	x24, x23, [sp, #0x10]
00000000001c77c0	stp	x22, x21, [sp, #0x20]
00000000001c77c4	stp	x20, x19, [sp, #0x30]
00000000001c77c8	stp	x29, x30, [sp, #0x40]
00000000001c77cc	add	x29, sp, #0x40
00000000001c77d0	mov	x20, x1
00000000001c77d4	mov	x21, x0
00000000001c77d8	mov	x19, x8
00000000001c77dc	bl	__ZN14ToolbarContext10CommandSet7SCreateEv
00000000001c77e0	ldr	x24, [x21, #0x38]
00000000001c77e4	add	x23, x21, #0x40
00000000001c77e8	cmp	x24, x23
00000000001c77ec	b.eq	0x1c785c
00000000001c77f0	adrp	x22, 1203 ; 0x67a000
00000000001c77f4	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001c77f8	ldr	x8, [x19]
00000000001c77fc	add	x1, x24, #0x20
00000000001c7800	add	x0, x8, #0x38
00000000001c7804	str	x1, [sp, #0x8]
00000000001c7808	add	x3, sp, #0x8
00000000001c780c	mov	x4, sp
00000000001c7810	mov	x2, x22
00000000001c7814	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrIN14ToolbarContext10XMLCommandEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSO_IJEEEEEENS_4pairINS_15__tree_iteratorISD_PNS_11__tree_nodeISD_PvEElEEbEERKT_DpOT0_
00000000001c7818	add	x1, x24, #0x38
00000000001c781c	add	x0, x0, #0x38
00000000001c7820	bl	__ZN5boost10shared_ptrIN14ToolbarContext10XMLCommandEEaSERKS3_
00000000001c7824	ldr	x9, [x24, #0x8]
00000000001c7828	cbz	x9, 0x1c783c
00000000001c782c	mov	x8, x9
00000000001c7830	ldr	x9, [x9]
00000000001c7834	cbnz	x9, 0x1c782c
00000000001c7838	b	0x1c7850
00000000001c783c	ldr	x8, [x24, #0x10]
00000000001c7840	ldr	x9, [x8]
00000000001c7844	cmp	x9, x24
00000000001c7848	mov	x24, x8
00000000001c784c	b.ne	0x1c783c
00000000001c7850	mov	x24, x8
00000000001c7854	cmp	x8, x23
00000000001c7858	b.ne	0x1c77f8
00000000001c785c	ldr	x8, [x20]
00000000001c7860	ldr	x23, [x8, #0x38]
00000000001c7864	add	x9, x8, #0x40
00000000001c7868	cmp	x23, x9
00000000001c786c	b.eq	0x1c78e4
00000000001c7870	adrp	x22, 1203 ; 0x67a000
00000000001c7874	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001c7878	ldr	x8, [x19]
00000000001c787c	add	x1, x23, #0x20
00000000001c7880	add	x0, x8, #0x38
00000000001c7884	str	x1, [sp, #0x8]
00000000001c7888	add	x3, sp, #0x8
00000000001c788c	mov	x4, sp
00000000001c7890	mov	x2, x22
00000000001c7894	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrIN14ToolbarContext10XMLCommandEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSO_IJEEEEEENS_4pairINS_15__tree_iteratorISD_PNS_11__tree_nodeISD_PvEElEEbEERKT_DpOT0_
00000000001c7898	add	x1, x23, #0x38
00000000001c789c	add	x0, x0, #0x38
00000000001c78a0	bl	__ZN5boost10shared_ptrIN14ToolbarContext10XMLCommandEEaSERKS3_
00000000001c78a4	ldr	x8, [x23, #0x8]
00000000001c78a8	cbz	x8, 0x1c78bc
00000000001c78ac	mov	x9, x8
00000000001c78b0	ldr	x8, [x8]
00000000001c78b4	cbnz	x8, 0x1c78ac
00000000001c78b8	b	0x1c78d0
00000000001c78bc	ldr	x9, [x23, #0x10]
00000000001c78c0	ldr	x8, [x9]
00000000001c78c4	cmp	x8, x23
00000000001c78c8	mov	x23, x9
00000000001c78cc	b.ne	0x1c78bc
00000000001c78d0	ldr	x8, [x20]
00000000001c78d4	add	x10, x8, #0x40
00000000001c78d8	mov	x23, x9
00000000001c78dc	cmp	x9, x10
00000000001c78e0	b.ne	0x1c7878
00000000001c78e4	ldr	x22, [x21, #0x50]
00000000001c78e8	add	x21, x21, #0x58
00000000001c78ec	cmp	x22, x21
00000000001c78f0	b.eq	0x1c793c
00000000001c78f4	ldr	x0, [x19]
00000000001c78f8	add	x1, x22, #0x28
00000000001c78fc	bl	__ZN14ToolbarContext10CommandSet14AddAcceleratorERKN5boost10shared_ptrINS_18CommandAcceleratorEEE
00000000001c7900	ldr	x9, [x22, #0x8]
00000000001c7904	cbz	x9, 0x1c7918
00000000001c7908	mov	x8, x9
00000000001c790c	ldr	x9, [x9]
00000000001c7910	cbnz	x9, 0x1c7908
00000000001c7914	b	0x1c792c
00000000001c7918	ldr	x8, [x22, #0x10]
00000000001c791c	ldr	x9, [x8]
00000000001c7920	cmp	x9, x22
00000000001c7924	mov	x22, x8
00000000001c7928	b.ne	0x1c7918
00000000001c792c	mov	x22, x8
00000000001c7930	cmp	x8, x21
00000000001c7934	b.ne	0x1c78f4
00000000001c7938	ldr	x8, [x20]
00000000001c793c	ldr	x21, [x8, #0x50]
00000000001c7940	add	x8, x8, #0x58
00000000001c7944	cmp	x21, x8
00000000001c7948	b.eq	0x1c7998
00000000001c794c	ldr	x0, [x19]
00000000001c7950	add	x1, x21, #0x28
00000000001c7954	bl	__ZN14ToolbarContext10CommandSet14AddAcceleratorERKN5boost10shared_ptrINS_18CommandAcceleratorEEE
00000000001c7958	ldr	x9, [x21, #0x8]
00000000001c795c	cbz	x9, 0x1c7970
00000000001c7960	mov	x8, x9
00000000001c7964	ldr	x9, [x9]
00000000001c7968	cbnz	x9, 0x1c7960
00000000001c796c	b	0x1c7984
00000000001c7970	ldr	x8, [x21, #0x10]
00000000001c7974	ldr	x9, [x8]
00000000001c7978	cmp	x9, x21
00000000001c797c	mov	x21, x8
00000000001c7980	b.ne	0x1c7970
00000000001c7984	ldr	x9, [x20]
00000000001c7988	add	x9, x9, #0x58
00000000001c798c	mov	x21, x8
00000000001c7990	cmp	x8, x9
00000000001c7994	b.ne	0x1c794c
00000000001c7998	ldp	x29, x30, [sp, #0x40]
00000000001c799c	ldp	x20, x19, [sp, #0x30]
00000000001c79a0	ldp	x22, x21, [sp, #0x20]
00000000001c79a4	ldp	x24, x23, [sp, #0x10]
00000000001c79a8	add	sp, sp, #0x50
00000000001c79ac	ret
00000000001c79b0	b	0x1c79bc
00000000001c79b4	b	0x1c79bc
00000000001c79b8	b	0x1c79bc
00000000001c79bc	mov	x20, x0
00000000001c79c0	add	x0, x19, #0x8
00000000001c79c4	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c79c8	mov	x0, x20
00000000001c79cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::TranslationSet::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN14ToolbarContext14TranslationSet13AddSubelementERKN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：134 行

```asm
00000000004c6b00	sub	sp, sp, #0x90
00000000004c6b04	stp	x20, x19, [sp, #0x70]
00000000004c6b08	stp	x29, x30, [sp, #0x80]
00000000004c6b0c	add	x29, sp, #0x80
00000000004c6b10	mov	x19, x1
00000000004c6b14	bl	__ZN14XMLBasedObject13AddSubelementERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000004c6b18	tbz	w0, #0x0, 0x4c6b24
00000000004c6b1c	mov	w19, #0x1
00000000004c6b20	b	0x4c6ca8
00000000004c6b24	ldr	x0, [x19]
00000000004c6b28	ldr	x8, [x0]
00000000004c6b2c	ldr	x9, [x8, #0x28]
00000000004c6b30	sub	x8, x29, #0x28
00000000004c6b34	blr	x9
00000000004c6b38	ldursb	w8, [x29, #-0x11]
00000000004c6b3c	tbnz	w8, #0x1f, 0x4c6b5c
00000000004c6b40	and	w8, w8, #0xff
00000000004c6b44	cmp	w8, #0x4
00000000004c6b48	b.eq	0x4c6be8
00000000004c6b4c	cmp	w8, #0x7
00000000004c6b50	b.ne	0x4c6ca4
00000000004c6b54	sub	x8, x29, #0x28
00000000004c6b58	b	0x4c6b8c
00000000004c6b5c	ldur	x8, [x29, #-0x20]
00000000004c6b60	cmp	x8, #0x4
00000000004c6b64	b.ne	0x4c6b80
00000000004c6b68	ldur	x9, [x29, #-0x28]
00000000004c6b6c	ldr	w9, [x9]
00000000004c6b70	mov	w10, #0x6554
00000000004c6b74	movk	w10, #0x7478, lsl #16
00000000004c6b78	cmp	w9, w10
00000000004c6b7c	b.eq	0x4c6bfc
00000000004c6b80	cmp	x8, #0x7
00000000004c6b84	b.ne	0x4c6c8c
00000000004c6b88	ldur	x8, [x29, #-0x28]
00000000004c6b8c	ldr	w9, [x8]
00000000004c6b90	mov	w10, #0x6554
00000000004c6b94	movk	w10, #0x7478, lsl #16
00000000004c6b98	eor	w9, w9, w10
00000000004c6b9c	ldur	w8, [x8, #0x3]
00000000004c6ba0	mov	w10, #0x5374
00000000004c6ba4	movk	w10, #0x7465, lsl #16
00000000004c6ba8	eor	w8, w8, w10
00000000004c6bac	orr	w8, w9, w8
00000000004c6bb0	cbnz	w8, 0x4c6c8c
00000000004c6bb4	mov	x0, sp
00000000004c6bb8	bl	__ZN14XMLBasedObjectC2Ev
00000000004c6bbc	adrp	x8, 487 ; 0x6ad000
00000000004c6bc0	add	x8, x8, #0x8e8
00000000004c6bc4	str	x8, [sp]
00000000004c6bc8	mov	w8, #0x1
00000000004c6bcc	str	w8, [sp, #0x38]
00000000004c6bd0	mov	x0, sp
00000000004c6bd4	mov	x1, x19
00000000004c6bd8	bl	__ZN14XMLBasedObject4LoadERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000004c6bdc	mov	x0, sp
00000000004c6be0	bl	__ZN14XMLBasedObjectD2Ev
00000000004c6be4	b	0x4c6c84
00000000004c6be8	ldur	w8, [x29, #-0x28]
00000000004c6bec	mov	w9, #0x6554
00000000004c6bf0	movk	w9, #0x7478, lsl #16
00000000004c6bf4	cmp	w8, w9
00000000004c6bf8	b.ne	0x4c6c8c
00000000004c6bfc	ldr	x20, [x19]
00000000004c6c00	adrp	x1, 365 ; 0x633000
00000000004c6c04	add	x1, x1, #0xb81 ; literal pool for: "uniqueID"
00000000004c6c08	add	x0, sp, #0x40
00000000004c6c0c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c6c10	ldr	x8, [x20]
00000000004c6c14	ldr	x9, [x8, #0x40]
00000000004c6c18	mov	x8, sp
00000000004c6c1c	add	x1, sp, #0x40
00000000004c6c20	mov	x0, x20
00000000004c6c24	blr	x9
00000000004c6c28	ldrsb	w8, [sp, #0x57]
00000000004c6c2c	tbz	w8, #0x1f, 0x4c6c38
00000000004c6c30	ldr	x0, [sp, #0x40]
00000000004c6c34	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c6c38	ldrb	w9, [sp, #0x17]
00000000004c6c3c	sxtb	w8, w9
00000000004c6c40	ldr	x10, [sp, #0x8]
00000000004c6c44	cmp	w8, #0x0
00000000004c6c48	csel	x9, x10, x9, lt
00000000004c6c4c	cbz	x9, 0x4c6c78
00000000004c6c50	ldr	x0, [x19]
00000000004c6c54	ldr	x8, [x0]
00000000004c6c58	ldr	x8, [x8, #0x30]
00000000004c6c5c	blr	x8
00000000004c6c60	str	x0, [sp, #0x40]
00000000004c6c64	mov	x0, sp
00000000004c6c68	add	x1, sp, #0x40
00000000004c6c6c	mov	w2, #0x1
00000000004c6c70	bl	__ZN14ToolbarContext7Context17SSetLocalizedTextERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKPK10__CFStringb
00000000004c6c74	ldrb	w8, [sp, #0x17]
00000000004c6c78	tbz	w8, #0x7, 0x4c6c84
00000000004c6c7c	ldr	x0, [sp]
00000000004c6c80	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c6c84	mov	w19, #0x1
00000000004c6c88	b	0x4c6c90
00000000004c6c8c	mov	w19, #0x0
00000000004c6c90	ldursb	w8, [x29, #-0x11]
00000000004c6c94	tbz	w8, #0x1f, 0x4c6ca8
00000000004c6c98	ldur	x0, [x29, #-0x28]
00000000004c6c9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c6ca0	b	0x4c6ca8
00000000004c6ca4	mov	w19, #0x0
00000000004c6ca8	mov	x0, x19
00000000004c6cac	ldp	x29, x30, [sp, #0x80]
00000000004c6cb0	ldp	x20, x19, [sp, #0x70]
00000000004c6cb4	add	sp, sp, #0x90
00000000004c6cb8	ret
00000000004c6cbc	mov	x19, x0
00000000004c6cc0	mov	x0, sp
00000000004c6cc4	bl	__ZN14XMLBasedObjectD2Ev
00000000004c6cc8	b	0x4c6d00
00000000004c6ccc	b	0x4c6ce4
00000000004c6cd0	mov	x19, x0
00000000004c6cd4	ldrsb	w8, [sp, #0x57]
00000000004c6cd8	tbz	w8, #0x1f, 0x4c6d00
00000000004c6cdc	ldr	x0, [sp, #0x40]
00000000004c6ce0	b	0x4c6cfc
00000000004c6ce4	mov	x19, x0
00000000004c6ce8	b	0x4c6d00
00000000004c6cec	mov	x19, x0
00000000004c6cf0	ldrsb	w8, [sp, #0x17]
00000000004c6cf4	tbz	w8, #0x1f, 0x4c6d00
00000000004c6cf8	ldr	x0, [sp]
00000000004c6cfc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c6d00	ldursb	w8, [x29, #-0x11]
00000000004c6d04	tbz	w8, #0x1f, 0x4c6d10
00000000004c6d08	ldur	x0, [x29, #-0x28]
00000000004c6d0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c6d10	mov	x0, x19
00000000004c6d14	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::MenuSet::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN14ToolbarContext7MenuSet13AddSubelementERKN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：130 行

```asm
00000000001f6a5c	sub	sp, sp, #0x70
00000000001f6a60	stp	x20, x19, [sp, #0x50]
00000000001f6a64	stp	x29, x30, [sp, #0x60]
00000000001f6a68	add	x29, sp, #0x60
00000000001f6a6c	mov	x19, x1
00000000001f6a70	mov	x20, x0
00000000001f6a74	bl	__ZN14XMLBasedObject13AddSubelementERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000001f6a78	tbz	w0, #0x0, 0x1f6a84
00000000001f6a7c	mov	w19, #0x1
00000000001f6a80	b	0x1f6c1c
00000000001f6a84	ldr	x0, [x19]
00000000001f6a88	ldr	x8, [x0]
00000000001f6a8c	ldr	x9, [x8, #0x28]
00000000001f6a90	sub	x8, x29, #0x28
00000000001f6a94	blr	x9
00000000001f6a98	ldursb	w8, [x29, #-0x11]
00000000001f6a9c	tbnz	w8, #0x1f, 0x1f6ac4
00000000001f6aa0	and	w8, w8, #0xff
00000000001f6aa4	cmp	w8, #0x4
00000000001f6aa8	b.eq	0x1f6b78
00000000001f6aac	cmp	w8, #0x7
00000000001f6ab0	b.eq	0x1f6ba4
00000000001f6ab4	cmp	w8, #0xc
00000000001f6ab8	b.ne	0x1f6bd4
00000000001f6abc	sub	x8, x29, #0x28
00000000001f6ac0	b	0x1f6b34
00000000001f6ac4	ldur	x8, [x29, #-0x20]
00000000001f6ac8	cmp	x8, #0x4
00000000001f6acc	b.eq	0x1f6b0c
00000000001f6ad0	cmp	x8, #0x7
00000000001f6ad4	b.ne	0x1f6b28
00000000001f6ad8	ldur	x9, [x29, #-0x28]
00000000001f6adc	ldr	w10, [x9]
00000000001f6ae0	mov	w11, #0x654d
00000000001f6ae4	movk	w11, #0x756e, lsl #16
00000000001f6ae8	eor	w10, w10, w11
00000000001f6aec	ldur	w9, [x9, #0x3]
00000000001f6af0	mov	w11, #0x4275
00000000001f6af4	movk	w11, #0x7261, lsl #16
00000000001f6af8	eor	w9, w9, w11
00000000001f6afc	orr	w9, w10, w9
00000000001f6b00	cbz	w9, 0x1f6bdc
00000000001f6b04	cmp	x8, #0x4
00000000001f6b08	b.ne	0x1f6b28
00000000001f6b0c	ldur	x8, [x29, #-0x28]
00000000001f6b10	ldr	w8, [x8]
00000000001f6b14	mov	w9, #0x654d
00000000001f6b18	movk	w9, #0x756e, lsl #16
00000000001f6b1c	cmp	w8, w9
00000000001f6b20	b.eq	0x1f6b8c
00000000001f6b24	ldur	x8, [x29, #-0x20]
00000000001f6b28	cmp	x8, #0xc
00000000001f6b2c	b.ne	0x1f6bcc
00000000001f6b30	ldur	x8, [x29, #-0x28]
00000000001f6b34	ldr	x9, [x8]
00000000001f6b38	mov	x10, #0x6554
00000000001f6b3c	movk	x10, #0x7478, lsl #16
00000000001f6b40	movk	x10, #0x654d, lsl #32
00000000001f6b44	movk	x10, #0x756e, lsl #48
00000000001f6b48	eor	x9, x9, x10
00000000001f6b4c	ldr	w8, [x8, #0x8]
00000000001f6b50	mov	w10, #0x7449
00000000001f6b54	movk	w10, #0x6d65, lsl #16
00000000001f6b58	eor	x8, x8, x10
00000000001f6b5c	orr	x8, x9, x8
00000000001f6b60	cbnz	x8, 0x1f6bcc
00000000001f6b64	add	x20, sp, #0x8
00000000001f6b68	add	x8, sp, #0x8
00000000001f6b6c	mov	x0, x19
00000000001f6b70	bl	__ZN14ToolbarContext12TextMenuItem20SCreateAndInitializeERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000001f6b74	b	0x1f6b9c
00000000001f6b78	ldur	w8, [x29, #-0x28]
00000000001f6b7c	mov	w9, #0x654d
00000000001f6b80	movk	w9, #0x756e, lsl #16
00000000001f6b84	cmp	w8, w9
00000000001f6b88	b.ne	0x1f6bcc
00000000001f6b8c	add	x20, sp, #0x18
00000000001f6b90	add	x8, sp, #0x18
00000000001f6b94	mov	x0, x19
00000000001f6b98	bl	__ZN14ToolbarContext7XMLMenu20SCreateAndInitializeERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000001f6b9c	add	x0, x20, #0x8
00000000001f6ba0	b	0x1f6c04
00000000001f6ba4	ldur	w8, [x29, #-0x28]
00000000001f6ba8	mov	w9, #0x654d
00000000001f6bac	movk	w9, #0x756e, lsl #16
00000000001f6bb0	eor	w8, w8, w9
00000000001f6bb4	ldur	w9, [x29, #-0x25]
00000000001f6bb8	mov	w10, #0x4275
00000000001f6bbc	movk	w10, #0x7261, lsl #16
00000000001f6bc0	eor	w9, w9, w10
00000000001f6bc4	orr	w8, w8, w9
00000000001f6bc8	cbz	w8, 0x1f6bdc
00000000001f6bcc	mov	w19, #0x0
00000000001f6bd0	b	0x1f6c0c
00000000001f6bd4	mov	w19, #0x0
00000000001f6bd8	b	0x1f6c1c
00000000001f6bdc	add	x8, sp, #0x28
00000000001f6be0	mov	x0, x19
00000000001f6be4	bl	__ZN14ToolbarContext7MenuBar7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000001f6be8	ldr	x8, [x20]
00000000001f6bec	ldr	x8, [x8, #0x70]
00000000001f6bf0	add	x19, sp, #0x28
00000000001f6bf4	add	x1, sp, #0x28
00000000001f6bf8	mov	x0, x20
00000000001f6bfc	blr	x8
00000000001f6c00	add	x0, x19, #0x8
00000000001f6c04	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f6c08	mov	w19, #0x1
00000000001f6c0c	ldursb	w8, [x29, #-0x11]
00000000001f6c10	tbz	w8, #0x1f, 0x1f6c1c
00000000001f6c14	ldur	x0, [x29, #-0x28]
00000000001f6c18	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f6c1c	mov	x0, x19
00000000001f6c20	ldp	x29, x30, [sp, #0x60]
00000000001f6c24	ldp	x20, x19, [sp, #0x50]
00000000001f6c28	add	sp, sp, #0x70
00000000001f6c2c	ret
00000000001f6c30	add	x8, sp, #0x28
00000000001f6c34	mov	x19, x0
00000000001f6c38	add	x0, x8, #0x8
00000000001f6c3c	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f6c40	b	0x1f6c4c
00000000001f6c44	b	0x1f6c48
00000000001f6c48	mov	x19, x0
00000000001f6c4c	ldursb	w8, [x29, #-0x11]
00000000001f6c50	tbz	w8, #0x1f, 0x1f6c5c
00000000001f6c54	ldur	x0, [x29, #-0x28]
00000000001f6c58	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f6c5c	mov	x0, x19
00000000001f6c60	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::CommandSet::SLoadCommandDefinitions(boost::shared_ptr<MacFileReference>&)`

- **符号原名**：`__ZN14ToolbarContext10CommandSet23SLoadCommandDefinitionsERN5boost10shared_ptrI16MacFileReferenceEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：123 行

```asm
00000000001c7280	sub	sp, sp, #0xb0
00000000001c7284	stp	x28, x27, [sp, #0x50]
00000000001c7288	stp	x26, x25, [sp, #0x60]
00000000001c728c	stp	x24, x23, [sp, #0x70]
00000000001c7290	stp	x22, x21, [sp, #0x80]
00000000001c7294	stp	x20, x19, [sp, #0x90]
00000000001c7298	stp	x29, x30, [sp, #0xa0]
00000000001c729c	add	x29, sp, #0xa0
00000000001c72a0	mov	x20, x0
00000000001c72a4	stp	xzr, xzr, [x8]
00000000001c72a8	ldr	x0, [x0]
00000000001c72ac	cbz	x0, 0x1c7408
00000000001c72b0	mov	x19, x8
00000000001c72b4	ldr	x8, [x0]
00000000001c72b8	ldr	x8, [x8, #0x70]
00000000001c72bc	blr	x8
00000000001c72c0	cbz	w0, 0x1c7408
00000000001c72c4	add	x8, sp, #0x40
00000000001c72c8	mov	x0, x20
00000000001c72cc	bl	__ZN13LiteXMLParser7SCreateERN5boost10shared_ptrI16MacFileReferenceEE
00000000001c72d0	ldr	x0, [sp, #0x40]
00000000001c72d4	cbz	x0, 0x1c73fc
00000000001c72d8	ldr	x8, [x0]
00000000001c72dc	ldr	x8, [x8, #0x18]
00000000001c72e0	blr	x8
00000000001c72e4	mov	x20, x0
00000000001c72e8	cmp	w0, #0x1
00000000001c72ec	b.lt	0x1c73fc
00000000001c72f0	mov	x22, #0x0
00000000001c72f4	mov	x24, #0x6f43
00000000001c72f8	movk	x24, #0x6d6d, lsl #16
00000000001c72fc	movk	x24, #0x6e61, lsl #32
00000000001c7300	movk	x24, #0x5364, lsl #48
00000000001c7304	add	x8, sp, #0x18
00000000001c7308	add	x8, x8, #0x8
00000000001c730c	str	x8, [sp]
00000000001c7310	add	x8, sp, #0x8
00000000001c7314	add	x23, x8, #0x8
00000000001c7318	add	x8, sp, #0x30
00000000001c731c	add	x21, x8, #0x8
00000000001c7320	mov	w26, #0x1
00000000001c7324	mov	w27, #0x7465
00000000001c7328	sub	w1, w26, #0x1
00000000001c732c	ldr	x0, [sp, #0x40]
00000000001c7330	ldr	x8, [x0]
00000000001c7334	ldr	x9, [x8, #0x20]
00000000001c7338	add	x8, sp, #0x30
00000000001c733c	blr	x9
00000000001c7340	ldr	x0, [sp, #0x30]
00000000001c7344	ldr	x8, [x0]
00000000001c7348	ldr	x9, [x8, #0x28]
00000000001c734c	add	x8, sp, #0x18
00000000001c7350	blr	x9
00000000001c7354	ldrsb	w8, [sp, #0x2f]
00000000001c7358	tbnz	w8, #0x1f, 0x1c7380
00000000001c735c	cmp	w8, #0xa
00000000001c7360	b.ne	0x1c73e0
00000000001c7364	ldr	x8, [sp, #0x18]
00000000001c7368	eor	x8, x8, x24
00000000001c736c	ldrh	w9, [sp, #0x20]
00000000001c7370	eor	x9, x9, x27
00000000001c7374	orr	x8, x8, x9
00000000001c7378	cbnz	x8, 0x1c73e0
00000000001c737c	b	0x1c73a8
00000000001c7380	ldp	x0, x8, [sp, #0x18]
00000000001c7384	cmp	x8, #0xa
00000000001c7388	b.ne	0x1c73dc
00000000001c738c	ldr	x8, [x0]
00000000001c7390	eor	x8, x8, x24
00000000001c7394	ldrh	w9, [x0, #0x8]
00000000001c7398	eor	x9, x9, x27
00000000001c739c	orr	x28, x8, x9
00000000001c73a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c73a4	cbnz	x28, 0x1c73e0
00000000001c73a8	add	x8, sp, #0x8
00000000001c73ac	add	x0, sp, #0x30
00000000001c73b0	bl	__ZN14ToolbarContext10CommandSet7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000001c73b4	ldp	x28, x25, [sp, #0x8]
00000000001c73b8	stp	xzr, xzr, [sp, #0x8]
00000000001c73bc	stp	x28, x25, [x19]
00000000001c73c0	stp	xzr, x22, [sp, #0x18]
00000000001c73c4	ldr	x0, [sp]
00000000001c73c8	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c73cc	mov	x0, x23
00000000001c73d0	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c73d4	mov	x22, x25
00000000001c73d8	b	0x1c73e4
00000000001c73dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c73e0	mov	x28, #0x0
00000000001c73e4	mov	x0, x21
00000000001c73e8	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c73ec	cmp	w26, w20
00000000001c73f0	b.ge	0x1c73fc
00000000001c73f4	add	w26, w26, #0x1
00000000001c73f8	cbz	x28, 0x1c7328
00000000001c73fc	add	x8, sp, #0x40
00000000001c7400	add	x0, x8, #0x8
00000000001c7404	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c7408	ldp	x29, x30, [sp, #0xa0]
00000000001c740c	ldp	x20, x19, [sp, #0x90]
00000000001c7410	ldp	x22, x21, [sp, #0x80]
00000000001c7414	ldp	x24, x23, [sp, #0x70]
00000000001c7418	ldp	x26, x25, [sp, #0x60]
00000000001c741c	ldp	x28, x27, [sp, #0x50]
00000000001c7420	add	sp, sp, #0xb0
00000000001c7424	ret
00000000001c7428	b	0x1c744c
00000000001c742c	b	0x1c7430
00000000001c7430	mov	x20, x0
00000000001c7434	b	0x1c745c
00000000001c7438	b	0x1c743c
00000000001c743c	mov	x20, x0
00000000001c7440	mov	x0, x21
00000000001c7444	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c7448	b	0x1c7450
00000000001c744c	mov	x20, x0
00000000001c7450	add	x8, sp, #0x40
00000000001c7454	add	x0, x8, #0x8
00000000001c7458	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c745c	add	x0, x19, #0x8
00000000001c7460	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c7464	mov	x0, x20
00000000001c7468	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::Command::SGetCommand(boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN14ToolbarContext7Command11SGetCommandERKN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：122 行

```asm
00000000001c49a0	sub	sp, sp, #0x80
00000000001c49a4	stp	x22, x21, [sp, #0x50]
00000000001c49a8	stp	x20, x19, [sp, #0x60]
00000000001c49ac	stp	x29, x30, [sp, #0x70]
00000000001c49b0	add	x29, sp, #0x70
00000000001c49b4	mov	x19, x0
00000000001c49b8	ldr	x20, [x0]
00000000001c49bc	adrp	x1, 1113 ; 0x61d000
00000000001c49c0	add	x1, x1, #0xa39 ; literal pool for: "command"
00000000001c49c4	add	x0, sp, #0x10
00000000001c49c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001c49cc	ldr	x8, [x20]
00000000001c49d0	ldr	x9, [x8, #0x40]
00000000001c49d4	add	x8, sp, #0x28
00000000001c49d8	add	x1, sp, #0x10
00000000001c49dc	mov	x0, x20
00000000001c49e0	blr	x9
00000000001c49e4	ldrsb	w8, [sp, #0x27]
00000000001c49e8	tbz	w8, #0x1f, 0x1c49f4
00000000001c49ec	ldr	x0, [sp, #0x10]
00000000001c49f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c49f4	add	x8, sp, #0x10
00000000001c49f8	mov	x0, #0x0
00000000001c49fc	bl	__ZN14ToolbarContext21GetContextForDocumentEPK11DocumentMac
00000000001c4a00	ldr	x0, [sp, #0x10]
00000000001c4a04	cbz	x0, 0x1c4ac0
00000000001c4a08	bl	__ZNK14ToolbarContext7Context23GetCommandDefinitionMapEv
00000000001c4a0c	add	x1, sp, #0x28
00000000001c4a10	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ToolbarContext17CommandDefinitionEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE4findIS7_EENS_21__tree_const_iteratorISA_PNS_11__tree_nodeISA_PvEElEERKT_
00000000001c4a14	mov	x20, x0
00000000001c4a18	ldr	x0, [sp, #0x10]
00000000001c4a1c	bl	__ZNK14ToolbarContext7Context23GetCommandDefinitionMapEv
00000000001c4a20	add	x8, x0, #0x8
00000000001c4a24	cmp	x8, x20
00000000001c4a28	b.eq	0x1c4ac0
00000000001c4a2c	ldr	w20, [x20, #0x38]
00000000001c4a30	str	w20, [sp, #0xc]
00000000001c4a34	ldr	x0, [sp, #0x10]
00000000001c4a38	bl	__ZN14ToolbarContext7Context21GetCommandMapNonConstEv
00000000001c4a3c	ldr	x8, [x0, #0x8]!
00000000001c4a40	cbz	x8, 0x1c4a78
00000000001c4a44	mov	x21, x0
00000000001c4a48	ldr	w9, [x8, #0x20]
00000000001c4a4c	add	x10, x8, #0x8
00000000001c4a50	cmp	w9, w20
00000000001c4a54	csel	x9, x10, x8, lo
00000000001c4a58	csel	x21, x21, x8, lo
00000000001c4a5c	ldr	x8, [x9]
00000000001c4a60	cbnz	x8, 0x1c4a48
00000000001c4a64	cmp	x21, x0
00000000001c4a68	b.eq	0x1c4a78
00000000001c4a6c	ldr	w8, [x21, #0x20]
00000000001c4a70	cmp	w20, w8
00000000001c4a74	b.hs	0x1c4a7c
00000000001c4a78	mov	x21, x0
00000000001c4a7c	ldr	x0, [sp, #0x10]
00000000001c4a80	bl	__ZN14ToolbarContext7Context21GetCommandMapNonConstEv
00000000001c4a84	add	x8, x0, #0x8
00000000001c4a88	cmp	x21, x8
00000000001c4a8c	b.eq	0x1c4af8
00000000001c4a90	ldr	x0, [sp, #0x10]
00000000001c4a94	bl	__ZN14ToolbarContext7Context21GetCommandMapNonConstEv
00000000001c4a98	add	x8, sp, #0xc
00000000001c4a9c	stur	x8, [x29, #-0x28]
00000000001c4aa0	adrp	x2, 1206 ; 0x67a000
00000000001c4aa4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001c4aa8	add	x1, sp, #0xc
00000000001c4aac	sub	x3, x29, #0x28
00000000001c4ab0	sub	x4, x29, #0x30
00000000001c4ab4	bl	__ZNSt3__16__treeINS_12__value_typeIjPN14ToolbarContext7CommandEEENS_19__map_value_compareIjS5_NS_4lessIjEELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIjJRKNS_21piecewise_construct_tENS_5tupleIJRKjEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000001c4ab8	ldr	x19, [x0, #0x28]
00000000001c4abc	b	0x1c4ac4
00000000001c4ac0	mov	x19, #0x0
00000000001c4ac4	add	x8, sp, #0x10
00000000001c4ac8	add	x0, x8, #0x8
00000000001c4acc	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c4ad0	ldrsb	w8, [sp, #0x3f]
00000000001c4ad4	tbz	w8, #0x1f, 0x1c4ae0
00000000001c4ad8	ldr	x0, [sp, #0x28]
00000000001c4adc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c4ae0	mov	x0, x19
00000000001c4ae4	ldp	x29, x30, [sp, #0x70]
00000000001c4ae8	ldp	x20, x19, [sp, #0x60]
00000000001c4aec	ldp	x22, x21, [sp, #0x50]
00000000001c4af0	add	sp, sp, #0x80
00000000001c4af4	ret
00000000001c4af8	mov	x0, x19
00000000001c4afc	bl	__ZN14ToolbarContext7Command7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000001c4b00	mov	x19, x0
00000000001c4b04	ldr	x0, [sp, #0x10]
00000000001c4b08	bl	__ZN14ToolbarContext7Context21GetCommandMapNonConstEv
00000000001c4b0c	add	x8, sp, #0xc
00000000001c4b10	stur	x8, [x29, #-0x28]
00000000001c4b14	adrp	x2, 1206 ; 0x67a000
00000000001c4b18	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001c4b1c	add	x1, sp, #0xc
00000000001c4b20	sub	x3, x29, #0x28
00000000001c4b24	sub	x4, x29, #0x30
00000000001c4b28	bl	__ZNSt3__16__treeINS_12__value_typeIjPN14ToolbarContext7CommandEEENS_19__map_value_compareIjS5_NS_4lessIjEELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIjJRKNS_21piecewise_construct_tENS_5tupleIJRKjEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000001c4b2c	str	x19, [x0, #0x28]
00000000001c4b30	b	0x1c4ac4
00000000001c4b34	b	0x1c4b60
00000000001c4b38	b	0x1c4b60
00000000001c4b3c	b	0x1c4b60
00000000001c4b40	b	0x1c4b60
00000000001c4b44	mov	x19, x0
00000000001c4b48	b	0x1c4b70
00000000001c4b4c	mov	x19, x0
00000000001c4b50	ldrsb	w8, [sp, #0x27]
00000000001c4b54	tbz	w8, #0x1f, 0x1c4b80
00000000001c4b58	ldr	x0, [sp, #0x10]
00000000001c4b5c	b	0x1c4b7c
00000000001c4b60	mov	x19, x0
00000000001c4b64	add	x8, sp, #0x10
00000000001c4b68	add	x0, x8, #0x8
00000000001c4b6c	bl	__ZN5boost6detail12shared_countD2Ev
00000000001c4b70	ldrsb	w8, [sp, #0x3f]
00000000001c4b74	tbz	w8, #0x1f, 0x1c4b80
00000000001c4b78	ldr	x0, [sp, #0x28]
00000000001c4b7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c4b80	mov	x0, x19
00000000001c4b84	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::Graphic::SCreate(boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN14ToolbarContext7Graphic7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：122 行

```asm
00000000003e5484	sub	sp, sp, #0x90
00000000003e5488	stp	x24, x23, [sp, #0x50]
00000000003e548c	stp	x22, x21, [sp, #0x60]
00000000003e5490	stp	x20, x19, [sp, #0x70]
00000000003e5494	stp	x29, x30, [sp, #0x80]
00000000003e5498	add	x29, sp, #0x80
00000000003e549c	mov	x20, x0
00000000003e54a0	mov	x19, x8
00000000003e54a4	stp	xzr, xzr, [x8]
00000000003e54a8	add	x8, sp, #0x40
00000000003e54ac	bl	__ZN14ToolbarContext7Context18SGetCurrentContextEv
00000000003e54b0	ldr	x21, [x20]
00000000003e54b4	adrp	x1, 589 ; 0x632000
00000000003e54b8	add	x1, x1, #0x975 ; literal pool for: "sharedGraphic"
00000000003e54bc	add	x0, sp, #0x10
00000000003e54c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003e54c4	ldr	x8, [x21]
00000000003e54c8	ldr	x9, [x8, #0x40]
00000000003e54cc	add	x8, sp, #0x28
00000000003e54d0	add	x1, sp, #0x10
00000000003e54d4	mov	x0, x21
00000000003e54d8	blr	x9
00000000003e54dc	ldrsb	w8, [sp, #0x27]
00000000003e54e0	tbz	w8, #0x1f, 0x3e54ec
00000000003e54e4	ldr	x0, [sp, #0x10]
00000000003e54e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e54ec	ldrb	w8, [sp, #0x3f]
00000000003e54f0	sxtb	w9, w8
00000000003e54f4	ldr	x10, [sp, #0x30]
00000000003e54f8	cmp	w9, #0x0
00000000003e54fc	csel	x8, x10, x8, lt
00000000003e5500	cbz	x8, 0x3e554c
00000000003e5504	ldr	x0, [sp, #0x40]
00000000003e5508	cbz	x0, 0x3e554c
00000000003e550c	mov	x21, sp
00000000003e5510	mov	x8, sp
00000000003e5514	add	x1, sp, #0x28
00000000003e5518	bl	__ZNK14ToolbarContext7Context16GetCachedGraphicERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000003e551c	add	x8, sp, #0x10
00000000003e5520	add	x0, x8, #0x8
00000000003e5524	add	x21, x21, #0x8
00000000003e5528	ldp	x22, x23, [sp]
00000000003e552c	stp	xzr, xzr, [sp]
00000000003e5530	stp	xzr, xzr, [sp, #0x10]
00000000003e5534	stp	x22, x23, [x19]
00000000003e5538	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e553c	mov	x0, x21
00000000003e5540	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e5544	cbnz	x22, 0x3e55cc
00000000003e5548	b	0x3e5550
00000000003e554c	mov	x23, #0x0
00000000003e5550	mov	w0, #0xa0
00000000003e5554	bl	0x5759bc ; symbol stub for: __Znwm
00000000003e5558	mov	x21, x0
00000000003e555c	bl	__ZN14ToolbarContext7GraphicC2Ev
00000000003e5560	adrp	x8, 704 ; 0x6a5000
00000000003e5564	add	x8, x8, #0x2a0
00000000003e5568	str	x8, [x21]
00000000003e556c	stp	xzr, xzr, [x21, #0x90]
00000000003e5570	mov	x22, sp
00000000003e5574	mov	x0, sp
00000000003e5578	mov	x1, x21
00000000003e557c	bl	__ZN5boost10shared_ptrIN14ToolbarContext7GraphicEEC2IS2_EEPT_
00000000003e5580	add	x8, sp, #0x10
00000000003e5584	add	x0, x8, #0x8
00000000003e5588	add	x21, x22, #0x8
00000000003e558c	ldp	x22, x8, [sp]
00000000003e5590	stp	xzr, xzr, [sp]
00000000003e5594	stp	x22, x8, [x19]
00000000003e5598	stp	xzr, x23, [sp, #0x10]
00000000003e559c	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e55a0	mov	x0, x21
00000000003e55a4	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e55a8	ldr	x8, [x22]
00000000003e55ac	ldr	x8, [x8, #0x20]
00000000003e55b0	mov	x0, x22
00000000003e55b4	mov	x1, x20
00000000003e55b8	blr	x8
00000000003e55bc	ldr	x0, [sp, #0x40]
00000000003e55c0	cbz	x0, 0x3e55cc
00000000003e55c4	mov	x1, x19
00000000003e55c8	bl	__ZN14ToolbarContext7Context12CacheGraphicERN5boost10shared_ptrINS_7GraphicEEE
00000000003e55cc	ldrsb	w8, [sp, #0x3f]
00000000003e55d0	tbz	w8, #0x1f, 0x3e55dc
00000000003e55d4	ldr	x0, [sp, #0x28]
00000000003e55d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e55dc	add	x8, sp, #0x40
00000000003e55e0	add	x0, x8, #0x8
00000000003e55e4	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e55e8	ldp	x29, x30, [sp, #0x80]
00000000003e55ec	ldp	x20, x19, [sp, #0x70]
00000000003e55f0	ldp	x22, x21, [sp, #0x60]
00000000003e55f4	ldp	x24, x23, [sp, #0x50]
00000000003e55f8	add	sp, sp, #0x90
00000000003e55fc	ret
00000000003e5600	b	0x3e563c
00000000003e5604	b	0x3e563c
00000000003e5608	mov	x20, x0
00000000003e560c	mov	x0, x21
00000000003e5610	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e5614	b	0x3e5640
00000000003e5618	mov	x20, x0
00000000003e561c	ldrsb	w8, [sp, #0x27]
00000000003e5620	tbz	w8, #0x1f, 0x3e5650
00000000003e5624	ldr	x0, [sp, #0x10]
00000000003e5628	b	0x3e564c
00000000003e562c	mov	x20, x0
00000000003e5630	b	0x3e5650
00000000003e5634	mov	x20, x0
00000000003e5638	b	0x3e565c
00000000003e563c	mov	x20, x0
00000000003e5640	ldrsb	w8, [sp, #0x3f]
00000000003e5644	tbz	w8, #0x1f, 0x3e5650
00000000003e5648	ldr	x0, [sp, #0x28]
00000000003e564c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e5650	add	x8, sp, #0x40
00000000003e5654	add	x0, x8, #0x8
00000000003e5658	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e565c	add	x0, x19, #0x8
00000000003e5660	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e5664	mov	x0, x20
00000000003e5668	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::Context::GetCachedGraphic(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK14ToolbarContext7Context16GetCachedGraphicERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：122 行

```asm
00000000004c3058	sub	sp, sp, #0x70
00000000004c305c	stp	x22, x21, [sp, #0x40]
00000000004c3060	stp	x20, x19, [sp, #0x50]
00000000004c3064	stp	x29, x30, [sp, #0x60]
00000000004c3068	add	x29, sp, #0x60
00000000004c306c	mov	x21, x1
00000000004c3070	mov	x20, x0
00000000004c3074	mov	x19, x8
00000000004c3078	stp	xzr, xzr, [x8]
00000000004c307c	ldrb	w8, [x0, #0x1c8]
00000000004c3080	cbz	w8, 0x4c30c8
00000000004c3084	add	x8, x20, #0x1d0
00000000004c3088	str	x8, [sp, #0x10]
00000000004c308c	strb	wzr, [sp, #0x18]
00000000004c3090	add	x0, sp, #0x10
00000000004c3094	bl	__ZN5boost11unique_lockINS_5mutexEE4lockEv
00000000004c3098	add	x0, x20, #0xb0
00000000004c309c	mov	x1, x21
00000000004c30a0	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrIN14ToolbarContext7GraphicEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE4findIS7_EENS_21__tree_const_iteratorISD_PNS_11__tree_nodeISD_PvEElEERKT_
00000000004c30a4	add	x8, x20, #0xb8
00000000004c30a8	cmp	x8, x0
00000000004c30ac	b.eq	0x4c30bc
00000000004c30b0	add	x1, x0, #0x38
00000000004c30b4	mov	x0, x19
00000000004c30b8	bl	__ZN5boost10shared_ptrIN14ToolbarContext7GraphicEEaSERKS3_
00000000004c30bc	add	x0, sp, #0x10
00000000004c30c0	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
00000000004c30c4	b	0x4c30ec
00000000004c30c8	add	x0, x20, #0xb0
00000000004c30cc	mov	x1, x21
00000000004c30d0	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrIN14ToolbarContext7GraphicEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE4findIS7_EENS_21__tree_const_iteratorISD_PNS_11__tree_nodeISD_PvEElEERKT_
00000000004c30d4	add	x8, x20, #0xb8
00000000004c30d8	cmp	x8, x0
00000000004c30dc	b.eq	0x4c30ec
00000000004c30e0	add	x1, x0, #0x38
00000000004c30e4	mov	x0, x19
00000000004c30e8	bl	__ZN5boost10shared_ptrIN14ToolbarContext7GraphicEEaSERKS3_
00000000004c30ec	ldr	x8, [x19]
00000000004c30f0	cbz	x8, 0x4c31e8
00000000004c30f4	ldrsb	w9, [x8, #0x8f]
00000000004c30f8	tbnz	w9, #0x1f, 0x4c3110
00000000004c30fc	ldr	q0, [x8, #0x78]!
00000000004c3100	str	q0, [sp, #0x10]
00000000004c3104	ldr	x8, [x8, #0x10]
00000000004c3108	str	x8, [sp, #0x20]
00000000004c310c	b	0x4c311c
00000000004c3110	ldp	x1, x2, [x8, #0x78]
00000000004c3114	add	x0, sp, #0x10
00000000004c3118	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004c311c	ldrb	w9, [sp, #0x27]
00000000004c3120	sxtb	w8, w9
00000000004c3124	ldr	x10, [sp, #0x18]
00000000004c3128	cmp	w8, #0x0
00000000004c312c	csel	x2, x10, x9, lt
00000000004c3130	cbz	x2, 0x4c31dc
00000000004c3134	ldrb	w11, [x21, #0x17]
00000000004c3138	sxtb	w10, w11
00000000004c313c	ldr	x12, [x21, #0x8]
00000000004c3140	cmp	w10, #0x0
00000000004c3144	csel	x11, x12, x11, lt
00000000004c3148	cmp	x2, x11
00000000004c314c	b.ne	0x4c3198
00000000004c3150	ldr	x11, [x21]
00000000004c3154	cmp	w10, #0x0
00000000004c3158	csel	x1, x11, x21, lt
00000000004c315c	tbnz	w8, #0x1f, 0x4c318c
00000000004c3160	sub	x9, x9, #0x1
00000000004c3164	add	x10, sp, #0x10
00000000004c3168	ldrb	w11, [x10], #0x1
00000000004c316c	ldrb	w12, [x1], #0x1
00000000004c3170	cmp	w11, w12
00000000004c3174	ccmp	x9, #0x0, #0x4, eq
00000000004c3178	sub	x9, x9, #0x1
00000000004c317c	b.ne	0x4c3168
00000000004c3180	cmp	w11, w12
00000000004c3184	b.ne	0x4c3198
00000000004c3188	b	0x4c31dc
00000000004c318c	ldr	x0, [sp, #0x10]
00000000004c3190	bl	0x575e84 ; symbol stub for: _memcmp
00000000004c3194	cbz	w0, 0x4c31e0
00000000004c3198	mov	x21, sp
00000000004c319c	mov	x8, sp
00000000004c31a0	add	x1, sp, #0x10
00000000004c31a4	mov	x0, x20
00000000004c31a8	bl	__ZNK14ToolbarContext7Context16GetCachedGraphicERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000004c31ac	add	x8, sp, #0x30
00000000004c31b0	add	x0, x8, #0x8
00000000004c31b4	add	x20, x21, #0x8
00000000004c31b8	ldp	x8, x9, [sp]
00000000004c31bc	stp	xzr, xzr, [sp]
00000000004c31c0	ldp	x10, x11, [x19]
00000000004c31c4	stp	x8, x9, [x19]
00000000004c31c8	stp	x10, x11, [sp, #0x30]
00000000004c31cc	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c31d0	mov	x0, x20
00000000004c31d4	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c31d8	ldrb	w8, [sp, #0x27]
00000000004c31dc	tbz	w8, #0x7, 0x4c31e8
00000000004c31e0	ldr	x0, [sp, #0x10]
00000000004c31e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c31e8	ldp	x29, x30, [sp, #0x60]
00000000004c31ec	ldp	x20, x19, [sp, #0x50]
00000000004c31f0	ldp	x22, x21, [sp, #0x40]
00000000004c31f4	add	sp, sp, #0x70
00000000004c31f8	ret
00000000004c31fc	b	0x4c322c
00000000004c3200	mov	x20, x0
00000000004c3204	ldrsb	w8, [sp, #0x27]
00000000004c3208	tbz	w8, #0x1f, 0x4c3230
00000000004c320c	ldr	x0, [sp, #0x10]
00000000004c3210	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c3214	b	0x4c3230
00000000004c3218	b	0x4c322c
00000000004c321c	mov	x20, x0
00000000004c3220	add	x0, sp, #0x10
00000000004c3224	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
00000000004c3228	b	0x4c3230
00000000004c322c	mov	x20, x0
00000000004c3230	add	x0, x19, #0x8
00000000004c3234	bl	__ZN5boost6detail12shared_countD2Ev
00000000004c3238	mov	x0, x20
00000000004c323c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::Graphic::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14ToolbarContext7Graphic11SetPropertyERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：116 行

```asm
00000000004c5c14	sub	sp, sp, #0x60
00000000004c5c18	stp	x22, x21, [sp, #0x30]
00000000004c5c1c	stp	x20, x19, [sp, #0x40]
00000000004c5c20	stp	x29, x30, [sp, #0x50]
00000000004c5c24	add	x29, sp, #0x50
00000000004c5c28	mov	x20, x2
00000000004c5c2c	mov	x21, x1
00000000004c5c30	mov	x19, x0
00000000004c5c34	bl	__ZN14XMLBasedObject11SetPropertyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000004c5c38	tbz	w0, #0x0, 0x4c5c44
00000000004c5c3c	mov	w0, #0x1
00000000004c5c40	b	0x4c5db4
00000000004c5c44	ldrsb	w8, [x21, #0x17]
00000000004c5c48	tbnz	w8, #0x1f, 0x4c5c64
00000000004c5c4c	and	w8, w8, #0xff
00000000004c5c50	cmp	w8, #0x8
00000000004c5c54	b.eq	0x4c5ce4
00000000004c5c58	cmp	w8, #0xd
00000000004c5c5c	b.eq	0x4c5c9c
00000000004c5c60	b	0x4c5db0
00000000004c5c64	ldr	x8, [x21, #0x8]
00000000004c5c68	cmp	x8, #0x8
00000000004c5c6c	b.ne	0x4c5c90
00000000004c5c70	ldr	x9, [x21]
00000000004c5c74	ldr	x9, [x9]
00000000004c5c78	mov	x10, #0x6966
00000000004c5c7c	movk	x10, #0x656c, lsl #16
00000000004c5c80	movk	x10, #0x614e, lsl #32
00000000004c5c84	movk	x10, #0x656d, lsl #48
00000000004c5c88	cmp	x9, x10
00000000004c5c8c	b.eq	0x4c5d00
00000000004c5c90	cmp	x8, #0xd
00000000004c5c94	b.ne	0x4c5db0
00000000004c5c98	ldr	x21, [x21]
00000000004c5c9c	ldr	x8, [x21]
00000000004c5ca0	mov	x9, #0x6873
00000000004c5ca4	movk	x9, #0x7261, lsl #16
00000000004c5ca8	movk	x9, #0x6465, lsl #32
00000000004c5cac	movk	x9, #0x7247, lsl #48
00000000004c5cb0	eor	x8, x8, x9
00000000004c5cb4	ldur	x9, [x21, #0x5]
00000000004c5cb8	mov	x10, #0x4764
00000000004c5cbc	movk	x10, #0x6172, lsl #16
00000000004c5cc0	movk	x10, #0x6870, lsl #32
00000000004c5cc4	movk	x10, #0x6369, lsl #48
00000000004c5cc8	eor	x9, x9, x10
00000000004c5ccc	orr	x8, x8, x9
00000000004c5cd0	cbnz	x8, 0x4c5db0
00000000004c5cd4	add	x0, x19, #0x78
00000000004c5cd8	mov	x1, x20
00000000004c5cdc	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004c5ce0	b	0x4c5c3c
00000000004c5ce4	ldr	x8, [x21]
00000000004c5ce8	mov	x9, #0x6966
00000000004c5cec	movk	x9, #0x656c, lsl #16
00000000004c5cf0	movk	x9, #0x614e, lsl #32
00000000004c5cf4	movk	x9, #0x656d, lsl #48
00000000004c5cf8	cmp	x8, x9
00000000004c5cfc	b.ne	0x4c5db0
00000000004c5d00	ldrb	w8, [x20, #0x17]
00000000004c5d04	sxtb	w9, w8
00000000004c5d08	ldr	x10, [x20, #0x8]
00000000004c5d0c	cmp	w9, #0x0
00000000004c5d10	csel	x21, x10, x8, lt
00000000004c5d14	add	x1, x21, #0x4
00000000004c5d18	add	x22, sp, #0x18
00000000004c5d1c	add	x0, sp, #0x18
00000000004c5d20	mov	x2, sp
00000000004c5d24	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000004c5d28	ldrsb	w8, [sp, #0x2f]
00000000004c5d2c	ldr	x9, [sp, #0x18]
00000000004c5d30	cmp	w8, #0x0
00000000004c5d34	csel	x22, x9, x22, lt
00000000004c5d38	cbz	x21, 0x4c5d58
00000000004c5d3c	ldrsb	w8, [x20, #0x17]
00000000004c5d40	ldr	x9, [x20]
00000000004c5d44	cmp	w8, #0x0
00000000004c5d48	csel	x1, x9, x20, lt
00000000004c5d4c	mov	x0, x22
00000000004c5d50	mov	x2, x21
00000000004c5d54	bl	0x575e9c ; symbol stub for: _memmove
00000000004c5d58	add	x8, x22, x21
00000000004c5d5c	mov	w9, #0x702e
00000000004c5d60	movk	w9, #0x676e, lsl #16
00000000004c5d64	str	w9, [x8]
00000000004c5d68	strb	wzr, [x8, #0x4]
00000000004c5d6c	mov	x8, sp
00000000004c5d70	add	x0, sp, #0x18
00000000004c5d74	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004c5d78	add	x20, x19, #0x38
00000000004c5d7c	ldrsb	w8, [x19, #0x4f]
00000000004c5d80	tbz	w8, #0x1f, 0x4c5d8c
00000000004c5d84	ldr	x0, [x20]
00000000004c5d88	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c5d8c	ldr	q0, [sp]
00000000004c5d90	str	q0, [x20]
00000000004c5d94	ldr	x8, [sp, #0x10]
00000000004c5d98	str	x8, [x20, #0x10]
00000000004c5d9c	ldrsb	w8, [sp, #0x2f]
00000000004c5da0	tbz	w8, #0x1f, 0x4c5c3c
00000000004c5da4	ldr	x0, [sp, #0x18]
00000000004c5da8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c5dac	b	0x4c5c3c
00000000004c5db0	mov	w0, #0x0
00000000004c5db4	ldp	x29, x30, [sp, #0x50]
00000000004c5db8	ldp	x20, x19, [sp, #0x40]
00000000004c5dbc	ldp	x22, x21, [sp, #0x30]
00000000004c5dc0	add	sp, sp, #0x60
00000000004c5dc4	ret
00000000004c5dc8	mov	x19, x0
00000000004c5dcc	ldrsb	w8, [sp, #0x2f]
00000000004c5dd0	tbz	w8, #0x1f, 0x4c5ddc
00000000004c5dd4	ldr	x0, [sp, #0x18]
00000000004c5dd8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c5ddc	mov	x0, x19
00000000004c5de0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::UserViewableText::SetProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14ToolbarContext16UserViewableText11SetPropertyERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：110 行

```asm
00000000004c5f60	stp	x22, x21, [sp, #-0x30]!
00000000004c5f64	stp	x20, x19, [sp, #0x10]
00000000004c5f68	stp	x29, x30, [sp, #0x20]
00000000004c5f6c	add	x29, sp, #0x20
00000000004c5f70	mov	x19, x2
00000000004c5f74	mov	x21, x1
00000000004c5f78	mov	x20, x0
00000000004c5f7c	bl	__ZN14XMLBasedObject11SetPropertyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000004c5f80	tbz	w0, #0x0, 0x4c5f8c
00000000004c5f84	mov	w0, #0x1
00000000004c5f88	b	0x4c60e0
00000000004c5f8c	ldrsb	w8, [x21, #0x17]
00000000004c5f90	tbnz	w8, #0x1f, 0x4c5fe8
00000000004c5f94	and	w8, w8, #0xff
00000000004c5f98	cmp	w8, #0x7
00000000004c5f9c	b.eq	0x4c60b4
00000000004c5fa0	cmp	w8, #0xa
00000000004c5fa4	b.eq	0x4c6080
00000000004c5fa8	cmp	w8, #0x10
00000000004c5fac	b.ne	0x4c60dc
00000000004c5fb0	mov	x8, #0x6f6c
00000000004c5fb4	movk	x8, #0x6163, lsl #16
00000000004c5fb8	movk	x8, #0x696c, lsl #32
00000000004c5fbc	movk	x8, #0x617a, lsl #48
00000000004c5fc0	ldp	x9, x10, [x21]
00000000004c5fc4	eor	x8, x9, x8
00000000004c5fc8	mov	x9, #0x6974
00000000004c5fcc	movk	x9, #0x6e6f, lsl #16
00000000004c5fd0	movk	x9, #0x614e, lsl #32
00000000004c5fd4	movk	x9, #0x656d, lsl #48
00000000004c5fd8	eor	x9, x10, x9
00000000004c5fdc	orr	x8, x8, x9
00000000004c5fe0	cbnz	x8, 0x4c60dc
00000000004c5fe4	b	0x4c6108
00000000004c5fe8	ldr	x8, [x21, #0x8]
00000000004c5fec	cmp	x8, #0xa
00000000004c5ff0	b.eq	0x4c603c
00000000004c5ff4	cmp	x8, #0x10
00000000004c5ff8	b.ne	0x4c6070
00000000004c5ffc	ldr	x9, [x21]
00000000004c6000	mov	x10, #0x6f6c
00000000004c6004	movk	x10, #0x6163, lsl #16
00000000004c6008	movk	x10, #0x696c, lsl #32
00000000004c600c	movk	x10, #0x617a, lsl #48
00000000004c6010	ldp	x11, x9, [x9]
00000000004c6014	eor	x10, x11, x10
00000000004c6018	mov	x11, #0x6974
00000000004c601c	movk	x11, #0x6e6f, lsl #16
00000000004c6020	movk	x11, #0x614e, lsl #32
00000000004c6024	movk	x11, #0x656d, lsl #48
00000000004c6028	eor	x9, x9, x11
00000000004c602c	orr	x9, x10, x9
00000000004c6030	cbz	x9, 0x4c6108
00000000004c6034	cmp	x8, #0xa
00000000004c6038	b.ne	0x4c6070
00000000004c603c	ldr	x8, [x21]
00000000004c6040	ldr	x9, [x8]
00000000004c6044	mov	x10, #0x6574
00000000004c6048	movk	x10, #0x7478, lsl #16
00000000004c604c	movk	x10, #0x6f53, lsl #32
00000000004c6050	movk	x10, #0x7275, lsl #48
00000000004c6054	eor	x9, x9, x10
00000000004c6058	ldrh	w8, [x8, #0x8]
00000000004c605c	mov	w10, #0x6563
00000000004c6060	eor	x8, x8, x10
00000000004c6064	orr	x8, x9, x8
00000000004c6068	cbz	x8, 0x4c60f0
00000000004c606c	ldr	x8, [x21, #0x8]
00000000004c6070	cmp	x8, #0x7
00000000004c6074	b.ne	0x4c60dc
00000000004c6078	ldr	x21, [x21]
00000000004c607c	b	0x4c60b4
00000000004c6080	ldr	x9, [x21]
00000000004c6084	mov	x10, #0x6574
00000000004c6088	movk	x10, #0x7478, lsl #16
00000000004c608c	movk	x10, #0x6f53, lsl #32
00000000004c6090	movk	x10, #0x7275, lsl #48
00000000004c6094	eor	x9, x9, x10
00000000004c6098	ldrh	w10, [x21, #0x8]
00000000004c609c	mov	w11, #0x6563
00000000004c60a0	eor	x10, x10, x11
00000000004c60a4	orr	x9, x9, x10
00000000004c60a8	cbz	x9, 0x4c60f0
00000000004c60ac	cmp	w8, #0x7
00000000004c60b0	b.ne	0x4c60dc
00000000004c60b4	ldr	w8, [x21]
00000000004c60b8	mov	w9, #0x6564
00000000004c60bc	movk	w9, #0x6166, lsl #16
00000000004c60c0	eor	w8, w8, w9
00000000004c60c4	ldur	w9, [x21, #0x3]
00000000004c60c8	mov	w10, #0x7561
00000000004c60cc	movk	w10, #0x746c, lsl #16
00000000004c60d0	eor	w9, w9, w10
00000000004c60d4	orr	w8, w8, w9
00000000004c60d8	cbz	w8, 0x4c6100
00000000004c60dc	mov	w0, #0x0
00000000004c60e0	ldp	x29, x30, [sp, #0x20]
00000000004c60e4	ldp	x20, x19, [sp, #0x10]
00000000004c60e8	ldp	x22, x21, [sp], #0x30
00000000004c60ec	ret
00000000004c60f0	mov	x0, x19
00000000004c60f4	bl	__ZN14ToolbarContext17StatusBroadcaster21SGetDataSourceFromTagERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000004c60f8	str	w0, [x20, #0x88]
00000000004c60fc	b	0x4c5f84
00000000004c6100	add	x0, x20, #0x90
00000000004c6104	b	0x4c610c
00000000004c6108	add	x0, x20, #0x70
00000000004c610c	mov	x1, x19
00000000004c6110	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004c6114	b	0x4c5f84
```

### `ToolbarContext::Context::Clear()`

- **符号原名**：`__ZN14ToolbarContext7Context5ClearEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：106 行

```asm
00000000004bf264	sub	sp, sp, #0x50
00000000004bf268	stp	x22, x21, [sp, #0x20]
00000000004bf26c	stp	x20, x19, [sp, #0x30]
00000000004bf270	stp	x29, x30, [sp, #0x40]
00000000004bf274	add	x29, sp, #0x40
00000000004bf278	mov	x19, x0
00000000004bf27c	bl	__ZN14ToolbarContext7Context18ClearGlobalSourcesEv
00000000004bf280	str	xzr, [x19, #0x58]
00000000004bf284	add	x20, x19, #0x80
00000000004bf288	add	x22, sp, #0x8
00000000004bf28c	add	x0, sp, #0x8
00000000004bf290	mov	x1, x20
00000000004bf294	bl	__ZNSt3__13mapIjPN14ToolbarContext7CommandENS_4lessIjEENS_9allocatorINS_4pairIKjS3_EEEEEC2B8ue170006ERKSB_
00000000004bf298	mov	x21, x19
00000000004bf29c	ldr	x1, [x21, #0x88]!
00000000004bf2a0	mov	x0, x20
00000000004bf2a4	bl	__ZNSt3__16__treeINS_12__value_typeIjPN14ToolbarContext7CommandEEENS_19__map_value_compareIjS5_NS_4lessIjEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000004bf2a8	str	x21, [x19, #0x80]
00000000004bf2ac	stp	xzr, xzr, [x21]
00000000004bf2b0	ldr	x21, [sp, #0x8]
00000000004bf2b4	add	x20, x22, #0x8
00000000004bf2b8	cmp	x21, x20
00000000004bf2bc	b.eq	0x4bf30c
00000000004bf2c0	ldr	x0, [x21, #0x28]
00000000004bf2c4	cbz	x0, 0x4bf2d4
00000000004bf2c8	ldr	x8, [x0]
00000000004bf2cc	ldr	x8, [x8, #0x8]
00000000004bf2d0	blr	x8
00000000004bf2d4	ldr	x9, [x21, #0x8]
00000000004bf2d8	cbz	x9, 0x4bf2ec
00000000004bf2dc	mov	x8, x9
00000000004bf2e0	ldr	x9, [x9]
00000000004bf2e4	cbnz	x9, 0x4bf2dc
00000000004bf2e8	b	0x4bf300
00000000004bf2ec	ldr	x8, [x21, #0x10]
00000000004bf2f0	ldr	x9, [x8]
00000000004bf2f4	cmp	x9, x21
00000000004bf2f8	mov	x21, x8
00000000004bf2fc	b.ne	0x4bf2ec
00000000004bf300	mov	x21, x8
00000000004bf304	cmp	x8, x20
00000000004bf308	b.ne	0x4bf2c0
00000000004bf30c	mov	x20, x19
00000000004bf310	ldr	x1, [x20, #0x70]!
00000000004bf314	sub	x0, x20, #0x8
00000000004bf318	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ToolbarContext17CommandDefinitionEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000004bf31c	stp	x20, xzr, [x20, #-0x8]
00000000004bf320	str	xzr, [x20, #0x8]
00000000004bf324	ldp	x20, x8, [x20, #-0x30]
00000000004bf328	cmp	x8, x20
00000000004bf32c	b.eq	0x4bf348
00000000004bf330	sub	x21, x8, #0x10
00000000004bf334	sub	x0, x8, #0x8
00000000004bf338	bl	__ZN5boost6detail12shared_countD2Ev
00000000004bf33c	mov	x8, x21
00000000004bf340	cmp	x21, x20
00000000004bf344	b.ne	0x4bf330
00000000004bf348	str	x20, [x19, #0x48]
00000000004bf34c	add	x0, x19, #0xb0
00000000004bf350	mov	x20, x19
00000000004bf354	ldr	x1, [x20, #0xb8]!
00000000004bf358	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrIN14ToolbarContext7GraphicEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
00000000004bf35c	str	x20, [x19, #0xb0]
00000000004bf360	str	xzr, [x20]
00000000004bf364	mov	x20, x19
00000000004bf368	ldr	x22, [x20, #0xe0]!
00000000004bf36c	stur	xzr, [x20, #-0x20]
00000000004bf370	add	x21, x20, #0x8
00000000004bf374	cmp	x22, x21
00000000004bf378	b.eq	0x4bf3c0
00000000004bf37c	ldr	x0, [x22, #0x38]
00000000004bf380	cbz	x0, 0x4bf388
00000000004bf384	bl	0x5728c0 ; symbol stub for: _CFRelease
00000000004bf388	ldr	x9, [x22, #0x8]
00000000004bf38c	cbz	x9, 0x4bf3a0
00000000004bf390	mov	x8, x9
00000000004bf394	ldr	x9, [x9]
00000000004bf398	cbnz	x9, 0x4bf390
00000000004bf39c	b	0x4bf3b4
00000000004bf3a0	ldr	x8, [x22, #0x10]
00000000004bf3a4	ldr	x9, [x8]
00000000004bf3a8	cmp	x9, x22
00000000004bf3ac	mov	x22, x8
00000000004bf3b0	b.ne	0x4bf3a0
00000000004bf3b4	mov	x22, x8
00000000004bf3b8	cmp	x8, x21
00000000004bf3bc	b.ne	0x4bf37c
00000000004bf3c0	ldr	x1, [x19, #0xe8]
00000000004bf3c4	mov	x0, x20
00000000004bf3c8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK10__CFStringEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
00000000004bf3cc	stp	xzr, xzr, [x19, #0xe8]
00000000004bf3d0	str	x21, [x19, #0xe0]
00000000004bf3d4	ldr	x1, [sp, #0x10]
00000000004bf3d8	add	x0, sp, #0x8
00000000004bf3dc	bl	__ZNSt3__16__treeINS_12__value_typeIjPN14ToolbarContext7CommandEEENS_19__map_value_compareIjS5_NS_4lessIjEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000004bf3e0	ldp	x29, x30, [sp, #0x40]
00000000004bf3e4	ldp	x20, x19, [sp, #0x30]
00000000004bf3e8	ldp	x22, x21, [sp, #0x20]
00000000004bf3ec	add	sp, sp, #0x50
00000000004bf3f0	ret
00000000004bf3f4	mov	x19, x0
00000000004bf3f8	ldr	x1, [sp, #0x10]
00000000004bf3fc	add	x0, sp, #0x8
00000000004bf400	bl	__ZNSt3__16__treeINS_12__value_typeIjPN14ToolbarContext7CommandEEENS_19__map_value_compareIjS5_NS_4lessIjEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000004bf404	mov	x0, x19
00000000004bf408	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::StatusBroadcaster::SAddSource(ToolbarContext::DataSourceDefinition const&, bool)`

- **符号原名**：`__ZN14ToolbarContext17StatusBroadcaster10SAddSourceERKNS_20DataSourceDefinitionEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：101 行

```asm
0000000000118a9c	sub	sp, sp, #0x50
0000000000118aa0	stp	x22, x21, [sp, #0x20]
0000000000118aa4	stp	x20, x19, [sp, #0x30]
0000000000118aa8	stp	x29, x30, [sp, #0x40]
0000000000118aac	add	x29, sp, #0x40
0000000000118ab0	mov	x19, x0
0000000000118ab4	cbz	w1, 0x118b98
0000000000118ab8	adrp	x22, 1524 ; 0x70c000
0000000000118abc	ldr	x8, [x22, #0x9a8]
0000000000118ac0	cbnz	x8, 0x118af0
0000000000118ac4	mov	w0, #0x18
0000000000118ac8	bl	0x5759bc ; symbol stub for: __Znwm
0000000000118acc	mov	x8, x0
0000000000118ad0	str	xzr, [x8, #0x8]!
0000000000118ad4	str	xzr, [x0, #0x10]
0000000000118ad8	str	x8, [x0]
0000000000118adc	str	x0, [x22, #0x9a8]
0000000000118ae0	adrp	x8, 1464 ; 0x6d0000
0000000000118ae4	add	x8, x8, #0x520
0000000000118ae8	ldaprb	w8, [x8]
0000000000118aec	tbz	w8, #0x0, 0x118bd8
0000000000118af0	ldr	x0, [x22, #0x9a8]
0000000000118af4	add	x20, x19, #0x8
0000000000118af8	str	x20, [sp, #0x8]
0000000000118afc	adrp	x2, 1378 ; 0x67a000
0000000000118b00	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000118b04	add	x3, sp, #0x8
0000000000118b08	add	x4, sp, #0x18
0000000000118b0c	mov	x1, x20
0000000000118b10	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ToolbarContext20DataSourceDefinitionEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
0000000000118b14	mov	x21, x0
0000000000118b18	ldr	x8, [x19]
0000000000118b1c	str	x8, [x0, #0x38]
0000000000118b20	add	x0, x0, #0x40
0000000000118b24	mov	x1, x20
0000000000118b28	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000118b2c	add	x0, x21, #0x58
0000000000118b30	add	x21, x19, #0x20
0000000000118b34	mov	x1, x21
0000000000118b38	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000118b3c	ldrb	w8, [x19, #0x37]
0000000000118b40	sxtb	w9, w8
0000000000118b44	ldr	x10, [x19, #0x28]
0000000000118b48	cmp	w9, #0x0
0000000000118b4c	csel	x8, x10, x8, lt
0000000000118b50	cbz	x8, 0x118b98
0000000000118b54	ldr	x0, [x22, #0x9a8]
0000000000118b58	str	x21, [sp, #0x8]
0000000000118b5c	adrp	x2, 1378 ; 0x67a000
0000000000118b60	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000118b64	add	x3, sp, #0x8
0000000000118b68	add	x4, sp, #0x18
0000000000118b6c	mov	x1, x21
0000000000118b70	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN14ToolbarContext20DataSourceDefinitionEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
0000000000118b74	mov	x22, x0
0000000000118b78	ldr	x8, [x19]
0000000000118b7c	str	x8, [x0, #0x38]
0000000000118b80	add	x0, x0, #0x40
0000000000118b84	mov	x1, x20
0000000000118b88	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000118b8c	add	x0, x22, #0x58
0000000000118b90	mov	x1, x21
0000000000118b94	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000118b98	bl	__ZN14ToolbarContext7Context11SHasContextEv
0000000000118b9c	cbz	w0, 0x118bc4
0000000000118ba0	add	x20, sp, #0x8
0000000000118ba4	add	x8, sp, #0x8
0000000000118ba8	mov	x0, #0x0
0000000000118bac	bl	__ZN14ToolbarContext21GetContextForDocumentEPK11DocumentMac
0000000000118bb0	ldr	x0, [sp, #0x8]
0000000000118bb4	mov	x1, x19
0000000000118bb8	bl	__ZN14ToolbarContext7Context14RegisterSourceERKNS_20DataSourceDefinitionE
0000000000118bbc	add	x0, x20, #0x8
0000000000118bc0	bl	__ZN5boost6detail12shared_countD2Ev
0000000000118bc4	ldp	x29, x30, [sp, #0x40]
0000000000118bc8	ldp	x20, x19, [sp, #0x30]
0000000000118bcc	ldp	x22, x21, [sp, #0x20]
0000000000118bd0	add	sp, sp, #0x50
0000000000118bd4	ret
0000000000118bd8	adrp	x0, 1464 ; 0x6d0000
0000000000118bdc	add	x0, x0, #0x520
0000000000118be0	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
0000000000118be4	cbz	w0, 0x118af0
0000000000118be8	ldr	x8, [x22, #0x9a8]
0000000000118bec	adrp	x1, 1464 ; 0x6d0000
0000000000118bf0	add	x1, x1, #0x518
0000000000118bf4	str	x8, [x1]
0000000000118bf8	adrp	x0, 0 ; 0x118000
0000000000118bfc	add	x0, x0, #0xe2c
0000000000118c00	adrp	x2, -280 ; 0x0
0000000000118c04	add	x2, x2, #0x0
0000000000118c08	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
0000000000118c0c	adrp	x0, 1464 ; 0x6d0000
0000000000118c10	add	x0, x0, #0x520
0000000000118c14	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
0000000000118c18	b	0x118af0
0000000000118c1c	mov	x19, x0
0000000000118c20	add	x0, x20, #0x8
0000000000118c24	bl	__ZN5boost6detail12shared_countD2Ev
0000000000118c28	mov	x0, x19
0000000000118c2c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ToolbarContext::XMLMenu::SCreateAndInitialize(boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN14ToolbarContext7XMLMenu20SCreateAndInitializeERKN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：100 行

```asm
00000000001f4f40	sub	sp, sp, #0x80
00000000001f4f44	stp	x20, x19, [sp, #0x60]
00000000001f4f48	stp	x29, x30, [sp, #0x70]
00000000001f4f4c	add	x29, sp, #0x70
00000000001f4f50	mov	x19, x8
00000000001f4f54	bl	__ZN14ToolbarContext7XMLMenu7SCreateERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000001f4f58	ldr	x8, [x19]
00000000001f4f5c	cbz	x8, 0x1f505c
00000000001f4f60	ldrsb	w9, [x8, #0x7f]
00000000001f4f64	tbnz	w9, #0x1f, 0x1f4f7c
00000000001f4f68	ldr	q0, [x8, #0x68]!
00000000001f4f6c	stur	q0, [x29, #-0x30]
00000000001f4f70	ldr	x8, [x8, #0x10]
00000000001f4f74	stur	x8, [x29, #-0x20]
00000000001f4f78	b	0x1f4f88
00000000001f4f7c	ldp	x1, x2, [x8, #0x68]
00000000001f4f80	sub	x0, x29, #0x30
00000000001f4f84	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001f4f88	ldurb	w8, [x29, #-0x19]
00000000001f4f8c	sxtb	w9, w8
00000000001f4f90	ldur	x10, [x29, #-0x28]
00000000001f4f94	cmp	w9, #0x0
00000000001f4f98	csel	x8, x10, x8, lt
00000000001f4f9c	cbz	x8, 0x1f4ff8
00000000001f4fa0	adrp	x0, 1072 ; 0x624000
00000000001f4fa4	add	x0, x0, #0x351 ; literal pool for: "CONTEXT_MENU_"
00000000001f4fa8	add	x8, sp, #0x28
00000000001f4fac	sub	x1, x29, #0x30
00000000001f4fb0	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000001f4fb4	add	x8, sp, #0x18
00000000001f4fb8	add	x20, x8, #0x8
00000000001f4fbc	ldp	x9, x8, [x19]
00000000001f4fc0	stp	x9, x8, [sp, #0x18]
00000000001f4fc4	cbz	x8, 0x1f4fd4
00000000001f4fc8	add	x8, x8, #0x8
00000000001f4fcc	mov	w9, #0x1
00000000001f4fd0	ldadd	w9, w8, [x8]
00000000001f4fd4	add	x0, sp, #0x28
00000000001f4fd8	add	x1, sp, #0x18
00000000001f4fdc	bl	__ZN14ToolbarContext7Context13SSetMenuForIDERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEN5boost10shared_ptrINS_7XMLMenuEEE
00000000001f4fe0	mov	x0, x20
00000000001f4fe4	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f4fe8	ldrsb	w8, [sp, #0x3f]
00000000001f4fec	tbz	w8, #0x1f, 0x1f4ff8
00000000001f4ff0	ldr	x0, [sp, #0x28]
00000000001f4ff4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f4ff8	ldr	x8, [x19]
00000000001f4ffc	ldrsb	w9, [x8, #0x1f]
00000000001f5000	tbnz	w9, #0x1f, 0x1f5010
00000000001f5004	and	x9, x9, #0xff
00000000001f5008	cbnz	x9, 0x1f5018
00000000001f500c	b	0x1f504c
00000000001f5010	ldr	x9, [x8, #0x10]
00000000001f5014	cbz	x9, 0x1f504c
00000000001f5018	add	x0, x8, #0x8
00000000001f501c	ldr	x9, [x19, #0x8]
00000000001f5020	add	x10, sp, #0x8
00000000001f5024	add	x20, x10, #0x8
00000000001f5028	stp	x8, x9, [sp, #0x8]
00000000001f502c	cbz	x9, 0x1f503c
00000000001f5030	add	x8, x9, #0x8
00000000001f5034	mov	w9, #0x1
00000000001f5038	ldadd	w9, w8, [x8]
00000000001f503c	add	x1, sp, #0x8
00000000001f5040	bl	__ZN14ToolbarContext7Context13SSetMenuForIDERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEN5boost10shared_ptrINS_7XMLMenuEEE
00000000001f5044	mov	x0, x20
00000000001f5048	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f504c	ldursb	w8, [x29, #-0x19]
00000000001f5050	tbz	w8, #0x1f, 0x1f505c
00000000001f5054	ldur	x0, [x29, #-0x30]
00000000001f5058	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f505c	ldp	x29, x30, [sp, #0x70]
00000000001f5060	ldp	x20, x19, [sp, #0x60]
00000000001f5064	add	sp, sp, #0x80
00000000001f5068	ret
00000000001f506c	mov	x20, x0
00000000001f5070	b	0x1f50c0
00000000001f5074	mov	x8, x20
00000000001f5078	mov	x20, x0
00000000001f507c	mov	x0, x8
00000000001f5080	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f5084	b	0x1f50b0
00000000001f5088	mov	x8, x20
00000000001f508c	mov	x20, x0
00000000001f5090	mov	x0, x8
00000000001f5094	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f5098	ldrsb	w8, [sp, #0x3f]
00000000001f509c	tbz	w8, #0x1f, 0x1f50b0
00000000001f50a0	ldr	x0, [sp, #0x28]
00000000001f50a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f50a8	b	0x1f50b0
00000000001f50ac	mov	x20, x0
00000000001f50b0	ldursb	w8, [x29, #-0x19]
00000000001f50b4	tbz	w8, #0x1f, 0x1f50c0
00000000001f50b8	ldur	x0, [x29, #-0x30]
00000000001f50bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f50c0	add	x0, x19, #0x8
00000000001f50c4	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f50c8	mov	x0, x20
00000000001f50cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

