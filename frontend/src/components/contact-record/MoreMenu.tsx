import { PiDotsThreeThin } from "react-icons/pi";
// import QuickActionButton from "../breeze-assistant/QuickActionModal"?;
import CircleIconForContact from "@/ui/CircleIconForContact";
import { useState, useRef } from "react";
import useClickOutSide from "@/hooks/useClickOutSide";
function MoreMenu() {
  const [open, setOpen] = useState(false);

  const handleRef = useRef<HTMLDivElement>(null);

  useClickOutSide(handleRef, () => {
    setOpen(false);
  });
  return (
    <div className="relative">
      <CircleIconForContact
        icon={PiDotsThreeThin}
        label="More"
        onClick={() => setOpen((prev) => !prev)}
      />
      {open && (
        <div ref={handleRef} className="absolute right-0 top-full z-50 mt-2 rounded-lg border bg-white p-4 shadow-lg">
          menu open
        </div>
      )}
    </div>
  );
}

export default MoreMenu;
