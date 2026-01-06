import { useStore } from "@/hooks/use-store";
import { Navigation } from "@/components/Navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertLogSchema, type InsertLog } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Trash2, Plus, Clock, Droplets, Moon } from "lucide-react";
import { format, parseISO } from "date-fns";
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

export default function LogPage() {
  const { logs, addLog, deleteLog, profile } = useStore();
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"milk" | "sleep">("milk");

  const milkForm = useForm<InsertLog>({
    resolver: zodResolver(insertLogSchema),
    defaultValues: {
      amountMl: 120,
      note: "",
      type: "milk"
    },
  });

  const sleepForm = useForm<InsertLog>({
    resolver: zodResolver(insertLogSchema),
    defaultValues: {
      sleepHours: "",
      note: "",
      type: "sleep",
      amountMl: 0
    },
  });

  const onMilkSubmit = (data: InsertLog) => {
    addLog({ ...data, type: "milk" });
    milkForm.reset({ amountMl: 120, note: "", type: "milk" });
    setOpen(false);
  };

  const onSleepSubmit = (data: InsertLog) => {
    addLog({ ...data, type: "sleep", amountMl: 0 });
    sleepForm.reset({ sleepHours: "", note: "", type: "sleep", amountMl: 0 });
    setOpen(false);
  };

  const milkLogs = logs.filter(log => log.type === "milk" || !log.type);
  const sleepLogs = logs.filter(log => log.type === "sleep");

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0 md:pl-20 w-full overflow-x-hidden">
      <header className="px-6 py-8">
        <h1 className="text-3xl font-display font-bold text-foreground">Daily Log</h1>
        <p className="text-muted-foreground mt-1">Track {profile?.name}'s feeding and sleep</p>
      </header>

      <main className="px-6 space-y-8">
        {/* Weekly Chart */}
        <section className="bg-white p-6 rounded-3xl border border-border/50 shadow-sm">
          <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wide mb-6">Milk Intake - Last 7 Days</h2>
          <IntakeChart logs={milkLogs} />
          
          <div className="mt-6 p-4 bg-secondary/30 rounded-2xl text-sm text-muted-foreground">
            <p>
              <span className="font-bold text-secondary-foreground">Insight: </span> 
              Typical intake for this age is roughly 750-900ml per day. You're doing great!
            </p>
          </div>
        </section>

        {/* Log Entry Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Recent History</h2>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button size="icon" className="rounded-full shadow-lg bg-primary hover:bg-primary/90" data-testid="button-add-log">
                  <Plus className="h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md rounded-3xl">
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl text-center">Add Entry</DialogTitle>
                  <DialogDescription className="text-center text-muted-foreground">
                    Log milk intake or sleep hours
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
                          name="note"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Textarea 
                                  placeholder="Add a note (e.g. fussy, slept after)..." 
                                  className="resize-none rounded-2xl bg-muted/30 border-transparent focus:bg-white transition-all"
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
                          name="sleepHours"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-center block text-muted-foreground">Sleep Duration</FormLabel>
                              <div className="flex flex-col items-center justify-center p-6 bg-purple-50 rounded-3xl">
                                <FormControl>
                                  <div className="relative w-32">
                                    <Input 
                                      type="number" 
                                      step="0.5"
                                      min="0"
                                      max="24"
                                      className="text-center text-4xl font-bold h-20 bg-transparent border-none focus-visible:ring-0 p-0" 
                                      value={field.value || ""}
                                      onChange={e => field.onChange(e.target.value)}
                                      data-testid="input-sleep-hours"
                                    />
                                    <span className="absolute right-0 bottom-6 text-sm font-medium text-muted-foreground">hrs</span>
                                  </div>
                                </FormControl>
                                <FormMessage />
                              </div>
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
                                  className="resize-none rounded-2xl bg-muted/30 border-transparent focus:bg-white transition-all"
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

          <div className="space-y-4">
            <AnimatePresence>
              {logs.length === 0 ? (
                <p className="text-center text-muted-foreground py-10">No logs yet. Tap + to start!</p>
              ) : (
                logs.map((log) => (
                  <motion.div
                    key={log.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    className="group flex items-center justify-between bg-white p-4 rounded-2xl border border-border/40 shadow-sm hover:shadow-md transition-all"
                    data-testid={`log-entry-${log.id}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${
                        log.type === "sleep" ? "bg-purple-50 text-purple-500" : "bg-blue-50 text-blue-500"
                      }`}>
                        {log.type === "sleep" ? <Moon className="h-5 w-5" /> : <Droplets className="h-5 w-5" />}
                      </div>
                      <div>
                        <p className="font-bold text-foreground">
                          {log.type === "sleep" 
                            ? `${log.sleepHours || 0} hours` 
                            : `${log.amountMl} ml`
                          }
                        </p>
                        <div className="flex items-center text-xs text-muted-foreground gap-2">
                          <Clock className="h-3 w-3" />
                          {format(parseISO(log.timestamp), "h:mm a · MMM d")}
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
                ))
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>

      <Navigation />
    </div>
  );
}
