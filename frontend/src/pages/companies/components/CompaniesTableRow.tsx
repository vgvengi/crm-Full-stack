import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Link } from "react-router-dom";
const cellSize = "px-4 py-2 text-sm whitespace-nowrap";

type Company = {
  id: number;
  companyName: string | null;
  companyOwner: string | null;
  createdDate: string | null;
  phoneNumber: number | null;
  city: string | null;
  countryAndRegion: string | null;
  industry: string | null;
};

export default function CompaniesTableRow() {
  const fields = [
    { id: 1, label: "Company name" },
    { id: 2, label: "Company owner" },
    { id: 3, label: "Create date" },
    { id: 4, label: "Phone number" },
    { id: 5, label: "Last Activity Date" },
    { id: 6, label: "City" },
    { id: 7, label: "Country/Region" },
    { id: 8, label: "Industry" },
  ];
  const [showData, setShowData] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedCompanies, setSelectedCompanies] = useState<number[]>([]);
  const [selectedAll, setSelectedAll] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        const response = await apiFetch(`/companies`, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Server error (${response.status})`);
        }
        setShowData(await response.json());
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    void fetchData();
    return () => controller.abort();
  }, []);

  const displayValue = (value: string | number | null) =>
    value === null || value === "" ? "-" : value;

  const handleSelectAll = (checked: boolean) => {
    setSelectedAll(checked);
    setSelectedCompanies(checked ? showData.map((show) => show.id) : []);
  };

  const handleCheckboxChange = (companyId: number) => {
    setSelectedCompanies((prev) => {
      const updated = prev.includes(companyId)
        ? prev.filter((id) => id !== companyId)
        : [...prev, companyId];

      setSelectedAll(updated.length === showData.length);
      return updated;
    });
  };

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="min-w-375 w-full border-collapse">
          {showData.length > 0 && (
            <thead>
              <tr>
                <th className="w-12 px-4 py-3 text-center sticky top-0 z-20 bg-[#eaf0ef] border-b border-gray-300">
                  <input
                    type="checkbox"
                    className="w-4 h-4 cursor-pointer"
                    checked={selectedAll}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                  />
                </th>
                {fields.map((field) => (
                  <th
                    key={field.id}
                    className="sticky top-0 z-10 whitespace-nowrap border-b border-gray-300 bg-[#eaf0ef] px-4 py-3 text-left text-[13px] font-semibold"
                  >
                    {field.label}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={fields.length + 1} className="py-16 text-center">
                  Loading companies
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={fields.length + 1} className="py-16 text-center">
                  Couldn't load the companies. Please refresh.
                </td>
              </tr>
            ) : showData.length === 0 ? (
              <tr>
                <td colSpan={fields.length + 1} className="py-16 text-center">
                  No companies to show.
                </td>
              </tr>
            ) : (
              showData.map((show) => (
                <tr
                  key={show.id}
                  className="border-b border-gray-200 hover:bg-gray-50"
                >
                  <td className="px-4 py-3 text-center">
                    <input
                      type="checkbox"
                      className="w-4 h-4 cursor-pointer"
                      checked={selectedCompanies.includes(show.id)}
                      onChange={() => handleCheckboxChange(show.id)}
                    />
                  </td>
                  <td
                    className={`${cellSize} cursor-pointer hover:underline text-green-800 font-bold`}
                  >
                    <Link to={`/dashboard/companies/${show.id}`}>
                      {displayValue(show.companyName)}
                    </Link>
                  </td>
                  <td className={cellSize}>
                    {displayValue(show.companyOwner)}
                  </td>
                  <td className={cellSize}>{displayValue(show.createdDate)}</td>
                  <td className={cellSize}>{displayValue(show.phoneNumber)}</td>
                  <td className={cellSize}>-</td>
                  <td className={cellSize}>{displayValue(show.city)}</td>
                  <td className={cellSize}>
                    {displayValue(show.countryAndRegion)}
                  </td>
                  <td className={cellSize}>{displayValue(show.industry)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
