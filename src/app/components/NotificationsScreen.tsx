import { Bell, MessageCircle, Briefcase, CreditCard, CheckCircle, ArrowLeft } from "lucide-react";

interface NotificationsScreenProps {
  onBack: () => void;
}

const notifications = [
  {
    id: 1,
    type: "message",
    icon: MessageCircle,
    iconBg: "#EFF6FF",
    iconColor: "#0A66FF",
    title: "New message from Ballygowan Water",
    desc: "We loved your proposal! Can we schedule a quick call?",
    time: "2 minutes ago",
    unread: true,
    isToday: true,
  },
  {
    id: 2,
    type: "campaign",
    icon: Briefcase,
    iconBg: "#F5F3FF",
    iconColor: "#6B46FF",
    title: "Campaign invite — Avoca Autumn",
    desc: "Avoca has invited you to apply for their Autumn 2026 campaign.",
    time: "1 hour ago",
    unread: true,
    isToday: true,
  },
  {
    id: 3,
    type: "payment",
    icon: CreditCard,
    iconBg: "#F0FDF4",
    iconColor: "#22C55E",
    title: "Payment received — €420",
    desc: "Bulmers Ireland has released your payment for the Summer Vibes campaign.",
    time: "3 hours ago",
    unread: true,
    isToday: true,
  },
  {
    id: 4,
    type: "campaign",
    icon: CheckCircle,
    iconBg: "#FFFBEB",
    iconColor: "#F59E0B",
    title: "Application accepted!",
    desc: "Brennan's Bread accepted your application. Check your messages to get started.",
    time: "Yesterday",
    unread: false,
    isToday: false,
  },
  {
    id: 5,
    type: "message",
    icon: MessageCircle,
    iconBg: "#EFF6FF",
    iconColor: "#0A66FF",
    title: "New message from Brown Thomas",
    desc: "Thanks for sending over your media kit! We'll review and be in touch.",
    time: "Yesterday",
    unread: false,
    isToday: false,
  },
  {
    id: 6,
    type: "campaign",
    icon: Bell,
    iconBg: "#FEF2F2",
    iconColor: "#EF4444",
    title: "Campaign deadline approaching",
    desc: "Your Brennan's Bread content is due in 2 days. Don't miss the deadline.",
    time: "2 days ago",
    unread: false,
    isToday: false,
  },
];

export function NotificationsScreen({ onBack }: NotificationsScreenProps) {
  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
      <div className="bg-white px-5 pt-5 pb-4 border-b border-black/5">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-full bg-[#F1F5F9] flex items-center justify-center"
          >
            <ArrowLeft size={18} className="text-[#111827]" />
          </button>
          <div className="flex-1">
            <h2 className="text-[#111827] text-xl font-bold">Notifications</h2>
          </div>
          {unreadCount > 0 && (
            <span className="bg-[#0A66FF] text-white text-xs font-bold px-2.5 py-1 rounded-full">
              {unreadCount} new
            </span>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        {/* Today section */}
        <div className="px-5 pt-4 pb-2">
          <p className="text-[#64748B] text-xs font-semibold uppercase tracking-wider">Today</p>
        </div>

        {notifications.filter((n) => n.isToday).map((n) => {
          const Icon = n.icon;
          return (
            <div
              key={n.id}
              className={`px-5 py-4 border-b border-black/5 flex items-start gap-3 ${n.unread ? "bg-[#EFF6FF]/50" : ""}`}
            >
              <div
                className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: n.iconBg }}
              >
                <Icon size={18} style={{ color: n.iconColor }} />
              </div>
              <div className="flex-1">
                <p className={`text-sm ${n.unread ? "font-bold text-[#111827]" : "font-semibold text-[#374151]"}`}>
                  {n.title}
                </p>
                <p className="text-[#64748B] text-xs mt-0.5 leading-relaxed">{n.desc}</p>
                <p className="text-[#94A3B8] text-[10px] mt-1">{n.time}</p>
              </div>
              {n.unread && (
                <div className="w-2 h-2 bg-[#0A66FF] rounded-full mt-2 flex-shrink-0" />
              )}
            </div>
          );
        })}

        {/* Earlier section */}
        <div className="px-5 pt-4 pb-2">
          <p className="text-[#64748B] text-xs font-semibold uppercase tracking-wider">Earlier</p>
        </div>

        {notifications.filter((n) => !n.isToday).map((n) => {
          const Icon = n.icon;
          return (
            <div
              key={n.id}
              className="px-5 py-4 border-b border-black/5 flex items-start gap-3"
            >
              <div
                className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: n.iconBg }}
              >
                <Icon size={18} style={{ color: n.iconColor }} />
              </div>
              <div className="flex-1">
                <p className="text-[#374151] text-sm font-semibold">{n.title}</p>
                <p className="text-[#64748B] text-xs mt-0.5 leading-relaxed">{n.desc}</p>
                <p className="text-[#94A3B8] text-[10px] mt-1">{n.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
