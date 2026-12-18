import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import IdleTimeout from "../components/IdleTimeout";

function ProtectedLayout() {
    return (
        <>

            <IdleTimeout />
            <Navbar />

            <main className="page-content">
                <Outlet />
            </main>
        </>
    );
}

export default ProtectedLayout;