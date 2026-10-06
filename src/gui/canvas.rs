use crate::chem::{BondType, ChemicalStyle, Element, Molecule, SpatialGrid2D};
use crate::gui::tools::Tool;
use eframe::egui::{
    self, Color32, CornerRadius, FontId, Pos2, Rect, Response, Stroke, Ui, Vec2,
};
use std::collections::{HashMap, HashSet};

pub struct CanvasState {
    pub pan: Vec2,
    pub zoom: f32,
    pub selected_atoms: HashSet<usize>,
    pub selected_bonds: HashSet<usize>,
    pub hovered_atom: Option<usize>,
    pub hovered_bond: Option<usize>,
    pub marquee_start: Option<Pos2>,
    pub marquee_current: Option<Pos2>,
    pub drag_last_pos: Option<Pos2>,
    pub is_dragging_selection: bool,
    pub drag_start_atom: Option<usize>,
    pub current_drag_pos: Option<Pos2>,
    pub active_element: Element,
    pub snap_to_angle: bool,
    pub standard_bond_length: f32,
    pub show_grid: bool,
    pub visible_atoms: usize,
    pub visible_bonds: usize,
    pub spatial_grid: Option<SpatialGrid2D>,
    pub cached_valence_map: HashMap<usize, u8>,
    pub cache_valid: bool,
    pub page_bounds: Option<[f32; 2]>,
    pub show_page_boundary: bool,
    pub drag_start_world: Option<Pos2>,
}

impl Default for CanvasState {
    fn default() -> Self {
        Self {
            pan: Vec2::ZERO,
            zoom: 1.0,
            selected_atoms: HashSet::new(),
            selected_bonds: HashSet::new(),
            hovered_atom: None,
            hovered_bond: None,
            marquee_start: None,
            marquee_current: None,
            drag_last_pos: None,
            is_dragging_selection: false,
            drag_start_atom: None,
            current_drag_pos: None,
            active_element: Element::C,
            snap_to_angle: true,
            standard_bond_length: 45.0,
            show_grid: true,
            visible_atoms: 0,
            visible_bonds: 0,
            spatial_grid: None,
            cached_valence_map: HashMap::new(),
            cache_valid: false,
            page_bounds: None,
            show_page_boundary: false,
            drag_start_world: None,
        }
    }
}

impl CanvasState {
    pub fn invalidate_cache(&mut self) {
        self.spatial_grid = None;
        self.cached_valence_map.clear();
        self.cache_valid = false;
    }
    pub fn clear_selection(&mut self) {
        self.selected_atoms.clear();
        self.selected_bonds.clear();
    }

    pub fn select_all(&mut self, mol: &Molecule) {
        self.selected_atoms = mol.atoms.iter().map(|a| a.id).collect();
        self.selected_bonds = mol.bonds.iter().map(|b| b.id).collect();
    }

    pub fn has_selection(&self) -> bool {
        !self.selected_atoms.is_empty() || !self.selected_bonds.is_empty()
    }

    pub fn is_atom_selected(&self, id: usize) -> bool {
        self.selected_atoms.contains(&id)
    }

    pub fn is_bond_selected(&self, id: usize) -> bool {
        self.selected_bonds.contains(&id)
    }

    pub fn world_to_screen(&self, world: Pos2, canvas_rect: Rect) -> Pos2 {
        canvas_rect.min + self.pan + (world.to_vec2() * self.zoom)
    }

    pub fn screen_to_world(&self, screen: Pos2, canvas_rect: Rect) -> Pos2 {
        let rel = screen - canvas_rect.min - self.pan;
        Pos2::new(rel.x / self.zoom, rel.y / self.zoom)
    }

    pub fn zoom_at(&mut self, factor: f32, center_screen: Pos2, canvas_rect: Rect) {
        let old_zoom = self.zoom;
        let new_zoom = (self.zoom * factor).clamp(0.05, 50.0);
        if (new_zoom - old_zoom).abs() < 1e-5 {
            return;
        }
        let world_focus = self.screen_to_world(center_screen, canvas_rect);
        self.zoom = new_zoom;
        self.pan = center_screen - canvas_rect.min - (world_focus.to_vec2() * new_zoom);
    }

    pub fn fit_to_view(&mut self, mol: &Molecule, canvas_rect: Rect) {
        if mol.atoms.is_empty() {
            self.zoom = 1.0;
            self.pan = Vec2::ZERO;
            return;
        }
        let mut min_x = f32::INFINITY;
        let mut max_x = f32::NEG_INFINITY;
        let mut min_y = f32::INFINITY;
        let mut max_y = f32::NEG_INFINITY;
        for a in &mol.atoms {
            min_x = min_x.min(a.pos[0]);
            max_x = max_x.max(a.pos[0]);
            min_y = min_y.min(a.pos[1]);
            max_y = max_y.max(a.pos[1]);
        }
        let padding = 140.0;
        let w = (max_x - min_x + padding).max(180.0);
        let h = (max_y - min_y + padding).max(180.0);
        let size = canvas_rect.size();
        let scale_x = (size.x * 0.8) / w;
        let scale_y = (size.y * 0.8) / h;
        let new_zoom = scale_x.min(scale_y).clamp(0.4, 2.5);
        let world_center = Pos2::new((min_x + max_x) * 0.5, (min_y + max_y) * 0.5);
        let screen_center = canvas_rect.center();
        self.zoom = new_zoom;
        self.pan = screen_center - canvas_rect.min - (world_center.to_vec2() * new_zoom);
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum CanvasContextAction {
    Cut,
    Copy,
    CopyAsSmiles,
    CopyAsCdxml,
    CopyAsMdl,
    CopyAsSvg,
    Paste,
    PasteSpecialCdxml,
    PasteSpecialMdl,
    PasteSpecialSmiles,
    Delete,
    SelectAll,
    ZoomToFit,
    RotateClockwise,
    RotateCounterClockwise,
    FlipHorizontal,
    FlipVertical,
    CleanUp2D,
    InsertBenzene,
    InsertEthanol,
    InsertAspirin,
    ViewProperties,
    ClearCanvas,
}

pub struct CanvasResponse {
    pub response: Response,
    pub context_action: Option<CanvasContextAction>,
}

pub fn render_canvas(
    ui: &mut Ui,
    mol: &mut Molecule,
    state: &mut CanvasState,
    current_tool: Tool,
    style: &ChemicalStyle,
    on_edit: &mut impl FnMut(crate::gui::history::DeltaEdit),
) -> CanvasResponse {
    let (rect, response) = ui.allocate_exact_size(ui.available_size(), egui::Sense::click_and_drag());
    let mut context_action = None;
    let painter = ui.painter_at(rect);

    let mouse_pos = response.hover_pos();
    let is_pan_space = ui.ctx().input(|i| i.key_down(egui::Key::Space));
    let is_middle_drag = response.dragged_by(egui::PointerButton::Middle);
    let is_space_drag = is_pan_space && response.dragged_by(egui::PointerButton::Primary);

    // 1. Pan & Zoom Canvas Camera (Virtuoso / Photoshop layout paradigm)
    if is_middle_drag || is_space_drag {
        state.pan += response.drag_delta();
        ui.ctx().set_cursor_icon(egui::CursorIcon::Grabbing);
    } else if is_pan_space {
        ui.ctx().set_cursor_icon(egui::CursorIcon::Grab);
    }

    let scroll = ui.ctx().input(|i| i.smooth_scroll_delta);
    let zoom_delta = ui.ctx().input(|i| i.zoom_delta());
    let is_shift = ui.ctx().input(|i| i.modifiers.shift);

    // Virtuoso & Photoshop style: Direct mouse wheel zooms into/out of mouse cursor
    if zoom_delta != 1.0 {
        let pointer = mouse_pos.unwrap_or_else(|| rect.center());
        state.zoom_at(zoom_delta, pointer, rect);
    } else if is_shift && (scroll.x != 0.0 || scroll.y != 0.0) {
        // Shift + Wheel: horizontal pan
        state.pan.x += scroll.y + scroll.x;
    } else if scroll.y != 0.0 && response.hovered() {
        // Direct wheel over canvas zooms smoothly anchored strictly at cursor position
        let factor = (scroll.y * 0.003).exp().clamp(0.5, 2.0);
        let pointer = mouse_pos.unwrap_or_else(|| rect.center());
        state.zoom_at(factor, pointer, rect);
    } else if scroll.x != 0.0 && response.hovered() {
        state.pan.x += scroll.x;
    }

    // 2. Draw Background & Scaled ChemDraw Grid
    painter.rect_filled(rect, CornerRadius::ZERO, Color32::from_rgb(255, 255, 255));
    if state.show_grid {
        let base_grid = 20.0;
        let grid_size = base_grid * state.zoom;
        let stroke = Stroke::new(0.5, Color32::from_rgb(240, 240, 243));

        if grid_size > 8.0 {
            let offset_x = (rect.left() + state.pan.x) % grid_size;
            let mut x = rect.left() + offset_x;
            while x > rect.left() {
                x -= grid_size;
            }
            while x < rect.right() {
                if x >= rect.left() {
                    painter.line_segment([Pos2::new(x, rect.top()), Pos2::new(x, rect.bottom())], stroke);
                }
                x += grid_size;
            }

            let offset_y = (rect.top() + state.pan.y) % grid_size;
            let mut y = rect.top() + offset_y;
            while y > rect.top() {
                y -= grid_size;
            }
            while y < rect.bottom() {
                if y >= rect.top() {
                    painter.line_segment([Pos2::new(rect.left(), y), Pos2::new(rect.right(), y)], stroke);
                }
                y += grid_size;
            }
        }
    }

    // 2.1 Draw Page Setup Boundary
    if state.show_page_boundary {
        if let Some([pw, ph]) = state.page_bounds {
            let p_min = state.world_to_screen(Pos2::new(0.0, 0.0), rect);
            let p_max = state.world_to_screen(Pos2::new(pw, ph), rect);
            let page_rect = egui::Rect::from_min_max(p_min, p_max);
            let shadow_rect = page_rect.translate(Vec2::new(3.0, 3.0));
            painter.rect_filled(shadow_rect, CornerRadius::ZERO, Color32::from_rgba_premultiplied(0, 0, 0, 15));
            painter.rect_stroke(page_rect, CornerRadius::ZERO, Stroke::new(1.0, Color32::from_rgb(180, 195, 215)), egui::StrokeKind::Outside);
        }
    }

    // Ensure spatial grid and valence map cache are valid
    if !state.cache_valid || state.spatial_grid.is_none() {
        state.spatial_grid = Some(SpatialGrid2D::build(&mol.atoms, &mol.bonds, 40.0));
        state.cached_valence_map = mol.compute_valence_map();
        state.cache_valid = true;
    }

    let world_mouse = mouse_pos.map(|p| state.screen_to_world(p, rect));
    let atom_snap_radius = 16.0 / state.zoom;
    let bond_hit_threshold = 8.0 / state.zoom;

    // Detect hover in world coordinates with O(1) spatial query
    state.hovered_atom = None;
    state.hovered_bond = None;

    if !is_pan_space && !is_middle_drag {
        if let Some(pos) = world_mouse {
            let hit_atom = if let Some(grid) = &state.spatial_grid {
                grid.find_atom_at([pos.x, pos.y], atom_snap_radius, &mol.atoms)
            } else {
                mol.find_atom_at([pos.x, pos.y], atom_snap_radius)
            };
            let hit_bond = if hit_atom.is_none() {
                if let Some(grid) = &state.spatial_grid {
                    grid.find_bond_at([pos.x, pos.y], bond_hit_threshold, &mol.bonds, |id| mol.get_atom(id).map(|a| a.pos))
                } else {
                    mol.find_bond_at([pos.x, pos.y], bond_hit_threshold)
                }
            } else {
                None
            };
            state.hovered_atom = hit_atom;
            state.hovered_bond = hit_bond;
        }
    }

    let shift_held = ui.input(|i| i.modifiers.shift || i.modifiers.command || i.modifiers.ctrl);

    // 3. Handle Interactions (only when not panning)
    if !is_pan_space && !is_middle_drag {
        if response.drag_started() {
            if let Some(pos) = world_mouse {
                let clicked_atom = if let Some(grid) = &state.spatial_grid {
                    grid.find_atom_at([pos.x, pos.y], atom_snap_radius, &mol.atoms)
                } else {
                    mol.find_atom_at([pos.x, pos.y], atom_snap_radius)
                };
                let clicked_bond = if clicked_atom.is_none() {
                    if let Some(grid) = &state.spatial_grid {
                        grid.find_bond_at([pos.x, pos.y], bond_hit_threshold, &mol.bonds, |id| mol.get_atom(id).map(|a| a.pos))
                    } else {
                        mol.find_bond_at([pos.x, pos.y], bond_hit_threshold)
                    }
                } else {
                    None
                };

                match current_tool {
                    Tool::MarqueeSelect | Tool::LassoSelect => {
                        if let Some(atom_id) = clicked_atom {
                            if !state.selected_atoms.contains(&atom_id) {
                                if !shift_held {
                                    state.clear_selection();
                                }
                                state.selected_atoms.insert(atom_id);
                            }
                            state.drag_last_pos = Some(pos);
                            state.drag_start_world = Some(pos);
                            state.is_dragging_selection = true;
                        } else if let Some(bond_id) = clicked_bond {
                            if !state.selected_bonds.contains(&bond_id) {
                                if !shift_held {
                                    state.clear_selection();
                                }
                                state.selected_bonds.insert(bond_id);
                            }
                            state.drag_last_pos = Some(pos);
                            state.drag_start_world = Some(pos);
                            state.is_dragging_selection = true;
                        } else {
                            if !shift_held {
                                state.clear_selection();
                            }
                            state.marquee_start = Some(pos);
                            state.marquee_current = Some(pos);
                            state.is_dragging_selection = false;
                        }
                    }
                    Tool::SingleBond
                    | Tool::DoubleBond
                    | Tool::TripleBond
                    | Tool::WedgeBond
                    | Tool::HashBond
                    | Tool::BoldBond
                    | Tool::WavyBond
                    | Tool::DativeBond => {
                        if let Some(atom_id) = clicked_atom {
                            state.drag_start_atom = Some(atom_id);
                            state.current_drag_pos = Some(pos);
                        } else {
                            let new_id = mol.add_atom(state.active_element, [pos.x, pos.y]);
                            state.invalidate_cache();
                            state.drag_start_atom = Some(new_id);
                            state.current_drag_pos = Some(pos);
                            if let Some(atom) = mol.get_atom(new_id).cloned() {
                                on_edit(crate::gui::history::DeltaEdit::AddAtom { atom });
                            }
                        }
                    }
                    _ => {}
                }
            }
        }

        if response.dragged() {
            if let Some(pos) = world_mouse {
                match current_tool {
                    Tool::MarqueeSelect | Tool::LassoSelect => {
                        if state.marquee_start.is_some() {
                            state.marquee_current = Some(pos);
                        } else if let Some(last_p) = state.drag_last_pos {
                            let delta = [pos.x - last_p.x, pos.y - last_p.y];
                            if delta[0] != 0.0 || delta[1] != 0.0 {
                                let selected_ids: Vec<usize> = state.selected_atoms.iter().copied().collect();
                                mol.translate_atoms(&selected_ids, delta);
                                state.drag_last_pos = Some(pos);
                                state.is_dragging_selection = true;
                            }
                        }
                    }
                    Tool::SingleBond
                    | Tool::DoubleBond
                    | Tool::TripleBond
                    | Tool::WedgeBond
                    | Tool::HashBond
                    | Tool::BoldBond
                    | Tool::WavyBond
                    | Tool::DativeBond => {
                        state.current_drag_pos = Some(pos);
                    }
                    _ => {}
                }
            }
        }

        if response.drag_stopped() {
            match current_tool {
                Tool::MarqueeSelect | Tool::LassoSelect => {
                    if let (Some(p1), Some(p2)) = (state.marquee_start, state.marquee_current) {
                        let found_atoms = mol.find_atoms_in_rect([p1.x, p1.y], [p2.x, p2.y]);
                        let found_bonds = mol.find_bonds_for_atoms(&found_atoms);
                        for a in found_atoms {
                            state.selected_atoms.insert(a);
                        }
                        for b in found_bonds {
                            state.selected_bonds.insert(b);
                        }
                        state.marquee_start = None;
                        state.marquee_current = None;
                    } else if let (Some(start_p), Some(last_p)) = (state.drag_start_world, state.drag_last_pos) {
                        let total_delta = [last_p.x - start_p.x, last_p.y - start_p.y];
                        if (total_delta[0].abs() > 0.01 || total_delta[1].abs() > 0.01) && !state.selected_atoms.is_empty() {
                            let atom_ids: Vec<usize> = state.selected_atoms.iter().copied().collect();
                            on_edit(crate::gui::history::DeltaEdit::MoveAtoms {
                                atom_ids,
                                delta: total_delta,
                            });
                        }
                    }
                    state.drag_start_world = None;
                    state.drag_last_pos = None;
                    state.is_dragging_selection = false;
                }
                Tool::SingleBond
                | Tool::DoubleBond
                | Tool::TripleBond
                | Tool::WedgeBond
                | Tool::HashBond
                | Tool::BoldBond
                | Tool::WavyBond
                | Tool::DativeBond => {
                    if let (Some(start_id), Some(curr_pos)) = (state.drag_start_atom, state.current_drag_pos) {
                        let bond_type = current_tool.to_bond_type().unwrap_or(BondType::Single);
                        let target_atom = if let Some(grid) = &state.spatial_grid {
                            grid.find_atom_at([curr_pos.x, curr_pos.y], atom_snap_radius, &mol.atoms)
                        } else {
                            mol.find_atom_at([curr_pos.x, curr_pos.y], atom_snap_radius)
                        };

                        if let Some(target_id) = target_atom {
                            if target_id != start_id {
                                let bond_id = mol.add_bond(start_id, target_id, bond_type);
                                state.invalidate_cache();
                                if let Some(bid) = bond_id {
                                    if let Some(bond) = mol.get_bond(bid).cloned() {
                                        on_edit(crate::gui::history::DeltaEdit::AddBond { bond });
                                    }
                                }
                            }
                        } else {
                            let start_atom = mol.get_atom(start_id).cloned();
                            if let Some(start_atom) = start_atom {
                                let start_p = Pos2::new(start_atom.pos[0], start_atom.pos[1]);
                                let dir = curr_pos - start_p;
                                let len = dir.length();

                                if len > 10.0 {
                                    let final_pos = if state.snap_to_angle {
                                        let angle = dir.y.atan2(dir.x);
                                        let snap_unit = std::f32::consts::PI / 6.0;
                                        let snapped_angle = (angle / snap_unit).round() * snap_unit;
                                        let bond_len = style.bond_length;
                                        start_p + Vec2::new(snapped_angle.cos(), snapped_angle.sin()) * bond_len
                                    } else {
                                        curr_pos
                                    };

                                    let new_atom_id = mol.add_atom(state.active_element, [final_pos.x, final_pos.y]);
                                    let bond_id = mol.add_bond(start_id, new_atom_id, bond_type);
                                    state.invalidate_cache();
                                    let a_opt = mol.get_atom(new_atom_id).cloned();
                                    let b_opt = bond_id.and_then(|bid| mol.get_bond(bid).cloned());
                                    if let (Some(a), Some(b)) = (a_opt, b_opt) {
                                        on_edit(crate::gui::history::DeltaEdit::AddSubgraph {
                                            atoms: vec![a],
                                            bonds: vec![b],
                                        });
                                    }
                                }
                            }
                        }
                    }
                    state.drag_start_atom = None;
                    state.current_drag_pos = None;
                }
                _ => {}
            }
        }

        // Handle single clicks for tools
        if response.clicked() {
            if let Some(pos) = world_mouse {
                let clicked_atom = if let Some(grid) = &state.spatial_grid {
                    grid.find_atom_at([pos.x, pos.y], atom_snap_radius, &mol.atoms)
                } else {
                    mol.find_atom_at([pos.x, pos.y], atom_snap_radius)
                };
                let clicked_bond = if clicked_atom.is_none() {
                    if let Some(grid) = &state.spatial_grid {
                        grid.find_bond_at([pos.x, pos.y], bond_hit_threshold, &mol.bonds, |id| mol.get_atom(id).map(|a| a.pos))
                    } else {
                        mol.find_bond_at([pos.x, pos.y], bond_hit_threshold)
                    }
                } else {
                    None
                };

                match current_tool {
                    Tool::MarqueeSelect | Tool::LassoSelect => {
                        if let Some(atom_id) = clicked_atom {
                            if shift_held {
                                if state.selected_atoms.contains(&atom_id) {
                                    state.selected_atoms.remove(&atom_id);
                                } else {
                                    state.selected_atoms.insert(atom_id);
                                }
                            } else {
                                state.clear_selection();
                                state.selected_atoms.insert(atom_id);
                            }
                        } else if let Some(bond_id) = clicked_bond {
                            if shift_held {
                                if state.selected_bonds.contains(&bond_id) {
                                    state.selected_bonds.remove(&bond_id);
                                } else {
                                    state.selected_bonds.insert(bond_id);
                                }
                            } else {
                                state.clear_selection();
                                state.selected_bonds.insert(bond_id);
                            }
                        } else {
                            state.clear_selection();
                        }
                    }
                    Tool::Eraser => {
                        if let Some(atom_id) = state.hovered_atom {
                            let atom = mol.get_atom(atom_id).cloned();
                            let connected_bonds: Vec<crate::chem::Bond> = mol.bonds.iter().filter(|b| b.contains_atom(atom_id)).cloned().collect();
                            mol.remove_atom(atom_id);
                            state.hovered_atom = None;
                            state.selected_atoms.remove(&atom_id);
                            if let Some(atom) = atom {
                                on_edit(crate::gui::history::DeltaEdit::RemoveAtom { atom, connected_bonds });
                            }
                        } else if let Some(bond_id) = state.hovered_bond {
                            let bond = mol.get_bond(bond_id).cloned();
                            mol.remove_bond(bond_id);
                            state.hovered_bond = None;
                            state.selected_bonds.remove(&bond_id);
                            if let Some(bond) = bond {
                                on_edit(crate::gui::history::DeltaEdit::RemoveBond { bond });
                            }
                        }
                    }
                    Tool::Cyclopropane => {
                        let c_a = mol.atoms.len();
                        let c_b = mol.bonds.len();
                        let ids = mol.add_ring([pos.x, pos.y], 3, false, style.bond_length * 0.7);
                        state.clear_selection();
                        state.selected_atoms.extend(ids);
                        on_edit(crate::gui::history::DeltaEdit::AddSubgraph {
                            atoms: mol.atoms[c_a..].to_vec(),
                            bonds: mol.bonds[c_b..].to_vec(),
                        });
                    }
                    Tool::Cyclobutane => {
                        let c_a = mol.atoms.len();
                        let c_b = mol.bonds.len();
                        let ids = mol.add_ring([pos.x, pos.y], 4, false, style.bond_length * 0.75);
                        state.clear_selection();
                        state.selected_atoms.extend(ids);
                        on_edit(crate::gui::history::DeltaEdit::AddSubgraph {
                            atoms: mol.atoms[c_a..].to_vec(),
                            bonds: mol.bonds[c_b..].to_vec(),
                        });
                    }
                    Tool::Cyclopentane => {
                        let c_a = mol.atoms.len();
                        let c_b = mol.bonds.len();
                        let ids = mol.add_ring([pos.x, pos.y], 5, false, style.bond_length * 0.85);
                        state.clear_selection();
                        state.selected_atoms.extend(ids);
                        on_edit(crate::gui::history::DeltaEdit::AddSubgraph {
                            atoms: mol.atoms[c_a..].to_vec(),
                            bonds: mol.bonds[c_b..].to_vec(),
                        });
                    }
                    Tool::CyclohexaneRing => {
                        let c_a = mol.atoms.len();
                        let c_b = mol.bonds.len();
                        let ids = mol.add_ring([pos.x, pos.y], 6, false, style.bond_length);
                        state.clear_selection();
                        state.selected_atoms.extend(ids);
                        on_edit(crate::gui::history::DeltaEdit::AddSubgraph {
                            atoms: mol.atoms[c_a..].to_vec(),
                            bonds: mol.bonds[c_b..].to_vec(),
                        });
                    }
                    Tool::Cycloheptane => {
                        let c_a = mol.atoms.len();
                        let c_b = mol.bonds.len();
                        let ids = mol.add_ring([pos.x, pos.y], 7, false, style.bond_length * 1.05);
                        state.clear_selection();
                        state.selected_atoms.extend(ids);
                        on_edit(crate::gui::history::DeltaEdit::AddSubgraph {
                            atoms: mol.atoms[c_a..].to_vec(),
                            bonds: mol.bonds[c_b..].to_vec(),
                        });
                    }
                    Tool::Cyclooctane => {
                        let c_a = mol.atoms.len();
                        let c_b = mol.bonds.len();
                        let ids = mol.add_ring([pos.x, pos.y], 8, false, style.bond_length * 1.1);
                        state.clear_selection();
                        state.selected_atoms.extend(ids);
                        on_edit(crate::gui::history::DeltaEdit::AddSubgraph {
                            atoms: mol.atoms[c_a..].to_vec(),
                            bonds: mol.bonds[c_b..].to_vec(),
                        });
                    }
                    Tool::BenzeneRing => {
                        let c_a = mol.atoms.len();
                        let c_b = mol.bonds.len();
                        let ids = mol.add_ring([pos.x, pos.y], 6, true, style.bond_length);
                        state.clear_selection();
                        state.selected_atoms.extend(ids);
                        on_edit(crate::gui::history::DeltaEdit::AddSubgraph {
                            atoms: mol.atoms[c_a..].to_vec(),
                            bonds: mol.bonds[c_b..].to_vec(),
                        });
                    }
                    Tool::ChairCyclohexane => {
                        let c_a = mol.atoms.len();
                        let c_b = mol.bonds.len();
                        let ids = mol.add_ring([pos.x, pos.y], 6, false, style.bond_length);
                        state.clear_selection();
                        state.selected_atoms.extend(ids);
                        on_edit(crate::gui::history::DeltaEdit::AddSubgraph {
                            atoms: mol.atoms[c_a..].to_vec(),
                            bonds: mol.bonds[c_b..].to_vec(),
                        });
                    }
                    Tool::ChargePlus => {
                        if let Some(atom_id) = state.hovered_atom {
                            if let Some(atom) = mol.get_atom_mut(atom_id) {
                                let old_state = atom.clone();
                                atom.charge += 1;
                                let new_state = atom.clone();
                                on_edit(crate::gui::history::DeltaEdit::ModifyAtom {
                                    id: atom_id,
                                    old_state,
                                    new_state,
                                });
                            }
                        }
                    }
                    Tool::ChargeMinus => {
                        if let Some(atom_id) = state.hovered_atom {
                            if let Some(atom) = mol.get_atom_mut(atom_id) {
                                let old_state = atom.clone();
                                atom.charge -= 1;
                                let new_state = atom.clone();
                                on_edit(crate::gui::history::DeltaEdit::ModifyAtom {
                                    id: atom_id,
                                    old_state,
                                    new_state,
                                });
                            }
                        }
                    }
                    Tool::Text => {
                        if let Some(atom_id) = state.hovered_atom {
                            if let Some(atom) = mol.get_atom_mut(atom_id) {
                                if atom.element != state.active_element {
                                    let old_state = atom.clone();
                                    atom.element = state.active_element;
                                    let new_state = atom.clone();
                                    on_edit(crate::gui::history::DeltaEdit::ModifyAtom {
                                        id: atom_id,
                                        old_state,
                                        new_state,
                                    });
                                }
                            }
                        }
                    }
                    Tool::SingleBond
                    | Tool::DoubleBond
                    | Tool::TripleBond
                    | Tool::WedgeBond
                    | Tool::HashBond
                    | Tool::BoldBond
                    | Tool::WavyBond
                    | Tool::DativeBond => {
                        if let Some(bond_id) = state.hovered_bond {
                            if let Some(bond) = mol.bonds.iter_mut().find(|b| b.id == bond_id) {
                                if let Some(bt) = current_tool.to_bond_type() {
                                    let old_type = bond.bond_type;
                                    bond.bond_type = bt;
                                    on_edit(crate::gui::history::DeltaEdit::ModifyBond {
                                        id: bond_id,
                                        old_type,
                                        new_type: bt,
                                    });
                                }
                            }
                        } else if let Some(atom_id) = state.hovered_atom {
                            if let Some(atom) = mol.get_atom_mut(atom_id) {
                                if atom.element != state.active_element {
                                    let old_state = atom.clone();
                                    atom.element = state.active_element;
                                    let new_state = atom.clone();
                                    on_edit(crate::gui::history::DeltaEdit::ModifyAtom {
                                        id: atom_id,
                                        old_state,
                                        new_state,
                                    });
                                }
                            }
                        }
                    }
                    _ => {}
                }
            }
        }
    }

    // Viewport Frustum Culling in World Space
    state.visible_atoms = 0;
    state.visible_bonds = 0;
    let culling_margin = (60.0 / state.zoom).max(40.0);
    let world_p1 = state.screen_to_world(rect.min, rect);
    let world_p2 = state.screen_to_world(rect.max, rect);
    let view_min_x = world_p1.x.min(world_p2.x) - culling_margin;
    let view_max_x = world_p1.x.max(world_p2.x) + culling_margin;
    let view_min_y = world_p1.y.min(world_p2.y) - culling_margin;
    let view_max_y = world_p1.y.max(world_p2.y) + culling_margin;

    // 4. Render Bonds (with Frustum Culling)
    for bond in &mol.bonds {
        let a = match mol.get_atom(bond.source) {
            Some(a) => a,
            None => continue,
        };
        let b = match mol.get_atom(bond.target) {
            Some(b) => b,
            None => continue,
        };

        // Fast AABB Frustum Culling
        let b_min_x = a.pos[0].min(b.pos[0]);
        let b_max_x = a.pos[0].max(b.pos[0]);
        let b_min_y = a.pos[1].min(b.pos[1]);
        let b_max_y = a.pos[1].max(b.pos[1]);
        if b_max_x < view_min_x || b_min_x > view_max_x || b_max_y < view_min_y || b_min_y > view_max_y {
            continue;
        }
        state.visible_bonds += 1;

        let p1 = state.world_to_screen(Pos2::new(a.pos[0], a.pos[1]), rect);
        let p2 = state.world_to_screen(Pos2::new(b.pos[0], b.pos[1]), rect);
        let is_selected = state.is_bond_selected(bond.id);
        let is_hovered = state.hovered_bond == Some(bond.id);

        let color = if is_selected {
            Color32::from_rgb(0, 122, 255)
        } else if is_hovered {
            Color32::from_rgb(46, 204, 113)
        } else {
            Color32::from_rgb(30, 30, 30)
        };

        draw_bond(&painter, p1, p2, bond.bond_type, color, style, state.zoom);
    }

    // 5. Render Ghost Bond Preview while dragging
    if let (Some(start_id), Some(curr_pos)) = (state.drag_start_atom, state.current_drag_pos) {
        if let Some(start_atom) = mol.get_atom(start_id) {
            let start_world = Pos2::new(start_atom.pos[0], start_atom.pos[1]);
            let p1 = state.world_to_screen(start_world, rect);
            let target_world = if let Some(target_id) = state.hovered_atom {
                if let Some(target_atom) = mol.get_atom(target_id) {
                    Pos2::new(target_atom.pos[0], target_atom.pos[1])
                } else {
                    curr_pos
                }
            } else if state.snap_to_angle {
                let dir = curr_pos - start_world;
                let angle = dir.y.atan2(dir.x);
                let snap_unit = std::f32::consts::PI / 6.0;
                let snapped_angle = (angle / snap_unit).round() * snap_unit;
                start_world + Vec2::new(snapped_angle.cos(), snapped_angle.sin()) * style.bond_length
            } else {
                curr_pos
            };
            let p2 = state.world_to_screen(target_world, rect);

            let preview_type = current_tool.to_bond_type().unwrap_or(BondType::Single);
            draw_bond(&painter, p1, p2, preview_type, Color32::from_rgba_unmultiplied(46, 204, 113, 180), style, state.zoom);
            painter.circle_stroke(p2, 6.0 * state.zoom, Stroke::new(1.5, Color32::from_rgb(46, 204, 113)));
        }
    }

    // 6. Render Atoms (with Frustum Culling, O(1) Valence Map, and Level-of-Detail)
    let valence_map = &state.cached_valence_map;
    let effective_font_size = style.atom_font_size * state.zoom;
    let lod_macro = effective_font_size < 2.5;
    let lod_skip_text = effective_font_size < 6.5;

    for atom in &mol.atoms {
        if atom.pos[0] < view_min_x || atom.pos[0] > view_max_x || atom.pos[1] < view_min_y || atom.pos[1] > view_max_y {
            continue;
        }
        state.visible_atoms += 1;

        let is_selected = state.is_atom_selected(atom.id);
        let is_hovered = state.hovered_atom == Some(atom.id);
        let valence_used = valence_map.get(&atom.id).copied().unwrap_or(0);
        let is_exceeded = mol.is_valence_exceeded_cached(atom, valence_used);

        // Macro LOD: when zoomed far out, skip standard unselected atoms to maximize frame rate
        if lod_macro && !is_selected && !is_hovered && !is_exceeded {
            continue;
        }

        let p = state.world_to_screen(Pos2::new(atom.pos[0], atom.pos[1]), rect);
        let is_carbon = atom.element == Element::C;
        let scaled_margin = style.atom_label_margin * state.zoom;

        // Valence warning halo
        if is_exceeded {
            painter.circle_stroke(
                p,
                scaled_margin + 3.0 * state.zoom,
                Stroke::new(2.5 * state.zoom, Color32::from_rgb(235, 87, 87)),
            );
        }

        // Selection / hover indicator
        if is_selected {
            painter.circle_stroke(
                p,
                scaled_margin + 2.0 * state.zoom,
                Stroke::new(2.0 * state.zoom, Color32::from_rgb(0, 122, 255)),
            );
        } else if is_hovered {
            painter.circle_stroke(
                p,
                scaled_margin + 1.0 * state.zoom,
                Stroke::new(1.5 * state.zoom, Color32::from_rgb(46, 204, 113)),
            );
        }

        if is_carbon && valence_used > 0 && !is_selected && !is_hovered && !is_exceeded && !style.show_terminal_carbons {
            painter.circle_filled(p, (2.0 * state.zoom).clamp(1.0, 3.0), Color32::from_rgb(40, 40, 40));
        } else if lod_skip_text && !is_selected && !is_hovered {
            let (r, g, b) = atom.element.cpk_color();
            let dot_radius = (scaled_margin * 0.75).clamp(2.0, 5.0);
            painter.circle_filled(p, dot_radius, Color32::from_rgb(r, g, b));
        } else {
            painter.circle_filled(p, scaled_margin, Color32::from_rgb(255, 255, 255));

            let (r, g, b) = atom.element.cpk_color();
            let text_color = Color32::from_rgb(r, g, b);

            let implicit_h = mol.implicit_hydrogens_cached(atom, valence_used);
            let label = if implicit_h > 1 {
                format!("{}H{}", atom.element.symbol(), implicit_h)
            } else if implicit_h == 1 {
                format!("{}H", atom.element.symbol())
            } else {
                atom.element.symbol().to_string()
            };

            painter.text(
                p,
                egui::Align2::CENTER_CENTER,
                label,
                FontId::proportional((style.atom_font_size * state.zoom).max(6.0)),
                text_color,
            );
        }
    }

    // 7. Render Marquee Box (if active)
    if let (Some(p1), Some(p2)) = (state.marquee_start, state.marquee_current) {
        let scr_p1 = state.world_to_screen(p1, rect);
        let scr_p2 = state.world_to_screen(p2, rect);
        let box_rect = Rect::from_two_pos(scr_p1, scr_p2);
        painter.rect_filled(box_rect, CornerRadius::ZERO, Color32::from_rgba_unmultiplied(0, 122, 255, 25));
        painter.rect_stroke(
            box_rect,
            CornerRadius::ZERO,
            Stroke::new(1.2, Color32::from_rgb(0, 122, 255)),
            egui::StrokeKind::Middle,
        );
    }

    // 8. On-Canvas Viewport HUD (Zoom & Fit to View Pill)
    let hud_size = Vec2::new(196.0, 32.0);
    let hud_rect = Rect::from_min_size(
        Pos2::new(rect.right() - hud_size.x - 12.0, rect.bottom() - hud_size.y - 12.0),
        hud_size,
    );

    painter.rect_filled(
        hud_rect,
        CornerRadius::same(6),
        Color32::from_rgba_unmultiplied(255, 255, 255, 220),
    );
    painter.rect_stroke(
        hud_rect,
        CornerRadius::same(6),
        Stroke::new(1.0, Color32::from_rgb(215, 220, 230)),
        egui::StrokeKind::Inside,
    );

    let mut hud_ui = ui.new_child(
        egui::UiBuilder::new()
            .max_rect(hud_rect)
            .layout(egui::Layout::left_to_right(egui::Align::Center)),
    );
    hud_ui.add_space(4.0);
    if hud_ui.small_button("－").on_hover_text("缩小视图 (Ctrl+-)").clicked() {
        state.zoom_at(0.85, rect.center(), rect);
    }
    if hud_ui
        .small_button(format!("{:.0}%", state.zoom * 100.0))
        .on_hover_text("重置缩放为 100% (Ctrl+1)")
        .clicked()
    {
        state.zoom_at(1.0 / state.zoom, rect.center(), rect);
    }
    if hud_ui.small_button("＋").on_hover_text("放大视图 (Ctrl++)").clicked() {
        state.zoom_at(1.18, rect.center(), rect);
    }
    hud_ui.separator();
    if hud_ui
        .small_button("⛶ 居中")
        .on_hover_text("将分子对齐居中至最佳视野 (Ctrl+0 / F)")
        .clicked()
    {
        state.fit_to_view(mol, rect);
    }

    // Canvas Right-Click Context Menu
    let has_selection = state.has_selection();
    response.context_menu(|ui| {
        ui.label(egui::RichText::new("🎨 化学画布快捷菜单 (Canvas)").strong());
        ui.separator();

        if has_selection {
            if ui.button("✂️ 剪切所选 (Cut, Ctrl+X)").clicked() {
                context_action = Some(CanvasContextAction::Cut);
                ui.close();
            }
            if ui.button("📋 复制所选 (Copy, Ctrl+C)").clicked() {
                context_action = Some(CanvasContextAction::Copy);
                ui.close();
            }
            ui.menu_button("🧪 按格式复制 (Copy As)...", |ui| {
                if ui.button("SMILES 紧凑表达式...").clicked() {
                    context_action = Some(CanvasContextAction::CopyAsSmiles);
                    ui.close();
                }
                if ui.button("ChemDraw CDXML 文本...").clicked() {
                    context_action = Some(CanvasContextAction::CopyAsCdxml);
                    ui.close();
                }
                if ui.button("MDL Molfile (V2000)...").clicked() {
                    context_action = Some(CanvasContextAction::CopyAsMdl);
                    ui.close();
                }
                if ui.button("SVG 矢量图...").clicked() {
                    context_action = Some(CanvasContextAction::CopyAsSvg);
                    ui.close();
                }
            });
            if ui.button("🗑️ 删除所选 (Delete, Del)").clicked() {
                context_action = Some(CanvasContextAction::Delete);
                ui.close();
            }
            ui.separator();
            ui.menu_button("🔄 几何变换 (Transform)...", |ui| {
                if ui.button("顺时针旋转 90° (CW)").clicked() {
                    context_action = Some(CanvasContextAction::RotateClockwise);
                    ui.close();
                }
                if ui.button("逆时针旋转 90° (CCW)").clicked() {
                    context_action = Some(CanvasContextAction::RotateCounterClockwise);
                    ui.close();
                }
                if ui.button("水平镜像翻转 (Flip H)").clicked() {
                    context_action = Some(CanvasContextAction::FlipHorizontal);
                    ui.close();
                }
                if ui.button("垂直镜像翻转 (Flip V)").clicked() {
                    context_action = Some(CanvasContextAction::FlipVertical);
                    ui.close();
                }
            });
            if ui.button("✨ 结构整理与美化 (Clean Up 2D)").clicked() {
                context_action = Some(CanvasContextAction::CleanUp2D);
                ui.close();
            }
            if ui.button("📊 化学计量学属性 (Properties...)").clicked() {
                context_action = Some(CanvasContextAction::ViewProperties);
                ui.close();
            }
        } else {
            if ui.button("📋 粘贴 (Paste, Ctrl+V)").clicked() {
                context_action = Some(CanvasContextAction::Paste);
                ui.close();
            }
            ui.menu_button("📥 特殊格式粘贴 (Paste Special)...", |ui| {
                if ui.button("粘贴 CDXML 文本...").clicked() {
                    context_action = Some(CanvasContextAction::PasteSpecialCdxml);
                    ui.close();
                }
                if ui.button("粘贴 MDL Molfile...").clicked() {
                    context_action = Some(CanvasContextAction::PasteSpecialMdl);
                    ui.close();
                }
                if ui.button("粘贴 SMILES 文本...").clicked() {
                    context_action = Some(CanvasContextAction::PasteSpecialSmiles);
                    ui.close();
                }
            });
            ui.separator();
            if ui.button("📐 全选画布内容 (Select All, Ctrl+A)").clicked() {
                context_action = Some(CanvasContextAction::SelectAll);
                ui.close();
            }
            if ui.button("🔍 自适应最佳视野 (Zoom to Fit, F)").clicked() {
                context_action = Some(CanvasContextAction::ZoomToFit);
                ui.close();
            }
            ui.separator();
            ui.menu_button("🧪 快捷插入常用分子模板...", |ui| {
                if ui.button("苯环 (Benzene)").clicked() {
                    context_action = Some(CanvasContextAction::InsertBenzene);
                    ui.close();
                }
                if ui.button("乙醇 (Ethanol)").clicked() {
                    context_action = Some(CanvasContextAction::InsertEthanol);
                    ui.close();
                }
                if ui.button("阿司匹林 (Aspirin)").clicked() {
                    context_action = Some(CanvasContextAction::InsertAspirin);
                    ui.close();
                }
            });
            ui.separator();
            if ui.button("🧹 清空当前画布 (Clear Canvas)").clicked() {
                context_action = Some(CanvasContextAction::ClearCanvas);
                ui.close();
            }
        }
    });

    CanvasResponse {
        response,
        context_action,
    }
}

/// Draw chemical bond with ChemDraw styling and zoom support
fn draw_bond(
    painter: &egui::Painter,
    p1: Pos2,
    p2: Pos2,
    bond_type: BondType,
    color: Color32,
    style: &ChemicalStyle,
    zoom: f32,
) {
    let dir = p2 - p1;
    let len = dir.length();
    if len < 0.1 {
        return;
    }
    let norm = dir / len;
    let perp = Vec2::new(-norm.y, norm.x);

    let stroke_width = (style.bond_stroke_width * zoom).max(0.5);
    let base_stroke = Stroke::new(stroke_width, color);

    // Level-of-Detail fast-path: when zoomed far out, draw single lines for all bonds
    if zoom < 0.15 {
        painter.line_segment([p1, p2], base_stroke);
        return;
    }

    match bond_type {
        BondType::Single => {
            painter.line_segment([p1, p2], base_stroke);
        }
        BondType::Double => {
            let offset = perp * (style.double_bond_spacing * zoom * 0.5);
            painter.line_segment([p1 + offset, p2 + offset], base_stroke);
            painter.line_segment([p1 - offset, p2 - offset], base_stroke);
        }
        BondType::Triple => {
            let offset = perp * (style.double_bond_spacing * zoom * 0.8);
            painter.line_segment([p1, p2], base_stroke);
            painter.line_segment([p1 + offset, p2 + offset], Stroke::new(stroke_width * 0.9, color));
            painter.line_segment([p1 - offset, p2 - offset], Stroke::new(stroke_width * 0.9, color));
        }
        BondType::Wedge => {
            let width = style.bold_width * zoom * 0.8;
            let w1 = p2 + perp * width;
            let w2 = p2 - perp * width;
            let points = vec![p1, w1, w2];
            painter.add(egui::Shape::convex_polygon(points, color, Stroke::NONE));
        }
        BondType::Hash => {
            let steps = 8;
            for i in 1..=steps {
                let t = i as f32 / steps as f32;
                let mid = p1 + dir * t;
                let half_w = t * (style.bold_width * zoom * 0.8);
                let r1 = mid + perp * half_w;
                let r2 = mid - perp * half_w;
                painter.line_segment([r1, r2], Stroke::new(stroke_width, color));
            }
        }
        BondType::Aromatic => {
            let offset = perp * (style.double_bond_spacing * zoom * 0.5);
            painter.line_segment([p1 + offset, p2 + offset], base_stroke);
            let steps = 6;
            for i in 0..steps {
                if i % 2 == 0 {
                    let t1 = i as f32 / steps as f32;
                    let t2 = (i + 1) as f32 / steps as f32;
                    let s1 = (p1 - offset) + dir * t1;
                    let s2 = (p1 - offset) + dir * t2;
                    painter.line_segment([s1, s2], Stroke::new(stroke_width * 0.85, color));
                }
            }
        }
    }
}
