import { type Profile, type InsertProfile, type Log, type InsertLog } from "@shared/schema";

export interface IStorage {
  getProfile(): Promise<Profile | undefined>;
  updateProfile(profile: InsertProfile): Promise<Profile>;
  
  getLogs(): Promise<Log[]>;
  createLog(log: InsertLog): Promise<Log>;
  deleteLog(id: number): Promise<void>;
}

export class MemStorage implements IStorage {
  private profile: Profile | undefined;
  private logs: Map<number, Log>;
  private logIdCounter: number;

  constructor() {
    this.logs = new Map();
    this.logIdCounter = 1;
  }

  async getProfile(): Promise<Profile | undefined> {
    return this.profile;
  }

  async updateProfile(insertProfile: InsertProfile): Promise<Profile> {
    const newProfile: Profile = {
      ...insertProfile,
      id: 1, // Single profile for local app
      createdAt: this.profile?.createdAt || new Date(),
    };
    this.profile = newProfile;
    return newProfile;
  }

  async getLogs(): Promise<Log[]> {
    return Array.from(this.logs.values()).sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }

  async createLog(insertLog: InsertLog): Promise<Log> {
    const id = this.logIdCounter++;
    const log: Log = { 
      ...insertLog, 
      id,
      note: insertLog.note ?? null,
      type: insertLog.type ?? "milk"
    };
    this.logs.set(id, log);
    return log;
  }

  async deleteLog(id: number): Promise<void> {
    this.logs.delete(id);
  }
}

export const storage = new MemStorage();
