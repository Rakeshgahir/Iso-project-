
import React, { useState, useMemo } from 'react';
import { CORE_STANDARDS } from './constants';
import { ISOStandard } from './types';
import ISOCard from './components/ISOCard';
import DetailModal from './components/DetailModal';
import { searchISODatabase } from './services/geminiService';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStandard, setSelectedStandard] = useState<ISOStandard | null>(null);
  const [aiResults, setAiResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const filteredCore = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return CORE_STANDARDS.filter(s => 
      s.number.toString().includes(q) || 
      s.title.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q) ||
      s.shortDescription.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleAISearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    const results = await searchISODatabase(searchQuery);
    setAiResults(results);
    setIsSearching(false);
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Cinematic HUD Header */}
      <header className="relative pt-20 pb-16 px-4 overflow-hidden border-b border-cyan-900/30">
        <div className="absolute inset-0 scanner opacity-20 pointer-events-none"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-cyan-500/5 blur-[120px] rounded-full"></div>
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center space-x-3 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-8">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.8)]"></div>
            <span className="mono text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em]">Live Database Monitoring // v3.4.1</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500">
            ISO <span className="text-cyan-500">27000</span>
          </h1>
          
          <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto mb-12 mono uppercase tracking-wider opacity-80">
            Advanced Repository of Information Security Management Standards
          </p>

          <form onSubmit={handleAISearch} className="relative max-w-3xl mx-auto">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/50 to-purple-500/50 rounded-lg blur opacity-20 group-focus-within:opacity-50 transition"></div>
            <div className="relative">
                <input 
                type="text"
                placeholder="EXECUTE SCAN: INPUT STANDARD OR TOPIC..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-cyan-400 rounded-lg py-5 px-6 pl-16 focus:outline-none focus:border-cyan-500/50 shadow-2xl mono text-xs tracking-widest placeholder:text-slate-700"
                />
                <div className="absolute left-6 top-1/2 -translate-y-1/2">
                    <svg className="w-6 h-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
                <button 
                type="submit"
                disabled={isSearching}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-cyan-500/10 border border-cyan-500/40 text-cyan-400 px-6 py-2.5 rounded-md text-[10px] font-black uppercase tracking-[0.2em] hover:bg-cyan-500/20 transition-all disabled:opacity-50"
                >
                {isSearching ? 'Scanning...' : 'AI Lookup'}
                </button>
            </div>
          </form>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-16 relative">
        
        {/* AI Analysis Overlay */}
        {aiResults.length > 0 && (
          <section className="mb-20 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-4">
                <div className="w-1 h-8 bg-gradient-to-b from-cyan-400 to-purple-500"></div>
                <h2 className="text-xl font-bold text-white tracking-widest uppercase mono">Heuristic Matches</h2>
              </div>
              <button 
                onClick={() => setAiResults([])}
                className="text-[10px] mono text-slate-500 hover:text-rose-400 transition-colors uppercase tracking-widest"
              >
                [ Clear Buffer ]
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {aiResults.map((res, idx) => (
                <div 
                  key={idx}
                  onClick={() => setSelectedStandard({
                    id: res.number,
                    number: parseInt(res.number),
                    title: res.title,
                    category: 'AI Extension',
                    shortDescription: res.summary,
                    importance: 'Medium'
                  })}
                  className="bg-cyan-500/5 border border-cyan-500/20 rounded-lg p-6 hover:bg-cyan-500/10 hover:border-cyan-500/40 transition-all cursor-pointer group relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent"></div>
                  <span className="mono text-[10px] font-bold text-cyan-400 mb-4 block">ID: {res.number}</span>
                  <h4 className="font-bold text-white group-hover:text-cyan-300 mb-3">{res.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed italic">{res.summary}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Global Catalog */}
        <section>
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 space-y-4 md:space-y-0">
            <div>
              <h2 className="text-2xl font-black text-white uppercase tracking-[0.15em]">System Catalog</h2>
              <div className="flex items-center mt-2">
                <div className="w-12 h-[2px] bg-cyan-500"></div>
                <p className="text-slate-500 text-[10px] mono uppercase ml-4 tracking-widest font-bold">Comprehensive standard coverage from 27000 to 27701</p>
              </div>
            </div>
            <div className="mono text-[10px] text-slate-500 bg-white/5 border border-white/10 px-4 py-1.5 rounded uppercase tracking-widest">
              Visible nodes: <span className="text-cyan-400 font-bold">{filteredCore.length}</span> / <span className="text-slate-300">{CORE_STANDARDS.length}</span>
            </div>
          </div>

          {filteredCore.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCore.map(standard => (
                <ISOCard 
                  key={standard.id} 
                  standard={standard} 
                  onClick={setSelectedStandard}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-32 glass-panel rounded-2xl border border-white/5">
              <div className="w-16 h-16 border-2 border-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-slate-600 text-3xl font-black italic">?</span>
              </div>
              <h3 className="text-lg font-bold text-slate-500 uppercase tracking-widest">Query Null</h3>
              <p className="text-slate-600 mt-2 mono text-[10px]">No matches found within the existing registry.</p>
              <button 
                onClick={() => setSearchQuery('')}
                className="mt-8 text-cyan-500 text-[10px] mono uppercase border-b border-cyan-500/30 pb-1"
              >
                Reset Filter
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Futuristic Footer */}
      <footer className="mt-auto py-12 px-6 border-t border-white/5 bg-black/40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="flex flex-col space-y-2">
            <div className="flex items-center space-x-6">
               <div className="text-xl font-black tracking-tighter text-slate-700">ISO <span className="text-cyan-900">SYSTEMS</span></div>
               <div className="w-[1px] h-4 bg-white/10"></div>
               <p className="mono text-[10px] text-slate-600 uppercase tracking-widest">Global Security Compliance Index // 2024</p>
            </div>
            <div className="mono text-[10px] text-cyan-500/60 uppercase tracking-[0.2em] font-medium">
              Developed by <span className="text-cyan-400 font-bold">Rakesh Gahir</span>
            </div>
          </div>
          <div className="flex items-center space-x-10">
            <a href="#" className="mono text-[10px] text-slate-500 hover:text-cyan-400 transition-colors uppercase tracking-[0.2em]">Privacy Protocol</a>
            <a href="#" className="mono text-[10px] text-slate-500 hover:text-cyan-400 transition-colors uppercase tracking-[0.2em]">Directives</a>
            <div className="flex space-x-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
                <span className="mono text-[8px] text-slate-500 uppercase">Operational</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Details Modal */}
      <DetailModal 
        standard={selectedStandard} 
        onClose={() => setSelectedStandard(null)} 
      />
    </div>
  );
};

export default App;
