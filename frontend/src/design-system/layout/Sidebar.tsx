import { NavLink, useLocation } from 'react-router-dom';
import { ReactNode } from 'react';
import {
  Sparkles,
  LayoutDashboard,
  Brain,
  AlertTriangle,
  MessageSquare,
  Smartphone,
} from 'lucide-react';

type NavItem = {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
};

/** Ordem do menu = fluxo do pitch 3 min: início → visão → inteligência → ação → operação → cidadão (mapa integrado ao Dashboard) */
const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Início', icon: Sparkles },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/imre', label: 'Motor Preditivo (IMRE)', icon: Brain },
  { to: '/riscos', label: 'Riscos', icon: AlertTriangle },
  { to: '/denuncias', label: 'Gestão de Denúncias', icon: MessageSquare },
  { to: '/mobile', label: 'App Comunitário', icon: Smartphone },
];

type SidebarProps = {
  navItems?: NavItem[];
  footer?: ReactNode;
};

export function Sidebar({ navItems = NAV_ITEMS, footer }: SidebarProps) {
  const location = useLocation();

  return (
    <aside className="w-[200px] bg-white border-r border-[#E2E8F0] flex flex-col fixed h-full z-40">
      <div className="flex items-center justify-center px-2 py-2.5 border-b border-[#E2E8F0] shrink-0">
        <img src="/logo.png" alt="SIGPREO" className="w-full h-auto object-contain" />
      </div>

      <nav className="flex-1 py-4 px-2 overflow-y-auto" aria-label="Navegação principal">
        {navItems.map(({ to, label, icon: Icon }) => {
          const isActive = to === '/' ? location.pathname === '/' : (to === '/mobile' ? location.pathname === '/mobile' : location.pathname.startsWith(to));
          return (
            <NavLink
              key={to}
              to={to}
              end={to === '/' || to === '/mobile'}
              className={({ isActive: active }) => {
                const base = 'flex items-center gap-3 py-2.5 pr-3 pl-3 rounded-xl text-sm mb-0.5 transition-all duration-200 border-l-2';
                const activeClass = active
                  ? 'bg-[#2563EB]/10 text-[#1E3A8A] font-medium border-[#1E3A8A] ml-0 -ml-px pl-[11px]'
                  : 'border-transparent text-[#64748B] hover:bg-[#E2E8F0]/50 hover:text-[#0F172A]';
                return `${base} ${activeClass}`;
              }}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className="truncate">{label}</span>
            </NavLink>
          );
        })}
      </nav>

      {footer && (
        <div className="p-3 border-t border-[#E2E8F0] shrink-0">
          {footer}
        </div>
      )}
    </aside>
  );
}
