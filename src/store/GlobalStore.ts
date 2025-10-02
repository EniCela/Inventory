import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Jobsite } from "../types/JobsType";

interface JobsiteStore {
  jobsites: Jobsite[];
  setAll: (jobsites: Jobsite[]) => void;
  add: (jobsite: Jobsite) => void;
  update: (jobsite: Jobsite) => void;
}

export const useJobsiteStore = create<JobsiteStore>()(
  persist(
    (set) => ({
      jobsites: [],
      setAll: (jobsites) => set({ jobsites }),
      add: (jobsite) =>
        set((state) => ({ jobsites: [...state.jobsites, jobsite] })),
      update: (jobsite) =>
        set((state) => ({
          jobsites: state.jobsites.map((j) => (j.id === jobsite.id ? jobsite : j)),
        })),
    }),
    {
      name: "jobsites-storage", 
      storage: {
        getItem: (name) => {
          const item = localStorage.getItem(name);
          return item ? JSON.parse(item) : null;
        },
        setItem: (name, value) => {
          localStorage.setItem(name, JSON.stringify(value));
          return Promise.resolve();
        },
        removeItem: (name) => {
          localStorage.removeItem(name);
          return Promise.resolve();
        },
      },
    }
  )
);
