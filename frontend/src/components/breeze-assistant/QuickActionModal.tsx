import { FiX } from "react-icons/fi";
import { IoArrowForward } from "react-icons/io5";

type QuickActionOption = {
  id: string;
  text: string;
};

type QuickActionModalProps = {
  isOpen: boolean;
  title: string;
  icon: string;
  options: QuickActionOption[];
  onOptionClick: (option: string) => void;
  onClose: () => void;
};

export default function QuickActionModal({
  isOpen,
  title,
  icon,
  options,
  onOptionClick,
  onClose,
}: QuickActionModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md mx-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="text-xl">{icon}</span>
            <h3 className="text-lg font-medium text-gray-900">{title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition"
            aria-label="Close modal"
          >
            <FiX size={20} className="text-gray-600" />
          </button>
        </div>

        {/* Options List */}
        <div className="space-y-2 mb-6">
          {options.map((option) => (
            <button
              key={option.id}
              onClick={() => {
                onOptionClick(option.text);
                onClose();
              }}
              className="w-full flex items-center gap-3 p-3 rounded-lg
                hover:bg-gray-50 hover:border hover:border-orange-200
                transition text-left text-sm text-gray-700"
            >
              <IoArrowForward size={16} className="text-orange-500 shrink-0" />
              <span>{option.text}</span>
            </button>
          ))}
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="w-full p-2 text-sm font-medium text-gray-600
            hover:bg-gray-100 rounded-lg transition"
        >
          Close
        </button>
      </div>
    </div>
  );
}
