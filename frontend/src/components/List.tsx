import { useLists, type IList, type IListTask } from "@/hooks";
import { useState } from "react";
import { CrossIcon } from "./CrossIcon";
import { PlusIcon } from "./PlusIcon";
import { api } from "@/api";

export interface IListProps {
  list: IList;
}

export interface IAddCard {
  boardId: number;
  listId: number;
  setToggleAddCard: React.Dispatch<React.SetStateAction<boolean>>;
}

function AddCard({ boardId, listId, setToggleAddCard }: IAddCard) {
  const [cardTitle, setCardTitle] = useState("");
  const { setLists } = useLists((state) => state);

  async function getListsByBoardId() {
    try {
      const response = await api.get("/lists/" + boardId);
      setLists(response?.data?.data as Array<IList>);
    } catch (err: any) {
      console.log("Something went wrong => ", err?.response);
    }
  }

  async function onAddNewCard() {
    try {
      await api.post("/tasks/", {
        listId: listId,
        title: cardTitle,
      });
      await getListsByBoardId();
      setToggleAddCard((prv) => !prv);
      //   addList(response?.data?.data as IList);
    } catch (err: any) {
      console.log("Something went wrong => ", err?.response);
    }
  }

  return (
    <div className="w-full bg-[#101204] p-2 rounded-xl flex flex-col gap-2 transition-all ease-in-out duration-150">
      <input
        type="text"
        className={`text-[#CECFD2] border rounded-md border-[#242528] hover:bg-[#2B2C2F] focus:border-[#8fb8f6] focus:ring-1 ring-[#8fb8f6] bg-[#242528] outline-none px-3 py-2 text-sm ease-in-out w-full`}
        placeholder="Enter anything..."
        value={cardTitle}
        onChange={(e) => setCardTitle(e.target.value)}
      />
      <div className="flex items-center gap-2">
        <button
          onClick={onAddNewCard}
          className="text-[#1f1f21] text-sm bg-[#669DF1] rounded-md px-3 py-1.5 font-medium hover:bg-[#8fb8f6] active:bg-[#adcbfb] ease-in-out"
        >
          Add Card
        </button>
        <div
          className="p-1.5 w-8 hover:bg-[#E3E4F21F] rounded-md text-[#CECFD2] ease-in-out cursor-pointer"
          onClick={() => setToggleAddCard((prv) => !prv)}
        >
          <CrossIcon />
        </div>
      </div>
    </div>
  );
}

export function List({ list }: IListProps) {
  const [toggleAddCard, setToggleAddCard] = useState(false);

  return (
    <div className="bg-[#101204] w-68 p-2 rounded-xl flex flex-col gap-2">
      <p className="text-[#CECFD2] font-semibold text-sm px-2">{list.title}</p>
      <div className="flex flex-col gap-2">
        {list.listTasks.map((listTask) => {
          return (
            <p className="w-full bg-[#242528] text-[#CECFD2] px-3 py-2 rounded-xl text-sm">
              {listTask.title}
            </p>
          );
        })}
      </div>
      {toggleAddCard ? (
        <AddCard
          listId={list.id}
          boardId={list.boardId}
          setToggleAddCard={setToggleAddCard}
        />
      ) : (
        <div
          onClick={() => setToggleAddCard((prv) => !prv)}
          className="flex hover:bg-[#E3E4F21F]  rounded-md text-[#A9ABAF] ease-in-out cursor-pointer items-center"
        >
          <div
            className="p-2 w-8"
            onClick={() => setToggleAddCard((prv) => !prv)}
          >
            <PlusIcon />
          </div>
          <p className="text-sm">Add a card</p>
        </div>
      )}
    </div>
  );
}
