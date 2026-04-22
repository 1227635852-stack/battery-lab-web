import { motion } from "motion/react";
import { BarChart3, TrendingUp, Cpu, Network, Search, Filter, Download } from "lucide-react";

export default function Analysis() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 space-y-8 max-w-7xl mx-auto w-full"
    >
      <div className="flex justify-between items-end mb-8 text-slate-800">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-primary mb-2 block">数据后处理</span>
          <h2 className="text-4xl font-black tracking-tight leading-none">数据分析</h2>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
            <Download size={18} /> 导出报告
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <TrendingUp className="text-primary" size={20} /> 统计趋势
            </h3>
            <div className="flex gap-2">
              <span className="px-2 py-1 bg-slate-100 rounded text-[10px] font-bold text-slate-500">周</span>
              <span className="px-2 py-1 bg-primary text-white rounded text-[10px] font-bold">月</span>
            </div>
          </div>
          <div className="h-64 flex items-center justify-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
            <p className="text-slate-400 text-sm italic">数据分析图表加载中...</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 rounded-2xl p-6 text-white overflow-hidden relative shadow-lg">
            <Cpu className="absolute -right-4 -bottom-4 text-white opacity-10" size={120} />
            <h4 className="text-[10px] font-bold text-primary uppercase mb-4 tracking-widest">计算性能</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-sm font-medium opacity-60">加速比</span>
                <span className="text-2xl font-bold">14.2x</span>
              </div>
              <div className="w-full bg-white/10 h-1 rounded-full">
                <div className="w-3/4 h-full bg-primary rounded-full"></div>
              </div>
              <p className="text-[10px] opacity-40">基于 128 核分布式架构</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h4 className="text-[10px] font-bold text-slate-500 uppercase mb-4 tracking-widest">推荐动作</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-slate-700">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                优化网格密度以提高收敛性
              </li>
              <li className="flex items-center gap-2 text-sm text-slate-700">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                更新 PVDF 材料的热膨胀系数
              </li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
