// src/components/Steps.jsx
// Steps 1–5: Profile, Scope, Data, Engagement, Impacts

import React from 'react'
import { Field, InfoBanner, RangeField, RadioGroup, CheckboxGrid, SectionTitle } from './ui.jsx'

// ---- STEP 1: Profile ----
export function Step1({ t, data, setData }) {
  const upd = (k, v) => setData(prev => ({ ...prev, [k]: v }))
  return (
    <>
      <InfoBanner text={t.infoStep1} />

      <Field label={t.f1_name}>
        <input type="text" value={data.name} onChange={e => upd('name', e.target.value)} placeholder={t.f1_namePlaceholder} />
      </Field>

      <div className="grid-2">
        <Field label={t.f1_org}>
          <input type="text" value={data.org} onChange={e => upd('org', e.target.value)} />
        </Field>
        <Field label={t.f1_region}>
          <input type="text" value={data.region} onChange={e => upd('region', e.target.value)} placeholder={t.f1_regionPlaceholder} />
        </Field>
      </div>

      <RadioGroup
        label={t.f1_type}
        options={t.f1_typeOpts.map(o => ({ label: o, value: o }))}
        value={data.type}
        onChange={v => upd('type', v)}
      />

      <div className="grid-2">
        <Field label={t.f1_years}>
          <input type="number" value={data.years} min={1} max={50}
            onChange={e => upd('years', Number(e.target.value))} />
        </Field>
        <Field label={t.f1_budget} hint={t.f1_budgetHint}>
          <input type="number" value={data.budget} min={0} step={1000}
            onChange={e => upd('budget', Number(e.target.value))} />
        </Field>
      </div>
    </>
  )
}

// ---- STEP 2: Scope ----
export function Step2({ t, data, setData }) {
  const upd = (k, v) => setData(prev => ({ ...prev, [k]: v }))
  return (
    <>
      <InfoBanner text={t.infoStep2} />

      <RangeField
        label={t.f2_sites}
        value={data.sites}
        onChange={v => upd('sites', v)}
        min={1} max={200} step={1}
        unit={t.sites_unit}
      />

      <RadioGroup
        label={t.f2_geo}
        options={t.f2_geoOpts.map((o, i) => ({ label: o, value: i }))}
        value={data.geo}
        onChange={v => upd('geo', v)}
      />

      <RadioGroup
        label={t.f2_freq}
        options={t.f2_freqOpts.map((o, i) => ({ label: o, value: i }))}
        value={data.freq}
        onChange={v => upd('freq', v)}
      />

      <RadioGroup
        label={t.f2_protocol}
        options={t.f2_protocolOpts.map((o, i) => ({ label: o, value: i }))}
        value={data.protocol}
        onChange={v => upd('protocol', v)}
      />
    </>
  )
}

// ---- STEP 3: Data ----
export function Step3({ t, data, setData }) {
  const upd = (k, v) => setData(prev => ({ ...prev, [k]: v }))
  return (
    <>
      <InfoBanner text={t.infoStep3} />

      <RangeField
        label={t.f3_obs}
        value={data.obs}
        onChange={v => upd('obs', v)}
        min={0} max={10000} step={50}
      />

      <CheckboxGrid
        label={t.f3_params}
        options={t.f3_paramsOpts}
        selected={data.params}
        onChange={v => upd('params', v)}
      />

      <RadioGroup
        label={t.f3_qc}
        options={t.f3_qcOpts.map(o => ({ label: o[0], value: o[1] }))}
        value={data.qc}
        onChange={v => upd('qc', v)}
        colorSelected="teal"
      />

      <RadioGroup
        label={t.f3_share}
        options={t.f3_shareOpts.map(o => ({ label: o, value: o }))}
        value={data.share}
        onChange={v => upd('share', v)}
        colorSelected="teal"
      />
    </>
  )
}

// ---- STEP 4: Engagement ----
export function Step4({ t, data, setData }) {
  const upd = (k, v) => setData(prev => ({ ...prev, [k]: v }))
  return (
    <>
      <InfoBanner text={t.infoStep4} variant="teal" />

      <div className="grid-2">
        <RangeField
          label={t.f4_vol}
          value={data.vol}
          onChange={v => upd('vol', v)}
          min={0} max={500} step={5}
        />
        <RangeField
          label={t.f4_hours}
          value={data.hours}
          onChange={v => upd('hours', v)}
          min={0} max={10000} step={50}
          unit={t.hrs}
        />
      </div>

      <RadioGroup
        label={t.f4_training}
        options={t.f4_trainingOpts.map(o => ({ label: o[0], value: o[1] }))}
        value={data.training}
        onChange={v => upd('training', v)}
        colorSelected="teal"
      />

      <RadioGroup
        label={t.f4_engagement}
        options={t.f4_engagementOpts.map(o => ({ label: o[0], value: o[1] }))}
        value={data.engagement}
        onChange={v => upd('engagement', v)}
        colorSelected="teal"
      />

      <CheckboxGrid
        label={t.f4_divers}
        options={t.f4_diversOpts}
        selected={data.divers}
        onChange={v => upd('divers', v)}
      />
    </>
  )
}

// ---- STEP 5: Impacts ----
export function Step5({ t, data, setData }) {
  const upd = (k, v) => setData(prev => ({ ...prev, [k]: v }))
  return (
    <>
      <InfoBanner text={t.infoStep5} variant="teal" />

      <CheckboxGrid
        label={t.f5_env}
        options={t.f5_envOpts}
        selected={data.envImpacts}
        onChange={v => upd('envImpacts', v)}
      />

      <div className="divider" />

      <CheckboxGrid
        label={t.f5_soc}
        options={t.f5_socOpts}
        selected={data.socImpacts}
        onChange={v => upd('socImpacts', v)}
      />

      <div className="divider" />

      <RadioGroup
        label={t.f5_policy}
        options={t.f5_policyOpts.map(o => ({ label: o[0], value: o[1] }))}
        value={data.policy}
        onChange={v => upd('policy', v)}
      />

      <RadioGroup
        label={t.f5_media}
        options={t.f5_mediaOpts.map(o => ({ label: o[0], value: o[1] }))}
        value={data.media}
        onChange={v => upd('media', v)}
      />
    </>
  )
}
