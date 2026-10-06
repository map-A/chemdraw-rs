use serde::{Deserialize, Serialize};

/// VS Code Activity Bar primary tabs
#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub enum ActivityTab {
    Explorer,      // Workspace, Open layouts, Chemical components outline
    Tools,         // Chemical Drawing Toolbox (bonds, rings, charges, templates)
    Inspector,     // Real-time molecular properties & structure inspector
    Spectroscopy,  // 1H & 13C NMR prediction spectrum viewer
    Search,        // Structure & Element search/find
    Settings,      // Publication styles & Preferences
}

/// Docking placement location for each panel
#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub enum DockLocation {
    SideBar,
    RightBar,
    BottomPanel,
    Floating,
}

/// VS Code Bottom Panel Tabs (like Problems, Terminal, Output)
#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub enum BottomPanelTab {
    ValenceProblems,   // Chemical syntax & valence errors (Problems)
    SpectroscopyNmr,   // 1H & 13C NMR spectrum (Spectroscopy)
    PropertiesAnalysis,// Analytical chemistry report & formula breakdown
    OutputHistory,     // Delta history events & memory usage log
}

/// Central state manager for VS Code-style docking layout
#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct DockingLayout {
    /// Active selected Activity Bar tab (None = Sidebar collapsed)
    pub active_activity_tab: Option<ActivityTab>,

    /// Primary sidebar width in pixels
    pub sidebar_width: f32,

    /// Is primary sidebar visible
    pub sidebar_visible: bool,

    /// Secondary sidebar (right inspector) width
    pub right_bar_width: f32,

    /// Is right inspector docked
    pub right_bar_docked: bool,

    /// Is right inspector visible
    pub right_bar_visible: bool,

    /// Bottom drawer panel height in pixels
    pub bottom_panel_height: f32,

    /// Is bottom drawer panel visible
    pub bottom_panel_visible: bool,

    /// Active bottom tab
    pub active_bottom_tab: BottomPanelTab,

    /// Drawing toolbar docking location
    pub toolbar_dock_location: DockLocation,

    /// Drawing toolbar floating position [x, y]
    pub toolbar_float_pos: [f32; 2],

    /// Inspector floating position [x, y]
    pub inspector_float_pos: [f32; 2],
}

impl Default for DockingLayout {
    fn default() -> Self {
        Self {
            active_activity_tab: Some(ActivityTab::Tools),
            sidebar_width: 260.0,
            sidebar_visible: true,
            right_bar_width: 290.0,
            right_bar_docked: true,
            right_bar_visible: true,
            bottom_panel_height: 200.0,
            bottom_panel_visible: true,
            active_bottom_tab: BottomPanelTab::ValenceProblems,
            toolbar_dock_location: DockLocation::SideBar,
            toolbar_float_pos: [60.0, 100.0],
            inspector_float_pos: [900.0, 100.0],
        }
    }
}

impl DockingLayout {
    /// Toggles the activity bar tab. If already active, toggles collapse.
    pub fn select_activity_tab(&mut self, tab: ActivityTab) {
        if self.active_activity_tab == Some(tab) {
            // Collapse or expand
            self.sidebar_visible = !self.sidebar_visible;
        } else {
            self.active_activity_tab = Some(tab);
            self.sidebar_visible = true;
        }
    }

    /// Reset layout to default VS Code layout
    pub fn reset_to_default(&mut self) {
        *self = Self::default();
    }
}
