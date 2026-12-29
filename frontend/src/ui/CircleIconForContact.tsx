import type { IconType } from "react-icons/lib";

type Icon = {
  icon: IconType;
  label: string;
  onClick?: () => void;
};

function CircleIconForContact({ icon: Icon, label, onClick }: Icon) {
  return (
    <>
      <button
        onClick={onClick}
        className="flex m-w-0 flex-1 cursor-pointer flex-col items-center gap-1"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-500 hover:bg-[#E0FCFA]">
          <Icon size={15} />
        </span>
        <span className=" w-full truncate text-sm ">{label}</span>
      </button>
    </>
  );
}

export default CircleIconForContact;
