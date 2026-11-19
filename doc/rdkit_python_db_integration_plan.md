# ChemDraw-RS: RDKit C++ Core, PyO3 Python SDK, Hybrid Storage (SQLite + LanceDB), and Authoritative Canvas Architecture

> **Architectural Decisions Summary (Post Grill-Me Alignment):**
> 1. **Python Runtime & Interop**: **Dual-Mode Architecture** — Standalone Python SDK (`chemdraw` via PyO3 + maturin) for CLI / Jupyter workflows, paired with a lightweight local IPC/RPC endpoint on the desktop application for live canvas and document control.
> 2. **RDKit Compilation & Linkage**: **CMake Submodule Statically Linked into Rust** — Boost.Python is entirely eliminated. Only RDKit's pure C++ core (`GraphMol`, `SmilesParse`, `SubstructMatch`, `Descriptors`, `DataStructs`, `coordgen`) is compiled and statically linked into `chemdraw-bridge` via `cxx`.
> 3. **Database & Indexing Pipeline**: **Layered Hybrid Persistence** — SQLite (`rusqlite`) manages ACID transactions, document metadata, and physicochemical scalar properties; LanceDB (`lancedb`) indexes high-dimensional Morgan fingerprints (ECFP4/6) for sub-millisecond Tanimoto similarity and ChemBERTa multi-modal embeddings for natural language search.
> 4. **Canvas Mutation & Transaction Engine**: **Command Pattern & Transaction Context** — Rust (`chemdraw-bridge::editor`) owns all document mutations, transaction boundaries, and undo/redo history. Frontend TSX is strictly a stateless visual presentation layer.

---

## 1. System Topology & Component Architecture

```mermaid
flowchart TD
    subgraph PythonEcosystem ["Python Ecosystem"]
        Jupyter["Jupyter Notebook / CLI Script"]
        PySDK["chemdraw-python (PyO3 + maturin)"]
        StdRDKit["rdkit-wheel (Optional pip rdkit)"]
        Jupyter --> PySDK
        PySDK -.->|to_rdkit / from_rdkit| StdRDKit
    end

    subgraph DesktopApp ["ChemDraw Desktop (Tauri Shell)"]
        UI["Tauri Frontend (React + TSX)"]
        IPCDaemon["Canvas RPC / IPC Daemon (Local WebSocket / IPC)"]
        TauriCore["src-tauri Command Dispatcher"]
        UI <-->|Tauri IPC / State View| TauriCore
    end

    PySDK -->|Remote Canvas Mode (Local IPC)| IPCDaemon
    IPCDaemon --> TauriCore

    subgraph RustWorkspace ["Rust Core Engine Workspace"]
        Bridge["crates/chemdraw-bridge"]
        Editor["editor::history & tools (Transaction Engine)"]
        CXXBridge["cxx FFI Layer"]
        Storage["crates/chemdraw-storage"]
        
        TauriCore --> Bridge
        PySDK -->|Standalone Core Mode (PyO3 Direct)| Bridge
        Bridge --> Editor
        Bridge --> CXXBridge
        Bridge --> Storage
    end

    subgraph NativeCore ["RDKit C++ Static Core (No Boost.Python)"]
        RDK_Core["RDKit C++ (CMake Submodule)"]
        RDK_GraphMol["GraphMol (Atoms/Bonds/Mol)"]
        RDK_Smiles["SmilesParse (SMILES/SMARTS/InChI)"]
        RDK_Coordgen["coordgen (2D Clean Up Layout)"]
        RDK_Descriptors["Descriptors & DataStructs (ECFP4)"]
        RDK_Substruct["SubstructMatch (MCS & Query)"]
        
        CXXBridge --> RDK_Core
        RDK_Core --> RDK_GraphMol
        RDK_Core --> RDK_Smiles
        RDK_Core --> RDK_Coordgen
        RDK_Core --> RDK_Descriptors
        RDK_Core --> RDK_Substruct
    end

    subgraph StorageLayer ["Hybrid Storage Layer (chemdraw-storage)"]
        SQLiteDB["SQLite (rusqlite)\n- Documents & Sessions\n- Metadata (MW, LogP, Formula)\n- ACID Transaction Journal"]
        LanceDB["LanceDB (lancedb / Arrow)\n- ECFP4 Fingerprints (Tanimoto NN)\n- ChemBERTa Multi-Modal Embeddings"]
        Storage --> SQLiteDB
        Storage --> LanceDB
    end
```

---

## 2. RDKit CMake Integration & CXX Binding Strategy

### 2.1 Eliminating Boost.Python & Pure C++ Core Compilation
RDKit's legacy build relies on Boost.Python to generate Python bindings. We eliminate Boost.Python entirely by compiling RDKit with modern CMake options configured directly within `crates/chemdraw-bridge/build.rs`:

```cmake
# CMake flags passed to cmake::Config in build.rs:
-DRDK_BUILD_PYTHON_WRAPPERS=OFF    # Completely disable Boost.Python
-DRDK_BUILD_CPP_TESTS=OFF          # Disable tests for faster build
-DRDK_BUILD_SLN_SUPPORT=OFF
-DRDK_BUILD_AVALON_SUPPORT=OFF
-DRDK_BUILD_INCHI_SUPPORT=ON       # InChI / InChIKey support
-DRDK_BUILD_COORDGEN_SUPPORT=ON    # Official ChemDraw 2D Clean Up engine
-DRDK_INSTALL_STATIC_LIBS=ON       # Output static .a / .lib for zero runtime dependency
-DRDK_BUILD_DESCRIPTORS3D=OFF      # Minimize footprint to 2D CAD needs
```

### 2.2 CXX Bridge Architecture
Rather than raw `unsafe extern "C"` void pointers, we establish a type-safe `cxx` bridge in `crates/chemdraw-bridge/src/rdkit_ffi/mod.rs`:

```rust
#[cxx::bridge(namespace = "chemdraw::rdkit")]
pub mod ffi {
    unsafe extern "C++" {
        include!("chemdraw_bridge/c_src/rdkit_bridge.h");

        type RDKitMolecule;

        // Parsing & Conversion
        fn parse_smiles(smiles: &str) -> Result<UniquePtr<RDKitMolecule>>;
        fn to_canonical_smiles(mol: &RDKitMolecule) -> Result<String>;
        fn to_inchi(mol: &RDKitMolecule) -> Result<String>;
        fn to_inchikey(mol: &RDKitMolecule) -> Result<String>;

        // 2D Clean Up (Coordgen)
        fn clean_up_2d(mol: Pin<&mut RDKitMolecule>, target_bond_len: f32) -> Result<()>;

        // Fingerprints & Descriptors
        fn compute_morgan_fingerprint(
            mol: &RDKitMolecule,
            radius: u32,
            n_bits: u32,
        ) -> Result<Vec<u8>>; // Bit vector packed as bytes or f32 vector
        
        fn compute_descriptors(mol: &RDKitMolecule) -> Result<RDKitDescriptors>;

        // Substructure & SMARTS Searching
        fn substructure_match(
            target: &RDKitMolecule,
            smarts_query: &str,
        ) -> Result<Vec<Vec<u32>>>; // Matched atom indices
    }

    #[derive(Debug, Clone, Serialize, Deserialize)]
    pub struct RDKitDescriptors {
        pub molecular_weight: f64,
        pub exact_mass: f64,
        pub formula: String,
        pub logp: f64,
        pub tpsa: f64,
        pub hbd: u32,
        pub hba: u32,
        pub ring_count: u32,
    }
}
```

---

## 3. Python SDK (`chemdraw-python`) Architecture

### 3.1 Maturin & PyO3 Crate Structure
Create a dedicated crate `crates/chemdraw-python` within the workspace that exports standard Python module `chemdraw`:

```text
crates/chemdraw-python/
├── Cargo.toml          # crate-type = ["cdylib", "rlib"], pyo3 = { features = ["extension-module", "abi3"] }
├── pyproject.toml      # maturin build system definition
├── src/
│   ├── lib.rs          # PyO3 #[pymodule] entrypoint
│   ├── document.rs     # PyDocument with transaction context manager
│   ├── molecule.rs     # PyMolecule wrapping Rust Molecule & RDKit
│   ├── client.rs       # Remote IPC client for controlling desktop canvas
│   └── interop.rs      # Conversion to/from standard rdkit.Chem.Mol
```

### 3.2 Dual-Mode Python API Usage

#### Mode 1: Local / Jupyter Chemical Computing (No Desktop App Required)
```python
import chemdraw as cd

# 1. Parse from SMILES, InChI, or CDXML
mol = cd.Molecule.from_smiles("CC(=O)Oc1ccccc1C(=O)O")  # Aspirin

# 2. Run official 2D coordinate generation
mol.cleanup_2d()

# 3. Calculate exact descriptors and Morgan fingerprints
props = mol.descriptors()
print(f"MW: {props.molecular_weight}, LogP: {props.logp}")
fp = mol.morgan_fingerprint(radius=2, n_bits=2048)

# 4. Optional interop with standard conda/pip RDKit (zero-cost MolBlock export)
rdkit_mol = mol.to_rdkit()  # Returns rdkit.Chem.Mol
```

#### Mode 2: Live Canvas Control via Desktop IPC/RPC
```python
import chemdraw as cd

# Connect to the running ChemDraw desktop instance
app = cd.connect()
doc = app.active_document

# Execute atomic transactions with automatic Undo/Redo & canvas rerendering
with doc.transaction("Draw Functionalized Benzene"):
    # Stamp a benzene ring at logical canvas coordinates (400, 300)
    ring = doc.add_ring("benzene", center=(400, 300), bond_length=42.0)
    
    # Add nitro group to atom #0 and hydroxyl to atom #2
    doc.stamp_fragment("nitro", attach_to=ring.atoms[0])
    doc.stamp_fragment("hydroxyl", attach_to=ring.atoms[2])
    
    # Run 2D cleanup layout
    doc.cleanup()

# Substructure search on active canvas and highlight matches in red
matches = doc.find_substructure("[OH]")
doc.set_highlight(matches, color="#FF0000")
```

---

## 4. Hybrid Storage Engine (`chemdraw-storage`)

```mermaid
flowchart LR
    MolInput["Input Molecule / Canvas Drawing"] --> Engine["chemdraw-bridge Core"]
    
    Engine -->|Compute Metadata| SQLiteWriter["SQLite Storage"]
    Engine -->|Compute ECFP4 & Embeddings| LanceWriter["LanceDB Storage"]
    
    subgraph SQLite ["SQLite Database (Relational & ACID)"]
        Table_Mol["molecules table\n- id (UUID / InChIKey)\n- canonical_smiles\n- formula, mw, logp, tpsa\n- cdxml_blob"]
        Table_Docs["documents & sessions\n- undo_stack_snapshots\n- user_templates\n- custom_nicknames"]
    end
    
    subgraph Lance ["LanceDB (High-Performance Vector)"]
        Table_FP["fingerprints (1024/2048-dim)\n- Morgan Fingerprint (ECFP4)\n- Fast Tanimoto Metric Index (IVF-PQ)"]
        Table_Sem["embeddings (768-dim)\n- ChemBERTa / Mol2Vec Vectors\n- Cosine Semantic Search"]
    end
    
    SQLiteWriter --> Table_Mol
    SQLiteWriter --> Table_Docs
    LanceWriter --> Table_FP
    LanceWriter --> Table_Sem
    
    QueryClient["Search Request"] --> QueryRouter{"Hybrid Query Router"}
    QueryRouter -->|Scalar Filters: MW < 500, RingCount = 2| Table_Mol
    QueryRouter -->|Structural Similarity: Tanimoto >= 0.80| Table_FP
    QueryRouter -->|Natural Language: 'aspirin analogs'| Table_Sem
```

### 4.1 SQLite Schema Specifications
- **`molecules`**:
  `id TEXT PRIMARY KEY, inchi_key TEXT UNIQUE, smiles TEXT, formula TEXT, mw REAL, logp REAL, tpsa REAL, hbd INTEGER, hba INTEGER, cdxml TEXT, created_at INTEGER`
- **`document_history`**:
  `id TEXT PRIMARY KEY, doc_id TEXT, step_index INTEGER, command_name TEXT, op_payload BLOB, timestamp INTEGER`
- **`templates & nicknames`**:
  `name TEXT PRIMARY KEY, abbreviation TEXT, smiles TEXT, category TEXT, coordinates_json TEXT`

### 4.2 LanceDB Arrow Table Specifications
- **Table `molecular_fingerprints`**:
  - `id`: `Utf8` (Foreign key to `molecules.id`)
  - `smiles`: `Utf8`
  - `fingerprint`: `FixedSizeList[Float32, 2048]` (Binarized or count-based ECFP4 vector for fast vector metric calculation)
  - `mw`: `Float32`
- **Table `semantic_embeddings`**:
  - `id`: `Utf8`
  - `embedding`: `FixedSizeList[Float32, 768]` (ChemBERTa-768 representation)
  - `title`: `Utf8`

---

## 5. Backend-Authoritative Canvas & Transaction Engine

### 5.1 Strict Boundary Rule
> [!IMPORTANT]
> **Zero TSX Mutation Logic**: The React/TSX frontend in `ChemDraw-tauri` must never mutate document chemical structures or manage undo/redo transactions in `documentStore.ts`.
> The frontend's role is strictly:
> 1. Listening to pointer/drag events on the canvas.
> 2. Forwarding tool interactions to Tauri IPC commands (`doc_apply_chem_tool`, `doc_undo`, `doc_redo`).
> 3. Rendering native SVG / Skia pixel output delivered by Rust.

### 5.2 Transaction & Command Pattern in `chemdraw-bridge::editor`
```rust
pub struct DocumentTransaction {
    pub transaction_id: String,
    pub name: String,
    pub timestamp: u64,
    pub ops: Vec<TransactionOp>,
}

pub enum TransactionOp {
    AddAtom { atom: Atom },
    RemoveAtom { atom_id: usize, cached_atom: Atom, attached_bonds: Vec<Bond> },
    AddBond { bond: Bond },
    ModifyBond { bond_id: usize, old_type: BondType, new_type: BondType },
    ApplySymbol { atom_id: usize, old_symbol: Option<String>, new_symbol: String },
    SetFullMolecule { prev: Box<Molecule>, next: Box<Molecule> },
}
```

Every command is reversible. When a transaction completes (whether triggered by a user clicking a tool or a Python script running `with doc.transaction("name"):`), the engine commits the transaction, appends it to the Undo stack, clears the Redo stack, invalidates the raster render cache, and emits an event to the UI.

---

## 6. Implementation Roadmap

### Phase 1: RDKit CMake Submodule Integration
1. Initialize `rdkit/rdkit` as a git submodule in `vendor/rdkit` (shallow clone, pinned to stable release e.g. `Release_2024_03_x`).
2. Update `crates/chemdraw-bridge/build.rs` with `cmake::Config` targeting pure C++ core with `RDK_BUILD_PYTHON_WRAPPERS=OFF`.
3. Verify static linkage on macOS and Linux.

### Phase 2: CXX FFI Cheminformatics Layer
1. Implement `crates/chemdraw-bridge/c_src/rdkit_bridge.h` and `.cpp` wrapping `ROMol`, `RWMol`, `SmilesParse`, `coordgen`, and `MorganFingerprints`.
2. Connect `chemdraw_bridge::cxx_rdkit` module in Rust with safe wrappers.
3. Add comprehensive Rust unit tests validating SMILES round-trip, InChIKey generation, and 2D cleanup coordinate stability.

### Phase 3: Hybrid Storage Integration (`chemdraw-storage`)
1. Extend `crates/chemdraw-storage/src/vector.rs` with explicit 2048-dim ECFP4 fingerprint indexing and query methods.
2. Build hybrid search pipeline in `crates/chemdraw-storage/src/db/`:
   `search_similar_molecules(smiles: &str, min_similarity: f32, mw_range: (f32, f32)) -> Vec<MoleculeRecord>`

### Phase 4: `chemdraw-python` PyO3 Package & Canvas IPC Daemon
1. Create `crates/chemdraw-python` with `pyproject.toml` and `Cargo.toml` configured for `maturin`.
2. Expose `Molecule`, `Descriptors`, and `Fingerprint` PyO3 classes.
3. Implement `CanvasRpcClient` connecting to desktop Tauri IPC/WebSocket for live canvas manipulation.

### Phase 5: TSX Frontend Cleanup & Strict View Delegation
1. Remove any remaining local chemical calculation/mutation code in `ChemDraw-tauri/frontend/src/store/documentStore.ts`.
2. Bind all tool buttons (Bonds, Chains, Rings, Fragments, Charges) exclusively to `doc_apply_chem_tool`.
3. Retain uncommitted working changes in `renderers/` as instructed.
