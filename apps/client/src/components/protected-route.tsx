import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "@/store/hooks";
import PageSkeleton from "./page-skeleton";

export default function ProtectedRoute() {
  const { user, ready } = useAppSelector((state) => state.auth);

  if (!ready) return <PageSkeleton />;
  return user ? <Outlet /> : <Navigate to="/auth" replace />;
}
