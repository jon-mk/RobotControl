
import React, { useState } from 'react';
import { Alarm, WorkOrder } from '../types';

interface AlarmListProps {
  onNavigateToOrder?: (order: WorkOrder) => void;
}

const AlarmList: React.FC<AlarmListProps> = ({ onNavigateToOrder }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAlarm, setSelectedAlarm] = useState<Alarm | null>(null);
  const [reviewResult, setReviewResult] = useState<'correct' | 'wrong' | null>(null);

  const alarms: Alarm[] = [
    { id: '1', name: '机房大门1', location: '武汉数据中心1楼-核心机房101', time: '2026-02-03 23:19', level: '重要', verifyStatus: '未校核', orderId: 'XJGD 2026-02-03 015', processStatus: '未处理', remark: '--' },
    { id: '2', name: '湖北移动消防在位告警', location: '武汉数据中心1楼-核心机房101', time: '2026-02-03 23:18', level: '重要', verifyStatus: '未校核', orderId: 'XJGD 2026-02-03 015', processStatus: '未处理', remark: '--' },
    { id: '3', name: '哈哈', location: '武汉数据中心1楼-核心机房101', time: '2026-02-03 23:18', level: '重要', verifyStatus: '未校核', orderId: 'XJGD 2026-02-03 015', processStatus: '未处理', remark: '--' },
    { id: '4', name: '那', location: '武汉数据中心1楼-核心机房101', time: '2026-02-03 23:17', level: '紧急', verifyStatus: '未校核', orderId: 'XJGD 2026-02-03 015', processStatus: '未处理', remark: '--' },
    { id: '5', name: '画', location: '武汉数据中心1楼-核心机房101', time: '2026-02-03 23:17', level: '重要', verifyStatus: '未校核', orderId: 'XJGD 2026-02-03 015', processStatus: '未处理', remark: '--' },
    { id: '6', name: '湖北移动房门状态告警', location: '武汉数据中心1楼-核心机房101', time: '2026-02-03 23:16', level: '重要', verifyStatus: '未校核', orderId: 'XJGD 2026-02-03 015', processStatus: '未处理', remark: '--' },
    { id: '7', name: '湖北武汉设备热谱', location: '武汉数据中心1楼-核心机房101', time: '2026-02-03 23:15', level: '紧急', verifyStatus: '未校核', orderId: 'XJGD 2026-02-03 015', processStatus: '未处理', remark: '--' },
  ];

  const handleOpenReview = (alarm: Alarm) => {
    setSelectedAlarm(alarm);
    setIsModalOpen(true);
    setReviewResult(null);
  };

  const handleAlarmNameClick = (alarm: Alarm) => {
    if (onNavigateToOrder) {
      // Construct a mock WorkOrder object based on the alarm's linked orderId
      const mockOrder: WorkOrder = {
        id: alarm.orderId.replace('XJGD ', 'XJGD-'),
        name: `湖北武汉演示0203 ${alarm.time.split(' ')[0].replace(/-/g, '')} ${alarm.time.split(' ')[1]}`,
        type: '例行巡检',
        method: '手动',
        status: '已完成',
        progress: 100,
        time: alarm.time,
        robot: '湖北移动巡航机器人狗'
      };
      onNavigateToOrder(mockOrder);
    }
  };

  return (
    <div className="p-6 bg-slate-50 h-full overflow-hidden flex flex-col relative">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-800 mb-1">异常告警清单</h2>
          <p className="text-xs text-slate-500">湖北武汉数据中心</p>
        </div>
        <div className="flex items-center gap-6 text-[11px] text-slate-400 font-medium">
          <div className="flex items-center gap-1.5">待校核: <span className="text-slate-900">201</span></div>
          <div className="flex items-center gap-1.5">识别正确: <span className="text-slate-900">8</span></div>
          <div className="flex items-center gap-1.5">识别错误: <span className="text-slate-900">3</span></div>
          <button className="bg-white border border-slate-200 text-slate-400 p-1.5 rounded hover:bg-slate-50">
            <i className="fa-solid fa-gear"></i>
          </button>
        </div>
      </div>

      <div className="bg-white rounded border border-slate-200 shadow-sm flex-1 flex flex-col min-h-0">
        <div className="p-4 border-b border-slate-100 flex gap-3">
          <div className="relative flex-1 max-w-[200px]">
            <input type="text" placeholder="请输入告警名称" className="w-full border border-slate-200 rounded px-3 py-1.5 text-xs" />
            <i className="fa-solid fa-magnifying-glass absolute right-3 top-2.5 text-slate-300 text-[10px]"></i>
          </div>
          <select className="border border-slate-200 rounded px-3 py-1.5 text-xs bg-white min-w-[140px] text-slate-400">
            <option>请选择告警校验状态</option>
          </select>
          <select className="border border-slate-200 rounded px-3 py-1.5 text-xs bg-white min-w-[140px] text-slate-400">
            <option>请选择告警等级</option>
          </select>
          <select className="border border-slate-200 rounded px-3 py-1.5 text-xs bg-white min-w-[140px] text-slate-400">
            <option>请选择巡检项类型</option>
          </select>
        </div>

        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-[#fafafa] border-b border-slate-100 z-10">
              <tr className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">
                <th className="px-4 py-3">告警名称</th>
                <th className="px-4 py-3">位置</th>
                <th className="px-4 py-3">时间</th>
                <th className="px-4 py-3">告警等级</th>
                <th className="px-4 py-3">人工校核状态</th>
                <th className="px-4 py-3">关联巡检任务</th>
                <th className="px-4 py-3">处理状态</th>
                <th className="px-4 py-3">处理备注</th>
                <th className="px-4 py-3">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {alarms.map((a, i) => (
                <tr key={i} className="text-[12px] text-slate-600 hover:bg-slate-50 transition-colors">
                  <td 
                    className="px-4 py-4 text-blue-600 hover:underline cursor-pointer font-medium"
                    onClick={() => handleAlarmNameClick(a)}
                  >
                    {a.name}
                  </td>
                  <td className="px-4 py-4">{a.location}</td>
                  <td className="px-4 py-4 text-slate-400">{a.time}</td>
                  <td className="px-4 py-4">
                    <span className={a.level === '紧急' ? 'text-red-500' : 'text-orange-500'}>{a.level}</span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="bg-blue-50 text-blue-500 border border-blue-100 px-2 py-0.5 rounded text-[10px]">{a.verifyStatus}</span>
                  </td>
                  <td className="px-4 py-4 text-blue-600">
                    <span className="text-slate-400">已完成</span> {a.orderId}
                  </td>
                  <td className="px-4 py-4">{a.processStatus}</td>
                  <td className="px-4 py-4 text-slate-300">{a.remark}</td>
                  <td className="px-4 py-4 flex gap-2">
                    <button onClick={() => handleOpenReview(a)} className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-[10px] transition-all">人工校核</button>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-[10px] transition-all">处理</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-slate-100 flex justify-between items-center text-[11px] text-slate-400">
          <div className="flex items-center gap-4">
            <span>共 212 条</span>
            <select className="border border-slate-200 rounded px-2 py-1 bg-white">
              <option>每页20条</option>
            </select>
          </div>
          <div className="flex items-center gap-1">
            <button className="px-2 py-1 border border-slate-100 rounded hover:bg-slate-50 disabled:opacity-30" disabled><i className="fa-solid fa-chevron-left"></i></button>
            <button className="px-2.5 py-1 bg-blue-600 text-white rounded font-medium">1</button>
            <button className="px-2.5 py-1 border border-slate-100 rounded hover:bg-slate-50 text-slate-600">2</button>
            <button className="px-2.5 py-1 border border-slate-100 rounded hover:bg-slate-50 text-slate-600">3</button>
            <button className="px-2.5 py-1 border border-slate-100 rounded hover:bg-slate-50 text-slate-600">4</button>
            <button className="px-2.5 py-1 border border-slate-100 rounded hover:bg-slate-50 text-slate-600">5</button>
            <span className="px-2 text-slate-300">...</span>
            <button className="px-2.5 py-1 border border-slate-100 rounded hover:bg-slate-50 text-slate-600">11</button>
            <button className="px-2 py-1 border border-slate-100 rounded hover:bg-slate-50"><i className="fa-solid fa-chevron-right text-slate-600"></i></button>
            <span className="ml-4">跳到</span>
            <input type="text" className="w-10 border border-slate-200 rounded px-2 py-1 text-center text-slate-600" />
            <span>页</span>
          </div>
        </div>
      </div>

      {/* Manual Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="bg-white w-full max-w-2xl rounded-lg shadow-2xl relative overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
              <div className="flex items-center gap-3">
                <div className="text-amber-500 bg-amber-50 w-6 h-6 flex items-center justify-center rounded">
                  <i className="fa-solid fa-bolt text-xs"></i>
                </div>
                <h3 className="text-sm font-bold text-slate-800">人工校核 <span className="text-[10px] font-normal text-slate-400 ml-2">(请确认算法识别结果是否正确，并提供必要的校核意见)</span></h3>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-300 hover:text-slate-600 transition-colors">
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 bg-slate-50/30">
              {/* Info Card */}
              <div className="bg-blue-50/50 rounded-lg p-4 mb-6 flex items-center gap-4 border border-blue-50">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-blue-500 shadow-sm border border-blue-100">
                  <i className="fa-regular fa-lightbulb"></i>
                </div>
                <div>
                  <h4 className="text-[13px] font-bold text-slate-800 mb-0.5">湖北武汉机房大门状态14</h4>
                  <p className="text-[11px] text-slate-400">巡检对象：房门状态</p>
                </div>
              </div>

              {/* Comparison Section */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <span className="text-[11px] text-slate-400 block mb-2 font-medium">算法识别结果</span>
                  <div className="bg-slate-100 border border-slate-200 rounded px-3 py-2 text-[12px] text-slate-400">未识别</div>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block mb-2 font-medium">巡检结果</span>
                  <div className="bg-slate-100 border border-slate-200 rounded px-3 py-2 text-[12px] text-slate-400">异常</div>
                </div>
              </div>

              {/* Preview */}
              <div className="mb-6">
                <span className="text-[11px] text-slate-400 block mb-2 font-medium">采集内容预览</span>
                <div className="flex bg-white rounded-lg border border-slate-100 overflow-hidden shadow-sm h-28">
                  <div className="w-1/3 h-full bg-slate-900 flex items-center justify-center">
                    <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=400")' }}></div>
                  </div>
                  <div className="flex-1 p-4 flex flex-col justify-center">
                    <span className="text-[11px] text-slate-400 mb-1">算法识别结果：未识别</span>
                    <button className="text-[11px] text-blue-600 hover:underline text-left">查看完整内容&gt;</button>
                  </div>
                </div>
              </div>

              {/* Results Selection */}
              <div className="mb-6">
                <span className="text-[11px] text-slate-400 block mb-2 font-medium">校核结果</span>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => setReviewResult('correct')}
                    className={`flex items-center gap-4 p-4 border rounded-lg transition-all text-left ${reviewResult === 'correct' ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' : 'border-slate-200 bg-white hover:border-blue-200'}`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${reviewResult === 'correct' ? 'border-blue-500 bg-blue-500 text-white' : 'border-slate-300 text-transparent'}`}>
                      <i className="fa-solid fa-check text-[10px]"></i>
                    </div>
                    <div>
                      <div className="text-[13px] font-bold text-slate-800">识别正确</div>
                      <div className="text-[10px] text-slate-400">算法识别结果与实际情况相符</div>
                    </div>
                  </button>
                  <button 
                    onClick={() => setReviewResult('wrong')}
                    className={`flex items-center gap-4 p-4 border rounded-lg transition-all text-left ${reviewResult === 'wrong' ? 'border-red-500 bg-red-50 ring-1 ring-red-500' : 'border-slate-200 bg-white hover:border-red-200'}`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${reviewResult === 'wrong' ? 'border-red-500 bg-red-500 text-white' : 'border-slate-300 text-transparent'}`}>
                      <i className="fa-solid fa-xmark text-[10px]"></i>
                    </div>
                    <div>
                      <div className="text-[13px] font-bold text-slate-800">识别错误</div>
                      <div className="text-[10px] text-slate-400">算法识别结果与实际情况不符</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Comments */}
              <div>
                <span className="text-[11px] text-slate-400 block mb-2 font-medium">校核意见</span>
                <textarea 
                  placeholder="请输入校核意见，说明校核理由或提供额外信息..." 
                  className="w-full border border-slate-200 rounded-lg p-3 text-xs h-24 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
                ></textarea>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setIsModalOpen(false)} className="px-6 py-1.5 border border-slate-200 rounded text-xs hover:bg-slate-50 transition-all font-medium text-slate-600">取消</button>
              <button onClick={() => setIsModalOpen(false)} className="px-6 py-1.5 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 transition-all font-medium shadow-sm">提交校核</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlarmList;
