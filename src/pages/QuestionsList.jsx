import { useEffect, useState } from "react";
import api from "../api";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function QuestionsList() {
  const { lessonId, courseId } = useParams();
  const [lesson, setLesson] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [points, setPoints] = useState(0);
  const [courseTitle, setCourseTitle] = useState("كورس غير معروف");
  const { user, totalPoints, setTotalPoints } = useAuth();

  // ✅ تحميل الدرس والأسئلة
  useEffect(() => {
    const fetchLessonAndCourse = async () => {
      try {
        const [lessonRes, courseRes] = await Promise.all([
          api.get(`/lesssons?filters[documentId][$eq]=${lessonId}&populate[questionsses]=*`),
          api.get(`/coursees?filters[documentId][$eq]=${courseId}`)
        ]);

        const lessonData = lessonRes.data?.data?.[0];
        setLesson(lessonData);
        setQuestions(lessonData?.questionsses || []);

        const courseData = courseRes.data?.data?.[0];
        if (courseData?.title) setCourseTitle(courseData.title);
      } catch (err) {
        console.error("❌ Error loading data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchLessonAndCourse();
  }, [lessonId, courseId]);

  // ✅ تحديث النقاط في localStorage
  const updateUserPoints = (addedPoints = 10) => {
    if (!user?.email) return;

    const allData = JSON.parse(localStorage.getItem("userPoints")) || {};
    const userData = allData[user.email] || {};
    const currentCourse = userData[courseId] || { points: 0, title: courseTitle };

    const newPoints = (currentCourse.points || 0) + addedPoints;

    userData[courseId] = {
      points: newPoints,
      title: courseTitle, // ✅ اسم الكورس الحقيقي من الـ API
    };

    allData[user.email] = userData;
    localStorage.setItem("userPoints", JSON.stringify(allData));

    setPoints((prev) => prev + addedPoints);

    const total = Object.values(userData).reduce((a, b) => a + (b.points || 0), 0);
    setTotalPoints(total);
  };

  if (loading) return <p className="text-center text-light">⏳ جاري التحميل...</p>;
  if (!lesson) return <p className="text-center text-danger">❌ لم يتم العثور على الدرس.</p>;
  if (questions.length === 0) return <p className="text-center text-warning">🚫 لا توجد أسئلة لهذا الدرس.</p>;

  const question = questions[currentQuestion];

  const handleAnswer = (option) => {
    setSelectedAnswer(option);
    const correct = option === question.correctAnswer.replace(/"/g, "");
    setIsCorrect(correct);

    if (correct) {
      updateUserPoints(10);
    }
  };

  const handleNext = () => {
    setSelectedAnswer(null);
    setIsCorrect(null);
    setCurrentQuestion((prev) => prev + 1);
  };

  return (
    <div className="container py-5 text-white">
      <h2 className="text-center mb-4">🎯 {lesson.title}</h2>
      <h5 className="text-center text-info mb-4">📘 {courseTitle}</h5>

      <div className="bg-dark p-4 rounded-4 shadow-lg text-center">
        <h4 className="mb-4">
          ❓ السؤال {currentQuestion + 1} من {questions.length}
        </h4>

        <h5 className="mb-4">{question.text}</h5>

        <div className="d-grid gap-3">
          {question.options.map((opt, index) => {
            const isChosen = selectedAnswer === opt;
            const correctAnswer = question.correctAnswer.replace(/"/g, "");

            let btnClass = "btn btn-outline-light";
            if (isChosen) btnClass = isCorrect ? "btn btn-success" : "btn btn-danger";
            else if (selectedAnswer && opt === correctAnswer)
              btnClass = "btn btn-success";

            return (
              <button
                key={index}
                className={btnClass}
                onClick={() => !selectedAnswer && handleAnswer(opt)}
                disabled={!!selectedAnswer}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {selectedAnswer && (
          <div className="mt-4">
            {isCorrect ? (
              <p className="text-success fw-bold">✅ إجابة صحيحة!</p>
            ) : (
              <p className="text-danger fw-bold">❌ إجابة خاطئة!</p>
            )}
            {currentQuestion < questions.length - 1 ? (
              <button className="btn btn-outline-warning mt-3" onClick={handleNext}>
                ▶️ السؤال التالي
              </button>
            ) : (
              <Link to={`/course/${courseId}`} className="btn btn-outline-info mt-3">
                🏁 إنهاء والعودة للكورس
              </Link>
            )}
          </div>
        )}
      </div>

      <div className="text-center mt-4">
        <p className="fs-5">🏅 نقاط هذا الدرس: {points}</p>
        <p className="fs-6 text-info">إجمالي نقاطك: {totalPoints}</p>
      </div>
    </div>
  );
}
