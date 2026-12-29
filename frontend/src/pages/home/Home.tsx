// import React from 'react'
import { useState } from "react";
import { IoSettingsOutline } from "react-icons/io5";
import { FaRegCalendarAlt } from "react-icons/fa";
import { FaListCheck, FaPlus } from "react-icons/fa6";

import MeetingCard from "../../components/meetings/MeetingCard";
import Tasks from "../../components/tasks/Tasks";
import NewTaskList from "./components/NewTaskList";
import { DEFAULT_WIDGET_ORDER } from "./components/widgetOrder";
import SalesPipeline from "./components/sales-pipe-line/SalesPipeline";
import CustomizelLayoutDrawer, {
  type WidgetId,
} from "./components/CustomizeLayoutDrawer";

const LAYOUT_KEY = "home-widget-order";

function loadOrder(): WidgetId[] {
  try {
    const saved = JSON.parse(localStorage.getItem(LAYOUT_KEY) ?? "null");
    if (
      Array.isArray(saved) &&
      saved.length === DEFAULT_WIDGET_ORDER.length &&
      DEFAULT_WIDGET_ORDER.every((id) => saved.includes(id))
    ) {
      return saved;
    }
  } catch {
    /* ignore */
  }
  return DEFAULT_WIDGET_ORDER;
}

function Home() {
  const [clickNewTask, setClickNewTask] = useState(false);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const [widgetOrder, setWidgetOrder] = useState<WidgetId[]>(loadOrder);

  const saveOrder = (order: WidgetId[]) => {
    setWidgetOrder(order);
    try {
      localStorage.setItem(LAYOUT_KEY, JSON.stringify(order));
    } catch {
      /* ignore */
    }
  };

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const getGreetings = () => {
    // const hour =new Date().getHours();
    const hour = new Date().getHours();
    if (hour < 12) {
      return "Good Morning";
    } else if (hour < 17) {
      return "Good Afternoon";
    } else {
      return "Good Evening";
    }
  };

  return (
    <div className="w-full  h-full pt-10 ">
      <div className={`flex flex-col px-4 sm:px-8 md:px-16 lg:px-52.75`}>
        <div className="flex flex-row items-center">
          <p className="">{today}</p>
          <button
            className="  flex items-center ms-auto gap-1 cursor-pointer"
            onClick={() => setIsCustomizeOpen((prev) => !prev)}
          >
            <IoSettingsOutline />
            <span>Customize</span>
          </button>
          {isCustomizeOpen && (
            <CustomizelLayoutDrawer
              order={widgetOrder}
              onSave={saveOrder}
              onClose={() => setIsCustomizeOpen(false)}
            />
          )}
        </div>
        <p className={`text-4xl  pb-2 mt-2`}>{getGreetings()} </p>
      </div>
      <div className={`px-4 sm:px-8 md:px-16 lg:px-52.75 flex-1 flex flex-col`}>
        {widgetOrder.map((id) => (
          <section key={id} className="mt-6 first:mt-0">
            {id === "meetings" && (
              <>
                <div className="flex flex-row items-center gap-1">
                  <FaRegCalendarAlt />
                  <p className="underline cursor-pointer hover:text-green-800">
                    Meetings
                  </p>
                </div>
                <div className="mt-3">
                  <MeetingCard />
                </div>
              </>
            )}
            {id === "pipeline" && (
              <>
                <div>
                  <SalesPipeline />
                </div>
              </>
            )}
            {id === "tasks" && (
              <>
                <div className="flex flex-row items-center gap-2">
                  <FaListCheck />
                  <p>Tasks</p>
                  <div
                    className="ms-auto mr-2 cursor-pointer"
                    onClick={() => setClickNewTask(true)}
                  >
                    <FaPlus color="gray" />
                  </div>
                  <div className="flex flex-row items-center">
                    <div
                      className="border border-gray-500 h-7.5 cursor-pointer
                     w-fit px-1 hover:bg-[#E6E6E6] rounded-1xl "
                    >
                      Open
                    </div>
                    <div
                      className="border border-gray-500 h-7.5 px-0.75 
                    cursor-pointer hover:bg-[#E6E6E6] rounded-1xl"
                    >
                      Completed
                    </div>
                  </div>
                </div>

                <div className="w-full h-full z-40 inset-0">
                  <Tasks />
                </div>
              </>
            )}
          </section>
        ))}
      </div>

      {clickNewTask && (
        <>
          <div
            className="fixed inset-0 bg-black/20 z-40"
            onClick={() => setClickNewTask(false)}
          />
          <NewTaskList onClose={() => setClickNewTask(false)} />
        </>
      )}
    </div>
  );
}

export default Home;
