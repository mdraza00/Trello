import { api } from "@/api";
import { useLists, type IBoard, type IList } from "@/hooks";
import { AddList, List, PlusIcon } from "@/components";
import { useEffect, useState } from "react";
import { useParams } from "react-router";

export function Board() {
  const [board, setBoard] = useState<IBoard | null>(null);
  const [toggleAddList, setToggleAddList] = useState(false);
  const { setLists, lists } = useLists((state) => state);
  const [refreshBoard, setRefreshBoard] = useState(false);
  const { boardId } = useParams<{ boardId: string }>();

  async function getBoardById() {
    try {
      const response = await api.get("/boards/" + boardId);
      setBoard(response?.data?.data as IBoard);
      document.title =
        (response?.data?.data as IBoard).boardTitle + " | Trello";
    } catch (err: any) {
      console.log("Something went wrong => ", err?.response);
    }
  }

  async function getListsByBoardId() {
    try {
      const response = await api.get("/lists/" + boardId);
      setLists(response?.data?.data as Array<IList>);
    } catch (err: any) {
      console.log("Something went wrong => ", err?.response);
    }
  }

  useEffect(() => {
    getListsByBoardId();
    getBoardById();
  }, []);

  console.log("lists => ", lists);

  return (
    <div
      style={{
        backgroundImage: `url(${board?.boardBackground.split("?")[0]})`,
        backgroundSize: "100%",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      className="flex-1 flex items-start gap-2 relative p-3 w-full overflow-scroll"
    >
      <div className="flex items-start gap-2">
        {lists.map((list, i) => {
          return <List list={list} />;
        })}
      </div>

      {toggleAddList === true ? (
        <AddList boardId={boardId} setToggleAddList={setToggleAddList} />
      ) : (
        <button
          className="bg-[#FFFFFF3D] hover:bg-[#FFFFFF33] flex p-3 rounded-xl min-w-68 items-center gap-1 text-[#ffffff] transition-all ease-in-out duration-150"
          onClick={() => setToggleAddList((prv) => !prv)}
        >
          <div className="w-4 h-4">
            <PlusIcon />
          </div>
          Add a list
        </button>
      )}
    </div>
  );
}
