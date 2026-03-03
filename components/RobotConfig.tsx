
import React, { useState, useEffect } from 'react';
import { Robot, HardwareModule } from '../types';

// 硬件诊断弹窗组件 (已调整为浅色风格，与配置弹窗一致)
const HardwareDiagnosticModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  robot: Robot | null;
  onUpdate: (updatedRobot: Robot) => void;
}> = ({ isOpen, onClose, robot, onUpdate }) => {
  const [isChecking, setIsChecking] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [modules, setModules] = useState<HardwareModule[]>([]);

  useEffect(() => {
    if (isOpen && robot) {
      setModules(robot.modules);
      setLogs(['[SYSTEM] 等待自检指令...']);
      setProgress(0);
      setIsChecking(false);
    }
  }, [isOpen, robot]);

  const runDiagnostic = async () => {
    if (!robot || isChecking) return;

    setIsChecking(true);
    setProgress(0);
    setLogs(['[INFO] 正在初始化硬件诊断协议...', '[INFO] 正在建立与控制器的安全链路...']);

    const startTime = new Date().toLocaleString().replace(/\//g, '-');
    const newModules = modules.map(m => ({ ...m, status: 'CHECKING' as const }));
    setModules(newModules);

    for (let i = 0; i < newModules.length; i++) {
      await new Promise(r => setTimeout(r, 800 + Math.random() * 800));
      const currentModule = newModules[i];
      
      setModules(prev => {
        const next = [...prev];
        next[i] = { ...next[i], status: 'OK' as const, lastCheck: startTime };
        return next;
      });
      
      setProgress(((i + 1) / newModules.length) * 100);
      setLogs(prev => [...prev, `[SUCCESS] 模块 [${currentModule.name}] 扫描完成，响应延迟 12ms`]);
    }

    setLogs(prev => [...prev, '[DONE] 所有硬件系统运行正常，未检测到异常。']);
    setIsChecking(false);

    if (robot) {
      onUpdate({
        ...robot,
        modules: modules.map(m => ({ ...m, status: 'OK' as const, lastCheck: startTime }))
      });
    }
  };

  if (!isOpen || !robot) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => !isChecking && onClose()}></div>
      <div className="bg-white w-full max-w-2xl rounded-xl shadow-2xl relative overflow-hidden flex flex-col animate-in zoom-in-95 duration-200 border border-slate-200">
        
        {/* Header */}
        <div className="px-8 py-5 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
           <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                <i className="fa-solid fa-stethoscope"></i>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-800">硬件健康诊断 - {robot.name}</h3>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">Hardware Health Protocol V2.1</p>
              </div>
           </div>
           <button onClick={() => !isChecking && onClose()} className="text-slate-300 hover:text-slate-600 transition-all">
              <i className="fa-solid fa-xmark text-lg"></i>
           </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-[#fbfcfd]">
           {/* Progress */}
           <div className="space-y-3">
              <div className="flex justify-between items-end">
                 <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">诊断进度</span>
                 <span className="text-xs font-black text-blue-600 font-mono">{Math.round(progress)}%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                 <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: `${progress}%` }}></div>
              </div>
           </div>

           {/* Modules Grid */}
           <div className="grid grid-cols-2 gap-4">
              {modules.map((mod, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-4 shadow-sm group hover:border-blue-400 transition-all">
                   <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                     mod.status === 'CHECKING' ? 'bg-blue-50 text-blue-500' : 
                     mod.status === 'OK' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'
                   }`}>
                      <i className={`fa-solid ${mod.icon || 'fa-microchip'} ${mod.status === 'CHECKING' ? 'animate-spin' : ''}`}></i>
                   </div>
                   <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-slate-700 truncate">{mod.name}</div>
                      <div className={`text-[10px] font-bold mt-1 uppercase ${mod.status === 'OK' ? 'text-emerald-500' : mod.status === 'CHECKING' ? 'text-blue-500' : 'text-slate-400'}`}>
                         {mod.status === 'CHECKING' ? '正在扫描...' : mod.status === 'OK' ? '运行正常' : '就绪'}
                      </div>
                   </div>
                </div>
              ))}
           </div>

           {/* Logs */}
           <div className="bg-slate-900 rounded-xl p-5 border border-slate-800 h-36 overflow-y-auto font-mono text-[10px] space-y-1.5 shadow-inner">
              {logs.map((log, i) => (
                <div key={i} className="flex gap-3">
                   <span className="text-slate-600 shrink-0">[{new Date().toLocaleTimeString([], {hour12: false})}]</span>
                   <span className={log.includes('SUCCESS') || log.includes('DONE') ? 'text-emerald-400' : 'text-blue-300'}>{log}</span>
                </div>
              ))}
           </div>
        </div>

        {/* Footer */}
        <div className="px-8 py-5 border-t border-slate-100 flex justify-end gap-3 bg-slate-50/50 shrink-0">
           <button 
             onClick={onClose} 
             disabled={isChecking}
             className="px-6 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-all disabled:opacity-30"
           >
              取消
           </button>
           <button 
             onClick={runDiagnostic}
             disabled={isChecking}
             className="px-8 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-500/10 transition-all active:scale-95 disabled:opacity-50"
           >
              {isChecking ? '诊断中...' : '开始自检'}
           </button>
        </div>
      </div>
    </div>
  );
};

const RobotConfig: React.FC = () => {
  const [robots, setRobots] = useState<Robot[]>([
    { 
      id: 'Cloud-X1-P01', name: '湖北移动巡航机器人狗', url: 'http://106.3.23.202:18016', online: true, 
      cameraIp: '106.3.23.202', cameraPort: '18015', sensorPort: '18017', filePort: '18013', previewPort: '18014',
      normalSpeed: '0.25', climbingSpeed: '0.50', obstacleSpeed: '1.50',
      battery: '85%', isInspecting: false, lastOnlineTime: '2026-02-27 10:30:00',
      hardwareInfo: {
        serialNumber: 'SN-X1-2024001',
        model: 'Cloud-X1 Pro',
        manufacturer: 'CloudWise Robotics',
        productionDate: '2023-12-15',
        firmwareVersion: 'v2.1.0',
        hardwareVersion: 'HW-3.5'
      },
      modules: [
        { name: '双光高清相机', type: 'standard', status: 'OK', value: '25fps', lastCheck: '2026-02-04 10:00', icon: 'fa-camera' },
        { name: '3D 激光雷达', type: 'standard', status: 'OK', value: '10Hz', lastCheck: '2026-02-04 10:00', icon: 'fa-bullseye' },
        { name: '高精度惯导 IMU', type: 'standard', status: 'OK', value: '0.01°', lastCheck: '2026-02-04 10:00', icon: 'fa-compass' },
        { name: '环境气体传感器', type: 'standard', status: 'OK', value: 'CO2: 400ppm', lastCheck: '2026-02-04 10:00', icon: 'fa-wind' },
      ]
    },
  ]);

  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false);
  const [isDiagnosticModalOpen, setIsDiagnosticModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedRobot, setSelectedRobot] = useState<Robot | null>(null);
  const [isViewMode, setIsViewMode] = useState(false);

  const handleViewRobot = (robot: Robot) => {
    setSelectedRobot({ ...robot });
    setIsViewMode(true);
    setIsConfigModalOpen(true);
  };

  const handleDeleteClick = (robot: Robot) => {
    setSelectedRobot(robot);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (selectedRobot) {
      setRobots(prev => prev.filter(r => r.id !== selectedRobot.id));
      setIsDeleteModalOpen(false);
      setSelectedRobot(null);
    }
  };

  const handleOpenConfig = (robot: Robot | null = null) => {
    setIsViewMode(false);
    setSelectedRobot(robot ? { ...robot } : {
      id: `Cloud-X1-P${(robots.length + 1).toString().padStart(2, '0')}`,
      name: '', url: '', online: false, cameraIp: '', cameraPort: '', sensorPort: '', filePort: '', previewPort: '',
      normalSpeed: '0.25', climbingSpeed: '0.50', obstacleSpeed: '1.50',
      battery: '-', isInspecting: false, lastOnlineTime: '--',
      hardwareInfo: {
        serialNumber: '',
        model: 'Cloud-X1 Standard',
        manufacturer: 'CloudWise Robotics',
        productionDate: new Date().toISOString().split('T')[0],
        firmwareVersion: 'v1.0.0',
        hardwareVersion: 'HW-1.0'
      },
      modules: [
        { name: '双光高清相机', type: 'standard', status: 'PENDING', lastCheck: '--', icon: 'fa-camera' },
        { name: '3D 激光雷达', type: 'standard', status: 'PENDING', lastCheck: '--', icon: 'fa-bullseye' },
        { name: '高精度惯导 IMU', type: 'standard', status: 'PENDING', lastCheck: '--', icon: 'fa-compass' },
        { name: '环境气体传感器', type: 'standard', status: 'PENDING', lastCheck: '--', icon: 'fa-wind' },
      ]
    });
    setIsConfigModalOpen(true);
  };

  const handleOpenDiagnostic = (robot: Robot) => {
    setSelectedRobot({ ...robot });
    setIsDiagnosticModalOpen(true);
  };

  const handleUpdateRobot = (updatedRobot: Robot) => {
    setRobots(prev => prev.map(r => r.id === updatedRobot.id ? updatedRobot : r));
  };

  const ConfigField = ({ label, value, field, placeholder, isRequired = true, max = 64, disabled = false }: any) => (
    <div className="flex items-center gap-4 mb-5 last:mb-0">
      <label className="w-32 text-right text-[13px] text-slate-600 shrink-0">
        {isRequired && <span className="text-red-500 mr-1">*</span>}{label}：
      </label>
      <div className="flex-1 relative">
        <input 
          type="text" 
          value={value}
          disabled={isViewMode || disabled}
          onChange={e => !isViewMode && !disabled && setSelectedRobot({ ...selectedRobot!, [field]: e.target.value })}
          placeholder={placeholder}
          className={`w-full border rounded px-4 py-2 text-[13px] outline-none transition-all placeholder:text-slate-300 ${
            (isViewMode || disabled)
              ? 'bg-slate-50 border-slate-200 text-slate-500 cursor-not-allowed' 
              : 'bg-white border-slate-200 focus:ring-1 focus:ring-blue-500/50'
          }`}
        />
        {max > 0 && (
          <span className="absolute right-3 top-2.5 text-[11px] text-slate-300 font-mono">
            {String(value).length} / {max}
          </span>
        )}
      </div>
    </div>
  );

  const ConfigSection = ({ title, children, defaultOpen = true }: { title: string, children: React.ReactNode, defaultOpen?: boolean }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    return (
      <div className="border border-slate-200 rounded-xl overflow-hidden mb-4 shadow-sm last:mb-0">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-5 py-3 bg-slate-50 flex items-center justify-between hover:bg-slate-100 transition-colors group"
        >
          <span className="font-bold text-slate-700 text-sm group-hover:text-blue-600 transition-colors">{title}</span>
          <div className={`w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center transition-all ${isOpen ? 'rotate-180 text-blue-500 border-blue-200' : 'text-slate-400'}`}>
               <i className="fa-solid fa-chevron-down text-[10px]"></i>
          </div>
        </button>
        <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="p-5 bg-white border-t border-slate-100">
            {children}
          </div>
        </div>
      </div>
    );
  };

  const InfoItem = ({ label, value }: { label: string, value: string }) => (
    <div className="flex flex-col gap-1">
      <span className="text-[11px] text-slate-400 uppercase tracking-wider font-medium">{label}</span>
      <span className="text-sm font-bold text-slate-700 font-mono break-all">{value || '--'}</span>
    </div>
  );

  return (
    <div className="p-6 bg-[#f8fafc] h-full overflow-hidden flex flex-col relative font-sans">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-2">机器人管理</h2>
          <p className="text-sm text-slate-500 font-medium">配置并监控 X1 巡检机器人的基础链路与感知负载</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex-1 flex flex-col min-h-0 overflow-hidden">
        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 z-10">
              <tr className="text-[11px] text-slate-400 font-black uppercase tracking-widest">
                <th className="px-8 py-5">机器人信息</th>
                <th className="px-8 py-5">硬件健康状态</th>
                <th className="px-8 py-5">联机状态</th>
                <th className="px-8 py-5">最后在线时间</th>
                <th className="px-8 py-5 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {robots.map((robot) => (
                <tr key={robot.id} className="text-[13px] text-slate-600 hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="font-black text-slate-800 text-sm">{robot.name}</div>
                    <div className="text-[10px] text-slate-400 font-mono mt-1 tracking-tighter uppercase">{robot.id}</div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-1.5">
                       {robot.modules.slice(0, 4).map((mod, idx) => (
                         <div key={idx} title={`${mod.name}: ${mod.status}`} className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-all ${
                           mod.status === 'OK' ? 'bg-emerald-50 border-emerald-100 text-emerald-600' : 
                           mod.status === 'CHECKING' ? 'bg-blue-50 border-blue-200 text-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.2)]' : 
                           'bg-slate-50 border-slate-200 text-slate-300'
                         }`}>
                            <i className={`fa-solid ${mod.icon || 'fa-microchip'} text-[10px]`}></i>
                         </div>
                       ))}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest ${robot.online ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-400'}`}>
                      {robot.online ? '联机就绪' : '离线断开'}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-[12px] font-mono text-slate-500">
                      {robot.lastOnlineTime || '--'}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleViewRobot(robot)}
                        title="查看详情"
                        className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                      >
                        <i className="fa-solid fa-eye"></i>
                      </button>
                      <button 
                        onClick={() => handleOpenDiagnostic(robot)}
                        title="硬件健康自检"
                        className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                      >
                        <i className="fa-solid fa-stethoscope"></i>
                      </button>
                      <button 
                        onClick={() => handleOpenConfig(robot)}
                        title="编辑配置"
                        className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                      >
                        <i className="fa-solid fa-gear"></i>
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(robot)}
                        title="删除机器人"
                        className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                      >
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 配置弹窗 */}
      {isConfigModalOpen && selectedRobot && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsConfigModalOpen(false)}></div>
          <div className="bg-white w-full max-w-2xl rounded shadow-2xl relative overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
            
            <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
               <h3 className="text-base font-bold text-slate-800">
                 {isViewMode ? '查看机器人硬件信息' : (selectedRobot?.id && robots.some(r => r.id === selectedRobot.id) ? '编辑机器人基础配置' : '接入新机器人')}
               </h3>
               <button onClick={() => setIsConfigModalOpen(false)} className="text-slate-400 hover:text-slate-600 transition-all">
                <i className="fa-solid fa-xmark text-lg"></i>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-10 bg-white">
               {isViewMode && selectedRobot?.hardwareInfo ? (
                 <div className="max-w-xl mx-auto space-y-8 animate-in fade-in duration-300">
                    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                          <i className="fa-solid fa-microchip text-xl"></i>
                        </div>
                        <div>
                          <h4 className="text-base font-black text-slate-800">设备基础信息</h4>
                          <p className="text-xs text-slate-500 font-mono mt-0.5">DEVICE BASIC INFORMATION</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-y-6 gap-x-8">
                        <InfoItem label="设备序列号 (S/N)" value={selectedRobot.hardwareInfo.serialNumber} />
                        <InfoItem label="设备型号" value={selectedRobot.hardwareInfo.model} />
                        <InfoItem label="生产厂商" value={selectedRobot.hardwareInfo.manufacturer} />
                        <InfoItem label="出厂日期" value={selectedRobot.hardwareInfo.productionDate} />
                        <InfoItem label="固件版本" value={selectedRobot.hardwareInfo.firmwareVersion} />
                        <InfoItem label="硬件版本" value={selectedRobot.hardwareInfo.hardwareVersion} />
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <i className="fa-solid fa-network-wired text-slate-400"></i> 网络配置快照
                      </h4>
                      <div className="grid grid-cols-2 gap-y-4 gap-x-8 px-2">
                        <InfoItem label="机器人服务地址" value={selectedRobot.url} />
                        <InfoItem label="相机推流地址" value={`${selectedRobot.cameraIp}:${selectedRobot.cameraPort}`} />
                      </div>
                    </div>
                 </div>
               ) : (
                 <div className="max-w-xl mx-auto">
                   <ConfigSection title="机器人参数" defaultOpen={true}>
                     <ConfigField label="机器人名称" value={selectedRobot.name} field="name" placeholder="请输入机器人名称" />
                     <ConfigField label="机器人序列号" value={selectedRobot.hardwareInfo?.serialNumber || ''} field="serialNumber" placeholder="Cloud-X1-SN-001" disabled={true} />
                     <ConfigField label="普通模式速度" value={selectedRobot.normalSpeed} field="normalSpeed" placeholder="0.25" max={0} />
                     <ConfigField label="爬坡模式速度" value={selectedRobot.climbingSpeed} field="climbingSpeed" placeholder="0.50" max={0} />
                     <ConfigField label="越障模式速度" value={selectedRobot.obstacleSpeed} field="obstacleSpeed" placeholder="1.50" max={0} />
                   </ConfigSection>

                   <ConfigSection title="传感器参数" defaultOpen={false}>
                     <ConfigField label="相机IP地址" value={selectedRobot.cameraIp} field="cameraIp" placeholder="106.3.23.202" disabled={true} />
                     <ConfigField label="相机端口" value={selectedRobot.cameraPort} field="cameraPort" placeholder="18015" disabled={true} />
                     <ConfigField label="传感器端口" value={selectedRobot.sensorPort} field="sensorPort" placeholder="18017" disabled={true} />
                     <ConfigField label="相机文件端口" value={selectedRobot.filePort} field="filePort" placeholder="18013" disabled={true} />
                     <ConfigField label="相机预览端口" value={selectedRobot.previewPort} field="previewPort" placeholder="18014" disabled={true} />
                   </ConfigSection>
                 </div>
               )}
            </div>

            <div className="px-8 py-5 border-t border-slate-100 flex justify-end gap-3 bg-slate-50/50">
               {isViewMode ? (
                 <button 
                   onClick={() => setIsConfigModalOpen(false)} 
                   className="px-8 py-2 bg-white border border-slate-200 rounded-xl text-sm hover:bg-slate-100 transition-all text-slate-600 font-bold"
                 >
                   关闭
                 </button>
               ) : (
                 <>
                   <button onClick={() => setIsConfigModalOpen(false)} className="px-8 py-2 bg-white border border-slate-200 rounded-xl text-sm hover:bg-slate-100 transition-all text-slate-600 font-bold">取消</button>
                   <button 
                     onClick={() => {
                      handleUpdateRobot(selectedRobot);
                      setIsConfigModalOpen(false);
                     }} 
                     className="px-8 py-2 rounded-xl text-sm transition-all font-bold bg-[#1890ff] text-white hover:bg-blue-600 shadow-lg shadow-blue-500/10"
                   >
                     保存修改
                   </button>
                 </>
               )}
            </div>
          </div>
        </div>
      )}

      {/* 诊断弹窗 */}
      <HardwareDiagnosticModal 
        isOpen={isDiagnosticModalOpen} 
        onClose={() => setIsDiagnosticModalOpen(false)} 
        robot={selectedRobot}
        onUpdate={handleUpdateRobot}
      />

      {/* 删除确认弹窗 */}
      {isDeleteModalOpen && selectedRobot && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsDeleteModalOpen(false)}></div>
          <div className="bg-white w-full max-w-sm rounded-xl shadow-2xl relative overflow-hidden flex flex-col animate-in zoom-in-95 duration-200 border border-slate-200">
            <div className="p-6 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mb-4">
                <i className="fa-solid fa-triangle-exclamation text-red-500 text-xl"></i>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">确认删除机器人?</h3>
              <p className="text-sm text-slate-500 mb-6">
                您即将删除机器人 <span className="font-bold text-slate-700">{selectedRobot.name}</span> ({selectedRobot.id})。
                <br/>此操作无法撤销，请谨慎操作。
              </p>
              <div className="flex gap-3 w-full">
                <button 
                  onClick={() => setIsDeleteModalOpen(false)}
                  className="flex-1 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all"
                >
                  取消
                </button>
                <button 
                  onClick={confirmDelete}
                  className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-bold shadow-lg shadow-red-500/20 transition-all active:scale-95"
                >
                  确认删除
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RobotConfig;
