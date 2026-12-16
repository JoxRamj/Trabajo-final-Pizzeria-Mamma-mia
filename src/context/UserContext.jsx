import { createContext, useContext, useState } from "react";

export const UserContext = createContext(null);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser debe usarse dentro de un UserProvider");
  }
  return context;
};

const UserProvider = ({ children }) => {
  const [token, setToken] = useState(true);
  const [email, setEmail] = useState("usuario@mammamia.cl");

  const logout = () => setToken(false);

  const login = (userEmail) => {
    if (userEmail) setEmail(userEmail);
    setToken(true);
  };

  return (
    <UserContext.Provider value={{ token, email, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
