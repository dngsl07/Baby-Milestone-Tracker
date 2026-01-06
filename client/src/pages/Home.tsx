import { useStore } from "@/hooks/use-store";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Milk, Moon, Activity, Calendar } from "lucide-react";
import { differenceInMonths, differenceInWeeks, parseISO, isSameDay } from "date-fns";
import { Navigation } from "@/components/Navigation";
import { milestones } from "@/lib/milestones";
import { Button } from "@/components/ui/button";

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
  const lastFeed = todayLogs[0]; // Assuming logs are sorted new -> old

  // Find next milestone
  const nextMilestone = milestones.find(m => {
    // Simple logic: parse "4-6 months" -> check against current age
    const rangeStart = parseInt(m.ageRange.split("-")[0]);
    return rangeStart >= ageMonths;
  }) || milestones[0];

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
            <h2 className="text-lg font-bold text-foreground">Today's Snapshot</h2>
            <Link href="/log">
              <span className="text-sm font-medium text-primary cursor-pointer hover:underline">View Log</span>
            </Link>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <motion.div 
              whileHover={{ y: -2 }}
              className="bg-white p-5 rounded-3xl shadow-sm border border-border/50 flex flex-col justify-between h-32"
            >
              <div className="h-10 w-10 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center mb-2">
                <Milk className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{totalMilk}<span className="text-sm font-medium text-muted-foreground ml-1">ml</span></p>
                <p className="text-xs text-muted-foreground">Total Intake</p>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -2 }}
              className="bg-white p-5 rounded-3xl shadow-sm border border-border/50 flex flex-col justify-between h-32"
            >
              <div className="h-10 w-10 bg-purple-50 text-purple-500 rounded-2xl flex items-center justify-center mb-2">
                <Moon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{todayLogs.length}</p>
                <p className="text-xs text-muted-foreground">Feeds Recorded</p>
              </div>
            </motion.div>
          </div>

          <Link href="/log">
            <Button className="w-full mt-4 h-14 rounded-2xl text-lg shadow-lg shadow-primary/20 hover:shadow-xl hover:translate-y-[-2px] transition-all bg-primary hover:bg-primary/90">
              + Log Feed
            </Button>
          </Link>
        </section>

        {/* Milestone Teaser */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Coming Up</h2>
            <Link href="/milestones">
              <span className="text-sm font-medium text-primary cursor-pointer hover:underline">See All</span>
            </Link>
          </div>
          
          <Link href="/milestones">
            <div className="bg-gradient-to-r from-secondary/50 to-accent/30 p-6 rounded-3xl border border-white/50 cursor-pointer hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-white/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-foreground/70 uppercase tracking-wide">
                  {nextMilestone.category}
                </span>
                <span className="text-xs font-medium text-muted-foreground bg-white/50 px-2 py-1 rounded-lg">
                  {nextMilestone.ageRange}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {nextMilestone.title}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                {nextMilestone.description}
              </p>
              
              <div className="flex items-center text-primary font-bold text-sm">
                View Transition Guide <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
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
