import { useState } from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const [search, setSearch] = useState("");

  const menuItems = [
    { name: "UseState Hook", path: "/useState" },
    { name: "API Call / UseEffect", path: "/useEffect" },
    { name: "Redux Toolkit", path: "/redux" },
    { name: "Custom Hook", path: "/custom-hook" },
    { name: "Default Props", path: "/default-props" },
    { name: "Immutable State", path: "/immutable-state" },
    { name: "UseReducer Hook", path: "/usereducer" },
    { name: "UseCallback Hook", path: "/usecallback" },
    { name: "UseMemo Hook", path: "/usememo" },
    { name: "UseRef Hook", path: "/useref" },
    { name: "UseLayoutEffect", path: "/uselayouteffect" },
    { name: "EventHandlers", path: "/eventhandlers" },
    { name: "Conditional Rendering", path: "/conditionalrendering" },
    { name: "List & keys", path: "/listdemo" },
    { name: "HOC", path: "/hoc" },
    { name: "Routing", path: "/routing" },
    { name: "Form Demo", path: "/formdemo" },
    { name: "UseEffect Cleanup", path: "/useeffectcleanup" },
    { name: "Axios Demo", path: "/axios" },
    { name: "Error Boundary", path: "/errorboundary" },
    { name: "Code Splitting", path: "/codesplitting" },
    { name: "React Memo", path: "/reactmemo" },
  ];

  const filteredItems = menuItems.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );
  //   - menuItems.filter() → checks every menu item.
  // - item → represents the current object.
  // - item.name → gets the menu name.
  // - .includes(search) → checks whether the menu name contains the search text.

  return (
    <aside className="fixed left-0 top-16 z-10 h-[calc(100vh-64px)] w-64 shrink-0 overflow-y-auto custom-scrollbar bg-gray-900 p-5 text-white">
      <h2 className="mb-6 text-lg font-bold">Demo List</h2>
      <input
        type="search"
        placeholder="Search demo..."
        value={search}
        id="menu-search"
        className="mb-4 w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white placeholder-gray-400 outline-none focus:border-emerald-500"
        onChange={(event) => setSearch(event.target.value)}
      />
      <nav aria-label="Demo navigation" className="flex flex-col">
        {filteredItems.length > 0
          ? filteredItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-3 ${
                    isActive
                      ? "bg-emerald-600 text-white"
                      : "text-gray-300 hover:bg-gray-800 hover:text-white"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))
          : "No demos found"}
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
