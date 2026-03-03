
import React, { useState, useMemo, useEffect } from 'react';

// 机器人数据模型
interface InspectionPoint {
  id: string;
  name: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Skipped';
}

interface RobotUnit {
  id: string;
  name: string;
  status: '巡检中' | '避让中' | '已中断' | '待机' | '充电中' | '遥控中';
  battery: number;
  signal: number;
  missionProgress: number;
  lastUpdate: string;
  location: string;
  taskName: string;
  currentPoint?: string;
  inspectionPoints?: InspectionPoint[];
  telemetry: {
    latency: number;
    fps: number;
    temp: number;
    speed: number;
    load: number;
  };
}

const MiniSlamMap: React.FC<{ isActive: boolean; robotId: string; isLarge?: boolean }> = ({ isActive, robotId, isLarge }) => {
  return (
    <div className={`w-full h-full bg-white relative overflow-hidden flex items-center justify-center transition-all duration-700 ${isActive ? 'opacity-100' : 'opacity-40 grayscale'}`}>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] [background-size:20px_20px]"></div>
      <svg viewBox="0 0 400 300" className="w-full h-full p-4">
        <path d="M40,40 L360,40 L360,260 L40,260 Z" fill="none" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="4,4" />
        <path d="M100,100 L300,100 L300,200 L100,200 Z" fill="none" stroke="#cbd5e1" strokeWidth="1" />
        <rect x="150" y="140" width="40" height="20" fill="#94a3b8" opacity="0.5" />
        <rect x="220" y="60" width="10" height="60" fill="#94a3b8" opacity="0.5" />
        {[...Array(50)].map((_, i) => (
          <circle key={i} cx={50 + Math.random() * 300} cy={50 + Math.random() * 200} r="0.8" fill="#000" opacity="0.1" />
        ))}
      </svg>
      <div className="absolute top-[45%] left-[52%] flex flex-col items-center">
         <div className="w-3 h-4 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)] flex items-center justify-center" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', transform: 'rotate(25deg)' }}></div>
         {isActive && <div className="w-12 h-12 bg-blue-500/10 rounded-full absolute -top-4 animate-ping"></div>}
      </div>
      {/* <div className="absolute bottom-2 left-3 font-mono text-[8px] text-slate-400 uppercase tracking-tighter">
        SLAM_MAP_LITE_{robotId.split('-').pop()}
      </div> */}
    </div>
  );
};

const RobotCard: React.FC<{ 
  robot: RobotUnit; 
  isSelected: boolean; 
  onSelect: (id: string, canSelect: boolean) => void; 
  onControl: (e: React.MouseEvent, id: string) => void;
}> = ({ robot, isSelected, onSelect, onControl }) => {
  const [viewMode, setViewMode] = useState<'MAP' | 'FPV'>('MAP');
  const isAlarm = robot.status === '已中断';
  const isActive = ['巡检中', '遥控中', '避让中'].includes(robot.status);
  const canSelect = isActive || isAlarm;

  return (
    <div 
      onClick={() => onSelect(robot.id, canSelect)}
      className={`
        relative group cursor-pointer transition-all duration-500 rounded-[2rem] overflow-hidden border-2
        ${isSelected ? 'border-blue-500 ring-4 ring-blue-500/10 bg-slate-900 shadow-2xl scale-[1.02]' : 'border-white/5 bg-slate-900/40 hover:bg-slate-900 hover:border-white/10'}
        ${isAlarm ? 'ring-4 ring-red-500/20 border-red-500/50' : ''}
        ${!canSelect ? 'opacity-70 grayscale-[0.5]' : ''}
      `}
    >
      <div className="aspect-[16/10] relative overflow-hidden bg-white group/image">
        {viewMode === 'MAP' ? (
          <MiniSlamMap isActive={isActive} robotId={robot.id} />
        ) : (
          <img 
            src={`https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800&sig=${robot.id}`}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none"></div>

        {/* 位置标签 - 移动到左下角避免遮挡勾选框 */}
        <div className="absolute bottom-3 left-3 z-20 px-2 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 flex items-center gap-1.5">
          <i className="fa-solid fa-location-dot text-[10px] text-blue-400"></i>
          <span className="text-[9px] font-bold text-white/90 tracking-wide">{robot.location}</span>
        </div>
        
        {/* 视角切换按钮 */}
        <button
            onClick={(e) => { e.stopPropagation(); setViewMode(prev => prev === 'MAP' ? 'FPV' : 'MAP'); }}
            className="absolute bottom-3 right-3 z-20 px-3 py-1.5 rounded-lg bg-black/40 backdrop-blur-md border border-white/10 flex items-center gap-2 text-white hover:bg-blue-600 hover:border-blue-500 transition-all opacity-0 group-hover/image:opacity-100 translate-y-2 group-hover/image:translate-y-0 duration-300"
        >
            <i className={`fa-solid ${viewMode === 'MAP' ? 'fa-video' : 'fa-map'} text-[10px]`}></i>
            <span className="text-[9px] font-black uppercase tracking-widest">{viewMode === 'MAP' ? 'FPV' : 'MAP'}</span>
        </button>

        {canSelect && (
          <div className={`absolute top-5 left-5 w-5 h-5 rounded-lg border flex items-center justify-center transition-all ${isSelected ? 'bg-blue-600 border-blue-400' : 'bg-black/20 border-white/20'}`}>
            {isSelected && <i className="fa-solid fa-check text-[9px] text-white"></i>}
          </div>
        )}
        <div className={`absolute top-5 right-5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-2 ${
          isAlarm ? 'bg-red-500 text-white shadow-lg shadow-red-500/30' : 
          isActive ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' :
          'bg-slate-800 text-slate-400'
        }`}>
          <div className={`w-1 h-1 rounded-full ${isAlarm ? 'bg-white animate-ping' : 'bg-current'}`}></div>
          {robot.status}
        </div>
      </div>
      <div className="p-7 space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-base font-black text-white leading-tight group-hover:text-blue-400 transition-colors">{robot.name}</h3>
            <span className="text-[10px] text-slate-500 font-mono uppercase tracking-tighter mt-1 block">{robot.id}</span>
          </div>
          <div className="flex flex-col items-end gap-1">
             <div className="flex items-center gap-1.5 text-xs font-black text-slate-300">
                <i className={`fa-solid fa-battery-${robot.battery > 50 ? 'three-quarters' : 'quarter'} ${robot.battery < 20 ? 'text-red-500' : 'text-emerald-500'}`}></i>
                {robot.battery}%
             </div>
             <div className="flex gap-0.5 items-end h-2">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className={`w-0.5 rounded-full ${i < robot.signal ? 'bg-blue-500' : 'bg-slate-800'}`} style={{ height: `${(i + 1) * 20}%` }}></div>
                ))}
             </div>
          </div>
        </div>
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2 bg-white/5 px-2 py-1 rounded-lg border border-white/5">
             <i className="fa-regular fa-calendar-check text-[10px] text-slate-500"></i>
             <span className="text-[10px] text-slate-400 font-medium">{robot.taskName}</span>
          </div>
          <button 
            onClick={(e) => onControl(e, robot.id)}
            className="w-10 h-10 rounded-2xl bg-white/5 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-all text-slate-400 shadow-sm"
          >
            <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

// 多窗监控模式下的单个监控单元
const MonitorUnit: React.FC<{ robot: RobotUnit; displayContent: 'MAP' | 'VIDEO' | 'BOTH' }> = ({ robot, displayContent }) => {
  const [internalMainView, setInternalMainView] = useState<'FPV' | 'MAP'>('MAP');
  const [cameraMode, setCameraMode] = useState<'VIS' | 'IR'>('VIS');
  const isActive = ['巡检中', '遥控中', '避让中'].includes(robot.status);

  const mainView = displayContent === 'MAP' ? 'MAP' : (displayContent === 'VIDEO' ? 'FPV' : internalMainView);
  const showPip = displayContent === 'BOTH';

  const toggleView = () => setInternalMainView(prev => prev === 'FPV' ? 'MAP' : 'FPV');

  return (
    <div className="relative aspect-video bg-black rounded-2xl border border-white/10 overflow-hidden shadow-2xl group">
      <div className="w-full h-full">
        {mainView === 'FPV' ? (
          <img 
            src={cameraMode === 'VIS' 
              ? `https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200&sig=${robot.id}`
              : `https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200&sig=${robot.id}`
            } 
            className={`w-full h-full object-cover transition-all duration-500 ${cameraMode === 'IR' ? 'opacity-80 sepia-[0.5] hue-rotate-[180deg] brightness-[1.2]' : 'opacity-60'}`} 
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full bg-white">
            <MiniSlamMap isActive={isActive} robotId={robot.id} isLarge={true} />
          </div>
        )}
      </div>

      <div className="absolute top-3 left-3 flex items-center gap-2 z-30">
        <div className="bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 flex items-center gap-2">
           <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-500 animate-pulse' : 'bg-slate-500'}`}></div>
           <span className="text-[10px] font-black text-white">{robot.name}</span>
        </div>
        <div className="bg-black/50 backdrop-blur-md px-1.5 py-0.5 rounded-md border border-white/5 text-[8px] font-mono text-slate-400">
          {mainView === 'FPV' ? 'FPV' : 'SLAM'}
        </div>
      </div>

      {/* 双光切换器 - 仅在 FPV 模式下显示 */}
      {mainView === 'FPV' && (
        <div className="absolute top-12 left-3 flex bg-black/40 backdrop-blur-md p-0.5 rounded-lg border border-white/10 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
          {[
            { id: 'VIS', icon: 'fa-sun' },
            { id: 'IR', icon: 'fa-temperature-high' }
          ].map(mode => (
            <button
              key={mode.id}
              onClick={(e) => { e.stopPropagation(); setCameraMode(mode.id as 'VIS' | 'IR'); }}
              className={`w-6 h-6 rounded-md flex items-center justify-center transition-all ${cameraMode === mode.id ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-white'}`}
            >
              <i className={`fa-solid ${mode.icon} text-[8px]`}></i>
            </button>
          ))}
        </div>
      )}

      {showPip && (
      <div 
        onClick={toggleView}
        className="absolute bottom-2 right-2 w-24 md:w-32 aspect-video bg-black rounded-lg border border-white/20 shadow-2xl overflow-hidden cursor-pointer hover:scale-105 hover:border-blue-500 transition-all z-20 group/pip"
      >
        <div className="w-full h-full pointer-events-none">
          {mainView === 'MAP' ? (
            <img 
              src={cameraMode === 'VIS' 
                ? `https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=400&sig=${robot.id}`
                : `https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400&sig=${robot.id}`
              } 
              className={`w-full h-full object-cover opacity-40 ${cameraMode === 'IR' ? 'sepia-[0.5] hue-rotate-[180deg]' : ''}`} 
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-full h-full scale-[0.4] origin-center">
               <MiniSlamMap isActive={isActive} robotId={robot.id} />
            </div>
          )}
        </div>
        <div className="absolute inset-0 bg-blue-600/0 group-hover/pip:bg-blue-600/10 flex items-center justify-center transition-colors">
          <div className="bg-black/60 backdrop-blur-md p-1.5 rounded-lg opacity-0 group-hover/pip:opacity-100 transition-opacity">
             <i className="fa-solid fa-right-left text-white text-[10px]"></i>
          </div>
        </div>
        <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-black/60 backdrop-blur-md rounded text-[7px] font-black text-white/70 uppercase tracking-widest">
           {mainView === 'MAP' ? 'FPV' : '地图'}
        </div>
      </div>
      )}

      {robot.status === '已中断' && (
        <div className="absolute inset-0 bg-red-950/20 flex items-center justify-center pointer-events-none z-10">
           <div className="px-6 py-3 bg-red-600/90 backdrop-blur-md border border-red-400 rounded-2xl text-white text-xs font-black uppercase tracking-[0.2em] shadow-2xl animate-pulse">
             链路中断
           </div>
        </div>
      )}
    </div>
  );
};

const MapDisplay: React.FC = () => {
  const [layoutMode, setLayoutMode] = useState<1 | 4 | 9 | 16>(4);
  const [fleet] = useState<RobotUnit[]>([
    { 
      id: 'CLOUD-X1-P01', 
      name: '守卫-Alpha', 
      status: '巡检中', 
      battery: 82, 
      signal: 5, 
      missionProgress: 65, 
      lastUpdate: '10:15:22', 
      location: '主控库房', 
      taskName: '早班例行巡检', 
      currentPoint: '机房入口',
      inspectionPoints: [
        { id: 'P1', name: '大门岗亭', status: 'Completed' },
        { id: 'P2', name: 'A区走廊', status: 'Completed' },
        { id: 'P3', name: '机房入口', status: 'In Progress' },
        { id: 'P4', name: 'B区仓库', status: 'Pending' },
        { id: 'P5', name: '后门通道', status: 'Pending' }
      ],
      telemetry: { latency: 12, fps: 30, temp: 38, speed: 1.2, load: 24 } 
    },
    { 
      id: 'CLOUD-X1-P02', 
      name: '守卫-Beta', 
      status: '遥控中', 
      battery: 65, 
      signal: 4, 
      missionProgress: 20, 
      lastUpdate: '10:15:21', 
      location: '核心走廊', 
      taskName: '临时安保任务', 
      currentPoint: '核心走廊A段',
      inspectionPoints: [
        { id: 'P1', name: '核心走廊A段', status: 'In Progress' },
        { id: 'P2', name: '核心走廊B段', status: 'Pending' },
        { id: 'P3', name: '核心走廊C段', status: 'Pending' }
      ],
      telemetry: { latency: 18, fps: 28, temp: 42, speed: 0.8, load: 45 } 
    },
    { id: 'CLOUD-X1-P03', name: '全能-Zeta', status: '待机', battery: 98, signal: 5, missionProgress: 0, lastUpdate: '10:10:00', location: '1号门岗', taskName: '待命状态', telemetry: { latency: 0, fps: 0, temp: 31, speed: 0, load: 5 } },
    { id: 'CLOUD-X1-P04', name: '全能-Gamma', status: '已中断', battery: 12, signal: 1, missionProgress: 45, lastUpdate: '09:45:10', location: 'B区走道', taskName: '设备维护检测', telemetry: { latency: 450, fps: 0, temp: 35, speed: 0, load: 12 } },
    { id: 'CLOUD-X1-P05', name: '勘探-Delta', status: '充电中', battery: 45, signal: 5, missionProgress: 0, lastUpdate: '10:14:55', location: '充电位02', taskName: '自动回充', telemetry: { latency: 5, fps: 0, temp: 33, speed: 0, load: 8 } },
    { id: 'CLOUD-X1-P06', name: '守卫-Epsilon', status: '巡检中', battery: 77, signal: 3, missionProgress: 88, lastUpdate: '10:15:15', location: '屋顶平台', taskName: '环境监测任务', telemetry: { latency: 25, fps: 24, temp: 45, speed: 1.5, load: 32 } },
    { id: 'CLOUD-X1-P07', name: '全能-Eta', status: '待机', battery: 88, signal: 5, missionProgress: 0, lastUpdate: '10:12:00', location: '备件仓库', taskName: '待命状态', telemetry: { latency: 8, fps: 0, temp: 34, speed: 0, load: 10 } },
    { id: 'CLOUD-X1-P08', name: '勘探-Theta', status: '避让中', battery: 52, signal: 2, missionProgress: 35, lastUpdate: '10:15:05', location: '5楼平台', taskName: '高空设施巡检', telemetry: { latency: 45, fps: 15, temp: 48, speed: 0.2, load: 55 } },
  ]);

  const [viewMode, setViewMode] = useState<'WALL' | 'MONITOR' | 'CONTROL'>('WALL');
  const [displayContent, setDisplayContent] = useState<'MAP' | 'VIDEO' | 'BOTH'>('BOTH');
  const [baselineView, setBaselineView] = useState<'ROBOT' | 'PLAN' | 'AREA'>('ROBOT');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [activeRobotId, setActiveRobotId] = useState<string | null>(null);
  const [isAppFullscreen, setIsAppFullscreen] = useState(false);

  const toggleAppFullscreen = () => {
    const next = !isAppFullscreen;
    setIsAppFullscreen(next);
    window.dispatchEvent(new CustomEvent('app:toggle-fullscreen', { detail: next }));
  };

  const stats = useMemo(() => ({
    total: fleet.length,
    active: fleet.filter(r => ['巡检中', '遥控中', '避让中'].includes(r.status)).length,
    alarm: fleet.filter(r => r.status === '已中断').length,
  }), [fleet]);

  const activeRobot = useMemo(() => fleet.find(r => r.id === activeRobotId), [fleet, activeRobotId]);

  const toggleSelect = (id: string, canSelect: boolean) => {
    if (!canSelect) return;
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedIds(next);
  };

  const handleEnterControl = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setActiveRobotId(id);
    setViewMode('CONTROL');
  };

  const SingleControlView: React.FC<{ robot: RobotUnit }> = ({ robot }) => {
    const [mainView, setMainView] = useState<'FPV' | 'MAP'>('MAP');
    const [controlAuth, setControlAuth] = useState<'IDLE' | 'REQUESTING' | 'GRANTED'>('IDLE');
    const [isRightPanelOpen, setIsRightPanelOpen] = useState(false);
    const [isTelemetryOpen, setIsTelemetryOpen] = useState(true);
    const [movementMode, setMovementMode] = useState<'WALK' | 'OBSTACLE'>('WALK');
    const [posture, setPosture] = useState<'STAND' | 'CROUCH'>('STAND');
    const [cameraMode, setCameraMode] = useState<'VIS' | 'IR'>('VIS');
    const [activeKeys, setActiveKeys] = useState<Set<string>>(new Set());
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
    const [showHelpTooltip, setShowHelpTooltip] = useState(false);

    useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (controlAuth !== 'GRANTED') return;
        const key = e.key.toUpperCase();
        if (['W', 'A', 'S', 'D', ' '].includes(key)) {
          setActiveKeys(prev => new Set(prev).add(key));
        }
      };
      const handleKeyUp = (e: KeyboardEvent) => {
        const key = e.key.toUpperCase();
        if (['W', 'A', 'S', 'D', ' '].includes(key)) {
          setActiveKeys(prev => {
            const next = new Set(prev);
            next.delete(key);
            return next;
          });
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      window.addEventListener('keyup', handleKeyUp);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('keyup', handleKeyUp);
      };
    }, [controlAuth]);
    
    // 侧边栏搜索与切换逻辑
    const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'ALARM' | 'STANDBY'>('ALL');

    const filteredFleet = useMemo(() => {
        return fleet.filter(r => {
            const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) || r.id.toLowerCase().includes(searchQuery.toLowerCase());
            let matchesStatus = true;
            if (statusFilter === 'ACTIVE') matchesStatus = ['巡检中', '遥控中', '避让中'].includes(r.status);
            else if (statusFilter === 'ALARM') matchesStatus = r.status === '已中断';
            else if (statusFilter === 'STANDBY') matchesStatus = r.status === '待机' || r.status === '充电中';
            
            return matchesSearch && matchesStatus;
        });
    }, [searchQuery, statusFilter]);

    const handleSwapView = () => {
      setMainView(prev => prev === 'FPV' ? 'MAP' : 'FPV');
    };

    const handleRequestControl = () => {
      setControlAuth('REQUESTING');
      setTimeout(() => {
        setControlAuth('GRANTED');
        setIsRightPanelOpen(true);
      }, 1500);
    };

    const handleReleaseControl = () => {
      setControlAuth('NONE');
      setIsRightPanelOpen(false);
    };

    return (
      <div className="flex-1 flex flex-col overflow-hidden animate-in fade-in duration-500 bg-[#020617] relative">
         {/* Keyboard Layout Tooltip - Fixed Position */}
         {showHelpTooltip && (
            <div className="fixed top-[130px] right-[40px] w-max bg-[#333333] border border-white/10 rounded-xl p-8 shadow-2xl z-[100] animate-in fade-in zoom-in-95 duration-200 flex gap-12 pointer-events-none">
               {/* Left Side: Keyboard */}
               <div className="flex-1">
                  <h5 className="text-sm font-bold text-white mb-4">快捷键说明</h5>
                  <div className="flex flex-col gap-1.5 select-none">
                  {/* Row 1: Numbers */}
                  <div className="flex gap-1.5">
                     {[...Array(13)].map((_, i) => (
                        <div key={i} className="w-10 h-10 rounded bg-[#555555] border border-white/20"></div>
                     ))}
                     <div className="flex-1 h-10 rounded bg-[#555555] border border-white/20"></div>
                  </div>
                  {/* Row 2: QWERTY */}
                  <div className="flex gap-1.5">
                     <div className="w-14 h-10 rounded bg-[#555555] border border-white/20"></div>
                     <div className="w-10 h-10 rounded bg-[#555555] border border-white/20"></div>
                     <div className="w-10 h-10 rounded bg-[#2563eb] border border-blue-400 flex flex-col items-center justify-center shadow-[0_0_10px_rgba(37,99,235,0.4)]">
                        <span className="text-white font-bold text-xs leading-none">W</span>
                        <span className="text-[9px] text-white/90 scale-90 mt-0.5">前进</span>
                     </div>
                     {[...Array(10)].map((_, i) => (
                        <div key={i} className="w-10 h-10 rounded bg-[#555555] border border-white/20"></div>
                     ))}
                     <div className="flex-1 h-10 rounded bg-[#555555] border border-white/20"></div>
                  </div>
                  {/* Row 3: ASDF */}
                  <div className="flex gap-1.5">
                     <div className="w-16 h-10 rounded bg-[#555555] border border-white/20"></div>
                     <div className="w-10 h-10 rounded bg-[#2563eb] border border-blue-400 flex flex-col items-center justify-center shadow-[0_0_10px_rgba(37,99,235,0.4)]">
                        <span className="text-white font-bold text-xs leading-none">A</span>
                        <span className="text-[9px] text-white/90 scale-90 mt-0.5">左转</span>
                     </div>
                     <div className="w-10 h-10 rounded bg-[#2563eb] border border-blue-400 flex flex-col items-center justify-center shadow-[0_0_10px_rgba(37,99,235,0.4)]">
                        <span className="text-white font-bold text-xs leading-none">S</span>
                        <span className="text-[9px] text-white/90 scale-90 mt-0.5">后退</span>
                     </div>
                     <div className="w-10 h-10 rounded bg-[#2563eb] border border-blue-400 flex flex-col items-center justify-center shadow-[0_0_10px_rgba(37,99,235,0.4)]">
                        <span className="text-white font-bold text-xs leading-none">D</span>
                        <span className="text-[9px] text-white/90 scale-90 mt-0.5">右转</span>
                     </div>
                     {[...Array(8)].map((_, i) => (
                        <div key={i} className="w-10 h-10 rounded bg-[#555555] border border-white/20"></div>
                     ))}
                     <div className="flex-1 h-10 rounded bg-[#555555] border border-white/20"></div>
                  </div>
                  {/* Row 4: ZXCV */}
                  <div className="flex gap-1.5">
                     <div className="w-20 h-10 rounded bg-[#555555] border border-white/20"></div>
                     {[...Array(10)].map((_, i) => (
                        <div key={i} className="w-10 h-10 rounded bg-[#555555] border border-white/20"></div>
                     ))}
                     <div className="flex-1 h-10 rounded bg-[#555555] border border-white/20"></div>
                  </div>
                  {/* Row 5: Space & Arrows */}
                  <div className="flex gap-1.5">
                     <div className="w-12 h-10 rounded bg-[#555555] border border-white/20"></div>
                     <div className="w-10 h-10 rounded bg-[#555555] border border-white/20"></div>
                     <div className="w-12 h-10 rounded bg-[#555555] border border-white/20"></div>
                     <div className="w-64 h-10 rounded bg-[#991b1b] border border-red-500 flex flex-col items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.4)]">
                        <span className="text-white font-bold text-xs leading-none">Space</span>
                        <span className="text-[9px] text-white/90 scale-90 mt-0.5">急停</span>
                     </div>
                     <div className="w-10 h-10 rounded bg-[#555555] border border-white/20"></div>
                     <div className="w-10 h-10 rounded bg-[#555555] border border-white/20"></div>
                     
                     {/* Arrow Keys */}
                     <div className="flex gap-1.5 ml-auto">
                        <div className="w-10 h-10 rounded bg-[#0f766e] border border-teal-500 flex flex-col items-center justify-center shadow-[0_0_10px_rgba(20,184,166,0.4)]">
                           <i className="fa-solid fa-caret-left text-white text-xs"></i>
                           <span className="text-[7px] text-white/90 scale-75 mt-0.5 whitespace-nowrap">云台向左</span>
                        </div>
                        <div className="flex flex-col gap-1">
                           <div className="w-10 h-[18px] rounded bg-[#0f766e] border border-teal-500 flex flex-col items-center justify-center shadow-[0_0_10px_rgba(20,184,166,0.4)]">
                              <span className="text-[7px] text-white/90 scale-75 whitespace-nowrap">云台向上</span>
                           </div>
                           <div className="w-10 h-[18px] rounded bg-[#0f766e] border border-teal-500 flex flex-col items-center justify-center shadow-[0_0_10px_rgba(20,184,166,0.4)]">
                              <span className="text-[7px] text-white/90 scale-75 whitespace-nowrap">云台向下</span>
                           </div>
                        </div>
                        <div className="w-10 h-10 rounded bg-[#0f766e] border border-teal-500 flex flex-col items-center justify-center shadow-[0_0_10px_rgba(20,184,166,0.4)]">
                           <i className="fa-solid fa-caret-right text-white text-xs"></i>
                           <span className="text-[7px] text-white/90 scale-75 mt-0.5 whitespace-nowrap">云台向右</span>
                        </div>
                     </div>
                  </div>
                  </div>
               </div>

               {/* Right Side: Mouse Instructions */}
               <div className="w-[320px] flex flex-col">
                  <h5 className="text-sm font-bold text-white mb-4">在直播画面内鼠标可进行如下操作</h5>
                  
                  <div className="bg-[#262626] p-6 rounded border border-white/5 flex items-center gap-4">
                     <div className="w-14 h-14 bg-[#888888] rounded-full border-2 border-[#aaaaaa] relative flex justify-center overflow-hidden shrink-0">
                        <div className="absolute top-0 w-full h-1/2 border-b-2 border-[#aaaaaa]"></div>
                        <div className="absolute top-0 bottom-0 w-0.5 bg-[#aaaaaa]"></div>
                        <div className="w-2.5 h-4 bg-white rounded-full mt-1.5 z-10 shadow-sm"></div>
                     </div>
                     <div className="flex items-center gap-2">
                        <span className="text-white text-xs font-bold">•</span>
                        <span className="text-xs text-white/90 font-medium tracking-wide">鼠标中键滑动滚轮进行变焦</span>
                     </div>
                  </div>

                  <div className="flex-1 bg-[#262626] mt-4 rounded border border-white/5"></div>
               </div>
            </div>
         )}
         
        {/* 顶部导航栏 - 统一风格 (全宽) */}
        <div className="px-8 py-4 bg-slate-900/80 backdrop-blur-xl border-b border-white/10 flex items-center justify-between shrink-0 z-40 shadow-2xl relative">
           <div className="flex items-center gap-6">
             <button 
               onClick={() => setViewMode('WALL')} 
               className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all text-white border border-white/5"
               title="返回集群视图"
             >
                <i className="fa-solid fa-arrow-left text-xs"></i>
             </button>
             <div className="flex items-center gap-4">
                <div>
                   <div className="flex items-center gap-3">
                      <h3 className="text-base font-black tracking-tight text-white">{robot.name}</h3>
                      <span className={`text-[9px] px-2 py-0.5 rounded-lg font-black uppercase ${controlAuth === 'GRANTED' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'}`}>
                         {controlAuth === 'GRANTED' ? 'CONTROL_ACTIVE' : 'MONITORING'}
                      </span>
                   </div>
                   <div className="text-[10px] text-slate-500 font-mono mt-0.5 tracking-tighter uppercase">{robot.id} • HUBEI_MOBILE_DATA_CENTER</div>
                </div>
             </div>
           </div>

           <div className="flex items-center gap-4">

             <button 
               onClick={toggleAppFullscreen}
               className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all text-[11px] font-black uppercase tracking-widest shadow-2xl ${isAppFullscreen ? 'bg-blue-600 border-blue-400 text-white' : 'bg-black/40 backdrop-blur-2xl border-white/10 text-white/70 hover:text-white hover:bg-white/10'}`}
             >
               <i className={`fa-solid ${isAppFullscreen ? 'fa-compress' : 'fa-expand'}`}></i>
               <span>{isAppFullscreen ? '退出全屏' : '全屏模式'}</span>
             </button>
           </div>
        </div>

        <div className="flex-1 flex overflow-hidden relative">
            {/* 智能检索导航中心 (优化后的侧边栏) */}
            <div className={`h-full bg-slate-900/60 backdrop-blur-3xl border-r border-white/5 flex flex-col transition-all duration-500 ease-in-out z-30 relative shadow-[10px_0_30px_rgba(0,0,0,0.3)] ${isSidebarExpanded ? 'w-[320px]' : 'w-20'}`}>
               {/* 顶部标题 & 展开手柄 */}
               <div className={`px-4 py-8 flex items-center shrink-0 ${isSidebarExpanded ? 'justify-between' : 'justify-center'}`}>
                  {isSidebarExpanded && (
                    <div className="animate-in fade-in duration-300">
                      <h4 className="text-[12px] font-black text-white/90 uppercase tracking-[0.1em]">机器人切换中心</h4>
                      <p className="text-[9px] text-slate-500 font-mono mt-0.5">Total: {fleet.length} Units</p>
                    </div>
                  )}
                  <button 
                    onClick={() => setIsSidebarExpanded(!isSidebarExpanded)}
                    className={`w-10 h-10 rounded-2xl bg-white/5 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-all ${isSidebarExpanded ? 'rotate-0' : 'rotate-180'}`}
                  >
                    <i className={`fa-solid ${isSidebarExpanded ? 'fa-angles-left' : 'fa-magnifying-glass'} text-xs`}></i>
                  </button>
               </div>

               {/* 搜索与过滤区 (仅展开时显示) */}
               {isSidebarExpanded && (
                 <div className="px-6 space-y-5 mb-4 animate-in fade-in slide-in-from-left-4 duration-400">
                    <div className="relative">
                       <input 
                         type="text" 
                         value={searchQuery}
                         onChange={(e) => setSearchQuery(e.target.value)}
                         placeholder="搜索机器人名/ID..."
                         className="w-full bg-black/40 border border-white/10 rounded-2xl py-3 pl-10 pr-4 text-[11px] text-white focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-600"
                       />
                       <i className="fa-solid fa-search absolute left-4 top-3.5 text-slate-600 text-[10px]"></i>
                    </div>
                    <div className="flex flex-wrap gap-2">
                       {[
                         { label: '全部', value: 'ALL' },
                         { label: '运行', value: 'ACTIVE' },
                         { label: '故障', value: 'ALARM' },
                         { label: '就绪', value: 'STANDBY' }
                       ].map(chip => (
                         <button 
                           key={chip.value}
                           onClick={() => setStatusFilter(chip.value as any)}
                           className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${statusFilter === chip.value ? 'bg-blue-600 text-white' : 'bg-white/5 text-slate-500 hover:text-slate-300'}`}
                         >
                           {chip.label}
                         </button>
                       ))}
                    </div>
                 </div>
               )}

               {/* 机器人列表滚动区 */}
               <div className="flex-1 overflow-y-auto scrollbar-thin px-3 space-y-2 pb-10">
                  {filteredFleet.length > 0 ? filteredFleet.map(r => {
                      const isSelected = r.id === robot.id;
                      const isActive = ['巡检中', '遥控中', '避让中'].includes(r.status);
                      const isAlarm = r.status === '已中断';

                      return (
                        <button 
                          key={r.id}
                          onClick={() => { setActiveRobotId(r.id); setControlAuth('IDLE'); }}
                          className={`
                            w-full rounded-2xl transition-all duration-300 group relative flex items-center overflow-hidden border
                            ${isSidebarExpanded ? 'p-3 gap-4' : 'h-14 justify-center'}
                            ${isSelected 
                                ? 'bg-blue-600/20 border-blue-500/50 shadow-[0_4px_15px_rgba(59,130,246,0.15)]' 
                                : 'bg-white/5 border-transparent hover:bg-white/10 hover:border-white/10'}
                          `}
                        >
                            {/* 状态图标 */}
                            <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all ${isSelected ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-500 group-hover:text-slate-300'}`}>
                               <i className={`fa-solid ${isAlarm ? 'fa-triangle-exclamation' : 'fa-robot'} text-xs ${isActive ? 'animate-pulse' : ''}`}></i>
                               {/* 极简态下的状态小点 */}
                               {!isSidebarExpanded && (
                                 <div className={`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-[#0f172a] ${isActive ? 'bg-emerald-500' : isAlarm ? 'bg-red-500' : 'bg-slate-500'}`}></div>
                               )}
                            </div>
                            
                            {/* 详情内容 */}
                            {isSidebarExpanded && (
                               <div className="flex-1 text-left min-w-0">
                                  <div className="flex justify-between items-center mb-0.5">
                                     <span className={`text-[11px] font-black truncate leading-none ${isSelected ? 'text-white' : 'text-slate-300'}`}>{r.name}</span>
                                     <span className={`text-[9px] font-mono leading-none ${isAlarm ? 'text-red-500' : 'text-slate-500'}`}>{r.battery}%</span>
                                  </div>
                                  <div className="flex items-center justify-between mt-1">
                                     <div className="flex items-center gap-1.5">
                                        <div className={`w-1 h-1 rounded-full ${isActive ? 'bg-emerald-500 shadow-[0_0_5px_#10b981]' : isAlarm ? 'bg-red-500' : 'bg-slate-600'}`}></div>
                                        <span className="text-[8px] text-slate-500 uppercase tracking-tighter font-bold">{r.status}</span>
                                     </div>
                                     <div className="w-16 h-1 bg-white/5 rounded-full overflow-hidden">
                                        <div className={`h-full transition-all duration-700 ${isSelected ? 'bg-white/40' : 'bg-blue-500/40'}`} style={{ width: `${r.battery}%` }}></div>
                                     </div>
                                  </div>
                               </div>
                            )}

                            {/* 选中态高亮条 */}
                            {!isSidebarExpanded && isSelected && (
                               <div className="absolute right-0 top-2 bottom-2 w-0.5 bg-blue-500 rounded-l-full"></div>
                            )}
                        </button>
                      );
                  }) : (
                     isSidebarExpanded && (
                       <div className="flex flex-col items-center justify-center py-20 opacity-30">
                          <i className="fa-solid fa-ghost text-2xl mb-2"></i>
                          <span className="text-[10px] uppercase font-black tracking-widest">No Units Found</span>
                       </div>
                     )
                  )}
               </div>
            </div>

            {/* 中央主显示区 */}
            <div className="flex-1 min-w-0 flex flex-col relative overflow-hidden bg-black">
                {/* 监控画布 */}
                <div className="flex-1 relative overflow-hidden bg-[#0a0f1d]">
              
              {/* 左侧悬浮遥测数据面板 */}
              <div className={`absolute top-4 left-4 z-40 transition-all duration-300 flex flex-col gap-2 ${isTelemetryOpen ? 'w-64' : 'w-auto'}`}>
                 {/* Camera Mode Toggle - Placed above telemetry panel */}
                 <div className="flex gap-1 self-start animate-in fade-in slide-in-from-top-2 duration-500">
                    <button 
                       onClick={(e) => { e.stopPropagation(); setCameraMode('VIS'); }}
                       className={`px-3 py-1.5 rounded-lg text-[10px] font-black border backdrop-blur-md transition-all ${cameraMode === 'VIS' ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20' : 'bg-slate-900/80 border-white/10 text-slate-400 hover:text-white hover:bg-slate-800'}`}
                    >
                       VISIBLE
                    </button>
                    <button 
                       onClick={(e) => { e.stopPropagation(); setCameraMode('IR'); }}
                       className={`px-3 py-1.5 rounded-lg text-[10px] font-black border backdrop-blur-md transition-all ${cameraMode === 'IR' ? 'bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-500/20' : 'bg-slate-900/80 border-white/10 text-slate-400 hover:text-white hover:bg-slate-800'}`}
                    >
                       INFRARED
                    </button>
                 </div>

                 <div className="bg-slate-900/90 backdrop-blur-md border border-white/10 rounded-lg overflow-hidden shadow-lg">
                    {/* Header */}
                    <div
                      className="flex items-center justify-between px-4 py-3 bg-white/5 cursor-pointer hover:bg-white/10 transition-colors"
                      onClick={() => setIsTelemetryOpen(!isTelemetryOpen)}
                    >
                       <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                          {isTelemetryOpen ? '实时遥测数据' : <i className="fa-solid fa-chart-line text-blue-400"></i>}
                       </h3>
                       <i className={`fa-solid fa-chevron-${isTelemetryOpen ? 'up' : 'down'} text-[10px] text-slate-400`}></i>
                    </div>

                    {/* Content */}
                    {isTelemetryOpen && (
                       <div className="p-3 space-y-4 max-h-[calc(100vh-300px)] overflow-y-auto scrollbar-thin">
                          {/* Robot Status */}
                          <div>
                             <div className="flex items-center gap-2 mb-2 px-1">
                                <div className="w-1 h-3 bg-blue-500 rounded-full"></div>
                                <span className="text-[10px] font-bold text-blue-400">机器人状态</span>
                             </div>
                             <div className="grid grid-cols-2 gap-2">
                                <div className="bg-slate-800/40 p-2 rounded border border-white/5 hover:bg-slate-800/60 transition-colors">
                                   <div className="flex items-center gap-1.5 mb-1">
                                      <i className="fa-solid fa-gauge-high text-[8px] text-slate-500"></i>
                                      <span className="text-[8px] text-slate-400 scale-90 origin-left">实时速度</span>
                                   </div>
                                   <div className="text-[11px] font-black text-slate-200 font-mono pl-0.5">{robot.telemetry.speed} <span className="text-[8px] text-slate-500">m/s</span></div>
                                </div>
                                <div className="bg-slate-800/40 p-2 rounded border border-white/5 hover:bg-slate-800/60 transition-colors">
                                   <div className="flex items-center gap-1.5 mb-1">
                                      <i className="fa-solid fa-battery-half text-[8px] text-slate-500"></i>
                                      <span className="text-[8px] text-slate-400 scale-90 origin-left">剩余电量</span>
                                   </div>
                                   <div className="text-[11px] font-black text-slate-200 font-mono pl-0.5">{robot.battery} <span className="text-[8px] text-slate-500">%</span></div>
                                </div>
                                <div className="bg-slate-800/40 p-2 rounded border border-white/5 hover:bg-slate-800/60 transition-colors">
                                   <div className="flex items-center gap-1.5 mb-1">
                                      <i className="fa-solid fa-wifi text-[8px] text-slate-500"></i>
                                      <span className="text-[8px] text-slate-400 scale-90 origin-left">连接状态</span>
                                   </div>
                                   <div className="text-[11px] font-black text-slate-200 font-mono pl-0.5">在线</div>
                                </div>
                                <div className="bg-slate-800/40 p-2 rounded border border-white/5 hover:bg-slate-800/60 transition-colors">
                                   <div className="flex items-center gap-1.5 mb-1">
                                      <i className="fa-solid fa-satellite-dish text-[8px] text-slate-500"></i>
                                      <span className="text-[8px] text-slate-400 scale-90 origin-left">雷达信号</span>
                                   </div>
                                   <div className="text-[11px] font-black text-slate-200 font-mono pl-0.5">正常</div>
                                </div>
                                <div className="bg-slate-800/40 p-2 rounded border border-white/5 hover:bg-slate-800/60 transition-colors">
                                   <div className="flex items-center gap-1.5 mb-1">
                                      <i className="fa-solid fa-location-crosshairs text-[8px] text-slate-500"></i>
                                      <span className="text-[8px] text-slate-400 scale-90 origin-left">定位精度</span>
                                   </div>
                                   <div className="text-[11px] font-black text-slate-200 font-mono pl-0.5">RTK固定</div>
                                </div>
                                <div className="bg-slate-800/40 p-2 rounded border border-white/5 hover:bg-slate-800/60 transition-colors">
                                   <div className="flex items-center gap-1.5 mb-1">
                                      <i className="fa-solid fa-compass text-[8px] text-slate-500"></i>
                                      <span className="text-[8px] text-slate-400 scale-90 origin-left">导航模式</span>
                                   </div>
                                   <div className="text-[11px] font-black text-slate-200 font-mono pl-0.5">自主</div>
                                </div>
                                <div className="bg-slate-800/40 p-2 rounded border border-white/5 hover:bg-slate-800/60 transition-colors">
                                   <div className="flex items-center gap-1.5 mb-1">
                                      <i className="fa-solid fa-robot text-[8px] text-slate-500"></i>
                                      <span className="text-[8px] text-slate-400 scale-90 origin-left">运动姿态</span>
                                   </div>
                                   <div className="text-[11px] font-black text-slate-200 font-mono pl-0.5">直立</div>
                                </div>
                                <div className="bg-slate-800/40 p-2 rounded border border-white/5 hover:bg-slate-800/60 transition-colors">
                                   <div className="flex items-center gap-1.5 mb-1">
                                      <i className="fa-solid fa-hard-drive text-[8px] text-slate-500"></i>
                                      <span className="text-[8px] text-slate-400 scale-90 origin-left">存储空间</span>
                                   </div>
                                   <div className="text-[11px] font-black text-slate-200 font-mono pl-0.5">123/243 <span className="text-[8px] text-slate-500">GB</span></div>
                                </div>
                             </div>
                          </div>

                          {/* Env Perception */}
                          <div>
                             <div className="flex items-center gap-2 mb-2 px-1">
                                <div className="w-1 h-3 bg-emerald-500 rounded-full"></div>
                                <span className="text-[10px] font-bold text-emerald-400">环境感知</span>
                             </div>
                             <div className="grid grid-cols-2 gap-2">
                                <div className="bg-slate-800/40 p-2 rounded border border-white/5 hover:bg-slate-800/60 transition-colors">
                                   <div className="flex items-center gap-1.5 mb-1">
                                      <i className="fa-solid fa-temperature-half text-[8px] text-slate-500"></i>
                                      <span className="text-[8px] text-slate-400 scale-90 origin-left">环境温度</span>
                                   </div>
                                   <div className="text-[11px] font-black text-slate-200 font-mono pl-0.5">{robot.telemetry.temp} <span className="text-[8px] text-slate-500">°C</span></div>
                                </div>
                                <div className="bg-slate-800/40 p-2 rounded border border-white/5 hover:bg-slate-800/60 transition-colors">
                                   <div className="flex items-center gap-1.5 mb-1">
                                      <i className="fa-solid fa-droplet text-[8px] text-slate-500"></i>
                                      <span className="text-[8px] text-slate-400 scale-90 origin-left">相对湿度</span>
                                   </div>
                                   <div className="text-[11px] font-black text-slate-200 font-mono pl-0.5">50.0 <span className="text-[8px] text-slate-500">%</span></div>
                                </div>
                                <div className="bg-slate-800/40 p-2 rounded border border-white/5 hover:bg-slate-800/60 transition-colors">
                                   <div className="flex items-center gap-1.5 mb-1">
                                      <i className="fa-solid fa-wind text-[8px] text-slate-500"></i>
                                      <span className="text-[8px] text-slate-400 scale-90 origin-left">PM2.5</span>
                                   </div>
                                   <div className="text-[11px] font-black text-slate-200 font-mono pl-0.5">12 <span className="text-[8px] text-slate-500">μg</span></div>
                                </div>
                                <div className="bg-slate-800/40 p-2 rounded border border-white/5 hover:bg-slate-800/60 transition-colors">
                                   <div className="flex items-center gap-1.5 mb-1">
                                      <i className="fa-solid fa-flask text-[8px] text-slate-500"></i>
                                      <span className="text-[8px] text-slate-400 scale-90 origin-left">H2浓度</span>
                                   </div>
                                   <div className="text-[11px] font-black text-slate-200 font-mono pl-0.5">0 <span className="text-[8px] text-slate-500">ppm</span></div>
                                </div>
                             </div>
                             <div className="mt-2 bg-slate-800/50 p-2 rounded border border-white/5 flex justify-between items-center">
                                <span className="text-[9px] text-slate-500 font-bold"><i className="fa-solid fa-camera-rotate mr-1"></i>云台姿态</span>
                                <span className="text-[10px] font-mono text-white">P: 23° Y: 23°</span>
                             </div>
                          </div>
                          
                          <div className="pt-2 border-t border-white/5 text-center">
                             <span className="text-[8px] text-slate-600 font-mono">LAST UPDATE: {robot.lastUpdate}</span>
                          </div>
                       </div>
                    )}
                 </div>
              </div>

              {mainView === 'FPV' ? (
                <div className="w-full h-full relative group animate-in fade-in duration-700">
                  <img 
                    src={cameraMode === 'VIS' 
                      ? `https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1600&sig=${robot.id}`
                      : `https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1600&sig=${robot.id}`
                    } 
                    className={`w-full h-full object-cover transition-all duration-500 ${cameraMode === 'IR' ? 'opacity-90 sepia-[0.5] hue-rotate-[180deg] brightness-[1.2]' : 'opacity-70'}`} 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]"></div>
                  

                </div>
              ) : (
                <div className="w-full h-full relative bg-slate-100 flex items-center justify-center overflow-hidden animate-in fade-in duration-700">
                  <div className="w-full h-full relative bg-white flex items-center justify-center scale-110">
                    <MiniSlamMap isActive={['巡检中', '遥控中', '避让中'].includes(robot.status)} robotId={robot.id} isLarge={true} />
                  </div>
                </div>
              )}

              {/* 视角切换 PIP */}
              <div 
                onClick={handleSwapView}
                className={`absolute bottom-8 right-8 aspect-video bg-black rounded-3xl border-2 border-white/10 shadow-2xl overflow-hidden cursor-pointer group hover:scale-105 hover:border-blue-500 transition-all z-40 ${isRightPanelOpen ? 'w-56' : 'w-72'}`}
              >
                 <div className="w-full h-full opacity-50">
                    {mainView === 'FPV' ? (
                      <div className="w-full h-full scale-[0.4] origin-center">
                        <MiniSlamMap isActive={['巡检中', '遥控中', '避让中'].includes(robot.status)} robotId={robot.id} />
                      </div>
                    ) : (
                      <img 
                        src={cameraMode === 'VIS' 
                          ? `https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=600&sig=${robot.id}`
                          : `https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600&sig=${robot.id}`
                        } 
                        className={`w-full h-full object-cover ${cameraMode === 'IR' ? 'sepia-[0.5] hue-rotate-[180deg]' : ''}`} 
                        referrerPolicy="no-referrer"
                      />
                    )}
                 </div>
                 <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/20 flex items-center justify-center transition-colors">
                    <div className="bg-black/80 backdrop-blur-md p-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity border border-white/10">
                       <i className="fa-solid fa-shuffle text-white text-xs"></i>
                    </div>
                 </div>
                 <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-lg border border-white/5 text-[8px] font-black text-white/80 uppercase tracking-widest">
                    {mainView === 'FPV' ? 'MAP_CAM' : 'FPV_CAM'}
                 </div>
              </div>
           </div>

           {/* 地图名称显示 */}
           <div className="absolute bottom-24 left-8 z-30 flex items-center gap-3 animate-in slide-in-from-bottom-4 duration-500">
              <div className="w-1 h-8 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
              <div>
                 <h2 className="text-xl font-black text-white uppercase tracking-widest italic flex items-center gap-2">
                    HUBEI_MOBILE_DATA_CENTER
                 </h2>
                 <div className="text-xs font-mono text-blue-400 font-bold tracking-wider mt-0.5">CLOUD-X1-P01 • SECTOR-04</div>
              </div>
           </div>

           {/* 底部状态中心 */}
           <div className="w-full h-16 bg-slate-900/95 backdrop-blur-2xl border-t border-white/5 flex items-center justify-between px-6 shrink-0 z-30 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
              {/* 核心数据仪表盘 */}
              <div className="flex items-center gap-6">
                 {/* 速度仪表盘 */}
                 <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 flex items-center justify-center">
                       <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                          <path
                             className="text-slate-800"
                             d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                             fill="none"
                             stroke="currentColor"
                             strokeWidth="3"
                          />
                          <path
                             className="text-blue-500"
                             strokeDasharray={`${(robot.telemetry.speed / 2.0) * 100}, 100`}
                             d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                             fill="none"
                             stroke="currentColor"
                             strokeWidth="3"
                             strokeLinecap="round"
                          />
                       </svg>
                       <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-sm font-black mono text-white leading-none">{robot.telemetry.speed}</span>
                          <span className="text-[7px] font-bold text-slate-500 mt-0.5">m/s</span>
                       </div>
                    </div>
                    <div>
                       <div className="text-[8px] text-slate-500 font-black uppercase tracking-widest mb-0.5">Velocity</div>
                       <div className="flex gap-0.5">
                          {[...Array(10)].map((_, i) => (
                             <div 
                                key={i} 
                                className={`w-0.5 h-2 rounded-full ${i < (robot.telemetry.speed / 2.0) * 10 ? 'bg-blue-500' : 'bg-slate-800'}`}
                             ></div>
                          ))}
                       </div>
                    </div>
                 </div>

                 <div className="w-px h-8 bg-white/10"></div>

                 {/* 电量显示 */}
                 <div className="flex items-center gap-3">
                    <div className="relative w-10 h-5 border-2 border-slate-700 rounded-md p-0.5 flex items-center">
                       <div 
                          className={`h-full rounded-sm transition-all duration-500 ${robot.battery > 20 ? 'bg-emerald-500' : 'bg-red-500'}`}
                          style={{ width: `${robot.battery}%` }}
                       ></div>
                       <div className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-1 h-2 bg-slate-700 rounded-r-sm"></div>
                    </div>
                    <div>
                       <div className="text-[8px] text-slate-500 font-black uppercase tracking-widest mb-0.5">Battery</div>
                       <div className={`text-sm font-black mono leading-none ${robot.battery > 20 ? 'text-emerald-400' : 'text-red-400'}`}>
                          {robot.battery}%
                       </div>
                    </div>
                 </div>
              </div>
              
              <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3">
                     {/* Control Rights Button */}
                     {controlAuth === 'GRANTED' ? (
                        <button 
                           onClick={handleReleaseControl}
                           className="h-12 px-6 min-w-[140px] rounded-xl bg-orange-600/10 border border-orange-500/50 shadow-[0_0_15px_rgba(249,115,22,0.1)] flex items-center justify-center gap-2 hover:bg-orange-600/20 transition-all cursor-pointer active:scale-95"
                        >
                           <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></div>
                           <span className="text-xs font-black text-orange-400 uppercase tracking-widest whitespace-nowrap">继续巡检</span>
                        </button>
                     ) : (
                        <button 
                          onClick={handleRequestControl} 
                          disabled={controlAuth === 'REQUESTING'} 
                          className="h-12 px-6 min-w-[140px] rounded-xl text-xs font-black uppercase tracking-widest bg-blue-600 hover:bg-blue-500 text-white transition-all disabled:opacity-50 shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
                        >
                          {controlAuth === 'REQUESTING' ? (
                             <>
                                <i className="fa-solid fa-circle-notch fa-spin text-xs"></i>
                                <span className="whitespace-nowrap">Requesting...</span>
                             </>
                          ) : (
                             <>
                                <i className="fa-solid fa-gamepad text-sm"></i>
                                <span className="whitespace-nowrap">申请控制权</span>
                             </>
                          )}
                        </button>
                     )}

                     {/* Emergency Operations */}
                     <button 
                        className="h-12 px-6 min-w-[120px] rounded-xl bg-red-600/10 border border-red-600/30 flex items-center justify-center gap-2 hover:bg-red-600/20 transition-all group"
                        onClick={() => alert('正在执行一键回仓...')}
                     >
                        <i className="fa-solid fa-house-chimney text-red-500 text-sm group-hover:scale-110 transition-transform"></i>
                        <span className="text-xs font-black text-red-500 uppercase tracking-widest whitespace-nowrap">一键回仓</span>
                     </button>
                     <button 
                        className="h-12 px-6 min-w-[120px] rounded-xl bg-red-600 border border-red-400 flex items-center justify-center gap-2 hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 active:scale-95"
                        onClick={() => alert('紧急停止已触发！')}
                     >
                        <i className="fa-solid fa-hand text-white text-sm animate-pulse"></i>
                        <span className="text-xs font-black text-white uppercase tracking-widest whitespace-nowrap">紧急停止</span>
                     </button>
                  </div>

                  <div 
                     className="flex items-center gap-4 cursor-pointer hover:bg-white/5 px-3 py-1.5 rounded-lg transition-all border border-transparent hover:border-white/5 group"
                     onClick={() => setIsTaskModalOpen(true)}
                  >
                     <div className="text-right">
                        <div className="text-[8px] text-slate-600 font-black tracking-widest uppercase group-hover:text-blue-400 transition-colors">Mission Task</div>
                        <div className="text-[10px] font-black mono text-slate-300 group-hover:text-white transition-colors">{robot.currentPoint || 'N/A'}</div>
                     </div>
                     <div className="w-8 h-8 bg-blue-600/10 rounded-md flex items-center justify-center border border-blue-500/20 group-hover:bg-blue-600 group-hover:border-blue-500 transition-all shadow-[0_0_15px_rgba(37,99,235,0.1)] group-hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]">
                        <i className="fa-solid fa-location-crosshairs text-blue-500 group-hover:text-white transition-colors text-xs"></i>
                     </div>
                  </div>
              </div>
           </div>
        </div>

        {/* 右侧交互面板 */}
        <div className={`relative flex transition-all duration-500 ease-in-out shrink-0 z-30 ${isRightPanelOpen ? 'w-[420px]' : 'w-0'}`}>
           {controlAuth === 'GRANTED' && (
             <button 
               onClick={() => setIsRightPanelOpen(!isRightPanelOpen)}
               className={`
                  absolute top-1/2 -translate-y-1/2 w-6 h-16 bg-slate-800/90 backdrop-blur-xl border border-white/10 flex items-center justify-center transition-all duration-500 z-50 shadow-2xl group
                  ${isRightPanelOpen 
                      ? 'left-0 -translate-x-1/2 rounded-full border-r-0' 
                      : 'right-0 translate-x-0 rounded-l-full border-r-0 hover:bg-blue-600/90'
                  }
               `}
             >
                <div className={`text-[10px] transition-transform duration-500 ${isRightPanelOpen ? 'rotate-0' : 'rotate-180 text-blue-400 group-hover:text-white'}`}>
                  <i className="fa-solid fa-chevron-right"></i>
                </div>
             </button>
           )}

            <div className={`w-[420px] h-full bg-slate-900 border-l border-white/5 flex flex-col p-8 gap-8 overflow-y-auto overflow-x-hidden transition-all duration-500 ${!isRightPanelOpen ? 'opacity-0 invisible' : 'opacity-100 visible'}`}>
               
               <div className={`space-y-8 flex-1 transition-all duration-700 ${controlAuth === 'GRANTED' ? 'opacity-100 translate-y-0' : 'opacity-20 pointer-events-none grayscale translate-y-4'}`}>
                  {/* 手动控制区 */}
                  <div className="space-y-4">
                     <h4 
                        className="text-[11px] font-black text-slate-500 uppercase tracking-[0.2em] flex items-center gap-3 relative group cursor-help w-fit"
                        onMouseEnter={() => setShowHelpTooltip(true)}
                        onMouseLeave={() => setShowHelpTooltip(false)}
                     >
                         <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div> 
                         Manual Drive Control
                         <i className="fa-regular fa-circle-question text-slate-600 hover:text-blue-400 transition-colors text-xs"></i>
                     </h4>
                     <div className="flex flex-col items-center gap-8 p-8 bg-slate-950/80 border border-white/5 rounded-[3.5rem] relative shadow-inner">
                         {/* 姿态与模式切换 */}
                         <div className="flex justify-between w-full gap-4">
                            <div className="flex bg-slate-900 p-1 rounded-xl border border-white/5">
                               <button 
                                 onClick={() => setPosture('STAND')}
                                 className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all ${posture === 'STAND' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}
                               >站起</button>
                               <button 
                                 onClick={() => setPosture('CROUCH')}
                                 className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all ${posture === 'CROUCH' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}
                               >蹲下</button>
                            </div>
                            <div className="flex bg-slate-900 p-1 rounded-xl border border-white/5">
                               {(['WALK', 'OBSTACLE'] as const).map(mode => (
                                 <button 
                                   key={mode}
                                   onClick={() => setMovementMode(mode)}
                                   className={`px-4 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all ${movementMode === mode ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/20' : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'}`}
                                 >
                                   {mode === 'WALK' ? '行走' : '越障'}
                                 </button>
                               ))}
                            </div>
                         </div>

                         <div className="grid grid-cols-3 gap-5 relative z-10 scale-110 text-white">
                         <div />
                         <button className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center transition-all border border-white/5 shadow-lg gap-1 ${activeKeys.has('W') ? 'bg-blue-600 scale-95 shadow-blue-500/40' : 'bg-slate-800 hover:bg-blue-600'}`}>
                            <span className="text-[10px] font-black opacity-40">W</span>
                            <i className="fa-solid fa-chevron-up"></i>
                         </button>
                         <div />
                         
                         <button className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center transition-all border border-white/5 shadow-lg gap-1 ${activeKeys.has('A') ? 'bg-blue-600 scale-95 shadow-blue-500/40' : 'bg-slate-800 hover:bg-blue-600'}`}>
                            <span className="text-[10px] font-black opacity-40">A</span>
                            <i className="fa-solid fa-rotate-left"></i>
                         </button>
                         
                         <button className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center transition-all shadow-[0_0_20px_rgba(59,130,246,0.5)] gap-1 ${activeKeys.has(' ') ? 'bg-red-600 scale-90' : 'bg-blue-600'}`}>
                            <span className="text-[10px] font-black opacity-40">STOP</span>
                            <div className="w-4 h-4 bg-white rounded-sm"></div>
                         </button>
                         
                         <button className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center transition-all border border-white/5 shadow-lg gap-1 ${activeKeys.has('D') ? 'bg-blue-600 scale-95 shadow-blue-500/40' : 'bg-slate-800 hover:bg-blue-600'}`}>
                            <span className="text-[10px] font-black opacity-40">D</span>
                            <i className="fa-solid fa-rotate-right"></i>
                         </button>
                         
                         <div />
                         <button className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center transition-all border border-white/5 shadow-lg gap-1 ${activeKeys.has('S') ? 'bg-blue-600 scale-95 shadow-blue-500/40' : 'bg-slate-800 hover:bg-blue-600'}`}>
                            <span className="text-[10px] font-black opacity-40">S</span>
                            <i className="fa-solid fa-chevron-down"></i>
                         </button>
                         <div />
                         </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* 巡检点位详情浮窗 */}
      {isTaskModalOpen && (
        <div className="fixed inset-0 z-[100] pointer-events-none" onClick={() => setIsTaskModalOpen(false)}>
          <div 
            className="absolute top-24 right-24 pointer-events-auto w-80 bg-slate-900/60 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200" 
            onClick={e => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-slate-900/50">
              <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-lg bg-blue-600/20 flex items-center justify-center border border-blue-500/30">
                    <i className="fa-solid fa-list-check text-blue-400 text-xs"></i>
                 </div>
                 <div>
                    <h3 className="text-sm font-black text-white uppercase tracking-wider">Inspection Points</h3>
                    <p className="text-[10px] text-slate-500 font-mono mt-0.5">TASK: {robot.taskName}</p>
                 </div>
              </div>
              <button onClick={() => setIsTaskModalOpen(false)} className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-all">
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            
            <div className="p-2 max-h-[60vh] overflow-y-auto scrollbar-thin">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-[10px] text-slate-500 uppercase tracking-widest border-b border-white/5">
                    <th className="px-4 py-3 font-black">Point Name</th>
                    <th className="px-4 py-3 font-black text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {robot.inspectionPoints?.map((point, index) => (
                    <tr key={point.id || index} className="group hover:bg-white/5 transition-colors">
                      <td className="px-4 py-3">
                         <div className="flex items-center gap-3">
                            <span className="font-mono text-[10px] text-slate-600">{(index + 1).toString().padStart(2, '0')}</span>
                            <span className={`text-xs font-bold ${point.name === robot.currentPoint ? 'text-blue-400' : 'text-slate-300'}`}>
                               {point.name}
                            </span>
                            {point.name === robot.currentPoint && (
                               <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 text-[8px] font-black uppercase tracking-wider border border-blue-500/20">Current</span>
                            )}
                         </div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-wider border ${
                          point.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                          point.status === 'In Progress' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20 animate-pulse' :
                          point.status === 'Skipped' ? 'bg-slate-700/50 text-slate-400 border-slate-600/30' :
                          'bg-slate-800/50 text-slate-500 border-white/5'
                        }`}>
                          <div className={`w-1 h-1 rounded-full ${
                             point.status === 'Completed' ? 'bg-emerald-500' :
                             point.status === 'In Progress' ? 'bg-blue-500' :
                             point.status === 'Skipped' ? 'bg-slate-400' :
                             'bg-slate-600'
                          }`}></div>
                          {point.status}
                        </span>
                      </td>
                    </tr>
                  )) || (
                    <tr>
                       <td colSpan={2} className="px-4 py-8 text-center text-slate-500 text-xs">
                          No inspection points data available
                       </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            
            <div className="px-6 py-3 bg-slate-900/50 border-t border-white/5 flex justify-between items-center">
               <div className="flex items-center gap-4 text-[10px] text-slate-500 font-mono">
                  <span>TOTAL: {robot.inspectionPoints?.length || 0}</span>
                  <span>COMPLETED: {robot.inspectionPoints?.filter(p => p.status === 'Completed').length || 0}</span>
               </div>
               <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500" 
                    style={{ 
                       width: `${((robot.inspectionPoints?.filter(p => p.status === 'Completed').length || 0) / (robot.inspectionPoints?.length || 1)) * 100}%` 
                    }}
                  ></div>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

  return (
    <div className="h-full w-full bg-[#020617] text-slate-100 flex flex-col overflow-hidden font-sans">
      {viewMode === 'WALL' && (
        <div className="flex-1 p-8 md:p-10 overflow-y-auto space-y-8 scrollbar-none">
           <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-700">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-4xl font-black tracking-tight text-white leading-none">机器人监控中心</h2>
                  <div className="flex items-center gap-2 text-slate-500 mt-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6]"></div>
                    <p className="text-[10px] font-black uppercase tracking-widest">HUBEI_MOBILE_DATA_CENTER_CORE</p>
                  </div>
                </div>

                <div className="flex items-center gap-8 text-right">
                  <div className="flex gap-8">
                     {[
                       { label: '注册机器人', value: stats.total, color: 'text-slate-400' }, 
                       { label: '活跃预览', value: stats.active, color: 'text-emerald-400' }, 
                       { label: '异常告警', value: stats.alarm, color: 'text-red-400' }
                     ].map((s, i) => (
                       <div key={i} className="flex flex-col items-end">
                          <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-1">{s.label}</span>
                          <span className={`text-3xl font-black mono leading-none ${s.color}`}>{s.value}</span>
                       </div>
                     ))}
                  </div>
                </div>
              </div>

              {/* 多维基线视图切换器 - 下拉筛选 */}
              <div className="flex items-center justify-end gap-4 w-full">
                <button 
                  onClick={() => selectedIds.size > 0 && setViewMode('MONITOR')} 
                  disabled={selectedIds.size === 0} 
                  className={`px-6 py-2 rounded-xl text-[10px] font-black shadow-xl transition-all flex items-center gap-3 active:scale-95 uppercase tracking-widest ${selectedIds.size > 0 ? 'bg-blue-600 text-white shadow-blue-500/30 hover:bg-blue-500 hover:scale-[1.05]' : 'bg-slate-800/50 text-slate-600 cursor-not-allowed opacity-50'}`}
                >
                  多窗预览 ({selectedIds.size})
                  <i className="fa-solid fa-expand text-[9px]"></i>
                </button>
              </div>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-10 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150">
              {fleet.map(robot => (<RobotCard key={robot.id} robot={robot} isSelected={selectedIds.has(robot.id)} onSelect={toggleSelect} onControl={handleEnterControl} />))}
           </div>
        </div>
      )}
      {viewMode === 'MONITOR' && (
        <div className="flex-1 flex flex-col bg-black overflow-hidden animate-in fade-in duration-500">
           <div className="px-6 py-4 md:px-10 md:py-6 bg-slate-900/80 backdrop-blur-xl border-b border-white/10 flex items-center justify-between shrink-0 text-white z-20 shadow-2xl">
              <div className="flex items-center gap-4 md:gap-10">
                <button 
                  onClick={() => {
                    if (isAppFullscreen) toggleAppFullscreen();
                    setViewMode('WALL');
                  }} 
                  className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all text-white border border-white/5"
                >
                  <i className="fa-solid fa-arrow-left"></i>
                </button>
                <div>
                   <h3 className="text-lg md:text-2xl font-black tracking-tight">多路实时流监控集群</h3>
                   <div className="text-[9px] md:text-[10px] text-slate-500 font-mono mt-0.5 uppercase tracking-[0.2em]">{selectedIds.size} STREAMS_SYNCHRONIZED</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                {/* 内容显示切换器 */}
                <div className="hidden md:flex items-center gap-2 bg-white/5 px-3 py-2 rounded-xl border border-white/10 hover:bg-white/10 transition-all cursor-pointer group">
                   <i className="fa-solid fa-layer-group text-slate-400 text-xs group-hover:text-white transition-colors"></i>
                   <select
                     value={displayContent}
                     onChange={(e) => setDisplayContent(e.target.value as any)}
                     className="bg-transparent text-[11px] font-bold text-slate-300 outline-none appearance-none cursor-pointer w-24 text-center group-hover:text-white transition-colors"
                   >
                     <option value="BOTH" className="bg-slate-900 text-slate-300">地图 & 视频</option>
                     <option value="MAP" className="bg-slate-900 text-slate-300">仅地图</option>
                     <option value="VIDEO" className="bg-slate-900 text-slate-300">仅视频</option>
                   </select>
                   <i className="fa-solid fa-chevron-down text-[8px] text-slate-500 pointer-events-none group-hover:text-white transition-colors"></i>
                </div>

                {/* 布局切换器 - 下拉式 */}
                <div className="hidden md:flex items-center gap-2 bg-white/5 px-3 py-2 rounded-xl border border-white/10 hover:bg-white/10 transition-all cursor-pointer group">
                  <i className="fa-solid fa-table-cells text-slate-400 text-xs group-hover:text-white transition-colors"></i>
                  <select
                    value={layoutMode}
                    onChange={(e) => setLayoutMode(Number(e.target.value) as any)}
                    className="bg-transparent text-[11px] font-bold text-slate-300 outline-none appearance-none cursor-pointer w-16 text-center group-hover:text-white transition-colors"
                  >
                    <option value={1} className="bg-slate-900 text-slate-300">单屏视图</option>
                    <option value={4} className="bg-slate-900 text-slate-300">4分屏</option>
                    <option value={9} className="bg-slate-900 text-slate-300">9分屏</option>
                    <option value={16} className="bg-slate-900 text-slate-300">16分屏</option>
                  </select>
                  <i className="fa-solid fa-chevron-down text-[8px] text-slate-500 pointer-events-none group-hover:text-white transition-colors"></i>
                </div>

                <button 
                  onClick={toggleAppFullscreen}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all text-[11px] font-black uppercase tracking-widest ${isAppFullscreen ? 'bg-blue-600 border-blue-400 text-white' : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'}`}
                >
                  <i className={`fa-solid ${isAppFullscreen ? 'fa-compress' : 'fa-expand'}`}></i>
                  <span className="hidden sm:inline">{isAppFullscreen ? '退出全屏' : '全屏模式'}</span>
                </button>
              </div>
           </div>
           
           <div className={`flex-1 p-4 md:p-8 grid gap-4 md:gap-6 overflow-y-auto bg-[#020617] scrollbar-none items-start content-start transition-all duration-500 
             ${layoutMode === 1 ? 'grid-cols-1' : ''}
             ${layoutMode === 4 ? 'grid-cols-1 md:grid-cols-2' : ''}
             ${layoutMode === 9 ? 'grid-cols-1 md:grid-cols-3' : ''}
             ${layoutMode === 16 ? 'grid-cols-2 md:grid-cols-4' : ''}
           `}>
              {fleet.filter(r => selectedIds.has(r.id)).map(robot => (
                <div key={robot.id} className="w-full h-fit animate-in fade-in zoom-in duration-500">
                  <MonitorUnit robot={robot} displayContent={displayContent} />
                </div>
              ))}
              {/* 填充空白格子 */}
              {Array.from({ length: Math.max(0, layoutMode - selectedIds.size) }).map((_, i) => (
                 <div key={`empty-${i}`} className="w-full aspect-video bg-slate-900/20 rounded-2xl border border-white/5 flex flex-col items-center justify-center gap-2 animate-in fade-in duration-700">
                    <i className="fa-solid fa-video-slash text-slate-700 text-2xl"></i>
                    <span className="text-[10px] text-slate-700 font-mono uppercase tracking-widest">No Signal</span>
                 </div>
              ))}
           </div>
        </div>
      )}
      {viewMode === 'CONTROL' && activeRobot && <SingleControlView robot={activeRobot} />}
      <style>{`
        .animate-in { animation: zoom-in 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
        @keyframes zoom-in { from { opacity: 0; transform: translateY(10px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
        .scrollbar-none::-webkit-scrollbar { display: none; }
        .scrollbar-thin::-webkit-scrollbar { width: 4px; }
        .scrollbar-thin::-webkit-scrollbar-track { background: transparent; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.05); border-radius: 10px; }
      `}</style>
    </div>
  );
};

export default MapDisplay;
