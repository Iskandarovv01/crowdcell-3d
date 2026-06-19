import { levels } from "../../game/levels";
import { useGameStore } from "../../game/gameStore";

export default function LevelSelect() {
  const startLevel = useGameStore((state) => state.startLevel);
  const returnToMenu = useGameStore((state) => state.returnToMenu);

  return (
    <section className="screen">
      <div className="menu-panel">
        <button className="small-btn" onClick={returnToMenu}>
          Menyuga qaytish
        </button>
        <h2>Level tanlash</h2>
        <p className="subtitle">10 ta Tashkent safety scenario. Har birida alohida crowd flow muammosi bor.</p>
        <div className="level-grid">
          {levels.map((level) => (
            <article className="level-card" key={level.id}>
              <span className="badge">{level.difficulty}</span>
              <h3>
                {level.id}. {level.name}
              </h3>
              <p>
                <strong>{level.location}</strong>
              </p>
              <p>{level.story}</p>
              <p>{level.objective}</p>
              <p className="empty-note">{level.specialMechanic}</p>
              <button className="primary-btn" onClick={() => startLevel(level.id)}>
                Boshlash
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
