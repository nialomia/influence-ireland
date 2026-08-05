import { Bell, TrendingUp, Users, Inbox, Plus, ChevronRight, Star, BarChart2, ArrowUpRight } from "lucide-react";

const myCampaigns = [
  {
    id: 1,
    title: "Summer Hydration Challenge",
    status: "active",
    applications: 8,
    reach: "245K",
    spent: 3500,
    budget: 5000,
    color: "#22C55E",
  },
  {
    id: 2,
    title: "Autumn Collection Launch",
    status: "draft",
    applications: 0,
    reach: "–",
    spent: 0,
    budget: 8000,
    color: "#F59E0B",
  },
];

const creators = [
  {
    id: 1,
    name: "Aoife Kelly",
    niche: "Lifestyle & Travel",
    followers: "45K",
    engagement: "6.8%",
    location: "Dublin",
    img: "https://images.unsplash.com/photo-1603217041431-9a99375beab0?w=100&h=100&fit=crop&auto=format",
    verified: true,
  },
  {
    id: 2,
    name: "Ciara Murphy",
    niche: "Fashion & Beauty",
    followers: "89K",
    engagement: "4.2%",
    location: "Cork",
    img: "https://images.unsplash.com/photo-1622532832487-b18b9c7f23d3?w=100&h=100&fit=crop&auto=format",
    verified: true,
  },
  {
    id: 3,
    name: "Niamh Walsh",
    niche: "Food & Wellness",
    followers: "32K",
    engagement: "8.1%",
    location: "Galway",
    img: "https://images.unsplash.com/photo-1673767298248-b128f17f89af?w=100&h=100&fit=crop&auto=format",
    verified: false,
  },
];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

interface BrandDashboardProps {
  userName: string;
  onNavigate: (screen: string) => void;
}

export function BrandDashboard({ userName, onNavigate }: BrandDashboardProps) {
  return (
    <div className="h-full flex flex-col overflow-hidden bg-[#F8FAFC]">
      {/* Gradient header */}
      <div className="bg-gradient-to-br from-[#6B46FF] to-[#0A66FF] px-5 pt-3 pb-7">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-white/70 text-sm">{getGreeting()}</p>
            <h2 className="text-white text-xl font-bold">{userName || "Ballygowan"} 👋</h2>
          </div>
          <button
            onClick={() => onNavigate("notifications")}
            className="relative w-10 h-10 bg-white/15 rounded-full flex items-center justify-center"
          >
            <Bell size={18} className="text-white" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#F59E0B] rounded-full border border-white" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Total Spend", value: "€12.4K", sub: "this quarter" },
            { label: "Campaigns", value: "3", sub: "active" },
            { label: "Applications", value: "8", sub: "pending" },
          ].map(({ label, value, sub }) => (
            <div key={label} className="bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center">
              <p className="text-white font-bold text-lg leading-none">{value}</p>
              <p className="text-white/70 text-[10px] mt-1">{sub}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto -mt-3 rounded-t-3xl bg-[#F8FAFC] px-4 pt-5 pb-24 space-y-5">
        {/* Quick actions */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => onNavigate("create-campaign")}
            className="bg-[#0A66FF] text-white rounded-2xl p-4 flex items-center gap-3 active:scale-[0.98] transition-all shadow-lg shadow-[#0A66FF]/25"
          >
            <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center">
              <Plus size={18} className="text-white" />
            </div>
            <span className="font-bold text-sm">New Campaign</span>
          </button>
          <button
            onClick={() => onNavigate("discover-influencers")}
            className="bg-white text-[#111827] rounded-2xl p-4 flex items-center gap-3 border border-black/5 shadow-sm active:scale-[0.98] transition-all"
          >
            <div className="w-8 h-8 bg-[#F1F5F9] rounded-xl flex items-center justify-center">
              <Users size={18} className="text-[#0A66FF]" />
            </div>
            <span className="font-bold text-sm">Find Creators</span>
          </button>
        </div>

        {/* Campaigns */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[#111827] font-bold text-base">Your campaigns</h3>
            <button className="text-[#0A66FF] text-sm font-semibold">Manage</button>
          </div>
          <div className="space-y-3">
            {myCampaigns.map((c) => (
              <div key={c.id} className="bg-white rounded-2xl p-4 border border-black/5 shadow-sm">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <p className="text-[#111827] font-bold text-sm">{c.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          c.status === "active"
                            ? "bg-[#DCFCE7] text-[#16A34A]"
                            : "bg-[#FEF3C7] text-[#D97706]"
                        }`}
                      >
                        {c.status === "active" ? "● Active" : "◐ Draft"}
                      </span>
                      {c.applications > 0 && (
                        <span className="text-[#0A66FF] text-[10px] font-semibold">
                          {c.applications} applications
                        </span>
                      )}
                    </div>
                  </div>
                  {c.status === "active" ? (
                    <button
                      onClick={() => onNavigate("brand-analytics")}
                      className="flex items-center gap-1 bg-[#EFF6FF] text-[#0A66FF] text-xs px-3 py-1.5 rounded-xl font-semibold"
                    >
                      <BarChart2 size={13} />
                      Analytics
                    </button>
                  ) : (
                    <button
                      onClick={() => onNavigate("create-campaign")}
                      className="flex items-center gap-1 bg-[#FEF3C7] text-[#D97706] text-xs px-3 py-1.5 rounded-xl font-semibold"
                    >
                      Continue
                      <ArrowUpRight size={13} />
                    </button>
                  )}
                </div>

                {c.status === "active" && (
                  <>
                    <div className="flex items-center justify-between text-xs text-[#64748B] mb-2">
                      <span>Budget used</span>
                      <span className="font-semibold text-[#111827]">
                        €{c.spent.toLocaleString()} / €{c.budget.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div
                        className="h-1.5 rounded-full"
                        style={{ width: `${(c.spent / c.budget) * 100}%`, backgroundColor: c.color }}
                      />
                    </div>
                    <div className="flex items-center gap-1 mt-2">
                      <TrendingUp size={12} className="text-[#22C55E]" />
                      <span className="text-[#64748B] text-xs">Reach: <strong className="text-[#111827]">{c.reach}</strong></span>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Recommended creators */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[#111827] font-bold text-base">Recommended for you</h3>
            <button onClick={() => onNavigate("discover-influencers")} className="text-[#0A66FF] text-sm font-semibold">
              See all
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1">
            {creators.map((c) => (
              <button
                key={c.id}
                onClick={() => onNavigate("influencer-detail")}
                className="flex-shrink-0 w-40 bg-white rounded-2xl p-3 border border-black/5 shadow-sm text-left active:scale-[0.98] transition-all"
              >
                <div className="relative mb-2">
                  <img
                    src={c.img}
                    alt={c.name}
                    className="w-14 h-14 rounded-2xl object-cover"
                  />
                  {c.verified && (
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#0A66FF] rounded-full flex items-center justify-center border-2 border-white">
                      <span className="text-white text-[8px]">✓</span>
                    </div>
                  )}
                </div>
                <p className="text-[#111827] font-bold text-xs truncate">{c.name}</p>
                <p className="text-[#64748B] text-[10px] truncate mb-2">{c.niche}</p>
                <div className="flex items-center gap-1 mb-1">
                  <Users size={10} className="text-[#0A66FF]" />
                  <span className="text-[#111827] text-[11px] font-semibold">{c.followers}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star size={10} className="text-[#22C55E]" />
                  <span className="text-[#64748B] text-[11px]">{c.engagement}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
