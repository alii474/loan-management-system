import { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { Landmark, LogOut, User, LayoutDashboard, PlusCircle, Shield, Users } from 'lucide-react';

export default function Navbar() {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    auth?.logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white/70 backdrop-blur-xl sticky top-0 z-50 border-b border-white/20 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-3 transition-transform hover:scale-105 active:scale-95">
              <div className="bg-indigo-600 text-white p-2.5 rounded-2xl shadow-lg shadow-indigo-200 animate-float">
                <Landmark size={26} />
              </div>
              <span className="font-extrabold text-2xl text-slate-900 tracking-tight">Loan<span className="text-indigo-600">Flow</span></span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {auth?.isAuthenticated && !auth.isAdmin && (
              <>
                <Link to="/dashboard" className={`nav-link flex items-center gap-2 ${isActive('/dashboard') ? 'text-indigo-600 after:w-full' : ''}`}>
                  <LayoutDashboard size={18} />
                  Dashboard
                </Link>
                <Link to="/apply" className={`nav-link flex items-center gap-2 ${isActive('/apply') ? 'text-indigo-600 after:w-full' : ''}`}>
                  <PlusCircle size={18} />
                  Apply Now
                </Link>
              </>
            )}
            {auth?.isAdmin && (
              <>
                <Link to="/admin" className={`nav-link flex items-center gap-2 ${isActive('/admin') ? 'text-indigo-600 after:w-full' : ''}`}>
                  <Shield size={18} />
                  Admin Panel
                </Link>
                <Link to="/admin/users" className={`nav-link flex items-center gap-2 ${isActive('/admin/users') ? 'text-indigo-600 after:w-full' : ''}`}>
                  <Users size={18} />
                  Users
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-5">
            {auth?.isAuthenticated ? (
              <>
                <div className="flex items-center gap-3 text-sm font-semibold text-slate-700 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-2xl">
                  <div className="w-8 h-8 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                    <User size={18} />
                  </div>
                  <div className="flex flex-col">
                    <span className="leading-none">{auth.user?.name}</span>
                    {auth.isAdmin && <span className="text-[10px] text-indigo-500 uppercase tracking-widest mt-0.5">Administrator</span>}
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all duration-300 active:scale-90"
                  title="Logout"
                >
                  <LogOut size={22} />
                </button>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="text-slate-600 hover:text-indigo-600 font-semibold transition-colors px-4 py-2">
                  Sign In
                </Link>
                <Link to="/signup" className="btn-primary text-sm">
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
