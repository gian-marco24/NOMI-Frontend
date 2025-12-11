import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../infraestructure/context'; 
import { Spinner } from '../features/shared/ui/Spinner'; 

export const AdminRoutes = () => {
    const { user, authLoading } = useAuth();

    if (authLoading) return <Spinner />; // Mostrar spinner mientras se verifica la sesión

    return user?.role === 'admin' ? <Outlet /> : <Navigate to="/" />
};