import { useState, useEffect } from "react";
import { type InsertProfile, type Profile, type InsertLog, type Log } from "@shared/schema";
import { toast } from "@/hooks/use-toast";

const STORAGE_KEYS = {
  PROFILE: "baby_steps_profile",
  LOGS: "baby_steps_logs",
};

export function useStore() {
  const [profile, setProfileState] = useState<Profile | null>(null);
  const [logs, setLogsState] = useState<Log[]>([]);
  const [loading, setLoading] = useState(true);

  // Load from local storage on mount
  useEffect(() => {
    try {
      const storedProfile = localStorage.getItem(STORAGE_KEYS.PROFILE);
      const storedLogs = localStorage.getItem(STORAGE_KEYS.LOGS);

      if (storedProfile) {
        setProfileState(JSON.parse(storedProfile));
      }
      if (storedLogs) {
        setLogsState(JSON.parse(storedLogs));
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
      id: 1, // Single profile for local MVP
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

  const clearData = () => {
    localStorage.removeItem(STORAGE_KEYS.PROFILE);
    localStorage.removeItem(STORAGE_KEYS.LOGS);
    setProfileState(null);
    setLogsState([]);
    toast({ title: "Reset Complete", description: "All data cleared." });
  };

  return {
    profile,
    logs,
    loading,
    saveProfile,
    addLog,
    deleteLog,
    clearData,
  };
}
