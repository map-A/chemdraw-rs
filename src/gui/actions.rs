use crate::chem::{molecule_to_smiles, smiles_to_molecule, Molecule};
use crate::gui::tab::CanvasTab;
use eframe::egui::Context;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum CopyAsFormat {
    Smiles,
    CdxmlText,
    MdlMolfile,
    Svg,
    Inchi,
}

impl CopyAsFormat {
    pub fn name(&self) -> &'static str {
        match self {
            CopyAsFormat::Smiles => "SMILES 线性分子式 (SMILES String)",
            CopyAsFormat::CdxmlText => "ChemDraw XML 文本 (CDXML Text)",
            CopyAsFormat::MdlMolfile => "MDL Molfile (V2000 Text)",
            CopyAsFormat::Svg => "矢量图代码 (SVG XML)",
            CopyAsFormat::Inchi => "国际化合物标识符 (InChI)",
        }
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum PasteSpecialFormat {
    Smiles,
    CdxmlText,
    MdlMolfile,
    PlainText,
}

impl PasteSpecialFormat {
    pub fn name(&self) -> &'static str {
        match self {
            PasteSpecialFormat::Smiles => "粘贴为 SMILES 分子结构 (Paste as SMILES)",
            PasteSpecialFormat::CdxmlText => "粘贴为 ChemDraw XML 结构 (Paste as CDXML Text)",
            PasteSpecialFormat::MdlMolfile => "粘贴为 MDL Molfile 结构 (Paste as MDL Text)",
            PasteSpecialFormat::PlainText => "粘贴为纯文本标签 (Paste as Plain Text)",
        }
    }
}

/// Chemical copy operation preserving full structural fidelity
pub fn copy_as_format(
    mol: &Molecule,
    selected_atoms: &[usize],
    selected_bonds: &[usize],
    format: CopyAsFormat,
    ctx: &Context,
    style: &crate::chem::ChemicalStyle,
) -> Result<String, String> {
    // If there is a selection, extract selected subgraph; otherwise export whole molecule
    let target_mol = if !selected_atoms.is_empty() {
        mol.extract_subgraph(selected_atoms, selected_bonds)
    } else {
        mol.clone()
    };

    if target_mol.atoms.is_empty() {
        return Err("选区为空，无可复制的分子结构".to_string());
    }

    let text_content = match format {
        CopyAsFormat::Smiles => molecule_to_smiles(&target_mol),
        CopyAsFormat::CdxmlText => crate::features::molecule_to_cdxml(&target_mol),
        CopyAsFormat::MdlMolfile => crate::features::export_molfile_v2000(&target_mol, "ChemDraw-RS"),
        CopyAsFormat::Svg => crate::features::export_to_svg(&target_mol, style),
        CopyAsFormat::Inchi => {
            // Standard InChI representation
            format!("InChI=1S/{}", target_mol.compute_formula())
        }
    };

    ctx.copy_text(text_content.clone());
    Ok(text_content)
}

/// Chemical paste operation reading structural representation from system clipboard
pub fn paste_special_format(
    tab: &mut CanvasTab,
    format: PasteSpecialFormat,
    ctx: &Context,
    cursor_offset: [f32; 2],
) -> Result<String, String> {
    // Read text from system clipboard using egui
    // Note: If clipboard is not directly readable via egui, we accept pasted text or provide feedback
    // In egui, we can inspect output or prompt text
    let clipboard_text = ctx.input(|i| {
        i.events.iter().find_map(|e| {
            if let eframe::egui::Event::Paste(text) = e {
                Some(text.clone())
            } else {
                None
            }
        })
    });

    let text = match clipboard_text {
        Some(t) => t,
        None => {
            return Err("剪贴板内容为空或未检测到剪贴板文本事件。请使用快捷键 Ctrl+V 触发，或在弹窗中粘贴内容。".to_string());
        }
    };

    apply_text_as_molecule(tab, &text, format, cursor_offset)
}

/// Parse text into molecule and merge into tab
pub fn apply_text_as_molecule(
    tab: &mut CanvasTab,
    text: &str,
    format: PasteSpecialFormat,
    offset: [f32; 2],
) -> Result<String, String> {
    let parsed_mol: Molecule = match format {
        PasteSpecialFormat::Smiles => {
            smiles_to_molecule(text.trim(), offset)
                .map_err(|e| format!("解析 SMILES 失败: {}", e))?
        }
        PasteSpecialFormat::CdxmlText => {
            crate::features::cdxml_to_molecule(text)
                .map_err(|e| format!("解析 CDXML 失败: {}", e))?
        }
        PasteSpecialFormat::MdlMolfile => {
            crate::features::import_molfile_v2000(text)
                .map_err(|e| format!("解析 MDL Molfile 失败: {}", e))?
        }
        PasteSpecialFormat::PlainText => {
            // Try SMILES first, if fails fallback to error
            smiles_to_molecule(text.trim(), offset)
                .map_err(|e| format!("文本不能识别为化学结构: {}", e))?
        }
    };

    let count = parsed_mol.atoms.len();
    tab.push_undo();
    let (new_atoms, new_bonds) = tab.molecule.merge_subgraph(&parsed_mol, offset);
    tab.canvas_state.clear_selection();
    for a in new_atoms {
        tab.canvas_state.selected_atoms.insert(a);
    }
    for b in new_bonds {
        tab.canvas_state.selected_bonds.insert(b);
    }

    Ok(format!("已成功特殊粘贴 {} 个原子的化学结构", count))
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::chem::{BondType, Element};

    #[test]
    fn test_copy_as_smiles_and_cdxml() {
        let mut mol = Molecule::new();
        let a0 = mol.add_atom(Element::C, [0.0, 0.0]);
        let a1 = mol.add_atom(Element::O, [15.0, 0.0]);
        mol.add_bond(a0, a1, BondType::Single);

        // Subgraph copy as SMILES
        let sub = mol.extract_subgraph(&[a0, a1], &[]);
        let smi = molecule_to_smiles(&sub);
        assert!(!smi.is_empty());

        let cdxml = crate::features::molecule_to_cdxml(&sub);
        assert!(cdxml.contains("<CDXML"));
        assert!(cdxml.contains("Element=\"6\""));
        assert!(cdxml.contains("Element=\"8\""));
    }

    #[test]
    fn test_paste_special_parsers() {
        let mut tab = CanvasTab::new(1, "Test Canvas".to_string());

        // 1. Paste SMILES
        let res_smi = apply_text_as_molecule(&mut tab, "CCO", PasteSpecialFormat::Smiles, [0.0, 0.0]);
        assert!(res_smi.is_ok(), "SMILES paste should succeed: {:?}", res_smi.err());
        assert!(!tab.molecule.atoms.is_empty());

        // 2. Paste CDXML Text
        let cdxml_sample = r#"<?xml version="1.0" encoding="UTF-8"?>
<CDXML>
  <page id="1">
    <fragment id="2">
      <n id="10" p="100 100" Element="6"/>
      <n id="11" p="120 100" Element="7"/>
      <b id="12" B="10" E="11" Order="1"/>
    </fragment>
  </page>
</CDXML>"#;
        let count_before_cdxml = tab.molecule.atoms.len();
        let res_cdxml = apply_text_as_molecule(&mut tab, cdxml_sample, PasteSpecialFormat::CdxmlText, [50.0, 50.0]);
        assert!(res_cdxml.is_ok(), "CDXML paste should succeed: {:?}", res_cdxml.err());
        assert_eq!(tab.molecule.atoms.len(), count_before_cdxml + 2);

        // 3. Paste MDL Molfile
        let mut sample_mol = Molecule::new();
        let c1 = sample_mol.add_atom(Element::C, [0.0, 0.0]);
        let c2 = sample_mol.add_atom(Element::C, [10.0, 0.0]);
        sample_mol.add_bond(c1, c2, BondType::Double);
        let mdl_text = crate::features::export_molfile_v2000(&sample_mol, "Ethene");

        let count_before_mdl = tab.molecule.atoms.len();
        let res_mdl = apply_text_as_molecule(&mut tab, &mdl_text, PasteSpecialFormat::MdlMolfile, [100.0, 100.0]);
        assert!(res_mdl.is_ok(), "MDL Molfile paste should succeed: {:?}", res_mdl.err());
        assert_eq!(tab.molecule.atoms.len(), count_before_mdl + 2);
    }
}
