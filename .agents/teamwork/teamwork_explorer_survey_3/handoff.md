# Handoff Report: ChemTool Editing & Test Suite / Verification Resources Survey

## 1. Observation

### 1.1 ChemTool User-Initiated Editing Actions and Data Structures

Direct inspection of `ChemDraw-tauri/frontend/src/` and `crates/chemdraw-bridge/src/` revealed the end-to-end mechanism by which ChemTool actions are initiated, dispatched, and handled:

1. **Tool Switch & Selection State (`ChemToolsBox.tsx:473-500`, `documentStore.ts:752-780`)**:
   - Tool activation occurs via `store.setActiveTool(toolId: ChemTool)` in `documentStore.ts:752`:
     ```typescript
     public setActiveTool(tool: ChemTool) {
       this.activeTool = tool;
       if (tool !== 'template') {
         this.activeTemplate = null;
       }
       this.notify();
     }
     ```
   - Notice that `setActiveTool` is purely an active-tool pointer mutation. However, in `ChemToolsBox.tsx:477-500`, a double-click handler triggers immediate placement:
     ```typescript
     if (isDoubleClick) {
       const targetDocId = store.activeDocId;
       if (toolId.startsWith('ring_')) {
         await store.applyRingTool(toolId, { type: 'BlankSpace', id: [400, 300] }, 0, 1.0, targetDocId);
       } else if (toolId.startsWith('atom_')) {
         const handled = await store.applyToolActionWithBackend(toolId, [400, 300], undefined, undefined, undefined, targetDocId);
         if (!handled) {
           const elem = toolId.replace('atom_', '').toUpperCase() as ElementSymbol;
           store.addAtom(elem, [400, 300], targetDocId);
         }
       }
     }
     ```

2. **Canvas Event Dispatching (`toolDispatcher.ts`, `chemToolHandler.ts`, `selectHandler.ts`, `shapeHandler.ts`)**:
   - **Adding Atoms & Bonds**:
     - *Bond tool* (`tool.startsWith('bond_')`):
       - Clicking empty canvas invokes `store.addAtom('C', [Math.round(wx), Math.round(wy)], targetDocId)` (`toolDispatcher.ts:413`), creating a new carbon atom and entering bond drag mode (`dragStartAtom`).
       - Releasing mouse on empty space calls `store.addAtomAndBond('C', [Math.round(wx), Math.round(wy)], state.dragStartAtom, bType, ctx.targetDocId)` (`toolDispatcher.ts:775`, `documentStore.ts:1420`).
       - Releasing mouse on an existing atom calls `store.addBond(state.dragStartAtom, hitAtom.id, bType, ctx.targetDocId)` (`toolDispatcher.ts:763`, `documentStore.ts:1473`).
     - *Atom tool* (`tool.startsWith('atom_')`):
       - Handled by `handleAtomToolClick` (`chemToolHandler.ts:143-173`). Clicking empty canvas invokes `store.addAtom(elem, [wx, wy], targetDocId)`. Clicking an existing atom mutates `a.element = elem`.
   - **Bond Type Modification / Cycling**:
     - Handled by `handleBondToolClick` (`chemToolHandler.ts:175-210`). Clicking an existing bond invokes:
       ```typescript
       const bType = parseBondType(tool);
       const success = await ctx.store.applyChemTool(
         { action: 'ModifyBond', payload: { bond_id: hitBondId, new_bond_type: bType } },
         ctx.targetDocId
       );
       ```
       If offline or failed, falls back to mutating `mol.bonds[i].bond_type = bType`.
   - **Moving Atoms & Selection**:
     - Handled by `handleSelectionDrag` in `selectHandler.ts:102-153`.
     - Drags selected atoms, endpoints of selected bonds, shapes, and texts by `(dx, dy)`.
     - Calls `store.setMolecule(..., false)` during drag for transient rendering, and commits `store.setMoleculeWithPrev(currentMol, initialMol)` on `dispatchMouseUp`.
   - **Deleting Atoms & Bonds**:
     - Eraser tool (`eraser`): invokes `handleEraserClick` (`selectHandler.ts:4-28`), identifying the hit atom, bond, shape, or text, selecting it, and calling `store.deleteSelected(ctx.targetDocId)`.
     - Keyboard shortcut (`Backspace` / `Delete`): invokes `store.deleteSelected(targetDocId)` in `InfiniteCanvas.tsx:721`.
     - `deleteSelected()` (`documentStore.ts:1275-1309`) removes selected atoms and all bonds connected to them, as well as selected bonds, arrows, brackets, shapes, and texts.
   - **Chemical Symbols & Charges**:
     - Handled by `handleChargeToolClick` (`chemToolHandler.ts:77-141`). Dispatches `ApplySymbol` (`charge_plus`, `charge_minus`, `radical`, `lone_pair`, `delta_plus`, `delta_minus`) to `applyChemTool`, with frontend fallback updating `a.charge`, `a.partial_charge`, `a.has_radical`, or `a.has_lone_pair`.
   - **Rings & Fragment Stamping**:
     - Rings (`ring_benzene`, `ring_cyclohexane`, `ring_cyclopentane`, etc.): `handlePrimitivePlacement` / `handleRingToolClick` (`chemToolHandler.ts:25-75`) dispatches to `store.applyRingTool` (`documentStore.ts:1712-1747`), which invokes Tauri command `doc_apply_ring_tool`.
     - Fragments (`phenyl`, `tertbutyl`, `isopropyl`, `acetyl`, `nitro`, `hydroxyl`, `boc`, `ts`, etc.): dispatches `StampFragment` to `store.applyChemTool`.

3. **Data Structures Manipulated**:
   - **Frontend Data Model (`ChemDraw-tauri/frontend/src/types/chem.ts`, `documentStore.ts:60-148`)**:
     - `Molecule`:
       - `atoms: Atom[]`: `{ id: number, element: ElementSymbol, pos: [number, number], charge: number, custom_label?: string, formatted_spans?: TextSpan[], pos_z?: number, ... }`
       - `bonds: Bond[]`: `{ id: number, source: number, target: number, bond_type: BondType, stereo?: string, position?: string, double_position?: string }`
       - `arrows: ReactionArrow[]`: `{ id: number, start_pos: [number, number], end_pos: [number, number], arrow_type: string }`
       - `brackets: DrawingBracket[]`: `{ id: number, start_pos: [number, number], end_pos: [number, number], bracket_type: string, subscript?: string }`
       - `texts: TextAnnotation[]`: `{ id: number, pos: [number, number], text: string, fontSize?: number, fontFamily?: string, color?: string }`
       - `shapes: DrawingShape[]`: `{ id: number, shape_type: string, start_pos: [number, number], end_pos: [number, number] }`
     - `DocumentItem`:
       - `molecule: Molecule`
       - `selectedAtomIds: Set<number>`, `selectedBondIds: Set<number>`, `selectedArrowIds: Set<number>`, `selectedBracketIds: Set<number>`, `selectedTextIds: Set<number>`, `selectedShapeIds: Set<number>`
       - `hoveredAtomId: number | null`, `hoveredBondId: number | null`
       - `nativeRenderResult?: NativeCdxmlRenderState`: `{ imageBitmap: ImageBitmap, bounds: [number, number, number, number], pageBounds: [number, number, number, number] }`
       - `isDirty: boolean`
       - `pan: [number, number]`, `zoom: number`
       - `history: Molecule[]`, `historyManager: HistoryManager`
   - **Backend Data Model (`crates/chemdraw-bridge/src/model/mod.rs`, `crates/chemdraw-bridge/src/editor/history.rs`)**:
     - `chemdraw_bridge::model::Molecule`: Rust mirror of atoms, bonds, arrows, brackets, texts, and styles.
     - `global_history()` -> `HistorySession`:
       - `molecules: HashMap<String, Molecule>` (keyed by `doc_id`)
       - `histories: HashMap<String, TransactionManager>` (undo/redo stacks)

4. **The Root Cause Mechanism Observed in Code**:
   - In `ChemDraw-tauri/frontend/src/store/documentStore.ts:2295-2385`, `readChemicalFile` loads CDXML:
     ```typescript
     const loaded = await readChemicalFile(filePath);
     ...
     current.molecule = molecule;
     current.nativeRenderResult = nativeRenderResult;
     current.isDirty = false;
     ```
   - **Critical Omission**: `docOpen(current.id, molecule)` is imported at line 47 of `documentStore.ts` but is **never called anywhere in `documentStore.ts`**!
   - In `ChemDraw-tauri/src-tauri/src/lib.rs:1588-1605` (`doc_apply_chem_tool`):
     ```rust
     #[tauri::command]
     fn doc_apply_chem_tool(
         doc_id: String,
         payload: chemdraw_bridge::editor::tools::ChemToolPayload,
     ) -> Result<ApplyChemToolResultDto, String> {
         let prev_mol;
         let next_mol;
         let tool_res;
         {
             let mut history = chemdraw_bridge::editor::global_history()
                 .lock()
                 .map_err(|e| e.to_string())?;
             let mol = history.ensure_molecule_mut(&doc_id);
     ```
   - In `crates/chemdraw-bridge/src/editor/history.rs:494-502`:
     ```rust
     pub fn ensure_molecule_mut(&mut self, doc_id: &str) -> &mut Molecule {
         if !self.molecules.contains_key(doc_id) {
             self.molecules.insert(doc_id.to_string(), Molecule::default());
             self.histories.insert(doc_id.to_string(), TransactionManager::new());
         }
         self.molecules.get_mut(doc_id).expect(...)
     }
     ```
   - Because `doc_open` was never called when the CDXML file loaded, `doc_id` does NOT exist in backend `global_history()`. `ensure_molecule_mut` inserts an **empty molecule** (`Molecule::default()`).
   - The backend applies the tool action to this empty molecule and returns it in `ApplyChemToolResultDto`.
   - In frontend `documentStore.ts:1760-1763`:
     ```typescript
     if (res && res.document_state) {
       doc.molecule = res.document_state.molecule;
       doc.isDirty = true;
       this.queueSessionDraftSave(doc);
     ```
   - As a result, the entire loaded CDXML molecule structure is instantly overwritten and destroyed!
   - Furthermore, because `doc.isDirty` is set to `true`, in `InfiniteCanvas.tsx:297`:
     `const isNativeRasterActive = !!targetDoc?.nativeRenderResult?.imageBitmap && !targetDoc.isDirty;`
     `isNativeRasterActive` becomes `false`, causing the canvas to switch from the native raster snapshot to the vector pass of the now-emptied molecule!

---

### 1.2 Inventory of Existing CDXML Test Files and Samples

Direct search across `/Users/mm/Documents/chemdraw-rs` identified **715 `.cdxml` files** categorized into 4 distinct groups:

| Group | Location | Count | Purpose & Description |
|---|---|---|---|
| **Official Sample Documents** | `assets/samples/` | 36 files | Authentic ChemDraw sample documents covering pathways, organic mechanisms, synthesis schemes, macromolecules, and cheatsheets. |
| **Integration Test CDXMLs** | `ChemDraw-tauri/test/` | 2 files | `integration_aspirin.cdxml` and `test_save.cdxml` used in Tauri desktop tests. |
| **Golden Nickname CDXMLs** | `tests/golden_nicknames/cdxml/` | 156 files | Chemical structures of 156 common nicknames/protecting groups (e.g. `Ac.cdxml`, `Boc.cdxml`, `Fmoc.cdxml`, `TMS.cdxml`, `Cbz.cdxml`). |
| **Asset Nicknames Library** | `assets/nicknames/` | 521 files | Full library of 521 monomer, peptide, nucleotide, and protecting group CDXML templates. |

#### Complete List of the 36 Official Sample CDXML Files (`assets/samples/`):
1. `Alcohol Metabolism.cdxml` (63,053 bytes)
2. `Alkenes.cdxml` (158,923 bytes)
3. `Alkynes Internal.cdxml` (148,455 bytes)
4. `Alkynes Terminal.cdxml` (153,211 bytes)
5. `Antigen Pathway.cdxml` (23,938 bytes)
6. `Carbon Hybridization.cdxml` (204,402 bytes)
7. `Catecholamines.cdxml` (24,670 bytes)
8. `Cell Structure.cdxml` (116,157 bytes)
9. `Citric Acid Cycle.cdxml` (114,332 bytes)
10. `Codon Triplets.cdxml` (85,766 bytes)
11. `Condensation.cdxml` (289,865 bytes)
12. `Constitutional Isomerism.cdxml` (158,867 bytes)
13. `Creatine Synthesis.cdxml` (25,725 bytes)
14. `Cyclic Peptide.cdxml` (60,144 bytes)
15. `Endocrine System.cdxml` (537,187 bytes)
16. `GPCR Pathway.cdxml` (28,084 bytes)
17. `Grignard C-C.cdxml` (163,672 bytes)
18. `Grignard C-X.cdxml` (158,054 bytes)
19. `HIV Infections.cdxml` (367,330 bytes)
20. `Hotkeys Cheat Sheet for macOS.cdxml` (9,454,420 bytes)
21. `Hotkeys Cheat Sheet.cdxml` (9,454,420 bytes)
22. `Human Insulin.cdxml` (201,060 bytes)
23. `JAK STAT Pathway.cdxml` (23,769 bytes)
24. `Nucleophilic Substitution Sn2.cdxml` (168,721 bytes)
25. `PTEN Pathway.cdxml` (25,064 bytes)
26. `Pituitary Hormones.cdxml` (94,222 bytes)
27. `RTKRAS Pathway.cdxml` (30,457 bytes)
28. `Shortcuts Cheat Sheet for macOS.cdxml` (295,240 bytes)
29. `Shortcuts Cheat Sheet.cdxml` (294,916 bytes)
30. `Solid-phase Peptide Synthesis.cdxml` (40,094 bytes)
31. `Stereoisomerism.cdxml` (229,644 bytes)
32. `Vasopressin Peptides.cdxml` (1,000,659 bytes)
33. `b-Cypermethrin (stereochemistry).cdxml` (32,808 bytes)
34. `mTor Signalling.cdxml` (67,699 bytes)
35. `p53 Pathway.cdxml` (38,928 bytes)
36. `pBI Plasmid.cdxml` (14,909 bytes)

**Golden Reference Pairing**:
Every single one of these 36 files has an authoritative ChemDraw-rendered baseline PNG in `tests/golden/chemdraw/<filename>.png` (total 56,192 KB).

---

### 1.3 Inventory of Existing Tests

1. **Rust Test Suites**:
   - `tests/roundtrip_samples.rs`:
     - Parses all 36 sample CDXML files into `Molecule` via `cdxml_to_molecule()`.
     - Serializes back to CDXML via `molecule_to_cdxml()`.
     - Re-parses and asserts strict equality of atom count and bond count.
   - `crates/chemdraw-bridge/src/cdxml/tests.rs` (14 unit tests):
     - Parses full CDXML with styling, page bounds, graphics, arrows, brackets, subscript formatted spans, and verifies structure integrity.
   - `crates/chemdraw-bridge/src/editor/tools.rs` (4 unit tests):
     - `test_chain_generation_blank_and_attachment`: tests acyclic chain creation.
     - `test_modify_bond_and_apply_symbol`: tests modifying bond type (Single, Double, HashParallel, DoubleEither, Aromatic) and applying charges.
     - `test_stamp_fragment_tertbutyl_and_acetyl`: tests stamping functional groups and superatoms.
     - `test_text_operations_insert_update_and_formula_format`: tests inline text operations.
   - `crates/chemdraw-bridge/src/editor/rings.rs` (4 unit tests):
     - Tests ring placement in blank space, spiro attachment to an atom, and ring fusion on a bond.
   - `crates/chemdraw-bridge/src/editor/history.rs` (2 unit tests):
     - Tests undo/redo transaction stack with `TransactionManager` and `HistorySession`.
   - `crates/chemdraw-structure/src/clean_up.rs`:
     - Tests native CoordGen 2D layout cleanup on benzene.
   - `ChemDraw-tauri/src/bin/golden_diff.rs`:
     - Compares pixel-by-pixel rendering of samples against ChemDraw golden PNGs.

2. **Frontend Vitest Test Suite (`ChemDraw-tauri/frontend/`)**:
   - Execution command: `pnpm --dir ChemDraw-tauri/frontend test`
   - Verified result: **5 test files, 45 tests passing in 938ms**.
   - `src/store/__tests__/documentStore.test.ts` (7 tests): tests document creation, reactive structure, selection, stamping, pasting.
   - `src/canvas/renderers/__tests__/renderers.test.ts` (8 tests): tests double bond positioning, bond style mapping, atom/bond compile passes.
   - `src/canvas/renderers/__tests__/depthPerspective.test.ts` (8 tests): tests 3D perspective rotation, depth fading, Z scaling.
   - `src/store/__tests__/workbenchLayoutStore.test.ts` (15 tests): tests UI layout and docking.
   - `src/store/__tests__/multimodalTabs.test.ts` (7 tests): tests multi-tab switching and lifecycle.

---

## 2. Logic Chain

1. **Premise 1**: When a CDXML file is opened in `ChemDraw-tauri`, `readChemicalFile` correctly parses the CDXML into `loaded.molecule` and generates `loaded.raw_content` with `nativeRenderResult` (`export_cdxml_to_png`). At this stage, `doc.isDirty` is `false`, and `InfiniteCanvas` displays the bit-perfect raster image.
2. **Premise 2**: `documentStore.ts` does NOT register this loaded molecule in backend `global_history()` because `docOpen(doc.id, doc.molecule)` is never invoked.
3. **Premise 3**: When the user switches to or operates ChemTool (e.g., clicking on a bond to cycle bond type, clicking an atom to change charge, or double-clicking a tool button):
   - The frontend calls `store.applyChemTool(...)` -> `docApplyChemTool(...)` or `store.applyRingTool(...)` -> `docApplyRingTool(...)`.
   - The backend runs `let mol = history.ensure_molecule_mut(&doc_id);`.
   - Because `doc_id` was never opened in `global_history()`, `ensure_molecule_mut` creates a blank `Molecule::default()`.
   - The backend performs the tool edit on this empty molecule, and returns the resulting single atom/bond as the entire document state.
   - The frontend accepts this corrupted document state (`doc.molecule = res.document_state.molecule`), sets `doc.isDirty = true`, and clears/invalidates `nativeRenderResult`.
   - The canvas switches from displaying the 36-sample CDXML drawing to displaying the newly empty or distorted molecule!
4. **Premise 4**: In addition, simply switching `activeTool` (e.g. from `marquee` to `bond_single`) must be guaranteed to have zero side effects on coordinates, layout, dirty status, or the active raster pass.
5. **Deduction**: Resolving the bug requires:
   - Synchronizing the loaded molecule to the backend history session upon file open (`docOpen(doc.id, doc.molecule)`).
   - Ensuring `setActiveTool` is strictly a tool-pointer switch with zero layout/normalization side effects.
   - Ensuring `InfiniteCanvas` preserves visual rendering across tool switches without clearing `nativeRenderResult` or triggering layout recalculations.
   - Ensuring that when user-initiated edits are performed, the backend operates on the real loaded molecule, modifying only the target atom/bond while leaving all other atoms and bonds at their exact original coordinates.

---

## 3. Caveats

- **Web Mode vs Tauri Mode**: In pure web/wasm mode, `isTauri` is false, so backend IPC calls (`doc_apply_chem_tool`, `doc_open`) are bypassed in favor of local fallback logic. In Tauri desktop mode, the Rust backend is authoritative. The fix must ensure both environments are kept consistent.
- **Double-Click Button Behavior**: In `ChemToolsBox.tsx:477-500`, double-clicking a tool button currently injects an atom or ring at hardcoded `[400, 300]`. This should not execute when switching tools via single click.
- **No Other Layout Algorithms Observed**: No hidden background thread or automatic force-directed clean-up algorithm was found running on tool switch; the layout loss is entirely driven by the session desynchronization and premature state invalidation described above.

---

## 4. Conclusion

The unwanted structure mutation and layout alteration observed when entering ChemTool edit mode on an opened CDXML document has been pinpointed:
1. **Primary Root Cause**: Missing `docOpen(doc.id, doc.molecule)` call during CDXML loading (`documentStore.ts:2340, 2374`). When ChemTool invokes `applyChemTool` / `doc_apply_chem_tool`, the backend `global_history()` has an uninitialized session and creates an empty `Molecule::default()`, replacing the loaded CDXML structure.
2. **Secondary Factor**: State transition in `InfiniteCanvas.tsx:297` where `isNativeRasterActive` drops to vector fallback upon `isDirty = true`.
3. **Verification Scope**: 36 official CDXML sample files in `assets/samples/` (with 36 paired ChemDraw golden PNGs in `tests/golden/chemdraw/`) and 156 golden nickname CDXMLs in `tests/golden_nicknames/cdxml/` provide complete, reproducible coverage for coordinate and visual preservation verification.

### Actionable Implementation Recommendations:

1. **File: `ChemDraw-tauri/frontend/src/store/documentStore.ts`**
   - In `readChemicalFile` (lines ~2340 and ~2374), immediately after setting `current.molecule = molecule`, add:
     ```typescript
     if (isTauri) {
       docOpen(current.id, molecule).catch(err => {
         console.error('Failed to initialize document in backend history session:', err);
       });
     }
     ```
   - In `createNewDocument` (lines ~199, 1032) and any other document entry points, ensure `docOpen` is invoked when a molecule is provided.
   - In `setActiveTool` (line ~752), guarantee that tool switching never touches `doc.isDirty`, never mutates coordinates, and never clears `doc.nativeRenderResult`.

2. **File: `ChemDraw-tauri/src-tauri/src/lib.rs`**
   - In `doc_apply_chem_tool` (line ~1599) and `doc_apply_ring_tool` (line ~1648), if `!history.molecules.contains_key(&doc_id)`, do not silently replace the molecule with `Molecule::default()`. Return an explicit error or ensure frontend syncs the molecule first.

3. **File: `ChemDraw-tauri/frontend/src/canvas/InfiniteCanvas.tsx`**
   - Ensure `isNativeRasterActive` remains active when changing tools, and only transitions to vector rendering once an explicit user editing mutation (e.g., adding an atom, modifying a bond) has taken place.

---

## 5. Verification Method

### 5.1 Programmatic Invariant Verification (Unit & Integration Tests)

Run the following test commands to verify layout and coordinate preservation:

1. **Frontend Vitest Suite**:
   ```bash
   pnpm --dir ChemDraw-tauri/frontend test
   ```
   *Expected*: All 45 tests pass.
   *Add New Test in `documentStore.test.ts`*:
   - Open a sample CDXML document.
   - Snapshot every atom's `[x, y]` and every bond's `[source, target, bond_type]`.
   - Call `documentStore.setActiveTool('bond_single')`, `documentStore.setActiveTool('ring_benzene')`, `documentStore.setActiveTool('atom_c')`.
   - Assert `doc.isDirty === false`.
   - Assert `doc.nativeRenderResult` is still present.
   - Assert every atom coordinate and bond attribute matches the snapshot identically (`pos[0] === snap.pos[0] && pos[1] === snap.pos[1]`).

2. **Rust Backend Roundtrip & Coordinate Invariant Test**:
   ```bash
   cargo test --test roundtrip_samples
   cargo test -p chemdraw-bridge --lib cdxml::tests
   cargo test -p chemdraw-bridge --lib editor::tools::tests
   ```
   *Expected*: Lossless roundtrip on all 36 samples in `assets/samples/`.

3. **ChemTool Action Verification**:
   - Add integration test verifying that executing `apply_chem_tool(mol, ModifyBond { bond_id, new_bond_type })` or `apply_chem_tool(mol, Chain { ... })` on a loaded sample molecule:
     - Mutates ONLY the targeted bond or attaches the new chain.
     - Leaves all existing untouched atoms at their exact original coordinates.

### 5.2 Visual Rendering Parity Verification

Run the golden comparison tool to verify rendering parity against the 36 ChemDraw golden PNG baselines:
```bash
cargo run --example export_cdxml_sample -- "Condensation"
cargo run --example export_cdxml_sample -- "Alkenes"
cargo run --example export_cdxml_sample -- "b-Cypermethrin (stereochemistry)"
```
Verify generated PNGs match `tests/golden/chemdraw/<filename>.png`.

### 5.3 Invalidation Conditions
- Any coordinate shift (> 0.001 px) between initial CDXML load and ChemTool activation invalidates the fix.
- Any change in `doc.isDirty` upon simply switching tools invalidates the fix.
- Any failure of ChemTool editing actions (adding atom/bond, modifying bond type, deleting) on a loaded document invalidates the fix.
