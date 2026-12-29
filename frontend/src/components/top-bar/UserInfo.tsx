import { FiExternalLink } from "react-icons/fi";
import { LuContact } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "@/lib/api";
import { clearAuthenticated } from "@/auth";

type UserInfoProps = {
  user: { name: string; email: string } | null;
  accountName?: string;
  accountId?: string;
  onClose?: () => void;
};

const itemCls =
  "flex w-full items-center gap-2 px-6 py-2 text-left text-[15px] font-semibold text-[#33475b] hover:bg-gray-100 cursor-pointer";
const linkCls =
  "font-semibold text-[#00796b] underline underline-offset-4 decoration-2 hover:text-[#005a50] cursor-pointer";

function UserInfo({
  user,
  accountName = "random",
  accountId = "246399893",
  onClose,
}: UserInfoProps) {
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await apiFetch("/auth/logout", { method: "POST" });
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      clearAuthenticated();
      onClose?.();
      navigate("/");
    }
  };

  return (
    <div className="absolute right-2 top-10 z-50 w-100 overflow-hidden rounded-lg border border-gray-200 bg-white text-[#33475b] shadow-xl">
      {/* Profile */}
      <div className="flex gap-4 border-b border-gray-200 p-3">
        <div className="flex h-16 w-16 shrink-0 items-end justify-center overflow-hidden rounded-full bg-[#eaf0f6]">
          <svg viewBox="0 0 64 64" className="h-14 w-14 fill-[#cbd6e2]">
            <circle cx="32" cy="22" r="11" />
            <path d="M10 60c0-13 10-21 22-21s22 8 22 21z" />
          </svg>
        </div>
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold">{user?.name ?? "—"}</p>
          <p className="truncate text-[15px]">{user?.email ?? ""}</p>
          <button className={`${linkCls} mt-1`}>
            Profile &amp; Preferences
          </button>
        </div>
      </div>

      {/* Account */}
      <div className="border-b border-gray-200 px-6 py-4">
        <p className="text-[15px] font-semibold text-gray-400">Account</p>
        <p className="text-[15px] font-semibold">{accountName}</p>
        <p className="mt-1 text-sm">{accountId}</p>
      </div>

      <div className="border-b border-gray-200 py-2">
        <button className={itemCls}>Start Guide</button>
      </div>

      <div className="border-b border-gray-200 py-2">
        <button className={itemCls}>
          <LuContact className="text-lg" /> Create a user
        </button>
      </div>

      <div className="py-2">
        <button className={itemCls}>
          Pricing &amp; Features <FiExternalLink />
        </button>
        <button className={itemCls}>Account &amp; Billing</button>
        <hr className="mx-6 my-2 border-t-2 border-gray-200" />
        <button className={itemCls}>Product Updates</button>
        <button className={itemCls}>HubSpot Academy</button>
        <button className={itemCls}>
          Training &amp; Services <FiExternalLink />
        </button>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-gray-200 bg-[#f5f8fa] px-6 py-3">
        <button className={linkCls} onClick={handleSignOut}>
          Sign out
        </button>
        <a
          href="https://legal.hubspot.com/privacy-policy"
          target="_blank"
          rel="noreferrer"
          className={linkCls}
        >
          Privacy policy
        </a>
      </div>
    </div>
  );
}

export default UserInfo;
