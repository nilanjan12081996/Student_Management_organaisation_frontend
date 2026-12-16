import React from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import AllRoutes from "./routes/RoutesConfig";
import "./App.css";
import "./assets/css/custom.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const router = createBrowserRouter(AllRoutes);

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error?.message || "Unexpected error" };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#f3f2f7] p-6">
          <div className="max-w-md w-full bg-white rounded-2xl shadow-md p-6 text-center">
            <h2 className="text-lg font-semibold text-[#b90300] mb-2">
              Something went wrong
            </h2>
            <p className="text-sm text-gray-600 mb-4">{this.state.errorMessage}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-md bg-[#b90300] text-white text-sm font-medium"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  return (
    <ErrorBoundary>
      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        theme="light"
      />
      <RouterProvider router={router} />
    </ErrorBoundary>
  );
}

export default App;
