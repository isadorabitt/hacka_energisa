import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';

type AppLayoutProps = {
  sidebarFooter: React.ReactNode;
};

export function AppLayout({ sidebarFooter }: AppLayoutProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex relative">
      <a
        href="#conteudo-principal"
        className="skip-link absolute -top-12 left-4 z-50 px-4 py-2.5 bg-[#1E3A8A] text-white text-sm font-medium rounded-xl transition-all focus:top-4 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
      >
        Pular para o conteúdo principal
      </a>
      <Sidebar footer={sidebarFooter} />
      <main id="conteudo-principal" className="flex-1 ml-[200px] min-h-screen flex flex-col" tabIndex={-1}>
        <div className="flex-1 w-full max-w-[1920px] mx-auto px-6 py-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
