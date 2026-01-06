import { useStore } from "@/hooks/use-store";
import { Navigation } from "@/components/Navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertLogSchema, type InsertLog } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Trash2, Plus, Clock, Droplets } from "lucide-react";
import { format, parseISO } from "date-fns";
import { IntakeChart } from "@/components/IntakeChart";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";

export default function LogPage() {
  const { logs, addLog, deleteLog, profile } = useStore();
  const [open, setOpen] = useState(false);

  const form = useForm<InsertLog>({
    resolver: zodResolver(insertLogSchema),
    defaultValues: {
      amountMl: 0,
      note: "",
      type: "milk"
    },
  });

  const onSubmit = (data: InsertLog) => {
    // Backend schema expects profileId and timestamp, but insertLogSchema omits them?
    // Wait, insertLogSchema only has amount, note, type.
    // The store adds profileId and timestamp.
    addLog(data);
    form.reset();
    setOpen(false);
  };

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0 md:pl-20 w-full overflow-x-hidden">
      <header className="px-6 py-8">
        <h1 className="text-3xl font-display font-bold text-foreground">Feeding Log</h1>
        <p className="text-muted-foreground mt-1">Track {profile?.name}'s intake</p>
      </header>

      <main className="px-6 space-y-8">
        {/* Weekly Chart */}
        <section className="bg-white p-6 rounded-3xl border border-border/50 shadow-sm">
          <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wide mb-6">Last 7 Days</h2>
          <IntakeChart logs={logs} />
          
          {/* Reassurance Text based on data (mock logic for demo) */}
          <div className="mt-6 p-4 bg-secondary/30 rounded-2xl text-sm text-muted-foreground">
            <p>
              <span className="font-bold text-secondary-foreground">Insight: </span> 
              Typical intake for this age is roughly 750-900ml per day. You're doing great!
            </p>
          </div>
        </section>

        {/* Recent Logs List */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Recent History</h2>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button size="icon" className="h-8 w-8 rounded-full shadow-lg bg-primary hover:bg-primary/90">
                  <Plus className="h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md rounded-3xl">
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl text-center">Log Feed</DialogTitle>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
                    <FormField
                      control={form.control}
                      name="amountMl"
                      render={({ field }) => (
                        <FormItem>
                          <div className="flex flex-col items-center justify-center p-6 bg-secondary/20 rounded-3xl mb-4">
                            <FormControl>
                              <div className="relative w-32">
                                <Input 
                                  type="number" 
                                  className="text-center text-4xl font-bold h-20 bg-transparent border-none focus-visible:ring-0 p-0" 
                                  {...field}
                                  onChange={e => field.onChange(parseFloat(e.target.value))} 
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
                      control={form.control}
                      name="note"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Textarea 
                              placeholder="Add a note (e.g. fussy, slept after)..." 
                              className="resize-none rounded-2xl bg-muted/30 border-transparent focus:bg-white transition-all"
                              {...field}
                              value={field.value ?? ""}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="w-full h-12 rounded-xl font-bold text-lg">
                      Save Entry
                    </Button>
                  </form>
                </Form>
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
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center">
                        <Droplets className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground">{log.amountMl} ml</p>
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
