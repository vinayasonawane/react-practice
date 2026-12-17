import { AppContext } from "../context/AppContext";

const UseContextDemo = ({ children }) => {
  const todayDate = new Date().toLocaleDateString(); // used this context value in the header component to display the current date
  const userName = "Vinaya";
  return (
    <AppContext.Provider value={{ todayDate, userName }}>
      {children}
    </AppContext.Provider>
  );
};

export default UseContextDemo;
