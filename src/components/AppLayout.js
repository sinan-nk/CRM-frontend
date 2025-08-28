import { useState } from "react";
import Header from './Header';
import Sidebar from './Sidebar';
export default function AppLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    return (
      <div className="app-container">
        <Header onSidebarToggle={() => setSidebarOpen(true)} />
        <div className="app-body">
          <Sidebar
            mobileOpen={sidebarOpen}
            onMobileClose={() => setSidebarOpen(false)}
          />
          <main className="main-content container-fluid p-3">
            {children}
          </main>
        </div>
      </div>
    );
  }