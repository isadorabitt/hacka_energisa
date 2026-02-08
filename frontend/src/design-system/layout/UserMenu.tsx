type User = {
  name?: string;
  email?: string;
};

type UserMenuProps = {
  user: User;
  onLogout: () => void;
};

export function UserMenu({ user, onLogout }: UserMenuProps) {
  return (
    <>
      <div className="flex items-center gap-2 px-2 py-2 rounded-xl bg-[#F8FAFC] mb-2">
        <div className="w-7 h-7 rounded-full bg-[#2563EB]/20 text-[#1E3A8A] flex items-center justify-center text-xs font-medium shrink-0">
          {user?.name?.[0] || 'U'}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-[#0F172A] truncate">{user?.name}</p>
          <p className="text-xs text-[#64748B] truncate">{user?.email}</p>
        </div>
      </div>
      <button
        onClick={onLogout}
        className="w-full flex items-center justify-center gap-1 px-2 py-2 rounded-xl text-[#64748B] hover:text-[#DC2626] hover:bg-[#DC2626]/10 text-sm transition-colors"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        Sair
      </button>
    </>
  );
}
