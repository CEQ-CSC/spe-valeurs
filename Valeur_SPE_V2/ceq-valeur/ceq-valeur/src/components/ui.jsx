// src/components/ui.jsx
// Shared UI primitives for the CEQ Value Assessment Tool

import React from 'react'

// ---- CEQ Logo SVG ----
export function CEQLogo({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="26" cy="26" r="26" fill="white" fillOpacity="0.15" />
      <path d="M26 8C26 8 14 20 14 29C14 35.627 19.373 41 26 41C32.627 41 38 35.627 38 29C38 20 26 8 26 8Z" fill="#1D9E75" opacity="0.9" />
      <path d="M26 14C26 14 18 22.5 18 29C18 33.418 21.582 37 26 37C30.418 37 34 33.418 34 29C34 22.5 26 14 26 14Z" fill="white" opacity="0.25" />
      <path d="M20 31C21.5 28 23.5 26 26 25C28.5 26 30.5 28 32 31" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

// ---- Progress bar ----
export function ProgressBar({ steps, currentStep }) {
  return (
    <nav className="progress-wrap" aria-label="Étapes / Steps">
      {steps.map((s, i) => {
        const isDone = i < currentStep
        const isActive = i === currentStep
        return (
          <div key={i} className={`progress-step${isDone ? ' done' : ''}${isActive ? ' active' : ''}`}>
            <div className="step-circle">
              {isDone ? '✓' : i + 1}
            </div>
            <div className="step-lbl">{s}</div>
          </div>
        )
      })}
    </nav>
  )
}

// ---- Info banner ----
export function InfoBanner({ text, variant = 'blue' }) {
  return (
    <div className={`info-banner${variant === 'teal' ? ' teal' : ''}`} role="note">
      <span style={{ fontSize: 16, flexShrink: 0 }}>ℹ</span>
      <span>{text}</span>
    </div>
  )
}

// ---- Field group ----
export function Field({ label, hint, children }) {
  return (
    <div className="field-group">
      {label && <label className="field-label">{label}</label>}
      {children}
      {hint && <p className="field-hint">{hint}</p>}
    </div>
  )
}

// ---- Range slider ----
export function RangeField({ label, hint, value, onChange, min = 0, max = 100, step = 1, displayValue, unit = '' }) {
  return (
    <Field label={label} hint={hint}>
      <div className="range-row">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={e => onChange(Number(e.target.value))}
          aria-label={label}
        />
        <span className="range-val">{displayValue ?? value.toLocaleString('fr-CA')}{unit ? ` ${unit}` : ''}</span>
      </div>
    </Field>
  )
}

// ---- Radio group ----
export function RadioGroup({ label, options, value, onChange, colorSelected = 'blue' }) {
  // options: [{label, value}] or [[label, value]]
  const normalized = options.map(o => Array.isArray(o) ? { label: o[0], value: o[1] } : o)
  return (
    <Field label={label}>
      <div className="radio-group" role="radiogroup" aria-label={label}>
        {normalized.map((opt, i) => (
          <label
            key={i}
            className={`radio-item${value === opt.value ? (colorSelected === 'teal' ? ' selected-teal' : ' selected') : ''}`}
          >
            <input
              type="radio"
              name={label}
              value={opt.value}
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
              aria-label={opt.label}
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>
    </Field>
  )
}

// ---- Checkbox grid ----
export function CheckboxGrid({ label, options, selected, onChange }) {
  const toggle = (opt) => {
    const next = selected.includes(opt) ? selected.filter(x => x !== opt) : [...selected, opt]
    onChange(next)
  }
  return (
    <Field label={label}>
      <div className="checkbox-grid">
        {options.map((opt, i) => (
          <label key={i} className={`check-item${selected.includes(opt) ? ' selected' : ''}`}>
            <input
              type="checkbox"
              checked={selected.includes(opt)}
              onChange={() => toggle(opt)}
              aria-label={opt}
            />
            <span>{opt}</span>
          </label>
        ))}
      </div>
    </Field>
  )
}

// ---- Nav row ----
export function NavRow({ onPrev, onNext, nextLabel, nextClassName = '', showPrev = true }) {
  return (
    <div className="nav-row">
      {showPrev
        ? <button className="btn-prev" onClick={onPrev} type="button">← {onPrev.__label || ''}</button>
        : <span />
      }
      <button className={`btn-next${nextClassName ? ' ' + nextClassName : ''}`} onClick={onNext} type="button">
        {nextLabel} →
      </button>
    </div>
  )
}

// ---- Section title ----
export function SectionTitle({ children }) {
  return <div className="section-title">{children}</div>
}

// ---- Bar chart row ----
export function BarRow({ label, value, max, color = 'blue' }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0
  return (
    <div className="bar-row">
      <span className="bar-label">{label}</span>
      <div className="bar-track" role="progressbar" aria-valuenow={value} aria-valuemax={max} aria-label={label}>
        <div className={`bar-fill ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="bar-score">{value}/{max}</span>
    </div>
  )
}
