import { useGameStore } from "../../game/gameStore";

export default function AlertPanel() {
  const alerts = useGameStore((state) => state.alerts);

  return (
    <section className="hud-panel left-alerts">
      <h2 className="panel-title">Alert panel</h2>
      <div className="alert-list">
        {alerts.length === 0 && <p className="empty-note">Hozircha ogohlantirish yo'q.</p>}
        {alerts.map((alert, index) => (
          <div className="alert-item" key={`${alert}-${index}`}>
            {alert}
          </div>
        ))}
      </div>
    </section>
  );
}
