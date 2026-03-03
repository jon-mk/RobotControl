
import React from 'react';
import { AppView } from '../types';

interface HeaderProps {
  activeView: AppView;
  onToggleSidebar?: () => void;
}

const Header: React.FC<HeaderProps> = ({ activeView, onToggleSidebar }) => {
  return (
    <header className="h-12 bg-[#1E324E] flex items-center justify-between px-4 shrink-0 z-30 shadow-md">
      <div className="flex items-center h-full">
        {/* Toggle Button for Sidebar */}
        <button 
          onClick={onToggleSidebar}
          className="text-white/70 hover:text-white mr-4 transition-colors w-8 h-8 flex items-center justify-center rounded hover:bg-white/10"
        >
          <i className="fa-solid fa-bars"></i>
        </button>

        {/* Logo Section */}
        <div className="flex items-center gap-2 mr-10">
          <span className="text-white font-bold text-lg tracking-tight">Cloudwise</span>
          <span className="text-white/95 text-sm font-medium tracking-wide">X1 管控平台</span>
        </div>

        {/* Breadcrumb Nav */}
        <nav className="flex items-center gap-4 text-xs">
          <button className="text-white/80 hover:text-white transition-colors">
            <i className="fa-solid fa-house"></i>
          </button>
          <div className="flex items-center gap-1.5 text-white/80 cursor-pointer hover:text-white group">
            <span>所有产品</span>
            <i className="fa-solid fa-caret-down text-[10px] opacity-60 group-hover:opacity-100"></i>
          </div>
          <div className="h-3 w-[1px] bg-white/20 mx-1"></div>
          <span className="text-white font-medium">机器人巡检</span>
        </nav>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-5 text-white/80 text-sm">
          <button className="hover:text-white transition-colors">
            <i className="fa-solid fa-magnifying-glass text-xs"></i>
          </button>
          <div className="relative cursor-pointer hover:text-white group transition-colors">
            <i className="fa-solid fa-bell text-xs"></i>
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[9px] px-1 rounded-full border border-[#1E324E] scale-90 font-bold shadow-sm">16</span>
          </div>
          <span className="text-[12px] cursor-pointer hover:text-white transition-colors">云智慧集团</span>
          <div className="flex items-center gap-1.5 text-[12px] cursor-pointer hover:text-white group transition-colors">
            <span>简体中文</span>
            <i className="fa-solid fa-caret-down text-[10px] opacity-60 group-hover:opacity-100"></i>
          </div>
        </div>
        
        <div className="flex items-center gap-2 cursor-pointer text-white/90 hover:text-white group transition-colors">
          <span className="text-[12px] font-medium">Admin</span>
          <i className="fa-solid fa-caret-down text-[10px] text-white/50 group-hover:text-white transition-colors"></i>
        </div>
      </div>
    </header>
  );
};

export default Header;
