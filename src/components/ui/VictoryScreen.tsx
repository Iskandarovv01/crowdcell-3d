import { useGameStore } from "../../game/gameStore";
import { gradeFromScore } from "../../game/scoring";

export default function VictoryScreen() {
  const stats = useGameStore((state) => state.stats);
  const nextLevel = useGameStore((state) => state.nextLevel);
  const restartLevel = useGameStore((state) => state.restartLevel);
  const openLevelSelect = useGameStore((state) => state.openLevelSelect);

  return (
    <section className="overlay">
      <div className="overlay-panel">
        <span className="badge">Victory</span>
        <h2>Level bajarildi!</h2>
        <div className="selected-row">
          <span>Xavfsiz chiqqanlar</span>
          <strong>{stats.safeAgents}</strong>
        </div>
        <div className="selected-row">
          <span>O'rtacha tezlik</span>
          <strong>{stats.averageSpeed.toFixed(2)} m/s</strong>
        </div>
        <div className="selected-row">
          <span>Maksimal zichlik</span>
          <strong>{stats.densityDangerZones} danger zone</strong>
        </div>
        <div className="selected-row">
          <span>Panic peak</span>
          <strong>{Math.round(stats.panicLevel)}%</strong>
        </div>
        <div className="selected-row">
          <span>Yakuniy ball</span>
          <strong>{stats.score}</strong>
        </div>
        <div className="selected-row">
          <span>Baho</span>
          <strong>{gradeFromScore(stats.score)}</strong>
        </div>
        <div className="overlay-actions" style={{ marginTop: 14 }}>
          <button className="primary-btn" onClick={nextLevel}>
            Keyingi level
          </button>
          <button className="secondary-btn" onClick={restartLevel}>
            Qayta o'ynash
          </button>
          <button className="secondary-btn" onClick={openLevelSelect}>
            Level tanlash
          </button>
        </div>
      </div>
    </section>
  );
}
