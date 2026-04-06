import { NeonButton } from '../components/NeonButton';
import { Navbar } from '../components/Navbar';
import { Link } from 'react-router-dom';

export const RegisterPage = () => {
  return (
    <div className="bg-background min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-grow flex items-center justify-center px-6 py-32">
        <div className="w-full max-w-md bg-secondary/50 backdrop-blur-md p-10 rounded-lg border border-white/5 shadow-2xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-display font-black italic mb-2">NEW <span className="text-primary">OPERATOR</span></h2>
            <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">Create secure account</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-2">Username</label>
              <input 
                type="text" 
                placeholder="OPERATOR_01"
                className="w-full bg-background border border-accent p-4 focus:border-primary outline-none text-white transition-all font-mono text-sm"
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-2">Email Address</label>
              <input 
                type="email" 
                placeholder="operator@mastercheats.com"
                className="w-full bg-background border border-accent p-4 focus:border-primary outline-none text-white transition-all font-mono text-sm"
              />
            </div>
            
            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-2">Access Key (Password)</label>
              <input 
                type="password" 
                placeholder="••••••••••••"
                className="w-full bg-background border border-accent p-4 focus:border-primary outline-none text-white transition-all font-mono text-sm"
              />
            </div>

            <div className="text-[10px] font-black uppercase tracking-widest text-gray-600 leading-relaxed">
              By creating an account, you agree to our <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link> and <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>.
            </div>

            <NeonButton className="w-full py-4">Create Account</NeonButton>
          </form>

          <div className="mt-10 pt-8 border-t border-white/5 text-center">
            <p className="text-gray-500 text-xs uppercase tracking-widest font-bold mb-4">Already an Operator?</p>
            <Link to="/login" className="text-white hover:text-primary transition-colors text-xs font-black uppercase tracking-widest">
              Login to Session
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
