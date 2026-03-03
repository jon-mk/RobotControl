
import React, { useState } from 'react';
import { InspectionPoint } from '../types';

interface PointEditProps {
  point: InspectionPoint | null;
  onBack: () => void;
}

const PointEdit: React.FC<PointEditProps> = ({ point, onBack }) => {
  const [activeTab, setActiveTab] = useState<'basic' | 'coords'>('basic');
  const [formData, setFormData] = useState({
    type: point?.type || '途径点',
    name: point?.name || '',
    desc: point?.description || '',
    robot: '湖北移动巡航机器人狗',
    mode: point?.mode || '普通模式',
    x: point?.coords?.split(',')[0].replace('x: ', '') || '0.0',
    y: point?.coords?.split(',')[1]?.replace(' y: ', '') || '0.0',
    yaw: '0.0',
    isStation: true
  });

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-200 flex items-center gap-4">
        <button onClick={onBack} className="text-slate-500 hover:text-blue-600 transition-colors">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-lg font-bold text-slate-800">智能巡检点位管理</h2>
      </div>

      {/* Tabs */}
      <div className="px-6 flex border-b border-slate-100">
        <button 
          onClick={() => setActiveTab('basic')}
          className={`py-4 px-6 text-sm font-medium border-b-2 transition-all ${activeTab === 'basic' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
        >
          基本信息
        </button>
        <button 
          onClick={() => setActiveTab('coords')}
          className={`py-4 px-6 text-sm font-medium border-b-2 transition-all ${activeTab === 'coords' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
        >
          位置坐标
        </button>
      </div>

      {/* Form Content */}
      <div className="flex-1 overflow-y-auto p-8 max-w-5xl">
        <div className="mb-6 flex items-center gap-2">
          <div className="w-1 h-4 bg-blue-500 rounded"></div>
          <span className="text-sm font-bold text-slate-800 uppercase tracking-wide">{activeTab === 'basic' ? '基本信息' : '位置坐标'}</span>
        </div>
        <p className="text-xs text-slate-400 mb-8">{activeTab === 'basic' ? '设置巡检点位的基本信息' : '设置巡检点位的空间坐标'}</p>

        {activeTab === 'basic' ? (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <label className="w-24 text-sm text-slate-600 text-right"><span className="text-red-500 mr-1">*</span>点位类型：</label>
              <select 
                value={formData.type}
                onChange={e => setFormData({...formData, type: e.target.value})}
                className="flex-1 border border-slate-200 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
              >
                <option>途径点</option>
                <option>巡检点位</option>
                <option>充电桩</option>
              </select>
            </div>
            
            <div className="flex items-start gap-4">
              <label className="w-24 text-sm text-slate-600 text-right pt-2"><span className="text-red-500 mr-1">*</span>点位名称：</label>
              <div className="flex-1">
                <div className="relative">
                  <input 
                    type="text" 
                    maxLength={64}
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    placeholder="请输入点位名称"
                    className="w-full border border-slate-200 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" 
                  />
                  <span className="absolute right-3 top-2.5 text-[10px] text-slate-400">{formData.name.length} / 64</span>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <label className="w-24 text-sm text-slate-600 text-right pt-2">点位描述：</label>
              <div className="flex-1">
                <div className="relative">
                  <textarea 
                    rows={4}
                    maxLength={500}
                    value={formData.desc}
                    onChange={e => setFormData({...formData, desc: e.target.value})}
                    placeholder="输入点位描述"
                    className="w-full border border-slate-200 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none" 
                  />
                  <span className="absolute right-3 bottom-2 text-[10px] text-slate-400">{formData.desc.length} / 500</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-x-12 gap-y-6">
              <div className="flex items-center gap-4">
                <label className="w-24 text-sm text-slate-600 text-right">选择机器人：</label>
                <select className="flex-1 border border-slate-200 rounded px-3 py-2 text-sm bg-white">
                  <option>湖北移动巡航机器人狗</option>
                </select>
              </div>
              <div className="flex items-center">
                <button className="bg-blue-50 text-blue-600 text-[11px] px-3 py-1.5 rounded border border-blue-200 hover:bg-blue-100 transition-all font-medium">获取机器人坐标</button>
              </div>
              
              <div className="flex items-center gap-4 col-span-2">
                <label className="w-24 text-sm text-slate-600 text-right">机器人模式：</label>
                <select className="max-w-md flex-1 border border-slate-200 rounded px-3 py-2 text-sm bg-white">
                  <option>普通模式</option>
                  <option>静默模式</option>
                </select>
              </div>

              <div className="flex items-center gap-4">
                <label className="w-24 text-sm text-slate-600 text-right">X坐标：</label>
                <input type="text" value={formData.x} onChange={e => setFormData({...formData, x: e.target.value})} className="flex-1 border border-slate-200 rounded px-3 py-2 text-sm" />
              </div>
              <div className="flex items-center gap-4">
                <label className="w-24 text-sm text-slate-600 text-right">Y坐标：</label>
                <input type="text" value={formData.y} onChange={e => setFormData({...formData, y: e.target.value})} className="flex-1 border border-slate-200 rounded px-3 py-2 text-sm" />
              </div>

              <div className="flex items-center gap-4">
                <label className="w-24 text-sm text-slate-600 text-right">位姿朝向：</label>
                <div className="flex-1 relative">
                  <input type="text" value={formData.yaw} onChange={e => setFormData({...formData, yaw: e.target.value})} className="w-full border border-slate-200 rounded px-3 py-2 text-sm pr-6" />
                  <span className="absolute right-3 top-2.5 text-slate-400 text-xs">°</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <label className="w-24 text-sm text-slate-600 text-right">是否驻点：</label>
                <div 
                  onClick={() => setFormData({...formData, isStation: !formData.isStation})}
                  className={`w-10 h-5 rounded-full relative cursor-pointer ${formData.isStation ? 'bg-blue-500' : 'bg-slate-300'}`}
                >
                  <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${formData.isStation ? 'right-0.5' : 'left-0.5'}`}></div>
                </div>
                <span className="text-xs text-slate-500 ml-2">{formData.isStation ? '是' : '否'}</span>
              </div>
            </div>

            <div className="bg-blue-50/50 border border-blue-100 p-4 rounded text-[11px] text-blue-600 flex items-center gap-2">
              <i className="fa-solid fa-circle-info"></i>
              坐标信息将用于机器人导航和定位，请确保准确性
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-slate-100 flex gap-4">
        <button onClick={onBack} className="px-6 py-2 border border-slate-200 rounded text-sm hover:bg-slate-50 transition-all">取消</button>
        {activeTab === 'basic' ? (
          <button onClick={() => setActiveTab('coords')} className="px-6 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-all shadow-sm">下一步</button>
        ) : (
          <>
            <button onClick={() => setActiveTab('basic')} className="px-6 py-2 border border-slate-200 rounded text-sm hover:bg-slate-50 transition-all">上一步</button>
            <button onClick={onBack} className="px-6 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-all shadow-sm flex items-center gap-2">
              <i className="fa-regular fa-save"></i> 保存点位
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default PointEdit;
