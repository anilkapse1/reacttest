
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function IdleTimeout() {
  const navigate = useNavigate();

  useEffect(() => {
    let idleTimer;

    const logout = () => {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("userEmail");

      alert("Session expired due to inactivity. Please login again.");

      navigate("/login", { replace: true });
    };

    const resetTimer = () => {
      clearTimeout(idleTimer);

      idleTimer = setTimeout(logout, 30 * 1000);
    };

    const events = [
      "mousemove",
      "mousedown",
      "keydown",
      "scroll",
      "touchstart",
      "click"
    ];

    events.forEach((event) => {
      window.addEventListener(event, resetTimer);
    });

    resetTimer();

    return () => {
      clearTimeout(idleTimer);

      events.forEach((event) => {
        window.removeEventListener(event, resetTimer);
      });
    };
  }, [navigate]);

  return null;
}

export default IdleTimeout;
