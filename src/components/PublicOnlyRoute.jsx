import { Navigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

const PublicOnlyRoute = ({ children }) => {
  const { token } = useUser();
  return token ? <Navigate to="/" replace /> : children;
};

export default PublicOnlyRoute;
