import ApiCall from "./exercises/ApiCallDemo";
import "./App.css";
import UseStateDemo from "./exercises/UseStateDemo";
import ReduxToolkit from "./exercises/ReduxToolkit";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import CustomHook from "./exercises/CustomHook";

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
              <Route path="/custom-hook" element={<CustomHook />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
