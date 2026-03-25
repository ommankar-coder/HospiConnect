import { useAuth } from '@/context/AuthContext';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Activity, 
  LogOut, 
  User as UserIcon, 
  ClipboardList, 
  UserSquare2,
  Stethoscope
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const MainLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 font-sans">
      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-white border-r border-slate-200 shadow-[0_0_40px_rgba(0,0,0,0.02)] flex-shrink-0 flex flex-col relative z-20">
        <div className="p-8 pb-10 flex items-center gap-3">
          <div className="h-10 w-10 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20 rotate-3">
             <Activity className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-2xl font-black bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent tracking-tighter">HospiConnect</h1>
        </div>
        
        <div className="px-4 mb-4">
           <p className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 italic">Core Terminals</p>
           <nav className="space-y-1.5 flex flex-row md:flex-col overflow-x-auto md:overflow-visible flex-1 no-scrollbar">
            {user?.role === 'admin' && (
              <NavLink
                to="/"
                end
                className={({ isActive }: { isActive: boolean }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${
                    isActive ? 'bg-primary text-white shadow-xl shadow-primary/20 translate-x-1' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <LayoutDashboard className="h-5 w-5" />
                Admin Overview
              </NavLink>
            )}

            {(user?.role === 'admin' || user?.role === 'staff') && (
              <NavLink
                to="/staff"
                className={({ isActive }: { isActive: boolean }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${
                    isActive ? 'bg-primary text-white shadow-xl shadow-primary/20 translate-x-1' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <ClipboardList className="h-5 w-5" />
                Staff Dashboard
              </NavLink>
            )}

            {(user?.role === 'admin' || user?.role === 'staff') && (
              <NavLink
                to="/doctor"
                className={({ isActive }: { isActive: boolean }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${
                    isActive ? 'bg-primary text-white shadow-xl shadow-primary/20 translate-x-1' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <Stethoscope className="h-5 w-5" />
                Doctor Portal
              </NavLink>
            )}

            {(user?.role === 'admin' || user?.role === 'staff') && (
              <NavLink
                to="/ward"
                className={({ isActive }: { isActive: boolean }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${
                    isActive ? 'bg-primary text-white shadow-xl shadow-primary/20 translate-x-1' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <Activity className="h-5 w-5" />
                Bed Management
              </NavLink>
            )}

            <NavLink
              to="/patient"
              className={({ isActive }: { isActive: boolean }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${
                  isActive ? 'bg-primary text-white shadow-xl shadow-primary/20 translate-x-1' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`
              }
            >
              <UserSquare2 className="h-5 w-5" />
              Patient Portal
            </NavLink>

            <NavLink
              to="/queue"
              className={({ isActive }: { isActive: boolean }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${
                  isActive ? 'bg-primary text-white shadow-xl shadow-primary/20 translate-x-1' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`
              }
            >
              <Users className="h-5 w-5" />
              Public Queue
            </NavLink>
          </nav>
        </div>

        {/* User Profile Area */}
        <div className="p-6 mt-auto border-t border-slate-100/60 bg-slate-50/40">
          <div className="p-4 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/10 shadow-inner">
              <UserIcon className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-black text-slate-800 truncate">{user?.name || 'Authorized User'}</p>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-100 w-fit px-1.5 rounded-sm mt-0.5">{user?.role}</p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            className="w-full justify-start text-red-500 hover:text-red-700 hover:bg-red-50/50 gap-3 h-12 px-4 rounded-xl border border-transparent hover:border-red-100"
            onClick={handleLogout}
          >
            <LogOut className="h-5 w-5" />
            <span className="text-sm font-black uppercase tracking-widest">Logout Session</span>
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-x-hidden overflow-y-auto relative p-4 md:p-12 lg:p-16">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
