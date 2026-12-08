import { api } from "@/api";
import { CreateBoard, CrossIcon, TrelloNavLogo } from "@/components";
import { useUser, type IUser } from "@/hooks";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export function HomeScreen() {
  const [showCreateBoard, setShowCreateBoard] = useState(false);
  const setUser = useUser((state: any) => state?.setUser);
  const user: IUser = useUser((state: any) => state?.user);
  const navigate = useNavigate();
  // Initialize user on first load
  useEffect(() => {
    async function getUser() {
      try {
        const response = await api.get("/users/my-info");
        setUser(response.data.data);
      } catch (err: any) {
        navigate("/login");
        console.log("something went wrong => ", err?.response);
      }
    }
    getUser();
  }, []);
  return (
    <div className="bg-[#1f1f21] h-screen">
      {/* // Navbar */}
      <div className="p-2 px-3 border-b border-[#FFFFFF29] flex justify-between items-center">
        <div className="px-2 py-1 rounded-[3px] hover:bg-[#e3e4f21f] overflow-hidden ease-in-out">
          <div className="w-17.5 h-6.5 cursor-pointer">
            <TrelloNavLogo />
          </div>
        </div>
        <div className="relative">
          <button
            onClick={() => setShowCreateBoard((prv) => !prv)}
            className="text-[#1f1f21] bg-[#669DF1] rounded-md px-3 py-1.5 font-medium hover:bg-[#8fb8f6] active:bg-[#adcbfb] ease-in-out"
          >
            Create Board
          </button>
          {showCreateBoard && ( <CreateBoard setShowCreateBoard={setShowCreateBoard} />)}
        </div>
      </div>
      {/* // Rest of the body */}
      <div></div>
      {user?.name}
    </div>
  );
}
