import { Suspense } from "react";
import { Outlet } from "react-router-dom";

const OutsideLayout = () => {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-sm text-gray-500">
          Loading...
        </div>
      }
    >
      <Outlet />
    </Suspense>
  );
};

export default OutsideLayout;
