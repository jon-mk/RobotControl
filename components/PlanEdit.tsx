
import React, { useState } from 'react';
import { InspectionPlan } from '../types';

interface PlanEditProps {
  plan: InspectionPlan | null;
  onBack: () => void;
}

const PlanEdit: React.FC<PlanEditProps> = ({ plan, onBack }) => {
  const [activeTab, setActiveTab] = useState<'basic' | 'points' | 'execution'>('basic');
  const [formData, setFormData] = useState({
    name: plan?.name || '',
    type: '例行巡检',
    robot: plan?.robot || '',
    desc: '',
    enabled: true,
    selectedPoints: [] as string[],
    dateRange: '',
    cycle: '一次性',
    time: ''
  });

  const availablePoints = [
    '湖北武汉机房大门状态14',
    '湖北移动消防在位13',
    '湖北武汉设备温度左边12',
    '湖北武汉设备温度右11',
    '湖北武汉设备温度10左',
    '湖北武汉设备温度9右',
    '湖北武汉设备门锁8右边',
    '湖北武汉设备门锁左边7'
  ];

  const handleTogglePoint = (point: string) => {
    setFormData(prev => ({
      ...prev,
      selectedPoints: prev.selectedPoints.includes(point)
        ? prev.selectedPoints.filter(p => p !== point)
        : [...prev.selectedPoints, point]
    }));
  };

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-200 flex items-center gap-4">
        <button onClick={onBack} className="text-slate-500 hover:text-blue-600 transition-colors">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2 className="text-lg font-bold text-slate-800">智能巡检计划管理</h2>
      </div>

      {/* Tabs */}
      <div className="px-6 flex border-b border-slate-100">
        {[
          { id: 'basic', label: '基本信息' },
          { id: 'points', label: '点位选择' },
          { id: 'execution', label: '执行计划' }
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`py-4 px-6 text-sm font-medium border-b-2 transition-all ${activeTab === tab.id ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-6xl mx-auto h-full flex flex-col">
          
          {/* Section Header */}
          <div className="mb-6 flex items-center gap-2">
            <div className="w-1 h-4 bg-blue-500 rounded"></div>
            <span className="text-sm font-bold text-slate-800 uppercase tracking-wide">
              {activeTab === 'basic' ? '基本信息' : activeTab === 'points' ? '巡检点位路线' : '巡检计划配置'}
            </span>
          </div>

          {activeTab === 'basic' && (
            <div className="space-y-6">
              <p className="text-xs text-slate-400 mb-8 font-normal">创建新的巡检计划并设置执行计划</p>
              
              <div className="space-y-6 max-w-4xl">
                <div className="flex items-center gap-4">
                  <label className="w-24 text-sm text-slate-600 text-right"><span className="text-red-500 mr-1">*</span>计划名称：</label>
                  <div className="flex-1 relative">
                    <input 
                      type="text" 
                      maxLength={64}
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      placeholder="请输入任务名称"
                      className="w-full border border-slate-200 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" 
                    />
                    <span className="absolute right-3 top-2.5 text-[10px] text-slate-400">{formData.name.length}/64</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <label className="w-24 text-sm text-slate-600 text-right"><span className="text-red-500 mr-1">*</span>计划类型：</label>
                  <div className="flex gap-8 text-sm text-slate-600">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" checked={formData.type === '例行巡检'} onChange={() => setFormData({...formData, type: '例行巡检'})} className="w-4 h-4 accent-blue-600" />
                      例行巡检
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" checked={formData.type === '专项巡检'} onChange={() => setFormData({...formData, type: '专项巡检'})} className="w-4 h-4 accent-blue-600" />
                      专项巡检
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" checked={formData.type === '自定义'} onChange={() => setFormData({...formData, type: '自定义'})} className="w-4 h-4 accent-blue-600" />
                      自定义
                    </label>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <label className="w-24 text-sm text-slate-600 text-right"><span className="text-red-500 mr-1">*</span>执行机器人：</label>
                  <select 
                    value={formData.robot}
                    onChange={e => setFormData({...formData, robot: e.target.value})}
                    className="flex-1 border border-slate-200 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                  >
                    <option value="">请选择执行机器人</option>
                    <option value="湖北移动巡航机器人狗">湖北移动巡航机器人狗</option>
                  </select>
                </div>

                <div className="flex items-start gap-4">
                  <label className="w-24 text-sm text-slate-600 text-right pt-2">计划描述：</label>
                  <div className="flex-1 relative">
                    <textarea 
                      placeholder="请输入计划描述"
                      maxLength={500}
                      value={formData.desc}
                      onChange={e => setFormData({...formData, desc: e.target.value})}
                      className="w-full border border-slate-200 rounded px-3 py-2 text-sm h-32 resize-none focus:outline-none focus:ring-1 focus:ring-blue-500"
                    ></textarea>
                    <span className="absolute right-3 bottom-2 text-[10px] text-slate-400">{formData.desc.length}/500</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <label className="w-24 text-sm text-slate-600 text-right">启用该计划：</label>
                  <div 
                    onClick={() => setFormData({...formData, enabled: !formData.enabled})}
                    className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${formData.enabled ? 'bg-blue-500' : 'bg-slate-300'}`}
                  >
                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${formData.enabled ? 'right-0.5' : 'left-0.5'}`}></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'points' && (
            <div className="flex-1 flex gap-8 min-h-0">
              {/* Left Column: Selection */}
              <div className="w-[45%] flex flex-col border border-slate-100 rounded-lg">
                <div className="p-4 bg-slate-50/50 border-b border-slate-100 rounded-t-lg">
                  <span className="text-xs font-bold text-slate-600 uppercase">可选巡检点位</span>
                </div>
                <div className="p-4">
                  <div className="relative mb-4">
                    <input type="text" placeholder="搜索点位名称" className="w-full border border-slate-200 rounded px-3 py-1.5 text-xs pr-8" />
                    <i className="fa-solid fa-magnifying-glass absolute right-3 top-2 text-slate-300"></i>
                  </div>
                  <div className="overflow-auto max-h-[500px] space-y-1">
                    <div className="flex items-center gap-2 text-sm text-slate-700 py-1">
                      <i className="fa-solid fa-angle-down text-[10px] text-slate-400"></i>
                      <input type="checkbox" className="w-3.5 h-3.5 accent-blue-600" />
                      <span className="text-xs font-medium">核心机房101</span>
                    </div>
                    <div className="ml-6 space-y-1">
                      {availablePoints.map((p, i) => (
                        <label key={i} className="flex items-center gap-3 py-1.5 px-2 hover:bg-slate-50 rounded cursor-pointer group transition-colors">
                          <input 
                            type="checkbox" 
                            checked={formData.selectedPoints.includes(p)}
                            onChange={() => handleTogglePoint(p)}
                            className="w-3.5 h-3.5 accent-blue-600" 
                          />
                          <span className="text-xs text-slate-600 group-hover:text-blue-600">{p}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Route */}
              <div className="flex-1 flex flex-col border border-slate-100 rounded-lg bg-white relative">
                <div className="p-4 bg-slate-50/50 border-b border-slate-100 rounded-t-lg">
                  <span className="text-xs font-bold text-slate-600 uppercase">巡检点位路线</span>
                </div>
                
                <div className="flex-1 overflow-auto flex flex-col items-center justify-center">
                  {formData.selectedPoints.length === 0 ? (
                    <div className="flex flex-col items-center text-slate-300">
                      <div className="w-20 h-20 bg-slate-50 rounded-xl flex items-center justify-center mb-4 border border-slate-100">
                        <i className="fa-solid fa-inbox text-3xl opacity-20"></i>
                      </div>
                      <span className="text-xs">请从左侧列表选择</span>
                    </div>
                  ) : (
                    <div className="w-full p-4 space-y-2">
                      {formData.selectedPoints.map((p, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-100 rounded-lg group">
                          <i className="fa-solid fa-grip-vertical text-slate-200 cursor-grab"></i>
                          <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 text-[10px] flex items-center justify-center font-bold">
                            {i + 1}
                          </div>
                          <span className="text-xs text-slate-600 font-medium">{p}</span>
                          <button onClick={() => handleTogglePoint(p)} className="ml-auto text-slate-300 hover:text-red-500 transition-colors">
                            <i className="fa-solid fa-xmark"></i>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="p-4 text-[10px] text-slate-400 italic">
                  提示：拖拽点位调整巡检顺序
                </div>
              </div>
            </div>
          )}

          {activeTab === 'execution' && (
            <div className="space-y-8 max-w-4xl">
              <div className="flex items-center gap-4">
                <label className="w-24 text-sm text-slate-600 text-right"><span className="text-red-500 mr-1">*</span>计划有效期：</label>
                <div className="flex-1 relative max-w-md">
                  <input 
                    type="text" 
                    placeholder="开始日期  ~  结束日期" 
                    className="w-full border border-slate-200 rounded px-3 py-2 text-sm pr-10 focus:outline-none focus:ring-1 focus:ring-blue-500" 
                    readOnly 
                  />
                  <i className="fa-regular fa-calendar absolute right-3 top-2.5 text-slate-400"></i>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <label className="w-24 text-sm text-slate-600 text-right"><span className="text-red-500 mr-1">*</span>巡检周期：</label>
                <div className="flex bg-slate-100 p-1 rounded-lg">
                  {['一次性', '日度', '周度', '月度'].map(cycle => (
                    <button 
                      key={cycle}
                      onClick={() => setFormData({...formData, cycle})}
                      className={`px-6 py-1.5 text-xs rounded-md transition-all font-medium ${formData.cycle === cycle ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                      {cycle}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4">
                <label className="w-24 text-sm text-slate-600 text-right"><span className="text-red-500 mr-1">*</span>巡检时间：</label>
                <div className="flex-1 relative max-w-md">
                  <input 
                    type="text" 
                    placeholder="请选择巡检时间" 
                    className="w-full border border-slate-200 rounded px-3 py-2 text-sm pr-10 focus:outline-none focus:ring-1 focus:ring-blue-500" 
                    readOnly 
                  />
                  <i className="fa-regular fa-calendar absolute right-3 top-2.5 text-slate-400"></i>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-6 py-4 border-t border-slate-100 flex gap-3 bg-white">
        <button 
          onClick={onBack} 
          className="px-6 py-2 border border-slate-200 rounded text-sm hover:bg-slate-50 transition-all font-medium text-slate-600"
        >
          取消
        </button>
        
        {activeTab === 'basic' && (
          <button 
            onClick={() => setActiveTab('points')} 
            className="px-6 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-all shadow-sm font-medium"
          >
            下一步
          </button>
        )}

        {activeTab === 'points' && (
          <>
            <button 
              onClick={() => setActiveTab('basic')} 
              className="px-6 py-2 border border-slate-200 rounded text-sm hover:bg-slate-50 transition-all font-medium text-slate-600"
            >
              上一步
            </button>
            <button 
              onClick={() => setActiveTab('execution')} 
              className="px-6 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-all shadow-sm font-medium"
            >
              下一步
            </button>
          </>
        )}

        {activeTab === 'execution' && (
          <>
            <button 
              onClick={() => setActiveTab('points')} 
              className="px-6 py-2 border border-slate-200 rounded text-sm hover:bg-slate-50 transition-all font-medium text-slate-600"
            >
              上一步
            </button>
            <button 
              onClick={onBack} 
              className="px-6 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-all shadow-sm flex items-center gap-2 font-medium"
            >
              <i className="fa-regular fa-save"></i> 保存计划
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default PlanEdit;
