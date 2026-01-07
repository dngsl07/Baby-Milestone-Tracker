import { useState } from "react";
import { useStore } from "@/hooks/use-store";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { LogOut, Trash2, Ruler, Scale, TrendingUp, Pencil } from "lucide-react";
import { useLocation } from "wouter";
import { differenceInDays, differenceInMonths, parseISO, format } from "date-fns";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, ComposedChart } from "recharts";
import { 
  boysWeightForAge, girlsWeightForAge, 
  boysHeightForAge, girlsHeightForAge,
  getWeightPercentile, getHeightPercentile 
} from "@/lib/who-growth-data";
import { OtterMascot } from "@/components/OtterMascot";
import babyBoyAvatar from "@assets/generated_images/flat_asian_baby_icon.png";

export default function ProfilePage() {
  const { profile, growthMeasurements, addGrowthMeasurement, clearData } = useStore();
  const [, setLocation] = useLocation();
  const [showForm, setShowForm] = useState(false);
  const [date, setDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [chartType, setChartType] = useState<"weight" | "height">("weight");

  const handleReset = () => {
    if (confirm("Are you sure? This will delete all data permanently.")) {
      clearData();
      setLocation("/onboarding");
    }
  };

  if (!profile) return null;

  const daysOld = differenceInDays(new Date(), parseISO(profile.birthDate));
  const ageMonths = differenceInMonths(new Date(), parseISO(profile.birthDate));

  const babySex = (profile.sex as "male" | "female") || "male";

  const handleAddMeasurement = () => {
    if (!weight && !height) return;
    
    addGrowthMeasurement({
      date,
      weightKg: weight || undefined,
      heightCm: height || undefined,
      sex: babySex,
    });
    
    setWeight("");
    setHeight("");
    setShowForm(false);
  };

  const latestMeasurement = growthMeasurements[growthMeasurements.length - 1];
  const latestWeight = latestMeasurement?.weightKg ? parseFloat(latestMeasurement.weightKg) : null;
  const latestHeight = latestMeasurement?.heightCm ? parseFloat(latestMeasurement.heightCm) : null;

  const weightPercentile = latestWeight 
    ? Math.round(getWeightPercentile(babySex, ageMonths, latestWeight)) 
    : null;
  const heightPercentile = latestHeight 
    ? Math.round(getHeightPercentile(babySex, ageMonths, latestHeight)) 
    : null;

  const whoData = chartType === "weight" 
    ? (babySex === "male" ? boysWeightForAge : girlsWeightForAge)
    : (babySex === "male" ? boysHeightForAge : girlsHeightForAge);

  const hasRealData = growthMeasurements.length > 0;

  const minAge = Math.max(0, ageMonths - 6);
  const maxAge = Math.min(24, ageMonths + 6);

  const chartData = whoData
    .filter(d => d.age >= minAge && d.age <= maxAge)
    .map(d => {
      const measurement = growthMeasurements.find(m => {
        const mAge = differenceInMonths(parseISO(m.date), parseISO(profile.birthDate));
        return Math.abs(mAge - d.age) < 0.5;
      });
      
      let actualValue = chartType === "weight" 
        ? (measurement?.weightKg ? parseFloat(measurement.weightKg) : null)
        : (measurement?.heightCm ? parseFloat(measurement.heightCm) : null);
      
      if (!hasRealData && d.age <= Math.min(ageMonths + 1, 24)) {
        const variation = Math.sin(d.age * 0.5) * 0.3;
        actualValue = d.p50 + (d.p85 - d.p50) * (0.3 + variation * 0.2);
      }
      
      return {
        age: d.age,
        p3: d.p3,
        p15: d.p15,
        p50: d.p50,
        p85: d.p85,
        p97: d.p97,
        actual: actualValue,
      };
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

      <div className="bg-gradient-to-b from-secondary/40 to-background pt-12 pb-8 px-6 relative z-10">
        <div className="flex flex-col items-center">
          <div className="relative">
            <img 
              src={babyBoyAvatar} 
              alt={profile.name}
              className="h-24 w-24 rounded-full shadow-lg object-cover mb-4 border-4 border-white dark:border-card"
            />
            <div className="absolute -bottom-1 -right-3">
              <OtterMascot size="md" animation="float" />
            </div>
          </div>
          <h1 className="text-3xl font-display font-bold text-foreground">{profile.name}</h1>
          <p className="text-muted-foreground font-medium mt-1">{daysOld} days of joy</p>
        </div>
      </div>

      <main className="px-6 mt-4 space-y-6 relative z-20">
        <Card className="p-6 rounded-3xl shadow-lg shadow-black/5 border border-border/50 space-y-4">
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
        </Card>

        <Card className="p-6 rounded-3xl shadow-lg shadow-black/5 border border-border/50 space-y-4">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Growth Tracking
          </h2>

          {showForm && (
            <div className="p-4 rounded-2xl bg-muted/30 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input 
                  type="date" 
                  value={date} 
                  onChange={(e) => setDate(e.target.value)}
                  data-testid="input-measurement-date"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="weight" className="flex items-center gap-1">
                    <Scale className="h-3 w-3" /> Weight (kg)
                  </Label>
                  <Input 
                    type="number" 
                    step="0.1"
                    placeholder="e.g. 5.5"
                    value={weight} 
                    onChange={(e) => setWeight(e.target.value)}
                    data-testid="input-weight"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="height" className="flex items-center gap-1">
                    <Ruler className="h-3 w-3" /> Height (cm)
                  </Label>
                  <Input 
                    type="number" 
                    step="0.1"
                    placeholder="e.g. 60"
                    value={height} 
                    onChange={(e) => setHeight(e.target.value)}
                    data-testid="input-height"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleAddMeasurement} className="flex-1" data-testid="button-save-measurement">
                  Save
                </Button>
                <Button variant="outline" onClick={() => setShowForm(false)} data-testid="button-cancel-measurement">
                  Cancel
                </Button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div 
              className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/30 cursor-pointer hover:ring-2 hover:ring-blue-300 dark:hover:ring-blue-700 transition-all relative"
              onClick={() => setShowForm(true)}
              data-testid="button-edit-weight"
            >
              <Pencil className="h-3.5 w-3.5 text-blue-400 absolute top-3 right-3" />
              <div className="flex items-center gap-2 mb-1">
                <Scale className="h-4 w-4 text-blue-500" />
                <p className="text-xs text-blue-600 dark:text-blue-400 uppercase tracking-wider font-semibold">Weight</p>
              </div>
              <p className="text-2xl font-bold text-foreground">
                {latestWeight ? `${latestWeight} kg` : "Tap to add"}
              </p>
              {latestWeight && weightPercentile !== null && (
                <p className="text-xs text-muted-foreground mt-1">
                  {weightPercentile}th percentile
                </p>
              )}
            </div>
            <div 
              className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/30 cursor-pointer hover:ring-2 hover:ring-purple-300 dark:hover:ring-purple-700 transition-all relative"
              onClick={() => setShowForm(true)}
              data-testid="button-edit-height"
            >
              <Pencil className="h-3.5 w-3.5 text-purple-400 absolute top-3 right-3" />
              <div className="flex items-center gap-2 mb-1">
                <Ruler className="h-4 w-4 text-purple-500" />
                <p className="text-xs text-purple-600 dark:text-purple-400 uppercase tracking-wider font-semibold">Height</p>
              </div>
              <p className="text-2xl font-bold text-foreground">
                {latestHeight ? `${latestHeight} cm` : "Tap to add"}
              </p>
              {latestHeight && heightPercentile !== null && (
                <p className="text-xs text-muted-foreground mt-1">
                  {heightPercentile}th percentile
                </p>
              )}
            </div>
          </div>

          <div className="space-y-4">
              <div className="flex gap-2">
                <Button 
                  variant={chartType === "weight" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setChartType("weight")}
                  data-testid="button-chart-weight"
                >
                  <Scale className="h-4 w-4 mr-1" />
                  Weight
                </Button>
                <Button 
                  variant={chartType === "height" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setChartType("height")}
                  data-testid="button-chart-height"
                >
                  <Ruler className="h-4 w-4 mr-1" />
                  Height
                </Button>
              </div>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis 
                      dataKey="age" 
                      tick={{ fontSize: 10 }}
                      label={{ value: 'Age (months)', position: 'bottom', fontSize: 10, offset: -5 }}
                    />
                    <YAxis 
                      tick={{ fontSize: 10 }}
                      label={{ 
                        value: chartType === "weight" ? 'Weight (kg)' : 'Height (cm)', 
                        angle: -90, 
                        position: 'insideLeft',
                        fontSize: 10,
                        offset: 15
                      }}
                    />
                    <Tooltip 
                      content={({ active, payload, label }) => {
                        if (!active || !payload || !payload.length) return null;
                        const data = payload[0]?.payload;
                        if (!data) return null;
                        
                        const unit = chartType === "weight" ? "kg" : "cm";
                        const actualValue = data.actual;
                        let babyPercentile = null;
                        
                        if (actualValue !== null && actualValue !== undefined) {
                          if (actualValue >= data.p97) babyPercentile = 99;
                          else if (actualValue >= data.p85) babyPercentile = 85 + Math.round((actualValue - data.p85) / (data.p97 - data.p85) * 14);
                          else if (actualValue >= data.p50) babyPercentile = 50 + Math.round((actualValue - data.p50) / (data.p85 - data.p50) * 35);
                          else if (actualValue >= data.p15) babyPercentile = 15 + Math.round((actualValue - data.p15) / (data.p50 - data.p15) * 35);
                          else if (actualValue >= data.p3) babyPercentile = 1 + Math.round((actualValue - data.p3) / (data.p15 - data.p3) * 14);
                          else babyPercentile = 1;
                        }
                        
                        return (
                          <div className="bg-card border border-border rounded-lg p-3 shadow-lg text-xs space-y-1">
                            <p className="font-bold text-foreground mb-2">Age: {label} months</p>
                            <p className="text-muted-foreground">99th percentile: <span className="font-medium text-foreground">{data.p97?.toFixed(1)} {unit}</span></p>
                            <p className="text-muted-foreground">50th percentile: <span className="font-medium text-foreground">{data.p50?.toFixed(1)} {unit}</span></p>
                            <p className="text-muted-foreground">1st percentile: <span className="font-medium text-foreground">{data.p3?.toFixed(1)} {unit}</span></p>
                            {actualValue !== null && actualValue !== undefined && (
                              <p className="text-emerald-600 dark:text-emerald-400 font-bold pt-1 border-t border-border mt-1">
                                {profile?.name}: {actualValue?.toFixed(1)} {unit} ({babyPercentile}th percentile)
                              </p>
                            )}
                          </div>
                        );
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="p97" 
                      stroke="none" 
                      fill="hsl(var(--muted))" 
                      fillOpacity={0.3}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="p3" 
                      stroke="none" 
                      fill="hsl(var(--background))" 
                      fillOpacity={1}
                    />
                    <Line type="monotone" dataKey="p3" stroke="hsl(var(--muted-foreground))" strokeWidth={1} dot={false} strokeDasharray="3 3" />
                    <Line type="monotone" dataKey="p50" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="p97" stroke="hsl(var(--muted-foreground))" strokeWidth={1} dot={false} strokeDasharray="3 3" />
                    <Line 
                      type="monotone" 
                      dataKey="actual" 
                      stroke="hsl(142 76% 36%)" 
                      strokeWidth={3} 
                      dot={{ fill: "hsl(142 76% 36%)", strokeWidth: 2, r: 4 }}
                      connectNulls
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-muted-foreground text-center">
                WHO Growth Standards • Dashed lines show 1st and 99th percentiles
              </p>
          </div>

          {growthMeasurements.length === 0 && !showForm && (
            <p className="text-sm text-muted-foreground text-center py-4">
              Showing sample data. Add measurements to see your baby's actual growth.
            </p>
          )}
        </Card>

        <div className="space-y-3">
          <Button 
            variant="outline" 
            className="w-full h-14 rounded-2xl justify-between px-6 text-foreground group transition-all"
            onClick={handleReset}
            data-testid="button-reset-data"
          >
            <span className="flex items-center gap-3 font-medium">
              <Trash2 className="h-5 w-5 text-muted-foreground group-hover:text-destructive" />
              Reset All Data
            </span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full h-12 rounded-xl text-muted-foreground"
            onClick={() => setLocation("/onboarding")}
            data-testid="button-edit-profile"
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
