import { api } from "@/api";
import { type IBoard } from "@/hooks";
import { PlusIcon } from "@/components";
import { useEffect, useState } from "react";
import { useParams } from "react-router";

export function Board() {
  const [board, setBoard] = useState<IBoard | null>(null);
  const [toggleAddList, setToggleAddList] = useState();
  const { boardId } = useParams<{ boardId: string }>();
  useEffect(() => {
    async function getBoardById() {
      try {
        const response = await api.get("/boards/" + boardId);
        setBoard(response?.data?.data as IBoard);
      } catch (err: any) {
        console.log("Something went wrong => ", err?.response);
      }
    }
    getBoardById();
  }, []);
  return (
    <div
      style={{
        backgroundImage: `url(${board?.boardBackground.split("?")[0]})`,
        backgroundSize: "100%",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      className="flex-1 relative p-3"
    >
      {/* <div className="absolute top-0 border px-3 py-3 border-black w-full z-10"> */}
      <button
        className="bg-[#FFFFFF3D] hover:bg-[#FFFFFF33] flex p-3 rounded-xl w-68 items-center gap-1 text-[#ffffff]"
        onClick={() => {}}
      >
        {" "}
        <div className="w-4 h-4">
          <PlusIcon />
        </div>
        Add a list
      </button>
      {/* </div> */}
    </div>
  );
}
