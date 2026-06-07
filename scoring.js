// src/lib/scoring.js
// Qualitative scoring engine — CEQ Value Assessment Tool

/**
 * Calculate all qualitative dimension scores from form data
 * Returns { sci, sciMax, eng, engMax, imp, impMax, scope, scopeMax, trans, transMax, total, totalMax, pct }
 */
export function calcQualitativeScores(data) {
  // — Scientific quality (max 25) —
  const sciMax = 25
  let sci = 0
  sci += Math.min(10, Math.round((data.params?.length ?? 0) * 10 / 12))
  sci += (data.qc ?? 0) * 3
  const shareVal = data.share
  sci += shareVal === 'Oui' || shareVal === 'Yes' ? 4
    : shareVal === 'En cours' || shareVal === 'In progress' ? 2 : 0
  const obs = data.obs ?? 0
  sci += obs >= 5000 ? 4 : obs >= 1000 ? 3 : obs >= 200 ? 2 : obs >= 50 ? 1 : 0
  sci = Math.min(sciMax, sci)

  // — Citizen engagement (max 25) —
  const engMax = 25
  let eng = 0
  const vol = data.vol ?? 0
  eng += vol >= 100 ? 6 : vol >= 30 ? 4 : vol >= 10 ? 2 : vol >= 1 ? 1 : 0
  const hrs = data.hours ?? 0
  eng += hrs >= 2000 ? 5 : hrs >= 500 ? 3 : hrs >= 100 ? 2 : hrs >= 10 ? 1 : 0
  eng += (data.training ?? 0) * 3
  eng += (data.engagement ?? 0) * 2
  eng += Math.min(5, (data.divers?.length ?? 0))
  eng = Math.min(engMax, eng)

  // — Impacts & influence (max 25) —
  const impMax = 25
  let imp = 0
  imp += Math.min(8, (data.envImpacts?.length ?? 0) * 2)
  imp += Math.min(7, (data.socImpacts?.length ?? 0) * 2)
  imp += (data.policy ?? 0) * 2
  imp += (data.media ?? 0)
  imp = Math.min(impMax, imp)

  // — Territorial scope (max 15) —
  const scopeMax = 15
  let scope = 0
  const sites = data.sites ?? 1
  scope += sites >= 50 ? 5 : sites >= 20 ? 4 : sites >= 5 ? 3 : sites >= 2 ? 2 : 1
  scope += (data.geo ?? 0) * 2
  const freqMap = [4, 3, 2, 1]
  scope += freqMap[data.freq ?? 3] ?? 1
  const prot = data.protocol ?? 3
  scope += prot === 0 ? 3 : prot === 1 ? 2 : prot === 2 ? 1 : 0
  scope = Math.min(scopeMax, scope)

  // — Data transparency (max 10) —
  const transMax = 10
  let trans = 0
  trans += (data.qc ?? 0) * 2
  trans += shareVal === 'Oui' || shareVal === 'Yes' ? 4
    : shareVal === 'En cours' || shareVal === 'In progress' ? 2 : 0
  const p = data.protocol ?? 3
  trans += p === 0 ? 2 : p === 1 ? 1 : 0
  trans = Math.min(transMax, trans)

  const total = sci + eng + imp + scope + trans
  const totalMax = sciMax + engMax + impMax + scopeMax + transMax
  const pct = Math.round((total / totalMax) * 100)

  return { sci, sciMax, eng, engMax, imp, impMax, scope, scopeMax, trans, transMax, total, totalMax, pct }
}

/**
 * Calculate economic value from eco data using Water Rangers / SROI methodology
 * swing weights normalize each benefit category's relative importance
 */
export function calcEconomicValue(data, eco) {
  const volHours = data.hours ?? 0
  const obsCount = data.obs ?? 0

  // Raw monetary values
  const volValue    = volHours * (eco.volHourlyRate ?? 28)
  const dataValue   = obsCount * (eco.costPerObs ?? 75)
  const avoidValue  = (eco.avoidWater ?? 0) + (eco.avoidHealth ?? 0) + (eco.avoidMonitor ?? 0)
  const ecoValue    = eco.ecoValue ?? 0
  const eduValue    = eco.eduValue ?? 0
  const totalInvest = eco.totalInvest ?? ((data.budget ?? 0) * (data.years ?? 1))

  // Swing weights (0–100, normalized)
  const sw = {
    vol:   eco.sw_vol   ?? 80,
    data:  eco.sw_data  ?? 100,
    avoid: eco.sw_avoid ?? 90,
    eco:   eco.sw_eco   ?? 70,
    edu:   eco.sw_edu   ?? 60,
  }
  const swTotal = sw.vol + sw.data + sw.avoid + sw.eco + sw.edu || 1
  const wVol   = sw.vol   / swTotal
  const wData  = sw.data  / swTotal
  const wAvoid = sw.avoid / swTotal
  const wEco   = sw.eco   / swTotal
  const wEdu   = sw.edu   / swTotal

  // Weighted values (swing-weighted proportion × raw total)
  const rawTotal = volValue + dataValue + avoidValue + ecoValue + eduValue
  const weightedVol   = rawTotal > 0 ? volValue   * wVol   * 5 : 0
  const weightedData  = rawTotal > 0 ? dataValue  * wData  * 5 : 0
  const weightedAvoid = rawTotal > 0 ? avoidValue * wAvoid * 5 : 0
  const weightedEco   = rawTotal > 0 ? ecoValue   * wEco   * 5 : 0
  const weightedEdu   = rawTotal > 0 ? eduValue   * wEdu   * 5 : 0

  // For display, show raw values; for ROI use simple sum
  const totalBenefits = volValue + dataValue + avoidValue + ecoValue + eduValue
  const netValue      = totalBenefits - totalInvest
  const roi           = totalInvest > 0 ? ((netValue / totalInvest) * 100) : 0
  const sroi          = totalInvest > 0 ? (totalBenefits / totalInvest) : 0

  return {
    volValue, dataValue, avoidValue, ecoValue, eduValue,
    totalBenefits, totalInvest, netValue, roi, sroi,
    raw: { vol: volValue, data: dataValue, avoid: avoidValue, eco: ecoValue, edu: eduValue },
  }
}

/**
 * Generate qualitative recommendations based on low-scoring dimensions
 */
export function getRecommendations(scores, econResult, t) {
  const recos = []
  if (scores.sci < scores.sciMax * 0.6)   recos.push(t.r_recos.data)
  if (scores.eng < scores.engMax * 0.6)   recos.push(t.r_recos.engagement)
  if (scores.imp < scores.impMax * 0.6)   recos.push(t.r_recos.policy)
  if (scores.scope < scores.scopeMax * 0.6) recos.push(t.r_recos.scope)
  if (econResult && econResult.totalBenefits < econResult.totalInvest * 1.5) recos.push(t.r_recos.eco)
  return recos
}

/** Format currency */
export function fmtCAD(n) {
  if (isNaN(n) || n == null) return '$0'
  return new Intl.NumberFormat('fr-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 }).format(Math.round(n))
}

/** Format percentage */
export function fmtPct(n) {
  return `${n >= 0 ? '+' : ''}${Math.round(n)}%`
}
