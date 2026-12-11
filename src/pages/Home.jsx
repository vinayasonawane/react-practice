import Welcome from "../components/Welcome";

const Home = () => {
  return (
    <div className="container mx-auto p-6">
      <Welcome welcomeNote="React Practice Lab" />
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Select a demo from the sidebar.
      </p>
    </div>
  );
};

export default Home;
