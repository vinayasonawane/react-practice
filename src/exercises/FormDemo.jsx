import { useState } from "react";
import ControlledComponent from "./ControlledComponent";
import UncontrolledComponent from "./UncontrolledComponent";
import BasicForm from "./BasicForm";
import ReactHookForm from "./ReactHookForm";

const FormDemo = () => {
  const [activeTab, setActiveTab] = useState("basic");
  const tabs = [
    { id: "basic", label: "Basic forms" },
    { id: "controlled", label: "Controlled" },
    { id: "uncontrolled", label: "Uncontrolled" },
    { id: "hookForm", label: "React hook form" },
  ];
  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">Handling Form Data</h1>
      <div className="mt-6 flex gap-2">
        {/* tabs  */}
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded cursor-pointer transition-colors duration-200 ${
              activeTab === tab.id
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {/* tab details  */}
      <div className="border rounded-lg p-6 border-gray-400 mt-4">
        {activeTab === "basic" && <BasicForm />}
        {activeTab === "controlled" && <ControlledComponent />}
        {activeTab === "uncontrolled" && <UncontrolledComponent />}
        {activeTab === "hookForm" && <ReactHookForm />}
      </div>
    </div>
  );
};

export default FormDemo;
