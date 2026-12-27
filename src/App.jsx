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
import ConditionalRendering from "./exercises/ConditionalRendering";
import ListAndKeys from "./exercises/ListAndKeys";
import HOC from "./exercises/HOC";
import ProductDetails from "./exercises/ProductDetails";
import Routing from "./exercises/Routing";
import FormDemo from "./exercises/FormDemo";
import UseEffectCleanup from "./exercises/UseEffectCleanup";
import AxiosDemo from "./exercises/AxiosDemo";

function App() {
  return (
    // React Router is used to navigate between different pages/components without refreshing the browser.
    <BrowserRouter>
      <UseContextDemo>
        <div className="h-screen overflow-hidden">
          <Header />
          <div className="flex h-full pt-16">
            <Sidebar />
            <main className="ml-64 min-h-0 min-w-0 flex-1 overflow-y-auto p-8">
              <Routes>
                {/* Route defines which component should display for a particular URL. */}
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
                <Route path="/listdemo" element={<ListAndKeys />} />
                <Route path="/hoc" element={<HOC />} />
                <Route path="/formdemo" element={<FormDemo />} />
                <Route
                  path="/useeffectcleanup"
                  element={<UseEffectCleanup />}
                />
                <Route path="/routing" element={<Routing />} />
                <Route path="/axios" element={<AxiosDemo />} />
                <Route path="/routing/:id" element={<ProductDetails />} />
                <Route
                  path="/conditionalrendering"
                  element={<ConditionalRendering />}
                />
              </Routes>
            </main>
          </div>
        </div>
      </UseContextDemo>
    </BrowserRouter>
  );
}

export default App;
