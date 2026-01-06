import { useStore } from "@/hooks/use-store";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Milk, Moon, Activity, Calendar, Smile } from "lucide-react";
import { differenceInMonths, differenceInWeeks, parseISO, isSameDay } from "date-fns";
import { Navigation } from "@/components/Navigation";
import { milestones } from "@/lib/milestones";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  const { profile, logs, loading } = useStore();
  const [, setLocation] = useLocation();

  if (loading) return null;

  // Redirect if no profile
  if (!profile) {
    setLocation("/onboarding");
    return null;
  }

  // Calculate age
  const birthDate = parseISO(profile.birthDate);
  const ageMonths = differenceInMonths(new Date(), birthDate);
  const ageWeeks = differenceInWeeks(new Date(), birthDate);

  // Today's stats
  const todayLogs = logs.filter(log => isSameDay(parseISO(log.timestamp), new Date()));
  const totalMilk = todayLogs.reduce((sum, log) => sum + log.amountMl, 0);

  // Find snapshots for different categories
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

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0 md:pl-20 w-full overflow-x-hidden">
      <header className="px-6 pt-12 pb-6 bg-gradient-to-b from-secondary/30 to-background">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-display font-bold text-foreground">
            Hi, {profile.name}
          </h1>
          <Link href="/profile">
            <div className="h-10 w-10 bg-white rounded-full shadow-sm border flex items-center justify-center text-lg font-bold text-primary cursor-pointer hover:scale-105 transition-transform">
              {profile.name[0]}
            </div>
          </Link>
        </div>
        <p className="text-muted-foreground font-medium flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          {ageWeeks < 4 ? `${ageWeeks} weeks old` : `${ageMonths} months old`}
        </p>
      </header>

      <main className="px-6 space-y-8">
        {/* Daily Snapshot */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Milk Intake</h2>
            <Link href="/log">
              <span className="text-sm font-medium text-primary cursor-pointer hover:underline">View Log</span>
            </Link>
          </div>
          
          <motion.div 
            whileHover={{ y: -2 }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-border/50 flex items-center gap-6"
          >
            <div className="h-14 w-14 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center">
              <Milk className="h-7 w-7" />
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground">{totalMilk}<span className="text-base font-medium text-muted-foreground ml-1">ml</span></p>
              <p className="text-sm text-muted-foreground">Logged today</p>
            </div>
          </motion.div>

          <Link href="/log">
            <Button className="w-full mt-4 h-14 rounded-2xl text-lg shadow-lg shadow-primary/20 hover:shadow-xl hover:translate-y-[-2px] transition-all bg-primary hover:bg-primary/90">
              + Log Feed
            </Button>
          </Link>
        </section>

        {/* Milestone Snapshots */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground">Development Snapshots</h2>
            <Link href="/milestones">
              <span className="text-sm font-medium text-primary cursor-pointer hover:underline">See All</span>
            </Link>
          </div>

          <div className="grid gap-4">
            {[
              { m: sleepMilestone, icon: Moon, color: "bg-purple-50 text-purple-500", label: "Sleep" },
              { m: motorMilestone, icon: Activity, color: "bg-emerald-50 text-emerald-500", label: "Motor" },
              { m: commMilestone, icon: Smile, color: "bg-pink-50 text-pink-500", label: "Communication" }
            ].map(({ m, icon: Icon, color, label }) => m && (
              <Link key={m.id} href="/milestones">
                <div className="bg-white p-5 rounded-3xl border border-border/50 cursor-pointer hover:shadow-md transition-all flex items-center gap-4 group">
                  <div className={cn("h-12 w-12 rounded-2xl flex items-center justify-center flex-shrink-0", color)}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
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

        {/* Reassurance */}
        <div className="bg-emerald-50/50 p-6 rounded-3xl border border-emerald-100 mb-8">
          <div className="flex gap-4">
            <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center flex-shrink-0 text-emerald-500 shadow-sm">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-bold text-emerald-900 text-sm mb-1">Parent Note</h4>
              <p className="text-sm text-emerald-800/80 leading-relaxed">
                "Remember, every baby develops at their own unique pace. These milestones are just a guide, not a grade."
              </p>
            </div>
          </div>
        </div>
      </main>

      <Navigation />
    </div>
  );
}
