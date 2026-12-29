import { useState } from "react";
import { useParams } from "react-router-dom";
// import { Link } from "react-router-dom";
// import { SlArrowLeft } from "react-icons/sl";
import { MdKeyboardArrowRight } from "react-icons/md";
import { Settings, PanelRight } from "lucide-react";
// import { BiSolidPencil } from "react-icons/bi";

import RecordLayOut from "@/layouts/record/RecordLayOut";

// import { IoIosArrowDown } from "react-icons/io";
import { RecordHeader } from "@/components/record/RecordHeader";

// import useClickOutSide from "@/hooks/useClickOutSide";
import QuickAcitionButton from "../../../components/contact-record/QuickActionButtons";
import MoreMenu from "@/components/contact-record/MoreMenu";
import NotePanel from "@/components/contact-record/NotePanel";
import ContactOverview from "./ContactOverview";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/ui/tooltip";

import RecordRightSidePanel from "./contactOverviewPage/RecordRightSidePanel";
import CreateDeals from "@/pages/deals/createDeals/CreateDeals";
import CompanyForm from "@/pages/companies/components/CompanyForm";
import { useRecord } from "@/hooks/useRecord";

type contact = {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  contactOwner: string;
  jobTitle: string;
  phoneNumber: string;
  lifeCycleStage: string;
  leadStatus: string;
};

function ContactRecordPage() {
  const { id } = useParams();
  // const handleRef = useRef<HTMLDivElement>(null);

  const [open, setOpen] = useState(false);

  const [noteOpen, setNoteOpen] = useState(false);
  // const [actionList, setActionList] = useState(false);
  const [catchUp] = useState(true);

  const [openRightPanel, setOpenRightPanel] = useState(true);

  // this states is for right side panel  of deals , companies, tickets, payments, attachements
  const [openDealPanel, setOpenDealPanel] = useState(false);
  const [openCompanies, setOpenCompanies] = useState(false);
  const [openTickets, setOpenTickets] = useState(false);
  const [openPayments, setOpenPayments] = useState(false);
  const [openAttachements, setOpenAttachements] = useState(false);

  // this state is for button to open deal creating component
  const [addDeal, setAddDeal] = useState(false);
  const [addCompany, setAddCompany] = useState(false);

  const { data: contact, error } = useRecord<contact>("contacts", id);

  // this function defines which button do you click ,if you click note button note state will change

  function handleQuickAction(key: string) {
    if (key === "note") setNoteOpen(true);
    if (key === "email") window.location.href = `mailto:${contact?.email}`;
  }

  if (error) return <p className="p-4">Contact not found.</p>;
  if (!contact) return <p className="p-4">Loading...</p>;

  return (
    <RecordLayOut
      left={
        <>
          <RecordHeader
            backTo="/dashboard/contacts"
            backLabel="Contacts"
            title={`${contact.first_name} ${contact.last_name}`}
            subtitle={
              <>
                <p className="text-sm">{contact.jobTitle || "--"}</p>
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:underline text-green-800"
                >
                  {contact.email}
                </a>
              </>
            }
            actions={
              <>
                <QuickAcitionButton onAction={handleQuickAction} />
                <MoreMenu />
              </>
            }
          />
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <div className="flex flex-row items-center gap-2 justify-between">
              <button
                onClick={() => setOpen((prev) => !prev)}
                className={`transition ${open ? "rotate-90" : "rotate-0"} cursor-pointer`}
              >
                <MdKeyboardArrowRight size={20} />
              </button>
              <span
                className="min-w-0 flex-1 truncate text-lg font-semibold"
                title="key Information"
              >
                Key Information
              </span>
              <div>Actions</div>
            </div>
            {open && (
              <div>
                <span>Contact owner</span>
                <div>{contact.contactOwner}</div>
              </div>
            )}
          </div>
        </>
      }
      middle={
        <>
          <div className="flex flex-col h-full min-h-0">
            {noteOpen && (
              <NotePanel
                contactId={contact.id}
                contactName={`${contact.first_name} ${contact.last_name}`}
                onClose={() => setNoteOpen(false)}
                onCreated={() => setNoteOpen(false)}
              />
            )}
            {addDeal && (
              <div>
                <CreateDeals
                  onClose={() => setAddDeal(false)}
                  onCreate={() => setAddDeal(false)}
                />
              </div>
            )}
            {addCompany && (
              <div>
                <CompanyForm onClose={() => setAddCompany(false)} />
              </div>
            )}
            <div className="w-full h-full">
              <div className="sticky top-0 z-10  flex flex-row justify-between ">
                <div className="flex flex-1 border-t border-r border-l overflow-hidden">
                  <button className=" flex text-center  text-nowrap flex-1">
                    Catch-up{" "}
                  </button>
                  <button className=" flex flex-1  text-nowrap">
                    Activities
                  </button>
                </div>

                <div className="flex flex-row items-center gap-2">
                  <button className="flex py-2 px-2 flex-row  items-center gap-2 rounded-2xl cursor-pointer">
                    <Settings size={15} />
                    <span>Customize</span>
                  </button>
                </div>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      onClick={() => setOpenRightPanel((prev) => !prev)}
                      className="flex  z-10 h-8 w-8 items-center justify-center rounded-full border border-teal-300 text-teal-700 cursor-pointer hover:bg-[#E0FCFA]"
                    >
                      <PanelRight size={15} />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">
                    {openRightPanel ? "Collapse sidebar" : "Expand sidebar"}
                  </TooltipContent>
                </Tooltip>
              </div>
              {catchUp && <ContactOverview contactId={contact.id} />}
            </div>
          </div>
        </>
      }
      right={
        <>
          <RecordRightSidePanel
            name="Deals"
            isOpen={openDealPanel}
            onToggle={() => setOpenDealPanel((prev) => !prev)}
            onAdd={() => setAddDeal(true)}
          />
          <RecordRightSidePanel
            name="Companies"
            isOpen={openCompanies}
            onToggle={() => setOpenCompanies((prev) => !prev)}
            onAdd={() => setAddCompany(true)}
          />
          <RecordRightSidePanel
            name="Tickets"
            isOpen={openTickets}
            onToggle={() => setOpenTickets((prev) => !prev)}
          />
          <RecordRightSidePanel
            name="Payments"
            isOpen={openPayments}
            onToggle={() => setOpenPayments((prev) => !prev)}
          />
          <RecordRightSidePanel
            name="Attachements"
            isOpen={openAttachements}
            onToggle={() => setOpenAttachements((prev) => !prev)}
          />
        </>
      }
      rightOpen={openRightPanel}
    />
  );
}

export default ContactRecordPage;
