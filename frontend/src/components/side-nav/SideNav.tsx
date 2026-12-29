import { useState } from "react";
import { RiContactsBook3Line } from "react-icons/ri";
import { FaBuilding, FaRegHandshake } from "react-icons/fa";
import { MdOutlineHome } from "react-icons/md";
import { PanelLeft, Ticket } from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";
import { Tooltip, TooltipContent, TooltipTrigger } from "../../ui/tooltip";

// import Contacts from "../../pages/contact/Contacts";

function SideNav() {
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const sideNavList = [
    {
      id: "homes",
      label: "Home",
      icon: MdOutlineHome,
      path: "/dashboard",
    },
    {
      id: "contacts",
      label: "Contacts",
      icon: RiContactsBook3Line,
      path: "/dashboard/contacts",
    },
    {
      id: "companies",
      label: "Companies",
      icon: FaBuilding,
      path: "/dashboard/companies",
    },
    {
      id: "deals",
      label: "Deals",
      icon: FaRegHandshake,
      path: "/dashboard/deals",
    },
    {
      id: "Tickets",
      label: "Tickets",
      icon: Ticket,
      path: "/dashboard/tickets",
    },
  ];

  const toggleLabel = isExpanded ? "Collapse navigation" : "Expand navigation";

  return (
    <nav
      aria-label="Main navigation"
      className={`flex h-full shrink-0 flex-col overflow-hidden bg-[#333333] px-2 py-3
        transition-[width] duration-200 ${isExpanded ? "w-60" : "w-14"}`}
    >
      <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto">
        {sideNavList.map((sideNavigate, index) => {
          const Icon = sideNavigate.icon;
          const isActive = location.pathname === sideNavigate.path;
          return (
            <div key={sideNavigate.id}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    aria-label={sideNavigate.label}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex h-10 w-full cursor-pointer items-center gap-3 overflow-hidden
                      rounded-full px-2.5 text-white hover:bg-[#4D4D4D]
                      ${isActive ? "bg-[#4D4D4D]" : ""}
                      ${isActive && isExpanded ? "ring-1 ring-inset ring-[#FF4800]" : ""}`}
                    onClick={() => navigate(sideNavigate.path)}
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                      <Icon size={16} color="white" />
                    </span>
                    {isExpanded && (
                      <span className="whitespace-nowrap text-sm">
                        {sideNavigate.label}
                      </span>
                    )}
                  </button>
                </TooltipTrigger>
                {!isExpanded && (
                  <TooltipContent side="right">
                    <p>{sideNavigate.label}</p>
                  </TooltipContent>
                )}
              </Tooltip>
              {index === 0 && <hr className="mx-1 my-2 border-[#666666]" />}
            </div>
          );
        })}
      </div>

      <div className="flex shrink-0 justify-end pt-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              aria-label={toggleLabel}
              aria-expanded={isExpanded}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full hover:bg-[#4D4D4D]"
              onClick={() => setIsExpanded((previous) => !previous)}
            >
              <PanelLeft size={18} color="white" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right">
            <p>{toggleLabel}</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </nav>
  );
}

export default SideNav;
