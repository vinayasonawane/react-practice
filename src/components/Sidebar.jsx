import { NavLink, useLocation } from "react-router-dom";

const Sidebar = () => {
  const menuItems = [
    { name: "Home", path: "/" },
    { name: "UseState Hook", path: "/count" },
    { name: "API Call", path: "/api" },
    { name: "Redux Toolkit", path: "/redux" },
    { name: "React Exercises", path: "/react-exercises" },
  ];

  const location = useLocation();

  const isExerciseActive = location.pathname.startsWith("/react-exercises/");

  return (
    <aside className="w-64 shrink-0 bg-gray-900 p-5 text-white h-[calc(100vh-64px)]">
      <h2 className="mb-6 text-lg font-bold">Demo List</h2>

      <nav aria-label="Demo navigation" className="flex flex-col gap-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `rounded-lg px-4 py-3 ${
                isActive || item.path === isExerciseActive
                  ? "bg-emerald-600 text-white"
                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;

/*
NavLink replaces <a> and enables client-side navigation.
to={item.path} defines where each link points.
isActive lets us highlight the currently selected demo in green.
end={item.path === "/"} — this makes the Home link active only on the exact / route.
*/
