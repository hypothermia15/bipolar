import React from "react";
import { useTranslation } from "react-i18next";
import { MODIFIERS } from "../data/modifiers";

const CATEGORY_ORDER = [
  "stabilizers",
  "antipsychotics",
  "typicals",
  "benzodiazepines",
  "switchers",
  "psychedelics",
  "substances",
  "triggers",
  "lifestyle",
  "other",
];

export default function ModifierControls({ activeModifiers, toggleModifier, clearModifiers }) {
  const { t } = useTranslation();
  const [query, setQuery] = React.useState("");

  const activeCount = Object.values(activeModifiers).filter((d) => d && d.on).length;
  const qNorm = query.trim().toLocaleLowerCase("tr-TR");

  const sections = CATEGORY_ORDER.map(cat => ({
    title: t(`sections.${cat}`),
    hint: t(`sections.${cat}_hint`, { defaultValue: "" }),
    keys: Object.entries(MODIFIERS)
      .filter(([, d]) => d.category === cat)
      .sort(([, a], [, b]) => (a.order || 0) - (b.order || 0))
      .map(([k]) => k)
      .filter((k) => {
        if (!qNorm) return true;
        const label = t(`modifiers.${k}.label`).toLocaleLowerCase("tr-TR");
        const secTitle = t(`sections.${cat}`).toLocaleLowerCase("tr-TR");
        return label.includes(qNorm) || secTitle.includes(qNorm) || k.includes(qNorm);
      }),
  })).filter(s => s.keys.length > 0);

  const pillStyle = (active, color) => ({
    padding: "6px 9px", borderRadius: 6, cursor: "pointer",
    fontWeight: 600, fontSize: 12.2, transition: "background 0.25s, border-color 0.25s, color 0.25s, box-shadow 0.25s, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)", lineHeight: 1.25,
    border: `1px solid ${active ? color + "aa" : "rgba(255,255,255,0.12)"}`,
    background: active ? `${color}22` : "rgba(255,255,255,0.03)",
    color: active ? color : "rgba(226,236,255,0.84)",
    display: "flex", alignItems: "center", gap: 6,
    width: "100%", textAlign: "left", boxShadow: active ? `0 0 12px ${color}1c` : "none"
  });

  return (
    <div className="modifier-controls-wrap">
      <div className="sidebar-tools">
        <input
          type="search"
          className="sidebar-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("ui.sidebarSearch", { defaultValue: "Etken veya grup ara…" })}
          aria-label={t("ui.sidebarSearch", { defaultValue: "Etken veya grup ara…" })}
        />
        {activeCount > 0 && clearModifiers && (
          <button type="button" className="sidebar-clear-btn" onClick={clearModifiers}>
            {t("ui.clearActive", { count: activeCount, defaultValue: `Temizle (${activeCount})` })}
          </button>
        )}
      </div>
      <div className="modifier-controls">
      {sections.map((sec) => (
        <div key={sec.title} className="modifier-category">
          <div style={{
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            paddingBottom: 4, fontFamily: "'Space Mono', monospace"
          }}>
            <span style={{
              color: "rgba(218,232,255,0.82)", fontSize: 9.8, fontWeight: 700,
              textTransform: "uppercase", letterSpacing: 1.1, display: "block"
            }}>
              {sec.title}
            </span>
            {sec.hint && (
              <span style={{
                color: "rgba(195,212,240,0.68)", fontSize: 10, fontWeight: 400,
                letterSpacing: 0.15, display: "block", marginTop: 2.5, lineHeight: 1.38
              }}>
                {sec.hint}
              </span>
            )}
          </div>
          <div className="modifier-items">
            {sec.keys.map(k => {
              const d = MODIFIERS[k];
              const isOn = Boolean(activeModifiers[k]?.on);
              const conc = activeModifiers[k]?.conc || 0;
              return (
                <div key={k} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <button
                    type="button"
                    className="pill-button"
                    aria-pressed={isOn}
                    onClick={() => toggleModifier(k)}
                    style={pillStyle(isOn, d.color)}
                  >
                    <span style={{ fontSize: 13, lineHeight: 1 }}>{d.icon}</span>
                    <span style={{ flex: 1 }}>{t(`modifiers.${k}.label`)}</span>
                    {conc > 0.01 && <span style={{ fontSize: 9, opacity: 0.78, fontFamily: "'Space Mono', monospace" }}>{Math.round(conc * 100)}%</span>}
                  </button>
                  {conc > 0.005 && (
                    <div style={{ height: 2, background: "rgba(255,255,255,0.06)", borderRadius: 1, overflow: "hidden", margin: "0 2px" }}>
                      <div style={{ width: `${conc * 100}%`, height: "100%", background: d.color, transition: "width 0.1s linear", opacity: 0.8 }} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
      </div>
    </div>
  );
}
