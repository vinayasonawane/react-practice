import { useEffect, useState } from "react";

const useUser = (userId) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setUser(null);
    setLoading(true);
    setError(null);

    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch users.");
        }
        return res.json();
      })
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((error) => {
        if (error.name === "AbortError") {
          return;
        }

        setError(error.message);
        setLoading(false);
      });
    return () => {
      controller.abort();
    };
  }, [userId]);

  return { user, loading, error };
};

export default useUser;

/*
user — holds the current user details.
setUser — updates the user details.
useState(null) — starts with no user data because we haven't fetched anything yet.

loading = false means no request is currently in progress.
When a request starts, we'll call setLoading(true).

Add setLoading(true) at the beginning of useEffect:
Add setLoading(false) after saving the data:

response.ok checks whether the HTTP response was successful. fetch() doesn't automatically reject for HTTP errors like 404.
throw new Error(...) sends unsuccessful HTTP responses to .catch().
setError(error.message) saves the error message.

Clear the old user data - when we change user id
setUser(null) clears the previous user's details.

Suppose user 1's request is still running when you switch to user 2. Even though we cleared the user state, the old request might finish later and call setUser(data) with user 1's details.
We need a way to cancel the old request when the effect cleans up.

new AbortController() — creates the controller.
controller.signal — connects the controller to fetch().
controller.abort() — cancels the connected request.

The controller has a property called signal. It communicates with fetch() about whether the request should continue or be aborted.

React runs this cleanup function in two situations: controller.abort();
1. When userId changes — cancels the previous request because we need the new user's details.
2. When the component unmounts — cancels the request if it is still running.

we'll make the .catch() block safer by ensuring cancellation doesn't show an error.
if (error.name === "AbortError") {
    return;
  }
AbortError → request was cancelled intentionally, so ignore it.

*/
