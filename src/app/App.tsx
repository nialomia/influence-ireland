import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Home, Compass, MessageCircle, BarChart2, User } from "lucide-react";
import { SplashScreen } from "./components/SplashScreen";
import { OnboardingFlow } from "./components/OnboardingFlow";
import { RegistrationFlow } from "./components/RegistrationFlow";
import { InfluencerDashboard } from "./components/InfluencerDashboard";
import { BrandDashboard } from "./components/BrandDashboard";
import { DiscoverCampaigns } from "./components/DiscoverCampaigns";
import { DiscoverInfluencers } from "./components/DiscoverInfluencers";
import { MessagesScreen } from "./components/MessagesScreen";
import { AnalyticsScreen } from "./components/AnalyticsScreen";
import { NotificationsScreen } from "./components/NotificationsScreen";
import { SettingsScreen } from "./components/SettingsScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { CampaignDetail } from "./components/CampaignDetail";
import { InfluencerDetail } from "./components/InfluencerDetail";
import { CreateCampaign } from "./components/CreateCampaign";

type UserType = "influencer" | "brand" | null;
type Screen =
  | "splash"
  | "onboarding"
  | "register"
  | "influencer-home"
  | "influencer-discover"
  | "influencer-messages"
  | "influencer-profile"
  | "brand-home"
  | "brand-discover"
  | "brand-messages"
  | "brand-analytics"
  | "campaign-detail"
  | "influencer-detail"
  | "create-campaign"
  | "notifications"
  | "settings"
  | "discover-campaigns"
  | "discover-influencers"
  | "messages"
  | "analytics";

const StatusBar = ({ dark }: { dark?: boolean }) => (
  <div className={`flex items-center justify-between px-6 pt-2 pb-1 text-xs font-semibold ${dark ? "text-white" : "text-[#111827]"}`}>
    <span>9:41</span>
    <div className="w-24 h-4 bg-black rounded-full mx-auto absolute left-1/2 -translate-x-1/2" />
    <div className="flex items-center gap-1.5">
      <svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor">
        <rect x="0" y="4" width="3" height="6" rx="1" />
        <rect x="4.5" y="2.5" width="3" height="7.5" rx="1" />
        <rect x="9" y="0.5" width="3" height="9.5" rx="1" />
        <rect x="13.5" y="0" width="2.5" height="10" rx="1" opacity="0.3" />
      </svg>
      <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor">
        <path d="M7 2.5C9.2 2.5 11.2 3.4 12.6 4.9L14 3.3C12.1 1.2 9.7 0 7 0S1.9 1.2 0 3.3L1.4 4.9C2.8 3.4 4.8 2.5 7 2.5Z" />
        <path d="M7 5.5C8.4 5.5 9.7 6.1 10.6 7.1L12 5.5C10.6 4 9 3 7 3S3.4 4 2 5.5L3.4 7.1C4.3 6.1 5.6 5.5 7 5.5Z" />
        <circle cx="7" cy="9" r="1.5" />
      </svg>
      <div className="flex items-center gap-0.5">
        <div className="w-6 h-3 bg-current rounded-sm relative opacity-80">
          <div className="absolute inset-0.5 bg-current rounded-[1px]" style={{ right: "30%" }} />
          <div className="absolute right-[-2px] top-1/2 -translate-y-1/2 w-[2px] h-1.5 bg-current rounded-r-sm opacity-60" />
        </div>
      </div>
    </div>
  </div>
);

interface BottomNavProps {
  userType: UserType;
  screen: Screen;
  onNavigate: (s: Screen) => void;
}

function BottomNav({ userType, screen, onNavigate }: BottomNavProps) {
  const influencerTabs = [
    { id: "influencer-home" as Screen, icon: Home, label: "Home" },
    { id: "discover-campaigns" as Screen, icon: Compass, label: "Discover" },
    { id: "messages" as Screen, icon: MessageCircle, label: "Messages" },
    { id: "influencer-profile" as Screen, icon: User, label: "Profile" },
  ];

  const brandTabs = [
    { id: "brand-home" as Screen, icon: Home, label: "Home" },
    { id: "discover-influencers" as Screen, icon: Compass, label: "Creators" },
    { id: "messages" as Screen, icon: MessageCircle, label: "Messages" },
    { id: "analytics" as Screen, icon: BarChart2, label: "Analytics" },
  ];

  const tabs = userType === "brand" ? brandTabs : influencerTabs;

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-black/5 pb-2">
      <div className="flex">
        {tabs.map(({ id, icon: Icon, label }) => {
          const active = screen === id || (id === "messages" && screen === "influencer-messages") || (id === "messages" && screen === "brand-messages");
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className="flex-1 flex flex-col items-center pt-2.5 pb-1 gap-1 transition-all"
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${active ? "bg-[#EFF6FF]" : ""}`}>
                <Icon size={20} className={active ? "text-[#0A66FF]" : "text-[#94A3B8]"} strokeWidth={active ? 2.5 : 2} />
              </div>
              <span className={`text-[10px] font-semibold transition-all ${active ? "text-[#0A66FF]" : "text-[#94A3B8]"}`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("splash");
  const [userType, setUserType] = useState<UserType>(null);
  const [userName, setUserName] = useState("");

  const navigate = (s: Screen) => setScreen(s);

  const handleRegisterComplete = (type: "influencer" | "brand", name: string) => {
    setUserType(type);
    setUserName(name);
    navigate(type === "influencer" ? "influencer-home" : "brand-home");
  };

  const isAuthScreen = screen === "splash" || screen === "onboarding" || screen === "register";
  const isFullscreen = screen === "campaign-detail" || screen === "influencer-detail" || screen === "create-campaign" || screen === "notifications" || screen === "settings";

  const showBottomNav = !isAuthScreen && !isFullscreen;

  const darkStatusBar =
    screen === "splash" ||
    screen === "influencer-home" ||
    screen === "brand-home";

  const renderScreen = () => {
    switch (screen) {
      case "splash":
        return <SplashScreen onSignUp={() => navigate("onboarding")} onLogin={() => navigate("onboarding")} />;
      case "onboarding":
        return <OnboardingFlow onComplete={() => navigate("register")} />;
      case "register":
        return <RegistrationFlow onComplete={handleRegisterComplete} />;
      case "influencer-home":
        return (
          <InfluencerDashboard
            userName={userName}
            onNavigate={(s) => {
              if (s === "notifications") navigate("notifications");
              else if (s === "discover-campaigns") navigate("discover-campaigns");
              else if (s === "campaign-detail") navigate("campaign-detail");
              else navigate(s as Screen);
            }}
          />
        );
      case "brand-home":
        return (
          <BrandDashboard
            userName={userName}
            onNavigate={(s) => {
              if (s === "notifications") navigate("notifications");
              else if (s === "create-campaign") navigate("create-campaign");
              else if (s === "discover-influencers") navigate("discover-influencers");
              else if (s === "influencer-detail") navigate("influencer-detail");
              else if (s === "brand-analytics") navigate("analytics");
              else navigate(s as Screen);
            }}
          />
        );
      case "discover-campaigns":
        return (
          <DiscoverCampaigns
            onNavigate={(s) => {
              if (s === "campaign-detail") navigate("campaign-detail");
              else navigate(s as Screen);
            }}
          />
        );
      case "discover-influencers":
        return (
          <DiscoverInfluencers
            onNavigate={(s) => {
              if (s === "influencer-detail") navigate("influencer-detail");
              else navigate(s as Screen);
            }}
          />
        );
      case "messages":
        return <MessagesScreen onNavigate={navigate} />;
      case "analytics":
        return <AnalyticsScreen onNavigate={navigate} userType={userType || "influencer"} />;
      case "influencer-profile":
        return <ProfileScreen userName={userName} onNavigate={(s) => { if (s === "settings") navigate("settings"); }} />;
      case "campaign-detail":
        return <CampaignDetail onBack={() => navigate(userType === "brand" ? "brand-home" : "influencer-home")} />;
      case "influencer-detail":
        return (
          <InfluencerDetail
            onBack={() => navigate(userType === "brand" ? "discover-influencers" : "brand-home")}
            onNavigate={(s) => { if (s === "messages") navigate("messages"); }}
          />
        );
      case "create-campaign":
        return <CreateCampaign onBack={() => navigate("brand-home")} />;
      case "notifications":
        return (
          <NotificationsScreen
            onBack={() => navigate(userType === "brand" ? "brand-home" : "influencer-home")}
          />
        );
      case "settings":
        return (
          <SettingsScreen
            userName={userName}
            onBack={() => navigate(userType === "brand" ? "brand-home" : "influencer-profile")}
            onNavigate={navigate}
          />
        );
      default:
        return <SplashScreen onSignUp={() => navigate("onboarding")} onLogin={() => navigate("onboarding")} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-violet-950 flex items-center justify-center p-4 sm:p-8">
      {/* Desktop label */}
      <div className="hidden sm:block absolute top-6 left-1/2 -translate-x-1/2">
        <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
          <div className="w-5 h-5 bg-white rounded-md flex items-center justify-center">
            <span className="text-[#0A66FF] font-black text-[8px]">II</span>
          </div>
          <span className="text-white font-semibold text-sm">Influence Ireland</span>
          <span className="text-white/50 text-xs">· Mobile App Prototype</span>
        </div>
      </div>

      {/* Phone frame */}
      <div
        className="relative flex-shrink-0"
        style={{ width: 390, height: 844 }}
      >
        {/* Outer casing */}
        <div className="absolute inset-0 bg-gray-900 rounded-[52px] shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_50px_100px_rgba(0,0,0,0.7)]" />
        {/* Inner screen */}
        <div className="absolute inset-[3px] bg-[#111] rounded-[50px] overflow-hidden">
          {/* Dynamic island */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-full z-50 flex items-center justify-center gap-3">
            <div className="w-2 h-2 bg-[#222] rounded-full" />
            <div className="w-3 h-3 bg-[#222] rounded-full" />
          </div>

          {/* Status bar */}
          <div className={`absolute top-0 left-0 right-0 z-40 pt-1.5 ${darkStatusBar ? "text-white" : "text-[#111827]"}`}>
            <StatusBar dark={darkStatusBar} />
          </div>

          {/* App content */}
          <div className="absolute inset-0 pt-11 bg-[#F8FAFC] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={screen}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                {renderScreen()}
              </motion.div>
            </AnimatePresence>

            {showBottomNav && (
              <BottomNav userType={userType} screen={screen} onNavigate={navigate} />
            )}
          </div>
        </div>
      </div>

      {/* Screen selector (demo helper) */}
      <div className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 gap-2 flex-wrap justify-center max-w-2xl">
        {userType && (
          <>
            <button
              onClick={() => setUserType(null)}
              className="bg-white/10 hover:bg-white/20 text-white text-xs px-3 py-1.5 rounded-full border border-white/20 transition-colors"
            >
              ← Back to Splash
            </button>
            {userType === "influencer" ? (
              <>
                {(["influencer-home", "discover-campaigns", "campaign-detail", "messages", "analytics", "influencer-profile", "settings"] as Screen[]).map((s) => (
                  <button key={s} onClick={() => navigate(s)} className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${screen === s ? "bg-white text-[#111827] border-white" : "bg-white/10 hover:bg-white/20 text-white border-white/20"}`}>
                    {s.replace("influencer-", "").replace("-", " ")}
                  </button>
                ))}
              </>
            ) : (
              <>
                {(["brand-home", "discover-influencers", "influencer-detail", "create-campaign", "messages", "analytics", "settings"] as Screen[]).map((s) => (
                  <button key={s} onClick={() => navigate(s)} className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${screen === s ? "bg-white text-[#111827] border-white" : "bg-white/10 hover:bg-white/20 text-white border-white/20"}`}>
                    {s.replace("brand-", "").replace("-", " ")}
                  </button>
                ))}
              </>
            )}
          </>
        )}
        {!userType && (
          <div className="flex gap-2">
            <button onClick={() => { setUserType("influencer"); navigate("influencer-home"); }} className="bg-[#0A66FF] text-white text-xs px-4 py-2 rounded-full font-semibold">
              → Influencer Demo
            </button>
            <button onClick={() => { setUserType("brand"); navigate("brand-home"); }} className="bg-[#6B46FF] text-white text-xs px-4 py-2 rounded-full font-semibold">
              → Brand Demo
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
