import { useState, useRef, useEffect } from "react";
import { CiSearch } from "react-icons/ci";
import { Plus } from "lucide-react";
import { GrUpgrade } from "react-icons/gr";
import logo_png from "../../assets/hubspot-logo.png";
import Sparkle from "../../assets/breeze-symbol.svg";

import { Tooltip, TooltipContent, TooltipTrigger } from "../../ui/tooltip";
import useClickOutSide from "@/hooks/useClickOutSide";
import { useNavigate } from "react-router-dom";

import SearchInput from "./SearchInput";
import topBarItems from "./top-bar-lists/topBarItems";
import topBarNewList from "./top-bar-lists/topBarCreateMenu";
import { clearAuthenticated } from "@/auth";
import { apiFetch } from "@/lib/api";
import NewAccounts from "@/pages/contact/create-new/NewAccounts";
import CompanyForm from "@/pages/companies/components/CompanyForm";
import NotificationPanel from "../notification/NotificationPanel";
import UserInfo from "./UserInfo";

type User = {
  email: string;
  name: string;
};
type TopNavProps = {
  onBreezeAssistantToggle: () => void;
  isBreezeAssistantOpen: boolean;
};

function TopNav({
  onBreezeAssistantToggle,
  isBreezeAssistantOpen,
}: TopNavProps) {
  const navigate = useNavigate();

  const [searchOpen, setSearchOpen] = useState(false);
  const [createNew, setCreateNew] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const ref = useRef<HTMLDivElement | null>(null);
  const createRef = useRef<HTMLDivElement | null>(null);

  const [openForm, setOpenForm] = useState<string | null>(null);
  // const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const [userInfo, setUserInfo] = useState(false);
  // It decides which Icon you clicked
  const handleActionClick = (action: string) => {
    if (action === "settings") {
      navigate("settings");
      return;
    }
    setActiveAction((prev) => (prev === action ? null : action));
  };

  const handleCreateNew = (type: string) => {
    setCreateNew(false);
    setOpenForm(type);
  };
  const closeForm = () => setOpenForm(null);

  useClickOutSide(ref, () => {
    setSearchOpen(false);
  });

  useClickOutSide(createRef, () => {
    setCreateNew(false);
  });

  useEffect(() => {
    let active = true;

    async function fetchUser() {
      try {
        const response = await apiFetch(`/auth/me`);

        if (!response.ok) {
          if (response.status === 401) {
            clearAuthenticated();
          }

          throw new Error(
            `Failed to fetch the current user: ${response.status}`,
          );
        }

        const data: { user: User } = await response.json();

        if (active) {
          setUser(data.user);
        }
      } catch (error) {
        console.error("Failed to fetch the current user:", error);
      }
    }
    void fetchUser();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="h-full w-full flex items-center px-4">
      <div ref={ref} className="flex flex-row flex-1 min-w-0 max-w-100">
        <div>
          <img src={logo_png} alt="hubspot log" className="w-5.25 h-5.25" />
        </div>
        <div
          className=" flex flex-row items-center  rounded-2xl border w-full h-8 cursor-pointer 
      ml-3 sm:ml-10 md:ml-14 border-0.1 hover:bg-[#4D4D4D]"
        >
          <input
            className="outline-none mx-2 my-1 w-full min-w-0 placeholder-white"
            type="text"
            placeholder="Find or Ask "
            onClick={() => setSearchOpen((prev) => !prev)}
          />
          <CiSearch className="ms-auto mr-2 shrink-0" size={20} color="white" />
        </div>
        {searchOpen && (
          <div
            className="bg-white w-[90vw] max-w-146 h-full shadow-2xl left-4 sm:left-15 
            inset-0 z-50 fixed
        rounded-2xl"
          >
            <SearchInput />
          </div>
        )}
      </div>
      <button
        aria-expanded={isBreezeAssistantOpen}
        aria-label="Toggle Breeze Assistant"
        className="flex flex-row items-center gap-2 hover:bg-[#4D4D4D] px-3 py-1 
      rounded-2xl ml-2 cursor-pointer"
        onClick={onBreezeAssistantToggle}
      >
        <img src={Sparkle} className="h-5 w-5" />
        <span className="text-white">Breeze Assistant</span>
      </button>
      {isBreezeAssistantOpen && <div></div>}
      <div className="flex ms-auto shrink-0">
        <div className="hidden lg:flex flex-row items-center gap-2 mr-2">
          <GrUpgrade color="white" />
          <p className="text-white">Upgrade</p>
        </div>
      </div>
      {/* this div is divider  */}
      <div className="hidden lg:block w-0.5 h-8 bg-[#4D4D4D] mx-2 "></div>
      <div className="relative flex items-center" ref={createRef}>
        <Tooltip>
          <TooltipTrigger asChild>
            {/* <div className="flex items-center"> */}
            <button
              className="w-8.5 h-8.5 flex justify-center items-center  cursor-pointer hover:bg-[#4D4D4D]   rounded-[20px]"
              onClick={() => setCreateNew((prev) => !prev)}
            >
              <Plus size={15} color="white" />
            </button>
            {/* </div> */}
          </TooltipTrigger>
          <TooltipContent>
            <p>Create New</p>
          </TooltipContent>
        </Tooltip>
        {createNew && (
          <div
            className="w-45 h-fit top-full  mt-3  rounded shadow-2xl  
            z-100  flex flex-col absolute bg-[#333333]  py-1"
          >
            {topBarNewList.map((newlists) => {
              return (
                <div className="  hover:bg-[#4D4D4D] rounded" key={newlists.id}>
                  <button
                    className="cursor-pointer rounded-2xl w-full"
                    onClick={() => handleCreateNew(newlists.type)}
                  >
                    <p className="text-start px-5 py-3 text-zinc-50 ">
                      {newlists.label}
                    </p>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex flex-row shrink-0">
        {topBarItems.map((topmenu) => {
          const Icon = topmenu.icon;
          const isActive = activeAction === topmenu.action;
          return (
            <div className="flex flex-row" key={topmenu.id}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    className={`flex items-center justify-center w-8.5 h-8.5 mx-1.25 p-2 rounded-2xl hover:bg-[#4D4D4D] cursor-pointer`}
                    onClick={() => handleActionClick(topmenu.action)}
                    aria-expanded={isActive}
                  >
                    <Icon color="#FFFFFF" size={15} />
                  </button>
                </TooltipTrigger>
                <TooltipContent>{topmenu.label}</TooltipContent>
              </Tooltip>
            </div>
          );
        })}
        {activeAction === "notification" && <NotificationPanel />}
        {/* {activeAction === "settings" && <Settings />} */}
      </div>
      <div className="hidden md:block w-0.5 h-8 bg-[#4D4D4D] mx-2 "></div>

      {/* <div className="hidden md:block"> */}
      <button
        className="p-2 px-3 cursor-pointer rounded-2xl
        text-white hover:bg-gray-700"
      >
        {user?.name ?? "Loading..."}
      </button>
      {/* </div> */}
      {userInfo && <UserInfo user={user} onClose={() => setUserInfo(false)} />}

      {openForm === "contact" && <NewAccounts onClose={closeForm} />}
      {openForm === "company" && (
        <>
          <div className="fixed inset-0 z-50 bg-black/30" onClick={closeForm} />
          <div className="fixed inset-y-0 right-0 z-100 flex w-150 max-w-full flex-col bg-white shadow-2xl">
            <CompanyForm onClose={closeForm} />
          </div>
        </>
      )}
    </div>
  );
}

export default TopNav;
