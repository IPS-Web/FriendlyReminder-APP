import type { ReactNode } from 'react';
import { BottomNav } from './bottom-nav';

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-grow px-4 py-8 pb-24">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
