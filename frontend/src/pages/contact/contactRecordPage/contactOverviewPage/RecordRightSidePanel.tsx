import { Plus } from "lucide-react";
import { Settings } from "lucide-react";
import { FaAngleRight } from "react-icons/fa6";
type Props = {
  name: string;
  isOpen: boolean;
  onToggle: () => void;
  onAdd?: () => void;
};

function RecordRightSidePanel({ name, isOpen, onToggle, onAdd }: Props) {
  return (
    <div
      className="flex flex-col shadow-xl 
    bg-white"
    >
      <div className="flex flex-row justify-between p-8">
        <div
          className={`flex flex-row items-center gap-2 cursor-pointer`}
          role="button"
          onClick={onToggle}
        >
          <FaAngleRight
            className={` ${isOpen ? "rotate-90" : ""}
        ease-in-out transition-transform`}
          />
          <h3>{name}</h3>
        </div>
        <div className="flex gap-6">
          <button className="flex items-center cursor-pointer " onClick={onAdd}>
            <Plus size={15} />
            Add
          </button>
          <button className="rounded-2xl py-2 px-2 flex justify-center items-center border cursor-pointer hover:bg-[#E0FCFA]">
            <Settings size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default RecordRightSidePanel;
