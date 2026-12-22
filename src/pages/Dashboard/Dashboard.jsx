import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  FaChalkboardTeacher,
  FaUserCheck,
  FaUserTimes,
} from "react-icons/fa";
import { FiRefreshCw } from "react-icons/fi";
import { HiOutlineOfficeBuilding } from "react-icons/hi";
import {
  getCompanyActiveTeachersCount,
  getCompanyInactiveTeachersCount,
  getCompanyTeachersCount,
} from "../../Reducer/TeacherSlice";
import TeacherStatusPieChart from "../../components/TeacherStatusPieChart";

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { company } = useSelector((state) => state?.company || {});
  const {
    totalCount,
    activeCount,
    inactiveCount,
    countsLoading,
    countsError,
  } = useSelector((state) => state?.teachers || {});

  const orgName =
    company?.name ||
    company?.companyName ||
    company?.company_name ||
    localStorage.getItem("organisation_name") ||
    "Organisation";

  const fetchCounts = useCallback(() => {
    dispatch(getCompanyTeachersCount());
    dispatch(getCompanyActiveTeachersCount());
    dispatch(getCompanyInactiveTeachersCount());
  }, [dispatch]);

  useEffect(() => {
    fetchCounts();
  }, [fetchCounts]);

  const statCards = [
    {
      id: "total-teachers",
      label: "Total Teachers",
      count: totalCount ?? 0,
      gradient: "linear-gradient(135deg, #6F63E6 0%, #9E95F5 100%)",
      shadow: "0 14px 28px -8px rgba(111, 99, 230, 0.35)",
      iconColor: "#6F63E6",
      Icon: FaChalkboardTeacher,
      onClick: () => navigate("/teachers"),
    },
    {
      id: "active-teachers",
      label: "Active Teachers",
      count: activeCount ?? 0,
      gradient: "linear-gradient(135deg, #059669 0%, #34D399 100%)",
      shadow: "0 14px 28px -8px rgba(16, 185, 129, 0.35)",
      iconColor: "#059669",
      Icon: FaUserCheck,
      onClick: () => navigate("/teachers"),
    },
    {
      id: "inactive-teachers",
      label: "Inactive Teachers",
      count: inactiveCount ?? 0,
      gradient: "linear-gradient(135deg, #b90300 0%, #ef4444 100%)",
      shadow: "0 14px 28px -8px rgba(185, 3, 0, 0.35)",
      iconColor: "#b90300",
      Icon: FaUserTimes,
      onClick: () => navigate("/teachers"),
    },
  ];

  return (
    <div className="min-h-[calc(100vh-160px)] space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#b90300]/10 text-[#b90300]">
            <HiOutlineOfficeBuilding className="text-2xl" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-[#0B2C3F]">
              Welcome, {orgName}
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              Organisation teachers overview & status breakdown.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={fetchCounts}
          disabled={countsLoading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-[#0B2C3F] hover:bg-gray-50 transition disabled:opacity-60"
        >
          <FiRefreshCw className={countsLoading ? "animate-spin" : ""} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Error Alert */}
      {countsError && !countsLoading && (
        <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-[#b90300]">
          <span>
            {typeof countsError === "string"
              ? countsError
              : countsError?.message || "Failed to load teacher counts."}
          </span>
          <button
            type="button"
            onClick={fetchCounts}
            className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-[#b90300] shadow-sm hover:bg-red-100"
          >
            Retry
          </button>
        </div>
      )}

      {/* Teacher Count Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map(
          ({ id, label, count, gradient, shadow, iconColor, Icon, onClick }) => (
            <div
              key={id}
              role="button"
              tabIndex={0}
              onClick={onClick}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onClick();
                }
              }}
              style={{ background: gradient, boxShadow: shadow }}
              className="relative overflow-hidden rounded-[22px] px-7 py-6 min-h-[132px] flex items-center justify-between cursor-pointer transition-all duration-200 hover:-translate-y-1"
            >
              <div className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-white/10" />
              <div className="pointer-events-none absolute -left-6 -bottom-12 h-28 w-28 rounded-full bg-white/10" />

              <div className="relative z-10">
                {countsLoading ? (
                  <div className="h-9 w-16 rounded-lg bg-white/30 animate-pulse mb-2" />
                ) : (
                  <h3 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                    {count}
                  </h3>
                )}
                <p className="text-sm font-medium text-white/95 mt-1">
                  {label}
                </p>
              </div>

              <div className="relative z-10 flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                <Icon className="text-2xl sm:text-3xl" style={{ color: iconColor }} />
              </div>
            </div>
          )
        )}
      </div>

      {/* Pie Chart */}
      <TeacherStatusPieChart
        totalCount={totalCount}
        activeCount={activeCount}
        inactiveCount={inactiveCount}
        loading={countsLoading}
      />
    </div>
  );
};

export default Dashboard;
