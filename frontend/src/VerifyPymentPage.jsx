import axios from "axios";
import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const API_BASE = "http://localhost:4000";

const VerifyPymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let canceled = false;

    const verifyPayment = async () => {
      const params = new URLSearchParams(location.search || "");
      const sessionId = params.get("session_id");

      if (location.pathname === "/appointment/cancel") {
        if (!canceled)
          navigate("/appointments?payment_status=Canceled", { replace: true });
        return;
      }
      if (!sessionId) {
        if (!canceled)
          navigate("/appointment?payment_status=Failed", { replace: true });
        return;
      }
      try {
        const res = await axios.get(`${API_BASE}/api/appointments/confirm`, {
          params: { session_id: sessionId },
          timeout: 15000,
        });
        if (canceled) return;
        if (res?.data?.success) {
          navigate("/appointments?payment_status=Paid", { replace: true });
        } else {
          navigate("/appointments?payment_status=Failed", { replace: true });
        }
      } catch (error) {
        console.error("Payment verification failed:", error);
        if (!canceled)
          navigate("/appointments?payment_status=Failed", { replace: true });
      }
    };
    verifyPayment();
    return () => {
      canceled = true;
    };
  }, [location, navigate]);

  return null;
};

export default VerifyPymentPage;

