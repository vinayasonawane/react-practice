import UpdateUser from "../components/UpdateUser";
import UserDetails from "../components/UserDetails";

const ReduxToolkit = () => {
  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">Redux Toolkit</h1>
      <p className="mb-2">
        Redux is a state management library used in React to manage and share
        data between multiple components{" "}
        <strong>like central storage box</strong>. We use redux to manage global
        state in a React application, allowing components to access and update
        shared data without the need for prop drilling.
      </p>
      <p>Why use Redux? Redux helps when:</p>
      <ul className=" mt-2">
        <li> - Many components need the same data. </li>
        <li> - Components are far apart in the component tree. </li>
        <li> - Multiple components need to update shared data. </li>
        <li>- You want centralized and predictable state management.</li>
      </ul>
      <p className="mt-4">
        <b>Example: </b>Both components access the same data without passing
        props between them.
      </p>
      <ul className="list-disc list-inside mt-2">
        <li>
          <strong>component 1:</strong> Displays the user's name and provides a
          button to update it.
        </li>
        <li>
          <strong>component 2:</strong> Displays the updated user's name after
          it has been changed in component 1.
        </li>
      </ul>
      <div className="flex gap-4 mt-6">
        <div className="bg-gray-200 p-4 rounded-lg flex-1">
          <h2 className="text-xl font-bold mb-2">component 1</h2>
          <UserDetails />
        </div>
        <div className="bg-gray-200 p-4 rounded-lg flex-1">
          <h2 className="text-xl font-bold mb-2">component 2</h2>
          <UpdateUser />
        </div>
      </div>
    </div>
  );
};

export default ReduxToolkit;
