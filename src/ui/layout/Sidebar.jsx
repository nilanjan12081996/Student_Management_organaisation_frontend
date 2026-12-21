import { useEffect, useMemo, useRef, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AiFillSetting, AiOutlineLogout } from "react-icons/ai";
import { BiCircle } from "react-icons/bi";
import { BsChevronDown } from "react-icons/bs";
import { FaChalkboardTeacher, FaUserGraduate } from "react-icons/fa";
import { HiOutlineOfficeBuilding } from "react-icons/hi";
import {
  MdAdminPanelSettings,
  MdClass,
  MdPayment,
  MdSchool,
} from "react-icons/md";
import { RxDashboard } from "react-icons/rx";
import { logo } from "../../assets/images/images";
import { logoutCompany } from "../../Reducer/CompanySlice";
import {
  DEFAULT_SIDEBAR_ORG_ITEMS,
  clearSidebarList,
  getSidebarOrgList,
} from "../../Reducer/SidebarSlice";

const getRoutePath = (item) => {
  if (item.path) return item.path.startsWith("/") ? item.path : `/${item.path}`;
  if (item.url) return item.url.startsWith("/") ? item.url : `/${item.url}`;

  const raw = item.short_name || item.shortName || item.name || "";
  const str = String(raw).trim();
  if (str.startsWith("/")) return str;
  return `/${str.replace(/[\s_]+/g, "-").toLowerCase()}`;
};

const getSidebarIcon = (item) => {
  const key = `${item?.short_name || item?.shortName || ""} ${
    item?.name || ""
  }`.toLowerCase();

  if (key.includes("dash")) return <RxDashboard className="text-xl shrink-0" />;
  if (
    key.includes("teach") ||
    key.includes("faculty") ||
    key.includes("coach")
  ) {
    return <FaChalkboardTeacher className="text-xl shrink-0" />;
  }
  if (key.includes("student") || key.includes("learner")) {
    return <FaUserGraduate className="text-xl shrink-0" />;
  }
  if (key.includes("course")) return <MdSchool className="text-xl shrink-0" />;
  if (key.includes("batch")) return <MdClass className="text-xl shrink-0" />;
  if (key.includes("role")) {
    return <MdAdminPanelSettings className="text-xl shrink-0" />;
  }
  if (key.includes("org") || key.includes("comp")) {
    return <HiOutlineOfficeBuilding className="text-xl shrink-0" />;
  }
  if (key.includes("pay") || key.includes("finan") || key.includes("fee")) {
    return <MdPayment className="text-xl shrink-0" />;
  }
  if (key.includes("set")) return <AiFillSetting className="text-xl shrink-0" />;

  return <BiCircle className="text-lg shrink-0" />;
};

const isItemActive = (item) => {
  const activeFlag = item.is_active ?? item.isActive;
  const statusFlag = item.status_id ?? item.statusId;
  const isActive =
    activeFlag === undefined ||
    activeFlag === true ||
    activeFlag === 1 ||
    activeFlag === "1";
  const isStatusOk =
    statusFlag === undefined || statusFlag === 1 || statusFlag === "1";
  return isActive && isStatusOk;
};

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const sidebar = useRef(null);
  const [openGroups, setOpenGroups] = useState({});

  const { sidebarList } = useSelector((state) => state?.sidebar || {});
  const { company } = useSelector((state) => state?.company || {});

  useEffect(() => {
    dispatch(getSidebarOrgList());
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(logoutCompany());
    dispatch(clearSidebarList());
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

  const isPathActive = (routePath) => {
    if (!routePath || routePath === "/") return pathname === "/";
    return pathname === routePath || pathname.startsWith(`${routePath}/`);
  };

  const menuTree = useMemo(() => {
    const companySidebar =
      company?.sidebar || company?.sidebar_org || company?.sidebarOrg;
    const sourceList =
      Array.isArray(sidebarList) && sidebarList.length > 0
        ? sidebarList
        : Array.isArray(companySidebar) && companySidebar.length > 0
        ? companySidebar
        : DEFAULT_SIDEBAR_ORG_ITEMS;

    const activeItems = sourceList.filter(isItemActive);
    const itemMap = new Map();
    const roots = [];

    const normalized = activeItems.map((item, idx) => {
      const id = String(item.id ?? idx + 1);
      const name = String(item.name ?? item.short_name ?? item.shortName ?? "");
      const shortName = item.short_name ?? item.shortName ?? name;
      const rawParent = item.parent_id ?? item.parentId ?? 0;
      const parentId =
        rawParent && rawParent !== 0 && rawParent !== "0"
          ? String(rawParent)
          : "0";

      return {
        ...item,
        id,
        name,
        short_name: shortName,
        parent_id: parentId,
        children: [],
      };
    });

    normalized.forEach((item) => itemMap.set(item.id, item));

    normalized.forEach((item) => {
      if (item.parent_id !== "0" && itemMap.has(item.parent_id)) {
        itemMap.get(item.parent_id).children.push(item);
      } else {
        roots.push(item);
      }
    });

    return roots;
  }, [sidebarList, company]);

  const toggleGroup = (id) => {
    if (sidebarOpen) {
      setSidebarOpen(false);
    }
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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
        className={`left-0 top-0 flex rounded-3xl flex-col overflow-hidden bg-white duration-300 ease-linear h-[calc(100vh-40px)] shadow-xl shrink-0 ${sidebarOpen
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

        {/* Dynamic Sidebar Menu */}
        <div className="sidebar_menu no-scrollbar flex flex-col overflow-y-auto overflow-x-hidden w-full flex-1">
          <nav className="mt-2 pb-4 flex flex-col justify-between flex-1">
            <ul className="flex flex-col gap-1.5">
              {menuTree.map((item) => {
                const routePath = getRoutePath(item);
                const hasChildren = item.children && item.children.length > 0;
                const hasActiveChild =
                  hasChildren &&
                  item.children.some((child) =>
                    isPathActive(getRoutePath(child))
                  );
                const isActive = isPathActive(routePath) || hasActiveChild;
                const isGroupOpen = openGroups[item.id] ?? hasActiveChild;

                if (hasChildren) {
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => toggleGroup(item.id)}
                        className={`group relative flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 font-medium text-sm duration-200 ease-in-out cursor-pointer border-0 bg-transparent text-left ${
                          isActive ? "text-[#bf0300] bg-[#f3f2f7]" : ""
                        }`}
                      >
                        <span
                          className={`flex items-center gap-3 ${
                            sidebarOpen ? "justify-center w-full" : ""
                          }`}
                        >
                          {getSidebarIcon(item)}
                          {!sidebarOpen && <span>{item.name}</span>}
                        </span>
                        {!sidebarOpen && (
                          <BsChevronDown
                            className={`text-xs transition-transform duration-200 ${
                              isGroupOpen ? "rotate-180" : ""
                            }`}
                          />
                        )}
                      </button>
                      {!sidebarOpen && isGroupOpen && (
                        <ul className="mt-1 mb-1 flex flex-col gap-1 pl-6">
                          {item.children.map((child) => {
                            const childPath = getRoutePath(child);
                            return (
                              <li key={child.id}>
                                <NavLink
                                  to={childPath}
                                  className={`group relative flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium text-sm duration-200 ease-in-out ${
                                    isPathActive(childPath) ? "active" : ""
                                  }`}
                                >
                                  {getSidebarIcon(child)}
                                  <span>{child.name}</span>
                                </NavLink>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                }

                return (
                  <li key={item.id}>
                    <NavLink
                      to={routePath}
                      className={`group relative flex items-center gap-3 rounded-xl px-4 py-2.5 ${
                        sidebarOpen ? "justify-center" : "justify-start"
                      } font-medium text-sm duration-200 ease-in-out ${
                        isActive ? "active" : ""
                      }`}
                    >
                      {getSidebarIcon(item)}
                      {!sidebarOpen && <span>{item.name}</span>}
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
