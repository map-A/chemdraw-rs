/**
 * ChemDraw-RS Document Session Manager
 * Aligned with GPUI document session (chem-bridge/chemdraw-gpui/src/document/session.rs).
 */

import { type DocumentIdentity, createDocumentIdentity } from './identity';
import { type Molecule } from '../types/chem';
import { createEmptyMolecule } from './model';

export interface DocumentSession {
  identity: DocumentIdentity;
  molecule: Molecule;
}

export class DocumentSessionManager {
  private sessions: Map<string, DocumentSession> = new Map();
  private activeDocId: string | null = null;

  constructor() {
    const initial = this.createSession('Untitled-1');
    this.activeDocId = initial.identity.id;
  }

  public createSession(title = 'Untitled', initialMol?: Molecule): DocumentSession {
    const identity = createDocumentIdentity(title);
    const session: DocumentSession = {
      identity,
      molecule: initialMol ? structuredClone(initialMol) : createEmptyMolecule(),
    };
    this.sessions.set(identity.id, session);
    return session;
  }

  public getSession(id: string): DocumentSession | undefined {
    return this.sessions.get(id);
  }

  public getActiveSession(): DocumentSession | null {
    if (!this.activeDocId) return null;
    return this.sessions.get(this.activeDocId) || null;
  }

  public setActiveSession(id: string): boolean {
    if (this.sessions.has(id)) {
      this.activeDocId = id;
      return true;
    }
    return false;
  }

  public closeSession(id: string): boolean {
    if (this.sessions.has(id)) {
      this.sessions.delete(id);
      if (this.activeDocId === id) {
        const remaining = Array.from(this.sessions.keys());
        this.activeDocId = remaining.length > 0 ? remaining[0] : null;
      }
      return true;
    }
    return false;
  }

  public getAllSessions(): DocumentSession[] {
    return Array.from(this.sessions.values());
  }
}

export const documentSessionManager = new DocumentSessionManager();
