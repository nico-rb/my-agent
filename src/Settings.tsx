import { useState } from "react";
import type { ModelInfo, Settings } from "./api";
import { openAgentFolder } from "./pi";

const THINKING = [
  ["off", "Desactivado"],
  ["minimal", "Mínimo"],
  ["low", "Bajo"],
  ["medium", "Medio"],
  ["high", "Alto"],
];

type Props = {
  settings: Settings;
  models: ModelInfo[];
  onSave: (settings: Settings) => Promise<void>;
  onClose: () => void;
};

export default function SettingsDialog({ settings, models, onSave, onClose }: Props) {
  const [draft, setDraft] = useState(settings);
  const [temperature, setTemperature] = useState(settings.temperature?.toString() ?? "");

  const [context, setContext] = useState(String(settings.codeContext));
  const [error, setError] = useState("");

  function save() {
    const value = temperature.trim() === "" ? null : Number(temperature);
    const codeContext = Number(context);
    if (!Number.isInteger(codeContext) || codeContext < 2048) {
      setError("El contexto debe ser un número entero de al menos 2048 tokens.");
      return;
    }
    onSave({
      ...draft,
      temperature: value === null || Number.isNaN(value) ? null : value,
      codeContext,
    }).catch((e) => setError(String(e)));
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="dialog" onClick={(e) => e.stopPropagation()}>
        <h2>Ajustes</h2>
        <label className="field">
          <span>System prompt del modo Chat</span>
          <textarea
            rows={4}
            value={draft.systemPrompt}
            placeholder="Eres un asistente conciso."
            onChange={(e) => setDraft({ ...draft, systemPrompt: e.target.value })}
          />
        </label>
        <label className="field">
          <span>Modelo por defecto para chats nuevos</span>
          <select
            value={draft.defaultModel}
            onChange={(e) => setDraft({ ...draft, defaultModel: e.target.value })}
          >
            <option value="">El último que hayas usado</option>
            {models.map((m) => (
              <option key={m.name}>{m.name}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Temperatura del modo Chat (vacío: la del modelo; 0: respuestas repetibles)</span>
          <input
            inputMode="decimal"
            value={temperature}
            placeholder="La del modelo"
            onChange={(e) => setTemperature(e.target.value)}
          />
        </label>
        <label className="field">
          <span>Modelo del modo Code</span>
          <select value={draft.codeModel} onChange={(e) => setDraft({ ...draft, codeModel: e.target.value })}>
            {!models.some((m) => m.name === draft.codeModel) && <option>{draft.codeModel}</option>}
            {models.map((m) => (
              <option key={m.name}>{m.name}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Ruta de Pi (vacío: se busca en el PATH)</span>
          <input
            value={draft.piPath}
            placeholder="/usr/local/bin/pi"
            onChange={(e) => setDraft({ ...draft, piPath: e.target.value })}
          />
        </label>
        <label className="field">
          <span>System prompt del modo Code (vacío: el de Pi o tu SYSTEM.md)</span>
          <textarea
            rows={6}
            value={draft.codeSystemPrompt}
            onChange={(e) => setDraft({ ...draft, codeSystemPrompt: e.target.value })}
          />
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={draft.codeReplacePrompt}
            onChange={(e) => setDraft({ ...draft, codeReplacePrompt: e.target.checked })}
          />
          Sustituir el system prompt de Pi (si no, se añade al final)
        </label>
        <label className="field">
          <span>Tools (vacío: las de Pi más las de tus extensiones; +nombre añade y -nombre quita)</span>
          <input
            value={draft.codeTools}
            placeholder="+powershell,-write"
            onChange={(e) => setDraft({ ...draft, codeTools: e.target.value })}
          />
        </label>
        <label className="field">
          <span>Razonamiento del modo Code</span>
          <select
            value={draft.codeThinking}
            onChange={(e) => setDraft({ ...draft, codeThinking: e.target.value })}
          >
            {THINKING.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Contexto en tokens (debe coincidir con OLLAMA_CONTEXT_LENGTH)</span>
          <input inputMode="numeric" value={context} onChange={(e) => setContext(e.target.value)} />
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={draft.codeTrustProject}
            onChange={(e) => setDraft({ ...draft, codeTrustProject: e.target.checked })}
          />
          Cargar la carpeta .pi del proyecto (ejecuta sus extensiones; solo si confías en él)
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={draft.codeSharedSkills}
            onChange={(e) => setDraft({ ...draft, codeSharedSkills: e.target.checked })}
          />
          Cargar también las skills compartidas de ~/.agents
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={draft.codeContextFiles}
            onChange={(e) => setDraft({ ...draft, codeContextFiles: e.target.checked })}
          />
          Leer los AGENTS.md y CLAUDE.md de la carpeta y sus superiores
        </label>
        {error && <div className="error">{error}</div>}
        <div className="dialog-actions">
          <button onClick={() => openAgentFolder().catch((e) => setError(String(e)))}>
            Abrir carpeta del agente
          </button>
          <button onClick={onClose}>Cancelar</button>
          <button className="primary" onClick={save}>
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
}
