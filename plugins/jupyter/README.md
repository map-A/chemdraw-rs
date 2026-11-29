# ChemDraw Jupyter Chemical Computing Plugin

Jupyter Notebook plugin embedded into ChemDraw-RS desktop application.

## Key Features
- **100% Self-Contained**: Backed by standalone Python 3.11 environment configured via `uv`. No host Python dependencies.
- **Chemdraw PyO3 SDK**: Direct access to `import chemdraw as cd` for molecule construction, SMILES parsing, 2D force-directed layout, Morgan ECFP4 fingerprinting, and canvas document operations.
- **Interactive State Persistence**: Code cells share context across execution within the session.
- **Jupyter & ipykernel Integration**: Pre-configured kernel with standard execution semantics.
