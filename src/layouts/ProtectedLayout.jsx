import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

function ProtectedLayout() {
  return (
    <>
      <Navbar />

      <main className="page-content">
        <Outlet />
      </main>
    </>
  );
}

export default ProtectedLayout;