import { useState } from "react";
import { CrossIcon } from "./CrossIcon";
import { api } from "@/api";
import { useLists, type IList } from "@/hooks";

export interface IAddList {
  boardId: string | undefined;
  setToggleAddList: React.Dispatch<React.SetStateAction<boolean>>;
}

export function AddList({ boardId, setToggleAddList }: IAddList) {
  const [listTitle, setListTitle] = useState("");
  const { addList } = useLists((state) => state);

  async function onAddNewList() {
    try {
      const response = await api.post("/lists/", {
        boardId: Number(boardId),
        title: listTitle,
      });
      addList(response?.data?.data as IList);
    } catch (err: any) {
      console.log("Something went wrong => ", err?.response);
    }
  }

  return (
    <div className="min-w-68 bg-[#101204] p-2 rounded-xl flex flex-col gap-2 transition-all ease-in-out duration-150">
      <input
        type="text"
        className={`text-[#CECFD2] border rounded-md border-[#7e8188] hover:bg-[#2B2C2F] focus:border-[#8fb8f6] focus:ring-1 ring-[#8fb8f6] bg-[#242528] outline-none px-3 py-2 text-sm ease-in-out w-full`}
        placeholder="Enter list name..."
        value={listTitle}
        onChange={(e) => setListTitle(e.target.value)}
      />
      <div className="flex items-center gap-2">
        <button
          onClick={onAddNewList}
          className="text-[#1f1f21] text-md bg-[#669DF1] rounded-md px-3 py-1.5 font-medium hover:bg-[#8fb8f6] active:bg-[#adcbfb] ease-in-out"
        >
          Add list
        </button>
        <div
          className="p-1.5 w-8 hover:bg-[#E3E4F21F] rounded-md text-[#CECFD2] ease-in-out cursor-pointer"
          onClick={() => setToggleAddList((prv) => !prv)}
        >
          <CrossIcon />
        </div>
      </div>
    </div>
  );
}
