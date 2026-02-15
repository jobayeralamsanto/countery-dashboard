import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Topbar from "./component/Topbar";

export default function App() {
  const [dark, setDark] = useState(true);

  return (
    <div className={dark ? "dark min-h-screen bg-gradient-to-br from-background via-background to-card overflow-hidden" : "light min-h-screen bg-white overflow-hidden"}>
      <Topbar dark={dark} toggle={() => setDark(!dark)} />
      <Dashboard />
    </div>
  );
}
