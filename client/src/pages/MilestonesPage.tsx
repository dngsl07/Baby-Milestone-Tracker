import { useStore } from "@/hooks/use-store";
import { Navigation } from "@/components/Navigation";
import { milestones } from "@/lib/milestones";
import { MilestoneCard } from "@/components/MilestoneCard";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { differenceInMonths, parseISO } from "date-fns";
import { OtterMascot } from "@/components/OtterMascot";
import { LayoutGrid, Droplets, Moon, Activity, MessageCircle } from "lucide-react";

const CATEGORIES = [
  { name: "All", icon: LayoutGrid },
  { name: "Feeding", icon: Droplets },
  { name: "Sleep", icon: Moon },
  { name: "Motor", icon: Activity },
  { name: "Communication", icon: MessageCircle },
];

export default function MilestonesPage() {
  const { profile } = useStore();
  const [activeCategory, setActiveCategory] = useState(() => {
    const saved = localStorage.getItem("milestonesCategory");
    return saved || "All";
  });

  useEffect(() => {
    localStorage.setItem("milestonesCategory", activeCategory);
  }, [activeCategory]);

  const ageMonths = profile ? differenceInMonths(new Date(), parseISO(profile.birthDate)) : 0;

  const filteredMilestones = milestones.filter(m => 
    activeCategory === "All" ? true : m.category === activeCategory
  );

  // Simple relevance logic: "Relevant" if the starting age is close to current age
  const isRelevant = (ageRange: string) => {
    const startAge = parseInt(ageRange.split("-")[0]);
    return Math.abs(startAge - ageMonths) <= 2; 
  };

  // Past milestone: end age is less than current age
  const isPast = (ageRange: string) => {
    const endAge = parseInt(ageRange.split("-")[1]);
    return endAge < ageMonths;
  };

  // Relevance sorting + Ascending age sorting
  const sortedMilestones = [...filteredMilestones].sort((a, b) => {
    // 1. Relevance sorting (Priority)
    const aRel = isRelevant(a.ageRange) ? 1 : 0;
    const bRel = isRelevant(b.ageRange) ? 1 : 0;
    if (bRel !== aRel) return bRel - aRel;

    // 2. Ascending age sorting
    const aAge = parseInt(a.ageRange.split("-")[0]);
    const bAge = parseInt(b.ageRange.split("-")[0]);
    return aAge - bAge;
  });

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0 md:pl-20 w-full overflow-x-hidden">
      <header className="px-6 py-8 sticky top-0 bg-background/80 backdrop-blur-lg z-10">
        <div className="flex items-center gap-3 mb-6">
          <OtterMascot size="md" animation="wiggle" />
          <h1 className="text-3xl font-display font-bold text-foreground">Milestones</h1>
        </div>
        
        <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={cn(
                  "px-4 py-2.5 rounded-full text-sm font-medium transition-all whitespace-nowrap flex items-center gap-2",
                  activeCategory === cat.name
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                    : "bg-white dark:bg-card text-muted-foreground border border-border/50 hover:bg-secondary/20"
                )}
              >
                <Icon className="h-4 w-4" />
                {cat.name}
              </button>
            );
          })}
        </div>
      </header>

      <main className="px-6 space-y-6">
        <div className="space-y-4">
          {sortedMilestones.map((milestone) => (
            <MilestoneCard 
              key={milestone.id} 
              milestone={milestone} 
              isRelevant={isRelevant(milestone.ageRange)}
              isPast={isPast(milestone.ageRange)}
            />
          ))}
        </div>

        <div className="p-8 text-center text-muted-foreground/60 text-sm">
          <p>That's all for this category!</p>
        </div>
      </main>

      <Navigation />
    </div>
  );
}
