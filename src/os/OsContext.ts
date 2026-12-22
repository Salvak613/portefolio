import { createContext, useContext } from "react";
import type { AppId } from "../apps/registry";

export interface Os {
  open: (id: AppId) => void;
  close: (id: AppId) => void;
  wallpaper: string | null;
  setWallpaper: (src: string | null) => void;
}

export const OsContext = createContext<Os | null>(null);

export function useOs() {
  const os = useContext(OsContext);
  if (!os) throw new Error("useOs doit être utilisé sous <OsContext>");
  return os;
}
