import { useEffect, useState } from "react";
import {
  ArrowDownWideNarrow,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Filter,
  PanelsTopLeft,
  Search,
  Settings,
  Table2,
} from "lucide-react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { apiFetch } from "@/lib/api";


interface TicketStage {
  id: number;
  stages: string;
  stage_color: string;
  stage_position: number;
}

// Maps the MySQL stage_color value to Tailwind badge classes.
// Unknown colors (or "gray") fall back to plain text with no badge.
const ticketStageColors: Record<string, string> = {
  blue: "bg-blue-600 text-white",
  yellow: "bg-amber-400 text-gray-900",
  red: "bg-orange-700 text-white",
  orange: "bg-orange-700 text-white",
  gray: "text-gray-800",
};

function TicketsTable() {
  const [search, setSearch] = useState("");
  const [activeView, setActiveView] = useState<"board" | "table">("board");
  const [ticketStages, setTicketStages] = useState<TicketStage[]>([]);


  // Load the ticket pipeline stages from the backend once on mount
  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      try {
        const response = await apiFetch(`/ticketStages/ticket-stages`, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Failed to load ticket stages: ${response.status}`);
        }
        const data: TicketStage[] = await response.json();
        setTicketStages(data);
      } catch (error) {
        // Ignore the abort triggered by unmount (or StrictMode double-run)
        if (error instanceof DOMException && error.name === "AbortError")
          return;
        console.error("Failed to load ticket stages:", error);
      }
    }

    fetchData();
    return () => controller.abort();
  }, []);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 px-7 py-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex h-8 w-75 items-center gap-3 rounded-full border border-gray-300 px-4 text-gray-500 focus-within:border-gray-500">
            <Search aria-hidden="true" size={18} />
            <input
              type="search"
              aria-label="Search tickets"
              placeholder="Search ( / )"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="min-w-0 flex-1 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-500"
            />
          </label>

          <button
            type="button"
            className="flex h-8 items-center gap-2 rounded-full border border-gray-300 px-3 text-sm text-gray-800 hover:bg-gray-50"
          >
            <Filter aria-hidden="true" size={17} />
            <span>Filter</span>
          </button>

          <button
            type="button"
            className="flex h-8 items-center gap-2 rounded-full border border-gray-300 px-3 text-sm text-gray-800 hover:bg-gray-50"
          >
            <ArrowDownWideNarrow aria-hidden="true" size={17} />
            <span>Sort by</span>
          </button>
        </div>

        <div className="ml-auto flex items-center gap-3">
          <button
            type="button"
            className="flex h-8 items-center gap-2 rounded-full border border-gray-300 px-3 text-sm text-gray-900 hover:bg-gray-50"
          >
            <span>Support Pipeline</span>
            <ChevronDown aria-hidden="true" size={16} />
          </button>

          <span aria-hidden="true" className="h-8 w-px bg-gray-300" />

          <div
            aria-label="Ticket view type"
            className="flex items-center rounded-full border border-gray-300 p-0.5"
          >
            <button
              type="button"
              aria-label="Board view"
              aria-pressed={activeView === "board"}
              onClick={() => setActiveView("board")}
              className={`flex size-10 items-center justify-center rounded-full ${
                activeView === "board"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <PanelsTopLeft aria-hidden="true" size={17} />
            </button>
            <button
              type="button"
              aria-label="Table view"
              aria-pressed={activeView === "table"}
              onClick={() => setActiveView("table")}
              className={`flex size-10 items-center justify-center rounded-full ${
                activeView === "table"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Table2 aria-hidden="true" size={17} />
            </button>
          </div>

          <span aria-hidden="true" className="h-8 w-px bg-gray-300" />

          <button
            type="button"
            aria-label="Ticket view settings"
            title="View settings"
            className="flex size-8 items-center justify-center rounded-full border border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            <Settings aria-hidden="true" size={14} />
          </button>

          <button
            type="button"
            aria-label="Collapse ticket toolbar"
            title="Collapse toolbar"
            className="flex size-8 items-center justify-center rounded-full border border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            <ChevronUp aria-hidden="true" size={18} />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-3 px-7 pb-2">
        {ticketStages.map((stage) => (
          <div
            key={stage.id}
            className="group flex py-1 min-w-0 items-center justify-between gap-2 rounded-2xl bg-[#f0f1f2] px-3"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span
                className={` cursor-pointer truncate rounded-md px-1.5   text-sm ${
                  ticketStageColors[stage.stage_color] ?? "text-gray-800"
                }`}
                role="button"
                // onClick={setEditTicketStatus()}
              >
                {stage.stages.trim()}
              </span>
              {/* Ticket count per stage — 0 until tickets are loaded */}
              <span className="text-[15px] font-semibold text-gray-600">0</span>
            </div>
            <button
              type="button"
              aria-label={`${stage.stages.trim()} stage options`}
              className="rounded p-1 text-gray-600 opacity-0 hover:bg-gray-200 group-hover:opacity-100 focus-visible:opacity-100"
            >
              <BsThreeDotsVertical aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
      <section className="flex min-h-0 flex-1 items-center justify-center px-6 py-10">
        <div className="flex w-full max-w-3xl flex-col items-center gap-8 sm:flex-row sm:gap-10">
          <svg
            aria-hidden="true"
            viewBox="0 0 180 180"
            className="h-44 w-44 shrink-0"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M66 14H126L146 34V134H66"
              stroke="#FF4B24"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M126 14V34H146"
              stroke="#FF4B24"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M82 58H111M119 58H144M82 75H111M119 75H144M82 92H111M119 92H144"
              stroke="#005B5B"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M15 57H75L94 76V158H15V57Z"
              stroke="#98005D"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M75 57V76H94"
              stroke="#98005D"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M32 98H76M32 115H76M32 132H76"
              stroke="#D50045"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M66 14C36 14 25 30 25 49V71M126 134C126 158 109 173 84 173H15"
              stroke="#FF4B24"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle
              cx="25"
              cy="71"
              r="4"
              fill="white"
              stroke="#FF4B24"
              strokeWidth="2.5"
            />
            <circle
              cx="126"
              cy="113"
              r="4"
              fill="white"
              stroke="#FF4B24"
              strokeWidth="2.5"
            />
          </svg>

          <div className="w-full max-w-lg text-center sm:text-left">
            <h2 className="text-2xl font-semibold text-gray-800">
              Centralize and manage your tickets
            </h2>
            <p className="mt-3 text-base leading-8 text-gray-600">
              Assign and track your team’s{" "}
              <span className="font-semibold text-teal-800">Tickets</span>{" "}
              <ExternalLink
                aria-hidden="true"
                className="inline align-baseline text-teal-800"
                size={15}
              />{" "}
              in one place to close Tickets efficiently, identify service
              trends, and delight your customers.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 sm:justify-start">
              <button
                type="button"
                className="rounded-full bg-teal-900 px-8 py-3.5 text-sm font-semibold text-white hover:bg-teal-800 cursor-pointer"
              >
                Add ticket
              </button>
              <button
                type="button"
                className="rounded-full border border-gray-400 px-8 py-3.5 text-sm font-semibold text-gray-800 hover:bg-gray-50"
              >
                Import data from a file
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default TicketsTable;
