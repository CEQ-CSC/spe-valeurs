// src/pages/index.jsx
// CEQ Value Assessment Tool — Main page

import React, { useState } from 'react'
import Head from 'next/head'
import { TRANSLATIONS } from '../lib/translations.js'
import { DEFAULT_FORM_DATA, DEFAULT_ECO_DATA } from '../lib/defaultData.js'
import { CEQLogo, ProgressBar } from '../components/ui.jsx'
import { Step1, Step2, Step3, Step4, Step5 } from '../components/Steps.jsx'
import { StepEconomic } from '../components/StepEconomic.jsx'
import { StepResults } from '../components/StepResults.jsx'

const TOTAL_STEPS = 7

const STEP_ICONS = ['📋', '🗺️', '🗄️', '👥', '🌿', '💰', '🏆']
const STEP_ICON_CLASSES = ['blue', 'blue', 'teal', 'teal', 'teal', 'amber', 'purple']

export default function Home() {
  const [lang, setLang] = useState('fr')
  const [step, setStep] = useState(0)
  const [formData, setFormData] = useState({ ...DEFAULT_FORM_DATA })
  const [ecoData, setEcoData] = useState({ ...DEFAULT_ECO_DATA })

  const t = TRANSLATIONS[lang]

  const goNext = () => { if (step < TOTAL_STEPS - 1) { setStep(s => s + 1); scrollTop() } }
  const goPrev = () => { if (step > 0) { setStep(s => s - 1); scrollTop() } }
  const goResults = () => { setStep(TOTAL_STEPS - 1); scrollTop() }
  const scrollTop = () => { if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const restart = () => { setStep(0); setFormData({ ...DEFAULT_FORM_DATA }); setEcoData({ ...DEFAULT_ECO_DATA }); scrollTop() }

  const stepContent = () => {
    switch (step) {
      case 0: return <Step1 t={t} data={formData} setData={setFormData} />
      case 1: return <Step2 t={t} data={formData} setData={setFormData} />
      case 2: return <Step3 t={t} data={formData} setData={setFormData} />
      case 3: return <Step4 t={t} data={formData} setData={setFormData} />
      case 4: return <Step5 t={t} data={formData} setData={setFormData} />
      case 5: return <StepEconomic t={t} data={formData} eco={ecoData} setEco={setEcoData} />
      case 6: return <StepResults t={t} data={formData} eco={ecoData} lang={lang} />
      default: return null
    }
  }

  return (
    <>
      <Head>
        <title>{t.hdrMain} — {t.hdrSub}</title>
        <meta name="description" content={lang === 'fr'
          ? "Outil d'évaluation de la valeur des projets de science participative de l'eau — Collectif Eau Québec"
          : "Water participatory science value assessment tool — Québec Water Collective"} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </Head>

      <div className="container">

        {/* ---- Header ---- */}
        <header className="ceq-header">
          <div className="ceq-logo-area">
            <CEQLogo size={48} />
            <div className="ceq-title-block">
              <div className="sub">{t.hdrSub}</div>
              <h1>{t.hdrMain}</h1>
              <div className="tagline">{t.hdrTagline}</div>
            </div>
          </div>
          <div className="lang-toggle" role="group" aria-label="Language / Langue">
            <button className={`lang-btn${lang === 'fr' ? ' active' : ''}`} onClick={() => setLang('fr')}>FR</button>
            <button className={`lang-btn${lang === 'en' ? ' active' : ''}`} onClick={() => setLang('en')}>EN</button>
          </div>
        </header>

        {/* ---- Progress bar ---- */}
        <ProgressBar steps={t.steps} currentStep={step} />

        {/* ---- Step card ---- */}
        <main className="card" id="main-content">
          {/* Step header */}
          <div className="card-header">
            <div className={`step-icon ${STEP_ICON_CLASSES[step]}`} aria-hidden="true">
              {STEP_ICONS[step]}
            </div>
            <div className="card-header-text">
              <div className="title">{t.steps[step]}</div>
              <div className="sub">{t.stepSubs[step]}</div>
            </div>
          </div>

          {/* Step content */}
          {stepContent()}

          {/* Navigation */}
          {step < TOTAL_STEPS - 1 && (
            <div className="nav-row">
              {step > 0
                ? <button className="btn-prev" onClick={goPrev} type="button">← {t.prev}</button>
                : <span />
              }
              {step < TOTAL_STEPS - 2
                ? <button className="btn-next" onClick={goNext} type="button">{t.next} →</button>
                : <button className="btn-next teal" onClick={goResults} type="button">{t.calculate} →</button>
              }
            </div>
          )}

          {/* Results nav */}
          {step === TOTAL_STEPS - 1 && (
            <div className="action-row">
              <button className="btn-prev" onClick={goPrev} type="button">← {t.prev}</button>
              <button className="btn-action outline-blue" onClick={restart} type="button">🔄 {t.restart}</button>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer style={{ textAlign: 'center', padding: '1rem 0', fontSize: 11, color: '#9ca3af' }}>
          © {new Date().getFullYear()} Collectif Eau Québec / G3E-EWAG ·{' '}
          <a href="https://www.g3e-ewag.ca/collectif-eau-quebec/" target="_blank" rel="noopener noreferrer">
            g3e-ewag.ca
          </a>
        </footer>
      </div>
    </>
  )
}
