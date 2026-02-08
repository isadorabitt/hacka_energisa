import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './modules/auth/AuthContext';
import { LoadingSpinner } from './design-system';
import { LoginPage } from './modules/auth/LoginPage';
import { DashboardLayout } from './modules/layout/DashboardLayout';
import { DashboardPage } from './modules/dashboard/DashboardPage';
import { IMREPage } from './modules/core/IMREPage';
import { MapaPage } from './modules/mapa/MapaPage';
import { RisksPage } from './modules/risks/RisksPage';
import { VerificarSeloPage } from './modules/protocolo/VerificarSeloPage';
import { DenunciaPage } from './modules/denuncia/DenunciaPage';
import { GestaoDenunciasPage } from './modules/denuncia/GestaoDenunciasPage';
import { InicioPage } from './modules/inicio/InicioPage';
import { MobileLayout } from './mobile/MobileLayout';
import { HomeMobile, EnviarDenunciaPage, EducacaoPage, ProtocoloPage } from './mobile/pages';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <div className="flex flex-col items-center gap-3">
          <LoadingSpinner />
          <span className="text-[#64748B] text-sm">Carregando...</span>
        </div>
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/denuncia" element={<DenunciaPage />} />
      <Route path="/protocolo/verificar/:id" element={<VerificarSeloPage />} />
      <Route path="/mobile" element={<MobileLayout />}>
        <Route index element={<HomeMobile />} />
        <Route path="denuncia" element={<EnviarDenunciaPage />} />
        <Route path="educacao" element={<EducacaoPage />} />
        <Route path="protocolo" element={<ProtocoloPage />} />
      </Route>
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<InicioPage />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="ai" element={<Navigate to="/imre?tab=ai" replace />} />
        <Route path="imre" element={<IMREPage />} />
        <Route path="mapa" element={<MapaPage />} />
        <Route path="riscos" element={<RisksPage />} />
        <Route path="denuncias" element={<GestaoDenunciasPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
