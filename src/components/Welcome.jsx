const Welcome = ({ welcomeNote = "React app" }) => {
  // React app - default value for welcomeNote prop

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Welcome to {welcomeNote}</h1>
    </div>
  );
};

export default Welcome;
