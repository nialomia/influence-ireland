import { ArrowLeft, MapPin, BadgeCheck, Star, Users, Heart, MessageCircle, Briefcase, ExternalLink } from "lucide-react";
import { useState } from "react";

interface InfluencerDetailProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

const gallery = [
  "https://images.unsplash.com/photo-1603217041431-9a99375beab0?w=200&h=200&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1770887821656-aea8a9b9ccfd?w=200&h=200&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1622532832487-b18b9c7f23d3?w=200&h=200&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1673767298248-b128f17f89af?w=200&h=200&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1621184078903-6bfe9482d935?w=200&h=200&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1759393852314-59dc00faeed3?w=200&h=200&fit=crop&auto=format",
];

const reviews = [
  { brand: "Bulmers Ireland", rating: 5, text: "Aoife delivered beyond expectations. Her content felt authentic and drove real engagement. Would absolutely work with her again.", date: "Jun 2026" },
  { brand: "Avoca", rating: 5, text: "Professional, creative, and easy to communicate with. The content perfectly matched our brand aesthetic.", date: "Apr 2026" },
  { brand: "Brennan's Bread", rating: 4, text: "Great content creator with a genuine Irish audience. Minor delay on one deliverable but overall excellent.", date: "Feb 2026" },
];

export function InfluencerDetail({ onBack, onNavigate }: InfluencerDetailProps) {
  const [tab, setTab] = useState<"portfolio" | "metrics" | "reviews">("portfolio");

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
      <div className="flex-1 overflow-y-auto pb-32">
        {/* Cover image */}
        <div className="relative h-48">
          <img
            src="https://images.unsplash.com/photo-1770887821656-aea8a9b9ccfd?w=400&h=200&fit=crop&auto=format"
            alt="Cover"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30" />
          <button
            onClick={onBack}
            className="absolute top-4 left-4 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center"
          >
            <ArrowLeft size={18} className="text-[#111827]" />
          </button>
        </div>

        {/* Profile info */}
        <div className="relative px-5 bg-white border-b border-black/5">
          <div className="absolute -top-10 left-5">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1603217041431-9a99375beab0?w=200&h=200&fit=crop&auto=format"
                alt="Aoife Kelly"
                className="w-20 h-20 rounded-2xl object-cover border-4 border-white shadow-lg"
              />
              <div className="absolute -bottom-1 -right-1 bg-[#0A66FF] rounded-full p-1 border-2 border-white">
                <BadgeCheck size={12} className="text-white" />
              </div>
            </div>
          </div>

          <div className="pt-12 pb-4">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-[#111827] text-xl font-bold">Aoife Kelly</h2>
                <p className="text-[#64748B] text-sm">Lifestyle & Travel Creator</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <MapPin size={12} className="text-[#64748B]" />
                  <span className="text-[#64748B] text-xs">Dublin, Ireland</span>
                </div>
              </div>
              <div className="flex items-center gap-1 bg-[#FFFBEB] px-2.5 py-1 rounded-full">
                <Star size={12} className="text-[#F59E0B] fill-[#F59E0B]" />
                <span className="text-[#D97706] font-bold text-sm">4.9</span>
                <span className="text-[#64748B] text-xs">(14)</span>
              </div>
            </div>

            <p className="text-[#64748B] text-sm leading-relaxed mt-3">
              Authentic lifestyle and travel creator sharing real Irish experiences. Full creative freedom always delivered on time.
            </p>

            <div className="flex flex-wrap gap-2 mt-3">
              {["Lifestyle", "Travel", "Food", "Wellness"].map((t) => (
                <span key={t} className="bg-[#F1F5F9] text-[#64748B] text-xs px-2.5 py-1 rounded-full">{t}</span>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 border-t border-black/5">
            {[
              { label: "Followers", value: "45K", icon: Users, color: "#0A66FF" },
              { label: "Engagement", value: "6.8%", icon: Heart, color: "#EF4444" },
              { label: "Rate from", value: "€600", icon: Briefcase, color: "#22C55E" },
            ].map(({ label, value, icon: Icon, color }, i) => (
              <div key={label} className={`py-3 text-center ${i < 2 ? "border-r border-black/5" : ""}`}>
                <p className="font-bold text-lg" style={{ color }}>{value}</p>
                <p className="text-[#64748B] text-[10px] mt-0.5">{label}</p>
              </div>
            ))}
          </div>

          {/* Platforms */}
          <div className="flex gap-2 pb-4 pt-1">
            {[
              { name: "Instagram", handle: "@aoifekelly", followers: "45.2K" },
              { name: "TikTok", handle: "@aoifeireland", followers: "28.7K" },
            ].map(({ name, handle, followers }) => (
              <div key={name} className="flex-1 bg-[#F8FAFC] rounded-xl px-3 py-2 flex items-center gap-2">
                <div className="w-7 h-7 bg-white rounded-lg flex items-center justify-center">
                  <ExternalLink size={12} className="text-[#0A66FF]" />
                </div>
                <div className="min-w-0">
                  <p className="text-[#111827] text-xs font-bold">{name}</p>
                  <p className="text-[#64748B] text-[10px] truncate">{handle} · {followers}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex bg-white border-b border-black/5">
          {(["portfolio", "metrics", "reviews"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-3 text-sm font-semibold capitalize transition-all border-b-2 ${
                tab === t ? "text-[#0A66FF] border-[#0A66FF]" : "text-[#64748B] border-transparent"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="px-4 py-4">
          {tab === "portfolio" && (
            <div className="grid grid-cols-3 gap-1.5">
              {gallery.map((src, i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden bg-gray-100">
                  <img src={src} alt={`Portfolio ${i + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}

          {tab === "metrics" && (
            <div className="space-y-3">
              {[
                { label: "Avg. Reach / post", value: "22,800", change: "+18%" },
                { label: "Avg. Engagement Rate", value: "6.8%", change: "+1.2%" },
                { label: "Story Views", value: "8,400", change: "+24%" },
                { label: "Link Clicks (avg)", value: "1,240", change: "+31%" },
                { label: "Female Audience", value: "68%", change: "" },
                { label: "Irish Audience", value: "71%", change: "" },
                { label: "Age 18–34", value: "54%", change: "" },
              ].map(({ label, value, change }) => (
                <div key={label} className="bg-white rounded-2xl px-4 py-3 border border-black/5 shadow-sm flex items-center justify-between">
                  <span className="text-[#64748B] text-sm">{label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[#111827] font-bold text-sm">{value}</span>
                    {change && <span className="text-[#22C55E] text-[11px] font-semibold">{change}</span>}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "reviews" && (
            <div className="space-y-3">
              {reviews.map((r, i) => (
                <div key={i} className="bg-white rounded-2xl p-4 border border-black/5 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[#111827] font-bold text-sm">{r.brand}</p>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} size={12} className={j < r.rating ? "text-[#F59E0B] fill-[#F59E0B]" : "text-gray-300"} />
                      ))}
                    </div>
                  </div>
                  <p className="text-[#64748B] text-sm leading-relaxed">{r.text}</p>
                  <p className="text-[#94A3B8] text-xs mt-2">{r.date}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Action buttons */}
      <div className="absolute bottom-0 left-0 right-0 px-4 pb-4 bg-gradient-to-t from-[#F8FAFC] pt-4">
        <div className="flex gap-3">
          <button
            onClick={() => onNavigate("messages")}
            className="flex-1 flex items-center justify-center gap-2 bg-white border-2 border-[#0A66FF] text-[#0A66FF] font-bold py-3.5 rounded-2xl text-sm active:scale-[0.98] transition-all"
          >
            <MessageCircle size={16} />
            Message
          </button>
          <button className="flex-1 bg-[#0A66FF] text-white font-bold py-3.5 rounded-2xl text-sm shadow-lg shadow-[#0A66FF]/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
            <Briefcase size={16} />
            Invite to Campaign
          </button>
        </div>
      </div>
    </div>
  );
}
