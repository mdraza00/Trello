import { create } from "zustand";

export interface IListTask {
  id: number;
  listId: number;
  title: string;
}

export interface IList {
  boardId: number;
  title: string;
  id: number;
  listTasks: Array<IListTask>;
}

const initialLists: Array<IList> = [];

export interface IListStore {
  lists: IList[];
  addList: (list: IList) => void;
  setLists: (lists: Array<IList>) => void;
}

export const useLists = create<IListStore>((set) => ({
  lists: initialLists,
  setLists: (lists: Array<IList>) => set((state) => ({ ...state, lists })),
  addList: (list: IList) =>
    set((state) => ({ ...state, lists: [list, ...state.lists] })),
}));
