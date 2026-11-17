/**
 * ChemDraw-RS Document Identity & Lifecycle Metadata
 * Aligned with GPUI document architecture (chem-bridge/chemdraw-gpui/src/document/identity.rs).
 */

export interface DocumentIdentity {
  id: string;
  title: string;
  filePath?: string | null;
  isDirty: boolean;
  createdAt: number;
  lastModifiedAt: number;
  readOnly?: boolean;
}

export function createDocumentIdentity(title = 'Untitled', id?: string): DocumentIdentity {
  const now = Date.now();
  return {
    id: id || `doc_${now}_${Math.random().toString(36).substring(2, 9)}`,
    title,
    filePath: null,
    isDirty: false,
    createdAt: now,
    lastModifiedAt: now,
    readOnly: false,
  };
}

export function markDocumentModified(identity: DocumentIdentity): DocumentIdentity {
  return {
    ...identity,
    isDirty: true,
    lastModifiedAt: Date.now(),
  };
}

export function markDocumentSaved(identity: DocumentIdentity, filePath?: string): DocumentIdentity {
  return {
    ...identity,
    filePath: filePath !== undefined ? filePath : identity.filePath,
    isDirty: false,
    lastModifiedAt: Date.now(),
  };
}
