import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "./auth";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    logoutUser();
    navigate("/Login", { replace: true });
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-600">Logging out...</p>
    </div>
  );
};

export default Logout;


