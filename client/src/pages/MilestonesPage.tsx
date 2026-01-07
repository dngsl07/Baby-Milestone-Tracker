import { useStore } from "@/hooks/use-store";
import { Navigation } from "@/components/Navigation";
import { milestones } from "@/lib/milestones";
import { MilestoneCard } from "@/components/MilestoneCard";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { differenceInMonths, parseISO } from "date-fns";
import { OtterMascot } from "@/components/OtterMascot";
import { LayoutGrid, Droplets, Moon, Activity, MessageCircle, HelpCircle, ExternalLink, ChevronDown } from "lucide-react";
import { getConcernsByCategory, citations } from "@/lib/milestone-concerns";
import { Card } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";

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

        {/* Common Concerns Section */}
        {activeCategory !== "All" && (
          <section className="mt-8">
            <div className="flex items-center gap-2 mb-4">
              <HelpCircle className="h-5 w-5 text-muted-foreground" />
              <h2 className="text-lg font-bold text-foreground">Common Concerns</h2>
            </div>
            <div className="space-y-3">
              {getConcernsByCategory(activeCategory).map((concern) => (
                <ConcernCard key={concern.id} concern={concern} />
              ))}
            </div>
          </section>
        )}

        <div className="p-8 text-center text-muted-foreground/60 text-sm">
          <p>That's all for this category!</p>
        </div>
      </main>

      <Navigation />
    </div>
  );
}

function ConcernCard({ concern }: { concern: ReturnType<typeof getConcernsByCategory>[0] }) {
  const [expanded, setExpanded] = useState(false);
  
  const relevantCitations = concern.citationIds.map(id => citations[id]).filter(Boolean);
  
  return (
    <Card 
      className={cn(
        "overflow-hidden transition-all",
        expanded ? "bg-card" : "bg-card/50"
      )}
      data-testid={`card-concern-${concern.id}`}
    >
      <div 
        onClick={() => setExpanded(!expanded)}
        className="p-4 cursor-pointer select-none"
      >
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-foreground">{concern.title}</h3>
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="flex-shrink-0"
          >
            <ChevronDown className="h-5 w-5 text-muted-foreground" />
          </motion.div>
        </div>
        {!expanded && (
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{concern.summary}</p>
        )}
      </div>
      
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="px-4 pb-4 space-y-4">
              <p className="text-sm text-muted-foreground">{concern.summary}</p>
              
              <div className="bg-secondary/30 rounded-xl p-4">
                <h4 className="font-medium text-sm text-foreground mb-3">Evidence-Based Solutions</h4>
                <ul className="space-y-2">
                  {concern.solutions.map((solution, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-foreground/80">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-medium">
                        {idx + 1}
                      </span>
                      <span>{solution}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="border-t pt-3">
                <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">Sources</h4>
                <ul className="space-y-1.5">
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
                        <span>
                          {citation.authors} ({citation.year}). {citation.title}. <em>{citation.source}</em>
                        </span>
                        <ExternalLink className="h-3 w-3 flex-shrink-0 mt-0.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}
