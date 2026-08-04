import { useState } from "react";
import { Search, SlidersHorizontal, MapPin, Clock, Star, Zap, X } from "lucide-react";

interface DiscoverCampaignsProps {
  onNavigate: (screen: string) => void;
}

const campaigns = [
  { id: 1, brand: "Ballygowan Water", logo: "💧", category: "Food & Drink", budget: "€800 – €1,200", location: "Dublin", platform: "Instagram", deadline: "3 days", rating: 4.8, reviews: 23, hot: true, desc: "We're looking for authentic lifestyle creators to showcase our premium Irish spring water this summer." },
  { id: 2, brand: "Avoca", logo: "🛍️", category: "Fashion", budget: "€500 – €900", location: "Nationwide", platform: "Instagram", deadline: "1 week", rating: 4.6, reviews: 18, hot: false, desc: "Showcase our new Autumn 2026 collection in your signature style." },
  { id: 3, brand: "Bulmers Ireland", logo: "🍎", category: "Food & Drink", budget: "€1,000 – €2,500", location: "Nationwide", platform: "TikTok", deadline: "2 weeks", rating: 4.9, reviews: 41, hot: true, desc: "Create fun, shareable summer content featuring Bulmers Crisp Apple." },
  { id: 4, brand: "Brown Thomas", logo: "🏬", category: "Luxury", budget: "€2,000 – €5,000", location: "Dublin", platform: "Instagram", deadline: "3 weeks", rating: 4.7, reviews: 12, hot: false, desc: "Partner with Ireland's premier luxury department store for our seasonal lookbook campaign." },
  { id: 5, brand: "Supervalu", logo: "🛒", category: "Grocery", budget: "€600 – €1,100", location: "Nationwide", platform: "TikTok", deadline: "1 week", rating: 4.5, reviews: 29, hot: false, desc: "Create recipe or meal prep content using SuperValu own-brand products." },
];

const filters = ["All", "Food & Drink", "Fashion", "Lifestyle", "Travel", "Fitness"];
const platforms = ["Any", "Instagram", "TikTok", "YouTube"];

export function DiscoverCampaigns({ onNavigate }: DiscoverCampaignsProps) {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [activePlatform, setActivePlatform] = useState("Any");

  const filtered = campaigns.filter((c) => {
    const matchesQuery = query === "" || c.brand.toLowerCase().includes(query.toLowerCase()) || c.category.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = activeFilter === "All" || c.category === activeFilter;
    const matchesPlatform = activePlatform === "Any" || c.platform === activePlatform;
    return matchesQuery && matchesFilter && matchesPlatform;
  });

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
      {/* Header */}
      <div className="bg-white px-5 pt-5 pb-4 border-b border-black/5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#111827] text-xl font-bold">Discover Campaigns</h2>
          <span className="bg-[#EFF6FF] text-[#0A66FF] text-xs font-bold px-2.5 py-1 rounded-full">
            {filtered.length} available
          </span>
        </div>
        <div className="flex gap-2">
          <div className="flex-1 flex items-center gap-2 bg-[#F1F5F9] rounded-xl px-3 py-2.5">
            <Search size={16} className="text-[#64748B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search campaigns..."
              className="flex-1 bg-transparent text-sm text-[#111827] outline-none placeholder-[#94A3B8]"
            />
            {query && (
              <button onClick={() => setQuery("")}>
                <X size={14} className="text-[#64748B]" />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
              showFilters ? "bg-[#0A66FF]" : "bg-[#F1F5F9]"
            }`}
          >
            <SlidersHorizontal size={16} className={showFilters ? "text-white" : "text-[#64748B]"} />
          </button>
        </div>

        {/* Category chips */}
        <div className="flex gap-2 mt-3 overflow-x-auto pb-0.5 -mx-1 px-1">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeFilter === f
                  ? "bg-[#0A66FF] text-white shadow-md shadow-[#0A66FF]/25"
                  : "bg-[#F1F5F9] text-[#64748B]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Platform filter */}
        {showFilters && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <p className="text-[#64748B] text-xs font-semibold mb-2">Platform</p>
            <div className="flex gap-2">
              {platforms.map((p) => (
                <button
                  key={p}
                  onClick={() => setActivePlatform(p)}
                  className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    activePlatform === p
                      ? "bg-[#6B46FF] text-white"
                      : "bg-[#F1F5F9] text-[#64748B]"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Campaign list */}
      <div className="flex-1 overflow-y-auto px-4 py-4 pb-24 space-y-3">
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-[#111827] font-bold text-base mb-1">No campaigns found</p>
            <p className="text-[#64748B] text-sm text-center">Try adjusting your filters or search terms</p>
          </div>
        )}

        {filtered.map((c) => (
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
                  <p className="text-[#111827] font-bold text-sm">{c.brand}</p>
                  {c.hot && (
                    <span className="bg-[#FEF3C7] text-[#D97706] text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                      <Zap size={9} />Hot
                    </span>
                  )}
                </div>
                <p className="text-[#64748B] text-xs mb-1 line-clamp-1">{c.desc}</p>
                <div className="flex items-center gap-3 flex-wrap mt-2">
                  <span className="text-[#0A66FF] font-bold text-sm">{c.budget}</span>
                  <div className="flex items-center gap-1">
                    <MapPin size={11} className="text-[#64748B]" />
                    <span className="text-[#64748B] text-[11px]">{c.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={11} className="text-[#64748B]" />
                    <span className="text-[#64748B] text-[11px]">{c.deadline}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-1">
                    <Star size={11} className="text-[#F59E0B] fill-[#F59E0B]" />
                    <span className="text-[#111827] text-[11px] font-semibold">{c.rating}</span>
                    <span className="text-[#64748B] text-[11px]">({c.reviews})</span>
                  </div>
                  <span className="bg-[#F1F5F9] text-[#64748B] text-[10px] px-2 py-0.5 rounded-full">{c.platform}</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
