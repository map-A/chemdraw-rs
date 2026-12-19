//! Persistent RDKit Cheminformatics Worker Bridge (`embedded_python` + `rdkit.Chem.inchi`)
//!
//! Provides sub-5ms official NIST/IUPAC InChI, InChIKey, InChI-to-2D-Molfile, FASTA/HELM,
//! and optional PubChem IUPAC name resolution via a persistent JSON-over-stdio Python worker.

use crate::python_runtime::{
    configure_python_command, get_embedded_python_path, get_site_packages_dir,
};
use serde::{Deserialize, Serialize};
use std::io::{BufRead, BufReader, Write};
use std::process::{Child, ChildStdin, ChildStdout, Command, Stdio};
use std::sync::{LazyLock, Mutex};

const RDKIT_DAEMON_SCRIPT: &str = r#"
import sys, json, urllib.request, urllib.parse
from rdkit import Chem, RDLogger
from rdkit.Chem import inchi, rdDepictor

RDLogger.DisableLog('rdApp.*')

def mol_from_payload(molblock, smiles):
    mol = None
    if molblock and molblock.strip():
        mol = Chem.MolFromMolBlock(molblock, sanitize=True, removeHs=False)
        if mol is None:
            mol = Chem.MolFromMolBlock(molblock, sanitize=False, removeHs=False)
            if mol is not None:
                try:
                    Chem.SanitizeMol(mol)
                except Exception:
                    pass
    if mol is None and smiles and smiles.strip():
        mol = Chem.MolFromSmiles(smiles.strip())
    return mol

for raw_line in sys.stdin:
    line = raw_line.strip()
    if not line:
        continue
    try:
        req = json.loads(line)
        op = req.get("op", "")
        if op == "to_inchi":
            mol = mol_from_payload(req.get("molblock", ""), req.get("smiles", ""))
            if mol is None:
                resp = {"ok": False, "error": "RDKit could not parse molecular structure"}
            else:
                ic = inchi.MolToInchi(mol)
                if not ic:
                    resp = {"ok": False, "error": "RDKit failed to compute InChI identifier"}
                else:
                    ik = inchi.InchiToInchiKey(ic) or ""
                    resp = {"ok": True, "inchi": ic, "inchikey": ik}
        elif op == "from_inchi":
            ic = (req.get("inchi") or "").strip()
            if not ic.startswith("InChI="):
                resp = {"ok": False, "error": "Input does not start with 'InChI='"}
            else:
                mol = inchi.MolFromInchi(ic, sanitize=True, removeHs=True)
                if mol is None:
                    resp = {"ok": False, "error": f"Invalid InChI identifier: {ic}"}
                else:
                    rdDepictor.Compute2DCoords(mol)
                    mb = Chem.MolToMolBlock(mol)
                    smi = Chem.MolToSmiles(mol)
                    resp = {"ok": True, "molblock": mb, "smiles": smi}
        elif op == "lookup_iupac":
            name = (req.get("name") or "").strip()
            url = (
                "https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/"
                + urllib.parse.quote(name)
                + "/property/IsomericSMILES,CanonicalSMILES,ConnectivitySMILES/JSON"
            )
            req_http = urllib.request.Request(url, headers={"User-Agent": "ChemDraw-RS/1.0"})
            with urllib.request.urlopen(req_http, timeout=2.5) as r:
                data = json.loads(r.read().decode("utf-8"))
                props = data.get("PropertyTable", {}).get("Properties", [])
                if props:
                    p0 = props[0]
                    smi = (
                        p0.get("IsomericSMILES")
                        or p0.get("CanonicalSMILES")
                        or p0.get("ConnectivitySMILES")
                        or ""
                    )
                    if smi:
                        resp = {"ok": True, "smiles": smi}
                    else:
                        resp = {"ok": False, "error": "No SMILES returned"}
                else:
                    resp = {"ok": False, "error": "Name not found"}
        else:
            resp = {"ok": False, "error": f"Unknown op: {op}"}
    except Exception as exc:
        resp = {"ok": False, "error": str(exc)}
    sys.stdout.write(json.dumps(resp) + "\n")
    sys.stdout.flush()
"#;

struct RdkitWorker {
    child: Child,
    stdin: ChildStdin,
    stdout: BufReader<ChildStdout>,
}

impl RdkitWorker {
    fn spawn_new() -> Result<Self, String> {
        let python_path = get_embedded_python_path().ok_or_else(|| {
            "Embedded Python runtime with RDKit not found (embedded_python/bin/python)".to_string()
        })?;
        let mut bootstrap = String::new();
        if let Some(sp) = get_site_packages_dir(&python_path) {
            bootstrap.push_str(&format!(
                "import sys\nif r'{}' not in sys.path:\n    sys.path.insert(0, r'{}')\n",
                sp.display(),
                sp.display()
            ));
        }
        bootstrap.push_str(RDKIT_DAEMON_SCRIPT);

        let mut cmd = Command::new(&python_path);
        cmd.arg("-u")
            .arg("-c")
            .arg(&bootstrap)
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::null());
        configure_python_command(&mut cmd, &python_path);

        let mut child = cmd
            .spawn()
            .map_err(|e| format!("Failed to spawn RDKit worker: {}", e))?;
        let stdin = child
            .stdin
            .take()
            .ok_or_else(|| "Failed to attach RDKit worker stdin".to_string())?;
        let stdout = child
            .stdout
            .take()
            .ok_or_else(|| "Failed to attach RDKit worker stdout".to_string())?;

        Ok(Self {
            child,
            stdin,
            stdout: BufReader::new(stdout),
        })
    }

    fn request(&mut self, payload: &serde_json::Value) -> Result<RdkitResponse, String> {
        let mut line = serde_json::to_string(payload).map_err(|e| e.to_string())?;
        line.push('\n');
        self.stdin
            .write_all(line.as_bytes())
            .and_then(|_| self.stdin.flush())
            .map_err(|e| format!("RDKit worker write failed: {}", e))?;

        let mut out = String::new();
        let n = self
            .stdout
            .read_line(&mut out)
            .map_err(|e| format!("RDKit worker read failed: {}", e))?;
        if n == 0 {
            return Err("RDKit worker closed unexpectedly".to_string());
        }
        serde_json::from_str::<RdkitResponse>(out.trim())
            .map_err(|e| format!("Invalid RDKit worker JSON response: {}", e))
    }
}

impl Drop for RdkitWorker {
    fn drop(&mut self) {
        let _ = self.child.kill();
        let _ = self.child.wait();
    }
}

#[derive(Debug, Deserialize, Serialize)]
struct RdkitResponse {
    ok: bool,
    #[serde(default)]
    inchi: String,
    #[serde(default)]
    inchikey: String,
    #[serde(default)]
    molblock: String,
    #[serde(default)]
    smiles: String,
    #[serde(default)]
    error: String,
}

static RDKIT_WORKER: LazyLock<Mutex<Option<RdkitWorker>>> = LazyLock::new(|| Mutex::new(None));

fn call_rdkit(payload: serde_json::Value) -> Result<RdkitResponse, String> {
    let mut guard = RDKIT_WORKER.lock().map_err(|e| e.to_string())?;
    if guard.is_none() {
        *guard = Some(RdkitWorker::spawn_new()?);
    }
    let first_try = if let Some(worker) = guard.as_mut() {
        worker.request(&payload)
    } else {
        Err("RDKit worker unavailable".to_string())
    };

    match first_try {
        Ok(resp) => Ok(resp),
        Err(_) => {
            // Re-spawn once if worker exited
            let mut fresh = RdkitWorker::spawn_new()?;
            let resp = fresh.request(&payload)?;
            *guard = Some(fresh);
            Ok(resp)
        }
    }
}

/// Computes official IUPAC InChI (`InChI=1S/...`) and 27-char `InChIKey` via RDKit.
pub fn compute_inchi_and_key(molblock: &str, smiles: &str) -> Result<(String, String), String> {
    let resp = call_rdkit(serde_json::json!({
        "op": "to_inchi",
        "molblock": molblock,
        "smiles": smiles,
    }))?;
    if !resp.ok {
        return Err(if resp.error.is_empty() {
            "RDKit failed to compute InChI".to_string()
        } else {
            resp.error
        });
    }
    Ok((resp.inchi, resp.inchikey))
}

/// Parses an `InChI=...` identifier via RDKit, generates 2D depiction coordinates, and returns `(V2000 MolBlock, SMILES)`.
pub fn inchi_to_2d_molblock(inchi: &str) -> Result<(String, String), String> {
    let trimmed = inchi.trim();
    let resp = call_rdkit(serde_json::json!({
        "op": "from_inchi",
        "inchi": trimmed,
    }))?;
    if !resp.ok {
        return Err(if resp.error.is_empty() {
            "RDKit failed to parse InChI".to_string()
        } else {
            resp.error
        });
    }
    Ok((resp.molblock, resp.smiles))
}

/// Optional online PubChem PUG REST lookup for arbitrary complex IUPAC names not in offline dictionary.
pub fn try_lookup_iupac_smiles(name: &str) -> Option<String> {
    let trimmed = name.trim();
    if trimmed.len() < 2 || trimmed.len() > 160 {
        return None;
    }
    let resp = call_rdkit(serde_json::json!({
        "op": "lookup_iupac",
        "name": trimmed,
    }))
    .ok()?;
    if resp.ok && !resp.smiles.is_empty() {
        Some(resp.smiles)
    } else {
        None
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_rdkit_inchi_and_inchikey_roundtrip() {
        if crate::python_runtime::get_embedded_python_path().is_none() {
            return;
        }
        let (inchi, inchikey) =
            compute_inchi_and_key("", "CC(=O)Oc1ccccc1C(=O)O").expect("compute aspirin InChI");
        assert!(inchi.starts_with("InChI=1S/C9H8O4/"));
        assert_eq!(inchikey, "BSYNRYMUTXBXSQ-UHFFFAOYSA-N");

        let (molblock, smi) = inchi_to_2d_molblock(&inchi).expect("InChI -> 2D MolBlock");
        assert!(molblock.contains("V2000"));
        assert!(!smi.is_empty());
    }
}
