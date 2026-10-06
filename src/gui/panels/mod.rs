pub mod inspector_panel;
pub mod status_bar;
pub mod tab_bar;
pub mod toolbar_panel;

pub use inspector_panel::{render_inspector_content, InspectorActions, InspectorData};
pub use status_bar::render_status_bar;
pub use tab_bar::{render_tab_bar, TabBarResponse};
pub use toolbar_panel::{render_toolbar_content, ToolbarResponse};
