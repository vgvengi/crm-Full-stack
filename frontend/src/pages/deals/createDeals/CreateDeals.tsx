import { useState } from "react";
import { FiChevronDown, FiExternalLink, FiSearch, FiX } from "react-icons/fi";

const dealStages = [
  { name: "Appointment Scheduled", color: "bg-blue-600" },
  { name: "Qualified To Buy", color: "bg-orange-700" },
  { name: "Presentation Scheduled", color: "bg-pink-600" },
  { name: "Decision Maker Bought-In", color: "bg-violet-600" },
  { name: "Contract Sent", color: "bg-amber-400 text-gray-900" },
  { name: "Closed Won", color: "bg-emerald-700" },
];

export type NewDeal = {
  name: string;
  pipeline: string;
  stage: string;
  amount: string;
  closeDate: string;
  owner: string;
  dealType: string;
  priority: string;
  contact: string;
  company: string;
  addContactTimeline: boolean;
  addCompanyTimeline: boolean;
  lineItem: string;
  quantity: number;
};

type CreateDealsProps = {
  onClose: () => void;
  onCreate: (deal: NewDeal) => void;
};

function getDefaultCloseDate() {
  const date = new Date();
  date.setDate(date.getDate() + 3);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
    2,
    "0",
  )}-${String(date.getDate()).padStart(2, "0")}`;
}

export default function CreateDeals({ onClose, onCreate }: CreateDealsProps) {
  const [name, setName] = useState("");
  const [pipeline, setPipeline] = useState("Sales Pipeline");
  const [pipelineSearch, setPipelineSearch] = useState("");
  const [pipelineOpen, setPipelineOpen] = useState(false);
  const [stage, setStage] = useState(dealStages[0].name);
  const [stageSearch, setStageSearch] = useState("");
  const [stageOpen, setStageOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [closeDate, setCloseDate] = useState(getDefaultCloseDate);
  const [owner, setOwner] = useState("vengatesh VG");
  const [dealType, setDealType] = useState("");
  const [priority, setPriority] = useState("");
  const [contact, setContact] = useState("");
  const [company, setCompany] = useState("");
  const [addContactTimeline, setAddContactTimeline] = useState(false);
  const [addCompanyTimeline, setAddCompanyTimeline] = useState(false);
  const [lineItem, setLineItem] = useState("");
  const [quantity, setQuantity] = useState(0);

  function submitDeal(addAnother = false) {
    if (!name.trim()) return;
    onCreate({
      name: name.trim(),
      pipeline,
      stage,
      amount,
      closeDate,
      owner,
      dealType,
      priority,
      contact,
      company,
      addContactTimeline,
      addCompanyTimeline,
      lineItem,
      quantity,
    });
    if (addAnother) {
      setName("");
      setAmount("");
      setContact("");
      setCompany("");
      setLineItem("");
      setQuantity(0);
      return;
    }
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40"
      onClick={onClose}
      role="presentation"
    >
      <section
        aria-labelledby="create-deal-title"
        aria-modal="true"
        className="absolute inset-y-0 right-0 flex w-full max-w-182 
        flex-col border-l border-gray-200 bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <header
          className="flex h-21 shrink-0 items-center justify-between 
         border-b border-gray-200 px-8"
        >
          <h2
            id="create-deal-title"
            className="text-2xl font-semibold text-gray-800"
          >
            Create Deal
          </h2>
          <button
            aria-label="Close create deal panel"
            className="rounded p-2 text-gray-500 hover:bg-gray-100 
             hover:text-gray-800"
            onClick={onClose}
            type="button"
          >
            <FiX size={22} />
          </button>
        </header>

        <form
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={(event) => {
            event.preventDefault();
            submitDeal();
          }}
        >
          <div className="flex-1 space-y-6 overflow-y-auto px-8 py-4">
            <div className="flex justify-end">
              <a
                className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline"
                href="#"
              >
                Edit this form <FiExternalLink size={16} />
              </a>
            </div>
            <label className="block space-y-2 text-base font-medium text-gray-800">
              <span>
                Deal name <span className="text-red-600">*</span>
              </span>
              <input
                autoFocus
                className="h-12 w-full rounded-lg border border-gray-400 px-3 font-normal outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20"
                onChange={(event) => setName(event.target.value)}
                required
                value={name}
              />
            </label>
            <div className="relative space-y-2 text-base font-medium text-gray-800">
              <label htmlFor="deal-pipeline">
                Pipeline <span className="text-red-600">*</span>
              </label>
              <button
                aria-expanded={pipelineOpen}
                aria-haspopup="listbox"
                className={`flex h-12 w-full items-center justify-between rounded-lg border bg-white px-3 text-left font-normal ${pipelineOpen ? "border-blue-500 ring-2 ring-blue-500/20" : "border-gray-400"}`}
                onClick={() => {
                  setPipelineOpen((open) => !open);
                  setPipelineSearch("");
                }}
                type="button"
              >
                <span className="rounded-md bg-gray-100 px-2.5 py-1 text-sm font-semibold">
                  {pipeline}
                </span>
                <FiChevronDown className="shrink-0 text-gray-700" />
              </button>
              {pipelineOpen && (
                <div className="absolute left-0 right-0 top-full z-20 mt-1 rounded-2xl border border-gray-200 bg-[#f1f2f3] p-3 shadow-lg">
                  <div className="flex h-12 items-center gap-3 rounded-full border-2 border-blue-500 bg-white px-4">
                    <input
                      aria-label="Search pipelines"
                      autoFocus
                      className="min-w-0 flex-1 bg-transparent font-normal outline-none"
                      onChange={(event) =>
                        setPipelineSearch(event.target.value)
                      }
                      placeholder="Search"
                      value={pipelineSearch}
                    />
                    <FiSearch className="shrink-0 text-gray-500" />
                  </div>
                  <div
                    className="mt-3 max-h-48 overflow-y-auto"
                    role="listbox"
                    aria-label="Pipelines"
                  >
                    {"Sales Pipeline"
                      .toLowerCase()
                      .includes(pipelineSearch.trim().toLowerCase()) ? (
                      <button
                        aria-selected={pipeline === "Sales Pipeline"}
                        className="w-full rounded-lg px-3 py-3 text-left text-sm font-medium hover:bg-gray-200"
                        onClick={() => {
                          setPipeline("Sales Pipeline");
                          setPipelineOpen(false);
                        }}
                        role="option"
                        type="button"
                      >
                        Sales Pipeline
                      </button>
                    ) : (
                      <p className="px-3 py-3 text-sm font-normal text-gray-500">
                        No pipelines found
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
            <div className="relative space-y-2 text-base font-medium text-gray-800">
              <label htmlFor="deal-stage">
                Deal stage <span className="text-red-600">*</span>
              </label>
              <button
                aria-expanded={stageOpen}
                aria-haspopup="listbox"
                className={`flex h-12 w-full items-center justify-between 
                   rounded-lg border bg-white px-3 text-left font-normal 
                    ${stageOpen ? "border-blue-500 ring-2 ring-blue-500/20" : "border-gray-400"}`}
                id="deal-stage"
                onClick={() => {
                  setStageOpen((open) => !open);
                  setStageSearch("");
                }}
                type="button"
              >
                <span
                  className={`rounded-md px-2.5 py-1 text-sm font-semibold 
                     text-white ${
                       dealStages.find((dealStage) => dealStage.name === stage)
                         ?.color
                     }`}
                >
                  {stage}
                </span>
                <FiChevronDown className="shrink-0 text-gray-700" />
              </button>
              {stageOpen && (
                <div
                  className="absolute left-0 right-0 top-full z-20 mt-1 
                 rounded-2xl border border-gray-200 bg-[#f1f2f3] p-3 shadow-lg"
                >
                  <div
                    className="flex h-12 items-center gap-3 rounded-full 
                   border-2 border-blue-500 bg-white px-4"
                  >
                    <input
                      aria-label="Search deal stages"
                      autoFocus
                      className="min-w-0 flex-1 bg-transparent font-normal outline-none"
                      onChange={(event) => setStageSearch(event.target.value)}
                      placeholder="Search"
                      value={stageSearch}
                    />
                    <FiSearch className="shrink-0 text-gray-500" />
                  </div>
                  <div
                    aria-label="Deal stages"
                    className="mt-3 max-h-64 space-y-3 overflow-y-auto"
                    role="listbox"
                  >
                    {dealStages
                      .filter((dealStage) =>
                        dealStage.name
                          .toLowerCase()
                          .includes(stageSearch.trim().toLowerCase()),
                      )
                      .map((dealStage) => (
                        <button
                          aria-selected={stage === dealStage.name}
                          className="block w-full rounded-lg px-1.5 py-1  
                          text-left hover:bg-gray-200"
                          key={dealStage.name}
                          onClick={() => {
                            setStage(dealStage.name);
                            setStageOpen(false);
                          }}
                          role="option"
                          type="button"
                        >
                          <span
                            className={`inline-block rounded-md px-2.5 py-1  
                              text-sm font-semibold text-white ${dealStage.color}`}
                          >
                            {dealStage.name}
                          </span>
                        </button>
                      ))}
                    {dealStages.every(
                      (dealStage) =>
                        !dealStage.name
                          .toLowerCase()
                          .includes(stageSearch.trim().toLowerCase()),
                    ) && (
                      <p className="px-3 py-3 text-sm font-normal  text-gray-500">
                        No deal stages found
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
            <label
              className="block space-y-2 text-base font-medium 
             text-gray-800"
            >
              <span>Amount</span>
              <input
                className="h-12 w-full rounded-lg border border-gray-400 px-3 
                 font-normal outline-none focus:border-teal-700 focus:ring-2 
                  focus:ring-teal-700/20"
                min="0"
                onChange={(event) => setAmount(event.target.value)}
                type="number"
                value={amount}
              />
            </label>
            <label
              className="block space-y-2 text-base font-medium 
             text-gray-800"
            >
              <span>Close date</span>
              <input
                className="h-12 w-full rounded-lg border border-gray-400 
                px-3 font-normal outline-none focus:border-teal-700 
                 focus:ring-2 focus:ring-teal-700/20"
                onChange={(event) => setCloseDate(event.target.value)}
                type="date"
                value={closeDate}
              />
            </label>
            <label
              className="block space-y-2 text-base font-medium 
             text-gray-800"
            >
              <span>Deal owner</span>
              <select
                className="h-12 w-full rounded-lg border border-gray-400 
                 bg-white px-3 font-normal focus:border-teal-700 
                 focus:outline-none"
                onChange={(event) => setOwner(event.target.value)}
                value={owner}
              >
                <option value="vengatesh vg">vengatesh vg</option>
              </select>
            </label>
            <label
              className="block space-y-2 text-base font-medium 
            text-gray-800"
            >
              <span>Deal type</span>
              <select
                className="h-12 w-full rounded-lg border border-gray-400 
                 bg-white px-3 font-normal focus:border-teal-700 
                  focus:outline-none"
                onChange={(event) => setDealType(event.target.value)}
                value={dealType}
              >
                <option value=""></option>
                <option>New Business</option>
                <option>Existing Business</option>
              </select>
            </label>
            <label
              className="block space-y-2 text-base font-medium 
             text-gray-800"
            >
              <span>Priority</span>
              <select
                className="h-12 w-full rounded-lg border border-gray-400 bg-white px-3 font-normal focus:border-teal-700 focus:outline-none"
                onChange={(event) => setPriority(event.target.value)}
                value={priority}
              >
                <option value=""></option>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </label>

            <section className="space-y-6 border-t border-gray-300 pt-8">
              <h3 className="text-xl font-semibold text-gray-800">
                Associate Deal with
              </h3>
              <label
                className="block space-y-2 text-base font-medium 
               text-gray-800"
              >
                <span>Contact</span>
                <input
                  className="h-12 w-full rounded-lg border border-gray-400 
                  px-3 font-normal outline-none focus:border-teal-700
                   focus:ring-2 focus:ring-teal-700/20"
                  onChange={(event) => setContact(event.target.value)}
                  placeholder="Search"
                  value={contact}
                />
              </label>
              <label className="flex items-center gap-3 text-sm text-gray-500">
                <input
                  checked={addContactTimeline}
                  className="size-5 accent-teal-800"
                  onChange={(event) =>
                    setAddContactTimeline(event.target.checked)
                  }
                  type="checkbox"
                />
                <span>Add timeline activity from this Contact</span>
                <span
                  aria-label="Info about contact timeline"
                  title="Include this contact's activity in the deal timeline"
                >
                  ⓘ
                </span>
                {/* 
                className={`truncate rounded-md px-2.5 py-0 text-sm 
                    font-semibold cursor-pointer text-white  
                    ${stageColors[value.deal_stage_color]}`}

                */}
              </label>
              <label
                className="block space-y-2 text-base font-medium 
               text-gray-800"
              >
                <span>
                  Company{" "}
                  <span
                    className="ml-2 text-gray-500"
                    title="Associate a company with this deal"
                  >
                    ⓘ
                  </span>
                </span>
                <input
                  className="h-12 w-full rounded-lg border border-gray-400 
                   px-3 font-normal outline-none focus:border-teal-700 
                   focus:ring-2 focus:ring-teal-700/20"
                  onChange={(event) => setCompany(event.target.value)}
                  placeholder="Search"
                  value={company}
                />
              </label>
              <label className="flex items-center gap-3 text-sm text-gray-500">
                <input
                  checked={addCompanyTimeline}
                  className="size-5 accent-teal-800"
                  onChange={(event) =>
                    setAddCompanyTimeline(event.target.checked)
                  }
                  type="checkbox"
                />
                <span>Add timeline activity from this Company</span>
                <span
                  aria-label="Info about company timeline"
                  title="Include this company's activity in the deal timeline"
                >
                  ⓘ
                </span>
              </label>
              <div className="grid grid-cols-[minmax(0,1fr)_120px] gap-4">
                <label
                  className="block space-y-2 text-base font-medium 
                 text-gray-800"
                >
                  <span>Add line item</span>
                  <select
                    className="h-12 w-full rounded-lg border border-gray-400
                     bg-white px-3 font-normal focus:border-teal-700
                      focus:outline-none"
                    onChange={(event) => setLineItem(event.target.value)}
                    value={lineItem}
                  >
                    <option value="">Add a line item</option>
                  </select>
                </label>
                <label
                  className="block space-y-2 text-base font-medium
                 text-gray-800"
                >
                  <span>Quantity</span>
                  <input
                    className="h-12 w-full rounded-lg border
                     border-gray-200 bg-gray-50 px-3 font-normal
                      text-gray-500"
                    min="0"
                    onChange={(event) =>
                      setQuantity(Number(event.target.value))
                    }
                    type="number"
                    value={quantity}
                  />
                </label>
              </div>
            </section>
          </div>

          <footer className="flex shrink-0 flex-wrap items-center gap-3 border-t border-gray-200 px-8 py-6">
            <button
              className="rounded-full bg-teal-800 px-7 py-3 font-semibold text-white hover:bg-teal-900 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400"
              disabled={!name.trim()}
              type="submit"
            >
              Create
            </button>
            <button
              className="rounded-full border border-gray-300 px-7 py-3 font-semibold text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400"
              disabled={!name.trim()}
              onClick={() => submitDeal(true)}
              type="button"
            >
              Create and add another
            </button>
            <button
              className="rounded-full border border-gray-300 px-7 py-3 font-semibold text-gray-700 hover:bg-gray-50"
              onClick={onClose}
              type="button"
            >
              Cancel
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}
