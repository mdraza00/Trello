import CreateBoardPreviewUpper from "@/assets/create-board-preview-upper.svg";
import { CrossIcon } from "./CrossIcon";
import { useState } from "react";
import { SelectedIcon } from "./SelectedIcon";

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
  "https://trello.com/assets/24a46650ab2f5a15686b.svg"
];

export interface ICreateBoard {
  setShowCreateBoard: (value: React.SetStateAction<boolean>) => void;
}

export function CreateBoard({ setShowCreateBoard }: ICreateBoard) {
  const [selectedBackground, setSelectedBackground] = useState(0);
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
          onClick={() => setShowCreateBoard(false)}
        >
          <CrossIcon />
        </div>
      </div>
      <div className="w-50 h-30 relative m-auto my-2 rounded-[3px] overflow-hidden">
        <img
          className="absolute z-0"
          src={imagesBackground[selectedBackground]}
        />
        <img
          className="absolute z-10 top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
          src={CreateBoardPreviewUpper}
        />
      </div>
      <div>
        <p className="text-sm font-semibold text-[#A9ABAF]">Background</p>
        <div className="flex gap-1.5 mt-1">
          {imagesBackground.map((imageurl, i) => {
            return (
              <div
                key={i}
                onClick={() => setSelectedBackground(i)}
                className="w-full aspect-video relative rounded-[3px] overflow-hidden cursor-pointer"
              >
                {/* hover:bg-[#CECED912] */}
                <img className="absolute top-0 left-0 z-0" src={imageurl} />
                <div
                  className={`h-full w-full absolute flex items-center justify-center top-0 left-0 z-10 ${selectedBackground == i ? "bg-[#FFFFFF29] hover:bg-[#FFFFFF29]" : "bg-transparent hover:bg-[#CECED912]"} ease-in-out`}
                >
                  {selectedBackground == i && (
                    <div className="w-4 h-4 p-0.5 bg-[#1c2b43] text-[#CECFD2] rounded-full">
                      <SelectedIcon />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
