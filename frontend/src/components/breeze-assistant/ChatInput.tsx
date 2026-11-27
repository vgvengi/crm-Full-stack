import type { FormEvent, KeyboardEvent } from "react";
import { FiArrowUp, FiDownload } from "react-icons/fi";
import { CiCirclePlus } from "react-icons/ci";


type ChatInputProps = {
  input: string;
  onInputChange: (value: string) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onKeyDown: (e: KeyboardEvent<HTMLTextAreaElement>) => void;
  onExport: () => void;
  loading: boolean;
  disabled: boolean;
};

export default function ChatInput({
  input,
  onInputChange,
  onSubmit,
  onKeyDown,
  onExport,
  loading,
  disabled,
}: ChatInputProps) {
  return (
    <form
      className="border-t  border-gray-100 p-4 space-y-2"
      onSubmit={onSubmit}
    >
      <div
        className="flex flex-col text-sm focus:outline-none
          rounded-2xl border  bg-white px-4 py-3 shadow-sm
          transition focus-within:border-orange-400 
          focus-within:ring-2 focus-within:ring-orange-100"
      >
        <textarea
          className="outline-0 w-full resize-none"
          placeholder="Ask Breeze anything..."
          value={input}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={onKeyDown}
          rows={3}
        />
        <div className="flex items-center justify-between gap-2 mt-2">
          <button 
            type="button"
            className="cursor-pointer rounded px-2 py-2 hover:bg-gray-100"
            title="Add attachment"
          >
            <CiCirclePlus size={15} color="gray"
             
            />
          </button>

          {/* chat send button  */}
          <button
            type="submit"
            disabled={loading || disabled}
            className="flex items-center gap-2 bg-orange-500 text-white
              rounded-2xl hover:bg-orange-600 disabled:opacity-50
              disabled:cursor-not-allowed px-2 py-2 transition"
          >
            <FiArrowUp size={15} />
          </button>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          className="p-2 rounded-lg border border-gray-300
           hover:bg-gray-100"
          onClick={onExport}
          title="Export chat"
        >
          <FiDownload size={16} />
        </button>
      </div>
    </form>
  );
}
