import { Link, NavLink } from "react-router-dom";
import Logo from "./Logo";
import { useAuth } from "../context/AuthContext";
import Button from "./Button";
import { logoutUser } from "../api/userApi";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Pricing", to: "/pricing" },
];

const Navbar = () => {
  const { user, setUser, loading } = useAuth();
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    [
      "relative rounded-full px-4 py-2 text-sm font-semibold  duration-200",
      isActive ? "text-emerald-600" : "text-white ",
    ].join(" ");

  const handleLogout = async () => {
    try {
      await logoutUser();
      setUser(null);
      alert("Logout successfully");
    } catch (err) {
      console.error("Logout failed", err);
      alert("Logout failed. Please try again.");
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-300 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between ">
        <Logo />

        {/*  navigation */}
        <ul className="flex items-center gap-1 ">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.to === "/"} className={linkClass}>
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={[
                        "absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-300",
                        isActive ? "opacity-100" : "opacity-0",
                      ].join(" ")}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Login button */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3">
            {loading ? null : user ? (
              <Button
                text="logout"
                variant="secondary"
                className="rounded-full"
                onClick={handleLogout}
              />
            ) : (
              <Link
                to="/login"
                className="group inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-2.5 text-sm font-bold text-pitch-950 shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-300 hover:shadow-emerald-400/40"
              >
                Login
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            )}
          </div>

          {/* Dashboard button */}
          <div className="flex items-center gap-3">
            <Link
              to={
                user?.role === "admin"
                  ? "/admin_dashboard"
                  : user?.role === "staff"
                    ? "/staff_dashboard"
                    : "/customer_dashboard"
              }
              className="group inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-2.5 text-sm font-bold text-pitch-950 shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-300 hover:shadow-emerald-400/40"
            >
              Open Dashboard
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
