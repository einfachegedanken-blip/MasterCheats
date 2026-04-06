import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const TermsPage = () => {
  return (
    <div className="bg-background min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-display font-black italic mb-12">TERMS OF <span className="text-primary">SERVICE</span></h2>
          
          <div className="space-y-12 text-gray-400 leading-relaxed">
            <section>
              <h4 className="text-white font-display font-bold uppercase italic tracking-wider mb-4">1. Nature of Goods</h4>
              <p>
                All products provided by MasterCheats are digital, intangible software licenses. These are "virtual goods" and do not have a physical counterpart. By purchasing, you acknowledge that you are buying a license to use software for a specified duration.
              </p>
            </section>

            <section>
              <h4 className="text-white font-display font-bold uppercase italic tracking-wider mb-4">2. No Refund Policy</h4>
              <p>
                Due to the nature of digital license keys, all sales are final. Once a key is revealed or delivered to your dashboard, the value is consumed. No refunds will be issued under any circumstances, including but not limited to: game updates, software incompatibility, or account bans.
              </p>
            </section>

            <section>
              <h4 className="text-white font-display font-bold uppercase italic tracking-wider mb-4">3. Account Security & Responsibility</h4>
              <p>
                MasterCheats provides tools for educational and research purposes. Users are solely responsible for their own game accounts. We do not guarantee that your account will remain safe from bans. Using third-party software always carries a risk. You provide the discretion; we provide the tools.
              </p>
            </section>

            <section>
              <h4 className="text-white font-display font-bold uppercase italic tracking-wider mb-4">4. Hardware Identification (HWID)</h4>
              <p>
                Licenses are strictly locked to one PC via Hardware Identification (HWID). Reselling, sharing, or attempting to use a key on multiple machines will result in an instant, permanent ban from our services without a refund.
              </p>
            </section>

            <section>
              <h4 className="text-white font-display font-bold uppercase italic tracking-wider mb-4">5. Service Availability</h4>
              <p>
                We reserve the right to modify or discontinue any product at any time. In the event of a game update that renders software unusable, we will strive to provide updates, but no compensation is guaranteed for downtime.
              </p>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
