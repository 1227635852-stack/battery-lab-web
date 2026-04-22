import { motion } from "motion/react";
import { ShieldAlert, AlertTriangle, Activity, BarChart3, Clock, Zap } from "lucide-react";

export default function DamagePrediction() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-8 space-y-8 max-w-7xl mx-auto w-full"
    >
      <div className="flex justify-between items-end mb-8 text-slate-800">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-primary mb-2 block">失效分析</span>
          <h2 className="text-4xl font-black tracking-tight leading-none">损伤预测</h2>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-rose-50 text-rose-600 rounded-lg text-xs font-bold border border-rose-100">
          <AlertTriangle size={14} /> 警告：检测到缺陷
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-3 space-y-6">
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-rose-50 rounded-full -mr-32 -mt-32 opacity-50 blur-3xl" />
            <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-6 relative">
              <ShieldAlert className="text-rose-500" size={20} /> 疲劳寿命评估
            </h3>
            <div className="h-80 flex items-center justify-center bg-slate-50 rounded-xl border border-dashed border-slate-200 relative overflow-hidden">
               <img
                className="w-full h-full object-cover opacity-30 mix-blend-multiply"
                alt="structural stress map"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNgy5q9fTCHkQppWM6DNRr_WND_zT1kryTrALUYKrPD49U9blNyzuybcOA__drNtuiCp-h-GFhTkKwLatHzmWeNhvZ5Wwk_Q1X-sSCzW1C9AFnlZGHnbuT6ZNxU0D77NbCEJ0usCu_MiGGoTJZOjNwrPOTzQW6wt5v-ZPKGfzyEM5_xxmsziaBGN66E_QOSzc9hVBJjItcIVnMjZmMXf--VInJNLgCiFpOuJ1h1U7yPRJ9Ej-rr1PzZQaNGtarNYUj1juphNxSPTU"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-white/80 backdrop-blur p-4 rounded-xl border border-rose-200 shadow-xl">
                  <p className="text-[10px] font-bold text-rose-500 uppercase tracking-widest text-center">风险点检测</p>
                  <p className="text-xl font-black text-rose-600">坐标: X:42, Y:12</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PredictionStat label="剩余循环次数" value="1,240 Cycles" color="text-rose-500" />
            <PredictionStat label="平均破坏阈值" value="84% Strain" color="text-amber-500" />
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h4 className="text-[10px] font-bold text-slate-500 uppercase mb-4 tracking-widest">历史故障记录</h4>
            <div className="space-y-4">
              <HistoryItem date="2024.11.12" type="层间剥离" risk="高" />
              <HistoryItem date="2024.10.05" type="热击穿" risk="中" />
              <HistoryItem date="2024.08.21" type="化学腐蚀" risk="低" />
            </div>
          </div>
          
          <div className="bg-primary p-6 rounded-2xl text-white shadow-xl shadow-primary/20">
            <Zap className="mb-4 opacity-50" size={32} />
            <h4 className="font-bold text-lg mb-2">生成预测报告</h4>
            <p className="text-xs opacity-80 mb-6 font-medium">使用深度神经网络基于当前仿真数据生成 500 次循环后的预测结果。</p>
            <button className="w-full py-3 bg-white text-primary rounded-xl font-bold text-sm hover:bg-slate-50 transition-all">立即运行 AI 预测</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function PredictionStat({ label, value, color }: any) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <p className="text-[10px] font-bold text-slate-500 uppercase mb-2 tracking-widest">{label}</p>
      <p className={`text-3xl font-black ${color} tracking-tighter`}>{value}</p>
    </div>
  );
}

function HistoryItem({ date, type, risk }: any) {
  const riskColors = {
    "高": "text-rose-500 bg-rose-50 border-rose-100",
    "中": "text-amber-500 bg-amber-50 border-amber-100",
    "低": "text-emerald-500 bg-emerald-50 border-emerald-100"
  };
  return (
    <div className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
      <div>
        <p className="text-[10px] font-bold text-slate-400">{date}</p>
        <p className="text-sm font-bold text-slate-700">{type}</p>
      </div>
      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${riskColors[risk as keyof typeof riskColors]}`}>{risk}风险</span>
    </div>
  );
}
