//! CDXML Parser Unit Tests

#[cfg(test)]
mod tests {
    use super::super::*;
    use crate::model::{ArrowType, BondType, GraphicEntity};

    #[test]
    fn test_parse_full_cdxml_document_with_styles_and_graphics() {
        let sample = r#"<?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE CDXML SYSTEM "https://static.chemistry.revvitycloud.com/cdxml/CDXML.dtd" >
<CDXML
 CreationProgram="ChemDraw 22.0"
 LineWidth="1.2"
 BoldWidth="4.2"
 BondLength="30"
 BondSpacing="15"
 HashSpacing="2.8"
 MarginWidth="2.5"
 LabelSize="11"
>
<colortable>
 <color r="1" g="1" b="1"/>
 <color r="0" g="0" b="0"/>
 <color r="0.8" g="0.1" b="0.1"/>
</colortable>
<page id="1" BoundingBox="0 0 540 720" PrintMargins="36 36 36 36">
  <fragment id="2">
    <n id="10" p="100.0 150.0">
      <t BoundingBox="95.0 145.0 115.0 155.0">
        <s font="3" size="10" face="96">CH3</s>
      </t>
    </n>
    <n id="11" p="130.0 150.0"/>
    <b id="12" B="10" E="11" Order="1" Display="WedgeBegin"/>
    <b id="13" B="11" E="14" Order="2"/>
    <n id="14" p="160.0 150.0">
      <t>
        <s font="3" size="10" face="96">O</s>
      </t>
    </n>
  </fragment>
  <graphic id="20" GraphicType="Line" ArrowType="Full" HeadSize="12" p="200 200 300 200" color="2"/>
  <graphic id="21" GraphicType="Bracket" BracketType="Square" BoundingBox="80 120 180 180"/>
</page>
</CDXML>"#;

        let doc = parse_cdxml_document(sample).expect("Parse document should succeed");
        assert_eq!(doc.page.bounds, [0.0, 0.0, 540.0, 720.0]);
        assert_eq!(doc.page.width, 540.0);
        assert_eq!(doc.page.height, 720.0);
        assert_eq!(doc.page.print_margins, [36.0, 36.0, 36.0, 36.0]);
        assert_eq!(doc.style.bond_stroke_width, 1.2);
        assert_eq!(doc.style.bold_width, 4.2);
        assert!((doc.style.double_bond_spacing - 4.5).abs() < 1e-4);
        assert_eq!(doc.settings.as_ref().unwrap().bond_spacing, 15.0);
        assert_eq!(doc.style.hash_spacing, 2.8);
        assert_eq!(doc.style.atom_label_margin, 2.5);
        assert_eq!(doc.color_table.len(), 3);

        let mol = doc.merged_molecule();
        assert_eq!(mol.atoms.len(), 3);
        assert_eq!(mol.bonds.len(), 2);

        let atom10 = mol.get_atom(1).expect("Atom 10 exists");
        assert_eq!(atom10.custom_label.as_deref(), Some("CH3"));
        assert!(!atom10.formatted_spans.is_empty());
        let has_subscript = atom10
            .formatted_spans
            .iter()
            .any(|s| s.is_subscript && s.text == "3");
        assert!(
            has_subscript,
            "Digit 3 in CH3 must be formatted as subscript"
        );

        assert_eq!(mol.bonds[0].bond_type, BondType::Wedge);
        assert_eq!(mol.bonds[0].display.as_deref(), Some("WedgeBegin"));
        assert_eq!(mol.bonds[1].bond_type, BondType::Double);

        assert_eq!(doc.graphics.len(), 2);
        match &doc.graphics[0] {
            GraphicEntity::Arrow {
                arrow_type,
                head_size,
                color_idx,
                ..
            } => {
                assert_eq!(*arrow_type, ArrowType::Full);
                assert_eq!(*head_size, 12.0);
                assert_eq!(*color_idx, Some(2));
            }
            _ => panic!("Expected Arrow graphic"),
        }

        match &doc.graphics[1] {
            GraphicEntity::Bracket { bounds, .. } => {
                assert_eq!(*bounds, [80.0, 120.0, 180.0, 180.0]);
            }
            _ => panic!("Expected Bracket graphic"),
        }
    }

    #[test]
    fn test_clip_line_to_rect_inside_box() {
        use crate::render::clip_line_to_rect;
        // Ray starts at (100, 100) inside [90, 90, 110, 110], goes towards (150, 100)
        let (cx, cy) = clip_line_to_rect(100.0, 100.0, 150.0, 100.0, 90.0, 90.0, 110.0, 110.0);
        assert!((cx - 110.0).abs() < 1e-4, "cx should be 110.0, got {}", cx);
        assert!((cy - 100.0).abs() < 1e-4, "cy should be 100.0, got {}", cy);
    }

    #[test]
    fn test_parse_golden_ac_cdxml() {
        let candidates = [
            std::path::Path::new("ChemDraw-tauri/tests/golden_nicknames/cdxml/Ac.cdxml"),
            std::path::Path::new("../../ChemDraw-tauri/tests/golden_nicknames/cdxml/Ac.cdxml"),
        ];
        if let Some(path) = candidates.into_iter().find(|p| p.exists()) {
            let content = std::fs::read_to_string(path).expect("Read Ac.cdxml");
            let doc = parse_cdxml_document(&content).expect("Parse Ac.cdxml succeeds");
            assert_eq!(doc.page.bounds, [0.0, 0.0, 540.0, 720.0]);
            let mol = doc.merged_molecule();
            assert!(mol.atoms.len() >= 3);
            assert!(mol.bonds.len() >= 3);
            let has_double = mol.bonds.iter().any(|b| b.bond_type == BondType::Double);
            assert!(has_double, "Ac must have a C=O double bond");
        }
    }

    #[test]
    fn test_parse_all_samples_in_samples_dir() {
        let candidates = [
            std::path::Path::new("/Users/mm/Documents/chemdraw-rs/assets/samples"),
            std::path::Path::new("assets/samples"),
            std::path::Path::new("../../assets/samples"),
        ];
        if let Some(samples_dir) = candidates.into_iter().find(|p| p.exists()) {
            let entries = std::fs::read_dir(samples_dir).expect("Read samples dir");
            let mut parsed_count = 0;
            for entry in entries.flatten() {
                let p = entry.path();
                if p.extension().and_then(|e| e.to_str()) == Some("cdxml") {
                    let content = std::fs::read_to_string(&p).expect("Read sample");
                    let doc = parse_cdxml_document(&content);
                    assert!(
                        doc.is_ok(),
                        "Failed to parse sample {}: {:?}",
                        p.display(),
                        doc.err()
                    );
                    let d = doc.unwrap();
                    let mol = d.merged_molecule();
                    println!(
                        "{:<36} atoms={:<4} bonds={:<4} texts={:<4} graphics={:<4}",
                        p.file_name().unwrap().to_str().unwrap(),
                        mol.atoms.len(),
                        mol.bonds.len(),
                        d.text_boxes.len(),
                        d.graphics.len()
                    );
                    parsed_count += 1;
                }
            }
            println!(
                "Successfully parsed {} samples in samples dir",
                parsed_count
            );
            assert!(parsed_count >= 30, "Should have parsed at least 30 samples");
        }
    }

    #[test]
    fn test_parse_pbi_plasmid_map_cdxml() {
        let candidates = [
            std::path::Path::new("/Users/mm/Documents/chemdraw-rs/assets/samples/pBI Plasmid.cdxml"),
            std::path::Path::new("assets/samples/pBI Plasmid.cdxml"),
            std::path::Path::new("../../assets/samples/pBI Plasmid.cdxml"),
        ];
        if let Some(path) = candidates.into_iter().find(|p| p.exists()) {
            let content = std::fs::read_to_string(path).expect("Read pBI Plasmid.cdxml");
            let doc = parse_cdxml_document(&content).expect("Parse pBI Plasmid succeeds");
            assert!(
                !doc.graphics.is_empty(),
                "Must contain graphics (circle/plasmid map/curves)"
            );
            assert!(
                !doc.text_boxes.is_empty(),
                "Must contain standalone text boxes"
            );

            let has_title = doc.text_boxes.iter().any(|t| match t {
                GraphicEntity::TextBox { spans, .. } => {
                    spans.iter().any(|s| s.text.contains("pBI plasmid map"))
                }
                _ => false,
            });
            assert!(has_title, "Must find 'pBI plasmid map' text box");

            let has_bp = doc.text_boxes.iter().any(|t| match t {
                GraphicEntity::TextBox { spans, .. } => {
                    spans.iter().any(|s| s.text.contains("4400bp"))
                }
                _ => false,
            });
            assert!(has_bp, "Must find '4400bp' text box");
        }
    }

    #[test]
    fn test_draw_text_debug() {
        use crate::native_bridge::ChemDrawNativeBridge;
        let mut buf = vec![255u8; 1000 * 1000 * 4];
        let _ok = ChemDrawNativeBridge::draw_text(
            &mut buf,
            1000,
            1000,
            "Glucose, fructose, ",
            "Arial",
            50.0,
            100.0,
            200.0,
            [0, 0, 0, 255],
            false,
            false,
        );
        let mut dark = 0;
        for chunk in buf.chunks_exact(4) {
            if chunk[0] < 128 {
                dark += 1;
            }
        }
        assert!(dark > 0);
    }

    #[test]
    fn test_parse_alcohol_metabolism_alignment() {
        let candidates = [
            std::path::Path::new("/Users/mm/Documents/chemdraw-rs/assets/samples/Alcohol Metabolism.cdxml"),
            std::path::Path::new("assets/samples/Alcohol Metabolism.cdxml"),
            std::path::Path::new("../assets/samples/Alcohol Metabolism.cdxml"),
            std::path::Path::new("../../assets/samples/Alcohol Metabolism.cdxml"),
        ];
        if let Some(path) = candidates.into_iter().find(|p| p.exists()) {
            let content = std::fs::read_to_string(path).expect("Read Alcohol Metabolism.cdxml");
            let doc = parse_cdxml_document(&content).expect("Parse succeeds");

            // 1. Verify Color Table & Resolving
            assert_eq!(doc.color_table.len(), 17);
            let wine_red = crate::render::resolve_cdxml_color(Some(10), &doc.color_table);
            assert!(wine_red.is_some());
            let [r, g, b] = wine_red.unwrap();
            assert!((r - 0.5020).abs() < 1e-3, "r must be 0.5020, got {}", r);
            assert!((g - 0.0).abs() < 1e-3, "g must be 0.0, got {}", g);
            assert!((b - 0.2510).abs() < 1e-3, "b must be 0.2510, got {}", b);

            let slot0 = crate::render::resolve_cdxml_color(Some(0), &doc.color_table);
            assert_eq!(slot0, Some([0.0, 0.0, 0.0]), "Slot 0 must be Pen Black");
            let slot1 = crate::render::resolve_cdxml_color(Some(1), &doc.color_table);
            assert_eq!(
                slot1,
                Some([1.0, 1.0, 1.0]),
                "Slot 1 must be Background White"
            );

            // 2. Verify Curved Reaction Arrows
            let curved_arrows: Vec<_> = doc
                .graphics
                .iter()
                .filter_map(|g| match g {
                    GraphicEntity::Arrow {
                        center,
                        angular_size,
                        ..
                    } if center.is_some() && angular_size.is_some() => {
                        Some((*center, *angular_size))
                    }
                    _ => None,
                })
                .collect();
            assert_eq!(
                curved_arrows.len(),
                10,
                "Alcohol Metabolism has exactly 10 curved reaction arrows"
            );

            // 3. Verify Text Box Justification
            let center_titles: Vec<_> = doc
                .text_boxes
                .iter()
                .filter(|t| match t {
                    GraphicEntity::TextBox {
                        justification,
                        spans,
                        ..
                    } => {
                        justification.as_deref() == Some("Center")
                            && spans.iter().any(|s| s.text.contains("Glucose"))
                    }
                    _ => false,
                })
                .collect();
            assert!(
                !center_titles.is_empty(),
                "Must find Center justified Glucose title box"
            );

            // 4. Verify <CDXML> Root Document Settings
            let settings = doc
                .settings
                .as_ref()
                .expect("Settings must be parsed from <CDXML>");
            assert_eq!(settings.name.as_deref(), Some("Alcohol Metabolism.cdxml"));
            assert_eq!(settings.caption_size, 12.0);
            assert_eq!(settings.caption_justification, "Left");
            assert_eq!(settings.label_justification, "Auto");
            assert_eq!(settings.label_size, 6.0);
            assert_eq!(settings.chain_angle, 120.0);
            assert_eq!(settings.color, 0);
            assert_eq!(settings.bgcolor, 1);
            assert!(settings.interpret_chemically);
            assert!(settings.fractional_widths);
            assert!(settings.display_flags.show_bond_query);
            assert_eq!(
                settings.bio_settings.amino_acid_termini.as_deref(),
                Some("HOH")
            );
            assert_eq!(
                settings.reaction_settings.rxn_autonumber_start.as_deref(),
                Some("1")
            );
            assert!(settings.chem_props.contains_key("ChemPropFormula"));
            assert_eq!(
                settings
                    .chem_props
                    .get("ChemPropFormula")
                    .map(|s| s.as_str()),
                Some("Chemical Formula: ")
            );
        }
    }

    #[test]
    fn test_bridged_bond_right_justified_crossing_and_termini() {
        let sample = r#"<?xml version="1.0" encoding="UTF-8" ?>
<CDXML BondLength="30" BondSpacing="20" LineWidth="0.6">
<page id="1" BoundingBox="0 0 400 400">
  <fragment id="2">
    <n id="10" p="100 100" ExternalConnectionType="Terminus" ShowSequenceTermini="no"><t><s>H</s></t></n>
    <n id="11" p="130 100" NodeType="Fragment" ExternalConnectionType="Peptide" ShowSequenceTermini="no"><t><s>Ala</s></t></n>
    <n id="12" p="160 100"><t Justification="Right"><s>O-</s></t></n>
    <n id="13" p="190 100"><t Justification="Right"><s>OH2</s></t></n>
    <n id="14" p="100 150"/>
    <n id="15" p="160 150"/>
    <b id="20" B="11" E="12" Connectivity="Bridged"/>
    <b id="21" B="14" E="15" Order="2" BondSpacing="25" CrossingBonds="22"/>
    <b id="22" B="12" E="15" Order="1"/>
  </fragment>
</page>
</CDXML>"#;
        let doc = parse_cdxml_document(sample).expect("Parse succeeds");
        let mol = doc.merged_molecule();
        assert!(
            !mol.atoms[0].visible,
            "Terminus with ShowSequenceTermini=no must be hidden"
        );
        assert!(
            mol.atoms[1].visible,
            "Peptide residue fragment remains visible"
        );
        assert_eq!(mol.atoms[2].custom_label.as_deref(), Some("-O"));
        assert_eq!(mol.atoms[2].label_alignment.as_deref(), Some("right"));
        assert_eq!(mol.atoms[3].custom_label.as_deref(), Some("H2O"));
        assert!((doc.style.double_bond_spacing - 6.0).abs() < 1e-4);

        let bridged = &mol.bonds[0];
        assert_eq!(bridged.connectivity.as_deref(), Some("Bridged"));
        let crossing = &mol.bonds[1];
        assert_eq!(crossing.crossing_bond_ids, vec![22]);
        assert!((crossing.double_spacing.unwrap_or(0.0) - 7.5).abs() < 1e-4);

        let prims = crate::render::compute_bond_render_primitives(&mol, &doc.style, &[]);
        let bridged_render = prims
            .iter()
            .find(|r| r.bond_id == bridged.id)
            .expect("Bridged rendered");
        assert_eq!(
            bridged_render.primitives.len(),
            3,
            "Bridged staple renders 3 segments"
        );
    }

    #[test]
    fn test_arrow_hollow_nohead_tail_swap_and_membrane_arc() {
        let sample = r#"<?xml version="1.0" encoding="UTF-8" ?>
<CDXML LineWidth="0.41">
<page id="1" BoundingBox="0 0 600 600">
  <arrow id="1" ArrowheadType="Hollow" Head3D="200 100" Tail3D="100 100" HeadSize="3100" ArrowShaftSpacing="2800"/>
  <arrow id="2" ArrowheadType="Solid" Head3D="200 150" Tail3D="100 150"/>
  <arrow id="3" ArrowheadType="Solid" ArrowheadTail="Full" Head3D="200 200" Tail3D="100 200" Center3D="150 250" AngularSize="90"/>
  <bioshape id="4" BioShapeType="MembraneArc" xyz="300 300" MajorAxisEnd3D="360 300" MinorAxisEnd3D="300 360" MembraneStartAngle="300" MembraneEndAngle="60" MembraneElementSize="12"/>
</page>
</CDXML>"#;
        let doc = parse_cdxml_document(sample).expect("Parse succeeds");
        assert!(doc.graphics.len() >= 4);
        match &doc.graphics[0] {
            GraphicEntity::Arrow {
                arrow_type,
                head_size,
                shaft_spacing,
                ..
            } => {
                assert_eq!(*arrow_type, ArrowType::Hollow);
                assert!((*head_size - 31.0 * 0.41).abs() < 1e-3);
                assert!((shaft_spacing.unwrap_or(0.0) - 28.0 * 0.41).abs() < 1e-3);
            }
            other => panic!("Expected Hollow arrow, got {:?}", other),
        }
        match &doc.graphics[1] {
            GraphicEntity::Arrow { arrow_type, .. } => assert_eq!(*arrow_type, ArrowType::NoHead),
            other => panic!("Expected NoHead arrow, got {:?}", other),
        }
        match &doc.graphics[2] {
            GraphicEntity::Arrow {
                start,
                end,
                arrow_type,
                angular_size,
                ..
            } => {
                assert_eq!(*arrow_type, ArrowType::Full);
                assert_eq!(*start, [200.0, 200.0]);
                assert_eq!(*end, [100.0, 200.0]);
                assert_eq!(*angular_size, Some(-90.0));
            }
            other => panic!("Expected swapped tail-only arrow, got {:?}", other),
        }
        let circles = doc
            .graphics
            .iter()
            .filter(|g| matches!(g, GraphicEntity::Circle { .. }))
            .count();
        assert!(
            circles >= 16,
            "120-deg bilayer arc should emit outer+inner phospholipid head circles across 0 deg"
        );
    }

    #[test]
    fn test_underline_bold_dashed_oval_orbital_and_shaded_curve() {
        let sample = r#"<?xml version="1.0" encoding="UTF-8" ?>
<CDXML LineWidth="1.0" BoldWidth="3.5">
<colortable>
 <color r="1" g="1" b="1"/>
 <color r="0" g="0" b="0"/>
 <color r="0.2" g="0.4" b="0.8"/>
</colortable>
<page id="1" BoundingBox="0 0 400 400">
  <arrow id="1" LineType="Dashed Bold" Head3D="100 50" Tail3D="20 50" ArrowheadHead="Full"/>
  <arrow id="2" LineType="Dashed Bold" LineWidth="1.2" BoldWidth="2.8" Head3D="100 80" Tail3D="20 80"/>
  <graphic id="3" GraphicType="Rectangle" RectangleType="RoundEdge Dashed Bold" BoundingBox="20 100 120 140"/>
  <graphic id="4" GraphicType="Orbital" OrbitalType="oval" FadePercent="300" color="2" Center3D="80 200" MajorAxisEnd3D="100 200" MinorAxisEnd3D="80 185"/>
  <graphic id="5" GraphicType="Orbital" OrbitalType="s" FadePercent="300" color="2" Center3D="160 200" MajorAxisEnd3D="180 200" MinorAxisEnd3D="160 180"/>
  <curve id="6" FillType="Shaded" CurveType="257" Closed="yes" CurvePoints="10 10 20 10 30 20 10 10"/>
  <t id="7" p="50 260"><s face="4" size="12">Nutrients</s></t>
</page>
</CDXML>"#;
        let doc = parse_cdxml_document(sample).expect("Parse succeeds");
        match &doc.graphics[0] {
            GraphicEntity::Arrow {
                stroke_width,
                dashed,
                arrow_type,
                ..
            } => {
                assert!((*stroke_width - 3.5).abs() < 1e-4);
                assert!(*dashed);
                assert_eq!(*arrow_type, ArrowType::Full);
            }
            other => panic!("Expected Bold Dashed Arrow 1, got {:?}", other),
        }
        match &doc.graphics[1] {
            GraphicEntity::Arrow {
                stroke_width,
                dashed,
                arrow_type,
                ..
            } => {
                assert!((*stroke_width - 2.8).abs() < 1e-4);
                assert!(*dashed);
                assert_eq!(*arrow_type, ArrowType::NoHead);
            }
            other => panic!("Expected Bold Dashed Arrow 2, got {:?}", other),
        }
        match &doc.graphics[2] {
            GraphicEntity::Rectangle {
                stroke_width,
                dashed,
                corner_radius,
                ..
            } => {
                assert!((*stroke_width - 3.5).abs() < 1e-4);
                assert!(*dashed);
                assert_eq!(*corner_radius, Some(6.0));
            }
            other => panic!("Expected RoundEdge Dashed Bold Rect, got {:?}", other),
        }
        match &doc.graphics[3] {
            GraphicEntity::Oval { fill_color_idx, .. } => assert_eq!(*fill_color_idx, Some(1)),
            other => panic!("Expected OrbitalType=oval white fill, got {:?}", other),
        }
        match &doc.graphics[4] {
            GraphicEntity::Circle { fill_color_idx, .. } => assert_ne!(*fill_color_idx, Some(1)),
            other => panic!("Expected OrbitalType=s tinted fill, got {:?}", other),
        }
        match &doc.graphics[5] {
            GraphicEntity::Curve { shaded, filled, .. } => {
                assert!(*shaded);
                assert!(*filled);
            }
            other => panic!("Expected Shaded Curve, got {:?}", other),
        }
        match &doc.text_boxes[0] {
            GraphicEntity::TextBox { spans, .. } => assert!(spans[0].is_underline),
            other => panic!("Expected underlined TextBox, got {:?}", other),
        }
    }

    #[test]
    fn test_native_chemdraw_sdk_png_and_svg_export_with_fallback() {
        let xml = include_str!("../../../../assets/samples/p53 Pathway.cdxml");
        let mut doc = parse_cdxml_document(xml).expect("parse p53 Pathway");
        // parser.rs no longer persists raw_xml by default to save memory; attach it for native SDK testing
        doc.raw_xml = Some(xml.to_string());
        assert!(doc.raw_xml.is_some());

        if crate::native_bridge::ChemDrawNativeBridge::sdk_available() {
            let png = crate::render::export_cdxml_to_png(&doc, 300, true).expect("native PNG");
            assert!(png.starts_with(b"\x89PNG\r\n\x1a\n"));
            let w = u32::from_be_bytes([png[16], png[17], png[18], png[19]]);
            let h = u32::from_be_bytes([png[20], png[21], png[22], png[23]]);
            assert_eq!((w, h), (2172, 2136));

            let svg = crate::render::export_cdxml_to_svg(&doc, 72, false).expect("native SVG");
            assert!(svg.contains("<svg") && svg.contains("#ffff80"));
        }

        let mut fallback_doc = doc;
        fallback_doc.raw_xml = None;
        let fallback_png =
            crate::render::export_cdxml_to_png(&fallback_doc, 150, true).expect("fallback PNG");
        assert!(fallback_png.starts_with(b"\x89PNG\r\n\x1a\n"));
    }

    #[test]
    fn test_objecttag_stereo_and_residue_label_visibility() {
        let bcyp_xml =
            include_str!("../../../../assets/samples/b-Cypermethrin (stereochemistry).cdxml");
        let bcyp = parse_cdxml_document(bcyp_xml).expect("parse b-Cypermethrin");
        let bcyp_texts: Vec<String> = bcyp
            .text_boxes
            .iter()
            .filter_map(|tb| match tb {
                GraphicEntity::TextBox { spans, .. } => {
                    Some(spans.iter().map(|s| s.text.as_str()).collect::<String>())
                }
                _ => None,
            })
            .collect();
        assert!(
            bcyp_texts.iter().any(|t| t == "&1"),
            "expected enhancedstereo &1 label"
        );
        assert!(
            bcyp_texts.iter().any(|t| t == "R"),
            "expected visible stereo R label"
        );

        let cyc_xml = include_str!("../../../../assets/samples/Cyclic Peptide.cdxml");
        let cyc = parse_cdxml_document(cyc_xml).expect("parse Cyclic Peptide");
        let has_hidden_r = cyc.text_boxes.iter().any(|tb| match tb {
            GraphicEntity::TextBox { spans, .. } => spans
                .iter()
                .any(|s| s.text.trim() == "(R)" || s.text.trim() == "R"),
            _ => false,
        });
        assert!(
            !has_hidden_r,
            "ShowAtomStereo=no must hide <objecttag Name='stereo'>"
        );

        let ins_xml = include_str!("../../../../assets/samples/Human Insulin.cdxml");
        let ins = parse_cdxml_document(ins_xml).expect("parse Human Insulin");
        let has_res_1 = ins.text_boxes.iter().any(|tb| match tb {
            GraphicEntity::TextBox { spans, .. } => spans.iter().any(|s| s.text.trim() == "1"),
            _ => false,
        });
        assert!(has_res_1, "expected visible <objecttag Name='residueID'> 1");
    }

    #[test]
    fn test_symbols_shaded_border_fade_curve_and_bgcolor() {
        let xml = r#"<?xml version="1.0" encoding="UTF-8" ?>
<CDXML LineWidth="1.0" bgcolor="2">
<colortable><color r="1" g="1" b="0.502"/><color r="0" g="0" b="0"/><color r="1" g="0" b="0"/></colortable>
<page id="1" BoundingBox="0 0 300 200">
  <graphic id="1" BoundingBox="109 100 100 100" GraphicType="Symbol" SymbolType="Electron"/>
  <graphic id="2" BoundingBox="203 100 200 100" GraphicType="Symbol" SymbolType="LonePair"/>
  <graphic id="3" BoundingBox="10 20 50 40" GraphicType="Rectangle" RectangleType="RoundEdge Shaded" color="4"/>
  <curve id="4" Closed="yes" FadePercent="300" color="4" CurvePoints="60 20 60 20 100 20 100 40 100 40 60 40"/>
</page></CDXML>"#;
        let doc = parse_cdxml_document(xml).expect("parse symbol/shaded test");
        match &doc.graphics[0] {
            GraphicEntity::Circle { center, radius, .. } => {
                assert!((center[0] - 109.0).abs() < 1e-3 && (*radius - 1.0).abs() < 1e-3);
            }
            other => panic!("Expected Electron circle at p0, got {:?}", other),
        }
        match &doc.graphics[1] {
            GraphicEntity::Circle { radius, .. } => assert!((*radius - (2.0 / 3.0)).abs() < 1e-3),
            other => panic!("Expected LonePair circle, got {:?}", other),
        }
        let mut no_sdk = doc;
        no_sdk.raw_xml = None;
        let scene = crate::render::scene::build_render_scene(&no_sdk, &[]);
        let stroked_count = scene.nodes.iter().filter(|n| matches!(
            &n.kind,
            crate::render::scene::SceneNodeKind::Path { stroke: Some(s), .. } if s.width >= 0.9
        )).count();
        assert!(
            stroked_count >= 2,
            "expected shaded rect border + closed fade curve outline"
        );
        let png =
            crate::render::export_cdxml_to_png(&no_sdk, 72, false).expect("non-transparent PNG");
        assert!(png.starts_with(b"\x89PNG\r\n\x1a\n"));
    }

    #[test]
    fn test_compare_cdxml_vs_molecule_to_cdxml() {
        let benzyl_str = std::fs::read_to_string("assets/nicknames/Benzyl.cdxml")
            .or_else(|_| std::fs::read_to_string("../../assets/nicknames/Benzyl.cdxml"))
            .or_else(|_| std::fs::read_to_string("tests/golden_nicknames/cdxml/Benzyl.cdxml"))
            .or_else(|_| std::fs::read_to_string("../../tests/golden_nicknames/cdxml/Benzyl.cdxml"));
        let benzyl_str = match benzyl_str {
            Ok(s) => s,
            Err(_) => return,
        };
        let doc_b1 = parse_cdxml_document(&benzyl_str).unwrap();
        let b_bounds1 = crate::export::cdxml::compute_document_logical_bounds(&doc_b1);
        let b_png1 = crate::render::export_cdxml_to_png(&doc_b1, 144, true).unwrap();
        let bw1 = u32::from_be_bytes([b_png1[16], b_png1[17], b_png1[18], b_png1[19]]);
        let bh1 = u32::from_be_bytes([b_png1[20], b_png1[21], b_png1[22], b_png1[23]]);

        let b_mol = doc_b1.merged_molecule();
        let b_xml2 = crate::molecule_to_cdxml(&b_mol);
        let doc_b2 = parse_cdxml_document(&b_xml2).unwrap();
        let b_bounds2 = crate::export::cdxml::compute_document_logical_bounds(&doc_b2);
        let b_png2 = crate::render::export_cdxml_to_png(&doc_b2, 144, true).unwrap();
        let bw2 = u32::from_be_bytes([b_png2[16], b_png2[17], b_png2[18], b_png2[19]]);
        let bh2 = u32::from_be_bytes([b_png2[20], b_png2[21], b_png2[22], b_png2[23]]);

        assert_eq!(b_bounds1, b_bounds2, "Benzyl logical bounds must match");
        assert_eq!(bw1, bw2, "Benzyl rendered PNG width must match");
        assert_eq!(bh1, bh2, "Benzyl rendered PNG height must match");
    }

    #[test]
    fn test_alcohol_metabolism_in_place_translation_and_bounds_stability() {
        let path = std::path::Path::new("assets/samples/Alcohol Metabolism.cdxml");
        let alt_path = std::path::Path::new("../../assets/samples/Alcohol Metabolism.cdxml");
        let content = std::fs::read_to_string(path)
            .or_else(|_| std::fs::read_to_string(alt_path))
            .expect("Alcohol Metabolism sample file must exist");

        let doc = parse_cdxml_document(&content).expect("parse Alcohol Metabolism cdxml");
        let orig_page = doc.page.clone();
        let orig_colortable = doc.color_table.clone();
        let orig_graphics_count = doc.graphics.len();
        let orig_text_count = doc.text_boxes.len();
        let orig_mol_count = doc.molecules.len();

        assert!(orig_mol_count >= 1);
        let first_mol = &doc.molecules[0];
        assert!(first_mol.atoms.len() > 10, "Alcohol metabolism must have multiple atoms");

        let target_atom = &first_mol.atoms[0];
        let target_id = target_atom.id;
        let orig_target_pos = target_atom.pos;

        // Collect positions of all other atoms
        let other_atoms_snapshot: Vec<(usize, [f32; 2])> = first_mol
            .atoms
            .iter()
            .filter(|a| a.id != target_id)
            .map(|a| (a.id, a.pos))
            .collect();

        // 1. Session-level history registry integration
        let mut registry = crate::history::DocumentHistoryRegistry::new();
        let initial_state = registry.open_cdxml_document("alcohol_session", doc);
        let initial_bounds = initial_state
            .raster
            .as_ref()
            .expect("initial Skia raster must be generated")
            .bounds;

        // 2. Select atom at point
        let sel = registry.select_at_point("alcohol_session", orig_target_pos[0], orig_target_pos[1], 5.0);
        assert!(sel.atom_ids.contains(&target_id), "Target atom must be hit at point");

        // 3. Translate the selected atom in-place by dx=20.0, dy=-15.0
        let translated_state = registry
            .translate_selection("alcohol_session", &[target_id], &[], &[], &[], 20.0, -15.0)
            .expect("in-place translation must succeed");

        let current_cdxml = registry
            .get_cdxml_document("alcohol_session")
            .expect("cdxml document must be retained in session");

        // Invariant 1: ONLY target atom moved
        let updated_mol = &current_cdxml.molecules[0];
        let moved_atom = updated_mol.get_atom(target_id).expect("target atom must exist");
        assert_eq!(
            moved_atom.pos,
            [orig_target_pos[0] + 20.0, orig_target_pos[1] - 15.0],
            "Only the target atom coordinates must shift by (dx, dy)"
        );

        // Invariant 2: ALL other atoms retained 100% exact original coordinates
        for (id, pos) in other_atoms_snapshot {
            let a = updated_mol.get_atom(id).expect("atom must exist");
            assert_eq!(a.pos, pos, "All other atoms must stay 100% unmoved");
        }

        // Invariant 3: Graphics, texts, page, color table, styles 100% preserved
        assert_eq!(current_cdxml.graphics.len(), orig_graphics_count);
        assert_eq!(current_cdxml.text_boxes.len(), orig_text_count);
        assert_eq!(current_cdxml.page, orig_page, "Page bounds must not be mutated");
        assert_eq!(current_cdxml.color_table, orig_colortable, "Color table must be preserved");

        // Invariant 4: Raster bounds stability - document baseline coordinates do not jump
        let new_raster = translated_state.raster.expect("raster must be re-rendered");
        assert!(
            (new_raster.bounds[0] - initial_bounds[0]).abs() <= 1.0,
            "Document origin X must remain stable (initial: {}, new: {})",
            initial_bounds[0],
            new_raster.bounds[0]
        );
        assert!(
            (new_raster.bounds[1] - initial_bounds[1]).abs() <= 1.0,
            "Document origin Y must remain stable (initial: {}, new: {})",
            initial_bounds[1],
            new_raster.bounds[1]
        );

        // Invariant 5: Undo restores original position in-place
        let _undone_state = registry
            .undo_session("alcohol_session")
            .expect("undo must succeed");
        let restored_cdxml = registry.get_cdxml_document("alcohol_session").unwrap();
        let restored_atom = restored_cdxml.molecules[0].get_atom(target_id).unwrap();
        assert_eq!(restored_atom.pos, orig_target_pos, "Undo must restore original coordinate");

        // Invariant 6: Redo re-applies translation in-place
        let _redone_state = registry
            .redo_session("alcohol_session")
            .expect("redo must succeed");
        let redone_cdxml = registry.get_cdxml_document("alcohol_session").unwrap();
        let redone_atom = redone_cdxml.molecules[0].get_atom(target_id).unwrap();
        assert_eq!(
            redone_atom.pos,
            [orig_target_pos[0] + 20.0, orig_target_pos[1] - 15.0],
            "Redo must re-apply translated coordinate"
        );
    }
}
