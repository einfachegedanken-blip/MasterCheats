import { NeonButton } from '../components/NeonButton';
import { Navbar } from '../components/Navbar';
import { Link } from 'react-router-dom';

export const LoginPage = () => {
  return (
    <div className="bg-background min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-grow flex items-center justify-center px-6 py-32">
        <div className="w-full max-w-md bg-secondary/50 backdrop-blur-md p-10 rounded-lg border border-white/5 shadow-2xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-display font-black italic mb-2">OPERATOR <span className="text-primary">LOGIN</span></h2>
            <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">Initialize secure session</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-2">Email Address</label>
              <input 
                type="email" 
                placeholder="operator@mastercheats.com"
                className="w-full bg-background border border-accent p-4 focus:border-primary outline-none text-white transition-all font-mono text-sm"
              />
            </div>
            
            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-2">Access Key</label>
              <input 
                type="password" 
                placeholder="••••••••••••"
                className="w-full bg-background border border-accent p-4 focus:border-primary outline-none text-white transition-all font-mono text-sm"
              />
            </div>

            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
              <label className="flex items-center gap-2 cursor-pointer text-gray-500 hover:text-white transition-colors">
                <input type="checkbox" className="accent-primary" />
                Remember Device
              </label>
              <Link to="/forgot" className="text-primary hover:underline">Forgot Key?</Link>
            </div>

            <NeonButton className="w-full py-4">Initialize Session</NeonButton>
          </form>

          <div className="mt-10 pt-8 border-t border-white/5 text-center">
            <p className="text-gray-500 text-xs uppercase tracking-widest font-bold mb-4">New Operator?</p>
            <Link to="/register" className="text-white hover:text-primary transition-colors text-xs font-black uppercase tracking-widest">
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
