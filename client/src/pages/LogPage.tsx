import { useStore } from "@/hooks/use-store";
import { Navigation } from "@/components/Navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertLogSchema, type InsertLog } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Trash2, Plus, Clock, Droplets, Moon, Target } from "lucide-react";
import { format, parseISO, differenceInMinutes, differenceInMonths, isToday, isYesterday, startOfDay } from "date-fns";
import { getRecommendedMetrics } from "@/lib/recommended-metrics";
import { IntakeChart } from "@/components/IntakeChart";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { OtterMascot } from "@/components/OtterMascot";
import { DateTimeWheelPicker } from "@/components/ScrollWheelPicker";

function formatDuration(startTime: string, endTime: string): string {
  const start = parseISO(startTime);
  const end = parseISO(endTime);
  const totalMinutes = Math.max(0, differenceInMinutes(end, start));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (totalMinutes === 0) return "0m";
  if (hours === 0) return `${minutes}m`;
  if (minutes === 0) return `${hours}h`;
  return `${hours}h ${minutes}m`;
}

function getCurrentDateTimeLocal(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60 * 1000);
  return local.toISOString().slice(0, 16);
}

export default function LogPage() {
  const { logs, addLog, deleteLog, profile } = useStore();
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"milk" | "sleep">("milk");

  const milkForm = useForm<InsertLog>({
    resolver: zodResolver(insertLogSchema),
    defaultValues: {
      amountMl: 120,
      note: "",
      type: "milk",
      feedTime: getCurrentDateTimeLocal()
    },
  });

  const sleepForm = useForm<InsertLog>({
    resolver: zodResolver(insertLogSchema),
    defaultValues: {
      sleepHours: "",
      note: "",
      type: "sleep",
      amountMl: 0,
      sleepStart: getCurrentDateTimeLocal(),
      sleepEnd: getCurrentDateTimeLocal()
    },
  });

  const onMilkSubmit = (data: InsertLog) => {
    const feedTimeISO = data.feedTime ? new Date(data.feedTime).toISOString() : new Date().toISOString();
    addLog({ ...data, type: "milk", feedTime: feedTimeISO });
    milkForm.reset({ amountMl: 120, note: "", type: "milk", feedTime: getCurrentDateTimeLocal() });
    setOpen(false);
  };

  const onSleepSubmit = (data: InsertLog) => {
    const sleepStartISO = data.sleepStart ? new Date(data.sleepStart).toISOString() : new Date().toISOString();
    const sleepEndISO = data.sleepEnd ? new Date(data.sleepEnd).toISOString() : new Date().toISOString();
    
    const start = new Date(sleepStartISO);
    const end = new Date(sleepEndISO);
    
    if (end <= start) {
      sleepForm.setError("sleepEnd", { 
        type: "manual", 
        message: "Wake time must be after sleep time" 
      });
      return;
    }
    
    const durationHours = ((end.getTime() - start.getTime()) / (1000 * 60 * 60)).toFixed(1);
    
    addLog({ 
      ...data, 
      type: "sleep", 
      amountMl: 0, 
      sleepStart: sleepStartISO, 
      sleepEnd: sleepEndISO,
      sleepHours: durationHours
    });
    sleepForm.reset({ sleepHours: "", note: "", type: "sleep", amountMl: 0, sleepStart: getCurrentDateTimeLocal(), sleepEnd: getCurrentDateTimeLocal() });
    setOpen(false);
  };

  const milkLogs = logs.filter(log => log.type === "milk" || !log.type);
  const sleepLogs = logs.filter(log => log.type === "sleep");

  const getLogDate = (log: typeof logs[0]): Date => {
    if (log.type === "sleep" && log.sleepEnd) return parseISO(log.sleepEnd);
    if (log.type === "milk" && log.feedTime) return parseISO(log.feedTime);
    return parseISO(log.timestamp);
  };

  const groupLogsByDay = (logsToGroup: typeof logs) => {
    const groups: { [key: string]: typeof logs } = {};
    
    logsToGroup.forEach(log => {
      const logDate = getLogDate(log);
      const dayKey = startOfDay(logDate).toISOString();
      if (!groups[dayKey]) groups[dayKey] = [];
      groups[dayKey].push(log);
    });

    return Object.entries(groups)
      .sort(([a], [b]) => new Date(b).getTime() - new Date(a).getTime())
      .map(([dateKey, dayLogs]) => ({
        date: new Date(dateKey),
        logs: dayLogs
      }));
  };

  const getDayLabel = (date: Date): string => {
    if (isToday(date)) return "Today";
    if (isYesterday(date)) return "Yesterday";
    return format(date, "EEEE, MMM d");
  };

  const groupedLogs = groupLogsByDay(logs);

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

      <header className="px-6 py-8 relative z-10">
        <div className="flex items-center gap-3">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground">Daily Log</h1>
            <p className="text-muted-foreground mt-1">Track {profile?.name}'s feeding and sleep</p>
          </div>
        </div>
      </header>

      <main className="px-6 space-y-8 relative z-10">
        <div className="relative">
          <div className="absolute -top-6 -right-2 z-10">
            <OtterMascot size="lg" animation="peek" />
          </div>
          <section className="bg-card p-6 rounded-3xl border border-border/50 shadow-sm relative">
          <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wide mb-6">Last 7 Days</h2>
          <IntakeChart logs={logs} />
          
          {profile && (() => {
            const ageMonths = differenceInMonths(new Date(), parseISO(profile.birthDate));
            const recommendedMetrics = getRecommendedMetrics(ageMonths);
            return (
              <div className="mt-6 p-3 bg-amber-50/80 dark:bg-amber-950/30 rounded-2xl border border-amber-200/50 dark:border-amber-800/30" data-testid="card-recommended-metrics-log">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                  <p className="text-xs font-bold text-amber-800 dark:text-amber-200">Daily Goals ({ageMonths}mo)</p>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
                  <div className="flex items-center gap-1.5">
                    <Droplets className="h-3.5 w-3.5 text-blue-500" />
                    <span className="font-semibold text-foreground">{recommendedMetrics.milkMlPerDay.min}-{recommendedMetrics.milkMlPerDay.max} ml</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Moon className="h-3.5 w-3.5 text-purple-500" />
                    <span className="font-semibold text-foreground">{recommendedMetrics.sleepHoursPerDay.min}-{recommendedMetrics.sleepHoursPerDay.max} hrs</span>
                  </div>
                </div>
              </div>
            );
          })()}
        </section>
        </div>

        <section>
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="text-lg font-bold text-foreground">Recent History</h2>
            <Dialog open={open} onOpenChange={(isOpen) => {
              setOpen(isOpen);
              if (isOpen) {
                milkForm.setValue("feedTime", getCurrentDateTimeLocal());
                sleepForm.setValue("sleepStart", getCurrentDateTimeLocal());
                sleepForm.setValue("sleepEnd", getCurrentDateTimeLocal());
              }
            }}>
              <DialogTrigger asChild>
                <Button size="icon" className="rounded-full shadow-lg bg-primary" data-testid="button-add-log">
                  <Plus className="h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md rounded-3xl">
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl text-center">Add Entry</DialogTitle>
                  <DialogDescription className="text-center text-muted-foreground">
                    Log milk intake or sleep
                  </DialogDescription>
                </DialogHeader>
                
                <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "milk" | "sleep")} className="w-full">
                  <TabsList className="grid w-full grid-cols-2 mb-4">
                    <TabsTrigger value="milk" className="gap-2" data-testid="tab-milk">
                      <Droplets className="h-4 w-4" /> Milk
                    </TabsTrigger>
                    <TabsTrigger value="sleep" className="gap-2" data-testid="tab-sleep">
                      <Moon className="h-4 w-4" /> Sleep
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="milk">
                    <Form {...milkForm}>
                      <form onSubmit={milkForm.handleSubmit(onMilkSubmit)} className="space-y-6 py-4">
                        <FormField
                          control={milkForm.control}
                          name="amountMl"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-center block text-muted-foreground">Amount (ml)</FormLabel>
                              <div className="flex flex-col items-center justify-center p-6 bg-secondary/20 rounded-3xl">
                                <FormControl>
                                  <div className="relative w-32">
                                    <Input 
                                      type="number" 
                                      className="text-center text-4xl font-bold h-20 bg-transparent border-none focus-visible:ring-0 p-0" 
                                      value={field.value || ""}
                                      onChange={e => {
                                        const val = e.target.value;
                                        field.onChange(val === "" ? 0 : parseFloat(val));
                                      }}
                                      data-testid="input-milk-amount"
                                    />
                                    <span className="absolute right-2 bottom-6 text-sm font-medium text-muted-foreground">ml</span>
                                  </div>
                                </FormControl>
                                <FormMessage />
                              </div>
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={milkForm.control}
                          name="feedTime"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-muted-foreground flex items-center gap-2">
                                <Clock className="h-4 w-4" /> Feed Time
                              </FormLabel>
                              <FormControl>
                                <DateTimeWheelPicker
                                  value={field.value ?? ""}
                                  onChange={field.onChange}
                                  className="bg-muted/30"
                                  data-testid="input-feed-time"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={milkForm.control}
                          name="note"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Textarea 
                                  placeholder="Add a note (e.g. fussy, slept after)..." 
                                  className="resize-none rounded-2xl bg-muted/30 border-transparent focus:bg-card transition-all"
                                  {...field}
                                  value={field.value ?? ""}
                                  data-testid="input-milk-note"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button type="submit" className="w-full h-12 rounded-xl font-bold text-lg" data-testid="button-save-milk">
                          Save Milk Entry
                        </Button>
                      </form>
                    </Form>
                  </TabsContent>

                  <TabsContent value="sleep">
                    <Form {...sleepForm}>
                      <form onSubmit={sleepForm.handleSubmit(onSleepSubmit)} className="space-y-6 py-4">
                        <FormField
                          control={sleepForm.control}
                          name="sleepStart"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-muted-foreground flex items-center gap-2">
                                <Moon className="h-4 w-4" /> Fell Asleep
                              </FormLabel>
                              <FormControl>
                                <DateTimeWheelPicker
                                  value={field.value ?? ""}
                                  onChange={field.onChange}
                                  className="bg-purple-50 dark:bg-purple-950/30"
                                  data-testid="input-sleep-start"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={sleepForm.control}
                          name="sleepEnd"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-muted-foreground flex items-center gap-2">
                                <Clock className="h-4 w-4" /> Woke Up
                              </FormLabel>
                              <FormControl>
                                <DateTimeWheelPicker
                                  value={field.value ?? ""}
                                  onChange={field.onChange}
                                  className="bg-purple-50 dark:bg-purple-950/30"
                                  data-testid="input-sleep-end"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={sleepForm.control}
                          name="note"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Textarea 
                                  placeholder="Add a note (e.g. nap, restless)..." 
                                  className="resize-none rounded-2xl bg-muted/30 border-transparent focus:bg-card transition-all"
                                  {...field}
                                  value={field.value ?? ""}
                                  data-testid="input-sleep-note"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button type="submit" className="w-full h-12 rounded-xl font-bold text-lg bg-purple-600 hover:bg-purple-700" data-testid="button-save-sleep">
                          Save Sleep Entry
                        </Button>
                      </form>
                    </Form>
                  </TabsContent>
                </Tabs>
              </DialogContent>
            </Dialog>
          </div>

          <div className="space-y-6">
            {logs.length === 0 ? (
              <p className="text-center text-muted-foreground py-10">No logs yet. Tap + to start!</p>
            ) : (
              groupedLogs.map((group) => (
                <div key={group.date.toISOString()} className="space-y-3">
                  <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wide sticky top-0 bg-background py-2">
                    {getDayLabel(group.date)}
                  </h3>
                  <AnimatePresence>
                    {group.logs.map((log) => (
                      <motion.div
                        key={log.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, height: 0 }}
                        className="group flex items-center justify-between bg-card p-4 rounded-2xl border border-border/40 shadow-sm hover:shadow-md transition-all"
                        data-testid={`log-entry-${log.id}`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${
                            log.type === "sleep" ? "bg-purple-50 dark:bg-purple-950/50 text-purple-500" : "bg-blue-50 dark:bg-blue-950/50 text-blue-500"
                          }`}>
                            {log.type === "sleep" ? <Moon className="h-5 w-5" /> : <Droplets className="h-5 w-5" />}
                          </div>
                          <div>
                            <p className="font-bold text-foreground">
                              {log.type === "sleep" 
                                ? (log.sleepStart && log.sleepEnd 
                                    ? formatDuration(log.sleepStart, log.sleepEnd)
                                    : `${log.sleepHours || 0} hours`)
                                : `${log.amountMl} ml`
                              }
                            </p>
                            <div className="flex items-center text-xs text-muted-foreground gap-2">
                              <Clock className="h-3 w-3" />
                              {log.type === "sleep" && log.sleepStart && log.sleepEnd ? (
                                <span>
                                  {format(parseISO(log.sleepStart), "h:mm a")} - {format(parseISO(log.sleepEnd), "h:mm a")}
                                </span>
                              ) : log.type === "milk" && log.feedTime ? (
                                <span>{format(parseISO(log.feedTime), "h:mm a")}</span>
                              ) : (
                                <span>{format(parseISO(log.timestamp), "h:mm a")}</span>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {log.note && (
                            <span className="text-xs bg-muted px-2 py-1 rounded-md text-muted-foreground max-w-[80px] truncate hidden sm:block">
                              {log.note}
                            </span>
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                            onClick={() => deleteLog(log.id)}
                            data-testid={`button-delete-log-${log.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      <Navigation />
    </div>
  );
}
