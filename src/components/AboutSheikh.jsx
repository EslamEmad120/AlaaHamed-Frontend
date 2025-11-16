import { useEffect, useState } from "react";
import api from "../api";

export default function AboutSheikh() {
  const [sheikh, setSheikh] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const res = await api.get("/about?populate=image");
        console.log("📖 About Response:", res.data);

        const data = res.data?.data || null;
        setSheikh(data);
      } catch (err) {
        console.error("❌ Error loading about:", err);
        setSheikh(null);
      } finally {
        setLoading(false);
      }
    };

    fetchAbout();
  }, []);

  if (loading)
    return <p className="text-center text-light">⏳ جاري تحميل بيانات الشيخ...</p>;

  if (!sheikh)
    return (
      <p className="text-center text-warning">
        ❌ لم يتم العثور على بيانات الشيخ.
      </p>
    );

  const title = sheikh.title || "تعريف بالشيخ";

  // استخراج النص من الـ bio (Rich Text)
  const bio =
    sheikh.bio?.[0]?.children?.[0]?.text ||
    "لا يوجد تعريف متاح.";

  const imageUrl = sheikh.image?.url
    ? `http://localhost:1337${sheikh.image.url}`
    : "https://via.placeholder.com/150";

  return (
    <div className="card bg-dark text-light p-4 mb-5 shadow-lg border-0 d-flex flex-md-row align-items-center">
      <img
        src={imageUrl}
        alt={title}
        className="rounded-circle me-md-4 mb-3 mb-md-0"
        style={{ width: "120px", height: "120px", objectFit: "cover" }}
      />
      <div>
        <h3 className="mb-2">م. علاء حامد</h3>
        <p className="text-light-50 mb-0" style={{ whiteSpace: "pre-line" }}>
          {bio}
        </p>
      </div>
    </div>
  );
}
