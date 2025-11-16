import { useEffect, useState } from "react";
import api from "../api";
import { Link } from "react-router-dom";
import AboutSheikh from "../components/AboutSheikh";

export default function CoursesList() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get(
          "/coursees?populate[thumbnail]=true"
        );
        console.log("📚 Courses Response:", res.data);

        const data = res.data.data.map((c) => ({
          id: c.id,
          documentId: c.documentId,
          title: c.title,
          thumbnail: c.thumbnail,
        }));

        setCourses(data);
      } catch (err) {
        console.error("❌ Error fetching courses:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) return <p className="text-center text-light">⏳ جاري التحميل...</p>;

  return (
    <div className="container py-5 text-white">
      <AboutSheikh/>
      <h1 className="text-center mb-4">📚 جميع الدورات</h1>

      <div className="row">
        {courses.map((course) => (
          <div key={course.id} className="col-md-4 mb-4">
            <div className="card bg-dark text-light h-100 shadow-lg border-0">
              {course.thumbnail ? (
                <img
                  src={`http://localhost:1337${course.thumbnail.formats?.medium?.url || course.thumbnail.url}`}
                  alt={course.title}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                />
              ) : (
                <img
                  src="https://via.placeholder.com/400x200"
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                />
              )}
              <div className="card-body">
                <h5 className="card-title">{course.title}</h5>
                <Link
                  to={`/course/${course.documentId}`}
                  className="btn btn-outline-light w-100 mt-2"
                >
                  عرض التفاصيل
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
