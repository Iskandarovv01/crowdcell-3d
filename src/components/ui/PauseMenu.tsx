import { useGameStore } from "../../game/gameStore";

export default function PauseMenu() {
  const togglePause = useGameStore((state) => state.togglePause);
  const restartLevel = useGameStore((state) => state.restartLevel);
  const openLevelSelect = useGameStore((state) => state.openLevelSelect);
  const returnToMenu = useGameStore((state) => state.returnToMenu);

  return (
    <section className="overlay">
      <div className="overlay-panel">
        <h2>Pause</h2>
        <p className="empty-note">Simulyatsiya to'xtatildi.</p>
        <div className="overlay-actions">
          <button className="primary-btn" onClick={togglePause}>
            Davom etish
          </button>
          <button className="secondary-btn" onClick={restartLevel}>
            Qayta boshlash
          </button>
          <button className="secondary-btn" onClick={openLevelSelect}>
            Level tanlash
          </button>
          <button className="secondary-btn" onClick={returnToMenu}>
            O'yinni tark etish
          </button>
        </div>
      </div>
    </section>
  );
}
