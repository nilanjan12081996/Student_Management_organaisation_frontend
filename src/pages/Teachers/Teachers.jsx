import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaChalkboardTeacher } from "react-icons/fa";
import { FiRefreshCw, FiSearch, FiEye, FiX } from "react-icons/fi";
import { HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import { getCompanyTeachers } from "../../Reducer/TeacherSlice";

const getTeacherName = (t) => {
  if (t.name) return t.name;
  if (t.fullName) return t.fullName;
  if (t.teacherName) return t.teacherName;
  const full = [t.firstName || t.first_name, t.lastName || t.last_name]
    .filter(Boolean)
    .join(" ")
    .trim();
  return full || "Unnamed Teacher";
};

const getTeacherPhone = (t) =>
  t.phone || t.mobile || t.phoneNumber || t.contactNumber || "-";

const getTeacherSubject = (t) =>
  t.subject ||
  t.specialization ||
  t.department ||
  t.qualification ||
  t.designation ||
  "-";

const isTeacherActive = (t) => {
  const active = t.isActive ?? t.is_active ?? t.status ?? t.statusId;
  if (active === undefined || active === null) return true;
  if (typeof active === "string") {
    return active === "1" || active.toLowerCase() === "active" || active === "true";
  }
  return active === true || active === 1;
};

const HIDDEN_DETAIL_FIELDS = new Set([
  "id",
  "password",
  "otp",
  "verifyotp",
  "verify_otp",
  "verify-otp",
]);

const formatFieldLabel = (key) =>
  key
    .replace(/([A-Z])/g, " $1")
    .replace(/_/g, " ")
    .replace(/^\w/, (c) => c.toUpperCase());

const Teachers = () => {
  const dispatch = useDispatch();
  const { teachersList, loading, error } = useSelector(
    (state) => state?.teachers || {}
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  useEffect(() => {
    dispatch(getCompanyTeachers());
  }, [dispatch]);

  const filteredTeachers = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return teachersList || [];
    return (teachersList || []).filter((t) => {
      const name = getTeacherName(t).toLowerCase();
      const email = (t.email || "").toLowerCase();
      const phone = String(getTeacherPhone(t)).toLowerCase();
      const subject = String(getTeacherSubject(t)).toLowerCase();
      return (
        name.includes(query) ||
        email.includes(query) ||
        phone.includes(query) ||
        subject.includes(query)
      );
    });
  }, [teachersList, searchTerm]);

  return (
    <div className="min-h-[calc(100vh-160px)]">
      <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-gray-100">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#b90300]/10 text-[#b90300]">
              <FaChalkboardTeacher className="text-2xl" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-xl font-semibold text-[#0B2C3F]">
                  Company Teachers
                </h2>
                <span className="rounded-full bg-[#b90300]/10 px-2.5 py-0.5 text-xs font-semibold text-[#b90300]">
                  {teachersList?.length || 0}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                All teachers registered under your organisation.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search name, email, phone..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50/60 py-2 pl-9 pr-3 text-sm text-gray-700 focus:border-[#b90300] focus:bg-white focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => dispatch(getCompanyTeachers())}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-sm font-medium text-[#0B2C3F] hover:bg-gray-50 transition disabled:opacity-60"
            >
              <FiRefreshCw className={loading ? "animate-spin" : ""} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {error && !loading && (
          <div className="mt-5 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-[#b90300]">
            <span>
              {typeof error === "string"
                ? error
                : error?.message || "Failed to load teachers."}
            </span>
            <button
              type="button"
              onClick={() => dispatch(getCompanyTeachers())}
              className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-[#b90300] shadow-sm hover:bg-red-100"
            >
              Retry
            </button>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="py-12 text-center text-sm text-gray-500">
            Loading teachers...
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredTeachers.length === 0 && (
          <div className="py-14 text-center">
            <FaChalkboardTeacher className="mx-auto text-4xl text-gray-300 mb-3" />
            <p className="text-sm font-medium text-gray-600">
              {searchTerm
                ? "No teachers match your search."
                : "No teachers found under this organisation."}
            </p>
          </div>
        )}

        {/* Teachers Table */}
        {!loading && filteredTeachers.length > 0 && (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-xs font-semibold uppercase tracking-wider text-gray-500 bg-gray-50/70">
                  <th className="py-3.5 px-4 rounded-tl-xl">Teacher</th>
                  <th className="py-3.5 px-4">Contact</th>
                  <th className="py-3.5 px-4">Subject / Dept</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right rounded-tr-xl">
                    Details
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {filteredTeachers.map((teacher, idx) => {
                  const name = getTeacherName(teacher);
                  const active = isTeacherActive(teacher);
                  return (
                    <tr
                      key={teacher.id ?? teacher.teacherId ?? idx}
                      className="hover:bg-gray-50/70 transition"
                    >
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#b90300]/10 text-xs font-semibold text-[#b90300]">
                            {name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-semibold text-[#0B2C3F]">
                              {name}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="space-y-1 text-xs text-gray-600">
                          <div className="flex items-center gap-1.5">
                            <HiOutlineMail className="text-gray-400" />
                            <span>{teacher.email || "-"}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <HiOutlinePhone className="text-gray-400" />
                            <span>{getTeacherPhone(teacher)}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-gray-600">
                        {getTeacherSubject(teacher)}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            active
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-red-50 text-[#b90300]"
                          }`}
                        >
                          {active ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedTeacher(teacher)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#f3f2f7] px-3 py-1.5 text-xs font-medium text-[#0B2C3F] hover:bg-[#b90300] hover:text-white transition"
                        >
                          <FiEye />
                          <span>View</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Teacher Detail Modal */}
      {selectedTeacher && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setSelectedTeacher(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#b90300]/10 font-semibold text-[#b90300]">
                  {getTeacherName(selectedTeacher).charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#0B2C3F]">
                    {getTeacherName(selectedTeacher)}
                  </h3>
                  <p className="text-xs text-gray-500">Teacher Details</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTeacher(null)}
                className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                aria-label="Close modal"
              >
                <FiX className="text-lg" />
              </button>
            </div>

            <div className="mt-4 max-h-80 overflow-y-auto divide-y divide-gray-100">
              {Object.entries(selectedTeacher)
                .filter(
                  ([key, value]) =>
                    !HIDDEN_DETAIL_FIELDS.has(key.toLowerCase()) &&
                    value !== null &&
                    value !== undefined &&
                    typeof value !== "object"
                )
                .map(([key, value]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between py-2.5 text-sm gap-4"
                  >
                    <span className="text-gray-500 font-medium">
                      {formatFieldLabel(key)}
                    </span>
                    <span className="text-[#0B2C3F] font-medium text-right break-all">
                      {String(value)}
                    </span>
                  </div>
                ))}
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedTeacher(null)}
                className="rounded-lg bg-[#0B2C3F] px-4 py-2 text-sm font-medium text-white hover:bg-[#b90300] transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Teachers;
