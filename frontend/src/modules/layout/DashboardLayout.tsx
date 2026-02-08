import { Outlet } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { Handshake, Leaf, Accessibility } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { AppLayout, UserMenu } from '../../design-system/layout';

export function DashboardLayout() {
  const { user, logout } = useAuth();

  return (
    <AppLayout
      sidebarFooter={
        <>
          <Link
            to="/#parcerias"
            className="flex items-center gap-2 px-2 py-2 rounded-xl text-[#64748B] hover:text-[#1E3A8A] hover:bg-[#EFF6FF] text-sm transition-colors mb-2"
          >
            <Handshake className="w-4 h-4 shrink-0" />
            <span>Parcerias e órgãos públicos</span>
          </Link>
          <Link
            to="/#esg"
            className="flex items-center gap-2 px-2 py-2 rounded-xl text-[#64748B] hover:text-[#059669] hover:bg-[#ECFDF5] text-sm transition-colors mb-2"
          >
            <Leaf className="w-4 h-4 shrink-0" />
            <span>Compromisso ESG</span>
          </Link>
          <Link
            to="/#acessibilidade"
            className="flex items-center gap-2 px-2 py-2 rounded-xl text-[#64748B] hover:text-[#6366F1] hover:bg-[#EEF2FF] text-sm transition-colors mb-2"
          >
            <Accessibility className="w-4 h-4 shrink-0" aria-hidden />
            <span>Acessibilidade</span>
          </Link>
          <UserMenu user={user || {}} onLogout={logout} />
        </>
      }
    />
  );
}
