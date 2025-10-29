import { Link, NavLink, useLocation } from "react-router-dom";
import { useState } from "react";

export default function Headers() {
  const [isAboutmenu, setAboutmenu] = useState(false);
  const location=useLocation();
  const isaboutActive=location.pathname.startsWith("/About");

  return (
    <div className="flex justify-between w-full bg-blue-200 h-15 pt-4 px-4 items-center">
      {/* Left side */}
      <div>Demo</div>

      {/* Nav links */}
      <nav className="flex items-center space-x-6 text-gray-700 relative">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-blue-800 font-semibold" : "text-gray-700"
          }
        >
          Home
        </NavLink>

        {/* About dropdown */}
        <div className="relative">
          <button
            onClick={() => setAboutmenu(!isAboutmenu)}
            className={` hover:text-blue-800 ${isaboutActive?"text-blue-800 font-semibold" : "text-gray-700"}`}
          >
            About
          </button>

          {isAboutmenu && (
            <div className="absolute left-0 mt-2 bg-amber-200 text-amber-950 p-2 rounded shadow-lg flex flex-col space-y-2 z-10">
              <Link
                to="/About/Company"
                className="hover:bg-amber-300 px-2 py-1 rounded"
              >
                Company
              </Link>
              <Link
                to="/About/Team"
                className="hover:bg-amber-300 px-2 py-1 rounded"
              >
                Team
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Right side */}
      <div className="w-20 text-center border-2 border-indigo-300 text-white rounded-lg bg-blue-400 mb-2 mt-1.5 outline-none">
        <button>Logout</button>
      </div>
    </div>
  );
}
