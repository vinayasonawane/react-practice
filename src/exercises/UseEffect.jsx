import { useState, useEffect } from "react";
import Welcome from "../components/Welcome";

const UseEffect = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
      });
  }, []);

  return (
    <div className="container mx-auto p-6">
      <Welcome welcomeNote="API Call Demo" />
      <p className="mb-2">
        In React, an API call allows us to fetch data from a server or send data
        to it. The Fetch API is used to make HTTP requests such as GET, POST,
        PUT, PATCH, and DELETE.
        <br />
        We commonly use useEffect to fetch data when a component mounts and
        useState to store the response and update the UI.
        <br />
        Key concepts:
      </p>
      <ul className="list-disc list-inside">
        <li>fetch() — sends an HTTP request.</li>
        <li>response.json() — reads and parses the JSON response</li>
        <li>useState — stores the fetched data.</li>
        <li>useEffect — runs the API call when needed.</li>
        <li>
          Loading and error states — provide feedback while fetching data or
          when a request fails.
        </li>
      </ul>
      <div className="mt-6">
        <p className="font-bold">Total users: {users.length}</p>
        <ul>
          {users.map((user) => {
            return <li key={user.id}>{user.name}</li>;
          })}
        </ul>
      </div>
    </div>
  );
};

export default UseEffect;

/*
# api call
fetch() requests data from the API
response.json() reads and parses the JSON response
.then((data) => {
  setUsers(data);
});
data is the parsed response body — for example, an array of user objects.
This saves the fetched user data in React state, so your component can display the users.
Parsed means converted into a form JavaScript can understand and use.

“Keys help React identify list items between renders, allowing it to reconcile changes efficiently and correctly.”
*/
