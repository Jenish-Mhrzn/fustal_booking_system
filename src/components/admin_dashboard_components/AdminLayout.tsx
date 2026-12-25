import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./AdminSidebar";

type pagePath =
  | "/admin_dashboard"
  | "/admin_dashboard/accounts"
  | "/admin_dashboard/blockslots"
  | "/admin_dashboard/gallery"
  | "/admin_dashboard/contact_list"
  | "/admin_dashboard/subscription"
  | "/admin_dashboard/profile";

const pageTitles: Record<pagePath, { title: string; subtitle: string }> = {
  "/admin_dashboard": {
    title: "Admin Dashboard",
    subtitle: "Manage all bookings",
  },
  "/admin_dashboard/accounts": {
    title: "User Accounts",
    subtitle: "Manage user accounts",
  },
  "/admin_dashboard/blockslots": {
    title: "Block Dates and Time Slots",
    subtitle: "Manage unavailable dates and slots",
  },
  "/admin_dashboard/gallery": {
    title: "Image Gallery",
    subtitle: "Manage futsal gallery images",
  },
  "/admin_dashboard/contact_list": {
    title: "User Contacts",
    subtitle: "View user contact messages",
  },
  "/admin_dashboard/subscription": {
    title: "Subscription",
    subtitle: "Manage your subscription",
  },
  "/admin_dashboard/profile": {
    title: "Profile",
    subtitle: "Manage your profile information",
  },
};

const Layout = () => {
  const location = useLocation();
  const [sideBarOpen, setSideBarOpen] = useState(false);

  const currentTitle =
    pageTitles[location.pathname as pagePath] ?? pageTitles["/admin_dashboard"];

  return (
    <div className="flex flex-row h-screen">
      <Sidebar sideBarOpen={sideBarOpen} setSideBarOpen={setSideBarOpen} />

      <main className="flex-1 overflow-y-auto">
        <header className="flex sticky top-0 z-10 justify-between items-center p-4">
          <button
            className="p-2 text-xl font-bold lg:hidden"
            onClick={() => setSideBarOpen(!sideBarOpen)}
          >
            ☰
          </button>

          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
              {currentTitle.title}
            </h1>
            <p className="text-sm text-gray-500">
              {currentTitle.subtitle}
            </p>
          </div>

          <div className="bg-gray-500 h-10 w-10 rounded-full"></div>
        </header>

        <Outlet />
      </main>
    </div>
  );
};

export default Layout;