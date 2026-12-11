import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { MODIFIERS } from "../data/modifiers";
import PharmacologyCard from "./PharmacologyCard";

export default function InfoPanel({ activeModifiers }) {
  const { t, i18n } = useTranslation();
  const [openWarnings, setOpenWarnings] = useState({});
  const [openSources, setOpenSources] = useState({});

  const activeDescs = Object.entries(activeModifiers)
    .filter(([, d]) => d.conc > 0.01)
    .sort((a, b) => b[1].conc - a[1].conc);

  return (
    <div className="description-panel" style={{
      width: "100%", padding: "14px 18px",
      background: "rgba(255,255,255,0.025)", borderRadius: 10,
      border: "1px solid rgba(255,255,255,0.06)",
      maxHeight: 600, overflowY: "auto",
    }}>
      {activeDescs.length === 0 ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <p style={{ color: "rgba(220,232,255,0.72)", fontSize: 13, margin: 0, fontWeight: 600 }}>
            {t("ui.noActive")}
          </p>
          <div style={{
            padding: 13, borderRadius: 8, background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)"
          }}>
            <p style={{ color: "rgba(228,238,255,0.86)", fontSize: 13, margin: "0 0 12px 0", lineHeight: 1.6 }}>
              {t("ui.instructions")}
            </p>
            <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.08)", margin: "12px 0" }} />
            <p style={{ color: "#eaf2ff", fontSize: 13, margin: "0 0 6px 0", fontWeight: 700 }}>
              {t("ui.attractorTheory.title")}
            </p>
            <p style={{ color: "rgba(218,230,252,0.8)", fontSize: 12.5, margin: 0, lineHeight: 1.65 }}>
              {t("ui.attractorTheory.description")}
            </p>
            <a
              href="https://www.nature.com/articles/s41398-022-02194-4"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block", marginTop: 12, color: "#93c5fd", fontSize: 12,
                textDecoration: "none", borderBottom: "1px dotted rgba(147,197,253,0.65)",
                transition: "opacity 0.2s"
              }}
              onMouseOver={e => e.currentTarget.style.opacity = 0.85}
              onMouseOut={e => e.currentTarget.style.opacity = 1}
            >
              ↗ {t("ui.attractorTheory.link")}
            </a>
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {activeDescs.map(([key, state]) => {
            const d = MODIFIERS[key];
            const pct = Math.round(state.conc * 100);
            let phaseLabel = t("ui.phaseOff");
            if (state.phase === "onset") phaseLabel = t("ui.phaseOnset");
            else if (state.on) phaseLabel = state.conc > 0.99 ? t("ui.phaseSteady") : t("ui.phaseDecay");

            const sections = t(`modifiers.${key}.sections`, { returnObjects: true, defaultValue: null });
            const detail = t(`modifiers.${key}.detail`, { defaultValue: "" });
            const warnings = t(`modifiers.${key}.warnings`, { returnObjects: true, defaultValue: null });
            // Adapter's notes exist only in the Turkish adaptation; no fallback to other languages.
            const adapterNotes = i18n.language === "tr" ? t(`modifiers.${key}.adapterNotes`, { returnObjects: true, defaultValue: null }) : null;

            return (
              <div key={key} style={{ borderLeft: `2.5px solid ${d.color}88`, paddingLeft: 12, display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ color: d.color, fontWeight: 700, fontSize: 14.5 }}>{d.icon} {t(`modifiers.${key}.label`)}</span>
                  <span style={{ color: "rgba(206,222,248,0.72)", fontSize: 11.5, fontFamily: "'Space Mono', monospace" }}>{pct}%{phaseLabel}</span>
                </div>
                <p style={{ color: "rgba(232,240,255,0.9)", fontSize: 13.2, margin: 0, lineHeight: 1.6 }}>{t(`modifiers.${key}.desc`)}</p>

                {detail && (
                  <p style={{ color: "rgba(216,228,250,0.8)", fontSize: 12.5, margin: 0, lineHeight: 1.65 }}>
                    {detail}
                  </p>
                )}

                {Array.isArray(sections) && sections.map((sec, si) => (
                  <div key={si} style={{ marginTop: 4 }}>
                    <p style={{ color: d.color, opacity: 0.92, fontSize: 11, margin: "0 0 4px 0", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8 }}>{sec.heading}</p>
                    {sec.items.map((item, ii) => (
                      <p key={ii} style={{ color: "rgba(220,232,252,0.82)", fontSize: 12.4, margin: "3px 0", lineHeight: 1.6, paddingLeft: 10 }}>
                        <span style={{ color: d.color, opacity: 0.78, marginRight: 5 }}>&#8227;</span>{item}
                      </p>
                    ))}
                  </div>
                ))}

                {Array.isArray(adapterNotes) && adapterNotes.length > 0 && (
                  <aside className="adapter-note">
                    <p className="adapter-note-title">✎ {t("ui.adapterNote")}</p>
                    {adapterNotes.map((n, ni) => (
                      <div key={ni} className="adapter-note-item">
                        <p>{n.text}</p>
                        {Array.isArray(n.refs) && n.refs.map((r, ri) => (
                          <a key={ri} href={r.url} target="_blank" rel="noopener noreferrer">↗ {r.cite}</a>
                        ))}
                      </div>
                    ))}
                  </aside>
                )}

                {Array.isArray(warnings) && warnings.length > 0 && (
                  <div style={{ marginTop: 6, borderRadius: 6, background: "rgba(255,180,50,0.08)", border: "1px solid rgba(255,180,50,0.26)", overflow: "hidden" }}>
                    <button
                      type="button"
                      aria-expanded={Boolean(openWarnings[key])}
                      onClick={() => setOpenWarnings(prev => ({ ...prev, [key]: !prev[key] }))}
                      style={{
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                        width: "100%", padding: "8px 10px", background: "none", border: "none",
                        cursor: "pointer", textAlign: "left",
                      }}
                    >
                      <span style={{ color: "#fcd34d", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8 }}>
                        ⚠ {t("ui.warnings")}
                      </span>
                      <span style={{ color: "#fcd34d", fontSize: 11, marginLeft: 6 }}>
                        {openWarnings[key] ? "▲" : "▼"}
                      </span>
                    </button>
                    {openWarnings[key] && (
                      <div style={{ padding: "0 10px 9px 10px" }}>
                        {warnings.map((w, i) => (
                          <p key={i} style={{ color: "rgba(254,232,176,0.9)", fontSize: 12.2, margin: "4px 0", lineHeight: 1.58, paddingLeft: 10 }}>
                            <span style={{ marginRight: 5, opacity: 0.8 }}>–</span>{w}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <PharmacologyCard drugKey={key} modifier={d} />

                {d.refs && d.refs.length > 0 && (
                  <div style={{ marginTop: 6, borderRadius: 6, background: `${d.color}12`, border: `1px solid ${d.color}36`, overflow: "hidden" }}>
                    <button
                      type="button"
                      aria-expanded={Boolean(openSources[key])}
                      onClick={() => setOpenSources(prev => ({ ...prev, [key]: !prev[key] }))}
                      style={{
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                        width: "100%", padding: "8px 10px", background: "none", border: "none",
                        cursor: "pointer", textAlign: "left",
                      }}
                    >
                      <span style={{ color: d.color, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8 }}>
                        ↗ {t("ui.sources")}
                      </span>
                      <span style={{ color: d.color, fontSize: 11, marginLeft: 6 }}>
                        {openSources[key] ? "▲" : "▼"}
                      </span>
                    </button>
                    {openSources[key] && (
                      <div style={{ padding: "0 10px 9px 10px", display: "flex", flexDirection: "column", gap: 5 }}>
                        {d.refs.map((ref, i) => (
                          <a key={i} href={ref.url} target="_blank" rel="noopener noreferrer"
                            style={{
                              color: "#cfe4ff", fontSize: 12,
                              textDecoration: "none", borderBottom: `1px dotted ${d.color}88`,
                              transition: "opacity 0.2s", lineHeight: 1.5
                            }}
                            onMouseOver={e => e.currentTarget.style.opacity = 1}
                            onMouseOut={e => e.currentTarget.style.opacity = 0.88}
                          >
                            ↗ {ref.cite}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
