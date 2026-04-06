import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { NeonButton } from '../components/NeonButton';
import { Download, Key, ShieldCheck } from 'lucide-react';

export const DashboardPage = () => {
  const purchasedKeys = [
    { id: 1, name: "Vanguard Elite", key: "MC-XXXX-XXXX-XXXX", expires: "2026-05-01", downloadUrl: "#" },
    { id: 2, name: "Apex Internal", key: "MC-YYYY-YYYY-YYYY", expires: "2026-04-20", downloadUrl: "#" },
  ];

  return (
    <div className="bg-background min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-display font-black italic mb-2 uppercase">COMMAND <span className="text-primary">CENTER</span></h2>
              <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">Welcome back, Operator</p>
            </div>
            <div className="flex items-center gap-4 p-4 bg-secondary/50 border border-white/5 rounded-lg">
              <ShieldCheck className="text-green-500" />
              <div className="text-xs font-black uppercase tracking-widest">
                <div className="text-gray-500">Security Status</div>
                <div className="text-green-500">Encrypted Session</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-secondary/30 border border-white/10 rounded-lg overflow-hidden">
                <div className="p-6 border-b border-white/10 flex items-center justify-between">
                  <h4 className="text-white font-display font-bold uppercase italic tracking-wider">Purchased Keys</h4>
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest bg-white/5 px-2 py-1 rounded">Active Licenses: {purchasedKeys.length}</span>
                </div>
                
                <div className="divide-y divide-white/5">
                  {purchasedKeys.map((item) => (
                    <div key={item.id} className="p-6 flex flex-col md:flex-row justify-between items-center gap-6 hover:bg-white/5 transition-colors">
                      <div className="flex items-center gap-6 w-full md:w-auto">
                        <div className="w-12 h-12 bg-primary/10 rounded flex items-center justify-center">
                          <Key className="text-primary" />
                        </div>
                        <div>
                          <h5 className="text-white font-bold uppercase italic">{item.name}</h5>
                          <p className="text-gray-500 text-xs font-mono mt-1">{item.key}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
                        <div className="text-right">
                          <div className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Expires</div>
                          <div className="text-white font-mono text-xs">{item.expires}</div>
                        </div>
                        <NeonButton className="py-2 px-6 text-xs flex items-center gap-2">
                          <Download size={14} /> Download
                        </NeonButton>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <div className="bg-secondary/30 border border-white/10 p-8 rounded-lg">
                <h4 className="text-white font-display font-bold uppercase italic tracking-wider mb-6">Quick Actions</h4>
                <div className="space-y-4">
                  <button className="w-full py-4 bg-white/5 border border-white/5 text-gray-400 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all text-left px-6">
                    Reset HWID
                  </button>
                  <button className="w-full py-4 bg-white/5 border border-white/5 text-gray-400 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all text-left px-6">
                    Extend Subscription
                  </button>
                  <button className="w-full py-4 bg-white/5 border border-white/5 text-gray-400 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all text-left px-6">
                    Support Ticket
                  </button>
                </div>
              </div>

              <div className="bg-primary/5 border border-primary/20 p-8 rounded-lg">
                <h4 className="text-primary font-display font-bold uppercase italic tracking-wider mb-4">Security Warning</h4>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Never share your license keys or account credentials. Sharing will result in an immediate HWID ban. All sessions are logged and monitored.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
