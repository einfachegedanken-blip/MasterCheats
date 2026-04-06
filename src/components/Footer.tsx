import { Link } from 'react-router-dom';

export const Footer = () => (
  <footer className="bg-secondary/30 border-t border-white/5 py-12 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-2">
        <Link to="/" className="text-2xl font-display font-black italic tracking-tighter mb-4 block">
          MASTER<span className="text-primary">CHEATS</span>
        </Link>
        <p className="text-gray-500 text-sm max-w-sm">
          The world's most elite, undetected software for competitive gaming. Dominate the lobby with precision engineered bypasses.
        </p>
      </div>
      
      <div>
        <h4 className="text-white font-bold uppercase text-xs tracking-widest mb-6">Platform</h4>
        <ul className="space-y-4 text-gray-500 text-sm">
          <li><Link to="/products" className="hover:text-primary transition-colors">Products</Link></li>
          <li><Link to="/status" className="hover:text-primary transition-colors">System Status</Link></li>
          <li><Link to="/reviews" className="hover:text-primary transition-colors">Customer Reviews</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="text-white font-bold uppercase text-xs tracking-widest mb-6">Legal</h4>
        <ul className="space-y-4 text-gray-500 text-sm">
          <li><Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
          <li><Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
          <li><Link to="/refunds" className="hover:text-primary transition-colors">Refund Policy</Link></li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 text-center text-gray-600 text-xs uppercase tracking-widest">
      &copy; {new Date().getFullYear()} MasterCheats. All rights reserved. Not affiliated with any game developer.
    </div>
  </footer>
);
