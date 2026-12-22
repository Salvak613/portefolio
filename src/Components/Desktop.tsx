import { useState } from "react";
import DesktopIcons from "./DesktopIcons.tsx";
import MobileWarning from "./MobileWarning.tsx";
import Taskbar from "./Taskbar.tsx";
import Window from "./Window.tsx";
import { WINDOWS, type WindowId } from "./windows";
import styles from "./Desktop.module.css";

export default function Desktop() {
  // Fenêtres ouvertes, de l'arrière-plan vers le premier plan.
  const [openWindows, setOpenWindows] = useState<WindowId[]>([]);
  const [wallpaper, setWallpaper] = useState<string | null>(null);

  const openWindow = (id: WindowId) =>
    setOpenWindows((ids) =>
      ids[ids.length - 1] === id ? ids : [...ids.filter((other) => other !== id), id],
    );
  const closeWindow = (id: WindowId) =>
    setOpenWindows((ids) => ids.filter((other) => other !== id));
  const openAllWindows = () => setOpenWindows(WINDOWS.map((definition) => definition.id));

  return (
    <div
      className={styles.desktop}
      style={wallpaper ? { backgroundImage: `url(${wallpaper})` } : undefined}
    >
      <div className={styles.workspace}>
        <DesktopIcons onOpenAll={openAllWindows} />
        {WINDOWS.map(({ id, title, rect, mobileHeight, Content }) => {
          const layer = openWindows.indexOf(id);
          if (layer === -1) return null;
          return (
            <Window
              key={id}
              title={title}
              rect={rect}
              mobileHeight={mobileHeight}
              zIndex={layer + 1}
              onFocus={() => openWindow(id)}
              onClose={() => closeWindow(id)}
            >
              <Content />
            </Window>
          );
        })}
      </div>
      <MobileWarning />
      <Taskbar onOpenWindow={openWindow} onChangeWallpaper={setWallpaper} />
    </div>
  );
}
