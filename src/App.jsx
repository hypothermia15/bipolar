import React from "react";
import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGS, rememberLang } from "./i18n.js";
import { useSimulation } from "./hooks/useSimulation";
import SimulationCanvas from "./components/SimulationCanvas";
import ModifierControls from "./components/ModifierControls";
import ClinicalInterview from "./components/ClinicalInterview";
import SleepComparison from "./components/SleepComparison";
import ActivationCase from "./components/ActivationCase";
import PediatricBipolarPanel from "./components/PediatricBipolarPanel";
import InfoPanel from "./components/InfoPanel";
import "./App.css";

const CLINICAL_PRESETS = [
  { id: "ssriMono", startIndex: 2, keys: ["ssri"] },
  { id: "ssriLithium", startIndex: 2, keys: ["lithium", "ssri"] },
  { id: "sleepLoss", startIndex: 1, keys: ["sleepdeprivation"] },
  { id: "bipolarDep", startIndex: 2, keys: ["lurasidone", "lamotrigine"] },
];

export default function App() {
  const { t, i18n } = useTranslation();
  const {
    sim, activeModifiers, toggleModifier, disturb, loop,
    isPaused, togglePause, startIndex, reset, applyPreset, clearModifiers,
  } = useSimulation();

  const [stressorScale, setStressorScale] = React.useState(1);
  const [activePreset, setActivePreset] = React.useState(null);
  const [largeFont, setLargeFont] = React.useState(() => {
    try { return localStorage.getItem("bipolar:fs") === "lg"; } catch (e) { return false; }
  });
  const [theme, setTheme] = React.useState(() => {
    try {
      const saved = localStorage.getItem("bipolar:theme");
      return saved === "sepia" || saved === "light" || saved === "dark" ? saved : "dark";
    } catch (e) {
      return "dark";
    }
  });

  const handleToggleModifier = React.useCallback((key) => {
    setActivePreset(null);
    toggleModifier(key);
  }, [toggleModifier]);

  const handleReset = React.useCallback((idx) => {
    setActivePreset(null);
    reset(idx);
  }, [reset]);

  const handleClear = React.useCallback(() => {
    setActivePreset(null);
    clearModifiers();
  }, [clearModifiers]);

  const handlePreset = React.useCallback((preset) => {
    setActivePreset(preset.id);
    applyPreset(preset.startIndex, preset.keys);
  }, [applyPreset]);

  React.useEffect(() => {
    if (largeFont) document.documentElement.setAttribute("data-fs", "lg");
    else document.documentElement.removeAttribute("data-fs");
    try { localStorage.setItem("bipolar:fs", largeFont ? "lg" : "md"); } catch (e) {}
  }, [largeFont]);

  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("bipolar:theme", theme); } catch (e) {}
  }, [theme]);

  const switchLanguage = (lang) => {
    i18n.changeLanguage(lang);
    rememberLang(lang);
  };

  return (
    <div className="app-container" style={{
      background: "var(--bp-bg)", minHeight: "100vh", display: "flex",
      fontFamily: "'DM Sans', system-ui, -apple-system, sans-serif", color: "var(--bp-ink)",
      overflowX: "hidden", width: "100%", position: "relative"
    }}>
      <aside className="sidebar">
        <div className="sidebar-wordmark">Bipolar</div>
        <ModifierControls activeModifiers={activeModifiers} toggleModifier={handleToggleModifier} clearModifiers={handleClear} />
      </aside>

      <main className="content-area" id="main-content" tabIndex={-1}>
        <header className="app-header">
          <div className="header-title">
            <div className="header-hero-row">
              <div className="header-hero-copy">
                <h1 className="main-title">{t("title")}</h1>
                <p className="main-subtitle">{t("subtitle")}</p>
                <div className="ilk-pusula" aria-label={t("ui.compassAria", { defaultValue: "Model overview" })}>
                  <div className="pusula-kart">
                    <b>{t("ui.whatLabel", { defaultValue: "What is this?" })}</b>
                    {t("ui.whatBody", { defaultValue: "Interactive dynamical systems model of mania, euthymia, and depression attractors." })}
                  </div>
                  <div className="pusula-kart">
                    <b>{t("ui.whoLabel", { defaultValue: "Who is it for?" })}</b>
                    {t("ui.whoBody", { defaultValue: "Psychiatry & CAMHS residents, medical students, and neuroscience learners." })}
                  </div>
                  <div className="pusula-kart">
                    <b>{t("ui.howLabel", { defaultValue: "How to use & limits" })}</b>
                    {t("ui.howBody", { defaultValue: "Toggle medications/triggers, apply stressors, and explore cases. Educational model; not for diagnosis or prescribing." })}
                  </div>
                </div>
              </div>
              <figure className="bp-kapak-levha">
                <img
                  src={`${import.meta.env.BASE_URL}kapak-levha.jpg`}
                  width="1200"
                  height="675"
                  alt="Depresyon, ötimi ve mani enerji çukurlarını gösteren dinamik potansiyel manzarası levhası"
                  loading="eager"
                  decoding="async"
                />
              </figure>
            </div>
          </div>
          <div className="header-controls">
            <a href="https://github.com/hypothermia15#rehberler" className="rehberler-link" title={t("ui.guidesTitle", { defaultValue: "Back to all guides" })}>
              {t("ui.guidesLink", { defaultValue: "← Rehberler" })}
            </a>
            <div className="theme-picker" role="group" aria-label={t("ui.themeAria", { defaultValue: "Okuma teması" })}>
              {[
                { id: "dark", label: "Koyu" },
                { id: "sepia", label: "Sepya" },
                { id: "light", label: "Açık" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`theme-item ${theme === opt.id ? "active" : ""}`}
                  aria-pressed={theme === opt.id}
                  onClick={() => setTheme(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className={`fs-btn ${largeFont ? "active" : ""}`}
              aria-pressed={largeFont}
              onClick={() => setLargeFont((v) => !v)}
              title={t("ui.fontToggleTitle", { defaultValue: "Toggle reading font size" })}
            >
              {largeFont ? "Aa+" : "Aa"}
            </button>
            <div className="lang-picker">
              {SUPPORTED_LANGS.map((l) => (
                <button
                  key={l}
                  onClick={() => switchLanguage(l)}
                  className={`lang-item ${i18n.language === l ? "active" : ""}`}
                  aria-pressed={i18n.language === l}
                >
                  {l.toUpperCase()}
                </button>
              ))}
              <div className="lang-slider" style={{
                width: 34,
                left: 2 + (Math.max(0, SUPPORTED_LANGS.indexOf(i18n.language)) * 35)
              }} />
            </div>
            <a href="https://github.com/ciessielski/bipolar" target="_blank" rel="noopener noreferrer" className="github-link" aria-label={t("ui.originalLink", { defaultValue: "Original work" })} title={t("ui.originalLink", { defaultValue: "Original work" })}>
              <svg height="16" aria-hidden="true" viewBox="0 0 16 16" width="16" style={{ fill: "currentColor" }}>
                <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"></path>
              </svg>
            </a>
          </div>
        </header>

        <div className="main-visuals">
          <div className="canvas-wrapper">
            <SimulationCanvas sim={sim} loop={loop} isPaused={isPaused} />
            <div className="simulation-controls">
              <label>
                {t("ui.startPosition")}
                <select value={startIndex} onChange={(event) => handleReset(Number(event.target.value))}>
                  <option value={0}>{t("ui.mania")}</option>
                  <option value={1}>{t("ui.euthymia")}</option>
                  <option value={2}>{t("ui.depression")}</option>
                </select>
              </label>
              <button type="button" onClick={togglePause}>
                {t(isPaused ? "ui.resumeSimulation" : "ui.pauseSimulation")}
              </button>
              <button type="button" onClick={() => handleReset()}>{t("ui.resetSimulation")}</button>
            </div>
            <div className="simulation-controls">
              <label>
                {t("ui.stressorLevel")}
                <select value={stressorScale} onChange={event => setStressorScale(Number(event.target.value))}>
                  <option value={0.5}>{t("ui.stressorMild")}</option>
                  <option value={1}>{t("ui.stressorModerate")}</option>
                  <option value={2}>{t("ui.stressorStrong")}</option>
                </select>
              </label>
              <button type="button" disabled={isPaused} onClick={() => disturb(stressorScale)}>
                {t("ui.stressor")}
              </button>
            </div>
            <section className="preset-strip" aria-label={t("ui.presetsTitle", { defaultValue: "Hazır Klinik Senaryolar" })}>
              <div className="preset-head">
                <span className="preset-label">{t("ui.presetsTitle", { defaultValue: "Hazır Klinik Öğretim Senaryoları" })}</span>
                {activePreset && (
                  <button type="button" className="preset-clear" onClick={() => handleReset()}>
                    {t("ui.resetSimulation")}
                  </button>
                )}
              </div>
              <div className="preset-buttons">
                {CLINICAL_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    className={`preset-btn ${activePreset === preset.id ? "active" : ""}`}
                    aria-pressed={activePreset === preset.id}
                    onClick={() => handlePreset(preset)}
                  >
                    {t(`ui.presets.${preset.id}.label`, { defaultValue: preset.id })}
                  </button>
                ))}
              </div>
              {activePreset && (
                <p className="preset-note" aria-live="polite">
                  {t(`ui.presets.${activePreset}.note`, { defaultValue: "" })}
                </p>
              )}
            </section>
            <ClinicalInterview />
            <SleepComparison key={`sleep-${startIndex}-${stressorScale}`} startIndex={startIndex} scale={stressorScale} />
            <ActivationCase />
            <PediatricBipolarPanel />
          </div>
          <div className="info-wrapper">
            <InfoPanel activeModifiers={activeModifiers} />
          </div>
        </div>

        <footer className="app-footer">
          <p className="footer-disclaimer">{t("ui.disclaimer", { defaultValue: "This is an educational visualization, not a medical tool. Parameter values are simplified approximations and do not constitute clinical guidance." })}</p>
          <p className="footer-credit">
            <a href="https://github.com/ciessielski/bipolar" target="_blank" rel="noopener noreferrer">{t("ui.credit", { defaultValue: "Original work: Michał Ciesielski, Bipolar Attractors (MIT licence)" })}</a>
            {" · "}{t("ui.adaptation", { defaultValue: "Turkish adaptation: Assoc. Prof. Miraç Barış Usta (2026)" })}
          </p>
        </footer>
      </main>
    </div>
  );
}
