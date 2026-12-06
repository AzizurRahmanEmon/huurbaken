import { create } from "zustand";

export type ContactStatus = "idle" | "loading" | "success" | "error";

type ContactState = {
  status: ContactStatus;
  message: string;
  errors: Record<string, string>;
  address: string;
  setAddress: (address: string) => void;
  setStatus: (status: ContactStatus, message?: string) => void;
  setErrors: (errors: Record<string, string>) => void;
  reset: () => void;
};

export const useContactStore = create<ContactState>()((set) => ({
  status: "idle",
  message: "",
  errors: {},
  address: "",
  setAddress: (address) => set({ address }),
  setStatus: (status, message = "") => set({ status, message }),
  setErrors: (errors) => set({ errors }),
  reset: () => set({ status: "idle", message: "", errors: {} }),
}));
