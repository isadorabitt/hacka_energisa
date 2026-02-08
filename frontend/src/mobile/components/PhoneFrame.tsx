type PhoneFrameProps = {
  children: React.ReactNode;
  showFrame?: boolean;
};

export function PhoneFrame({ children, showFrame = true }: PhoneFrameProps) {
  if (!showFrame) {
    return <div className="min-h-screen bg-white">{children}</div>;
  }
  return (
    <div className="min-h-screen bg-[#E2E8F0] flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-[420px] flex flex-col items-center">
        <div className="w-full max-w-[390px] rounded-[2.75rem] bg-[#0f0f0f] p-[10px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.4)]">
          <div className="rounded-[2.25rem] overflow-hidden bg-white">
            <div className="h-7 bg-[#0f0f0f] flex items-center justify-center">
              <div className="w-28 h-2.5 rounded-full bg-[#2a2a2a]" />
            </div>
            <div
              className="min-h-[600px] max-h-[85vh] overflow-y-auto overscroll-y-contain"
              style={{ paddingTop: 'max(0px, env(safe-area-inset-top))' }}
            >
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
