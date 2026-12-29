import { Phone } from "lucide-react";
import { Store } from "lucide-react";
import { CircleHelp } from "lucide-react";
import { Settings } from "lucide-react";
import { Bell } from "lucide-react";

// here action will tell the state that the call is clicked or notification is clicked because
// it renders in .map() function

const topBarItems = [
  {
    id: 1,
    label: "call",
    icon: Phone,
    action: "call",
  },
  {
    id: 2,
    label: "Crm market place",
    icon: Store,
    action: "crmMarketPlace",
  },
  {
    id: 3,
    label: "Help Center",
    icon: CircleHelp,
    action: "helpCenter",
  },
  {
    id: 4,
    label: "Settings",
    icon: Settings,
    action: "settings",
  },
  {
    id: 5,
    label: "Notification",
    icon: Bell,
    action: "notification",
  },
];

export default topBarItems;
