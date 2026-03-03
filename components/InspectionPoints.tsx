
import React, { useState } from 'react';
import { InspectionPoint } from '../types';

interface InspectionPointsProps {
  onEdit: (point: InspectionPoint | null) => void;
}

const InspectionPoints: React.FC<InspectionPointsProps> = ({ onEdit }) => {
  const [points] = useState<InspectionPoint[]>([
    { id: 'XJDW-0072', name: '湖北移动爬坡到达切换正常点4', type: '途径点', location: '湖北武汉数据中心', inspectionType: '--', mode: '普通模式', coords: 'x: 6.287, y: 21.669', status: true },
    { id: 'XJDW-0095', name: '湖北移动回门口原点15', type: '充电桩', location: '核心机房101', inspectionType: '--', mode: '普通模式', coords: 'x: -0.038, y: 15.221', status: true },
    { id: 'XJDW-0070', name: '湖北移动巡检点途径门2', type: '途径点', location: '核心机房101', inspectionType: '--', mode: '普通模式', coords: 'x: 10.533, y: 12.110', status: true },
    { id: 'XJDW-0094', name: '湖北武汉机房大门状态14', type: '巡检点位', location: '核心机房101', inspectionType: '房门状态', mode: '普通模式', coords: 'x: 10.529, y: 10.221', status: true },
    { id: 'XJDW-0076', name: '湖北移动消防在位13', type: '巡检点位', location: '核心机房101', inspectionType: '消防在位', mode: '普通模式', coords: 'x: 9.406, y: 9.112', status: true },
    { id: 'XJDW-0093', name: '湖北武汉设备温度左边12', type: '巡检点位', location: '核心机房101', inspectionType: '设备热谱', mode: '普通模式', coords: 'x: 9.383, y: 8.552', status: true },
  ]);

  return (
    <div className="p-6 bg-slate-50 h-full overflow-hidden flex flex-col">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-800 mb-1">智能巡检点位管理</h2>
          <p className="text-xs text-slate-500">湖北武汉数据中心</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => onEdit(null)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm flex items-center gap-2 transition-all"
          >
            <i className="fa-solid fa-plus"></i> 添加点位
          </button>
          <button className="bg-white border border-slate-300 text-slate-600 p-2 rounded hover:bg-slate-50">
            <i className="fa-solid fa-gear"></i>
          </button>
        </div>
      </div>

      <div className="bg-white rounded border border-slate-200 shadow-sm flex-1 flex flex-col min-h-0">
        <div className="p-4 border-b border-slate-100 flex gap-4">
          <div className="relative flex-1 max-w-xs">
            <input type="text" placeholder="请输入点位名称" className="w-full border border-slate-200 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
            <i className="fa-solid fa-magnifying-glass absolute right-3 top-2.5 text-slate-400 text-xs"></i>
          </div>
          <select className="border border-slate-200 rounded px-3 py-1.5 text-sm bg-white min-w-[150px]">
            <option>请选择巡检项类型</option>
          </select>
          <select className="border border-slate-200 rounded px-3 py-1.5 text-sm bg-white min-w-[150px]">
            <option>状态</option>
          </select>
        </div>

        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-[#fafafa] border-b border-slate-200">
              <tr className="text-[13px] text-slate-600 font-semibold">
                <th className="px-4 py-3">点位编号</th>
                <th className="px-4 py-3">点位名称</th>
                <th className="px-4 py-3">点位类型</th>
                <th className="px-4 py-3">巡检项类型</th>
                <th className="px-4 py-3">机器人模式</th>
                <th className="px-4 py-3">状态</th>
                <th className="px-4 py-3">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {points.map((p, i) => (
                <tr key={i} className="text-sm text-slate-700 hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-4 mono text-xs">{p.id}</td>
                  <td 
                    className="px-4 py-4 text-blue-600 hover:underline cursor-pointer"
                    onClick={() => onEdit(p)}
                  >
                    {p.name}
                  </td>
                  <td className="px-4 py-4">{p.type}</td>
                  <td className="px-4 py-4">{p.inspectionType}</td>
                  <td className="px-4 py-4">{p.mode}</td>
                  <td className="px-4 py-4">
                    <div className={`w-10 h-5 rounded-full relative cursor-pointer ${p.status ? 'bg-blue-500' : 'bg-slate-300'}`}>
                      <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${p.status ? 'right-0.5' : 'left-0.5'}`}></div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-blue-500 flex gap-3 text-xs">
                    <button onClick={() => onEdit(p)} className="hover:underline">编辑</button>
                    <button className="hover:underline text-red-500">删除</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-slate-200 flex justify-between items-center text-xs text-slate-500">
          <span>共 95 条</span>
          <div className="flex items-center gap-1">
            <button className="px-2 py-1 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50" disabled><i className="fa-solid fa-chevron-left"></i></button>
            <button className="px-2.5 py-1 bg-blue-600 text-white rounded">1</button>
            <button className="px-2.5 py-1 border border-slate-200 rounded hover:bg-slate-50">2</button>
            <button className="px-2.5 py-1 border border-slate-200 rounded hover:bg-slate-50">3</button>
            <button className="px-2 py-1 border border-slate-200 rounded hover:bg-slate-50"><i className="fa-solid fa-chevron-right"></i></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InspectionPoints;
