import { useStore } from "@/hooks/use-store";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Droplets, Moon, Activity, Calendar, Smile, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { differenceInMonths, differenceInWeeks, parseISO, subHours, subDays, isAfter } from "date-fns";
import { Navigation } from "@/components/Navigation";
import { milestones } from "@/lib/milestones";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import otterMascot from "@assets/generated_images/cute_baby_otter_mascot.png";

export default function Home() {
  const { profile, logs, loading } = useStore();
  const [, setLocation] = useLocation();

  if (loading) return null;

  if (!profile) {
    setLocation("/onboarding");
    return null;
  }

  const birthDate = parseISO(profile.birthDate);
  const ageMonths = differenceInMonths(new Date(), birthDate);
  const ageWeeks = differenceInWeeks(new Date(), birthDate);

  const now = new Date();
  const past24h = subHours(now, 24);
  const past48h = subHours(now, 48);

  function getLogTime(log: typeof logs[0]): Date {
    if (log.type === "milk" && log.feedTime) return parseISO(log.feedTime);
    if (log.type === "sleep" && log.sleepEnd) return parseISO(log.sleepEnd);
    return parseISO(log.timestamp);
  }

  const last24hLogs = logs.filter(log => isAfter(getLogTime(log), past24h));
  const prev24hLogs = logs.filter(log => {
    const t = getLogTime(log);
    return isAfter(t, past48h) && !isAfter(t, past24h);
  });

  const milkLast24h = last24hLogs
    .filter(log => log.type === "milk" || !log.type)
    .reduce((sum, log) => sum + Number(log.amountMl ?? 0), 0);
  
  const milkPrev24h = prev24hLogs
    .filter(log => log.type === "milk" || !log.type)
    .reduce((sum, log) => sum + Number(log.amountMl ?? 0), 0);

  const sleepLast24h = last24hLogs
    .filter(log => log.type === "sleep")
    .reduce((sum, log) => sum + parseFloat(log.sleepHours || "0"), 0);
  
  const sleepPrev24h = prev24hLogs
    .filter(log => log.type === "sleep")
    .reduce((sum, log) => sum + parseFloat(log.sleepHours || "0"), 0);

  const past7Days = subDays(now, 7);
  const last7DaysLogs = logs.filter(log => isAfter(getLogTime(log), past7Days));
  
  const avgDailyMilk = last7DaysLogs
    .filter(log => log.type === "milk" || !log.type)
    .reduce((sum, log) => sum + Number(log.amountMl ?? 0), 0) / 7;
  
  const avgDailySleep = last7DaysLogs
    .filter(log => log.type === "sleep")
    .reduce((sum, log) => sum + Number(parseFloat(log.sleepHours || "0") || 0), 0) / 7;

  function getMilkInsight(): { text: string; trend: "up" | "down" | "neutral" } {
    if (isNaN(milkLast24h) || isNaN(milkPrev24h)) {
      return { text: "Start logging to see trends", trend: "neutral" };
    }
    if (milkLast24h === 0 && milkPrev24h === 0) {
      return { text: "Start logging to see trends", trend: "neutral" };
    }
    if (milkPrev24h === 0) {
      return { text: "First day of tracking!", trend: "neutral" };
    }
    const diff = milkLast24h - milkPrev24h;
    const pct = Math.round((diff / milkPrev24h) * 100);
    if (isNaN(pct) || Math.abs(pct) < 10) {
      return { text: "Consistent with yesterday", trend: "neutral" };
    }
    if (pct > 0) {
      return { text: `${pct}% more than yesterday`, trend: "up" };
    }
    return { text: `${Math.abs(pct)}% less than yesterday`, trend: "down" };
  }

  function getSleepInsight(): { text: string; trend: "up" | "down" | "neutral" } {
    if (isNaN(sleepLast24h) || isNaN(sleepPrev24h)) {
      return { text: "Start logging to see trends", trend: "neutral" };
    }
    if (sleepLast24h === 0 && sleepPrev24h === 0) {
      return { text: "Start logging to see trends", trend: "neutral" };
    }
    if (sleepPrev24h === 0) {
      return { text: "First day of tracking!", trend: "neutral" };
    }
    const diff = sleepLast24h - sleepPrev24h;
    if (isNaN(diff)) {
      return { text: "Similar to yesterday", trend: "neutral" };
    }
    const diffHours = Math.abs(diff).toFixed(1);
    if (Math.abs(diff) < 0.5) {
      return { text: "Similar to yesterday", trend: "neutral" };
    }
    if (diff > 0) {
      return { text: `${diffHours}h more than yesterday`, trend: "up" };
    }
    return { text: `${diffHours}h less than yesterday`, trend: "down" };
  }

  const milkInsight = getMilkInsight();
  const sleepInsight = getSleepInsight();

  const getNextByCategory = (category: string) => {
    return milestones
      .filter(m => m.category === category)
      .find(m => {
        const rangeStart = parseInt(m.ageRange.split("-")[0]);
        return rangeStart >= ageMonths;
      }) || milestones.find(m => m.category === category);
  };

  const sleepMilestone = getNextByCategory("Sleep");
  const motorMilestone = getNextByCategory("Motor");
  const commMilestone = getNextByCategory("Communication");

  const TrendIcon = ({ trend }: { trend: "up" | "down" | "neutral" }) => {
    if (trend === "up") return <TrendingUp className="h-3 w-3" />;
    if (trend === "down") return <TrendingDown className="h-3 w-3" />;
    return <Minus className="h-3 w-3" />;
  };

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0 md:pl-20 w-full overflow-x-hidden relative">
      {/* Decorative background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-pink-200/30 dark:bg-pink-900/20 rounded-full blur-3xl" />
        <div className="absolute top-40 -left-32 w-64 h-64 bg-blue-200/30 dark:bg-blue-900/20 rounded-full blur-3xl" />
        <div className="absolute top-[60%] right-10 w-48 h-48 bg-yellow-200/30 dark:bg-yellow-900/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-56 h-56 bg-purple-200/20 dark:bg-purple-900/15 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-teal-200/25 dark:bg-teal-900/15 rounded-full blur-2xl" />
      </div>

      <header className="px-6 pt-12 pb-6 bg-gradient-to-b from-secondary/30 to-transparent relative z-10">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-3">
            <motion.img 
              src={otterMascot} 
              alt="Otter mascot" 
              className="h-14 w-14 object-contain"
              initial={{ rotate: -10 }}
              animate={{ rotate: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <div>
              <h1 className="text-3xl font-display font-bold text-foreground">
                Hi, {profile.name}
              </h1>
              <p className="text-muted-foreground font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {ageWeeks < 4 ? `${ageWeeks} weeks old` : `${ageMonths} months old`}
              </p>
            </div>
          </div>
          <Link href="/profile">
            <div className="h-10 w-10 bg-white rounded-full shadow-sm border flex items-center justify-center text-lg font-bold text-primary cursor-pointer hover:scale-105 transition-transform" data-testid="link-profile">
              {profile.name[0]}
            </div>
          </Link>
        </div>
      </header>

      <main className="px-6 space-y-8 relative z-10">
        <div className="bg-emerald-50/50 dark:bg-emerald-950/30 p-6 rounded-3xl border border-emerald-100 dark:border-emerald-900/50">
          <div className="flex gap-4">
            <img 
              src={otterMascot} 
              alt="Otter mascot" 
              className="h-12 w-12 object-contain flex-shrink-0"
            />
            <div>
              <h4 className="font-bold text-emerald-900 dark:text-emerald-100 text-sm mb-1">Parent Note</h4>
              <p className="text-sm text-emerald-800/80 dark:text-emerald-200/80 leading-relaxed">
                "Remember, every baby develops at their own unique pace. These milestones are just a guide, not a grade."
              </p>
            </div>
          </div>
        </div>

        <section>
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="text-lg font-bold text-foreground">Past 24 Hours</h2>
            <Link href="/log">
              <span className="text-sm font-medium text-primary cursor-pointer hover:underline" data-testid="link-view-log">View Log</span>
            </Link>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <motion.div 
              whileHover={{ y: -2 }}
              className="bg-card p-5 rounded-3xl shadow-sm border border-border/50 flex flex-col aspect-square justify-between"
              data-testid="card-milk-summary"
            >
              <div className="h-12 w-12 bg-blue-50 dark:bg-blue-950/50 text-blue-500 rounded-2xl flex items-center justify-center">
                <Droplets className="h-6 w-6" />
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">
                  {milkLast24h}
                  <span className="text-sm font-medium text-muted-foreground ml-1">ml</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">Milk intake</p>
              </div>
              <div className={cn(
                "flex items-center gap-1 text-xs font-medium rounded-full px-2 py-1 w-fit",
                milkInsight.trend === "up" && "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600",
                milkInsight.trend === "down" && "bg-amber-50 dark:bg-amber-950/50 text-amber-600",
                milkInsight.trend === "neutral" && "bg-muted text-muted-foreground"
              )}>
                <TrendIcon trend={milkInsight.trend} />
                <span>{milkInsight.text}</span>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -2 }}
              className="bg-card p-5 rounded-3xl shadow-sm border border-border/50 flex flex-col aspect-square justify-between"
              data-testid="card-sleep-summary"
            >
              <div className="h-12 w-12 bg-purple-50 dark:bg-purple-950/50 text-purple-500 rounded-2xl flex items-center justify-center">
                <Moon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">
                  {sleepLast24h.toFixed(1)}
                  <span className="text-sm font-medium text-muted-foreground ml-1">hrs</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">Sleep</p>
              </div>
              <div className={cn(
                "flex items-center gap-1 text-xs font-medium rounded-full px-2 py-1 w-fit",
                sleepInsight.trend === "up" && "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600",
                sleepInsight.trend === "down" && "bg-amber-50 dark:bg-amber-950/50 text-amber-600",
                sleepInsight.trend === "neutral" && "bg-muted text-muted-foreground"
              )}>
                <TrendIcon trend={sleepInsight.trend} />
                <span>{sleepInsight.text}</span>
              </div>
            </motion.div>
          </div>

          <Link href="/log">
            <Button className="w-full mt-4 h-14 rounded-2xl text-lg shadow-lg shadow-primary/20 hover:shadow-xl hover:translate-y-[-2px] transition-all bg-primary" data-testid="button-log-entry">
              + Log Entry
            </Button>
          </Link>
        </section>

        <section className="space-y-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-foreground">Development Snapshots</h2>
            <Link href="/milestones">
              <span className="text-sm font-medium text-primary cursor-pointer hover:underline" data-testid="link-see-all-milestones">See All</span>
            </Link>
          </div>

          <div className="grid gap-4">
            {[
              { m: sleepMilestone, icon: Moon, color: "bg-purple-50 dark:bg-purple-950/50 text-purple-500", label: "Sleep" },
              { m: motorMilestone, icon: Activity, color: "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-500", label: "Motor" },
              { m: commMilestone, icon: Smile, color: "bg-pink-50 dark:bg-pink-950/50 text-pink-500", label: "Communication" }
            ].map(({ m, icon: Icon, color, label }) => m && (
              <Link key={m.id} href="/milestones">
                <div className="bg-card p-5 rounded-3xl border border-border/50 cursor-pointer hover:shadow-md transition-all flex items-center gap-4 group" data-testid={`card-milestone-${label.toLowerCase()}`}>
                  <div className={cn("h-12 w-12 rounded-2xl flex items-center justify-center flex-shrink-0", color)}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</span>
                      <span className="text-[10px] font-medium text-muted-foreground/60">{m.ageRange}</span>
                    </div>
                    <h3 className="font-bold text-foreground group-hover:text-primary transition-colors truncate">
                      {m.title}
                    </h3>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Navigation />
    </div>
  );
}
