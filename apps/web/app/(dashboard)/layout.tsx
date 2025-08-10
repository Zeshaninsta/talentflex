import React from "react";
import Navigation from "../../Layouts/Top/Navigation";
import Sidebar from "../../Layouts/Side/Sidebar";

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="w-full h-screen grid grid-cols-12 grid-rows-[auto_1fr]  overflow-hidden">
      {/* Sidebar */}
      <aside className="col-span-1 md:col-span-2 border-r border-gray-200 row-span-2">
        <Sidebar />
      </aside>

      {/* Top Navigation */}
      <header className="col-span-10">
        <Navigation />
      </header>

      {/* Main Content */}
      <main className="col-span-11 md:col-span-10 overflow-x-hidden p-6">
        {children}
      </main>
    </div>
  );
}
