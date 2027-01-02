import { BrowserRouter, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import "./App.css";
import UseStateDemo from "./pages/UseStateDemo";
import ReduxToolkit from "./pages/ReduxToolkit";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import CustomHook from "./pages/CustomHook";
import DefaultProps from "./pages/DefaultProps";
import ImmutableState from "./pages/ImmutableState";
import UseContextDemo from "./pages/UseContextDemo";
import UseReducer from "./pages/UseReducer";
import UseCallback from "./pages/UseCallback";
import UseMemo from "./pages/UseMemo";
import UseRefDemo from "./pages/UseRefDemo";
import UseEffect from "./pages/UseEffect";
import UseLayoutEffect from "./pages/UseLayoutEffect";
import EventHandlers from "./pages/EventHandlers";
import ConditionalRendering from "./pages/ConditionalRendering";
import ListAndKeys from "./pages/ListAndKeys";
import HOC from "./pages/HOC";
import ProductDetails from "./pages/ProductDetails";
import Routing from "./pages/Routing";
import FormDemo from "./pages/FormDemo";
import UseEffectCleanup from "./pages/UseEffectCleanup";

import ErrorBoundaryDemo from "./pages/ErrorBoundary";
import ReactMemo from "./pages/ReactMemo";
// import CodeSplitting from "./pages/CodeSplitting";
// import AxiosDemo from "./pages/AxiosDemo";

const CodeSplitting = lazy(() => import("./pages/CodeSplitting"));
const AxiosDemo = lazy(() => import("./pages/AxiosDemo"));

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
              <Suspense fallback="Loading...">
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
                  <Route
                    path="/uselayouteffect"
                    element={<UseLayoutEffect />}
                  />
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
                  <Route path="/codesplitting" element={<CodeSplitting />} />
                  <Route path="/reactmemo" element={<ReactMemo />} />
                  <Route
                    path="/errorboundary"
                    element={<ErrorBoundaryDemo />}
                  />
                  <Route path="/routing/:id" element={<ProductDetails />} />
                  <Route
                    path="/conditionalrendering"
                    element={<ConditionalRendering />}
                  />
                </Routes>
              </Suspense>
            </main>
          </div>
        </div>
      </UseContextDemo>
    </BrowserRouter>
  );
}

export default App;
