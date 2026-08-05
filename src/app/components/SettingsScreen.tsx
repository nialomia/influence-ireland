import { useState } from "react";
import { ArrowLeft, ChevronRight, Shield, Bell, Lock, CreditCard, HelpCircle, FileText, Download, Trash2, Eye, ToggleRight, User, LogOut } from "lucide-react";

interface SettingsScreenProps {
  userName: string;
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

type SubScreen = "main" | "privacy" | "notifications" | "security" | "account";

export function SettingsScreen({ userName, onBack, onNavigate }: SettingsScreenProps) {
  const [subScreen, setSubScreen] = useState<SubScreen>("main");
  const [notifs, setNotifs] = useState({ campaigns: true, messages: true, payments: true, marketing: false });
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const toggleNotif = (key: keyof typeof notifs) => setNotifs((n) => ({ ...n, [key]: !n[key] }));

  if (subScreen === "privacy") {
    return (
      <div className="h-full flex flex-col bg-[#F8FAFC]">
        <div className="bg-white px-5 pt-5 pb-4 border-b border-black/5 flex items-center gap-3">
          <button onClick={() => setSubScreen("main")} className="w-9 h-9 rounded-full bg-[#F1F5F9] flex items-center justify-center">
            <ArrowLeft size={18} className="text-[#111827]" />
          </button>
          <h2 className="text-[#111827] text-xl font-bold">Privacy Centre</h2>
        </div>
        <div className="flex-1 overflow-y-auto pb-8">
          {/* GDPR banner */}
          <div className="mx-4 mt-4 bg-gradient-to-r from-[#0A66FF] to-[#6B46FF] rounded-2xl p-4 mb-4">
            <div className="flex items-center gap-2 mb-1">
              <Shield size={16} className="text-white" />
              <p className="text-white font-bold text-sm">GDPR Protected</p>
            </div>
            <p className="text-white/80 text-xs leading-relaxed">Your data is fully protected under the EU General Data Protection Regulation. You have full control over how your data is used.</p>
          </div>

          <div className="px-4 space-y-3">
            {[
              { icon: Download, label: "Download my data", desc: "Get a copy of all your personal data", color: "#0A66FF", bg: "#EFF6FF" },
              { icon: Eye, label: "Data usage transparency", desc: "See exactly what data we collect and why", color: "#6B46FF", bg: "#F5F3FF" },
              { icon: ToggleRight, label: "Manage consent", desc: "Update your marketing and cookie preferences", color: "#22C55E", bg: "#F0FDF4" },
              { icon: FileText, label: "Cookie settings", desc: "Control which cookies are active", color: "#F59E0B", bg: "#FFFBEB" },
            ].map(({ icon: Icon, label, desc, color, bg }) => (
              <button key={label} className="w-full text-left bg-white rounded-2xl p-4 border border-black/5 shadow-sm flex items-center gap-3 active:scale-[0.99] transition-all">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: bg }}>
                  <Icon size={18} style={{ color }} />
                </div>
                <div className="flex-1">
                  <p className="text-[#111827] font-bold text-sm">{label}</p>
                  <p className="text-[#64748B] text-xs mt-0.5">{desc}</p>
                </div>
                <ChevronRight size={16} className="text-[#94A3B8]" />
              </button>
            ))}

            <div className="bg-[#F8FAFC] rounded-2xl p-4 border border-black/5">
              <p className="text-[#111827] font-bold text-sm mb-1">Data Retention</p>
              <p className="text-[#64748B] text-xs leading-relaxed">Account data: retained while your account is active. Messages: 3 years. Analytics data: 13 months. You can request deletion at any time.</p>
            </div>

            {!showDeleteConfirm ? (
              <button onClick={() => setShowDeleteConfirm(true)} className="w-full text-left bg-[#FEF2F2] rounded-2xl p-4 border border-[#FCA5A5]/30 flex items-center gap-3">
                <div className="w-10 h-10 bg-[#FEE2E2] rounded-xl flex items-center justify-center">
                  <Trash2 size={18} className="text-[#EF4444]" />
                </div>
                <div>
                  <p className="text-[#EF4444] font-bold text-sm">Delete my account</p>
                  <p className="text-[#64748B] text-xs mt-0.5">Permanently remove all your data</p>
                </div>
              </button>
            ) : (
              <div className="bg-[#FEF2F2] rounded-2xl p-4 border border-[#FCA5A5]/30">
                <p className="text-[#111827] font-bold text-sm mb-1">Are you sure?</p>
                <p className="text-[#64748B] text-xs mb-3">This will permanently delete your account and all associated data. This cannot be undone.</p>
                <div className="flex gap-2">
                  <button onClick={() => setShowDeleteConfirm(false)} className="flex-1 py-2 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-[#111827]">Cancel</button>
                  <button className="flex-1 py-2 bg-[#EF4444] rounded-xl text-sm font-semibold text-white">Delete Account</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (subScreen === "notifications") {
    return (
      <div className="h-full flex flex-col bg-[#F8FAFC]">
        <div className="bg-white px-5 pt-5 pb-4 border-b border-black/5 flex items-center gap-3">
          <button onClick={() => setSubScreen("main")} className="w-9 h-9 rounded-full bg-[#F1F5F9] flex items-center justify-center">
            <ArrowLeft size={18} className="text-[#111827]" />
          </button>
          <h2 className="text-[#111827] text-xl font-bold">Notifications</h2>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 pb-8">
          {[
            { key: "campaigns" as const, label: "Campaign updates", desc: "New invites, application status changes, deadlines" },
            { key: "messages" as const, label: "Messages", desc: "New messages from brands or creators" },
            { key: "payments" as const, label: "Payments", desc: "Payment confirmations and earnings updates" },
            { key: "marketing" as const, label: "Marketing emails", desc: "Tips, platform news, and featured opportunities (optional)" },
          ].map(({ key, label, desc }) => (
            <div key={key} className="bg-white rounded-2xl p-4 border border-black/5 shadow-sm flex items-center justify-between">
              <div className="flex-1">
                <p className="text-[#111827] font-bold text-sm">{label}</p>
                <p className="text-[#64748B] text-xs mt-0.5">{desc}</p>
              </div>
              <button
                onClick={() => toggleNotif(key)}
                className={`w-12 h-6 rounded-full transition-all relative ${notifs[key] ? "bg-[#0A66FF]" : "bg-gray-200"}`}
              >
                <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${notifs[key] ? "left-6" : "left-0.5"}`} />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const sections = [
    {
      title: "Account",
      items: [
        { icon: User, label: "Profile settings", desc: "Edit your name, bio, location", action: () => {} },
        { icon: Shield, label: "Verified badge", desc: "Apply for creator verification", action: () => {} },
      ],
    },
    {
      title: "Privacy & Security",
      items: [
        { icon: Lock, label: "Privacy Centre", desc: "GDPR, data rights, cookies", action: () => setSubScreen("privacy") },
        { icon: Shield, label: "Two-factor authentication", desc: "Add an extra layer of security", action: () => {} },
      ],
    },
    {
      title: "Preferences",
      items: [
        { icon: Bell, label: "Notifications", desc: "Control what you hear about", action: () => setSubScreen("notifications") },
        { icon: CreditCard, label: "Billing & Payments", desc: "Bank account, payment history", action: () => {} },
      ],
    },
    {
      title: "Support & Legal",
      items: [
        { icon: HelpCircle, label: "Help Centre", desc: "FAQs, contact support, report abuse", action: () => {} },
        { icon: FileText, label: "Terms & Privacy Policy", desc: "Legal documents and policies", action: () => {} },
      ],
    },
  ];

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
      <div className="bg-white px-5 pt-5 pb-4 border-b border-black/5 flex items-center gap-3">
        <button onClick={onBack} className="w-9 h-9 rounded-full bg-[#F1F5F9] flex items-center justify-center">
          <ArrowLeft size={18} className="text-[#111827]" />
        </button>
        <h2 className="text-[#111827] text-xl font-bold">Settings</h2>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        {/* Profile summary */}
        <div className="mx-4 mt-4 bg-white rounded-2xl p-4 border border-black/5 shadow-sm flex items-center gap-3 mb-4">
          <img
            src="https://images.unsplash.com/photo-1603217041431-9a99375beab0?w=100&h=100&fit=crop&auto=format"
            alt={userName || "Aoife Kelly"}
            className="w-14 h-14 rounded-2xl object-cover"
          />
          <div>
            <p className="text-[#111827] font-bold">{userName || "Aoife Kelly"}</p>
            <p className="text-[#64748B] text-sm">aoife@example.ie</p>
            <span className="inline-flex items-center gap-1 bg-[#EFF6FF] text-[#0A66FF] text-[10px] font-bold px-2 py-0.5 rounded-full mt-1">
              ✓ Verified Creator
            </span>
          </div>
        </div>

        <div className="px-4 space-y-4">
          {sections.map((section) => (
            <div key={section.title}>
              <p className="text-[#64748B] text-xs font-semibold uppercase tracking-wider mb-2 ml-1">{section.title}</p>
              <div className="space-y-1">
                {section.items.map(({ icon: Icon, label, desc, action }) => (
                  <button
                    key={label}
                    onClick={action}
                    className="w-full text-left bg-white rounded-2xl px-4 py-3.5 border border-black/5 shadow-sm flex items-center gap-3 active:scale-[0.99] transition-all"
                  >
                    <div className="w-9 h-9 bg-[#F1F5F9] rounded-xl flex items-center justify-center">
                      <Icon size={16} className="text-[#64748B]" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[#111827] font-semibold text-sm">{label}</p>
                      <p className="text-[#64748B] text-xs">{desc}</p>
                    </div>
                    <ChevronRight size={16} className="text-[#94A3B8]" />
                  </button>
                ))}
              </div>
            </div>
          ))}

          <button className="w-full bg-[#FEF2F2] rounded-2xl px-4 py-4 flex items-center gap-3 mt-2 border border-[#FCA5A5]/30">
            <div className="w-9 h-9 bg-[#FEE2E2] rounded-xl flex items-center justify-center">
              <LogOut size={16} className="text-[#EF4444]" />
            </div>
            <span className="text-[#EF4444] font-semibold text-sm">Sign out</span>
          </button>
        </div>
      </div>
    </div>
  );
}
