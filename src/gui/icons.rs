use crate::gui::tools::Tool;
use eframe::egui::{self, Color32, Image, ImageSource, Rect, Ui, Vec2};

/// Returns the embedded SVG ImageSource for the given ChemDraw tool.
/// All SVG files are stored in `assets/icons/*.svg` for easy editing in any vector editor.
pub fn tool_icon_source(tool: Tool) -> ImageSource<'static> {
    match tool {
        Tool::MarqueeSelect => egui::include_image!("../../assets/icons/select_marquee.svg"),
        Tool::LassoSelect => egui::include_image!("../../assets/icons/select_lasso.svg"),
        Tool::Rotate3D => egui::include_image!("../../assets/icons/rotate_3d.svg"),
        Tool::Eraser => egui::include_image!("../../assets/icons/eraser.svg"),
        Tool::Text => egui::include_image!("../../assets/icons/text.svg"),
        Tool::SingleBond => egui::include_image!("../../assets/icons/bond_single.svg"),
        Tool::DoubleBond => egui::include_image!("../../assets/icons/bond_double.svg"),
        Tool::TripleBond => egui::include_image!("../../assets/icons/bond_triple.svg"),
        Tool::WedgeBond => egui::include_image!("../../assets/icons/bond_wedge.svg"),
        Tool::HashBond => egui::include_image!("../../assets/icons/bond_hash.svg"),
        Tool::BoldBond => egui::include_image!("../../assets/icons/bond_bold.svg"),
        Tool::WavyBond => egui::include_image!("../../assets/icons/bond_wavy.svg"),
        Tool::DativeBond => egui::include_image!("../../assets/icons/bond_dative.svg"),
        Tool::Cyclopropane => egui::include_image!("../../assets/icons/ring_cyclopropane.svg"),
        Tool::Cyclobutane => egui::include_image!("../../assets/icons/ring_cyclobutane.svg"),
        Tool::Cyclopentane => egui::include_image!("../../assets/icons/ring_cyclopentane.svg"),
        Tool::CyclohexaneRing => egui::include_image!("../../assets/icons/ring_cyclohexane.svg"),
        Tool::Cycloheptane => egui::include_image!("../../assets/icons/ring_cycloheptane.svg"),
        Tool::Cyclooctane => egui::include_image!("../../assets/icons/ring_cyclooctane.svg"),
        Tool::BenzeneRing => egui::include_image!("../../assets/icons/ring_benzene.svg"),
        Tool::ChairCyclohexane => egui::include_image!("../../assets/icons/ring_chair.svg"),
        Tool::ReactionArrow => egui::include_image!("../../assets/icons/arrow_reaction.svg"),
        Tool::EquilibriumArrow => egui::include_image!("../../assets/icons/arrow_equilibrium.svg"),
        Tool::ResonanceArrow => egui::include_image!("../../assets/icons/arrow_resonance.svg"),
        Tool::CurvedArrow => egui::include_image!("../../assets/icons/arrow_curved.svg"),
        Tool::Bracket => egui::include_image!("../../assets/icons/bracket.svg"),
        Tool::ChargePlus => egui::include_image!("../../assets/icons/charge_plus.svg"),
        Tool::ChargeMinus => egui::include_image!("../../assets/icons/charge_minus.svg"),
        Tool::Radical => egui::include_image!("../../assets/icons/radical.svg"),
    }
}

/// Render the SVG tool icon into the target rect with state tinting.
pub fn render_tool_icon(ui: &mut Ui, rect: Rect, tool: Tool, is_selected: bool, _is_hovered: bool) {
    let tint = if is_selected {
        Color32::WHITE
    } else {
        Color32::from_rgb(45, 52, 65)
    };
    let icon_size = Vec2::splat(18.0);
    let icon_rect = Rect::from_center_size(rect.center(), icon_size);
    Image::new(tool_icon_source(tool))
        .tint(tint)
        .paint_at(ui, icon_rect);
}
