import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Star } from 'lucide-react';

const REVIEWS = [
  { id: 1, user: "Ghost_XX", rating: 5, date: "2 days ago", comment: "Vanguard Elite is absolutely insane. Undetected for 3 months straight. Best investment I've made for competitive play." },
  { id: 2, user: "SilentKiller", rating: 5, date: "1 week ago", comment: "The support team on Discord is top-tier. Had an issue with my HWID reset and they fixed it in 5 minutes." },
  { id: 3, user: "ApexPredator", rating: 4, date: "3 days ago", comment: "Apex Internal is great, just waiting for the next update for the new season. Very reliable software." },
  { id: 4, user: "WarzoneWiz", rating: 5, date: "2 weeks ago", comment: "Instant delivery is no joke. Got my key in my dashboard seconds after my crypto transaction confirmed." },
  { id: 5, user: "RustLord", rating: 5, date: "1 month ago", comment: "Been using MasterCheats for over a year now. Never had a single issue with detection. Elite stuff." },
];

export const ReviewsPage = () => {
  return (
    <div className="bg-background min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-6xl font-display font-black italic mb-4">CUSTOMER <span className="text-primary">REVIEWS</span></h2>
            <p className="text-gray-500 uppercase tracking-widest font-bold text-sm">
              Real feedback from our elite community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {REVIEWS.map((review) => (
              <div key={review.id} className="p-8 bg-secondary/30 border border-white/5 rounded-lg hover:border-primary/20 transition-all">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h5 className="text-white font-bold uppercase italic">{review.user}</h5>
                    <p className="text-gray-600 text-[10px] uppercase font-black tracking-widest mt-1">{review.date}</p>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-primary text-primary" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>
            ))}
          </div>

          <div className="mt-20 text-center">
            <div className="inline-block p-12 bg-primary/5 border border-primary/20 rounded-2xl">
              <h3 className="text-2xl font-display font-black italic mb-4">READY TO JOIN THEM?</h3>
              <p className="text-gray-500 text-sm uppercase tracking-widest font-bold mb-8">Get instant access to elite software today.</p>
              <Link to="/products" className="inline-block px-10 py-4 bg-primary text-white font-black uppercase tracking-widest hover:shadow-neon transition-all">
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

import { Link } from 'react-router-dom';
