import { useEffect, useState, useRef } from "react";

import { FiCheck, FiMoreVertical, FiSearch } from "react-icons/fi";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/ui/tooltip";

import useClickOutSide from "@/hooks/useClickOutSide";
import initialMoreFilterList from "./top-bar-lists/moreFilterList";

export default function SearchInput() {
  const placeHolderContent = [
    {
      id: 1,
      label: "Search HubSpot",
    },
    {
      id: 2,
      label: "Type / for commands",
    },
    {
      id: 3,
      label: "Ask Brezze anything",
    },
  ];

  // this state is for change the name in the search placeHolder
  const [currentIndex, setCurrentIndex] = useState(0);
  // this more filter state is for option in search
  const [moreFilter, setMoreFilter] = useState(false);
  const [filterQuery, setFilterQuery] = useState("");

  const [moreFilterList, setMoreFilterList] = useState(initialMoreFilterList);

  const handleRef = useRef<HTMLDivElement | null>(null);

  const normalizedFilterQuery = filterQuery.trim().toLowerCase();

  const filteredItems = moreFilterList
    .filter((item) => item.label.toLowerCase().includes(normalizedFilterQuery))
    .sort((first, second) => first.label.localeCompare(second.label));
  const shownItems = filteredItems.filter((item) => item.shown);
  const hiddenItems = filteredItems.filter((item) => !item.shown);
  const selectedFilters = moreFilterList
    .filter((item) => item.shown)
    .sort((first, second) => first.label.localeCompare(second.label));
  const renderFilterItem = (filterList: (typeof moreFilterList)[number]) => {
    const Icon = filterList.icon;

    return (
      <label
        className="flex min-h-11 cursor-pointer
        items-center gap-2 rounded-md px-1 text-[18px] text-[#414141]
          hover:bg-[#f5f5f5]"
        key={filterList.id}
      >
        <input
          checked={filterList.shown}
          className="peer sr-only"
          onChange={() =>
            setMoreFilterList((prev) =>
              prev.map((item) =>
                item.id === filterList.id
                  ? { ...item, shown: !item.shown }
                  : item,
              ),
            )
          }
          type="checkbox"
        />
        <Icon aria-hidden="true" className="shrink-0 text-[#777]" size={20} />
        <span className="min-w-0 flex-1">{filterList.label}</span>
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] border bg-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#0875e1] ${
            filterList.shown
              ? "border-[#888] text-[#333]"
              : "border-[#333] text-transparent"
          }`}
        >
          <FiCheck aria-hidden="true" size={22} strokeWidth={3} />
        </span>
      </label>
    );
  };

  useEffect(() => {
    const intervel = setInterval(() => {
      setCurrentIndex((prev: number) => (prev + 1) % placeHolderContent.length);
    }, 3000);
    return () => clearInterval(intervel);
  });

  useClickOutSide(handleRef, () => {
    setMoreFilter(false);
  });

  return (
    <>
      <div className="flex flex-col">
        <div className="h-12 w-full mt-2  border-b shadow-3xl">
          <input
            className="h-7 w-140 mt-2 px-5 ml-2 pl-5 outline-0 "
            placeholder={placeHolderContent[currentIndex].label}
          />
        </div>
        <div className="relative flex items-center gap-1 flex-wrap  px-4 py-3">
          {selectedFilters.map((filterList) => {
            const Icon = filterList.icon;
            return (
              <span
                className="flex shrink-0 items-center gap-1 rounded-full border border-[#999] px-3 py-1 text-sm text-[#414141]"
                key={filterList.id}
              >
                <Icon aria-hidden="true" size={16} />
                {filterList.label}
              </span>
            );
          })}
          <div className=" fixed">
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  aria-label="More filters"
                  className="rounded-full border border-[#999] p-2 
                  
                    cursor-pointer hover:bg-[#f5f5f5]"
                  onClick={() => setMoreFilter((prev) => !prev)}
                >
                  <FiMoreVertical />
                  <span className="text-1xl">Filters</span>
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <p>More Filter</p>
              </TooltipContent>
            </Tooltip>
            {moreFilter && (
              <div
                ref={handleRef}
                className="absolute right-0 top-full  mt-2 flex max-h-114 w-70 
                  max-w-[calc(100vw-2rem)] flex-col overflow-hidden  rounded-[20px] border
                  border-[#d1d1d1] bg-white shadow-xl"
              >
                <div className="shrink-0 border-b border-[#e5e5e5] px-3 py-4">
                  <div className="flex h-10 items-center rounded-[22px] border-2 border-[#0875e1] px-5">
                    <input
                      aria-label="Search filters"
                      className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-[#777]"
                      onChange={(event) => setFilterQuery(event.target.value)}
                      placeholder="Search filters"
                      type="search"
                      value={filterQuery}
                    />
                    <FiSearch
                      aria-hidden="true"
                      className="ml-3 shrink-0 text-[#666]"
                      size={21}
                    />
                  </div>
                </div>
                <div className="min-h-0 overflow-y-auto px-4 py-2">
                  {shownItems.length > 0 && (
                    <section aria-label="Shown filters">
                      <h2 className="mb-2 px-1 pt-1 text-sm text-[#777]">
                        Shown
                      </h2>
                      {shownItems.map(renderFilterItem)}
                    </section>
                  )}
                  {hiddenItems.length > 0 && (
                    <section
                      aria-label="Hidden filters"
                      className={shownItems.length > 0 ? "mt-4" : ""}
                    >
                      <h2 className="mb-2 px-1 pt-1 text-sm text-[#777]">
                        Hidden
                      </h2>
                      {hiddenItems.map(renderFilterItem)}
                    </section>
                  )}
                  {filteredItems.length === 0 && (
                    <p className="px-1 py-3 text-sm text-[#777]">
                      No filters found
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
