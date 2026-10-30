import ApiCall from "./exercises/ApiCallDemo";
import "./App.css";
import CountDemo from "./exercises/CountDemo";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Exercises from "./pages/ReactExercises";
import UserDetails from "./exercises/UserDetails";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <Header />
        <div className="flex">
          <Sidebar />
          <main className="p-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/api" element={<ApiCall />} />
              <Route path="/count" element={<CountDemo />} />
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
