import { useStore } from "@/hooks/use-store";
import { Navigation } from "@/components/Navigation";
import { milestones } from "@/lib/milestones";
import { MilestoneCard } from "@/components/MilestoneCard";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { differenceInMonths, parseISO } from "date-fns";
import { OtterMascot } from "@/components/OtterMascot";
import { LayoutGrid, Droplets, Moon, Activity, MessageCircle } from "lucide-react";
import { useSearch } from "wouter";

const CATEGORIES = [
  { name: "All", icon: LayoutGrid },
  { name: "Feeding", icon: Droplets },
  { name: "Sleep", icon: Moon },
  { name: "Motor", icon: Activity },
  { name: "Communication", icon: MessageCircle },
];

export default function MilestonesPage() {
  const { profile } = useStore();
  const searchString = useSearch();
  const urlParams = new URLSearchParams(searchString);
  const categoryFromUrl = urlParams.get("category");
  
  const [activeCategory, setActiveCategory] = useState(() => {
    if (categoryFromUrl && CATEGORIES.some(c => c.name === categoryFromUrl)) {
      return categoryFromUrl;
    }
    const saved = localStorage.getItem("milestonesCategory");
    return saved || "All";
  });
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (categoryFromUrl && CATEGORIES.some(c => c.name === categoryFromUrl)) {
      setActiveCategory(categoryFromUrl);
    }
  }, [categoryFromUrl]);

  useEffect(() => {
    localStorage.setItem("milestonesCategory", activeCategory);
  }, [activeCategory]);

  const handleToggle = (id: string) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  const ageMonths = profile ? differenceInMonths(new Date(), parseISO(profile.birthDate)) : 0;

  const filteredMilestones = milestones.filter(m => 
    activeCategory === "All" ? true : m.category === activeCategory
  );

  // Current milestone: baby's age falls within the milestone's age range
  const isCurrent = (ageRange: string) => {
    const parts = ageRange.split("-");
    const startAge = parseInt(parts[0]);
    const endAge = parseInt(parts[1]);
    return ageMonths >= startAge && ageMonths <= endAge;
  };

  // Past milestone: end age is significantly before current age (more than 2 months ago)
  const isPast = (ageRange: string) => {
    const endAge = parseInt(ageRange.split("-")[1]);
    return endAge < ageMonths - 2;
  };

  // Sort: current age first, then subsequent ages, then past ages at the bottom
  const sortedMilestones = [...filteredMilestones].sort((a, b) => {
    const aStart = parseInt(a.ageRange.split("-")[0]);
    const bStart = parseInt(b.ageRange.split("-")[0]);
    const aEnd = parseInt(a.ageRange.split("-")[1]);
    const bEnd = parseInt(b.ageRange.split("-")[1]);
    
    const aIsCurrent = aStart <= ageMonths && aEnd >= ageMonths;
    const bIsCurrent = bStart <= ageMonths && bEnd >= ageMonths;
    const aIsPast = aEnd < ageMonths;
    const bIsPast = bEnd < ageMonths;
    
    // Current age milestones first
    if (aIsCurrent && !bIsCurrent) return -1;
    if (bIsCurrent && !aIsCurrent) return 1;
    
    // Past milestones last
    if (aIsPast && !bIsPast) return 1;
    if (bIsPast && !aIsPast) return -1;
    
    // Within same group, sort by start age ascending
    return aStart - bStart;
  });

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

      <header className="px-6 py-8 sticky top-0 bg-background/80 backdrop-blur-lg z-20">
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

      <main className="px-6 space-y-6 relative z-10">
        <div className="space-y-4">
          {sortedMilestones.map((milestone) => (
            <MilestoneCard 
              key={milestone.id} 
              milestone={milestone} 
              isRelevant={isCurrent(milestone.ageRange)}
              isPast={isPast(milestone.ageRange)}
              isExpanded={expandedId === milestone.id}
              onToggle={() => handleToggle(milestone.id)}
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
