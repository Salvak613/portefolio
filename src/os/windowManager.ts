import type { AppId } from "../apps/registry";

export interface OpenWindow {
  id: AppId;
  z: number;
  minimized: boolean;
  maximized: boolean;
}

export type WindowAction =
  | { type: "open" | "close" | "minimize" | "toggleMaximize" | "taskbar"; id: AppId }
  | { type: "openAll"; ids: AppId[] };

const topZ = (windows: OpenWindow[]) => Math.max(0, ...windows.map((w) => w.z));

/** La fenêtre au premier plan, parmi celles qui ne sont pas réduites. */
export function activeWindow(windows: OpenWindow[]): AppId | null {
  const visible = windows.filter((w) => !w.minimized).sort((a, b) => b.z - a.z);
  return visible[0]?.id ?? null;
}

const update = (windows: OpenWindow[], id: AppId, changes: Partial<OpenWindow>) =>
  windows.map((w) => (w.id === id ? { ...w, ...changes } : w));

/** Ouvre la fenêtre, ou la ramène au premier plan. */
function open(windows: OpenWindow[], id: AppId): OpenWindow[] {
  const existing = windows.find((w) => w.id === id);
  if (!existing) {
    return [...windows, { id, z: topZ(windows) + 1, minimized: false, maximized: false }];
  }
  if (!existing.minimized && existing.z === topZ(windows)) return windows;
  return update(windows, id, { z: topZ(windows) + 1, minimized: false });
}

// Le tableau reste dans l'ordre d'ouverture (celui de la barre des tâches).
export function windowsReducer(windows: OpenWindow[], action: WindowAction): OpenWindow[] {
  if (action.type === "openAll") return action.ids.reduce(open, windows);

  const { id } = action;
  switch (action.type) {
    case "open":
      return open(windows, id);
    case "close":
      return windows.filter((w) => w.id !== id);
    case "minimize":
      return update(windows, id, { minimized: true });
    case "toggleMaximize": {
      const maximized = !windows.find((w) => w.id === id)?.maximized;
      return update(open(windows, id), id, { maximized });
    }
    case "taskbar":
      return activeWindow(windows) === id ? update(windows, id, { minimized: true }) : open(windows, id);
    default:
      return windows;
  }
}
