import { useState, useEffect } from "react";
import { type InsertProfile, type Profile, type InsertLog, type Log, type InsertGrowth, type GrowthMeasurement } from "@shared/schema";
import { toast } from "@/hooks/use-toast";

const STORAGE_KEYS = {
  PROFILE: "baby_steps_profile",
  LOGS: "baby_steps_logs",
  GROWTH: "baby_steps_growth",
};

export function useStore() {
  const [profile, setProfileState] = useState<Profile | null>(null);
  const [logs, setLogsState] = useState<Log[]>([]);
  const [growthMeasurements, setGrowthState] = useState<GrowthMeasurement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedProfile = localStorage.getItem(STORAGE_KEYS.PROFILE);
      const storedLogs = localStorage.getItem(STORAGE_KEYS.LOGS);
      const storedGrowth = localStorage.getItem(STORAGE_KEYS.GROWTH);

      if (storedProfile) {
        const parsed = JSON.parse(storedProfile);
        if (!parsed.sex) {
          parsed.sex = "male";
          localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(parsed));
        }
        setProfileState(parsed);
      }
      if (storedLogs) {
        setLogsState(JSON.parse(storedLogs));
      }
      if (storedGrowth) {
        const growthData = JSON.parse(storedGrowth);
        const profileData = storedProfile ? JSON.parse(storedProfile) : null;
        const profileSex = profileData?.sex || "male";
        const updated = growthData.map((m: GrowthMeasurement) => ({
          ...m,
          sex: m.sex || profileSex,
        }));
        if (JSON.stringify(updated) !== JSON.stringify(growthData)) {
          localStorage.setItem(STORAGE_KEYS.GROWTH, JSON.stringify(updated));
        }
        setGrowthState(updated);
      }
    } catch (error) {
      console.error("Failed to load local data", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveProfile = (data: InsertProfile) => {
    const newProfile: Profile = {
      ...data,
      id: 1,
      createdAt: new Date(),
    };
    
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(newProfile));
      setProfileState(newProfile);
      toast({
        title: "Profile Saved",
        description: `Welcome to the world, ${newProfile.name}!`,
      });
      return newProfile;
    } catch (err) {
      toast({ title: "Error", description: "Could not save profile", variant: "destructive" });
      throw err;
    }
  };

  const addLog = (data: InsertLog) => {
    if (!profile) return;

    const logType = data.type || "milk";
    const newLog: Log = {
      id: Date.now(),
      profileId: profile.id,
      timestamp: new Date().toISOString(),
      amountMl: data.amountMl || 0,
      sleepHours: data.sleepHours || null,
      feedTime: data.feedTime || null,
      sleepStart: data.sleepStart || null,
      sleepEnd: data.sleepEnd || null,
      note: data.note || null,
      type: logType,
    };

    try {
      const updatedLogs = [newLog, ...logs];
      localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(updatedLogs));
      setLogsState(updatedLogs);
      
      const description = logType === "sleep" 
        ? `${data.sleepHours || 0} hours of sleep recorded.`
        : `${newLog.amountMl}ml recorded.`;
      
      toast({
        title: "Log Added",
        description,
      });
      return newLog;
    } catch (err) {
      toast({ title: "Error", description: "Could not save log", variant: "destructive" });
      throw err;
    }
  };

  const deleteLog = (id: number) => {
    try {
      const updatedLogs = logs.filter((l) => l.id !== id);
      localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(updatedLogs));
      setLogsState(updatedLogs);
      toast({ title: "Log Deleted", description: "Entry removed successfully." });
    } catch (err) {
      toast({ title: "Error", description: "Could not delete log", variant: "destructive" });
    }
  };

  const addGrowthMeasurement = (data: InsertGrowth) => {
    if (!profile) return;

    const newMeasurement: GrowthMeasurement = {
      id: Date.now(),
      profileId: profile.id,
      date: data.date,
      weightKg: data.weightKg || null,
      heightCm: data.heightCm || null,
      sex: data.sex,
    };

    try {
      const updated = [...growthMeasurements, newMeasurement].sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
      );
      localStorage.setItem(STORAGE_KEYS.GROWTH, JSON.stringify(updated));
      setGrowthState(updated);
      
      toast({
        title: "Growth Recorded",
        description: "Measurement saved successfully.",
      });
      return newMeasurement;
    } catch (err) {
      toast({ title: "Error", description: "Could not save measurement", variant: "destructive" });
      throw err;
    }
  };

  const deleteGrowthMeasurement = (id: number) => {
    try {
      const updated = growthMeasurements.filter((m) => m.id !== id);
      localStorage.setItem(STORAGE_KEYS.GROWTH, JSON.stringify(updated));
      setGrowthState(updated);
      toast({ title: "Measurement Deleted", description: "Entry removed successfully." });
    } catch (err) {
      toast({ title: "Error", description: "Could not delete measurement", variant: "destructive" });
    }
  };

  const clearData = () => {
    localStorage.removeItem(STORAGE_KEYS.PROFILE);
    localStorage.removeItem(STORAGE_KEYS.LOGS);
    localStorage.removeItem(STORAGE_KEYS.GROWTH);
    setProfileState(null);
    setLogsState([]);
    setGrowthState([]);
    toast({ title: "Reset Complete", description: "All data cleared." });
  };

  return {
    profile,
    logs,
    growthMeasurements,
    loading,
    saveProfile,
    addLog,
    deleteLog,
    addGrowthMeasurement,
    deleteGrowthMeasurement,
    clearData,
  };
}
