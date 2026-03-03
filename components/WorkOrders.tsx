
import React, { useState } from 'react';
import { WorkOrder } from '../types';

interface WorkOrdersProps {
  onDetail: (order: WorkOrder) => void;
}

const WorkOrders: React.FC<WorkOrdersProps> = ({ onDetail }) => {
  const [orders, setOrders] = useState<WorkOrder[]>([
    { id: 'XJGD-2026-02-04-001', name: '临时中断巡检任务 0204', type: '例行巡检', method: '手动', status: '已中断', progress: 45, time: '2026-02-04 10:02:01', robot: '湖北移动巡航机器人狗', interruptedPointId: 'XJDW-0076' },
    { id: 'XJGD-2026-02-03-015', name: '湖北武汉演示0203 20260203 23:02', type: '例行巡检', method: '手动', status: '已完成', progress: 100, time: '2026-02-03 23:02:01', robot: '湖北移动巡航机器人狗' },
    { id: 'XJGD-2026-02-03-014', name: '回原点 20260203 22:22', type: '例行巡检', method: '手动', status: '已完成', progress: 100, time: '2026-02-03 22:22:11', robot: '湖北移动巡航机器人狗' },
    { id: 'XJGD-2026-02-03-013', name: '湖北武汉智能巡检 20260203 22:04', type: '例行巡检', method: '手动', status: '已完成', progress: 100, time: '2026-02-03 22:04:01', robot: '湖北移动巡航机器人狗' },
    { id: 'XJGD-2026-02-03-012', name: '再来一次 20260203 21:09', type: '例行巡检', method: '手动', status: '已完成', progress: 92, time: '2026-02-03 21:09:00', robot: '湖北移动巡航机器人狗' },
  ]);

  const handleResume = (e: React.MouseEvent, order: WorkOrder) => {
    e.stopPropagation();
    alert(`触发续检！任务: ${order.id}\n将从点位: ${order.interruptedPointId} 继续执行。`);
    // Logic to update backend state would go here
  };

  return (
    <div className="p-6 bg-slate-50 h-full overflow-hidden flex flex-col">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-800 mb-1">智能巡检任务</h2>
          <p className="text-xs text-slate-500">湖北武汉数据中心</p>
        </div>
        <div className="flex gap-3">
           <div className="bg-orange-50 border border-orange-100 rounded px-3 py-1.5 flex items-center gap-2">
            <i className="fa-solid fa-triangle-exclamation text-orange-400 text-xs"></i>
            <span className="text-[11px] text-orange-600 font-medium">当前有 1 个中断任务待续检</span>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm transition-all shadow-sm">
            定制巡检报告
          </button>
        </div>
      </div>

      <div className="bg-white rounded border border-slate-200 shadow-sm flex-1 flex flex-col min-h-0">
        <div className="p-4 border-b border-slate-100 flex gap-4">
          <div className="relative flex-1 max-w-xs">
            <input type="text" placeholder="请输入任务名称" className="w-full border border-slate-200 rounded px-3 py-1.5 text-sm" />
            <i className="fa-solid fa-magnifying-glass absolute right-3 top-2.5 text-slate-400 text-xs"></i>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#fafafa] border-b border-slate-200">
              <tr className="text-[13px] text-slate-600 font-semibold">
                <th className="px-4 py-3">任务编号</th>
                <th className="px-4 py-3">任务名称</th>
                <th className="px-4 py-3">任务类型</th>
                <th className="px-4 py-3">状态</th>
                <th className="px-4 py-3">进度</th>
                <th className="px-4 py-3">执行机器人</th>
                <th className="px-4 py-3">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((o, i) => (
                <tr key={i} className={`text-sm text-slate-700 hover:bg-slate-50 transition-colors ${o.status === '已中断' ? 'bg-orange-50/30' : ''}`}>
                  <td className="px-4 py-4 mono text-xs">{o.id}</td>
                  <td 
                    className="px-4 py-4 text-blue-600 hover:underline cursor-pointer font-medium"
                    onClick={() => onDetail(o)}
                  >
                    {o.name}
                  </td>
                  <td className="px-4 py-4"><span className="bg-slate-800 text-white px-2 py-0.5 rounded text-[10px]">{o.type}</span></td>
                  <td className="px-4 py-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      o.status === '已完成' ? 'bg-green-100 text-green-700' : 
                      o.status === '已中断' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {o.status}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div className={`h-full ${o.status === '已中断' ? 'bg-orange-400' : 'bg-green-500'}`} style={{ width: `${o.progress}%` }}></div>
                      </div>
                      <span className="text-[10px] text-slate-500">{o.progress}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">{o.robot}</td>
                  <td className="px-4 py-4 text-blue-500 flex gap-4 text-xs">
                    {o.status === '已中断' && (
                      <button 
                        onClick={(e) => handleResume(e, o)}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-2 py-0.5 rounded transition-all flex items-center gap-1"
                      >
                        <i className="fa-solid fa-play text-[10px]"></i> 续检
                      </button>
                    )}
                    <button onClick={() => onDetail(o)} title="查看详情" className="hover:text-blue-700"><i className="fa-regular fa-eye"></i></button>
                    <button title="下载报告" className="hover:text-blue-700"><i className="fa-solid fa-download"></i></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default WorkOrders;
