import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, MessageCircle, ShieldCheck, Lock, ArrowRight, ChevronRight } from "lucide-react";

interface OnboardingFlowProps {
  onComplete: () => void;
}

const slides = [
  {
    id: 0,
    icon: Search,
    gradient: "from-[#0A66FF] to-[#4D9FFF]",
    bg: "bg-[#EFF6FF]",
    iconBg: "bg-[#0A66FF]",
    title: "Discover Opportunities",
    description: "Browse hundreds of paid campaigns from Ireland's leading brands — filtered by your niche, audience, and earning goals.",
    badge: "🔍 500+ Live Campaigns",
  },
  {
    id: 1,
    icon: MessageCircle,
    gradient: "from-[#6B46FF] to-[#9F7AFF]",
    bg: "bg-[#F5F3FF]",
    iconBg: "bg-[#6B46FF]",
    title: "Connect Directly",
    description: "Message brands directly with no agency fees or unnecessary middlemen. Build genuine long-term partnerships.",
    badge: "💬 Direct Messaging",
  },
  {
    id: 2,
    icon: ShieldCheck,
    gradient: "from-[#22C55E] to-[#4ADE80]",
    bg: "bg-[#F0FDF4]",
    iconBg: "bg-[#22C55E]",
    title: "Secure Collaborations",
    description: "Verified brands, secure payments, and legally-sound collaboration agreements. Your work is always protected.",
    badge: "✅ Verified Brands Only",
  },
  {
    id: 3,
    icon: Lock,
    gradient: "from-[#F59E0B] to-[#FCD34D]",
    bg: "bg-[#FFFBEB]",
    iconBg: "bg-[#F59E0B]",
    title: "Control Your Privacy",
    description: "Full GDPR compliance. Control exactly what you share, who sees your data, and manage all your consent settings.",
    badge: "🔒 GDPR Compliant",
  },
];

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [current, setCurrent] = useState(0);

  const next = () => {
    if (current < slides.length - 1) setCurrent(current + 1);
    else onComplete();
  };

  const slide = slides[current];
  const Icon = slide.icon;

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Skip */}
      <div className="flex justify-end px-5 pt-4 pb-2">
        <button onClick={onComplete} className="text-[#64748B] text-sm font-medium px-3 py-1.5">
          Skip
        </button>
      </div>

      {/* Slide content */}
      <div className="flex-1 flex flex-col px-6 pb-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            className="flex-1 flex flex-col"
          >
            {/* Illustration area */}
            <div className={`${slide.bg} rounded-3xl p-8 mb-8 flex flex-col items-center justify-center min-h-[280px]`}>
              <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${slide.gradient} flex items-center justify-center mb-6 shadow-2xl`}>
                <Icon size={44} className="text-white" strokeWidth={1.5} />
              </div>

              {/* Decorative elements */}
              <div className="flex gap-3 flex-wrap justify-center">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white/80 backdrop-blur-sm rounded-2xl px-3 py-2 shadow-sm">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${slide.iconBg}`} />
                      <div className="h-2 bg-gray-200 rounded-full" style={{ width: 32 + i * 16 }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Badge */}
            <div className="mb-4">
              <span className="text-sm font-semibold text-[#0A66FF] bg-[#EFF6FF] px-3 py-1 rounded-full">
                {slide.badge}
              </span>
            </div>

            <h2 className="text-[#111827] text-3xl font-bold mb-3 leading-tight">
              {slide.title}
            </h2>
            <p className="text-[#64748B] text-base leading-relaxed">
              {slide.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom nav */}
      <div className="px-6 pb-8">
        {/* Progress dots */}
        <div className="flex justify-center gap-2 mb-6">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? "w-6 bg-[#0A66FF]" : "w-2 bg-[#CBD5E1]"
              }`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="w-full bg-[#0A66FF] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 text-[15px] shadow-lg shadow-[#0A66FF]/30 active:scale-[0.98] transition-all"
        >
          {current < slides.length - 1 ? (
            <>
              Continue
              <ArrowRight size={18} />
            </>
          ) : (
            <>
              Get Started
              <ChevronRight size={18} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
