import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import TaskScreen from "./components/Screens/TaskScreen/TaskScreen";
import NewTaskScreen from "./components/Screens/NewTaskScreen/NewTaskScreen";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<TaskScreen />} />
        <Route path="/create-task" element={<NewTaskScreen />} />
      </Routes>
    </Router>
  );
}
