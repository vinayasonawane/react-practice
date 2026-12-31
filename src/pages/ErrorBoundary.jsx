import { ErrorBoundary } from "react-error-boundary";
import ErrorFallback from "../components/ErrorFallback";
import UserList from "../components/UserList";

const ErrorBoundaryDemo = () => {
  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">Error Boundary</h1>
      <p>
        Error boundaries are React components that catch JavaScript errors
        anywhere in their child component tree, log those errors, and display a
        fallback UI instead of the component tree that crashed.
        <br />
        A JavaScript error in a part of the UI shouldn’t break the whole app. To
        solve this problem for React users, React 16 introduces a new concept of
        an “error boundary”.
        <br />
        Error boundaries work like a JavaScript catch {} block, for components.
      </p>
      <div className="mt-4">
        <h2 className="text-2lg font-bold">User List</h2>
        <p>Below error </p>
        <ErrorBoundary FallbackComponent={ErrorFallback}>
          {/* if we remove  ErrorBoundary - app get crash / dont show any UI*/}
          <UserList />
        </ErrorBoundary>
      </div>
    </div>
  );
};

export default ErrorBoundaryDemo;
