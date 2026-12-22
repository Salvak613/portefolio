import { useCallback, useEffect, useState } from "react";
import CvDocument from "./apps/CvDocument.tsx";
import BootScreen from "./os/BootScreen.tsx";
import Desktop from "./os/Desktop.tsx";
import HaltedScreen from "./os/HaltedScreen.tsx";
import Computer from "./scene/Computer.tsx";
import Room from "./scene/Room.tsx";
import { play } from "./sound";

/** "halted" = « vous pouvez éteindre votre ordinateur » ; "off" = écran noir. */
type Power = "boot" | "on" | "halted" | "off";

const BOOTED_KEY = "jules95.booted";

// Le démarrage ne joue qu'une fois par visite, et pas si les animations sont réduites.
const initialPower = (): Power =>
  sessionStorage.getItem(BOOTED_KEY) || window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "on"
    : "boot";

export default function App() {
  const [power, setPower] = useState(initialPower);
  const [expanded, setExpanded] = useState(false);

  const finishBoot = useCallback(() => {
    sessionStorage.setItem(BOOTED_KEY, "1");
    play("startup");
    setPower("on");
  }, []);

  const boot = () => {
    play("power");
    setPower("boot");
  };

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [expanded]);

  return (
    <>
      <Room />
      <Computer
        expanded={expanded}
        powered={power !== "off"}
        onPowerButton={() => {
          if (power === "off") return boot();
          play("power");
          setPower("off");
        }}
      >
        {power === "boot" && <BootScreen onDone={finishBoot} />}
        {power === "on" && (
          <Desktop
            expanded={expanded}
            onToggleExpanded={() => setExpanded((value) => !value)}
            onShutdown={() => {
              play("shutdown");
              setPower("halted");
            }}
            onRestart={boot}
          />
        )}
        {power === "halted" && <HaltedScreen onRestart={boot} />}
      </Computer>
      {/* Seule chose imprimée (bouton "Imprimer / PDF" ou Ctrl+P) */}
      <div className="print-only">
        <CvDocument />
      </div>
    </>
  );
}
