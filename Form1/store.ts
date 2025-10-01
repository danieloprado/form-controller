import { create } from "zustand";

export interface FormState {
  name: string;
  setName: (value: string) => void;

  email: string;
  setEmail: (value: string) => void;
}

export const useFormStore = create<FormState>((set) => ({
  name: "",
  setName: (value) => set(() => ({ name: value })),

  email: "",
  setEmail: (value) => set(() => ({ email: value })),
}));