import React from "react";

const Welcome = ({ welcomeNote = "React app" }) => {
  // React app - default value for welcomeNote prop
  console.log("Calling child component...");

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Welcome to {welcomeNote}</h1>
    </div>
  );
};

export default React.memo(Welcome);
