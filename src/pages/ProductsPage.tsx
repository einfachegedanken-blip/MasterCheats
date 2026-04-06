import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ProductCard } from '../components/ProductCard';

const PRODUCTS = [
  { id: 1, title: "VANGUARD ELITE", price: 49.99, status: "Undetected" as const, features: ["Aimbot", "ESP", "HWID Spoofer", "Internal Bypass"] },
  { id: 2, title: "WARZONE PRO", price: 29.99, status: "Updating" as const, features: ["Silent Aim", "Radar", "Unlock All", "Stream Proof"] },
  { id: 3, title: "APEX INTERNAL", price: 39.99, status: "Undetected" as const, features: ["Recoil Control", "Glow ESP", "Item ESP", "Predictive Aim"] },
  { id: 4, title: "RUST EXTERNAL", price: 59.99, status: "Safe" as const, features: ["No Recoil", "Admin Mode", "Spider Climb", "Debug Camera"] },
  { id: 5, title: "CS2 PREMIER", price: 19.99, status: "Undetected" as const, features: ["Legit Bot", "Skin Changer", "Inventory Changer", "Sound ESP"] },
  { id: 6, title: "VALORANT RADIANT", price: 89.99, status: "In Maintenance" as const, features: ["Color Bot", "Arduino Support", "Daily Updates", "Slot Limited"] },
];

export const ProductsPage = () => {
  return (
    <div className="bg-background min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl md:text-6xl font-display font-black italic mb-4">ELITE <span className="text-primary">PRODUCTS</span></h2>
            <p className="text-gray-500 uppercase tracking-widest font-bold text-sm">
              Limited slots available for premium builds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map(product => (
              <ProductCard 
                key={product.id} 
                title={product.title} 
                price={product.price} 
                status={product.status} 
                features={product.features} 
              />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
