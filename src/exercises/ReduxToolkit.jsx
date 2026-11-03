const ReduxToolkit = () => {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Redux Toolkit</h1>
      <p className="mb-2">
        Redux is a state management library used in React to manage and share
        data between multiple components{" "}
        <strong>like central storage box</strong>. We use redux to manage global
        state in a React application, allowing components to access and update
        shared data without the need for prop drilling.
      </p>
      <p>
        Redux Toolkit simplifies the process of using Redux by providing a set
        of utilities that reduce boilerplate code and make it easier to manage
        global state.
      </p>
      <p className="mt-4">
        <b>Example: </b>Both components access the same data without passing
        props between them.
      </p>
      <div className="flex gap-4 mt-6">
        <div className="bg-gray-200 p-4 rounded-lg flex-1">
          <h2 className="text-xl font-bold mb-2">component 1</h2>
        </div>
        <div className="bg-gray-200 p-4 rounded-lg flex-1">
          <h2 className="text-xl font-bold mb-2">component 2</h2>
        </div>
      </div>
    </div>
  );
};

export default ReduxToolkit;
