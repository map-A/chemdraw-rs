# chemdraw (ChemDraw-RS Python SDK)

High-performance Python SDK and Canvas Automation Engine for ChemDraw-RS.

## Quick Start

```python
import chemdraw as cd

# 1. Parse and manipulate molecules
mol = cd.Molecule.from_smiles("CC(=O)Oc1ccccc1C(=O)O")
mol.cleanup_2d()

# 2. Compute properties & ECFP4 fingerprint
props = mol.descriptors()
print(f"Formula: {props['formula']}, MW: {props['molecular_weight']}")
fp = mol.fingerprint()

# 3. Connect to live desktop ChemDraw instance
app = cd.connect()
doc = app.active_document

with doc.transaction("Add Functionalized Benzene"):
    ring = doc.add_ring("benzene", center=(300.0, 300.0), bond_length=42.0)
    doc.cleanup()
```
