import { getActiveExits } from "../../game/grid";
import { getLevel } from "../../game/levels";
import { useGameStore } from "../../game/gameStore";
import { formatTime } from "../../utils/math";

export default function HUD() {
  const currentLevel = useGameStore((state) => state.currentLevel);
  const elapsedTime = useGameStore((state) => state.elapsedTime);
  const score = useGameStore((state) => state.score);
  const stats = useGameStore((state) => state.stats);
  const grid = useGameStore((state) => state.grid);
  const fps = useGameStore((state) => state.fps);
  const settings = useGameStore((state) => state.settings);
  const returnToMenu = useGameStore((state) => state.returnToMenu);
  const level = getLevel(currentLevel);
  const activeExitCount = getActiveExits(grid).length;

  return (
    <>
      <section className="hud-panel top-left">
        <h2 className="panel-title">{level.name}</h2>
        <div className="metric-row">
          <span>Maqsad</span>
          <strong>{level.targetSafePercent}% xavfsiz</strong>
        </div>
        <div className="metric-row">
          <span>Score</span>
          <strong>{score}</strong>
        </div>
        <div className="metric-row">
          <span>Vaqt</span>
          <strong>{formatTime(elapsedTime)}</strong>
        </div>
        <p className="empty-note">{level.objective}</p>
        <button className="leave-game-btn" onClick={returnToMenu}>
          O'yinni tark etish
        </button>
      </section>

      <section className="hud-panel top-center">
        <div className="metric-row">
          <span>Danger meter</span>
          <strong>{Math.round(stats.dangerLevel)}%</strong>
        </div>
        <div className="meter danger">
          <i style={{ width: `${stats.dangerLevel}%` }} />
        </div>
        <div className="metric-row">
          <span>Panic meter</span>
          <strong>{Math.round(stats.panicLevel)}%</strong>
        </div>
        <div className="meter panic">
          <i style={{ width: `${stats.panicLevel}%` }} />
        </div>
      </section>

      <section className="hud-panel top-right">
        {settings.showFps && (
          <div className="metric-row">
            <span>FPS</span>
            <strong>{fps}</strong>
          </div>
        )}
        <div className="metric-row">
          <span>Agentlar</span>
          <strong>
            {stats.activeAgents}/{level.maxAgents}
          </strong>
        </div>
        <div className="metric-row">
          <span>O'rtacha tezlik</span>
          <strong>{stats.averageSpeed.toFixed(2)} m/s</strong>
        </div>
        <div className="metric-row">
          <span>Active exits</span>
          <strong>{activeExitCount}</strong>
        </div>
      </section>
    </>
  );
}
