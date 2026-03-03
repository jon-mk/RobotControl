
import React, { useState } from 'react';
import { WorkOrder } from '../types';

interface WorkOrderDetailProps {
  order: WorkOrder | null;
  onBack: () => void;
}

const WorkOrderDetail: React.FC<WorkOrderDetailProps> = ({ order, onBack }) => {
  const [activeTab, setActiveTab] = useState('all');

  // Mock points data
  const points = [
    { id: 1, name: '湖北移动起始点1', mode: '普通模式', status: '已巡检', arrival: '已到达' },
    { id: 2, name: '湖北移动巡检点途经门2', mode: '普通模式', status: '已巡检', arrival: '已到达' },
    { id: 3, name: '湖北移动爬坡到达3', mode: '爬坡模式', status: '已巡检', arrival: '已到达' },
    { id: 4, name: '湖北移动爬坡到达切换正常点4', mode: '普通模式', status: '已巡检', arrival: '已到达' },
    { id: 5, name: '湖北移动设备指示灯1', mode: '普通模式', status: '已巡检', arrival: '已到达' },
    { id: 6, name: '核心机房101-北区点位', mode: '普通模式', status: order?.status === '已中断' ? '待续检' : '已巡检', arrival: order?.status === '已中断' ? '未到达' : '已到达' },
  ];

  if (!order) return null;

  const isInterrupted = order.status === '已中断';

  return (
    <div className="h-full bg-[#f0f2f5] flex flex-col overflow-hidden">
      {/* Back Header */}
      <div className="px-6 py-4 bg-white border-b border-slate-200 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="text-slate-500 hover:text-blue-600 transition-colors">
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h2 className="text-lg font-bold text-slate-800">任务详情记录</h2>
        </div>
        {isInterrupted && (
          <div className="flex items-center gap-3">
             <div className="flex flex-col items-end">
                <span className="text-[10px] text-orange-500 font-bold uppercase tracking-widest">任务待续检</span>
                <span className="text-[9px] text-slate-400">上次中断点: {order.interruptedPointId || 'XJDW-0076'}</span>
             </div>
             <button 
              onClick={() => alert(`正在发送续检指令：从点位 ${order.interruptedPointId || 'XJDW-0076'} 继续任务...`)}
              className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded text-xs font-bold flex items-center gap-2 shadow-lg shadow-orange-500/20 transition-all animate-pulse"
            >
              <i className="fa-solid fa-rotate-right"></i> 立即续检
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 flex min-h-0">
        {/* Left Side: Detail & Table */}
        <div className="flex-1 flex flex-col p-6 overflow-hidden">
          <div className="bg-white rounded-xl shadow-sm p-6 mb-4 shrink-0 relative overflow-hidden border border-slate-200">
            {isInterrupted && <div className="absolute top-0 left-0 w-2 h-full bg-orange-400 shadow-[2px_0_10px_rgba(251,146,60,0.4)]"></div>}
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{order.name}</h3>
                <div className="flex items-center gap-6 text-[11px] text-slate-400 font-medium">
                  <span>任务编号：{order.id}</span>
                  <span className="text-slate-200">|</span>
                  <span>执行机器人：{order.robot}</span>
                </div>
              </div>
              <div className="text-right flex flex-col items-end gap-2">
                <span className={`px-3 py-1 rounded text-[10px] font-bold text-white shadow-sm ${isInterrupted ? 'bg-orange-400' : 'bg-green-500'}`}>
                  {order.status}
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  PROGRESS: {isInterrupted ? '45%' : '100%'}
                </span>
              </div>
            </div>
            
            {/* Progress Visualization */}
            <div className="mt-8 relative h-10 flex items-center">
              <div className="absolute w-full h-1 bg-slate-100 rounded-full"></div>
              <div 
                className={`absolute h-1 rounded-full transition-all duration-1000 ${isInterrupted ? 'bg-orange-400 shadow-[0_0_8px_rgba(251,146,60,0.5)]' : 'bg-green-500'}`} 
                style={{ width: isInterrupted ? '45%' : '100%' }}
              ></div>
              {/* Point Markers */}
              {Array.from({length: 10}).map((_, i) => (
                <div 
                  key={i} 
                  className={`absolute w-3 h-3 rounded-full border-2 border-white shadow-sm z-10 transition-colors ${
                    i < 4.5 ? (isInterrupted ? 'bg-orange-400' : 'bg-green-500') : 'bg-slate-200'
                  }`}
                  style={{ left: `${i * 10}%` }}
                ></div>
              ))}
            </div>

            {isInterrupted && (
              <div className="mt-6 p-3 bg-orange-50 border border-orange-100 rounded-lg flex items-start gap-3">
                <i className="fa-solid fa-triangle-exclamation text-orange-500 mt-0.5"></i>
                <div className="text-[11px] text-orange-800 leading-relaxed font-medium">
                  系统检测到任务在第 7/14 个点位中断。可能原因：传感器超时。
                  您可以点击右上角“立即续检”或在下方列表选择点位重新启动。
                </div>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-sm flex-1 flex flex-col overflow-hidden border border-slate-200">
            <div className="flex border-b border-slate-100 px-4 bg-slate-50/30">
              {[
                { id: 'all', label: '任务清单' },
                { id: 'done', label: '已巡检' },
                { id: 'alarm', label: '异常点' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-6 text-sm transition-all font-bold border-b-2 ${activeTab === tab.id ? 'text-blue-600 border-blue-500' : 'text-slate-400 border-transparent hover:text-slate-600'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#fafafa] border-b border-slate-100 sticky top-0 z-10">
                  <tr className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">
                    <th className="px-6 py-4">SEQ</th>
                    <th className="px-6 py-4">点位名称</th>
                    <th className="px-6 py-4">模式</th>
                    <th className="px-6 py-4">当前状态</th>
                    <th className="px-6 py-4">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {points.map((p, i) => (
                    <tr key={i} className={`text-[13px] hover:bg-slate-50 transition-colors ${p.status === '待续检' ? 'bg-orange-50/40' : 'text-slate-600'}`}>
                      <td className="px-6 py-4 font-mono text-slate-400">{String(p.id).padStart(2, '0')}</td>
                      <td className="px-6 py-4 font-bold">{p.name}</td>
                      <td className="px-6 py-4 text-slate-500 text-xs">{p.mode}</td>
                      <td className="px-6 py-4">
                        <span className={`flex items-center gap-1.5 ${p.status === '待续检' ? 'text-orange-500 font-black animate-pulse' : ''}`}>
                          <div className={`w-1.5 h-1.5 rounded-full ${p.status === '待续检' ? 'bg-orange-500' : 'bg-green-500'}`}></div>
                          {p.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {p.status === '待续检' ? (
                          <button className="text-blue-600 hover:underline font-bold text-xs">以此点启动</button>
                        ) : (
                          <button className="text-slate-300 hover:text-blue-600 text-xs"><i className="fa-solid fa-magnifying-glass"></i> 数据</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Side: Payload Preview */}
        <div className="w-[400px] p-6 border-l border-slate-200 bg-white flex flex-col overflow-y-auto shrink-0 shadow-[-4px_0_15px_rgba(0,0,0,0.02)]">
          <div className="mb-8">
            <h4 className="text-xs font-black text-slate-400 mb-6 flex items-center gap-2 uppercase tracking-widest">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
              中断场景回溯
            </h4>
            
            <div className="bg-slate-900 rounded-xl overflow-hidden relative aspect-video shadow-2xl group border-4 border-slate-100">
               <div className="absolute top-3 left-3 z-10 text-[9px] bg-orange-500 text-white px-2 py-0.5 rounded-full font-black shadow-lg">中断帧</div>
               <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-500" />
               <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                   <i className="fa-solid fa-play text-white text-xs ml-0.5"></i>
                 </div>
               </div>
               <div className="absolute bottom-3 right-3 text-[9px] text-white/40 font-mono">2026-02-04 10:15:22</div>
            </div>
            
            <div className="mt-6 space-y-4">
               <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                 <span className="text-[10px] text-slate-400 font-bold uppercase block mb-3 tracking-tighter">传感器最后上报值</span>
                 <div className="grid grid-cols-2 gap-4">
                   <div>
                     <span className="text-[9px] text-slate-400 block mb-1">电量</span>
                     <span className="text-sm font-bold text-slate-700">42.5%</span>
                   </div>
                   <div>
                     <span className="text-[9px] text-slate-400 block mb-1">信号强度</span>
                     <span className="text-sm font-bold text-orange-500">不稳定</span>
                   </div>
                 </div>
               </div>
            </div>
          </div>

          <div className="mt-auto">
             <div className="flex flex-col gap-3">
               <button className="w-full bg-white border border-slate-200 text-slate-600 py-3 rounded-xl text-xs font-black hover:bg-slate-50 transition-all shadow-sm">
                 <i className="fa-solid fa-file-contract mr-2"></i> 生成异常报告
               </button>
               {isInterrupted && (
                 <button 
                  onClick={() => alert('立即执行断点续检任务')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-xs font-black transition-all shadow-lg shadow-blue-500/20"
                 >
                    从第 7 点位续检任务
                 </button>
               )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkOrderDetail;
