import { useEffect } from "react";
import { useNavigate } from "react-router";
import { api } from "@/api";
import { useBoards, useUser, type IBoard, type IUser } from "@/hooks";

export function HomeScreen() {
  const { setBoards, boards } = useBoards((state) => state);
  const { setUser } = useUser((state) => state);
  const navigate = useNavigate();
  // Initialize user on first load
  useEffect(() => {
    async function getUser() {
      try {
        const response = await api.get("/users/my-info");
        setUser(response?.data?.data as IUser);
      } catch (err: any) {
        console.log("something went wrong => ", err?.response);
        navigate("/login");
      }
    }

    async function getBoards() {
      try {
        const response = await api.get("/boards");
        setBoards(response?.data?.data as Array<IBoard>);
        // console.log("boards => ", response.data.data);
      } catch (err: any) {
        navigate("/login");
        console.log("something went wrong => ", err?.response);
      }
    }
    getUser();
    getBoards();
  }, []);

  return (
    <div className="p-6 flex-1 border-ts border-[#FFFFFF29] ">
      <p className="text-[#A9ABAF] uppercase font-bold mb-3">YOUR WORKSPACES</p>
      <div className="grid grid-cols-7 gap-3">
        {boards?.map((board) => (
          <div
            onClick={() => navigate("/board/" + board.id)}
            key={board.id}
            className="group flex flex-col shadow-[0px_1px_1px_#01040480,0px_0px_1px_#01040480] rounded-lg overflow-hidden cursor-pointer bg-[#1f1f21]"
          >
            {/* Image + Hover Color Overlay */}
            <div className="relative w-full aspect-video overflow-hidden">
              <img
                className="w-full h-full object-cover"
                src={board.boardBackground}
                alt={board.boardTitle}
              />
              {/* Overlay changes color on card hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-[#00000040] ease-in-out transition-colors" />
            </div>

            <div className="px-2 py-1.5 flex-1">
              <p className="text-[#CECFD2] text-sm font-medium">
                {board.boardTitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
