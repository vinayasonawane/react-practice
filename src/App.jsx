import ApiCall from "./exercises/ApiCallDemo";
import "./App.css";
import UseStateDemo from "./exercises/UseState";
import ReduxToolkit from "./exercises/ReduxToolkit";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Exercises from "./pages/ReactExercises";
import UserDetails from "./exercises/UserDetails";

function App() {
  return (
    <BrowserRouter>
      <div>
        <Header />
        <div className="flex">
          <Sidebar />
          <main className="min-w-0 flex-1 p-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/useState" element={<UseStateDemo />} />
              <Route path="/redux" element={<ReduxToolkit />} />
              <Route path="/api" element={<ApiCall />} />
              <Route path="/react-exercises" element={<Exercises />} />
              <Route
                path="/react-exercises/fetch-users"
                element={<UserDetails />}
              />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
