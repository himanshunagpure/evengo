"use client";

import Footer from "@/components/Admin/Footer";
import Sidebar from "@/components/Admin/Sidebar";
import Topbar from "@/components/Admin/Topbar";
import React, { useState } from "react";

const Layout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen overscroll-contain p-4">
      
      {/* Sidebar */}
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      {/* Main wrapper */}
      <div className="flex flex-1 min-w-0 flex-col">
        
        {/* Topbar */}
        <Topbar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
        />

        {/* Page Content */}
        <main className="flex-1 min-h-0 min-w-0 overflow-auto bg-gray-100 xl:p-6 p-4 rounded-2xl">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-gray-100 p-4 rounded-2xl mt-4">
          <Footer />
        </footer>

      </div>
    </div>
  );
};

export default Layout;
