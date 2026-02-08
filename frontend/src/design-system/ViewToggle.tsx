type Tab = { id: string; label: string };

type ViewToggleProps = {
  tabs: Tab[];
  active: string;
  onChange: (id: string) => void;
  className?: string;
};

export function ViewToggle({ tabs, active, onChange, className = '' }: ViewToggleProps) {
  return (
    <div className={`flex gap-2 ${className}`}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-colors ${
            active === tab.id ? 'bg-[#1E3A8A] text-white' : 'bg-[#E2E8F0]/50 text-[#64748B] hover:bg-[#E2E8F0] hover:text-[#0F172A]'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
