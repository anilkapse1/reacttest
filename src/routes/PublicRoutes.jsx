import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "../pages/Login";

function PublicRoutes() {
  const isLoggedIn =
    localStorage.getItem("isLoggedIn") === "true";

  return (
    <Routes>
      <Route
        path="/login"
        element={
          isLoggedIn
            ? <Navigate to="/" replace />
            : <Login />
        }
      />
    </Routes>
  );
}

export default PublicRoutes;