import React from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate, Outlet } from "react-router-dom";

const PublicRoutes = () => {
  const { user, loading } = useAuth();
  if (loading) {
    return <h1>Loading...</h1>;
  }
  return user ? (
    <Navigate
      to={
        user?.role === "admin"
          ? "/admin_dashboard"
          : user?.role === "staff"
            ? "/staff_dashboard"
            : "/customer_dashboard"
      }
    />
  ) : (
    <Outlet />
  );
};

export default PublicRoutes;
