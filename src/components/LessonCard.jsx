import { Link } from "react-router-dom";

export default function LessonCard({ lesson, courseId }) {
  const thumbnailUrl = lesson.thumbnail?.url
    ? `http://localhost:1337${lesson.thumbnail.url}`
    : null;

  const descriptionText =
    lesson.content?.[0]?.children?.[0]?.text || "لا يوجد وصف";

  return (
    <Link to={`/course/${courseId}/lesson/${lesson.documentId}`} className="text-decoration-none">
      <div className="card bg-dark text-light shadow-sm h-100">
        {thumbnailUrl ? (
          <img
            src={thumbnailUrl}
            className="card-img-top"
            alt={lesson.title || "درس"}
            style={{ height: "200px", objectFit: "cover" }}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "200px",
              backgroundColor: "#333",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#aaa",
            }}
          >
            لا يوجد صورة
          </div>
        )}

        <div className="card-body">
          <h5>{lesson.title || "درس بدون عنوان"}</h5>
          <p>{descriptionText.slice(0, 100)}...</p>
        </div>
      </div>
    </Link>
  );
}
