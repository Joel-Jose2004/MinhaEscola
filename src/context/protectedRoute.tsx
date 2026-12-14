import {Navigate, Outlet} from "react-router-dom";
import { useAuth } from "../context/AuthContext"

interface ProtectedRouteProps {
    allowedRoles: string[];
}


export function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {

    const { user, loading } = useAuth();
     
    if(loading) return <div>Carregando...</div>;

    if (!user || !allowedRoles.includes(user?.role)) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}