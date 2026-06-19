import { useState } from "react";
import {
  ArrowRight,
  Bell,
  Blocks,
  Eye,
  Flame,
  Hand,
  LogIn,
  LogOut,
  Menu,
  MinusSquare,
  Pause,
  Play,
  RotateCcw,
  Waves,
  X,
} from "lucide-react";
import { TOOL_LABELS, TOOL_ORDER } from "../../game/constants";
import { useGameStore, useGlobalToolAction } from "../../game/gameStore";
import { getLevel } from "../../game/levels";
import { ToolType } from "../../game/types";
import { formatTime } from "../../utils/math";

const icons: Record<ToolType, JSX.Element> = {
  select: <Hand size={17} />,
  direction: <ArrowRight size={17} />,
  barrier: <Blocks size={17} />,
  remove: <MinusSquare size={17} />,
  exit_open: <LogOut size={17} />,
  exit_close: <LogIn size={17} />,
  slow_flow: <Waves size={17} />,
  announcement: <Bell size={17} />,
  bfs_view: <Eye size={17} />,
  heatmap: <Flame size={17} />,
};

export default function MobileGameMenu() {
  const [open, setOpen] = useState(false);
  const currentLevel = useGameStore((state) => state.currentLevel);
  const elapsedTime = useGameStore((state) => state.elapsedTime);
  const selectedTool = useGameStore((state) => state.selectedTool);
  const setTool = useGameStore((state) => state.setTool);
  const togglePause = useGameStore((state) => state.togglePause);
  const restartLevel = useGameStore((state) => state.restartLevel);
  const returnToMenu = useGameStore((state) => state.returnToMenu);
  const stats = useGameStore((state) => state.stats);
  const alerts = useGameStore((state) => state.alerts);
  const gameStatus = useGameStore((state) => state.gameStatus);
  const level = getLevel(currentLevel);

  const chooseTool = (tool: ToolType) => {
    if (tool === "slow_flow" || tool === "announcement") useGlobalToolAction(tool);
    setTool(tool);
    setOpen(false);
  };

  const leaveGame = () => {
    setOpen(false);
    returnToMenu();
  };

  return (
    <div className="mobile-game-menu">
      <button className="mobile-menu-fab" onClick={() => setOpen(true)} aria-label="O'yin menyusini ochish">
        <Menu size={24} />
        <span>Menyu</span>
      </button>

      {open && (
        <section className="mobile-menu-sheet" aria-label="Mobil o'yin menyusi">
          <div className="mobile-menu-header">
            <div>
              <strong>{level.name}</strong>
              <span>{formatTime(elapsedTime)} · {stats.activeAgents} agent</span>
            </div>
            <button className="mobile-icon-btn" onClick={() => setOpen(false)} aria-label="Menyuni yopish">
              <X size={20} />
            </button>
          </div>

          <div className="mobile-quick-stats">
            <span>Score <strong>{stats.score}</strong></span>
            <span>Danger <strong>{Math.round(stats.dangerLevel)}%</strong></span>
            <span>Panic <strong>{Math.round(stats.panicLevel)}%</strong></span>
            <span>Safe <strong>{stats.safeAgents}</strong></span>
          </div>

          <div className="mobile-alert-strip">
            {alerts[0] ?? "Oqim barqaror. Maydonni kuzating."}
          </div>

          <div className="mobile-section-title">Asboblar</div>
          <div className="mobile-tool-grid">
            {TOOL_ORDER.map((tool) => (
              <button
                key={tool}
                className={`mobile-tool-btn ${selectedTool === tool ? "active" : ""}`}
                onClick={() => chooseTool(tool)}
              >
                {icons[tool]}
                <span>{TOOL_LABELS[tool]}</span>
              </button>
            ))}
          </div>

          <div className="mobile-game-actions">
            <button
              className="mobile-action-btn"
              onClick={() => {
                setOpen(false);
                togglePause();
              }}
            >
              {gameStatus === "paused" ? <Play size={17} /> : <Pause size={17} />}
              {gameStatus === "paused" ? "Davom etish" : "Pause"}
            </button>
            <button
              className="mobile-action-btn"
              onClick={() => {
                setOpen(false);
                restartLevel();
              }}
            >
              <RotateCcw size={17} />
              Qayta boshlash
            </button>
            <button className="mobile-action-btn danger" onClick={leaveGame}>
              <LogOut size={17} />
              O'yinni tark etish
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
