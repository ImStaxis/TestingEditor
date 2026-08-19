import { create } from 'zustand';

export interface TerminalTab {
  id: string;
  name: string;
  shell: 'pwsh' | 'cmd' | 'teshell' | 'wsl';
  icon: string;
}

interface TerminalState {
  isOpen: boolean;
  activeTerminalId: string;
  terminals: TerminalTab[];
  height: number;

  toggleTerminal: () => void;
  openTerminal: () => void;
  closeTerminal: () => void;
  addTerminal: (shell?: 'pwsh' | 'cmd' | 'teshell' | 'wsl') => void;
  removeTerminal: (id: string) => void;
  setActiveTerminal: (id: string) => void;
  setHeight: (height: number) => void;
}

const DEFAULT_TERMINALS: TerminalTab[] = [
  { id: 'term-1', name: 'PowerShell', shell: 'pwsh', icon: 'terminal' },
  { id: 'term-2', name: 'TestingShell', shell: 'teshell', icon: 'zap' },
];

export const useTerminalStore = create<TerminalState>((set, get) => ({
  isOpen: true,
  activeTerminalId: 'term-1',
  terminals: DEFAULT_TERMINALS,
  height: 240,

  toggleTerminal: () => set((state) => ({ isOpen: !state.isOpen })),
  openTerminal: () => set({ isOpen: true }),
  closeTerminal: () => set({ isOpen: false }),

  addTerminal: (shell = 'pwsh') => {
    const { terminals } = get();
    const count = terminals.length + 1;
    const names: Record<string, string> = {
      pwsh: `PowerShell ${count}`,
      cmd: `CMD ${count}`,
      teshell: `TestingShell ${count}`,
      wsl: `WSL Ubuntu ${count}`,
    };

    const newTerm: TerminalTab = {
      id: `term-${Date.now()}`,
      name: names[shell] || `Terminal ${count}`,
      shell,
      icon: 'terminal',
    };

    set({ terminals: [...terminals, newTerm], activeTerminalId: newTerm.id, isOpen: true });
  },

  removeTerminal: (id: string) => {
    const { terminals, activeTerminalId } = get();
    const remaining = terminals.filter((t) => t.id !== id);
    if (remaining.length === 0) {
      set({ terminals: [], activeTerminalId: '', isOpen: false });
      return;
    }

    let nextActive = activeTerminalId;
    if (activeTerminalId === id) {
      nextActive = remaining[remaining.length - 1].id;
    }
    set({ terminals: remaining, activeTerminalId: nextActive });
  },

  setActiveTerminal: (id: string) => set({ activeTerminalId: id, isOpen: true }),
  setHeight: (height: number) => set({ height }),
}));
