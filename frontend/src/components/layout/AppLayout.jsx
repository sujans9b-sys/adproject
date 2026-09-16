import React from 'react';
import { Outlet } from 'react-router-dom';
import SidebarNav from './SidebarNav';
import HeaderNavbar from './HeaderNavbar';
import Footer from './Footer';

const AppLayout = () => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', width: '100vw', maxWidth: '100%', background: 'var(--color-bg-main)', overflowX: 'hidden' }}>
      <SidebarNav />
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', width: 'calc(100% - 260px)', overflowX: 'hidden' }}>
        <HeaderNavbar />
        <main style={{ flex: 1, padding: '2rem', minWidth: 0, width: '100%', boxSizing: 'border-box', overflowX: 'auto' }}>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default AppLayout;
