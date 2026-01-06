import { Log } from "@shared/schema";
import { 
  ComposedChart, 
  Bar, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from "recharts";
import { format, parseISO, subDays, startOfDay, isSameDay } from "date-fns";

interface IntakeChartProps {
  logs: Log[];
}

function getLogDate(log: Log): Date {
  if (log.type === "milk" && log.feedTime) {
    return parseISO(log.feedTime);
  }
  if (log.type === "sleep" && log.sleepEnd) {
    return parseISO(log.sleepEnd);
  }
  return parseISO(log.timestamp);
}

export function IntakeChart({ logs }: IntakeChartProps) {
  const data = Array.from({ length: 7 }).map((_, i) => {
    const date = subDays(new Date(), 6 - i);
    
    const milkLogs = logs.filter(log => 
      (log.type === "milk" || !log.type) && isSameDay(getLogDate(log), date)
    );
    const milkTotal = milkLogs.reduce((sum, log) => sum + (log.amountMl || 0), 0);
    
    const sleepLogs = logs.filter(log => 
      log.type === "sleep" && isSameDay(getLogDate(log), date)
    );
    const sleepTotal = sleepLogs.reduce((sum, log) => {
      if (log.sleepHours) {
        return sum + parseFloat(log.sleepHours);
      }
      return sum;
    }, 0);
    
    return {
      date: format(date, "EEE"),
      fullDate: format(date, "MMM d"),
      milkTotal,
      sleepTotal: Math.round(sleepTotal * 10) / 10,
    };
  });

  const maxMilk = Math.max(...data.map(d => d.milkTotal), 100);
  const maxSleep = Math.max(...data.map(d => d.sleepTotal), 1);

  return (
    <div className="h-[220px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
          <XAxis 
            dataKey="date" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
            dy={10}
          />
          <YAxis 
            yAxisId="left"
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
            domain={[0, maxMilk]}
            tickFormatter={(value) => `${value}`}
            width={40}
          />
          <YAxis 
            yAxisId="right"
            orientation="right"
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'hsl(147 60% 45%)', fontSize: 10 }}
            domain={[0, Math.ceil(maxSleep)]}
            tickFormatter={(value) => `${value}h`}
            width={35}
          />
          <Tooltip 
            cursor={{ fill: 'transparent' }}
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload;
                return (
                  <div className="bg-popover border border-border/50 shadow-lg rounded-xl p-3 text-xs">
                    <p className="font-bold text-foreground mb-2">{data.fullDate}</p>
                    <div className="space-y-1">
                      <p className="text-blue-500 font-medium flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-500" />
                        {data.milkTotal} ml milk
                      </p>
                      <p className="text-emerald-500 font-medium flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        {data.sleepTotal}h sleep
                      </p>
                    </div>
                  </div>
                );
              }
              return null;
            }}
          />
          <Bar 
            yAxisId="left"
            dataKey="milkTotal" 
            radius={[4, 4, 4, 4]} 
            barSize={28}
          >
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={index === 6 ? 'hsl(210 100% 55%)' : 'hsl(210 100% 55% / 0.4)'} 
              />
            ))}
          </Bar>
          <Line 
            yAxisId="right"
            type="monotone"
            dataKey="sleepTotal"
            stroke="hsl(147 60% 45%)"
            strokeWidth={3}
            dot={{ fill: 'hsl(147 60% 45%)', strokeWidth: 0, r: 4 }}
            activeDot={{ fill: 'hsl(147 60% 45%)', strokeWidth: 2, stroke: 'white', r: 6 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
      <div className="flex justify-center gap-6 mt-2 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded bg-blue-500" />
          <span>Milk (ml)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-emerald-500" />
          <span>Sleep (hrs)</span>
        </div>
      </div>
    </div>
  );
}
