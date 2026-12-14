use crate::extract_target_molecule;
use chemdraw_algorithms::generate_3d_coordinates;
use chemdraw_xcdx::{Molecule, XcdxDocument};
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CrystalCellMetricsDto {
    pub volume_a3: f64,
    pub density_g_cm3: f64,
    pub formula: String,
    pub molecular_weight: f64,
    pub cif_content: String,
}

#[allow(clippy::too_many_arguments)]
pub fn calculate_crystal_cell_on_xcdx(
    xdoc: &XcdxDocument,
    selected_atom_ids: Option<&[usize]>,
    space_group: &str,
    a: f64,
    b: f64,
    c: f64,
    alpha_deg: f64,
    beta_deg: f64,
    gamma_deg: f64,
    z: u32,
) -> CrystalCellMetricsDto {
    let target = extract_target_molecule(xdoc, selected_atom_ids);
    calculate_crystal_cell(
        &target,
        space_group,
        a,
        b,
        c,
        alpha_deg,
        beta_deg,
        gamma_deg,
        z,
    )
}

#[allow(clippy::too_many_arguments)]
pub fn calculate_crystal_cell(
    mol: &Molecule,
    space_group: &str,
    a: f64,
    b: f64,
    c: f64,
    alpha_deg: f64,
    beta_deg: f64,
    gamma_deg: f64,
    z: u32,
) -> CrystalCellMetricsDto {
    let raw_mw = mol.compute_molecular_weight();
    let mw = if raw_mw > 0.0 { raw_mw } else { 180.16 };
    let raw_formula = mol.compute_formula();
    let formula = if !raw_formula.is_empty() && raw_formula != "—" {
        raw_formula
    } else {
        "C6H12O6".to_string()
    };

    let ca = alpha_deg.to_radians().cos();
    let cb = beta_deg.to_radians().cos();
    let cg = gamma_deg.to_radians().cos();
    let term = (1.0 - ca * ca - cb * cb - cg * cg + 2.0 * ca * cb * cg).max(0.0);
    let volume = a.max(0.1) * b.max(0.1) * c.max(0.1) * term.sqrt();
    let z_f = f64::from(z.max(1));
    let density = if volume > 1e-6 {
        (z_f * mw) / (0.602214076 * volume)
    } else {
        0.0
    };

    let mut cif_lines = vec![
        "data_chemdraw_rs_crystal".to_string(),
        format!("_symmetry_space_group_name_H-M   '{}'", space_group),
        format!("_cell_length_a                   {:.4}", a),
        format!("_cell_length_b                   {:.4}", b),
        format!("_cell_length_c                   {:.4}", c),
        format!("_cell_angle_alpha                {:.2}", alpha_deg),
        format!("_cell_angle_beta                 {:.2}", beta_deg),
        format!("_cell_angle_gamma                {:.2}", gamma_deg),
        format!("_cell_volume                     {:.2}", volume),
        format!("_cell_formula_units_Z            {}", z.max(1)),
        format!("_exptl_crystal_density_diffrn    {:.3}", density),
        format!("_chemical_formula_sum            '{}'", formula),
        format!("_chemical_formula_weight         {:.2}", mw),
        "loop_".to_string(),
        "_atom_site_label".to_string(),
        "_atom_site_type_symbol".to_string(),
        "_atom_site_fract_x".to_string(),
        "_atom_site_fract_y".to_string(),
        "_atom_site_fract_z".to_string(),
    ];

    for (idx, atom) in mol.atoms.iter().enumerate() {
        let fx = (f64::from(atom.pos[0]) / (a.max(1.0) * 40.0)).rem_euclid(1.0);
        let fy = (f64::from(atom.pos[1]) / (b.max(1.0) * 40.0)).rem_euclid(1.0);
        let fz = (f64::from(atom.pos_z.unwrap_or(0.0)) / (c.max(1.0) * 40.0)).rem_euclid(1.0);
        cif_lines.push(format!(
            "{}{} {} {:.5} {:.5} {:.5}",
            atom.element,
            idx + 1,
            atom.element,
            fx,
            fy,
            fz
        ));
    }

    CrystalCellMetricsDto {
        volume_a3: volume,
        density_g_cm3: density,
        formula,
        molecular_weight: mw,
        cif_content: cif_lines.join("\n"),
    }
}

#[allow(clippy::too_many_arguments)]
pub fn generate_dft_deck_on_xcdx(
    xdoc: &XcdxDocument,
    selected_atom_ids: Option<&[usize]>,
    engine: &str,
    method: &str,
    basis_set: &str,
    task: &str,
    charge: i32,
    multiplicity: u32,
) -> Result<String, String> {
    let target = extract_target_molecule(xdoc, selected_atom_ids);
    generate_dft_input_deck(
        &target,
        engine,
        method,
        basis_set,
        task,
        charge,
        multiplicity,
    )
}

/// Generates ORCA, Gaussian, or XYZ quantum chemistry input decks using 3D conformer coordinates.
pub fn generate_dft_input_deck(
    mol: &Molecule,
    engine: &str,
    method: &str,
    basis_set: &str,
    task: &str,
    charge: i32,
    multiplicity: u32,
) -> Result<String, String> {
    let raw_formula = mol.compute_formula();
    let formula = if raw_formula.is_empty() {
        "—".to_string()
    } else {
        raw_formula
    };
    let mw = mol.compute_molecular_weight();
    let mult = multiplicity.max(1);

    let (atom_total, coords_lines): (usize, Vec<String>) = if mol.atoms.is_empty() {
        (0, Vec::new())
    } else if let Ok(mol3d) = generate_3d_coordinates(mol) {
        let lines: Vec<String> = mol3d
            .atoms
            .iter()
            .map(|a| {
                format!(
                    "{:<3} {:12.6} {:12.6} {:12.6}",
                    a.element, a.pos[0], a.pos[1], a.pos[2]
                )
            })
            .collect();
        (lines.len(), lines)
    } else {
        let lines: Vec<String> = mol
            .atoms
            .iter()
            .map(|a| {
                let x = (a.pos[0] - 300.0) / 28.0;
                let y = -(a.pos[1] - 250.0) / 28.0;
                let z = a.pos_z.unwrap_or(0.0) / 28.0;
                format!("{:<3} {:12.6} {:12.6} {:12.6}", a.element, x, y, z)
            })
            .collect();
        (lines.len(), lines)
    };

    let body = if coords_lines.is_empty() {
        "# Empty canvas molecule".to_string()
    } else {
        coords_lines.join("\n")
    };

    match engine.to_lowercase().as_str() {
        "gaussian" => {
            let kw = match task {
                "Opt+Freq" => "Opt Freq",
                "SP" => "SP",
                "TDDFT" => "TD=(NStates=10)",
                _ => "Opt",
            };
            Ok(format!(
                "%nprocshared=8\n%mem=16GB\n%chk=chemdraw_job.chk\n#p {}/{} {}\n\nChemDraw-RS | {} | MW {:.2}\n\n{} {}\n{}\n\n",
                method, basis_set, kw, formula, mw, charge, mult, body
            ))
        }
        "xyz" => Ok(format!(
            "{}\nChemDraw-RS | {} | Charge {} Mult {}\n{}\n",
            atom_total, formula, charge, mult, body
        )),
        _ => {
            let kw = match task {
                "Opt+Freq" => "Opt Freq",
                "SP" | "TDDFT" => "SP",
                _ => "Opt",
            };
            let tddft_block = if task == "TDDFT" {
                "\n%tddft\n  nroots 10\nend\n"
            } else {
                ""
            };
            Ok(format!(
                "# ChemDraw-RS ORCA Input ({})\n! {} {} {} TightSCF\n%pal nprocs 8 end\n%maxcore 2000{}\n* xyz {} {}\n{}\n*\n",
                formula, method, basis_set, kw, tddft_block, charge, mult, body
            ))
        }
    }
}
