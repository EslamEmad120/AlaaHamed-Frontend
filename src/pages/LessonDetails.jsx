import { useLocation, useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function LessonDetails() {
  const { courseId, lessonId } = useParams();
  const location = useLocation();
  const { user, token } = useAuth();
  const [lesson, setLesson] = useState(location.state?.lesson || null);
  const [loading, setLoading] = useState(!lesson);
  const [userProgress, setUserProgress] = useState(null);

  useEffect(() => {
    const fetchLesson = async () => {
      if (!lesson) {
        try {
          const res = await api.get(
            `/lesssons?filters[documentId][$eq]=${lessonId}&populate[thumbnail]=true&populate[summaryPdf]=true`
          );

          if (res.data?.data?.length > 0) setLesson(res.data.data[0]);
        } catch (err) {
          console.error("❌ Error loading lesson:", err);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchLesson();
  }, [lesson, lessonId]);

  useEffect(() => {
    const fetchUserProgress = async () => {
      if (!user || !token) return;
      try {
        const res = await api.get(
          `/user-progress1s?filters[users_permissions_user][id][$eq]=${user.id}&filters[coursee][documentId][$eq]=${courseId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        if (res.data?.data?.length > 0) {
          setUserProgress(res.data.data[0]);
        }
      } catch (err) {
        console.error("❌ Error fetching user progress:", err);
      }
    };

    fetchUserProgress();
  }, [user, token, courseId]);

  if (loading)
    return <p className="text-center text-light">⏳ جاري التحميل...</p>;
  if (!lesson)
    return <p className="text-center text-danger">❌ لم يتم العثور على الدرس.</p>;

  const videoUrl = lesson.videoUrl;
  const videoId = videoUrl?.split("v=")[1]?.split("&")[0];
  const thumbnailUrl = lesson.thumbnail?.url
    ? `http://localhost:1337${lesson.thumbnail.url}`
    : null;
  const contentText =
    lesson.content?.[0]?.children?.[0]?.text || "لا يوجد وصف";

  return (
    <div className="container py-5 text-white">
      <h1 className="text-3xl mb-3 text-center">
        {lesson.title || "درس بدون عنوان"}
      </h1>

      {/* 🔽 زر تحميل PDF */}
      {lesson.summaryPdf && lesson.summaryPdf.url && (
        <div className="text-center mb-4">
          <a
            href={`http://localhost:1337${lesson.summaryPdf.url}`}
            download
            className="btn btn-success w-50"
          >
            📄 تحميل ملخص الدرس PDF
          </a>
        </div>
      )}

      {thumbnailUrl ? (
        <img
          src={thumbnailUrl}
          alt={lesson.title}
          className="rounded-2xl shadow-lg mb-4 w-100"
        />
      ) : videoId ? (
        <iframe
          width="100%"
          height="400"
          src={`https://www.youtube.com/embed/${videoId}`}
          title={lesson.title}
          frameBorder="0"
          allowFullScreen
          className="mb-4 rounded-2xl shadow-lg"
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: "400px",
            backgroundColor: "#333",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#aaa",
            marginBottom: "1rem",
          }}
        >
          لا يوجد صورة أو فيديو
        </div>
      )}

      <p className="mb-4 fs-5">{contentText}</p>

      <div className="d-flex flex-wrap gap-2">
        {videoUrl && (
          <a
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-light"
          >
            🎥 مشاهدة على يوتيوب
          </a>
        )}

        <Link to={`/course/${courseId}`} className="btn btn-outline-secondary">
          🔙 العودة للكورس
        </Link>

        <Link
          to={`/course/${courseId}/lesson/${lesson.documentId}/questions`}
          state={{ courseId }}
          className="btn btn-outline-info"
        >
          📝 الأسئلة
        </Link>
      </div>

      {userProgress && (
        <div className="text-center mt-4">
          <p className="fs-5">
            🎯 التقدّم الحالي:{" "}
            {Math.round(userProgress.attributes.progress || 0)}%
            <br />
            🏅 النقاط: {userProgress.attributes.points || 0}
          </p>
        </div>
      )}
    </div>
  );
}
