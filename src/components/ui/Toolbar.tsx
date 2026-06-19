import {
  ArrowRight,
  Bell,
  Blocks,
  Eye,
  Flame,
  Hand,
  LogIn,
  LogOut,
  MinusSquare,
  Waves,
} from "lucide-react";
import { TOOL_LABELS, TOOL_ORDER } from "../../game/constants";
import { useGameStore, useGlobalToolAction } from "../../game/gameStore";
import { ToolType } from "../../game/types";

const icons: Record<ToolType, JSX.Element> = {
  select: <Hand size={18} />,
  direction: <ArrowRight size={18} />,
  barrier: <Blocks size={18} />,
  remove: <MinusSquare size={18} />,
  exit_open: <LogOut size={18} />,
  exit_close: <LogIn size={18} />,
  slow_flow: <Waves size={18} />,
  announcement: <Bell size={18} />,
  bfs_view: <Eye size={18} />,
  heatmap: <Flame size={18} />,
};

export default function Toolbar() {
  const selectedTool = useGameStore((state) => state.selectedTool);
  const setTool = useGameStore((state) => state.setTool);

  const onTool = (tool: ToolType) => {
    if (tool === "slow_flow" || tool === "announcement") useGlobalToolAction(tool);
    setTool(tool);
  };

  return (
    <section className="hud-panel toolbar">
      <div className="toolbar-grid">
        {TOOL_ORDER.map((tool) => (
          <button
            key={tool}
            className={`tool-btn ${selectedTool === tool ? "active" : ""}`}
            title={TOOL_LABELS[tool]}
            onClick={() => onTool(tool)}
          >
            {icons[tool]}
            <span>{TOOL_LABELS[tool]}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
