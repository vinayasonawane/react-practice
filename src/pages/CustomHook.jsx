import { useEffect, useState } from "react";
import useUser from "../hooks/useUser.js";

const CustomHook = () => {
  const [userId, setUserId] = useState(1);
  const { user, loading, error } = useUser(userId);
  const [userList, setUserList] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        setUserList(data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">
        Custom Hook: Fetch User Details
      </h1>
      <p>
        Exercise: Create a custom hook called useUser(userId) to fetch user
        details. Handle loading, error and success states. Cancel previous
        requests when userId changes.
      </p>
      <div className="my-6">
        <button
          onClick={() => setUserId((currentId) => Math.max(1, currentId - 1))}
          className={`rounded-lg  px-4 py-2   mr-6 ${userId <= 1 ? "disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed" : "bg-sky-600 text-white hover:bg-sky-700"}`}
          disabled={userId <= 1}
        >
          Previous User
        </button>
        <button
          onClick={() => setUserId(userId + 1)}
          disabled={userId >= userList.length}
          className={`rounded-lg  px-4 py-2   mr-6 ${userId >= userList.length ? "disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed" : "bg-sky-600 text-white hover:bg-sky-700"}`}
        >
          Next User
        </button>
      </div>
      {loading && (
        <div className="border-b border-gray-200 bg-white p-6">
          <div className="h-4 w-30 rounded bg-gray-300 mb-2"></div>
          <div className="h-4 w-60 rounded bg-gray-300 mb-2"></div>
          <div className="h-4 w-60 rounded bg-gray-300"></div>
        </div>
      )}

      {error && <p>Error: {error}</p>}

      {!loading && !error && !user && <p>No user found.</p>}

      {!loading && !error && user && (
        <div className="border border-gray-200 bg-white p-6 ">
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
          <p>City: {user.address.city}</p>
        </div>
      )}
    </div>
  );
};

export default CustomHook;
