
import React from 'react';

interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'outline' | 'ghost' | 'hero';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit';
}

export const Button: React.FC<ButtonProps> = ({ 
  onClick, 
  children, 
  variant = 'primary', 
  className = '',
  disabled = false,
  type = 'button'
}) => {
  const baseStyles = "min-h-[56px] px-8 py-3 rounded-[32px] font-sans font-medium text-lg transition-all active:scale-95 flex items-center justify-center gap-3";
  const variants = {
    primary: "bg-forest text-cream shadow-sm hover:translate-y-[-2px] hover:shadow-lg",
    secondary: "bg-sage text-cream shadow-sm hover:translate-y-[-2px]",
    danger: "bg-warm-red text-cream",
    outline: "border-2 border-sage text-sage hover:bg-sage/5",
    ghost: "bg-transparent hover:bg-forest/5 text-sage",
    hero: "bg-forest text-cream min-h-[72px] min-w-[320px] rounded-[48px] text-xl tracking-tight shadow-xl hover:translate-y-[-2px] hover:shadow-2xl animate-pulse-gentle"
  };

  return (
    <button 
      type={type}
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {children}
    </button>
  );
};

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label?: string }> = ({ label, className, ...props }) => (
  <div className="w-full text-left mb-6">
    {label && <label className="block text-forest/60 text-xs font-bold uppercase mb-2 tracking-widest">{label}</label>}
    <input 
      className={`w-full bg-white border-2 border-sage/30 text-forest rounded-[16px] p-4 text-lg font-sans outline-none focus:border-forest/60 focus:ring-0 transition-all ${className}`}
      {...props}
    />
  </div>
);

export const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement> & { label?: string, options: string[] }> = ({ label, options, className, ...props }) => (
  <div className="w-full text-left mb-6">
    {label && <label className="block text-forest/60 text-xs font-bold uppercase mb-2 tracking-widest">{label}</label>}
    <div className="relative">
      <select 
        className={`w-full bg-white border-2 border-sage/30 text-forest rounded-[16px] p-4 text-lg font-sans outline-none focus:border-forest/60 appearance-none transition-all ${className}`}
        {...props}
      >
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-sage">
        <i className="fas fa-chevron-down"></i>
      </div>
    </div>
  </div>
);

export const Badge: React.FC<{ children: React.ReactNode, variant?: 'success' | 'danger' | 'info' }> = ({ children, variant = 'info' }) => {
  const styles = {
    success: "bg-teal/10 text-teal",
    danger: "bg-warm-red/10 text-warm-red",
    info: "bg-sage/10 text-forest"
  };
  return (
    <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${styles[variant]}`}>
      {children}
    </span>
  );
};

export const Spinner: React.FC = () => (
  <div className="flex flex-col items-center gap-6">
    <div className="w-20 h-20 relative">
      <div className="absolute inset-0 border-[6px] border-sage/10 rounded-full"></div>
      <div className="absolute inset-0 border-[6px] border-forest border-t-transparent rounded-full animate-spin"></div>
    </div>
    <p className="text-forest font-serif italic text-2xl animate-pulse">Taking a moment...</p>
  </div>
);

export const Checkmark: React.FC = () => (
  <div className="w-24 h-24 bg-teal rounded-full flex items-center justify-center animate-slide-up">
    <i className="fas fa-check text-white text-4xl"></i>
  </div>
);

export const ScreenLayout: React.FC<{ 
  children: React.ReactNode, 
  title?: string, 
  showBack?: boolean, 
  onBack?: () => void,
  isAdmin?: boolean,
  className?: string
}> = ({ 
  children, title, showBack, onBack, isAdmin, className = '' 
}) => (
  <div className={`fixed inset-0 ${isAdmin ? 'bg-off-white' : 'bg-cream'} text-forest flex flex-col items-center animate-fade-in overflow-hidden`}>
    <div className={`w-full max-w-6xl flex flex-col items-center h-full ${className}`}>
      {title && <h1 className={`text-4xl font-serif mt-12 mb-12 text-forest tracking-tight`}>{title}</h1>}
      {children}
    </div>
    {showBack && onBack && (
      <div className="fixed bottom-12 left-12">
        <Button variant="outline" onClick={onBack} className="border-forest/20 text-forest">
          <i className="fas fa-arrow-left"></i>
          Back
        </Button>
      </div>
    )}
  </div>
);
