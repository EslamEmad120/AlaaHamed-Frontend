import { useEffect, useState } from "react"; 
import { Link } from "react-router-dom"; 
import { useAuth } from "../context/AuthContext"; 

export default function Profile() { 
  const { user } = useAuth(); 
  const [userCourses, setUserCourses] = useState([]); 
  const [totalPoints, setTotalPoints] = useState(0); 

  useEffect(() => { 
    if (!user?.email) return; 
    const allData = JSON.parse(localStorage.getItem("userPoints")) || {}; 
    const userData = allData[user.email] || {}; 

    const courses = Object.entries(userData).map(([courseId, data]) => ({ 
      id: courseId, 
      title: data?.title || "كورس غير معروف", 
      points: data?.points || 0, 
    })); 

    const total = courses.reduce((sum, c) => sum + c.points, 0); 
    setUserCourses(courses); 
    setTotalPoints(total); 
  }, [user]); 

  if (!user) return (
    <p className="text-center text-warning mt-5">🔐 يجب تسجيل الدخول لعرض الملف الشخصي.</p>
  );

  return ( 
    <div className="container py-5 text-white"> 
      <div className="text-center mb-5"> 
        <h2>👋 {user.username}</h2> 
        <h5 className="text-info mt-3">🏅 إجمالي النقاط: <span className="fw-bold">{totalPoints}</span> نقطة</h5> 
      </div> 

      {userCourses.length === 0 ? ( 
        <p className="text-center text-warning">📭 لا يوجد أي تقدّم بعد. ابدأ أول كورس لك اليوم!</p> 
      ) : ( 
        <div className="row"> 
          {userCourses.map((course) => ( 
            <div key={course.id} className="col-md-4 mb-4"> 
              <div className="card bg-dark text-light h-100 shadow-lg border-0"> 
                <div className="card-body text-center"> 
                  <h5>📘 {course.title}</h5> 
                  <p className="fs-5">🏅 النقاط: {course.points}</p> 
                  <Link to={`/course/${course.id}`} className="btn btn-outline-light mt-2">🎯 متابعة الكورس</Link> 
                </div> 
              </div> 
            </div> 
          ))} 
        </div> 
      )} 
    </div> 
  ); 
}
