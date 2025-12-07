import React from 'react';
import { BookOpen, LogOut, User, Users } from 'lucide-react';
import { UserProfile, DashboardTab } from '../types';

interface NavbarProps {
  profile: UserProfile | null;
  activeTab: DashboardTab;
  setActiveTab: (tab: DashboardTab) => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ profile, activeTab, setActiveTab, onLogout }) => {
  return (
    <nav className="bg-teal-700 text-white shadow-lg print:hidden sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo & School Name */}
          <div className="flex items-center space-x-3">
            <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm">
              <BookOpen size={24} className="text-teal-100" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-tight tracking-tight">Guardian Teacher</span>
              <span className="text-teal-200 text-xs font-medium uppercase tracking-wider">{profile?.school || 'Application'}</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <button 
              onClick={() => setActiveTab('list')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                activeTab === 'list' 
                  ? 'bg-teal-800 text-white shadow-inner' 
                  : 'text-teal-100 hover:bg-teal-600 hover:text-white'
              }`}
            >
              <Users size={18} />
              <span className="font-medium">Data Siswa</span>
            </button>
            <button 
              onClick={() => setActiveTab('input')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                activeTab === 'input' 
                  ? 'bg-teal-800 text-white shadow-inner' 
                  : 'text-teal-100 hover:bg-teal-600 hover:text-white'
              }`}
            >
              <User size={18} />
              <span className="font-medium">Input Baru</span>
            </button>
          </div>

          {/* User Profile & Logout */}
          <div className="flex items-center space-x-4">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold">{profile?.name}</p>
              <p className="text-xs text-teal-300">Wali Kelas</p>
            </div>
            <div className="h-8 w-px bg-teal-600 hidden sm:block"></div>
            <button 
              onClick={onLogout}
              className="bg-red-500/20 hover:bg-red-600 p-2.5 rounded-xl text-red-100 hover:text-white transition-all duration-200 group"
              title="Keluar"
            >
              <LogOut size={20} className="group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Tab Bar */}
      <div className="md:hidden grid grid-cols-2 border-t border-teal-600 bg-teal-800">
        <button 
          onClick={() => setActiveTab('list')}
          className={`flex justify-center items-center py-3 text-sm font-medium transition-colors ${
            activeTab === 'list' ? 'bg-teal-900 text-white' : 'text-teal-200'
          }`}
        >
          <Users size={16} className="mr-2" /> Data Siswa
        </button>
        <button 
          onClick={() => setActiveTab('input')}
          className={`flex justify-center items-center py-3 text-sm font-medium transition-colors ${
            activeTab === 'input' ? 'bg-teal-900 text-white' : 'text-teal-200'
          }`}
        >
          <User size={16} className="mr-2" /> Input Baru
        </button>
      </div>
    </nav>
  );
};