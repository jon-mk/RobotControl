
import React from 'react';
import { AppView } from '../types';

interface SidebarProps {
  activeView: AppView;
  onViewChange: (view: AppView) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange, isOpen, toggleSidebar }) => {
  // 重新定义的导航项顺序：移除 DASHBOARD，并将 MAP_DISPLAY 移至末尾
  const navItems = [
    { id: AppView.POINTS_MGMT, label: '点位管理', icon: 'fa-location-dot' },
    { id: AppView.PLANS_MGMT, label: '计划管理', icon: 'fa-calendar-check' },
    { id: AppView.WORK_ORDERS, label: '巡检任务', icon: 'fa-file-invoice' },
    { id: AppView.ALARM_LIST, label: '告警清单', icon: 'fa-triangle-exclamation' },
    { id: AppView.ROBOT_CONFIG, label: '机器人管理', icon: 'fa-gears' },
    { id: AppView.MAP_DISPLAY, label: '机器人监控中心', icon: 'fa-display' },
  ];

  return (
    <aside 
      className={`
        ${isOpen ? 'w-52' : 'w-16'} 
        h-full bg-white transition-all duration-300 flex flex-col z-20 shrink-0 border-r border-slate-100
      `}
    >
      <div className="flex-1 py-2 overflow-x-hidden">
        {/* Main Group Header */}
        <div 
          className={`px-4 py-3 flex items-center text-[#1890ff] cursor-pointer hover:bg-slate-50 transition-colors ${isOpen ? 'justify-between' : 'justify-center'}`}
        >
          <div className="flex items-center gap-2">
            <i className="fa-solid fa-microchip text-sm"></i>
            {isOpen && <span className="text-[13px] font-bold whitespace-nowrap">智能巡检管理</span>}
          </div>
          {isOpen && <i className="fa-solid fa-chevron-up text-[10px] opacity-60"></i>}
        </div>

        {/* Navigation Items */}
        <nav className="mt-1 space-y-0.5">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                title={!isOpen ? item.label : ''}
                className={`
                  w-full flex items-center transition-all text-[13px] relative
                  ${isOpen ? 'pl-6 pr-4 py-2.5' : 'justify-center py-3'}
                  ${isActive 
                    ? 'bg-[#e6f7ff] text-[#1890ff] font-medium' 
                    : 'text-slate-600 hover:text-[#1890ff] hover:bg-slate-50'}
                `}
              >
                {isActive && (
                   <div className="absolute right-0 top-0 bottom-0 w-1 bg-[#1890ff]"></div>
                )}
                <i className={`fa-solid ${item.icon} text-sm ${isOpen ? 'mr-3' : 'text-base'}`}></i>
                {isOpen && <span className="truncate whitespace-nowrap">{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer */}
      <div className={`p-3 border-t border-slate-50 flex items-center bg-white ${isOpen ? 'justify-between' : 'justify-center'}`}>
        {isOpen && <span className="text-[11px] text-slate-400 font-medium">7.0.0</span>}
        <button 
          onClick={toggleSidebar}
          className="text-slate-400 hover:text-slate-600 p-1.5 rounded hover:bg-slate-100 transition-all"
        >
          <i className={`fa-solid ${isOpen ? 'fa-bars-staggered' : 'fa-bars'} text-xs`}></i>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
