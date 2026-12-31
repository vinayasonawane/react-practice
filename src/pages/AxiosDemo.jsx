import axios from "axios";
import { useEffect, useState } from "react";

const AxiosDemo = () => {
  const [user, setUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setUser(response.data);
      })
      .catch((error) => {
        console.log(error);
        if (error.response) {
          setError(`Server Error: ${error.response.status}`);
        } else if (error.request) {
          setError("Network Error: No response received");
        } else {
          setError(error.message);
        }
      })
      .finally(() => {
        setLoading(false);
      });

    //       - .then() executes when the request succeeds.
    // - .catch() executes when the request fails.
    // - .finally() executes after either success or failure.

    //     - axios.get() sends a GET request.
    // - It returns a Promise.
    // - The Promise resolves when the server responds.
  }, []);
  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">Axios</h1>
      <p>
        Axios is a promise-based JavaScript HTTP client library used to make
        HTTP requests to servers or APIs. It allows us to perform operations
        such as GET, POST, PUT, PATCH and DELETE.
      </p>
      <div>
        <b>Get request with axios</b>
        <br />
        {loading ? (
          "Loading users..."
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : (
          <ul>
            {user.map((user) => (
              <li key={user.id}>{user.name}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default AxiosDemo;
