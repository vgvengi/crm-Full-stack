import { useState } from "react";
import { CgClose } from "react-icons/cg";
import { IoMdArrowDropdown } from "react-icons/io";
import { IoInformationCircleOutline } from "react-icons/io5";
import { MdDragIndicator } from "react-icons/md";

export type WidgetId = "meetings" | "pipeline" | "tasks";

type Widget = {
  id: WidgetId;
  label: string;
  info?: boolean;
};

const WIDGETS: Record<WidgetId, Widget> = {
  meetings: { id: "meetings", label: "Meetings" },
  pipeline: { id: "pipeline", label: "Sales pipeline" },
  tasks: { id: "tasks", label: "Tasks" },
};

type Props = {
  order: WidgetId[];
  onSave: (order: WidgetId[]) => void;
  onClose: () => void;
};

function CustomizeLayoutDrawer({ order, onSave, onClose }: Props) {
  const [widgets, setWidgets] = useState<Widget[]>(() =>
    order.map((id) => WIDGETS[id]),
  );
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  const isDirty = widgets.some((w, i) => w.id !== order[i]);

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (dragIndex === null || dragIndex === index) return;
    const next = [...widgets];
    const [moved] = next.splice(dragIndex, 1);
    next.splice(index, 0, moved);
    setWidgets(next);
    setDragIndex(index);
  };

  const handleSave = () => {
    onSave(widgets.map((w) => w.id));
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-40 bg-black/30" onClick={onClose} />

      {/* Drawer */}
      <aside className="fixed top-0 right-0 z-50 flex h-screen w-90 max-w-full flex-col bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <h2 className="text-lg font-semibold">Customize layout</h2>
          <button
            className="cursor-pointer rounded p-1 hover:bg-gray-100"
            aria-label="Close"
            onClick={onClose}
          >
            <CgClose size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <p className="mb-4 text-sm text-gray-600">
            Tailor your homepage to how you work. You can drag and drop these
            widgets to see them in the order that you prefer.
          </p>

          <ul className="flex flex-col gap-4">
            {widgets.map((w, index) => (
              <li
                key={w.id}
                draggable
                onDragStart={() => setDragIndex(index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragEnd={() => setDragIndex(null)}
                className={`rounded-md border border-gray-700 bg-white ${
                  dragIndex === index ? "opacity-50" : ""
                }`}
              >
                <div className="flex items-center gap-2 px-2 py-4">
                  <MdDragIndicator
                    size={20}
                    className="shrink-0 cursor-grab text-gray-700"
                  />
                  <span className="flex-1 text-base font-semibold text-gray-800">
                    {w.label}
                  </span>
                  {w.info && (
                    <IoInformationCircleOutline
                      size={18}
                      className="text-gray-600"
                    />
                  )}
                  <button
                    className="cursor-pointer"
                    aria-label={`Toggle ${w.label}`}
                    onClick={() => setOpenId(openId === w.id ? null : w.id)}
                  >
                    <IoMdArrowDropdown
                      size={26}
                      className={`transition-transform ${
                        openId === w.id ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
                {openId === w.id && (
                  <div className="border-t border-gray-200 px-4 py-3 text-sm text-gray-600">
                    {w.label} widget settings
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-4 border-t border-gray-300 px-5 py-6">
          <button
            disabled={!isDirty}
            onClick={handleSave}
            className="rounded-full border border-gray-200 bg-gray-100 px-8 py-3 font-semibold text-gray-800 enabled:cursor-pointer enabled:hover:bg-gray-200 disabled:text-gray-400"
          >
            Save
          </button>
          <button
            onClick={onClose}
            className="cursor-pointer rounded-full border border-gray-700 px-8 py-3 font-semibold text-gray-800 hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </aside>
    </>
  );
}

export default CustomizeLayoutDrawer;
