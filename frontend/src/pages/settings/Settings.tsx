import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronDown, Search } from "lucide-react";
import settingsListSection from "./settingsListSection";
function Settings() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [active, setActive] = useState("General");

  const q = query.trim().toLowerCase();
  const filtered = settingsListSection
    .map((s) => ({
      ...s,
      items: s.items.filter(
        (i) =>
          !q ||
          i.label.toLowerCase().includes(q) ||
          i.children?.some((c) => c.toLowerCase().includes(q)),
      ),
    }))
    .filter((s) => s.items.length > 0);

  const toggle = (label: string) =>
    setOpen((p) => ({ ...p, [label]: !p[label] }));

  return (
    <div className="flex h-screen">
      <aside className="flex w-[320px] shrink-0 flex-col border-r border-gray-200 bg-white">
        <div className="border-b border-gray-200 px-7 pt-8 pb-6">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 text-[17px] font-semibold text-gray-800"
          >
            <ChevronLeft size={20} />
            Back to Home
          </Link>
          <div className="mt-6 flex items-center rounded-full border border-gray-400 px-5 py-3">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Settings"
              className="w-full bg-transparent text-[17px] outline-none placeholder:text-gray-500"
            />
            <Search size={20} className="text-gray-500" />
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-10 py-4">
          {filtered.map((section) => (
            <div key={section.title} className="mb-8">
              {section.title && (
                <h3 className="mb-3 text-[15px] font-bold text-gray-800">
                  {section.title}
                </h3>
              )}
              <ul>
                {section.items.map((item) => {
                  const isOpen = open[item.label] || (!!q && !!item.children);
                  return (
                    <li key={item.label}>
                      <button
                        onClick={() =>
                          item.children
                            ? toggle(item.label)
                            : setActive(item.label)
                        }
                        className={`flex w-full items-center justify-between py-2.5 text-left text-[17px] hover:text-[#ff5c35] ${
                          active === item.label
                            ? "font-semibold text-[#ff5c35]"
                            : "text-gray-700"
                        }`}
                      >
                        {item.label}
                        {item.children && (
                          <ChevronDown
                            size={18}
                            className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                          />
                        )}
                      </button>
                      {item.children && isOpen && (
                        <ul className="mb-1 pl-4">
                          {item.children.map((c) => (
                            <li key={c}>
                              <button
                                onClick={() => setActive(c)}
                                className={`w-full py-2 text-left text-[15px] hover:text-[#ff5c35] ${
                                  active === c
                                    ? "font-semibold text-[#ff5c35]"
                                    : "text-gray-600"
                                }`}
                              >
                                {c}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto bg-gray-50 p-10">
        <h1 className="text-2xl font-bold text-gray-800">{active}</h1>
      </main>
    </div>
  );
}

export default Settings;
