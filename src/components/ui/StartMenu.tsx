import { Activity, Info, Play, Settings } from "lucide-react";
import { useGameStore } from "../../game/gameStore";

export default function StartMenu() {
  const startLevel = useGameStore((state) => state.startLevel);
  const openLevelSelect = useGameStore((state) => state.openLevelSelect);
  const openSettings = useGameStore((state) => state.openSettings);
  const openAbout = useGameStore((state) => state.openAbout);

  return (
    <section className="screen">
      <div className="menu-panel">
        <span className="badge">Tactical city safety simulator</span>
        <h1 className="brand-title">CrowdCell 3D</h1>
        <p className="subtitle">Toshkent jamoat joylarida olomon harakatini boshqarish simulyatori</p>
        <div className="menu-actions">
          <button className="primary-btn" onClick={() => startLevel(1)}>
            <Play size={18} /> O'yinni boshlash
          </button>
          <button className="secondary-btn" onClick={openLevelSelect}>
            <Activity size={18} /> Level tanlash
          </button>
          <button className="secondary-btn" onClick={openSettings}>
            <Settings size={18} /> Sozlamalar
          </button>
          <button className="secondary-btn" onClick={openAbout}>
            <Info size={18} /> Loyiha haqida
          </button>
        </div>
      </div>
    </section>
  );
}
