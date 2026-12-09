import CreateBoardPreviewUpper from "@/assets/create-board-preview-upper.svg";
import { CrossIcon } from "./CrossIcon";
import { useState } from "react";
import { SelectedIcon } from "./SelectedIcon";
import { LoaderCircleIcon } from "lucide-react";
import { api } from "@/api";
import type { IBoard } from "@/hooks";
import { useBoards } from "../hooks";

const imagesBackground = [
  "https://images.unsplash.com/photo-1779464433199-ca57ba28339b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDY2fDB8MXxjb2xsZWN0aW9ufDR8MzE3MDk5fHx8fHwyfHwxNzk2NTQwNjAwfA&ixlib=rb-4.1.0&q=80&w=400",
  "https://images.unsplash.com/photo-1780042426982-cb794203ea1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDY2fDB8MXxjb2xsZWN0aW9ufDR8MzE3MDk5fHx8fHwyfHwxNzk2NTQwNjAwfA&ixlib=rb-4.1.0&q=80&w=400",
  "https://images.unsplash.com/photo-1779464433263-35e2c02d1cc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDY2fDB8MXxjb2xsZWN0aW9ufDR8MzE3MDk5fHx8fHwyfHwxNzk2NTQwNjAwfA&ixlib=rb-4.1.0&q=80&w=400",
  "https://images.unsplash.com/photo-1779565292008-d197820115fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MDY2fDB8MXxjb2xsZWN0aW9ufDR8MzE3MDk5fHx8fHwyfHwxNzk2NTQwNjAwfA&ixlib=rb-4.1.0&q=80&w=400",
];

const gradiantBackground = [
  "https://trello.com/assets/2eb4930213cc1baf51bc.svg",
  "https://trello.com/assets/9479bea714097e1265f8.svg",
  "https://trello.com/assets/fde84f4da71d33e2b5fe.svg",
  "https://trello.com/assets/f5cd66ae332329ddf606.svg",
  "https://trello.com/assets/5a56619f76f33873f400.svg",
  "https://trello.com/assets/24a46650ab2f5a15686b.svg",
];

export enum BG_TYPE {
  IMG = "IMAGE",
  GRAD = "GRADIANT",
}

export interface ISelectedBackground {
  index: number;
  type: BG_TYPE;
}

export function CreateBoard() {
  const [boardTitle, setBoardTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const { addBoard, showBoard, toggleShowBoard } = useBoards((state) => state);
  const [selectedBackground, setSelectedBackground] =
    useState<ISelectedBackground>({
      index: 0,
      type: BG_TYPE.IMG,
    });

  async function onCreateBoard() {
    try {
      setLoading(true);
      // Make API Call to create new board
      const data = {
        boardTitle: boardTitle,
        boardBackgroundUrl:
          selectedBackground.type == BG_TYPE.GRAD
            ? gradiantBackground[selectedBackground.index]
            : imagesBackground[selectedBackground.index],
      };

      const response = await api.post("/boards", data);
      addBoard(response.data?.data as IBoard);
      toggleShowBoard();
    } catch (err: any) {
      console.log("Something went wrong");
      console.log(err?.response);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="bg-[#2B2C2F] px-2 py-1 w-80 rounded-md absolute right-0 top-[125%] 
               shadow-[0px_0px_0px_1px_#BDBDBD1F,0px_8px_12px_#0104045C,0px_0px_1px_1px_#01040480]
               origin-top transition-all duration-200 ease-out
               starting:opacity-0 starting:scale-y-95 starting:-translate-y-2"
    >
      <div className="flex items-center">
        <p className="text-[#A9ABAF] font-semibold text-sm w-full text-center">
          Create Board
        </p>
        <div
          className="p-2 w-8 hover:bg-[#E3E4F21F] rounded-md text-[#CECFD2] ease-in-out cursor-pointer"
          onClick={toggleShowBoard}
        >
          <CrossIcon />
        </div>
      </div>
      <div className="w-50 h-30 relative m-auto my-2 rounded-[3px] overflow-hidden">
        <img
          className="absolute z-0"
          src={
            selectedBackground.type == BG_TYPE.IMG
              ? imagesBackground[selectedBackground.index]
              : gradiantBackground[selectedBackground.index]
          }
        />
        <img
          className="absolute z-10 top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
          src={CreateBoardPreviewUpper}
        />
      </div>
      <div>
        <p className="text-[12px] font-bold text-[#A9ABAF]">Background</p>
        <div className="flex gap-1.5 mt-1">
          {imagesBackground.map((imageurl, i) => {
            return (
              <div
                key={i}
                onClick={() =>
                  setSelectedBackground({ index: i, type: BG_TYPE.IMG })
                }
                className="w-full aspect-video relative rounded-sm overflow-hidden cursor-pointer border border-[#CECED911]"
              >
                <img className="absolute top-0 left-0 z-0" src={imageurl} />
                <div
                  className={`h-full w-full absolute flex items-center justify-center top-0 left-0 z-10 ${selectedBackground.type == BG_TYPE.IMG && selectedBackground.index == i ? "bg-[#FFFFFF29] hover:bg-[#FFFFFF29]" : "bg-transparent hover:bg-[#CECED912]"} ease-in-out`}
                >
                  {selectedBackground.type == BG_TYPE.IMG &&
                    selectedBackground.index == i && (
                      <div className="w-4 h-4 p-0.5 bg-[#1c2b43] text-[#CECFD2] rounded-full">
                        <SelectedIcon />
                      </div>
                    )}
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex gap-1.5 mt-2">
          {gradiantBackground.map((imageurl, i) => {
            return (
              <div
                key={i}
                onClick={() =>
                  setSelectedBackground({ index: i, type: BG_TYPE.GRAD })
                }
                className="w-full aspect-4/3 relative rounded-sm border border-[#CECED911] overflow-hidden cursor-pointer"
              >
                <img className="absolute top-0 left-0 z-0 " src={imageurl} />
                <div
                  className={`h-full w-full absolute flex items-center justify-center top-0 left-0 z-10 ${selectedBackground.type == BG_TYPE.GRAD && selectedBackground.index == i ? "bg-[#FFFFFF29] hover:bg-[#FFFFFF29]" : "bg-transparent hover:bg-[#CECED912]"} ease-in-out`}
                >
                  {selectedBackground.type == BG_TYPE.GRAD &&
                    selectedBackground.index == i && (
                      <div className="w-4 h-4 p-0.5 bg-[#1c2b43] text-[#CECFD2] rounded-full">
                        <SelectedIcon />
                      </div>
                    )}
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex flex-col gap-0.5">
          <p className="text-[12px] font-bold text-[#A9ABAF] mt-2">
            Board title <span className="text-[#AE2E24]">*</span>
          </p>
          <div className="w-full">
            <input
              type="text"
              className={`text-[#CECFD2] border rounded-md border-[#7e8188] ${boardTitle.length > 0 ? "border-[#7e8188]" : "border-[#f15b50]"} hover:bg-[#2B2C2F] focus:border-[#8fb8f6] focus:ring-1 ring-[#8fb8f6] bg-[#242528] outline-none px-3 py-2 text-sm ease-in-out w-full`}
              placeholder=""
              value={boardTitle}
              onChange={(e) => setBoardTitle(e.target.value)}
            />
            {boardTitle.length <= 0 && (
              <p className="text-[#CECFD2] text-sm mt-1">
                👋 Board title is required
              </p>
            )}
          </div>
        </div>

        <button
          onClick={onCreateBoard}
          disabled={boardTitle.length <= 0 || loading}
          className="ease-in-out transition-colors bg-[#669DF1] hover:bg-[#8FB8F6] active:bg-[#ADCBFB] disabled:bg-[#E3E4F21F] disabled:text-[#E5E9F640] text-[#1F1F21] px-3 py-1.5 rounded-md w-full mt-4 mb-2"
        >
          {loading ? (
            <LoaderCircleIcon className="m-auto animate-spin text-[#CECFD2]" />
          ) : (
            "Create"
          )}
        </button>
      </div>
    </div>
  );
}
