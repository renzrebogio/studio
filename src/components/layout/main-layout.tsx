
import { BottomNav } from "./bottom-nav";

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="flex-1 pb-20 pt-4 px-4 sm:px-6 md:max-w-2xl md:mx-auto w-full">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
