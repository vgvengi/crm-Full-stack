import { Route, Routes } from "react-router-dom";
import Dashboard from "../layouts/dashboard/Dashboard";
import Contacts from "../pages/contact/Contacts";
import Companies from "../pages/companies/Companies";
import Home from "../pages/home/Home";
import Deals from "@/pages/deals/Deals";
import Restore from "@/pages/deals/editsDeals/Restore";
import EditProperties from "@/pages/deals/editsDeals/EditProperties";
import GeneralProperty from "@/pages/deals/editsDeals/general/GeneralProperty";
import LoginPage from "@/pages/loginPage/LoginPage";
import SignUpPage from "@/pages/signUpPage/SignUpPage";
import ContactRecordPage from "@/pages/contact/contactRecordPage/ContactRecordPage";
import Tickets from "../pages/tickets/Tickets";
import ProtectedRouter from "../components/protectedRouter/ProtectedRouter";
import Settings from "@/pages/settings/Settings";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="sign-up" element={<SignUpPage />} />
      <Route element={<ProtectedRouter />}>
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<Home />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="contacts/:id" element={<ContactRecordPage />} />
          <Route path="companies" element={<Companies />} />
          <Route path="companies/:id" element={<Companies />} />
          <Route path="deals" element={<Deals />} />
          <Route path="deals/restore" element={<Restore />} />
          <Route path="deals/edit-properties" element={<EditProperties />} />
          <Route path="deals/general" element={<GeneralProperty />} />
          <Route path="tickets" element={<Tickets />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Route>
    </Routes>
  );
}
