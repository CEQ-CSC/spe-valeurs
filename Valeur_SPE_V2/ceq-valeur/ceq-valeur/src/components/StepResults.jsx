// src/components/StepResults.jsx
// Step 7 — Full results: qualitative score + economic value + ROI

import React, { useEffect, useRef } from 'react'
import { calcQualitativeScores, calcEconomicValue, getRecommendations, fmtCAD, fmtPct } from '../lib/scoring.js'
import { BarRow } from './ui.jsx'

export function StepResults({ t, data, eco, lang }) {
  const chartRef = useRef(null)
  const roiChartRef = useRef(null)

  const scores = calcQualitativeScores(data)
  const econ = calcEconomicValue(data, eco)
  const recos = getRecommendations(scores, econ, t)

  const levelIdx = scores.pct >= 85 ? 4 : scores.pct >= 70 ? 3 : scores.pct >= 50 ? 2 : scores.pct >= 30 ? 1 : 0
  const level = t.r_globalLevels[levelIdx]

  const scoreValues = [scores.sci, scores.eng, scores.imp, scores.scope, scores.trans]
  const scoreMxs    = [scores.sciMax, scores.engMax, scores.impMax, scores.scopeMax, scores.transMax]
  const barColors   = ['blue', 'teal', 'amber', 'coral', 'purple']

  const ecoValues = [econ.volValue, econ.dataValue, econ.avoidValue, econ.ecoValue, econ.eduValue]
  const ecoBorderColors = ['blue-border', 'teal-border', 'amber-border', 'coral-border', 'purple-border']

  // Chart.js radar chart
  useEffect(() => {
    if (typeof window === 'undefined') return
    const loadChart = async () => {
      const { Chart, RadarController, RadialLinearScale, PointElement, LineElement, Filler, Tooltip } = await import('chart.js')
      Chart.register(RadarController, RadialLinearScale, PointElement, LineElement, Filler, Tooltip)
      if (chartRef.current) {
        const existing = Chart.getChart(chartRef.current)
        if (existing) existing.destroy()
        new Chart(chartRef.current, {
          type: 'radar',
          data: {
            labels: t.r_scoreLabels,
            datasets: [{
              data: scoreValues.map((v, i) => Math.round((v / scoreMxs[i]) * 100)),
              backgroundColor: 'rgba(29, 158, 117, 0.15)',
              borderColor: '#1D9E75',
              borderWidth: 2,
              pointBackgroundColor: '#1B4F8A',
              pointRadius: 4,
            }],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => `${ctx.raw}%` } } },
            scales: {
              r: {
                min: 0, max: 100,
                ticks: { stepSize: 25, font: { size: 10 } },
                pointLabels: { font: { size: 11 } },
              },
            },
          },
        })
      }
      if (roiChartRef.current && econ.totalBenefits > 0) {
        const existing2 = Chart.getChart(roiChartRef.current)
        if (existing2) existing2.destroy()
        const { BarController, CategoryScale, LinearScale, BarElement } = await import('chart.js')
        Chart.register(BarController, CategoryScale, LinearScale, BarElement)
        new Chart(roiChartRef.current, {
          type: 'bar',
          data: {
            labels: t.r_ecoLabels,
            datasets: [{
              label: lang === 'fr' ? 'Valeur (CAD)' : 'Value (CAD)',
              data: ecoValues.map(v => Math.round(v)),
              backgroundColor: ['#1B4F8A', '#1D9E75', '#EF9F27', '#D85A30', '#7F77DD'],
              borderRadius: 4,
            }],
          },
          options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              y: { ticks: { callback: v => fmtCAD(v), font: { size: 10 } } },
              x: { ticks: { font: { size: 10 } } },
            },
          },
        })
      }
    }
    loadChart()
  }, [])

  return (
    <div>
      {/* ---- Global qualitative score ---- */}
      <div className="global-score-card" role="region" aria-label={t.r_scoreTitle}>
        <div className="gs-label">{t.r_scoreTitle}</div>
        <div>
          <span className="gs-value">{scores.total}</span>
          <span className="gs-max"> / {scores.totalMax}</span>
        </div>
        <div className="gs-level">{level} — {scores.pct}%</div>
      </div>

      {/* ---- Score breakdown grid ---- */}
      <div className="score-grid" style={{ marginBottom: '1.25rem' }}>
        {scoreValues.map((v, i) => (
          <div key={i} className={`score-card${i === 0 ? ' blue-bg' : i === 1 ? ' teal-bg' : ''}`}>
            <div className="sc-label">{t.r_scoreLabels[i]}</div>
            <div className="sc-val">{v}</div>
            <div className="sc-max">/ {scoreMxs[i]}</div>
          </div>
        ))}
      </div>

      {/* ---- Bar chart rows ---- */}
      <div className="bar-section">
        {scoreValues.map((v, i) => (
          <BarRow key={i} label={t.r_scoreLabels[i]} value={v} max={scoreMxs[i]} color={barColors[i]} />
        ))}
      </div>

      {/* ---- Radar chart ---- */}
      <div style={{ height: 260, marginBottom: '1.5rem' }}>
        <canvas ref={chartRef} role="img" aria-label={`Radar — ${t.r_scoreTitle}`} />
      </div>

      <div className="divider" />

      {/* ---- Economic value section ---- */}
      <h3 style={{ marginBottom: '1rem', color: '#1a1a2e' }}>{t.r_ecoTitle}</h3>

      <div className="eco-grid">
        {ecoValues.map((v, i) => (
          <div key={i} className={`eco-card ${ecoBorderColors[i]}`}>
            <div className="eco-label">{t.r_ecoLabels[i]}</div>
            <div className="eco-val">{fmtCAD(v)}</div>
          </div>
        ))}
        <div className="eco-card" style={{ borderLeft: '3px solid #1B4F8A', background: '#e6f1fb', gridColumn: '1 / -1' }}>
          <div className="eco-label" style={{ fontWeight: 700 }}>{t.r_totalBenefits}</div>
          <div className="eco-val" style={{ fontSize: 24, color: '#1B4F8A' }}>{fmtCAD(econ.totalBenefits)}</div>
        </div>
      </div>

      {/* ---- Bar chart eco ---- */}
      {econ.totalBenefits > 0 && (
        <div style={{ height: 200, marginBottom: '1.5rem' }}>
          <canvas ref={roiChartRef} role="img" aria-label={t.r_ecoTitle} />
        </div>
      )}

      {/* ---- ROI ---- */}
      <h3 style={{ marginBottom: '1rem', color: '#1a1a2e' }}>{t.r_roiTitle}</h3>

      <div className="roi-row">
        <div className="roi-item">
          <div className="roi-label">{t.r_totalBenefits}</div>
          <div className="roi-val">{fmtCAD(econ.totalBenefits)}</div>
        </div>
        <div className="roi-item">
          <div className="roi-label">{t.r_totalInvest}</div>
          <div className="roi-val">{fmtCAD(econ.totalInvest || (data.budget * data.years))}</div>
        </div>
        <div className="roi-item">
          <div className="roi-label">{t.r_netValue}</div>
          <div className="roi-val" style={{ color: econ.netValue >= 0 ? '#0F6E56' : '#993C1D' }}>
            {fmtCAD(econ.netValue)}
          </div>
        </div>
      </div>

      {econ.sroi > 0 && (
        <div className="sroi-box">
          <div className="sroi-label">{t.r_sroi}</div>
          <div className="sroi-val">{econ.sroi.toFixed(2)}$</div>
          <div className="sroi-suffix">{t.r_sroiSuffix}</div>
        </div>
      )}

      <p style={{ fontSize: 12, color: '#9ca3af', marginBottom: '1.25rem', fontStyle: 'italic' }}>
        {t.r_roiFormula}
      </p>

      <div className="divider" />

      {/* ---- Recommendations ---- */}
      {recos.length > 0 && (
        <>
          <h3 style={{ marginBottom: '1rem', color: '#1a1a2e' }}>{t.r_recosTitle}</h3>
          {recos.map((r, i) => (
            <div key={i} className="reco-box">{r}</div>
          ))}
          <div className="divider" />
        </>
      )}

      <div className="methodology-note">
        {t.r_methodology}<br />
        {t.r_ceqLabel}
      </div>
    </div>
  )
}
