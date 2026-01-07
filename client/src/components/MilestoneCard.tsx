import { Milestone } from "@shared/schema";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, CheckCircle2, HelpCircle, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { MilestoneWithIcon } from "@/lib/milestones";
import { getConcernsByMilestoneId, citations } from "@/lib/milestone-concerns";

const CategoryColors = {
  Feeding: "text-orange-500 bg-orange-50",
  Sleep: "text-indigo-500 bg-indigo-50",
  Motor: "text-emerald-500 bg-emerald-50",
  Communication: "text-pink-500 bg-pink-50",
};

interface MilestoneCardProps {
  milestone: MilestoneWithIcon;
  isRelevant: boolean;
  isPast?: boolean;
  isExpanded?: boolean;
  onToggle?: () => void;
}

export function MilestoneCard({ milestone, isRelevant, isPast = false, isExpanded, onToggle }: MilestoneCardProps) {
  const expanded = isExpanded ?? false;
  const Icon = milestone.icon;
  const colorClass = CategoryColors[milestone.category as keyof typeof CategoryColors];
  const relatedConcerns = getConcernsByMilestoneId(milestone.id);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: isPast ? 0.5 : 1, y: 0 }}
      className={cn(
        "rounded-3xl border transition-all duration-300 overflow-hidden",
        expanded 
          ? isRelevant 
            ? "bg-emerald-50 dark:bg-emerald-950/30 shadow-lg ring-1 ring-emerald-300/50 dark:ring-emerald-700/30" 
            : "bg-white dark:bg-card shadow-lg ring-1 ring-primary/10" 
          : isRelevant 
            ? "bg-emerald-50/80 dark:bg-emerald-950/20 border-emerald-200/60 dark:border-emerald-800/40 shadow-sm" 
            : "bg-white/50 dark:bg-card/50 hover:bg-white dark:hover:bg-card shadow-sm border-transparent hover:border-border/50"
      )}
    >
      <div 
        onClick={onToggle}
        className="p-5 cursor-pointer select-none"
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className={cn("p-3 rounded-2xl", colorClass)}>
              {Icon && <Icon className="h-6 w-6" />}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-display font-bold text-lg text-foreground">{milestone.title}</h3>
                {isRelevant && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300">
                    Current
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground mt-0.5">{milestone.ageRange}</p>
            </div>
          </div>
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="h-5 w-5 text-muted-foreground" />
          </motion.div>
        </div>
        
        {!expanded && (
          <p className="text-sm text-muted-foreground/80 mt-4 line-clamp-2 pl-16">
            {milestone.description}
          </p>
        )}
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-5 pb-6 pt-0 space-y-6">
              <div className="pl-16">
                <p className="text-muted-foreground leading-relaxed">{milestone.description}</p>
              </div>

              <div className="bg-secondary/30 rounded-2xl p-5 space-y-3">
                <h4 className="font-semibold text-secondary-foreground text-sm uppercase tracking-wide flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" />
                  Transition Guide
                </h4>
                <ul className="space-y-3">
                  {milestone.transitionGuide.steps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-foreground/80">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-white text-secondary-foreground font-bold text-xs flex items-center justify-center shadow-sm">
                        {idx + 1}
                      </span>
                      <span className="mt-0.5">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-accent/20 rounded-2xl p-5">
                <h4 className="font-semibold text-accent-foreground text-sm uppercase tracking-wide mb-3">
                  Parent Tips
                </h4>
                <ul className="list-disc list-inside space-y-1.5">
                  {milestone.transitionGuide.tips.map((tip, idx) => (
                    <li key={idx} className="text-sm text-foreground/80 pl-1">
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>

              {relatedConcerns.length > 0 && (
                <div className="border-t pt-5 space-y-4">
                  <h4 className="font-semibold text-foreground text-sm uppercase tracking-wide flex items-center gap-2">
                    <HelpCircle className="h-4 w-4" />
                    Common Concerns
                  </h4>
                  {relatedConcerns.map((concern) => {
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
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
