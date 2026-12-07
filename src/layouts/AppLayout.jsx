import { NavLink, Outlet } from 'react-router';

function NavItem({ to, end = false, children }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) => `btn btn-sm btn-ghost ${isActive ? 'btn-active' : ''}`}
    >
      {children}
    </NavLink>
  );
}

function AppLayout() {
  return (
    <div className="min-h-dvh bg-base-200 text-base-content">
      <header className="border-b border-base-300 bg-base-100">
        <div className="navbar mx-auto max-w-5xl flex-wrap gap-2 px-4">
          <h1 className="flex-1 text-lg font-semibold">Світлофор</h1>

          <nav className="flex flex-wrap gap-1" aria-label="Основна навігація">
            <NavItem to="/" end>
              Головна
            </NavItem>
            <NavItem to="/traffic-light">Світлофор</NavItem>
            <NavItem to="/stats">Статистика</NavItem>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl p-4 sm:p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
