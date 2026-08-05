import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Camera, Building2, Chrome, Apple, ChevronRight, Check, ArrowLeft } from "lucide-react";

interface RegistrationFlowProps {
  onComplete: (userType: "influencer" | "brand", name: string) => void;
}

export function RegistrationFlow({ onComplete }: RegistrationFlowProps) {
  const [step, setStep] = useState(0);
  const [userType, setUserType] = useState<"influencer" | "brand" | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consents, setConsents] = useState({ terms: false, privacy: false, marketing: false });

  const toggleConsent = (key: keyof typeof consents) =>
    setConsents((c) => ({ ...c, [key]: !c[key] }));

  const canProceedStep0 = userType !== null;
  const canProceedStep1 = name.trim().length > 1 && email.includes("@");
  const canProceedStep2 = consents.terms && consents.privacy;

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-5 pt-5 pb-4">
        <div className="flex items-center gap-3 mb-6">
          {step > 0 && (
            <button onClick={() => setStep(step - 1)} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
              <ArrowLeft size={18} className="text-gray-700" />
            </button>
          )}
          <div className="flex-1">
            <div className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className={`h-1 rounded-full flex-1 transition-all duration-300 ${
                    i <= step ? "bg-[#0A66FF]" : "bg-gray-200"
                  }`}
                />
              ))}
            </div>
            <p className="text-[#64748B] text-xs mt-1.5">Step {step + 1} of 3</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-6">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="step0"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <h2 className="text-[#111827] text-2xl font-bold mb-1">I am a...</h2>
              <p className="text-[#64748B] text-sm mb-6">Choose how you'll use Influence Ireland</p>

              <div className="space-y-3 mb-6">
                {[
                  {
                    type: "influencer" as const,
                    icon: Camera,
                    title: "Creator / Influencer",
                    desc: "I create content and want to collaborate with brands",
                    perks: ["Apply to campaigns", "Manage earnings", "Chat with brands"],
                    color: "#0A66FF",
                    bg: "#EFF6FF",
                  },
                  {
                    type: "brand" as const,
                    icon: Building2,
                    title: "Brand / Business",
                    desc: "I represent a brand and want to find Irish creators",
                    perks: ["Post campaigns", "Search creators", "Analytics dashboard"],
                    color: "#6B46FF",
                    bg: "#F5F3FF",
                  },
                ].map(({ type, icon: Icon, title, desc, perks, color, bg }) => (
                  <button
                    key={type}
                    onClick={() => setUserType(type)}
                    className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${
                      userType === type
                        ? "border-[var(--c)] shadow-lg"
                        : "border-gray-100 hover:border-gray-200"
                    }`}
                    style={{ "--c": color } as React.CSSProperties}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: userType === type ? color : bg }}
                      >
                        <Icon size={22} color={userType === type ? "#fff" : color} />
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-[#111827] text-base">{title}</p>
                        <p className="text-[#64748B] text-xs mt-0.5 mb-2">{desc}</p>
                        <div className="flex flex-wrap gap-1">
                          {perks.map((p) => (
                            <span key={p} className="text-[10px] px-2 py-0.5 rounded-full" style={{ backgroundColor: bg, color }}>
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                      {userType === type && (
                        <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: color }}>
                          <Check size={12} color="#fff" />
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <h2 className="text-[#111827] text-2xl font-bold mb-1">Your details</h2>
              <p className="text-[#64748B] text-sm mb-6">
                {userType === "influencer" ? "Tell us about yourself" : "Tell us about your business"}
              </p>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-[#111827] text-sm font-semibold mb-1.5">
                    {userType === "influencer" ? "Full name" : "Company name"}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={userType === "influencer" ? "e.g. Aoife Kelly" : "e.g. Ballygowan Water"}
                    className="w-full bg-[#F8FAFC] border border-gray-200 rounded-xl px-4 py-3 text-[#111827] text-sm outline-none focus:border-[#0A66FF] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[#111827] text-sm font-semibold mb-1.5">Email address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-[#F8FAFC] border border-gray-200 rounded-xl px-4 py-3 text-[#111827] text-sm outline-none focus:border-[#0A66FF] transition-colors"
                  />
                </div>
              </div>

              <div className="mb-6">
                <p className="text-center text-[#64748B] text-xs mb-3">Or sign up with</p>
                <div className="flex gap-3">
                  {[
                    { icon: Chrome, label: "Google", color: "#EA4335" },
                    { icon: Apple, label: "Apple", color: "#111827" },
                  ].map(({ icon: Icon, label, color }) => (
                    <button
                      key={label}
                      className="flex-1 flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-3 text-sm font-medium text-[#111827] hover:bg-gray-50 transition-colors"
                    >
                      <Icon size={18} color={color} />
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <h2 className="text-[#111827] text-2xl font-bold mb-1">Your consent</h2>
              <p className="text-[#64748B] text-sm mb-6">We take your privacy seriously (GDPR compliant)</p>

              <div className="space-y-3 mb-6">
                {[
                  {
                    key: "terms" as const,
                    label: "Terms of Service",
                    desc: "I agree to the Terms of Service and understand my rights as a user",
                    required: true,
                  },
                  {
                    key: "privacy" as const,
                    label: "Privacy Policy",
                    desc: "I have read and accept the Privacy Policy, including how my data is processed",
                    required: true,
                  },
                  {
                    key: "marketing" as const,
                    label: "Marketing Communications",
                    desc: "I'd like to receive tips, campaign alerts, and opportunities by email (optional)",
                    required: false,
                  },
                ].map(({ key, label, desc, required }) => (
                  <button
                    key={key}
                    onClick={() => toggleConsent(key)}
                    className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${
                      consents[key] ? "border-[#0A66FF] bg-[#EFF6FF]" : "border-gray-100 bg-gray-50"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
                          consents[key] ? "bg-[#0A66FF] border-[#0A66FF]" : "border-gray-300 bg-white"
                        }`}
                      >
                        {consents[key] && <Check size={12} color="#fff" />}
                      </div>
                      <div>
                        <p className="text-[#111827] text-sm font-semibold">
                          {label}
                          {required && <span className="text-[#EF4444] ml-1">*</span>}
                        </p>
                        <p className="text-[#64748B] text-xs mt-0.5 leading-relaxed">{desc}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-[#F8FAFC] rounded-2xl p-4 mb-4">
                <p className="text-[#64748B] text-xs leading-relaxed">
                  🔒 Under GDPR, you can download your data, update consent, or delete your account at any time from Settings → Privacy Centre.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="px-5 pb-8">
        <button
          onClick={() => {
            if (step < 2) setStep(step + 1);
            else if (userType) onComplete(userType, name.trim());
          }}
          disabled={
            (step === 0 && !canProceedStep0) ||
            (step === 1 && !canProceedStep1) ||
            (step === 2 && !canProceedStep2)
          }
          className="w-full bg-[#0A66FF] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 text-[15px] shadow-lg shadow-[#0A66FF]/30 disabled:opacity-40 disabled:shadow-none active:scale-[0.98] transition-all"
        >
          {step < 2 ? "Continue" : "Create Account"}
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
