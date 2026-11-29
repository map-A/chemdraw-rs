/**
 * ChemDraw-RS Command Palette Fuzzy Search
 * Aligned with GPUI commands architecture (chem-bridge/chemdraw-gpui/src/commands/palette.rs).
 */

import { type CommandItem, commandRegistry } from './registry';

export function searchCommands(query: string): CommandItem[] {
  const all = commandRegistry.getAll();
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return all;

  return all.filter((cmd) => {
    const titleMatch = cmd.title.toLowerCase().includes(trimmed);
    const categoryMatch = cmd.category?.toLowerCase().includes(trimmed);
    const idMatch = cmd.id.toLowerCase().includes(trimmed);
    return titleMatch || categoryMatch || idMatch;
  });
}
