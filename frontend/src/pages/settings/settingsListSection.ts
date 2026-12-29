type NavItems = {
  label: string;
  children?: string[];
};

type NavSection = {
  title?: string;
  items: NavItems[];
};

const settingsListSection: NavSection[] = [
  {
    title: "Your Preferences",
    items: [
      { label: "General" },
      { label: "Notifications" },
      { label: "Security" },
    ],
  },
  {
    title: "Account Management",
    items: [
      { label: "Account Defaults" },
      { label: "Users & Teams" },
      { label: "Integrations", children: ["Connected Apps", "Private Apps"] },
      { label: "Import & Export" },
    ],
  },
  {
    title: "Tools",
    items: [
      { label: "Notetaker" },
      { label: "Meetings" },
      { label: "Calling & SMS", children: ["Calling", "SMS"] },
      { label: "Sales Workspace" },
      { label: "Inbox", children: ["Inboxes", "Help Desk"] },
      { label: "Customer Success" },
      { label: "Marketing", children: ["Email", "Forms", "Ads"] },
      { label: "Content", children: ["Website", "Blog", "Files"] },
      { label: "Revenue", children: ["Deals", "Quotes", "Payments"] },
    ],
  },
];

export default settingsListSection;
