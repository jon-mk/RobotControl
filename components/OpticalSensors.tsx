
import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';

const OpticalSensors: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        analyzeImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async (base64: string) => {
    setIsProcessing(true);
    setAnalysis('');
    try {
      const base64Data = base64.split(',')[1];
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [{ parts: [{ inlineData: { data: base64Data, mimeType: 'image/jpeg' } }, { text: "请以 Cloudwise X1 机器人视觉系统的视角分析此图像。识别工业环境中的设备、可能的异常（如漏油、发热、门禁异常）并给出巡检建议。请使用中文。" }] }]
      });
      setAnalysis(response.text || "未能解析视觉数据。");
    } catch (err) {
      console.error(err);
      setAnalysis("错误：视觉处理单元加载失败。");
    } finally { setIsProcessing(false); }
  };

  return (
    <div className="h-full grid grid-cols-1 lg:grid-cols-2 bg-white">
      <div className="border-r border-slate-200 p-10 flex flex-col items-center justify-center bg-slate-50 relative">
        {selectedImage ? (
          <img src={selectedImage} alt="Input" className="max-w-full max-h-[70vh] rounded shadow-2xl border-4 border-white" />
        ) : (
          <div className="text-center">
            <div className="w-16 h-16 bg-white border border-slate-200 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
              <i className="fa-solid fa-camera text-2xl"></i>
            </div>
            <p className="text-sm text-slate-500 mb-6">上传现场图像或视频帧进行 AI 视觉分析</p>
            <label className="bg-blue-600 text-white px-8 py-3 rounded text-sm font-bold cursor-pointer hover:bg-blue-700 transition-all">
              上传数据流
              <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
            </label>
          </div>
        )}
      </div>

      <div className="p-10 flex flex-col">
        <div className="flex items-center justify-between mb-10 pb-4 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <i className="fa-solid fa-microchip text-blue-600"></i> AI 视觉诊断报告
          </h2>
          {isProcessing && <div className="text-xs text-blue-500 animate-pulse font-bold">处理中...</div>}
        </div>

        <div className="flex-1 overflow-y-auto">
          {analysis ? (
            <div className="prose prose-sm text-slate-600 whitespace-pre-wrap leading-relaxed">
              {analysis}
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-300 italic text-sm">
              等待视觉负载输入...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OpticalSensors;
