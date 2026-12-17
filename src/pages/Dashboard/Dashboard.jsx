import { useSelector } from "react-redux";
import { HiOutlineOfficeBuilding } from "react-icons/hi";

const Dashboard = () => {
  const { company } = useSelector((state) => state?.company || {});
  const orgName =
    company?.name ||
    company?.companyName ||
    company?.company_name ||
    localStorage.getItem("organisation_name") ||
    "Organisation";

  return (
    <div className="min-h-[calc(100vh-160px)]">
      <div className="rounded-2xl bg-white p-8 shadow-sm border border-gray-100">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#b90300]/10 text-[#b90300]">
            <HiOutlineOfficeBuilding className="text-3xl" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[#0B2C3F]">
              Welcome, {orgName}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Your Organisation Panel is ready.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
