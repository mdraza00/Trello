import { useBoards } from "@/hooks";
import { TrelloNavLogo } from "./TrelloNavLogo";
import { CreateBoard } from "./CreateBoard";

export function Navbar() {
  const { showBoard, toggleShowBoard } = useBoards((state) => state);
  return (
    <>
      <div className="p-2 px-3 flex justify-between items-center">
        <div className="px-2 py-1 rounded-[3px] hover:bg-[#e3e4f21f] overflow-hidden ease-in-out">
          <div className="w-17.5 h-6.5 cursor-pointer">
            <TrelloNavLogo />
          </div>
        </div>
        <div className="relative">
          <button
            onClick={toggleShowBoard}
            className="text-[#1f1f21] bg-[#669DF1] rounded-md px-3 py-1.5 font-medium hover:bg-[#8fb8f6] active:bg-[#adcbfb] ease-in-out"
          >
            Create Board
          </button>
          {showBoard && (
            <CreateBoard />
          )}
        </div>
      </div>
    </>
  );
}
