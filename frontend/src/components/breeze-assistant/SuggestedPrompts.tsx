import { useState } from "react";
import { IoArrowForward } from "react-icons/io5";
import sparkleIcon from "../../assets/breeze-symbol.svg";
import {
  LuLightbulb,
  LuClipboardList,
  LuPlus,
  LuCircleHelp,
  LuCalendar,
} from "react-icons/lu";
import QuickActionModal from "./QuickActionModal";

const suggestedActions = [
  {
    id: "action-1",
    icon: IoArrowForward,
    text: "Work my 1 new lead",
  },
  {
    id: "action-2",
    icon: IoArrowForward,
    text: "Manage my 3 contacts",
  },
  {
    id: "action-3",
    icon: IoArrowForward,
    text: "Verify my prospect before outreach",
  },
];

const quickActionOptions: Record<string, { label: string; icon: string; options: Array<{ id: string; text: string }> }> = {
  summarize: {
    label: "Summarize",
    icon: "📋",
    options: [
      { id: "sum-1", text: "Catch me up on my 3 contacts" },
      { id: "sum-2", text: "Summarize my 1 new lead" },
      { id: "sum-3", text: "Summarize my contacts list" },
    ],
  },
  create: {
    label: "Create",
    icon: "➕",
    options: [
      { id: "create-1", text: "Create a new contact" },
      { id: "create-2", text: "Create a new deal" },
      { id: "create-3", text: "Create a new company" },
    ],
  },
  "how-do-i": {
    label: "How do I",
    icon: "❓",
    options: [
      { id: "how-1", text: "How do I add a new contact?" },
      { id: "how-2", text: "How do I create a deal?" },
      { id: "how-3", text: "How do I export my contacts?" },
    ],
  },
  meetings: {
    label: "Meetings",
    icon: "📅",
    options: [
      { id: "meet-1", text: "Schedule a follow-up meeting" },
      { id: "meet-2", text: "What meetings do I have?" },
      { id: "meet-3", text: "Send meeting notes" },
    ],
  },
};

const quickActionsConfig = [
  { id: "summarize", label: "Summarize", icon: LuClipboardList },
  { id: "create", label: "Create", icon: LuPlus },
  { id: "how-do-i", label: "How do I", icon: LuCircleHelp },
  { id: "meetings", label: "Meetings", icon: LuCalendar },
];

type SuggestedPromptsProps = {
  onPromptClick: (prompt: string) => void;
  userName?: string;
};

export default function SuggestedPrompts({
  onPromptClick,
  userName = "there",
}: SuggestedPromptsProps) {
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  const handleQuickActionClick = (actionId: string) => {
    setSelectedAction(actionId);
  };

  const handleModalClose = () => {
    setSelectedAction(null);
  };

  const currentModalData = selectedAction
    ? quickActionOptions[selectedAction]
    : null;

  return (
    <>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <img alt="Sparkle" className="h-8 w-8" src={sparkleIcon} />
        </div>
        <h2 className="text-2xl font-medium text-gray-900">
          Need a hand, {userName}?
        </h2>
      </div>

      {/* Suggested Actions Section */}
      <div className="mb-6 p-4 border border-gray-200 rounded-xl">
        <div className="flex items-center gap-2 mb-4">
          <LuLightbulb size={18} className="text-gray-600" />
          <p className="text-sm font-medium text-gray-700">Suggested</p>
        </div>

        <div className="">
          {suggestedActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                onClick={() => onPromptClick(action.text)}
                className="w-full flex items-center gap-3 p-3 rounded-lg
                  hover:bg-white hover:border hover:border-orange-200
                  transition text-left text-sm text-gray-700"
              >
                <Icon size={16} className="text-orange-500 shrink-0" />
                <span>{action.text}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Action Buttons */}
      <div className="grid grid-cols-4 gap-2 mb-6">
        {quickActionsConfig.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              onClick={() => handleQuickActionClick(action.id)}
              className="flex flex-col items-center justify-center p-3 gap-2
              border border-gray-200 rounded-lg hover:border-orange-300
              hover:bg-orange-50 transition"
            >
              <span className="text-xl"><Icon size={24} color="red" /></span>
              <span className="text-xs font-medium text-gray-700 text-center">
                {action.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Quick Action Modal */}
      {currentModalData && (
        <QuickActionModal
          isOpen={selectedAction !== null}
          title={currentModalData.label}
          icon={currentModalData.icon}
          options={currentModalData.options}
          onOptionClick={onPromptClick}
          onClose={handleModalClose}
        />
      )}
    </>
  );
}
