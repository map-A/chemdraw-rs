use crate::chem::Element;
use crate::gui::i18n::Language;
use crate::gui::icons::render_tool_icon;
use crate::gui::tools::Tool;
use eframe::egui::{self, Color32, CornerRadius, RichText, Stroke, Vec2};

pub struct ToolbarResponse {
    pub selected_tool: Option<Tool>,
    pub selected_element: Option<Element>,
}

/// Renders the ChemDraw vertical drawing tools palette & chemical element palette
pub fn render_toolbar_content(
    ui: &mut egui::Ui,
    lang: Language,
    current_tool: Tool,
    active_element: Element,
) -> ToolbarResponse {
    let mut resp = ToolbarResponse {
        selected_tool: None,
        selected_element: None,
    };

    ui.vertical_centered(|ui| {
        ui.add_space(2.0);
        ui.label(RichText::new(lang.label_tools()).size(10.0).strong().weak());
        ui.add_space(2.0);

        // Dual column tool grid
        egui::Grid::new("chemdraw_tool_grid")
            .spacing([4.0, 4.0])
            .show(ui, |ui| {
                let tool_pairs = [
                    (Tool::MarqueeSelect, Tool::LassoSelect),
                    (Tool::Rotate3D, Tool::Eraser),
                    (Tool::SingleBond, Tool::DoubleBond),
                    (Tool::TripleBond, Tool::DativeBond),
                    (Tool::WedgeBond, Tool::HashBond),
                    (Tool::BoldBond, Tool::WavyBond),
                    (Tool::Text, Tool::ChargePlus),
                    (Tool::ChargeMinus, Tool::Radical),
                    (Tool::Cyclopropane, Tool::Cyclobutane),
                    (Tool::Cyclopentane, Tool::CyclohexaneRing),
                    (Tool::Cycloheptane, Tool::Cyclooctane),
                    (Tool::BenzeneRing, Tool::ChairCyclohexane),
                    (Tool::ReactionArrow, Tool::EquilibriumArrow),
                    (Tool::ResonanceArrow, Tool::CurvedArrow),
                    (Tool::Bracket, Tool::MarqueeSelect),
                ];

                for (t1, t2) in tool_pairs {
                    for t in [t1, t2] {
                        let sel = current_tool == t;
                        let (rect, click_resp) = ui.allocate_exact_size(Vec2::new(42.0, 26.0), egui::Sense::click());
                        let hovered = click_resp.hovered();
                        let bg_color = if sel {
                            Color32::from_rgb(0, 122, 255)
                        } else if hovered {
                            Color32::from_rgb(228, 236, 248)
                        } else {
                            Color32::from_rgb(248, 249, 251)
                        };
                        ui.painter().rect_filled(rect, CornerRadius::same(3), bg_color);
                        if !sel {
                            ui.painter().rect_stroke(
                                rect,
                                CornerRadius::same(3),
                                Stroke::new(1.0, Color32::from_rgb(215, 220, 228)),
                                egui::StrokeKind::Inside,
                            );
                        }
                        render_tool_icon(ui, rect, t, sel, hovered);
                        if click_resp.on_hover_text(t.name(lang)).clicked() {
                            resp.selected_tool = Some(t);
                        }
                    }
                    ui.end_row();
                }
            });

        ui.separator();
        ui.add_space(2.0);
        ui.label(RichText::new(lang.label_elements()).size(10.0).strong().weak());
        ui.add_space(2.0);

        // Element Grid (2 columns)
        egui::Grid::new("element_grid")
            .spacing([4.0, 3.0])
            .show(ui, |ui| {
                let elem_pairs = [
                    (Element::C, Element::H),
                    (Element::O, Element::N),
                    (Element::Cl, Element::F),
                    (Element::Br, Element::I),
                    (Element::S, Element::P),
                    (Element::B, Element::Si),
                ];

                for (e1, e2) in elem_pairs {
                    let sel1 = active_element == e1;
                    let (r1, g1, b1) = e1.cpk_color();
                    let btn1_text = RichText::new(e1.symbol())
                        .color(if sel1 { Color32::WHITE } else { Color32::from_rgb(r1, g1, b1) })
                        .strong();
                    if ui.add(egui::Button::new(btn1_text).selected(sel1).min_size(Vec2::new(42.0, 20.0))).clicked() {
                        resp.selected_element = Some(e1);
                    }

                    let sel2 = active_element == e2;
                    let (r2, g2, b2) = e2.cpk_color();
                    let btn2_text = RichText::new(e2.symbol())
                        .color(if sel2 { Color32::WHITE } else { Color32::from_rgb(r2, g2, b2) })
                        .strong();
                    if ui.add(egui::Button::new(btn2_text).selected(sel2).min_size(Vec2::new(42.0, 20.0))).clicked() {
                        resp.selected_element = Some(e2);
                    }
                    ui.end_row();
                }
            });
    });

    resp
}
