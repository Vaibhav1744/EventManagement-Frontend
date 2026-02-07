import { createContext, useContext, useState } from "react";
import { ROLES } from "../utils/roles";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // 🔥 TEMP: role comes from backend after login
  const [user, setUser] = useState({
    role: ROLES.ATTENDEE, // change to ORGANIZER / ADMIN to test
  });

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
