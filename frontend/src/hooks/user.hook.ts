import { create } from "zustand";

export interface IUser {
  id: string;
  name: string;
  username: string;
  email: string;
}

const initialUser: IUser | null = null;

export const useUser = create((set) => ({
  user: initialUser,
  setUser: (user: IUser) => set({ user }),
}));
