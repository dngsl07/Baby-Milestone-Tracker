import { useStore } from "@/hooks/use-store";
import { Navigation } from "@/components/Navigation";
import { milestones } from "@/lib/milestones";
import { MilestoneCard } from "@/components/MilestoneCard";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { differenceInMonths, parseISO } from "date-fns";
import { OtterMascot } from "@/components/OtterMascot";
import { LayoutGrid, Droplets, Moon, Activity, MessageCircle, HelpCircle, ExternalLink } from "lucide-react";
import { useSearch } from "wouter";
import { getConcernsByMilestoneId, citations } from "@/lib/milestone-concerns";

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

  // Past milestone: end age is before current age (more than 3 months ago)
  const isPast = (ageRange: string) => {
    const endAge = parseInt(ageRange.split("-")[1]);
    return endAge < ageMonths - 3;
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

        {/* Common Concerns Section - Always visible */}
        <div className="bg-amber-50/80 dark:bg-amber-950/20 rounded-3xl border border-amber-200/60 dark:border-amber-800/40 p-6 space-y-4">
          <h3 className="font-display font-bold text-lg text-foreground flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            Common Concerns
          </h3>
          
          {expandedId ? (
            (() => {
              const selectedMilestone = milestones.find(m => m.id === expandedId);
              const concerns = selectedMilestone ? getConcernsByMilestoneId(selectedMilestone.id) : [];
              
              if (concerns.length === 0) {
                return (
                  <p className="text-sm text-muted-foreground py-4 text-center">
                    No specific concerns for "{selectedMilestone?.title}". Every child develops at their own pace!
                  </p>
                );
              }
              
              return (
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Common concerns for <span className="font-medium text-foreground">{selectedMilestone?.title}</span>:
                  </p>
                  {concerns.map((concern) => {
                    const relevantCitations = concern.citationIds.map(id => citations[id]).filter(Boolean);
                    return (
                      <div key={concern.id} className="bg-muted/30 rounded-xl p-4 space-y-3">
                        <h5 className="font-medium text-foreground">{concern.title}</h5>
                        <p className="text-sm text-muted-foreground">{concern.summary}</p>
                        <div className="space-y-2">
                          <p className="text-xs font-medium text-foreground/70">Evidence-Based Solutions:</p>
                          <ul className="space-y-1.5">
                            {concern.solutions.map((solution, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm text-foreground/80">
                                <span className="flex-shrink-0 w-4 h-4 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-medium mt-0.5">
                                  {idx + 1}
                                </span>
                                <span>{solution}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        {relevantCitations.length > 0 && (
                          <div className="pt-2 border-t border-border/30">
                            <p className="text-xs text-muted-foreground mb-1">Sources:</p>
                            <ul className="space-y-1">
                              {relevantCitations.map((citation, idx) => (
                                <li key={citation.id} className="text-xs text-muted-foreground">
                                  <a 
                                    href={citation.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-primary transition-colors inline-flex items-start gap-1"
                                    data-testid={`link-citation-${citation.id}`}
                                  >
                                    <span className="font-medium">[{idx + 1}]</span>
                                    <span className="line-clamp-1">
                                      {citation.authors} ({citation.year}). <em>{citation.source}</em>
                                    </span>
                                    <ExternalLink className="h-3 w-3 flex-shrink-0 mt-0.5" />
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })()
          ) : (
            <p className="text-sm text-muted-foreground py-4 text-center">
              Select a milestone above to see related common concerns and evidence-based solutions.
            </p>
          )}
        </div>

        <div className="p-8 text-center text-muted-foreground/60 text-sm">
          <p>That's all for this category!</p>
        </div>
      </main>

      <Navigation />
    </div>
  );
}
