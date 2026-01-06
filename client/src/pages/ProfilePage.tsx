import { useStore } from "@/hooks/use-store";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Baby, LogOut, Trash2 } from "lucide-react";
import { useLocation } from "wouter";
import { differenceInDays, parseISO, format } from "date-fns";

export default function ProfilePage() {
  const { profile, clearData } = useStore();
  const [, setLocation] = useLocation();

  const handleReset = () => {
    if (confirm("Are you sure? This will delete all data permanently.")) {
      clearData();
      setLocation("/onboarding");
    }
  };

  if (!profile) return null;

  const daysOld = differenceInDays(new Date(), parseISO(profile.birthDate));

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0 md:pl-20 w-full overflow-x-hidden">
      <div className="bg-secondary/30 pt-12 pb-20 px-6 rounded-b-[3rem]">
        <div className="flex flex-col items-center">
          <div className="h-24 w-24 bg-white rounded-full shadow-lg flex items-center justify-center text-4xl font-display font-bold text-primary mb-4 border-4 border-white">
            {profile.name[0]}
          </div>
          <h1 className="text-3xl font-display font-bold text-foreground">{profile.name}</h1>
          <p className="text-muted-foreground font-medium mt-1">{daysOld} days of joy</p>
        </div>
      </div>

      <main className="px-6 -mt-10 space-y-6">
        <div className="bg-white p-6 rounded-3xl shadow-lg shadow-black/5 border border-border/50 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-muted/30">
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Birthday</p>
              <p className="text-lg font-bold text-foreground">{format(parseISO(profile.birthDate), "MMMM d, yyyy")}</p>
            </div>
            <div className="p-4 rounded-2xl bg-muted/30">
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Feeding Style</p>
              <p className="text-lg font-bold text-foreground capitalize">{profile.feedingType}</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Button 
            variant="outline" 
            className="w-full h-14 rounded-2xl justify-between px-6 text-foreground hover:text-destructive hover:bg-destructive/5 hover:border-destructive/30 group transition-all"
            onClick={handleReset}
          >
            <span className="flex items-center gap-3 font-medium">
              <Trash2 className="h-5 w-5 text-muted-foreground group-hover:text-destructive" />
              Reset All Data
            </span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full h-12 rounded-xl text-muted-foreground hover:bg-transparent"
            onClick={() => setLocation("/onboarding")}
          >
            <LogOut className="h-4 w-4 mr-2" />
            Edit Profile
          </Button>
        </div>

        <div className="pt-8 text-center">
          <p className="text-xs text-muted-foreground/50">
            BabySteps v1.0 • Local Storage Only
          </p>
        </div>
      </main>

      <Navigation />
    </div>
  );
}
