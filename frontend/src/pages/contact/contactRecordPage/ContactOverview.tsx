import { useState } from "react";
import { FaChevronRight } from "react-icons/fa6";

import ContactInsight from "./contactOverviewPage/ContactInsight";
import RecentInteraction from "./contactOverviewPage/RecentInteraction";
import Health from "./contactOverviewPage/Health";

type Props = {
  contactId: number;
};

type sectionHeaderProp = {
  title: string;
  open: boolean;
  onToggle: () => void;
};
function SectionHeader({ title, open, onToggle }: sectionHeaderProp) {
  return (
    <div
      role="button"
      className="flex flex-row items-center cursor-pointer mb-4 py-2 gap-2"
      onClick={onToggle}
      aria-expanded={open}
    >
      <FaChevronRight
        className={` transition-transform ease-in-out duration-300 ${open ? "rotate-90" : ""}`}
      />
      <h4>{title}</h4>
    </div>
  );
}

function ContactOverview({ contactId }: Props) {
  const [overviewOpen, setoverviewOpen] = useState(true);
  const [healthOpen, setHealthOpen] = useState(true);
  return (
    <div className="flex flex-col">
      <div
        className="flex flex-row items-center cursor-pointer mb-4 py-2 gap-2"
        role="button"
        onClick={() => setoverviewOpen((prev) => !prev)}
      >
        <FaChevronRight
          className={` transition-transform ease-in-out duration-300 ${overviewOpen ? "rotate-90" : ""}`}
        />
        <h4 className={`font-bold`}>OverView</h4>
      </div>
      {overviewOpen && (
        <div className="flex flex-col  gap-2">
          <ContactInsight />
          <RecentInteraction contactId={contactId} />
        </div>
      )}
      <SectionHeader
        title="Health"
        open={healthOpen}
        onToggle={() => setHealthOpen((prev) => !prev)}
      />

      {healthOpen && (
        <div className="flex flex-col gap-2">
          <Health />
        </div>
      )}
    </div>
  );
}

export default ContactOverview;
