import CompaniesFooter from "./components/CompaniesFooter";
import CompaniesHeader from "./components/CompaniesHeader";
import CompaniesTable from "./components/CompaniesTable";
import CompaniesTableRow from "./components/CompaniesTableRow";
function Companies() {
  return (
 <div className="h-full min-h-0 w-full rounded-2xl border-2 shadow-2xl">
  <div className="flex h-full min-h-0 flex-col p-2">
    <div className="flex min-h-0 flex-1 flex-col bg-white">
      <CompaniesHeader />
      <CompaniesTable />
      <div className="mt-4 min-h-0 flex-1 overflow-auto rounded-xl border">
        <CompaniesTableRow />
      </div>
    </div>
    <div className="shrink-0 border-t bg-white">
      <CompaniesFooter />
    </div>
  </div>
    </div>
  )
}

export default Companies