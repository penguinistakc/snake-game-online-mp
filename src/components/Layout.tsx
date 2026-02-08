import { Outlet } from 'react-router';
import { Header } from './Header.tsx';

export function Layout() {
  return (
    <div className="layout">
      <Header />
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
