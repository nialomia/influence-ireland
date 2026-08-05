import { useState } from "react";
import { ArrowLeft, ChevronRight, Check, Plus, X } from "lucide-react";

interface CreateCampaignProps {
  onBack: () => void;
}

const steps = ["Basics", "Creators", "Budget", "Review"];

function canProceed(step: number, form: { title: string; description: string; category: string; platform: string; deliverables: string[] }): boolean {
  if (step === 0) return form.title.trim().length > 1 && form.description.trim().length > 1 && form.category !== "" && form.platform !== "";
  if (step === 1) return form.deliverables.length > 0;
  return true;
}

export function CreateCampaign({ onBack }: CreateCampaignProps) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    platform: "",
    location: "Nationwide",
    followerMin: "10000",
    followerMax: "100000",
    engagementMin: "4",
    budget: 1500,
    deliverables: [] as string[],
    newDeliverable: "",
    startDate: "",
    endDate: "",
  });
  const [published, setPublished] = useState(false);

  const update = (field: string, value: string | number | string[]) =>
    setForm((f) => ({ ...f, [field]: value }));

  const addDeliverable = () => {
    if (form.newDeliverable.trim()) {
      update("deliverables", [...form.deliverables, form.newDeliverable.trim()]);
      update("newDeliverable", "");
    }
  };

  if (published) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-[#F8FAFC] px-6 text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-[#0A66FF] to-[#6B46FF] rounded-full flex items-center justify-center mb-6 shadow-xl shadow-[#0A66FF]/30">
          <Check size={36} className="text-white" />
        </div>
        <h2 className="text-[#111827] text-2xl font-bold mb-2">Campaign Published!</h2>
        <p className="text-[#64748B] text-sm leading-relaxed mb-8">
          Your campaign is now live. Creators will start applying within hours. You'll be notified of each application.
        </p>
        <div className="bg-white rounded-2xl p-4 border border-black/5 shadow-sm w-full mb-6 text-left">
          <p className="text-[#111827] font-bold text-sm mb-3">{form.title || "Summer Campaign 2026"}</p>
          <div className="space-y-2">
            {[
              ["Budget", `€${form.budget.toLocaleString()}`],
              ["Platform", form.platform || "Instagram"],
              ["Location", form.location],
              ["Status", "Live ●"],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between text-sm">
                <span className="text-[#64748B]">{label}</span>
                <span className="text-[#111827] font-semibold">{value}</span>
              </div>
            ))}
          </div>
        </div>
        <button onClick={onBack} className="w-full bg-[#0A66FF] text-white font-bold py-4 rounded-2xl shadow-lg shadow-[#0A66FF]/30">
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
      {/* Header */}
      <div className="bg-white px-5 pt-5 pb-4 border-b border-black/5">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack} className="w-9 h-9 rounded-full bg-[#F1F5F9] flex items-center justify-center">
            <ArrowLeft size={18} className="text-[#111827]" />
          </button>
          <h2 className="text-[#111827] text-xl font-bold flex-1">Create Campaign</h2>
          <span className="text-[#64748B] text-sm">{step + 1}/{steps.length}</span>
        </div>
        {/* Progress */}
        <div className="flex gap-1.5">
          {steps.map((s, i) => (
            <div key={s} className="flex-1">
              <div className={`h-1.5 rounded-full transition-all ${i <= step ? "bg-[#0A66FF]" : "bg-gray-200"}`} />
              <p className={`text-[10px] mt-1 ${i === step ? "text-[#0A66FF] font-semibold" : "text-[#94A3B8]"}`}>{s}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 pb-28">
        {step === 0 && (
          <div className="space-y-4">
            <div>
              <label className="block text-[#111827] text-sm font-semibold mb-1.5">Campaign title *</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => update("title", e.target.value)}
                placeholder="e.g. Summer Hydration Challenge"
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-[#111827] text-sm outline-none focus:border-[#0A66FF] transition-colors shadow-sm"
              />
            </div>
            <div>
              <label className="block text-[#111827] text-sm font-semibold mb-1.5">Description *</label>
              <textarea
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
                placeholder="What is this campaign about? What are the key messages?"
                rows={4}
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-[#111827] text-sm outline-none focus:border-[#0A66FF] transition-colors shadow-sm resize-none"
              />
            </div>
            <div>
              <label className="block text-[#111827] text-sm font-semibold mb-2">Category *</label>
              <div className="flex flex-wrap gap-2">
                {["Food & Drink", "Fashion", "Fitness", "Travel", "Lifestyle", "Tech", "Beauty"].map((c) => (
                  <button
                    key={c}
                    onClick={() => update("category", c)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      form.category === c ? "bg-[#0A66FF] text-white shadow-md shadow-[#0A66FF]/25" : "bg-white text-[#64748B] border border-gray-200"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-[#111827] text-sm font-semibold mb-2">Platform *</label>
              <div className="flex gap-2">
                {["Instagram", "TikTok", "YouTube", "All"].map((p) => (
                  <button
                    key={p}
                    onClick={() => update("platform", p)}
                    className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-all ${
                      form.platform === p ? "bg-[#6B46FF] text-white" : "bg-white text-[#64748B] border border-gray-200"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-[#111827] text-sm font-semibold mb-2">Location</label>
              <div className="flex gap-2 flex-wrap">
                {["Nationwide", "Dublin", "Cork", "Galway", "Limerick"].map((l) => (
                  <button
                    key={l}
                    onClick={() => update("location", l)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      form.location === l ? "bg-[#22C55E] text-white" : "bg-white text-[#64748B] border border-gray-200"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-[#111827] text-sm font-semibold mb-1.5">Deliverables</label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={form.newDeliverable}
                  onChange={(e) => update("newDeliverable", e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addDeliverable()}
                  placeholder="e.g. 3 × Instagram posts"
                  className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-3 text-[#111827] text-sm outline-none focus:border-[#0A66FF] transition-colors shadow-sm"
                />
                <button onClick={addDeliverable} className="w-11 h-11 bg-[#0A66FF] rounded-xl flex items-center justify-center">
                  <Plus size={18} className="text-white" />
                </button>
              </div>
              {form.deliverables.length > 0 ? (
                <div className="space-y-2">
                  {form.deliverables.map((d, i) => (
                    <div key={i} className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2.5 shadow-sm">
                      <Check size={14} className="text-[#0A66FF]" />
                      <span className="text-[#111827] text-sm flex-1">{d}</span>
                      <button onClick={() => update("deliverables", form.deliverables.filter((_, j) => j !== i))}>
                        <X size={14} className="text-[#94A3B8]" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-[#F8FAFC] rounded-xl p-4 text-center border border-dashed border-gray-300">
                  <p className="text-[#94A3B8] text-sm">Add at least one deliverable</p>
                </div>
              )}
            </div>

            <div>
              <label className="block text-[#111827] text-sm font-semibold mb-2">Audience size required</label>
              <div className="flex gap-3">
                <div className="flex-1">
                  <p className="text-[#64748B] text-xs mb-1">Min followers</p>
                  <select
                    value={form.followerMin}
                    onChange={(e) => update("followerMin", e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-[#111827] text-sm outline-none"
                  >
                    {["1000", "5000", "10000", "25000", "50000"].map((v) => (
                      <option key={v} value={v}>{parseInt(v).toLocaleString()}</option>
                    ))}
                  </select>
                </div>
                <div className="flex-1">
                  <p className="text-[#64748B] text-xs mb-1">Max followers</p>
                  <select
                    value={form.followerMax}
                    onChange={(e) => update("followerMax", e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-[#111827] text-sm outline-none"
                  >
                    {["25000", "50000", "100000", "250000", "Any"].map((v) => (
                      <option key={v} value={v}>{v === "Any" ? "Any" : parseInt(v).toLocaleString()}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[#111827] text-sm font-semibold mb-2">Min. engagement rate</label>
              <div className="flex gap-2">
                {["2", "4", "6", "8"].map((r) => (
                  <button
                    key={r}
                    onClick={() => update("engagementMin", r)}
                    className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-all ${
                      form.engagementMin === r ? "bg-[#0A66FF] text-white" : "bg-white text-[#64748B] border border-gray-200"
                    }`}
                  >
                    {r}%+
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[#111827] text-sm font-semibold mb-2">Campaign dates</label>
              <div className="flex gap-3">
                <div className="flex-1">
                  <p className="text-[#64748B] text-xs mb-1">Start date</p>
                  <input type="date" value={form.startDate} onChange={(e) => update("startDate", e.target.value)} className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-[#111827] text-sm outline-none" />
                </div>
                <div className="flex-1">
                  <p className="text-[#64748B] text-xs mb-1">End date</p>
                  <input type="date" value={form.endDate} onChange={(e) => update("endDate", e.target.value)} className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-[#111827] text-sm outline-none" />
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div className="bg-white rounded-2xl p-5 border border-black/5 shadow-sm text-center">
              <p className="text-[#64748B] text-sm mb-1">Total campaign budget</p>
              <p className="text-[#0A66FF] font-black text-5xl">€{form.budget.toLocaleString()}</p>
              <p className="text-[#64748B] text-xs mt-1">GDPR-protected payment · Released on completion</p>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-[#111827] text-sm font-semibold">Adjust budget</label>
                <span className="text-[#64748B] text-sm">€{form.budget.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={250}
                max={10000}
                step={250}
                value={form.budget}
                onChange={(e) => update("budget", parseInt(e.target.value))}
                className="w-full accent-[#0A66FF]"
              />
              <div className="flex justify-between mt-1">
                <span className="text-[#94A3B8] text-xs">€250</span>
                <span className="text-[#94A3B8] text-xs">€10,000</span>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-[#111827] text-sm font-semibold">What's included</p>
              {[
                "Creator fee — paid after content approval",
                "Platform service fee (8%) — secure transaction guarantee",
                "GDPR-compliant contract generation",
                "Content rights management",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2.5 bg-white rounded-xl p-3 border border-black/5">
                  <Check size={14} className="text-[#22C55E] flex-shrink-0 mt-0.5" />
                  <p className="text-[#64748B] text-sm">{item}</p>
                </div>
              ))}
            </div>

            <div className="bg-[#F8FAFC] rounded-2xl p-4 border border-black/5">
              <p className="text-[#64748B] text-xs leading-relaxed">
                💡 Your budget is only charged when a creator is confirmed. You can set per-creator caps in advanced settings.
              </p>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-[#0A66FF] to-[#6B46FF] rounded-2xl p-4 text-white">
              <p className="font-bold text-lg">{form.title || "Your Campaign"}</p>
              <p className="text-white/80 text-sm mt-1">{form.description || "Campaign description"}</p>
            </div>

            {[
              { label: "Category", value: form.category || "Not set" },
              { label: "Platform", value: form.platform || "Not set" },
              { label: "Location", value: form.location },
              { label: "Min Followers", value: parseInt(form.followerMin).toLocaleString() },
              { label: "Min Engagement", value: `${form.engagementMin}%+` },
              { label: "Budget", value: `€${form.budget.toLocaleString()}` },
              { label: "Deliverables", value: `${form.deliverables.length} items` },
            ].map(({ label, value }) => (
              <div key={label} className="bg-white rounded-2xl px-4 py-3 border border-black/5 shadow-sm flex justify-between items-center">
                <span className="text-[#64748B] text-sm">{label}</span>
                <span className="text-[#111827] font-semibold text-sm">{value}</span>
              </div>
            ))}

            <div className="bg-[#F0FDF4] rounded-2xl p-4 border border-[#BBF7D0]/50">
              <p className="text-[#16A34A] font-bold text-sm mb-1">✓ Ready to publish</p>
              <p className="text-[#64748B] text-xs">Your campaign will be reviewed and go live within 30 minutes.</p>
            </div>
          </div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 px-5 pb-6 bg-gradient-to-t from-[#F8FAFC] pt-4">
        <button
          onClick={() => {
            if (step < 3) setStep(step + 1);
            else setPublished(true);
          }}
          disabled={!canProceed(step, form)}
          className="w-full bg-[#0A66FF] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 text-[15px] shadow-xl shadow-[#0A66FF]/30 active:scale-[0.98] transition-all disabled:opacity-40 disabled:shadow-none"
        >
          {step < 3 ? "Continue" : "Publish Campaign"}
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
