import { useGameStore } from "../../game/gameStore";

export default function FailureScreen() {
  const reason = useGameStore((state) => state.failureReason);
  const restartLevel = useGameStore((state) => state.restartLevel);
  const openLevelSelect = useGameStore((state) => state.openLevelSelect);

  return (
    <section className="overlay">
      <div className="overlay-panel">
        <span className="badge" style={{ color: "var(--danger)", borderColor: "rgba(239,68,68,.55)" }}>
          Failure
        </span>
        <h2>Xavfsizlik buzildi</h2>
        <p>{reason || "Tiqilinch yoki panic kritik darajaga yetdi."}</p>
        <div className="overlay-actions">
          <button className="primary-btn" onClick={restartLevel}>
            Qayta boshlash
          </button>
          <button className="secondary-btn" onClick={openLevelSelect}>
            Level tanlash
          </button>
        </div>
      </div>
    </section>
  );
}
