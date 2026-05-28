import axios from "axios";
import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const API_BASE = "http://localhost:4000";

const VerifyservicePayment = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let canceled = false;
    const verifyServicePayment = async () => {
      const params = new URLSearchParams(location.search || "");
      const sessionId = params.get("session_id");

      if (location.pathname === "/service-appointment/cancel") {
        if (!canceled) {
          navigate("/appointments?service_payment=Canceled", { replace: true });
        }
        return;
      }
      if (!sessionId) {
        if (!canceled) {
          navigate("/appointments?service_payment=Failed", { replace: true });
        }
        return;
      }
      try {
        const res = await axios.get(
          `${API_BASE}/api/service-appointments/confirm`,
          {
            params: { session_id: sessionId },
            timeout: 15000,
          },
        );
        if (canceled) return;
        if (res?.data?.success) {
          navigate("/appointments?service_payment=Paid", { replace: true });
        } else {
          navigate("/appointments?service_payment=Failed", { replace: true });
        }
      } catch (error) {
        console.error("Service payment verification failed:", error);
        if (!canceled) {
          navigate("/appointments?service_payment=Failed", { replace: true });
        }
      }
    };
    verifyServicePayment();
    return () => {
      canceled = true;
    };
  }, [location, navigate]);

  return null;
};

export default VerifyservicePayment;
