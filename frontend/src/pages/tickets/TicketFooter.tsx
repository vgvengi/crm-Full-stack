import { Copy, RefreshCw, Undo2, Upload } from "lucide-react";

function TicketFooter({ count = 0 }: { count?: number }) {
  return (
    <footer className="flex min-h-17 shrink-0 items-center justify-between rounded-b-2xl border-t border-gray-200 bg-white px-7 py-3">
      <span className="rounded-full bg-gray-100 px-5 py-2 text-sm font-semibold text-gray-800">
        {count} {count === 1 ? "ticket" : "tickets"}
      </span>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Refresh tickets"
          title="Refresh"
          className="flex size-12 items-center justify-center rounded-full border border-gray-300 text-gray-700 hover:bg-gray-50"
        >
          <RefreshCw aria-hidden="true" size={17} />
        </button>

        <button
          type="button"
          className="flex h-12 items-center gap-3 rounded-full border border-gray-300 px-5 text-sm font-medium text-gray-900 hover:bg-gray-50"
        >
          <Upload aria-hidden="true" size={16} />
          <span>Export</span>
        </button>

        <div className="flex h-12 items-center overflow-hidden rounded-full border border-gray-300 text-gray-700">
          <button
            type="button"
            aria-label="Undo"
            title="Undo"
            className="flex size-12 items-center justify-center border-r border-gray-300 hover:bg-gray-50"
          >
            <Undo2 aria-hidden="true" size={17} />
          </button>
          <button
            type="button"
            aria-label="Copy"
            title="Copy"
            className="flex size-12 items-center justify-center hover:bg-gray-50"
          >
            <Copy aria-hidden="true" size={17} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default TicketFooter;