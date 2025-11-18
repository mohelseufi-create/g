import React from 'react';
import { Loader2, Star, X } from 'lucide-react';

export const Card: React.FC<{ children: React.ReactNode; className?: string; title?: string; action?: React.ReactNode }> = ({ children, className = "", title, action }) => (
  <div className={`bg-gdev-charcoal border border-neutral-800 rounded-xl overflow-hidden shadow-xl ${className}`}>
    {(title || action) && (
      <div className="px-6 py-4 border-b border-neutral-800 flex justify-between items-center bg-neutral-900/50">
        {title && <h3 className="text-gdev-gold font-serif text-lg font-semibold tracking-wide">{title}</h3>}
        {action && <div>{action}</div>}
      </div>
    )}
    <div className="p-6">
      {children}
    </div>
  </div>
);

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'emergency' }> = ({ children, variant = 'primary', className = "", disabled, ...props }) => {
  const baseStyles = "px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-gradient-to-r from-gdev-gold to-gdev-gold-dark text-black hover:brightness-110 shadow-[0_0_15px_rgba(212,175,55,0.2)]",
    secondary: "bg-neutral-700 text-white hover:bg-neutral-600",
    outline: "border border-gdev-gold text-gdev-gold hover:bg-gdev-gold/10",
    danger: "bg-red-900/30 text-red-400 border border-red-900/50 hover:bg-red-900/50",
    emergency: "bg-red-600 text-white hover:bg-red-700 shadow-[0_0_20px_rgba(220,38,38,0.5)] animate-pulse"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} disabled={disabled} {...props}>
      {disabled && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
};

export const Badge: React.FC<{ children: React.ReactNode; color?: 'gold' | 'green' | 'red' | 'blue' | 'orange' }> = ({ children, color = 'gold' }) => {
    const colors = {
        gold: "bg-gdev-gold/20 text-gdev-gold border-gdev-gold/30",
        green: "bg-emerald-900/40 text-emerald-400 border-emerald-800/50",
        red: "bg-rose-900/40 text-rose-400 border-rose-800/50",
        blue: "bg-sky-900/40 text-sky-400 border-sky-800/50",
        orange: "bg-orange-900/40 text-orange-400 border-orange-800/50"
    };
    return (
        <span className={`px-2 py-0.5 rounded text-xs font-medium border ${colors[color]}`}>
            {children}
        </span>
    );
};

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
    <input 
        {...props} 
        className={`w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:border-gdev-gold focus:ring-1 focus:ring-gdev-gold transition-colors ${props.className}`} 
    />
);

export const TextArea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => (
    <textarea 
        {...props} 
        className={`w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:border-gdev-gold focus:ring-1 focus:ring-gdev-gold transition-colors ${props.className}`} 
    />
);

export const MapMarker: React.FC<{ x: number; y: number; status: 'Normal' | 'Warning' | 'Critical'; onClick: () => void }> = ({ x, y, status, onClick }) => {
    const colors = {
        Normal: 'bg-emerald-500 shadow-[0_0_10px_#10B981]',
        Warning: 'bg-yellow-500 shadow-[0_0_10px_#EAB308]',
        Critical: 'bg-red-500 shadow-[0_0_15px_#EF4444] animate-pulse',
    };

    return (
        <div 
            className={`absolute w-4 h-4 -ml-2 -mt-2 rounded-full cursor-pointer border-2 border-white ${colors[status]} transition-transform hover:scale-150 z-10`}
            style={{ left: `${x}%`, top: `${y}%` }}
            onClick={onClick}
        >
            <div className="absolute -inset-2 bg-white/10 rounded-full animate-ping" />
        </div>
    );
};

export const Modal: React.FC<{ isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode }> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl w-full max-w-lg shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center p-4 border-b border-neutral-800">
          <h3 className="text-xl font-serif text-white">{title}</h3>
          <button onClick={onClose} className="text-neutral-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

export const StarRating: React.FC<{ rating: number; max?: number; onRate?: (rating: number) => void; readonly?: boolean }> = ({ rating, max = 5, onRate, readonly = false }) => {
  return (
    <div className="flex gap-1">
      {Array.from({ length: max }).map((_, i) => {
        const isFilled = i < rating;
        return (
          <button 
            key={i}
            type="button"
            onClick={() => !readonly && onRate && onRate(i + 1)}
            disabled={readonly}
            className={`${readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110 transition-transform'}`}
          >
            <Star 
              className={`w-5 h-5 ${isFilled ? 'fill-gdev-gold text-gdev-gold' : 'text-neutral-600'} transition-colors`} 
            />
          </button>
        );
      })}
    </div>
  );
};