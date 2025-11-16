import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  const [totalPoints, setTotalPoints] = useState(0);

  useEffect(() => {
    if (!user?.email) return;

    const storedData = JSON.parse(localStorage.getItem("userPoints")) || {};
    const userData = storedData[user.email] || {};
    const total = Object.values(userData).reduce((a, b) => a + (b.points || 0), 0);
    setTotalPoints(total);
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, setUser, totalPoints, setTotalPoints }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
