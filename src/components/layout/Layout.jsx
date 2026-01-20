import { Link, useLocation } from "react-router-dom";
import { Button } from "../ui/button";

export const Layout = ({ children }) => {
  const location = useLocation();
  const isProfileView = location.pathname === "/profile";

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col">
      <nav className="h-16 border-b border-gray-100 flex items-center justify-between px-6 shrink-0 bg-white sticky top-0 z-50">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="h-8 w-8 bg-emerald-500 rounded-lg flex items-center justify-center text-black">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-5 h-5">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="font-bold text-xl tracking-tight text-gray-900">CA MONK</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 font-medium text-gray-500">
          <Link to="/" className={`hover:text-emerald-600 transition-colors ${!isProfileView ? "text-emerald-600" : ""}`}>Home</Link>
          <span className="cursor-pointer hover:text-emerald-600 transition-colors">Team</span>
          <Link to="/profile" className={`hover:text-emerald-600 transition-colors ${isProfileView ? "text-emerald-600" : ""}`}>Profile Section</Link>
        </div>

        <Link to="/profile">
          <Button className="bg-emerald-500 hover:bg-emerald-600 text-black rounded-lg px-6 font-semibold shadow-md shadow-emerald-500/20">
            Profile
          </Button>
        </Link>
      </nav>
      {children}
    </div>
  );
};
