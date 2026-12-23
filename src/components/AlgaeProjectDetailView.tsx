import React, { useState } from 'react';
import { ArrowLeft, FlaskConical, Leaf, Microscope, Sun } from 'lucide-react';
import { ALGAE_PROJECT_DETAILS, DailySeries } from '../data/algaeProjectDetails';

interface AlgaeProjectDetailViewProps {
  onBack: () => void;
}

type DailyChartKey = 'od' | 'ph' | 'tds';

const CHART_TABS: { key: DailyChartKey; label: string }[] = [
  { key: 'od', label: 'Optical Density (OD₆₂₀)' },
  { key: 'ph', label: 'pH Dynamics' },
  { key: 'tds', label: 'Total Dissolved Solids (TDS)' },
];

export const AlgaeProjectDetailView: React.FC<AlgaeProjectDetailViewProps> = ({ onBack }) => {
  const [activeChart, setActiveChart] = useState<DailyChartKey>('od');
  const [hoveredDayIndex, setHoveredDayIndex] = useState<number>(14); // Default Day 15 peak

  const chart = ALGAE_PROJECT_DETAILS.charts[activeChart];
  const width = 760;
  const height = 290;
  const padLeft = 58;
  const padRight = 24;
  const padTop = 20;
  const padBottom = 38;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const getX = (dayIdx: number) => padLeft + (dayIdx / 14) * plotW;
  const getY = (val: number) => {
    const ratio = (val - chart.yMin) / (chart.yMax - chart.yMin);
    return padTop + plotH - Math.max(0, Math.min(1, ratio)) * plotH;
  };

  const buildPath = (series: DailySeries) =>
    series.values
      .map((v, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(v).toFixed(1)}`)
      .join(' ');

  const yTicks = Array.from({ length: 5 }, (_, i) => {
    const val = chart.yMin + ((chart.yMax - chart.yMin) * i) / 4;
    return activeChart === 'tds' ? Math.round(val) : Number(val.toFixed(2));
  });

  const formatValue = (val: number) => {
    if (activeChart === 'tds') return `${val.toLocaleString()} mg/L`;
    return val.toFixed(2);
  };

  return (
    <article className="relative z-10 pt-[90px] pb-[90px] bg-gradient-to-b from-[#E8F7F4]/85 via-[#F8FBFC] to-[#E8F7F4]/60 min-h-screen">
      <div className="max-w-[1100px] mx-auto px-[5%]">
        {/* Back Button & Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 animate-fade-up">
          <button
            type="button"
            onClick={onBack}
            className="bg-[#063B3B] text-[#F8FBFC] py-2.5 px-5 rounded-[7px] font-bold text-[0.84rem] inline-flex items-center gap-2 border-none cursor-pointer transition-all duration-200 hover:bg-[#042B2B] hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(6,59,59,0.22)] whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </button>

          <div className="text-[0.74rem] text-[#52676B] font-medium flex items-center gap-2">
            <span>Portfolio</span>
            <span aria-hidden="true">/</span>
            <span>Research Projects</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#087F68] font-semibold">Chlorella vulgaris CO₂ System</span>
          </div>
        </div>

        {/* Hero Summary Header */}
        <header className="bg-[#F8FBFC] border border-[#D8EAE6] shadow-[0_6px_26px_rgba(6,59,59,0.05)] rounded-[14px] p-8 md:p-10 relative overflow-hidden mb-8 before:content-[''] before:absolute before:top-0 before:inset-x-0 before:h-[3px] before:bg-gradient-to-r before:from-[#063B3B] before:to-[#087F68] animate-fade-up">
          <div className="text-[0.72rem] text-[#087F68] font-bold tracking-[0.16em] uppercase mb-2.5">
            {ALGAE_PROJECT_DETAILS.eyebrow}
          </div>

          <h1 className="font-serif-display text-[clamp(1.9rem,3.6vw,2.85rem)] font-bold text-[#063B3B] leading-[1.18] mb-3 max-w-4xl">
            {ALGAE_PROJECT_DETAILS.title}
          </h1>

          <p className="text-[0.94rem] text-[#087F68] font-medium leading-[1.6] mb-5">
            {ALGAE_PROJECT_DETAILS.studyTitle}
          </p>

          <p className="text-[0.88rem] text-[#52676B] leading-[1.85] mb-6">
            {ALGAE_PROJECT_DETAILS.abstract}
          </p>

          <div className="flex flex-wrap gap-2 text-[0.74rem] text-[#52676B] pt-4 border-t border-[#D8EAE6]">
            <span className="font-semibold text-[#063B3B]">Keywords:</span>
            {ALGAE_PROJECT_DETAILS.keywords.map((kw, idx) => (
              <React.Fragment key={kw}>
                <span>{kw}</span>
                {idx < ALGAE_PROJECT_DETAILS.keywords.length - 1 && (
                  <span aria-hidden="true" className="text-[#087F68]">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </header>

        {/* 4 Key Experimental Metrics */}
        <section
          aria-label="Key experimental results"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 animate-fade-up"
        >
          {ALGAE_PROJECT_DETAILS.keyMetrics.map((metric) => (
            <div
              key={metric.label}
              className="bg-[#F8FBFC] border border-[#D8EAE6] shadow-[0_4px_16px_rgba(6,59,59,0.03)] rounded-[13px] p-5 relative overflow-hidden transition-all duration-200 hover:border-[#087F68] hover:-translate-y-0.5 before:content-[''] before:absolute before:top-0 before:inset-x-0 before:h-[2.5px] before:bg-gradient-to-r before:from-[#063B3B] before:to-[#087F68]"
            >
              <div className="text-[0.7rem] text-[#087F68] font-bold tracking-[0.12em] uppercase mb-2">
                {metric.label}
              </div>
              <div className="font-serif-display text-[2rem] font-bold text-[#063B3B] leading-none mb-2 tabular-nums">
                {metric.value}
              </div>
              <p className="text-[0.77rem] text-[#52676B] leading-[1.55]">{metric.note}</p>
            </div>
          ))}
        </section>

        {/* Apparatus Photo + Experimental Conditions */}
        <section className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 mb-8 items-stretch">
          <div className="bg-[#F8FBFC] border border-[#D8EAE6] shadow-[0_4px_18px_rgba(6,59,59,0.04)] rounded-[14px] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[0.72rem] text-[#087F68] font-bold tracking-[0.14em] uppercase mb-2">
                <Sun className="w-4 h-4 text-[#087F68]" />
                <span>Experimental Photobioreactor Setup</span>
              </div>
              <h2 className="font-serif-display text-[1.5rem] font-bold text-[#063B3B] mb-4">
                Semi-Open Indoor PVC Cultivation Chamber
              </h2>

              <div className="rounded-[10px] overflow-hidden border border-[#D8EAE6] bg-[#E8F7F4] mb-4">
                <img
                  src={ALGAE_PROJECT_DETAILS.apparatus.imageUrl}
                  alt={ALGAE_PROJECT_DETAILS.apparatus.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[340px] object-cover block"
                />
              </div>
              <p className="text-[0.78rem] text-[#52676B] leading-[1.6] mb-4">
                {ALGAE_PROJECT_DETAILS.apparatus.caption}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-[#D8EAE6]">
              {ALGAE_PROJECT_DETAILS.apparatus.callouts.map((c) => (
                <div key={c.id} className="flex items-start gap-2.5 text-[0.78rem]">
                  <span className="w-5 h-5 rounded-[5px] bg-[#063B3B] text-[#F8FBFC] font-bold text-[0.7rem] flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {c.id}
                  </span>
                  <div>
                    <div className="font-semibold text-[#063B3B]">{c.label}</div>
                    <div className="text-[#52676B] text-[0.74rem]">{c.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#F8FBFC] border border-[#D8EAE6] shadow-[0_4px_18px_rgba(6,59,59,0.04)] rounded-[14px] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[0.72rem] text-[#087F68] font-bold tracking-[0.14em] uppercase mb-2">
                <Leaf className="w-4 h-4 text-[#087F68]" />
                <span>Operating Parameters</span>
              </div>
              <h2 className="font-serif-display text-[1.5rem] font-bold text-[#063B3B] mb-4">
                Ambient Conditions Maintained
              </h2>

              <div className="divide-y divide-[#D8EAE6]">
                {ALGAE_PROJECT_DETAILS.ambientConditions.map((item) => (
                  <div key={item.label} className="py-3 first:pt-1 last:pb-1">
                    <div className="text-[0.72rem] text-[#087F68] font-bold uppercase tracking-[0.08em]">
                      {item.label}
                    </div>
                    <div className="text-[0.84rem] text-[#063B3B] font-medium mt-0.5 tabular-nums">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 p-4 rounded-[10px] bg-[#E8F7F4] border border-[#A7D8C9] text-[0.8rem] text-[#063B3B] leading-[1.65]">
              <strong className="text-[#087F68]">Research Guidance: </strong>
              {ALGAE_PROJECT_DETAILS.acknowledgment}
            </div>
          </div>
        </section>

        {/* Interactive 15-Day Experimental Time-Series Chart */}
        <section className="bg-[#F8FBFC] border border-[#D8EAE6] shadow-[0_4px_20px_rgba(6,59,59,0.04)] rounded-[14px] p-6 md:p-8 relative overflow-hidden mb-8 before:content-[''] before:absolute before:top-0 before:inset-x-0 before:h-[3px] before:bg-gradient-to-r before:from-[#063B3B] before:to-[#087F68]">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <div className="text-[0.72rem] text-[#087F68] font-bold tracking-[0.14em] uppercase mb-1">
                15-Day Experimental Data
              </div>
              <h2 className="font-serif-display text-[1.55rem] font-bold text-[#063B3B]">
                {chart.title}
              </h2>
            </div>

            {/* Functional Metric Switcher Tabs */}
            <div className="flex flex-wrap gap-1.5 p-1 bg-[#E8F7F4] border border-[#D8EAE6] rounded-[8px]">
              {CHART_TABS.map((tab) => {
                const isActive = activeChart === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveChart(tab.key)}
                    className={`px-3 py-1.5 rounded-[6px] text-[0.74rem] font-semibold cursor-pointer border-none transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#063B3B] text-[#F8FBFC]'
                        : 'bg-transparent text-[#52676B] hover:text-[#063B3B] hover:bg-[#A7D8C9]/30'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive SVG Chart */}
          <div className="w-full overflow-x-auto pb-2">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full min-w-[560px] h-auto select-none"
              role="img"
              aria-label={chart.title}
            >
              {/* Horizontal Grid Lines & Y-Axis Labels */}
              {yTicks.map((tickVal, idx) => {
                const y = getY(tickVal);
                return (
                  <g key={idx}>
                    <line
                      x1={padLeft}
                      y1={y}
                      x2={width - padRight}
                      y2={y}
                      stroke="#D8EAE6"
                      strokeDasharray={idx === 0 ? undefined : '4 4'}
                    />
                    <text
                      x={padLeft - 10}
                      y={y + 4}
                      textAnchor="end"
                      fill="#52676B"
                      fontSize="11"
                      fontFamily="DM Sans, sans-serif"
                    >
                      {tickVal}
                    </text>
                  </g>
                );
              })}

              {/* Vertical Hover Guideline */}
              <line
                x1={getX(hoveredDayIndex)}
                y1={padTop}
                x2={getX(hoveredDayIndex)}
                y2={height - padBottom}
                stroke="#A7D8C9"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />

              {/* X-Axis Labels (Day 1 to Day 15) */}
              {ALGAE_PROJECT_DETAILS.days.map((_, idx) => (
                <text
                  key={idx}
                  x={getX(idx)}
                  y={height - 12}
                  textAnchor="middle"
                  fill={hoveredDayIndex === idx ? '#063B3B' : '#52676B'}
                  fontWeight={hoveredDayIndex === idx ? '700' : '500'}
                  fontSize="11"
                  fontFamily="DM Sans, sans-serif"
                >
                  D{idx + 1}
                </text>
              ))}

              {/* Data Lines */}
              {chart.series.map((s) => (
                <path
                  key={s.label}
                  d={buildPath(s)}
                  fill="none"
                  stroke={s.color}
                  strokeWidth="2.5"
                  strokeDasharray={s.dashed ? '6 4' : undefined}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}

              {/* Data Points + Interactive Hover Columns */}
              {ALGAE_PROJECT_DETAILS.days.map((_, idx) => (
                <g key={idx}>
                  {chart.series.map((s) => {
                    const cx = getX(idx);
                    const cy = getY(s.values[idx]);
                    const isFocused = hoveredDayIndex === idx;
                    return (
                      <circle
                        key={s.label}
                        cx={cx}
                        cy={cy}
                        r={isFocused ? 5.2 : 3}
                        fill={isFocused ? '#F8FBFC' : s.color}
                        stroke={s.color}
                        strokeWidth={isFocused ? 2.5 : 1}
                      />
                    );
                  })}
                  <rect
                    x={getX(idx) - plotW / 28}
                    y={padTop}
                    width={plotW / 14}
                    height={plotH + padBottom}
                    fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredDayIndex(idx)}
                    onClick={() => setHoveredDayIndex(idx)}
                  />
                </g>
              ))}
            </svg>
          </div>

          {/* Interactive Day Readout Bar & Legend */}
          <div className="mt-4 pt-4 border-t border-[#D8EAE6] flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="text-[0.8rem] font-bold text-[#063B3B] tabular-nums">
              Selected Reading — {ALGAE_PROJECT_DETAILS.days[hoveredDayIndex]} ({chart.unit}):
            </div>
            <div className="flex flex-wrap gap-5">
              {chart.series.map((s) => (
                <div key={s.label} className="flex items-center gap-2 text-[0.8rem]">
                  <span
                    className="w-3.5 h-1 rounded-full inline-block"
                    style={{ backgroundColor: s.color }}
                  />
                  <span className="text-[#52676B]">{s.label}:</span>
                  <strong className="text-[#063B3B] tabular-nums">
                    {formatValue(s.values[hoveredDayIndex])}
                  </strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Biomass & Chlorophyll Data Tables */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Fresh Weight Biomass Table */}
          <div className="bg-[#F8FBFC] border border-[#D8EAE6] shadow-[0_4px_18px_rgba(6,59,59,0.04)] rounded-[14px] p-6">
            <div className="text-[0.72rem] text-[#087F68] font-bold tracking-[0.14em] uppercase mb-1">
              Weekly &amp; Harvest Yield
            </div>
            <h2 className="font-serif-display text-[1.45rem] font-bold text-[#063B3B] mb-4">
              Fresh Weight Biomass (Weeks 1–3)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[0.8rem]">
                <thead>
                  <tr className="border-b border-[#D8EAE6] text-[#087F68] uppercase text-[0.7rem] tracking-[0.08em]">
                    <th className="py-2.5 pr-3">Nutrient Medium</th>
                    <th className="py-2.5 px-2 text-right">Wk 1</th>
                    <th className="py-2.5 px-2 text-right">Wk 2</th>
                    <th className="py-2.5 px-2 text-right">Wk 3</th>
                    <th className="py-2.5 px-2 text-right">Total</th>
                    <th className="py-2.5 pl-2 text-right">Day 15</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D8EAE6]/70 tabular-nums">
                  {ALGAE_PROJECT_DETAILS.biomassTable.map((row) => (
                    <tr key={row.medium} className="hover:bg-[#E8F7F4]/50">
                      <td className="py-2.5 pr-3 font-semibold text-[#063B3B]">{row.medium}</td>
                      <td className="py-2.5 px-2 text-right text-[#52676B]">{row.week1.toFixed(2)}</td>
                      <td className="py-2.5 px-2 text-right text-[#52676B]">{row.week2.toFixed(2)}</td>
                      <td className="py-2.5 px-2 text-right text-[#52676B]">{row.week3.toFixed(2)}</td>
                      <td className="py-2.5 px-2 text-right font-bold text-[#087F68]">
                        {row.total.toFixed(2)}
                      </td>
                      <td className="py-2.5 pl-2 text-right font-bold text-[#063B3B]">
                        {row.day15Harvest}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Chlorophyll Table */}
          <div className="bg-[#F8FBFC] border border-[#D8EAE6] shadow-[0_4px_18px_rgba(6,59,59,0.04)] rounded-[14px] p-6">
            <div className="text-[0.72rem] text-[#087F68] font-bold tracking-[0.14em] uppercase mb-1">
              Spectrophotometric Pigment Assay
            </div>
            <h2 className="font-serif-display text-[1.45rem] font-bold text-[#063B3B] mb-4">
              Chlorophyll a, b &amp; Total (mg/L)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[0.78rem]">
                <thead>
                  <tr className="border-b border-[#D8EAE6] text-[#087F68] uppercase text-[0.68rem] tracking-[0.08em]">
                    <th className="py-2.5 pr-2">Medium</th>
                    <th className="py-2.5 px-2">Fraction</th>
                    <th className="py-2.5 px-2 text-right">Wk 1</th>
                    <th className="py-2.5 px-2 text-right">Wk 2</th>
                    <th className="py-2.5 pl-2 text-right">Wk 3</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D8EAE6]/70 tabular-nums">
                  {ALGAE_PROJECT_DETAILS.chlorophyllTable.map((row) => (
                    <React.Fragment key={row.medium}>
                      <tr className="hover:bg-[#E8F7F4]/40">
                        <td
                          rowSpan={3}
                          className="py-2 pr-2 font-semibold text-[#063B3B] align-top border-r border-[#D8EAE6]/60"
                        >
                          {row.medium}
                        </td>
                        <td className="py-1.5 px-2 text-[#52676B]">Chl a</td>
                        <td className="py-1.5 px-2 text-right text-[#52676B]">{row.chlA[0]}</td>
                        <td className="py-1.5 px-2 text-right text-[#52676B]">{row.chlA[1]}</td>
                        <td className="py-1.5 pl-2 text-right text-[#52676B]">{row.chlA[2]}</td>
                      </tr>
                      <tr className="hover:bg-[#E8F7F4]/40">
                        <td className="py-1.5 px-2 text-[#52676B]">Chl b</td>
                        <td className="py-1.5 px-2 text-right text-[#52676B]">{row.chlB[0]}</td>
                        <td className="py-1.5 px-2 text-right text-[#52676B]">{row.chlB[1]}</td>
                        <td className="py-1.5 pl-2 text-right text-[#52676B]">{row.chlB[2]}</td>
                      </tr>
                      <tr className="bg-[#E8F7F4]/45 font-semibold">
                        <td className="py-1.5 px-2 text-[#087F68]">Total (a+b)</td>
                        <td className="py-1.5 px-2 text-right text-[#063B3B]">{row.totalAB[0]}</td>
                        <td className="py-1.5 px-2 text-right text-[#063B3B]">{row.totalAB[1]}</td>
                        <td className="py-1.5 pl-2 text-right text-[#063B3B]">{row.totalAB[2]}</td>
                      </tr>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Analytical Methodology & Protocols */}
        <section className="mb-8">
          <div className="flex items-center gap-2 text-[0.72rem] text-[#087F68] font-bold tracking-[0.14em] uppercase mb-1.5">
            <FlaskConical className="w-4 h-4 text-[#087F68]" />
            <span>Laboratory Methodology</span>
          </div>
          <h2 className="font-serif-display text-[1.65rem] font-bold text-[#063B3B] mb-5">
            Instrumentation &amp; Analytical Equations
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ALGAE_PROJECT_DETAILS.methods.map((method) => (
              <div
                key={method.title}
                className="bg-[#F8FBFC] border border-[#D8EAE6] shadow-[0_4px_16px_rgba(6,59,59,0.03)] rounded-[13px] p-6 transition-colors duration-200 hover:border-[#087F68]"
              >
                <h3 className="font-serif-display text-[1.22rem] font-bold text-[#063B3B] mb-1">
                  {method.title}
                </h3>
                <div className="text-[0.75rem] text-[#087F68] font-semibold mb-2.5">
                  {method.instrument}
                </div>
                <p className="text-[0.83rem] text-[#52676B] leading-[1.75]">{method.protocol}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Comparative Literature Benchmarks & Conclusion */}
        <section className="bg-[#F8FBFC] border border-[#D8EAE6] shadow-[0_4px_20px_rgba(6,59,59,0.04)] rounded-[14px] p-6 md:p-8 relative overflow-hidden mb-8 before:content-[''] before:absolute before:top-0 before:inset-x-0 before:h-[3px] before:bg-gradient-to-r before:from-[#063B3B] before:to-[#087F68]">
          <div className="flex items-center gap-2 text-[0.72rem] text-[#087F68] font-bold tracking-[0.14em] uppercase mb-1.5">
            <Microscope className="w-4 h-4 text-[#087F68]" />
            <span>Discussion &amp; Literature Comparison</span>
          </div>
          <h2 className="font-serif-display text-[1.65rem] font-bold text-[#063B3B] mb-5">
            Key Findings &amp; Conclusion
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {ALGAE_PROJECT_DETAILS.discussionBenchmarks.map((item) => (
              <div
                key={item.parameter}
                className="p-4 rounded-[10px] bg-[#E8F7F4]/65 border border-[#D8EAE6]"
              >
                <div className="text-[0.74rem] text-[#087F68] font-bold uppercase tracking-[0.08em] mb-1">
                  {item.parameter}
                </div>
                <div className="text-[0.84rem] font-semibold text-[#063B3B] mb-1 tabular-nums">
                  This Study: {item.thisStudy}
                </div>
                <div className="text-[0.78rem] text-[#52676B] mb-2 tabular-nums">
                  Benchmark: {item.literature}
                </div>
                <p className="text-[0.8rem] text-[#52676B] leading-[1.65]">{item.insight}</p>
              </div>
            ))}
          </div>

          <div className="p-5 rounded-[10px] bg-[#E8F7F4] border border-[#A7D8C9]">
            <div className="text-[0.74rem] text-[#087F68] font-bold uppercase tracking-[0.1em] mb-1.5">
              Study Conclusion &amp; Future Scope
            </div>
            <p className="text-[0.86rem] text-[#063B3B] leading-[1.8]">
              {ALGAE_PROJECT_DETAILS.conclusion}
            </p>
          </div>
        </section>

        {/* Bottom Return Action */}
        <div className="flex justify-start">
          <button
            type="button"
            onClick={onBack}
            className="bg-[#063B3B] text-[#F8FBFC] py-2.5 px-5 rounded-[7px] font-bold text-[0.85rem] inline-flex items-center gap-2 border-none cursor-pointer transition-all duration-200 hover:bg-[#042B2B] hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(6,59,59,0.22)] whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </button>
        </div>
      </div>
    </article>
  );
};
