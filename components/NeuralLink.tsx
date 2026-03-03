
import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { GoogleGenAI, Modality } from '@google/genai';
import { decode, decodeAudioData } from '../utils/audio';

const NeuralLink: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', content: '您好，我是 Cloudwise X1 智能巡检助手。我已接入 primary 神经网络，可以协助您分析巡检数据、诊断机器人状态或制定维护方案。', timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const initAudio = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    }
  };

  const speakResponse = async (text: string) => {
    try {
      initAudio();
      const ctx = audioContextRef.current!;
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      // Fixed: Use Modality.AUDIO for speech generation config
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: text.substring(0, 500) }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } },
        },
      });
      // Fixed: Safely access candidates without (response as any) casting
      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
        const source = ctx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(ctx.destination);
        source.start();
      }
    } catch (e) { console.error(e); }
  };

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      // Fixed: Follow guidelines for generateContent and text extraction
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [{ role: 'user', parts: [{ text: input }] }],
        config: {
          systemInstruction: "You are the Cloudwise X1 Intelligent Assistant, integrated into a robot management platform for Cloudwise. You are professional, technical, and helpful. You specialize in industrial robotics and inspection logistics. Speak primarily in Chinese as the user is in China."
        }
      });
      const aiText = response.text || "系统处理请求时遇到异常，请检查网络链路。";
      const assistantMsg: Message = { id: (Date.now() + 1).toString(), role: 'assistant', content: aiText, timestamp: Date.now() };
      setMessages(prev => [...prev, assistantMsg]);
      speakResponse(aiText);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { id: 'err', role: 'assistant', content: "通信链路中断，请稍后重试。", timestamp: Date.now() }]);
    } finally { setIsTyping(false); }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 md:p-10 space-y-6">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-lg p-4 ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-800'}`}>
              <div className="text-sm leading-relaxed">{msg.content}</div>
              <div className="mt-1 text-[10px] opacity-50">{new Date(msg.timestamp).toLocaleTimeString()}</div>
            </div>
          </div>
        ))}
        {isTyping && <div className="text-xs text-blue-500 italic mono animate-pulse">Assistant is thinking...</div>}
      </div>
      <div className="p-4 border-t border-slate-100 bg-slate-50">
        <div className="max-w-4xl mx-auto flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="输入指令或咨询机器人巡检问题..."
            className="flex-1 border border-slate-300 rounded px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button onClick={handleSend} disabled={isTyping} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded text-sm font-medium transition-all">发送</button>
        </div>
      </div>
    </div>
  );
};

export default NeuralLink;
