import { Link, useLocation } from "react-router-dom";
import { IoMdArrowBack, IoMdArrowForward } from "react-icons/io";
import DropdownUser from "../../components/DropdownUser";

const getPageTitle = (pathname) => {
  const segment = pathname.split("/").filter(Boolean)[0] || "dashboard";
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

function Header({ sidebarOpen, setSidebarOpen }) {
  const { pathname } = useLocation();
  const title = getPageTitle(pathname);

  return (
    <header className="sticky top-0 z-10 flex ml-0 rounded-lg mb-6">
      <div className="relative flex flex-grow items-center justify-between px-6 py-3 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-controls="sidebar"
            aria-label="Toggle sidebar"
            onClick={(e) => {
              e.stopPropagation();
              setSidebarOpen(!sidebarOpen);
            }}
            className="rounded-full bg-[#bf0300] p-1.5 text-white hover:bg-[#0B2C3F] transition"
          >
            {sidebarOpen ? (
              <IoMdArrowForward className="text-lg" />
            ) : (
              <IoMdArrowBack className="text-lg" />
            )}
          </button>

          <Link className="block flex-shrink-0" to="/dashboard">
            <p className="text-black text-[24px] sm:text-[28px] font-medium leading-tight">
              {title}
            </p>
            <span className="text-xs sm:text-sm text-[#323232]">
              Welcome to{" "}
              <span className="text-[#bf0300] font-semibold">
                Organisation Panel
              </span>
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <DropdownUser />
        </div>
      </div>
    </header>
  );
}

export default Header;
