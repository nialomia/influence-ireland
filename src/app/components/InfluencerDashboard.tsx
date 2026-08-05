import { Bell, TrendingUp, MessageCircle, Briefcase, ChevronRight, Star, Clock, Zap } from "lucide-react";

interface InfluencerDashboardProps {
  userName: string;
  onNavigate: (screen: string) => void;
}

const campaigns = [
  {
    id: 1,
    brand: "Ballygowan Water",
    logo: "💧",
    category: "Food & Drink",
    budget: "€800 – €1,200",
    deadline: "3 days",
    rating: 4.8,
    reviews: 23,
    location: "Dublin",
    tags: ["Instagram", "TikTok"],
    hot: true,
  },
  {
    id: 2,
    brand: "Avoca",
    logo: "🛍️",
    category: "Fashion & Lifestyle",
    budget: "€500 – €900",
    deadline: "1 week",
    rating: 4.6,
    reviews: 18,
    location: "Nationwide",
    tags: ["Instagram"],
    hot: false,
  },
  {
    id: 3,
    brand: "Bulmers Ireland",
    logo: "🍎",
    category: "Food & Drink",
    budget: "€1,000 – €2,500",
    deadline: "2 weeks",
    rating: 4.9,
    reviews: 41,
    location: "Nationwide",
    tags: ["Instagram", "YouTube"],
    hot: false,
  },
];

const activeCampaigns = [
  { id: 1, brand: "Brennan's Bread", task: "Content review", daysLeft: 2, progress: 60, color: "#22C55E" },
  { id: 2, brand: "Bulmers Ireland", task: "Filming in progress", daysLeft: 5, progress: 30, color: "#0A66FF" },
];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export function InfluencerDashboard({ userName, onNavigate }: InfluencerDashboardProps) {
  return (
    <div className="h-full flex flex-col overflow-hidden bg-[#F8FAFC]">
      {/* Gradient header */}
      <div className="bg-gradient-to-br from-[#0A66FF] to-[#6B46FF] px-5 pt-3 pb-7">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-white/70 text-sm">{getGreeting()}</p>
            <h2 className="text-white text-xl font-bold">{userName || "Aoife"} 👋</h2>
          </div>
          <button
            onClick={() => onNavigate("notifications")}
            className="relative w-10 h-10 bg-white/15 rounded-full flex items-center justify-center"
          >
            <Bell size={18} className="text-white" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#F59E0B] rounded-full border border-white" />
          </button>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Earned", value: "€1,240", icon: TrendingUp, sub: "this month" },
            { label: "Campaigns", value: "5", icon: Briefcase, sub: "active" },
            { label: "Messages", value: "12", icon: MessageCircle, sub: "unread" },
          ].map(({ label, value, icon: Icon, sub }) => (
            <div key={label} className="bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center">
              <p className="text-white font-bold text-lg leading-none">{value}</p>
              <p className="text-white/70 text-[10px] mt-1">{sub}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto -mt-3 rounded-t-3xl bg-[#F8FAFC] px-4 pt-5 pb-24 space-y-5">
        {/* Profile completion */}
        <div className="bg-white rounded-2xl p-4 border border-black/5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[#111827] text-sm font-bold">Complete your profile</p>
            <span className="text-[#0A66FF] text-xs font-semibold">75%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2 mb-3">
            <div className="bg-gradient-to-r from-[#0A66FF] to-[#6B46FF] h-2 rounded-full" style={{ width: "75%" }} />
          </div>
          <div className="flex items-center justify-between">
            <p className="text-[#64748B] text-xs">Add TikTok account → +15% more opportunities</p>
            <ChevronRight size={16} className="text-[#0A66FF]" />
          </div>
        </div>

        {/* New opportunities */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[#111827] font-bold text-base">New for you</h3>
            <button onClick={() => onNavigate("discover-campaigns")} className="text-[#0A66FF] text-sm font-semibold">
              See all
            </button>
          </div>

          <div className="space-y-3">
            {campaigns.map((c) => (
              <button
                key={c.id}
                onClick={() => onNavigate("campaign-detail")}
                className="w-full text-left bg-white rounded-2xl p-4 border border-black/5 shadow-sm active:scale-[0.99] transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-[#F8FAFC] rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                    {c.logo}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-[#111827] font-bold text-sm truncate">{c.brand}</p>
                      {c.hot && (
                        <span className="bg-[#FEF3C7] text-[#D97706] text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                          <Zap size={9} /> Hot
                        </span>
                      )}
                    </div>
                    <p className="text-[#64748B] text-xs mb-2">{c.category} · {c.location}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[#0A66FF] font-bold text-sm">{c.budget}</span>
                      <div className="flex items-center gap-1">
                        <Clock size={11} className="text-[#64748B]" />
                        <span className="text-[#64748B] text-[11px]">{c.deadline} left</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 mt-2">
                      <Star size={11} className="text-[#F59E0B] fill-[#F59E0B]" />
                      <span className="text-[#111827] text-[11px] font-semibold">{c.rating}</span>
                      <span className="text-[#64748B] text-[11px]">({c.reviews} reviews)</span>
                      <div className="ml-auto flex gap-1">
                        {c.tags.map((t) => (
                          <span key={t} className="bg-[#F1F5F9] text-[#64748B] text-[10px] px-2 py-0.5 rounded-full">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Active campaigns */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[#111827] font-bold text-base">Your campaigns</h3>
            <button className="text-[#0A66FF] text-sm font-semibold">See all</button>
          </div>
          <div className="space-y-3">
            {activeCampaigns.map((c) => (
              <div key={c.id} className="bg-white rounded-2xl p-4 border border-black/5 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[#111827] font-bold text-sm">{c.brand}</p>
                  <span className="text-[#64748B] text-xs flex items-center gap-1">
                    <Clock size={11} />
                    {c.daysLeft}d left
                  </span>
                </div>
                <p className="text-[#64748B] text-xs mb-3">{c.task}</p>
                <div className="w-full bg-gray-100 rounded-full h-1.5">
                  <div
                    className="h-1.5 rounded-full transition-all"
                    style={{ width: `${c.progress}%`, backgroundColor: c.color }}
                  />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-[#64748B] text-[10px]">Progress</span>
                  <span className="text-[#111827] text-[10px] font-semibold">{c.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
