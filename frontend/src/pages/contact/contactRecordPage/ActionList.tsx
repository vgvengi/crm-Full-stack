import { actionLists } from "./actoinList";
import { FiExternalLink } from "react-icons/fi";
// import useClickOutSide from "../../../hooks/useClickOutSide";

type Props = {
  onSelect: (key: string) => void;
};

function ActionList({ onSelect }: Props) {
  // const [acitonList,]
  return (
    <div className="flex flex-col max-h-[70vh] overflow-y-auto rounded-lg  border border-gray-200 bg-white shadow-lg">
      {actionLists.map((element, id) => (
        <div
          key={id}
          className={id > 0 ? "border-t border-gray-200 py-1" : "py-1"}
        >
          {element.map((item) => (
            <button
              key={item.key}
              disabled={item.disabled}
              onClick={() => onSelect(item.key)}
              className="flex flex-row px-8 py-3 hover:bg-gray-300 w-full cursor-pointer "
            >
              {item.icon && <item.icon />}
              {item.label}
              {item.external && <FiExternalLink />}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

export default ActionList;
