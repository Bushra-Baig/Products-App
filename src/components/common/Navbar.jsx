import { Link, NavLink, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  const linkBase = 'px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200';
  const active = 'bg-indigo-600 text-white shadow-sm';
  const inactive = 'text-gray-800 hover:bg-indigo-100 hover:text-indigo-800';

  return (
    <nav className="bg-gray-400 shadow-md sticky top-0 z-20">
      <div className="max-w-[95%] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-xl sm:text-2xl font-bold text-indigo-700 tracking-tight hover:text-indigo-800 transition-colors duration-200">
          Produts Store
          </Link>

          <div className="flex items-center space-x-3 sm:space-x-4">
            <NavLink
              to="/"
              className={({ isActive }) => `${linkBase} ${isActive && !isAdmin ? active : inactive}`}
            >
              Store
            </NavLink>
            <NavLink
              to="/admin/products"
              className={({ isActive }) => `${linkBase} ${isActive && isAdmin ? active : inactive}`}
            >
              Admin
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}