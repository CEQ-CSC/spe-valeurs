// src/components/StepEconomic.jsx
// Step 6 — Economic value & ROI (Water Rangers / SROI methodology)

import React from 'react'
import { Field, InfoBanner, SectionTitle } from './ui.jsx'

export function StepEconomic({ t, data, eco, setEco }) {
  const upd = (k, v) => setEco(prev => ({ ...prev, [k]: v }))

  // Auto-suggest total investment from budget × years
  const suggestedInvest = (data.budget ?? 0) * (data.years ?? 1)

  return (
    <>
      <InfoBanner text={t.infoStep6} variant="teal" />

      {/* ---- 1. Volunteer value ---- */}
      <SectionTitle>1. {t.eco_volSection}</SectionTitle>

      <div className="grid-2">
        <Field label={t.eco_volHourlyRate} hint={t.eco_volHourlyRateHint}>
          <input
            type="number" min={0} step={1}
            value={eco.volHourlyRate}
            onChange={e => upd('volHourlyRate', Number(e.target.value))}
          />
        </Field>
        <Field label={t.eco_volHours}>
          <input type="number" value={data.hours} disabled
            style={{ background: '#f4f7fb', color: '#6b7280' }} />
          <p className="field-hint">← {t.eco_volHours}</p>
        </Field>
      </div>

      <div className="eco-preview-box">
        <span style={{ fontSize: 12, color: '#6b7280' }}>= </span>
        <strong style={{ fontSize: 15, color: '#1B4F8A' }}>
          {fmtCAD((eco.volHourlyRate ?? 0) * (data.hours ?? 0))}
        </strong>
      </div>

      <div className="divider" />

      {/* ---- 2. Data replacement value ---- */}
      <SectionTitle>2. {t.eco_dataSection}</SectionTitle>

      <div className="grid-2">
        <Field label={t.eco_costPerObs} hint={t.eco_costPerObsHint}>
          <input
            type="number" min={0} step={5}
            value={eco.costPerObs}
            onChange={e => upd('costPerObs', Number(e.target.value))}
          />
        </Field>
        <Field label={t.eco_obsCount}>
          <input type="number" value={data.obs} disabled
            style={{ background: '#f4f7fb', color: '#6b7280' }} />
          <p className="field-hint">← {t.eco_obsCount}</p>
        </Field>
      </div>

      <div className="eco-preview-box">
        <span style={{ fontSize: 12, color: '#6b7280' }}>= </span>
        <strong style={{ fontSize: 15, color: '#1B4F8A' }}>
          {fmtCAD((eco.costPerObs ?? 0) * (data.obs ?? 0))}
        </strong>
      </div>

      <div className="divider" />

      {/* ---- 3. Avoided costs ---- */}
      <SectionTitle>3. {t.eco_avoidSection}</SectionTitle>

      <Field label={t.eco_avoidWater} hint={t.eco_avoidWaterHint}>
        <input type="number" min={0} step={500}
          value={eco.avoidWater}
          onChange={e => upd('avoidWater', Number(e.target.value))} />
      </Field>
      <Field label={t.eco_avoidHealth} hint={t.eco_avoidHealthHint}>
        <input type="number" min={0} step={500}
          value={eco.avoidHealth}
          onChange={e => upd('avoidHealth', Number(e.target.value))} />
      </Field>
      <Field label={t.eco_avoidMonitor}>
        <input type="number" min={0} step={500}
          value={eco.avoidMonitor}
          onChange={e => upd('avoidMonitor', Number(e.target.value))} />
      </Field>

      <div className="divider" />

      {/* ---- 4. Ecosystem services ---- */}
      <SectionTitle>4. {t.eco_ecoSection}</SectionTitle>

      <Field label={t.eco_ecoValue} hint={t.eco_ecoValueHint}>
        <input type="number" min={0} step={1000}
          value={eco.ecoValue}
          onChange={e => upd('ecoValue', Number(e.target.value))} />
      </Field>

      <div className="divider" />

      {/* ---- 5. Education & capacity ---- */}
      <SectionTitle>5. {t.eco_eduSection}</SectionTitle>

      <Field label={t.eco_eduValue} hint={t.eco_eduValueHint}>
        <input type="number" min={0} step={500}
          value={eco.eduValue}
          onChange={e => upd('eduValue', Number(e.target.value))} />
      </Field>

      <div className="divider" />

      {/* ---- Investment ---- */}
      <SectionTitle>6. {t.eco_investSection}</SectionTitle>

      <Field label={t.eco_totalInvest} hint={t.eco_totalInvestHint}>
        <input type="number" min={0} step={1000}
          value={eco.totalInvest || suggestedInvest}
          onChange={e => upd('totalInvest', Number(e.target.value))} />
      </Field>
      {suggestedInvest > 0 && (
        <p style={{ fontSize: 12, color: '#9ca3af', marginTop: -8, marginBottom: 12 }}>
          💡 Suggestion calculée : {fmtCAD(suggestedInvest)} ({fmtCAD(data.budget)}/an × {data.years} an{data.years > 1 ? 's' : ''})
        </p>
      )}

      <div className="divider" />

      {/* ---- Swing weighting ---- */}
      <SectionTitle>{t.eco_swingSection}</SectionTitle>
      <InfoBanner text={t.eco_swingInfo} />

      {[
        ['sw_vol',   t.eco_sw_vol],
        ['sw_data',  t.eco_sw_data],
        ['sw_avoid', t.eco_sw_avoid],
        ['sw_eco',   t.eco_sw_eco],
        ['sw_edu',   t.eco_sw_edu],
      ].map(([key, label]) => (
        <div key={key} className="swing-row">
          <span className="swing-label">{label}</span>
          <input
            type="range" min={0} max={100} step={5}
            value={eco[key] ?? 70}
            onChange={e => upd(key, Number(e.target.value))}
            style={{ flex: 1, accentColor: '#1B4F8A' }}
            aria-label={label}
          />
          <span className="swing-val">{eco[key] ?? 70}</span>
        </div>
      ))}
    </>
  )
}

function fmtCAD(n) {
  if (!n || isNaN(n)) return '$0'
  return new Intl.NumberFormat('fr-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 }).format(Math.round(n))
}
