import { useState } from "react";

const ImmutableState = () => {
  const [user, setUser] = useState([
    { id: 1, name: "John Doe", age: 30 },
    { id: 2, name: "Jane Smith", age: 25 },
    { id: 3, name: "Alice Johnson", age: 28 },
  ]);

  const addUser = () => {
    const newUser = { id: user.length + 1, name: "New User", age: 20 };
    setUser([...user, newUser]); // Create a new array with the new user added
  };

  const updateUser = () => {
    const updatedUser = user.map((u) =>
      u.id === 1 ? { ...u, name: "Updated User" } : u,
    );
    setUser(updatedUser); // Create a new array with the updated user
  };

  const deleteUser = () => {
    const filteredUser = user.filter((u) => u.id !== 1);
    setUser(filteredUser); // Create a new array without the deleted user
  };
  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">Immutable State</h1>
      <p className="mb-2">
        In React, state should be treated as immutable. This means you should
        never directly modify the state object. Instead, you should create a new
        object with the updated values and then update the state with the new
        object.
      </p>
      <p>
        Immutable state updates are commonly used in CRUD operations in React.
        We use it whenever React state contains arrays or objects that need
        updating.
      </p>

      <div className="my-6">
        <h2 className="mb-4 text-xl font-bold">User List</h2>
        {user.map((user) => (
          <div key={user.id} className="mb-2">
            <p>Name: {user.name}</p>
            <p>Age: {user.age}</p>
          </div>
        ))}
        <button
          onClick={addUser}
          className="mt-4 rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 mr-2"
        >
          Add User
        </button>
        <button
          onClick={updateUser}
          className="mt-4 rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 mr-2"
        >
          Update User
        </button>
        <button
          onClick={deleteUser}
          className="mt-4 rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
        >
          Delete User
        </button>
      </div>
    </div>
  );
};

export default ImmutableState;
