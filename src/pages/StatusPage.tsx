import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { StatusIndicator } from '../components/StatusIndicator';

const STATUS_DATA = [
  { name: "Apex Legends Internal", version: "v2.4.1", status: "Undetected" as const, lastUpdate: "2 hours ago" },
  { name: "Warzone Pro Build", version: "v4.0.2", status: "Updating" as const, lastUpdate: "15 mins ago" },
  { name: "Rust External V3", version: "v3.1.0", status: "Safe" as const, lastUpdate: "1 day ago" },
  { name: "CS2 Premier Edition", version: "v1.0.5", status: "Undetected" as const, lastUpdate: "5 hours ago" },
  { name: "Valorant Radiant", version: "v0.9.9", status: "In Maintenance" as const, lastUpdate: "3 days ago" },
  { name: "Vanguard Elite", version: "v2.2.1", status: "Undetected" as const, lastUpdate: "1 hour ago" },
];

export const StatusPage = () => {
  return (
    <div className="bg-background min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl font-display font-black italic mb-4">SYSTEM <span className="text-primary">STATUS</span></h2>
            <p className="text-gray-500 uppercase tracking-widest font-bold text-sm">
              Real-time availability and safety tracking.
            </p>
          </div>

          <div className="w-full overflow-hidden rounded-lg border border-white/10 bg-secondary/30 backdrop-blur-sm">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10 uppercase text-[10px] md:text-xs text-gray-400 font-black tracking-[0.2em]">
                  <th className="p-6">Software</th>
                  <th className="p-6">Version</th>
                  <th className="p-6">Status</th>
                  <th className="p-6 hidden md:table-cell">Last Check</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {STATUS_DATA.map((item, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="p-6 font-bold text-white uppercase italic">{item.name}</td>
                    <td className="p-6 text-gray-500 font-mono">{item.version}</td>
                    <td className="p-6">
                      <StatusIndicator status={item.status} />
                    </td>
                    <td className="p-6 text-gray-600 text-xs uppercase hidden md:table-cell">
                      {item.lastUpdate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 p-8 border border-primary/20 bg-primary/5 rounded-lg">
            <h4 className="text-primary font-bold uppercase text-xs tracking-widest mb-2">Safety Notice</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Our status page is updated automatically every 5 minutes by our backend monitoring systems. Always check the status before injecting. If a product is marked as "Updating" or "In Maintenance", do not attempt to use it.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
