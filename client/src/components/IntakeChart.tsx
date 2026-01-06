import { Log } from "@shared/schema";
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { format, parseISO, subDays, startOfDay, isSameDay } from "date-fns";

interface IntakeChartProps {
  logs: Log[];
}

export function IntakeChart({ logs }: IntakeChartProps) {
  // Generate last 7 days data
  const data = Array.from({ length: 7 }).map((_, i) => {
    const date = subDays(new Date(), 6 - i);
    const dayLogs = logs.filter(log => isSameDay(parseISO(log.timestamp), date));
    const total = dayLogs.reduce((sum, log) => sum + log.amountMl, 0);
    
    return {
      date: format(date, "EEE"), // Mon, Tue...
      fullDate: format(date, "MMM d"),
      amount: total,
    };
  });

  return (
    <div className="h-[200px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
          <XAxis 
            dataKey="date" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }} 
            dy={10}
          />
          <Tooltip 
            cursor={{ fill: 'transparent' }}
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload;
                return (
                  <div className="bg-popover border border-border/50 shadow-lg rounded-xl p-3 text-xs">
                    <p className="font-bold text-foreground mb-1">{data.fullDate}</p>
                    <p className="text-primary font-medium">{data.amount} ml</p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Bar dataKey="amount" radius={[6, 6, 6, 6]} barSize={32}>
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={index === 6 ? 'hsl(var(--primary))' : 'hsl(var(--primary) / 0.3)'} 
                className="transition-all duration-300 hover:opacity-80"
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
