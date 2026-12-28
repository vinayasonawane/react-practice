import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { Link } from "react-router-dom";

const Header = () => {
  const { todayDate } = useContext(AppContext); // Accessing the context value using useContext hook

  return (
    <header className="fixed left-0 top-0 z-20 flex h-16 w-full items-center justify-between border-b border-gray-200 bg-white px-6">
      <h1 className="text-xl font-bold text-gray-800">
        <Link to="/" aria-label="Go to home">
          React Practice Lab
        </Link>
      </h1>
      <p className="text-sm text-gray-500">{todayDate}</p>
    </header>
  );
};

export default Header;
