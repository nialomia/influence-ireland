import { motion } from "motion/react";
import { Shield, Star, Users } from "lucide-react";

interface SplashScreenProps {
  onSignUp: () => void;
  onLogin: () => void;
}

export function SplashScreen({ onSignUp, onLogin }: SplashScreenProps) {
  return (
    <div className="relative h-full overflow-hidden bg-[#0A1628]">
      <img
        src="https://images.unsplash.com/photo-1759393852314-59dc00faeed3?w=390&h=844&fit=crop&auto=format"
        alt="Irish content creator filming"
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A66FF]/40 via-black/20 to-black/85" />

      <div className="relative h-full flex flex-col px-6 pb-8 pt-14">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2.5"
        >
          <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-[#0A66FF] font-black text-base leading-none">II</span>
          </div>
          <div>
            <p className="text-white font-bold text-lg leading-none">Influence Ireland</p>
            <p className="text-white/60 text-[10px] tracking-widest uppercase mt-0.5">Creator Marketplace</p>
          </div>
        </motion.div>

        <div className="flex-1" />

        {/* Bottom content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="mb-2">
            <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs px-3 py-1.5 rounded-full">
              Built for Ireland
            </span>
          </div>
          <h1 className="text-white text-[32px] font-bold leading-[1.2] mb-3">
            Connecting Irish Creators & Brands Directly
          </h1>
          <p className="text-white/70 text-sm leading-relaxed mb-8">
            No agencies. No middlemen. Authentic Irish collaborations that drive real results.
          </p>

          <div className="flex items-center gap-3 mb-6">
            {[
              { icon: Shield, label: "GDPR Compliant" },
              { icon: Users, label: "500+ Creators" },
              { icon: Star, label: "200+ Brands" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm rounded-xl px-2.5 py-1.5">
                <Icon size={11} className="text-white/80" />
                <span className="text-white/80 text-[10px] font-medium">{label}</span>
              </div>
            ))}
          </div>

          <button
            onClick={onSignUp}
            className="w-full bg-white text-[#0A66FF] font-bold py-4 rounded-2xl mb-3 text-[15px] shadow-xl active:scale-[0.98] transition-all"
          >
            Get Started — It's Free
          </button>
          <button
            onClick={onLogin}
            className="w-full bg-white/10 backdrop-blur-sm text-white font-semibold py-4 rounded-2xl border border-white/25 text-[15px] active:scale-[0.98] transition-all"
          >
            Log In
          </button>
        </motion.div>
      </div>
    </div>
  );
}
