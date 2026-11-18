use super::helpers::lookup_color;
use super::tree::XmlNode;
use chemdraw_core::Element;

pub fn infer_element_from_label(label: &str) -> Element {
    let trimmed = label.trim();
    if trimmed.starts_with("Cl") {
        Element::Cl
    } else if trimmed.starts_with("Br") {
        Element::Br
    } else if trimmed.starts_with("Si") {
        Element::Si
    } else if trimmed.starts_with("Se") {
        Element::Se
    } else if trimmed.starts_with('O') {
        Element::O
    } else if trimmed.starts_with('N') {
        Element::N
    } else if trimmed.starts_with('S') {
        Element::S
    } else if trimmed.starts_with('P') {
        Element::P
    } else if trimmed.starts_with('F') {
        Element::F
    } else if trimmed.starts_with('I') {
        Element::I
    } else if trimmed.starts_with('B') {
        Element::B
    } else if trimmed.starts_with('H') {
        Element::H
    } else {
        Element::C
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::{cdxml_to_molecule, molecule_to_cdxml};
    use chemdraw_core::{BondType, Molecule};

    #[test]
    fn test_cdxml_roundtrip() {
        let mut mol = Molecule::new();
        let a1 = mol.add_atom(Element::C, [100.0, 150.0]);
        let a2 = mol.add_atom(Element::C, [140.0, 150.0]);
        let a3 = mol.add_atom(Element::O, [160.0, 190.0]);
        mol.add_bond(a1, a2, BondType::Single);
        mol.add_bond(a2, a3, BondType::Double);

        let cdxml = molecule_to_cdxml(&mol);
        assert!(cdxml.contains("<CDXML"));
        assert!(cdxml.contains("Element=\"6\""));
        assert!(cdxml.contains("Element=\"8\""));
        assert!(cdxml.contains("Order=\"2\""));

        let parsed = cdxml_to_molecule(&cdxml).expect("Failed to parse generated CDXML");
        assert_eq!(parsed.atoms.len(), 3);
        assert_eq!(parsed.bonds.len(), 2);
        assert_eq!(parsed.atoms[0].element, Element::C);
        assert_eq!(parsed.atoms[2].element, Element::O);
        assert_eq!(parsed.bonds[1].bond_type, BondType::Double);
    }

    #[test]
    fn test_cdxml_real_sample() {
        let sample = r#"<?xml version="1.0" encoding="UTF-8" ?>
<CDXML CreationProgram="ChemDraw 22.0">
  <page id="1">
    <fragment id="2">
      <n id="10" Element="7" p="50.0 50.0" Charge="1"/>
      <n id="11" Element="6" p="80.0 50.0"/>
      <b id="12" B="10" E="11" Order="1" Display="WedgedSolidBegin"/>
    </fragment>
  </page>
</CDXML>"#;
        let mol = cdxml_to_molecule(sample).expect("Should parse sample");
        assert_eq!(mol.atoms.len(), 2);
        assert_eq!(mol.atoms[0].element, Element::N);
        assert_eq!(mol.atoms[0].charge, 1);
        assert_eq!(mol.bonds[0].bond_type, BondType::Wedge);
    }

    #[test]
    fn test_parse_all_36_samples() {
        let candidates = [
            std::path::PathBuf::from("../../assets/samples"),
            std::path::PathBuf::from("assets/samples"),
            std::path::PathBuf::from("../../samples"),
            std::path::PathBuf::from("samples"),
            std::path::PathBuf::from(
                "/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/Samples",
            ),
        ];
        let samples_dir = candidates
            .iter()
            .find(|p| p.exists())
            .expect("Samples directory exists");
        let entries = std::fs::read_dir(samples_dir).expect("Read samples dir");
        let mut count = 0;
        for entry in entries.flatten() {
            let path = entry.path();
            if path.extension().and_then(|e| e.to_str()) == Some("cdxml") {
                let content = std::fs::read_to_string(&path).expect("Read sample cdxml");
                let mol = cdxml_to_molecule(&content)
                    .unwrap_or_else(|e| panic!("Failed to parse {}: {}", path.display(), e));
                count += 1;
                // Specific assertions for key sample files
                let fname = path.file_name().unwrap().to_str().unwrap();
                if fname == "Citric Acid Cycle.cdxml" {
                    assert_eq!(
                        mol.atoms.len(),
                        111,
                        "Citric Acid Cycle should exclude inner nickname exploded atoms"
                    );
                    assert_eq!(mol.bonds.len(), 92);
                    assert_eq!(mol.arrows.len(), 29);
                    assert_eq!(mol.texts.len(), 40);
                    assert_eq!(mol.shapes.len(), 28, "18 graphics + 10 curves");
                } else if fname == "Cell Structure.cdxml" {
                    assert_eq!(mol.atoms.len(), 0);
                    assert_eq!(mol.arrows.len(), 15);
                    assert_eq!(mol.texts.len(), 16);
                    assert!(
                        mol.shapes.len() >= 264,
                        "Includes 15 graphics + 223 curves + decomposed membrane subunits"
                    );
                }
            }
        }
        assert_eq!(
            count, 36,
            "All 36 official CDXML samples must be found and successfully parsed"
        );
    }
}

pub fn calibrated_to_srgb_u8(r: f32, g: f32, b: f32) -> (u8, u8, u8) {
    let to_srgb = |c: f32| -> u8 {
        let c_lin = c.clamp(0.0, 1.0).powf(1.8);
        let srgb = if c_lin <= 0.0031308 {
            c_lin * 12.92
        } else {
            1.055 * c_lin.powf(1.0 / 2.4) - 0.055
        };
        (srgb.clamp(0.0, 1.0) * 255.0).round() as u8
    };
    (to_srgb(r), to_srgb(g), to_srgb(b))
}

pub fn parse_text_runs(
    node: &XmlNode,
    font_table: &std::collections::HashMap<String, String>,
    color_table: &[String],
) -> Vec<chemdraw_core::TextRun> {
    let mut runs = Vec::new();
    for child in &node.children {
        if child.tag == "s" {
            let s_text = &child.text;
            if s_text.is_empty() {
                continue;
            }
            let font_family = child
                .attr("font")
                .and_then(|fid| font_table.get(fid))
                .cloned();
            let font_size = child.attr("size").and_then(|v| v.parse::<f32>().ok());
            let face = child
                .attr("face")
                .and_then(|v| v.parse::<u32>().ok())
                .unwrap_or(0);
            let bold = (face & 1 != 0).then_some(true);
            let italic = (face & 2 != 0).then_some(true);
            let color = lookup_color(child.attr("color"), color_table);

            let is_formula = (face & 96) == 96;
            let is_sub = (face & 32 != 0) && !is_formula;
            let is_super = (face & 64 != 0) && !is_formula;

            if is_formula {
                let mut cur_chunk = String::new();
                let mut cur_sub = false;
                let mut cur_sup = false;

                for ch in s_text.chars() {
                    let ch_sub = ch.is_ascii_digit();
                    let ch_sup = ch == '+' || ch == '-';
                    if ch_sub != cur_sub || ch_sup != cur_sup {
                        if !cur_chunk.is_empty() {
                            runs.push(chemdraw_core::TextRun {
                                text: cur_chunk.clone(),
                                font_family: font_family.clone(),
                                font_size,
                                bold,
                                italic,
                                subscript: cur_sub.then_some(true),
                                superscript: cur_sup.then_some(true),
                                color: color.clone(),
                            });
                            cur_chunk.clear();
                        }
                        cur_sub = ch_sub;
                        cur_sup = ch_sup;
                    }
                    cur_chunk.push(ch);
                }
                if !cur_chunk.is_empty() {
                    runs.push(chemdraw_core::TextRun {
                        text: cur_chunk,
                        font_family: font_family.clone(),
                        font_size,
                        bold,
                        italic,
                        subscript: cur_sub.then_some(true),
                        superscript: cur_sup.then_some(true),
                        color: color.clone(),
                    });
                }
            } else {
                runs.push(chemdraw_core::TextRun {
                    text: s_text.clone(),
                    font_family,
                    font_size,
                    bold,
                    italic,
                    subscript: is_sub.then_some(true),
                    superscript: is_super.then_some(true),
                    color,
                });
            }
        }
    }
    runs
}

pub fn swap_right_justified_label(
    runs: &[chemdraw_core::TextRun],
    raw_label: &str,
) -> (Vec<chemdraw_core::TextRun>, String) {
    let lbl = raw_label.trim();
    if lbl.is_empty() {
        return (runs.to_vec(), raw_label.to_string());
    }

    let template_run = runs.first().cloned().unwrap_or(chemdraw_core::TextRun {
        text: String::new(),
        font_family: None,
        font_size: None,
        bold: None,
        italic: None,
        subscript: None,
        superscript: None,
        color: None,
    });

    let make_run = |txt: &str, sub: bool| -> chemdraw_core::TextRun {
        let mut r = template_run.clone();
        r.text = txt.to_string();
        r.subscript = if sub { Some(true) } else { None };
        r.superscript = None;
        r
    };

    match lbl {
        "CH3" => (
            vec![
                make_run("H", false),
                make_run("3", true),
                make_run("C", false),
            ],
            "H3C".to_string(),
        ),
        "CH2" => (
            vec![
                make_run("H", false),
                make_run("2", true),
                make_run("C", false),
            ],
            "H2C".to_string(),
        ),
        "NH2" => (
            vec![
                make_run("H", false),
                make_run("2", true),
                make_run("N", false),
            ],
            "H2N".to_string(),
        ),
        "NH" => (vec![make_run("HN", false)], "HN".to_string()),
        "OH" => (vec![make_run("HO", false)], "HO".to_string()),
        "SH" => (vec![make_run("HS", false)], "HS".to_string()),
        "PH2" => (
            vec![
                make_run("H", false),
                make_run("2", true),
                make_run("P", false),
            ],
            "H2P".to_string(),
        ),
        "SiH3" => (
            vec![
                make_run("H", false),
                make_run("3", true),
                make_run("Si", false),
            ],
            "H3Si".to_string(),
        ),
        "COOH" => (vec![make_run("HOOC", false)], "HOOC".to_string()),
        "CHO" => (vec![make_run("OHC", false)], "OHC".to_string()),
        "OR" => (vec![make_run("RO", false)], "RO".to_string()),
        "NO2" => (
            vec![
                make_run("O", false),
                make_run("2", true),
                make_run("N", false),
            ],
            "O2N".to_string(),
        ),
        "SO3H" => (
            vec![
                make_run("HO", false),
                make_run("3", true),
                make_run("S", false),
            ],
            "HO3S".to_string(),
        ),
        "CF3" => (
            vec![
                make_run("F", false),
                make_run("3", true),
                make_run("C", false),
            ],
            "F3C".to_string(),
        ),
        "CCl3" => (
            vec![
                make_run("Cl", false),
                make_run("3", true),
                make_run("C", false),
            ],
            "Cl3C".to_string(),
        ),
        _ => (runs.to_vec(), raw_label.to_string()),
    }
}

pub fn format_vertical_label_runs(
    runs: &[chemdraw_core::TextRun],
    raw_label: &str,
    alignment: &str,
) -> (Vec<chemdraw_core::TextRun>, String) {
    let is_above = alignment.eq_ignore_ascii_case("Above");
    let is_below = alignment.eq_ignore_ascii_case("Below");
    if !is_above && !is_below {
        return (runs.to_vec(), raw_label.to_string());
    }

    let lbl = raw_label.trim();
    if lbl.is_empty() {
        return (runs.to_vec(), raw_label.to_string());
    }

    let template_run = runs.first().cloned().unwrap_or(chemdraw_core::TextRun {
        text: String::new(),
        font_family: None,
        font_size: None,
        bold: None,
        italic: None,
        subscript: None,
        superscript: None,
        color: None,
    });

    let make_run = |txt: &str, sub: bool| -> chemdraw_core::TextRun {
        let mut r = template_run.clone();
        r.text = txt.to_string();
        r.subscript = if sub { Some(true) } else { None };
        r.superscript = None;
        r
    };

    match lbl {
        "CH2" => {
            if is_above {
                (
                    vec![
                        make_run("H", false),
                        make_run("2\n", true),
                        make_run("C", false),
                    ],
                    "H2\nC".to_string(),
                )
            } else {
                (
                    vec![
                        make_run("C\n", false),
                        make_run("H", false),
                        make_run("2", true),
                    ],
                    "C\nH2".to_string(),
                )
            }
        }
        "CH" => {
            if is_above {
                (
                    vec![make_run("H\n", false), make_run("C", false)],
                    "H\nC".to_string(),
                )
            } else {
                (
                    vec![make_run("C\n", false), make_run("H", false)],
                    "C\nH".to_string(),
                )
            }
        }
        "CH3" => {
            if is_above {
                (
                    vec![
                        make_run("H", false),
                        make_run("3\n", true),
                        make_run("C", false),
                    ],
                    "H3\nC".to_string(),
                )
            } else {
                (
                    vec![
                        make_run("C\n", false),
                        make_run("H", false),
                        make_run("3", true),
                    ],
                    "C\nH3".to_string(),
                )
            }
        }
        "NH" => {
            if is_above {
                (
                    vec![make_run("H\n", false), make_run("N", false)],
                    "H\nN".to_string(),
                )
            } else {
                (
                    vec![make_run("N\n", false), make_run("H", false)],
                    "N\nH".to_string(),
                )
            }
        }
        "NH2" => {
            if is_above {
                (
                    vec![
                        make_run("H", false),
                        make_run("2\n", true),
                        make_run("N", false),
                    ],
                    "H2\nN".to_string(),
                )
            } else {
                (
                    vec![
                        make_run("N\n", false),
                        make_run("H", false),
                        make_run("2", true),
                    ],
                    "N\nH2".to_string(),
                )
            }
        }
        "OH" => {
            if is_above {
                (
                    vec![make_run("H\n", false), make_run("O", false)],
                    "H\nO".to_string(),
                )
            } else {
                (
                    vec![make_run("O\n", false), make_run("H", false)],
                    "O\nH".to_string(),
                )
            }
        }
        "SH" => {
            if is_above {
                (
                    vec![make_run("H\n", false), make_run("S", false)],
                    "H\nS".to_string(),
                )
            } else {
                (
                    vec![make_run("S\n", false), make_run("H", false)],
                    "S\nH".to_string(),
                )
            }
        }
        _ => (runs.to_vec(), raw_label.to_string()),
    }
}
