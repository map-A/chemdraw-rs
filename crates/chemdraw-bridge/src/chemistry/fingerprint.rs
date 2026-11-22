//! Chemical Fingerprint Engine (Morgan / ECFP4)
//!
//! Provides authoritative chemical structural fingerprint calculations:
//! 1. ECFP4 (Extended Connectivity Fingerprint, diameter 4 / radius 2)
//! 2. 2048-bit bitset encoding with bitwise popcount
//! 3. Fast Tanimoto and Dice similarity calculations
//! 4. Float32 vector conversion for LanceDB vector store indexing

use crate::model::{BondType, Molecule};
use serde::{Deserialize, Serialize};

/// 2048-bit Morgan / ECFP4 Fingerprint representation
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct MorganFingerprint {
    /// 32 x 64-bit unsigned integers = 2048 bits
    pub bits: [u64; 32],
}

impl Default for MorganFingerprint {
    fn default() -> Self {
        Self { bits: [0u64; 32] }
    }
}

impl MorganFingerprint {
    pub const NUM_BITS: usize = 2048;

    /// Create an empty fingerprint
    pub fn new() -> Self {
        Self::default()
    }

    /// Set a bit at the given index (0..2048)
    #[inline]
    pub fn set_bit(&mut self, bit_idx: usize) {
        let idx = bit_idx % Self::NUM_BITS;
        let word = idx / 64;
        let shift = idx % 64;
        self.bits[word] |= 1u64 << shift;
    }

    /// Test if a bit is set
    #[inline]
    pub fn get_bit(&self, bit_idx: usize) -> bool {
        let idx = bit_idx % Self::NUM_BITS;
        let word = idx / 64;
        let shift = idx % 64;
        (self.bits[word] & (1u64 << shift)) != 0
    }

    /// Count total number of active (1) bits
    #[inline]
    pub fn count_ones(&self) -> u32 {
        let mut total = 0u32;
        for w in &self.bits {
            total += w.count_ones();
        }
        total
    }

    /// Calculate Tanimoto (Jaccard) similarity between two fingerprints:
    /// T(A, B) = |A ∩ B| / |A ∪ B|
    /// Returns a float in [0.0, 1.0].
    pub fn tanimoto_similarity(&self, other: &Self) -> f32 {
        let mut intersection = 0u32;
        let mut union_count = 0u32;

        for i in 0..32 {
            let a = self.bits[i];
            let b = other.bits[i];
            intersection += (a & b).count_ones();
            union_count += (a | b).count_ones();
        }

        if union_count == 0 {
            1.0
        } else {
            intersection as f32 / union_count as f32
        }
    }

    /// Calculate Dice similarity: 2 * |A ∩ B| / (|A| + |B|)
    pub fn dice_similarity(&self, other: &Self) -> f32 {
        let mut intersection = 0u32;
        let a_total = self.count_ones();
        let b_total = other.count_ones();

        for i in 0..32 {
            intersection += (self.bits[i] & other.bits[i]).count_ones();
        }

        let denom = a_total + b_total;
        if denom == 0 {
            1.0
        } else {
            (2.0 * intersection as f32) / denom as f32
        }
    }

    /// Convert 2048-bit fingerprint into a Float32 vector for LanceDB
    pub fn to_vector_f32(&self) -> Vec<f32> {
        let mut vec = Vec::with_capacity(Self::NUM_BITS);
        for i in 0..Self::NUM_BITS {
            vec.push(if self.get_bit(i) { 1.0f32 } else { 0.0f32 });
        }
        vec
    }

    /// Construct fingerprint from a Float32 vector (threshold >= 0.5)
    pub fn from_vector_f32(vec: &[f32]) -> Self {
        let mut fp = Self::new();
        for (i, &val) in vec.iter().enumerate().take(Self::NUM_BITS) {
            if val >= 0.5 {
                fp.set_bit(i);
            }
        }
        fp
    }
}

/// Compute 2048-bit Morgan Fingerprint (ECFP4: radius 2) for a given molecule.
pub fn calculate_ecfp4(mol: &Molecule) -> MorganFingerprint {
    let mut fp = MorganFingerprint::new();

    if mol.atoms.is_empty() {
        return fp;
    }

    let n = mol.atoms.len();
    let id_to_idx: std::collections::HashMap<usize, usize> = mol
        .atoms
        .iter()
        .enumerate()
        .map(|(idx, a)| (a.id, idx))
        .collect();

    // Build adjacency list: idx -> Vec<(neighbor_idx, bond_order)>
    let mut adj: Vec<Vec<(usize, u32)>> = vec![Vec::new(); n];
    for b in &mol.bonds {
        if let (Some(&i1), Some(&i2)) = (id_to_idx.get(&b.source), id_to_idx.get(&b.target)) {
            let order = match b.bond_type {
                BondType::Single => 1,
                BondType::Double
                | BondType::BoldDouble
                | BondType::DashedDouble
                | BondType::DoubleDashed
                | BondType::DoubleEither
                | BondType::DoubleOrAromatic => 2,
                BondType::Triple => 3,
                BondType::Quadruple => 4,
                BondType::Aromatic => 4,
                _ => 1,
            };
            adj[i1].push((i2, order));
            adj[i2].push((i1, order));
        }
    }

    // Step 0: Initial atom invariants (atomic number, degree, charge)
    let mut current_hashes = Vec::with_capacity(n);
    for (idx, atom) in mol.atoms.iter().enumerate() {
        let atomic_num = atom.element_enum().atomic_number() as u32;
        let degree = adj[idx].len() as u32;
        let charge = atom.charge as i32;

        // FNV-1a hash of atom invariant
        let mut h = 0x811c9dc5u32;
        h ^= atomic_num;
        h = h.wrapping_mul(0x01000193);
        h ^= degree;
        h = h.wrapping_mul(0x01000193);
        h ^= (charge as u32) & 0xFF;
        h = h.wrapping_mul(0x01000193);

        fp.set_bit((h as usize) % MorganFingerprint::NUM_BITS);
        current_hashes.push(h);
    }

    // Radius iterations: Radius 1 and Radius 2 (ECFP4)
    for _radius in 1..=2 {
        let mut next_hashes = Vec::with_capacity(n);

        for (idx, &self_hash) in current_hashes.iter().enumerate() {
            // Collect neighbor hashes with bond orders
            let mut neighbor_pairs: Vec<(u32, u32)> = adj[idx]
                .iter()
                .map(|&(nbr_idx, bond_order)| (bond_order, current_hashes[nbr_idx]))
                .collect();

            neighbor_pairs.sort_unstable();

            // Hash self + sorted neighbors
            let mut h = self_hash;
            for (bond_order, nbr_hash) in neighbor_pairs {
                h ^= bond_order;
                h = h.wrapping_mul(0x01000193);
                h ^= nbr_hash;
                h = h.wrapping_mul(0x01000193);
            }

            fp.set_bit((h as usize) % MorganFingerprint::NUM_BITS);
            next_hashes.push(h);
        }

        current_hashes = next_hashes;
    }

    fp
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::model::Molecule;

    #[test]
    fn test_morgan_fingerprint_basic() {
        let mut mol1 = Molecule::new();
        // Ethanol: C-C-O
        let a1 = mol1.add_atom("C", [0.0, 0.0]);
        let a2 = mol1.add_atom("C", [1.0, 0.0]);
        let a3 = mol1.add_atom("O", [2.0, 0.0]);
        mol1.add_bond(a1, a2, BondType::Single);
        mol1.add_bond(a2, a3, BondType::Single);

        let fp1 = calculate_ecfp4(&mol1);
        assert!(fp1.count_ones() > 0);

        // Identical molecule should have similarity 1.0
        let fp1_clone = calculate_ecfp4(&mol1);
        assert_eq!(fp1.tanimoto_similarity(&fp1_clone), 1.0);

        // Dimethyl ether: C-O-C (isomer of ethanol)
        let mut mol2 = Molecule::new();
        let b1 = mol2.add_atom("C", [0.0, 0.0]);
        let b2 = mol2.add_atom("O", [1.0, 0.0]);
        let b3 = mol2.add_atom("C", [2.0, 0.0]);
        mol2.add_bond(b1, b2, BondType::Single);
        mol2.add_bond(b2, b3, BondType::Single);

        let fp2 = calculate_ecfp4(&mol2);
        assert!(fp2.count_ones() > 0);

        let sim = fp1.tanimoto_similarity(&fp2);
        // Isomers share some features but differ in connectivity
        assert!(sim > 0.0 && sim < 1.0, "Similarity was {}", sim);

        // Test vector round-trip
        let vec_f32 = fp1.to_vector_f32();
        assert_eq!(vec_f32.len(), 2048);
        let fp1_recovered = MorganFingerprint::from_vector_f32(&vec_f32);
        assert_eq!(fp1, fp1_recovered);
    }
}
