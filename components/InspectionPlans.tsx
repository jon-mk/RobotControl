
import React, { useState } from 'react';
import { InspectionPlan } from '../types';

interface InspectionPlansProps {
  onEdit: (plan: InspectionPlan | null) => void;
}

const InspectionPlans: React.FC<InspectionPlansProps> = ({ onEdit }) => {
  const [plans] = useState<InspectionPlan[]>([
    { id: 'XJJH-BJ-YIZHUA...', name: '湖北武汉演示0203', type: '例行巡检', cycle: '一次性', pointCount: 19, robot: '湖北移动巡航机器人狗', nextRun: '--', status: true },
    { id: 'XJJH-BJ-YIZHUA...', name: '回原点', type: '例行巡检', cycle: '一次性', pointCount: 1, robot: '湖北移动巡航机器人狗', nextRun: '--', status: true },
    { id: 'XJJH-BJ-YIZHUA...', name: '湖北武汉智能巡检', type: '例行巡检', cycle: '一次性', pointCount: 17, robot: '湖北移动巡航机器人狗', nextRun: '--', status: true },
    { id: 'XJJH-BJ-YIZHUA...', name: '再来一次', type: '例行巡检', cycle: '一次性', pointCount: 14, robot: '湖北移动巡航机器人狗', nextRun: '--', status: true },
    { id: 'XJJH-BJ-YIZHUA...', name: '继续测试', type: '例行巡检', cycle: '一次性', pointCount: 14, robot: '湖北移动巡航机器人狗', nextRun: '--', status: true },
    { id: 'XJJH-BJ-YIZHUA...', name: '湖北武汉巡检演示0203', type: '例行巡检', cycle: '一次性', pointCount: 17, robot: '湖北移动巡航机器人狗', nextRun: '--', status: true },
    { id: 'XJJH-BJ-YIZHUA...', name: '湖北武汉越障', type: '例行巡检', cycle: '一次性', pointCount: 3, robot: '湖北移动巡航机器人狗', nextRun: '--', status: true },
    { id: 'XJJH-BJ-YIZHUA...', name: '湖北1', type: '例行巡检', cycle: '一次性', pointCount: 4, robot: '湖北移动巡航机器人狗', nextRun: '--', status: true },
    { id: 'XJJH-BJ-YIZHUA...', name: '测试32', type: '自定义', cycle: '日度', pointCount: 1, robot: '112', nextRun: '--', status: true },
  ]);

  return (
    <div className="p-6 bg-slate-50 h-full overflow-hidden flex flex-col">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-800 mb-1">智能巡检计划管理</h2>
          <p className="text-xs text-slate-500">湖北武汉数据中心</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => onEdit(null)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm flex items-center gap-2 transition-all"
          >
            <i className="fa-solid fa-plus"></i> 创建计划
          </button>
          <button className="bg-white border border-slate-300 text-slate-600 p-2 rounded hover:bg-slate-50">
            <i className="fa-solid fa-gear"></i>
          </button>
        </div>
      </div>

      <div className="bg-white rounded border border-slate-200 shadow-sm flex-1 flex flex-col min-h-0">
        <div className="p-4 border-b border-slate-100 flex gap-4">
          <div className="relative flex-1 max-w-xs">
            <input type="text" placeholder="请输入计划名称" className="w-full border border-slate-200 rounded px-3 py-1.5 text-sm" />
            <i className="fa-solid fa-magnifying-glass absolute right-3 top-2.5 text-slate-400 text-xs"></i>
          </div>
          <select className="border border-slate-200 rounded px-3 py-1.5 text-sm bg-white min-w-[150px]">
            <option>请选择计划类型</option>
          </select>
          <select className="border border-slate-200 rounded px-3 py-1.5 text-sm bg-white min-w-[150px]">
            <option>状态</option>
          </select>
        </div>

        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-[#fafafa] border-b border-slate-200 z-10">
              <tr className="text-[13px] text-slate-600 font-semibold">
                <th className="px-4 py-3">编号</th>
                <th className="px-4 py-3">计划名称</th>
                <th className="px-4 py-3">类型</th>
                <th className="px-4 py-3">巡检周期</th>
                <th className="px-4 py-3">点位数</th>
                <th className="px-4 py-3">执行机器人</th>
                <th className="px-4 py-3">下次执行</th>
                <th className="px-4 py-3">状态</th>
                <th className="px-4 py-3">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {plans.map((p, i) => (
                <tr key={i} className="text-sm text-slate-700 hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-4 mono text-xs text-slate-400 truncate max-w-[120px]">{p.id}</td>
                  <td className="px-4 py-4 text-blue-600 hover:underline cursor-pointer" onClick={() => onEdit(p)}>{p.name}</td>
                  <td className="px-4 py-4"><span className={`${p.type === '自定义' ? 'bg-white border border-slate-300 text-slate-600' : 'bg-slate-800 text-white'} px-2 py-0.5 rounded text-[10px]`}>{p.type}</span></td>
                  <td className="px-4 py-4">{p.cycle}</td>
                  <td className="px-4 py-4">{p.pointCount}</td>
                  <td className="px-4 py-4">{p.robot}</td>
                  <td className="px-4 py-4">{p.nextRun}</td>
                  <td className="px-4 py-4">
                    <div className={`w-10 h-5 rounded-full relative cursor-pointer ${p.status ? 'bg-blue-500' : 'bg-slate-300'}`}>
                      <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${p.status ? 'right-0.5' : 'left-0.5'}`}></div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-blue-500 flex gap-3 text-xs">
                    <button className="bg-blue-50 border border-blue-200 px-2 py-1 rounded hover:bg-blue-100">临时触发</button>
                    <button onClick={() => onEdit(p)} className="hover:underline pt-1">编辑</button>
                    <button className="hover:underline text-red-500 pt-1">删除</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-slate-200 flex justify-between items-center text-xs text-slate-500">
          <span>共 34 条</span>
          <div className="flex items-center gap-1">
            <button className="px-2 py-1 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50" disabled><i className="fa-solid fa-chevron-left"></i></button>
            <button className="px-2.5 py-1 bg-blue-600 text-white rounded">1</button>
            <button className="px-2.5 py-1 border border-slate-200 rounded hover:bg-slate-50">2</button>
            <button className="px-2 py-1 border border-slate-200 rounded hover:bg-slate-50"><i className="fa-solid fa-chevron-right"></i></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InspectionPlans;
