import { RefreshCw, Download, Undo2, Copy } from "lucide-react";

function ContactsFooter({ count = 0 }: { count?: number }) {
  return (
    <div className="flex w-full  items-center justify-between  px-2 py-3">
      <div className="rounded-full border px-4 py-1.5 text-[13px] font-semibold">
        {count} contact{count === 1 ? "" : "s"}
      </div>

      <div className="flex items-center gap-2">
        <button className="rounded-full border p-2 hover:bg-gray-100 cursor-pointer">
          <RefreshCw size={15} />
        </button>
        <button className="flex items-center gap-2 rounded-full border px-4 py-2 hover:bg-gray-100 cursor-pointer">
          <Download size={15} />
          <span className="text-[13px] font-semibold">Export</span>
        </button>
        <button className="rounded-full border p-2 hover:bg-gray-100 cursor-pointer">
          <Undo2 size={15} />
        </button>
        <button className="rounded-full border p-2 hover:bg-gray-100 cursor-pointer">
          <Copy size={15} />
        </button>
      </div>
    </div>
  );
}

export default ContactsFooter;
