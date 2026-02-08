import { Outlet } from 'react-router-dom';
import { PhoneFrame } from './components';

type MobileLayoutProps = {
  showPhoneFrame?: boolean;
};

export function MobileLayout({ showPhoneFrame = true }: MobileLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <PhoneFrame showFrame={showPhoneFrame}>
        <Outlet />
      </PhoneFrame>
    </div>
  );
}
