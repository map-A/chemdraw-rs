/**
 * ChemDraw-RS Command Registry
 * Aligned with GPUI commands architecture (chem-bridge/chemdraw-gpui/src/commands/dispatch.rs).
 */

export interface CommandItem {
  id: string;
  title: string;
  category?: string;
  shortcut?: string;
  disabled?: boolean;
  execute: () => void | Promise<void>;
}

class CommandRegistry {
  private commands: Map<string, CommandItem> = new Map();

  public register(cmd: CommandItem): () => void {
    this.commands.set(cmd.id, cmd);
    return () => {
      this.commands.delete(cmd.id);
    };
  }

  public get(id: string): CommandItem | undefined {
    return this.commands.get(id);
  }

  public async execute(id: string): Promise<boolean> {
    const cmd = this.commands.get(id);
    if (!cmd || cmd.disabled) return false;
    await cmd.execute();
    return true;
  }

  public getAll(): CommandItem[] {
    return Array.from(this.commands.values());
  }
}

export const commandRegistry = new CommandRegistry();
