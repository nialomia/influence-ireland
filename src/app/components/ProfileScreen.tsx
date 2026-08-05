import { MapPin, Link, Instagram, Youtube, BadgeCheck, Settings, Edit3, Users, TrendingUp, Heart } from "lucide-react";

interface ProfileScreenProps {
  userName: string;
  onNavigate: (screen: string) => void;
}

const gallery = [
  "https://images.unsplash.com/photo-1603217041431-9a99375beab0?w=200&h=200&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1770887821656-aea8a9b9ccfd?w=200&h=200&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1673767298248-b128f17f89af?w=200&h=200&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1622532832487-b18b9c7f23d3?w=200&h=200&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1621184078903-6bfe9482d935?w=200&h=200&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1759393852314-59dc00faeed3?w=200&h=200&fit=crop&auto=format",
];

export function ProfileScreen({ userName, onNavigate }: ProfileScreenProps) {
  return (
    <div className="h-full flex flex-col bg-[#F8FAFC] overflow-hidden">
      <div className="flex-1 overflow-y-auto pb-24">
        {/* Cover + header */}
        <div className="relative">
          <div className="h-40 bg-gradient-to-br from-[#0A66FF] to-[#6B46FF] relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1660559723973-b9d4d41b8e8a?w=400&h=200&fit=crop&auto=format"
              alt="Dublin cover"
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#0A66FF]/60 to-[#6B46FF]/60" />
          </div>

          {/* Action buttons */}
          <div className="absolute top-3 right-4 flex gap-2">
            <button
              onClick={() => onNavigate("settings")}
              className="w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center"
            >
              <Settings size={16} className="text-[#111827]" />
            </button>
            <button className="w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Edit3 size={16} className="text-[#111827]" />
            </button>
          </div>

          {/* Profile picture */}
          <div className="absolute left-5 -bottom-10">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1603217041431-9a99375beab0?w=200&h=200&fit=crop&auto=format"
                alt={userName || "Aoife Kelly"}
                className="w-20 h-20 rounded-2xl object-cover border-4 border-white shadow-lg"
              />
              <div className="absolute -bottom-1 -right-1 bg-[#0A66FF] rounded-full p-1 border-2 border-white">
                <BadgeCheck size={12} className="text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Profile info */}
        <div className="pt-12 px-5 pb-4 bg-white border-b border-black/5">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-[#111827] text-xl font-bold">{userName || "Aoife Kelly"}</h1>
              <div className="flex items-center gap-1.5 mt-0.5">
                <MapPin size={13} className="text-[#64748B]" />
                <span className="text-[#64748B] text-sm">Dublin, Ireland</span>
              </div>
            </div>
            <span className="bg-gradient-to-r from-[#0A66FF] to-[#6B46FF] text-white text-[11px] font-bold px-3 py-1.5 rounded-full">
              ✓ Verified
            </span>
          </div>

          <p className="text-[#64748B] text-sm leading-relaxed mt-3">
            Lifestyle & Travel creator based in Dublin 🇮🇪. Sharing authentic moments from around Ireland and beyond. Passionate about sustainable travel, Irish food, and real content that connects.
          </p>

          <div className="flex flex-wrap gap-2 mt-3">
            {["Lifestyle", "Travel", "Food", "Wellness", "Dublin"].map((tag) => (
              <span key={tag} className="bg-[#F1F5F9] text-[#64748B] text-xs px-2.5 py-1 rounded-full">{tag}</span>
            ))}
          </div>

          <div className="flex items-center gap-1 mt-3">
            <Link size={13} className="text-[#0A66FF]" />
            <span className="text-[#0A66FF] text-xs font-semibold">aoifekelly.ie</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-0 bg-white border-b border-black/5">
          {[
            { label: "Followers", value: "45K", icon: Users, color: "#0A66FF" },
            { label: "Engagement", value: "6.8%", icon: Heart, color: "#EF4444" },
            { label: "Campaigns", value: "14", icon: TrendingUp, color: "#22C55E" },
          ].map(({ label, value, icon: Icon, color }, i) => (
            <div key={label} className={`py-4 text-center ${i < 2 ? "border-r border-black/5" : ""}`}>
              <p className="text-[#111827] font-bold text-xl" style={{ color }}>{value}</p>
              <p className="text-[#64748B] text-xs mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Social accounts */}
        <div className="px-4 py-4 bg-white border-b border-black/5">
          <p className="text-[#111827] font-bold text-sm mb-3">Connected Platforms</p>
          <div className="space-y-2">
            {[
              { platform: "Instagram", handle: "@aoifekelly", followers: "45.2K", color: "#E1306C", bg: "#FFF0F5" },
              { platform: "TikTok", handle: "@aoifeireland", followers: "28.7K", color: "#111827", bg: "#F1F5F9" },
              { platform: "YouTube", handle: "Aoife Kelly", followers: "12.1K", color: "#FF0000", bg: "#FFF0F0" },
            ].map(({ platform, handle, followers, color, bg }) => (
              <div key={platform} className="flex items-center gap-3 bg-[#F8FAFC] rounded-xl px-3 py-2.5">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: bg }}>
                  {platform === "Instagram" && <Instagram size={16} style={{ color }} />}
                  {platform === "TikTok" && (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.75a8.19 8.19 0 004.79 1.52V6.83a4.85 4.85 0 01-1.02-.14z" fill={color}/>
                    </svg>
                  )}
                  {platform === "YouTube" && <Youtube size={16} style={{ color }} />}
                </div>
                <div className="flex-1">
                  <p className="text-[#111827] text-sm font-semibold">{platform}</p>
                  <p className="text-[#64748B] text-xs">{handle}</p>
                </div>
                <span className="text-[#111827] text-sm font-bold">{followers}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Audience demographics */}
        <div className="px-4 py-4 bg-white border-b border-black/5">
          <p className="text-[#111827] font-bold text-sm mb-3">Audience Demographics</p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Female", value: "68%", bar: 68, color: "#E1306C" },
              { label: "18–34 yrs", value: "54%", bar: 54, color: "#0A66FF" },
              { label: "Ireland 🇮🇪", value: "71%", bar: 71, color: "#22C55E" },
              { label: "English", value: "93%", bar: 93, color: "#6B46FF" },
            ].map(({ label, value, bar, color }) => (
              <div key={label} className="bg-[#F8FAFC] rounded-xl p-3">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[#64748B] text-xs">{label}</span>
                  <span className="text-[#111827] text-xs font-bold">{value}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div className="h-1.5 rounded-full" style={{ width: `${bar}%`, backgroundColor: color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Content gallery */}
        <div className="px-4 py-4 bg-white">
          <p className="text-[#111827] font-bold text-sm mb-3">Content Gallery</p>
          <div className="grid grid-cols-3 gap-1.5">
            {gallery.map((src, i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden bg-gray-100">
                <img src={src} alt={`Content ${i + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
