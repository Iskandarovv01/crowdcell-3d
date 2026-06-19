import { INF } from "../../game/constants";
import { getCell } from "../../game/grid";
import { useGameStore } from "../../game/gameStore";

function etaText(value: number | null) {
  if (value === null) return "Hisoblanmoqda";
  return `${Math.round(value)} s`;
}

export default function StatPanel() {
  const selected = useGameStore((state) => state.selected);
  const agents = useGameStore((state) => state.agents);
  const grid = useGameStore((state) => state.grid);
  const stats = useGameStore((state) => state.stats);

  let content: JSX.Element;
  if (selected.kind === "agent") {
    const agent = agents.find((item) => item.id === selected.id);
    content = agent ? (
      <>
        <div className="selected-row">
          <span>Agent_ID</span>
          <strong>{agent.id}</strong>
        </div>
        <div className="selected-row">
          <span>Tezlik</span>
          <strong>{agent.speed.toFixed(2)} m/s</strong>
        </div>
        <div className="selected-row">
          <span>Holat</span>
          <strong>{agent.state}</strong>
        </div>
        <div className="selected-row">
          <span>E gacha masofa</span>
          <strong>{(getCell(grid, agent.cellX, agent.cellY)?.bfsDistance ?? INF) >= INF ? "Yo'l topilmadi" : getCell(grid, agent.cellX, agent.cellY)?.bfsDistance}</strong>
        </div>
        <div className="selected-row">
          <span>ETA</span>
          <strong>{etaText(agent.eta)}</strong>
        </div>
        <div className="selected-row">
          <span>Panic</span>
          <strong>{Math.round(agent.panic)}%</strong>
        </div>
      </>
    ) : (
      <p className="empty-note">Agent chiqib ketgan.</p>
    );
  } else if (selected.kind === "cell" || selected.kind === "exit") {
    const cell = getCell(grid, selected.x, selected.y);
    content = cell ? (
      <>
        <div className="selected-row">
          <span>Koordinata</span>
          <strong>
            {cell.x}, {cell.y}
          </strong>
        </div>
        <div className="selected-row">
          <span>Cell turi</span>
          <strong>{cell.type}</strong>
        </div>
        <div className="selected-row">
          <span>Density</span>
          <strong>{cell.density.toFixed(2)}</strong>
        </div>
        <div className="selected-row">
          <span>BFS distance</span>
          <strong>{cell.bfsDistance >= INF ? "Yo'l topilmadi" : cell.bfsDistance}</strong>
        </div>
        <div className="selected-row">
          <span>Heat status</span>
          <strong>{cell.heat}</strong>
        </div>
        {cell.type === "exit" && (
          <div className="selected-row">
            <span>Holat</span>
            <strong>{cell.exitActive ? "ochiq" : "yopiq"}</strong>
          </div>
        )}
      </>
    ) : (
      <p className="empty-note">Cell topilmadi.</p>
    );
  } else {
    content = <p className="empty-note">Katak, exit yoki agent tanlang.</p>;
  }

  return (
    <section className="hud-panel right-stats">
      <h2 className="panel-title">Stat panel</h2>
      {content}
      <h2 className="panel-title" style={{ marginTop: 14 }}>
        Umumiy statistika
      </h2>
      <div className="selected-row">
        <span>Xavfsiz chiqqanlar</span>
        <strong>{stats.safeAgents}</strong>
      </div>
      <div className="selected-row">
        <span>Stuck agentlar</span>
        <strong>{stats.stuckAgents}</strong>
      </div>
      <div className="selected-row">
        <span>Danger zones</span>
        <strong>{stats.densityDangerZones}</strong>
      </div>
      <div className="selected-row">
        <span>Average ETA</span>
        <strong>{etaText(stats.averageEta)}</strong>
      </div>
    </section>
  );
}
