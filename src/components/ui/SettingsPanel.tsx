import { useGameStore } from "../../game/gameStore";

export default function SettingsPanel() {
  const settings = useGameStore((state) => state.settings);
  const updateSettings = useGameStore((state) => state.updateSettings);
  const returnToMenu = useGameStore((state) => state.returnToMenu);

  return (
    <section className="screen">
      <div className="modal-panel">
        <button className="small-btn" onClick={returnToMenu}>
          Menyuga qaytish
        </button>
        <h2>Sozlamalar</h2>
        <div className="settings-grid">
          <label className="setting-row">
            <span>Grafik sifati</span>
            <select value={settings.graphicsQuality} onChange={(event) => updateSettings({ graphicsQuality: event.target.value as SettingsPanelValue })}>
              <option value="past">Past</option>
              <option value="o'rta">O'rta</option>
              <option value="yuqori">Yuqori</option>
            </select>
          </label>
          <label className="setting-row">
            <span>FPS ko'rsatish</span>
            <input type="checkbox" checked={settings.showFps} onChange={(event) => updateSettings({ showFps: event.target.checked })} />
          </label>
          <label className="setting-row">
            <span>Heatmap</span>
            <input type="checkbox" checked={settings.showHeatmap} onChange={(event) => updateSettings({ showHeatmap: event.target.checked })} />
          </label>
          <label className="setting-row">
            <span>Ovoz</span>
            <input type="checkbox" checked={settings.sound} onChange={(event) => updateSettings({ sound: event.target.checked })} />
          </label>
          <label className="setting-row">
            <span>Kamera sezgirligi</span>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={settings.cameraSensitivity}
              onChange={(event) => updateSettings({ cameraSensitivity: Number(event.target.value) })}
            />
          </label>
          <label className="setting-row">
            <span>Agent label</span>
            <input type="checkbox" checked={settings.showAgentLabels} onChange={(event) => updateSettings({ showAgentLabels: event.target.checked })} />
          </label>
        </div>
      </div>
    </section>
  );
}

type SettingsPanelValue = "past" | "o'rta" | "yuqori";
