import { useEffect, useRef } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { AiOutlineLogout } from "react-icons/ai";
import { RxDashboard } from "react-icons/rx";
import { logo } from "../../assets/images/images";
import { logoutCompany } from "../../Reducer/CompanySlice";

const SIDEBAR_MENU_ITEMS = [
  {
    id: "dashboard",
    name: "Dashboard",
    path: "/dashboard",
    Icon: RxDashboard,
  },
];

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const sidebar = useRef(null);

  const handleLogout = () => {
    dispatch(logoutCompany());
    sessionStorage.clear();
    navigate("/login");
  };

  useEffect(() => {
    const keyHandler = ({ keyCode }) => {
      if (sidebarOpen && keyCode === 27) {
        setSidebarOpen(false);
      }
    };
    document.addEventListener("keydown", keyHandler);
    return () => document.removeEventListener("keydown", keyHandler);
  }, [sidebarOpen, setSidebarOpen]);

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-10 bg-black/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <aside
        ref={sidebar}
        style={{ zIndex: 20 }}
        className={`left-0 top-0 flex rounded-3xl flex-col overflow-hidden bg-white duration-300 ease-linear h-[calc(100vh-40px)] shadow-xl shrink-0 ${
          sidebarOpen
            ? "fixed w-72 translate-x-0 m-5 lg:m-0 lg:static lg:w-24"
            : "fixed w-72 -translate-x-full lg:static lg:translate-x-0 lg:w-72"
        }`}
      >
      {/* Sidebar Header / Logo */}
      <div className="flex items-center justify-center px-4 py-6">
        <NavLink className="text-center w-full" to="/dashboard">
          <img
            src={logo}
            alt="Organisation Logo"
            className={`inline-block object-contain transition-all duration-200 ${
              sidebarOpen ? "w-12" : "w-32"
            }`}
          />
        </NavLink>
      </div>

      {/* Sidebar Menu */}
      <div className="sidebar_menu no-scrollbar flex flex-col overflow-y-auto overflow-x-hidden w-full flex-1">
        <nav className="mt-2 pb-4 flex flex-col justify-between flex-1">
          <ul className="flex flex-col gap-1.5">
            {SIDEBAR_MENU_ITEMS.map(({ id, name, path, Icon }) => {
              const isActive =
                pathname === path || pathname.startsWith(`${path}/`);
              return (
                <li key={id}>
                  <NavLink
                    to={path}
                    className={`group relative flex items-center gap-3 rounded-xl px-4 py-2.5 ${
                      sidebarOpen ? "justify-center" : "justify-start"
                    } font-medium text-sm duration-200 ease-in-out ${
                      isActive ? "active" : ""
                    }`}
                  >
                    <Icon className="text-xl shrink-0" />
                    {!sidebarOpen && <span>{name}</span>}
                  </NavLink>
                </li>
              );
            })}
          </ul>

          {/* Logout Button */}
          <ul className="mt-4 pt-3 border-t border-gray-100">
            <li>
              <button
                type="button"
                onClick={handleLogout}
                className={`group relative flex items-center gap-3 rounded-xl px-4 py-2.5 font-medium text-sm text-red-600 hover:bg-red-50 hover:text-red-700 duration-200 cursor-pointer transition border-0 bg-transparent text-left ${
                  sidebarOpen ? "justify-center" : "justify-start"
                }`}
                title="Log Out"
              >
                <AiOutlineLogout className="text-xl shrink-0" />
                {!sidebarOpen && (
                  <span className="font-semibold tracking-wide">Log Out</span>
                )}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </aside>
    </>
  );
};

export default Sidebar;
