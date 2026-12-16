import { useSelector } from "react-redux";

const DropdownUser = () => {
  const { user } = useSelector((state) => state?.auth || {});
  const orgName =
    user?.name || localStorage.getItem("organisation_name") || "Organisation";
  const orgEmail =
    user?.email || localStorage.getItem("organisation_email") || "Organisation Panel";

  return (
    <div className="relative">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#b90300]/10 text-sm font-semibold text-[#b90300]">
          {orgName.charAt(0).toUpperCase()}
        </div>
        <span className="hidden text-right lg:block">
          <span className="block text-xs font-semibold text-[#0B2C3F]">
            {orgName}
          </span>
          <span className="block text-[11px] text-gray-400">{orgEmail}</span>
        </span>
      </div>
    </div>
  );
};

export default DropdownUser;
