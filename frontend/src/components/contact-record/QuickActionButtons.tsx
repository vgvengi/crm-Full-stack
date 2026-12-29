import {
  PiNotePencilThin,
  PiEnvelopeThin,
  PiPhoneThin,
  PiListChecksThin,
  PiCalendarThin,
  // PiDotsThreeThin,
} from "react-icons/pi";

import CircleIconButton from "../../ui/CircleIconForContact";

type Props = {
  onAction: (key: string) => void;
};

const quickAction = [
  {
    key: "note",
    label: "Note",
    icon: PiNotePencilThin,
  },
  {
    key: "email",
    label: "Email",
    icon: PiEnvelopeThin,
  },
  {
    key: "call",
    label: "Call",
    icon: PiPhoneThin,
  },
  {
    key: "task",
    label: "Task",
    icon: PiListChecksThin,
  },
  {
    key: "meeting",
    label: "Meeting",
    icon: PiCalendarThin,
  },
];

function quickActionButton({ onAction }: Props) {
  return (
    <div className="flex flex-row gap-2">
      {quickAction.map((element) => (
        <div className="" key={element.key}>
          <CircleIconButton
            icon={element.icon}
            label={element.label}
            onClick={() => onAction(element.key)}
            key={element.key}
          />
        </div>
      ))}
    </div>
  );
}

export default quickActionButton;
