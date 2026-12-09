import { create } from "zustand";

export interface IUser {
  id: string;
  name: string;
  username: string;
  email: string;
}

export interface IUserStore {
  user: IUser | null;
  setUser: (user: IUser) => void;
}

const initialUser: IUser | null = null;

export const useUser = create<IUserStore>((set) => ({
  user: initialUser,
  setUser: (user: IUser) => set({ user }),
}));
