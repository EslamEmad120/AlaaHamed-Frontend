import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function CourseDetails() {
  const { courseId } = useParams();
  const { user } = useAuth();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [coursePoints, setCoursePoints] = useState(0);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const courseRes = await api.get(
          `/coursees?filters[documentId][$eq]=${courseId}&populate[lesssons][populate][thumbnail]=true&populate[thumbnail]=true`
        );

        if (courseRes.data.data.length > 0) {
          setCourse(courseRes.data.data[0]);
        }

        if (user?.email) {
          const allData = JSON.parse(localStorage.getItem("userPoints")) || {};
          const userData = allData[user.email] || {};
          const points = userData[courseId]?.points || 0;
          setCoursePoints(points);
        }
      } catch (err) {
        console.error("Error loading course:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [courseId, user]);

  if (loading) return <p className="text-center text-light">⏳ جاري التحميل...</p>;
  if (!course) return <p className="text-center text-danger">❌ لم يتم العثور على الدورة.</p>;

  return (
    <div className="container py-5 text-white">
      <h1 className="text-3xl mb-3 text-center">{course.title}</h1>

      {user && (
        <div className="text-center mb-4">
          <h5 className="text-info">
            🏅 نقاطك في هذا الكورس: <span className="fw-bold">{coursePoints}</span>
          </h5>
        </div>
      )}

      <div className="row">
        {(course.lesssons || []).map((lesson) => (
          <div key={lesson.id} className="col-md-4 mb-4">
            <div className="card bg-dark text-light h-100 shadow-lg border-0">
              <img
                src={
                  lesson.thumbnail?.url
                    ? `http://localhost:1337${lesson.thumbnail.url}`
                    : "https://via.placeholder.com/400x200"
                }
                alt={lesson.title}
                className="card-img-top"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5>{lesson.title}</h5>
                <Link
                  to={`/course/${courseId}/lesson/${lesson.documentId}`}
                  state={{ courseTitle: course.title }} // 👈 أرسل اسم الكورس هنا
                  className="btn btn-outline-light w-100 mt-2"
                >
                  🎬 مشاهدة الدرس
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-5">
        <Link to="/" className="btn btn-outline-secondary">
          🔙 العودة إلى الرئيسية
        </Link>
      </div>
    </div>
  );
}
