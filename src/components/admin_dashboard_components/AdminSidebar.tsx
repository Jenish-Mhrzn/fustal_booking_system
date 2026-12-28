import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaFolder, FaRegCalendarAlt } from "react-icons/fa";
import { MdDashboard } from "react-icons/md";
import { IoMdDocument } from "react-icons/io";
import { TbReportAnalyticsFilled } from "react-icons/tb";
import Logo from "../Logo";
import { PiSignOut } from "react-icons/pi";
import { GoHome } from "react-icons/go";
// import Button from "../Button";
import { logoutUser } from "../../api/userApi";
import { useAuth } from "../../context/AuthContext";

const navItems = [
  { to: "/admin_dashboard", label: "Bookings", icon: MdDashboard, exact: true },
  { to: "/admin_dashboard/accounts", label: "User Accounts", icon: FaFolder },
  {
    to: "/admin_dashboard/blockslots",
    label: "Block Dates & Slots",
    icon: FaRegCalendarAlt,
  },
  {
    to: "/admin_dashboard/gallery",
    label: "Image Gallery",
    icon: IoMdDocument,
  },
  {
    to: "/admin_dashboard/contact_list",
    label: "User Contacts",
    icon: TbReportAnalyticsFilled,
  },
  {
    to: "/admin_dashboard/subscription",
    label: "Subscription",
    icon: FaFolder,
  },
  { to: "/admin_dashboard/profile", label: "Profile", icon: MdDashboard },
];

type sideBarProps = {
  sideBarOpen: any;
  setSideBarOpen: any;
};

const Sidebar = ({ sideBarOpen, setSideBarOpen }: sideBarProps) => {
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    const data = await logoutUser();
    console.log(data);
    setUser(null);
    alert("Logout Successfully");
    navigate("/");
  };
  return (
    <div
      className={`fixed flex flex-col w-50 sm:w-64 h-screen z-20 ${sideBarOpen ? "translate-x-0" : "-translate-x-64"} lg:translate-x-0 lg:static z-20 border-r border-emerald-400/30`}
    >
      <div className={`flex justify-between items-center p-2 py-4`}>
        <Logo />
        <button
          className="text-4xl lg:hidden mb-2 mt-2"
          onClick={() => setSideBarOpen(false)}
        >
          ×
        </button>
      </div>

      <div className="mt-2 p-4 space-y-3 text-lg cursor-pointer ">
        {navItems.map(({ to, label, icon: Icon, exact }) => (
          <NavLink
            key={to}
            to={to}
            end={exact}
            onClick={() => setSideBarOpen(false)}
            className={({ isActive }) =>
              `flex gap-4 p-2 rounded-lg cursor-pointer  ${
                isActive
                  ? "bg-green-100 text-green-700 font-semibold"
                  : "text-white hover:bg-emerald-400/20"
              }`
            }
          >
            <Icon className="self-center" />
            <h1 className="text-sm">{label}</h1>
          </NavLink>
        ))}
      </div>
      <div className="mt-auto flex flex-col gap-3 p-4">
        <hr className="text-emerald-400/40" />
        <div className="space-y-5 py-3">
          <Link to={"/"} className="flex items-center gap-3">
            <GoHome />
            <span>Back to Landing</span>
          </Link>
          <div className="flex gap-3 items-center text-red-400 cursor-pointer">
            <PiSignOut />
            <button onClick={handleSignOut} className="cursor-pointer">
              Sign out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
