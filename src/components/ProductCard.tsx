import React from 'react';
import { NeonButton } from './NeonButton';
import { StatusIndicator } from './StatusIndicator';

interface ProductCardProps {
  id?: number | string;
  title: string;
  price: number;
  status: 'Undetected' | 'Updating' | 'In Maintenance' | 'Safe';
  features: string[];
}

export const ProductCard: React.FC<ProductCardProps> = ({ title, price, status, features }) => (
  <div className="bg-secondary/50 backdrop-blur-md border-t-2 border-primary p-6 rounded-b-lg shadow-xl hover:bg-secondary/70 transition-colors">
    <h3 className="text-2xl font-display text-white mb-2 uppercase italic">{title}</h3>
    <div className="flex justify-between items-center mb-4">
      <span className="text-primary font-bold text-xl font-display">${price}</span>
      <StatusIndicator status={status} />
    </div>
    <ul className="text-gray-400 text-sm mb-6 space-y-2">
      {features.map((f, i) => (
        <li key={i} className="flex items-center gap-2">
          <span className="text-primary">•</span> {f}
        </li>
      ))}
    </ul>
    <NeonButton className="w-full text-sm">Purchase Now</NeonButton>
  </div>
);
