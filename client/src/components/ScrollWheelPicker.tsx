import { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ScrollColumnProps {
  items: { value: string | number; label: string }[];
  value: string | number;
  onChange: (value: string | number) => void;
  itemHeight?: number;
}

function ScrollColumn({ items, value, onChange, itemHeight = 40 }: ScrollColumnProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isScrolling, setIsScrolling] = useState(false);

  const currentIndex = items.findIndex(item => item.value === value);

  useEffect(() => {
    if (containerRef.current && !isScrolling) {
      const scrollTop = currentIndex * itemHeight;
      containerRef.current.scrollTo({ top: scrollTop, behavior: "smooth" });
    }
  }, [currentIndex, itemHeight, isScrolling]);

  const handleScroll = () => {
    if (!containerRef.current) return;
    setIsScrolling(true);
    
    const scrollTop = containerRef.current.scrollTop;
    const index = Math.round(scrollTop / itemHeight);
    const clampedIndex = Math.max(0, Math.min(index, items.length - 1));
    
    if (items[clampedIndex] && items[clampedIndex].value !== value) {
      onChange(items[clampedIndex].value);
    }
  };

  const handleScrollEnd = () => {
    if (!containerRef.current) return;
    setIsScrolling(false);
    
    const scrollTop = containerRef.current.scrollTop;
    const index = Math.round(scrollTop / itemHeight);
    const targetScroll = index * itemHeight;
    containerRef.current.scrollTo({ top: targetScroll, behavior: "smooth" });
  };

  return (
    <div className="relative h-[120px] flex-1">
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="h-[40px] bg-gradient-to-b from-card to-transparent" />
        <div className="h-[40px] border-y border-primary/20 bg-primary/5" />
        <div className="h-[40px] bg-gradient-to-t from-card to-transparent" />
      </div>
      <div
        ref={containerRef}
        className="h-full overflow-y-auto scrollbar-hide snap-y snap-mandatory"
        onScroll={handleScroll}
        onTouchEnd={handleScrollEnd}
        onMouseUp={handleScrollEnd}
        style={{ scrollSnapType: "y mandatory" }}
      >
        <div style={{ height: itemHeight }} />
        {items.map((item, index) => (
          <div
            key={`${item.value}-${index}`}
            className={cn(
              "flex items-center justify-center font-medium transition-all snap-center",
              item.value === value 
                ? "text-foreground text-lg" 
                : "text-muted-foreground/50 text-base"
            )}
            style={{ height: itemHeight }}
            onClick={() => onChange(item.value)}
          >
            {item.label}
          </div>
        ))}
        <div style={{ height: itemHeight }} />
      </div>
    </div>
  );
}

interface DateTimeWheelPickerProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function DateTimeWheelPicker({ value, onChange, className }: DateTimeWheelPickerProps) {
  const date = value ? new Date(value) : new Date();
  
  const currentMonth = date.getMonth();
  const currentDay = date.getDate();
  const currentHour = date.getHours();
  const currentMinute = date.getMinutes();

  const months = [
    { value: 0, label: "Jan" },
    { value: 1, label: "Feb" },
    { value: 2, label: "Mar" },
    { value: 3, label: "Apr" },
    { value: 4, label: "May" },
    { value: 5, label: "Jun" },
    { value: 6, label: "Jul" },
    { value: 7, label: "Aug" },
    { value: 8, label: "Sep" },
    { value: 9, label: "Oct" },
    { value: 10, label: "Nov" },
    { value: 11, label: "Dec" },
  ];

  const days = Array.from({ length: 31 }, (_, i) => ({
    value: i + 1,
    label: String(i + 1).padStart(2, "0"),
  }));

  const hours = Array.from({ length: 24 }, (_, i) => ({
    value: i,
    label: String(i).padStart(2, "0"),
  }));

  const minutes = Array.from({ length: 60 }, (_, i) => ({
    value: i,
    label: String(i).padStart(2, "0"),
  }));

  const updateDateTime = (field: "month" | "day" | "hour" | "minute", newValue: number) => {
    const newDate = new Date(date);
    
    if (field === "month") newDate.setMonth(newValue);
    if (field === "day") newDate.setDate(newValue);
    if (field === "hour") newDate.setHours(newValue);
    if (field === "minute") newDate.setMinutes(newValue);

    const offset = newDate.getTimezoneOffset();
    const local = new Date(newDate.getTime() - offset * 60 * 1000);
    onChange(local.toISOString().slice(0, 16));
  };

  return (
    <div className={cn("rounded-2xl p-4", className)}>
      <div className="flex gap-3">
        <div className="flex-1 bg-secondary/50 dark:bg-secondary/30 rounded-xl p-2">
          <p className="text-[10px] font-bold text-muted-foreground text-center uppercase tracking-wide mb-1">Date</p>
          <div className="flex gap-1">
            <ScrollColumn
              items={months}
              value={currentMonth}
              onChange={(v) => updateDateTime("month", v as number)}
            />
            <ScrollColumn
              items={days}
              value={currentDay}
              onChange={(v) => updateDateTime("day", v as number)}
            />
          </div>
        </div>
        <div className="flex-1 bg-secondary/50 dark:bg-secondary/30 rounded-xl p-2">
          <p className="text-[10px] font-bold text-muted-foreground text-center uppercase tracking-wide mb-1">Time</p>
          <div className="flex gap-1 items-center">
            <ScrollColumn
              items={hours}
              value={currentHour}
              onChange={(v) => updateDateTime("hour", v as number)}
            />
            <div className="flex items-center text-muted-foreground font-bold text-lg">:</div>
            <ScrollColumn
              items={minutes}
              value={currentMinute}
              onChange={(v) => updateDateTime("minute", v as number)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
