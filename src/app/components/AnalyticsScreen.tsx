import { useState } from "react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { TrendingUp, TrendingDown, Eye, Heart, MousePointer, Users } from "lucide-react";

interface AnalyticsScreenProps {
  onNavigate: (screen: string) => void;
  userType: "influencer" | "brand";
}

const reachData = [
  { day: "Mon", reach: 12400, engagement: 840 },
  { day: "Tue", reach: 18200, engagement: 1240 },
  { day: "Wed", reach: 14800, engagement: 1010 },
  { day: "Thu", reach: 22100, engagement: 1560 },
  { day: "Fri", reach: 29800, engagement: 2040 },
  { day: "Sat", reach: 35200, engagement: 2400 },
  { day: "Sun", reach: 27600, engagement: 1880 },
];

const platformData = [
  { name: "Instagram", value: 52, color: "#0A66FF" },
  { name: "TikTok", value: 31, color: "#6B46FF" },
  { name: "YouTube", value: 17, color: "#22C55E" },
];

const barData = [
  { month: "Jan", earned: 320 },
  { month: "Feb", earned: 580 },
  { month: "Mar", earned: 740 },
  { month: "Apr", earned: 920 },
  { month: "May", earned: 1100 },
  { month: "Jun", earned: 1240 },
];

const influencerStats = [
  { label: "Total Reach", value: "159.3K", change: "+24%", up: true, icon: Eye },
  { label: "Engagements", value: "10.9K", change: "+18%", up: true, icon: Heart },
  { label: "Avg Rate", value: "6.8%", change: "+1.2%", up: true, icon: TrendingUp },
  { label: "Followers", value: "45K", change: "+1.2K", up: true, icon: Users },
];

const brandStats = [
  { label: "Total Reach", value: "245K", change: "+31%", up: true, icon: Eye },
  { label: "Clicks", value: "12.4K", change: "+22%", up: true, icon: MousePointer },
  { label: "Conversions", value: "1,840", change: "-5%", up: false, icon: TrendingDown },
  { label: "ROI", value: "3.2x", change: "+0.4x", up: true, icon: TrendingUp },
];

const periods = ["7D", "30D", "3M", "All"];

export function AnalyticsScreen({ onNavigate, userType }: AnalyticsScreenProps) {
  const [period, setPeriod] = useState("7D");
  const stats = userType === "influencer" ? influencerStats : brandStats;

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
      <div className="bg-white px-5 pt-5 pb-4 border-b border-black/5">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-[#111827] text-xl font-bold">Analytics</h2>
          <span className="bg-[#DCFCE7] text-[#16A34A] text-xs font-bold px-2.5 py-1 rounded-full">Live</span>
        </div>
        <p className="text-[#64748B] text-sm">
          {userType === "influencer" ? "Your creator performance" : "Campaign performance dashboard"}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        {/* Period selector */}
        <div className="flex gap-2 px-5 pt-4 pb-2">
          {periods.map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                period === p
                  ? "bg-[#0A66FF] text-white shadow-md shadow-[#0A66FF]/25"
                  : "bg-white text-[#64748B] border border-gray-200"
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 gap-3 px-4 py-2">
          {stats.map(({ label, value, change, up, icon: Icon }) => (
            <div key={label} className="bg-white rounded-2xl p-4 border border-black/5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 bg-[#EFF6FF] rounded-xl flex items-center justify-center">
                  <Icon size={16} className="text-[#0A66FF]" />
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5 ${
                    up ? "bg-[#DCFCE7] text-[#16A34A]" : "bg-[#FEE2E2] text-[#DC2626]"
                  }`}
                >
                  {up ? <TrendingUp size={9} /> : <TrendingDown size={9} />}
                  {change}
                </span>
              </div>
              <p className="text-[#111827] font-bold text-xl leading-none">{value}</p>
              <p className="text-[#64748B] text-xs mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Reach chart */}
        <div className="mx-4 my-2 bg-white rounded-2xl p-4 border border-black/5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-[#111827] font-bold text-sm">Reach & Engagement</p>
              <p className="text-[#64748B] text-xs">Past 7 days</p>
            </div>
            <div className="flex gap-3">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#0A66FF]" />
                <span className="text-[#64748B] text-[10px]">Reach</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#6B46FF]" />
                <span className="text-[#64748B] text-[10px]">Engagement</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={reachData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="reachGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0A66FF" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#0A66FF" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="engGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6B46FF" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#6B46FF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, fontSize: 11 }}
                formatter={(v: number) => [v.toLocaleString(), ""]}
              />
              <Area type="monotone" dataKey="reach" stroke="#0A66FF" strokeWidth={2} fill="url(#reachGrad)" />
              <Area type="monotone" dataKey="engagement" stroke="#6B46FF" strokeWidth={2} fill="url(#engGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Earnings chart */}
        <div className="mx-4 mb-2 bg-white rounded-2xl p-4 border border-black/5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-[#111827] font-bold text-sm">{userType === "influencer" ? "Monthly Earnings" : "Monthly Spend"}</p>
              <p className="text-[#64748B] text-xs">Jan – Jun 2026</p>
            </div>
            <span className="text-[#22C55E] text-sm font-bold">
              {userType === "influencer" ? "€1,240 this month" : "€3,500 this month"}
            </span>
          </div>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={barData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, fontSize: 11 }}
                formatter={(v: number) => [`€${v}`, ""]}
              />
              <Bar dataKey="earned" fill="#0A66FF" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Platform breakdown */}
        <div className="mx-4 mb-4 bg-white rounded-2xl p-4 border border-black/5 shadow-sm">
          <p className="text-[#111827] font-bold text-sm mb-3">Platform Breakdown</p>
          <div className="space-y-3">
            {platformData.map((p) => (
              <div key={p.name}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[#111827] text-xs font-semibold">{p.name}</span>
                  <span className="text-[#64748B] text-xs">{p.value}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{ width: `${p.value}%`, backgroundColor: p.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
