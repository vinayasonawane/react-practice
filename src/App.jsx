import "./App.css";
import UseStateDemo from "./exercises/UseStateDemo";
import ReduxToolkit from "./exercises/ReduxToolkit";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import CustomHook from "./exercises/CustomHook";
import DefaultProps from "./exercises/DefaultProps";
import ImmutableState from "./exercises/ImmutableState";
import UseContextDemo from "./exercises/UseContextDemo";
import UseReducer from "./exercises/UseReducer";
import UseCallback from "./exercises/UseCallback";
import UseMemo from "./exercises/UseMemo";
import UseRefDemo from "./exercises/UseRefDemo";
import UseEffect from "./exercises/UseEffect";
import UseLayoutEffect from "./exercises/UseLayoutEffect";
import EventHandlers from "./exercises/EventHandlers";

function App() {
  return (
    <BrowserRouter>
      <UseContextDemo>
        <div>
          <Header />
          <div className="flex">
            <Sidebar />
            <main className="min-w-0 flex-1 p-8">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/useState" element={<UseStateDemo />} />
                <Route path="/redux" element={<ReduxToolkit />} />
                <Route path="/useeffect" element={<UseEffect />} />
                <Route path="/custom-hook" element={<CustomHook />} />
                <Route path="/default-props" element={<DefaultProps />} />
                <Route path="/immutable-state" element={<ImmutableState />} />
                <Route path="/usereducer" element={<UseReducer />} />
                <Route path="/usecallback" element={<UseCallback />} />
                <Route path="/usememo" element={<UseMemo />} />
                <Route path="/useref" element={<UseRefDemo />} />
                <Route path="/uselayouteffect" element={<UseLayoutEffect />} />
                <Route path="/eventhandlers" element={<EventHandlers />} />
              </Routes>
            </main>
          </div>
        </div>
      </UseContextDemo>
    </BrowserRouter>
  );
}

export default App;
