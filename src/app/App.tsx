import { useState, useRef, useEffect } from "react";
import {
  MessageSquare,
  Calendar,
  Settings,
  Send,
  Edit3,
  Sparkles,
  Instagram,
  Linkedin,
  Facebook,
  ChevronRight,
  Bot,
  Target,
  TrendingUp,
  Users,
  Lightbulb,
  BarChart2,
  BookmarkCheck,
  Bookmark,
  CheckCircle2,
  Clock,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Platform = "Instagram" | "LinkedIn" | "Facebook";
type PostType = "Educational" | "Testimonial" | "Market Update" | "Engagement" | "Personal Brand";

interface CalendarPost {
  date: string;
  day: string;
  platform: Platform;
  type: PostType;
  caption: string;
  hashtags: string[];
  bestTime: string;
}

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  calendarData?: CalendarPost[];
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const CALENDAR_DATA: CalendarPost[] = [
  {
    date: "Aug 4",
    day: "Mon",
    platform: "LinkedIn",
    type: "Educational",
    caption: "Did you know? First-time homebuyers can qualify for down payments as low as 3.5% with an FHA loan. Here's a quick breakdown of what that means for your monthly payment on a $450K home in today's market.",
    hashtags: ["#MortgageTips", "#FirstTimeHomeBuyer", "#FHALoan", "#HomeOwnership"],
    bestTime: "8:00 AM",
  },
  {
    date: "Aug 5",
    day: "Tue",
    platform: "Instagram",
    type: "Market Update",
    caption: "📊 Weekly Rate Watch: 30-year fixed rates dipped slightly this week. If you've been waiting to lock in, now might be the moment. DM me for a personalized rate quote — no credit pull needed.",
    hashtags: ["#MortgageRates", "#RealEstate", "#HomeLoan", "#LoanOfficer"],
    bestTime: "12:00 PM",
  },
  {
    date: "Aug 6",
    day: "Wed",
    platform: "Facebook",
    type: "Engagement",
    caption: "Quick poll for my community: What's the #1 thing holding you back from buying a home right now? A) Down payment  B) Credit score  C) Finding the right property  D) Just exploring options. Drop your answer below — I read every comment!",
    hashtags: ["#HomeBuyingJourney", "#AskJoseph", "#MortgageBroker"],
    bestTime: "6:00 PM",
  },
  {
    date: "Aug 7",
    day: "Thu",
    platform: "LinkedIn",
    type: "Personal Brand",
    caption: "3 years ago I helped a nurse practitioner close on her first home after two declined applications elsewhere. She'd been told her debt-to-income ratio was \"too high.\" We found a path. Closed in 28 days. That's why I do this work.",
    hashtags: ["#MortgageBroker", "#ClientSuccess", "#HomeOwnership", "#RealEstateJourney"],
    bestTime: "9:00 AM",
  },
  {
    date: "Aug 8",
    day: "Fri",
    platform: "Instagram",
    type: "Educational",
    caption: "Pre-approval vs. Pre-qualification — they're NOT the same thing 🚨 Swipe to see exactly what each means and which one sellers actually want to see. Save this post before your next offer!",
    hashtags: ["#PreApproval", "#HomeBuying101", "#MortgageTips", "#RealEstateTips"],
    bestTime: "11:00 AM",
  },
  {
    date: "Aug 11",
    day: "Mon",
    platform: "Facebook",
    type: "Testimonial",
    caption: "\"Joseph made what felt impossible feel easy. We closed on our dream home in just 3 weeks.\" — The Martinez Family 🏡 If you're ready to start your story, let's talk. Link in bio.",
    hashtags: ["#ClientLove", "#TestimonialTuesday", "#MortgageBroker", "#HomeLoan"],
    bestTime: "10:00 AM",
  },
  {
    date: "Aug 12",
    day: "Tue",
    platform: "LinkedIn",
    type: "Market Update",
    caption: "Housing inventory in the metro area is up 14% YoY — the best buying conditions we've seen since 2021. For buyers who've been sitting on the sidelines, the window is opening. Here's what the data actually means for affordability.",
    hashtags: ["#HousingMarket", "#RealEstateData", "#MortgageIntelligence", "#HomeAffordability"],
    bestTime: "7:30 AM",
  },
  {
    date: "Aug 13",
    day: "Wed",
    platform: "Instagram",
    type: "Engagement",
    caption: "Name something that surprised you about the home-buying process 👇 I'll start: most people don't know closing costs are often negotiable. What's yours?",
    hashtags: ["#HomeBuying", "#RealTalk", "#MortgageConversations", "#LoanOfficer"],
    bestTime: "5:30 PM",
  },
];

const SUGGESTED_PROMPTS = [
  "Create a 2-week social media calendar for my mortgage brand",
  "Write a LinkedIn post about current interest rates",
  "Draft Instagram captions for first-time homebuyers",
  "Give me a content strategy for Facebook this month",
];

const PLATFORM_COLORS: Record<Platform, string> = {
  Instagram: "bg-pink-50 text-pink-700 border-pink-200",
  LinkedIn: "bg-blue-50 text-blue-700 border-blue-200",
  Facebook: "bg-indigo-50 text-indigo-700 border-indigo-200",
};

const PLATFORM_DOT: Record<Platform, string> = {
  Instagram: "bg-pink-400",
  LinkedIn: "bg-blue-500",
  Facebook: "bg-indigo-400",
};

const POST_TYPE_COLORS: Record<PostType, string> = {
  Educational: "bg-emerald-50 text-emerald-700",
  Testimonial: "bg-amber-50 text-amber-700",
  "Market Update": "bg-sky-50 text-sky-700",
  Engagement: "bg-violet-50 text-violet-700",
  "Personal Brand": "bg-orange-50 text-orange-700",
};

const PlatformIcon = ({ platform, size = 13 }: { platform: Platform; size?: number }) => {
  if (platform === "Instagram") return <Instagram size={size} />;
  if (platform === "LinkedIn") return <Linkedin size={size} />;
  return <Facebook size={size} />;
};

// ─── Social Calendar ──────────────────────────────────────────────────────────

function SocialCalendar({
  posts,
  onSave,
  isSaved,
}: {
  posts: CalendarPost[];
  onSave?: (posts: CalendarPost[]) => void;
  isSaved?: boolean;
}) {
  const [justSaved, setJustSaved] = useState(false);

  const handleSave = () => {
    if (!onSave || isSaved) return;
    onSave(posts);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2500);
  };

  return (
    <div className="mt-1 space-y-4">
      {/* Header row with save button */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
            <Calendar size={14} className="text-primary" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">2-Week Social Media Calendar</p>
            <p className="text-xs text-muted-foreground">August 4–13, 2025 · 8 scheduled posts</p>
          </div>
        </div>

        {onSave && (
          <button
            onClick={handleSave}
            disabled={isSaved}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-200 ${
              isSaved || justSaved
                ? "bg-emerald-50 text-emerald-700 border-emerald-200 cursor-default"
                : "bg-primary text-white border-primary hover:bg-blue-700 active:scale-95"
            }`}
          >
            {isSaved || justSaved ? (
              <>
                <CheckCircle2 size={13} />
                Saved to Calendar
              </>
            ) : (
              <>
                <Bookmark size={13} />
                Save to Calendar
              </>
            )}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3">
        {posts.map((post, i) => (
          <div
            key={i}
            className="rounded-xl border border-border bg-card overflow-hidden hover:shadow-sm transition-shadow duration-200"
          >
            <div className="flex items-center gap-3 px-4 py-2.5 border-b border-border bg-muted/40">
              <div className="text-center min-w-[36px]">
                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">{post.day}</p>
                <p className="text-sm font-bold text-foreground leading-tight">{post.date.split(" ")[1]}</p>
              </div>
              <div className="h-8 w-px bg-border" />
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border ${PLATFORM_COLORS[post.platform]}`}>
                <PlatformIcon platform={post.platform} />
                {post.platform}
              </span>
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${POST_TYPE_COLORS[post.type]}`}>
                {post.type}
              </span>
              <span className="ml-auto text-[11px] text-muted-foreground font-medium flex items-center gap-1">
                <Clock size={11} /> {post.bestTime}
              </span>
            </div>
            <div className="px-4 py-3">
              <p className="text-sm text-foreground leading-relaxed">{post.caption}</p>
              <div className="mt-2 flex flex-wrap gap-1">
                {post.hashtags.map((tag, j) => (
                  <span key={j} className="text-[11px] text-primary font-medium">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-accent border border-secondary/40 px-4 py-3 flex gap-3 items-start mt-2">
        <Sparkles size={15} className="text-primary mt-0.5 shrink-0" />
        <div>
          <p className="text-xs font-semibold text-foreground mb-0.5">Strategy Notes</p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            This calendar balances educational content (35%), market updates (25%), engagement (25%), and social proof (15%). LinkedIn posts are timed for early morning professional browsing; Instagram for lunch and after-work peaks; Facebook for evening community engagement.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Content Strategy ─────────────────────────────────────────────────────────

function ContentStrategy({
  posts,
  onSave,
  isSaved,
}: {
  posts: CalendarPost[];
  onSave?: (posts: CalendarPost[]) => void;
  isSaved?: boolean;
}) {
  const pillars = [
    {
      icon: Lightbulb,
      color: "bg-amber-50 text-amber-700 border-amber-200",
      iconColor: "text-amber-600",
      label: "Educational",
      pct: "35%",
      desc: "Break down loan types, rate movements, and the buying process. Position Joseph as the knowledgeable guide.",
      examples: ["FHA vs Conventional", "What affects your rate", "Pre-approval checklist"],
    },
    {
      icon: TrendingUp,
      color: "bg-sky-50 text-sky-700 border-sky-200",
      iconColor: "text-sky-600",
      label: "Market Updates",
      pct: "25%",
      desc: "Weekly rate snapshots and local inventory data. Shows Joseph is watching the market so clients don't have to.",
      examples: ["Weekly rate watch", "Inventory trends", "Affordability index"],
    },
    {
      icon: Users,
      color: "bg-violet-50 text-violet-700 border-violet-200",
      iconColor: "text-violet-600",
      label: "Engagement",
      pct: "25%",
      desc: "Polls, questions, and conversation starters. Grows reach organically and surfaces buyer intent.",
      examples: ["Poll: biggest barrier?", "What surprised you?", "Name your city"],
    },
    {
      icon: Target,
      color: "bg-emerald-50 text-emerald-700 border-emerald-200",
      iconColor: "text-emerald-600",
      label: "Social Proof",
      pct: "15%",
      desc: "Client stories, testimonials, and personal brand moments. Builds trust where logic alone can't.",
      examples: ["Client close stories", "Before & after journey", "Why I do this work"],
    },
  ];

  const platforms = [
    {
      icon: Linkedin,
      name: "LinkedIn",
      color: "text-blue-700",
      bg: "bg-blue-50 border-blue-200",
      freq: "3× / week",
      time: "7:30–9:00 AM",
      audience: "Referral partners, real estate agents, professionals",
      tone: "Authoritative, data-led, story-driven",
    },
    {
      icon: Instagram,
      name: "Instagram",
      color: "text-pink-700",
      bg: "bg-pink-50 border-pink-200",
      freq: "3× / week",
      time: "11 AM & 5:30 PM",
      audience: "First-time buyers, 28–42, aspirational homeowners",
      tone: "Visual, relatable, educational with hooks",
    },
    {
      icon: Facebook,
      name: "Facebook",
      color: "text-indigo-700",
      bg: "bg-indigo-50 border-indigo-200",
      freq: "2× / week",
      time: "6:00–8:00 PM",
      audience: "Local community, move-up buyers, referrals",
      tone: "Conversational, community-first, trust-building",
    },
  ];

  return (
    <div className="space-y-5 mt-1">
      {/* Strategy header */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="px-5 py-4 border-b border-border bg-gradient-to-r from-accent to-white">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <BarChart2 size={17} className="text-primary" />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Content Strategy — Joseph's Mortgage Brand</p>
              <p className="text-xs text-muted-foreground mt-0.5">Goal: Build trust, demonstrate expertise, and generate inbound buyer leads across three platforms.</p>
            </div>
          </div>
        </div>

        {/* Pillars */}
        <div className="px-5 py-4">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-3">Content pillars</p>
          <div className="grid grid-cols-2 gap-3">
            {pillars.map(({ icon: Icon, color, iconColor, label, pct, desc, examples }) => (
              <div key={label} className={`rounded-xl border px-3.5 py-3 ${color}`}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <Icon size={13} className={iconColor} />
                    <span className="text-xs font-bold">{label}</span>
                  </div>
                  <span className="text-[11px] font-bold opacity-80">{pct}</span>
                </div>
                <p className="text-[11px] leading-relaxed opacity-80 mb-2">{desc}</p>
                <div className="flex flex-wrap gap-1">
                  {examples.map(ex => (
                    <span key={ex} className="text-[10px] bg-white/60 rounded-full px-2 py-0.5 font-medium">{ex}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Platform strategy */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="px-5 py-3.5 border-b border-border">
          <p className="text-xs font-bold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Platform breakdown</p>
        </div>
        <div className="divide-y divide-border">
          {platforms.map(({ icon: Icon, name, color, bg, freq, time, audience, tone }) => (
            <div key={name} className="px-5 py-3.5 flex gap-4 items-start">
              <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${bg}`}>
                <Icon size={15} className={color} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <span className={`text-xs font-bold ${color}`}>{name}</span>
                  <span className="text-[11px] text-muted-foreground bg-muted rounded-full px-2 py-0.5">{freq}</span>
                  <span className="text-[11px] text-muted-foreground flex items-center gap-1"><Clock size={10} /> {time}</span>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed"><span className="text-foreground font-medium">Audience:</span> {audience}</p>
                <p className="text-[11px] text-muted-foreground leading-relaxed"><span className="text-foreground font-medium">Tone:</span> {tone}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Calendar with save */}
      <SocialCalendar posts={posts} onSave={onSave} isSaved={isSaved} />
    </div>
  );
}

// ─── Chat Message ─────────────────────────────────────────────────────────────

function ChatMessage({
  message,
  onSave,
  savedMessageIds,
}: {
  message: Message;
  onSave: (posts: CalendarPost[], messageId: number) => void;
  savedMessageIds: Set<number>;
}) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[70%] bg-primary text-primary-foreground rounded-2xl rounded-tr-sm px-4 py-2.5">
          <p className="text-sm leading-relaxed">{message.content}</p>
        </div>
      </div>
    );
  }

  const isSaved = savedMessageIds.has(message.id);
  const handleSave = message.calendarData
    ? (posts: CalendarPost[]) => onSave(posts, message.id)
    : undefined;

  return (
    <div className="flex gap-3 items-start">
      <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
        <Bot size={16} className="text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        {message.content === "strategy" && message.calendarData ? (
          <ContentStrategy posts={message.calendarData} onSave={handleSave} isSaved={isSaved} />
        ) : message.content === "calendar" && message.calendarData ? (
          <SocialCalendar posts={message.calendarData} onSave={handleSave} isSaved={isSaved} />
        ) : (
          <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3">
            <p className="text-sm leading-relaxed text-foreground">{message.content}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Calendar View ─────────────────────────────────────────────────────────────

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

function CalendarView({ savedPosts }: { savedPosts: CalendarPost[] }) {
  if (savedPosts.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-8">
        <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
          <BookmarkCheck size={24} className="text-muted-foreground" />
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground mb-1">No posts saved yet</p>
          <p className="text-xs text-muted-foreground max-w-xs leading-relaxed">
            Go to Chat, ask the AI to generate a content calendar, then click <strong>Save to Calendar</strong> to add posts here.
          </p>
        </div>
      </div>
    );
  }

  // Group posts by week (first 4 = week 1, next 4 = week 2)
  const week1 = savedPosts.slice(0, 4);
  const week2 = savedPosts.slice(4, 8);

  const WeekGrid = ({ posts, label }: { posts: CalendarPost[]; label: string }) => (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-4">
        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{label}</p>
        <div className="flex-1 h-px bg-border" />
        <span className="text-[11px] text-muted-foreground">{posts[0]?.date} – {posts[posts.length - 1]?.date}</span>
      </div>
      <div className="grid grid-cols-5 gap-3">
        {WEEK_DAYS.map(day => {
          const post = posts.find(p => p.day === day);
          return (
            <div
              key={day}
              className={`rounded-2xl border min-h-[180px] flex flex-col overflow-hidden transition-shadow duration-200 ${
                post ? "bg-card border-border hover:shadow-md" : "bg-muted/30 border-dashed border-border/60"
              }`}
            >
              {/* Day header */}
              <div className={`px-3 py-2 border-b flex items-center justify-between ${post ? "border-border" : "border-transparent"}`}>
                <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wide">{day}</span>
                {post && (
                  <span className="text-[10px] font-medium text-muted-foreground">{post.date.split(" ")[1]} Aug</span>
                )}
              </div>

              {post ? (
                <div className="p-3 flex flex-col gap-2 flex-1">
                  {/* Platform + time */}
                  <div className="flex items-center gap-1.5">
                    <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-medium border ${PLATFORM_COLORS[post.platform]}`}>
                      <PlatformIcon platform={post.platform} size={10} />
                      {post.platform}
                    </span>
                  </div>

                  {/* Post type */}
                  <span className={`self-start inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium ${POST_TYPE_COLORS[post.type]}`}>
                    {post.type}
                  </span>

                  {/* Caption preview */}
                  <p className="text-[11px] text-foreground leading-relaxed line-clamp-4 flex-1">
                    {post.caption}
                  </p>

                  {/* Time */}
                  <div className="flex items-center gap-1 pt-1 border-t border-border/60 mt-auto">
                    <Clock size={10} className="text-muted-foreground" />
                    <span className="text-[10px] text-muted-foreground font-medium">{post.bestTime}</span>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <span className="text-[11px] text-muted-foreground/50">—</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="flex-1 overflow-y-auto px-8 py-6" style={{ scrollbarWidth: "none" }}>
      {/* Summary bar */}
      <div className="flex items-center gap-4 mb-8 p-4 rounded-2xl bg-card border border-border">
        <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
          <Calendar size={17} className="text-primary" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>August Content Calendar</p>
          <p className="text-xs text-muted-foreground mt-0.5">{savedPosts.length} posts scheduled · Aug 4–13, 2025</p>
        </div>
        <div className="flex items-center gap-3">
          {(["LinkedIn", "Instagram", "Facebook"] as Platform[]).map(p => {
            const count = savedPosts.filter(post => post.platform === p).length;
            return (
              <div key={p} className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-medium ${PLATFORM_COLORS[p]}`}>
                <PlatformIcon platform={p} />
                {count}
              </div>
            );
          })}
        </div>
      </div>

      {week1.length > 0 && <WeekGrid posts={week1} label="Week 1" />}
      {week2.length > 0 && <WeekGrid posts={week2} label="Week 2" />}
    </div>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

function Sidebar({
  activeNav,
  setActiveNav,
  savedCount,
}: {
  activeNav: string;
  setActiveNav: (v: string) => void;
  savedCount: number;
}) {
  const navItems = [
    { id: "chat", label: "Chat", icon: MessageSquare },
    { id: "calendar", label: "Calendar", icon: Calendar },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside className="w-[240px] shrink-0 bg-card border-r border-border flex flex-col h-screen">
      {/* Logo */}
      <div className="px-5 pt-6 pb-4 border-b border-border">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Sparkles size={15} className="text-white" />
          </div>
          <div>
            <p className="text-[13px] font-bold text-foreground leading-none tracking-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>MortgageAI</p>
            <p className="text-[10px] text-muted-foreground mt-0.5 uppercase tracking-widest font-medium">AI Assistant</p>
          </div>
        </div>
      </div>

      {/* Brand Guidelines */}
      <div className="px-4 pt-5 pb-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold text-muted-foreground tracking-widest uppercase">Brand Guidelines</span>
          <button className="flex items-center gap-1 text-[11px] text-primary font-medium hover:text-blue-700 transition-colors">
            <Edit3 size={11} />
            Edit
          </button>
        </div>
        <div className="rounded-lg bg-muted border border-border px-3 py-2.5 space-y-1.5">
          {[
            "Professional & Trustworthy",
            "Moderately authoritative",
            "Moderately serious",
            "Somewhat direct",
            "Age: 25–40",
            "$100,000 – $149,999 / year",
            "Bachelor's degree",
          ].map(trait => (
            <div key={trait} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
              <span className="text-[11px] text-foreground">{trait}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Nav */}
      <nav className="px-3 flex-1 space-y-0.5">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveNav(id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
              activeNav === id
                ? "bg-secondary text-accent-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <Icon size={16} className={activeNav === id ? "text-primary" : ""} />
            {label}
            {id === "calendar" && savedCount > 0 && (
              <span className="ml-auto text-[10px] font-bold bg-primary text-white rounded-full w-4 h-4 flex items-center justify-center">
                {savedCount > 9 ? "9+" : savedCount}
              </span>
            )}
            {activeNav === id && id !== "calendar" && (
              <ChevronRight size={13} className="ml-auto text-primary opacity-70" />
            )}
            {activeNav === id && id === "calendar" && savedCount === 0 && (
              <ChevronRight size={13} className="ml-auto text-primary opacity-70" />
            )}
          </button>
        ))}
      </nav>

      {/* Profile */}
      <div className="px-4 py-4 border-t border-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shrink-0">
            <span className="text-sm font-bold text-white">J</span>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground leading-none">Joseph</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">Loan Officer</p>
          </div>
          <button className="ml-auto w-7 h-7 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
            <Settings size={14} />
          </button>
        </div>
      </div>
    </aside>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

const INITIAL_MESSAGES: Message[] = [
  {
    id: 1,
    role: "assistant",
    content: "Hello, Joseph! 👋 I'm your AI Marketing Assistant. I can help you create social media content, draft posts, build content calendars, and craft messaging that resonates with homebuyers. What would you like to work on today?",
  },
  {
    id: 2,
    role: "user",
    content: "Create a content strategy and 2-week social media calendar for my mortgage brand",
  },
  {
    id: 3,
    role: "assistant",
    content: "strategy",
    calendarData: CALENDAR_DATA,
  },
];

export default function App() {
  const [activeNav, setActiveNav] = useState("chat");
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [savedPosts, setSavedPosts] = useState<CalendarPost[]>([]);
  const [savedMessageIds, setSavedMessageIds] = useState<Set<number>>(new Set());
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (activeNav === "chat") {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, activeNav]);

  const handleSave = (posts: CalendarPost[], messageId: number) => {
    setSavedPosts(posts);
    setSavedMessageIds(prev => new Set(prev).add(messageId));
    // Switch to calendar tab after a short delay so user sees the button confirm first
    setTimeout(() => setActiveNav("calendar"), 600);
  };

  const handleSend = (text?: string) => {
    const content = text ?? input.trim();
    if (!content) return;

    const userMsg: Message = { id: Date.now(), role: "user", content };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const isCalendarRequest =
        content.toLowerCase().includes("calendar") ||
        content.toLowerCase().includes("schedule") ||
        content.toLowerCase().includes("2-week") ||
        content.toLowerCase().includes("social media calendar");

      const response: Message = isCalendarRequest
        ? { id: Date.now() + 1, role: "assistant", content: "calendar", calendarData: CALENDAR_DATA }
        : {
            id: Date.now() + 1,
            role: "assistant",
            content: `Great question! Here's my recommendation for "${content}": Focus on your unique value as a local loan officer — lead with empathy, share real client stories, and use clear calls-to-action like "DM me for a free rate check." Want me to draft specific post copy, or generate a full content calendar for this topic?`,
          };

      setMessages(prev => [...prev, response]);
    }, 1400);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} savedCount={savedPosts.length} />

      <main className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="px-8 py-4 border-b border-border bg-card/80 backdrop-blur-sm shrink-0 flex items-center justify-between">
          <div>
            <h1 className="text-base font-bold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {activeNav === "chat" && "Hello, Joseph 👋"}
              {activeNav === "calendar" && "Content Calendar"}
              {activeNav === "settings" && "Settings"}
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              {activeNav === "chat" && "Your AI marketing assistant is ready"}
              {activeNav === "calendar" && "Scheduled posts saved from your AI conversations"}
              {activeNav === "settings" && "Manage your account and preferences"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs text-muted-foreground font-medium">AI Online</span>
          </div>
        </header>

        {/* Calendar tab */}
        {activeNav === "calendar" && (
          <CalendarView savedPosts={savedPosts} />
        )}

        {/* Chat tab */}
        {activeNav === "chat" && (
          <>
            <div className="flex-1 overflow-y-auto px-8 py-6 space-y-5 scroll-smooth" style={{ scrollbarWidth: "none" }}>
              {messages.map(msg => (
                <ChatMessage
                  key={msg.id}
                  message={msg}
                  onSave={handleSave}
                  savedMessageIds={savedMessageIds}
                />
              ))}

              {isTyping && (
                <div className="flex gap-3 items-center">
                  <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Bot size={16} className="text-primary" />
                  </div>
                  <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3">
                    <div className="flex gap-1 items-center h-4">
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60 animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60 animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60 animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {messages.length <= 1 && (
              <div className="px-8 pb-4 shrink-0">
                <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest mb-3">Suggested questions</p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_PROMPTS.map(p => (
                    <button
                      key={p}
                      onClick={() => handleSend(p)}
                      className="text-xs font-medium text-foreground bg-card border border-border rounded-full px-4 py-2 hover:bg-secondary hover:text-accent-foreground hover:border-secondary transition-all duration-150 flex items-center gap-1.5"
                    >
                      <Sparkles size={11} className="text-primary" />
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="px-8 pb-6 shrink-0">
              <div className="bg-card border border-border rounded-2xl shadow-sm focus-within:border-primary/40 focus-within:ring-2 focus-within:ring-primary/10 transition-all duration-200">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask me to write posts, create a content calendar, draft captions..."
                  rows={1}
                  className="w-full bg-transparent px-5 pt-3.5 pb-1 text-sm text-foreground placeholder:text-muted-foreground resize-none outline-none leading-relaxed"
                  style={{ maxHeight: "120px", overflow: "auto" }}
                />
                <div className="flex items-center justify-between px-4 pb-3 pt-1">
                  <p className="text-[11px] text-muted-foreground">Press Enter to send · Shift+Enter for new line</p>
                  <button
                    onClick={() => handleSend()}
                    disabled={!input.trim() || isTyping}
                    className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors duration-150"
                  >
                    <Send size={14} />
                  </button>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Settings tab placeholder */}
        {activeNav === "settings" && (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-3">
                <Settings size={22} className="text-muted-foreground" />
              </div>
              <p className="text-sm font-semibold text-foreground mb-1">Settings</p>
              <p className="text-xs text-muted-foreground">Coming soon</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
