
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

// Components
import ProtectedRoute from "./auth/ProtectedRoutes";
import ProtectedLayout from "./layouts/ProtectedLayout";

// Pages
import Login from "./pages/Login";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Route - No Navbar */}
        <Route
          path="/login"
          element={
            localStorage.getItem("isLoggedIn") === "true"
              ? <Navigate to="/" replace />
              : <Login />
          }
        />

        {/* Protected Routes - Navbar appears here */}
        <Route element={<ProtectedRoute />}>
          <Route element={<ProtectedLayout />}>

            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/about"
              element={<About />}
            />

            <Route
              path="/services"
              element={<Services />}
            />

            <Route
              path="/contact"
              element={<Contact />}
            />

          </Route>
        </Route>

        {/* Unknown URL */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
