import "./reset.css";
import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import RecettePage from "./pages/RecettePage";
import Header from "./components/Header";
import CreateRecettePage from "./pages/CreateRecettePage";
import EditRecettePage from "./pages/EditRecettePage";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/recettes/:id" element={<RecettePage />} />
        <Route path="/editRecette/:id" element={<EditRecettePage />} />
        <Route path="/createRecette" element={<CreateRecettePage />} />
      </Routes>
    </>
  );
}

export default App;
