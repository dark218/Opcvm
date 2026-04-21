'use client';

import React, { useState } from 'react';
import { Sidebar, SidebarVariant } from '@/components/organisms';
import { Button } from '@/components/ui/button';

interface MainLayoutProps {
  children: React.ReactNode;
  variant?: SidebarVariant;
  showSidebar?: boolean;
}

export function MainLayout({
  children,
  variant = 'public',
  showSidebar = true
}: MainLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        {showSidebar && (
          <Sidebar
            variant={variant}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-h-screen">
          {/* Mobile Header */}
          <header className="lg:hidden sticky top-0 z-30 bg-white border-b border-gray-200 px-4 py-3">
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsSidebarOpen(true)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </Button>
              <span className="font-bold text-indigo-600">Fundafrique</span>
              <div className="w-10" /> {/* Spacer */}
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1">
            {children}
          </main>

          {/* Footer */}
          <footer className="bg-white border-t border-gray-200 py-6 px-4">
            <div className="max-w-7xl mx-auto text-center text-sm text-gray-500">
              <p>&copy; {new Date().getFullYear()} Fundafrique. Tous droits réservés.</p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
