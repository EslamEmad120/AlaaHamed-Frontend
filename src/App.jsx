import { Routes, Route } from "react-router-dom";
import CoursesList from "./pages/CoursesList";
import CourseDetails from "./pages/CourseDetails";
import LessonDetails from "./pages/LessonDetails";
import QuestionsList from "./pages/QuestionsList";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";
import Profile from "./pages/Profile";

function App() {
  return (
    <div className="bg-black text-light min-vh-100 py-4">
      <div className="container">
        <Navbar />
        <Routes>
          <Route path="/" element={<CoursesList />} />
          <Route path="/course/:courseId" element={<CourseDetails />} />
          <Route path="/course/:courseId/lesson/:lessonId" element={<LessonDetails />} />
          <Route path="/profile" element={<Profile />} />
           <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
          <Route
            path="/course/:courseId/lesson/:lessonId/questions"
            element={<QuestionsList />}
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
