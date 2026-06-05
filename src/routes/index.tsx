import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis, Area, AreaChart,
} from "recharts";
import { Activity, Brain, Clock, Moon, TrendingUp, Users, Zap, Trophy } from "lucide-react";

export const Route = createFileRoute("/")({ component: Dashboard });

const COLORS = {
  normal: "oklch(0.72 0.18 150)",
  moderate: "oklch(0.78 0.17 70)",
  addicted: "oklch(0.65 0.24 25)",
  primary: "oklch(0.72 0.19 320)",
  accent: "oklch(0.75 0.18 200)",
};

const addictionDist = [
  { level: "Normal", count: 412, fill: COLORS.normal },
  { level: "Moderate", count: 587, fill: COLORS.moderate },
  { level: "Addicted", count: 801, fill: COLORS.addicted },
];

const usageHistogram = Array.from({ length: 24 }, (_, i) => {
  const minutes = i * 20 + 10;
  const peak = 180;
  const freq = Math.round(120 * Math.exp(-Math.pow((minutes - peak) / 90, 2)) + Math.random() * 15);
  return { minutes, freq };
});

const platformAvg = [
  { platform: "TikTok", avg: 287 },
  { platform: "Instagram", avg: 241 },
  { platform: "YouTube", avg: 198 },
  { platform: "Twitter/X", avg: 167 },
  { platform: "Reddit", avg: 142 },
  { platform: "Facebook", avg: 118 },
];

const weekendComp = [
  { day: "Weekday", avg: 178 },
  { day: "Weekend", avg: 243 },
];

const lateNightByLevel = [
  { level: "Normal", pct: 4.2 },
  { level: "Moderate", pct: 18.7 },
  { level: "Addicted", pct: 47.5 },
];

const ageGroups = [
  { group: "<18", Normal: 42, Moderate: 88, Addicted: 167 },
  { group: "18-24", Normal: 98, Moderate: 201, Addicted: 312 },
  { group: "25-34", Normal: 132, Moderate: 178, Addicted: 198 },
  { group: "35-44", Normal: 89, Moderate: 87, Addicted: 89 },
  { group: "45+", Normal: 51, Moderate: 33, Addicted: 35 },
];

const hourlyTrend = Array.from({ length: 24 }, (_, h) => {
  const base = 60;
  const morning = 80 * Math.exp(-Math.pow((h - 9) / 3, 2));
  const evening = 140 * Math.exp(-Math.pow((h - 21) / 3, 2));
  const lateNight = h >= 22 || h <= 3 ? 90 : 0;
  return { hour: h, avg: Math.round(base + morning + evening + (lateNight ? 60 : 0)) };
});

const models = [
  { name: "Logistic Regression", train: 96.4, acc: 95.9, prec: 96.2, rec: 95.9, f1: 95.9 },
  { name: "Decision Tree", train: 96.6, acc: 95.7, prec: 95.8, rec: 95.7, f1: 95.6 },
  { name: "Random Forest", train: 96.4, acc: 96.1, prec: 96.2, rec: 96.1, f1: 96.0 },
];

const bestModel = models.reduce((a, b) => (a.f1 > b.f1 ? a : b));

const corrMatrix = [
  ["", "usage", "fatigue", "engagement", "lateNight", "highEng"],
  ["usage", 1.0, 0.62, 0.48, 0.55, 0.41],
  ["fatigue", 0.62, 1.0, 0.39, 0.44, 0.31],
  ["engagement", 0.48, 0.39, 1.0, 0.28, 0.71],
  ["lateNight", 0.55, 0.44, 0.28, 1.0, 0.22],
  ["highEng", 0.41, 0.31, 0.71, 0.22, 1.0],
];

function StatCard({ icon: Icon, label, value, sub, delay = 0 }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="glass rounded-2xl p-5 relative overflow-hidden group"
    >
      <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-primary/10 blur-2xl group-hover:bg-primary/20 transition-all" />
      <div className="flex items-start justify-between relative">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground font-medium">{label}</p>
          <p className="text-3xl font-bold mt-2 text-gradient">{value}</p>
          {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
        </div>
        <div className="p-2.5 rounded-xl bg-primary/15 text-primary">
          <Icon size={18} />
        </div>
      </div>
    </motion.div>
  );
}

function ChartCard({ title, subtitle, children, span = "", delay = 0 }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay, duration: 0.6 }}
      className={`glass rounded-2xl p-6 ${span}`}
    >
      <div className="mb-4">
        <h3 className="font-semibold text-lg">{title}</h3>
        {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </motion.div>
  );
}

const tooltipStyle = {
  contentStyle: {
    background: "oklch(0.18 0.025 270 / 95%)",
    border: "1px solid oklch(0.35 0.04 270)",
    borderRadius: "12px",
    color: "oklch(0.97 0.01 270)",
    fontSize: "12px",
  },
  cursor: { fill: "oklch(0.3 0.04 270 / 30%)" },
};

function Dashboard() {
  const totalUsers = addictionDist.reduce((s, d) => s + d.count, 0);
  const addictedPct = ((addictionDist[2].count / totalUsers) * 100).toFixed(1);
  const avgUsage = 198;

  return (
    <div className="min-h-screen text-foreground">
      {/* Header */}
      <header className="border-b border-border/50 sticky top-0 z-50 backdrop-blur-xl bg-background/70">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Brain size={18} className="text-primary-foreground" />
            </div>
            <div>
              <p className="font-bold text-base leading-tight">ScrollSync</p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Addiction Analytics</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="font-mono">model.RandomForest · live</span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-accent font-medium mb-3">
            Machine Learning · Behavioral Classification
          </p>
          <h1 className="text-5xl md:text-6xl font-bold leading-[1.05] max-w-3xl">
            Decoding the patterns behind <span className="text-gradient">social media addiction</span>.
          </h1>
          <p className="text-muted-foreground mt-5 max-w-2xl text-base">
            A supervised learning pipeline classifying {totalUsers.toLocaleString()} users into Normal, Moderate, and
            Addicted tiers — engineered with temporal, behavioral, and engagement features.
          </p>
        </motion.div>

        {/* Stat grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
          <StatCard icon={Users} label="Users analyzed" value={totalUsers.toLocaleString()} sub="train/test split 70/30" delay={0.1} />
          <StatCard icon={Activity} label="Avg daily usage" value={`${avgUsage}m`} sub="across all platforms" delay={0.2} />
          <StatCard icon={Zap} label="Addicted share" value={`${addictedPct}%`} sub=">240 min/day threshold" delay={0.3} />
          <StatCard icon={Trophy} label="Best F1 score" value={`${bestModel.f1}%`} sub={bestModel.name} delay={0.4} />
        </div>
      </section>

      {/* Model comparison */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <ChartCard
          title="Model Comparison"
          subtitle="Weighted metrics on held-out test set (30%)"
          delay={0.1}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-b border-border">
                  <th className="py-3 pr-4">Model</th>
                  <th className="py-3 px-3 text-right">Train Acc</th>
                  <th className="py-3 px-3 text-right">Test Acc</th>
                  <th className="py-3 px-3 text-right">Precision</th>
                  <th className="py-3 px-3 text-right">Recall</th>
                  <th className="py-3 px-3 text-right">F1</th>
                </tr>
              </thead>
              <tbody>
                {models.map((m) => {
                  const isBest = m.name === bestModel.name;
                  return (
                    <tr key={m.name} className={`border-b border-border/50 ${isBest ? "bg-primary/5" : ""}`}>
                      <td className="py-4 pr-4 font-medium">
                        <div className="flex items-center gap-2">
                          {isBest && <Trophy size={14} className="text-primary" />}
                          {m.name}
                        </div>
                      </td>
                      <td className="py-4 px-3 text-right font-mono text-muted-foreground">{m.train}%</td>
                      <td className="py-4 px-3 text-right font-mono">{m.acc}%</td>
                      <td className="py-4 px-3 text-right font-mono">{m.prec}%</td>
                      <td className="py-4 px-3 text-right font-mono">{m.rec}%</td>
                      <td className={`py-4 px-3 text-right font-mono font-bold ${isBest ? "text-primary" : ""}`}>
                        {m.f1}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="mt-6 h-64">
            <ResponsiveContainer>
              <BarChart data={models}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.03 270 / 40%)" />
                <XAxis dataKey="name" stroke="oklch(0.7 0.03 270)" fontSize={11} />
                <YAxis stroke="oklch(0.7 0.03 270)" fontSize={11} />
                <Tooltip {...tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="acc" name="Accuracy" fill={COLORS.accent} radius={[6, 6, 0, 0]} />
                <Bar dataKey="prec" name="Precision" fill={COLORS.primary} radius={[6, 6, 0, 0]} />
                <Bar dataKey="f1" name="F1" fill={COLORS.normal} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </section>

      {/* Charts grid */}
      <section className="max-w-7xl mx-auto px-6 pb-8 grid grid-cols-1 lg:grid-cols-3 gap-5">
        <ChartCard title="Addiction Distribution" subtitle="Class balance across users" delay={0.05}>
          <div className="h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={addictionDist} dataKey="count" nameKey="level" innerRadius={55} outerRadius={90} paddingAngle={3}>
                  {addictionDist.map((d, i) => <Cell key={i} fill={d.fill} />)}
                </Pie>
                <Tooltip {...tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-around mt-2">
            {addictionDist.map((d) => (
              <div key={d.level} className="text-center">
                <div className="w-3 h-3 rounded-full mx-auto mb-1" style={{ background: d.fill }} />
                <p className="text-xs text-muted-foreground">{d.level}</p>
                <p className="text-sm font-bold font-mono">{d.count}</p>
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard title="Daily Usage Histogram" subtitle="Minutes per day distribution" span="lg:col-span-2" delay={0.1}>
          <div className="h-72">
            <ResponsiveContainer>
              <AreaChart data={usageHistogram}>
                <defs>
                  <linearGradient id="usageGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={COLORS.primary} stopOpacity={0.7} />
                    <stop offset="100%" stopColor={COLORS.primary} stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.03 270 / 40%)" />
                <XAxis dataKey="minutes" stroke="oklch(0.7 0.03 270)" fontSize={11} />
                <YAxis stroke="oklch(0.7 0.03 270)" fontSize={11} />
                <Tooltip {...tooltipStyle} />
                <Area type="monotone" dataKey="freq" stroke={COLORS.primary} strokeWidth={2} fill="url(#usageGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Avg Usage by Platform" subtitle="Minutes per day" span="lg:col-span-2" delay={0.15}>
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={platformAvg} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.03 270 / 40%)" />
                <XAxis type="number" stroke="oklch(0.7 0.03 270)" fontSize={11} />
                <YAxis dataKey="platform" type="category" stroke="oklch(0.7 0.03 270)" fontSize={11} width={80} />
                <Tooltip {...tooltipStyle} />
                <Bar dataKey="avg" fill={COLORS.accent} radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Weekday vs Weekend" subtitle="Avg minutes" delay={0.2}>
          <div className="h-72 flex flex-col justify-center gap-6">
            {weekendComp.map((w) => (
              <div key={w.day}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">{w.day}</span>
                  <span className="font-mono text-sm text-primary">{w.avg}m</span>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(w.avg / 300) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ background: "var(--gradient-hero)" }}
                  />
                </div>
              </div>
            ))}
            <p className="text-xs text-muted-foreground mt-2">
              Weekend usage is <span className="text-primary font-semibold">+36.5%</span> higher.
            </p>
          </div>
        </ChartCard>

        <ChartCard title="Late-Night Usage" subtitle="% sessions 10PM–4AM by addiction tier" delay={0.25}>
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={lateNightByLevel}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.03 270 / 40%)" />
                <XAxis dataKey="level" stroke="oklch(0.7 0.03 270)" fontSize={11} />
                <YAxis stroke="oklch(0.7 0.03 270)" fontSize={11} />
                <Tooltip {...tooltipStyle} />
                <Bar dataKey="pct" radius={[8, 8, 0, 0]}>
                  {lateNightByLevel.map((d, i) => (
                    <Cell key={i} fill={[COLORS.normal, COLORS.moderate, COLORS.addicted][i]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Age Group × Addiction" span="lg:col-span-2" delay={0.3}>
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={ageGroups}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.03 270 / 40%)" />
                <XAxis dataKey="group" stroke="oklch(0.7 0.03 270)" fontSize={11} />
                <YAxis stroke="oklch(0.7 0.03 270)" fontSize={11} />
                <Tooltip {...tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="Normal" stackId="a" fill={COLORS.normal} />
                <Bar dataKey="Moderate" stackId="a" fill={COLORS.moderate} />
                <Bar dataKey="Addicted" stackId="a" fill={COLORS.addicted} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Hourly Usage Trend" subtitle="Late-night spikes (red zones)" span="lg:col-span-3" delay={0.35}>
          <div className="h-80">
            <ResponsiveContainer>
              <LineChart data={hourlyTrend}>
                <defs>
                  <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor={COLORS.accent} />
                    <stop offset="100%" stopColor={COLORS.primary} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.03 270 / 40%)" />
                <XAxis dataKey="hour" stroke="oklch(0.7 0.03 270)" fontSize={11} />
                <YAxis stroke="oklch(0.7 0.03 270)" fontSize={11} />
                <Tooltip {...tooltipStyle} />
                <Line
                  type="monotone"
                  dataKey="avg"
                  stroke="url(#lineGrad)"
                  strokeWidth={3}
                  dot={{ fill: COLORS.primary, r: 4 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Feature Correlation" subtitle="Pearson r across engineered features" span="lg:col-span-3" delay={0.4}>
          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono">
              <tbody>
                {corrMatrix.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => {
                      if (i === 0 || j === 0) {
                        return (
                          <td key={j} className="p-3 text-muted-foreground uppercase tracking-wider text-[10px] font-semibold">
                            {cell}
                          </td>
                        );
                      }
                      const v = cell as number;
                      const intensity = Math.abs(v);
                      const color = v > 0
                        ? `oklch(0.5 ${0.2 * intensity} 320 / ${0.2 + intensity * 0.8})`
                        : `oklch(0.5 ${0.2 * intensity} 200 / ${0.2 + intensity * 0.8})`;
                      return (
                        <td
                          key={j}
                          className="p-3 text-center rounded-md transition-transform hover:scale-105"
                          style={{ background: color, color: intensity > 0.5 ? "white" : "oklch(0.97 0.01 270)" }}
                        >
                          {v.toFixed(2)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ChartCard>
      </section>

      {/* Insights */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-6">Key insights</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { icon: Moon, title: "Late-night heavy users", body: "47.5% of addicted users scroll between 10PM and 4AM — over 11× the rate of normal users." },
            { icon: Clock, title: "Weekend amplification", body: "Average daily usage jumps 36.5% on weekends, with TikTok leading platform engagement at 287 minutes/day." },
            { icon: TrendingUp, title: "Random Forest wins", body: `Best classifier with F1 of ${bestModel.f1}% — engagement × fatigue interaction proved the strongest feature.` },
          ].map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center mb-4">
                <c.icon size={18} />
              </div>
              <h3 className="font-semibold mb-2">{c.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{c.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="border-t border-border/50 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center text-xs text-muted-foreground">
          <span className="font-mono">scikit-learn · pandas · seaborn</span>
          <span>© ScrollSync Analytics 2026</span>
        </div>
      </footer>
    </div>
  );
}
