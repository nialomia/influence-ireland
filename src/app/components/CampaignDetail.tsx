import { ArrowLeft, MapPin, Calendar, DollarSign, Users, CheckCircle, Clock, Share2, Bookmark } from "lucide-react";
import { useState } from "react";

interface CampaignDetailProps {
  onBack: () => void;
}

export function CampaignDetail({ onBack }: CampaignDetailProps) {
  const [applied, setApplied] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
      {/* Header */}
      <div className="bg-white px-5 pt-4 pb-4 border-b border-black/5 flex items-center gap-3">
        <button onClick={onBack} className="w-9 h-9 rounded-full bg-[#F1F5F9] flex items-center justify-center">
          <ArrowLeft size={18} className="text-[#111827]" />
        </button>
        <p className="text-[#111827] font-bold flex-1">Campaign Details</p>
        <button onClick={() => setSaved(!saved)} className={`w-9 h-9 rounded-full flex items-center justify-center ${saved ? "bg-[#EFF6FF]" : "bg-[#F1F5F9]"}`}>
          <Bookmark size={16} className={saved ? "text-[#0A66FF] fill-[#0A66FF]" : "text-[#64748B]"} />
        </button>
        <button className="w-9 h-9 rounded-full bg-[#F1F5F9] flex items-center justify-center">
          <Share2 size={16} className="text-[#64748B]" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pb-32">
        {/* Hero */}
        <div className="bg-gradient-to-br from-[#0A66FF] to-[#6B46FF] px-5 py-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-lg">💧</div>
            <div>
              <h2 className="text-white text-xl font-bold">Ballygowan Water</h2>
              <p className="text-white/70 text-sm">Summer Hydration Challenge</p>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full">🍃 Food & Drink</span>
            <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full">📍 Nationwide</span>
            <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full font-semibold">🔥 Hot Campaign</span>
          </div>
        </div>

        {/* Key details */}
        <div className="grid grid-cols-2 gap-3 px-4 mt-4">
          {[
            { icon: DollarSign, label: "Budget", value: "€800 – €1,200", color: "#22C55E", bg: "#F0FDF4" },
            { icon: Clock, label: "Deadline", value: "3 days to apply", color: "#F59E0B", bg: "#FFFBEB" },
            { icon: Users, label: "Applicants", value: "12 applied", color: "#6B46FF", bg: "#F5F3FF" },
            { icon: Calendar, label: "Campaign ends", value: "31 Aug 2026", color: "#0A66FF", bg: "#EFF6FF" },
          ].map(({ icon: Icon, label, value, color, bg }) => (
            <div key={label} className="bg-white rounded-2xl p-3.5 border border-black/5 shadow-sm">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center mb-2" style={{ backgroundColor: bg }}>
                <Icon size={16} style={{ color }} />
              </div>
              <p className="text-[#64748B] text-[11px]">{label}</p>
              <p className="text-[#111827] font-bold text-sm mt-0.5">{value}</p>
            </div>
          ))}
        </div>

        {/* About brand */}
        <div className="mx-4 mt-3 bg-white rounded-2xl p-4 border border-black/5 shadow-sm">
          <p className="text-[#111827] font-bold text-sm mb-2">About Ballygowan</p>
          <p className="text-[#64748B] text-sm leading-relaxed">
            Ireland's most loved natural mineral water, sourced from the Co. Limerick catchment area since 1981. Ballygowan is committed to sustainable packaging and supporting Irish creators who share their values.
          </p>
          <div className="flex items-center gap-1 mt-3">
            <CheckCircle size={14} className="text-[#22C55E]" />
            <span className="text-[#22C55E] text-xs font-semibold">Verified Brand</span>
            <span className="text-[#64748B] text-xs ml-2">· 4.8 ★ (23 reviews)</span>
          </div>
        </div>

        {/* Objectives */}
        <div className="mx-4 mt-3 bg-white rounded-2xl p-4 border border-black/5 shadow-sm">
          <p className="text-[#111827] font-bold text-sm mb-3">Campaign Objectives</p>
          <div className="space-y-2">
            {[
              "Increase brand awareness among 18–35 year olds across Ireland",
              "Showcase Ballygowan as the go-to hydration choice for active lifestyles",
              "Drive engagement on Instagram and TikTok with authentic content",
            ].map((obj, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <div className="w-5 h-5 bg-[#EFF6FF] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[#0A66FF] text-[10px] font-bold">{i + 1}</span>
                </div>
                <p className="text-[#64748B] text-sm leading-relaxed">{obj}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Deliverables */}
        <div className="mx-4 mt-3 bg-white rounded-2xl p-4 border border-black/5 shadow-sm">
          <p className="text-[#111827] font-bold text-sm mb-3">Required Deliverables</p>
          <div className="space-y-2">
            {[
              { item: "4 × Instagram feed posts", note: "High quality, lifestyle-focused" },
              { item: "2 × Instagram Stories", note: "With swipe-up link and product tag" },
              { item: "2 × TikTok videos", note: "60-90 seconds, authentic feel" },
              { item: "1 × short brief review", note: "Submitted via platform within 48h of completion" },
            ].map(({ item, note }) => (
              <div key={item} className="flex items-start gap-2.5">
                <CheckCircle size={14} className="text-[#0A66FF] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#111827] text-sm font-semibold">{item}</p>
                  <p className="text-[#64748B] text-xs">{note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Requirements */}
        <div className="mx-4 mt-3 bg-white rounded-2xl p-4 border border-black/5 shadow-sm">
          <p className="text-[#111827] font-bold text-sm mb-3">Creator Requirements</p>
          <div className="flex flex-wrap gap-2">
            {["10K+ followers", "6%+ engagement", "Ireland based", "Lifestyle niche", "18+"].map((req) => (
              <span key={req} className="bg-[#F1F5F9] text-[#64748B] text-xs px-3 py-1.5 rounded-full">{req}</span>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mx-4 mt-3 mb-4 bg-white rounded-2xl p-4 border border-black/5 shadow-sm">
          <p className="text-[#111827] font-bold text-sm mb-3">Timeline</p>
          <div className="space-y-3">
            {[
              { date: "25 Jul", event: "Application deadline", done: false },
              { date: "28 Jul", event: "Creators selected & notified", done: false },
              { date: "1 Aug", event: "Brief & product sent to creators", done: false },
              { date: "15 Aug", event: "Content submitted for review", done: false },
              { date: "31 Aug", event: "Campaign ends · Payment released", done: false },
            ].map(({ date, event, done }, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${done ? "bg-[#22C55E]" : "bg-[#F1F5F9]"}`}>
                  {done ? (
                    <CheckCircle size={14} className="text-white" />
                  ) : (
                    <span className="text-[#64748B] text-[10px] font-bold">{i + 1}</span>
                  )}
                </div>
                <div>
                  <p className="text-[#111827] text-sm font-semibold">{event}</p>
                  <p className="text-[#64748B] text-xs">{date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Apply CTA */}
      <div className="absolute bottom-20 left-0 right-0 px-4 pb-2 bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC] pt-4">
        {applied ? (
          <div className="bg-[#DCFCE7] rounded-2xl py-4 px-6 text-center">
            <p className="text-[#16A34A] font-bold">Application Submitted! ✓</p>
            <p className="text-[#64748B] text-xs mt-0.5">Ballygowan will review your profile and get in touch.</p>
          </div>
        ) : (
          <button
            onClick={() => setApplied(true)}
            className="w-full bg-[#0A66FF] text-white font-bold py-4 rounded-2xl text-[15px] shadow-xl shadow-[#0A66FF]/30 active:scale-[0.98] transition-all"
          >
            Apply for This Campaign — €800–€1,200
          </button>
        )}
      </div>
    </div>
  );
}
