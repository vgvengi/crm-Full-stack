import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";

export type Contact = {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  contactOwner: string;
  jobTitle: string;
  phoneNumber: string;
  lifeCycleStage: string;
  leadStatus: string;
  label: string;
};

// Shared by Contacts and ContactsTable: one request, one cache entry.
// Invalidate ["contacts"] after create/delete/edit to refresh both.
export function useContactsQuery() {
  return useQuery({
    queryKey: ["contacts"],
    queryFn: async (): Promise<Contact[]> => {
      const response = await apiFetch("/contacts");
      if (!response.ok) throw new Error(`Failed to fetch contacts: ${response.status}`);
      return response.json();
    },
  });
}
