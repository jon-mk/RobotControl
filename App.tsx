
import React, { useState, useEffect } from 'react';
import { AppView, InspectionPoint, InspectionPlan, WorkOrder } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import InspectionPoints from './components/InspectionPoints';
import WorkOrders from './components/WorkOrders';
import PointEdit from './components/PointEdit';
import InspectionPlans from './components/InspectionPlans';
import PlanEdit from './components/PlanEdit';
import WorkOrderDetail from './components/WorkOrderDetail';
import AlarmList from './components/AlarmList';
import RobotConfig from './components/RobotConfig';
import MapDisplay from './components/MapDisplay';

const App: React.FC = () => {
  // 默认视图固定为 MAP_DISPLAY
  const [activeView, setActiveView] = useState<AppView>(AppView.MAP_DISPLAY);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentPoint, setCurrentPoint] = useState<InspectionPoint | null>(null);
  const [currentPlan, setCurrentPlan] = useState<InspectionPlan | null>(null);
  const [currentOrder, setCurrentOrder] = useState<WorkOrder | null>(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024 && isSidebarOpen) {
        setIsSidebarOpen(false);
      } else if (window.innerWidth >= 1280 && !isSidebarOpen) {
        setIsSidebarOpen(true);
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 监听全屏切换事件
  useEffect(() => {
    const handleToggleFullscreen = (e: any) => {
      if (e.detail !== undefined) {
        setIsFullscreen(e.detail);
      } else {
        setIsFullscreen(prev => !prev);
      }
    };
    window.addEventListener('app:toggle-fullscreen', handleToggleFullscreen);
    return () => window.removeEventListener('app:toggle-fullscreen', handleToggleFullscreen);
  }, []);

  const handleEditPoint = (point: InspectionPoint | null) => {
    setCurrentPoint(point);
    setActiveView(AppView.POINT_EDIT);
  };

  const handleEditPlan = (plan: InspectionPlan | null) => {
    setCurrentPlan(plan);
    setActiveView(AppView.PLAN_EDIT);
  };

  const handleViewOrderDetail = (order: WorkOrder) => {
    setCurrentOrder(order);
    setActiveView(AppView.WORK_ORDER_DETAIL);
  };

  const renderView = () => {
    switch (activeView) {
      case AppView.POINTS_MGMT:
        return <InspectionPoints onEdit={handleEditPoint} />;
      case AppView.POINT_EDIT:
        return (
          <PointEdit 
            point={currentPoint} 
            onBack={() => setActiveView(AppView.POINTS_MGMT)} 
          />
        );
      case AppView.PLANS_MGMT:
        return <InspectionPlans onEdit={handleEditPlan} />;
      case AppView.PLAN_EDIT:
        return (
          <PlanEdit 
            plan={currentPlan} 
            onBack={() => setActiveView(AppView.PLANS_MGMT)} 
          />
        );
      case AppView.WORK_ORDERS:
        return <WorkOrders onDetail={handleViewOrderDetail} />;
      case AppView.WORK_ORDER_DETAIL:
        return (
          <WorkOrderDetail 
            order={currentOrder} 
            onBack={() => setActiveView(AppView.WORK_ORDERS)} 
          />
        );
      case AppView.ALARM_LIST:
        return <AlarmList onNavigateToOrder={handleViewOrderDetail} />;
      case AppView.ROBOT_CONFIG:
        return <RobotConfig />;
      case AppView.MAP_DISPLAY:
        return <MapDisplay />;
      default:
        return <div className="flex items-center justify-center h-full text-slate-400 font-medium">请从左侧菜单选择模块</div>;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#f0f2f5] text-slate-900 overflow-hidden font-sans">
      {!isFullscreen && (
        <Header activeView={activeView} onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
      )}
      
      <div className="flex flex-1 overflow-hidden relative">
        {!isFullscreen && (
          <Sidebar 
            activeView={activeView} 
            onViewChange={setActiveView} 
            isOpen={isSidebarOpen} 
            toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
          />
        )}
        
        <main className={`flex-1 overflow-hidden relative ${isFullscreen ? 'z-50' : ''}`}>
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default App;
