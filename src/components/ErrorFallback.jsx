const ErrorFallback = (error, resetErrorBoundary) => {
  return (
    <div>
      <h2>Something went wrong!</h2>

      <p>{error.message}</p>

      <button onClick={resetErrorBoundary}>Try Again</button>
    </div>
  );

  //   "- React's built-in Error Boundary implementation uses Class Components.
  // - We can use the third-party react-error-boundary library with functional components.
  // - The fallback UI itself will be a functional component."

  //   this fallback component is displayed when an error occurs in the child component.
};

export default ErrorFallback;
