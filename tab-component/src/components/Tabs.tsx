import { useState } from "react";
import "../styles.css";

type Tab = {
  title?: string;
  content?: string;
};

interface TabsProps {
  tabs: Tab[];
}

function Tabs({ tabs }: TabsProps) {
  const [activeTab, setActiveTab] = useState(0);

  if (!tabs || tabs.length === 0) {
    return <p>No tabs available</p>;
  }

  return (
    <>
      <div className="tabs-container">
        {tabs.map((tab, index) => {
          return (
            <button
              key={tab.title || `Tab ${index + 1}`}
              className={`tab-title ${activeTab === index && "active"}`}
              onClick={() => setActiveTab(index)}
            >
              {tab.title || `Tab ${index + 1}`}
            </button>
          );
        })}
      </div>
      <p>{tabs[activeTab].content || "No content available"}</p>
    </>
  );
}

export default Tabs;
