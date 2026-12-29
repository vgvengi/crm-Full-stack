import { useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { SlArrowLeft } from "react-icons/sl";
import { IoIosArrowDown } from "react-icons/io";
import { BiSolidPencil } from "react-icons/bi";
import { User } from "lucide-react";
import useClickOutSide from "@/hooks/useClickOutSide";
import ActionList from "../../pages/contact/contactRecordPage/ActionList"; // ← fix path to where yours is

type RecordHeaderProps = {
  backTo: string;
  backLabel: string;
  title: string;
  subtitle?: ReactNode;
  actions?: ReactNode;
};

export function RecordHeader({
  backTo,
  backLabel,
  title,
  subtitle,
  actions,
}: RecordHeaderProps) {
  const [actionList, setActionList] = useState(false);
  const handleRef = useRef<HTMLDivElement>(null);
  useClickOutSide(handleRef, () => setActionList(false));

  return (
    <div className="border p-4 rounded-2xl bg-white">
      <div className="flex flex-row justify-between relative" ref={handleRef}>
        <Link to={backTo} className="text-sm flex items-center gap-3">
          <SlArrowLeft />
          {backLabel}
        </Link>
        <button
          className="flex items-center gap-3 hover:bg-[#E0FCFA] px-4 py-1 cursor-pointer rounded-2xl"
          onClick={() => setActionList((prev) => !prev)}
        >
          <span>Action</span>
          <IoIosArrowDown />
        </button>
        {actionList && (
          <div className="absolute">
            <ActionList onSelect={() => setActionList(false)} />
          </div>
        )}
      </div>

      <div className="flex flex-row items-center gap-4">
        <button className="group w-10 h-10 flex shrink-0 justify-center items-center cursor-pointer hover:bg-gray-400 rounded-full bg-gray-100">
          <User size={20} className="text-gray-700 group-hover:hidden" />
          <BiSolidPencil
            size={20}
            className="hidden text-gray-600 group-hover:block"
          />
        </button>
        <div className="flex flex-row group items-center gap-3">
          <h2 className="text-xl font-semibold">{title}</h2>
          <BiSolidPencil className="invisible group-hover:visible" />
        </div>
      </div>

      {subtitle}
      {actions && <div className="flex flex-row gap-2">{actions}</div>}
    </div>
  );
}
