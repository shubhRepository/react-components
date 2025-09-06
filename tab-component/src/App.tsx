import Tabs from "./components/Tabs";

export default function App() {
  const tabsData = [
    { title: "Tab 1", content: "This is the content of Tab 1" },
    { title: "Tab 2", content: "This is the content of Tab 2" },
    { title: "Tab 3", content: "This is the content of Tab 3" },
    { content: "This is tab 4" },
    { title: "Tab 100" },
  ];

  return <Tabs tabs={tabsData} />;
}
