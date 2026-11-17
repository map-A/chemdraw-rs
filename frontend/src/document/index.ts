/**
 * ChemDraw-RS Document Pillar
 * Aligned with GPUI document architecture (chem-bridge/chemdraw-gpui/src/document).
 */

export * from './types';
export * from './identity';
export * from './model';
export * from './session';
export * from './serialization';

// Facade re-exporting core transaction & documentStore
export * from '../core/transaction';
export { documentStore, useDocumentStore, DocumentManager } from '../store/documentStore';
