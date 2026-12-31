import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { MobileBottomNav } from './MobileBottomNav';
import { MobileDrawer } from './MobileDrawer';
import { Footer } from './Footer';
import { LocationModal, NotificationModal } from './Modals';
import { OnboardingModal } from '../common/OnboardingModal';

export function AppLayout() {
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isNotificationModalOpen, setIsNotificationModalOpen] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9F8] dark:bg-zinc-950 text-zinc-800 dark:text-zinc-100 transition-colors duration-200">
      
      {/* Top Header */}
      <Header
        onOpenLocationModal={() => setIsLocationModalOpen(true)}
        onOpenNotifications={() => setIsNotificationModalOpen(true)}
        onOpenMobileMenu={() => setIsMobileDrawerOpen(true)}
      />

      {/* Main Body Container with Sidebar on desktop */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex">
        <Sidebar />
        
        {/* Main Content Area */}
        <main className="flex-1 w-full p-4 sm:p-6 lg:p-8 pb-24 lg:pb-12 min-w-0">
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <Footer />

      {/* Mobile Bottom Navigation Bar */}
      <MobileBottomNav onOpenDrawer={() => setIsMobileDrawerOpen(true)} />

      {/* Mobile Slide-over Drawer */}
      <MobileDrawer
        isOpen={isMobileDrawerOpen}
        onClose={() => setIsMobileDrawerOpen(false)}
      />

      {/* Location Change Modal */}
      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
      />

      {/* Notifications Modal */}
      <NotificationModal
        isOpen={isNotificationModalOpen}
        onClose={() => setIsNotificationModalOpen(false)}
      />

      {/* First-Run Experience Onboarding Modal */}
      <OnboardingModal />
    </div>
  );
}
