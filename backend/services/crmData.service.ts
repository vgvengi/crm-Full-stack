import { RowDataPacket } from "mysql2";
import db from "../config/db";

type ContactSummary = RowDataPacket & {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  jobTitle: string | null;
  lifeCycleStage: string | null;
  leadStatus: string | null;
};

type CompanySummary = RowDataPacket & {
  id: number;
  companyName: string;
  industry: string | null;
  city: string | null;
};

export interface CRMContext {
  recentContacts: ContactSummary[];
  recentCompanies: CompanySummary[];
}

// Gives the AI a small snapshot of real CRM data.
// NOTE: contacts/companies have no owner column yet, so this is not scoped
// per user. Once an `owner_user_id` column exists, filter by it here.
export async function getCRMContext(): Promise<CRMContext> {
  const [[contacts], [companies]] = await Promise.all([
    db.query<ContactSummary[]>(
      `SELECT id, first_name, last_name, email, jobTitle, lifeCycleStage, leadStatus
       FROM contacts ORDER BY id DESC LIMIT 5`,
    ),
    db.query<CompanySummary[]>(
      `SELECT id, companyName, industry, city
       FROM companies ORDER BY id DESC LIMIT 5`,
    ),
  ]);

  return { recentContacts: contacts, recentCompanies: companies };
}
