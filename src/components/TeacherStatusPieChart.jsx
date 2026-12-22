import { useState } from "react";

const describeArcSlice = (cx, cy, radius, startAngleDeg, endAngleDeg) => {
  const startRad = ((startAngleDeg - 90) * Math.PI) / 180;
  const endRad = ((endAngleDeg - 90) * Math.PI) / 180;
  const x1 = cx + radius * Math.cos(startRad);
  const y1 = cy + radius * Math.sin(startRad);
  const x2 = cx + radius * Math.cos(endRad);
  const y2 = cy + radius * Math.sin(endRad);
  const largeArc = endAngleDeg - startAngleDeg > 180 ? 1 : 0;

  return `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;
};

const TeacherStatusPieChart = ({
  totalCount = 0,
  activeCount = 0,
  inactiveCount = 0,
  loading = false,
}) => {
  const [hoveredSlice, setHoveredSlice] = useState(null);

  const safeActive = Math.max(0, Number(activeCount) || 0);
  const safeInactive = Math.max(0, Number(inactiveCount) || 0);
  const statusSum = safeActive + safeInactive;
  const displayTotal = Number(totalCount) > 0 ? Number(totalCount) : statusSum;

  const activePct =
    statusSum > 0 ? Math.round((safeActive / statusSum) * 100) : 0;
  const inactivePct = statusSum > 0 ? 100 - activePct : 0;

  const activeAngle = statusSum > 0 ? (safeActive / statusSum) * 360 : 0;

  const slices = [
    {
      key: "active",
      label: "Active Teachers",
      count: safeActive,
      pct: activePct,
      color: "#10B981",
      badgeBg: "bg-emerald-50",
      badgeText: "text-emerald-700",
      dotColor: "bg-emerald-500",
    },
    {
      key: "inactive",
      label: "Inactive Teachers",
      count: safeInactive,
      pct: inactivePct,
      color: "#b90300",
      badgeBg: "bg-red-50",
      badgeText: "text-[#b90300]",
      dotColor: "bg-[#b90300]",
    },
  ];

  const activeSliceInfo = slices.find((s) => s.key === hoveredSlice);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-[#0B2C3F]">
            Teachers Status Overview
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            Active vs Inactive teachers distribution
          </p>
        </div>
        <span className="rounded-full bg-[#f3f2f7] px-3 py-1 text-xs font-semibold text-[#0B2C3F]">
          Total: {displayTotal}
        </span>
      </div>

      {loading ? (
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 py-8">
          <div className="h-52 w-52 rounded-full bg-gray-100 animate-pulse" />
          <div className="space-y-3 w-full max-w-xs">
            <div className="h-14 rounded-xl bg-gray-100 animate-pulse" />
            <div className="h-14 rounded-xl bg-gray-100 animate-pulse" />
          </div>
        </div>
      ) : (
        <div className="flex flex-col md:flex-row items-center justify-around gap-8 py-2">
          {/* Pie Chart SVG */}
          <div className="relative flex items-center justify-center">
            <svg
              viewBox="0 0 220 220"
              className="w-52 h-52 sm:w-56 sm:h-56 drop-shadow-sm"
              role="img"
              aria-label="Teachers active and inactive pie chart"
            >
              {statusSum === 0 ? (
                <circle
                  cx="110"
                  cy="110"
                  r="95"
                  fill="#f3f2f7"
                  stroke="#e5e7eb"
                  strokeWidth="2"
                />
              ) : safeActive === statusSum ? (
                <circle
                  cx="110"
                  cy="110"
                  r="95"
                  fill="#10B981"
                  className="cursor-pointer transition-opacity duration-200 hover:opacity-90"
                  onMouseEnter={() => setHoveredSlice("active")}
                  onMouseLeave={() => setHoveredSlice(null)}
                />
              ) : safeInactive === statusSum ? (
                <circle
                  cx="110"
                  cy="110"
                  r="95"
                  fill="#b90300"
                  className="cursor-pointer transition-opacity duration-200 hover:opacity-90"
                  onMouseEnter={() => setHoveredSlice("inactive")}
                  onMouseLeave={() => setHoveredSlice(null)}
                />
              ) : (
                <>
                  <path
                    d={describeArcSlice(110, 110, 95, 0, activeAngle)}
                    fill="#10B981"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    className="cursor-pointer transition-transform duration-200 origin-center"
                    style={{
                      transform:
                        hoveredSlice === "active" ? "scale(1.03)" : "scale(1)",
                    }}
                    onMouseEnter={() => setHoveredSlice("active")}
                    onMouseLeave={() => setHoveredSlice(null)}
                  />
                  <path
                    d={describeArcSlice(110, 110, 95, activeAngle, 360)}
                    fill="#b90300"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    className="cursor-pointer transition-transform duration-200 origin-center"
                    style={{
                      transform:
                        hoveredSlice === "inactive" ? "scale(1.03)" : "scale(1)",
                    }}
                    onMouseEnter={() => setHoveredSlice("inactive")}
                    onMouseLeave={() => setHoveredSlice(null)}
                  />
                </>
              )}

              {/* Clean inner badge for center summary */}
              <circle cx="110" cy="110" r="46" fill="#ffffff" />
            </svg>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-bold text-[#0B2C3F] leading-none">
                {activeSliceInfo ? activeSliceInfo.count : displayTotal}
              </span>
              <span className="text-[11px] font-medium text-gray-500 mt-1">
                {activeSliceInfo
                  ? `${activeSliceInfo.pct}% ${
                      activeSliceInfo.key === "active" ? "Active" : "Inactive"
                    }`
                  : "Total Teachers"}
              </span>
            </div>
          </div>

          {/* Legend & Breakdown */}
          <div className="w-full max-w-xs space-y-3">
            {slices.map((slice) => (
              <div
                key={slice.key}
                onMouseEnter={() => setHoveredSlice(slice.key)}
                onMouseLeave={() => setHoveredSlice(null)}
                className={`flex items-center justify-between rounded-xl border px-4 py-3 transition cursor-pointer ${
                  hoveredSlice === slice.key
                    ? "border-gray-300 bg-gray-50"
                    : "border-gray-100 bg-gray-50/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`h-3.5 w-3.5 rounded-full ${slice.dotColor}`}
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#0B2C3F]">
                      {slice.label}
                    </p>
                    <p className="text-xs text-gray-500">
                      {slice.pct}% of teachers
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-lg px-2.5 py-1 text-sm font-bold ${slice.badgeBg} ${slice.badgeText}`}
                >
                  {slice.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherStatusPieChart;
