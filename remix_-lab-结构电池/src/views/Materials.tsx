import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Plus, Filter, Hexagon, Grid, Droplets, FlaskConical, ExternalLink, RefreshCw, Network, BarChart3, Loader2 } from "lucide-react";
import { collection, onSnapshot, query, orderBy, addDoc, serverTimestamp } from "firebase/firestore";
import { db, handleFirestoreError } from "../lib/firebase";
import { useAuth } from "../context/AuthContext";

export default function Materials() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [materials, setMaterials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "materials"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const mats = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMaterials(mats);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, 'list', 'materials');
    });
    return unsubscribe;
  }, []);

  const handleAddDefault = async () => {
    if (!user) return;
    try {
      await addDoc(collection(db, "materials"), {
        name: "新型碳纳米管",
        type: "增强材料",
        code: "CNT-MW-90",
        metrics: { "拉伸强度": "60 GPa", "电导率": "1.5e5 S/m" },
        authorId: user.uid,
        createdAt: serverTimestamp()
      });
    } catch (e) {
      console.error("Error adding document: ", e);
    }
  };

  const displayMaterials = materials.length > 0 ? materials : [
    {
      id: "demo1",
      type: "聚合物 / 粘合剂",
      name: "聚偏二氟乙烯 (Demo)",
      code: "PVDF",
      metrics: { "杨氏模量": "2.1 GPa", "离子电导率": "1.2e-4 S/cm" },
      icon: Hexagon,
      color: "text-primary"
    }
  ];

  const filteredMaterials = displayMaterials.filter(m => 
    m.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.code?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.type?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-4 lg:p-8 space-y-8 max-w-7xl mx-auto w-full"
    >
      {/* Hero / Search Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end text-slate-800">
        <div className="md:col-span-2 space-y-6">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-primary mb-2 block">系统知识库</span>
            <h2 className="text-3xl lg:text-4xl font-black tracking-tight leading-none">材料智能</h2>
          </div>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
            <input
              className="w-full bg-slate-100 border-none pl-12 pr-4 py-4 focus:ring-2 focus:ring-primary/20 rounded-xl text-sm placeholder:text-slate-400 transition-all focus:bg-white focus:shadow-lg focus:shadow-indigo-100 outline-none"
              placeholder="按名称、化学式或参数搜索..."
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <button 
            onClick={handleAddDefault}
            className="bg-primary text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/10 hover:shadow-primary/20 transition-all active:scale-[0.95]"
          >
            <Plus size={20} />
            <span>新增材料条目</span>
          </button>
        </div>
      </section>

      {/* Filters Bar */}
      <section className="flex flex-wrap items-center gap-3">
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mr-2">快速筛选:</span>
        <FilterButton label="电极" active />
        <FilterButton label="电解质" />
        <FilterButton label="增强材料" />
        <FilterButton label="聚合物" />
        <div className="h-6 w-[1px] bg-slate-200 mx-2 hidden sm:block"></div>
        <button className="px-4 py-2 bg-white text-slate-600 text-[11px] font-bold uppercase rounded-lg border border-slate-200 hover:border-slate-300 transition-colors flex items-center gap-2">
          <Filter size={14} />
          高级
        </button>
      </section>

      {/* Database Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
                  {filteredMaterials.map((mat) => {
                    const Icon = mat.icon || Hexagon;
                    const colorClass = mat.color || "text-primary";
                    return (
                      <motion.div 
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        key={mat.id} 
                        className="bg-white rounded-2xl p-6 group hover:border-primary/20 border border-slate-200 transition-all cursor-pointer relative overflow-hidden shadow-sm hover:shadow-md h-full flex flex-col"
                      >
                        <div className="absolute top-0 right-0 w-32 h-32 opacity-[0.03] pointer-events-none group-hover:opacity-[0.08] transition-opacity">
                          <Icon size={128} />
                        </div>
                        <div className="flex justify-between items-start mb-6">
                          <div className="flex-1">
                            <p className={`text-[10px] font-black uppercase mb-1 tracking-widest ${colorClass}`}>{mat.type}</p>
                            <h3 className="text-xl font-bold text-slate-800 leading-tight">{mat.name}</h3>
                            <p className="text-xs text-slate-400 mt-1">{mat.code}</p>
                          </div>
                          <ExternalLink className="text-slate-300 group-hover:text-primary transition-colors shrink-0" size={18} />
                        </div>
                        <div className="space-y-3 mt-auto">
                          {mat.metrics && Object.entries(mat.metrics).map(([key, val]) => (
                            <div key={key} className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100 group-hover:bg-white transition-colors">
                              <span className="text-[10px] font-bold uppercase text-slate-500 tracking-tighter">{key}</span>
                              <span className="text-sm font-mono font-bold text-slate-800">{val as string}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    );
                  })}
        </AnimatePresence>
        {filteredMaterials.length === 0 && (
          <div className="col-span-full py-20 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <Search className="mx-auto text-slate-300 mb-4" size={48} />
            <p className="text-slate-500 font-medium">未找到相关材料记录</p>
          </div>
        )}
      </section>

      {/* Detailed Telemetry Section */}
      <section className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col shadow-sm">
          <div className="p-6 flex justify-between items-center border-b border-slate-100">
            <div className="flex items-center gap-3">
              <BarChart3 className="text-primary" size={18} />
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-700">对比工作台</h3>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-primary rounded-full"></span>
                <span className="text-[10px] font-bold text-slate-500">PVDF</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-slate-900 rounded-full"></span>
                <span className="text-[10px] font-bold text-slate-500">碳负极</span>
              </div>
            </div>
          </div>
          <div className="p-8 h-80 relative bg-slate-50 overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 opacity-20 grid-bg"></div>
            <img
              className="w-full h-full object-cover opacity-60"
              alt="molecular lattice structures"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFyTfDyQQWwMPKX2xVIU52EFOBGEhamR-EqcdhooOnzkYpR8PGBFzwAUhrZ0wT3VPIJ0-OF8XuZrBHW4cqyMxVSXnm7KjtX6driIMj20A_aw05vV35biV15jjtdWjI1g2eFwgq4zufaKK4GoTRZj0YVPaG9fTKiYgh6ktUpu6xhViOAJr5Pb5uic3pt2OjxiC-e_MGrBRE3H0UXEXirbDAqf8JgYTsClBf1-uwgWjYpgTTHWWvmHqwVXFc9cI5sDlQZx8SNnsUIno"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
            <div className="absolute bottom-8 left-8 right-8 glass-panel p-6 rounded-2xl flex justify-between items-center shadow-lg border border-slate-100">
              <div>
                <p className="text-[10px] font-bold text-primary uppercase mb-1">已达到稳定性阈值</p>
                <p className="text-2xl font-black text-slate-800">94.2% 优化</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">应力传播</p>
                <p className="text-xl font-mono text-slate-800 font-bold">0.045 μs⁻¹</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm border-l-4 border-l-primary">
            <h4 className="text-[10px] font-bold text-slate-500 uppercase mb-4 tracking-widest">最近活动</h4>
            <div className="space-y-6">
              {[
                { label: "PVDF 弹性更新", time: "10 分钟前", user: "李萌" },
                { label: "新型陶瓷固态", time: "3 小时前", user: "周杰" },
                { label: "批量导入：负极", time: "昨天", user: "王强" }
              ].map((act, i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex-shrink-0"></div>
                  <div>
                    <p className="text-[12px] font-medium text-slate-800"><strong>{act.user}</strong> {act.label.includes('导入') ? '上传了' : '评论了'}{act.label}</p>
                    <p className="text-[10px] text-slate-400 mt-1 uppercase leading-none font-bold tracking-wider">{act.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-primary/5 p-6 rounded-2xl relative overflow-hidden border border-primary/10">
            <div className="relative z-10">
              <h4 className="text-[10px] font-black text-primary uppercase mb-2 tracking-widest">实验室集成</h4>
              <p className="text-sm font-medium text-slate-700 leading-tight mb-4">与 NIST 材料基因组计划库的实时链接已激活。</p>
              <button className="text-[11px] font-bold text-primary flex items-center gap-1 hover:underline">
                重新同步节点 <RefreshCw size={12} />
              </button>
            </div>
            <Network className="absolute -bottom-6 -right-6 text-primary opacity-10" size={128} />
          </div>
        </div>
      </section>
    </motion.div>
  );
}

function FilterButton({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <button className={`
      px-4 py-2 text-[11px] font-bold uppercase rounded-lg border transition-colors
      ${active 
        ? "bg-indigo-50 text-primary border-indigo-100" 
        : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"}
    `}>
      {label}
    </button>
  );
}
