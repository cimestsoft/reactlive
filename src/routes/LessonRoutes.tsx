import { Routes, Route } from "react-router-dom";
import UseStateCounterPage from "../pages/lessons/UseStateCounterPage";
import CustomHookInputPage from "../pages/lessons/CustomHookInputPage";
import ObjectStatePage from "../pages/lessons/ObjectStatePage";
import LearnPage from "../pages/LearnPage";

export default function LessonRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LearnPage />} />
      <Route path="usestate-counter" element={<UseStateCounterPage />} />
      <Route path="custom-hook-input" element={<CustomHookInputPage />} />
      <Route path="object-state" element={<ObjectStatePage />} />
    </Routes>
  );
}
