import { create } from "zustand";

export interface IBoard {
  boardBackground: string;
  boardTitle: string;
  id: number;
}

const initialBoards: Array<IBoard> = [];

export interface IBoardStore {
  boards: IBoard[];
  showBoard: boolean;
  toggleShowBoard: () => void;
  addBoard: (board: IBoard) => void;
  setBoards: (boards: Array<IBoard>) => void;
}

export const useBoards = create<IBoardStore>((set) => ({
  boards: initialBoards,
  showBoard: false,
  toggleShowBoard: () =>
    set((state) => ({ ...state, showBoard: !state.showBoard })),
  setBoards: (boards: Array<IBoard>) => set((state) => ({ ...state, boards })),
  addBoard: (board: IBoard) =>
    set((state) => ({ ...state, boards: [board, ...state.boards] })),
}));
