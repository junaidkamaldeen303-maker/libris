import React from 'react';
import Sidebar from './Sidebar';
import TopHeader from './TopHeader';

const AppShell = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#F5EAD8] flex items-center justify-center p-6">
      {/* Outer floating container */}
      <div className="w-full max-w-[1400px] h-[calc(100vh-48px)] min-h-[700px] bg-[#FDF8F0] rounded-3xl shadow-soft overflow-hidden flex">
        {/* Sidebar */}
        <Sidebar />
        
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <TopHeader />
          <main className="flex-1 overflow-y-auto p-8 scroll-smooth">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default AppShell;