import { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router";
import { ErrorBoundary } from "react-error-boundary";

import AppLayout from "./layouts/AppLayout";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Students = lazy(() => import("./pages/Students"));
const AddStudent = lazy(() => import("./pages/AddStudent"));
const EditStudent = lazy(() => import("./pages/EditStudent"));

function PageLoader() {
  return (
    <div className="flex min-h-64 items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
    </div>
  );
}

function PageError({ error, resetErrorBoundary }) {
  return (
    <div className="rounded-xl bg-red-50 p-6 text-center">
      <h2 className="font-bold text-red-700">
        Something went wrong!
      </h2>

      <p className="mt-2 text-sm text-red-600">
        {error.message}
      </p>

      <button
        onClick={resetErrorBoundary}
        className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-white"
      >
        Try Again
      </button>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary FallbackComponent={PageError}>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />

            <Route path="/students" element={<Students />} />

            <Route path="/students/add" element={<AddStudent />} />

            <Route
              path="/students/edit/:id"
              element={<EditStudent />}
            />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

export default App;