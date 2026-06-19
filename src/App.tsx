import { useEffect } from "react";
import GameScene from "./components/scene/GameScene";
import AboutModal from "./components/ui/AboutModal";
import AlertPanel from "./components/ui/AlertPanel";
import FailureScreen from "./components/ui/FailureScreen";
import HUD from "./components/ui/HUD";
import LevelSelect from "./components/ui/LevelSelect";
import MobileGameMenu from "./components/ui/MobileGameMenu";
import PauseMenu from "./components/ui/PauseMenu";
import SettingsPanel from "./components/ui/SettingsPanel";
import StartMenu from "./components/ui/StartMenu";
import StatPanel from "./components/ui/StatPanel";
import Toolbar from "./components/ui/Toolbar";
import VictoryScreen from "./components/ui/VictoryScreen";
import { useGameStore } from "./game/gameStore";

export default function App() {
  const gameStatus = useGameStore((state) => state.gameStatus);
  const paused = useGameStore((state) => state.paused);
  const showHeatmap = useGameStore((state) => state.settings.showHeatmap);
  const togglePause = useGameStore((state) => state.togglePause);
  const restartLevel = useGameStore((state) => state.restartLevel);
  const setTool = useGameStore((state) => state.setTool);
  const returnToMenu = useGameStore((state) => state.returnToMenu);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return;
      if (event.code === "Space" && ["playing", "paused"].includes(gameStatus)) {
        event.preventDefault();
        togglePause();
      }
      if (event.code === "KeyR" && ["playing", "paused", "victory", "failure"].includes(gameStatus)) {
        restartLevel();
      }
      if (event.code === "Tab" && ["playing", "paused"].includes(gameStatus)) {
        event.preventDefault();
        setTool(showHeatmap ? "select" : "heatmap");
      }
      if (event.code === "Escape") {
        if (["playing", "paused"].includes(gameStatus)) togglePause();
        if (["settings", "about"].includes(gameStatus)) returnToMenu();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [gameStatus, restartLevel, returnToMenu, setTool, showHeatmap, togglePause]);

  const shouldRenderGame = ["playing", "paused", "victory", "failure"].includes(gameStatus);

  return (
    <main className="app-shell">
      {shouldRenderGame && <GameScene />}
      {gameStatus === "menu" && <StartMenu />}
      {gameStatus === "level_select" && <LevelSelect />}
      {gameStatus === "settings" && <SettingsPanel />}
      {gameStatus === "about" && <AboutModal />}
      {shouldRenderGame && (
        <>
          <HUD />
          <AlertPanel />
          <StatPanel />
          <Toolbar />
          <MobileGameMenu />
        </>
      )}
      {paused && gameStatus === "paused" && <PauseMenu />}
      {gameStatus === "victory" && <VictoryScreen />}
      {gameStatus === "failure" && <FailureScreen />}
    </main>
  );
}
