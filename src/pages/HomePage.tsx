import { NeonButton } from '../components/NeonButton';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { motion } from 'motion/react';
import { Shield, Zap, Headphones, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export const HomePage = () => {
  return (
    <div className="bg-background min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-48 pb-32 px-6 overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-6xl md:text-9xl font-display font-black italic tracking-tighter mb-6"
          >
            MASTER<span className="text-primary">CHEATS</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto mb-10 uppercase tracking-[0.3em] font-bold text-sm md:text-base"
          >
            DON'T PLAY THE GAME. OWN THE LOBBY.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link to="/products">
              <NeonButton className="text-lg px-12">View Products</NeonButton>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-24 px-6 bg-secondary/20 border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="p-10 border border-white/5 bg-accent/30 rounded-lg hover:border-primary/30 transition-all group">
            <Zap className="text-primary mb-6 w-10 h-10 group-hover:scale-110 transition-transform" />
            <h4 className="text-white font-display font-bold mb-4 uppercase italic tracking-wider">Instant Delivery</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Zero delay delivery. The moment your crypto or card clears, your license key is generated. No waiting for manual approvals.
            </p>
          </div>
          <div className="p-10 border border-white/5 bg-accent/30 rounded-lg hover:border-primary/30 transition-all group">
            <Headphones className="text-primary mb-6 w-10 h-10 group-hover:scale-110 transition-transform" />
            <h4 className="text-white font-display font-bold mb-4 uppercase italic tracking-wider">24/7 Support</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Our elite technical staff is available around the clock on Discord. We don't just sell software; we provide a service.
            </p>
          </div>
          <div className="p-10 border border-white/5 bg-accent/30 rounded-lg hover:border-primary/30 transition-all group">
            <Shield className="text-primary mb-6 w-10 h-10 group-hover:scale-110 transition-transform" />
            <h4 className="text-white font-display font-bold mb-4 uppercase italic tracking-wider">Fully Undetected</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Military-grade security. Our bypass technology is developed by senior reverse engineers. We don't just hide; we vanish.
            </p>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto bg-[#5865F2] p-12 rounded-2xl flex flex-col md:flex-row items-center justify-between shadow-2xl relative overflow-hidden">
          {/* Discord Logo Background */}
          <div className="absolute -right-20 -bottom-20 opacity-10 pointer-events-none">
            <Users size={400} />
          </div>
          
          <div className="relative z-10 text-center md:text-left">
            <h2 className="text-4xl font-display font-black italic mb-4">JOIN THE INNER CIRCLE</h2>
            <p className="text-white/80 font-bold uppercase tracking-widest text-sm">
              Connect with 15,000+ active members in our community.
            </p>
          </div>
          
          <button className="mt-10 md:mt-0 relative z-10 bg-white text-[#5865F2] px-10 py-4 rounded-lg font-black uppercase tracking-widest hover:bg-gray-100 transition-all shadow-xl active:scale-95">
            JOIN DISCORD
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};
