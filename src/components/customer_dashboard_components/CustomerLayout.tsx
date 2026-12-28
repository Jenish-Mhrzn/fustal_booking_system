import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../customer_dashboard_components/CustomerSidebar";
import { useAuth } from "../../context/AuthContext";

type pagePath =
  | "/customer_dashboard"
  | "/customer_dashboard/book_court"
  | "/customer_dashboard/customer_profile";

const pageTitles: Record<pagePath, { title: string; subtitle: string }> = {
  "/customer_dashboard": {
    title: "CUstomer Dashboard",
    subtitle: "Your all booking history",
  },
  "/customer_dashboard/book_court": {
    title: "Book A Court",
    subtitle: "Lets starts booking to play",
  },
  "/customer_dashboard/customer_profile": {
    title: "Profile",
    subtitle: "Manage your profile information",
  },
};

const CustomerLayout = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [sideBarOpen, setSideBarOpen] = useState(false);

  const currentTitle =
    pageTitles[location.pathname as pagePath] ??
    pageTitles["/customer_dashboard"];

  return (
    <div className="flex flex-row h-screen">
      <Sidebar sideBarOpen={sideBarOpen} setSideBarOpen={setSideBarOpen} />

      <main className="flex-1 overflow-y-auto">
        <header className="flex sticky top-0 z-10 justify-between items-center p-4 px-6 border-b border-emerald-400/30">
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
            <p className="text-sm text-gray-500">{currentTitle.subtitle}</p>
          </div>

          <div className="flex gap-2 items-center">
            <div className="bg-gray-500 h-10 w-10 rounded-full"></div>
            <div>
              <h2>{user?.username}</h2>
              <span className="text-sm text-emerald-400">{user?.role}</span>
            </div>
          </div>
        </header>

        <Outlet />
      </main>
    </div>
  );
};

export default CustomerLayout;
