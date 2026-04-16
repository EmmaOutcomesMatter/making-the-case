import { useState, useEffect, useRef } from "react";
import {
  BarChart, Bar, AreaChart, Area, ComposedChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, Cell
} from "recharts";

const C = {
  navy: "#1B2A4A", navyMid: "#243660", navyLight: "#2A3F6E",
  teal: "#2A9D8F", tealDark: "#21877B",
  coral: "#E76F51", amber: "#E9C46A",
  offWhite: "#FAFAF8", white: "#FFFFFF",
  slate: "#6B7280", charcoal: "#374151", lightGrey: "#E5E7EB",
  red: "#DC2626", purple: "#7C3AED",
};

// --- DATA ---
const tribunalComparison = [
  { system: "SEND\nTribunal", rate: 98.7, fill: C.coral },
  { system: "Social Security\n(PIP)", rate: 66, fill: C.navyLight },
  { system: "Immigration /\nAsylum", rate: 45, fill: C.navyLight },
  { system: "Employment\nTribunal", rate: 27, fill: C.navyLight },
];

const adminComparison = [
  { role: "Social workers\n(children's)", admin: 80, direct: 20 },
  { role: "Junior doctors\n(NHS)", admin: 73, direct: 18 },
  { role: "Teachers", admin: 54, direct: 46 },
  { role: "NHS consultants", admin: 38, direct: 60 },
  { role: "Police officers", admin: 30, direct: 11 },
];

const spendInversion = [
  { category: "SEND transport", value: 1500, color: C.coral },
  { category: "Independent\nplacements", value: 2000, color: C.amber },
  { category: "Tribunal\ndefence", value: 153, color: C.red },
  { category: "SEND casework\nstaffing", value: 135, color: C.teal },
];

const employmentGap = [
  { year: "2014/15", ld: 6.0, gen: 73 },
  { year: "2016/17", ld: 5.7, gen: 75 },
  { year: "2018/19", ld: 5.6, gen: 76 },
  { year: "2020/21", ld: 4.8, gen: 75 },
  { year: "2022/23", ld: 4.8, gen: 76 },
];

const complianceFictions = [
  { metric: "DoLS within\n21 days", target: 100, actual: 21, unit: "%" },
  { metric: "EHCPs within\n20 weeks", target: 100, actual: 46, unit: "%" },
  { metric: "ASC annual\nreviews done", target: 100, actual: 59, unit: "%" },
  { metric: "CHC within\n28 days", target: 100, actual: 73, unit: "%" },
];

const chcEligibility = [
  { year: "2017/18", rate: 31 },
  { year: "2018/19", rate: 28 },
  { year: "2019/20", rate: 25 },
  { year: "2020/21", rate: 22 },
  { year: "2021/22", rate: 21 },
  { year: "2022/23", rate: 19 },
  { year: "2023/24", rate: 18 },
  { year: "2024/25", rate: 17 },
];

const whatIfData = [
  { intervention: "Reduce tribunal\nappeals 20%", saving: 35, unit: "£m/yr", color: C.coral },
  { intervention: "Reclaim 10%\nadmin time", saving: 41600, unit: "hrs/LA/yr", color: C.teal },
  { intervention: "Improve EHCP\ntimeliness to 70%", saving: 23000, unit: "fewer delays", color: C.amber },
  { intervention: "Eliminate agency\npremium", saving: 100, unit: "£m/yr", color: C.purple },
];

// --- COMPONENTS ---
const Divider = ({ n }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "0 auto", maxWidth: 600, padding: "0 24px" }}>
    <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, transparent, ${C.teal}35, transparent)` }} />
    <span style={{ fontFamily: "'Dosis', sans-serif", fontSize: 14, color: C.teal, letterSpacing: 3, fontWeight: 600 }}>{n} / 10</span>
    <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, transparent, ${C.teal}35, transparent)` }} />
  </div>
);

const Stat = ({ val, label, sub, color = C.teal }) => (
  <div style={{ background: C.white, borderRadius: 12, padding: "22px 18px", textAlign: "center", border: `1px solid ${C.lightGrey}`, boxShadow: "0 2px 12px rgba(27,42,74,0.06)", flex: "1 1 140px", minWidth: 140 }}>
    <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 38, fontWeight: 700, color, lineHeight: 1.1 }}>{val}</div>
    <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 14, color: C.slate, marginTop: 7, lineHeight: 1.3, letterSpacing: 0.3 }}>{label}</div>
    {sub && <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 12.5, color: C.slate, marginTop: 4, fontWeight: 400, letterSpacing: 0.2 }}>{sub}</div>}
  </div>
);

const Insight = ({ children }) => (
  <div style={{ background: `linear-gradient(135deg, ${C.navy}05, ${C.teal}06)`, borderLeft: `4px solid ${C.teal}`, borderRadius: "0 10px 10px 0", padding: "22px 26px", margin: "32px 0", fontFamily: "'Dosis', sans-serif", fontSize: 18, fontWeight: 500, color: C.navy, lineHeight: 1.65, letterSpacing: 0.2 }}>{children}</div>
);

const TT = { backgroundColor: C.navy, border: "none", borderRadius: 8, padding: "12px 16px", boxShadow: "0 4px 16px rgba(27,42,74,0.25)", fontFamily: "'Dosis', sans-serif", fontSize: 14, color: C.white };
const Tip = ({ active, payload, label }) => {
  if (!active || !payload) return null;
  return (
    <div style={TT}>
      <div style={{ fontWeight: 600, marginBottom: 3 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 1 }}>
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: p.color || p.fill || C.teal }} />
          <span>{p.name}: {typeof p.value === "number" ? p.value.toLocaleString() : p.value}</span>
        </div>
      ))}
    </div>
  );
};

const Chart = ({ title, children, source }) => (
  <div style={{ background: C.white, borderRadius: 14, padding: "26px 22px", border: `1px solid ${C.lightGrey}`, marginBottom: 14, boxShadow: "0 2px 12px rgba(27,42,74,0.05)" }}>
    <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 17, fontWeight: 600, color: C.navy, marginBottom: 18, letterSpacing: 0.3, lineHeight: 1.35 }}>{title}</div>
    {children}
    {source && <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 12.5, color: C.slate, marginTop: 14, letterSpacing: 0.3, lineHeight: 1.4 }}>{source}</div>}
  </div>
);

const W = ({ children }) => <div style={{ padding: "52px 24px 60px", maxWidth: 760, margin: "0 auto" }}>{children}</div>;
const H = ({ children }) => <h2 style={{ fontFamily: "'Dosis', sans-serif", fontSize: 34, fontWeight: 700, color: C.navy, marginBottom: 14, lineHeight: 1.2, letterSpacing: -0.4 }}>{children}</h2>;
const P = ({ children }) => <p style={{ fontFamily: "'Dosis', sans-serif", fontSize: 19, fontWeight: 400, color: C.charcoal, lineHeight: 1.65, marginBottom: 22, letterSpacing: 0.1 }}>{children}</p>;

const BigNumber = ({ value, label, color = C.coral }) => (
  <div style={{ background: `linear-gradient(135deg, ${C.navy}, ${C.navyMid})`, borderRadius: 14, padding: "32px 24px", textAlign: "center", marginBottom: 28, boxShadow: `0 4px 20px ${C.navy}25` }}>
    <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 64, fontWeight: 800, color, lineHeight: 1, letterSpacing: -1 }}>{value}</div>
    <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 16, color: `${C.white}90`, marginTop: 14, letterSpacing: 0.5, lineHeight: 1.4 }}>{label}</div>
  </div>
);

// --- SECTIONS ---
const sections = [
  // 0: INTRO
  () => (
    <div style={{ minHeight: "85vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "60px 24px" }}>
      <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 13, letterSpacing: 4, color: C.teal, textTransform: "uppercase", fontWeight: 600, marginBottom: 32 }}>Outcomes Matter Consulting</div>
      <h1 style={{ fontFamily: "'Dosis', sans-serif", fontSize: "clamp(36px, 7vw, 62px)", fontWeight: 800, color: C.navy, lineHeight: 1.12, maxWidth: 720, margin: "0 auto 22px", letterSpacing: -0.5 }}>
        Making the Case for<br />
        <span style={{ color: C.teal }}>Outcomes-Focused,<br />AI-Enabled</span> Improvement
      </h1>
      <p style={{ fontFamily: "'Dosis', sans-serif", fontSize: 20, fontWeight: 400, color: C.slate, maxWidth: 600, lineHeight: 1.6, margin: "0 auto 48px", letterSpacing: 0.1 }}>
        Service transformation in people services — SEND, adult social care and health. Not the usual demand curves. The data that should change how the sector thinks about what's needed next.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 28px", maxWidth: 620, textAlign: "left" }}>
        {[
          "The tribunal where the state wins 1%",
          "4 hours of admin for every hour with a child",
          "For every £1 on casework, £10 on transport",
          "A 4.8% employment rate going backwards",
          "The deadlines nobody meets",
          "The workforce doom loop",
          "The what-if calculations",
          "Good consultancy has limits. Good tech has limits.",
          "A consultancy that brings both worlds together",
          "What to do next",
        ].map((s, i) => (
          <span key={i} style={{ fontFamily: "'Dosis', sans-serif", fontSize: 13.5, letterSpacing: 0.3, color: i === 9 ? C.teal : C.slate, fontWeight: i === 9 ? 700 : 400, padding: "5px 0" }}>
            <span style={{ color: C.teal, fontWeight: 600 }}>{i + 1}.</span> {s}
          </span>
        ))}
      </div>
      <div style={{ marginTop: 48, color: C.teal, fontSize: 24 }}>
        <span style={{ animation: "bob 2s infinite", display: "inline-block" }}>↓</span>
      </div>
    </div>
  ),

  // 1: TRIBUNAL
  () => (
    <div><Divider n={1} /><W>
      <H>⚖️ The Tribunal Where the State Wins 1% of the Time</H>
      <P>No other UK tribunal comes close. Parents win 99% of SEND hearings. Local authorities successfully defended just 150 of 11,157 cases in 2023/24. Since 2014, councils have spent an estimated £580 million contesting decisions they almost always lose.</P>
      <BigNumber value="1.3%" label="LA success rate at SEND tribunal — the lowest of any UK tribunal system" />
      <Chart title="Appellant success rate by tribunal type — 2023/24" source="Sources: MoJ Tribunal Statistics; HMCTS; Birketts ET Report 2025">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={tribunalComparison} layout="vertical" margin={{ left: 5, right: 20, top: 10, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.lightGrey} horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 13, fontFamily: "'Dosis', sans-serif", fill: C.slate }} domain={[0, 100]} tickFormatter={v => `${v}%`} />
            <YAxis type="category" dataKey="system" tick={{ fontSize: 13, fontFamily: "'Dosis', sans-serif", fill: C.charcoal }} width={110} />
            <Tooltip content={<Tip />} />
            <Bar dataKey="rate" name="Appellant success %" radius={[0, 6, 6, 0]} barSize={26}>
              {tribunalComparison.map((d, i) => <Cell key={i} fill={d.fill} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Chart>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 16 }}>
        <Stat val="£153m" label="LA tribunal costs" sub="2023/24" color={C.coral} />
        <Stat val="≈ 4,000" label="SEND caseworker salaries" sub="Same money" color={C.teal} />
        <Stat val="8x" label="Appeal growth since 2014" sub="3,100 → 25,000" color={C.amber} />
      </div>
      <Insight>Every appeal that reaches tribunal is a plan that wasn't good enough in the first place. This is the purest form of failure demand in local government — and the most expensive. Better quality at the point of practice doesn't just improve plans. It prevents the most costly failures in the system.</Insight>
    </W></div>
  ),

  // 2: ADMIN
  () => (
    <div><Divider n={2} /><W>
      <H>⏱️ 4 Hours of Admin for Every Hour With a Child</H>
      <P>Social workers spend 80% of their time on paperwork and recording. Only 20% on the direct work that changes outcomes. It's the worst admin ratio of any major UK public profession — worse than junior doctors, teachers, or police.</P>
      <Chart title="Admin burden by profession — % of time on paperwork" source="Sources: BASW 80:20; CCN/Newton 2022; Imperial College 2024; DfE WLS 2023">
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={adminComparison} layout="vertical" margin={{ left: 5, right: 20, top: 10, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.lightGrey} horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 13, fontFamily: "'Dosis', sans-serif", fill: C.slate }} domain={[0, 100]} tickFormatter={v => `${v}%`} />
            <YAxis type="category" dataKey="role" tick={{ fontSize: 13, fontFamily: "'Dosis', sans-serif", fill: C.charcoal }} width={130} />
            <Tooltip content={<Tip />} />
            <Bar dataKey="admin" name="% on admin / paperwork" fill={C.coral} radius={[0, 6, 6, 0]} barSize={22} background={{ fill: `${C.lightGrey}60`, radius: [0, 6, 6, 0] }} />
          </BarChart>
        </ResponsiveContainer>
      </Chart>
      <div style={{ background: C.navy, borderRadius: 12, padding: "26px 24px", margin: "24px 0" }}>
        <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 14, color: `${C.white}80`, letterSpacing: 1, marginBottom: 14, textTransform: "uppercase" }}>The cost calculation</div>
        <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 17.5, color: C.white, lineHeight: 1.6 }}>
          Average SW salary: ~£38–43k. If 80% is admin, that's <span style={{ color: C.coral, fontWeight: 600 }}>£30k+ per social worker per year</span> on tasks that don't involve direct work. Reclaiming just 10% creates <span style={{ color: C.teal, fontWeight: 600 }}>~41,600 extra hours of direct work per year</span> in a typical LA with 200 social workers. That's equivalent to hiring 20 FTEs — without recruiting a single person.
        </div>
      </div>
      <Insight>The most powerful workforce intervention isn't more people. It's freeing the people you have to do the work that actually changes outcomes — direct conversations with families, thoughtful assessments, professional judgement applied where it matters most.</Insight>
    </W></div>
  ),

  // 3: SPENDING INVERSION
  () => (
    <div><Divider n={3} /><W>
      <H>💷 For Every £1 on Casework, £10 on Transport</H>
      <P>Local authorities spend approximately £135m on SEND casework staffing. They spend £1.5bn on SEND transport, £2bn on independent school placements, and £153m on tribunal defence. The system invests heavily in the consequences of poor planning — and underinvests in the people who write the plans.</P>
      <Chart title="Where the SEND money actually goes — estimated annual spend" source="Sources: LGA 2025; NAO 2024/25; DfE Section 251; OMC analysis">
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={spendInversion} margin={{ top: 10, right: 10, left: 5, bottom: 30 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.lightGrey} />
            <XAxis dataKey="category" tick={{ fontSize: 12, fontFamily: "'Dosis', sans-serif", fill: C.charcoal }} interval={0} />
            <YAxis tick={{ fontSize: 13, fontFamily: "'Dosis', sans-serif", fill: C.slate }} tickFormatter={v => v >= 1000 ? `£${(v/1000).toFixed(1)}bn` : `£${v}m`} />
            <Tooltip content={<Tip />} />
            <Bar dataKey="value" name="Spend (£m)" radius={[6, 6, 0, 0]} barSize={42}>
              {spendInversion.map((d, i) => <Cell key={i} fill={d.color} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Chart>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 16 }}>
        <Stat val="200–300+" label="Plans per SEND caseworker" sub="Recommended max: 150" color={C.coral} />
        <Stat val="£61,500" label="Independent special school" sub="Per pupil per year" color={C.amber} />
        <Stat val="£23,900" label="State special school" sub="Per pupil per year" color={C.teal} />
      </div>
      <Insight>The system spends 10x more moving children to distant placements than on the casework that might prevent those placements being needed. Investing in plan quality, professional support, and early identification means fewer children end up in the most expensive, most distant provision. That's where the real savings — and the real outcomes — are.</Insight>
    </W></div>
  ),

  // 4: EMPLOYMENT
  () => (
    <div><Divider n={4} /><W>
      <H>📉 A 4.8% Employment Rate — Going Backwards</H>
      <P>Only 4.8% of adults with learning disabilities known to social services are in paid employment. That figure has fallen from 6% in 2014/15. The general population rate is 76%. That's a 70-point gap — and it's widening, not narrowing. This is what happens when assessment and planning processes focus on managing demand rather than improving lives.</P>
      <Chart title="Employment rate — adults with learning disabilities vs general population" source="Sources: NHS Digital ASCOF 1E; ONS Labour Market; PHE/OHID">
        <ResponsiveContainer width="100%" height={280}>
          <ComposedChart data={employmentGap} margin={{ top: 10, right: 20, left: 5, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.lightGrey} />
            <XAxis dataKey="year" tick={{ fontSize: 13, fontFamily: "'Dosis', sans-serif", fill: C.slate }} />
            <YAxis tick={{ fontSize: 13, fontFamily: "'Dosis', sans-serif", fill: C.slate }} domain={[0, 85]} tickFormatter={v => `${v}%`} />
            <Tooltip content={<Tip />} />
            <Legend wrapperStyle={{ fontFamily: "'Dosis', sans-serif", fontSize: 13, paddingTop: 10 }} />
            <Area type="monotone" dataKey="gen" name="General population" fill={`${C.teal}15`} stroke={C.teal} strokeWidth={2} />
            <Line type="monotone" dataKey="ld" name="Adults with learning disabilities" stroke={C.coral} strokeWidth={3} dot={{ fill: C.coral, r: 5 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </Chart>
      <div style={{ background: C.navy, borderRadius: 12, padding: "26px 24px", margin: "24px 0" }}>
        <div style={{ display: "flex", gap: 18, justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { val: "62.5 yrs", label: "Median age at death\nlearning disability", color: C.coral },
            { val: "19.5 yrs", label: "Younger than\ngeneral population", color: C.amber },
            { val: "39%", label: "Of deaths\nclassified avoidable", color: C.red },
          ].map((item, i) => (
            <div key={i} style={{ textAlign: "center", flex: "1 1 110px" }}>
              <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 32, fontWeight: 700, color: item.color }}>{item.val}</div>
              <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 13, color: `${C.white}80`, marginTop: 7, whiteSpace: "pre-line", lineHeight: 1.35 }}>{item.label}</div>
            </div>
          ))}
        </div>
        <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 12, color: `${C.white}60`, marginTop: 14, textAlign: "center" }}>Source: LeDeR Annual Report 2023</div>
      </div>
      <Insight>This isn't an inevitability. It's the consequence of a system that processes people instead of supporting them — where assessments, plans and reviews exist to manage demand, not change lives. Better processes, properly designed, lead to better plans. Better plans lead to better lives. The data says we need to do this differently.</Insight>
    </W></div>
  ),

  // 5: COMPLIANCE FICTIONS + CHC
  () => (
    <div><Divider n={5} /><W>
      <H>⏰ The Statutory Deadlines Nobody Meets</H>
      <P>Across SEND, adult social care and health, statutory timeframes are being missed so systematically that the targets have become aspirational. The DoLS system is the most extreme: only 21% of applications are completed within the 21-day statutory deadline. The average completion time is 126 days — six times longer.</P>
      <Chart title="% of cases meeting statutory timeframe — the gap speaks for itself" source="Sources: NHS England DoLS 2024/25; DfE SEN2 2025; DHSC ASC Activity Report; NHS England CHC">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={complianceFictions} layout="vertical" margin={{ left: 5, right: 20, top: 10, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.lightGrey} horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 13, fontFamily: "'Dosis', sans-serif", fill: C.slate }} domain={[0, 100]} tickFormatter={v => `${v}%`} />
            <YAxis type="category" dataKey="metric" tick={{ fontSize: 13, fontFamily: "'Dosis', sans-serif", fill: C.charcoal }} width={130} />
            <Tooltip content={<Tip />} />
            <Bar dataKey="actual" name="Actual %" fill={C.coral} radius={[0, 6, 6, 0]} barSize={22} background={{ fill: `${C.lightGrey}60`, radius: [0, 6, 6, 0] }} />
          </BarChart>
        </ResponsiveContainer>
      </Chart>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 16 }}>
        <Stat val="118,850" label="DoLS cases backlogged" sub="March 2025" color={C.coral} />
        <Stat val="202,000" label="ASC reviews overdue" sub="41% of long-term clients" color={C.amber} />
        <Stat val="6,230" label="EHCPs took over a year" sub="7.3% of new plans" color={C.red} />
      </div>

      <div style={{ marginTop: 32 }}>
        <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 18, fontWeight: 700, color: C.navy, marginBottom: 12 }}>CHC eligibility: a quiet collapse</div>
        <Chart title="CHC assessment-to-eligibility conversion rate — national trend" source="Source: NHS England CHC Statistics; Healthwatch 2025">
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={chcEligibility} margin={{ top: 10, right: 20, left: 5, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.lightGrey} />
              <XAxis dataKey="year" tick={{ fontSize: 12.5, fontFamily: "'Dosis', sans-serif", fill: C.slate }} />
              <YAxis tick={{ fontSize: 13, fontFamily: "'Dosis', sans-serif", fill: C.coral }} domain={[10, 35]} tickFormatter={v => `${v}%`} />
              <Tooltip content={<Tip />} />
              <Area type="monotone" dataKey="rate" name="Eligibility rate %" fill={`${C.coral}20`} stroke={C.coral} strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </Chart>
      </div>
      <Insight>When a system misses its own legal deadlines 80% of the time, the problem isn't individual performance. It's structural. The answer isn't asking the same people to do the same things faster — it's fundamentally rethinking how professional time is used so that both compliance and outcomes for people improve together.</Insight>
    </W></div>
  ),

  // 6: DOOM LOOP
  () => (
    <div><Divider n={6} /><W>
      <H>🔄 The Workforce Doom Loop</H>
      <P>High admin burden drives burnout. Burnout drives turnover. Turnover drives agency dependency. Agency costs consume the budgets that could fund improvement. The cycle is self-reinforcing — and the data on each stage is devastating.</P>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, margin: "20px 0" }}>
        {[
          { stage: "Admin burden", stat: "80% of time on paperwork", icon: "📋", color: C.coral },
          { stage: "Burnout", stat: "73% report high emotional exhaustion", icon: "🔥", color: `${C.coral}DD` },
          { stage: "Exit intent", stat: "40% plan to quit within 5 years", icon: "🚪", color: C.amber },
          { stage: "Turnover", stat: "77% of leavers leave the sector entirely", icon: "📉", color: C.navyLight },
          { stage: "Agency fill", stat: "£100m+ annual agency premium", icon: "💷", color: C.red },
          { stage: "Budget consumed", stat: "Less money for improvement", icon: "🔄", color: C.slate },
        ].map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 20px", background: C.white, borderRadius: 10, border: `1px solid ${C.lightGrey}`, borderLeft: `4px solid ${item.color}` }}>
            <span style={{ fontSize: 26, minWidth: 36, textAlign: "center" }}>{item.icon}</span>
            <div>
              <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 17, fontWeight: 700, color: C.navy }}>{item.stage}</div>
              <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 16, color: C.charcoal, marginTop: 3 }}>{item.stat}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Stat val="6 hrs" label="Unpaid overtime per week" sub="Average, children's SWs" color={C.coral} />
        <Stat val="3.5%" label="Sickness absence rate" sub="75% above national avg" color={C.amber} />
        <Stat val="£7,870" label="Cost to replace one vacancy" sub="Care worker median" />
      </div>
      <Insight>The doom loop costs more than breaking it. The £100m agency premium alone exceeds most improvement budgets. Tackling admin burden at its root — through structured AI support and workflow redesign — creates sustainable workloads and builds the conditions where professionals can do good work and stay.</Insight>
    </W></div>
  ),

  // 7: WHAT IFs
  () => (
    <div><Divider n={7} /><W>
      <H>💡 The What-If Calculations</H>
      <P>What would outcomes-focused transformation actually deliver? None of these require speculative technology. They require structured AI support, better information management, and freeing professionals to focus on the work that changes outcomes. Every calculation uses published, auditable data.</P>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, margin: "20px 0" }}>
        {[
          { q: "What if tribunal appeals fell by 20%?", a: "~5,000 fewer cases. £35m saved annually. Thousands of families spared the process.", color: C.coral, icon: "⚖️" },
          { q: "What if social workers reclaimed 10% of admin time?", a: "41,600 extra hours of direct work per year in a typical LA. Equivalent to 20 FTEs — without recruiting anyone.", color: C.teal, icon: "⏱️" },
          { q: "What if EHCP timeliness improved from 46% to 70%?", a: "23,000 fewer families per year would experience illegal delay.", color: C.amber, icon: "📝" },
          { q: "What if the agency premium was eliminated?", a: "£100m+ per year redirected from agency markup to frontline improvement.", color: C.purple, icon: "💰" },
        ].map((item, i) => (
          <div key={i} style={{ background: C.white, borderRadius: 12, padding: "22px 22px", border: `1px solid ${C.lightGrey}`, borderLeft: `4px solid ${item.color}` }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
              <span style={{ fontSize: 26, marginTop: 1, minWidth: 30 }}>{item.icon}</span>
              <div>
                <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 17, fontWeight: 700, color: C.navy, marginBottom: 8 }}>{item.q}</div>
                <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 16, color: C.charcoal, lineHeight: 1.6 }}>{item.a}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Insight>The £580m spent on losing tribunals since 2014 could have funded a national transformation programme several times over. The financial case for doing things differently writes itself — using the government's own data.</Insight>
    </W></div>
  ),

  // 8: THE GAP
  () => (
    <div><Divider n={8} /><W>
      <H>🤝 Good Consultancy Has Limits. Good Technology Has Limits.</H>
      <P>So the gains are there — £35m in tribunal savings, tens of thousands of hours reclaimed, thousands of families spared illegal delay. The question is: who actually helps you capture them? There's excellent consultancy in people services — and there's increasingly good technology. But both, on their own, have well-documented limits.</P>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14, margin: "28px 0" }}>
        {[
          { label: "Traditional consultancy", icon: "🏛️", strength: "Deep service understanding. Good at diagnosis, strategy, and mobilising change.", limit: "Often doesn't leave practical tools behind. Improvement can drift once the team moves on. Rarely brings AI capability in-house.", color: C.amber },
          { label: "Technology providers", icon: "⚙️", strength: "Strong platforms and genuine innovation. Increasingly sophisticated AI.", limit: "Tools built without deep practice understanding get low adoption. Implementation often left to the buyer. When the workflow doesn't fit, workarounds emerge.", color: C.coral },
        ].map((item, i) => (
          <div key={i} style={{ background: C.white, borderRadius: 14, overflow: "hidden", border: `1px solid ${C.lightGrey}`, boxShadow: "0 2px 12px rgba(27,42,74,0.06)", display: "flex", flexDirection: "column" }}>
            <div style={{ background: `linear-gradient(135deg, ${item.color}, ${item.color}DD)`, padding: "20px 24px", display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontSize: 38 }}>{item.icon}</span>
              <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 19, fontWeight: 700, color: C.white, letterSpacing: 0.2 }}>{item.label}</div>
            </div>
            <div style={{ padding: "22px 24px 12px", flex: 1 }}>
              <div style={{ display: "flex", gap: 12, marginBottom: 18 }}>
                <span style={{ fontSize: 22, lineHeight: 1.2 }}>✅</span>
                <div>
                  <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 12.5, fontWeight: 700, color: C.teal, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 6 }}>Strengths</div>
                  <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 16, color: C.charcoal, lineHeight: 1.55 }}>{item.strength}</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 12, paddingTop: 18, borderTop: `1px dashed ${C.lightGrey}` }}>
                <span style={{ fontSize: 22, lineHeight: 1.2 }}>⚠️</span>
                <div>
                  <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 12.5, fontWeight: 700, color: item.color, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 6 }}>Where it falls short</div>
                  <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 16, color: C.charcoal, lineHeight: 1.55 }}>{item.limit}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", margin: "32px 0 24px", fontFamily: "'Dosis', sans-serif", fontSize: 14, fontWeight: 700, color: C.teal, letterSpacing: 4, textTransform: "uppercase" }}>So what's needed?</div>

      <P>What many councils say they're struggling to find is a partner who bridges the two. Someone who knows services inside out, understands the levers that deliver change, and can bring or shape the right technology to make that change practical, embedded, and sustainable.</P>
      <P>Someone who makes the improvement stick — and leaves you with the tools to keep it going.</P>
      <Insight>The sector doesn't need to choose between good consultancy and good technology. It needs a partner who brings both — and knows how to make them work together in the context of real services, real teams, and real pressures.</Insight>
    </W></div>
  ),

  // 9: OMC - WHO WE ARE
  () => (
    <div><Divider n={9} /><W>
      <H>🌟 A Consultancy That Brings Both Worlds Together</H>
      <P>This is exactly the gap we built Outcomes Matter Consulting to fill. We're an AI-first improvement consultancy for people services, founded by practitioners who've worked inside local authority SEND, adult social care and health services. We understand the pressures, the politics, and the levers that actually deliver change.</P>
      <P>But we also design and build AI tools — so when technology is the right answer, we don't have to hand off to someone else. That combination is what lets us work with you to figure out what will make the biggest impact locally, then help you deliver it. Sometimes that means we bring our own technology. Sometimes we work with yours, or help you scope and commission someone else's. Sometimes it means no technology at all — just structured improvement thinking informed by what AI makes possible.</P>

      <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 17, fontWeight: 700, color: C.navy, marginBottom: 16, marginTop: 32 }}>What this looks like in practice</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, margin: "0 0 28px" }}>
        {[
          { name: "Peterborough City Council", type: "Digital roadmap + bespoke chatbot", desc: "TEC use was inconsistent across adult social care and Geraldine — the sole keeper of decades of institutional knowledge — was approaching retirement. We ran a fast-paced Discovery (staff surveys, case reviews, 1:1s), co-created a digital vision and TEC roadmap, then designed and deployed Hey Geraldine — an AI chatbot capturing her expertise, embedded directly into Microsoft Teams. 1,200+ queries handled, 300 hours saved, BBC and ITV coverage, referenced by government ministers.", quote: "Just wanted to share my moment of pure joy. Geraldine is on leave and staff came to me with technical questions… ask Hey Geraldine… it was like talking to Geraldine herself.", attr: "Megan, Therapy Manager, Peterborough", color: C.teal, tag: "Strategy + delivery" },
          { name: "Positive Support For You", type: "AI strategy & readiness", desc: "A values-led care provider wanted to explore AI responsibly but faced limited digital capacity and real concerns about data, ethics and regulation. Five working days over two months — organisational diagnostic, co-designed AI vision, practical roadmap integrated into existing change activity, SLT strategy session, and tailored tools including a prompt sheet, Copilot guide and chatbot use case framework. No technology deployed.", quote: "Outcomes Matter helped us make sense of AI quickly, practically and affordably. A clear view of where we're at and how to move forward — without losing sight of what matters most.", attr: "Dave Barras, Chief Executive, Positive Support For You", color: C.amber, tag: "No tech — pure consultancy" },
          { name: "Suffolk County Council", type: "National EP Community — SEND", desc: "EPs across the country were beginning to use Suffolk's Analysis of Additional Needs Tool (AANT), but had no shared space for learning, no way for areas to connect, and no national forum to build collective expertise. We designed and launched the UK's first national online community of EPs — scoping workshops, Viva Engage platform pilot with 11 LAs, peer discussion, virtual case discussions, welcome materials and a champion network. EPs reported broader perspectives and increased AANT confidence.", color: C.navyLight, tag: "National community design" },
          { name: "Our Focus, Our Future — North East Lincolnshire", type: "System-wide improvement programme", desc: "Adult social care in NELC is delivered through a unique joint model — council, NHS and Focus CIC. Strengths-based practice was understood but inconsistently embedded. Intensive four-week Discovery with 100+ colleagues — seven workshops, 15 one-to-ones, 54-response staff survey. Co-developed a shared strengths-based vision and delivery plan which is now mobilising across the organisation. There are ambitions for future phases of work which bring in system partners CPG and Navigo to complete the ASC system.", color: C.purple, tag: "Large-scale transformation" },
        ].map((item, i) => (
          <div key={i} style={{ background: C.white, borderRadius: 12, padding: "22px", border: `1px solid ${C.lightGrey}`, borderLeft: `4px solid ${item.color}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10, marginBottom: 10 }}>
              <div>
                <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 17.5, fontWeight: 700, color: C.navy }}>{item.name}</div>
                <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 14, color: C.slate, marginTop: 4 }}>{item.type}</div>
              </div>
              <span style={{ fontFamily: "'Dosis', sans-serif", fontSize: 12.5, fontWeight: 600, color: item.color, background: `${item.color}10`, padding: "5px 12px", borderRadius: 12, letterSpacing: 0.3, whiteSpace: "nowrap" }}>{item.tag}</span>
            </div>
            <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 16, color: C.charcoal, lineHeight: 1.6, marginTop: 10 }}>{item.desc}</div>
            {item.quote && (
              <div style={{ marginTop: 16, padding: "14px 18px", background: `${item.color}08`, borderRadius: 8, borderLeft: `2px solid ${item.color}50` }}>
                <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 15, fontWeight: 500, color: C.navy, lineHeight: 1.55 }}>"{item.quote}"</div>
                <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 13, fontWeight: 600, color: item.color, marginTop: 8, letterSpacing: 0.2 }}>— {item.attr}</div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div style={{ background: `linear-gradient(135deg, ${C.navy}, ${C.navyMid})`, borderRadius: 16, padding: "28px 26px", margin: "28px 0" }}>
        <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 14, letterSpacing: 3, color: C.teal, textTransform: "uppercase", fontWeight: 600, marginBottom: 16 }}>We also build our own tools ✨</div>
        <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 17, color: `${C.white}DD`, lineHeight: 1.65, marginBottom: 22 }}>
          Where it fits, we bring our own AI tools. The technology is never the starting point — but when it's the right answer, we have the capability to design, build and deploy it ourselves.
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ background: `${C.white}08`, borderRadius: 10, padding: "20px", borderLeft: `3px solid ${C.teal}` }}>
            <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 16.5, fontWeight: 700, color: C.white, marginBottom: 8 }}>🧩 Plus Innovations™</div>
            <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 15, color: `${C.white}CC`, lineHeight: 1.6 }}>
              Practice-led AI tools including <strong style={{ color: C.white }}>EHCP+</strong> for SEND and <strong style={{ color: C.white }}>CHC+</strong> for Continuing Healthcare. Not off-the-shelf platforms — structured specifications with AI, service wrappers, and implementation built in. Proven impact in live deployment, with more products in development.
            </div>
          </div>
          <div style={{ background: `${C.white}08`, borderRadius: 10, padding: "20px", borderLeft: `3px solid ${C.amber}` }}>
            <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 16.5, fontWeight: 700, color: C.white, marginBottom: 8 }}>💬 Bespoke chatbots</div>
            <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 15, color: `${C.white}CC`, lineHeight: 1.6 }}>
              Tools like <strong style={{ color: C.white }}>Hey Geraldine</strong> — built for Peterborough to capture decades of TEC practitioner expertise into a chatbot embedded in Microsoft Teams. Featured on BBC and ITV. We design these to your service, your knowledge, your workflows.
            </div>
          </div>
        </div>
      </div>

      <div style={{ margin: "28px 0" }}>
        <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 17, fontWeight: 700, color: C.navy, marginBottom: 14 }}>What makes us different</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            { point: "We know the services inside out", detail: "SEND casework, adult social care, CHC, strengths-based practice, system improvement. We've done the work — so we know which levers actually deliver change, and which just look good on a plan." },
            { point: "We bring genuine AI capability", detail: "We don't just advise on AI — we design, build and implement AI tools. That means we can move from strategy to delivery without handing off to a separate provider." },
            { point: "We flex to what you need", detail: "Our technology where it fits. Yours or someone else's where that's better. No technology where it's not needed. The outcome drives the approach, not what we're selling." },
            { point: "We make it stick", detail: "Training, behaviour change, workflow redesign, ongoing support. We don't hand over a report and leave. We stay until the improvement is embedded in how your teams actually work." },
          ].map((item, i) => (
            <div key={i} style={{ padding: "16px 20px", background: C.white, borderRadius: 8, border: `1px solid ${C.lightGrey}` }}>
              <span style={{ fontFamily: "'Dosis', sans-serif", fontSize: 16, fontWeight: 700, color: C.teal }}>{item.point}: </span>
              <span style={{ fontFamily: "'Dosis', sans-serif", fontSize: 16, color: C.charcoal, lineHeight: 1.6 }}>{item.detail}</span>
            </div>
          ))}
        </div>
      </div>

      <Insight>This is what outcomes-focused, AI-enabled service transformation looks like when someone brings both the service knowledge and the technology capability — and works with you to apply them where they'll make the most difference.</Insight>
    </W></div>
  ),

  // 10: WHAT TO DO NEXT
  () => {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const handleSubmit = () => {
      if (email && email.includes("@")) {
        const subject = encodeURIComponent("Let's have a chat");
        const body = encodeURIComponent(`Hi Emma,\n\nI just read "Making the Case for Outcomes-Focused, AI-Enabled Improvement" — I'd love to have a chat.\n\nMy email: ${email}\n\nThanks,`);
        window.location.href = `mailto:emma@outcomesmatter.co.uk?subject=${subject}&body=${body}`;
        setSubmitted(true);
      }
    };
    return (
    <div><Divider n={10} /><W>
      <H>👉 What to Do Next</H>
      <P>If any of this has made you think — good. That's the point. We're not here with a hard sell. Just a conversation, whenever you're ready.</P>

      <div style={{ background: `linear-gradient(135deg, ${C.navy}, ${C.navyMid})`, borderRadius: 16, padding: "36px 32px", margin: "32px 0", textAlign: "center", boxShadow: `0 8px 32px ${C.navy}25` }}>
        <div style={{ fontSize: 40, marginBottom: 16 }}>💬</div>
        <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 24, fontWeight: 700, color: C.white, marginBottom: 24, lineHeight: 1.3 }}>
          Leave your email — let's have a chat
        </div>
        {!submitted ? (
          <div style={{ display: "flex", gap: 10, maxWidth: 460, margin: "0 auto", flexWrap: "wrap", justifyContent: "center" }}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              placeholder="your.email@council.gov.uk"
              style={{ flex: "1 1 240px", minWidth: 240, padding: "14px 18px", fontFamily: "'Dosis', sans-serif", fontSize: 16, fontWeight: 500, borderRadius: 10, border: `1px solid ${C.white}25`, background: `${C.white}10`, color: C.white, outline: "none" }}
            />
            <button
              onClick={handleSubmit}
              style={{ padding: "14px 24px", fontFamily: "'Dosis', sans-serif", fontSize: 16, fontWeight: 700, borderRadius: 10, border: "none", background: C.teal, color: C.white, cursor: "pointer", letterSpacing: 0.3, transition: "transform 0.2s, box-shadow 0.2s" }}
              onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = `0 6px 20px ${C.teal}50`; }}
              onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "none"; }}
            >
              Send →
            </button>
          </div>
        ) : (
          <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 16, color: C.teal, fontWeight: 600 }}>
            ✓ Opening your email now... if it doesn't, just drop us a line at emma@outcomesmatter.co.uk
          </div>
        )}
        <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 13, color: `${C.white}70`, marginTop: 18, letterSpacing: 0.3 }}>
          Or email directly: emma@outcomesmatter.co.uk
        </div>
      </div>

      <div style={{ background: `${C.teal}08`, borderRadius: 12, padding: "26px 22px", border: `1px solid ${C.teal}20`, margin: "28px 0", textAlign: "center" }}>
        <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 16, color: C.navy, lineHeight: 1.6, marginBottom: 18, maxWidth: 540, margin: "0 auto 18px" }}>
          Not ready for that conversation? We also co-lead <span style={{ fontWeight: 700, color: C.teal }}>LGAi</span> — a 400+ member practitioner-led AI network for local government. A great place to connect with peers navigating the same challenges.
        </div>
        <a
          href="https://lgai.uk"
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: "inline-block", padding: "14px 28px", fontFamily: "'Dosis', sans-serif", fontSize: 15, fontWeight: 700, borderRadius: 10, background: C.teal, color: C.white, textDecoration: "none", letterSpacing: 0.5, transition: "transform 0.2s, box-shadow 0.2s" }}
          onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = `0 6px 20px ${C.teal}40`; }}
          onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "none"; }}
        >
          Visit lgai.uk →
        </a>
      </div>

      <div style={{ background: `linear-gradient(180deg, transparent, ${C.navy}06)`, borderTop: `2px solid ${C.teal}25`, paddingTop: 32, marginTop: 40 }}>
        <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 26, fontWeight: 700, color: C.navy }}>Outcomes Matter Consulting</div>
        <div style={{ fontFamily: "'Dosis', sans-serif", fontSize: 16, color: C.slate, marginTop: 8, lineHeight: 1.55 }}>
          Helping local authorities harness emerging technology for impact.<br />
          <span style={{ color: C.teal, fontWeight: 600 }}>Because outcomes matter.</span>
        </div>
        <div style={{ display: "flex", gap: 18, marginTop: 18, flexWrap: "wrap" }}>
          {[
            { label: "outcomesmatter.ai", color: C.teal },
            { label: "ehcp.ai", color: C.navyLight },
            { label: "chc.plus", color: C.navyLight },
            { label: "lgai.uk", color: C.navyLight },
          ].map((l) => (
            <span key={l.label} style={{ fontFamily: "'Dosis', sans-serif", fontSize: 14.5, fontWeight: 600, color: l.color, letterSpacing: 0.3 }}>{l.label}</span>
          ))}
        </div>
      </div>
    </W></div>
    );
  },
];

// --- MAIN ---
export default function App() {
  const [active, setActive] = useState(0);
  const refs = useRef([]);
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { const i = refs.current.indexOf(e.target); if (i !== -1) setActive(i); } });
    }, { threshold: 0.2 });
    refs.current.forEach((r) => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  return (
    <div style={{ fontFamily: "'Dosis', sans-serif", background: C.offWhite, minHeight: "100vh", color: C.charcoal, position: "relative" }}>
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${C.navy}, ${C.teal}, ${C.navy})`, zIndex: 200 }} />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Dosis:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
        .nav-dot { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
        .nav-dot:hover { transform: scale(1.6); opacity: 0.8; }
        .section-wrap { border-bottom: 1px solid rgba(42,157,143,0.08); }
        .section-wrap:last-child { border-bottom: none; }
        @keyframes bob { 0%,100% { opacity:.4; transform:translateY(0) } 50% { opacity:1; transform:translateY(6px) } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
      <div style={{ position: "fixed", right: 12, top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: 7, zIndex: 100, padding: "12px 6px", borderRadius: 20, background: "rgba(255,255,255,0.7)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }}>
        {sections.map((_, i) => (
          <div key={i} className="nav-dot" onClick={() => refs.current[i]?.scrollIntoView({ behavior: "smooth" })} style={{ width: active === i ? 10 : 6, height: active === i ? 10 : 6, borderRadius: "50%", background: active === i ? C.teal : `${C.navy}30`, cursor: "pointer", margin: "0 auto" }} />
        ))}
      </div>
      {sections.map((Section, i) => (
        <div key={i} className="section-wrap" ref={(el) => (refs.current[i] = el)}><Section /></div>
      ))}
    </div>
  );
}
