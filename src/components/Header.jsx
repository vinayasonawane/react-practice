import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Header = () => {
  const { todayDate } = useContext(AppContext); // Accessing the context value using useContext hook

  return (
    <header className="fixed left-0 top-0 z-20 flex h-16 w-full items-center justify-between border-b border-gray-200 bg-white px-6">
      <h1 className="text-xl font-bold text-gray-800">React Practice Lab</h1>
      <p className="text-sm text-gray-500">
        <span className="mr-2">{todayDate}</span> Practice & Learn
      </p>
    </header>
  );
};

export default Header;
