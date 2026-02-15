import React from 'react';
import { Sparkles, LogOut, User } from 'lucide-react';

const Sidebar = ({ navItems, currentPage, setCurrentPage, user, onLogout }) => {
  return (
    <aside className="w-72 bg-white/80 backdrop-blur-xl border-r border-slate-200/60 shadow-xl flex flex-col">
      {/* Header */}
      <div className="p-8 border-b border-slate-200/60">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
              WellnessHub
            </h1>
            <p className="text-xs text-slate-500 font-medium">Employee Wellness</p>
          </div>
        </div>
      </div>

      {/* User Profile */}
      {user && (
        <div className="px-6 py-4 border-b border-slate-200/60">
          <div className="flex items-center gap-3 bg-gradient-to-br from-blue-50 to-emerald-50 rounded-xl p-3 border border-blue-100">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center shadow-md">
              <User className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-slate-800 text-sm truncate">
                {user.name || 'User'}
              </p>
              <p className="text-xs text-slate-600 truncate">{user.email}</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`
                w-full flex items-center gap-3 px-4 py-3.5 rounded-xl
                transition-all duration-300 group relative overflow-hidden
                ${isActive 
                  ? 'bg-gradient-to-r from-emerald-400 to-blue-500 text-white shadow-lg shadow-emerald-500/25' 
                  : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                }
              `}
            >
              {isActive && (
                <div className="absolute inset-0 bg-white/20 animate-pulse" />
              )}
              <Icon className={`w-5 h-5 relative z-10 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-105'}`} />
              <span className={`font-medium relative z-10 ${isActive ? 'font-semibold' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-slate-200/60">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all duration-300 group"
        >
          <LogOut className="w-5 h-5 transition-transform duration-300 group-hover:scale-105" />
          <span className="font-medium">Logout</span>
        </button>
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-slate-200/60">
        <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-xl p-4 border border-emerald-100">
          <p className="text-sm font-semibold text-slate-800 mb-1">
            Need Help?
          </p>
          <p className="text-xs text-slate-600 mb-3">
            We're here 24/7 for you
          </p>
          <button className="w-full bg-gradient-to-r from-emerald-400 to-blue-500 text-white text-sm font-semibold py-2.5 rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105">
            Contact Support
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
