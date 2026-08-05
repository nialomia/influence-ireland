import { useState } from "react";
import { Search, SlidersHorizontal, LayoutGrid, List, MapPin, TrendingUp, BadgeCheck, X } from "lucide-react";

interface DiscoverInfluencersProps {
  onNavigate: (screen: string) => void;
}

const creators = [
  { id: 1, name: "Aoife Kelly", niche: "Lifestyle & Travel", followers: "45K", engagement: "6.8%", location: "Dublin", img: "https://images.unsplash.com/photo-1603217041431-9a99375beab0?w=200&h=200&fit=crop&auto=format", platforms: ["Instagram", "TikTok"], rate: "€600–€1,200", verified: true, rating: 4.9 },
  { id: 2, name: "Ciara Murphy", niche: "Fashion & Beauty", followers: "89K", engagement: "4.2%", location: "Cork", img: "https://images.unsplash.com/photo-1622532832487-b18b9c7f23d3?w=200&h=200&fit=crop&auto=format", platforms: ["Instagram"], rate: "€900–€2,000", verified: true, rating: 4.7 },
  { id: 3, name: "Niamh Walsh", niche: "Food & Wellness", followers: "32K", engagement: "8.1%", location: "Galway", img: "https://images.unsplash.com/photo-1673767298248-b128f17f89af?w=200&h=200&fit=crop&auto=format", platforms: ["Instagram", "YouTube"], rate: "€400–€800", verified: false, rating: 4.8 },
  { id: 4, name: "Sean O'Brien", niche: "Fitness & Sport", followers: "67K", engagement: "5.9%", location: "Limerick", img: "https://images.unsplash.com/photo-1664277497095-424e085175e8?w=200&h=200&fit=crop&auto=format", platforms: ["TikTok", "Instagram"], rate: "€700–€1,500", verified: true, rating: 4.6 },
  { id: 5, name: "Roisin Byrne", niche: "Interiors & Home", followers: "28K", engagement: "7.4%", location: "Dublin", img: "https://images.unsplash.com/photo-1621184078903-6bfe9482d935?w=200&h=200&fit=crop&auto=format", platforms: ["Instagram", "Pinterest"], rate: "€350–€700", verified: false, rating: 4.5 },
];

const niches = ["All", "Lifestyle", "Fashion", "Food", "Fitness", "Travel", "Tech"];
const locations = ["Anywhere", "Dublin", "Cork", "Galway", "Limerick"];

export function DiscoverInfluencers({ onNavigate }: DiscoverInfluencersProps) {
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"grid" | "list">("list");
  const [activeNiche, setActiveNiche] = useState("All");
  const [activeLocation, setActiveLocation] = useState("Anywhere");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = creators.filter((c) => {
    const matchesQ = query === "" || c.name.toLowerCase().includes(query.toLowerCase()) || c.niche.toLowerCase().includes(query.toLowerCase());
    const matchesNiche = activeNiche === "All" || c.niche.toLowerCase().includes(activeNiche.toLowerCase());
    const matchesLoc = activeLocation === "Anywhere" || c.location === activeLocation;
    return matchesQ && matchesNiche && matchesLoc;
  });

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
      <div className="bg-white px-5 pt-5 pb-4 border-b border-black/5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#111827] text-xl font-bold">Find Creators</h2>
          <div className="flex items-center gap-2">
            <span className="bg-[#EFF6FF] text-[#0A66FF] text-xs font-bold px-2.5 py-1 rounded-full">
              {filtered.length} found
            </span>
            <div className="flex bg-[#F1F5F9] rounded-xl p-0.5">
              {([["grid", LayoutGrid], ["list", List]] as const).map(([v, Icon]) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                    view === v ? "bg-white shadow-sm" : ""
                  }`}
                >
                  <Icon size={15} className={view === v ? "text-[#0A66FF]" : "text-[#64748B]"} />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-2 mb-3">
          <div className="flex-1 flex items-center gap-2 bg-[#F1F5F9] rounded-xl px-3 py-2.5">
            <Search size={16} className="text-[#64748B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search creators..."
              className="flex-1 bg-transparent text-sm text-[#111827] outline-none placeholder-[#94A3B8]"
            />
            {query && <button onClick={() => setQuery("")}><X size={14} className="text-[#64748B]" /></button>}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${showFilters ? "bg-[#0A66FF]" : "bg-[#F1F5F9]"}`}
          >
            <SlidersHorizontal size={16} className={showFilters ? "text-white" : "text-[#64748B]"} />
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-0.5 -mx-1 px-1">
          {niches.map((n) => (
            <button
              key={n}
              onClick={() => setActiveNiche(n)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeNiche === n ? "bg-[#0A66FF] text-white shadow-md shadow-[#0A66FF]/25" : "bg-[#F1F5F9] text-[#64748B]"
              }`}
            >
              {n}
            </button>
          ))}
        </div>

        {showFilters && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <p className="text-[#64748B] text-xs font-semibold mb-2">Location</p>
            <div className="flex gap-2 flex-wrap">
              {locations.map((l) => (
                <button
                  key={l}
                  onClick={() => setActiveLocation(l)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    activeLocation === l ? "bg-[#6B46FF] text-white" : "bg-[#F1F5F9] text-[#64748B]"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 pb-24">
        {view === "list" ? (
          <div className="space-y-3">
            {filtered.map((c) => (
              <button
                key={c.id}
                onClick={() => onNavigate("influencer-detail")}
                className="w-full text-left bg-white rounded-2xl p-4 border border-black/5 shadow-sm active:scale-[0.99] transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img src={c.img} alt={c.name} className="w-14 h-14 rounded-2xl object-cover" />
                    {c.verified && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#0A66FF] rounded-full flex items-center justify-center border-2 border-white">
                        <BadgeCheck size={10} className="text-white" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-[#111827] font-bold text-sm">{c.name}</p>
                      <span className="text-[#0A66FF] font-bold text-sm">{c.rate}</span>
                    </div>
                    <p className="text-[#64748B] text-xs mb-2">{c.niche}</p>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <MapPin size={10} className="text-[#64748B]" />
                        <span className="text-[#64748B] text-[11px]">{c.location}</span>
                      </div>
                      <span className="text-[#64748B] text-[11px]">{c.followers} followers</span>
                      <div className="flex items-center gap-0.5">
                        <TrendingUp size={10} className="text-[#22C55E]" />
                        <span className="text-[#64748B] text-[11px]">{c.engagement}</span>
                      </div>
                    </div>
                    <div className="flex gap-1 mt-2">
                      {c.platforms.map((p) => (
                        <span key={p} className="bg-[#F1F5F9] text-[#64748B] text-[10px] px-2 py-0.5 rounded-full">{p}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filtered.map((c) => (
              <button
                key={c.id}
                onClick={() => onNavigate("influencer-detail")}
                className="text-left bg-white rounded-2xl p-3 border border-black/5 shadow-sm active:scale-[0.99] transition-all"
              >
                <div className="relative mb-2.5">
                  <img src={c.img} alt={c.name} className="w-full h-28 rounded-xl object-cover" />
                  {c.verified && (
                    <div className="absolute top-2 right-2 bg-[#0A66FF] rounded-full p-1">
                      <BadgeCheck size={10} className="text-white" />
                    </div>
                  )}
                </div>
                <p className="text-[#111827] font-bold text-xs truncate">{c.name}</p>
                <p className="text-[#64748B] text-[10px] mb-1.5 truncate">{c.niche}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#111827] text-[11px] font-semibold">{c.followers}</span>
                  <span className="text-[#22C55E] text-[11px] font-semibold">{c.engagement}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
